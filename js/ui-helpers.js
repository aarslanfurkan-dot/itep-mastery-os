window.UIHelpers = (() => {
  const timers = new Set();

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function hasWord(text, word) {
    if (!text || !word) return false;
    return new RegExp(`\\b${escapeRegExp(word)}\\b`, "i").test(text);
  }

  function copyTextWithFallback(text) {
    const val = String(text == null ? "" : text);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(val).catch(() => legacyCopy(val));
    }
    return legacyCopy(val);
  }

  function legacyCopy(val) {
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement("textarea");
        ta.value = val;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, val.length);
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error("Kopyalama engellendi"));
      } catch (err) {
        reject(err);
      }
    });
  }

  function checkTurkishTraps(text) {
    const t = String(text || "");
    const notes = [];
    if (/\bi am agree\b/i.test(t)) notes.push("'I am agree' yanlış → 'I agree' yaz.");
    if (/\bdepend(s|ed|ing)?\s+of\b/i.test(t)) notes.push("'depend of' yanlış → 'depend on' kullan.");
    if (/\badvices\b|\binformations\b|\bequipments\b|\bfurnitures\b|\bluggages\b/i.test(t)) {
      notes.push("'advice / information / equipment / furniture / luggage' sayılamaz, -s almaz.");
    }
    if (/\bdiscuss(ed|es|ing)?\s+about\b/i.test(t)) notes.push("'discuss about' yanlış → 'about' olmadan 'discuss' yaz.");
    if (/\bresponsible\s+from\b/i.test(t)) notes.push("'responsible from' yanlış → 'responsible for' kullan.");
    if (/\bsince\s+\d+\s+(year|month|week|day|hour)s?\b/i.test(t)) {
      notes.push("Süre bildirirken 'since' değil 'for' kullan (örn. for 3 years).");
    }
    if (/\b(did|didn't)\s+\w+\s+(went|saw|bought|had|made|came|took|ate|received|checked|watched|loaded)\b/i.test(t)) {
      notes.push("'did / didn't' sonrası ana fiil yalın (V1) kalmalıdır.");
    }
    return notes;
  }

  function registerTimer(id) {
    if (id != null) timers.add(id);
    return id;
  }

  function clearTimer(id) {
    if (id != null) {
      clearInterval(id);
      timers.delete(id);
    }
  }

  function clearAllTimers() {
    timers.forEach((id) => clearInterval(id));
    timers.clear();
  }

  function cleanupActiveMedia() {
    clearAllTimers();
    if (window.SpeechEngine && typeof window.SpeechEngine.stopAll === "function") {
      window.SpeechEngine.stopAll();
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function countWords(text) {
    const t = String(text || "").trim();
    return t ? t.split(/\s+/).length : 0;
  }

  function cleanErrorText(raw) {
    return String(raw || "").replace(/\[([A-D])\]\s*/g, "").replace(/\s+/g, " ").trim();
  }

  return {
    $, escapeHtml, escapeRegExp, hasWord,
    copyTextWithFallback, checkTurkishTraps,
    registerTimer, clearTimer, clearAllTimers, cleanupActiveMedia,
    formatMMSS, countWords, cleanErrorText
  };
})();
