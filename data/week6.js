window.ITEP_DATA = window.ITEP_DATA || { days: {} };

Object.assign(window.ITEP_DATA.days, {
  36: {
    day: 36, week: 6, title: "Grammar Error Identification Hız Kampı (Sadece Hatalı Kısmı Bulma)", category: "Error ID Sprint",
    lesson: {
      formula: "Hızlı 4-Tarama Kuralı: 1) Özne-Fiil Uyumu → 2) Zaman Zarfı-Fiil → 3) Edat/Bağlaç → 4) Paralellik/Sayılamayan",
      rules: [
        "iTEP Grammar Part 2'de ~12 soru sadece hatalı altı çizili kısmı bulmaktır — soru başına max 25 sn ayır.",
        "Cümleyi çevirme; doğrudan 4 altı çizili bloğu (A, B, C, D) yukarıdaki 4 filtreye göre tara.",
        "En sık hata: 'despite of', 'more faster', 'was occurred', 'advices/equipments', 'told that', 'neither... were'."
      ],
      traps: ["Doğru görünen bir şıkkı sırf kelimeyi tanımadığın için seçmek — önce temel gramer hatasını ara!"],
      examples: [
        { ok: false, text: "[A] Despite of [B] the tight budget, [C] we upgraded [D] all scanners.", fix: "A hatalı: 'Despite' 'of' almaz." },
        { ok: false, text: "[A] The number of [B] hybrid roles [C] are rising [D] rapidly.", fix: "C hatalı: 'is rising'." }
      ]
    },
    questions: [
      { id: "d36q1", type: "error", topic: "Subject-Verb Agreement", q: "[A] Each of the [B] twenty regional carriers [C] have submitted [D] its 2027 rate card.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'Each of...' tekil fiil alır → 'has submitted'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d36q2", type: "error", topic: "If Clauses", q: "[A] If we would have [B] checked the customs code, [C] the convoy wouldn't have [D] missed the ferry.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "If içinde 'would have' yasaktır → 'If we had'.", whyWrong: "B, C ve D doğrudur." },
      { id: "d36q3", type: "error", topic: "Passive Voice", q: "[A] A major power [B] failure was occurred [C] near the industrial zone [D] at 2:00 AM.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'occur' geçişsizdir, edilgen olmaz → 'occurred'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d36q4", type: "error", topic: "Relative Clauses", q: "[A] Bursa, [B] that is famous [C] for textile manufacturing, [D] supplies our boutique.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Virgül sonrası 'that' kullanılmaz → 'which'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d36q5", type: "error", topic: "Gerunds & Infinitives", q: "[A] The operations chief [B] suggested to split [C] the shipment across [D] two smaller trucks.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'suggest + V-ing' → 'suggested splitting'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d36q6", type: "error", topic: "Noun Clauses", q: "[A] Could you please [B] tell me what time [C] does the flight [D] board at Gate 12?", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Gömülü soruda düz sıra → 'the flight boards'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d36q7", type: "error", topic: "Connectors", q: "[A] Although [B] the sudden fuel hike, [C] our quarterly unit cost [D] remained stable.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "Fiilsiz isim öbeği önünde 'Despite' kullanılır.", whyWrong: "B, C ve D doğrudur." },
      { id: "d36q8", type: "error", topic: "Prepositions", q: "[A] During Monday's call, [B] the team discussed [C] about the new [D] ERP timeline.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'discuss' 'about' almaz → 'discussed the new'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d36q9", type: "error", topic: "Comparisons", q: "[A] Moving bulk cargo [B] by rail is [C] much more cheaper [D] than air freight.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'more' + '-er' yasaktır → 'much cheaper'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d36q10", type: "error", topic: "Articles & Quantifiers", q: "[A] The consultant provided [B] an useful overview [C] of European [D] customs rules.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'useful' /y/ sesiyle başlar → 'a useful'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "scrutinize", tr: "ince eleyip sık dokumak", upgrade: "check closely → scrutinize", ex: "Scrutinize every underlined segment for agreement errors." },
      { word: "redundant", tr: "gereksiz / fazlalık", upgrade: "extra/unneeded → redundant", ex: "Remove redundant words like 'more' before 'cheaper'." },
      { word: "precision", tr: "hassasiyet / tam doğruluk", upgrade: "accuracy → precision", ex: "Precision in error detection separates B2 from C1." },
      { word: "anomaly", tr: "aykırılık / anormallik", upgrade: "weird error → anomaly", ex: "Spot the grammatical anomaly within twenty seconds." },
      { word: "coherent", tr: "tutarlı / bütünlüklü", upgrade: "logical → coherent", ex: "Parallelism keeps corporate writing crisp and coherent." }
    ],
    reading: {
      title: "Why Speed Reading Fails on Legal & Exam Texts",
      text: "Many productivity blogs claim that skimming every word at 600 words per minute doubles comprehension. Cognitive eye-tracking studies refute this claim: when readers skip function words such as 'unless,' 'despite,' or 'not,' comprehension of logical relationships collapses. On precision exams like iTEP, the fastest top scorers slow down deliberately on transition words while skimming repetitive background details.",
      questions: [
        { id: "d36r1", q: "Why does skipping function words like 'unless' hurt exam performance?", opts: ["They are the longest words", "Comprehension of logical relationships collapses", "They change font size", "Graders count eye movement"], a: 1, evidence: "when readers skip function words such as 'unless,' 'despite,' or 'not,' comprehension of logical relationships collapses.", why: "Bağlaç/olumsuzluk sözcüklerini atlamak mantıksal ilişkiyi çökertir." },
        { id: "d36r2", q: "Where do top scorers slow down deliberately?", opts: ["On background filler", "On transition words", "On page numbers", "On titles only"], a: 1, evidence: "On precision exams like iTEP, the fastest top scorers slow down deliberately on transition words while skimming repetitive background details.", why: "Geçiş sözcüklerinde bilinçli olarak yavaşlarlar." }
      ]
    },
    listening: {
      title: "Error ID Speed Drill Advice",
      script: "When tackling Error Identification under time pressure, never read passively. Check the verb first—does it match the subject and time marker? If the verb is clean, check prepositions and connectors like 'despite of' or 'discuss about'. That two-step scan solves eighty percent of iTEP Part 2 items in under twenty seconds.",
      questions: [
        { id: "d36l1", q: "What should you inspect first in an Error ID sentence?", opts: ["The punctuation", "The verb (subject agreement and tense)", "The longest noun", "The last word"], a: 1, why: "'Check the verb first' deniyor." },
        { id: "d36l2", q: "What percentage of Part 2 items does this two-step scan solve?", opts: ["20%", "50%", "80%", "100%"], a: 2, why: "'solves eighty percent' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 Hız Pratiği (5 dk)",
      prompt: "You noticed a minor calculation error in the monthly freight summary sent to finance an hour ago. Write a 50–75 word correction email attaching the updated figures."
    },
    speaking: {
      part: 1,
      title: "Part 1 Hız Pratiği (30s/45s)",
      prompt: "What is one daily technique you use to avoid careless mistakes at work?"
    }
  },

  37: {
    day: 37, week: 6, title: "Akademik Reading + Listening Süre Baskılı Maraton", category: "Reading & Listening Marathon",
    lesson: {
      formula: "Reading: 30 sn Skim + Anahtar Kelime Tarama  |  Listening: Tek Dinleme + Sayı/Zıtlık ('However/Actually') Notu",
      rules: [
        "Bugün Listening'de mutlaka 'Gerçek iTEP Modu (Tek Dinleme Kilidi)'ni aktif et.",
        "Reading'de önce soruyu oku, sonra ilgili paragrafı bul ve Evidence Highlighter ile kanıtını doğrula.",
        "Aşırı kesin şıkları ('always, never, only, every') metinde birebir kanıt yoksa ele."
      ],
      traps: ["Listening'de ilk söylenen sayıya aldanıp 'Actually, we moved it to...' düzeltmesini kaçırmak!"],
      examples: [
        { ok: true, text: "Not alma formatı: '14:00 -> X | ACTUALLY 16:30 | Reason: fog'", note: "Kısa sembollerle hızlı dinleme notu." },
        { ok: true, text: "Reading'de her cevabın metinde mutlaka tek bir kanıt cümlesi vardır.", note: "Kanıtsız tahminden kaçın." }
      ]
    },
    questions: [
      { id: "d37q1", type: "completion", topic: "Reading Strategy", q: "In Listening Part 2, when a speaker says 'We planned Tuesday, actually let's move it to Thursday,' what is the trap?", opts: ["Tuesday is a distractor; Thursday is the true answer", "Both days are correct", "The meeting is canceled", "The audio is broken"], a: 0, whyCorrect: "'Actually' ile yapılan düzeltme gerçek cevaptır; ilk söylenen çeldiricidir.", whyWrong: "İlk söylenen gün kasıtlı tuzaktır." },
      { id: "d37q2", type: "completion", topic: "Reading Strategy", q: "If a Reading text says 'initial trials yielded promising results,' which statement is accurate?", opts: ["The technology replaced all competitors", "Early tests showed encouraging outcomes", "The trials failed completely", "No further testing is needed"], a: 1, whyCorrect: "'initial trials = early tests', 'promising = encouraging' doğru eş anlamlıdır.", whyWrong: "Diğerleri kapsamı abartır veya tersine çevirir." },
      { id: "d37q3", type: "completion", topic: "Reading Strategy", q: "In an academic lecture, the phrase 'To illustrate this point...' signals:", opts: ["The lecture is ending", "An upcoming concrete example", "A contradiction", "A test cancellation"], a: 1, whyCorrect: "'To illustrate' = örneklendirmek için.", whyWrong: "Zıtlık veya bitiş değildir." },
      { id: "d37q4", type: "completion", topic: "Reading Strategy", q: "When taking notes during a 4-minute iTEP Part 3 lecture, you should write:", opts: ["Every single word", "Keywords, numbers, causes, and contrast shifts", "Full Turkish translations", "Nothing at all"], a: 1, whyCorrect: "Anahtar kelime, sayı, sebep ve zıtlık notları 6 soruyu eksiksiz çözdürür.", whyWrong: "Her kelimeyi yazmaya çalışmak konuşmayı kaçırtır." },
      { id: "d37q5", type: "completion", topic: "Connectors", q: "The academic paper examined coastal trade; ___, it compared port automation across three nations.", opts: ["furthermore", "despite", "unless", "whereas"], a: 0, whyCorrect: "Ek bilgi/paralel katkı → furthermore.", whyWrong: "Diğerleri zıtlık veya koşuldur." },
      { id: "d37q6", type: "completion", topic: "Reading Strategy", q: "In a Vocabulary-in-Context item, 'mitigate' in 'trees mitigate urban heat' means:", opts: ["Worsen", "Lessen / reduce", "Measure", "Ignore"], a: 1, whyCorrect: "'mitigate' = etkisini azaltmak/hafifletmek.", whyWrong: "Diğerleri anlama uymaz." },
      { id: "d37q7", type: "completion", topic: "Passive Voice", q: "Ancient trade routes across Anatolia ___ extensively documented by historians.", opts: ["has been", "have been", "was", "is being"], a: 1, whyCorrect: "'routes' çoğul özne + edilgen → 'have been documented'.", whyWrong: "Tekil fiiller çoğul özneye uymaz." },
      { id: "d37q8", type: "completion", topic: "Relative Clauses", q: "The geothermal study, ___ findings were published in 2026, highlighted western Turkey.", opts: ["who", "which", "whose", "that"], a: 2, whyCorrect: "'çalışmanın bulguları' (iyelik) → whose.", whyWrong: "Diğerleri iyelik vermez." }
    ],
    vocab: [
      { word: "phenomenon", tr: "olgu / fenomen", upgrade: "event → phenomenon", ex: "Urban heat islands are a well-documented phenomenon." },
      { word: "hypothesis", tr: "hipotez / varsayım", upgrade: "guess → hypothesis", ex: "Field measurements confirmed the researchers' hypothesis." },
      { word: "exacerbate", tr: "daha da kötüleştirmek", upgrade: "make worse → exacerbate", ex: "Poor road drainage exacerbates winter traffic jams." },
      { word: "paradigm", tr: "temel yaklaşım / paradigma", upgrade: "model → paradigm", ex: "AI agents represent a new paradigm in software workflows." },
      { word: "viable", tr: "yaşayabilir / uygulanabilir", upgrade: "practical → viable", ex: "Green hydrogen may become viable for heavy ships by 2032." }
    ],
    reading: {
      title: "Geothermal Energy & Industrial Decarbonization",
      text: "Heavy industries such as glass, steel, and cement account for nearly a quarter of global carbon emissions because their furnaces demand ultra-high continuous heat. While wind and solar power easily supply office electricity, they fluctuate with weather and cannot effortlessly power 1,500-degree furnaces on their own. Consequently, energy engineers are investigating hybrid furnaces that blend electric boosting with green hydrogen and geothermal pre-heating. Early European pilot plants have reduced furnace emissions by 30%, though high capital expenses still limit rapid global adoption.",
      questions: [
        { id: "d37r1", q: "Why can wind and solar alone not effortlessly power glass furnaces?", opts: ["They are illegal in Europe", "They fluctuate with weather and furnaces need ultra-high continuous heat", "Glass does not melt with electricity", "Factories have no roofs"], a: 1, evidence: "While wind and solar power easily supply office electricity, they fluctuate with weather and cannot effortlessly power 1,500-degree furnaces on their own.", why: "Hava durumuna göre dalgalandıkları ve fırınlar kesintisiz 1500 derece ısı istediği için." },
        { id: "d37r2", q: "What emission reduction have early European hybrid pilots achieved?", opts: ["10%", "30%", "75%", "100%"], a: 1, evidence: "Early European pilot plants have reduced furnace emissions by 30%, though high capital expenses still limit rapid global adoption.", why: "%30 emisyon azaltımı sağlandığı yazıyor." },
        { id: "d37r3", q: "What currently limits rapid global adoption of hybrid furnaces?", opts: ["Lack of sand", "High capital expenses", "Government bans", "Low product quality"], a: 1, evidence: "though high capital expenses still limit rapid global adoption.", why: "Yüksek sermaye/yatırım maliyetleri yaygınlaşmayı sınırlıyor." }
      ]
    },
    listening: {
      title: "Academic Mini-Lecture: Urban Microclimates",
      script: "Today's lecture examines why city centers stay up to four degrees warmer than nearby forests—a phenomenon known as the Urban Heat Island effect. Dark asphalt roads and concrete roofs absorb solar radiation all afternoon and release it slowly at night. Actually, planting street trees alone isn't enough; cities that combine reflective white roofs with permeable parks cut peak summer temperatures by nearly two degrees.",
      questions: [
        { id: "d37l1", q: "How much warmer can city centers stay compared to nearby forests?", opts: ["1 degree", "Up to 4 degrees", "10 degrees", "0.5 degrees"], a: 1, why: "'up to four degrees warmer' deniyor." },
        { id: "d37l2", q: "What combination cuts peak summer temperatures by nearly two degrees?", opts: ["More asphalt and glass", "Reflective white roofs and permeable parks", "Only street trees", "Turning off street lights"], a: 1, why: "'combine reflective white roofs with permeable parks' ifadesi geçer." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2 Maraton (20 dk)",
      prompt: "Should heavy manufacturing industries receive government tax breaks to adopt low-carbon furnaces, or should consumers bear the cost through higher product prices? (175–225 words)"
    },
    speaking: {
      part: 2,
      title: "Part 2 Maraton (45s/60s)",
      prompt: "Do you think big cities should prioritize building more green parks or expanding highways? Support your answer with reasons."
    }
  },

  38: {
    day: 38, week: 6, title: "Writing Part 1 + Part 2 Çift Görev & C1 Revizyon", category: "Writing Strategy",
    lesson: {
      formula: "X-Ray Kontrol Listesi: 1) Kelime bandı YEŞİL mi? → 2) En az 2 Altın Kelime kullanıldı mı? → 3) Zayıf kelime ('very/good/bad') temizlendi mi?",
      rules: [
        "Bugün yazarken yan taraftaki Anlık Yerel X-Ray Denetçi'deki tüm göstergeleri YEŞİL yapmayı hedefle.",
        "Her yazının sonunda 'Değerlendirme Promptunu Kopyala' diyerek 0–6 rubrik kontrolü yap.",
        "Yazarken mükemmel kelimeyi arayıp donma; önce net B2 taslağını bitir, son 3 dakikada 3 kelimeyi C1'e yükselt."
      ],
      traps: ["Zayıf kelimeler ('very good, big problem, bad thing') ve kısaltmalar ('don't, won't') C1 puanını 4.5'ta tıkar."],
      examples: [
        { ok: true, text: "Draft: 'Very bad traffic caused big delays.' → C1 Upgrade: 'Severe congestion triggered substantial transit delays.'", note: "Son 3 dakikalık C1 yükseltme örneği." },
        { ok: true, text: "Draft: 'I want to ask about prices.' → C1 Upgrade: 'I am writing to inquire regarding your 2027 tariff structure.'", note: "Part 1 C1 yükseltme." }
      ]
    },
    questions: [
      { id: "d38q1", type: "completion", topic: "Writing Strategy", q: "Which sentence best upgrades 'We had a very big problem with the shipment' to C1?", opts: ["We had a super huge thing.", "We encountered a substantial disruption in the shipment.", "The shipment was very bad.", "Problem happened big."], a: 1, whyCorrect: "'encountered a substantial disruption' yüksek düzey C1 kurumsal İngilizcedir.", whyWrong: "Diğerleri zayıf veya hatalıdır." },
      { id: "d38q2", type: "error", topic: "Writing Strategy", q: "[A] Furthermore, [B] working from home [C] don't reduce [D] individual productivity.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'working from home' tekil Gerund öznedir ve kısaltma kullanılmaz → 'does not reduce'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d38q3", type: "completion", topic: "Writing Strategy", q: "Which transition smoothly adds a second supporting argument in Body Paragraph 2?", opts: ["Furthermore,", "Despite,", "Unless,", "Although,"], a: 0, whyCorrect: "'Furthermore / Moreover / In addition' ikinci destekleyici argümanı bağlar.", whyWrong: "Diğerleri zıtlık veya koşuldur." },
      { id: "d38q4", type: "completion", topic: "Writing Strategy", q: "What is the best replacement for 'thing' in 'Time management is an important thing'?", opts: ["stuff", "factor", "guy", "lot"], a: 1, whyCorrect: "'factor / element / skill / priority' 'thing' yerine C1 düzeyinde oturur.", whyWrong: "'stuff' daha da gayriresmîdir." },
      { id: "d38q5", type: "error", topic: "Writing Strategy", q: "[A] In my opinion, [B] I think that [C] electric cars require [D] reliable home charging.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'In my opinion' ile 'I think that' birlikte tekrar (redundancy) yaratır; sadece biri kullanılır.", whyWrong: "A, C ve D tek başına doğrudur." },
      { id: "d38q6", type: "completion", topic: "Inversion", q: "Which C1 sentence adds immediate syntactic variety to an opinion essay?", opts: ["Not only does hybrid work cut commuting time, but it also boosts employee retention.", "Hybrid work is good and nice.", "I like hybrid work very much.", "Hybrid work cuts time and helps."], a: 0, whyCorrect: "'Not only does..., but it also...' C1 yapısal çeşitlilik puanını zirveye taşır.", whyWrong: "Diğerleri basit A2/B1 yapılarıdır." },
      { id: "d38q7", type: "completion", topic: "Writing Strategy", q: "In Part 2, if your word count is 150 words with 4 minutes left, what should you do?", opts: ["Submit immediately", "Add one specific 35-word real-world example to Body 2 and proofread", "Repeat sentence 1 twice", "Delete the conclusion"], a: 1, whyCorrect: "Somut 35 kelimelik örnek hem 175–225 bandına sokar hem argümanı güçlendirir.", whyWrong: "150 kelime hedefin altında kalarak puan kaybettirir." },
      { id: "d38q8", type: "error", topic: "Writing Strategy", q: "[A] Please do not [B] hesitate contacting [C] me if you [D] require further details.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'hesitate' fiili 'to + V1' alır → 'hesitate to contact'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "substantially", tr: "önemli ölçüde", upgrade: "very much → substantially", ex: "Automation substantially lowered manual entry errors." },
      { word: "encounter", tr: "karşılaşmak", upgrade: "have/meet → encounter", ex: "We encountered minimal delays during the peak season." },
      { word: "viable", tr: "uygulanabilir", upgrade: "good → viable", ex: "Consolidating partial loads proved highly viable." },
      { word: "consequently", tr: "sonuç olarak", upgrade: "so → consequently", ex: "Demand surged; consequently, we added a night shift." },
      { word: "pivotal", tr: "kilit / belirleyici", upgrade: "very important → pivotal", ex: "Clear documentation plays a pivotal role in ISO audits." }
    ],
    reading: {
      title: "The Editing Edge: Turning B2 Drafts into C1 Essays",
      text: "Even professional native writers rarely produce polished prose on their first pass. The difference between an average B2 exam essay and a C1 Band 5.5 essay often happens during the final three minutes of revision. Replacing generic verbs like 'make' or 'get' with precise alternatives like 'generate' or 'obtain,' fixing subject-verb mismatches, and linking choppy sentences with 'consequently' or 'whereas' can lift a writing score by a full half-band.",
      questions: [
        { id: "d38r1", q: "When does much of the jump from B2 to C1 happen according to the passage?", opts: ["Before reading the prompt", "During the final three minutes of revision", "After submitting the exam", "Only when memorizing 10,000 words"], a: 1, evidence: "The difference between an average B2 exam essay and a C1 Band 5.5 essay often happens during the final three minutes of revision.", why: "Son 3 dakikalık revizyon aşamasında gerçekleştiği vurgulanıyor." },
        { id: "d38r2", q: "How much can targeted editing lift a writing score?", opts: ["Zero", "By a full half-band", "Only 1%", "It lowers the score"], a: 1, evidence: "can lift a writing score by a full half-band.", why: "Yarım band (0.5 puan) artış sağlayabileceği belirtiliyor." }
      ]
    },
    listening: {
      title: "C1 Vocabulary Upgrade Drill",
      script: "Listen to this quick upgrade. Instead of writing 'very bad weather caused big delays,' upgrade two adjectives and one verb: 'severe weather triggered substantial delays.' Same sentence length, zero extra stress, and an instant jump in lexical resource score.",
      questions: [
        { id: "d38l1", q: "Which three words replace 'very bad', 'caused', and 'big'?", opts: ["nice, made, tiny", "severe, triggered, substantial", "hard, did, large", "cold, got, huge"], a: 1, why: "'severe weather triggered substantial delays' olarak veriliyor." },
        { id: "d38l2", q: "Which scoring area jumps immediately with this upgrade?", opts: ["Listening", "Lexical resource", "Typing speed", "Pronunciation"], a: 1, why: "'an instant jump in lexical resource score' deniyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Çift Görev Ana Essay (20 dk • En Az 2 Altın Kelime Kullan!)",
      prompt: "In modern corporate careers, is mastering data and AI tools more valuable than developing strong interpersonal communication skills? Discuss both views and state your opinion (175–225 words)."
    },
    speaking: {
      part: 1,
      title: "Part 1: Yazılı vs. Sözlü İletişim",
      prompt: "Which skill do you find more challenging in English—writing or speaking—and how are you improving it?"
    }
  },

  39: {
    day: 39, week: 6, title: "Speaking Tam Süreli Baskı Simülasyonu", category: "Speaking Strategy",
    lesson: {
      formula: "Bip Sesi → 1. Cümle (Fikir) → 2. Cümle (Sebep 1) → 3. Cümle (Somut Örnek) → 4. Cümle (Sebep 2 / Karşıt) → 5. Cümle (Kapanış)",
      rules: [
        "Bugün Speaking Simülatöründe 'Simülasyonu Başlat'a bas, bip sesiyle hiç duraksamadan 60 saniyeyi doldur.",
        "Sessiz Ofis Modundaysan 45 sn hazırlık + 60 sn süresince anahtar cümlelerini not alanına akıcı biçimde yaz.",
        "Bitince 'Speaking Değerlendirme Promptunu Kopyala' ile rubrik puanını gör."
      ],
      traps: ["Konuşma ortasında gramer hatasına takılıp 5 saniye sessiz kalmak — akıcılık küçük tek bir ekten daha çok puan getirir!"],
      examples: [
        { ok: true, text: "Opening: 'From my experience in supply chain management, I firmly believe that...'", note: "Kendinden emin C1 başlangıç." },
        { ok: true, text: "Closing: 'Taking both efficiency and long-term value into account, this is clearly the superior approach.'", note: "Net kapanış." }
      ]
    },
    questions: [
      { id: "d39q1", type: "completion", topic: "Speaking Strategy", q: "How much speaking time are you given in iTEP Speaking Part 2?", opts: ["30 seconds", "45 seconds", "60 seconds", "3 minutes"], a: 2, whyCorrect: "Part 2: 45 saniye hazırlık + 60 saniye konuşma.", whyWrong: "45 saniye Part 1 konuşma süresidir." },
      { id: "d39q2", type: "completion", topic: "Speaking Strategy", q: "When the beep sounds and you start speaking, what should your very first sentence do?", opts: ["Repeat the prompt word for word", "Clearly state your main point or opinion", "Apologize for your accent", "Ask the computer a question"], a: 1, whyCorrect: "İlk 5 saniyede ana görüşünü net söylemek (Point) değerlendiriciye anında netlik verir.", whyWrong: "Soruyu aynen okumak zaman kaybıdır." },
      { id: "d39q3", type: "completion", topic: "Speaking Strategy", q: "Which phrase effectively acknowledges the opposing viewpoint before defending yours?", opts: ["People who disagree are wrong.", "While I understand why some prefer X, I believe Y is more practical.", "I hate X.", "Maybe X, maybe Y."], a: 1, whyCorrect: "Karşıt görüşe olgun ve dengeli atıf ('While I understand...') C1 tartışma işaretidir.", whyWrong: "Kaba veya kararsız ifadeler puanı düşürür." },
      { id: "d39q4", type: "completion", topic: "Speaking Strategy", q: "If you finish your main points with 12 seconds still left on the timer, what should you do?", opts: ["Sit in silence", "Deliver a crisp 1-sentence conclusion restating your thesis", "Start talking about a totally unrelated hobby", "Count to ten"], a: 1, whyCorrect: "'For these reasons, I strongly believe...' ile güçlü kapanış yapıp süreyi temiz bitir.", whyWrong: "Uzun sessizlik eksik gelişim izlenimi verir." },
      { id: "d39q5", type: "error", topic: "Speaking Strategy", q: "[A] One of the [B] biggest advantage [C] of hybrid work [D] is reduced commuting stress.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'One of the + çoğul isim' → 'biggest advantages'.", whyWrong: "Konuşurken 'One of the...' sonrası '-s' takısı en sık unutulan noktadır." },
      { id: "d39q6", type: "completion", topic: "Speaking Strategy", q: "Which filler sounds natural and professional during a 1-second pause?", opts: ["Uhhh... ehhh...", "That is a crucial factor because...", "Wait what...", "No comment."], a: 1, whyCorrect: "Doğal köprü cümleleri akıcılığı korur.", whyWrong: "Dolgu sesleri ('uhh') akıcılık puanını kırar." },
      { id: "d39q7", type: "completion", topic: "Pronunciation", q: "In clear international business English, what matters more to iTEP graders?", opts: ["Having a native Hollywood accent", "Clear intelligibility, word stress, and natural pacing", "Speaking at 250 words per minute", "Whispering quietly"], a: 1, whyCorrect: "Anlaşılırlık, doğru kelime vurgusu ve dengeli hız değerlendirilir; aksan değil.", whyWrong: "Aksan tek başına puan kırmaz, anlaşılmaz hız kırar." },
      { id: "d39q8", type: "completion", topic: "Speaking Strategy", q: "Why does adding a personal example (e.g., logistics, swimming, travel) boost your score?", opts: ["It fills time effortlessly with concrete vocabulary you already know well", "Graders love swimming", "It skips grammar", "It shortens the timer"], a: 0, whyCorrect: "Kendi bildiğin alandan örnek verirken kelime aramazsın ve çok daha akıcı konuşursun.", whyWrong: "Soyut felsefi örnekler konuşurken tıkanmaya yol açar." }
    ],
    vocab: [
      { word: "compelling", tr: "ikna edici", upgrade: "good → compelling", ex: "That is a compelling argument for flexible office hours." },
      { word: "pragmatic", tr: "gerçekçi / pratik", upgrade: "practical → pragmatic", ex: "We need a pragmatic solution that works with our budget." },
      { word: "cohesive", tr: "uyumlu / bütünlük içinde", upgrade: "united → cohesive", ex: "Face-to-face workshops build a more cohesive team." },
      { word: "rejuvenate", tr: "yenilemek / tazelemek", upgrade: "refresh → rejuvenate", ex: "Even a two-day camping trip can rejuvenate my focus." },
      { word: "decisive", tr: "belirleyici / kararlı", upgrade: "clear → decisive", ex: "Data transparency was the decisive factor in our choice." }
    ],
    reading: {
      title: "Overcoming Exam Anxiety Through Timed Rehearsal",
      text: "Performance psychology shows that exam anxiety peaks not when questions are difficult, but when time constraints feel unfamiliar. Musicians and pilots rehearse under simulated pressure so that motor and verbal recall become automatic. Similarly, iTEP candidates who practice speaking aloud to a 45-second countdown before exam day experience far lower heart rates and significantly fewer mid-sentence pauses during the real test.",
      questions: [
        { id: "d39r1", q: "When does exam anxiety peak according to performance psychology?", opts: ["When rooms are cold", "When time constraints feel unfamiliar", "When candidates sleep well", "When exams are short"], a: 1, evidence: "Performance psychology shows that exam anxiety peaks not when questions are difficult, but when time constraints feel unfamiliar.", why: "Süre baskısına alışkın olunmadığında kaygı zirve yapar." },
        { id: "d39r2", q: "What benefit do candidates gain from practicing aloud with a 45-second timer?", opts: ["Lower heart rates and fewer mid-sentence pauses", "Longer exam timers", "Easier questions", "Higher typing speed"], a: 0, evidence: "experience far lower heart rates and significantly fewer mid-sentence pauses during the real test.", why: "Daha düşük nabız ve cümle ortasında çok daha az duraklama yaşarlar." }
      ]
    },
    listening: {
      title: "Model 60-Second Part 2 Response",
      script: "While I understand why some executives favor full-time office attendance, I firmly believe a three-day hybrid model is far more pragmatic. First, reserving office days for brainstorming and supplier reviews builds a cohesive team. Second, working remotely two days a week eliminates tiring commutes and lets managers focus deeply on complex analytics. Taking both collaboration and personal productivity into account, hybrid work clearly delivers the best outcome.",
      questions: [
        { id: "d39l1", q: "What does the speaker recommend reserving office days for?", opts: ["Silent email reading", "Brainstorming and supplier reviews", "Long commutes", "Taking naps"], a: 1, why: "'reserving office days for brainstorming and supplier reviews' deniyor." },
        { id: "d39l2", q: "What benefit do the two remote days provide?", opts: ["Free flights", "Eliminating commutes and enabling deep focus on analytics", "Longer weekends", "Zero meetings forever"], a: 1, why: "'eliminates tiring commutes and lets managers focus deeply on complex analytics' deniyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Kısa Teşekkür & Takip Maili (5 dk)",
      prompt: "You just finished a productive 20-minute video call with a potential logistics partner. Write a 50–75 word follow-up email thanking them and confirming the next step for Thursday."
    },
    speaking: {
      part: 2,
      title: "Baskı Simülasyonu (45 sn hazırlık • 60 sn konuşma)",
      prompt: "Some people believe that owning a home is essential for financial security, while others argue that renting and investing savings is smarter during high interest rates. State and defend your opinion."
    }
  },

  40: {
    day: 40, week: 6, isBossFight: true, isMockExam: true, title: "Tam Süreli iTEP Deneme Sınavı #1 (Tüm 5 Bölüm)", category: "Full Mock Exam #1",
    bossScenario: {
      title: "TAM SÜRELİ iTEP DENEME SINAVI #1 (80 dk Standart — Tüm 5 Bölüm)",
      brief: "Bu gün gerçek sınav provasıdır! 1) 15 soruluk Karma Grammar (Completion + Error ID), 2) Listening (Tek Dinleme Kilidi AÇIK), 3) Akademik Reading (Kanıtlı 3 soru), 4) Writing Part 2 (20 dk • 175–225 kelime), 5) Speaking Part 2 (45 sn / 60 sn). Bitirdiğinde yanlışların otomatik Hata Defterine işlenecek."
    },
    lesson: {
      formula: "Deneme Sınavı #1 Kuralları: Hiçbir soruyu boş bırakma • Listening'de Tek Dinleme Kilidini aç • Sürelere sadık kal",
      rules: [
        "Grammar (Sekme 2): 15 soruyu 6 dakikada çöz, açıklama kartlarını sadece bitirince incele.",
        "Reading & Listening (Sekme 4): Tek Dinleme Kilidi açıkken not alarak çöz.",
        "Writing & Speaking (Sekme 5): Zamanlayıcıyı başlat ve gerçek sınav gibi tek seferde tamamla."
      ],
      traps: ["Zor tek bir soruda 2 dakika harcayıp sonraki kolay soruları kaçırma."],
      examples: [
        { ok: true, text: "Hedef Skor: Grammar ≥13/15 (%86+), Reading/Listening %100, Writing 180–220 kelime.", note: "Band 5.0+ (C1) barajı." }
      ]
    },
    questions: [
      { id: "m1q1", type: "completion", topic: "Present Perfect vs Past Simple", q: "Since the factory upgraded its glass furnaces in 2024, energy consumption per ton ___ by 19%.", opts: ["fell", "has fallen", "falls", "was falling"], a: 1, whyCorrect: "'Since + V2' ana cümlesi Present Perfect ('has fallen') ister.", whyWrong: "'fell' net geçmiş zaman ister." },
      { id: "m1q2", type: "completion", topic: "Past Perfect", q: "By the time the customs inspector reached Bay 4, the broker ___ the corrected manifest.", opts: ["uploaded", "had uploaded", "has uploaded", "uploads"], a: 1, whyCorrect: "'By the time + V2' → Past Perfect ('had uploaded').", whyWrong: "Zaman sıralamasına uymaz." },
      { id: "m1q3", type: "completion", topic: "If Clauses", q: "If our building had installed EV chargers last year, I ___ driving an electric car today.", opts: ["would be", "would have been", "will be", "am"], a: 0, whyCorrect: "Mixed Conditional (geçmiş koşul + 'today') → 'would be'.", whyWrong: "'would have been' geçmiş sonuç içindir." },
      { id: "m1q4", type: "completion", topic: "If Clauses", q: "___ the board to approve the rail hub project, domestic carbon emissions would drop sharply.", opts: ["If", "Were", "Had", "Should"], a: 1, whyCorrect: "Devrik Type 2: 'Were + özne + to V1'.", whyWrong: "Diğerleri 'to approve' ile Type 2 kurmaz." },
      { id: "m1q5", type: "completion", topic: "Modals", q: "He ___ signed the shipment release; he has been on a flight to Madrid for three hours.", opts: ["mustn't have", "can't have", "shouldn't", "needn't"], a: 1, whyCorrect: "Olumsuz güçlü çıkarım → 'can't have'.", whyWrong: "'mustn't have' çıkarım için kullanılmaz." },
      { id: "m1q6", type: "completion", topic: "Passive Voice", q: "All export glass pallets must ___ before the container doors are sealed.", opts: ["verify", "be verified", "verifying", "verified"], a: 1, whyCorrect: "Modal Passive: 'must be verified'.", whyWrong: "Diğerleri edilgen değildir." },
      { id: "m1q7", type: "completion", topic: "Causatives", q: "We finally got the external IT vendor ___ the SAP latency bug before Monday.", opts: ["fix", "to fix", "fixed", "fixing"], a: 1, whyCorrect: "'get + kişi + to V1' → to fix.", whyWrong: "Diğer şıklar 'get + kişi' kalıbını bozar." },
      { id: "m1q8", type: "completion", topic: "Relative Clauses", q: "Shipments ___ to Germany require an EUR.1 movement certificate.", opts: ["exporting", "exported", "are exported", "export"], a: 1, whyCorrect: "Edilgen kısaltma (which are exported) → 'exported'.", whyWrong: "'exporting' aktiftir." },
      { id: "m1q9", type: "completion", topic: "Gerunds & Infinitives", q: "We look forward to ___ our annual freight agreement next Tuesday.", opts: ["finalize", "finalizing", "finalized", "be finalize"], a: 1, whyCorrect: "'look forward to + V-ing' → finalizing.", whyWrong: "Edat sonrası V-ing zorunludur." },
      { id: "m1q10", type: "completion", topic: "Inversion", q: "Not only ___ the delivery time, but the new route also saved 800 liters of diesel.", opts: ["it shortened", "did it shorten", "shortened it", "was it shorten"], a: 1, whyCorrect: "'Not only' başta → devrik 'did it shorten'.", whyWrong: "Düz sıralar yanlıştır." },
      { id: "m1q11", type: "error", topic: "Subject-Verb Agreement", q: "[A] The logistics chief, [B] along with three coordinators, [C] are reviewing [D] the Q1 budget.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Asıl özne 'The logistics chief' (tekil) → 'is reviewing'.", whyWrong: "A, B ve D doğrudur." },
      { id: "m1q12", type: "error", topic: "Connectors", q: "[A] Despite of [B] heavy snow along the Bolu pass, [C] all morning trucks [D] arrived safely.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'Despite' 'of' almaz → 'Despite'.", whyWrong: "B, C ve D doğrudur." },
      { id: "m1q13", type: "error", topic: "Noun Clauses", q: "[A] Could you let [B] us know when [C] will the replacement [D] sensors arrive?", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Gömülü soruda düz sıra → 'the replacement sensors will arrive'.", whyWrong: "A, B ve D doğrudur." },
      { id: "m1q14", type: "error", topic: "Articles & Quantifiers", q: "[A] The consultant shared [B] many useful [C] informations about [D] EU carbon tariffs.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'information' sayılamaz ('much useful information').", whyWrong: "A ve D doğrudur." },
      { id: "m1q15", type: "error", topic: "Prepositions", q: "[A] All regional teams [B] discussed about [C] the new backup [D] carrier protocol.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'discuss' 'about' almaz → 'discussed'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "decarbonize", tr: "karbonsuzlaştırmak", upgrade: "cut CO2 → decarbonize", ex: "Rail links help manufacturers decarbonize inland logistics." },
      { word: "volatility", tr: "oynaklık / dalgalanma", upgrade: "ups and downs → volatility", ex: "Long-term contracts shield budgets from fuel volatility." },
      { word: "synergy", tr: "sinerji / ortak verim", upgrade: "team bonus → synergy", ex: "Combining sales forecasts with warehouse data created strong synergy." },
      { word: "allocate", tr: "paylaştırmak / tahsis etmek", upgrade: "assign → allocate", ex: "Allocate 13 minutes to Reading Part 2." },
      { word: "unequivocal", tr: "kesin / tartışmasız", upgrade: "very clear → unequivocal", ex: "Empirical data provided unequivocal support for the upgrade." }
    ],
    reading: {
      title: "Mock #1 Reading: The Economics of Cold-Chain & Fragile Logistics",
      text: "Transporting temperature-sensitive pharmaceuticals or fragile industrial glass demands far stricter tolerances than ordinary retail parcels. Even a brief two-hour cooling failure or excessive road vibration can render an entire trailer load unusable, costing hundreds of thousands of dollars. Consequently, specialized logistics providers equip trailers with air-ride suspension and real-time IoT telemetry sensors. Although these specialized vehicles cost roughly 35% more to operate per kilometer than standard trucks, manufacturers gladly pay the premium because preventing a single ruined shipment offsets months of extra freight fees.",
      questions: [
        { id: "m1r1", q: "Why do manufacturers gladly pay 35% more per kilometer for specialized trailers?", opts: ["Standard trucks are banned", "Preventing one ruined shipment offsets months of extra freight fees", "IoT sensors reduce fuel to zero", "Drivers refuse standard trucks"], a: 1, evidence: "Although these specialized vehicles cost roughly 35% more to operate per kilometer than standard trucks, manufacturers gladly pay the premium because preventing a single ruined shipment offsets months of extra freight fees.", why: "Tek bir bozulmuş/kırılmış sevkiyatı önlemek aylarca süren ek navlun farkını telafi eder." },
        { id: "m1r2", q: "Which two hardware features are mentioned on specialized trailers?", opts: ["Solar roofs and wooden beds", "Air-ride suspension and real-time IoT telemetry sensors", "Snow plows and extra mirrors", "Double engines and sirens"], a: 1, evidence: "Consequently, specialized logistics providers equip trailers with air-ride suspension and real-time IoT telemetry sensors.", why: "Havalı süspansiyon ve anlık IoT telemetri sensörleri belirtiliyor." },
        { id: "m1r3", q: "What does 'render' most nearly mean in 'render an entire trailer load unusable'?", opts: ["Repair", "Cause to become / make", "Deliver", "Insure"], a: 1, evidence: "Even a brief two-hour cooling failure or excessive road vibration can render an entire trailer load unusable, costing hundreds of thousands of dollars.", why: "'kullanılamaz hale getirmek' (make/cause to become) anlamındadır." }
      ]
    },
    listening: {
      title: "Mock #1 Listening: Supply Chain Resilience Lecture",
      script: "Good morning class. Today we examine why 'just-in-time' inventory, which dominated manufacturing for thirty years, is evolving into 'just-in-case' planning. Holding zero buffer stock maximizes short-term cash flow, yet any port blockage or border strike can halt assembly lines within forty-eight hours. Smart firms now keep strategic safety stock exclusively for high-risk components while keeping standard items lean.",
      questions: [
        { id: "m1l1", q: "Within how many hours can a port blockage halt a zero-buffer assembly line?", opts: ["12 hours", "24 hours", "48 hours", "1 week"], a: 2, why: "'within forty-eight hours' deniyor." },
        { id: "m1l2", q: "For which items do smart firms now hold strategic safety stock?", opts: ["Every single item", "Exclusively high-risk components", "Office stationery", "Obsolete goods"], a: 1, why: "'exclusively for high-risk components' ifadesi geçer." }
      ]
    },
    writing: {
      part: 2,
      title: "Mock #1 Writing (Part 2 • 20 dk • 175–225 kelime)",
      prompt: "Should multinational corporations prioritize lowest-cost global sourcing even if it increases supply-chain risks, or pay more for local, resilient suppliers? Support your stance with clear reasons and examples (175–225 words)."
    },
    speaking: {
      part: 2,
      title: "Mock #1 Speaking (Part 2 • 45 sn / 60 sn)",
      prompt: "Some people believe strict performance metrics motivate employees to excel, while others argue that too many KPIs create stress and hurt creativity. What is your opinion?"
    }
  },

  41: {
    day: 41, week: 6, title: "Kök Neden Hata Defteri Temizliği (Sadece Geçmiş Yanlışlar)", category: "Root Cause Cleanup",
    lesson: {
      formula: "Hedef: Üst menüdeki 'Hata Defteri' rozetini 0'a indir + Zayıf 3 konuyu kilitle!",
      rules: [
        "Bugün yeni konu öğrenmek yerine üst menüdeki 'Hata Defteri' sekmesine geç ve 'Sadece Hatalarımı Çöz' modunu başlat.",
        "Bir soru üst üste 2 kez doğru çözülmeden defterden düşmez — ezberleme, her soruda NEDENİNİ sesli söyle.",
        "Aşağıdaki 8 karma 'en çok şaşırtan C1 tuzağı' sorusuyla final öncesi son ısınmayı yap."
      ],
      traps: ["Final sınavından 1 gün önce sıfırdan yeni ezber yapmaya çalışma; sadece kendi hata desenlerini kapat."],
      examples: [
        { ok: true, text: "Kontrol Et: If + will YOK | Despite + of YOK | Discuss + about YOK | Advice + s YOK | Told + kişisiz YOK.", note: "Altın 5'li son tekrar." }
      ]
    },
    questions: [
      { id: "d41q1", type: "completion", topic: "Inversion", q: "It is essential that every export manifest ___ reviewed twice prior to sealing.", opts: ["is", "be", "was", "being"], a: 1, whyCorrect: "Subjunctive Passive: 'essential that + özne + be + V3'.", whyWrong: "'is/was' subjunctive yapıda elenir." },
      { id: "d41q2", type: "completion", topic: "If Clauses", q: "Had the broker emailed us at noon, the trucks ___ through customs already.", opts: ["would pass", "would have passed", "will have passed", "passed"], a: 1, whyCorrect: "Devrik Type 3 → 'would have passed'.", whyWrong: "Diğerleri geçmiş koşul sonucunu vermez." },
      { id: "d41q3", type: "error", topic: "Modals", q: "[A] She [B] mustn't have [C] missed the train [D] because she left home an hour early.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Olumsuz geçmiş çıkarım → 'can't / couldn't have'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d41q4", type: "completion", topic: "Relative Clauses", q: "The three suppliers, none of ___ met our lead-time target, were removed from the shortlist.", opts: ["them", "which", "whom", "that"], a: 2, whyCorrect: "Tedarikçi kişi/kurum atfında 'none of whom' (kurum için 'which' de yaygın, burada 'whom' veya 'which' — kişiler/tedarikçiler için 'whom' standarttır, 'them' comma splice yapar!).", whyWrong: "'them' iki cümleyi virgülle bağlayamaz; 'of that' yasaktır." },
      { id: "d41q5", type: "error", topic: "Comparisons", q: "[A] The logistics plan [B] aims at lowering costs, [C] accelerating routes, and [D] to boost safety.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Paralellik: lowering, accelerating, and 'boosting'.", whyWrong: "A, B ve C doğrudur." },
      { id: "d41q6", type: "completion", topic: "Reported Speech", q: "The director asked whether the software patch ___ deployed the night before.", opts: ["has been", "had been", "will be", "is"], a: 1, whyCorrect: "'asked' + 'the night before' → Past Perfect Passive ('had been').", whyWrong: "Zaman kayması gereği Present/Future elenir." },
      { id: "d41q7", type: "completion", topic: "Gerunds & Infinitives", q: "I am completely used to ___ with tight international shipping deadlines.", opts: ["deal", "dealing", "dealt", "be deal"], a: 1, whyCorrect: "'be used to + V-ing' → dealing.", whyWrong: "'used to + V1' geçmiş alışkanlıktır; 'am used to' V-ing alır." },
      { id: "d41q8", type: "error", topic: "Prepositions", q: "[A] Please submit [B] all mileage claims [C] until Friday [D] at 5:00 PM.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Son teslim tarihi → 'by Friday'.", whyWrong: "A, B ve D doğrudur." }
    ],
    vocab: [
      { word: "consolidate", tr: "pekiştirmek / birleştirmek", upgrade: "bring together → consolidate", ex: "Day 41 consolidates all six weeks of grammar mastery." },
      { word: "eliminate", tr: "ortadan kaldırmak", upgrade: "get rid of → eliminate", ex: "Root-cause review eliminates recurring careless mistakes." },
      { word: "poised", tr: "hazır ve kendinden emin", upgrade: "ready → poised", ex: "You are poised to score above Band 5.0 tomorrow." },
      { word: "discerning", tr: "seçici / dikkatli", upgrade: "sharp → discerning", ex: "A discerning eye catches 'despite of' in two seconds." },
      { word: "culminate", tr: "doruğa ulaşmak / sonuçlanmak", upgrade: "end in → culminate", ex: "Six weeks of disciplined effort culminate in tomorrow's final mock." }
    ],
    reading: {
      title: "Spaced Retrieval Before Exam Day",
      text: "Memory researchers consistently find that passively rereading highlighted notes before a major test creates an illusion of mastery without strengthening recall. By contrast, active retrieval—testing yourself exclusively on items you previously answered incorrectly—forces the brain to reconstruct the exact rule. Reviewing your mistake log twenty-four hours before exam day produces the highest score gain per minute invested.",
      questions: [
        { id: "d41r1", q: "Why is passively rereading highlighted notes less effective?", opts: ["Highlights fade", "It creates an illusion of mastery without strengthening recall", "It takes zero minutes", "Graders forbid highlights"], a: 1, evidence: "passively rereading highlighted notes before a major test creates an illusion of mastery without strengthening recall.", why: "Hatırlamayı güçlendirmeden yapay bir 'biliyorum' hissi oluşturur." },
        { id: "d41r2", q: "What produces the highest score gain per minute 24 hours before an exam?", opts: ["Learning 500 new idioms", "Reviewing your mistake log via active retrieval", "Skipping sleep", "Buying new textbooks"], a: 1, evidence: "Reviewing your mistake log twenty-four hours before exam day produces the highest score gain per minute invested.", why: "Hata defterini aktif testle tekrar etmek dakika başına en yüksek puan artışını verir." }
      ]
    },
    listening: {
      title: "Pre-Exam Mental Checklist",
      script: "Tomorrow is your final mock exam. Tonight, do not stay up late cramming new grammar chapters. Clear your mistake book, review your ten favorite C1 transition words, get a full eight hours of quality sleep, and trust the system you built over the past six weeks.",
      questions: [
        { id: "d41l1", q: "What does the coach advise NOT doing tonight?", opts: ["Clearing the mistake book", "Staying up late cramming new chapters", "Getting eight hours of sleep", "Reviewing transition words"], a: 1, why: "'do not stay up late cramming new grammar chapters' deniyor." },
        { id: "d41l2", q: "How many C1 transition words are suggested for review?", opts: ["Two", "Ten", "One hundred", "Fifty"], a: 1, why: "'your ten favorite C1 transition words' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 Isınma (5 dk • 50–75 kelime)",
      prompt: "Write a 50–75 word email to your HR department confirming your upcoming iTEP exam date and requesting a quiet meeting room for the 90-minute online session."
    },
    speaking: {
      part: 1,
      title: "Part 1 Özgüven Isınması (30s/45s)",
      prompt: "Describe one personal achievement over the last year that you are genuinely proud of."
    }
  },

  42: {
    day: 42, week: 6, isBossFight: true, isMockExam: true, title: "Tam Süreli iTEP Final Deneme Sınavı #2 + Sınava Hazırlık Raporu", category: "Final Mock Exam #2",
    bossScenario: {
      title: "FİNAL DENEME SINAVI #2 — C1 / BAND 5.0+ MEZUNİYET SINAVI",
      brief: "6 haftalık programın final provası! Tüm 5 bölümü (15 soru Grammar, Listening Tek Dinleme, Reading Kanıtlı, Writing Part 2, Speaking Part 2) eksiksiz tamamla, ardından Panel sekmesinden Tahmini iTEP Bandı ve 5 Beceri Radarını kontrol ederek sınava hazır olduğunu onayla!"
    },
    lesson: {
      formula: "Final Hedefi: Grammar ≥13/15 • Reading/Listening Tam Puan • Writing 175–225 Kelime (0 Zayıf Kelime) • Speaking 60 sn PREP",
      rules: [
        "Gerçek sınav disipliniyle 5 sekmeyi sırayla tamamla.",
        "Bitirdiğinde 'Günü Tamamla ✓' diyerek 42/42 (%100) müfredat rozetini kapat.",
        "Üst menüdeki 'Sync / Yedek'ten final JSON yedeğini indirip sakla."
      ],
      traps: ["Son soruya kadar tempoyu koru; Writing'in son 3 dakikasını mutlaka X-Ray kontrolüne ayır."],
      examples: [
        { ok: true, text: "Tebrikler! 42 gün boyunca sıfır yer tutucu, sıfır API maliyetiyle 6 haftalık C1 sistemini tamamladın.", note: "Band 5.0+ hazır!" }
      ]
    },
    questions: [
      { id: "m2q1", type: "completion", topic: "Present Tenses", q: "Our glass packaging division ___ over 60% of its export volume to Western Europe.", opts: ["ship", "ships", "is shipping always", "shipping"], a: 1, whyCorrect: "Genel şirket gerçeği + tekil özne ('division') → ships.", whyWrong: "Diğerleri özne-fiil veya zaman kuralına uymaz." },
      { id: "m2q2", type: "completion", topic: "Future Forms", q: "By the end of Q3 2027, our regional fleet ___ to hybrid telematics across all routes.", opts: ["transitions", "will have transitioned", "transitioned", "has transition"], a: 1, whyCorrect: "'By the end of Q3 2027' → Future Perfect ('will have transitioned').", whyWrong: "Diğerleri gelecekte tamamlanma bildirmez." },
      { id: "m2q3", type: "completion", topic: "If Clauses", q: "Unless the port authority ___ the backlog by noon, evening ferries will depart late.", opts: ["clears", "will clear", "doesn't clear", "cleared"], a: 0, whyCorrect: "'Unless' + olumlu Present Simple → clears.", whyWrong: "'will' ve çift olumsuzluk yanlıştır." },
      { id: "m2q4", type: "completion", topic: "If Clauses", q: "If we had expanded rail sidings ten years ago, highway logistics costs ___ far lower now.", opts: ["would be", "would have been", "will be", "were"], a: 0, whyCorrect: "Mixed Conditional (geçmiş koşul + 'now') → 'would be'.", whyWrong: "'would have been' 'now' ile çelişir." },
      { id: "m2q5", type: "completion", topic: "Modals", q: "All visitors ___ wear protective goggles in the inspection hall; no exceptions are permitted.", opts: ["don't have to", "must", "needn't", "might have"], a: 1, whyCorrect: "'no exceptions are permitted' (kesin zorunluluk) → must.", whyWrong: "'don't have to / needn't' zorunlu değil demektir." },
      { id: "m2q6", type: "completion", topic: "Passive Voice", q: "The revised tariff table ___ reviewed by the legal department at this very moment.", opts: ["is", "is being", "has", "was"], a: 1, whyCorrect: "'at this very moment' + Edilgen → 'is being reviewed'.", whyWrong: "Diğerleri şimdiki zaman edilgeni vermez." },
      { id: "m2q7", type: "completion", topic: "Causatives", q: "Before the European audit, we had every forklift scale ___ by an accredited lab.", opts: ["certify", "certified", "to certify", "certifying"], a: 1, whyCorrect: "'have + nesne + V3' → certified.", whyWrong: "Teraziler sertifikalandırılır (V3)." },
      { id: "m2q8", type: "completion", topic: "Relative Clauses", q: "The logistics hub, ___ proximity to the highway saves 40 minutes per trip, opened in 2025.", opts: ["which", "that", "whose", "where"], a: 2, whyCorrect: "'merkezin yakınlığı' (iyelik) → whose.", whyWrong: "Diğerleri iyelik bildirmez." },
      { id: "m2q9", type: "completion", topic: "Connectors", q: "Urban congestion worsened sharply; ___, two-wheeled commuting gained rapid popularity.", opts: ["because of", "consequently", "although", "despite"], a: 1, whyCorrect: "Sonuç geçiş zarfı → consequently.", whyWrong: "Diğerleri sonuç zarfı değildir." },
      { id: "m2q10", type: "completion", topic: "Inversion", q: "Seldom ___ such decisive cost control during a high-inflation year.", opts: ["the board has seen", "has the board seen", "saw the board", "the board saw"], a: 1, whyCorrect: "'Seldom' başta → devrik 'has the board seen'.", whyWrong: "Düz sıralar yanlıştır." },
      { id: "m2q11", type: "error", topic: "Subject-Verb Agreement", q: "[A] Neither the shift [B] supervisors nor the plant [C] director were notified [D] before 8:00 AM.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "En yakın özne 'the plant director' tekildir → 'was notified'.", whyWrong: "A, B ve D doğrudur." },
      { id: "m2q12", type: "error", topic: "Gerunds & Infinitives", q: "[A] We look forward [B] to renew [C] our strategic partnership [D] in January 2027.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'look forward to + V-ing' → 'to renewing'.", whyWrong: "A, C ve D doğrudur." },
      { id: "m2q13", type: "error", topic: "Reported Speech", q: "[A] The vendor [B] told that [C] all replacement pallets [D] would arrive by Friday.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'told' kişi alır ('told us') veya 'said' olmalıdır.", whyWrong: "A, C ve D doğrudur." },
      { id: "m2q14", type: "error", topic: "Comparisons", q: "[A] The faster we [B] process customs files, [C] the most satisfied [D] our export clients remain.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'The + comparative, the + comparative' → 'the more satisfied'.", whyWrong: "Superlative ('the most') bu kalıpta kullanılmaz." },
      { id: "m2q15", type: "error", topic: "Inversion", q: "[A] The safety director [B] insisted that every driver [C] checks tire pressure [D] before leaving.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Subjunctive: 'insisted that + özne + yalın fiil' → 'check'.", whyWrong: "A, B ve D doğrudur." }
    ],
    vocab: [
      { word: "culmination", tr: "zirve / olgunlaşmış sonuç", upgrade: "final result → culmination", ex: "Passing at C1 is the culmination of six disciplined weeks." },
      { word: "autonomous", tr: "özerk / kendi kendine çalışan", upgrade: "self-running → autonomous", ex: "Autonomous verification loops catch errors before delivery." },
      { word: "equilibrium", tr: "denge noktası", upgrade: "balance → equilibrium", ex: "Optimal inventory sits at the equilibrium of cost and service." },
      { word: "formidable", tr: "etkileyici / güçlü", upgrade: "very strong → formidable", ex: "Combining SAP mastery with C1 English is a formidable career edge." },
      { word: "benchmark", tr: "altın standart / referans", upgrade: "top standard → benchmark", ex: "Your final mock sets a new personal benchmark." }
    ],
    reading: {
      title: "Final Mock #2 Reading: Autonomous Verification in Modern Operations",
      text: "Across software engineering and industrial logistics alike, leading organizations are shifting from manual spot-checking to autonomous verification systems. Historically, managers relied on periodic human audits to catch misrouted pallets or billing discrepancies—often days after the error occurred. Modern rule-based validation engines verify every barcode scan, tariff code, and delivery window instantaneously at the moment of entry. While human leadership remains indispensable for strategic negotiations and crisis judgment, automating routine verification frees managers to focus on high-impact decisions rather than firefighting preventable mistakes.",
      questions: [
        { id: "m2r1", q: "What was a major limitation of traditional human spot-checking?", opts: ["It was too automated", "It often caught errors days after they occurred", "Managers refused to negotiate", "It required IoT sensors"], a: 1, evidence: "Historically, managers relied on periodic human audits to catch misrouted pallets or billing discrepancies—often days after the error occurred.", why: "Hataların genellikle oluştuktan günler sonra yakalanması temel kısıttı." },
        { id: "m2r2", q: "Where does human leadership remain indispensable according to the text?", opts: ["Barcode scanning", "Strategic negotiations and crisis judgment", "Manual spreadsheet typing", "Paper filing"], a: 1, evidence: "While human leadership remains indispensable for strategic negotiations and crisis judgment, automating routine verification frees managers to focus on high-impact decisions rather than firefighting preventable mistakes.", why: "Stratejik pazarlıklar ve kriz yargısında insan liderliği vazgeçilmez kalır." },
        { id: "m2r3", q: "What is the author's overall attitude toward autonomous verification?", opts: ["Strongly skeptical", "Constructively supportive as a complement to human leadership", "Indifferent", "Hostile to technology"], a: 1, evidence: "automating routine verification frees managers to focus on high-impact decisions rather than firefighting preventable mistakes.", why: "İnsan liderliğini tamamlayıcı olarak yapıcı biçimde destekliyor." }
      ]
    },
    listening: {
      title: "Final Mock #2 Listening: Executive Leadership & Lifelong Learning",
      script: "Welcome to our final seminar. Many mid-career managers assume that technical expertise alone will carry them to senior executive roles. Actually, once you pass the ten-year mark, cross-border communication and structured decision-making become the decisive differentiators. Managers who invest twenty-five minutes a day in sharp, measurable skill building consistently outperform peers who wait for annual corporate workshops.",
      questions: [
        { id: "m2l1", q: "What becomes the decisive differentiator after the ten-year career mark?", opts: ["Working 16-hour days", "Cross-border communication and structured decision-making", "Waiting for annual workshops", "Avoiding technology"], a: 1, why: "'cross-border communication and structured decision-making become the decisive differentiators' deniyor." },
        { id: "m2l2", q: "How many minutes a day do top-performing managers invest in measurable skill building?", opts: ["5 minutes", "25 minutes", "3 hours", "Only on Sundays"], a: 1, why: "'twenty-five minutes a day' olarak belirtiliyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Final Mock #2 Writing (Part 2 • 20 dk • 175–225 kelime)",
      prompt: "In an era of rapid technological change, is continuous self-directed learning more important for career advancement than formal university degrees? State your opinion with concrete reasons and examples (175–225 words)."
    },
    speaking: {
      part: 2,
      title: "Final Mock #2 Speaking (Part 2 • 45 sn / 60 sn)",
      prompt: "Do you believe autonomous AI tools will eventually make corporate leaders more strategic, or will over-reliance on AI weaken critical thinking? Defend your view using PREP."
    }
  }
});
