#!/usr/bin/env node
"use strict";

const path = require("path");
const fs = require("fs");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");

global.window = {};
for (let wk = 1; wk <= 6; wk++) {
  const f = path.join(DATA_DIR, `week${wk}.js`);
  if (!fs.existsSync(f)) {
    console.error(`MISSING FILE: ${f}`);
    process.exit(1);
  }
  require(f);
}

const days = (global.window.ITEP_DATA && global.window.ITEP_DATA.days) || {};
const errors = [];
const seenIds = new Set();

let totalQuestions = 0;
let errorIdCount = 0;
let evidenceCount = 0;
let writingModelCount = 0;
let speakingModelCount = 0;

function wc(text) {
  const t = String(text || "").trim();
  return t ? t.split(/\s+/).length : 0;
}

for (let d = 1; d <= 42; d++) {
  const day = days[d];
  if (!day) {
    errors.push(`Day ${d} is missing.`);
    continue;
  }

  // Questions
  const qs = day.questions || [];
  if (!qs.length) errors.push(`Day ${d}: no questions.`);
  qs.forEach((q) => {
    totalQuestions++;
    if (!q.id) {
      errors.push(`Day ${d}: question missing id.`);
    } else if (seenIds.has(q.id)) {
      errors.push(`Duplicate question id: ${q.id} (Day ${d})`);
    } else {
      seenIds.add(q.id);
    }

    if (!Array.isArray(q.opts) || q.opts.length !== 4) {
      errors.push(`Day ${d} ${q.id}: opts must have exactly 4 items.`);
    }
    if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) {
      errors.push(`Day ${d} ${q.id}: answer index 'a' out of range (${q.a}).`);
    }

    if (q.type === "error") {
      errorIdCount++;
      const markers = [...String(q.q || "").matchAll(/\[([A-D])\]/g)].map((m) => m[1]);
      if (markers.length !== 4 || markers.join("") !== "ABCD") {
        errors.push(`Day ${d} ${q.id}: error question must have exactly [A][B][C][D], found [${markers.join(",")}].`);
      }
    }
  });

  // Reading evidence verbatim match
  const rText = day.reading && day.reading.text;
  const rQs = (day.reading && day.reading.questions) || [];
  rQs.forEach((rq) => {
    if (rq.evidence) {
      evidenceCount++;
      if (!rText || !rText.includes(rq.evidence)) {
        errors.push(`Day ${d} ${rq.id}: evidence not found verbatim in reading.text.`);
      }
    }
  });

  // Writing model answer + guided steps + word count
  const w = day.writing;
  if (!w) {
    errors.push(`Day ${d}: missing writing object.`);
  } else {
    if (!w.modelAnswer || !String(w.modelAnswer).trim()) {
      errors.push(`Day ${d}: missing writing.modelAnswer.`);
    } else {
      writingModelCount++;
      const n = wc(w.modelAnswer);
      const [minW, maxW] = w.part === 2 ? [175, 225] : [48, 78];
      if (n < minW || n > maxW) {
        errors.push(`Day ${d}: writing.modelAnswer (Part ${w.part}) has ${n} words, expected ${minW}-${maxW}.`);
      }
    }
    if (!Array.isArray(w.guidedSteps) || w.guidedSteps.length === 0) {
      errors.push(`Day ${d}: missing or empty writing.guidedSteps.`);
    }
  }

  // Speaking model answer
  if (!day.speaking || !day.speaking.modelAnswer || !String(day.speaking.modelAnswer).trim()) {
    errors.push(`Day ${d}: missing speaking.modelAnswer.`);
  } else {
    speakingModelCount++;
  }
}

console.log("=== iTEP Mastery OS Data Validation ===");
console.log(`Days checked: 42`);
console.log(`Questions: ${totalQuestions} (Error ID: ${errorIdCount})`);
console.log(`Reading evidence checked: ${evidenceCount}`);
console.log(`Writing model answers: ${writingModelCount} / 42`);
console.log(`Speaking model answers: ${speakingModelCount} / 42`);

if (errors.length) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}

console.log("\nPASS: 0 errors.");
