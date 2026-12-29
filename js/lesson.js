window.LessonUI = (() => {
  const U = () => window.UIHelpers;
  const S = () => window.AppState;
  const Speech = () => window.SpeechEngine;

  let vocabViewMode = "cards"; // "cards" | "flash"
  let flashIndex = 0;
  let flashFlipped = false;
  let paceEnabled = false;
  let showAllIn10Min = false;
  let showWritingModel = null; // null = auto (open for weeks 1-2, closed later unless clicked)

  function renderHeader(day, activeStep, { onStepChange, onDayChange, onComplete }) {
    const h = U();
    const st = S().get();
    h.$("lessonWeekLabel").textContent = `${day.week}. Hafta • ${day.category}`;
    h.$("lessonTitle").textContent = `Gün ${day.day}: ${day.title}`;
    h.$("completeDayBtn").textContent = st.completedDays.includes(day.day) ? "Tamamlandı ✓" : "Günü Tamamla ✓";
    h.$("prevDayBtn").disabled = day.day <= 1;
    h.$("nextDayBtn").disabled = !window.ITEP_DATA.days[day.day + 1];

    h.$("prevDayBtn").onclick = () => { if (day.day > 1) onDayChange(day.day - 1); };
    h.$("nextDayBtn").onclick = () => { if (window.ITEP_DATA.days[day.day + 1]) onDayChange(day.day + 1); };
    h.$("completeDayBtn").onclick = () => onComplete(day);

    document.querySelectorAll(".step-tab").forEach((tab) => {
      const active = tab.dataset.step === activeStep;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.onclick = () => onStepChange(tab.dataset.step);
    });

    renderMockTimersIfNeeded(day);
  }

  function renderMockTimersIfNeeded(day) {
    const h = U();
    const bar = h.$("mockTimerBar");
    if (!bar) return;
    if (day.day !== 40 && day.day !== 42) {
      bar.innerHTML = "";
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    const sections = [
      { key: "g", label: "Grammar", secs: 600 },
      { key: "r", label: "Reading", secs: 1200 },
      { key: "l", label: "Listening", secs: 1200 },
      { key: "w", label: "Writing", secs: 1500 },
      { key: "s", label: "Speaking", secs: 300 }
    ];
    let activeTimer = null;
    bar.innerHTML = `
      <div class="mock-timer-inner">
        <strong>Resmi iTEP Bölüm Sayaçları (80 dk):</strong>
        <div class="btn-row">
          ${sections.map((s) => `<button type="button" class="btn secondary sm" data-mock-sec="${s.secs}" data-mock-lbl="${s.label}">${s.label} (${h.formatMMSS(s.secs)})</button>`).join("")}
          <span class="pill-tag">Aktif: <strong id="mockClockDisp">—</strong></span>
          <button type="button" id="mockStopBtn" class="btn ghost sm">Durdur</button>
        </div>
      </div>
    `;
    bar.querySelectorAll("[data-mock-sec]").forEach((btn) => {
      btn.onclick = () => {
        h.clearTimer(activeTimer);
        let left = Number(btn.dataset.mockSec);
        const lbl = btn.dataset.mockLbl;
        h.$("mockClockDisp").textContent = `${lbl} ${h.formatMMSS(left)}`;
        activeTimer = h.registerTimer(setInterval(() => {
          left--;
          h.$("mockClockDisp").textContent = `${lbl} ${h.formatMMSS(left)}`;
          if (left <= 0) {
            h.clearTimer(activeTimer);
            Speech().playBeep();
          }
        }, 1000));
      };
    });
    h.$("mockStopBtn").onclick = () => {
      h.clearTimer(activeTimer);
      h.$("mockClockDisp").textContent = "Durduruldu";
    };
  }

  function renderStep(day, activeStep, { onStepChange }) {
    const h = U();
    h.cleanupActiveMedia();
    if (activeStep === "summary") renderSummaryStep(day, onStepChange);
    else if (activeStep === "drill") renderDrillStep(day);
    else if (activeStep === "vocab") renderVocabStep(day);
    else if (activeStep === "lab") renderLabStep(day);
    else if (activeStep === "studio") renderStudioStep(day);
  }

  function renderSummaryStep(day, onStepChange) {
    const h = U();
    const bossHtml = day.isBossFight && day.bossScenario ? `
      <div class="trap-box">
        <strong>${h.escapeHtml(day.bossScenario.title)}</strong>
        <p style="margin-top:6px;">${h.escapeHtml(day.bossScenario.brief)}</p>
      </div>` : "";
    const overviewHtml = day.lesson.overview ? `
      <div class="overview-box">
        <strong>Konu Mantığı (Sıfırdan Anlatım):</strong>
        <p style="margin-top:6px;">${day.lesson.overview}</p>
      </div>` : "";
    const tableHtml = day.lesson.quickTable ? `
      <table class="summary-table">
        <thead><tr>${day.lesson.quickTable.headers.map((x) => `<th>${h.escapeHtml(x)}</th>`).join("")}</tr></thead>
        <tbody>${day.lesson.quickTable.rows.map((row) => `<tr>${row.map((c) => `<td>${h.escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>` : "";

    h.$("dayStepContent").innerHTML = `
      <div class="card">
        ${bossHtml}
        ${overviewHtml}
        <div class="formula-box">${h.escapeHtml(day.lesson.formula)}</div>
        ${tableHtml}
        <h3>Kuralın Özü</h3>
        <ul style="padding-left:18px; margin-bottom:12px;">
          ${day.lesson.rules.map((r) => `<li>${h.escapeHtml(r)}</li>`).join("")}
        </ul>
        <div class="trap-box">
          <strong>iTEP Sınav Tuzağı:</strong>
          <ul style="padding-left:18px; margin-top:4px;">
            ${day.lesson.traps.map((t) => `<li>${h.escapeHtml(t)}</li>`).join("")}
          </ul>
        </div>
        <h3>Doğru vs. Yanlış Örnekler</h3>
        ${day.lesson.examples.map((ex) => ex.ok
          ? `<div class="example-item">✓ <strong>${h.escapeHtml(ex.text)}</strong><div class="muted small-note">${h.escapeHtml(ex.note)}</div></div>`
          : `<div class="example-item bad">✕ <s>${h.escapeHtml(ex.text)}</s> → <strong>${h.escapeHtml(ex.fix)}</strong></div>`
        ).join("")}
        <div class="btn-row mt-lg">
          <button type="button" class="btn primary" id="goToDrillBtn">Bu Konuyu Pekiştir (${day.questions.length} Soru) →</button>
        </div>
      </div>
    `;
    h.$("goToDrillBtn").onclick = () => onStepChange("drill");
  }

  function parseErrorSegments(text) {
    const markerRe = /\[([A-D])\]\s*/g;
    const matches = [...text.matchAll(markerRe)];
    if (matches.length !== 4) return null;
    const segments = [];
    for (let i = 0; i < 4; i++) {
      const start = matches[i].index + matches[i][0].length;
      const end = i < 3 ? matches[i + 1].index : text.length;
      const fullSlice = text.slice(start, end).trim();
      const raw = fullSlice.replace(/[.,;?!]+$/, "");
      segments.push({ letter: matches[i][1], text: raw, fullSlice });
    }
    return { prefix: text.slice(0, matches[0].index), segments };
  }

  function createQuestionCard(q, num, dayNum, onAfterAnswer, opts = {}) {
    const h = U();
    const card = document.createElement("div");
    card.className = "q-card";
    const parsedErr = q.type === "error" ? parseErrorSegments(q.q) : null;
    const displayOpts = parsedErr ? parsedErr.segments.map((s) => s.text) : q.opts;

    const questionHtml = parsedErr
      ? `<div class="err-sentence">${h.escapeHtml(parsedErr.prefix)}${parsedErr.segments.map((s, i) =>
          `<button type="button" class="err-seg" data-idx="${i}" title="Hatalı olduğunu düşünüyorsan tıkla"><span class="err-badge">${s.letter}</span>${h.escapeHtml(s.fullSlice)}</button>`
        ).join(" ")}</div><div class="muted small-note" style="margin-bottom:8px;">Cümledeki hatalı parçaya doğrudan tıklayabilir veya aşağıdan seçebilirsin:</div>`
      : `<div style="font-weight:600; margin-bottom:8px;">${h.escapeHtml(q.q)}</div>`;

    const paceHtml = opts.showPace ? `<div class="pace-bar"><div class="pace-fill" style="width:100%"></div><span class="pace-label">24 sn</span></div>` : "";

    card.innerHTML = `
      <div class="q-meta">Soru ${num} • ${q.type === "error" ? "Hatalı Kısmı Bul (Cümle İçi)" : "Boşluk Doldurma"} • ${h.escapeHtml(q.topic)}</div>
      ${paceHtml}
      ${questionHtml}
      <div class="q-opts"></div>
      <button type="button" class="btn ghost sm show-rat-btn">Cevabı &amp; Detaylı Açıklamayı Göster</button>
      <div class="rat-slot"></div>
    `;

    let paceTimer = null;
    if (opts.showPace) {
      const fill = card.querySelector(".pace-fill");
      const lbl = card.querySelector(".pace-label");
      let left = 24;
      const startBtn = () => {
        if (paceTimer || card.dataset.locked) return;
        paceTimer = h.registerTimer(setInterval(() => {
          left--;
          if (left <= 0) {
            left = 0;
            h.clearTimer(paceTimer);
            paceTimer = null;
            lbl.textContent = "Süre doldu";
            fill.style.width = "0%";
            fill.classList.add("over");
          } else {
            lbl.textContent = `${left} sn`;
            fill.style.width = `${(left / 24) * 100}%`;
            if (left <= 6) fill.classList.add("over");
          }
        }, 1000));
      };
      card.addEventListener("pointerenter", startBtn, { once: true });
      card.addEventListener("click", startBtn, { once: true });
    }

    const optsEl = card.querySelector(".q-opts");
    const ratSlot = card.querySelector(".rat-slot");
    const segEls = card.querySelectorAll(".err-seg");

    const reveal = (chosenIdx) => {
      if (card.dataset.locked) return;
      card.dataset.locked = "1";
      h.clearTimer(paceTimer);
      const btns = optsEl.querySelectorAll(".q-opt");
      btns.forEach((b, i) => {
        if (i === q.a) b.classList.add("correct");
        else if (i === chosenIdx) b.classList.add("wrong");
      });
      segEls.forEach((seg, i) => {
        if (i === q.a) seg.classList.add("correct");
        else if (i === chosenIdx) seg.classList.add("wrong");
      });
      let srsRes = null;
      if (typeof chosenIdx === "number") {
        srsRes = S().recordAnswer(q, chosenIdx === q.a, dayNum);
        const badge = h.$("mistakeBadge");
        if (badge) badge.textContent = Object.keys(S().get().mistakes).length;
      }
      const correctLabel = parsedErr ? `${String.fromCharCode(65 + q.a)}) ${displayOpts[q.a]}` : displayOpts[q.a];
      let srsNote = "";
      if (srsRes?.srsStatus === "first_pass") srsNote = "<div><strong>SRS Takip:</strong> İlk tekrar tamam! 24 saat sonra tekrar doğru çözünce Hata Defterinden silinecek.</div>";
      else if (srsRes?.srsStatus === "wait_24h") srsNote = "<div><strong>SRS Takip:</strong> İlk tekrar tamam, yarın (24 saat sonra) tekrar doğrulayınca silinecek.</div>";
      else if (srsRes?.srsStatus === "graduated") srsNote = "<div class='ok-text'><strong>SRS Takip:</strong> 24 saat arayla 2 kez doğru! Bu soru Hata Defterinden silindi ✓</div>";

      ratSlot.innerHTML = `
        <div class="rationale-card">
          <div><strong>1. Doğru Cevap:</strong> ${h.escapeHtml(correctLabel)}</div>
          <div><strong>2. Neden Doğru?:</strong> ${h.escapeHtml(q.whyCorrect)}</div>
          <div><strong>3. Diğer Şıklar Neden Yanlış?:</strong> ${h.escapeHtml(q.whyWrong)}</div>
          ${q.tip ? `<div><strong>4. Hızlı İpucu:</strong> ${h.escapeHtml(q.tip)}</div>` : ""}
          ${srsNote}
        </div>
      `;
      if (onAfterAnswer) onAfterAnswer(chosenIdx === q.a, srsRes);
    };

    displayOpts.forEach((o, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "q-opt";
      b.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
      b.onclick = () => reveal(i);
      optsEl.appendChild(b);
    });
    segEls.forEach((seg) => {
      seg.onclick = () => reveal(Number(seg.dataset.idx));
    });
    card.querySelector(".show-rat-btn").onclick = () => reveal(null);
    return card;
  }

  function renderDrillStep(day) {
    const h = U();
    const st = S().get();
    const box = h.$("dayStepContent");
    box.innerHTML = "";

    const is10 = st.energyMode === "10" && !showAllIn10Min && day.questions.length > 5;
    const questions = is10 ? day.questions.slice(0, 5) : day.questions;

    const bar = document.createElement("div");
    bar.className = "card drill-toolbar";
    bar.innerHTML = `
      <div class="btn-row" style="justify-content:space-between; width:100%;">
        <span class="muted small-note">
          ${is10 ? `<strong>10 dk Mola Modu:</strong> İlk 5 soru gösteriliyor (${day.questions.length} toplam).` : `<strong>${questions.length} soru</strong> hazır (Gerçek iTEP hızı: 24 sn/soru).`}
        </span>
        <div class="btn-row">
          <button type="button" id="togglePaceBtn" class="btn ${paceEnabled ? "warn" : "secondary"} sm" aria-pressed="${paceEnabled}">
            ⏱ 24 sn Tempo ${paceEnabled ? "Açık" : "Kapalı"}
          </button>
          ${is10 ? `<button type="button" id="showAllQsBtn" class="btn ghost sm">Tüm Soruları Göster (${day.questions.length})</button>` : ""}
        </div>
      </div>
    `;
    box.appendChild(bar);

    questions.forEach((q, idx) => {
      box.appendChild(createQuestionCard(q, idx + 1, day.day, null, { showPace: paceEnabled }));
    });

    h.$("togglePaceBtn").onclick = () => {
      paceEnabled = !paceEnabled;
      renderDrillStep(day);
    };
    const showAllBtn = h.$("showAllQsBtn");
    if (showAllBtn) {
      showAllBtn.onclick = () => {
        showAllIn10Min = true;
        renderDrillStep(day);
      };
    }

    // 45 dk Kamp extra: Mistake review block
    if (st.energyMode === "45") {
      const mistakes = Object.entries(st.mistakes).slice(0, 3);
      if (mistakes.length) {
        const extra = document.createElement("div");
        extra.className = "card mt-lg";
        extra.innerHTML = `<h3>45 dk Derin Kamp Ekstrası: Hata Defterinden Hızlı Tekrar (${mistakes.length})</h3>`;
        mistakes.forEach(([id, m], i) => {
          const dObj = window.ITEP_DATA.days[m.day];
          const mq = dObj && dObj.questions.find((x) => x.id === id);
          if (mq) extra.appendChild(createQuestionCard(mq, i + 1, m.day));
        });
        box.appendChild(extra);
      }
    }
  }

  function renderVocabStep(day) {
    const h = U();
    const st = S().get();
    const box = h.$("dayStepContent");
    const head = `
      <div class="card" style="margin-bottom:12px;">
        <div class="btn-row" style="justify-content:space-between;">
          <strong>5 Altın Kelime — Gün ${day.day}</strong>
          <div class="btn-row">
            <button type="button" id="vocabCardsBtn" class="btn ${vocabViewMode === "cards" ? "primary" : "secondary"} sm">Kart Listesi</button>
            <button type="button" id="vocabFlashBtn" class="btn ${vocabViewMode === "flash" ? "primary" : "secondary"} sm">Flashcard Modu</button>
          </div>
        </div>
      </div>
    `;

    if (vocabViewMode === "flash") {
      const idx = flashIndex % day.vocab.length;
      const v = day.vocab[idx];
      box.innerHTML = head + `
        <div class="card flashcard-wrap">
          <div class="muted small-note" style="margin-bottom:8px;">Kart ${idx + 1} / ${day.vocab.length} — Anlamını tahmin et, sonra karta tıkla!</div>
          <button type="button" id="flashCardBtn" class="flashcard ${flashFlipped ? "flipped" : ""}">
            <div class="flashcard-word">${h.escapeHtml(v.word)}</div>
            ${flashFlipped
              ? `<div class="flashcard-back"><div><strong>TR:</strong> ${h.escapeHtml(v.tr)}</div><div class="upgrade-tag" style="margin:6px 0;">${h.escapeHtml(v.upgrade)}</div><div class="muted small-note"><em>"${h.escapeHtml(v.ex)}"</em></div></div>`
              : `<div class="muted small-note">Türkçe anlamını görmek için dokun</div>`}
          </button>
          <div class="btn-row mt-lg" style="justify-content:center;">
            <button type="button" id="flashPrevBtn" class="btn secondary sm">← Önceki</button>
            <button type="button" id="flashSpeakBtn" class="btn secondary sm">🔊 Telaffuz</button>
            <button type="button" id="flashMasterBtn" class="btn ${st.vocabMastered[v.word] ? "ok" : "ghost"} sm">${st.vocabMastered[v.word] ? "Öğrenildi ✓" : "Ezberledim"}</button>
            <button type="button" id="flashNextBtn" class="btn primary sm">Sonraki →</button>
          </div>
        </div>
      `;
      h.$("flashCardBtn").onclick = () => { flashFlipped = !flashFlipped; renderVocabStep(day); };
      h.$("flashPrevBtn").onclick = () => { flashIndex = (idx - 1 + day.vocab.length) % day.vocab.length; flashFlipped = false; renderVocabStep(day); };
      h.$("flashNextBtn").onclick = () => { flashIndex = (idx + 1) % day.vocab.length; flashFlipped = false; renderVocabStep(day); };
      h.$("flashSpeakBtn").onclick = () => Speech().speak(`${v.word}. ${v.ex}`, { rate: 0.92 });
      h.$("flashMasterBtn").onclick = () => { st.vocabMastered[v.word] = !st.vocabMastered[v.word]; S().save(); renderVocabStep(day); };
    } else {
      box.innerHTML = head + `
        <div class="vocab-grid">
          ${day.vocab.map((v, i) => `
            <div class="vocab-card">
              <div class="vocab-head">
                <span class="vocab-word">${h.escapeHtml(v.word)}</span>
                <span class="upgrade-tag">${h.escapeHtml(v.upgrade)}</span>
              </div>
              <div><strong>TR:</strong> ${h.escapeHtml(v.tr)}</div>
              <div class="muted small-note"><em>"${h.escapeHtml(v.ex)}"</em></div>
              <div class="btn-row">
                <button type="button" class="btn secondary sm speak-word-btn" data-idx="${i}">🔊 Telaffuz</button>
                <button type="button" class="btn ${st.vocabMastered[v.word] ? "ok" : "ghost"} sm master-word-btn" data-word="${h.escapeHtml(v.word)}">
                  ${st.vocabMastered[v.word] ? "Öğrenildi ✓" : "Ezberledim"}
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      `;
      box.querySelectorAll(".speak-word-btn").forEach((b) => {
        b.onclick = () => {
          const w = day.vocab[Number(b.dataset.idx)];
          Speech().speak(`${w.word}. ${w.ex}`, { rate: 0.92 });
        };
      });
      box.querySelectorAll(".master-word-btn").forEach((b) => {
        b.onclick = () => {
          const w = b.dataset.word;
          st.vocabMastered[w] = !st.vocabMastered[w];
          S().save();
          renderVocabStep(day);
        };
      });
    }

    h.$("vocabCardsBtn").onclick = () => { vocabViewMode = "cards"; renderVocabStep(day); };
    h.$("vocabFlashBtn").onclick = () => { vocabViewMode = "flash"; flashFlipped = false; renderVocabStep(day); };
  }

  function renderLabStep(day) {
    const h = U();
    const st = S().get();
    const silent = st.silentOffice || !Speech().isTtsSupported();
    if (st.silentOffice) S().enqueueCommute(day.day, "listening");

    const answeredListenIds = new Set();
    const box = h.$("dayStepContent");
    box.innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2>Reading: ${h.escapeHtml(day.reading.title)}</h2>
          <span class="pill-tag">Evidence Highlighter Aktif</span>
        </div>
        <div id="readingPassage" class="passage-box">${h.escapeHtml(day.reading.text)}</div>
        <div id="readingQuestions"></div>
      </div>

      <div class="card mt-lg">
        <div class="card-head">
          <h2>Listening: ${h.escapeHtml(day.listening.title)}</h2>
          <label class="inline-field"><input type="checkbox" id="oneShotToggle" /> Gerçek iTEP Modu (Tek Dinleme Kilidi)</label>
        </div>
        ${silent ? `
          <div class="trap-box">
            <strong>Sessiz Ofis Modu:</strong> Ses çıkışı kapalı. Bu görev <strong>Servis / Akşam Kulaklık Kuyruğu</strong>na eklendi — telefon veya tablette kulaklıkla çözebilirsin!
          </div>
          <div class="passage-box">${h.escapeHtml(day.listening.script)}</div>
        ` : `
          <div class="btn-row" style="margin-bottom:10px;">
            <label class="sr-only" for="ttsAccent">Aksan</label>
            <select id="ttsAccent" style="width:auto;"><option value="en-US">US English</option><option value="en-GB">UK English</option></select>
            <label class="sr-only" for="ttsRate">Hız</label>
            <select id="ttsRate" style="width:auto;"><option value="0.8">0.8x Yavaş</option><option value="0.95" selected>0.95x Normal</option><option value="1.15">1.15x Hızlı</option></select>
            <button type="button" id="playListenBtn" class="btn primary sm">▶ Dinle</button>
            <button type="button" id="stopListenBtn" class="btn secondary sm">⏹ Durdur</button>
          </div>
        `}
        <textarea id="listenNotes" rows="3" aria-label="Listening notları" placeholder="Dinlerken anahtar kelimeleri ve sayıları buraya not al..."></textarea>
        <div id="listeningQuestions" class="mt-lg"></div>
        <div id="transcriptWrap" class="mt-lg"></div>
      </div>
    `;

    const renderTranscriptArea = () => {
      const wrap = h.$("transcriptWrap");
      if (!wrap) return;
      const locked = h.$("oneShotToggle")?.checked && answeredListenIds.size < day.listening.questions.length;
      if (locked) {
        wrap.innerHTML = `<div class="muted small-note">🔒 Gerçek iTEP Modu aktif: Tüm dinleme sorularını (${answeredListenIds.size}/${day.listening.questions.length}) yanıtlayınca metin açılır.</div>`;
      } else {
        wrap.innerHTML = `
          <details>
            <summary style="cursor:pointer; color:var(--accent); font-weight:600;">Tam Konuşma Metni (Transcript)</summary>
            <p class="muted small-note" style="margin-top:6px;">${h.escapeHtml(day.listening.script)}</p>
          </details>
        `;
      }
    };

    const rqBox = h.$("readingQuestions");
    day.reading.questions.forEach((rq, idx) => {
      const qc = document.createElement("div");
      qc.className = "q-card";
      qc.innerHTML = `<div style="font-weight:600; margin-bottom:6px;">R${idx + 1}. ${h.escapeHtml(rq.q)}</div><div class="q-opts"></div><div class="rat-slot"></div>`;
      rq.opts.forEach((o, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "q-opt";
        b.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
        b.onclick = () => {
          if (qc.dataset.locked) return;
          qc.dataset.locked = "1";
          qc.querySelectorAll(".q-opt").forEach((x, j) => {
            if (j === rq.a) x.classList.add("correct");
            else if (j === i) x.classList.add("wrong");
          });
          S().recordReadingAnswer(rq.id, i === rq.a, day.day);
          if (rq.evidence) {
            const p = h.$("readingPassage");
            p.innerHTML = h.escapeHtml(day.reading.text).replace(h.escapeHtml(rq.evidence), `<mark>${h.escapeHtml(rq.evidence)}</mark>`);
          }
          qc.querySelector(".rat-slot").innerHTML = `<div class="rationale-card"><strong>Kanıt &amp; Açıklama:</strong> ${h.escapeHtml(rq.why)}</div>`;
        };
        qc.querySelector(".q-opts").appendChild(b);
      });
      rqBox.appendChild(qc);
    });

    const playBtn = h.$("playListenBtn");
    if (playBtn) {
      const updateLockUi = () => {
        const lockedNow = h.$("oneShotToggle").checked && Boolean(st.listeningLockedPlayed[day.day]);
        playBtn.disabled = lockedNow;
        playBtn.textContent = lockedNow ? "🔒 Tek Dinleme Kullanıldı" : "▶ Dinle";
      };
      updateLockUi();
      h.$("oneShotToggle").onchange = () => { updateLockUi(); renderTranscriptArea(); };

      playBtn.onclick = () => {
        if (h.$("oneShotToggle").checked && st.listeningLockedPlayed[day.day]) return;
        if (h.$("oneShotToggle").checked) {
          st.listeningLockedPlayed[day.day] = true;
          S().save();
        }
        updateLockUi();
        Speech().speak(day.listening.script, {
          accent: h.$("ttsAccent").value,
          rate: Number(h.$("ttsRate").value),
          onError: () => {
            st.silentOffice = true;
            S().save();
            renderLabStep(day);
          }
        });
      };
      h.$("stopListenBtn").onclick = () => Speech().stopSpeak();
    } else {
      h.$("oneShotToggle").onchange = renderTranscriptArea;
    }

    const lqBox = h.$("listeningQuestions");
    day.listening.questions.forEach((lq, idx) => {
      const qc = document.createElement("div");
      qc.className = "q-card";
      qc.innerHTML = `<div style="font-weight:600; margin-bottom:6px;">L${idx + 1}. ${h.escapeHtml(lq.q)}</div><div class="q-opts"></div><div class="rat-slot"></div>`;
      lq.opts.forEach((o, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "q-opt";
        b.textContent = `${String.fromCharCode(65 + i)}) ${o}`;
        b.onclick = () => {
          if (qc.dataset.locked) return;
          qc.dataset.locked = "1";
          answeredListenIds.add(lq.id);
          qc.querySelectorAll(".q-opt").forEach((x, j) => {
            if (j === lq.a) x.classList.add("correct");
            else if (j === i) x.classList.add("wrong");
          });
          S().recordListeningAnswer(lq.id, i === lq.a, day.day);
          if (answeredListenIds.size >= day.listening.questions.length) {
            S().resolveCommute(day.day, "listening");
          }
          qc.querySelector(".rat-slot").innerHTML = `<div class="rationale-card"><strong>Açıklama:</strong> ${h.escapeHtml(lq.why)}</div>`;
          renderTranscriptArea();
        };
        qc.querySelector(".q-opts").appendChild(b);
      });
      lqBox.appendChild(qc);
    });

    renderTranscriptArea();
  }

  function renderStudioStep(day) {
    const h = U();
    const st = S().get();
    const wPart = day.writing.part || 1;
    const sPart = day.speaking.part || 1;
    const [minW, maxW, wSecs] = wPart === 1 ? [50, 75, 300] : [175, 225, 1200];
    const [prepS, speakS] = sPart === 1 ? [30, 45] : [45, 60];
    const goldenWords = day.vocab.map((v) => v.word);
    const defaultModelOpen = showWritingModel === null ? day.week <= 2 : showWritingModel;
    const canRec = Speech().isRecorderSupported() && !st.silentOffice;

    if (st.silentOffice) S().enqueueCommute(day.day, "speaking");

    const modelBlock = day.writing.modelAnswer ? `
      <div class="btn-row" style="margin-bottom:8px;">
        <button type="button" id="toggleModelBtn" class="btn secondary sm" aria-expanded="${defaultModelOpen}">
          ${defaultModelOpen ? "Örnek Cevabı & İskeleti Gizle" : "Örnek Cevabı & İskeleti Göster"}
        </button>
      </div>
      <div id="modelAnswerPanel" class="model-box ${defaultModelOpen ? "" : "hidden"}">
        <div class="card-head" style="margin-bottom:4px;">
          <strong>Örnek Cevap &amp; Kalıp (Önce İncele, Sonra Tekrar Et)</strong>
          <span class="upgrade-tag">Rehberli</span>
        </div>
        <div class="model-en">${h.escapeHtml(day.writing.modelAnswer)}</div>
        ${day.writing.modelTr ? `<div class="model-tr"><strong>Türkçe Anlamı:</strong> ${h.escapeHtml(day.writing.modelTr)}</div>` : ""}
        ${day.writing.guidedSteps ? `<ul class="template-list">${day.writing.guidedSteps.map((s) => `<li>${h.escapeHtml(s)}</li>`).join("")}</ul>` : ""}
        <button type="button" id="copyModelToEditorBtn" class="btn secondary sm">Örnek Cevabı Editöre Aktar (Üzerinden Değiştir)</button>
      </div>
    ` : "";

    h.$("dayStepContent").innerHTML = `
      <div class="card">
        <div class="card-head">
          <h2>Writing Atölyesi — ${h.escapeHtml(day.writing.title)}</h2>
          <span class="pill-tag">Hedef: ${minW}–${maxW} kelime</span>
        </div>
        <p style="margin-bottom:10px;">${h.escapeHtml(day.writing.prompt)}</p>
        ${modelBlock}
        <div class="btn-row" style="margin-bottom:8px;">
          <button type="button" id="wStartBtn" class="btn primary sm">Süreyi Başlat (${wPart === 1 ? "05:00" : "20:00"})</button>
          <button type="button" id="wFinishBtn" class="btn ok sm">Bitir &amp; Kaydet</button>
          <span class="pill-tag">Süre: <strong id="wClock">${wPart === 1 ? "05:00" : "20:00"}</strong></span>
          <label class="inline-field" style="margin-top:0;">
            <span>AI Puanı (0–6):</span>
            <input id="wRubricInput" type="number" min="0" max="6" step="0.5" placeholder="—" style="width:68px;" value="${st.writingRubricScores[day.day] ?? ""}" />
          </label>
        </div>
        <textarea id="wEditor" rows="7" aria-label="Writing editörü" placeholder="Yanıtını buraya yaz (taslağın otomatik kaydedilir)...">${h.escapeHtml(st.writingDrafts[day.day] || "")}</textarea>
        <div class="xray-bar">
          <span id="wCountPill" class="wc-pill warn">0 kelime</span>
          <span id="wHookPill" class="muted small-note">Kelime Kancası: 0/5</span>
          <span id="wRadarPill" class="muted small-note">Bağlaç: 0</span>
        </div>
        <div id="wWeakAlert" class="muted small-note"></div>
        <div id="wSaveFeedback" class="mini-fb ok" aria-live="polite"></div>
        <div class="btn-row mt-lg">
          <button type="button" id="copyWritePromptBtn" class="btn secondary sm">Değerlendirme Promptunu Kopyala (Gemini)</button>
        </div>
        <div id="writeHistoryBox" class="mt-lg"></div>
      </div>

      <div class="card mt-lg">
        <div class="card-head">
          <h2>Speaking Simülatörü — ${h.escapeHtml(day.speaking.title)}</h2>
          <span class="pill-tag">Hazırlık ${prepS}sn • Konuşma ${speakS}sn</span>
        </div>
        <p style="margin-bottom:10px;">${h.escapeHtml(day.speaking.prompt)}</p>
        ${st.silentOffice ? `<div class="trap-box"><strong>Sessiz Ofis Modu:</strong> Bu konuşma görevi <strong>Servis / Akşam Kulaklık Kuyruğu</strong>na eklendi.</div>` : ""}
        ${day.speaking.modelAnswer ? `
          <div class="model-box" style="margin-bottom:10px;">
            <div class="btn-row">
              <button type="button" id="speakShadowBtn" class="btn secondary sm">🔊 Örnek Cevabı Dinle (Shadowing)</button>
              <button type="button" id="speakShadowStopBtn" class="btn ghost sm">⏹ Durdur</button>
            </div>
            <details style="margin-top:8px;">
              <summary style="cursor:pointer; color:var(--accent); font-weight:600;">Örnek Konuşma Metnini Gör</summary>
              <p class="muted small-note" style="margin-top:6px;">${h.escapeHtml(day.speaking.modelAnswer)}</p>
            </details>
          </div>
        ` : ""}
        <div class="btn-row" style="margin-bottom:8px;">
          <button type="button" id="sStartBtn" class="btn primary sm">Simülasyonu Başlat</button>
          <button type="button" id="sStopBtn" class="btn secondary sm">Durdur</button>
          ${canRec ? `<button type="button" id="sRecToggleBtn" class="btn warn sm">🎙 Ses Kaydı Başlat</button>` : ""}
          <span class="pill-tag">Durum: <strong id="sClock">Hazır</strong></span>
          <label class="inline-field" style="margin-top:0;">
            <span>AI Puanı (0–6):</span>
            <input id="sRubricInput" type="number" min="0" max="6" step="0.5" placeholder="—" style="width:68px;" value="${st.speakingRubricScores[day.day] ?? ""}" />
          </label>
        </div>
        <div id="sStatus" class="muted small-note" aria-live="polite"></div>
        <div id="sAudioPlayback" class="audio-playback"></div>
        <textarea id="sTranscript" rows="4" aria-label="Speaking notları veya transkript" placeholder="Konuşurken canlı transkript burada görünür (taslağın otomatik kaydedilir)...">${h.escapeHtml(st.speakingDrafts[day.day] || "")}</textarea>
        <div class="btn-row mt-lg">
          <button type="button" id="copySpeakPromptBtn" class="btn secondary sm">Speaking Değerlendirme Promptunu Kopyala</button>
        </div>
      </div>
    `;

    const updateXray = () => {
      const txt = h.$("wEditor").value;
      st.writingDrafts[day.day] = txt;
      S().save();

      const wc = h.countWords(txt);
      const pill = h.$("wCountPill");
      pill.textContent = `${wc} kelime`;
      pill.className = "wc-pill " + (wc >= minW && wc <= maxW ? "ok" : "warn");

      const usedGold = goldenWords.filter((w) => h.hasWord(txt, w));
      h.$("wHookPill").innerHTML = usedGold.length
        ? `<span class="ok-text">Altın Kelimeler (${usedGold.length}/5): ${h.escapeHtml(usedGold.join(", "))} ✓</span>`
        : `Günlük Kelime Kancası: 0/5 (${h.escapeHtml(goldenWords.slice(0, 3).join(", "))}...)`;

      const connectors = ["however", "although", "despite", "consequently", "therefore", "furthermore", "moreover", "whereas"];
      const usedConn = connectors.filter((c) => h.hasWord(txt, c));
      h.$("wRadarPill").textContent = `Bağlaç: ${usedConn.length}`;

      const weakMap = { very: "significantly/extremely", good: "effective/beneficial", bad: "detrimental/adverse", big: "substantial", thing: "factor/issue" };
      const foundWeak = Object.keys(weakMap).filter((w) => h.hasWord(txt, w));
      const traps = h.checkTurkishTraps(txt);
      const alerts = [];
      if (foundWeak.length) alerts.push(`Zayıf Kelime: ${foundWeak.map((w) => `<b>${w}</b> → ${weakMap[w]}`).join(" | ")}`);
      traps.forEach((t) => alerts.push(`Hata Uyarısı: ${h.escapeHtml(t)}`));
      h.$("wWeakAlert").innerHTML = alerts.length ? `<span style="color:var(--warn);">${alerts.join("<br>")}</span>` : "";
    };

    h.$("wEditor").oninput = updateXray;
    updateXray();

    const tModelBtn = h.$("toggleModelBtn");
    if (tModelBtn) {
      tModelBtn.onclick = () => {
        const panel = h.$("modelAnswerPanel");
        const nextOpen = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !nextOpen);
        showWritingModel = nextOpen;
        tModelBtn.setAttribute("aria-expanded", String(nextOpen));
        tModelBtn.textContent = nextOpen ? "Örnek Cevabı & İskeleti Gizle" : "Örnek Cevabı & İskeleti Göster";
      };
    }
    const copyModelBtn = h.$("copyModelToEditorBtn");
    if (copyModelBtn && day.writing.modelAnswer) {
      copyModelBtn.onclick = () => {
        h.$("wEditor").value = day.writing.modelAnswer;
        updateXray();
        h.$("wEditor").focus();
      };
    }

    let wTimer = null;
    h.$("wStartBtn").onclick = () => {
      h.clearTimer(wTimer);
      h.$("wEditor").disabled = false;
      let wLeft = wSecs;
      h.$("wClock").textContent = h.formatMMSS(wLeft);
      wTimer = h.registerTimer(setInterval(() => {
        wLeft--;
        h.$("wClock").textContent = h.formatMMSS(wLeft);
        if (wLeft <= 0) {
          h.clearTimer(wTimer);
          h.$("wEditor").disabled = true;
          Speech().playBeep();
        }
      }, 1000));
    };

    const renderWriteHistory = () => {
      const list = st.writingHistory.slice(0, 4);
      h.$("writeHistoryBox").innerHTML = list.length
        ? `<h3>Son Kaydedilen Yazılar</h3>` + list.map((x) => `<div class="muted small-note">• ${h.escapeHtml(x.date)} — ${h.escapeHtml(x.title)} (${x.wc} kelime${x.inRange ? " ✓" : ""})</div>`).join("")
        : "";
    };
    renderWriteHistory();

    h.$("wFinishBtn").onclick = () => {
      h.clearTimer(wTimer);
      const txt = h.$("wEditor").value.trim();
      if (!txt) { h.$("wSaveFeedback").textContent = "Kaydetmeden önce metin yaz."; return; }
      const rawScore = h.$("wRubricInput").value;
      const rubricScore = rawScore !== "" ? Number(rawScore) : null;
      const res = S().recordWritingEntry({
        day: day.day, title: day.writing.title, part: wPart,
        wc: h.countWords(txt), text: txt, rubricScore
      });
      h.$("wSaveFeedback").textContent = res.inRange
        ? `Kaydedildi! (${h.countWords(txt)} kelime — sınav aralığında ✓)`
        : `Kaydedildi (Hedef ${res.minW}–${res.maxW} kelime dışında olduğu için bant puanına tam eklenmedi).`;
      renderWriteHistory();
    };

    h.$("copyWritePromptBtn").onclick = () => {
      const txt = h.$("wEditor").value.trim();
      const wc = h.countWords(txt);
      const prompt = `Soru (iTEP Part ${wPart}): ${day.writing.prompt}\nSüre: ${wPart === 1 ? "5 dk" : "20 dk"} | Kelime: ${wc}\n\nMetnim:\n${txt}\n\nTalimat: Bu metni resmi iTEP Writing rubriğine göre 0-6 arası puanla; gramer hatalarımı listele, B2/C1 versiyonlarını yaz ve 3 maddede nasıl geliştireceğimi özetle.`;
      h.copyTextWithFallback(prompt)
        .then(() => { h.$("wSaveFeedback").textContent = "Değerlendirme promptu panoya kopyalandı!"; })
        .catch(() => { h.$("wSaveFeedback").textContent = "Kopyalama engellendi; manuel kopyalayabilirsin."; });
    };

    // Speaking Shadowing
    const shadowBtn = h.$("speakShadowBtn");
    if (shadowBtn) {
      shadowBtn.onclick = () => Speech().speak(day.speaking.modelAnswer, { rate: 0.9 });
      h.$("speakShadowStopBtn").onclick = () => Speech().stopSpeak();
    }

    h.$("sTranscript").oninput = () => {
      st.speakingDrafts[day.day] = h.$("sTranscript").value;
      S().save();
    };
    h.$("sRubricInput").onchange = () => {
      const val = h.$("sRubricInput").value;
      if (val !== "") S().setSpeakingRubric(day.day, Number(val));
    };

    let sTimer = null;
    let isRecordingManual = false;
    const showRecordedAudio = (url) => {
      h.$("sAudioPlayback").innerHTML = `<div class="muted small-note" style="margin:6px 0 4px;">Yerel ses kaydın (sadece tarayıcı belleğinde):</div><audio controls src="${url}" style="width:100%;"></audio>`;
    };

    const recBtn = h.$("sRecToggleBtn");
    if (recBtn) {
      recBtn.onclick = async () => {
        if (!isRecordingManual) {
          const ok = await Speech().startVoiceRecord({
            onStop: (url) => {
              showRecordedAudio(url);
              st.speakingDone[day.day] = true;
              S().resolveCommute(day.day, "speaking");
              S().touchStudyActivity();
              S().save();
            },
            onError: (msg) => { h.$("sStatus").textContent = msg; }
          });
          if (ok) {
            isRecordingManual = true;
            recBtn.textContent = "⏹ Kaydı Bitir";
            h.$("sStatus").textContent = "Kayıt sürüyor...";
          }
        } else {
          Speech().stopVoiceRecord();
          isRecordingManual = false;
          recBtn.textContent = "🎙 Ses Kaydı Başlat";
          h.$("sStatus").textContent = "Kayıt tamamlandı — aşağıdan dinleyebilirsin.";
        }
      };
    }

    h.$("sStartBtn").onclick = () => {
      h.clearTimer(sTimer);
      Speech().stopRecognition();
      let phase = "prep", left = prepS;
      h.$("sClock").textContent = `Hazırlık ${left}sn`;
      h.$("sStatus").textContent = "Hazırlık aşaması: 3 anahtar kelime not al.";
      sTimer = h.registerTimer(setInterval(() => {
        left--;
        h.$("sClock").textContent = `${phase === "prep" ? "Hazırlık" : "Konuş"} ${Math.max(0, left)}sn`;
        if (left <= 0) {
          if (phase === "prep") {
            phase = "speak";
            left = speakS;
            Speech().playBeep();
            h.$("sStatus").textContent = "Konuşma başladı!";
            if (!st.silentOffice) {
              Speech().startRecognition({
                onText: (t) => { h.$("sTranscript").value = t; st.speakingDrafts[day.day] = t; S().save(); },
                onStatus: (msg) => { h.$("sStatus").textContent = msg; }
              });
              if (canRec && !isRecordingManual) {
                Speech().startVoiceRecord({ onStop: showRecordedAudio, onError: () => {} });
              }
            } else {
              h.$("sStatus").textContent = "Sessiz Ofis Modu: Süre boyunca yanıtını not alabilirsin.";
            }
          } else {
            h.clearTimer(sTimer);
            Speech().stopRecognition();
            Speech().stopVoiceRecord();
            h.$("sClock").textContent = "Tamamlandı";
            st.speakingDone[day.day] = true;
            S().resolveCommute(day.day, "speaking");
            S().touchStudyActivity();
            S().save();
          }
        }
      }, 1000));
    };
    h.$("sStopBtn").onclick = () => {
      h.clearTimer(sTimer);
      Speech().stopRecognition();
      Speech().stopVoiceRecord();
      if (recBtn) { isRecordingManual = false; recBtn.textContent = "🎙 Ses Kaydı Başlat"; }
      h.$("sClock").textContent = "Durduruldu";
    };
    h.$("copySpeakPromptBtn").onclick = () => {
      const tr = h.$("sTranscript").value.trim();
      const prompt = `Soru (iTEP Speaking Part ${sPart}): ${day.speaking.prompt}\nKonuşma Süresi: ${speakS} sn\n\nTranskriptim:\n${tr}\n\nTalimat: Bu cevabı resmi iTEP Speaking rubriğine göre 0-6 arası puanla; akıcılık/yapı hatalarını göster ve B2/C1 seviyesinde örnek konuşma metni yaz.`;
      h.copyTextWithFallback(prompt)
        .then(() => { h.$("sStatus").textContent = "Speaking promptu panoya kopyalandı!"; })
        .catch(() => { h.$("sStatus").textContent = "Kopyalama engellendi; manuel kopyalayabilirsin."; });
    };
  }

  return { renderHeader, renderStep, createQuestionCard };
})();
