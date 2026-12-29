window.SpeechEngine = (() => {
  let recognition = null;
  let cachedVoices = [];
  let speakSessionId = 0;
  let audioCtx = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let lastRecordUrl = null;

  function isTtsSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  function isSttSupported() {
    return typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  }

  function isRecorderSupported() {
    return typeof window !== "undefined" && Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined");
  }

  function refreshVoices() {
    if (!isTtsSupported()) return;
    try {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length) cachedVoices = v;
    } catch {}
  }

  if (isTtsSupported()) {
    refreshVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickVoice(accent = "en-US", preferRole = null) {
    if (!isTtsSupported()) return null;
    if (!cachedVoices.length) refreshVoices();
    const enVoices = cachedVoices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    const accentVoices = enVoices.filter((v) => v.lang.toLowerCase() === accent.toLowerCase());
    const pool = accentVoices.length ? accentVoices : enVoices;
    if (!pool.length) return null;

    if (preferRole === "female") {
      return pool.find((v) => /zira|samantha|victoria|karen|hazel|susan|aria|jenny|female|serena|moira/i.test(v.name)) || pool[0];
    }
    if (preferRole === "male") {
      return pool.find((v) => /david|mark|daniel|george|alex|guy|male|oliver|thomas|ryan/i.test(v.name)) || pool[pool.length > 1 ? 1 : 0];
    }
    return pool[0];
  }

  function parseDialogueTurns(text) {
    const labelRe = /(?:^|\n|\s+)(Woman|Man|Female|Male|Speaker\s*1|Speaker\s*2|Manager|Employee|Client|Agent|Director|Alex|Selim|Can)\s*:\s*/gi;
    const matches = [...text.matchAll(labelRe)];
    if (matches.length < 2) return null;

    const turns = [];
    for (let i = 0; i < matches.length; i++) {
      const speakerRaw = matches[i][1].toLowerCase();
      const start = matches[i].index + matches[i][0].length;
      const end = i < matches.length - 1 ? matches[i + 1].index : text.length;
      const line = text.slice(start, end).trim();
      if (!line) continue;
      const isFemale = /woman|female|speaker\s*1|client|agent/.test(speakerRaw);
      turns.push({
        role: isFemale ? "female" : "male",
        pitch: isFemale ? 1.08 : 0.88,
        text: line
      });
    }
    return turns.length >= 2 ? turns : null;
  }

  function speak(text, { accent = "en-US", rate = 1.0, onEnd = null, onError = null } = {}) {
    if (!isTtsSupported()) {
      if (onError) onError("TTS desteklenmiyor");
      return false;
    }
    try {
      stopSpeak();
      const mySession = ++speakSessionId;
      const turns = parseDialogueTurns(text);

      if (!turns) {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = accent;
        u.rate = rate;
        const v = pickVoice(accent);
        if (v) u.voice = v;
        if (onEnd) u.onend = () => { if (mySession === speakSessionId) onEnd(); };
        if (onError) u.onerror = () => { if (mySession === speakSessionId) onError("Ses motoru engellendi"); };
        window.speechSynthesis.speak(u);
        return true;
      }

      let idx = 0;
      const speakNext = () => {
        if (mySession !== speakSessionId) return;
        if (idx >= turns.length) {
          if (onEnd) onEnd();
          return;
        }
        const turn = turns[idx++];
        const u = new SpeechSynthesisUtterance(turn.text);
        u.lang = accent;
        u.rate = rate;
        u.pitch = turn.pitch;
        const v = pickVoice(accent, turn.role);
        if (v) u.voice = v;
        u.onend = speakNext;
        u.onerror = () => { if (mySession === speakSessionId && onError) onError("Ses motoru engellendi"); };
        window.speechSynthesis.speak(u);
      };
      speakNext();
      return true;
    } catch {
      if (onError) onError("Ses oynatılamadı");
      return false;
    }
  }

  function stopSpeak() {
    speakSessionId++;
    if (isTtsSupported()) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function getAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx || audioCtx.state === "closed") audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      try { audioCtx.resume(); } catch {}
    }
    return audioCtx;
  }

  function playBeep() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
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
      if (onStatus) onStatus("Tarayıcı ses tanımayı desteklemiyor — Sessiz Ofis Modunda yazabilirsin.");
      return false;
    }
    stopRecognition();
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
        if (onStatus) onStatus("Mikrofon izni yok/engelli — manuel not yazabilirsin.");
      };
      recognition.start();
      return true;
    } catch {
      if (onStatus) onStatus("Mikrofon başlatılamadı — manuel not yazabilirsin.");
      return false;
    }
  }

  function stopRecognition() {
    if (recognition) {
      try { recognition.stop(); } catch {}
      recognition = null;
    }
  }

  async function startVoiceRecord({ onStop = null, onError = null } = {}) {
    if (!isRecorderSupported()) {
      if (onError) onError("Ses kaydı bu tarayıcıda desteklenmiyor.");
      return false;
    }
    stopVoiceRecord();
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      mediaRecorder = new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        if (lastRecordUrl) {
          try { URL.revokeObjectURL(lastRecordUrl); } catch {}
          lastRecordUrl = null;
        }
        if (mediaStream) {
          mediaStream.getTracks().forEach((t) => t.stop());
          mediaStream = null;
        }
        const blob = new Blob(chunks, { type: mediaRecorder?.mimeType || "audio/webm" });
        lastRecordUrl = URL.createObjectURL(blob);
        if (onStop) onStop(lastRecordUrl, blob.size);
      };
      mediaRecorder.start();
      return true;
    } catch {
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
      }
      if (onError) onError("Mikrofon kaydı başlatılamadı (izin verilmedi veya cihaz engelli).");
      return false;
    }
  }

  function stopVoiceRecord() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try { mediaRecorder.stop(); } catch {}
    } else if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    mediaRecorder = null;
  }

  function stopAll() {
    stopSpeak();
    stopRecognition();
    stopVoiceRecord();
  }

  return {
    isTtsSupported, isSttSupported, isRecorderSupported,
    speak, stopSpeak, playBeep,
    startRecognition, stopRecognition,
    startVoiceRecord, stopVoiceRecord, stopAll
  };
})();
