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
    day: 1, week: 1, title: "Present Simple vs. Continuous (Stative Verbs Tuzağı)", category: "Present Tenses",
    lesson: {
      formula: "Rutin/Gerçek: Özne + V1(-s)  |  Şu an/Geçici: Özne + am/is/are + V-ing",
      rules: [
        "Fabrika üretimi, düzenli sevkiyatlar ve bilimsel gerçekler için Present Simple kullan.",
        "Konuşma anında süren veya geçici projeler ('currently, this quarter') için Present Continuous kullan.",
        "Duygu, zihin ve sahiplik bildiren durum fiilleri (know, believe, own, belong, depend, prefer) asla -ing almaz."
      ],
      traps: [
        "Cümlede 'currently / right now' varken 'know, need, own' gibi durum fiillerine -ing eklemek.",
        "Tekil öznelerde (The system / Each shipment) Present Simple '-s' takısını unutmak."
      ],
      examples: [
        { ok: true, text: "Our glass packaging plant dispatches 350 trucks across Turkey every week.", note: "Düzenli operasyon → Present Simple" },
        { ok: true, text: "We are currently migrating our warehouse tracking module to SAP S/4HANA.", note: "Geçici proje ('currently') → Present Continuous" },
        { ok: false, text: "The regional manager is knowing the exact customs tariff.", fix: "The regional manager knows the exact customs tariff." },
        { ok: false, text: "Every shipment usually are arriving before 9:00 AM.", fix: "Every shipment usually arrives before 9:00 AM." }
      ]
    },
    questions: [
      { id: "d1q1", type: "completion", topic: "Present Tenses", q: "Our domestic logistics team ___ daily route optimization in SAP every morning before 8:00 AM.", opts: ["run", "runs", "is running", "are running"], a: 1, whyCorrect: "'Every morning' düzenli alışkanlık bildirir ve 'team' tekil topluluk ismi olduğu için Present Simple '-s' (runs) alır.", whyWrong: "'run' ve 'are running' çoğul özne içindir; 'is running' ise düzenli rutin yerine anlık eylem bildirir." },
      { id: "d1q2", type: "error", topic: "Present Tenses", q: "[A] At present, [B] the procurement department [C] is needing [D] three additional carriers.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'need' bir durum (stative) fiilidir; 'At present' olsa bile '-ing' almaz, 'needs' olmalıdır.", whyWrong: "A, B ve D gramer açısından doğrudur." },
      { id: "d1q3", type: "completion", topic: "Present Tenses", q: "This quarter, the IT engineers ___ a new barcode scanner across all loading bays.", opts: ["test", "tests", "are testing", "are test"], a: 2, whyCorrect: "'This quarter' geçici bir dönemi ifade eder; çoğul özne 'engineers' ile 'are testing' kullanılır.", whyWrong: "'test' kalıcı rutin bildirir; 'tests' tekildir; 'are test' gramer dışı yapıdır." },
      { id: "d1q4", type: "completion", topic: "Present Tenses", q: "The final freight cost ___ heavily on diesel prices and highway tolls.", opts: ["depend", "depends", "is depending", "are depending"], a: 1, whyCorrect: "'depend' durum fiilidir (-ing almaz) ve tekil özne 'cost' ile 'depends' olur.", whyWrong: "'-ing' ekli şıklar durum fiili kuralını bozar; 'depend' ise tekil özneye uymaz." },
      { id: "d1q5", type: "error", topic: "Present Tenses", q: "[A] Economists generally [B] are believing [C] that lower interest rates [D] stimulate industrial output.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'believe' zihinsel durum fiilidir; 'generally' ile de birleşince 'believe' olmalıdır.", whyWrong: "A, C ve D doğrudur ('rates' çoğul → 'stimulate')." },
      { id: "d1q6", type: "completion", topic: "Present Tenses", q: "Water ___ at 100 degrees Celsius under standard atmospheric pressure.", opts: ["boil", "boils", "is boiling", "has boiled"], a: 1, whyCorrect: "Bilimsel gerçekler daima Present Simple (boils) ile ifade edilir.", whyWrong: "'is boiling' sadece şu an kaynayan suyu anlatır; 'boil' tekil özneye uymaz." },
      { id: "d1q7", type: "error", topic: "Present Tenses", q: "[A] Each pallet in [B] the warehouse [C] contain [D] 1,200 glass jars.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'Each pallet' tekil öznedir; fiil 'contains' olmalıdır.", whyWrong: "A, B ve D hatasızdır." },
      { id: "d1q8", type: "completion", topic: "Present Tenses", q: "Right now, the plant director ___ the quarterly safety audit with the shift supervisors.", opts: ["reviews", "review", "is reviewing", "are reviewing"], a: 2, whyCorrect: "'Right now' konuşma anını gösterir ve 'director' tekildir → 'is reviewing'.", whyWrong: "'reviews' rutin içindir; 'review' ve 'are reviewing' tekil özneyle uyuşmaz." }
    ],
    vocab: [
      { word: "bottleneck", tr: "darboğaz / tıkanıklık", upgrade: "problem → bottleneck", ex: "Customs clearance is the main bottleneck in our export chain." },
      { word: "allocate", tr: "tahsis etmek / ayırmak", upgrade: "give → allocate", ex: "We allocate 20% of the fleet to urgent customer orders." },
      { word: "mitigate", tr: "etkisini azaltmak / hafifletmek", upgrade: "reduce → mitigate", ex: "Buffer stock helps mitigate the risk of supply delays." },
      { word: "fluctuate", tr: "dalgalanmak", upgrade: "change → fluctuate", ex: "Raw material prices fluctuate depending on energy costs." },
      { word: "pivotal", tr: "kritik / kilit önemde", upgrade: "important → pivotal", ex: "SAP plays a pivotal role in tracking daily inventory." }
    ],
    reading: {
      title: "Glass Packaging & Supply Chain Stability",
      text: "Glass packaging remains a preferred choice for food and beverage manufacturers because it preserves product flavor without chemical interaction. However, glass bottles are heavier than plastic alternatives, which increases transportation fuel consumption. To stay competitive, modern logistics teams monitor load weights closely and consolidate regional deliveries. Currently, several European plants are adopting lightweight glass designs that reduce bottle weight by up to 15% while maintaining durability.",
      questions: [
        { id: "d1r1", q: "Why is glass packaging preferred in the food industry?", opts: ["It is lighter than plastic", "It preserves flavor without chemical interaction", "It requires less fuel", "It is always cheaper to ship"], a: 1, evidence: "Glass packaging remains a preferred choice for food and beverage manufacturers because it preserves product flavor without chemical interaction.", why: "İlk cümlede tadı kimyasal etkileşim olmadan koruduğu açıkça belirtiliyor." },
        { id: "d1r2", q: "What is a major logistical drawback of traditional glass bottles?", opts: ["They break in cold weather", "Their weight increases fuel consumption", "Customers dislike them", "They cannot be recycled"], a: 1, evidence: "However, glass bottles are heavier than plastic alternatives, which increases transportation fuel consumption.", why: "'However' ile başlayan cümle ağırlığın yakıt tüketimini artırdığını söyler." },
        { id: "d1r3", q: "What does 'consolidate' most likely mean in the passage?", opts: ["Combine into fewer, fuller loads", "Cancel completely", "Sell to competitors", "Delay until next month"], a: 0, evidence: "To stay competitive, modern logistics teams monitor load weights closely and consolidate regional deliveries.", why: "Lojistikte bölgesel teslimatları birleştirmek/toplamak anlamına gelir." }
      ]
    },
    listening: {
      title: "Morning Dispatch Briefing",
      script: "Good morning team. Today we have a tight schedule at Gate 4. Two trucks bound for Ankara are currently waiting for pallet wrapping. Please prioritize those loads first because the Ankara warehouse closes at 4:00 PM. Also, remember that the new SAP scanner update is running smoothly, so we no longer need paper checklists.",
      questions: [
        { id: "d1l1", q: "Why must the team prioritize the Ankara trucks?", opts: ["They carry fragile goods", "The Ankara warehouse closes at 4:00 PM", "The drivers are sick", "Gate 4 is under repair"], a: 1, why: "Konuşmacı 'because the Ankara warehouse closes at 4:00 PM' diyerek nedeni açıklar." },
        { id: "d1l2", q: "What is true about the SAP scanner update?", opts: ["It crashed this morning", "It is running smoothly", "Paper checklists are still required", "It starts next week"], a: 1, why: "'running smoothly, so we no longer need paper checklists' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Acil Sevkiyat Önceliği Notu",
      prompt: "You are a logistics supervisor. Two trucks for a major client are delayed at the loading bay because of missing labels. Write a short note (50–75 words) to the warehouse team asking them to print the labels immediately."
    },
    speaking: {
      part: 1,
      title: "Part 1: Günlük İş Rutinin",
      prompt: "Describe one daily task in your job or studies that requires careful planning. Why is it important?"
    }
  },

  2: {
    day: 2, week: 1, title: "Past Simple vs. Past Continuous (Kesilen Olaylar)", category: "Past Tenses",
    lesson: {
      formula: "Bitmiş Geçmiş: V2 / did + V1  |  Süren Geçmiş: was/were + V-ing",
      rules: [
        "'Yesterday, last week, in 2024, two days ago' gibi net geçmiş zaman varsa Past Simple (V2) kullan.",
        "Bir olay devam ederken (was/were + V-ing) başka bir kısa olay araya girdiyse (when + V2) bu iki zamanı birlikte kullan.",
        "'Did' veya 'didn't' geldiğinde ana fiil asla -ed/-d almaz, yalın (V1) kalır."
      ],
      traps: [
        "Soru/olumsuz cümlede 'Did you checked?' yazmak (Doğrusu: 'Did you check?').",
        "Paralel iki uzun eylemde (While I was driving, my colleague was calling) yanlışlıkla tekini V2 sanmak."
      ],
      examples: [
        { ok: true, text: "The forklift was lifting the pallet when the hydraulic hose burst.", note: "Süren eylem (was lifting) + kesen olay (burst)." },
        { ok: true, text: "We audited three regional depots last quarter.", note: "Bitmiş zaman ('last quarter') → V2." },
        { ok: false, text: "Did the carrier delivered the shipment on Tuesday?", fix: "Did the carrier deliver the shipment on Tuesday?" },
        { ok: false, text: "While I checked the manifest, the system crashed.", fix: "While I was checking the manifest, the system crashed." }
      ]
    },
    questions: [
      { id: "d2q1", type: "completion", topic: "Past Tenses", q: "While the driver ___ the customs forms, the border gate unexpectedly closed.", opts: ["submitted", "was submitting", "submits", "has submitted"], a: 1, whyCorrect: "'While' ile geçmişte devam eden eylem anlatılır → 'was submitting'.", whyWrong: "'submitted' anlık olaydır; 'submits' ve 'has submitted' şimdiki/present zamandır." },
      { id: "d2q2", type: "error", topic: "Past Tenses", q: "[A] Last month, [B] the logistics team [C] didn't received [D] the revised freight tariff.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'didn't' yardımcı fiilinden sonra ana fiil yalın olmalıdır → 'didn't receive'.", whyWrong: "A, B ve D gramer açısından doğrudur." },
      { id: "d2q3", type: "completion", topic: "Past Tenses", q: "In June 2026, Furkan ___ a brand-new 250cc scooter for city commuting.", opts: ["buys", "has bought", "bought", "was buy"], a: 2, whyCorrect: "'In June 2026' bitmiş geçmiş zamandır → Past Simple (bought).", whyWrong: "'has bought' belirli geçmiş tarihle kullanılmaz; 'was buy' hatalı yapıdır." },
      { id: "d2q4", type: "completion", topic: "Past Tenses", q: "The server ___ down just as the analysts were exporting the quarterly SAP report.", opts: ["goes", "went", "was going", "has gone"], a: 1, whyCorrect: "Süren eylemi ('were exporting') kesen ani olay Past Simple (went) olur.", whyWrong: "Diğer şıklar zaman uyumunu bozar." },
      { id: "d2q5", type: "error", topic: "Past Tenses", q: "[A] When the power [B] failed at midnight, [C] the automated line [D] was operate at full speed.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'was' sonrasında fiil '-ing' almalıdır → 'was operating'.", whyWrong: "A, B ve C doğrudur." },
      { id: "d2q6", type: "completion", topic: "Past Tenses", q: "Two years ago, global shipping rates ___ sharply due to Red Sea disruptions.", opts: ["rise", "rose", "have risen", "were rise"], a: 1, whyCorrect: "'Two years ago' net geçmiş zamandır → rise fiilinin V2 hali 'rose'.", whyWrong: "'have risen' net geçmiş zamanla kullanılmaz; 'were rise' yanlıştır." },
      { id: "d2q7", type: "error", topic: "Past Tenses", q: "[A] Who [B] did approve [C] the extra overtime [D] for the night shift yesterday?", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Özne sorusu ('Who approved...') olumlu geçmiş cümlede 'did' almaz; vurgu yoksa 'approved' tercih edilir veya soru düzeni korunur. iTEP'te 'Who approved' standarttır.", whyWrong: "A, C ve D doğrudur." },
      { id: "d2q8", type: "completion", topic: "Past Tenses", q: "At 3:00 PM yesterday, we ___ the new supplier contract in the conference room.", opts: ["negotiate", "were negotiating", "have negotiated", "negotiates"], a: 1, whyCorrect: "Geçmişte belirli bir saatte ('At 3:00 PM yesterday') sürmekte olan eylem → 'were negotiating'.", whyWrong: "Diğer şıklar o andaki sürekliliği vermez." }
    ],
    vocab: [
      { word: "disruption", tr: "aksama / kesinti", upgrade: "stop → disruption", ex: "Port strikes caused a severe disruption in European deliveries." },
      { word: "procure", tr: "tedarik etmek / satın almak", upgrade: "buy → procure", ex: "We procure silica sand from certified domestic mines." },
      { word: "verify", tr: "doğrulamak / teyit etmek", upgrade: "check → verify", ex: "Please verify the pallet count before signing the bill of lading." },
      { word: "surge", tr: "ani yükseliş / fırlama", upgrade: "big increase → surge", ex: "There was a sudden surge in beverage bottle orders in July." },
      { word: "expedite", tr: "hızlandırmak", upgrade: "make faster → expedite", ex: "Air freight was used to expedite the spare part delivery." }
    ],
    reading: {
      title: "The Evolution of Container Shipping",
      text: "Before the 1950s, loading cargo ships was slow and labor-intensive because workers carried individual crates and sacks by hand. In 1956, Malcom McLean introduced standardized steel shipping containers, which transformed global trade. While port unions initially resisted the change, shipping costs dropped dramatically within a decade. Standardization allowed cranes to move cargo directly from ships onto trucks and trains without unpacking goods at every border.",
      questions: [
        { id: "d2r1", q: "Why was loading ships slow before the 1950s?", opts: ["Cranes were too expensive", "Workers loaded individual crates by hand", "Ships were too small", "Roads did not connect to ports"], a: 1, evidence: "Before the 1950s, loading cargo ships was slow and labor-intensive because workers carried individual crates and sacks by hand.", why: "İlk cümlede elle tek tek sandık taşındığı için yavaş olduğu yazıyor." },
        { id: "d2r2", q: "How did port unions initially react to shipping containers?", opts: ["They welcomed them immediately", "They resisted the change", "They designed new cranes", "They lowered tariffs"], a: 1, evidence: "While port unions initially resisted the change, shipping costs dropped dramatically within a decade.", why: "'initially resisted the change' ifadesi açıkça direnç gösterdiklerini belirtir." },
        { id: "d2r3", q: "What was a major benefit of standardized containers?", opts: ["Goods did not need unpacking at every transfer", "Workers earned double wages", "Ships traveled twice as fast", "Fuel became free"], a: 0, evidence: "Standardization allowed cranes to move cargo directly from ships onto trucks and trains without unpacking goods at every border.", why: "Son cümle aktarmalarda yükün boşaltılıp yeniden paketlenmesine gerek kalmadığını anlatır." }
      ]
    },
    listening: {
      title: "Incident Report Call",
      script: "Hi Furkan, this is Selim from the Gebze depot. Yesterday evening, while our night team was loading truck number 34, the dock leveler stopped working. Nobody was injured, but it delayed the departure by ninety minutes. Maintenance fixed the hydraulic valve this morning, so operations are back to normal.",
      questions: [
        { id: "d2l1", q: "What happened while the night team was loading truck 34?", opts: ["A pallet fell", "The dock leveler stopped working", "The driver left early", "A fire alarm rang"], a: 1, why: "'while our night team was loading... the dock leveler stopped working' deniyor." },
        { id: "d2l2", q: "How long was the departure delayed?", opts: ["30 minutes", "60 minutes", "90 minutes", "Until tomorrow"], a: 2, why: "Kayıtta 'by ninety minutes' ifadesi geçiyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Otomasyon vs. İnsan İşgücü",
      prompt: "Some logistics experts argue that warehouse automation eliminates jobs, while others believe it creates safer and higher-skilled roles. Discuss both views and give your opinion (175–225 words)."
    },
    speaking: {
      part: 2,
      title: "Part 2: İş Yerinde Kriz Yönetimi",
      prompt: "When an unexpected problem occurs at work, is it better to follow strict company procedures or improvise a quick solution? Explain your view."
    }
  },

  3: {
    day: 3, week: 1, title: "Present Perfect vs. Past Simple (Zaman Zarfı Tuzakları)", category: "Present Perfect vs Past Simple",
    lesson: {
      formula: "Belirsiz Zaman / Süren Etki: have/has + V3  |  Bitmiş Net Zaman: V2",
      rules: [
        "'Since, for, already, yet, so far, recently, over the past five years' → Present Perfect.",
        "'In 2023, last month, two weeks ago, when I was...' → Past Simple.",
        "'Since + Past Simple (V2)' cümlesinde ana cümle mutlaka Present Perfect olur."
      ],
      traps: [
        "'Since 2020' görüp Past Simple (worked) seçmek.",
        "'Last year / in 2025' gibi bitmiş tarihlerle 'have/has + V3' kullanmak."
      ],
      examples: [
        { ok: true, text: "Since we switched to digital manifests, printing expenses have fallen by 60%.", note: "'Since + V2' → Ana cümle have fallen." },
        { ok: true, text: "We renegotiated our carrier rates three months ago.", note: "'three months ago' → V2." },
        { ok: false, text: "The company has launched this product line in 2024.", fix: "The company launched this product line in 2024." },
        { ok: false, text: "I work in domestic logistics since 2016.", fix: "I have worked in domestic logistics since 2016." }
      ]
    },
    questions: [
      { id: "d3q1", type: "completion", topic: "Present Perfect vs Past Simple", q: "Over the last three years, e-commerce logistics ___ significantly in Turkey.", opts: ["grew", "has grown", "grows", "was growing"], a: 1, whyCorrect: "'Over the last three years' bugüne kadar gelen süreci kapsar → Present Perfect (has grown).", whyWrong: "'grew' bitmiş dönem ister; 'grows' tekil rutin içindir." },
      { id: "d3q2", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] Since the new bridge [B] opened in 2016, [C] transit times [D] dropped noticeably.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'Since + V2' yapısının ana cümlesi Present Perfect olmalıdır → 'have dropped'.", whyWrong: "'opened' 'since' içinde olduğu için V2 olarak doğrudur." },
      { id: "d3q3", type: "completion", topic: "Present Perfect vs Past Simple", q: "Our team ___ the Q3 freight audit yesterday afternoon.", opts: ["has completed", "completed", "completes", "have completed"], a: 1, whyCorrect: "'yesterday afternoon' kesin geçmiş zaman → completed.", whyWrong: "Present Perfect kesin geçmiş zaman zarflarıyla kullanılamaz." },
      { id: "d3q4", type: "completion", topic: "Present Perfect vs Past Simple", q: "Have the customs brokers ___ the updated tariff list yet?", opts: ["receive", "received", "receiving", "receives"], a: 1, whyCorrect: "'Have + özne + V3 + yet?' Present Perfect soru kalıbıdır.", whyWrong: "Diğer fiil çekimleri 'Have' ile uyuşmaz." },
      { id: "d3q5", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] The ministry [B] has announced [C] the new road toll rates [D] two days ago.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'two days ago' net geçmiş zamandır; 'announced' olmalıdır.", whyWrong: "A, C ve D doğrudur." },
      { id: "d3q6", type: "completion", topic: "Present Perfect vs Past Simple", q: "So far this month, our fleet ___ zero safety violations.", opts: ["recorded", "has recorded", "records", "will record"], a: 1, whyCorrect: "'So far' ('şimdiye dek') Present Perfect işaretidir.", whyWrong: "'recorded' bitmiş zaman ister; 'records' genel alışkanlıktır." },
      { id: "d3q7", type: "completion", topic: "Present Perfect vs Past Simple", q: "When ___ the supplier send the replacement pallets?", opts: ["has", "did", "was", "have"], a: 1, whyCorrect: "'When' ile geçmiş bir anı sorarken 'did + V1' (Past Simple) kullanılır.", whyWrong: "'When' sorusuyla Present Perfect ('has') normalde kullanılmaz." },
      { id: "d3q8", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] Technology [B] changed dramatically [C] since the invention [D] of the microchip.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'since' geçmişten bugüne uzanır → 'has changed'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "implement", tr: "uygulamak / hayata geçirmek", upgrade: "start using → implement", ex: "We implemented a new KPI dashboard in SAP last quarter." },
      { word: "substantial", tr: "önemli ölçüde / kayda değer", upgrade: "big → substantial", ex: "Digital invoicing produced substantial cost savings." },
      { word: "benchmark", tr: "kıyaslama ölçütü / referans", upgrade: "standard → benchmark", ex: "Our 98% on-time rate sets the industry benchmark." },
      { word: "obsolete", tr: "modası geçmiş / kullanımdan kalkmış", upgrade: "old → obsolete", ex: "Manual paper logs have become obsolete in modern depots." },
      { word: "compliance", tr: "uyumluluk / mevzuata uygunluk", upgrade: "following rules → compliance", ex: "Full compliance with EU customs rules is mandatory." }
    ],
    reading: {
      title: "Inflation and Corporate Pricing Strategy",
      text: "Since 2022, persistent inflation has forced manufacturing companies to rethink their long-term supplier contracts. Previously, firms locked in annual fixed prices without hesitation. Today, however, many suppliers include quarterly price adjustment clauses tied to energy and currency indexes. Financial analysts note that companies holding strong cash reserves have negotiated better terms by offering advance payments in exchange for price stability.",
      questions: [
        { id: "d3r1", q: "How have supplier contracts changed since 2022?", opts: ["They last ten years now", "Many include quarterly price adjustment clauses", "Suppliers refuse to sign contracts", "Prices never change"], a: 1, evidence: "Today, however, many suppliers include quarterly price adjustment clauses tied to energy and currency indexes.", why: "Üçüncü cümlede çeyreklik fiyat güncelleme maddeleri eklendiği belirtiliyor." },
        { id: "d3r2", q: "How do cash-rich companies secure price stability?", opts: ["By delaying payments", "By offering advance payments", "By switching to air freight", "By reducing product quality"], a: 1, evidence: "Financial analysts note that companies holding strong cash reserves have negotiated better terms by offering advance payments in exchange for price stability.", why: "Son cümlede peşin ödeme teklif ederek fiyat istikrarı sağladıkları yazıyor." }
      ]
    },
    listening: {
      title: "SAP Migration Update",
      script: "Hello everyone. Since we rolled out the automated dispatch module three weeks ago, warehouse loading times have dropped by twenty-two percent. Last Monday we had a minor sync issue with two external carriers, but the IT desk resolved it within an hour. So far, customer feedback has been extremely positive.",
      questions: [
        { id: "d3l1", q: "By how much have loading times dropped since the rollout?", opts: ["12%", "22%", "32%", "50%"], a: 1, why: "'dropped by twenty-two percent' ifadesi açıkça geçer." },
        { id: "d3l2", q: "How long did it take IT to fix last Monday's sync issue?", opts: ["Within an hour", "Three weeks", "Two days", "It is still broken"], a: 0, why: "'resolved it within an hour' şeklinde belirtildi." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Peşin Ödeme ile Fiyat Sabitleme Talebi",
      prompt: "Your internet or logistics supplier announced a price increase starting next month. Write a concise email (50–75 words) asking whether paying 12 months in advance can lock in the current rate."
    },
    speaking: {
      part: 1,
      title: "Part 1: Başarılı Bir Proje",
      prompt: "Describe a recent improvement or project at your workplace or school that saved time or money."
    }
  },

  4: {
    day: 4, week: 1, title: "Present Perfect Continuous & Duration (for / since / how long)", category: "Present Perfect vs Past Simple",
    lesson: {
      formula: "Süreç Vurgusu: Özne + have/has + been + V-ing  |  Sonuç/Adet Vurgusu: have/has + V3",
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
      { id: "d4q3", type: "error", topic: "Present Perfect vs Past Simple", q: "[A] Furkan and his team [B] have been knowing [C] this reliable carrier [D] for eight years.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'know' durum fiilidir; '-ing' almaz → 'have known'.", whyWrong: "A, C ve D doğrudur." },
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
      title: "Part 2: Sürekli Eğitim ve Yapay Zeka",
      prompt: "With rapid changes in technology, employees must continuously learn new digital skills throughout their careers. Should companies pay for employee training during work hours? Give your opinion (175–225 words)."
    },
    speaking: {
      part: 2,
      title: "Part 2: Uzun Süreli Odaklanma",
      prompt: "Is it more productive to work on one big project for several hours straight, or switch between smaller tasks? Explain why."
    }
  },

  5: {
    day: 5, week: 1, title: "Past Perfect & Sequence of Events (Öncelik-Sonralık)", category: "Past Perfect",
    lesson: {
      formula: "Önce Olan: Özne + had + V3  |  Sonra Olan: Özne + V2",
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
      { id: "d5q2", type: "error", topic: "Past Perfect", q: "[A] When we [B] had checked the invoice, [C] we noticed that the supplier [D] overcharged us.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Fatura kontrolünden önce fazla fatura kesilmişti → 'had overcharged' olmalıdır.", whyWrong: "A, B ve C olay sırasına göre düzeltilmelidir; 'overcharged' en önce olan eylemdir." },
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
      title: "Part 1: Kök Neden ve Çözüm Özeti",
      prompt: "A weekly delivery arrived late yesterday because of an incorrect address in the system. Write a short email (50–75 words) to your client apologizing and explaining how you fixed the root cause."
    },
    speaking: {
      part: 1,
      title: "Part 1: Geçmişteki Bir Ders",
      prompt: "Talk about a mistake or delay you experienced in the past and what you learned from it."
    }
  },

  6: {
    day: 6, week: 1, title: "Future Forms (will / going to / Future Continuous / Future Perfect)", category: "Future Forms",
    lesson: {
      formula: "Plan: going to V1  |  Gelecekte Süren: will be V-ing  |  Gelecekte Bitmiş: will have V3",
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
      title: "Part 2: Geleceğin Ulaşım ve Şehir Planlaması",
      prompt: "In the next decade, cities will restrict older fuel vehicles to reduce air pollution. Do you think public charging infrastructure is ready for this shift? Give reasons and examples (175–225 words)."
    },
    speaking: {
      part: 2,
      title: "Part 2: 2027–2028 Hedeflerin",
      prompt: "What major career or personal milestone do you hope you will have achieved two years from now, and what steps are you taking?"
    }
  },

  7: {
    day: 7, week: 1, isBossFight: true, title: "1. Hafta Kriz Simülasyonu (Boss Fight 1) & Karma Test", category: "Week 1 Review",
    bossScenario: {
      title: "KRİZ SENARYOSU: Avrupa Müşterisine Giden Cam Ambalaj Sevkiyatında Gümrük Krizi",
      brief: "Almanya'daki büyük bir içecek üreticisine giden 4 TIR'lık cam şişe sevkiyatı Kapıkule sınırında evrak uyuşmazlığı nedeniyle durduruldu. Müşteri hattı yarın sabah 09:00'da durma riskiyle karşı karşıya. Şimdi sırasıyla krizi dinle, raporu oku, acil e-posta yaz ve yönetime 60 sn sözlü özet geç!"
    },
    lesson: {
      formula: "Boss Fight 1: 1. Hafta Zamanları + Kriz İletişimi",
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
      script: "Furkan, this is the export director. The Munich client just called—they currently have enough glass bottles to run until 9:00 AM tomorrow. Once customs clears our trucks tonight, ask the lead driver to bypass the regular rest stop and use the express corridor. By midnight, we need confirmation that all four trucks have entered Bulgaria.",
      questions: [
        { id: "d7l1", q: "Until when can the Munich client run its bottling line?", opts: ["Midnight tonight", "9:00 AM tomorrow", "Friday afternoon", "Two more days"], a: 1, why: "'enough glass bottles to run until 9:00 AM tomorrow' deniyor." },
        { id: "d7l2", q: "What confirmation does the director need by midnight?", opts: ["Invoice payment", "All four trucks entering Bulgaria", "New driver hiring", "Warehouse audit"], a: 1, why: "'confirmation that all four trucks have entered Bulgaria' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Boss Fight Writing (Part 1): Müşteriye Acil Kriz Maili",
      prompt: "Write an urgent, reassuring email (50–75 words) to the Munich plant manager explaining why the 4 trucks were briefly delayed at customs and confirming the corrected arrival time before 9:00 AM."
    },
    speaking: {
      part: 2,
      title: "Boss Fight Speaking (60 sn): Yönetime Sözlü Kriz Özeti",
      prompt: "Give a 60-second executive summary explaining the Kapikule customs hold: what happened, the root cause, and the actions you took to protect the client's 9:00 AM production."
    }
  }
};
