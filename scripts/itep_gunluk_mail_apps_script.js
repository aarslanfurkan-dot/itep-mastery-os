/**
 * iTEP A1 -> B2 -> C1 Günlük Çalışma & Hatırlatma Mail Otomasyonu (Google Apps Script)
 * Bilgisayar kapalıyken de Google sunucularında çalışır (0 TL).
 *
 * KURULUM (2 Dakika):
 * 1. https://script.google.com adresine git -> "Yeni Proje" aç.
 * 2. Bu dosyanın tüm içeriğini yapıştır ve Kaydet (Ctrl+S).
 * 3. Sol menüden "Proje Ayarları" (dişli) -> "Komut Dosyası Özellikleri" (Script Properties) bölümüne git:
 *    - "Komut dosyası özelliği ekle" de.
 *    - Özellik (Key):   RECIPIENTS
 *    - Değer (Value):   ornek1@gmail.com,ornek2@sirket.com  (virgülle ayırarak)
 *    - Kaydet.
 * 4. Üstteki fonksiyon listesinden "kurulumYap"ı seç -> "Çalıştır"a bas (Gmail iznini onayla).
 * 5. (İsteğe bağlı) Hemen denemek için "testGonder"i seçip "Çalıştır"a bas.
 */

const START_DATE = new Date("2026-12-22T00:00:00+03:00");
const APP_URL = "https://aarslanfurkan-dot.github.io/itep-mastery-os/";

function getRecipients() {
  const raw = PropertiesService.getScriptProperties().getProperty("RECIPIENTS");
  if (!raw || !raw.trim()) {
    throw new Error("RECIPIENTS script property tanımlı değil. Proje Ayarları -> Komut Dosyası Özellikleri bölümüne ekleyin.");
  }
  return raw.split(",").map(s => s.trim()).filter(Boolean);
}

