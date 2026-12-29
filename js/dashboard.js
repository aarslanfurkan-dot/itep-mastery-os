window.DashboardUI = (() => {
  const U = () => window.UIHelpers;
  const S = () => window.AppState;

  function render({ onOpenDay, onOpenStep }) {
    const h = U();
    const st = S().get();

    renderCommuteBanner(onOpenStep);

    h.$("mistakeBadge").textContent = Object.keys(st.mistakes).length;
    h.$("examDateInput").value = st.examDate || "";
    h.$("examDateInput").onchange = (e) => {
      st.examDate = e.target.value;
      S().save();
      renderCountdown();
    };
    renderCountdown();

    const scores = S().getSkillScores();
    h.$("estBandNum").textContent = scores.overall.toFixed(1);

    const isC1 = st.targetGoal === "c1";
    const targetText = isC1 ? "/ 6.0 (İleri Hedef: 5.0+ C1)" : "/ 6.0 (Baraj: 3.5 • Güvenli: 4.0+ B2)";
    h.$("bandTargetLabel").textContent = targetText;
    const brandSub = document.querySelector(".brand-sub");
    if (brandSub) {
      brandSub.textContent = isC1
        ? "İleri Hedef: 5.0+ C1 • Günlük & Karma"
        : "Hedef: 3.5 Baraj / 4.0+ B2 • Günlük & Karma";
    }

    document.querySelectorAll(".target-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.goal === (isC1 ? "c1" : "b2"));
      btn.setAttribute("aria-pressed", String(btn.dataset.goal === (isC1 ? "c1" : "b2")));
      btn.onclick = () => {
        st.targetGoal = btn.dataset.goal;
        S().save();
        render({ onOpenDay, onOpenStep });
      };
    });

    const pct = Math.round((st.completedDays.length / 42) * 100);
    const streakDays = st.streak?.count || 0;
    h.$("estCefrText").textContent = `Seviye: ${scores.cefr} • İlerleme: %${pct}`;
    h.$("streakBadge").textContent = `🔥 ${streakDays} gün seri`;
    h.$("completedDaysLabel").textContent = `${st.completedDays.length} / 42`;
    h.$("activeDayBadge").textContent = `Gün ${st.currentDay}`;

    document.querySelectorAll(".energy-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === st.energyMode);
      b.setAttribute("aria-pressed", String(b.dataset.mode === st.energyMode));
      b.onclick = () => {
        st.energyMode = b.dataset.mode;
        S().save();
        render({ onOpenDay, onOpenStep });
      };
    });
    const hints = {
      "10": "10 dk Mola: Konu Özeti + İlk 5 Soru + 5 Altın Kelime",
      "25": "25 dk Sprint: Tüm Sorular + Kelime + Reading/Listening",
      "45": "45 dk Kamp: Tüm 5 Adım + Hata Defteri Tekrar Bloğu"
    };
    h.$("energyHint").textContent = hints[st.energyMode] || hints["25"];

    h.$("goTodayBtn").onclick = () => onOpenDay(st.currentDay);
    renderChecklist();
    renderQCBars();
    renderRadar(scores.skills);
    renderRoadmap(onOpenDay);
  }

  function renderCommuteBanner(onOpenStep) {
    const h = U();
    const box = h.$("commuteQueueBanner");
    if (!box) return;
    const pending = S().getCommutePending();
    if (!pending.length) {
      box.innerHTML = "";
      return;
    }
    const first = pending[0];
    const badges = pending.map((p) => {
      const parts = [];
      if (p.listening) parts.push("Listening");
      if (p.speaking) parts.push("Speaking");
      return `G${p.day} (${parts.join(" + ")})`;
    }).join(", ");

    box.innerHTML = `
      <div class="commute-banner">
        <div>
          <div class="commute-title">🎧 Servis Modu: Bekleyen Sesli Görevler</div>
          <div class="muted small-note">Sessiz Ofis'te atlanan görevler: ${h.escapeHtml(badges)}</div>
        </div>
        <div class="btn-row">
          ${first.listening ? `<button type="button" class="btn primary commute-btn" id="commuteListenBtn">G${first.day} Listening Başlat</button>` : ""}
          ${first.speaking ? `<button type="button" class="btn ok commute-btn" id="commuteSpeakBtn">G${first.day} Speaking Başlat</button>` : ""}
        </div>
      </div>
    `;
    const lb = h.$("commuteListenBtn");
    if (lb) lb.onclick = () => onOpenStep(first.day, "lab");
    const sb = h.$("commuteSpeakBtn");
    if (sb) sb.onclick = () => onOpenStep(first.day, "studio");
  }

  function renderCountdown() {
    const h = U();
    const raw = S().get().examDate;
    if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      h.$("daysLeftNum").textContent = "—";
      return;
    }
    const [y, m, d] = raw.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    const now = new Date();
    const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.ceil((target - todayLocal) / 86400000);
    h.$("daysLeftNum").textContent = Number.isFinite(diff) ? Math.max(0, diff) : "—";
  }

  function renderChecklist() {
    const h = U();
    const st = S().get();
    const items = [
      { key: "summary", label: "1. Günün Mikro Konu Anlatımı & 5 Kelime (5 dk)" },
      { key: "grammar", label: "2. Gerekçeli Grammar Testi / Hata Tekrarı (10 dk)" },
      { key: "active", label: "3. Lab + Writing veya Speaking Pratiği (10 dk)" }
    ];
    const box = h.$("dailyChecklist");
    box.innerHTML = "";
    items.forEach((it) => {
      const div = document.createElement("label");
      div.className = "check-item" + (st.dailyChecks[it.key] ? " done" : "");
      div.innerHTML = `<input type="checkbox" ${st.dailyChecks[it.key] ? "checked" : ""} /> <span>${it.label}</span>`;
      const cb = div.querySelector("input");
      cb.onchange = () => {
        st.dailyChecks[it.key] = cb.checked;
        S().save();
        div.classList.toggle("done", cb.checked);
      };
      box.appendChild(div);
    });
  }

  function renderQCBars() {
    const h = U();
    const weak = S().getWeakTopics(3);
    const box = h.$("qcBars");
    if (!weak.length) {
      box.innerHTML = `<div class="muted small-note">Henüz soru çözülmedi. Gün 1 sorularıyla başla!</div>`;
      return;
    }
    box.innerHTML = weak.map((w) => {
      const cls = w.pct < 55 ? "low" : w.pct < 80 ? "mid" : "high";
      return `
        <div class="qc-row">
          <div class="qc-top"><span>${h.escapeHtml(w.topic)}</span><strong>%${w.pct} (${w.right}/${w.total})</strong></div>
          <div class="qc-track"><div class="qc-fill ${cls}" style="width:${w.pct}%"></div></div>
        </div>
      `;
    }).join("");
  }

  function renderRadar(skills) {
    const h = U();
    const cx = 170, cy = 128, r = 78;
    const n = skills.length;
    const pts = (scale) => skills.map((s, i) => {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const dist = r * scale(s.val);
      return `${(cx + dist * Math.cos(ang)).toFixed(1)},${(cy + dist * Math.sin(ang)).toFixed(1)}`;
    }).join(" ");

    const rings = [0.33, 0.66, 1].map((k) =>
      `<polygon points="${pts(() => k)}" fill="none" stroke="var(--border)" stroke-width="1"/>`
    ).join("");

    // Dashed 3.5 B2 threshold pentagon
    const thresholdRing = `<polygon points="${pts(() => 3.5 / 6)}" fill="none" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="5 3"/>`;

    const labels = skills.map((s, i) => {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const lx = cx + (r + 30) * Math.cos(ang);
      const ly = cy + (r + 22) * Math.sin(ang);
      const color = s.val < 3.5 ? "var(--warn)" : "var(--text)";
      return `<text x="${lx}" y="${ly}" text-anchor="middle" fill="${color}" font-size="11" font-weight="700">${s.label} (${s.val})</text>`;
    }).join("");

    h.$("radarContainer").innerHTML = `
      <svg viewBox="0 0 340 256" width="340" height="256" role="img" aria-label="5 Beceri Radarı ve 3.5 Baraj Çizgisi">
        ${rings}
        ${thresholdRing}
        <polygon points="${pts((v) => v / 6)}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        ${labels}
      </svg>
      <div class="radar-legend muted small-note">
        <span style="color:var(--warn);">---</span> 3.5 Kurum Barajı &nbsp;•&nbsp; <span style="color:var(--accent);">■</span> Mevcut Tahmin
      </div>
    `;
  }

  function renderRoadmap(onOpenDay) {
    const h = U();
    const st = S().get();
    const box = h.$("roadmapContainer");
    box.innerHTML = "";
    (window.ITEP_DATA.roadmapMeta || []).forEach((wk) => {
      const wDiv = document.createElement("div");
      wDiv.className = "week-block";
      wDiv.innerHTML = `<div class="week-title">${h.escapeHtml(wk.title)}</div>`;
      const grid = document.createElement("div");
      grid.className = "week-days";
      wk.days.forEach((dTitle, idx) => {
        const dayNum = (wk.week - 1) * 7 + idx + 1;
        const available = Boolean(window.ITEP_DATA.days[dayNum]);
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "day-pill" +
          (st.completedDays.includes(dayNum) ? " done" : "") +
          (st.currentDay === dayNum ? " current" : "") +
          (dayNum % 7 === 0 ? " boss" : "") +
          (!available ? " locked" : "");
        pill.disabled = !available;
        pill.title = available ? `Gün ${dayNum}: ${dTitle}` : `Gün ${dayNum}`;
        pill.innerHTML = `<strong>G${dayNum}</strong><br>${h.escapeHtml(dTitle)}`;
        if (available) {
          pill.onclick = () => onOpenDay(dayNum);
        }
        grid.appendChild(pill);
      });
      wDiv.appendChild(grid);
      box.appendChild(wDiv);
    });
  }

  return { render };
})();
