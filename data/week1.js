window.ITEP_DATA = window.ITEP_DATA || {};

window.ITEP_DATA.roadmapMeta = [
  { week: 1, title: "1. Hafta: Zaman Mimarisi & Temel Doğruluk", days: [
    "Present Simple vs. Continuous", "Past Simple vs. Continuous", "Present Perfect vs. Past Simple",
    "Present Perfect Continuous", "Past Perfect & Sequence", "Future Forms", "1. Hafta Kriz Simülasyonu (Boss Fight 1)"
  ]},
  { week: 2, title: "2. Hafta: Mantık, Koşul & Kipler", days: [
    "Conditionals Type 0 & 1", "Conditionals Type 2", "Conditionals Type 3",
    "Mixed Conditionals", "Modals of Obligation & Advice", "Modals of Deduction & Past", "2. Hafta Kriz Simülasyonu (Boss Fight 2)"
  ]},
  { week: 3, title: "3. Hafta: İleri Cümle Mühendisliği", days: [
    "Passive Voice", "Causatives", "Relative Clauses",
    "Reduced Relative Clauses", "Gerunds vs. Infinitives", "Noun Clauses & Embedded Qs", "3. Hafta Kriz Simülasyonu (Boss Fight 3)"
  ]},
  { week: 4, title: "4. Hafta: Akış, Bağlaçlar & İnce Tuzaklar", days: [
    "Subject-Verb Agreement", "Connectors of Contrast", "Cause, Effect & Purpose",
    "Prepositions & Collocations", "Comparisons & Parallelism", "Inversion & Subjunctive", "4. Hafta Kriz Simülasyonu (Boss Fight 4)"
  ]},
  { week: 5, title: "5. Hafta: Üretim Motoru & Strateji", days: [
    "Articles & Countability", "Reported Speech", "Writing Part 1 Masterclass",
    "Writing Part 2 Masterclass", "Speaking PREP Masterclass", "Reading Stratejisi", "5. Hafta Kriz Simülasyonu (Boss Fight 5)"
  ]},
  { week: 6, title: "6. Hafta: Tam Sınav & Sıfır Hata", days: [
    "Grammar Error ID Kampı", "Reading + Listening Maratonu", "Writing Çift Görev",
    "Speaking Baskı Simülasyonu", "Tam iTEP Deneme Sınavı #1", "Kök Neden Hata Temizliği", "Final Deneme Sınavı #2"
  ]}
];

