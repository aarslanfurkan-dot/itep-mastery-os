window.ITEP_DATA = window.ITEP_DATA || { days: {} };

Object.assign(window.ITEP_DATA.days, {
  29: {
    day: 29, week: 5, title: "Articles, Quantifiers & Countability (a/an/the, few vs. a few, Uncountables)", category: "Articles & Quantifiers",
    lesson: {
      formula: "Tekil Sayılabilir: a/an/the  |  Sayılamayan: information, advice, equipment, furniture, research, progress (ASLA -s / a-an YOK!)",
      rules: [
        "'Few / Little' = neredeyse hiç yok (olumsuz vurgu). 'A few / A little' = birkaç tane / biraz var (olumlu vurgu).",
        "Sayılamayanlarla 'much / little / a great deal of', çoğul sayılabilenlerle 'many / few / several' kullan.",
        "Belirli veya dünyada tek olan isimler 'the' alır; genel kavramlar (Inflation, Logistics, Water) sıfır artikel (zero article) alır.",
        "'A / An' harfe değil OKUNUŞA (sesli/sessiz ses) bakar: 'an hour', 'a university', 'a useful tool', 'an ERP module'."
      ],
      traps: [
        "'An useful advice' (İKİ HATA! 'useful' /y/ sesiyle başlar + 'advice' sayılamaz → 'useful advice').",
        "'Many equipments / informations' (YANLIŞ → 'much equipment / a lot of information')."
      ],
      examples: [
        { ok: true, text: "We installed an ERP update and ordered new warehouse equipment.", note: "'an ERP' (sesli okunuş) + 'equipment' (-s yok)." },
        { ok: true, text: "Although we had a little time left, we still checked every figure.", note: "'a little' = biraz (olumlu)." },
        { ok: false, text: "She gave me a very good advices before the presentation.", fix: "She gave me very good advice before the presentation." },
        { ok: false, text: "There are few seats left, so let's buy an European rail pass.", fix: "There are a few seats left, so let's buy a European rail pass." }
      ]
    },
    questions: [
      { id: "d29q1", type: "completion", topic: "Articles & Quantifiers", q: "Our procurement team ordered ___ new safety equipment for Bay 3.", opts: ["a", "many", "some", "several"], a: 2, whyCorrect: "'equipment' sayılamaz; 'a/many/several' alamaz, 'some' alır.", whyWrong: "Sayılabilen çoğul/tekil belirteçler sayılamayan isimle kullanılmaz." },
      { id: "d29q2", type: "completion", topic: "Articles & Quantifiers", q: "Completing this 6-week plan requires ___ hour of focused review on weekends.", opts: ["a", "an", "many", "few"], a: 1, whyCorrect: "'hour' sessiz 'h' ile yazılır, /auər/ sesli sesiyle okunur → 'an hour'.", whyWrong: "'a' sesli okunuş önüne gelmez." },
      { id: "d29q3", type: "error", topic: "Articles & Quantifiers", q: "[A] The consultant shared [B] an useful [C] piece of advice [D] about EU tariffs.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'useful' /y/ ünsüz sesiyle okunur → 'a useful'.", whyWrong: "'piece of advice' doğru kullanımdır." },
      { id: "d29q4", type: "completion", topic: "Articles & Quantifiers", q: "We have very ___ time before the gate closes, so hurry up!", opts: ["few", "a few", "little", "a little"], a: 2, whyCorrect: "'time' sayılamaz + olumsuz vurgu ('neredeyse hiç yok') → 'little'.", whyWrong: "'few' sayılabilen içindir; 'a little' olumlu vurgu taşır." },
      { id: "d29q5", type: "error", topic: "Articles & Quantifiers", q: "[A] How much [B] informations do we [C] need to enter [D] into SAP?", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'information' sayılamayan isimdir; '-s' takısı almaz → 'information'.", whyWrong: "'How much', 'need to enter' ve 'into SAP' doğrudur." },
      { id: "d29q6", type: "completion", topic: "Articles & Quantifiers", q: "___ inflation affects both household budgets and corporate freight contracts.", opts: ["A", "An", "The", "(Zero article)"], a: 3, whyCorrect: "Genel soyut kavram ('Inflation') artikel almaz → Zero article.", whyWrong: "Belirli bir dönemin enflasyonu ('The inflation of 2026') denmedikçe 'The' gelmez." },
      { id: "d29q7", type: "completion", topic: "Articles & Quantifiers", q: "Fortunately, ___ colleagues volunteered to help with the weekend stock count.", opts: ["little", "few", "a few", "much"], a: 2, whyCorrect: "'Fortunately' (neyse ki) olumlu vurgu + sayılabilen 'colleagues' → 'a few'.", whyWrong: "'few' neredeyse kimse gönüllü olmadı anlamı verir." },
      { id: "d29q8", type: "error", topic: "Articles & Quantifiers", q: "[A] We made [B] a rapid progress [C] on our boutique [D] website redesign.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'progress' sayılamaz, 'a' almaz → 'rapid progress'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "scarce", tr: "kıt / az bulunan", upgrade: "rare → scarce", ex: "Skilled long-haul truck drivers are becoming scarce across Europe." },
      { word: "ample", tr: "bol / fazlasıyla yeterli", upgrade: "plenty of → ample", ex: "Departing at 6:00 AM gives us ample time to beat traffic." },
      { word: "tangible", tr: "somut / elle tutulur", upgrade: "real → tangible", ex: "The automation project produced tangible savings within two months." },
      { word: "negligible", tr: "ihmal edilebilir / önemsiz", upgrade: "very tiny → negligible", ex: "The price difference between the two flights was negligible." },
      { word: "surplus", tr: "fazlalık / artı bakiye", upgrade: "extra → surplus", ex: "We redirected surplus pallets to the Izmir warehouse." }
    ],
    reading: {
      title: "Why Less Information Sometimes Leads to Better Decisions",
      text: "Executives today have access to an unprecedented volume of real-time analytics. Yet cognitive psychology research shows that having too much raw information can cause analysis paralysis, where managers delay action while checking minor variables. High-performing teams filter out negligible noise and focus on a few decisive indicators—such as cash flow, on-time delivery, and unit cost—giving them ample clarity to act swiftly.",
      questions: [
        { id: "d29r1", q: "What is 'analysis paralysis'?", opts: ["A software virus", "Delaying action because of too much raw information", "Losing internet access", "Working without data"], a: 1, evidence: "Yet cognitive psychology research shows that having too much raw information can cause analysis paralysis, where managers delay action while checking minor variables.", why: "Aşırı ham veri içinde küçük detaylara bakarken karar/aksiyonun gecikmesidir." },
        { id: "d29r2", q: "How do high-performing teams avoid overload?", opts: ["They ignore all data", "They filter noise and focus on a few decisive indicators", "They hire more interns", "They print every report"], a: 1, evidence: "High-performing teams filter out negligible noise and focus on a few decisive indicators—such as cash flow, on-time delivery, and unit cost—giving them ample clarity to act swiftly.", why: "Önemsiz gürültüyü eleyip birkaç belirleyici göstergeye odaklanırlar." }
      ]
    },
    listening: {
      title: "Warehouse Equipment Order",
      script: "Hi Alex, we have a little budget remaining from Q4, so I suggest ordering new barcode equipment and a few extra safety helmets for Bay 1. We have made strong progress on safety this year, and this will keep our standards high.",
      questions: [
        { id: "d29l1", q: "What two items does the speaker suggest ordering?", opts: ["Desks and chairs", "Barcode equipment and extra safety helmets", "Trucks and fuel", "Laptops and monitors"], a: 1, why: "'new barcode equipment and a few extra safety helmets' deniyor." },
        { id: "d29l2", q: "Where is the funding coming from?", opts: ["A bank loan", "Remaining Q4 budget", "Staff donations", "Next year's sales"], a: 1, why: "'a little budget remaining from Q4' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Ekipman Talebi Notu",
      prompt: "Write a brief email (50–75 words) to Procurement requesting new warehouse equipment and a few safety vests using remaining quarterly budget.",
      modelAnswer: "Hi Procurement Team,\n\nI am writing to request approval for new warehouse equipment using the remaining quarterly budget. Specifically, we need two handheld barcode scanners and a few high-visibility safety vests for our new shift staff. This small purchase will improve daily loading speed and maintain full compliance during inspections. Please let me know the next steps.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Satın Alma Ekibi, Çeyreklik bütçenin kalan kısmıyla 2 el terminali ve birkaç reflektörlü güvenlik yeleği talebinde bulunuyorum. Bu alım yükleme hızını ve denetim uyumluluğunu artıracaktır.",
      guidedSteps: ["1. Talep: I am writing to request ...","2. İçerik (uncountable equipment / a few): new equipment and a few ...","3. Fayda: This purchase will improve ..."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Bilgi Kirliliği",
      prompt: "Do you think having too much information online makes decisions easier or harder? Give a brief example.",
      modelAnswer: "In my opinion, having too much information online often makes decisions harder instead of easier. For example, when I tried buying a simple laptop last year, I spent hours reading dozens of conflicting reviews and became completely confused. Usually, checking two or three trusted sources is far more helpful than scrolling endlessly."
    }
  },

  30: {
    day: 30, week: 5, title: "Reported Speech & Reporting Verbs (insist, advise, claim, warn)", category: "Reported Speech",
    lesson: {
      formula: "Aktarma Geçmişse (said/told/claimed): V1→V2, V2→had V3, will→would, can→could  ||  advise/warn/remind + Kişi + to V1",
      rules: [
        "'Say' doğrudan kişi almaz ('said that...' veya 'said to me'); 'Tell' mutlaka kişi alır ('told me that...').",
        "Reporting Verbs kalıpları: advise/warn/remind/encourage + Kişi + (not) to V1; suggest/admit/deny + V-ing; claim/insist + that.",
        "Dolaylı sorularda soru düzeni kalkar: 'He asked if I HAD checked the list' (NOT 'had I checked').",
        "Genel geçer doğrular veya hâlâ geçerli kurallar aktarılırken zaman kaydırmak şart değildir."
      ],
      traps: [
        "'He told that the truck was late' (YANLIŞ! Kişi eksik → 'told US that' veya 'said that').",
        "'She advised to leave early' (Kişi eksik veya V-ing olmalı → 'advised US to leave' / 'advised leaving')."
      ],
      examples: [
        { ok: true, text: "The broker warned us not to dispatch the truck without the stamp.", note: "warn + kişi + not to V1." },
        { ok: true, text: "The carrier denied having received the revised schedule.", note: "deny + V-ing." },
        { ok: false, text: "The director told that we would expand in 2027.", fix: "The director said that we would expand in 2027. (veya 'told us')" },
        { ok: false, text: "She asked me where did the shipment go.", fix: "She asked me where the shipment had gone." }
      ]
    },
    questions: [
      { id: "d30q1", type: "completion", topic: "Reported Speech", q: "The customs officer warned the drivers ___ inside the restricted inspection lane.", opts: ["not park", "not to park", "don't park", "to not parking"], a: 1, whyCorrect: "'warn + kişi + not to V1' → 'not to park'.", whyWrong: "Diğerleri olumsuz mastar kalıbına uymaz." },
      { id: "d30q2", type: "error", topic: "Reported Speech", q: "[A] During the call, [B] the vendor told [C] that the pallets [D] would arrive by noon.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'told' arkasından kişi ('told us') ister; kişi yoksa 'said' kullanılır.", whyWrong: "A, C ve D doğrudur." },
      { id: "d30q3", type: "completion", topic: "Reported Speech", q: "The auditor asked whether the team ___ the quarterly count the previous day.", opts: ["completes", "had completed", "will complete", "has completed"], a: 1, whyCorrect: "'asked' (geçmiş) + 'the previous day' → Past Perfect ('had completed').", whyWrong: "Zaman kayması gereği Present/Future elenir." },
      { id: "d30q4", type: "completion", topic: "Reported Speech", q: "The contractor denied ___ the sensor cable during installation.", opts: ["to damage", "damaging", "damage", "damaged"], a: 1, whyCorrect: "'deny' fiili doğrudan V-ing alır → damaging.", whyWrong: "'deny to V1' yanlıştır." },
      { id: "d30q5", type: "completion", topic: "Reported Speech", q: "Our lawyer advised ___ the SLA penalty clause before signing.", opts: ["us review", "us to review", "to us review", "that we reviewed"], a: 1, whyCorrect: "'advise + kişi + to V1' → 'us to review'.", whyWrong: "'advise + kişi' mutlaka 'to' ister." },
      { id: "d30q6", type: "error", topic: "Reported Speech", q: "[A] My colleague asked [B] me what time [C] would the meeting [D] start on Tuesday.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Dolaylı soruda düz sıralama gerekir → 'the meeting would'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d30q7", type: "completion", topic: "Reported Speech", q: "The manager reminded everyone ___ their ID badges at the main gate.", opts: ["carrying", "to carry", "carry", "carried"], a: 1, whyCorrect: "'remind + kişi + to V1' → to carry.", whyWrong: "Diğerleri 'remind' yapısına uymaz." },
      { id: "d30q8", type: "completion", topic: "Reported Speech", q: "The driver claimed that he ___ stuck behind an accident for ninety minutes.", opts: ["is", "had been", "will be", "has"], a: 1, whyCorrect: "'claimed' geçmiş aktarım → 'had been'.", whyWrong: "Geçmiş aktarımda zaman geri kayar." }
    ],
    vocab: [
      { word: "contend", tr: "ileri sürmek / iddia etmek", upgrade: "say → contend", ex: "Critics contend that rapid automation reduces entry-level roles." },
      { word: "reiterate", tr: "yeniden vurgulamak / tekrarlamak", upgrade: "say again → reiterate", ex: "The director reiterated the importance of zero defects." },
      { word: "assure", tr: "teminat vermek / güvence vermek", upgrade: "promise → assure", ex: "The carrier assured us that the cargo would arrive safely." },
      { word: "allege", tr: "kanıtlanmadan iddia etmek", upgrade: "claim → allege", ex: "The report alleged that two subcontractors missed rest breaks." },
      { word: "concede", tr: "haklılığını kabul etmek", upgrade: "admit → concede", ex: "Even skeptics conceded that hybrid work boosted morale." }
    ],
    reading: {
      title: "Clear Accountability in Meeting Minutes",
      text: "Many corporate meetings end with enthusiastic discussion yet produce zero follow-up because nobody documents who agreed to do what. Productivity experts advise teams to distribute concise meeting minutes within two hours of any call. Instead of writing vague notes like 'shipping was discussed,' effective minutes use precise reporting verbs: 'Logistics committed to auditing carrier tariffs by Friday' and 'Finance agreed to release the Q2 budget.'",
      questions: [
        { id: "d30r1", q: "Why do many meetings fail to produce follow-up?", opts: ["Meetings are too short", "Nobody documents who agreed to do what", "Rooms lack whiteboards", "Staff dislike coffee"], a: 1, evidence: "Many corporate meetings end with enthusiastic discussion yet produce zero follow-up because nobody documents who agreed to do what.", why: "Kimin neyi yapmayı kabul ettiği belgelenmediği için takip aksar." },
        { id: "d30r2", q: "Within how many hours should meeting minutes be distributed?", opts: ["Two hours", "Twenty-four hours", "One week", "One month"], a: 0, evidence: "Productivity experts advise teams to distribute concise meeting minutes within two hours of any call.", why: "Toplantıdan sonraki 2 saat içinde özet paylaşılması öneriliyor." }
      ]
    },
    listening: {
      title: "Post-Meeting Summary",
      script: "Just to recap what the supplier told us on the call: they assured us that the new pallets would leave Izmir by 6:00 PM today, and they agreed to waive the rush fee. They also reminded us to send the updated warehouse contact number.",
      questions: [
        { id: "d30l1", q: "What fee did the supplier agree to waive?", opts: ["Customs duty", "The rush fee", "Annual membership", "Fuel tax"], a: 1, why: "'agreed to waive the rush fee' deniyor." },
        { id: "d30l2", q: "What did the supplier remind the team to send?", opts: ["Payment receipt", "The updated warehouse contact number", "Pallet photos", "Driver license"], a: 1, why: "'the updated warehouse contact number' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Toplantı Özeti (Meeting Minutes)",
      prompt: "Write a 50–75 word post-meeting email to your team summarizing two commitments made by your carrier during today's call using reporting verbs (assured, agreed, reminded).",
      modelAnswer: "Hi Team,\n\nFollowing today's review call with our regional carrier, I wanted to share two key commitments. First, the operations lead assured us that all morning trucks will arrive before 8:30 AM starting Monday. Second, they agreed to send automated delay alerts whenever traffic exceeds thirty minutes. They also reminded us to finalize Friday lists by 4:00 PM.\n\nBest,\nDeniz",
      modelTr: "Merhaba Ekip, Bugünkü toplantıdan iki taahhüdü paylaşıyorum: Pazartesi'den itibaren tüm sabah araçlarının 08:30 öncesi geleceğini garanti ettiler ve 30 dakikayı aşan gecikmelerde otomatik bildirim göndermeyi kabul ettiler.",
      guidedSteps: ["1. Giriş: Following today's call, ...","2. assured us that / agreed to / reminded us to kullan.","3. Kısa kapanış."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Aldığın İyi Bir Tavsiye",
      prompt: "Talk about a useful piece of advice a mentor, manager, or family member once gave you.",
      modelAnswer: "A useful piece of advice my manager once gave me was: 'Always communicate bad news early and bring one possible solution.' Earlier in my career, I tried to fix delays quietly by myself. Now I inform stakeholders quickly, explain the facts clearly, and offer a practical backup plan. That habit has built tremendous trust."
    }
  },

  31: {
    day: 31, week: 5, title: "Writing Part 1 Masterclass (5 dk / 50–75 Kelime Yüksek Puan Formülü)", category: "Writing Strategy",
    lesson: {
      formula: "1) Selam (Dear X,) → 2) Amaç (I am writing to...) → 3) Detay/Sebep (2 cümle) → 4) Net Talep (Could you please...) → 5) Kapanış",
      rules: [
        "5 dakika çok kısadır: İlk 30 saniyede 3 maddeyi planla, 3.5 dk yaz, son 1 dk kelime sayısı ve gramer kontrolü yap.",
        "Hedef bant: TAM 55–72 kelime. 50'nin altı eksik, 85+ gereksiz uzatma sayılır.",
        "Kısaltma ('don't, can't') kullanma; en az 1 resmî kalıp ('Regarding..., Could you please..., I look forward to hearing from you') ekle.",
        "Yazmakta tıkanırsan basit 4 cümle kur: Durum → Sebep ('because') → Çözüm → Teşekkür."
      ],
      traps: [
        "Selam ve kapanışı unutup tek paragraf blok yazmak.",
        "Sorudaki 2 görevden birini (ör. hem özür hem yeni tarih önerisi) atlamak."
      ],
      examples: [
        { ok: true, text: "Dear Manager, I am writing to inform you that two pallets arrived damaged due to wet packaging. Could you arrange a replacement by Friday? Best regards, Alex.", note: "Net, kısa, tam görev." },
        { ok: true, text: "I apologize for the inconvenience and look forward to resolving this promptly.", note: "Güçlü C1 kapanış." },
        { ok: false, text: "Hi, pallets broke yesterday pls send new ones asap thx.", fix: "Dear Team, Several pallets arrived damaged yesterday. Could you please dispatch replacements at your earliest convenience? Best regards." },
        { ok: false, text: "I write to tell you I can't come tomorrow.", fix: "I am writing to inform you that I will be unable to attend tomorrow's meeting." }
      ]
    },
    questions: [
      { id: "d31q1", type: "completion", topic: "Writing Strategy", q: "Which opening sentence is most appropriate for a formal iTEP Part 1 email?", opts: ["Hey guys, quick thing...", "I am writing to inform you regarding our recent order.", "Listen, we have a problem.", "What's up manager?"], a: 1, whyCorrect: "Resmî, net ve profesyonel açılış → 'I am writing to inform you regarding...'", whyWrong: "Diğer şıklar fazla gündelik/kabadır." },
      { id: "d31q2", type: "completion", topic: "Writing Strategy", q: "What is the official target word count range for iTEP Writing Part 1?", opts: ["20–30 words", "50–75 words", "175–225 words", "300–400 words"], a: 1, whyCorrect: "iTEP Part 1 (5 dk) resmi hedefi 50–75 kelimedir.", whyWrong: "175–225 kelime Part 2 (Opinion Essay) içindir." },
      { id: "d31q3", type: "error", topic: "Writing Strategy", q: "[A] I look forward [B] to hear [C] from you [D] at your earliest convenience.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'look forward to + V-ing' → 'to hearing'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d31q4", type: "completion", topic: "Writing Strategy", q: "___ you please confirm whether the replacement shipment will depart tomorrow?", opts: ["Should", "Could", "Must", "Have"], a: 1, whyCorrect: "Kibar ve profesyonel iş talebi: 'Could you please + V1?'", whyWrong: "'Must' kaba emir tonu verir." },
      { id: "d31q5", type: "completion", topic: "Writing Strategy", q: "Which closing avoids informal contractions in an iTEP Part 1 note?", opts: ["I can't wait to see ya.", "Please let me know if this schedule is convenient for you.", "Don't forget to reply!", "I'm gonna check later."], a: 1, whyCorrect: "Kısaltmasız ve tam resmî kapanış.", whyWrong: "Diğerleri 'can't, ya, don't, gonna' gibi gündelik ifadeler içerir." },
      { id: "d31q6", type: "error", topic: "Writing Strategy", q: "[A] Thank you [B] for your [C] prompt respond [D] to this urgent matter.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Sıfat ('prompt') sonrası isim gerekir → 'response' ('respond' fiildir).", whyWrong: "A, B ve D doğrudur." },
      { id: "d31q7", type: "completion", topic: "Writing Strategy", q: "We sincerely apologize ___ any disruption this brief delay may cause.", opts: ["about", "for", "with", "to"], a: 1, whyCorrect: "'apologize for + durum' (kişiye ise 'apologize to + kişi').", whyWrong: "'apologize about' resmî yazılımda elenir." },
      { id: "d31q8", type: "completion", topic: "Writing Strategy", q: "If you have 1 minute left in Part 1, what is the highest-value action?", opts: ["Add 60 extra words", "Delete your greeting", "Check word count, verb tenses, and spelling", "Rewrite from scratch"], a: 2, whyCorrect: "Son 1 dakikada kelime sayısı + fiil/imla kontrolü en fazla puanı kurtarır.", whyWrong: "Sıfırdan yazmak süreyi bitirir." }
    ],
    vocab: [
      { word: "promptly", tr: "ivedilikle / gecikmeden", upgrade: "fast → promptly", ex: "We will dispatch the replacement promptly tomorrow morning." },
      { word: "inconvenience", tr: "aksaklık / rahatsızlık", upgrade: "trouble → inconvenience", ex: "We apologize for any inconvenience caused by the rescheduling." },
      { word: "convenient", tr: "uygun / elverişli", upgrade: "good time → convenient", ex: "Please let me know if Thursday at 10:00 AM is convenient." },
      { word: "inquire", tr: "bilgi istemek / sormak", upgrade: "ask → inquire", ex: "I am writing to inquire about your 2027 annual rates." },
      { word: "appreciate", tr: "takdir etmek / minnettar olmak", upgrade: "thanks for → appreciate", ex: "I would greatly appreciate your confirmation by 4:00 PM." }
    ],
    reading: {
      title: "What iTEP Writing Graders Actually Score",
      text: "Certified iTEP graders evaluate Part 1 responses across four concise criteria: task completion, clarity of organization, grammatical accuracy, and appropriate register. Many strong test-takers lose points not because their English is weak, but because they ignore one half of a two-part prompt or exceed the word limit drastically. A clean, polite 65-word note that answers every aspect of the prompt effortlessly outscores a messy 120-word paragraph.",
      questions: [
        { id: "d31r1", q: "Why do many capable candidates lose points on Part 1?", opts: ["Writing too neatly", "Ignoring half of a two-part prompt or exceeding limits drastically", "Using polite greetings", "Writing 65 words"], a: 1, evidence: "Many strong test-takers lose points not because their English is weak, but because they ignore one half of a two-part prompt or exceed the word limit drastically.", why: "İki parçalı sorunun yarısını atlamak veya sınırı aşırı geçmek puan kaybettirir." },
        { id: "d31r2", q: "What kind of Part 1 note scores highest?", opts: ["A messy 120-word paragraph", "A clean, polite 65-word note answering every aspect", "A 15-word text message", "A casual slang note"], a: 1, evidence: "A clean, polite 65-word note that answers every aspect of the prompt effortlessly outscores a messy 120-word paragraph.", why: "65 kelimelik, temiz ve tüm noktaları yanıtlayan not en yüksek puanı alır." }
      ]
    },
    listening: {
      title: "Part 1 Timing Strategy",
      script: "For iTEP Writing Part 1, never stare at a blank screen for two minutes. Spend thirty seconds noting who you are writing to and the two facts you must include. Write four clean sentences totaling around sixty words, then use your final minute to check articles and verb endings.",
      questions: [
        { id: "d31l1", q: "How much time should you spend planning Part 1?", opts: ["2 minutes", "30 seconds", "4 minutes", "Zero seconds"], a: 1, why: "'Spend thirty seconds' deniyor." },
        { id: "d31l2", q: "What should you check during the final minute?", opts: ["Font colors", "Articles and verb endings", "Speaking speed", "Listening volume"], a: 1, why: "'check articles and verb endings' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1 Masterclass Pratiği (5 dk • 50–75 kelime)",
      prompt: "You booked a hotel room in Izmir for Tuesday night, but your flight was moved to an earlier hour. Write a polite email (50–75 words) asking about early check-in and luggage storage.",
      modelAnswer: "Dear Front Desk Team,\n\nI have a confirmed reservation at your Izmir hotel for Tuesday night under the name Deniz. However, my flight was moved to an earlier hour, so I will arrive around 9:30 AM. Could you please let me know whether early check-in is available? If not, may I leave my luggage securely at reception until afternoon?\n\nBest regards,\nDeniz",
      modelTr: "Sayın Resepsiyon Ekibi, Salı gecesi için İzmir otelinizde rezervasyonum var ancak uçuşum erkene alındı. Saat 09:30 civarında erken giriş mümkün mü, değilse bagajımı bırakabilir miyim?",
      guidedSteps: ["1. Rezervasyon: I have a reservation for ...","2. Değişiklik: However, my flight was moved ...","3. İki soru: early check-in + luggage storage."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Kısa İş İletişimi",
      prompt: "When you need urgent help from a colleague, do you prefer sending a short email or calling them? Why?",
      modelAnswer: "When I need urgent help from a colleague, I always prefer calling them instead of sending an email. Emails are great for documentation, but they can sit unread for hours when someone is busy. A quick two-minute phone call solves the issue immediately, avoids misunderstandings, and then I send a short summary message afterward."
    }
  },

  32: {
    day: 32, week: 5, title: "Writing Part 2 Masterclass (20 dk / 175–225 Kelime C1 Essay Mimarisi)", category: "Writing Strategy",
    lesson: {
      formula: "Paragraf 1: Giriş + Tez (40k) | Paragraf 2: Sebep 1 + Örnek (65k) | Paragraf 3: Sebep 2 / Karşıt Görüş (65k) | Paragraf 4: Sonuç (30k)",
      rules: [
        "20 dk dağılımı: 2 dk planla (2 sebep + 2 somut örnek seç) → 15 dk yaz (hedef ~200 kelime) → 3 dk X-Ray hata kontrolü.",
        "Her gövde paragrafında mutlaka 1 SOMUT örnek ver (lojistik, ekonomi, şehir hayatı gibi bildiğin alandan).",
        "C1 puanı için 1 zıtlık ('While some argue that...'), 1 sonuç ('Consequently, ...') ve mümkünse 1 devrik yapı ('Not only does...') ekle.",
        "Basit kelimelerden kaçın: very→significantly, good→beneficial, bad→detrimental, big→substantial."
      ],
      traps: [
        "175 kelimenin altında kalmak veya 300+ kelimeye uzatıp kontrol edemeden süreyi bitirmek.",
        "Tek dev paragraf yazmak (mutlaka 4 temiz paragrafa böl!)."
      ],
      examples: [
        { ok: true, text: "While some contend that remote work weakens teamwork, I firmly believe hybrid schedules maximize both focus and collaboration.", note: "Güçlü C1 tez cümlesi." },
        { ok: true, text: "For instance, eliminating daily two-hour commutes allows staff to devote more energy to strategic planning.", note: "Somut örnek cümlesi." },
        { ok: false, text: "I think hybrid work is very good because traffic is very bad and people like staying home.", fix: "Hybrid work is highly beneficial because it mitigates commuting fatigue while preserving in-person collaboration." },
        { ok: false, text: "In conclusion, I am agree with this topic.", fix: "In conclusion, weighing both productivity and employee well-being, hybrid work represents the most sustainable model." }
      ]
    },
    questions: [
      { id: "d32q1", type: "completion", topic: "Writing Strategy", q: "What is the official target word range for iTEP Writing Part 2 (20 minutes)?", opts: ["50–75 words", "100–120 words", "175–225 words", "400–500 words"], a: 2, whyCorrect: "iTEP Part 2 resmi hedef aralığı 175–225 kelimedir.", whyWrong: "Diğer aralıklar yanlış bölümlere aittir." },
      { id: "d32q2", type: "completion", topic: "Writing Strategy", q: "Which phrase best introduces a balanced C1 thesis statement?", opts: ["I am agree very much.", "While some argue that X, I firmly believe that Y for two primary reasons.", "This essay is about stuff.", "Yes, I like this idea a lot."], a: 1, whyCorrect: "'While some argue..., I firmly believe...' karşıt görüşü kabul edip net tez kurar (C1).", whyWrong: "Diğerleri B1 altı veya hatalıdır." },
      { id: "d32q3", type: "error", topic: "Writing Strategy", q: "[A] In conclusion, [B] I am strongly agree [C] that companies should [D] invest in green logistics.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'agree' fiildir, 'am' almaz → 'I strongly agree'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d32q4", type: "completion", topic: "Writing Strategy", q: "Which C1 replacement best upgrades the weak phrase 'very big problem'?", opts: ["very huge thing", "substantial challenge", "super bad stuff", "really big issue"], a: 1, whyCorrect: "'substantial challenge' akademik ve kurumsal C1 ifadesidir.", whyWrong: "Diğerleri 'very/super/really/stuff' gibi zayıf kelimeler içerir." },
      { id: "d32q5", type: "completion", topic: "Writing Strategy", q: "To introduce a concrete workplace example in Body Paragraph 1, which connector fits best?", opts: ["For instance,", "Despite,", "However,", "Unless,"], a: 0, whyCorrect: "'For instance,' (= For example,) örnek başlatır.", whyWrong: "Diğerleri zıtlık veya koşul bağlacıdır." },
      { id: "d32q6", type: "error", topic: "Writing Strategy", q: "[A] On the other hand, [B] although automation saves money, [C] but it requires [D] upfront capital.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'Although' ve 'but' aynı cümlede birlikte kullanılmaz! 'but' silinmelidir.", whyWrong: "A, B ve D doğrudur." },
      { id: "d32q7", type: "completion", topic: "Writing Strategy", q: "How many clear paragraphs are ideal for a 200-word iTEP Part 2 essay?", opts: ["1 long block", "3 to 4 structured paragraphs", "10 one-line paragraphs", "Bullet points only"], a: 1, whyCorrect: "Giriş + 2 kısa Gövde + Sonuç (3–4 paragraf) en yüksek organizasyon puanını alır.", whyWrong: "Tek blok veya madde işareti essay formatını bozar." },
      { id: "d32q8", type: "completion", topic: "Writing Strategy", q: "Which sentence effectively wraps up an Opinion Essay?", opts: ["That's all I have to say.", "In conclusion, balancing cost and reliability makes hybrid logistics the smartest long-term strategy.", "I hope you liked my essay.", "Bye."], a: 1, whyCorrect: "İki ana fikri özetleyip tezi yeni kelimelerle pekiştiren güçlü sonuç.", whyWrong: "Diğerleri gayriresmîdir." }
    ],
    vocab: [
      { word: "detrimental", tr: "zarar verici / olumsuz", upgrade: "very bad → detrimental", ex: "Chronic sleep loss is detrimental to executive decision-making." },
      { word: "beneficial", tr: "faydalı / yararlı", upgrade: "very good → beneficial", ex: "Structured daily practice is far more beneficial than cramming." },
      { word: "nevertheless", tr: "bununla birlikte / yine de", upgrade: "but still → nevertheless", ex: "Upfront costs are high; nevertheless, solar roofs pay back quickly." },
      { word: "paramount", tr: "en temel / hayati", upgrade: "number one → paramount", ex: "Data privacy is paramount in corporate environments." },
      { word: "multifaceted", tr: "çok yönlü", upgrade: "complex → multifaceted", ex: "Urban traffic is a multifaceted issue requiring rail and transit reform." }
    ],
    reading: {
      title: "Anatomy of a Band 5.5+ iTEP Essay",
      text: "Scoring above Band 5.0 on iTEP Writing Part 2 does not require obscure vocabulary or philosophical genius. Graders reward logical progression: every paragraph must clearly serve the thesis. High-scoring essays introduce a nuanced stance in the opening paragraph, support each claim with a specific real-world example, and vary sentence length by combining crisp 12-word statements with complex subordinate clauses.",
      questions: [
        { id: "d32r1", q: "What do iTEP graders primarily reward in Part 2 essays?", opts: ["Obscure dictionary words", "Logical progression and specific real-world examples", "Writing 500 words", "Using informal slang"], a: 1, evidence: "Graders reward logical progression: every paragraph must clearly serve the thesis. High-scoring essays introduce a nuanced stance in the opening paragraph, support each claim with a specific real-world example, and vary sentence length by combining crisp 12-word statements with complex subordinate clauses.", why: "Mantıklı akış, somut gerçek hayat örnekleri ve cümle uzunluğu çeşitliliği ödüllendirilir." },
        { id: "d32r2", q: "How should high-scoring candidates vary sentence length?", opts: ["Write only 5-word sentences", "Combine crisp 12-word statements with complex subordinate clauses", "Use zero commas", "Write one 200-word sentence"], a: 1, evidence: "vary sentence length by combining crisp 12-word statements with complex subordinate clauses.", why: "Kısa net cümlelerle karmaşık yan cümlelerin dengelenmesi öneriliyor." }
      ]
    },
    listening: {
      title: "The 2-15-3 Essay Blueprint",
      script: "When your 20-minute iTEP essay timer starts, follow the 2-15-3 rule. Spend two minutes writing two reasons and two concrete examples on your scratchpad. Spend fifteen minutes drafting four balanced paragraphs targeting two hundred words. Finally, reserve three full minutes to hunt for 'although/but' doubles, missing '-s' endings, and weak words like 'very good'.",
      questions: [
        { id: "d32l1", q: "What does the '3' in the 2-15-3 rule stand for?", opts: ["3 pages", "3 minutes of proofreading for grammar and weak words", "3 essays", "3 examples"], a: 1, why: "Son 3 dakikanın hata ve zayıf kelime kontrolüne ayrılması gerektiği belirtiliyor." },
        { id: "d32l2", q: "What word count should you target during the 15-minute draft?", opts: ["100 words", "200 words", "350 words", "60 words"], a: 1, why: "'targeting two hundred words' deniyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2 Masterclass Pratiği (20 dk • 175–225 kelime)",
      prompt: "Some people believe that investing in personal skills and certifications yields higher returns than saving money in traditional financial assets. To what extent do you agree or disagree? (175–225 words)",
      modelAnswer: "Financial advisors traditionally encourage saving money in bank deposits, bonds, or stocks to build long-term security. However, others argue that investing in personal skills, languages, and professional certifications delivers even higher returns. I strongly agree that skill investment produces remarkable long-term value, especially during early and mid-career years.\n\nFirst, personal skills directly increase earning power throughout your entire working life. Unlike physical assets that can lose market value or suffer inflation, capabilities such as strong English communication, data analytics, or leadership permanently stay with you. For instance, earning a key certification or reaching advanced fluency can open doors to promotions and international roles that multiply annual income far beyond standard bank interest.\n\nSecond, building practical skills protects career stability in fast-changing economies. Industries evolve rapidly due to automation and artificial intelligence; professionals who keep learning adapt easily and remain in high demand even during recessions.\n\nOf course, prudent families should still save money in traditional financial assets for emergencies and retirement. Skills generate income, while financial investments preserve and grow that surplus over time.\n\nIn conclusion, saving wisely matters, yet upgrading your own abilities often offers the highest return on investment and lifelong freedom.",
      modelTr: "Geleneksel finansal yatırımlar önemlidir ancak kişisel becerilere, dile ve sertifikalara yatırım yapmak çoğu zaman çok daha yüksek getiri sağlar. Beceriler enflasyondan etkilenmez, kazanç gücünü kalıcı olarak artırır ve kariyer güvencesi sunar.",
      guidedSteps: ["1. Giriş: I strongly agree that skill investment ...","2. Kazanç Gücü: First, personal skills directly increase ...","3. Kariyer Güvencesi: Second, building practical skills ...","4. Denge & Sonuç: Of course, ... In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Fikrini 4 Adımda Savun",
      prompt: "Should universities focus more on practical industry tools like ERP and AI, or stick to theoretical foundations? Give reasons and an example.",
      modelAnswer: "Universities should balance theoretical foundations with practical industry tools. Theory teaches students how to think critically and understand deep concepts that never go out of date. At the same time, knowing real software like spreadsheets, ERP systems, and AI workflows helps graduates contribute quickly on their very first day at work."
    }
  },

  33: {
    day: 33, week: 5, title: "Speaking Part 1 & 2 Masterclass (PREP Yöntemi: Point-Reason-Example-Point)", category: "Speaking Strategy",
    lesson: {
      formula: "P (Fikrim) → R (Sebep: First, because...) → E (Somut Örnek: For example, ...) → P (Kısa Kapanış: That is why...)",
      rules: [
        "Part 1: 30 sn hazırlık + 45 sn konuşma. Part 2: 45 sn hazırlık + 60 sn konuşma.",
        "Hazırlıkta tam cümle yazmaya kalkma! Sadece 3 kelime yaz: Fikir | Sebep | Örnek.",
        "Süre bitmeden 15 sn önce susma: 'To sum up, for these two reasons...' diyerek akıcı kapat.",
        "Düşünürken 'ııı/eee' yerine doğal doldurucular kullan: 'That is an interesting question.', 'From my experience in logistics...'"
      ],
      traps: [
        "İlk 10 saniyede çok hızlı konuşup kalan 35 saniyede sessiz kalmak.",
        "Part 2'de iki taraftan birini seçmeden kararsız kalmak (net bir taraf seç, karşıt görüşe tek cümle değin)."
      ],
      examples: [
        { ok: true, text: "Point: I strongly prefer hybrid work. Reason: It cuts commuting stress. Example: Working from home twice a week helps me finish complex SAP reports faster.", note: "Kusursuz 45 sn PREP iskeleti." },
        { ok: true, text: "While office days are vital for teamwork, remote days protect deep focus.", note: "Part 2 denge cümlesi." },
        { ok: false, text: "Uhhh... yes I like hybrid. It is good. That's it.", fix: "In my opinion, hybrid work is ideal because it balances focus and team collaboration..." },
        { ok: false, text: "Both sides are good, I don't know which one.", fix: "Although both options have merits, I firmly lean toward..." }
      ]
    },
    questions: [
      { id: "d33q1", type: "completion", topic: "Speaking Strategy", q: "In the PREP speaking framework, what does the 'E' stand for?", opts: ["Essay", "Example", "Ending", "Emotion"], a: 1, whyCorrect: "PREP = Point, Reason, Example, Point.", whyWrong: "Somut örnek ('For example...') akıcılığı ve puanı hızla yükseltir." },
      { id: "d33q2", type: "completion", topic: "Speaking Strategy", q: "How much preparation and speaking time do you get in iTEP Speaking Part 1?", opts: ["15s prep / 30s speak", "30s prep / 45s speak", "60s prep / 120s speak", "0s prep / 60s speak"], a: 1, whyCorrect: "Part 1: 30 saniye hazırlık, 45 saniye konuşma.", whyWrong: "45s/60s Part 2 içindir." },
      { id: "d33q3", type: "completion", topic: "Speaking Strategy", q: "What is the smartest way to use the 30-second preparation timer?", opts: ["Write a 100-word full script", "Jot down 3 short keywords (Point, Reason, Example)", "Stay silent and memorize nothing", "Check grammar rules"], a: 1, whyCorrect: "30 saniyede tam metin yazılmaz; 3 anahtar kelime akışı kilitler.", whyWrong: "Tam metin yazmaya çalışmak yarım bırakmaya yol açar." },
      { id: "d33q4", type: "completion", topic: "Speaking Strategy", q: "Which phrase buys natural thinking time without awkward 'uhh' pauses?", opts: ["Wait a second...", "From my professional perspective, ...", "I forgot English...", "Silence"], a: 1, whyCorrect: "'From my professional perspective...' doğal ve C1 düzeyinde bir geçiş sağlar.", whyWrong: "Diğerleri akıcılık puanını düşürür." },
      { id: "d33q5", type: "completion", topic: "Speaking Strategy", q: "In Speaking Part 2 (two opposing views), what should you do?", opts: ["Say you have no opinion", "Take a clear stance, acknowledge the other side briefly, and support yours", "Read the prompt aloud for 60 seconds", "Talk about a completely different topic"], a: 1, whyCorrect: "Net taraf seçip karşı görüşe kısa değinmek C1 tartışma becerisini gösterir.", whyWrong: "Kararsız kalmak argüman puanını düşürür." },
      { id: "d33q6", type: "error", topic: "Speaking Strategy", q: "[A] For summarize, [B] regular swimming [C] improves both stamina [D] and mental clarity.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'To summarize' veya 'In summary' kullanılır ('For summarize' yanlıştır).", whyWrong: "B, C ve D doğrudur." },
      { id: "d33q7", type: "completion", topic: "Speaking Strategy", q: "If you make a small grammar slip while speaking on iTEP, what should you do?", opts: ["Stop completely and restart from sentence 1", "Quickly self-correct smoothly or keep flowing naturally", "Apologize three times", "End the recording early"], a: 1, whyCorrect: "Akıcılığı bozmadan doğal devam etmek veya hızlıca düzeltip yürümek en yüksek puanı getirir.", whyWrong: "Durup başa dönmek zamanı tüketir." },
      { id: "d33q8", type: "completion", topic: "Speaking Strategy", q: "Which transition smoothly introduces your second reason in a 60-second answer?", opts: ["In addition to that, ...", "Wait, another thing is...", "And and...", "End."], a: 0, whyCorrect: "'In addition to that / Furthermore / On top of that' güçlü sözlü geçişlerdir.", whyWrong: "Diğerleri zayıftır." }
    ],
    vocab: [
      { word: "perspective", tr: "bakış açısı", upgrade: "view → perspective", ex: "From a logistics perspective, reliability outweighs rock-bottom cost." },
      { word: "compelling", tr: "ikna edici / çarpıcı", upgrade: "strong → compelling", ex: "There is a compelling case for expanding rail freight." },
      { word: "drawback", tr: "dezavantaj / eksi yön", upgrade: "bad side → drawback", ex: "The main drawback of EVs for apartment residents is charging access." },
      { word: "outweigh", tr: "ağır basmak / üstün gelmek", upgrade: "be bigger than → outweigh", ex: "The long-term benefits clearly outweigh the initial effort." },
      { word: "articulate", tr: "açık ve etkili ifade etmek", upgrade: "say clearly → articulate", ex: "Using PREP helps you articulate complex ideas under time pressure." }
    ],
    reading: {
      title: "Why Structure Beats Speed in Oral Exams",
      text: "Many non-native speakers assume that talking faster creates an impression of fluency. In reality, speech evaluators consistently penalize rushed delivery because rapid speech blurs pronunciation and increases filler words. A steady, measured pace organized around a clear framework—stating a point, explaining why, and illustrating it with a personal example—sounds far more authoritative and earns higher fluency scores.",
      questions: [
        { id: "d33r1", q: "Why do evaluators penalize rushed delivery?", opts: ["It finishes too late", "It blurs pronunciation and increases filler words", "It uses too many examples", "It is too quiet"], a: 1, evidence: "In reality, speech evaluators consistently penalize rushed delivery because rapid speech blurs pronunciation and increases filler words.", why: "Hızlı konuşma telaffuzu bozar ve dolgu sesleri artırır." },
        { id: "d33r2", q: "What sounds more authoritative to speech evaluators?", opts: ["Memorized textbook definitions", "A steady, measured pace with a clear point-reason-example structure", "Whispering", "Repeating the question"], a: 1, evidence: "A steady, measured pace organized around a clear framework—stating a point, explaining why, and illustrating it with a personal example—sounds far more authoritative and earns higher fluency scores.", why: "Dengeli tempo ve açık yapı daha otoriter duyulur." }
      ]
    },
    listening: {
      title: "Model 45-Second PREP Answer",
      script: "In my opinion, taking several short trips during the year is much better than one long vacation. First, short getaways reset your energy every couple of months before burnout builds up. For example, a quick two-day trip to Izmir or Cappadocia on a Tuesday and Wednesday costs far less and avoids crowds. For these reasons, I definitely prefer frequent short breaks.",
      questions: [
        { id: "d33l1", q: "What is the speaker's main reason for preferring short trips?", opts: ["They are required by law", "They reset energy before burnout builds up", "Hotels forbid long stays", "Flights only run on Tuesdays"], a: 1, why: "'reset your energy every couple of months before burnout builds up' deniyor." },
        { id: "d33l2", q: "Which two destinations are given as concrete examples?", opts: ["London and Paris", "Izmir and Cappadocia", "Trabzon and Kars", "Bolu and Duzce"], a: 1, why: "'Izmir or Cappadocia' örnek olarak veriliyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Sunum Hazırlık Notu",
      prompt: "Write a 50–75 word email to a teammate outlining the 3 main points you will cover in tomorrow's 5-minute logistics update.",
      modelAnswer: "Hi Team,\n\nFor tomorrow's five-minute logistics update, I will cover three main points. First, I will share this week's on-time delivery rate and highlight our strongest routes. Second, I will briefly review the recurring afternoon gate bottleneck and our new loading slot plan. Finally, I will outline next month's training dates. Please bring any questions to the meeting.\n\nBest,\nDeniz",
      modelTr: "Merhaba Ekip, Yarınki 5 dakikalık lojistik güncellemesinde 3 ana başlığa değineceğim: haftalık zamanında teslimat oranı, kapı darboğazı planı ve gelecek ayın eğitim tarihleri.",
      guidedSteps: ["1. Giriş: For tomorrow's update, I will cover three points.","2. Sıralama: First, ... Second, ... Finally, ...","3. Kapanış: Please bring any questions."]
    },
    speaking: {
      part: 2,
      title: "Part 2 PREP Pratiği (45 sn hazırlık • 60 sn konuşma)",
      prompt: "Some people prefer living in quiet green suburbs outside the city center, while others prefer living right in downtown Istanbul. Which do you prefer and why? Use PREP.",
      modelAnswer: "I definitely prefer living in a quiet green suburb outside the busy city center. First, fresh air, parks, and calmer streets make a huge difference for my health and sleep quality. For example, going for an evening walk feels peaceful instead of crowded and noisy. Second, suburban homes are usually more spacious for the same budget. Therefore, living near nature suits me much better."
    }
  },

  34: {
    day: 34, week: 5, title: "Reading Stratejisi (Inference, Vocabulary-in-Context & 'NOT mentioned' Tuzakları)", category: "Reading Strategy",
    lesson: {
      formula: "1) 30 sn Skim (İlk cümleler) → 2) Soruda Anahtar Kelime Seç → 3) Metinde Tara (Scan) → 4) Aşırı Şıkları ('always, never, only') Ele",
      rules: [
        "Inference (Çıkarım) sorusunda metinde doğrudan yazmayan ama mantıken %100 kesin çıkan sonucu seç; aşırı yorum ekleme.",
        "'NOT mentioned / EXCEPT' sorularında metinde geçen 3 şıkkı tek tek bulup çiz; kalan tek şık cevaptır.",
        "Vocabulary-in-Context: Bilmediğin kelimeyi hemen önceki/sonraki cümledeki ipucundan (zıtlık 'however', tanım '— ... —') çöz.",
        "'Always, never, all, completely, impossible' gibi aşırı kesin şıklar iTEP Reading'de %85 çeldiricidir."
      ],
      traps: [
        "Metinde hiç geçmeyen kendi genel kültür bilgini doğru sanıp işaretlemek (SADECE metne sadık kal!).",
        "Part 1'de 12 dakika harcayıp daha uzun olan Part 2'ye (6 soru) zaman bırakmamak."
      ],
      examples: [
        { ok: true, text: "Strateji: Part 1 (250 kelime / 4 soru) = 7 dk | Part 2 (450 kelime / 6 soru) = 13 dk.", note: "20 dakikalık ideal zaman dağılımı." },
        { ok: true, text: "Metin 'many firms' diyorsa, 'all firms' şıkkını anında ele!", note: "Aşırı genelleme tuzağı." },
        { ok: false, text: "Metni en baştan sözlük gibi kelime kelime Türkçeye çevirmek.", fix: "Önce ana fikri tara, sonra soru odaklı paragrafa dön." }
      ]
    },
    questions: [
      { id: "d34q1", type: "completion", topic: "Reading Strategy", q: "If a passage states 'most carriers experienced delays,' why is the answer choice 'all carriers stopped operating' wrong?", opts: ["It is too short", "It is an extreme overgeneralization", "It uses past tense", "It has no numbers"], a: 1, whyCorrect: "'most' → 'all' aşırı genellemedir; iTEP'in en sık kullandığı Reading çeldiricisidir.", whyWrong: "Kısalık veya zaman hatası değil, kapsam çarpıtmasıdır." },
      { id: "d34q2", type: "completion", topic: "Reading Strategy", q: "How should you split your 20 minutes between iTEP Reading Part 1 (4 Qs) and Part 2 (6 Qs)?", opts: ["15 min Part 1 / 5 min Part 2", "7 min Part 1 / 13 min Part 2", "10 min each", "Skip Part 1"], a: 1, whyCorrect: "Part 2 (~450 kelime, 6 soru) daha yoğun olduğu için ~13 dakika ayırmak idealdir.", whyWrong: "Part 1'de fazla oyalanmak Part 2'de zaman bitirir." },
      { id: "d34q3", type: "completion", topic: "Reading Strategy", q: "When answering a Vocabulary-in-Context question, what is the best method?", opts: ["Pick the longest synonym", "Read the sentence before and after for contrast or definition clues", "Always pick choice B", "Ignore the passage"], a: 1, whyCorrect: "Bağlam (önceki/sonraki cümle) kelimenin metindeki tam anlamını verir.", whyWrong: "Bir kelimenin sözlükteki ilk anlamı bağlama uymayabilir." },
      { id: "d34q4", type: "completion", topic: "Reading Strategy", q: "In an 'All of the following are mentioned EXCEPT' question, what should you do?", opts: ["Guess immediately", "Locate and eliminate the 3 choices that ARE in the text", "Read only the title", "Pick the most familiar fact"], a: 1, whyCorrect: "Metinde geçen 3 maddeyi eleyip geçmeyen 1 maddeyi bırakmak %100 kesinlik sağlar.", whyWrong: "Tahmin hata riskini artırır." },
      { id: "d34q5", type: "completion", topic: "Reading Strategy", q: "In an Inference question, a valid answer must be:", opts: ["Directly supported by logic in the passage without outside assumptions", "Based on your personal work experience", "An extreme prediction about 2050", "Word-for-word identical to sentence 1"], a: 0, whyCorrect: "Çıkarım sadece metindeki veriden zorunlu olarak çıkan sonuçtur.", whyWrong: "Dış bilgi eklemek yanlış şıkka götürür." },
      { id: "d34q6", type: "completion", topic: "Reading Strategy", q: "What does the dash phrase indicate in: 'Cullet—crushed recycled glass—melts at lower temperatures'?", opts: ["A contrast", "An inline definition of 'cullet'", "A future date", "An exception"], a: 1, whyCorrect: "İki uzun çizgi (— ... —) arasına genellikle teknik terimin tanımı konur.", whyWrong: "Zıtlık veya tarih değildir." },
      { id: "d34q7", type: "completion", topic: "Reading Strategy", q: "Which word signals that the author is about to introduce an opposing viewpoint?", opts: ["Furthermore", "Conversely", "Therefore", "Specifically"], a: 1, whyCorrect: "'Conversely' ('tersine') zıt görüş işaretidir.", whyWrong: "Diğerleri ekleme, sonuç veya örnekleme bildirir." },
      { id: "d34q8", type: "completion", topic: "Reading Strategy", q: "Where is the main idea of an academic paragraph most frequently located?", opts: ["In the first or last sentence", "Only in footnotes", "In the middle of a list", "Never stated"], a: 0, whyCorrect: "Topic sentence (ilk cümle) veya özet cümlesi (son cümle) ana fikri taşır.", whyWrong: "Orta kısımlar genelde detay/örnektir." }
    ],
    vocab: [
      { word: "infer", tr: "çıkarım yapmak", upgrade: "guess from clues → infer", ex: "Readers can infer that demand peaked during winter." },
      { word: "ambiguous", tr: "iki anlamlı / belirsiz", upgrade: "unclear → ambiguous", ex: "Avoid ambiguous wording in supplier contracts." },
      { word: "correlate", tr: "ilişkili olmak / korelasyon göstermek", upgrade: "connect → correlate", ex: "High fuel prices closely correlate with regional inflation." },
      { word: "refute", tr: "çürütmek", upgrade: "prove wrong → refute", ex: "New telemetry data refuted the claim of driver negligence." },
      { word: "empirical", tr: "deneysel / veriye dayalı", upgrade: "data-based → empirical", ex: "We base our investment choices on empirical evidence." }
    ],
    reading: {
      title: "Circular Economy in Glass Packaging",
      text: "Unlike many plastics that degrade in quality after two or three recycling loops, glass can be recycled endlessly without losing purity or strength. Using cullet—crushed recycled glass—in manufacturing furnaces lowers melting temperatures, which cuts energy consumption by roughly 25% and extends furnace lifespan. However, collection logistics remain the primary barrier: when broken glass is mixed with ceramics or household waste, sorting costs escalate sharply. Countries that implement deposit-return machines achieve recycling rates above 85%, proving that collection design matters as much as material chemistry.",
      questions: [
        { id: "d34r1", q: "What can be inferred about plastic recycling compared to glass?", opts: ["Plastic cannot be melted", "Plastic loses quality after repeated recycling loops", "Plastic lasts longer than glass", "Plastic requires deposit machines"], a: 1, evidence: "Unlike many plastics that degrade in quality after two or three recycling loops, glass can be recycled endlessly without losing purity or strength.", why: "'Unlike many plastics that degrade...' ifadesinden plastiğin kalite kaybettiği çıkarılır." },
        { id: "d34r2", q: "All of the following are mentioned as benefits of using cullet EXCEPT:", opts: ["Lower melting temperatures", "Roughly 25% lower energy use", "Extended furnace lifespan", "Zero transportation weight"], a: 3, evidence: "Using cullet—crushed recycled glass—in manufacturing furnaces lowers melting temperatures, which cuts energy consumption by roughly 25% and extends furnace lifespan.", why: "İlk üç fayda metinde doğrudan geçiyor; 'sıfır taşıma ağırlığı' geçmiyor." },
        { id: "d34r3", q: "What is identified as the main barrier to higher glass recycling?", opts: ["Material chemistry", "Collection logistics and contamination with ceramics/waste", "High furnace temperatures", "Consumer dislike of bottles"], a: 1, evidence: "However, collection logistics remain the primary barrier: when broken glass is mixed with ceramics or household waste, sorting costs escalate sharply.", why: "Toplama lojistiği ve seramik/evsel atık karışımı ana engeldir." }
      ]
    },
    listening: {
      title: "Deposit-Return Logistics",
      script: "Reverse logistics—collecting empty glass bottles from retail stores and returning them to factories—can cut packaging costs dramatically. The trick is using the exact same trucks that deliver full bottles in the morning to haul crushed cullet back in the afternoon.",
      questions: [
        { id: "d34l1", q: "What is 'reverse logistics' in this talk?", opts: ["Driving trucks backward", "Collecting empty bottles from stores and returning them to factories", "Canceling shipments", "Importing glass"], a: 1, why: "'collecting empty glass bottles from retail stores and returning them to factories' olarak tanımlanıyor." },
        { id: "d34l2", q: "How do companies optimize reverse logistics?", opts: ["By using separate empty vans", "By hauling cullet back in the afternoon on the same delivery trucks", "By hiring trains only", "By storing bottles forever"], a: 1, why: "Sabah dolu şişe götüren TIR'larla öğleden sonra kırık cam geri taşınır." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Depozito İade Sistemleri",
      prompt: "Should deposit-return recycling machines for glass and plastic bottles be mandatory in every supermarket, even if they increase operational costs for retailers? (175–225 words)",
      modelAnswer: "As plastic and packaging waste continues growing in major cities, many governments propose mandatory deposit-return recycling machines in every supermarket. Although these machines create extra setup expenses for retailers, I firmly believe they should be widely required because they dramatically boost recycling rates.\n\nFirst, financial incentives change everyday behavior far faster than public posters alone. When shoppers pay a small refundable deposit per bottle, returning clean containers to the nearest machine becomes an automatic habit rather than an inconvenient chore. Countries that introduced deposit systems routinely recycle over eighty percent of beverage bottles, compared with far lower rates under voluntary programs.\n\nSecond, collected glass and plastic stays cleaner and easier to reuse directly. Traditional street bins often mix food waste with recyclables, forcing factories to throw away usable material. Deposit machines sort items automatically, creating high-quality raw material for sustainable packaging.\n\nAdmittedly, small neighborhood stores have limited floor space and tight budgets. Governments can solve this fairly by mandating machines in large supermarkets while providing shared collection points or partial grants for smaller retailers.\n\nIn conclusion, short-term installation costs are outweighed by cleaner cities and less wasted material. Well-organized deposit-return systems represent a practical step toward a circular economy.",
      modelTr: "Süpermarketlerde zorunlu depozito iade makineleri ilk etapta maliyet getirse de geri dönüşüm oranlarını dramatik şekilde artırır. Maddi teşvik tüketici alışkanlığını değiştirir ve ayrıştırılmış temiz hammadde sağlar.",
      guidedSteps: ["1. Giriş: Although these machines create expenses, I believe ...","2. Davranış Değişikliği: First, financial incentives ...","3. Temiz Hammadde: Second, collected material stays ...","4. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Çevre ve Geri Dönüşüm",
      prompt: "What is the most practical way to encourage people in big cities to recycle more consistently?",
      modelAnswer: "The most practical way to encourage consistent recycling in big cities is making it convenient and rewarding. If recycling bins are clearly labeled on every block and supermarkets offer small deposit refunds or transit points for returned bottles, people will naturally participate every day without feeling burdened."
    }
  },

  35: {
    day: 35, week: 5, isBossFight: true, title: "5. Hafta Kriz Simülasyonu (Boss Fight 5) & Listening Not Alma Kampı", category: "Week 5 Review",
    bossScenario: {
      title: "KRİZ SENARYOSU: Uluslararası Müşteri Denetimi (ISO & Tedarik Zinciri Audit)",
      brief: "Avrupalı büyük bir müşteri yarın fabrikaya habersiz kalite & lojistik ön denetimine geliyor. Articles, Reported Speech, Reading Inference, Listening tek-dinleme not alma ve PREP Speaking becerilerini birleştirerek denetimi tam puanla geç!"
    },
    lesson: {
      formula: "Boss Fight 5: Articles/Countability + Reported Speech + Writing/Speaking/Reading Stratejisi",
      rules: [
        "15 soruluk Hafta 5 Karma Testini çöz.",
        "Listening sekmesinde 'Gerçek iTEP Modu (Tek Dinleme Kilidi)'ni AÇIP not alarak soruları çöz.",
        "Writing'de Part 1 (5 dk) denetim hazırlık mailini, Speaking'de PREP yöntemiyle 60 sn fabrika brifingini tamamla."
      ],
      traps: ["'an useful', 'informations', 'told that', 'although + but' ve Reading aşırı genellemelerine dikkat!"],
      examples: [
        { ok: true, text: "The auditor advised us to verify all calibration certificates before 9:00 AM.", note: "Reporting verb." },
        { ok: true, text: "We have ample empirical evidence demonstrating our 98.4% on-time rate.", note: "C1 Vocabulary + Countability." }
      ]
    },
    questions: [
      { id: "d35q1", type: "completion", topic: "Articles & Quantifiers", q: "The ISO auditor requested ___ information about our reverse logistics workflow.", opts: ["an", "many", "some", "a few"], a: 2, whyCorrect: "'information' sayılamaz → some.", whyWrong: "Diğer belirteçler sayılabilen isim ister." },
      { id: "d35q2", type: "error", topic: "Articles & Quantifiers", q: "[A] Bay 2 received [B] some new [C] scanning equipments [D] before the audit.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'equipment' sayılamayan isimdir, '-s' almaz → 'scanning equipment'.", whyWrong: "'Bay 2 received', 'some new' ve 'before the audit' doğrudur." },
      { id: "d35q3", type: "completion", topic: "Articles & Quantifiers", q: "We still have ___ hours left to review the safety binder, so there is no need to panic.", opts: ["little", "few", "a few", "much"], a: 2, whyCorrect: "'hours' sayılabilir + olumlu ton ('panik yok') → 'a few'.", whyWrong: "'few' yetersiz saat anlamı verir." },
      { id: "d35q4", type: "completion", topic: "Articles & Quantifiers", q: "Completing the checklist takes less than ___ hour for an experienced key user.", opts: ["a", "an", "the", "many"], a: 1, whyCorrect: "'hour' sesli okunur → 'an hour'.", whyWrong: "'a' ünsüz ses içindir." },
      { id: "d35q5", type: "completion", topic: "Reported Speech", q: "The quality lead reminded the shift managers ___ every forklift log.", opts: ["signing", "to sign", "sign", "signed"], a: 1, whyCorrect: "'remind + kişi + to V1' → to sign.", whyWrong: "Diğerleri 'remind' yapısına uymaz." },
      { id: "d35q6", type: "error", topic: "Reported Speech", q: "[A] The client [B] told that [C] our defect rate [D] was impressively low.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'told' kişi ister ('told us') veya 'said' olmalıdır.", whyWrong: "A, C ve D doğrudur." },
      { id: "d35q7", type: "completion", topic: "Reported Speech", q: "The auditor asked how long the plant ___ automated optical cameras.", opts: ["has used", "had been using", "is using", "will use"], a: 1, whyCorrect: "'asked' geçmiş aktarım + süreç → Past Perfect Continuous ('had been using').", whyWrong: "Present/Future zaman kaymasına uymaz." },
      { id: "d35q8", type: "completion", topic: "Reported Speech", q: "The contractor denied ___ any uncertified pallets during Q4.", opts: ["to supply", "supplying", "supply", "supplied"], a: 1, whyCorrect: "'deny + V-ing' → supplying.", whyWrong: "'deny to V1' yanlıştır." },
      { id: "d35q9", type: "error", topic: "Writing Strategy", q: "[A] Although the audit [B] was unexpected, [C] but our team [D] passed effortlessly.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'Although' ve 'but' aynı cümlede birlikte kullanılmaz.", whyWrong: "A, B ve D doğrudur." },
      { id: "d35q10", type: "completion", topic: "Writing Strategy", q: "We would greatly appreciate ___ your preliminary feedback by Friday.", opts: ["receive", "receiving", "to receive", "received"], a: 1, whyCorrect: "'appreciate + V-ing' → receiving.", whyWrong: "'appreciate to V1' yanlıştır." },
      { id: "d35q11", type: "completion", topic: "Speaking Strategy", q: "Which transition best concludes a 60-second PREP speaking answer?", opts: ["To sum up, ...", "For summarize, ...", "And finish, ...", "Wait..."], a: 0, whyCorrect: "'To sum up / In summary' doğru kapanış kalıbıdır.", whyWrong: "'For summarize' gramer hatalıdır." },
      { id: "d35q12", type: "completion", topic: "Reading Strategy", q: "When a passage says 'several European plants adopted cullet,' which inference is valid?", opts: ["Every plant in the world uses cullet", "More than one European plant uses cullet", "No Asian plant uses cullet", "Cullet is free"], a: 1, whyCorrect: "'several' = birden fazla (kesin mantıksal çıkarım).", whyWrong: "Diğerleri aşırı genelleme veya metin dışı bilgidir." },
      { id: "d35q13", type: "error", topic: "Articles & Quantifiers", q: "[A] The team made [B] a significant progress [C] in digitizing [D] customs archives.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'progress' sayılamaz, 'a' almaz → 'significant progress'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d35q14", type: "completion", topic: "Reported Speech", q: "The inspector warned us ___ unlabeled chemical drums near food-grade glass.", opts: ["not store", "not to store", "don't store", "storing not"], a: 1, whyCorrect: "'warn + kişi + not to V1' → not to store.", whyWrong: "Diğerleri yapısal olarak hatalıdır." },
      { id: "d35q15", type: "completion", topic: "Writing Strategy", q: "Which C1 word best replaces 'very important' in an executive audit report?", opts: ["super big", "pivotal", "nice", "really huge"], a: 1, whyCorrect: "'pivotal' (veya crucial/paramount) güçlü C1 eşdeğeridir.", whyWrong: "Diğerleri gündeliktir." }
    ],
    vocab: [
      { word: "traceability", tr: "izlenebilirlik", upgrade: "tracking → traceability", ex: "SAP provides end-to-end batch traceability during ISO audits." },
      { word: "deficiency", tr: "eksiklik / yetersizlik", upgrade: "weak spot → deficiency", ex: "Zero critical deficiencies were found during the inspection." },
      { word: "transparent", tr: "şeffaf / denetime açık", upgrade: "open → transparent", ex: "Transparent digital logs build instant trust with EU buyers." },
      { word: "commend", tr: "övmek / takdir etmek", upgrade: "praise → commend", ex: "The auditor commended the warehouse crew for immaculate organization." },
      { word: "remediation", tr: "düzeltici önlem / giderim", upgrade: "fix plan → remediation", ex: "Minor findings require a 14-day remediation plan." }
    ],
    reading: {
      title: "Unannounced Client Quality Audits",
      text: "Major European food and beverage corporations increasingly conduct short-notice supplier audits to verify that factories maintain high standards every day—not just during scheduled inspection weeks. Auditors typically inspect three areas: lot traceability in ERP systems, physical separation between finished goods and raw materials, and driver safety documentation. Plants that maintain continuous audit readiness through daily checklists rarely experience disruption when inspectors arrive.",
      questions: [
        { id: "d35r1", q: "Why do major European buyers conduct short-notice audits?", opts: ["To cancel contracts", "To verify that factories maintain high standards every day", "To save travel costs", "Because scheduled weeks are banned"], a: 1, evidence: "Major European food and beverage corporations increasingly conduct short-notice supplier audits to verify that factories maintain high standards every day—not just during scheduled inspection weeks.", why: "Yalnızca planlı haftalarda değil her gün yüksek standart tutulduğunu doğrulamak için." },
        { id: "d35r2", q: "Which of the following is NOT listed among the three typical audit areas?", opts: ["ERP lot traceability", "Separation of finished goods and raw materials", "Driver safety documentation", "Employee cafeteria menus"], a: 3, evidence: "Auditors typically inspect three areas: lot traceability in ERP systems, physical separation between finished goods and raw materials, and driver safety documentation.", why: "Yemekhane menüsü listede yer almıyor." }
      ]
    },
    listening: {
      title: "Live Audit Debrief (Tek Dinleme Kampı)",
      script: "Good afternoon everyone. Our European client's lead auditor just wrapped up the four-hour tour. He commended our SAP lot traceability and noted zero critical deficiencies. However, he advised us to update two faded lane markings near Gate 3 within fourteen days. Overall, we scored ninety-six out of one hundred.",
      questions: [
        { id: "d35l1", q: "What minor item did the auditor advise updating within 14 days?", opts: ["SAP software", "Two faded lane markings near Gate 3", "Truck tires", "Roof panels"], a: 1, why: "'update two faded lane markings near Gate 3 within fourteen days' deniyor." },
        { id: "d35l2", q: "What final audit score did the plant receive?", opts: ["86/100", "90/100", "96/100", "100/100"], a: 2, why: "'ninety-six out of one hundred' olarak geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Boss Fight Writing: Denetim Sonucu ve 14 Günlük Aksiyon Maili",
      prompt: "Write a 50–75 word email to the European client thanking them for the audit, acknowledging the 96/100 score, and confirming that Gate 3 lane markings will be repainted by Friday.",
      modelAnswer: "Dear Client Team,\n\nThank you very much for completing our annual quality audit and for sharing your valuable feedback. We are proud to have achieved a strong score of 96 out of 100. Regarding your minor observation at Gate 3, our maintenance team has scheduled the lane markings to be repainted by Friday afternoon. We look forward to our continued partnership.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Müşteri Ekibi, Yıllık kalite denetimi ve 96/100 skoru için teşekkürler. 3. Kapıdaki şerit çizgilerinin Cuma öğleden sonraya kadar yeniden boyanacağını teyit ederiz.",
      guidedSteps: ["1. Teşekkür: Thank you for completing ...","2. Skor: We are proud to have achieved 96/100.","3. Aksiyon: Gate 3 lane markings will be repainted by Friday."]
    },
    speaking: {
      part: 2,
      title: "Boss Fight Speaking: Denetçiye 60 sn Süreç Tanıtımı",
      prompt: "Imagine an international auditor asks how your logistics team guarantees on-time, defect-free deliveries. Answer in 60 seconds using PREP.",
      modelAnswer: "Our team guarantees on-time, defect-free deliveries through three clear controls. First, every pallet is scanned digitally against the customer order before loading, which prevents missing items. Second, we review route times daily and keep backup carriers ready during peak weeks. Finally, we run short post-incident reviews so any minor error is fixed permanently at the root."
    }
  }
});
