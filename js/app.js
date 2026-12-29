(() => {
  const S = window.AppState;
  const Speech = window.SpeechEngine;
  let activeStep = "summary";
  let writingTimer = null;
  let speakingTimer = null;
  let listeningLockedPlayed = {};

  const $ = (id) => document.getElementById(id);

  function init() {
    applyTheme(S.get().theme);
    checkPinGate();
    bindTopNav();
    bindSyncModal();
    renderDashboard();
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme || "dark");
  }

  function checkPinGate() {
    const st = S.get();
    if (!st.pin) return;
    $("pinOverlay").classList.remove("hidden");
    $("pinUnlockBtn").onclick = () => {
      if ($("pinInput").value === st.pin) {
        $("pinOverlay").classList.add("hidden");
        $("pinError").textContent = "";
      } else {
        $("pinError").textContent = "Hatalı PIN kodu.";
      }
    };
  }

  function bindTopNav() {
    document.querySelectorAll("[data-view]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    $("themeToggleBtn").onclick = () => {
      const st = S.get();
      st.theme = st.theme === "dark" ? "light" : "dark";
      S.save();
      applyTheme(st.theme);
    };
    $("silentOfficeBtn").onclick = () => {
      const st = S.get();
      st.silentOffice = !st.silentOffice;
      S.save();
      updateSilentBtn();
      if ($("view-lesson").classList.contains("active")) renderStep();
    };
    updateSilentBtn();
  }

  function updateSilentBtn() {
    const on = S.get().silentOffice;
    $("silentOfficeBtn").classList.toggle("active-toggle", on);
  }

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === viewName));
    $(`view-${viewName}`).classList.add("active");
    if (viewName === "dashboard") renderDashboard();
    if (viewName === "lesson") renderLessonView();
    if (viewName === "mistakes") renderMistakeBook();
  }

  /* DASHBOARD */
  function renderDashboard() {
    const st = S.get();
    $("mistakeBadge").textContent = Object.keys(st.mistakes).length;
    $("examDateInput").value = st.examDate;
    $("examDateInput").onchange = (e) => {
      st.examDate = e.target.value;
      S.save();
      renderCountdown();
    };
    renderCountdown();

    const scores = S.getSkillScores();
    $("estBandNum").textContent = scores.overall.toFixed(1);
    const cefr = scores.overall >= 5.0 ? "C1 (Hedef)" : scores.overall >= 4.0 ? "B2" : "B1+";
    const pct = Math.round((st.completedDays.length / 42) * 100);
    $("estCefrText").textContent = `Tahmini Seviye: ${cefr} • İlerleme: %${pct}`;
    $("completedDaysLabel").textContent = `${st.completedDays.length} / 42`;
    $("activeDayBadge").textContent = `Gün ${st.currentDay}`;

    document.querySelectorAll(".energy-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.mode === st.energyMode);
      b.onclick = () => {
        st.energyMode = b.dataset.mode;
        S.save();
        renderDashboard();
      };
    });
    const hints = {
      "10": "10 dk Mola: Konu Özeti + 5 Altın Kelime + 5 Soru",
      "25": "25 dk Sprint: Özet + 8 Soru + 5 Kelime + Reading/Listening",
      "45": "45 dk Derin Kamp: Tüm 5 Adım + Hata Defteri Temizliği"
    };
    $("energyHint").textContent = hints[st.energyMode] || hints["25"];

    $("goTodayBtn").onclick = () => switchView("lesson");
    renderChecklist();
    renderQCBars();
    renderRadar(scores.skills);
    renderRoadmap();
  }

  function renderCountdown() {
    const diff = Math.ceil((new Date(S.get().examDate) - new Date()) / 86400000);
    $("daysLeftNum").textContent = Math.max(0, diff);
  }

  function renderChecklist() {
    const st = S.get();
    const items = [
      { key: "summary", label: "1. Günün Mikro Konu Anlatımı & 5 Kelime (5 dk)" },
      { key: "grammar", label: "2. Gerekçeli Grammar Testi / Hata Tekrarı (10 dk)" },
      { key: "active", label: "3. Lab + Writing veya Speaking Pratiği (10 dk)" }
    ];
    const box = $("dailyChecklist");
    box.innerHTML = "";
    items.forEach(it => {
      const div = document.createElement("div");
      div.className = "check-item" + (st.dailyChecks[it.key] ? " done" : "");
      div.innerHTML = `<input type="checkbox" ${st.dailyChecks[it.key] ? "checked" : ""} /> <span>${it.label}</span>`;
      div.onclick = () => {
        st.dailyChecks[it.key] = !st.dailyChecks[it.key];
        S.save();
        renderChecklist();
      };
      box.appendChild(div);
    });
  }

  function renderQCBars() {
    const weak = S.getWeakTopics(3);
    const box = $("qcBars");
    if (!weak.length) {
      box.innerHTML = `<div class="muted small-note">Henüz soru çözülmedi. Gün 1 sorularıyla başla!</div>`;
      return;
    }
    box.innerHTML = weak.map(w => {
      const cls = w.pct < 55 ? "low" : w.pct < 80 ? "mid" : "high";
      return `
        <div class="qc-row">
          <div class="qc-top"><span>${w.topic}</span><strong>%${w.pct} (${w.right}/${w.total})</strong></div>
          <div class="qc-track"><div class="qc-fill ${cls}" style="width:${w.pct}%"></div></div>
        </div>
      `;
    }).join("");
  }

  function renderRadar(skills) {
    const cx = 130, cy = 125, r = 82;
    const n = skills.length;
    const pts = (scale) => skills.map((s, i) => {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const dist = r * scale(s.val);
      return `${(cx + dist * Math.cos(ang)).toFixed(1)},${(cy + dist * Math.sin(ang)).toFixed(1)}`;
    }).join(" ");

    const rings = [0.33, 0.66, 1].map(k =>
      `<polygon points="${pts(() => k)}" fill="none" stroke="var(--border)" stroke-width="1"/>`
    ).join("");

    const labels = skills.map((s, i) => {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const lx = cx + (r + 24) * Math.cos(ang);
      const ly = cy + (r + 20) * Math.sin(ang);
      return `<text x="${lx}" y="${ly}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="600">${s.label} (${s.val})</text>`;
    }).join("");

    $("radarContainer").innerHTML = `
      <svg viewBox="0 0 260 250" width="260" height="250" role="img" aria-label="5 Beceri Radarı">
        ${rings}
        <polygon points="${pts(v => v / 6)}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        ${labels}
      </svg>
    `;
  }

  function renderRoadmap() {
    const st = S.get();
    const box = $("roadmapContainer");
    box.innerHTML = "";
    (window.ITEP_DATA.roadmapMeta || []).forEach(wk => {
      const wDiv = document.createElement("div");
      wDiv.className = "week-block";
      wDiv.innerHTML = `<div class="week-title">${wk.title}</div>`;
      const grid = document.createElement("div");
      grid.className = "week-days";
      wk.days.forEach((dTitle, idx) => {
        const dayNum = (wk.week - 1) * 7 + idx + 1;
        const available = Boolean(window.ITEP_DATA.days[dayNum]);
        const pill = document.createElement("div");
        pill.className = "day-pill" +
          (st.completedDays.includes(dayNum) ? " done" : "") +
          (st.currentDay === dayNum ? " current" : "") +
          (dayNum % 7 === 0 ? " boss" : "") +
          (!available ? " locked" : "");
        pill.title = available ? `Gün ${dayNum}: ${dTitle}` : `Gün ${dayNum} (Sonraki Fazda Eklenecek)`;
        pill.innerHTML = `<strong>G${dayNum}</strong><br>${dTitle.slice(0, 14)}`;
        if (available) {
          pill.onclick = () => {
            st.currentDay = dayNum;
            S.save();
            switchView("lesson");
          };
        }
        grid.appendChild(pill);
      });
      wDiv.appendChild(grid);
      box.appendChild(wDiv);
    });
  }

  /* LESSON VIEW */
  function renderLessonView() {
    const st = S.get();
    const day = window.ITEP_DATA.days[st.currentDay];
    if (!day) {
      $("lessonTitle").textContent = `Gün ${st.currentDay} — Sonraki Fazda Eklenecek`;
      $("dayStepContent").innerHTML = `<div class="card"><p class="muted">Faz 1 kapsamında Gün 1–7 tam olarak yüklüdür. Gün 1–7 arasında gezinebilirsiniz.</p></div>`;
      return;
    }
    $("lessonWeekLabel").textContent = `${day.week}. Hafta • ${day.category}`;
    $("lessonTitle").textContent = `Gün ${day.day}: ${day.title}`;
    $("completeDayBtn").textContent = st.completedDays.includes(day.day) ? "Tamamlandı ✓" : "Günü Tamamla ✓";

    $("prevDayBtn").onclick = () => {
      if (st.currentDay > 1) { st.currentDay--; S.save(); renderLessonView(); }
    };
    $("nextDayBtn").onclick = () => {
      if (window.ITEP_DATA.days[st.currentDay + 1]) { st.currentDay++; S.save(); renderLessonView(); }
    };
    $("completeDayBtn").onclick = () => {
      if (!st.completedDays.includes(day.day)) st.completedDays.push(day.day);
      if (window.ITEP_DATA.days[day.day + 1]) st.currentDay = day.day + 1;
      S.save();
      renderDashboard();
      renderLessonView();
    };

    document.querySelectorAll(".step-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.step === activeStep);
      tab.onclick = () => {
        activeStep = tab.dataset.step;
        document.querySelectorAll(".step-tab").forEach(t => t.classList.toggle("active", t === tab));
        renderStep();
      };
    });
    renderStep();
  }

  function renderStep() {
    const day = window.ITEP_DATA.days[S.get().currentDay];
    if (!day) return;
    if (activeStep === "summary") renderSummaryStep(day);
    else if (activeStep === "drill") renderDrillStep(day);
    else if (activeStep === "vocab") renderVocabStep(day);
    else if (activeStep === "lab") renderLabStep(day);
    else if (activeStep === "studio") renderStudioStep(day);
  }

  function renderSummaryStep(day) {
    const bossHtml = day.isBossFight && day.bossScenario ? `
      <div class="trap-box">
        <strong>${day.bossScenario.title}</strong>
        <p style="margin-top:6px;">${day.bossScenario.brief}</p>
      </div>` : "";
    $("dayStepContent").innerHTML = `
      <div class="card">
        ${bossHtml}
        <div class="formula-box">${day.lesson.formula}</div>
        <h3>Kuralın Özü</h3>
        <ul style="padding-left:18px; margin-bottom:12px;">
          ${day.lesson.rules.map(r => `<li>${r}</li>`).join("")}
        </ul>
        <div class="trap-box">
          <strong>iTEP Sınav Tuzağı:</strong>
          <ul style="padding-left:18px; margin-top:4px;">
            ${day.lesson.traps.map(t => `<li>${t}</li>`).join("")}
          </ul>
        </div>
        <h3>Doğru vs. Yanlış (Kurumsal &amp; Akademik)</h3>
        ${day.lesson.examples.map(ex => ex.ok
          ? `<div class="example-item">✓ <strong>${ex.text}</strong><div class="muted small-note">${ex.note}</div></div>`
          : `<div class="example-item bad">✕ <s>${ex.text}</s> → <strong>${ex.fix}</strong></div>`
        ).join("")}
        <div class="btn-row mt-lg">
          <button class="btn primary" id="goToDrillBtn">Bu Konuyu Pekiştir (${day.questions.length} Soru) →</button>
        </div>
      </div>
    `;
    $("goToDrillBtn").onclick = () => {
      activeStep = "drill";
      renderLessonView();
    };
  }

  function renderDrillStep(day) {
    const box = $("dayStepContent");
    box.innerHTML = "";
    day.questions.forEach((q, idx) => {
      box.appendChild(createQuestionCard(q, idx + 1, day.day));
    });
  }

  function createQuestionCard(q, num, dayNum, onAfterAnswer) {
    const card = document.createElement("div");
    card.className = "q-card";
    card.innerHTML = `
      <div class="q-meta">Soru ${num} • ${q.type === "error" ? "Error Identification (Hatalı Kısmı Bul)" : "Sentence Completion"} • ${q.topic}</div>
      <div style="font-weight:600; margin-bottom:8px;">${q.q}</div>
      <div class="q-opts"></div>
      <button class="btn ghost sm show-rat-btn">Cevabı &amp; Mantığını Göster</button>
      <div class="rat-slot"></div>
    `;
    const optsEl = card.querySelector(".q-opts");
    const ratSlot = card.querySelector(".rat-slot");

    const reveal = (chosenIdx) => {
      if (card.dataset.locked) return;
      card.dataset.locked = "1";
      const btns = optsEl.querySelectorAll(".q-opt");
      btns.forEach((b, i) => {
        if (i === q.a) b.classList.add("correct");
        else if (i === chosenIdx) b.classList.add("wrong");
      });
      if (typeof chosenIdx === "number") {
        S.recordAnswer(q, chosenIdx === q.a, dayNum);
        $("mistakeBadge").textContent = Object.keys(S.get().mistakes).length;
      }
      ratSlot.innerHTML = `
        <div class="rationale-card">
          <div><strong>1. Doğru Cevap:</strong> ${q.opts[q.a]}</div>
          <div><strong>2. Neden Doğru?:</strong> ${q.whyCorrect}</div>
          <div><strong>3. Diğer Şıklar Neden Yanlış?:</strong> ${q.whyWrong}</div>
        </div>
      `;
      if (onAfterAnswer) onAfterAnswer(chosenIdx === q.a);
    };

    q.opts.forEach((o, i) => {
      const b = document.createElement("button");
      b.className = "q-opt";
      b.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
      b.onclick = () => reveal(i);
      optsEl.appendChild(b);
    });
    card.querySelector(".show-rat-btn").onclick = () => reveal(null);
    return card;
  }

  function renderVocabStep(day) {
    const st = S.get();
    $("dayStepContent").innerHTML = `
      <div class="vocab-grid">
        ${day.vocab.map((v, i) => `
          <div class="vocab-card">
            <div class="vocab-head">
              <span class="vocab-word">${v.word}</span>
              <span class="upgrade-tag">${v.upgrade}</span>
            </div>
            <div><strong>TR:</strong> ${v.tr}</div>
            <div class="muted small-note"><em>"${v.ex}"</em></div>
            <div class="btn-row">
              <button class="btn secondary sm speak-word-btn" data-idx="${i}">🔊 Telaffuz</button>
              <button class="btn ${st.vocabMastered[v.word] ? "ok" : "ghost"} sm master-word-btn" data-word="${v.word}">
                ${st.vocabMastered[v.word] ? "Öğrenildi ✓" : "Ezberledim"}
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    document.querySelectorAll(".speak-word-btn").forEach(b => {
      b.onclick = () => {
        const w = day.vocab[Number(b.dataset.idx)];
        Speech.speak(`${w.word}. ${w.ex}`, { rate: 0.92 });
      };
    });
    document.querySelectorAll(".master-word-btn").forEach(b => {
      b.onclick = () => {
        const w = b.dataset.word;
        st.vocabMastered[w] = !st.vocabMastered[w];
        S.save();
        renderVocabStep(day);
      };
    });
  }

  function renderLabStep(day) {
    const st = S.get();
    const silent = st.silentOffice || !Speech.isTtsSupported();
    const box = $("dayStepContent");
    box.innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2>Reading: ${day.reading.title}</h2>
          <span class="pill-tag">Evidence Highlighter Aktif</span>
        </div>
        <div id="readingPassage" class="passage-box">${day.reading.text}</div>
        <div id="readingQuestions"></div>
      </div>

      <div class="card mt-lg">
        <div class="card-head">
          <h2>Listening: ${day.listening.title}</h2>
          <label class="inline-field"><input type="checkbox" id="oneShotToggle" /> Gerçek iTEP Modu (Tek Dinleme Kilidi)</label>
        </div>
        ${silent ? `
          <div class="trap-box"><strong>Sessiz Ofis Modu:</strong> Ses çıkışı kapalı/engelli. Metni zamanlayıcıyla okuyarak soruları yanıtlayabilirsin.</div>
          <div class="passage-box">${day.listening.script}</div>
        ` : `
          <div class="btn-row" style="margin-bottom:10px;">
            <select id="ttsAccent" style="width:auto;"><option value="en-US">US English</option><option value="en-GB">UK English</option></select>
            <select id="ttsRate" style="width:auto;"><option value="0.9">0.9x</option><option value="1" selected>1.0x</option><option value="1.15">1.15x</option></select>
            <button id="playListenBtn" class="btn primary sm">▶ Dinle</button>
            <button id="stopListenBtn" class="btn secondary sm">⏹ Durdur</button>
          </div>
        `}
        <textarea id="listenNotes" rows="3" placeholder="Dinlerken anahtar kelimeleri ve sayıları buraya not al..."></textarea>
        <div id="listeningQuestions" class="mt-lg"></div>
        <details class="mt-lg"><summary style="cursor:pointer; color:var(--accent); font-weight:600;">Tam Konuşma Metni (Transcript)</summary>
          <p class="muted small-note" style="margin-top:6px;">${day.listening.script}</p>
        </details>
      </div>
    `;

    const rqBox = $("readingQuestions");
    day.reading.questions.forEach((rq, idx) => {
      const qc = document.createElement("div");
      qc.className = "q-card";
      qc.innerHTML = `<div style="font-weight:600; margin-bottom:6px;">R${idx + 1}. ${rq.q}</div><div class="q-opts"></div><div class="rat-slot"></div>`;
      rq.opts.forEach((o, i) => {
        const b = document.createElement("button");
        b.className = "q-opt";
        b.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
        b.onclick = () => {
          if (qc.dataset.done) return;
          qc.dataset.done = "1";
          qc.querySelectorAll(".q-opt").forEach((el, j) => {
            if (j === rq.a) el.classList.add("correct");
            else if (j === i) el.classList.add("wrong");
          });
          st.readingDone[day.day] = true;
          S.save();
          if (rq.evidence) {
            $("readingPassage").innerHTML = day.reading.text.replace(rq.evidence, `<mark class="evidence">${rq.evidence}</mark>`);
          }
          qc.querySelector(".rat-slot").innerHTML = `<div class="rationale-card"><strong>Kanıt &amp; Mantık:</strong> ${rq.why}</div>`;
        };
        qc.querySelector(".q-opts").appendChild(b);
      });
      rqBox.appendChild(qc);
    });

    if (!silent) {
      $("playListenBtn").onclick = () => {
        if ($("oneShotToggle").checked && listeningLockedPlayed[day.day]) return;
        listeningLockedPlayed[day.day] = true;
        if ($("oneShotToggle").checked) $("playListenBtn").disabled = true;
        Speech.speak(day.listening.script, {
          accent: $("ttsAccent").value,
          rate: Number($("ttsRate").value),
          onError: () => { st.silentOffice = true; S.save(); renderLabStep(day); }
        });
      };
      $("stopListenBtn").onclick = () => {
        if (!$("oneShotToggle").checked) Speech.stopSpeak();
      };
    }

    const lqBox = $("listeningQuestions");
    day.listening.questions.forEach((lq, idx) => {
      const qc = document.createElement("div");
      qc.className = "q-card";
      qc.innerHTML = `<div style="font-weight:600; margin-bottom:6px;">L${idx + 1}. ${lq.q}</div><div class="q-opts"></div><div class="rat-slot"></div>`;
      lq.opts.forEach((o, i) => {
        const b = document.createElement("button");
        b.className = "q-opt";
        b.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
        b.onclick = () => {
          if (qc.dataset.done) return;
          qc.dataset.done = "1";
          qc.querySelectorAll(".q-opt").forEach((el, j) => {
            if (j === lq.a) el.classList.add("correct");
            else if (j === i) el.classList.add("wrong");
          });
          st.listeningDone[day.day] = true;
          S.save();
          qc.querySelector(".rat-slot").innerHTML = `<div class="rationale-card"><strong>Çözüm:</strong> ${lq.why}</div>`;
        };
        qc.querySelector(".q-opts").appendChild(b);
      });
      lqBox.appendChild(qc);
    });
  }

  function renderStudioStep(day) {
    const st = S.get();
    const wPart = day.writing.part;
    const [minW, maxW] = wPart === 1 ? [50, 75] : [175, 225];
    const wSecs = wPart === 1 ? 300 : 1200;
    const sPart = day.speaking.part;
    const [prepS, speakS] = sPart === 1 ? [30, 45] : [45, 60];
    const goldenWords = day.vocab.map(v => v.word.toLowerCase());

    $("dayStepContent").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2>Writing Atölyesi — ${day.writing.title}</h2>
          <span class="pill-tag">Hedef: ${minW}–${maxW} kelime</span>
        </div>
        <p style="margin-bottom:10px;">${day.writing.prompt}</p>
        <div class="btn-row" style="margin-bottom:8px;">
          <button id="wStartBtn" class="btn primary sm">Başlat (${wPart === 1 ? "05:00" : "20:00"})</button>
          <button id="wFinishBtn" class="btn ok sm">Bitir &amp; Kaydet</button>
          <span class="pill-tag">Süre: <strong id="wClock">${wPart === 1 ? "05:00" : "20:00"}</strong></span>
        </div>
        <textarea id="wEditor" rows="7" placeholder="Yanıtını buraya İngilizce yaz..."></textarea>
        <div class="xray-bar">
          <span id="wCountPill" class="wc-pill warn">0 kelime</span>
          <span id="wHookPill" class="muted small-note">Günlük Kelime Kancası: 0/5</span>
          <span id="wRadarPill" class="muted small-note">C1 Bağlaç: 0</span>
        </div>
        <div id="wWeakAlert" class="muted small-note"></div>
        <div class="btn-row mt-lg">
          <button id="copyWritePromptBtn" class="btn secondary sm">Değerlendirme Promptunu Kopyala (Gemini)</button>
        </div>
        <div id="writeHistoryBox" class="mt-lg"></div>
      </div>

      <div class="card mt-lg">
        <div class="card-head">
          <h2>Speaking Simülatörü — ${day.speaking.title}</h2>
          <span class="pill-tag">Hazırlık ${prepS}sn • Konuşma ${speakS}sn</span>
        </div>
        <p style="margin-bottom:10px;">${day.speaking.prompt}</p>
        <div class="btn-row" style="margin-bottom:8px;">
          <button id="sStartBtn" class="btn primary sm">Simülasyonu Başlat</button>
          <button id="sStopBtn" class="btn secondary sm">Durdur</button>
          <span class="pill-tag">Durum: <strong id="sClock">Hazır</strong></span>
        </div>
        <div id="sStatus" class="muted small-note"></div>
        <textarea id="sTranscript" rows="4" placeholder="Konuşurken canlı transkript burada görünür (Sessiz Ofis Modunda manuel not yazabilirsin)..."></textarea>
        <div class="btn-row mt-lg">
          <button id="copySpeakPromptBtn" class="btn secondary sm">Speaking Değerlendirme Promptunu Kopyala</button>
        </div>
      </div>
    `;

    const updateXray = () => {
      const txt = $("wEditor").value.trim();
      const wc = txt ? txt.split(/\s+/).length : 0;
      const pill = $("wCountPill");
      pill.textContent = `${wc} kelime`;
      pill.className = "wc-pill " + (wc >= minW && wc <= maxW ? "ok" : "warn");

      const lower = txt.toLowerCase();
      const usedGold = goldenWords.filter(w => lower.includes(w));
      $("wHookPill").innerHTML = usedGold.length
        ? `<span class="ok-text">Altın Kelimeler (${usedGold.length}/5): ${usedGold.join(", ")} ✓</span>`
        : `Günlük Kelime Kancası: 0/5 (${goldenWords.slice(0, 3).join(", ")}...)`;

      const connectors = ["however", "although", "despite", "consequently", "therefore", "furthermore", "moreover", "whereas"];
      const usedConn = connectors.filter(c => lower.includes(c));
      $("wRadarPill").textContent = `C1 Bağlaç: ${usedConn.length}`;

      const weakMap = { very: "significantly/extremely", good: "effective/beneficial", bad: "detrimental/adverse", big: "substantial", thing: "factor/issue" };
      const foundWeak = Object.keys(weakMap).filter(w => new RegExp(`\\b${w}\\b`, "i").test(txt));
      $("wWeakAlert").innerHTML = foundWeak.length
        ? `<span style="color:var(--warn);">Zayıf Kelime Radarı: ${foundWeak.map(w => `<b>${w}</b> → ${weakMap[w]}`).join(" | ")}</span>`
        : "";
    };

    $("wEditor").oninput = updateXray;

    let wLeft = wSecs;
    $("wStartBtn").onclick = () => {
      if (writingTimer) clearInterval(writingTimer);
      $("wEditor").disabled = false;
      wLeft = wSecs;
      writingTimer = setInterval(() => {
        wLeft--;
        const mm = String(Math.floor(Math.max(0, wLeft) / 60)).padStart(2, "0");
        const ss = String(Math.max(0, wLeft) % 60).padStart(2, "0");
        $("wClock").textContent = `${mm}:${ss}`;
        if (wLeft <= 0) {
          clearInterval(writingTimer);
          $("wEditor").disabled = true;
        }
      }, 1000);
    };

    const saveWriting = () => {
      if (writingTimer) clearInterval(writingTimer);
      const txt = $("wEditor").value.trim();
      if (!txt) return;
      const wc = txt.split(/\s+/).length;
      st.writingHistory.unshift({ date: new Date().toLocaleDateString("tr-TR"), title: day.writing.title, part: wPart, wc, text: txt });
      st.writingHistory = st.writingHistory.slice(0, 30);
      S.save();
      renderWriteHistory();
    };
    $("wFinishBtn").onclick = saveWriting;

    $("copyWritePromptBtn").onclick = () => {
      const txt = $("wEditor").value.trim();
      const wc = txt ? txt.split(/\s+/).length : 0;
      const prompt = `Soru (iTEP Part ${wPart}): ${day.writing.prompt}\nSüre: ${wPart === 1 ? "5 dk" : "20 dk"} | Kelime: ${wc}\n\nMetnim:\n${txt}\n\nTalimat: Bu metni resmi iTEP Writing rubriğine göre 0-6 arası puanla; gramer hatalarımı listele, cümlelerimin daha profesyonel (C1) versiyonlarını yaz ve 3 maddede nasıl geliştireceğimi özetle.`;
      navigator.clipboard.writeText(prompt).then(() => alert("Değerlendirme promptu panoya kopyalandı!"));
    };

    const renderWriteHistory = () => {
      const h = st.writingHistory.slice(0, 4);
      $("writeHistoryBox").innerHTML = h.length
        ? `<h3>Son Kaydedilen Yazılar</h3>` + h.map(x => `<div class="muted small-note">• ${x.date} — ${x.title} (${x.wc} kelime)</div>`).join("")
        : "";
    };
    renderWriteHistory();

    // Speaking
    $("sStartBtn").onclick = () => {
      if (speakingTimer) clearInterval(speakingTimer);
      Speech.stopRecognition();
      let phase = "prep", left = prepS;
      $("sStatus").textContent = "Hazırlık aşaması: 3 anahtar kelime not al.";
      speakingTimer = setInterval(() => {
        left--;
        $("sClock").textContent = `${phase === "prep" ? "Hazırlık" : "Konuş"} ${Math.max(0, left)}sn`;
        if (left <= 0) {
          if (phase === "prep") {
            phase = "speak";
            left = speakS;
            Speech.playBeep();
            $("sStatus").textContent = "Konuşma başladı!";
            if (!st.silentOffice) {
              Speech.startRecognition({
                onText: (t) => { $("sTranscript").value = t; },
                onStatus: (msg) => { $("sStatus").textContent = msg; }
              });
            } else {
              $("sStatus").textContent = "Sessiz Ofis Modu: Süre boyunca yanıtını not alabilirsin.";
            }
          } else {
            clearInterval(speakingTimer);
            Speech.stopRecognition();
            $("sClock").textContent = "Tamamlandı";
            st.speakingDone[day.day] = true;
            S.save();
          }
        }
      }, 1000);
    };
    $("sStopBtn").onclick = () => {
      if (speakingTimer) clearInterval(speakingTimer);
      Speech.stopRecognition();
      $("sClock").textContent = "Durduruldu";
    };
    $("copySpeakPromptBtn").onclick = () => {
      const tr = $("sTranscript").value.trim();
      const prompt = `Soru (iTEP Speaking Part ${sPart}): ${day.speaking.prompt}\nKonuşma Süresi: ${speakS} sn\n\nTranskriptim:\n${tr}\n\nTalimat: Bu cevabı resmi iTEP Speaking rubriğine göre 0-6 arası puanla; akıcılık/yapı (PREP) hatalarını göster ve C1 seviyesinde örnek konuşma metni yaz.`;
      navigator.clipboard.writeText(prompt).then(() => alert("Speaking promptu panoya kopyalandı!"));
    };
  }

  /* MISTAKE BOOK */
  function renderMistakeBook() {
    const st = S.get();
    const entries = Object.entries(st.mistakes);
    const list = $("mistakeList");
    if (!entries.length) {
      list.innerHTML = `<div class="muted" style="padding:12px 0;">Harika! Hata defterin şu an tamamen temiz.</div>`;
      return;
    }
    list.innerHTML = entries.map(([id, m]) => `
      <div class="example-item bad">
        <strong>Gün ${m.day} • ${m.topic}</strong> (Üst üste doğru: ${m.streak}/2) — Soru ID: ${id}
      </div>
    `).join("");

    $("startMistakeQuizBtn").onclick = () => {
      list.innerHTML = "";
      entries.forEach(([id, m], idx) => {
        const dayObj = window.ITEP_DATA.days[m.day];
        const q = dayObj && dayObj.questions.find(x => x.id === id);
        if (q) list.appendChild(createQuestionCard(q, idx + 1, m.day));
      });
    };
  }

  /* SYNC & PIN MODAL */
  function bindSyncModal() {
    $("syncModalBtn").onclick = () => {
      $("syncCodeArea").value = S.exportBase64();
      $("syncStatus").textContent = "";
      $("syncModal").classList.remove("hidden");
    };
    $("closeSyncBtn").onclick = () => $("syncModal").classList.add("hidden");
    $("copySyncCodeBtn").onclick = () => {
      const code = S.exportBase64();
      $("syncCodeArea").value = code;
      navigator.clipboard.writeText(code).then(() => {
        $("syncStatus").textContent = "Sync kodu panoya kopyalandı!";
      });
    };
    $("applySyncCodeBtn").onclick = () => {
      try {
        S.importBase64($("syncCodeArea").value);
        $("syncStatus").textContent = "İlerleme başarıyla yüklendi!";
        renderDashboard();
      } catch (e) {
        $("syncStatus").textContent = "Hata: " + e.message;
      }
    };
    $("exportJsonBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(S.get(), null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `itep-mastery-yedek-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    };
    $("importJsonInput").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          S.importJSON(reader.result);
          $("syncStatus").textContent = "JSON yedeği yüklendi!";
          renderDashboard();
        } catch (err) {
          $("syncStatus").textContent = "Hata: " + err.message;
        }
      };
      reader.readAsText(file);
    };
    $("savePinBtn").onclick = () => {
      const val = $("newPinInput").value.trim();
      if (val && !/^\d{4}$/.test(val)) {
        $("syncStatus").textContent = "PIN 4 rakamdan oluşmalıdır (veya boş bırakın).";
        return;
      }
      S.get().pin = val;
      S.save();
      $("syncStatus").textContent = val ? "4 haneli yerel PIN kaydedildi." : "PIN kilidi kapatıldı.";
    };
  }

  document.addEventListener("DOMContentLoaded", init);
})();