window.ITEP_DATA.days = {
  1: {
    day: 1, week: 1, title: "Present Simple vs. Continuous (Günlük Rutin & Şu An)", category: "Present Tenses",
    lesson: {
      overview: "İngilizcede şimdiki zamanı ikiye ayırırız: 1) Her gün yaptığımız rutin işler ve genel gerçekler için <strong>Present Simple (Geniş Zaman)</strong> kullanırız. 2) Tam şu anda, konuşma anında yaptığımız veya bu hafta/bu ay geçici olarak süren işler için <strong>Present Continuous (Şimdiki Zaman)</strong> kullanırız. Türkçede ikisini de çoğu zaman '-yor' ile söylediğimiz için ('Her sabah kahve içiyorum' vs 'Şu an kahve içiyorum') İngilizcede bu ayrım çok önemlidir.",
      formula: "Genel/Rutin: Özne + V1 (he/she/it → +s)  |  Şu An/Geçici: Özne + am/is/are + V-ing",
      quickTable: {
        headers: ["Zaman", "Ne Zaman Kullanılır?", "İpucu Kelimeler", "Örnek"],
        rows: [
          ["Present Simple", "Alışkanlık, rutin, genel gerçek", "every day, usually, always, often", "I drink coffee every morning."],
          ["Present Continuous", "Tam şu an veya geçici dönem", "now, right now, today, this week", "I am drinking coffee right now."]
        ]
      },
      rules: [
        "Alışkanlık ve düzenli işlerde fiil yalın kalır; sadece 'he / she / it' (veya tekil isimler: the bus, my boss) fiilin sonuna '-s' alır.",
        "Şu an devam eden işlerde mutlaka 'am / is / are + fiil-ing' kullan. 'am/is/are' olmadan tek başına 'I working' denmez.",
        "ÖNEMLİ İSTİSNA (Durum Fiilleri): 'know (bilmek), want (istemek), need (ihtiyaç duymak), like (sevmek), love, hate, understand' gibi zihin/duygu fiilleri 'şu an' bile olsa '-ing' ALMAZ. 'I am needing' değil → 'I need' denir."
      ],
      traps: [
        "Cümlede 'now / right now' görünce 'need, want, know' gibi fiillere yanlışlıkla '-ing' eklemek.",
        "Tekil öznelerde (The train / My friend / She) Present Simple '-s' takısını unutmak."
      ],
      examples: [
        { ok: true, text: "I take the metro to work every morning at 8:00 AM.", note: "Her sabah yapılan rutin → Present Simple (take)" },
        { ok: true, text: "Please be quiet; I am talking on the phone right now.", note: "Tam şu an olan eylem ('right now') → Present Continuous (am talking)" },
        { ok: true, text: "This week, we are working from home because the office is being painted.", note: "Geçici dönem ('this week') → Present Continuous (are working)" },
        { ok: false, text: "Right now, I am needing a glass of water.", fix: "Right now, I need a glass of water. ('need' durum fiilidir, -ing almaz)" },
        { ok: false, text: "My sister work in a bank in Ankara.", fix: "My sister works in a bank in Ankara. (Tekil özne → works)" }
      ]
    },
    questions: [
      { id: "d1q1", type: "completion", topic: "Present Tenses", q: "I usually ___ a cup of tea before I start my work.", opts: ["drink", "drinks", "am drinking", "drinking"], a: 0, whyCorrect: "Cümlede 'usually' (genellikle) kelimesi var; yani düzenli bir alışkanlıktan bahsediyoruz. Özne 'I' olduğu için Present Simple fiili yalın halde (drink) kullanılır.", whyWrong: "'drinks' sadece he/she/it içindir; 'am drinking' tam şu an yapılan eylemi anlatır; 'drinking' tek başına yardımcı fiilsiz kullanılamaz.", tip: "usually, always, every day = Geniş Zaman (V1)" },
      { id: "d1q2", type: "error", topic: "Present Tenses", q: "[A] Right now, [B] my friend [C] is needing [D] some help with his homework.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'need' (ihtiyaç duymak) bir durum fiilidir. Cümlede 'Right now' (şu an) geçse bile '-ing' almaz; doğrusu 'needs' olmalıdır.", whyWrong: "'Right now' zaman zarfı doğrudur; 'my friend' tekil öznedir ve 'some help with his homework' anlam olarak sorunsuzdur.", tip: "need, want, know, like, understand → ASLA -ing almaz!" },
      { id: "d1q3", type: "completion", topic: "Present Tenses", q: "Look! The bus ___. Let's run to the stop!", opts: ["comes", "come", "is coming", "are coming"], a: 2, whyCorrect: "'Look!' (Bak!) ifadesi olayın tam konuşma anında gerçekleştiğini gösterir. 'The bus' tekil olduğu için 'is coming' doğrudur.", whyWrong: "'comes' her gün olan genel durumu anlatır; 'come' tekil özneye uymaz; 'are coming' çoğul özne içindir.", tip: "Look! / Listen! görürsen → am/is/are + V-ing" },
      { id: "d1q4", type: "completion", topic: "Present Tenses", q: "My father ___ in a hospital, and he loves his job.", opts: ["work", "works", "is working", "working"], a: 1, whyCorrect: "Meslekler ve kalıcı işler Present Simple ile söylenir. 'My father' (he) tekil olduğu için fiil '-s' takısı alır: 'works'.", whyWrong: "'work' he/she/it ile kullanılmaz; 'is working' geçici bir işi anlatır; 'working' yardımcı fiilsiz eksiktir.", tip: "Kalıcı iş / meslek + he/she/it = fiil + s" },
      { id: "d1q5", type: "error", topic: "Present Tenses", q: "[A] Excuse me, [B] I am not understanding [C] this question [D] very well.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'understand' (anlamak) zihinsel bir durum fiilidir, '-ing' almaz. Olumsuz yaparken 'I don't understand' demeliyiz.", whyWrong: "'Excuse me', 'this question' ve 'very well' ifadeleri tamamen doğrudur.", tip: "Anlamak = understand → 'I don't understand' (asla am not understanding değil)" },
      { id: "d1q6", type: "completion", topic: "Present Tenses", q: "Water ___ at 100 degrees Celsius.", opts: ["boil", "boils", "is boiling", "boiling"], a: 1, whyCorrect: "Bilimsel gerçekler ve doğa kanunları her zaman Present Simple ile söylenir. 'Water' sayılamayan tekil isim olduğu için 'boils' olur.", whyWrong: "'is boiling' sadece ocağın üzerindeki su şu an kaynarken söylenir; 'boil' tekil özneye uymaz.", tip: "Doğa kanunu / bilimsel gerçek = Present Simple" },
      { id: "d1q7", type: "error", topic: "Present Tenses", q: "[A] Every morning, [B] the bakery near my house [C] open [D] at 7:00 AM.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Özne 'the bakery' tekil bir isimdir (it). 'Every morning' rutin bildirdiği için fiil '-s' almalı ve 'opens' olmalıdır.", whyWrong: "'Every morning', 'the bakery near my house' ve 'at 7:00 AM' ifadelerinde hata yoktur.", tip: "Özne tekilse (the bakery / the shop) → fiile -s eklemeyi unutma!" },
      { id: "d1q8", type: "completion", topic: "Present Tenses", q: "This week, I ___ to the office by bike because my car is at the mechanic.", opts: ["go", "goes", "am going", "is going"], a: 2, whyCorrect: "'This week' (bu hafta) geçici bir durumu anlatır. Araba tamirde olduğu için sadece bu hafta bisikletle gidiyor → 'am going'.", whyWrong: "'go' kalıcı alışkanlığı anlatır; 'goes' ve 'is going' ise 'I' öznesiyle kullanılmaz.", tip: "Geçici değişiklik ('this week / today') → am/is/are + V-ing" }
    ],
    vocab: [
      { word: "schedule", tr: "program / takvim", upgrade: "plan → schedule", ex: "I have a busy schedule today, so let's meet at 5:00 PM." },
      { word: "improve", tr: "geliştirmek / iyileştirmek", upgrade: "make better → improve", ex: "Reading ten minutes a day will improve your English." },
      { word: "prepare", tr: "hazırlamak / hazırlanmak", upgrade: "get ready → prepare", ex: "I prepare my bag every night before I go to sleep." },
      { word: "arrive", tr: "varmak / ulaşmak", upgrade: "come → arrive", ex: "The morning train usually arrives on time." },
      { word: "essential", tr: "çok önemli / gerekli", upgrade: "very important → essential", ex: "Drinking enough water is essential for good health." }
    ],
    reading: {
      title: "A Smart Morning Routine",
      text: "Many successful people follow a simple morning routine to start their day with energy. First, they wake up at the same time every day and drink a glass of water. Next, they avoid checking social media for the first thirty minutes because phone notifications increase stress. Instead, they eat a healthy breakfast or go for a short walk. Right now, more office workers are trying this calm routine, and they report feeling much happier at work.",
      questions: [
        { id: "d1r1", q: "Why do people avoid checking social media in the first 30 minutes?", opts: ["Their phones have no battery", "Phone notifications increase stress", "Wi-Fi is turned off in the morning", "They prefer watching TV"], a: 1, evidence: "Next, they avoid checking social media for the first thirty minutes because phone notifications increase stress.", why: "Parçada telefon bildirimlerinin stresi artırdığı açıkça söyleniyor." },
        { id: "d1r2", q: "What is happening right now according to the last sentence?", opts: ["Offices are closing early", "More office workers are trying this calm routine", "People are stopping breakfast", "Everyone is deleting social media"], a: 1, evidence: "Right now, more office workers are trying this calm routine, and they report feeling much happier at work.", why: "Son cümlede daha fazla çalışanın bu sakin rutini denediği yazıyor." }
      ]
    },
    listening: {
      title: "Morning Coffee Chat",
      script: "Hi Selin, good morning! Are you busy right now? I am making coffee in the kitchen. Usually I drink tea, but today I need extra energy because we have a team meeting at ten. Would you like a cup too?",
      questions: [
        { id: "d1l1", q: "What is the speaker doing right now?", opts: ["Driving to work", "Making coffee in the kitchen", "Writing an email", "Waiting for a bus"], a: 1, why: "Konuşmacı 'I am making coffee in the kitchen' diyor." },
        { id: "d1l2", q: "Why does the speaker need extra energy today?", opts: ["They have a team meeting at ten", "They did not sleep at all", "They are going to the gym", "It is Friday evening"], a: 0, why: "'because we have a team meeting at ten' ifadesi duyuluyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 (A2 Başlangıç): Günlük Rutinini Anlatan Kısa Mesaj",
      prompt: "Write a short message (40–60 words) to your English study partner. Tell them what you usually do every morning and what you are doing this week to improve your English.",
      modelAnswer: "Hi Alex,\nEvery morning, I wake up at 7:30 AM and drink a cup of coffee. After breakfast, I take the bus to work. Usually, I start checking my messages around 9:00 AM. This week, I am practicing English for 20 minutes every day because I want to improve my skills. What is your morning routine like?\nBest,\nDeniz",
      modelTr: "Merhaba Alex, Her sabah 07:30'da uyanırım ve bir fincan kahve içerim. Kahvaltıdan sonra işe gitmek için otobüse binerim. Bu hafta her gün 20 dakika İngilizce çalışıyorum çünkü becerilerimi geliştirmek istiyorum. Senin sabah rutinin nasıl? Sevgiler, Deniz",
      guidedSteps: [
        "1. Selamlama: Hi [İsim],",
        "2. Rutin (Present Simple): Every morning, I wake up at ... and ...",
        "3. Geçici Çalışma (Present Continuous): This week, I am practicing English because ...",
        "4. Kapanış Sorusu: What is your routine like? / Best, [Adın]"
      ]
    },
    speaking: {
      part: 1,
      title: "Part 1 (A2 Başlangıç): Sabah Rutinin",
      prompt: "What do you usually do on a typical weekday morning? (Örnek kalıp: Every morning, I wake up at... First, I... Then, I go to work.)",
      modelAnswer: "Every weekday morning, I wake up at around 7:30 AM. First, I drink a big glass of water and prepare a cup of coffee. Then I check my schedule for the day before leaving home. Usually, I take public transport to the office around 8:15 AM. Starting calmly helps me stay focused all day."
    }
  },

  2: {
    day: 2, week: 1, title: "Past Simple vs. Past Continuous (Geçmişte Biten & Süren İşler)", category: "Past Tenses",
    lesson: {
      overview: "Geçmişten bahsederken iki durum vardır: 1) Dün veya geçen hafta olup bitmiş olaylar için <strong>Past Simple (V2)</strong> kullanırız (örn. 'Dün bir kitap aldım'). 2) Geçmişte bir iş devam ederken başka bir kısa olay araya girdiyse, devam eden uzun işe <strong>was/were + V-ing</strong>, araya giren kısa olaya ise <strong>V2</strong> veririz (örn. 'Yemek pişirirken telefon çaldı').",
      formula: "Biten Olay: Özne + V2 (Olumsuz/Soru: did / didn't + V1)  |  Süren Olay: was/were + V-ing",
      quickTable: {
        headers: ["Yapı", "Kullanım", "Örnek"],
        rows: [
          ["Past Simple (V2)", "Geçmişte başlayıp biten net olay", "I watched a movie yesterday."],
          ["didn't / did + V1", "Olumsuz ve soru (fiil yalın kalır!)", "Did you watch it? / I didn't watch it."],
          ["was/were + V-ing", "Geçmişte bir anda süren uzun eylem", "I was sleeping when you called."]
        ]
      },
      rules: [
        "'Yesterday, last night, last week, two days ago, in 2022' gibi net geçmiş zaman varsa Past Simple (V2) kullan.",
        "'Did' veya 'didn't' kullandıysan ana fiile kesinlikle '-ed' veya 2. hal ekleme; fiil yalın (V1) kalır.",
        "'While' (iken) genelde uzun eylemin ('was/were + V-ing') başında; 'when' (olduğunda) ise kesen kısa eylemin ('V2') başında gelir."
      ],
      traps: [
        "Soru/olumsuzda iki kez geçmiş zaman eki koymak: 'Did you went?' veya 'I didn't saw' (YANLIŞ) → 'Did you go?' / 'I didn't see' (DOĞRU).",
        "Düzenli (-ed) ve düzensiz fiilleri (go→went, buy→bought, see→saw) karıştırmak."
      ],
      examples: [
        { ok: true, text: "I was walking to the station when it started to rain.", note: "Yürümek uzun eylem (was walking), yağmurun başlaması kısa kesen olay (started)." },
        { ok: true, text: "We visited my grandparents last Sunday.", note: "'last Sunday' bitmiş zaman → visited (V2)." },
        { ok: false, text: "I didn't went to the gym yesterday.", fix: "I didn't go to the gym yesterday. ('didn't' sonrası fiil yalın kalır)" },
        { ok: false, text: "While I cooked dinner, my friend called me.", fix: "While I was cooking dinner, my friend called me." }
      ]
    },
    questions: [
      { id: "d2q1", type: "completion", topic: "Past Tenses", q: "While I ___ dinner last night, my brother called me.", opts: ["cooked", "was cooking", "cook", "am cooking"], a: 1, whyCorrect: "'While' (-iken) bağlacı geçmişte devam etmekte olan uzun eylemi anlatır. Özne 'I' olduğu için 'was cooking' doğrudur.", whyWrong: "'cooked' tek anlık eylemdir; 'cook' ve 'am cooking' şimdiki zamandır, 'last night' ile uyuşmaz.", tip: "While + was/were + V-ing" },
      { id: "d2q2", type: "error", topic: "Past Tenses", q: "[A] Yesterday evening, [B] we [C] didn't watched [D] the football match.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'didn't' yardımcı fiili zaten geçmiş zamanı taşır; bu yüzden ana fiil yalın (V1) kalmalıdır. Doğrusu 'didn't watch' olmalıdır.", whyWrong: "'Yesterday evening', 'we' ve 'the football match' kısımları tamamen doğrudur.", tip: "did / didn't varsa → fiilde -ed YOK!" },
      { id: "d2q3", type: "completion", topic: "Past Tenses", q: "Two days ago, I ___ a new pair of running shoes.", opts: ["buy", "buys", "bought", "was buy"], a: 2, whyCorrect: "'Two days ago' (iki gün önce) net bir geçmiş zamandır. 'buy' düzensiz bir fiildir ve 2. hali 'bought' olur.", whyWrong: "'buy/buys' geniş zamandır; 'was buy' ise gramer olarak hatalı bir yapıdır.", tip: "... ago = Past Simple (V2)" },
      { id: "d2q4", type: "completion", topic: "Past Tenses", q: "The lights ___ out while we were watching a film.", opts: ["go", "went", "were going", "are going"], a: 1, whyCorrect: "Film izlerken ('were watching') araya giren ani olay 'ışıkların gitmesi'dir. Araya giren kısa olay Past Simple (went) olur.", whyWrong: "'go' ve 'are going' şimdiki zamandır; 'were going' ise ani kesintiyi değil uzun süreci anlatır.", tip: "Uzun olay (was/were V-ing) + Ani kesen olay (V2)" },
      { id: "d2q5", type: "error", topic: "Past Tenses", q: "[A] Where [B] did you [C] went [D] for your summer holiday?", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Soru cümlesinde 'did' kullanıldığı için 'went' değil fiilin yalın hali 'go' kullanılmalıdır: 'Where did you go...?'", whyWrong: "'Where', 'did you' ve 'for your summer holiday' doğrudur.", tip: "Did + özne + V1 (go, see, eat...)" },
      { id: "d2q6", type: "completion", topic: "Past Tenses", q: "At 9:00 PM yesterday, Sarah ___ for her English exam.", opts: ["studies", "was studying", "study", "is studying"], a: 1, whyCorrect: "Geçmişte belirli bir saatte ('At 9:00 PM yesterday') tam o anda yapılmakta olan eylem için Past Continuous (was studying) kullanılır.", whyWrong: "'studies' ve 'is studying' şimdiki zamandır; 'study' ise geçmiş saatle uyuşmaz.", tip: "Dün saat X'te ne yapıyordun? → was/were + V-ing" },
      { id: "d2q7", type: "error", topic: "Past Tenses", q: "[A] When the teacher [B] entered the room, [C] the students [D] was talking loudly.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'the students' çoğul bir öznedir (they). Çoğul öznelerle 'was' değil 'were' kullanılır: 'were talking'.", whyWrong: "'When the teacher', 'entered the room' ve 'the students' doğrudur.", tip: "I/he/she/it → was | you/we/they → were" },
      { id: "d2q8", type: "completion", topic: "Past Tenses", q: "Did you ___ the email I sent you this morning?", opts: ["receive", "received", "receiving", "receives"], a: 0, whyCorrect: "Cümlenin başında 'Did' olduğu için ana fiil yalın halde (receive) gelmelidir.", whyWrong: "'received' (-ed ekli), 'receiving' ve 'receives' 'Did' ile kullanılamaz.", tip: "Did + V1 kuralını hatırla!" }
    ],
    vocab: [
      { word: "suddenly", tr: "aniden / birdenbire", upgrade: "fast → suddenly", ex: "We were walking in the park when it suddenly started to rain." },
      { word: "decide", tr: "karar vermek", upgrade: "choose → decide", ex: "Last weekend, we decided to stay home and cook." },
      { word: "forgot", tr: "unuttu (forget → forgot)", upgrade: "didn't remember → forgot", ex: "I forgot my umbrella on the bus yesterday." },
      { word: "experience", tr: "deneyim / tecrübe", upgrade: "story → experience", ex: "Visiting Rome was an unforgettable experience for me." },
      { word: "notice", tr: "fark etmek", upgrade: "see → notice", ex: "I didn't notice the message until evening." }
    ],
    reading: {
      title: "A Rainy Evening on the Way Home",
      text: "Yesterday evening, Mert left his office at 6:00 PM as usual. The sky was clear, so he did not take an umbrella. However, while he was walking to the metro station, dark clouds appeared and heavy rain started suddenly. Mert ran into a small bookstore to stay dry. While he was waiting there, he found an interesting English storybook and bought it. In the end, the rain gave him a nice new hobby.",
      questions: [
        { id: "d2r1", q: "Why did Mert not take an umbrella?", opts: ["He lost it at work", "The sky was clear when he left", "He drove his car", "He liked walking in the rain"], a: 1, evidence: "The sky was clear, so he did not take an umbrella.", why: "Ofisten çıkarken havanın açık olduğu belirtiliyor." },
        { id: "d2r2", q: "What did Mert do while waiting in the bookstore?", opts: ["He drank coffee", "He called a taxi", "He found and bought an English storybook", "He met his boss"], a: 2, evidence: "While he was waiting there, he found an interesting English storybook and bought it.", why: "Beklerken ilginç bir İngilizce hikaye kitabı bulup satın aldığı yazıyor." }
      ]
    },
    listening: {
      title: "Weekend Catch-Up",
      script: "Hey Can, how was your weekend? It was great! On Saturday afternoon, I was riding my bike near the coast when I met an old school friend. We hadn't seen each other for two years, so we sat at a cafe and talked for two hours.",
      questions: [
        { id: "d2l1", q: "What was Can doing when he met his old friend?", opts: ["Shopping at a mall", "Riding his bike near the coast", "Waiting for a train", "Working at the office"], a: 1, why: "'I was riding my bike near the coast' cümlesi geçiyor." },
        { id: "d2l2", q: "How long did they talk at the cafe?", opts: ["30 minutes", "1 hour", "2 hours", "All night"], a: 2, why: "'talked for two hours' ifadesi duyuluyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 (A2 Başlangıç): Geçen Hafta Sonunu Anlat",
      prompt: "Write a short paragraph (45–65 words) about what you did last weekend. Mention one activity you enjoyed and one unexpected thing that happened.",
      modelAnswer: "Last weekend was very relaxing for me. On Saturday morning, I woke up late and had a big breakfast with my family. In the afternoon, while I was walking in the park, it suddenly started to rain, so I went to a quiet cafe nearby. On Sunday, I stayed home, watched a movie, and read a book.",
      modelTr: "Geçen hafta sonu benim için çok dinlendiriciydi. Cumartesi sabahı geç uyandım ve ailemle güzel bir kahvaltı yaptım. Öğleden sonra parkta yürürken yağmur başladı, ben de güzel bir kafeye gittim. Pazar günü evde kalıp kitap okudum.",
      guidedSteps: [
        "1. Giriş: Last weekend was [great / relaxing / busy] for me.",
        "2. Cumartesi (V2): On Saturday, I woke up at ... and I ...",
        "3. Sürpriz Olay (was/were V-ing + when + V2): While I was ..., ... happened.",
        "4. Pazar (V2): On Sunday, I stayed home and ..."
      ]
    },
    speaking: {
      part: 1,
      title: "Part 1 (A2 Başlangıç): Geçen Hafta Sonun",
      prompt: "Tell me about one nice thing you did last weekend. Where did you go and who were you with?",
      modelAnswer: "Last weekend, I spent Saturday afternoon with my family in a quiet park near the sea. We walked for almost an hour and drank tea at a small outdoor cafe. While we were talking, the weather became sunny and warm. It was simple, but it really helped me relax after a busy work week."
    }
  },

  3: {
    day: 3, week: 1, title: "Present Perfect vs. Past Simple (Yakın Geçmiş & Etki)", category: "Present Perfect vs Past Simple",
    lesson: {
      overview: "Türkçede 'Dün İstanbul'a gittim' ile 'Hayatımda üç kez İstanbul'a gittim' cümlelerinin ikisini de '-dim' ile kurarız. İngilizcede ise büyük bir fark vardır: Eğer <strong>ne zaman olduğu belli ve bitmişse</strong> ('yesterday, in 2022, two years ago') <strong>Past Simple (V2)</strong> kullanırız. Eğer <strong>zaman önemli değilse, deneyimden bahsediyorsak veya etkisi hâlâ sürüyorsa</strong> ('already, yet, just, ever, since, for') <strong>Present Perfect (have/has + V3)</strong> kullanırız.",
      formula: "Deneyim / Süren Etki: Özne + have/has + V3  |  Net Geçmiş Tarih: Özne + V2",
      quickTable: {
        headers: ["Zaman", "Ne Zaman?", "İpucu Kelimeler", "Örnek"],
        rows: [
          ["Present Perfect", "Zaman belirsiz / Bugüne bağlı", "already, yet, just, ever, never, since, for", "I have lost my keys. (Hâlâ kayıp!)"],
          ["Past Simple", "Zaman net ve bitmiş", "yesterday, last week, in 2023, ... ago", "I lost my keys yesterday."]
        ]
      },
      rules: [
        "'Since' (den beri — başlangıç noktası: since 2020) ve 'for' (dır/dir — süre: for 3 years) gördüğünde Present Perfect (have/has + V3) kullan.",
        "'Yet' (henüz) soru ve olumsuz cümlelerin sonunda gelir: 'Have you finished yet?' / 'I haven't finished yet.'",
        "Cümlede 'yesterday, last year, in 2021, two days ago' gibi net bir geçmiş tarih varsa ASLA 'have/has + V3' kullanma!"
      ],
      traps: [
        "'I have visited Paris in 2022' demek (YANLIŞ) → Tarih belli olduğu için 'I visited Paris in 2022' olmalıdır.",
        "'I live in Istanbul for 5 years' demek (YANLIŞ) → Geçmişten bugüne süre için 'I have lived in Istanbul for 5 years' denir."
      ],
      examples: [
        { ok: true, text: "I have lived in Istanbul since 2019.", note: "2019'dan beri hâlâ yaşıyorum → Present Perfect (have lived)." },
        { ok: true, text: "I moved to Istanbul in 2019.", note: "'in 2019' net geçmiş tarih → Past Simple (moved)." },
        { ok: false, text: "She has finished her homework an hour ago.", fix: "She finished her homework an hour ago. ('an hour ago' → V2)" },
        { ok: false, text: "Have you ever went to London?", fix: "Have you ever been to London? (V3: been)" }
      ]
    },
    questions: [
      { id: "d3q1", type: "completion", topic: "Present Perfect vs Past Simple", q: "I ___ in this neighborhood for five years, and I really like it.", opts: ["live", "lived", "have lived", "am living"], a: 2, whyCorrect: "'for five years' (beş yıldır) geçmişten bugüne devam eden bir süreyi anlatır. Bu yüzden Present Perfect (have lived) kullanılır.", whyWrong: "'lived' artık orada yaşamadığın anlamına gelir; 'live' ve 'am living' ise 'for five years' süresini taşıyamaz.", tip: "for + süre / since + başlangıç = have/has + V3" },
      { id: "d3q2", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] My sister [B] has graduated [C] from university [D] in 2023.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Cümlenin sonunda 'in 2023' gibi net ve bitmiş bir tarih var. Net geçmiş tarihlerde 'has graduated' değil Past Simple ('graduated') kullanılır.", whyWrong: "'My sister', 'from university' ve 'in 2023' tamamen doğrudur.", tip: "in 2023 / yesterday / ago varsa → have/has KULLANMA!" },
      { id: "d3q3", type: "completion", topic: "Present Perfect vs Past Simple", q: "We ___ our lunch yet, so we are still very hungry.", opts: ["didn't eat", "haven't eaten", "don't eat", "aren't eating"], a: 1, whyCorrect: "'yet' (henüz) kelimesi Present Perfect olumsuz cümlelerde kullanılır: 'haven't eaten'.", whyWrong: "Diğer zamanlar 'yet' ile aynı doğal anlamı vermez.", tip: "haven't / hasn't + V3 ... yet" },
      { id: "d3q4", type: "completion", topic: "Present Perfect vs Past Simple", q: "Have you ever ___ sushi in a Japanese restaurant?", opts: ["try", "tried", "trying", "tries"], a: 1, whyCorrect: "'Have + özne + ever + V3?' hayat deneyimi sorusudur. 'try' fiilinin 3. hali 'tried' olmalıdır.", whyWrong: "'try', 'trying' ve 'tries' 'Have' yardımcı fiiliyle kullanılamaz.", tip: "Have you ever + V3?" },
      { id: "d3q5", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] Look! Someone [B] broke the window, [C] and there is glass [D] everywhere now.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Olayın sonucu şu an gözümüzün önünde ('there is glass everywhere now'). Yakın geçmiş ve süren etki için 'has broken' olmalıdır.", whyWrong: "A, C ve D kısımları doğrudur.", tip: "Etkisi şu an görünüyorsa → have/has + V3" },
      { id: "d3q6", type: "completion", topic: "Present Perfect vs Past Simple", q: "When ___ you buy your new laptop?", opts: ["have", "did", "has", "were"], a: 1, whyCorrect: "'When' (Ne zaman?) sorusu belirli bir geçmiş zamanı sorduğu için Past Simple ('did + V1') ile sorulur.", whyWrong: "'have/has' ile 'When' sorusu kurulmaz; 'were' ise 'buy' yalın fiiliyle kullanılamaz.", tip: "When + did + özne + V1?" },
      { id: "d3q7", type: "completion", topic: "Present Perfect vs Past Simple", q: "Since January, our team ___ three online courses together.", opts: ["completed", "has completed", "completes", "completing"], a: 1, whyCorrect: "'Since January' (Ocak'tan beri) bugüne uzanan bir zaman dilimidir. 'our team' tekil olduğu için 'has completed' kullanılır.", whyWrong: "'completed' tek başına 'since' ile kullanılmaz; 'completes' geniş zamandır.", tip: "Since + tarih → have/has + V3" },
      { id: "d3q8", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] Tom has worked [B] at this company [C] since [D] four years.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'four years' bir başlangıç noktası değil, toplam süredir (4 yıl). Sürelerin önüne 'since' değil 'for' gelir: 'for four years'.", whyWrong: "A, B ve D doğrudur.", tip: "since + 2020 (nokta) | for + 4 years (süre)" }
    ],
    vocab: [
      { word: "achieve", tr: "başarmak / ulaşmak", upgrade: "do well → achieve", ex: "She has achieved her goal of reading twelve books this year." },
      { word: "recently", tr: "son zamanlarda", upgrade: "lately → recently", ex: "I have recently started learning how to cook." },
      { word: "already", tr: "çoktan / zaten", upgrade: "before now → already", ex: "Thanks, I have already eaten lunch." },
      { word: "progress", tr: "ilerleme / gelişme", upgrade: "getting better → progress", ex: "You have made great progress in English this month." },
      { word: "habit", tr: "alışkanlık", upgrade: "regular thing → habit", ex: "Drinking water in the morning is a healthy habit." }
    ],
    reading: {
      title: "Small Habits, Big Results",
      text: "Many people think they need two hours every day to learn a new language. However, language teachers have noticed that short daily practice works much better. Since 2020, millions of adults have used mobile apps for just fifteen minutes a day. Last year, a university study compared two groups of learners. The group that studied fifteen minutes every day made faster progress than the group that studied once a week for two hours.",
      questions: [
        { id: "d3r1", q: "What have language teachers noticed?", opts: ["Two hours once a week is best", "Short daily practice works much better", "Mobile apps are useless", "Adults cannot learn languages"], a: 1, evidence: "However, language teachers have noticed that short daily practice works much better.", why: "İkinci cümlede kısa günlük pratiğin çok daha iyi çalıştığı belirtiliyor." },
        { id: "d3r2", q: "Which group made faster progress in last year's study?", opts: ["The 15-minute daily group", "The once-a-week group", "Neither group", "Only children"], a: 0, evidence: "The group that studied fifteen minutes every day made faster progress than the group that studied once a week for two hours.", why: "Her gün 15 dakika çalışan grubun daha hızlı ilerlediği yazıyor." }
      ]
    },
    listening: {
      title: "Learning Progress Check",
      script: "Hi Deniz! How is your English study going? It is going well! I have studied every day since Monday, and I have already learned fifteen new words. Yesterday I watched a short video in English, and I understood almost everything.",
      questions: [
        { id: "d3l1", q: "How many new words has Deniz learned since Monday?", opts: ["5", "10", "15", "50"], a: 2, why: "'I have already learned fifteen new words' ifadesi geçer." },
        { id: "d3l2", q: "What did Deniz do yesterday?", opts: ["Wrote an essay", "Watched a short video in English", "Bought a dictionary", "Took a flight"], a: 1, why: "'Yesterday I watched a short video in English' deniyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 (A2 Başlangıç): Öğrendiğin Bir Beceriyi Paylaş",
      prompt: "Write a short note (45–65 words) to a friend about a new skill or habit you have started recently (for example: cooking, running, or studying English).",
      modelAnswer: "Hi Emre,\nI have recently started a new habit: walking for 30 minutes every evening after dinner. I began three weeks ago, and I already feel much more energetic and calm. So far, I have walked almost every single day, even when the weather was quite cold. Have you started any new habits recently?\nTake care,\nDeniz",
      modelTr: "Merhaba Emre, Son zamanlarda yeni bir alışkanlığa başladım: her akşam 30 dakika yürümek. Üç hafta önce başladım ve şimdiden çok daha enerjik hissediyorum. Şimdiye kadar hava soğuk olduğunda bile neredeyse her gün yürüdüm. Sen son zamanlarda yeni bir alışkanlığa başladın mı? Kendine iyi bak, Deniz",
      guidedSteps: [
        "1. Başlangıç (Present Perfect): I have recently started a new habit: ...",
        "2. Ne zaman başladın? (Past Simple): I began [two weeks ago / last month].",
        "3. Şimdiye kadarki sonuç (Present Perfect): So far, I have ... and I already feel ...",
        "4. Arkadaşına soru: Have you tried ...? / Take care, [Adın]"
      ]
    },
    speaking: {
      part: 1,
      title: "Part 1 (A2 Başlangıç): Yeni Bir Alışkanlığın",
      prompt: "Talk about a good habit or hobby you have started recently. When did you start it and how do you feel?",
      modelAnswer: "Recently, I started studying English for twenty minutes every day. I began two weeks ago because I want to speak more confidently at work and while traveling. So far, I have learned many useful words and grammar rules. I already feel more motivated because short daily practice is much easier to keep up."
    }
  },

  4: {
    day: 4, week: 1, title: "Present Perfect Continuous & Duration (for / since / how long)", category: "Present Perfect vs Past Simple",
    lesson: {
      overview: "İki farklı 'bugüne kadar süren' zamanı ayıralım: Eylemin <strong>ne kadar süredir devam ettiğini (sürecini)</strong> vurguluyorsak <strong>Present Perfect Continuous (have/has been V-ing)</strong> kullanırız. Eylemin <strong>adet/sonucunu</strong> ('3 mail yazdım, 45 araç çıktı') vurguluyorsak <strong>Present Perfect Simple (have/has V3)</strong> kullanırız.",
      formula: "Süreç Vurgusu: Özne + have/has + been + V-ing  |  Sonuç/Adet Vurgusu: have/has + V3",
      quickTable: {
        headers: ["Vurgu", "Yapı", "İpucu", "Örnek"],
        rows: [
          ["Süreç (Hâlâ sürüyor)", "have/has been + V-ing", "all morning, for 2 hours, since 9:00", "I have been studying for two hours."],
          ["Sonuç / Adet", "have/has + V3", "3 emails, 10 pages, twice", "I have written three emails today."],
          ["Durum Fiili (İstisna)", "have/has + V3", "know, own, like, be", "I have known him for ten years."]
        ]
      },
      rules: [
        "Eylemin hâlâ devam ettiğini ve süresini ('all morning, for two hours') vurgulamak için 'have/has been V-ing' kullan.",
        "Adet/miktar verilmişse ('10 reports, 3 times') Continuous değil Simple Perfect ('have written 10 reports') kullan.",
        "Durum fiilleri (know, own, be) süreç bildirse bile Continuous olmaz → 'have known for 5 years'."
      ],
      traps: [
        "'I have been knowing him for 10 years' (YANLIŞ) → 'I have known him...'",
        "'How long' sorusunda miktar varken Continuous seçmek."
      ],
      examples: [
        { ok: true, text: "The operations team has been analyzing freight routes since 9:00 AM.", note: "Süreç vurgusu → has been analyzing." },
        { ok: true, text: "They have audited 14 warehouses this week.", note: "Sayı/sonuç ('14 warehouses') → have audited." },
        { ok: false, text: "She has been owning that boutique since 2021.", fix: "She has owned that boutique since 2021." },
        { ok: false, text: "I am waiting for the customs clearance for three hours.", fix: "I have been waiting for the customs clearance for three hours." }
      ]
    },
    questions: [
      { id: "d4q1", type: "completion", topic: "Present Perfect vs Past Simple", q: "Our engineers ___ on the packaging durability test all morning, and they still need another hour.", opts: ["worked", "have been working", "work", "are working"], a: 1, whyCorrect: "'all morning' + hâlâ devam ediyor → Present Perfect Continuous (have been working).", whyWrong: "'are working' geçmişten bu yana süreyi vermez; 'worked' bitmişlik bildirir." },
      { id: "d4q2", type: "completion", topic: "Present Perfect vs Past Simple", q: "So far today, the dispatch desk ___ forty-five outbound trucks.", opts: ["has been dispatching", "has dispatched", "dispatched", "dispatches"], a: 1, whyCorrect: "Net adet ('forty-five outbound trucks') vurgulanınca Simple Perfect (has dispatched) kullanılır.", whyWrong: "Miktar/adet belirten cümlelerde Continuous tercih edilmez." },
      { id: "d4q3", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] Alex and his team [B] have been knowing [C] this reliable carrier [D] for eight years.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'know' durum fiilidir; '-ing' almaz → 'have known'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d4q4", type: "completion", topic: "Present Perfect vs Past Simple", q: "How long ___ your company been using solar panels on the factory roof?", opts: ["did", "is", "has", "does"], a: 2, whyCorrect: "'...been using' yapısı ile 'How long has...' kullanılır.", whyWrong: "'did' ve 'does' 'been using' ile kurulamaz." },
      { id: "d4q5", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] We are trying [B] to reach the customs officer [C] since 10:00 AM [D] without success.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'since 10:00 AM' geçmişten şu ana süreyi gösterir → 'We have been trying'.", whyWrong: "B, C ve D doğrudur." },
      { id: "d4q6", type: "completion", topic: "Present Perfect vs Past Simple", q: "She looks exhausted because she ___ quarterly budget spreadsheets for five hours.", opts: ["reviews", "has been reviewing", "reviewed", "had review"], a: 1, whyCorrect: "Şu anki görünür sonucun ('looks exhausted') sebebi süren eylem → 'has been reviewing'.", whyWrong: "Diğer şıklar şimdiki sonucu açıklamaz." },
      { id: "d4q7", type: "completion", topic: "Present Perfect vs Past Simple", q: "I have written three emails this morning, ___ none of the vendors have replied yet.", opts: ["but", "because", "so", "for"], a: 0, whyCorrect: "Zıtlık ilişkisi vardır → 'but'.", whyWrong: "Sebep-sonuç bağlaçları anlama uymaz." },
      { id: "d4q8", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] The interns [B] have been learning [C] SAP transactions [D] since two months.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'two months' başlangıç noktası değil süredir; 'since' değil 'for two months' olmalıdır.", whyWrong: "A, B ve C doğrudur." }
    ],
    vocab: [
      { word: "sustainable", tr: "sürdürülebilir", upgrade: "long-lasting → sustainable", ex: "Glass is a 100% recyclable and sustainable material." },
      { word: "streamline", tr: "sadeleştirip hızlandırmak", upgrade: "make easier → streamline", ex: "We streamlined the approval workflow from five steps to two." },
      { word: "inventory", tr: "stok / envanter", upgrade: "stock → inventory", ex: "Real-time inventory tracking prevents sudden shortages." },
      { word: "feasible", tr: "uygulanabilir / makul", upgrade: "possible → feasible", ex: "Expanding the depot is not financially feasible this year." },
      { word: "resilient", tr: "dayanıklı / esnek", upgrade: "strong → resilient", ex: "Diversified suppliers make the supply chain more resilient." }
    ],
    reading: {
      title: "Why Sleep Quality Affects Cognitive Output",
      text: "Neuroscience research demonstrates that sleeping eight hours does not automatically guarantee mental clarity. If sleep is fragmented by late-night screen exposure or irregular schedules, the brain spends less time in deep restorative stages. Consequently, professionals who have been working long hours without consistent sleep often experience slower decision-making and higher error rates. Sleep specialists recommend dimming blue light at least forty-five minutes before bed to restore natural melatonin cycles.",
      questions: [
        { id: "d4r1", q: "Why can someone sleep eight hours and still feel unfocused?", opts: ["Eight hours is too long", "Fragmented sleep reduces deep restorative stages", "Melatonin stops working after age 30", "Screen light improves memory"], a: 1, evidence: "If sleep is fragmented by late-night screen exposure or irregular schedules, the brain spends less time in deep restorative stages.", why: "Bölünmüş uykunun derin yenilenme evrelerini azalttığı belirtiliyor." },
        { id: "d4r2", q: "What do specialists suggest doing 45 minutes before bed?", opts: ["Checking emails", "Drinking coffee", "Dimming blue light", "Exercising intensely"], a: 2, evidence: "Sleep specialists recommend dimming blue light at least forty-five minutes before bed to restore natural melatonin cycles.", why: "Son cümlede mavi ışığı azaltma önerisi yer alıyor." }
      ]
    },
    listening: {
      title: "Weekly Operations Check-in",
      script: "Hi team, I know everyone has been working hard on the year-end inventory count since Monday. So far, we have verified eighty-five percent of the glass pallets with zero discrepancies. Let's keep the same pace tomorrow morning so we can finish before noon.",
      questions: [
        { id: "d4l1", q: "How long has the team been working on the inventory count?", opts: ["Since Monday", "For two weeks", "Only today", "Since last month"], a: 0, why: "'since Monday' ifadesi duyulur." },
        { id: "d4l2", q: "What percentage of pallets has been verified so far?", opts: ["50%", "75%", "85%", "100%"], a: 2, why: "'eighty-five percent' olarak geçer." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2 (Rehberli): Sürekli Eğitim ve Yapay Zeka",
      prompt: "With rapid changes in technology, employees must continuously learn new digital skills throughout their careers. Should companies pay for employee training during work hours? Give your opinion (175–225 words).",
      modelAnswer: "In today's fast-changing workplace, new software, digital platforms, and artificial intelligence tools appear almost every year. Because of this rapid pace, employees cannot rely only on what they learned at university. In my opinion, companies should definitely pay for employee training during regular work hours.\n\nFirst, well-trained employees work faster, feel more confident, and make far fewer costly mistakes. When a company invests in its team's digital skills, overall productivity increases and customers receive much better service. Second, employees feel genuinely valued and motivated when their employer supports their personal growth. As a result, staff turnover decreases and experienced people stay with the company longer. Third, not every worker can afford expensive courses or find extra time after long shifts and family responsibilities.\n\nOf course, some managers worry about losing productive hours while staff attend workshops. However, dedicating a few hours to structured learning today saves many hours of fixing avoidable errors tomorrow. In conclusion, paid training during work hours is not an extra expense; it is a smart long-term investment that benefits both employees and companies equally.",
      modelTr: "Günümüzün hızlı değişen iş dünyasında her yıl yeni yazılımlar ortaya çıkıyor. Bence şirketler kesinlikle çalışma saatleri içinde çalışan eğitimlerini karşılamalıdır. İlk olarak, iyi eğitimli çalışanlar daha hızlı çalışır ve daha az hata yapar. İkinci olarak, çalışanlar desteklendiklerini görünce motive olurlar. Sonuç olarak, mesai içi eğitim hem çalışanlar hem şirketler için akıllıca bir yatırımdır.",
      guidedSteps: [
        "1. Giriş (Görüşünü söyle): In my opinion, companies should ...",
        "2. 1. Sebep: First, well-trained employees ...",
        "3. 2. Sebep: Second, employees feel more motivated because ...",
        "4. Karşı Görüş + Cevap: Some people worry about ..., however ...",
        "5. Sonuç: In conclusion, ..."
      ]
    },
    speaking: {
      part: 2,
      title: "Part 2: Uzun Süreli Odaklanma",
      prompt: "Is it more productive to work on one big project for several hours straight, or switch between smaller tasks? Explain why.",
      modelAnswer: "In my opinion, it is more productive to focus on one big project at a time. When we constantly switch between small tasks and messages, our brain loses focus and takes longer to restart. For example, working deeply for one hour without distractions usually gives better results than three interrupted hours."
    }
  },

  5: {
    day: 5, week: 1, title: "Past Perfect & Sequence of Events (Öncelik-Sonralık)", category: "Past Perfect",
    lesson: {
      overview: "Geçmişte iki farklı olay olduysa, kronolojik sırayı net göstermek için <strong>Past Perfect (had + V3)</strong> kullanırız. Türkçede '-mıştı/-mişti' dediğimiz bu yapı, <strong>daha önce olan olaya</strong> verilir. Sonra olan olay ise normal <strong>Past Simple (V2)</strong> olur.",
      formula: "Önce Olan: Özne + had + V3  |  Sonra Olan: Özne + V2",
      quickTable: {
        headers: ["Olay Sırası", "Zaman", "Örnek"],
        rows: [
          ["1. Önce Olan", "Past Perfect (had + V3)", "The train had already left..."],
          ["2. Sonra Olan", "Past Simple (V2)", "...when we reached the station."]
        ]
      },
      rules: [
        "Geçmişte iki olaydan hangisi DAHA ÖNCE olduysa ona 'had + V3', sonrakine 'V2' ver.",
        "'By the time + V2' kalıbının ana cümlesi neredeyse daima 'had + V3'tür.",
        "'Hardly / Scarcely had + Özne + V3 ... when + V2' kalıbı 'Tam ... olmuştu ki ... oldu' anlamı verir."
      ],
      traps: [
        "Tek bir geçmiş olay varken gereksiz yere 'had + V3' kullanmak.",
        "'By the time' cümleciğinin içine 'had + V3' koymak (Doğrusu: By the time X arrived, Y had left)."
      ],
      examples: [
        { ok: true, text: "By the time the courier arrived at the port, the ferry had already departed.", note: "Önce feribot kalktı (had departed), sonra kurye geldi." },
        { ok: true, text: "The client canceled the order because they had found a local vendor.", note: "Önce satıcı buldular, sonra iptal ettiler." },
        { ok: false, text: "By the time we had reached the station, the train left.", fix: "By the time we reached the station, the train had left." },
        { ok: false, text: "Yesterday I had bought a new laptop.", fix: "Yesterday I bought a new laptop. (Tek olay = V2)" }
      ]
    },
    questions: [
      { id: "d5q1", type: "completion", topic: "Past Perfect", q: "By the time the audit team arrived, the plant manager ___ all safety records.", opts: ["organized", "had organized", "has organized", "organizes"], a: 1, whyCorrect: "'By the time + V2' ile daha önce tamamlanan eylem 'had organized' olur.", whyWrong: "'has organized' Present Perfect'tir ve geçmişteki 'arrived' ile bağlanmaz." },
      { id: "d5q2", type: "error", topic: "Past Perfect", q: "[A] When we [B] checked the invoice, [C] we noticed that the supplier [D] overcharged us.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Fatura kontrolünden daha önce fazla fatura kesilmişti → Past Perfect ('had overcharged') olmalıdır.", whyWrong: "'When we checked' ve 'we noticed' olay sırasına göre Past Simple (V2) olarak doğrudur." },
      { id: "d5q3", type: "completion", topic: "Past Perfect", q: "She felt confident during the presentation because she ___ the slides three times.", opts: ["rehearses", "had rehearsed", "has rehearsed", "rehearsing"], a: 1, whyCorrect: "Geçmişteki özgüvenin ('felt') sebebi ondan önceki prova ('had rehearsed').", whyWrong: "Diğer şıklar geçmiş öncesi anlamını vermez." },
      { id: "d5q4", type: "completion", topic: "Past Perfect", q: "Hardly ___ the warehouse doors when the delivery convoy pulled in.", opts: ["we opened", "had we opened", "have we opened", "we had opened"], a: 1, whyCorrect: "'Hardly' cümle başında devrik Past Perfect ister: 'Hardly had we opened... when...'", whyWrong: "Düz sıralı veya Present şıklar yanlıştır." },
      { id: "d5q5", type: "error", topic: "Past Perfect", q: "[A] After the storm [B] damaged the roof, [C] we realized we [D] didn't renew the insurance.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Fırtına ve fark etmeden önce sigorta yenilenmemişti → 'hadn't renewed'.", whyWrong: "A, B ve C doğrudur." },
      { id: "d5q6", type: "completion", topic: "Past Perfect", q: "They ___ never seen an automated palletizer until they visited the Bursa factory.", opts: ["have", "had", "were", "did"], a: 1, whyCorrect: "'until they visited' (V2) öncesindeki deneyim → 'had never seen'.", whyWrong: "'have' şimdiki zamana bağlanır; 'were/did' 'seen' ile uyuşmaz." },
      { id: "d5q7", type: "completion", topic: "Past Perfect", q: "Before 2020, few logistics firms ___ real-time GPS alerts to end customers.", opts: ["offer", "had offered", "have offered", "offering"], a: 1, whyCorrect: "'Before 2020' geçmişte bir dönüm noktası öncesi → 'had offered' (veya V2).", whyWrong: "Present şıklar 2020 öncesiyle çelişir." },
      { id: "d5q8", type: "error", topic: "Past Perfect", q: "[A] By the time [B] the truck had arrived [C] in Izmir, the client [D] had already closed.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'By the time' cümleciğinin içi V2 olur → 'the truck arrived'.", whyWrong: "Ana cümledeki 'had already closed' doğrudur." }
    ],
    vocab: [
      { word: "precede", tr: "önce gelmek / öncülük etmek", upgrade: "come before → precede", ex: "A thorough risk assessment must precede any warehouse expansion." },
      { word: "subsequently", tr: "ardından / daha sonra", upgrade: "then → subsequently", ex: "The port flooded and was subsequently closed for 48 hours." },
      { word: "discrepancy", tr: "tutarsızlık / uyuşmazlık", upgrade: "difference → discrepancy", ex: "There was a slight discrepancy between the physical count and SAP." },
      { word: "rectify", tr: "düzeltmek / telafi etmek", upgrade: "fix → rectify", ex: "Accounting moved quickly to rectify the billing error." },
      { word: "preliminary", tr: "ön / ilk aşama", upgrade: "first → preliminary", ex: "Preliminary data shows a 9% drop in fuel costs." }
    ],
    reading: {
      title: "Root Cause Analysis in Operations",
      text: "When a critical shipment misses its deadline, inexperienced teams often blame the driver or traffic conditions. However, lean manufacturing experts emphasize Root Cause Analysis. In one documented case, a glass manufacturer repeatedly missed Friday deliveries. Investigation revealed that the sales team had entered rush orders on Thursday afternoons without checking warehouse capacity. Once the company synchronized order entry with real-time stock limits, late deliveries disappeared within a month.",
      questions: [
        { id: "d5r1", q: "What did investigation reveal as the true cause of missed Friday deliveries?", opts: ["Lazy drivers", "Unchecked Thursday rush orders", "Broken trucks", "Bad weather"], a: 1, evidence: "Investigation revealed that the sales team had entered rush orders on Thursday afternoons without checking warehouse capacity.", why: "Satış ekibinin depo kapasitesini kontrol etmeden acil sipariş girmesi kök neden olarak bulunmuştur." },
        { id: "d5r2", q: "What solved the late delivery problem?", opts: ["Hiring more drivers", "Syncing order entry with real-time stock limits", "Stopping Friday deliveries", "Buying larger trucks"], a: 1, evidence: "Once the company synchronized order entry with real-time stock limits, late deliveries disappeared within a month.", why: "Son cümlede sipariş girişi ile anlık stok limitlerinin senkronize edilmesi çözüm olarak veriliyor." }
      ]
    },
    listening: {
      title: "Why the Export Container Missed the Vessel",
      script: "Let me explain what happened with container 88. By the time our truck reached Mersin Port at 5:30 PM, the customs gate had already closed for the day. Unfortunately, the export broker had sent the updated seal number two hours late, which caused the initial delay at our factory.",
      questions: [
        { id: "d5l1", q: "What had already happened when the truck reached Mersin Port?", opts: ["The ship sank", "The customs gate had closed", "The driver lost the seal", "The factory burned"], a: 1, why: "'the customs gate had already closed for the day' cümlesi geçer." },
        { id: "d5l2", q: "What caused the initial delay at the factory?", opts: ["Traffic accident", "Late seal number from the broker", "Broken forklift", "Rainstorm"], a: 1, why: "'the export broker had sent the updated seal number two hours late' deniyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 (Rehberli): Gecikme Özrü ve Çözüm Notu",
      prompt: "A weekly delivery arrived late yesterday because of an incorrect address in the system. Write a short email (50–75 words) to your client apologizing and explaining how you fixed the root cause.",
      modelAnswer: "Dear Client,\nI am writing to sincerely apologize for yesterday's late delivery. Unfortunately, an incorrect address had been entered in our system before the truck departed from the depot. We have already updated your correct address, verified the file, and checked all future orders. This issue will not happen again. Thank you for your patience and understanding.\nBest regards,\nDeniz",
      modelTr: "Sayın Müşteri, Dünkü geciken teslimat için özür dilerim. Maalesef araç çıkmadan önce sistemimize yanlış bir adres girilmişti. Doğru adresinizi şimdiden güncelledik ve gelecek tüm siparişleri kontrol ettik. Bu sorun tekrar yaşanmayacaktır. Sabrınız için teşekkürler.",
      guidedSteps: [
        "1. Özür: I am writing to apologize for ...",
        "2. Sebep (Past Perfect): Before the truck departed, an incorrect address had ...",
        "3. Çözüm (Present Perfect): We have already updated ...",
        "4. Kapanış: Thank you for your patience. / Best regards,"
      ]
    },
    speaking: {
      part: 1,
      title: "Part 1: Geçmişteki Bir Ders",
      prompt: "Talk about a mistake or delay you experienced in the past and what you learned from it.",
      modelAnswer: "Last year, I sent an important report before checking the final numbers carefully. As a result, my manager asked me to correct it, and we lost two hours. After that day, I started using a short checklist before pressing send. That small habit has prevented many similar mistakes since then."
    }
  },

  6: {
    day: 6, week: 1, title: "Future Forms (will / going to / Future Continuous / Future Perfect)", category: "Future Forms",
    lesson: {
      overview: "Gelecek zaman sadece 'will' değildir! <strong>Planlanmış karar</strong> için <em>be going to</em>, gelecekte belirli bir anda <strong>yapılıyor olacak</strong> iş için <em>will be + V-ing</em>, gelecekte belirli bir tarihe kadar <strong>bitmiş olacak</strong> iş için <em>will have + V3</em> kullanırız. Ayrıca 'when, before, as soon as, until' bağlaçlarının içinde ASLA 'will' gelmez.",
      formula: "Plan: going to V1  |  Gelecekte Süren: will be V-ing  |  Gelecekte Bitmiş: will have V3",
      quickTable: {
        headers: ["Durum", "Yapı", "İpucu", "Örnek"],
        rows: [
          ["Önceden Plan / Kanıt", "am/is/are going to V1", "already booked, dark clouds", "It is going to rain."],
          ["Gelecekte Süren", "will be + V-ing", "this time tomorrow, at 10 AM", "I will be flying tomorrow."],
          ["Gelecekte Bitmiş", "will have + V3", "by Friday, by 2028", "We will have finished by Friday."]
        ]
      },
      rules: [
        "'By + Gelecek Zaman (by 2028, by Friday)' varsa Future Perfect (will have + V3) kullan.",
        "'When, before, after, until, as soon as' bağlaçlarının içinde ASLA 'will' kullanma; Present Simple (V1) kullan.",
        "Yarın saat 10:00'da yapılıyor olacak bir iş için Future Continuous (will be + V-ing) seç."
      ],
      traps: [
        "'As soon as the cargo will arrive...' yazmak (Doğrusu: 'As soon as the cargo arrives...').",
        "'By next year' görüp sadece 'will finish' demek (Doğrusu: 'will have finished')."
      ],
      examples: [
        { ok: true, text: "By December 2027, our plant will have reduced carbon emissions by 20%.", note: "'By + gelecek tarih' → will have reduced." },
        { ok: true, text: "Once the client approves the quote, we will dispatch the sample.", note: "Bağlaç içi Present Simple, ana cümle will." },
        { ok: false, text: "I will inform you as soon as the truck will cross the border.", fix: "I will inform you as soon as the truck crosses the border." },
        { ok: false, text: "This time tomorrow, we will fly to Madrid.", fix: "This time tomorrow, we will be flying to Madrid." }
      ]
    },
    questions: [
      { id: "d6q1", type: "completion", topic: "Future Forms", q: "By the end of next week, the team ___ all 28 modules of the training program.", opts: ["completes", "will have completed", "will completing", "completed"], a: 1, whyCorrect: "'By the end of next week' gelecekte tamamlanma noktasıdır → Future Perfect (will have completed).", whyWrong: "Diğer şıklar gelecekteki tamamlanmayı ifade etmez." },
      { id: "d6q2", type: "completion", topic: "Future Forms", q: "As soon as the finance department ___ the budget, we will sign the lease.", opts: ["approves", "will approve", "approved", "is approve"], a: 0, whyCorrect: "'As soon as' zaman bağlacından sonra 'will' gelmez; Present Simple (approves) gelir.", whyWrong: "'will approve' zaman bağlacı kuralını ihlal eder." },
      { id: "d6q3", type: "error", topic: "Future Forms", q: "[A] Before the new [B] factory will open [C] in 2028, [D] we must train twenty operators.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Before' bağlacı içinde 'will' kullanılmaz → 'opens'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d6q4", type: "completion", topic: "Future Forms", q: "At 10:00 AM tomorrow, the logistics chief ___ the monthly KPI presentation.", opts: ["presents", "will be presenting", "has presented", "presented"], a: 1, whyCorrect: "Gelecekte belirli bir saatte sürmekte olacak eylem → Future Continuous (will be presenting).", whyWrong: "Diğer şıklar o andaki sürekliliği vermez." },
      { id: "d6q5", type: "completion", topic: "Future Forms", q: "Look at those dark clouds over the port; it ___ heavily very soon.", opts: ["will be rain", "is going to rain", "rains", "rained"], a: 1, whyCorrect: "Somut mevcut kanıta ('dark clouds') dayalı tahminde 'is going to' kullanılır.", whyWrong: "'will be rain' hatalı yapıdır." },
      { id: "d6q6", type: "error", topic: "Future Forms", q: "[A] By 2030, [B] many urban couriers [C] will switched [D] to electric two-wheelers.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'By 2030' Future Perfect ister: 'will have switched'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d6q7", type: "completion", topic: "Future Forms", q: "I will wait at the reception until the customs consultant ___.", opts: ["arrives", "will arrive", "arrived", "would arrive"], a: 0, whyCorrect: "'until' zaman bağlacı Present Simple (arrives) alır.", whyWrong: "'will arrive' bağlaç içinde yanlıştır." },
      { id: "d6q8", type: "completion", topic: "Future Forms", q: "We have already booked the venue; we ___ the product launch on Friday.", opts: ["are going to hold", "held", "have holding", "will held"], a: 0, whyCorrect: "Önceden planlanmış ve rezervasyonu yapılmış iş → 'are going to hold'.", whyWrong: "Diğer şıklar zaman veya gramer olarak hatalıdır." }
    ],
    vocab: [
      { word: "forecast", tr: "öngörmek / tahmin", upgrade: "guess → forecast", ex: "We forecast a 12% increase in summer beverage packaging demand." },
      { word: "milestone", tr: "kilometre taşı / kritik aşama", upgrade: "important step → milestone", ex: "Completing the SAP transition is our biggest Q2 milestone." },
      { word: "contingency", tr: "acil durum / B planı", upgrade: "backup plan → contingency", ex: "Every logistics manager needs a contingency plan for port strikes." },
      { word: "anticipate", tr: "önceden beklemek / öngörmek", upgrade: "expect → anticipate", ex: "We anticipate slight border delays during the holiday week." },
      { word: "viable", tr: "işler / uygulanabilir", upgrade: "workable → viable", ex: "Rail freight is a viable alternative for long-distance glass transport." }
    ],
    reading: {
      title: "Electric Commercial Fleets in 2028",
      text: "By 2028, logistics analysts predict that electric vans will have captured nearly thirty percent of urban last-mile deliveries. Lower maintenance costs and city-center emission restrictions drive this transition. However, heavy long-haul trucks face greater hurdles because battery weight reduces payload capacity and charging stops take longer than diesel refueling. Therefore, most experts expect hybrid and hydrogen solutions to complement electric fleets on intercity highways.",
      questions: [
        { id: "d6r1", q: "Where are electric vehicles expected to grow fastest by 2028?", opts: ["Long-haul mountain routes", "Urban last-mile deliveries", "Maritime shipping", "Air cargo"], a: 1, evidence: "By 2028, logistics analysts predict that electric vans will have captured nearly thirty percent of urban last-mile deliveries.", why: "Şehir içi son kilometre teslimatlarında %30 pay alacağı öngörülüyor." },
        { id: "d6r2", q: "Why do heavy long-haul trucks face hurdles with batteries?", opts: ["Drivers dislike quiet engines", "Battery weight reduces payload and charging takes longer", "Diesel is banned everywhere", "Batteries cannot work in summer"], a: 1, evidence: "However, heavy long-haul trucks face greater hurdles because battery weight reduces payload capacity and charging stops take longer than diesel refueling.", why: "Batarya ağırlığının yük kapasitesini düşürdüğü ve şarjın uzun sürdüğü belirtiliyor." }
      ]
    },
    listening: {
      title: "Q2 Planning Call",
      script: "Hi everyone. Let's review next month's schedule. As soon as the new warehouse racking arrives on May 5th, the installation crew will begin assembly. By May 15th, they will have completed all three aisles. Meanwhile, our SAP team will be updating bin locations so that normal operations resume smoothly.",
      questions: [
        { id: "d6l1", q: "When will the crew finish installing all three aisles?", opts: ["May 5th", "By May 15th", "Next week", "June 1st"], a: 1, why: "'By May 15th, they will have completed all three aisles' deniyor." },
        { id: "d6l2", q: "What will the SAP team be doing meanwhile?", opts: ["Hiring drivers", "Updating bin locations", "Cleaning the roof", "Closing accounts"], a: 1, why: "'our SAP team will be updating bin locations' ifadesi geçer." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2 (Rehberli): Geleceğin Ulaşım ve Şehir Planlaması",
      prompt: "In the next decade, cities will restrict older fuel vehicles to reduce air pollution. Do you think public charging infrastructure is ready for this shift? Give reasons and examples (175–225 words).",
      modelAnswer: "Over the next ten years, many big cities plan to limit older petrol and diesel cars in order to reduce air pollution and improve public health. Although this is certainly an important environmental goal, I do not believe public charging infrastructure is completely ready for such a rapid shift yet.\n\nFirst, there are still not enough fast charging stations in many residential neighborhoods, especially outside central business districts. Drivers who live in apartment buildings without private garages cannot easily charge their vehicles overnight. Second, during busy holiday weekends and summer travel periods, long lines already form at major highway charging points, which makes longer trips stressful and unpredictable. Third, modern electric cars remain expensive for many middle-income families who depend on older cars for daily commuting.\n\nHowever, governments and private energy companies are investing heavily in new stations every single month. By 2030, charging will probably be much faster, cheaper, and more widely available. In conclusion, restricting older fuel vehicles is a positive long-term vision, but cities must expand reliable charging networks and support affordable options before enforcing strict bans.",
      modelTr: "Birçok büyük şehir havayı temiz tutmak için önümüzdeki 10 yılda eski yakıtlı araçları sınırlandırmayı planlıyor. Bu iyi bir hedef olsa da bence halka açık şarj istasyonları henüz tamamen hazır değil. İlk olarak birçok mahallede yeterli hızlı şarj yok. İkinci olarak tatillerde otoyollarda kuyruk oluşuyor. Sonuç olarak fikir harika ama yasaklardan önce daha fazla şarj istasyonu kurulmalı.",
      guidedSteps: [
        "1. Giriş: Although reducing pollution is a good goal, I think ...",
        "2. 1. Neden: First, there are not enough ...",
        "3. 2. Neden: Second, during busy days ...",
        "4. Sonuç: In conclusion, cities must ... before ..."
      ]
    },
    speaking: {
      part: 2,
      title: "Part 2: 2027–2028 Hedeflerin",
      prompt: "What major career or personal milestone do you hope you will have achieved two years from now, and what steps are you taking?",
      modelAnswer: "Two years from now, I hope I will have reached a solid B2 or C1 level in English. I also want to take on more international responsibilities in my career. To reach this goal, I am studying consistently every day, practicing listening on my commute, and writing short English responses regularly."
    }
  },

  7: {
    day: 7, week: 1, isBossFight: true, title: "1. Hafta Kriz Simülasyonu (Boss Fight 1) & Karma Test", category: "Week 1 Review",
    bossScenario: {
      title: "KRİZ SENARYOSU: Avrupa Müşterisine Giden Cam Ambalaj Sevkiyatında Gümrük Krizi",
      brief: "Almanya'daki büyük bir içecek üreticisine giden 4 TIR'lık cam şişe sevkiyatı Kapıkule sınırında evrak uyuşmazlığı nedeniyle durduruldu. Müşteri hattı yarın sabah 09:00'da durma riskiyle karşı karşıya. Şimdi sırasıyla krizi dinle, raporu oku, acil e-posta yaz ve yönetime 60 sn sözlü özet geç!"
    },
    lesson: {
      overview: "İlk haftanın büyük tekrarı! Bu günde Present, Past, Present Perfect, Past Perfect ve Future zamanlarının hepsini tek bir karma senaryoda birlikte kullanacağız. Panik yok: Önce her cümledeki zaman ipucunu ('every day, yesterday, since, by the time, as soon as') yakala, sonra doğru fiil kalıbını seç.",
      formula: "Boss Fight 1: 1. Hafta Zamanları + Kriz İletişimi",
      quickTable: {
        headers: ["İpucu Kelime", "Doğru Zaman", "Hızlı Örnek"],
        rows: [
          ["every day / usually", "Present Simple (V1/V-s)", "She checks emails daily."],
          ["now / right now", "Present Continuous (am/is/are V-ing)", "He is calling the client."],
          ["yesterday / ago / in 2023", "Past Simple (V2)", "They shipped it yesterday."],
          ["since / for / already / yet", "Present Perfect (have/has V3)", "We have sent the invoice."],
          ["by the time + V2", "Past Perfect (had V3)", "The gate had closed."],
          ["by tomorrow / by 2028", "Future Perfect (will have V3)", "It will have arrived by 9 AM."]
        ]
      },
      rules: [
        "15 soruluk Hafta 1 Karma Testini çözerek zaman zarfı ve fiil çekimi reflekslerini ölç.",
        "Reading & Listening sekmesinde gümrük krizini analiz et.",
        "Writing & Speaking sekmesinde yönetime net aksiyon planını sun."
      ],
      traps: ["Kriz e-postalarında geçmiş olay (V2 / had V3) ile şimdiki durumu (is waiting) birbirine karıştırmak."],
      examples: [
        { ok: true, text: "By the time the border team noticed the HS code error, two trucks had already crossed.", note: "Past Perfect sıralaması." },
        { ok: true, text: "We are currently issuing corrected invoices so the convoy will clear customs tonight.", note: "Şu an + gelecek aksiyon." }
      ]
    },
    questions: [
      { id: "d7q1", type: "completion", topic: "Present Tenses", q: "Our export desk ___ customs manifests every afternoon at 4:00 PM.", opts: ["verify", "verifies", "is verifying", "verified"], a: 1, whyCorrect: "Düzenli rutin + tekil özne → verifies.", whyWrong: "Diğer şıklar tekil rutin kuralına uymaz." },
      { id: "d7q2", type: "error", topic: "Present Tenses", q: "[A] Right now, [B] the German client [C] is wanting [D] an immediate ETA update.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'want' durum fiilidir; '-ing' almaz → 'wants'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d7q3", type: "completion", topic: "Past Tenses", q: "While the broker ___ the HS codes, the customs system unexpectedly froze.", opts: ["entered", "was entering", "has entered", "enters"], a: 1, whyCorrect: "Süren geçmiş eylem ('While') → was entering.", whyWrong: "Diğer şıklar süreklilik vermez." },
      { id: "d7q4", type: "error", topic: "Past Tenses", q: "[A] Did the night shift [B] loaded [C] all four trucks [D] before midnight?", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Did' sonrasında fiil yalın (load) olmalıdır.", whyWrong: "A, C ve D doğrudur." },
      { id: "d7q5", type: "completion", topic: "Present Perfect vs Past Simple", q: "Since 2023, our European export volume ___ by nearly 25%.", opts: ["grew", "has grown", "grows", "had grown"], a: 1, whyCorrect: "'Since 2023' bugüne uzanır → has grown.", whyWrong: "'grew' bitmiş dönem ister." },
      { id: "d7q6", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] We have resolved [B] a similar border issue [C] with the same client [D] last November.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'last November' net geçmiş zamandır → 'resolved'.", whyWrong: "B, C ve D doğrudur." },
      { id: "d7q7", type: "completion", topic: "Present Perfect vs Past Simple", q: "The operations team ___ on the Kapikule crisis since 6:00 AM.", opts: ["works", "has been working", "worked", "is working"], a: 1, whyCorrect: "'since 6:00 AM' + süren süreç → has been working.", whyWrong: "Diğer şıklar geçmişten süregelen süreci vermez." },
      { id: "d7q8", type: "completion", topic: "Past Perfect", q: "By the time we called the border office, the supervisor ___ for the day.", opts: ["left", "had left", "has left", "leaves"], a: 1, whyCorrect: "'By the time + V2' → daha önce olan eylem 'had left'.", whyWrong: "Zaman uyumu gereği diğerleri yanlıştır." },
      { id: "d7q9", type: "error", topic: "Past Perfect", q: "[A] Before the convoy [B] had reached Edirne, [C] we had already [D] sent the revised PDF.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Before' cümleciği içinde V2 kullanılır → 'reached'.", whyWrong: "Ana cümledeki 'had already sent' doğrudur." },
      { id: "d7q10", type: "completion", topic: "Future Forms", q: "As soon as customs ___ the revised invoice, the trucks will cross the border.", opts: ["accepts", "will accept", "accepted", "accepting"], a: 0, whyCorrect: "'As soon as' içinde 'will' kullanılmaz → accepts.", whyWrong: "'will accept' zaman bağlacında yasaktır." },
      { id: "d7q11", type: "completion", topic: "Future Forms", q: "By 9:00 AM tomorrow, the first two trucks ___ at the Munich plant.", opts: ["arrive", "will have arrived", "arrived", "have arrived"], a: 1, whyCorrect: "'By 9:00 AM tomorrow' → Future Perfect (will have arrived).", whyWrong: "Diğer şıklar gelecekte tamamlanma anlamı taşımaz." },
      { id: "d7q12", type: "error", topic: "Future Forms", q: "[A] We will notify [B] the German buyer [C] when the convoy [D] will enter Austria.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'when' bağlacında 'will' kullanılmaz → 'enters'.", whyWrong: "A, B ve C doğrudur." },
      { id: "d7q13", type: "completion", topic: "Subject-Verb Agreement", q: "Neither the drivers nor the customs broker ___ notified about the new EU code.", opts: ["were", "are", "was", "have been"], a: 2, whyCorrect: "En yakın özne 'the customs broker' tekildir → was.", whyWrong: "Çoğul fiiller tekil yakın özneye uymaz." },
      { id: "d7q14", type: "completion", topic: "Subject-Verb Agreement", q: "The number of border inspections ___ significantly this winter.", opts: ["have risen", "has risen", "are rising", "were rising"], a: 1, whyCorrect: "'The number of' tekil fiil alır → has risen.", whyWrong: "Çoğul fiiller hatalıdır." },
      { id: "d7q15", type: "error", topic: "Past Perfect", q: "[A] The client [B] was angry because [C] nobody informed them [D] about the delay earlier.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Öfke ('was angry') öncesi gerçekleşen ihmal → 'had informed'.", whyWrong: "A, B ve D doğrudur." }
    ],
    vocab: [
      { word: "escalate", tr: "üst yönetime taşımak / tırmandırmak", upgrade: "tell boss → escalate", ex: "We had to escalate the border hold to the customs director." },
      { word: "rectification", tr: "düzeltme / ıslah", upgrade: "fix → rectification", ex: "Immediate rectification of the HS code prevented a plant shutdown." },
      { word: "contingency", tr: "yedek acil plan", upgrade: "plan B → contingency", ex: "Air-lifting 500 sample bottles was our backup contingency." },
      { word: "halt", tr: "durmak / durdurmak", upgrade: "stop → halt", ex: "Missing paperwork can halt an entire production line." },
      { word: "transparent", tr: "şeffaf / açık", upgrade: "clear → transparent", ex: "Transparent communication keeps key clients calm during crises." }
    ],
    reading: {
      title: "Incident Brief: Kapikule Customs Hold (#EXP-409)",
      text: "At 14:20 yesterday, four export trucks carrying 84,000 flint glass bottles were held at Kapikule Customs due to a mismatch between the SAP packing list and the physical pallet count. Investigation showed that Warehouse Bay 2 had loaded two extra sample pallets without updating the export manifest. To prevent a production line stoppage at the Munich bottling plant, our logistics team issued a corrected proforma invoice at 16:00 and arranged priority border inspection.",
      questions: [
        { id: "d7r1", q: "What triggered the customs hold at Kapikule?", opts: ["Broken glass bottles", "A mismatch between the SAP list and physical pallet count", "Driver license expiry", "Bad weather"], a: 1, evidence: "At 14:20 yesterday, four export trucks carrying 84,000 flint glass bottles were held at Kapikule Customs due to a mismatch between the SAP packing list and the physical pallet count.", why: "SAP listesi ile fiziksel palet sayısı arasındaki uyuşmazlık krize yol açmıştır." },
        { id: "d7r2", q: "How did Warehouse Bay 2 cause the discrepancy?", opts: ["They forgot to seal the door", "They loaded two extra sample pallets without updating the manifest", "They used the wrong truck", "They shipped to the wrong country"], a: 1, evidence: "Investigation showed that Warehouse Bay 2 had loaded two extra sample pallets without updating the export manifest.", why: "Manifestoyu güncellemeden 2 ekstra numune paleti yüklemeleri sebep olmuştur." }
      ]
    },
    listening: {
      title: "Crisis Briefing: Executive Voice Memo",
      script: "Alex, this is the export director. The Munich client just called—they currently have enough glass bottles to run until 9:00 AM tomorrow. Once customs clears our trucks tonight, ask the lead driver to bypass the regular rest stop and use the express corridor. By midnight, we need confirmation that all four trucks have entered Bulgaria.",
      questions: [
        { id: "d7l1", q: "Until when can the Munich client run its bottling line?", opts: ["Midnight tonight", "9:00 AM tomorrow", "Friday afternoon", "Two more days"], a: 1, why: "'enough glass bottles to run until 9:00 AM tomorrow' deniyor." },
        { id: "d7l2", q: "What confirmation does the director need by midnight?", opts: ["Invoice payment", "All four trucks entering Bulgaria", "New driver hiring", "Warehouse audit"], a: 1, why: "'confirmation that all four trucks have entered Bulgaria' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Boss Fight Writing (Part 1 - Rehberli): Müşteriye Acil Kriz Maili",
      prompt: "Write an urgent, reassuring email (50–75 words) to the Munich plant manager explaining why the 4 trucks were briefly delayed at customs and confirming the corrected arrival time before 9:00 AM.",
      modelAnswer: "Dear Manager,\nI am writing to update you on our four trucks. They were briefly delayed at customs because two extra sample pallets had been loaded without updating the list. We have already sent the corrected invoice, and customs is clearing the trucks tonight. They will arrive at your plant before 9:00 AM tomorrow.\nBest regards,\nDeniz",
      modelTr: "Sayın Müdür, Dört tırımız hakkında bilgi vermek istiyorum. Listeyi güncellemeden iki ekstra numune paleti yüklendiği için gümrükte kısa bir gecikme yaşandı. Düzeltilmiş faturayı şimdiden gönderdik ve gümrük bu gece araçları serbest bırakıyor. Yarın sabah 09:00'dan önce fabrikanıza ulaşacaklar.",
      guidedSteps: [
        "1. Güncelleme: I am writing to update you on ...",
        "2. Kısa Neden: They were delayed because ...",
        "3. Çözüm & Varış: We have already sent ..., and they will arrive before 9:00 AM."
      ]
    },
    speaking: {
      part: 2,
      title: "Boss Fight Speaking (60 sn): Yönetime Sözlü Kriz Özeti",
      prompt: "Give a 60-second executive summary explaining the Kapikule customs hold: what happened, the root cause, and the actions you took to protect the client's 9:00 AM production.",
      modelAnswer: "Good afternoon. Yesterday afternoon, four export trucks carrying 84,000 glass bottles were held at Kapikule Customs because the packing list did not match the physical pallet count. Our investigation showed that Bay 2 had loaded two extra sample pallets without updating the manifest. We immediately issued a corrected proforma invoice at 16:00 and arranged priority border inspection. Customs is clearing the trucks tonight, and they will arrive in Munich before 9:00 AM tomorrow."
    }
  }
};
