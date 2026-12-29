window.AppState = (() => {
  const STORAGE_KEY = "itep_mastery_os_v1";

  function defaultExamDate() {
    const d = new Date();
    d.setDate(d.getDate() + 70);
    return d.toISOString().slice(0, 10);
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  const defaults = () => ({
    theme: "dark",
    pin: "",
    silentOffice: false,
    examDate: defaultExamDate(),
    energyMode: "25",
    currentDay: 1,
    completedDays: [],
    dailyDate: todayStr(),
    dailyChecks: { summary: false, grammar: false, active: false },
    answered: {}, // qId -> { correct: bool, topic: string }
    topicStats: {}, // topic -> { right: n, total: n }
    mistakes: {}, // qId -> { streak: 0, day: n, topic: s }
    vocabMastered: {}, // word -> true
    writingHistory: [], // { date, title, part, wc, text }
    speakingDone: {}, // day -> true
    readingDone: {}, // day -> true
    listeningDone: {} // day -> true
  });

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaults(), parsed);
      if (merged.dailyDate !== todayStr()) {
        merged.dailyDate = todayStr();
        merged.dailyChecks = { summary: false, grammar: false, active: false };
      }
      return merged;
    } catch {
      return defaults();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors in strict private modes
    }
  }

  function get() { return data; }

  function recordAnswer(q, isCorrect, dayNum) {
    data.answered[q.id] = { correct: isCorrect, topic: q.topic };
    if (!data.topicStats[q.topic]) data.topicStats[q.topic] = { right: 0, total: 0 };
    data.topicStats[q.topic].total += 1;
    if (isCorrect) {
      data.topicStats[q.topic].right += 1;
      if (data.mistakes[q.id]) {
        data.mistakes[q.id].streak += 1;
        if (data.mistakes[q.id].streak >= 2) delete data.mistakes[q.id];
      }
    } else {
      data.mistakes[q.id] = { streak: 0, day: dayNum, topic: q.topic };
    }
    save();
  }

  function getWeakTopics(limit = 3) {
    return Object.entries(data.topicStats)
      .filter(([, s]) => s.total > 0)
      .map(([topic, s]) => ({
        topic,
        pct: Math.round((s.right / s.total) * 100),
        right: s.right,
        total: s.total
      }))
      .sort((a, b) => a.pct - b.pct)
      .slice(0, limit);
  }

  function getSkillScores() {
    const gVals = Object.values(data.answered);
    const gAcc = gVals.length ? gVals.filter(x => x.correct).length / gVals.length : 0.45;
    const grammar = Math.min(6.0, 2.5 + gAcc * 3.2 + Math.min(0.3, data.completedDays.length * 0.02));
    const writing = Math.min(6.0, 2.2 + Math.min(3.4, data.writingHistory.length * 0.35));
    const speaking = Math.min(6.0, 3.0 + Math.min(2.6, Object.keys(data.speakingDone).length * 0.3));
    const reading = Math.min(6.0, 3.2 + Math.min(2.5, Object.keys(data.readingDone).length * 0.28));
    const listening = Math.min(6.0, 3.2 + Math.min(2.5, Object.keys(data.listeningDone).length * 0.28));
    const overall = Number(((grammar * 0.35 + writing * 0.25 + speaking * 0.2 + reading * 0.1 + listening * 0.1)).toFixed(1));
    return {
      overall,
      skills: [
        { label: "Grammar", val: Number(grammar.toFixed(1)) },
        { label: "Writing", val: Number(writing.toFixed(1)) },
        { label: "Speaking", val: Number(speaking.toFixed(1)) },
        { label: "Reading", val: Number(reading.toFixed(1)) },
        { label: "Listening", val: Number(listening.toFixed(1)) }
      ]
    };
  }

  function exportBase64() {
    const json = JSON.stringify(data);
    return btoa(unescape(encodeURIComponent(json)));
  }

  function importBase64(code) {
    const json = decodeURIComponent(escape(atob(code.trim())));
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object" || !("currentDay" in parsed)) {
      throw new Error("Geçersiz Sync kodu");
    }
    data = Object.assign(defaults(), parsed);
    save();
  }

  function importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== "object" || !("currentDay" in parsed)) {
      throw new Error("Geçersiz JSON yedeği");
    }
    data = Object.assign(defaults(), parsed);
    save();
  }

  return {
    get, save, recordAnswer, getWeakTopics, getSkillScores,
    exportBase64, importBase64, importJSON
  };
})();