const LESSONS = [
  {
    topic: "1. Tenses: Present Simple vs. Present Continuous",
    summary: "Genel alışkanlıklar için <b>V1 / V-s</b> (I work), şu an olanlar için <b>am/is/are + V-ing</b> (I am working) kullanılır.",
    q1: "Alex ___ to the office three days a week. (A) go  (B) goes  (C) going  (D) is go",
    a1: "<b>Cevap: B (goes)</b> — Düzenli alışkanlık (three days a week) olduğu için geniş zaman + tekil özne (-s).",
    q2: "HATA BUL: [A] Right now, [B] the team [C] prepare [D] the weekly report.",
    a2: "<b>Cevap: C (prepare → is preparing)</b> — 'Right now' şu anı gösterir.",
    writing: "<b>A1 Taklit Görevi:</b> Aşağıdaki kalıbı kendi hayatına göre 2 kez yaz:<br><i>'My name is Deniz. I work at a company as a project specialist. I go to the office three days a week.'</i>"
  },
  {
    topic: "2. Tenses: Past Simple vs. Present Perfect",
    summary: "Belli geçmiş zaman (yesterday, in 2025) → <b>V2</b>. Etkisi süren / 'since, for, already' → <b>have/has + V3</b>.",
    q1: "I ___ in Istanbul since April 2025. (A) live  (B) lived  (C) have lived  (D) am living",
    a1: "<b>Cevap: C (have lived)</b> — 'since April 2025' geçmişten bugüne devamı gösterir.",
    q2: "HATA BUL: [A] Yesterday, [B] we have sent [C] all trucks [D] on time.",
    a2: "<b>Cevap: B (have sent → sent)</b> — 'Yesterday' net geçmiş zamandır, V2 ister.",
    writing: "<b>A1 Taklit Görevi:</b><br><i>'I bought a new bike last summer. I have lived in Istanbul for many years.'</i>"
  },
  {
    topic: "3. Past Perfect (had + V3)",
    summary: "Geçmişteki iki olaydan <b>daha önce</b> biten iş için <b>had + V3</b> kullanılır ('By the time...' kalıbına dikkat).",
    q1: "By the time the truck arrived, the team ___ loading. (A) finished  (B) had finished  (C) has finished  (D) finishes",
    a1: "<b>Cevap: B (had finished)</b> — Kamyon gelmeden önce yükleme bitmişti.",
    q2: "HATA BUL: [A] Before he joined [B] the meeting, [C] he already read [D] the email.",
    a2: "<b>Cevap: C (already read → had already read)</b> — Toplantıdan önce maili okumuştu.",
    writing: "<b>A1→A2 Bağlama:</b> 'because' kullan:<br><i>'I was late because the traffic was heavy.'</i> (Buna benzer 2 cümle yaz.)"
  },
  {
    topic: "4. Subject-Verb Agreement (Özne-Yüklem Uyumu)",
    summary: "<b>Neither A nor B</b> → fiil B'ye uyar. <b>The number of</b> → tekil fiil (is/was); <b>A number of</b> → çoğul fiil (are/were).",
    q1: "Neither the drivers nor the manager ___ aware of the delay. (A) were  (B) are  (C) was  (D) have",
    a1: "<b>Cevap: C (was)</b> — En yakın özne 'the manager' tekildir.",
    q2: "HATA BUL: [A] The number of [B] electric cars [C] are growing [D] every year.",
    a2: "<b>Cevap: C (are growing → is growing)</b> — 'The number of' her zaman tekil fiil alır.",
    writing: "<b>A2 Bağlama:</b> 'so' (bu yüzden) kullan:<br><i>'I do not have a home charger, so I prefer a hybrid car.'</i>"
  },
  {
    topic: "5. Passive Voice (Edilgen Yapı: be + V3)",
    summary: "Öznenin işi yapan değil <b>etkilenen</b> olduğu cümlelerde <b>am/is/are/must/will + be + V3</b> kullanılır.",
    q1: "All customs documents must ___ before departure. (A) sign  (B) be signed  (C) signed  (D) signing",
    a1: "<b>Cevap: B (be signed)</b> — Belgeler imzalanır: must + be + V3.",
    q2: "HATA BUL: [A] The new website [B] was design [C] by an architect [D] last month.",
    a2: "<b>Cevap: B (was design → was designed)</b> — Edilgen yapıda fiilin 3. hali (V3) gerekir.",
    writing: "<b>A2→B1 Görevi:</b> 'but' ile iki fikri birleştir:<br><i>'I like swimming, but I do not like crowded gyms.'</i>"
  },
  {
    topic: "6. Conditionals (If Clauses: Type 1, 2, 3)",
    summary: "Type 1: <b>If V1, will V1</b> | Type 2 (hayali): <b>If V2, would V1</b> | Type 3 (geçmiş pişmanlık): <b>If had V3, would have V3</b>.",
    q1: "If I ___ more free time now, I would study two hours a day. (A) have  (B) had  (C) will have  (D) had had",
    a1: "<b>Cevap: B (had)</b> — Şu anki hayali durum (would study) → Type 2 (If + V2).",
    q2: "HATA BUL: [A] If we had checked [B] the route, [C] we would avoid [D] the delay yesterday.",
    a2: "<b>Cevap: C (would avoid → would have avoided)</b> — 'yesterday' geçmişe ait → Type 3.",
    writing: "<b>B1 Kısa Not (50 kelime):</b> Bir tedarikçiye teslimatın geciktiğini ve yeni tarih istediğini 4 kısa cümleyle yaz."
  },
  {
    topic: "7. Bağlaçlar: Although vs. Despite",
    summary: "<b>Although / Even though + Cümle (Özne+Fiil)</b> | <b>Despite / In spite of + İsim veya V-ing</b>.",
    q1: "___ the heavy rain, all shipments arrived safely. (A) Although  (B) Despite  (C) Because  (D) However",
    a1: "<b>Cevap: B (Despite)</b> — 'the heavy rain' isim öbeğidir, fiil yoktur.",
    q2: "HATA BUL: [A] Despite he was [B] very tired, [C] he swam 1,000 meters [D] after work.",
    a2: "<b>Cevap: A (Despite he was → Although he was)</b> — 'he was' tam cümledir.",
    writing: "<b>B1 Kalıp Tekrarı:</b><br><i>'Although my schedule is busy, I study English for 15 minutes every day.'</i>"
  },
  {
    topic: "8. Sayılamayan İsimler (Uncountable Nouns)",
    summary: "<b>advice, information, equipment, furniture, luggage, traffic</b> kelimeleri asla <b>-s</b> veya <b>a/an</b> almaz; 'some / a piece of' alır.",
    q1: "She gave me ___ useful advice for the iTEP exam. (A) a  (B) an  (C) many  (D) some",
    a1: "<b>Cevap: D (some)</b> — 'advice' sayılamaz.",
    q2: "HATA BUL: [A] We bought [B] new camping equipments [C] for our trip [D] last week.",
    a2: "<b>Cevap: B (equipments → equipment)</b> — 'equipment' çoğul (-s) almaz.",
    writing: "<b>B1 Kısa E-posta:</b> 'Dear Manager, I am writing to inform you about...' kalıbıyla 50 kelimelik bir toplantı erteleme notu yaz."
  },
  {
    topic: "9. Gerunds & Infinitives (V-ing vs. to V1)",
    summary: "<b>look forward to, avoid, enjoy, suggest + V-ing</b> | <b>decide, plan, want, hope + to V1</b>.",
    q1: "We look forward to ___ the contract next week. (A) sign  (B) signing  (C) to sign  (D) signed",
    a1: "<b>Cevap: B (signing)</b> — 'look forward to' içindeki 'to' edattır, V-ing ister.",
    q2: "HATA BUL: [A] The company decided [B] expanding [C] its warehouse [D] next year.",
    a2: "<b>Cevap: B (expanding → to expand)</b> — 'decide' fiilinden sonra 'to + V1' gelir.",
    writing: "<b>B1→B2 Cümle:</b><br><i>'I look forward to visiting Spain next spring.'</i> ve <i>'I decided to improve my writing skills.'</i>"
  },
  {
    topic: "10. Prepositions & Collocations (Edatlar)",
    summary: "Türkçeden en çok karıştırılanlar: <b>depend on</b> (of değil), <b>interested in</b>, <b>responsible for</b>, <b>arrive at/in</b>.",
    q1: "Fuel costs depend heavily ___ global oil prices. (A) of  (B) from  (C) on  (D) with",
    a1: "<b>Cevap: C (on)</b> — 'depend on'.",
    q2: "HATA BUL: [A] She is responsible [B] from daily planning [C] at her company [D] in Istanbul.",
    a2: "<b>Cevap: B (from → for)</b> — 'responsible for'.",
    writing: "<b>B1→B2 Tanıtım:</b> İşini anlatan 4 cümle yaz: <i>'I am responsible for daily planning. My work depends on clear communication.'</i>"
  },
  {
    topic: "11. Relative Clauses (who / which / whose / where)",
    summary: "İnsan → <b>who</b> | Nesne → <b>which</b> | İyelik ('-nın') → <b>whose</b> | Yer → <b>where</b>.",
    q1: "The supplier, ___ warehouse is nearby, delivers daily. (A) who  (B) which  (C) whose  (D) where",
    a1: "<b>Cevap: C (whose)</b> — Tedarikçinin deposu (iyelik).",
    q2: "HATA BUL: [A] This is the studio [B] which my friend [C] designs custom products [D] for clients.",
    a2: "<b>Cevap: B (which → where)</b> — Stüdyonun <u>içinde</u> tasarım yapılıyor → 'where'.",
    writing: "<b>B2 Opinion Essay Başlangıcı (3 cümle):</b><br><i>'In recent years, hybrid work has become popular. While some prefer the office, I believe hybrid work is better for two reasons.'</i>"
  },
  {
    topic: "12. Inversion & B2→C1 Geçişler",
    summary: "<b>Not only + yardımcı fiil + özne + fiil</b> (devrik yapı) ve güçlü bağlaçlar: <b>However, Furthermore, Consequently, Therefore</b>.",
    q1: "Not only ___ on time, but he also cut costs by 10%. (A) he delivered  (B) did he deliver  (C) delivered he  (D) he did deliver",
    a1: "<b>Cevap: B (did he deliver)</b> — Cümle başında 'Not only' varsa soru düzeni gibi devrik olur.",
    q2: "HATA BUL: [A] Hybrid work saves time; [B] moreover, it [C] also reduce [D] commuting stress.",
    a2: "<b>Cevap: C (reduce → reduces)</b> — 'it' tekil özne olduğu için '-s' alır.",
    writing: "<b>B2 Mini Essay (100+ kelime):</b> 'First, ... For example, ... Second, ... In conclusion, ...' iskeletiyle hibrit çalışma hakkında kısa bir yazı yaz."
  }
];

