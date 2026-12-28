window.SpeechEngine = (() => {
  let recognition = null;

  function isTtsSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  function isSttSupported() {
    return typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  }

  function pickVoice(accent = "en-US") {
    if (!isTtsSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find(v => v.lang === accent) || voices.find(v => v.lang.startsWith("en")) || null;
  }

  function speak(text, { accent = "en-US", rate = 1.0, onEnd = null, onError = null } = {}) {
    if (!isTtsSupported()) {
      if (onError) onError("TTS desteklenmiyor");
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = accent;
      u.rate = rate;
      const v = pickVoice(accent);
      if (v) u.voice = v;
      if (onEnd) u.onend = onEnd;
      if (onError) u.onerror = () => onError("Ses motoru engellendi");
      window.speechSynthesis.speak(u);
      return true;
    } catch {
      if (onError) onError("Ses oynatılamadı");
      return false;
    }
  }

  function stopSpeak() {
    if (isTtsSupported()) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function playBeep() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch {
      // Silent fallback if audio context is blocked
    }
  }

  function startRecognition({ onText, onStatus }) {
    if (!isSttSupported()) {
      if (onStatus) onStatus("Tarayıcı ses tanımayı desteklemiyor — Sessiz Ofis Modu aktif.");
      return false;
    }
    try {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognition = new SR();
      recognition.lang = "en-US";
      recognition.continuous = true;
      recognition.interimResults = true;
      let finalText = "";

      recognition.onresult = (e) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) finalText += t + " ";
          else interim += t;
        }
        if (onText) onText((finalText + interim).trim());
      };
      recognition.onerror = () => {
        if (onStatus) onStatus("Mikrofon izni yok/engelli — Sessiz Ofis Modunda manuel devam edebilirsin.");
      };
      recognition.start();
      return true;
    } catch {
      if (onStatus) onStatus("Mikrofon başlatılamadı — Sessiz Ofis Modu aktif.");
      return false;
    }
  }

  function stopRecognition() {
    if (recognition) {
      try { recognition.stop(); } catch {}
      recognition = null;
    }
  }

  return {
    isTtsSupported, isSttSupported, speak, stopSpeak,
    playBeep, startRecognition, stopRecognition
  };
})();
