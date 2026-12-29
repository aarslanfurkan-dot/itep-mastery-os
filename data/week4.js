window.ITEP_DATA = window.ITEP_DATA || { days: {} };

Object.assign(window.ITEP_DATA.days, {
  22: {
    day: 22, week: 4, title: "Subject-Verb Agreement (Karmaşık Özneler, either/neither, Collective Nouns)", category: "Subject-Verb Agreement",
    lesson: {
      formula: "The number of + Çoğul → Tekil Fiil | A number of + Çoğul → Çoğul Fiil | Neither A nor B → B'ye uyar",
      rules: [
        "Özne ile fiil arasındaki 'as well as, along with, together with, accompanied by' ekleri özneyi ÇOĞUL YAPMAZ.",
        "'Each, every, everyone, somebody, neither of, one of the...' her zaman TEKİL fiil alır.",
        "Para, süre ve mesafe tek bir bütün sayılır: 'Ten thousand liras IS enough', 'Three hours IS a long drive.'",
        "'Either A or B' ve 'Neither A nor B' yapılarında fiil kendisine en yakın özneye (B) uyar."
      ],
      traps: [
        "'One of the biggest challenges ARE...' (YANLIŞ! Özne 'One' → IS).",
        "'The manager, along with his assistants, WERE late' (YANLIŞ! Özne 'The manager' → WAS)."
      ],
      examples: [
        { ok: true, text: "The plant director, along with three engineers, is inspecting the kiln today.", note: "Asıl özne 'The plant director' (tekil) → is." },
        { ok: true, text: "One of the most reliable carriers in Marmara operates from Gebze.", note: "'One of the + çoğul' → tekil fiil (operates)." },
        { ok: false, text: "The number of hybrid employees have doubled since 2023.", fix: "The number of hybrid employees has doubled since 2023." },
        { ok: false, text: "Neither the drivers nor the logistics chief were informed.", fix: "Neither the drivers nor the logistics chief was informed." }
      ]
    },
    questions: [
      { id: "d22q1", type: "completion", topic: "Subject-Verb Agreement", q: "The quality of the imported packaging films ___ strictly monitored by our lab.", opts: ["are", "is", "were", "have been"], a: 1, whyCorrect: "Asıl özne 'The quality' (tekil) olduğu için 'is' gerekir.", whyWrong: "'films' edat ('of') arkasında kalır, özneyi çoğul yapmaz." },
      { id: "d22q2", type: "completion", topic: "Subject-Verb Agreement", q: "The logistics chief, together with two SAP consultants, ___ attending the Ankara summit.", opts: ["are", "were", "is", "have"], a: 2, whyCorrect: "'together with...' ara ifadedir; özne 'The logistics chief' tekildir → is.", whyWrong: "Çoğul fiiller ara ifadeye aldanma tuzağıdır." },
      { id: "d22q3", type: "error", topic: "Subject-Verb Agreement", q: "[A] One of the primary [B] causes of warehouse delays [C] are inaccurate [D] inventory data.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'One of the...' yapısı tekildir → 'is inaccurate'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d22q4", type: "completion", topic: "Subject-Verb Agreement", q: "Neither the supervisor nor the truck drivers ___ received the updated toll pass yet.", opts: ["has", "have", "is", "was"], a: 1, whyCorrect: "Fiile en yakın özne 'the truck drivers' (çoğul) → have.", whyWrong: "'has' tekil özne içindir." },
      { id: "d22q5", type: "completion", topic: "Subject-Verb Agreement", q: "A number of regional clients ___ requesting smaller, more frequent deliveries.", opts: ["is", "was", "are", "has been"], a: 2, whyCorrect: "'A number of' ('birçok') çoğul fiil alır → are.", whyWrong: "'The number of' tekil, 'A number of' çoğuldur." },
      { id: "d22q6", type: "error", topic: "Subject-Verb Agreement", q: "[A] Five hundred kilometers [B] are too far [C] for a single-day [D] round trip.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Mesafe tek bir bütün kabul edilir → 'is too far'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d22q7", type: "completion", topic: "Subject-Verb Agreement", q: "Every pallet and crate in Bay 4 ___ labeled before dispatch.", opts: ["are", "were", "is", "have been"], a: 2, whyCorrect: "'Every A and B' her zaman tekil fiil alır → is.", whyWrong: "'and' olsa bile başta 'Every' varsa tekil kalır." },
      { id: "d22q8", type: "completion", topic: "Subject-Verb Agreement", q: "Economics ___ a crucial subject for understanding inflation and freight pricing.", opts: ["are", "is", "were", "have"], a: 1, whyCorrect: "'Economics, mathematics, physics, news' '-s' ile bitse de tekildir → is.", whyWrong: "Çoğul görünümüne aldanma." }
    ],
    vocab: [
      { word: "consensus", tr: "fikir birliği / uzlaşı", upgrade: "agreement → consensus", ex: "There is broad consensus among analysts on 2027 inflation." },
      { word: "disparity", tr: "eşitsizlik / büyük fark", upgrade: "big gap → disparity", ex: "There is a wide disparity between air and rail freight rates." },
      { word: "criteria", tr: "kriterler (tekil: criterion)", upgrade: "standards → criteria", ex: "All safety criteria are verified before onboarding." },
      { word: "prevalent", tr: "yaygın / sık görülen", upgrade: "common → prevalent", ex: "Hybrid schedules have become prevalent in headquarters roles." },
      { word: "aggregate", tr: "toplam / kümülatif", upgrade: "total → aggregate", ex: "Aggregate shipping volume rose 11% year over year." }
    ],
    reading: {
      title: "Why Statistics Often Mislead Managers",
      text: "Averages are widely used in corporate dashboards, yet relying on a single average can hide serious operational problems. For instance, if nine deliveries arrive ten minutes early and one critical shipment arrives six hours late, the average delay appears small. However, the single late truck may halt a customer's bottling line. Therefore, experienced supply chain leaders monitor outlier percentages and 95th-percentile transit times rather than simple averages alone.",
      questions: [
        { id: "d22r1", q: "Why can relying on a single average mislead logistics managers?", opts: ["Averages are hard to calculate", "It can hide one severe delay that halts a customer's line", "Drivers dislike math", "SAP cannot calculate averages"], a: 1, evidence: "For instance, if nine deliveries arrive ten minutes early and one critical shipment arrives six hours late, the average delay appears small. However, the single late truck may halt a customer's bottling line.", why: "Tek bir büyük gecikme ortalama içinde gizlenebilir ama müşterinin hattını durdurabilir." },
        { id: "d22r2", q: "What metrics do experienced leaders track alongside averages?", opts: ["Truck colors", "Outlier percentages and 95th-percentile transit times", "Driver ages", "Office electricity bills"], a: 1, evidence: "Therefore, experienced supply chain leaders monitor outlier percentages and 95th-percentile transit times rather than simple averages alone.", why: "Uç değer yüzdelerini ve 95. yüzdelik transit sürelerini izlerler." }
      ]
    },
    listening: {
      title: "Monthly KPI Review",
      script: "Let's look at our November KPIs. The number of damaged pallets has fallen to an all-time low of 0.2%. However, a number of eastern Anatolian routes are still experiencing weather delays. Either winter tires or snow chains must be verified on every truck before departure.",
      questions: [
        { id: "d22l1", q: "What is the current damaged pallet rate?", opts: ["2%", "0.2%", "12%", "0.5%"], a: 1, why: "'an all-time low of 0.2%' deniyor." },
        { id: "d22l2", q: "Where are weather delays still occurring?", opts: ["Aegean coast", "Eastern Anatolian routes", "Marmara ferries", "Istanbul center"], a: 1, why: "'eastern Anatolian routes' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Kış Ekipmanı Kontrol Duyurusu",
      prompt: "Write a brief internal notice (50–75 words) reminding all regional dispatchers that winter tires and snow chains must be verified on every truck heading to Anatolia this week.",
      modelAnswer: "Dear Regional Dispatchers,\n\nDue to forecasts of heavy snow across central and eastern routes this week, safety checks are mandatory for every departing vehicle. Please remember that winter tires and snow chains must be verified on all trucks heading to Anatolia before departure. Each driver should sign the inspection form at the gate. Thank you for keeping our team safe.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Bölge Sevkiyatçıları, Yoğun kar tahmini nedeniyle Anadolu'ya giden her araçta kış lastiği ve zincir kontrolü zorunludur. Çıkış öncesi formlar imzalanmalıdır.",
      guidedSteps: ["1. Uyarı nedeni: Due to forecasts of ...","2. Zorunlu kontrol (must be + V3): Winter tires and chains must be verified ...","3. Kapanış: Thank you for keeping our team safe."]
    },
    speaking: {
      part: 1,
      title: "Part 1: İşinde Ölçtüğün Bir Metrik",
      prompt: "Describe one number or metric you track regularly in your work or personal finance, and explain why it matters.",
      modelAnswer: "In my personal finances, one number I track regularly is my monthly savings rate. Instead of only looking at my total salary, checking the percentage I save helps me measure real progress toward future goals. Even small unnecessary subscriptions add up over a year, so reviewing this metric once a month keeps my budget healthy."
    }
  },

  23: {
    day: 23, week: 4, title: "Connectors of Contrast (although / though vs. despite / in spite of, whereas)", category: "Connectors",
    lesson: {
      formula: "Although / Even though / Whereas + ÖZNE + FİİL  |  Despite / In spite of + İSİM / V-ing  |  However, (nokta/noktalı virgül)",
      rules: [
        "Boşluktan sonra çekimli fiil varsa (tam cümle) → Although / Even though / While / Whereas.",
        "Boşluktan sonra sadece isim öbeği veya V-ing varsa → Despite / In spite of.",
        "'Despite' ASLA 'of' almaz ('Despite of' YANLIŞ!). 'In spite of' ise 3 kelimedir.",
        "'Despite the fact that + Cümle' = 'Although + Cümle' (tam cümleye çevirir)."
      ],
      traps: [
        "'Despite of the rain...' (YANLIŞ → 'Despite the rain...' veya 'In spite of the rain...').",
        "'Although the high cost...' (Fiil yok! YANLIŞ → 'Despite the high cost...')."
      ],
      examples: [
        { ok: true, text: "Despite rising fuel costs, our department met its annual budget target.", note: "İsim öbeği → Despite." },
        { ok: true, text: "Whereas air freight takes two days, sea shipping requires three weeks.", note: "İki şeyi doğrudan kıyaslama → Whereas." },
        { ok: false, text: "Despite of the holiday traffic, we reached Duzce in three hours.", fix: "Despite the holiday traffic, we reached Duzce in three hours." },
        { ok: false, text: "Although having ten years of experience, he still studies daily.", fix: "Despite having ten years of experience, he still studies daily." }
      ]
    },
    questions: [
      { id: "d23q1", type: "completion", topic: "Connectors", q: "___ the severe snowstorm in Bolu, all morning deliveries reached Ankara safely.", opts: ["Although", "Even though", "Despite", "However"], a: 2, whyCorrect: "'the severe snowstorm in Bolu' isim öbeğidir (fiil yok) → Despite.", whyWrong: "'Although' ve 'Even though' tam cümle ister." },
      { id: "d23q2", type: "completion", topic: "Connectors", q: "___ the initial software setup took longer than planned, long-term productivity rose 30%.", opts: ["Despite", "In spite of", "Although", "Because of"], a: 2, whyCorrect: "'the initial software setup took...' tam cümledir ve zıtlık vardır → Although.", whyWrong: "'Despite' ve 'In spite of' fiilli cümle almaz." },
      { id: "d23q3", type: "error", topic: "Connectors", q: "[A] Despite of [B] the tight deadline, [C] the team delivered [D] a flawless presentation.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'Despite' 'of' almaz → 'Despite' (veya 'In spite of').", whyWrong: "B, C ve D doğrudur." },
      { id: "d23q4", type: "completion", topic: "Connectors", q: "Road freight offers door-to-door flexibility, ___ rail transport excels in heavy bulk loads.", opts: ["despite", "whereas", "because of", "in spite of"], a: 1, whyCorrect: "İki farklı taşıma modunu doğrudan karşılaştırma → 'whereas'.", whyWrong: "Diğerleri iki tam cümleyi karşılaştıramaz." },
      { id: "d23q5", type: "completion", topic: "Connectors", q: "We expected a slow quarter; ___, export orders jumped by 18%.", opts: ["although", "despite", "nevertheless", "whereas"], a: 2, whyCorrect: "Noktalı virgül + virgül arasında geçiş zarfı → 'nevertheless' (= however).", whyWrong: "'although/whereas' noktalı virgül+virgül arası zarf değildir." },
      { id: "d23q6", type: "error", topic: "Connectors", q: "[A] Although [B] the strict firewall rules, [C] the offline web app [D] ran smoothly.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'the strict firewall rules' fiilsiz isim öbeğidir → 'Despite'.", whyWrong: "B, C ve D doğrudur." },
      { id: "d23q7", type: "completion", topic: "Connectors", q: "Despite ___ the warning twice, the driver entered the low-clearance tunnel.", opts: ["he saw", "seeing", "saw", "to see"], a: 1, whyCorrect: "'Despite + V-ing' → seeing.", whyWrong: "'he saw' tam cümledir; 'Despite the fact that he saw' gerekirdi." },
      { id: "d23q8", type: "completion", topic: "Connectors", q: "In spite of the fact ___ electricity tariffs rose, operating costs stayed flat.", opts: ["which", "what", "that", "where"], a: 2, whyCorrect: "Sabit kalıp: 'In spite of the fact that + Cümle'.", whyWrong: "Diğer bağlaçlar bu kalıba uymaz." }
    ],
    vocab: [
      { word: "conversely", tr: "tersine / buna karşılık", upgrade: "on the flip side → conversely", ex: "Diesel cars refuel fast; conversely, EVs save energy in city traffic." },
      { word: "nonetheless", tr: "yine de / buna rağmen", upgrade: "still → nonetheless", ex: "The route was steep; nonetheless, the scooter handled it easily." },
      { word: "trade-off", tr: "ödünleşim / denge tercihi", upgrade: "give and take → trade-off", ex: "Every logistics choice involves a trade-off between speed and cost." },
      { word: "viable", tr: "geçerli / uygulanabilir", upgrade: "good option → viable", ex: "Despite higher upfront fees, annual prepay remains viable." },
      { word: "counterintuitive", tr: "sezgiye aykırı", upgrade: "surprising → counterintuitive", ex: "Paying upfront during inflation sounds counterintuitive, yet math proves it saves money." }
    ],
    reading: {
      title: "Boutique Retail vs. Mass Marketplaces",
      text: "Mass online marketplaces dominate consumer electronics through sheer price discounts. Conversely, custom home decor—such as tailored linen curtains and architectural blinds—thrives on personalized consultation. Despite higher customer acquisition costs, boutique showrooms enjoy stronger loyalty and healthier profit margins because clients value tactile fabric samples and precise in-home measurements over rock-bottom prices.",
      questions: [
        { id: "d23r1", q: "Why do boutique home-decor showrooms enjoy strong loyalty despite higher acquisition costs?", opts: ["They offer the cheapest prices", "Clients value tactile fabric samples and precise in-home measurements", "Marketplaces are banned", "They sell electronics too"], a: 1, evidence: "Despite higher customer acquisition costs, boutique showrooms enjoy stronger loyalty and healthier profit margins because clients value tactile fabric samples and precise in-home measurements over rock-bottom prices.", why: "Müşteriler dokunsal kumaş örnekleri ve hassas yerinde ölçüye değer verir." },
        { id: "d23r2", q: "How do mass marketplaces primarily compete in electronics?", opts: ["In-home measurements", "Sheer price discounts", "Custom fabrics", "Personal consultations"], a: 1, evidence: "Mass online marketplaces dominate consumer electronics through sheer price discounts.", why: "Yalnızca fiyat indirimleriyle rekabet ettikleri ilk cümlede yazıyor." }
      ]
    },
    listening: {
      title: "Evaluating Two Shipping Options",
      script: "Even though express air cargo costs three times as much as road freight, we had to use it for the Munich sample batch. Conversely, for regular weekly pallets, road transport remains far more economical despite taking forty-eight hours longer.",
      questions: [
        { id: "d23l1", q: "How much more expensive is express air cargo than road freight?", opts: ["Twice as much", "Three times as much", "Ten times as much", "Same price"], a: 1, why: "'costs three times as much' deniyor." },
        { id: "d23l2", q: "How much longer does road transport take?", opts: ["12 hours", "24 hours", "48 hours", "1 week"], a: 2, why: "'taking forty-eight hours longer' olarak belirtiliyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Butik Hizmet vs. Büyük E-Ticaret Siteleri",
      prompt: "Whereas large online marketplaces offer lower prices, small boutique businesses offer personalized service. Which type of business is more likely to succeed over the next decade? (175–225 words)",
      modelAnswer: "Consumers today can choose between massive online marketplaces offering low prices and small boutique businesses providing personalized service. While giant e-commerce platforms will continue dominating everyday convenience shopping, I believe specialized boutique businesses are equally likely to thrive over the next decade by meeting emotional and quality-driven needs.\n\nUndoubtedly, large marketplaces excel at speed, vast selection, and competitive pricing thanks to huge economies of scale. For routine items like chargers, paper towels, or basic supplies, most buyers simply want the cheapest reliable option delivered fast. Therefore, small general stores rarely survive by competing strictly on price.\n\nHowever, boutique shops win loyalty in categories where trust, craftsmanship, and personal advice matter deeply—such as custom home design, tailored clothing, or specialty cafes. Customers increasingly appreciate talking directly with knowledgeable owners who remember their preferences and stand behind every product. Furthermore, digital tools and social media now allow small businesses to showcase their unique work globally without opening expensive storefronts.\n\nIn conclusion, the future of retail is not a winner-take-all market. Large platforms will own mass convenience, whereas smart boutique brands offering authentic quality and warm service will continue building devoted communities.",
      modelTr: "Büyük e-ticaret siteleri düşük fiyat ve hızda öne çıkarken butik işletmeler kişisel hizmet ve uzmanlıkla öne çıkar. Rutin ürünlerde dev platformlar baskın olsa da özgün ve özel hizmet sunan butik markalar önümüzdeki 10 yılda sadık müşteri kitlesiyle başarıya ulaşacaktır.",
      guidedSteps: ["1. Giriş: While giant platforms dominate ..., I believe boutiques ...","2. Büyük Sitelerin Gücü: Undoubtedly, large marketplaces excel at ...","3. Butik Avantajı (However): However, boutique shops win loyalty ...","4. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Kalite mi Fiyat mı?",
      prompt: "When buying an expensive item like a car or home furniture, do you prioritize the lowest price or long-term quality and service? Explain using contrast connectors.",
      modelAnswer: "When buying expensive items like home furniture, I definitely prioritize long-term quality and service over the lowest price. Although cheaper options look attractive at first, they often wear out quickly and cost more to replace. Paying a fair price for durable materials and helpful after-sales support always feels like the smarter choice."
    }
  },

  24: {
    day: 24, week: 4, title: "Connectors of Cause, Effect & Purpose (due to / consequently / so that)", category: "Connectors",
    lesson: {
      formula: "Sebep: Because/Since + Cümle  |  Due to/Owing to/Because of + İsim  |  Sonuç: Therefore/Consequently  |  Amaç: so that + can/will",
      rules: [
        "İsim öbeği öncesinde: 'Due to / Owing to / Because of' (Because of heavy traffic).",
        "Tam cümle öncesinde: 'Because / Since / As' (Since traffic was heavy).",
        "Amaç bildiren kalıplar: 'in order to / so as to + V1' veya 'so that + Özne + can/could/will'.",
        "'Therefore, Consequently, Thus, As a result' sonuç cümlesini başlatır (Writing'de C1 puanı kazandırır)."
      ],
      traps: [
        "'Because the inflation...' (YANLIŞ: fiil yok → 'Because of / Due to inflation').",
        "'Due to the driver was late...' (YANLIŞ: cümle var → 'Because the driver was late...')."
      ],
      examples: [
        { ok: true, text: "The shipment was rerouted owing to a landslide near Bolu Mountain.", note: "İsim öbeği → owing to." },
        { ok: true, text: "We digitized all manifests so that drivers can clear gates faster.", note: "Amaç → so that + can." },
        { ok: false, text: "We missed the ferry because the sudden port strike.", fix: "We missed the ferry because of the sudden port strike." },
        { ok: false, text: "He studies daily in order to he can pass iTEP.", fix: "He studies daily so that he can pass iTEP. (veya 'in order to pass')" }
      ]
    },
    questions: [
      { id: "d24q1", type: "completion", topic: "Connectors", q: "Several flights from Sabiha Gokcen were delayed ___ dense morning fog.", opts: ["because", "since", "due to", "therefore"], a: 2, whyCorrect: "'dense morning fog' isim öbeğidir → due to.", whyWrong: "'because' ve 'since' tam cümle gerektirir." },
      { id: "d24q2", type: "completion", topic: "Connectors", q: "We backed up our progress as a Base64 code ___ we could resume on any device.", opts: ["in order to", "due to", "so that", "because of"], a: 2, whyCorrect: "Arkasından 'we could resume' (özne+modal) geldiği için amaç bağlacı 'so that' olur.", whyWrong: "'in order to' doğrudan yalın fiil (V1) alır." },
      { id: "d24q3", type: "error", topic: "Connectors", q: "[A] Owing to [B] the warehouse was [C] at full capacity, [D] we rented temporary space.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'the warehouse was...' tam cümledir → 'Because / Since' (veya 'Owing to the fact that').", whyWrong: "B, C ve D doğrudur." },
      { id: "d24q4", type: "completion", topic: "Connectors", q: "Raw material prices surged by 20%; ___, the board approved a revised price list.", opts: ["because of", "consequently", "although", "in order to"], a: 1, whyCorrect: "İkinci cümle birinci cümlenin sonucudur → consequently.", whyWrong: "Diğerleri sonuç zarfı değildir." },
      { id: "d24q5", type: "completion", topic: "Connectors", q: "The engineer simplified the code ___ reduce page load times on older laptops.", opts: ["so that", "in order to", "because", "due to"], a: 1, whyCorrect: "Doğrudan yalın fiil ('reduce') önünde amaç kalıbı → 'in order to'.", whyWrong: "'so that' arkasından özne+fiil ister." },
      { id: "d24q6", type: "error", topic: "Connectors", q: "[A] The presentation [B] was postponed [C] because the [D] director's unexpected flight.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'the director's unexpected flight' isim öbeğidir → 'because of'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d24q7", type: "completion", topic: "Connectors", q: "___ the app requires zero external servers, it works smoothly behind corporate firewalls.", opts: ["Because of", "Due to", "Since", "Therefore"], a: 2, whyCorrect: "'Since' cümle başında 'için / -dığından' anlamında sebep cümlesi bağlar.", whyWrong: "'Because of/Due to' fiilsiz isim ister." },
      { id: "d24q8", type: "completion", topic: "Connectors", q: "The snow was ___ heavy that the municipality closed the mountain pass.", opts: ["such", "so", "too", "very"], a: 1, whyCorrect: "'so + sıfat ('heavy') + that' sonuç kalıbıdır.", whyWrong: "'such' isim öbeği ister ('such heavy snow that...')." }
    ],
    vocab: [
      { word: "stem from", tr: "-den kaynaklanmak", upgrade: "come from → stem from", ex: "Most billing errors stem from manual data entry." },
      { word: "catalyst", tr: "hızlandırıcı etken / tetikleyici", upgrade: "big push → catalyst", ex: "Rising fuel prices acted as a catalyst for route optimization." },
      { word: "yield", tr: "sonuç / getiri vermek", upgrade: "give → yield", ex: "Prepaying annually yields a real return above inflation." },
      { word: "prompt", tr: "harekete geçirmek / yol açmak", upgrade: "make happen → prompt", ex: "The tariff hike prompted customers to compare fiber ISPs." },
      { word: "conducive", tr: "elverişli / katkı sağlayan (+ to)", upgrade: "helpful for → conducive to", ex: "Quiet morning hours are conducive to deep study." }
    ],
    reading: {
      title: "Why Short Weekday Trips Cost Less",
      text: "Airlines use dynamic pricing algorithms that adjust ticket fares hourly based on seat demand. Because business travelers heavily book Monday mornings and Friday afternoons, fares on those days spike sharply. Consequently, travelers who schedule Tuesday-to-Wednesday trips frequently pay up to 40% less for identical routes. Furthermore, booking directly during off-peak seasons such as January or April allows travelers to stretch credit card reward points much further.",
      questions: [
        { id: "d24r1", q: "Why are Monday morning and Friday afternoon flights usually more expensive?", opts: ["Fuel costs more on Fridays", "Business travelers heavily book those times", "Airports charge extra fees", "Planes fly faster"], a: 1, evidence: "Because business travelers heavily book Monday mornings and Friday afternoons, fares on those days spike sharply.", why: "İş seyahatlerinin Pazartesi sabahı ve Cuma öğleden sonra yoğunlaşması fiyatları yükseltir." },
        { id: "d24r2", q: "How much can Tuesday-to-Wednesday travelers save?", opts: ["Up to 10%", "Up to 40%", "Up to 80%", "Nothing"], a: 1, evidence: "Consequently, travelers who schedule Tuesday-to-Wednesday trips frequently pay up to 40% less for identical routes.", why: "Salı–Çarşamba uçuşlarında %40'a kadar tasarruf edilebildiği belirtiliyor." }
      ]
    },
    listening: {
      title: "Cost-Cutting Briefing",
      script: "Due to higher highway tolls this quarter, our transport budget rose by six percent. Consequently, we reorganized western routes so that trucks return with partner cargo instead of running empty. As a result, we expect to recover the entire six percent increase by June.",
      questions: [
        { id: "d24l1", q: "What caused the 6% rise in the transport budget?", opts: ["New trucks", "Higher highway tolls", "Extra staff", "Office rent"], a: 1, why: "'Due to higher highway tolls' deniyor." },
        { id: "d24l2", q: "When does the team expect to recover the 6% increase?", opts: ["Next week", "By June", "By December", "Never"], a: 1, why: "'recover the entire six percent increase by June' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Gecikme Sebebi ve Önlem Maili",
      prompt: "Write a short email (50–75 words) using 'due to' and 'consequently' to inform a client about a two-hour delivery delay caused by highway maintenance.",
      modelAnswer: "Dear Client,\n\nI am writing to inform you of a minor schedule update for today's shipment. Due to unexpected highway maintenance near the bridge, our truck is moving more slowly than planned. Consequently, your delivery will arrive approximately two hours later than scheduled, around 4:00 PM. We apologize for the inconvenience and will update you immediately upon arrival.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Müşteri, Beklenmeyen otoyol bakımı nedeniyle aracımız planlanandan yavaş ilerliyor. Sonuç olarak teslimatınız yaklaşık 2 saat gecikmeli olarak 16:00 civarında ulaşacaktır.",
      guidedSteps: ["1. Bilgilendirme: I am writing to inform you of ...","2. Sebep (Due to): Due to ..., ...","3. Sonuç (Consequently): Consequently, your delivery will arrive ..."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Hafta İçi vs. Hafta Sonu Seyahat",
      prompt: "Do you prefer traveling on weekdays or weekends? Explain the reasons and effects on your trip.",
      modelAnswer: "I strongly prefer traveling on weekdays whenever possible. Because most people work during the week, airports, highways, and popular cafes are much quieter. As a result, ticket prices are often lower and the whole trip feels far more relaxing. Weekend travel usually means heavy traffic and long waiting lines everywhere."
    }
  },

  25: {
    day: 25, week: 4, title: "Prepositions of Time, Place & Collocations (in/on/at, by/until, Fiil+Edat)", category: "Prepositions",
    lesson: {
      formula: "Zaman: AT (saat) | ON (gün/tarih) | IN (ay/yıl)  ||  BY (en geç -e kadar) vs UNTIL (süreklilik: -e kadar)",
      rules: [
        "'By Friday' = en geç Cuma günü tamamlanacak tekil eylem (Submit the report by Friday).",
        "'Until Friday' = Cuma gününe kadar kesintisiz devam eden durum (The bay is closed until Friday).",
        "Sabit fiil+edat kalıpları: depend ON, responsible FOR, consist OF, focus ON, insist ON, specialize IN, comply WITH.",
        "Edat ALMAYAN fiiller: discuss (about YOK), enter (into YOK), reach (to YOK), attend (to YOK), emphasize (on YOK)."
      ],
      traps: [
        "'We discussed about the project' (YANLIŞ → 'We discussed the project').",
        "'Submit the file until 5:00 PM' (YANLIŞ → 'Submit the file BY 5:00 PM')."
      ],
      examples: [
        { ok: true, text: "All customs forms must be uploaded by 4:00 PM on Thursday.", note: "Son tarih → by; gün → on." },
        { ok: true, text: "Our division specializes in sustainable glass packaging for global brands.", note: "specialize in." },
        { ok: false, text: "The contract depends of our final transport quote.", fix: "The contract depends on our final transport quote." },
        { ok: false, text: "In the meeting, we emphasized on reducing empty miles.", fix: "In the meeting, we emphasized reducing empty miles." }
      ]
    },
    questions: [
      { id: "d25q1", type: "completion", topic: "Prepositions", q: "Please finalize the Q1 logistics report ___ 5:00 PM tomorrow so the CFO can review it.", opts: ["until", "by", "during", "on"], a: 1, whyCorrect: "Tekil teslim son tarihi ('en geç saat 5'e kadar') → 'by'.", whyWrong: "'until' kesintisiz süren durumlar içindir." },
      { id: "d25q2", type: "completion", topic: "Prepositions", q: "The port will remain closed ___ the storm passes tomorrow morning.", opts: ["by", "until", "at", "within"], a: 1, whyCorrect: "Kapalı kalma durumu kesintisiz devam ediyor → 'until'.", whyWrong: "'by' bitiş anında yapılan tekil eylemler içindir." },
      { id: "d25q3", type: "error", topic: "Prepositions", q: "[A] Yesterday afternoon, [B] the board discussed [C] about the new [D] warehouse investment.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'discuss' doğrudan nesne alır, 'about' almaz → 'discussed the new...'", whyWrong: "A, B ve D doğrudur." },
      { id: "d25q4", type: "completion", topic: "Prepositions", q: "Alex is directly responsible ___ domestic distribution across western Turkey.", opts: ["from", "of", "for", "with"], a: 2, whyCorrect: "Sabit kalıp: 'responsible for'.", whyWrong: "'responsible from' Türkçe '-den sorumlu' çeviri tuzağıdır." },
      { id: "d25q5", type: "completion", topic: "Prepositions", q: "The shipment consists ___ 24 shrink-wrapped pallets of amber glass bottles.", opts: ["from", "with", "of", "in"], a: 2, whyCorrect: "Sabit kalıp: 'consist of'.", whyWrong: "Diğer edatlar 'consist' ile kullanılmaz." },
      { id: "d25q6", type: "error", topic: "Prepositions", q: "[A] The express ferry [B] will reach to [C] Bandirma Port [D] at 11:30 AM.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'reach' fiili 'to' almaz → 'reach Bandirma Port'. ('arrive at' edat alır).", whyWrong: "A, C ve D doğrudur." },
      { id: "d25q7", type: "completion", topic: "Prepositions", q: "Our annual supplier summit will take place ___ May 12th ___ Istanbul.", opts: ["in / on", "on / in", "at / on", "on / at"], a: 1, whyCorrect: "Belirli tarih → ON May 12th; şehir → IN Istanbul.", whyWrong: "Diğer kombinasyonlar tarih/şehir kuralına uymaz." },
      { id: "d25q8", type: "completion", topic: "Prepositions", q: "The client insisted ___ receiving real-time GPS links for every export load.", opts: ["to", "on", "for", "with"], a: 1, whyCorrect: "Sabit kalıp: 'insist on + V-ing'.", whyWrong: "'insist to' yanlıştır." }
    ],
    vocab: [
      { word: "abide by", tr: "kurallara bağlı kalmak", upgrade: "follow → abide by", ex: "All drivers must abide by highway speed limits." },
      { word: "account for", tr: "açıklamak / payını oluşturmak", upgrade: "make up → account for", ex: "Fuel accounts for nearly 35% of domestic freight costs." },
      { word: "attribute to", tr: "-e bağlamak / dayandırmak", upgrade: "blame on → attribute to", ex: "We attribute the 99% punctuality rate to SAP automation." },
      { word: "cope with", tr: "başa çıkmak", upgrade: "handle → cope with", ex: "The depot coped with peak summer demand smoothly." },
      { word: "entail", tr: "gerektirmek / beraberinde getirmek", upgrade: "involve → entail", ex: "Exporting to the EU entails strict customs paperwork." }
    ],
    reading: {
      title: "The Role of Incoterms in Global Trade",
      text: "International trade contracts rely on standardized rules called Incoterms to define exactly when cost and risk transfer from seller to buyer. Under EXW (Ex Works), the buyer is responsible for transport from the factory gate onward. By contrast, under DDP (Delivered Duty Paid), the seller must comply with all customs rules and deliver goods directly to the buyer's warehouse. Selecting the right Incoterm prevents costly disputes over insurance and port duties.",
      questions: [
        { id: "d25r1", q: "Under EXW, who is responsible for transport from the factory gate?", opts: ["The seller", "The buyer", "The port authority", "Customs officials"], a: 1, evidence: "Under EXW (Ex Works), the buyer is responsible for transport from the factory gate onward.", why: "EXW'de fabrika kapısından itibaren nakliye sorumluluğu alıcıdadır." },
        { id: "d25r2", q: "What does DDP require the seller to do?", opts: ["Leave goods at the factory gate", "Handle customs and deliver directly to the buyer's warehouse", "Avoid insurance", "Use only trains"], a: 1, evidence: "By contrast, under DDP (Delivered Duty Paid), the seller must comply with all customs rules and deliver goods directly to the buyer's warehouse.", why: "DDP'de satıcı gümrük ve alıcı deposuna teslimi üstlenir." }
      ]
    },
    listening: {
      title: "Deadline Reminder",
      script: "Quick reminder team: our IT maintenance window runs until 2:00 PM on Saturday, so SAP will be offline until then. Make sure you upload all Monday dispatch schedules by 6:00 PM on Friday so nothing gets delayed.",
      questions: [
        { id: "d25l1", q: "Until when will SAP be offline on Saturday?", opts: ["Noon", "2:00 PM", "6:00 PM", "Midnight"], a: 1, why: "'runs until 2:00 PM on Saturday' deniyor." },
        { id: "d25l2", q: "By when must Monday dispatch schedules be uploaded?", opts: ["Saturday at 2:00 PM", "Friday at 6:00 PM", "Monday at 8:00 AM", "Thursday noon"], a: 1, why: "'by 6:00 PM on Friday' olarak belirtiliyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Küresel Tedarik Zinciri vs. Yerel Üretim",
      prompt: "Should countries depend on global supply chains for lower costs, or invest in local manufacturing to ensure resilience during crises? Support your opinion (175–225 words).",
      modelAnswer: "Globalized supply chains allowed businesses to cut costs for decades by manufacturing goods wherever wages and materials were cheapest. However, recent port disruptions, geopolitical conflicts, and unexpected shortages exposed how fragile distant routes can be. In my view, countries should reduce over-dependence on single global suppliers and invest strategically in balanced local manufacturing.\n\nFirst, pure cost-cutting ignores hidden crisis risks. When a factory depends entirely on overseas components, even a brief border closure can halt domestic production lines and cause massive revenue losses. Local production shortens lead times, lowers carbon emissions from long-distance shipping, and responds much faster to sudden changes in customer demand.\n\nAt the same time, producing absolutely everything locally is neither realistic nor affordable. Some raw materials exist only in specific regions, and global trade encourages innovation and keeps everyday products accessible for working families. Therefore, complete isolation would sharply raise prices.\n\nIn conclusion, the smartest strategy combines resilience with efficiency. Nations and companies should keep global partnerships for routine competitiveness while building reliable regional capacity for essential industries such as medicine, food, energy, and critical electronics.",
      modelTr: "Küresel tedarik zincirleri maliyeti düşürür ama krizlerde kırılgandır. Bence ülkeler her şeyi tek başına üretmek yerine kritik sektörlerde yerel kapasiteyi güçlendirip dengeli bir küresel-yerel model kurmalıdır.",
      guidedSteps: ["1. Giriş: In my view, countries should invest strategically in ...","2. Riskler: First, pure cost-cutting ignores ...","3. Denge: At the same time, producing everything locally ...","4. Sonuç: In conclusion, the smartest strategy combines ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Sorumluluk ve Zaman Yönetimi",
      prompt: "How do you make sure you meet tight deadlines when several urgent tasks happen at the same time?",
      modelAnswer: "When several urgent tasks arrive at the same time, I first list them quickly and rank them by real impact and deadline. Then I turn off notifications and finish the highest-priority task completely before touching the next one. If a deadline genuinely cannot be met, I communicate early rather than waiting until the last minute."
    }
  },

  26: {
    day: 26, week: 4, title: "Comparisons, Superlatives & Parallelism (the more... the more, Paralel Yapı)", category: "Comparisons",
    lesson: {
      formula: "The + Comp ..., the + Comp ...  |  Paralel Yapı: A, B, and C aynı gramer türünde olmalı (V-ing, V-ing, and V-ing)",
      rules: [
        "'More' ve '-er' ASLA yan yana gelmez ('more faster' YANLIŞ → 'much faster').",
        "Paralel artış: 'The earlier we depart, the sooner we arrive.'",
        "Paralel yapı (iTEP'in favori Error ID sorusu!): 'Our job requires planning routes, auditing costs, and negotiating (NOT to negotiate!) contracts.'",
        "Eşit kıyaslama: 'as + sıfat/zarf + as' ('twice as fast as', 'not as expensive as')."
      ],
      traps: [
        "'He likes swimming, camping, and to ride his motorcycle' (Paralel bozuk! → '...and riding his motorcycle').",
        "'This route is more shorter than the highway' (YANLIŞ → 'much shorter than')."
      ],
      examples: [
        { ok: true, text: "The more accurately we forecast demand, the lower our storage costs become.", note: "The + comp, the + comp." },
        { ok: true, text: "Effective logistics relies on accurate data, reliable carriers, and clear communication.", note: "Sıfat+İsim paralel dizisi." },
        { ok: false, text: "Air cargo is three times more faster than trucking.", fix: "Air cargo is three times faster than trucking." },
        { ok: false, text: "The system helps us track stock, cutting errors, and to save fuel.", fix: "The system helps us track stock, cut errors, and save fuel." }
      ]
    },
    questions: [
      { id: "d26q1", type: "completion", topic: "Comparisons", q: "The earlier you reserve weekday domestic flights, ___ the fare tends to be.", opts: ["lowest", "the lower", "more low", "as lower"], a: 1, whyCorrect: "'The + comparative, the + comparative' kalıbı → 'the lower'.", whyWrong: "Superlative ('lowest') ve 'more low' bu kalıba uymaz." },
      { id: "d26q2", type: "error", topic: "Comparisons", q: "[A] The new SAP interface [B] is significantly [C] more faster [D] than the legacy version.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'more' + '-er' birlikte kullanılmaz → 'faster' (veya 'much faster').", whyWrong: "A, B ve D doğrudur." },
      { id: "d26q3", type: "completion", topic: "Comparisons", q: "A successful supply chain chief must be analytical, decisive, and ___.", opts: ["communicating well", "adaptable", "to adapt", "adaptability"], a: 1, whyCorrect: "Paralel yapı: sıfat (analytical), sıfat (decisive), ve sıfat ('adaptable').", whyWrong: "Diğer şıklar fiil/isim olup sıfat paralelliğini bozar." },
      { id: "d26q4", type: "error", topic: "Comparisons", q: "[A] Our weekly routine [B] includes reviewing KPIs, [C] inspecting pallets, and [D] to audit carrier invoices.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Paralel yapı: reviewing, inspecting, and 'auditing'.", whyWrong: "'to audit' V-ing paralelliğini bozar." },
      { id: "d26q5", type: "completion", topic: "Comparisons", q: "Our Gebze facility processes twice ___ daily volume as the older depot.", opts: ["more", "as much", "so much", "the most"], a: 1, whyCorrect: "Kat kıyaslaması: 'twice as much + sayılamayan isim + as'.", whyWrong: "'more' 'as' ile değil 'than' ile kullanılır." },
      { id: "d26q6", type: "completion", topic: "Comparisons", q: "Of the three regional carriers we tested, Atlas Transport proved to be ___.", opts: ["more reliable", "the most reliable", "most reliably", "as reliable"], a: 1, whyCorrect: "Üç seçenek ('Of the three') arasında en üstünlük → 'the most reliable'.", whyWrong: "İki seçenek olsaydı 'the more reliable' olurdu; üçte superlative gerekir." },
      { id: "d26q7", type: "error", topic: "Comparisons", q: "[A] The diesel engine [B] is not only fuel-efficient [C] but also [D] has durability.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'not only [sıfat] but also [sıfat]' paralel olmalıdır → 'durable'.", whyWrong: "'has durability' sıfat paralelliğini bozar." },
      { id: "d26q8", type: "completion", topic: "Comparisons", q: "The climate in Bolu is considerably cooler ___ that of Istanbul in July.", opts: ["from", "as", "than", "like"], a: 2, whyCorrect: "Karşılaştırma ('cooler') 'than' alır ('than that of Istanbul').", whyWrong: "'from/as/like' comparative sıfatla kullanılmaz." }
    ],
    vocab: [
      { word: "marginally", tr: "çok az / kıl payı", upgrade: "a little → marginally", ex: "Route B is marginally faster than Route A." },
      { word: "exponentially", tr: "katlanarak / üstel olarak", upgrade: "very fast → exponentially", ex: "Storage complexity grows exponentially with SKU count." },
      { word: "comparable", tr: "kıyaslanabilir / benzer düzeyde", upgrade: "similar → comparable", ex: "Kablonet offers comparable stability at a lower monthly fee." },
      { word: "outperform", tr: "daha iyi performans göstermek", upgrade: "beat → outperform", ex: "Precious metal funds outperformed cash during high inflation." },
      { word: "parity", tr: "eşitlik / denklik", upgrade: "being equal → parity", ex: "EVs are approaching price parity with diesel models." }
    ],
    reading: {
      title: "Comparing Rail, Road, and Sea Freight",
      text: "Selecting the optimal freight mode requires balancing speed, cost, and reliability. Sea shipping is by far the most economical option for intercontinental bulk cargo, yet it is also the slowest. Road trucking offers superior door-to-door convenience for domestic routes under 1,000 kilometers. Rail freight sits between the two: the heavier the cargo and the longer the inland distance, the more competitive rail becomes in both cost and carbon footprint.",
      questions: [
        { id: "d26r1", q: "Which mode is the most economical for intercontinental bulk cargo?", opts: ["Road trucking", "Sea shipping", "Air freight", "Scooters"], a: 1, evidence: "Sea shipping is by far the most economical option for intercontinental bulk cargo, yet it is also the slowest.", why: "Kıtalararası dökme yükte en ekonomik seçenek denizyolu olarak veriliyor." },
        { id: "d26r2", q: "When does rail freight become increasingly competitive?", opts: ["For very light, short deliveries", "As cargo gets heavier and inland distances get longer", "Only in summer", "For island cities"], a: 1, evidence: "Rail freight sits between the two: the heavier the cargo and the longer the inland distance, the more competitive rail becomes in both cost and carbon footprint.", why: "Yük ağırlaştıkça ve karasal mesafe uzadıkça demiryolu rekabetçi hale gelir." }
      ]
    },
    listening: {
      title: "Comparing Two Laptops",
      script: "If we compare the upgraded laptop with the company computer, the personal Lenovo is much freer for installing study tools, whereas the corporate HP has a faster processor. Still, the lighter the web app we build, the smoother it runs on both machines.",
      questions: [
        { id: "d26l1", q: "What advantage does the corporate HP have?", opts: ["No firewall", "A faster processor", "Bigger screen", "Lower weight"], a: 1, why: "'the corporate HP has a faster processor' deniyor." },
        { id: "d26l2", q: "What makes the web app run smoother on both machines?", opts: ["Adding heavy videos", "Making it lighter", "Using external CDNs", "Installing Java"], a: 1, why: "'the lighter the web app we build, the smoother it runs' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: İki Taşıyıcı Kıyas Özeti",
      prompt: "Write a brief email (50–75 words) to your manager comparing two carriers—one cheaper but slower, the other slightly pricier but far more reliable—and recommend your choice.",
      modelAnswer: "Hi Manager,\n\nI have compared our two carrier options for the Izmir route. Carrier A offers a slightly lower price, but its transit time is slower and less predictable. In contrast, Carrier B is 6% more expensive yet far more reliable, achieving 99% on-time delivery. I recommend choosing Carrier B to protect our customer commitments and avoid costly delays.\n\nBest,\nDeniz",
      modelTr: "Merhaba Müdürüm, İzmir hattı için iki taşıyıcıyı karşılaştırdım. A daha ucuz ama daha yavaş. B ise %6 daha pahalı olmasına rağmen çok daha güvenilir (%99 zamanında). Müşteri taahhütlerini korumak için B'yi öneriyorum.",
      guidedSteps: ["1. Karşılaştırma: Carrier A offers ..., but ...","2. Zıtlık (In contrast): In contrast, Carrier B is ...","3. Öneri: I recommend choosing ..."]
    },
    speaking: {
      part: 1,
      title: "Part 1: İki Ulaşım Aracını Kıyasla",
      prompt: "Compare commuting by motorcycle/scooter with commuting by car in a big city like Istanbul.",
      modelAnswer: "In a huge city like Istanbul, riding a scooter is much faster and easier to park than driving a car during rush hour. It also uses far less fuel. On the other hand, a car is clearly safer and much more comfortable in heavy rain or cold winter mornings. Overall, each option works best for different weather conditions."
    }
  },

  27: {
    day: 27, week: 4, title: "Inversion, Emphasis & Subjunctive (Not only did..., Rarely have..., Essential that...)", category: "Inversion",
    lesson: {
      formula: "Olumsuz/Kısıtlayıcı Başta + Yardımcı Fiil + Özne + Fiil  ||  Subjunctive: It is essential/vital that + Özne + V1 (yalın!)",
      rules: [
        "Cümle başında 'Not only, Never, Rarely, Seldom, Little, Under no circumstances, Only after' varsa soru gibi devrik yap: 'Not only DID he cut costs...'",
        "'Only after + olay' devrikliği ANA CÜMLEDE yapar: 'Only after we audited SAP did we find the bug.'",
        "Subjunctive (C1 iTEP bombası!): 'suggest, recommend, insist, demand, it is essential/crucial that + Özne + YALIN FİİL (he BE, she SUBMIT — '-s' veya 'is' yok!)."
      ],
      traps: [
        "'It is essential that every driver checks...' (Subjunctive: 'check' — '-s' düşer!)",
        "'Never I have seen...' (YANLIŞ → 'Never have I seen...')."
      ],
      examples: [
        { ok: true, text: "Not only did the new route cut fuel usage, but it also improved on-time rates.", note: "Not only + did + özne + V1." },
        { ok: true, text: "It is essential that every export shipment be inspected prior to sealing.", note: "Subjunctive Passive: 'be inspected'." },
        { ok: false, text: "Seldom the factory experiences such intense summer demand.", fix: "Seldom does the factory experience such intense summer demand." },
        { ok: false, text: "The director insisted that the report is submitted by noon.", fix: "The director insisted that the report be submitted by noon." }
      ]
    },
    questions: [
      { id: "d27q1", type: "completion", topic: "Inversion", q: "Not only ___ our delivery speed, but the new SAP workflow also eliminated paper waste.", opts: ["it improved", "did it improve", "improved it", "was it improve"], a: 1, whyCorrect: "'Not only' başta → devrik yapı: 'did it improve'.", whyWrong: "Düz sıralı şıklar devriklik kuralını bozar." },
      { id: "d27q2", type: "completion", topic: "Inversion", q: "It is vital that the customs broker ___ the revised manifest before 4:00 PM.", opts: ["submits", "submit", "submitted", "submitting"], a: 1, whyCorrect: "Subjunctive: 'It is vital that + özne + yalın fiil (submit)' — tekil öznede bile '-s' almaz!", whyWrong: "'submits' subjunctive kuralında elenir." },
      { id: "d27q3", type: "error", topic: "Inversion", q: "[A] Rarely [B] our logistics team [C] has encountered [D] such a complex border regulation.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Rarely' cümle başındaysa devrik olur → 'has our logistics team encountered'.", whyWrong: "A ve D doğrudur." },
      { id: "d27q4", type: "completion", topic: "Inversion", q: "Under no circumstances ___ unauthorized personnel enter the furnace control room.", opts: ["should", "they should", "are", "must be"], a: 0, whyCorrect: "Olumsuz ifade başta → modal başa gelir: 'should unauthorized personnel enter'.", whyWrong: "'they should' fazladan özne ve düz sıradır." },
      { id: "d27q5", type: "completion", topic: "Inversion", q: "The safety inspector recommended that all damaged pallets ___ immediately.", opts: ["are replaced", "be replaced", "were replaced", "replacing"], a: 1, whyCorrect: "Edilgen Subjunctive: 'recommend that + özne + be + V3' → 'be replaced'.", whyWrong: "'are/were replaced' subjunctive'de standart değildir." },
      { id: "d27q6", type: "completion", topic: "Inversion", q: "Only after the audit ended ___ the source of the inventory mismatch.", opts: ["the team discovered", "did the team discover", "discovered the team", "has the team discovered"], a: 1, whyCorrect: "'Only after + yan cümle' sonrası ana cümle devrik olur → 'did the team discover'.", whyWrong: "'the team discovered' devrik değildir." },
      { id: "d27q7", type: "error", topic: "Inversion", q: "[A] Little [B] they knew [C] that fuel prices would [D] spike the very next week.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Little' olumsuz anlamda baştaysa devrik olur → 'did they know'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d27q8", type: "completion", topic: "Inversion", q: "Seldom ___ such seamless coordination between manufacturing and shipping.", opts: ["we have witnessed", "have we witnessed", "witnessed we", "we witnessed"], a: 1, whyCorrect: "'Seldom' başta → 'have we witnessed'.", whyWrong: "Düz sıralar yanlıştır." }
    ],
    vocab: [
      { word: "imperative", tr: "elzem / kesinlikle zorunlu", upgrade: "very important → imperative", ex: "It is imperative that all drivers verify load weights." },
      { word: "unprecedented", tr: "eşi benzeri görülmemiş", upgrade: "never seen before → unprecedented", ex: "Rarely have markets faced such unprecedented volatility." },
      { word: "stringent", tr: "sıkı / katı", upgrade: "very strict → stringent", ex: "Stringent quality checks protect brand reputation." },
      { word: "paramount", tr: "en üstün / birinci öncelikli", upgrade: "top → paramount", ex: "Worker safety is of paramount importance in glass plants." },
      { word: "underscore", tr: "altını çizmek / vurgulamak", upgrade: "highlight → underscore", ex: "The delay underscored the need for backup carriers." }
    ],
    reading: {
      title: "High-Reliability Organizations (HROs)",
      text: "Industries such as aviation, nuclear power, and continuous glass manufacturing operate as High-Reliability Organizations. Under no circumstances can these sectors tolerate careless shortcuts, because a single furnace shutdown or routing failure triggers massive losses. Management experts emphasize that it is imperative that frontline staff feel empowered to halt operations the moment they spot an anomaly. Only after a culture of psychological safety is built do error rates truly approach zero.",
      questions: [
        { id: "d27r1", q: "Why can High-Reliability Organizations not tolerate shortcuts?", opts: ["Because profits are small", "Because a single failure can trigger massive losses", "Because workers prefer slow pace", "Because laws forbid fast work"], a: 1, evidence: "Under no circumstances can these sectors tolerate careless shortcuts, because a single furnace shutdown or routing failure triggers massive losses.", why: "Tek bir arızanın devasa kayıplara yol açması nedeniyle kestirme yollara izin verilmez." },
        { id: "d27r2", q: "When do error rates truly approach zero according to experts?", opts: ["When fines increase", "Only after a culture of psychological safety is built", "When shifts get longer", "When automation replaces everyone"], a: 1, evidence: "Only after a culture of psychological safety is built do error rates truly approach zero.", why: "Psikolojik güvenlik kültürü kurulduktan sonra hata oranları sıfıra yaklaşır." }
      ]
    },
    listening: {
      title: "Executive Safety Directive",
      script: "Team, let me be crystal clear. Under no circumstances should any truck leave Bay 1 without a verified weight ticket. Not only does overloading risk severe highway fines, but it also endangers our drivers. It is essential that every shift supervisor sign off on the checklist tonight.",
      questions: [
        { id: "d27l1", q: "What are two risks of overloading mentioned by the speaker?", opts: ["Slow Wi-Fi and late lunch", "Severe highway fines and endangering drivers", "Higher rent and bad weather", "Lost keys and flat batteries"], a: 1, why: "'risk severe highway fines' ve 'endangers our drivers' deniyor." },
        { id: "d27l2", q: "Who must sign off on the checklist tonight?", opts: ["External clients", "Every shift supervisor", "IT support", "Security interns"], a: 1, why: "'every shift supervisor sign off' ifadesi geçer." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: İş Güvenliği vs. Teslimat Hızı",
      prompt: "In high-pressure industries, companies sometimes face tension between meeting tight delivery deadlines and following strict safety protocols. Should safety always override speed, even at high financial cost? (175–225 words)",
      modelAnswer: "In fast-moving sectors such as logistics, construction, and manufacturing, leaders constantly balance tight delivery promises against strict safety rules. Although missing deadlines can hurt short-term profits, I firmly believe that safety must always override speed regardless of the financial cost.\n\nFirst, protecting human life is an absolute moral duty that cannot be measured in money. Rushing workers to skip mandatory checks or drive while exhausted dramatically increases the risk of severe injuries. No urgent shipment or quarterly bonus is ever worth putting an employee or public bystander in danger.\n\nSecond, prioritizing safety actually protects long-term financial health. A single preventable accident often causes months of legal investigations, expensive insurance claims, damaged equipment, and halted production—costs far higher than delivering one order a few hours late. Moreover, companies known for caring deeply about safety attract more skilled workers and earn stronger trust from global clients.\n\nIn conclusion, speed matters in business, but true operational excellence never compromises well-being. Strong managers build realistic schedules and clear backup plans so teams can deliver efficiently without ever taking dangerous shortcuts.",
      modelTr: "Yüksek baskılı sektörlerde teslimat hızı ve iş güvenliği çatışabilir. Bence güvenlik her koşulda hızın önünde gelmelidir; hem insani sorumluluk hem de uzun vadeli maliyet ve itibar açısından tek doğru yaklaşım budur.",
      guidedSteps: ["1. Giriş: Although missing deadlines hurts, I firmly believe ...","2. İnsani Neden: First, protecting human life ...","3. Ekonomik Neden: Second, prioritizing safety actually ...","4. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: C1 Vurgulu Sunum",
      prompt: "Explain one change in your industry that not only improved efficiency but also raised quality standards.",
      modelAnswer: "One change in our operations that improved both speed and quality is using barcode scanning instead of manual paper lists. Not only did digital scanning cut loading time significantly, but it also almost completely eliminated wrong-pallet mistakes. Workers feel less stressed, and customers receive accurate shipments every time."
    }
  },

  28: {
    day: 28, week: 4, isBossFight: true, title: "4. Hafta Kriz Simülasyonu (Boss Fight 4) & Karma Test", category: "Week 4 Review",
    bossScenario: {
      title: "KRİZ SENARYOSU: Yıl Sonu Bütçe Denetimi & Lojistik Maliyet Savunması",
      brief: "Üst yönetim yakıt ve otoyol zamları yüzünden %9 artan lojistik bütçesini sorguluyor. Subject-Verb Agreement, Contrast/Cause-Effect bağlaçları, Prepositions, Comparisons ve C1 Inversion/Subjunctive ile veriye dayalı savunmanı yap!"
    },
    lesson: {
      formula: "Boss Fight 4: S-V Agreement + Bağlaçlar + Edatlar + Kıyaslama/Paralellik + Inversion/Subjunctive",
      rules: [
        "15 soruluk Hafta 4 Karma Testini sıfır hataya yakın bitir.",
        "Reading & Listening'deki CFO bütçe raporunu analiz et.",
        "Writing & Speaking'de en az 1 Inversion ('Not only did...') ve 1 Contrast ('Despite...') kullanarak üst yönetime sunum yap."
      ],
      traps: ["'Despite of', 'because + isim', 'discuss about', 'more faster' ve 'Never I have' tuzaklarını tek tek ele!"],
      examples: [
        { ok: true, text: "Despite a 15% diesel hike, our team kept total unit cost growth under 4%.", note: "Contrast + veri." },
        { ok: true, text: "Not only did backhaul matching cut empty miles, but it also offset highway toll increases.", note: "C1 Inversion." }
      ]
    },
    questions: [
      { id: "d28q1", type: "completion", topic: "Subject-Verb Agreement", q: "The number of empty return trips ___ dropped by 22% since we launched backhaul matching.", opts: ["have", "has", "are", "were"], a: 1, whyCorrect: "'The number of' tekil fiil alır → has.", whyWrong: "Çoğul fiiller hatalıdır." },
      { id: "d28q2", type: "error", topic: "Subject-Verb Agreement", q: "[A] The logistics director, [B] along with two analysts, [C] are preparing [D] the budget defense.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Özne 'The logistics director' (tekil) → 'is preparing'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d28q3", type: "completion", topic: "Connectors", q: "___ the sharp jump in bridge tolls, unit shipping costs stayed below the inflation rate.", opts: ["Although", "Despite", "Because", "Whereas"], a: 1, whyCorrect: "İsim öbeği + zıtlık → Despite.", whyWrong: "'Although/Whereas' fiilli cümle ister." },
      { id: "d28q4", type: "error", topic: "Connectors", q: "[A] Despite of [B] our careful planning, [C] winter snow delayed [D] three Anatolian trucks.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "'Despite' 'of' almaz → 'Despite'.", whyWrong: "B, C ve D doğrudur." },
      { id: "d28q5", type: "completion", topic: "Connectors", q: "Highway tolls rose sharply; ___, we shifted heavy pallets to intermodal rail.", opts: ["because of", "consequently", "although", "despite"], a: 1, whyCorrect: "Sonuç geçiş zarfı → consequently.", whyWrong: "Diğerleri sonuç zarfı değildir." },
      { id: "d28q6", type: "completion", topic: "Connectors", q: "We consolidated regional orders ___ we could eliminate half-empty trucks.", opts: ["in order to", "due to", "so that", "because of"], a: 2, whyCorrect: "Arkasından özne+fiil ('we could') geldiği için → 'so that'.", whyWrong: "'in order to' V1 alır." },
      { id: "d28q7", type: "completion", topic: "Prepositions", q: "Please submit all Q4 expense sheets ___ 3:00 PM on Friday.", opts: ["until", "by", "in", "from"], a: 1, whyCorrect: "Son teslim tarihi → by.", whyWrong: "'until' süren durum içindir." },
      { id: "d28q8", type: "error", topic: "Prepositions", q: "[A] During the review, [B] the CFO emphasized [C] on keeping [D] fixed overhead flat.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'emphasize' 'on' almaz → 'emphasized keeping'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d28q9", type: "completion", topic: "Prepositions", q: "Our western hub is responsible ___ serving 120 retail and industrial clients.", opts: ["from", "of", "for", "at"], a: 2, whyCorrect: "'responsible for'.", whyWrong: "Diğer edatlar yanlıştır." },
      { id: "d28q10", type: "completion", topic: "Comparisons", q: "The more loads we consolidate, ___ our cost per glass pallet becomes.", opts: ["lowest", "the lower", "more low", "as low"], a: 1, whyCorrect: "'The more..., the lower...'", whyWrong: "Diğerleri paralel artış kuralına uymaz." },
      { id: "d28q11", type: "error", topic: "Comparisons", q: "[A] Our action plan [B] focuses on cutting waste, [C] improving speed, and [D] to train drivers.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Paralellik: cutting, improving, and 'training'.", whyWrong: "'to train' paralelliği bozar." },
      { id: "d28q12", type: "completion", topic: "Inversion", q: "Not only ___ the 9% toll impact, but we also raised on-time delivery to 98.5%.", opts: ["we offset", "did we offset", "offset we", "have offset we"], a: 1, whyCorrect: "'Not only' başta → 'did we offset'.", whyWrong: "Düz sıralı şıklar yanlıştır." },
      { id: "d28q13", type: "completion", topic: "Inversion", q: "It is imperative that every regional hub ___ its monthly fuel report accurately.", opts: ["files", "file", "filed", "filing"], a: 1, whyCorrect: "Subjunctive → yalın fiil 'file'.", whyWrong: "Tekil '-s' subjunctive yapıda düşer." },
      { id: "d28q14", type: "error", topic: "Inversion", q: "[A] Never [B] the division has [C] achieved such high [D] fleet utilization.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Never' başta → 'has the division'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d28q15", type: "completion", topic: "Connectors", q: "The delivery delay was ___ an unexpected snow closure on the highway.", opts: ["because", "due to", "since", "although"], a: 1, whyCorrect: "İsim öbeği önünde 'be + due to'.", whyWrong: "'because/since' cümle ister." }
    ],
    vocab: [
      { word: "offset", tr: "dengelemek / telafi etmek", upgrade: "balance out → offset", ex: "Backhaul savings offset 60% of the toll hike." },
      { word: "utilization", tr: "kapasite kullanım oranı", upgrade: "use rate → utilization", ex: "Fleet utilization climbed from 81% to 92%." },
      { word: "variance", tr: "sapma / bütçe farkı", upgrade: "difference → variance", ex: "We explained the 4% budget variance with objective data." },
      { word: "justify", tr: "gerekçelendirmek / haklı çıkarmak", upgrade: "explain why → justify", ex: "Data easily justified investing in automated scanners." },
      { word: "rigorous", tr: "titiz / sıkı", upgrade: "very careful → rigorous", ex: "Rigorous cost auditing protected quarterly margins." }
    ],
    reading: {
      title: "Q4 Budget Variance Memo (#FIN-902)",
      text: "Although national diesel prices and highway tolls rose by 14% over the past six months, our domestic logistics budget increased by only 4.2%. This favorable variance stems from three targeted measures: consolidating partial Anatolian loads, expanding backhaul partnerships, and renegotiating standby carrier rates. Not only did these actions save 3.8 million liras, but they also elevated on-time delivery from 95% to 98.4%.",
      questions: [
        { id: "d28r1", q: "By how much did the domestic logistics budget rise despite a 14% external cost jump?", opts: ["14%", "9%", "4.2%", "0%"], a: 2, evidence: "Although national diesel prices and highway tolls rose by 14% over the past six months, our domestic logistics budget increased by only 4.2%.", why: "Dış maliyetler %14 artarken bütçe sadece %4.2 arttı." },
        { id: "d28r2", q: "What happened to on-time delivery alongside the 3.8M TL savings?", opts: ["It fell to 90%", "It rose from 95% to 98.4%", "It stayed unchanged", "It was not tracked"], a: 1, evidence: "Not only did these actions save 3.8 million liras, but they also elevated on-time delivery from 95% to 98.4%.", why: "Zamanında teslimat oranı %95'ten %98.4'e yükseldi." }
      ]
    },
    listening: {
      title: "CFO Pre-Board Feedback",
      script: "Alex, your numbers are solid. During tomorrow's board meeting, start directly with the contrast: external fuel and tolls jumped fourteen percent, yet our unit cost only moved four percent. Keep your explanation concise and emphasize that fleet utilization reached ninety-two percent.",
      questions: [
        { id: "d28l1", q: "How does the CFO suggest starting tomorrow's board presentation?", opts: ["With an apology", "Directly with the 14% vs 4% cost contrast", "With a 10-minute history", "By discussing office rent"], a: 1, why: "'start directly with the contrast: external fuel and tolls jumped fourteen percent, yet our unit cost only moved four percent' deniyor." },
        { id: "d28l2", q: "What fleet utilization figure should be emphasized?", opts: ["81%", "88%", "92%", "98%"], a: 2, why: "'fleet utilization reached ninety-two percent' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Boss Fight Writing: CFO'ya Özet Bütçe Notu",
      prompt: "Write a sharp, data-driven executive email (50–75 words) to the CFO summarizing how load consolidation and backhauls offset the 14% toll/fuel increase.",
      modelAnswer: "Dear CFO,\n\nDespite a 14% increase in toll and fuel rates this quarter, our team successfully protected the Q4 logistics budget. By consolidating partial regional loads and securing paid return backhauls, we reduced empty truck mileage by 18%. Consequently, total cost per pallet rose by only 2.1%, well below the market average. I am happy to share the full sheet.\n\nBest regards,\nDeniz",
      modelTr: "Sayın CFO, %14'lük yakıt/geçiş artışına rağmen yük birleştirme ve dönüş yükleri sayesinde boş kilometreleri %18 azalttık. Sonuç olarak palet başı maliyet sadece %2.1 arttı.",
      guidedSteps: ["1. Zıtlık (Despite): Despite a 14% increase ..., we ...","2. Aksiyon: By consolidating ..., we reduced ...","3. Sonuç (Consequently): Consequently, total cost rose by only ..."]
    },
    speaking: {
      part: 2,
      title: "Boss Fight Speaking: Yönetim Kuruluna 60 sn Bütçe Savunması",
      prompt: "Deliver a 60-second executive defense of your Q4 logistics budget using contrast ('Despite...'), cause-effect ('Consequently...'), and one inversion ('Not only did...').",
      modelAnswer: "Despite a fourteen percent jump in fuel and toll expenses, our fourth-quarter logistics budget stayed strictly under control. Not only did we consolidate regional deliveries, but we also expanded paid backhaul trips. Consequently, empty truck mileage dropped by eighteen percent, keeping net cost per pallet nearly flat compared to last year."
    }
  }
});