function getDayIndex() {
  const now = new Date();
  const diff = Math.floor((now - START_DATE) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function sendMorningLesson() {
  const dayIdx = getDayIndex();
  if (dayIdx >= 42) return;

  const recipients = getRecipients();
  const lesson = LESSONS[dayIdx % LESSONS.length];
  const dayNum = dayIdx + 1;

  const subject = `[iTEP Gün ${dayNum}] ${lesson.topic} (15 dk Çalışma)`;
  const html = `
    <div style="font-family:Arial,sans-serif; max-width:640px; color:#1e293b; line-height:1.6;">
      <h2 style="color:#0284c7; margin-bottom:4px;">Günaydın — iTEP Gün ${dayNum} / 42</h2>
      <p style="color:#64748b; margin-top:0;">Bugünkü hedef: 5 dk Grammar + 7 dk Basit Writing + 3 dk Kontrol</p>
      <hr style="border:none; border-top:1px solid #e2e8f0;" />
      <h3>Konu Özeti: ${lesson.topic}</h3>
      <p style="background:#f8fafc; padding:12px; border-left:4px solid #0284c7;">${lesson.summary}</p>

      <h3>Aktif Hatırlama — Bugünün 2 Sorusu</h3>
      <p><b>Soru 1 (Boşluk Doldurma):</b> ${lesson.q1}</p>
      <p><b>Soru 2 (Hata Bulma):</b> ${lesson.q2}</p>
      <p style="font-size:13px; color:#64748b;"><i>İpucu: Önce kendi cevabını belirle! Çözümler ve açıklamalar saat <b>16:40</b> hatırlatma mailinde gelecek.</i></p>

      <h3>Bugünün Writing Alıştırması (A1 → B2)</h3>
      <p style="background:#fffbeb; padding:12px; border-left:4px solid #f59e0b;">${lesson.writing}</p>
      <p style="font-size:12px; color:#64748b;">Detaylı ders, sesli Listening ve QR Sync için <a href="${APP_URL}">iTEP Mastery OS</a> uygulamasını açabilirsin.</p>
    </div>
  `;

  recipients.forEach(email => {
    MailApp.sendEmail({ to: email, subject: subject, htmlBody: html });
  });
}

function sendAfternoonReminder() {
  const dayIdx = getDayIndex();
  if (dayIdx >= 42) return;

  const recipients = getRecipients();
  const lesson = LESSONS[dayIdx % LESSONS.length];
  const dayNum = dayIdx + 1;

  const subject = `[16:40 Çözüm & Hatırlatma] iTEP Gün ${dayNum} — 10 Dakikanı Ayırdın mı?`;
  const html = `
    <div style="font-family:Arial,sans-serif; max-width:600px; color:#1e293b; line-height:1.6;">
      <h3 style="color:#ea580c;">16:40 iTEP Çözümleri &amp; Hatırlatma (Gün ${dayNum} / 42)</h3>
      <p>Bugünkü konun: <b>${lesson.topic}</b></p>

      <h3>Sabah Sorularının Çözümleri</h3>
      <p style="background:#f0fdf4; padding:10px; border-left:4px solid #16a34a;">
        <b>Soru 1:</b> ${lesson.a1}<br><br>
        <b>Soru 2:</b> ${lesson.a2}
      </p>

      <p>Şimdi sadece <b>10 dakika</b> ayırıp şu tek görevi tamamla:</p>
      <div style="background:#f8fafc; padding:12px; border-left:4px solid #ea580c;">${lesson.writing}</div>
      <p style="font-size:13px; color:#475569;">Devam etmek için: <a href="${APP_URL}">${APP_URL}</a></p>
    </div>
  `;

  recipients.forEach(email => {
    MailApp.sendEmail({ to: email, subject: subject, htmlBody: html });
  });
}

/**
 * Tek seferlik çalıştırılır: Eski tetikleyicileri temizler, 08:00 ve 16:40 tetikleyicilerini kurar.
 */
function kurulumYap() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger("sendMorningLesson")
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .nearMinute(0)
    .inTimezone("Europe/Istanbul")
    .create();

  ScriptApp.newTrigger("sendAfternoonReminder")
    .timeBased()
    .everyDays(1)
    .atHour(16)
    .nearMinute(40)
    .inTimezone("Europe/Istanbul")
    .create();

  Logger.log("Kurulum tamamlandı: 08:00 ve 16:40 tetikleyicileri aktif.");
}

/**
 * Hemen test maili göndermek için bu fonksiyonu çalıştırabilirsin.
 */
function testGonder() {
  sendMorningLesson();
  sendAfternoonReminder();
}
