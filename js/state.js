window.AppState = (() => {
  const STORAGE_KEY = "itep_mastery_os_v1";
  const DAY_MS = 86400000;

  function localDateStr(dateObj = new Date()) {
    try {
      const s = dateObj.toLocaleDateString("sv-SE");
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    } catch {}
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function defaultExamDate() {
    const d = new Date();
    d.setDate(d.getDate() + 70);
    return localDateStr(d);
  }

  function todayStr() {
    return localDateStr(new Date());
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return localDateStr(d);
  }

  const defaults = () => ({
    schemaVersion: 2,
    theme: "dark",
    pin: "",
    targetGoal: "b2", // "b2" (3.5 baraj / 4.0+ güvenli) | "c1" (5.0+ ileri)
    silentOffice: false,
    silentOfficeManual: false,
    examDate: defaultExamDate(),
    energyMode: "25",
    currentDay: 1,
    completedDays: [],
    dailyDate: todayStr(),
    dailyChecks: { summary: false, grammar: false, active: false },
    streak: { count: 0, lastStudyDate: "" },
    answered: {}, // qId -> { correct: bool, topic: string, attempts: n, day: n }
    topicStats: {}, // legacy/derived cache
    mistakes: {}, // qId -> { streak: 0|1, day: n, topic: s, lastCorrectAt: ms|null }
    readingStats: {}, // rqId -> { correct: bool, day: n }
    listeningStats: {}, // lqId -> { correct: bool, day: n }
    listeningLockedPlayed: {}, // day -> true
    vocabMastered: {}, // word -> true
    writingHistory: [], // { date, title, part, wc, text, day }
    writingValidDays: {}, // day -> { wc, part, date }
    writingRubricScores: {}, // day -> 0..6
    writingDrafts: {}, // day -> string
    speakingDone: {}, // day -> true
    speakingRubricScores: {}, // day -> 0..6
    speakingDrafts: {}, // day -> string
    readingDone: {}, // day -> true
    listeningDone: {}, // day -> true
    commuteQueue: {} // day -> { listening: bool, speaking: bool }
  });

  function mergeWithDefaults(parsed) {
    const def = defaults();
    const merged = Object.assign(def, parsed || {});
    merged.schemaVersion = 2;
    merged.dailyChecks = Object.assign(def.dailyChecks, parsed?.dailyChecks || {});
    merged.streak = Object.assign(def.streak, parsed?.streak || {});
    merged.answered = parsed?.answered && typeof parsed.answered === "object" ? parsed.answered : {};
    merged.mistakes = parsed?.mistakes && typeof parsed.mistakes === "object" ? parsed.mistakes : {};
    merged.readingStats = parsed?.readingStats && typeof parsed.readingStats === "object" ? parsed.readingStats : {};
    merged.listeningStats = parsed?.listeningStats && typeof parsed.listeningStats === "object" ? parsed.listeningStats : {};
    merged.listeningLockedPlayed = parsed?.listeningLockedPlayed && typeof parsed.listeningLockedPlayed === "object" ? parsed.listeningLockedPlayed : {};
    merged.vocabMastered = parsed?.vocabMastered && typeof parsed.vocabMastered === "object" ? parsed.vocabMastered : {};
    merged.writingHistory = Array.isArray(parsed?.writingHistory) ? parsed.writingHistory : [];
    merged.writingValidDays = parsed?.writingValidDays && typeof parsed.writingValidDays === "object" ? parsed.writingValidDays : {};
    merged.writingRubricScores = parsed?.writingRubricScores && typeof parsed.writingRubricScores === "object" ? parsed.writingRubricScores : {};
    merged.writingDrafts = parsed?.writingDrafts && typeof parsed.writingDrafts === "object" ? parsed.writingDrafts : {};
    merged.speakingDone = parsed?.speakingDone && typeof parsed.speakingDone === "object" ? parsed.speakingDone : {};
    merged.speakingRubricScores = parsed?.speakingRubricScores && typeof parsed.speakingRubricScores === "object" ? parsed.speakingRubricScores : {};
    merged.speakingDrafts = parsed?.speakingDrafts && typeof parsed.speakingDrafts === "object" ? parsed.speakingDrafts : {};
    merged.readingDone = parsed?.readingDone && typeof parsed.readingDone === "object" ? parsed.readingDone : {};
    merged.listeningDone = parsed?.listeningDone && typeof parsed.listeningDone === "object" ? parsed.listeningDone : {};
    merged.commuteQueue = parsed?.commuteQueue && typeof parsed.commuteQueue === "object" ? parsed.commuteQueue : {};

    if (merged.dailyDate !== todayStr()) {
      merged.dailyDate = todayStr();
      merged.dailyChecks = { summary: false, grammar: false, active: false };
    }
    return merged;
  }

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults();
      return mergeWithDefaults(JSON.parse(raw));
    } catch {
      return defaults();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors in strict private modes
    }
  }

  function get() { return data; }

  function touchStudyActivity() {
    const today = todayStr();
    if (data.streak.lastStudyDate === today) return;
    if (data.streak.lastStudyDate === yesterdayStr()) {
      data.streak.count = (data.streak.count || 0) + 1;
    } else {
      data.streak.count = 1;
    }
    data.streak.lastStudyDate = today;
  }

  function recordAnswer(q, isCorrect, dayNum) {
    const prev = data.answered[q.id];
    data.answered[q.id] = {
      correct: isCorrect,
      topic: q.topic,
      attempts: (prev?.attempts || 0) + 1,
      day: dayNum || prev?.day || data.currentDay
    };

    let srsStatus = null;
    if (isCorrect) {
      const m = data.mistakes[q.id];
      if (m) {
        if (!m.streak || m.streak === 0) {
          m.streak = 1;
          m.lastCorrectAt = Date.now();
          srsStatus = "first_pass";
        } else {
          const elapsed = Date.now() - (m.lastCorrectAt || 0);
          if (elapsed >= DAY_MS) {
            delete data.mistakes[q.id];
            srsStatus = "graduated";
          } else {
            m.streak = 1;
            srsStatus = "wait_24h";
          }
        }
      }
    } else {
      data.mistakes[q.id] = {
        streak: 0,
        day: dayNum || data.currentDay,
        topic: q.topic,
        lastCorrectAt: null
      };
      srsStatus = "added";
    }

    touchStudyActivity();
    save();
    return { srsStatus };
  }

  function recordReadingAnswer(rqId, isCorrect, dayNum) {
    data.readingStats[rqId] = { correct: isCorrect, day: dayNum };
    data.readingDone[dayNum] = true;
    touchStudyActivity();
    save();
  }

  function recordListeningAnswer(lqId, isCorrect, dayNum) {
    data.listeningStats[lqId] = { correct: isCorrect, day: dayNum };
    data.listeningDone[dayNum] = true;
    touchStudyActivity();
    save();
  }

  function recordWritingEntry({ day, title, part, wc, text, rubricScore }) {
    const [minW, maxW] = part === 1 ? [50, 75] : [175, 225];
    const inRange = wc >= minW && wc <= maxW;
    data.writingHistory.unshift({
      date: todayStr(),
      title,
      part,
      wc,
      text,
      day,
      inRange
    });
    data.writingHistory = data.writingHistory.slice(0, 30);
    if (inRange) {
      data.writingValidDays[day] = { wc, part, date: todayStr() };
    }
    if (typeof rubricScore === "number" && rubricScore >= 0 && rubricScore <= 6) {
      data.writingRubricScores[day] = Number(rubricScore.toFixed(1));
    }
    touchStudyActivity();
    save();
    return { inRange, minW, maxW };
  }

  function setSpeakingRubric(day, score) {
    if (typeof score === "number" && score >= 0 && score <= 6) {
      data.speakingRubricScores[day] = Number(score.toFixed(1));
      touchStudyActivity();
      save();
    }
  }

  function enqueueCommute(day, kind) {
    if (!data.commuteQueue[day]) data.commuteQueue[day] = { listening: false, speaking: false };
    data.commuteQueue[day][kind] = true;
    save();
  }

  function resolveCommute(day, kind) {
    if (!data.commuteQueue[day]) return;
    data.commuteQueue[day][kind] = false;
    if (!data.commuteQueue[day].listening && !data.commuteQueue[day].speaking) {
      delete data.commuteQueue[day];
    }
    save();
  }

  function getCommutePending() {
    const out = [];
    Object.keys(data.commuteQueue)
      .map(Number)
      .sort((a, b) => a - b)
      .forEach((day) => {
        const entry = data.commuteQueue[day];
        if (entry && (entry.listening || entry.speaking)) {
          out.push({ day, listening: Boolean(entry.listening), speaking: Boolean(entry.speaking) });
        }
      });
    return out;
  }

  function getWeakTopics(limit = 3) {
    const grouped = {};
    Object.values(data.answered).forEach((entry) => {
      if (!entry || !entry.topic) return;
      if (!grouped[entry.topic]) grouped[entry.topic] = { right: 0, total: 0 };
      grouped[entry.topic].total += 1;
      if (entry.correct) grouped[entry.topic].right += 1;
    });
    return Object.entries(grouped)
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

  function getCefr(score) {
    if (score >= 5.5) return "C2";
    if (score >= 4.5) return "C1";
    if (score >= 3.5) return "B2";
    if (score >= 2.5) return "B1";
    if (score >= 2.0) return "A2";
    return "A1";
  }

  function avgObjValues(obj) {
    const vals = Object.values(obj).filter((v) => typeof v === "number" && v >= 0 && v <= 6);
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function getSkillScores() {
    // 1. Grammar (unique answered Q accuracy)
    const gVals = Object.values(data.answered);
    const gDays = new Set(gVals.map((x) => x.day).filter(Boolean)).size;
    const grammar = gVals.length
      ? Math.min(6.0, 1.5 + (gVals.filter((x) => x.correct).length / gVals.length) * 3.8 + Math.min(0.7, gDays * 0.04))
      : 2.0;

    // 2. Reading (unique reading Q accuracy)
    const rVals = Object.values(data.readingStats);
    const rDays = new Set(rVals.map((x) => x.day).filter(Boolean)).size;
    const reading = rVals.length
      ? Math.min(6.0, 1.5 + (rVals.filter((x) => x.correct).length / rVals.length) * 3.8 + Math.min(0.7, rDays * 0.04))
      : 2.0;

    // 3. Listening (unique listening Q accuracy)
    const lVals = Object.values(data.listeningStats);
    const lDays = new Set(lVals.map((x) => x.day).filter(Boolean)).size;
    const listening = lVals.length
      ? Math.min(6.0, 1.5 + (lVals.filter((x) => x.correct).length / lVals.length) * 3.8 + Math.min(0.7, lDays * 0.04))
      : 2.0;

    // 4. Writing (unique valid days in official word-count range + optional AI rubric avg)
    const validWCount = Object.keys(data.writingValidDays).length;
    const wRubric = avgObjValues(data.writingRubricScores);
    const wBase = validWCount ? Math.min(6.0, 2.0 + Math.min(3.5, validWCount * 0.35)) : 2.0;
    const writing = wRubric !== null
      ? Math.min(6.0, (validWCount ? wBase * 0.35 + wRubric * 0.65 : wRubric))
      : wBase;

    // 5. Speaking (unique speakingDone days + optional AI rubric avg)
    const sCount = Object.keys(data.speakingDone).length;
    const sRubric = avgObjValues(data.speakingRubricScores);
    const sBase = sCount ? Math.min(6.0, 2.0 + Math.min(3.5, sCount * 0.35)) : 2.0;
    const speaking = sRubric !== null
      ? Math.min(6.0, (sCount ? sBase * 0.35 + sRubric * 0.65 : sRubric))
      : sBase;

    const overall = Number(((grammar + reading + listening + writing + speaking) / 5).toFixed(1));
    return {
      overall,
      cefr: getCefr(overall),
      skills: [
        { label: "Grammar", val: Number(grammar.toFixed(1)) },
        { label: "Writing", val: Number(writing.toFixed(1)) },
        { label: "Speaking", val: Number(speaking.toFixed(1)) },
        { label: "Reading", val: Number(reading.toFixed(1)) },
        { label: "Listening", val: Number(listening.toFixed(1)) }
      ]
    };
  }

  /* Modern UTF-8 + gzip Base64url Sync */
  function bytesToBase64Url(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function base64UrlToBytes(b64u) {
    const b64 = b64u.replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "===".slice((b64.length + 3) % 4);
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function buildSyncPayload(lite = false) {
    const copy = JSON.parse(JSON.stringify(data));
    if (lite) {
      copy.writingHistory = [];
      copy.writingDrafts = {};
      copy.speakingDrafts = {};
    }
    return copy;
  }

  async function exportSyncCode({ lite = false } = {}) {
    const json = JSON.stringify(buildSyncPayload(lite));
    const utf8 = new TextEncoder().encode(json);
    if (typeof CompressionStream === "function") {
      try {
        const cs = new CompressionStream("gzip");
        const writer = cs.writable.getWriter();
        writer.write(utf8);
        writer.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        return "gz:" + bytesToBase64Url(new Uint8Array(buf));
      } catch {
        // Fallback to plain UTF-8 base64url
      }
    }
    return "u8:" + bytesToBase64Url(utf8);
  }

  async function importSyncCode(rawCode) {
    const code = String(rawCode || "").trim();
    if (!code) throw new Error("Sync kodu boş.");
    let json = "";
    if (code.startsWith("gz:")) {
      if (typeof DecompressionStream !== "function") {
        throw new Error("Bu tarayıcı sıkıştırılmış Sync kodunu (gzip) desteklemiyor. JSON yedeğini kullan.");
      }
      const bytes = base64UrlToBytes(code.slice(3));
      const ds = new DecompressionStream("gzip");
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      json = new TextDecoder().decode(buf);
    } else if (code.startsWith("u8:")) {
      const bytes = base64UrlToBytes(code.slice(3));
      json = new TextDecoder().decode(bytes);
    } else {
      // Legacy plain Base64 UTF-8 fallback without deprecated escape/unescape
      const bytes = base64UrlToBytes(code);
      json = new TextDecoder().decode(bytes);
    }
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object" || !("currentDay" in parsed)) {
      throw new Error("Geçersiz Sync kodu");
    }
    data = mergeWithDefaults(parsed);
    save();
  }

  function importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== "object" || !("currentDay" in parsed)) {
      throw new Error("Geçersiz JSON yedeği");
    }
    data = mergeWithDefaults(parsed);
    save();
  }

  return {
    DAY_MS,
    todayStr,
    get, save, touchStudyActivity,
    recordAnswer, recordReadingAnswer, recordListeningAnswer,
    recordWritingEntry, setSpeakingRubric,
    enqueueCommute, resolveCommute, getCommutePending,
    getWeakTopics, getCefr, getSkillScores,
    exportSyncCode, importSyncCode, importJSON
  };
})();
