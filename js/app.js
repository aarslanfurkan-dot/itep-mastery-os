(() => {
  const S = window.AppState;
  const U = window.UIHelpers;
  const $ = U.$;
  const GITHUB_PAGES_URL = "https://aarslanfurkan-dot.github.io/itep-mastery-os/";
  let activeStep = "summary";

  function init() {
    const st = S.get();
    applyTheme(st.theme);

    // Company PC offline file:// auto-default for Silent Office
    if (location.protocol === "file:" && !st.silentOfficeManual && !st.silentOffice) {
      st.silentOffice = true;
      S.save();
      const banner = $("offlineFileBanner");
      if (banner) banner.classList.remove("hidden");
    }

    checkPinGate();
    bindTopNav();
    bindSyncModal();
    checkUrlSyncHash();
    renderDashboard();

    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", t === "light" ? "#f1f5f9" : "#0b1120");
    const themeBtn = $("themeToggleBtn");
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(t === "light"));
  }

  function checkPinGate() {
    const st = S.get();
    if (!st.pin) return;
    $("pinOverlay").classList.remove("hidden");
    const tryUnlock = () => {
      if ($("pinInput").value === st.pin) {
        $("pinOverlay").classList.add("hidden");
        $("pinError").textContent = "";
        $("pinInput").value = "";
      } else {
        $("pinError").textContent = "Hatalı PIN kodu.";
      }
    };
    $("pinUnlockBtn").onclick = tryUnlock;
    $("pinInput").onkeydown = (e) => {
      if (e.key === "Enter") tryUnlock();
    };
  }

  function bindTopNav() {
    document.querySelectorAll("[data-view]").forEach((btn) => {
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
      st.silentOfficeManual = true;
      S.save();
      updateSilentBtn();
      if ($("view-lesson").classList.contains("active")) renderLessonView();
    };
    updateSilentBtn();
  }

  function updateSilentBtn() {
    const on = S.get().silentOffice;
    $("silentOfficeBtn").classList.toggle("active-toggle", on);
    $("silentOfficeBtn").setAttribute("aria-pressed", String(on));
  }

  function switchView(viewName) {
    U.cleanupActiveMedia();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
    $(`view-${viewName}`).classList.add("active");

    if (viewName === "dashboard") renderDashboard();
    else if (viewName === "lesson") renderLessonView();
    else if (viewName === "ladder") window.WritingLadder.render($("ladderContent"));
    else if (viewName === "mistakes") renderMistakeBook();
  }

  function openDay(dayNum, step = "summary") {
    const st = S.get();
    if (window.ITEP_DATA.days[dayNum]) {
      st.currentDay = dayNum;
      S.save();
    }
    activeStep = step;
    switchView("lesson");
  }

  function renderDashboard() {
    window.DashboardUI.render({
      onOpenDay: (d) => openDay(d, "summary"),
      onOpenStep: (d, step) => openDay(d, step)
    });
  }

  function renderLessonView() {
    U.cleanupActiveMedia();
    const st = S.get();
    const day = window.ITEP_DATA.days[st.currentDay];
    if (!day) {
      $("lessonTitle").textContent = `Gün ${st.currentDay} bulunamadı`;
      $("dayStepContent").innerHTML = `<div class="card"><p class="muted">Lütfen 1–42 arası geçerli bir gün seç.</p></div>`;
      return;
    }

    const callbacks = {
      onStepChange: (step) => {
        activeStep = step;
        window.LessonUI.renderHeader(day, activeStep, callbacks);
        window.LessonUI.renderStep(day, activeStep, callbacks);
      },
      onDayChange: (nextDay) => {
        st.currentDay = nextDay;
        S.save();
        renderLessonView();
      },
      onComplete: (d) => {
        if (!st.completedDays.includes(d.day)) st.completedDays.push(d.day);
        S.touchStudyActivity();
        if (window.ITEP_DATA.days[d.day + 1]) st.currentDay = d.day + 1;
        S.save();
        renderLessonView();
      }
    };

    window.LessonUI.renderHeader(day, activeStep, callbacks);
    window.LessonUI.renderStep(day, activeStep, callbacks);
  }

  /* MISTAKE BOOK (24h SRS) */
  function renderMistakeBook() {
    const st = S.get();
    const entries = Object.entries(st.mistakes);
    const list = $("mistakeList");
    const quizBtn = $("startMistakeQuizBtn");
    quizBtn.disabled = entries.length === 0;
    $("mistakeBadge").textContent = entries.length;

    if (!entries.length) {
      list.innerHTML = `<div class="muted" style="padding:12px 0;">Harika! Hata defterin şu an tamamen temiz.</div>`;
      return;
    }

    list.innerHTML = entries.map(([id, m]) => {
      const dayObj = window.ITEP_DATA.days[m.day];
      const q = dayObj && dayObj.questions.find((x) => x.id === id);
      const qPreview = q ? U.cleanErrorText(q.q) : `Soru (${id})`;
      let srsLabel = "Üst üste doğru: 0/2";
      if (m.streak >= 1) {
        const elapsed = Date.now() - (m.lastCorrectAt || 0);
        if (elapsed >= S.DAY_MS) srsLabel = "1/2 • Yarınki tekrar hazır ✓";
        else {
          const hrsLeft = Math.max(1, Math.ceil((S.DAY_MS - elapsed) / 3600000));
          srsLabel = `1/2 • İlk tekrar tamam (${hrsLeft} saat sonra silinebilir)`;
        }
      }
      return `
        <div class="example-item bad">
          <div><strong>Gün ${m.day} • ${U.escapeHtml(m.topic)}</strong> — <span class="muted small-note">${U.escapeHtml(srsLabel)}</span></div>
          <div style="margin-top:4px;">${U.escapeHtml(qPreview)}</div>
        </div>
      `;
    }).join("");

    quizBtn.onclick = () => {
      list.innerHTML = "";
      entries.forEach(([id, m], idx) => {
        const dayObj = window.ITEP_DATA.days[m.day];
        const q = dayObj && dayObj.questions.find((x) => x.id === id);
        if (q) list.appendChild(window.LessonUI.createQuestionCard(q, idx + 1, m.day));
      });
    };
  }

  /* URL #sync=<CODE> IMPORT */
  function checkUrlSyncHash() {
    const hash = location.hash || "";
    if (!hash.startsWith("#sync=")) return;
    const code = decodeURIComponent(hash.slice(6));
    if (!code) return;

    const modal = $("urlSyncModal");
    if (!modal) return;
    modal.classList.remove("hidden");

    const clearHash = () => {
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch {}
    };

    $("urlSyncCancelBtn").onclick = () => {
      modal.classList.add("hidden");
      clearHash();
    };
    $("urlSyncConfirmBtn").onclick = async () => {
      try {
        await S.importSyncCode(code);
        modal.classList.add("hidden");
        clearHash();
        renderDashboard();
      } catch (e) {
        $("urlSyncStatus").textContent = "Hata: " + e.message;
      }
    };
  }

  /* SYNC, QR & PIN MODAL */
  function bindSyncModal() {
    const refreshSyncTab = async () => {
      const code = await S.exportSyncCode({ lite: false });
      $("syncCodeArea").value = code;
      return code;
    };

    const renderQr = async () => {
      const lite = $("qrLiteCheck").checked;
      const qrBox = $("qrSvgContainer");
      const info = $("qrMetaText");
      try {
        const code = await S.exportSyncCode({ lite });
        const url = `${GITHUB_PAGES_URL}#sync=${encodeURIComponent(code)}`;
        info.textContent = `Boyut: ${url.length} karakter ${lite ? "(Hafif Sync)" : "(Tam Sync)"}`;
        qrBox.innerHTML = window.LocalQR.toSVG(url, { margin: 4, sizePx: 230 });
      } catch (e) {
        qrBox.innerHTML = `<div class="trap-box">${U.escapeHtml(e.message)}</div>`;
      }
    };

    document.querySelectorAll(".sync-tab").forEach((tab) => {
      tab.onclick = () => {
        const target = tab.dataset.syncTab;
        document.querySelectorAll(".sync-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        $("syncTabCode").classList.toggle("hidden", target !== "code");
        $("syncTabQr").classList.toggle("hidden", target !== "qr");
        if (target === "qr") renderQr();
      };
    });

    $("qrLiteCheck").onchange = renderQr;

    $("syncModalBtn").onclick = async () => {
      $("syncStatus").textContent = "";
      $("syncModal").classList.remove("hidden");
      const fullCode = await refreshSyncTab();
      const fullUrlLen = GITHUB_PAGES_URL.length + 6 + fullCode.length;
      if (fullUrlLen > 500) $("qrLiteCheck").checked = true;
    };
    $("closeSyncBtn").onclick = () => $("syncModal").classList.add("hidden");

    $("copySyncCodeBtn").onclick = async () => {
      const code = await refreshSyncTab();
      U.copyTextWithFallback(code)
        .then(() => { $("syncStatus").textContent = "Sıkıştırılmış Sync kodu panoya kopyalandı!"; })
        .catch(() => { $("syncStatus").textContent = "Otomatik kopyalama engellendi; kodu seçip manuel kopyala."; });
    };

    $("applySyncCodeBtn").onclick = async () => {
      try {
        await S.importSyncCode($("syncCodeArea").value);
        $("syncStatus").textContent = "İlerleme başarıyla yüklendi!";
        renderDashboard();
      } catch (e) {
        $("syncStatus").textContent = "Hata: " + e.message;
      }
    };

    $("exportJsonBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(S.get(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `itep-mastery-yedek-${S.todayStr()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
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
      $("syncStatus").textContent = val ? "4 haneli gizlilik ekranı PIN'i kaydedildi." : "Gizlilik ekranı PIN kilidi kapatıldı.";
    };
  }

  document.addEventListener("DOMContentLoaded", init);
})();
