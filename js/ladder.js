window.WritingLadder = (() => {
  const U = () => window.UIHelpers;
  const Speech = () => window.SpeechEngine;

  const A1_EXAMPLES = [
    { en: "My name is Alex, and I live in Istanbul.", tr: "Adım Alex ve İstanbul'da yaşıyorum. (Kalıp: My name is ..., and I live in ...)", ph: "Örn: My name is Deniz, and I live in Izmir." },
    { en: "I work at a company as a project specialist.", tr: "Bir şirkette proje uzmanı olarak çalışıyorum. (Kalıp: I work at ... as a ...)", ph: "Örn: I work at a bank as an analyst." },
    { en: "I go to the office three days a week.", tr: "Haftada üç gün ofise gidiyorum. (Kalıp: I go to ... [sayı] days a week.)", ph: "Örn: I swim three days a week." },
    { en: "I cannot come today because I have a meeting.", tr: "Bugün gelemem çünkü toplantım var. (Kalıp: I cannot ... because I have ...)", ph: "Örn: I cannot join today because I have an exam." },
    { en: "I want to improve my English for my career.", tr: "Kariyerim için İngilizcemi geliştirmek istiyorum. (Kalıp: I want to [fiil] for ...)", ph: "Örn: I want to travel to Europe next year." }
  ];

  const A2_TASKS = [
    { p: "Cümle 1: 'The train was late.' + Cümle 2: 'The weather was bad.' → 'because' ile birleştir.", hint: "The train was late because the weather was bad." },
    { p: "Cümle 1: 'I am very busy today.' + Cümle 2: 'Let us meet tomorrow.' → 'so' ile birleştir.", hint: "I am very busy today, so let us meet tomorrow." },
    { p: "Cümle 1: 'I like working at the office.' + Cümle 2: 'I prefer hybrid schedules.' → 'but' ile birleştir.", hint: "I like working at the office, but I prefer hybrid schedules." }
  ];

  const W_TASKS = {
    p1: {
      prompt: "Part 1 (5 dk • 50–75 kelime): You ordered supplies from a company, but some boxes arrived damaged. Write a short email asking for a replacement.",
      skeleton: "Dear Manager,\n\nI am writing to inform you about our recent order. Unfortunately, five boxes arrived damaged today because of poor packaging.\n\nCould you please send replacement boxes by Friday? Please let me know if you need photos of the items.\n\nThank you for your help and quick support.\n\nBest regards,\n[Adın]"
    },
    p2: {
      prompt: "Part 2 (20 dk • 175–225 kelime): Some people prefer working from home, while others prefer working in an office. What is your opinion? Give reasons and examples.",
      skeleton: "In recent years, working from home has become very popular in many industries. While some people prefer the office every day, I believe a hybrid model is the best option for two main reasons.\n\nFirst, working from home saves valuable time and reduces daily stress. For example, employees do not spend two hours in heavy traffic every morning. As a result, they feel more energetic and can focus better on individual tasks such as writing reports or planning schedules.\n\nSecond, going to the office a few days a week is essential for strong teamwork. When colleagues meet face to face, they solve unexpected problems faster and share creative ideas more easily. This also helps new team members feel welcomed and supported.\n\nOf course, some managers worry that remote days may lower discipline. However, clear weekly goals and short online check-ins easily solve this issue.\n\nIn conclusion, combining home and office work offers both personal comfort and effective communication. Therefore, modern companies should support flexible hybrid schedules for their employees."
    }
  };

  function render(container) {
    const h = U();
    let timerId = null;

    container.innerHTML = `
      <div class="card">
        <h1>Writing Merdiveni (A1 → A2 → B1 → B2)</h1>
        <p class="muted" style="margin-top:4px;">Uzun metin yazıp tıkanmak yerine 4 kolay basamakta ilerle: Önce 4–8 kelimelik A1 cümlelerini taklit et, sonra bağla, sonra hazır iskeletle resmi iTEP formatına geç.</p>
      </div>

      <div class="card mt-lg">
        <h2>Adım 1 (A1): 5 Temel Cümle Kalıbı — "Dinle, Bak ve Aynısını Yaz"</h2>
        <p class="muted small-note" style="margin-bottom:10px;">Kural: Sadece <strong>Özne + Fiil + Nesne</strong>. Örnekleri kendi hayatına göre değiştirip yaz.</p>
        <div id="ladderA1Box"></div>
      </div>

      <div class="card mt-lg">
        <h2>Adım 2 (A2): İki Basit Cümleyi Bağla (because / so / but)</h2>
        <div class="overview-box" style="margin-bottom:10px;">
          <strong>because</strong> (çünkü) • <strong>so</strong> (bu yüzden) • <strong>but</strong> (ama) — İki kısa cümleyi tek akıcı B1 cümlesine dönüştürür.
        </div>
        <div id="ladderA2Box"></div>
      </div>

      <div class="card mt-lg">
        <div class="card-head">
          <h2>Adım 3 &amp; 4 (B1 → B2): Süreli iTEP Part 1 &amp; Part 2</h2>
          <span class="pill-tag">Kalan: <strong id="ladderClock">05:00</strong></span>
        </div>
        <div class="btn-row" style="margin-bottom:10px;">
          <label class="sr-only" for="ladderMode">Writing Bölümü</label>
          <select id="ladderMode" style="width:auto;">
            <option value="p1">Part 1: Kısa Not (5 dk • 50–75 kelime)</option>
            <option value="p2">Part 2: Opinion Essay (20 dk • 175–225 kelime)</option>
          </select>
          <button type="button" id="ladderFillBtn" class="btn secondary sm">Hazır Basit İskeleti Doldur</button>
          <button type="button" id="ladderStartBtn" class="btn primary sm">Süreyi Başlat</button>
          <button type="button" id="ladderStopBtn" class="btn ghost sm">Durdur</button>
        </div>
        <div id="ladderPrompt" class="passage-box"></div>
        <textarea id="ladderText" rows="7" aria-label="Writing merdiveni editörü" placeholder="Buraya yaz veya önce 'Hazır Basit İskeleti Doldur' ile başlayıp sadece kendi cümlelerini değiştir..."></textarea>
        <div class="xray-bar">
          <span id="ladderCount" class="wc-pill warn">0 kelime</span>
          <div class="btn-row">
            <button type="button" id="ladderCheckBtn" class="btn ok sm">Anlık Kontrol &amp; Hata Bul</button>
            <button type="button" id="ladderCopyBtn" class="btn secondary sm">AI'a Kopyala (Düzeltme İste)</button>
          </div>
        </div>
        <div id="ladderResult" class="mt-lg"></div>
      </div>
    `;

    // Render A1 rows
    const a1Box = h.$("ladderA1Box");
    A1_EXAMPLES.forEach((ex, i) => {
      const row = document.createElement("div");
      row.className = "ladder-row";
      row.innerHTML = `
        <div class="model-line">${i + 1}. Örnek: ${h.escapeHtml(ex.en)}</div>
        <div class="muted small-note" style="margin-bottom:6px;">${h.escapeHtml(ex.tr)}</div>
        <div class="btn-row">
          <input type="text" id="ladA1_${i}" aria-label="A1 örnek ${i + 1}" placeholder="${h.escapeHtml(ex.ph)}" style="flex:1; min-width:210px;" />
          <button type="button" class="btn secondary sm" data-speak-a1="${i}">🔊 Dinle</button>
        </div>
        <div id="ladA1Fb_${i}" class="mini-fb" aria-live="polite"></div>
      `;
      a1Box.appendChild(row);
      const inp = row.querySelector(`#ladA1_${i}`);
      const fb = row.querySelector(`#ladA1Fb_${i}`);
      inp.oninput = () => {
        const v = inp.value.trim();
        if (!v) { fb.textContent = ""; return; }
        const wc = h.countWords(v);
        if (!/^[A-Z]/.test(v)) { fb.className = "mini-fb warn"; fb.textContent = "İpucu: Cümleye büyük harfle başla."; return; }
        if (!/[.!?]$/.test(v)) { fb.className = "mini-fb warn"; fb.textContent = "İpucu: Sonuna nokta (.) koy."; return; }
        if (wc < 4) { fb.className = "mini-fb warn"; fb.textContent = "Biraz kısa oldu; en az 4 kelimelik tam cümle yaz."; return; }
        const traps = h.checkTurkishTraps(v);
        if (traps.length) { fb.className = "mini-fb warn"; fb.textContent = traps[0]; return; }
        fb.className = "mini-fb ok";
        fb.textContent = `Harika! (${wc} kelime, büyük harf ve noktalama doğru ✓)`;
      };
    });
    a1Box.querySelectorAll("[data-speak-a1]").forEach((btn) => {
      btn.onclick = () => Speech().speak(A1_EXAMPLES[Number(btn.dataset.speakA1)].en, { rate: 0.86 });
    });

    // Render A2 rows
    const a2Box = h.$("ladderA2Box");
    A2_TASKS.forEach((t, i) => {
      const row = document.createElement("div");
      row.className = "ladder-row";
      row.innerHTML = `
        <div class="model-line" style="margin-bottom:6px;">${h.escapeHtml(t.p)}</div>
        <div class="btn-row">
          <input type="text" id="ladA2_${i}" aria-label="A2 bağlama görevi ${i + 1}" placeholder="Birleştirilmiş cümleyi yaz..." style="flex:1; min-width:210px;" />
          <button type="button" class="btn secondary sm" data-hint-a2="${i}">Örnek Çözümü Gör</button>
        </div>
        <div id="ladA2Fb_${i}" class="mini-fb ok" aria-live="polite"></div>
      `;
      a2Box.appendChild(row);
    });
    a2Box.querySelectorAll("[data-hint-a2]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.hintA2);
        h.$(`ladA2Fb_${idx}`).textContent = "Örnek Çözüm: " + A2_TASKS[idx].hint;
      };
    });

    // Timed B1-B2 practice
    const updateMode = () => {
      const m = h.$("ladderMode").value;
      h.$("ladderPrompt").textContent = W_TASKS[m].prompt;
      h.$("ladderClock").textContent = m === "p1" ? "05:00" : "20:00";
      h.clearTimer(timerId);
      timerId = null;
      updateCount();
    };
    const updateCount = () => {
      const m = h.$("ladderMode").value;
      const wc = h.countWords(h.$("ladderText").value);
      const [minW, maxW] = m === "p1" ? [50, 75] : [175, 225];
      const pill = h.$("ladderCount");
      pill.textContent = `${wc} kelime (hedef ${minW}–${maxW})`;
      pill.className = "wc-pill " + (wc >= minW && wc <= maxW ? "ok" : "warn");
    };

    h.$("ladderMode").onchange = updateMode;
    h.$("ladderText").oninput = updateCount;
    h.$("ladderFillBtn").onclick = () => {
      const m = h.$("ladderMode").value;
      h.$("ladderText").value = W_TASKS[m].skeleton;
      updateCount();
    };
    h.$("ladderStartBtn").onclick = () => {
      h.clearTimer(timerId);
      const m = h.$("ladderMode").value;
      let left = m === "p1" ? 300 : 1200;
      timerId = h.registerTimer(setInterval(() => {
        left--;
        h.$("ladderClock").textContent = h.formatMMSS(left);
        if (left <= 0) {
          h.clearTimer(timerId);
          timerId = null;
          Speech().playBeep();
        }
      }, 1000));
    };
    h.$("ladderStopBtn").onclick = () => {
      h.clearTimer(timerId);
      timerId = null;
    };
    h.$("ladderCheckBtn").onclick = () => {
      const m = h.$("ladderMode").value;
      const txt = h.$("ladderText").value.trim();
      if (!txt) {
        h.$("ladderResult").innerHTML = `<div class="rationale-card">Önce metin yaz veya iskeleti doldur.</div>`;
        return;
      }
      const wc = h.countWords(txt);
      const [minW, maxW] = m === "p1" ? [50, 75] : [175, 225];
      const notes = [];
      if (wc < minW) notes.push(`• Kelime sayısı (${wc}) düşük; hedef ${minW}–${maxW}. Bir örnek cümle ekle.`);
      else if (wc > maxW) notes.push(`• Kelime sayısı (${wc}) sınırı (${maxW}) aşıyor; kısa tut.`);
      else notes.push(`• Kelime sayısı (${wc}) resmi sınav aralığında (${minW}–${maxW}) ✓`);
      h.checkTurkishTraps(txt).forEach((n) => notes.push(`• ${n}`));
      const connList = ["because", "first", "second", "however", "therefore", "for example", "in conclusion", "although", "despite"];
      const hasConn = connList.some((c) => h.hasWord(txt, c));
      notes.push(hasConn ? "• Bağlaç kullanımı mevcut ✓" : "• Bağlaç ekle: First, For example, However, Therefore, In conclusion.");
      h.$("ladderResult").innerHTML = `<div class="rationale-card">${notes.join("<br>")}</div>`;
    };
    h.$("ladderCopyBtn").onclick = () => {
      const m = h.$("ladderMode").value;
      const txt = h.$("ladderText").value.trim();
      const wc = h.countWords(txt);
      const prompt = `Seviyem şu an A1-B1. Aşağıdaki iTEP Writing ${m.toUpperCase()} yazımı:\n1) Çok basit ve anlaşılır şekilde hatalarını düzelt\n2) Resmi iTEP rubriğine göre 0-6 tahmini puan ver\n3) B2 seviyesine çıkaran doğal versiyonunu yaz\n\nSoru: ${W_TASKS[m].prompt}\nKelime: ${wc}\n\nYazım:\n${txt}`;
      h.copyTextWithFallback(prompt)
        .then(() => { h.$("ladderResult").innerHTML = `<div class="rationale-card">AI değerlendirme promptu kopyalandı! Sohbete yapıştırıp geri bildirim alabilirsin.</div>`; })
        .catch(() => { h.$("ladderResult").innerHTML = `<div class="rationale-card">Otomatik kopyalama engellendi; metni seçip manuel kopyalayabilirsin.</div>`; });
    };

    updateMode();
  }

  return { render };
})();
