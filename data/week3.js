window.ITEP_DATA = window.ITEP_DATA || { days: {} };

Object.assign(window.ITEP_DATA.days, {
  15: {
    day: 15, week: 3, title: "Passive Voice (Tüm Zamanlarda & İş Raporlarında Edilgen Çatı)", category: "Passive Voice",
    lesson: {
      formula: "Etkilenen Özne + be (uygun zaman) + V3  |  Continuous: is/was being V3  |  Perfect: has/had been V3",
      rules: [
        "Cümle başındaki özne işi kendi yapamıyorsa (shipment, report, glass, policy) fiil edilgen (be + V3) olur.",
        "Modal + Passive: 'must be verified', 'should be shipped', 'can be automated'.",
        "'Happen, occur, arrive, consist, exist' gibi geçişsiz fiiller ASLA edilgen ('was happened' YANLIŞ!) yapılmaz."
      ],
      traps: [
        "'The accident was happened yesterday' (YANLIŞ) → 'The accident happened yesterday.'",
        "Continuous edilgende 'being' kelimesini unutmak ('The truck is loading' yerine 'The truck is being loaded')."
      ],
      examples: [
        { ok: true, text: "Every export pallet is scanned in SAP before being loaded onto the trailer.", note: "Geniş zaman + V-ing edilgen." },
        { ok: true, text: "The new logistics dashboard is currently being tested by key users.", note: "Şimdiki zaman edilgen (is being tested)." },
        { ok: false, text: "The delay was occurred due to heavy snow in Bolu.", fix: "The delay occurred due to heavy snow in Bolu." },
        { ok: false, text: "All invoices must approve before Friday afternoon.", fix: "All invoices must be approved before Friday afternoon." }
      ]
    },
    questions: [
      { id: "d15q1", type: "completion", topic: "Passive Voice", q: "All fragile glass containers ___ thoroughly inspected before leaving the manufacturing line.", opts: ["inspect", "are", "have", "being"], a: 1, whyCorrect: "Cümlede 'inspected' (V3) zaten var; geniş zaman edilgen için 'are' gerekir.", whyWrong: "'have' aktif geçmiş yapar; 'being' tek başına yüklem olamaz." },
      { id: "d15q2", type: "completion", topic: "Passive Voice", q: "At this exact moment, the revised tariff file ___ uploaded to the ERP portal.", opts: ["is", "is being", "has", "was"], a: 1, whyCorrect: "'At this exact moment' şimdiki zaman edilgen ister → 'is being uploaded'.", whyWrong: "'is uploaded' genel rutin bildirir; 'has' aktif kalır." },
      { id: "d15q3", type: "error", topic: "Passive Voice", q: "[A] A sudden power outage [B] was occurred [C] at the depot [D] around 3:00 AM.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'occur' geçişsiz fiildir, edilgen yapılamaz → 'occurred'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d15q4", type: "completion", topic: "Passive Voice", q: "Customs declarations must ___ digitally at least six hours prior to departure.", opts: ["submit", "be submitted", "submitted", "be submitting"], a: 1, whyCorrect: "Modal + Edilgen: 'must be submitted'.", whyWrong: "Diğer şıklar edilgen yapıyı tamamlamaz." },
      { id: "d15q5", type: "completion", topic: "Passive Voice", q: "Since January, over 10,000 pallets ___ safely transported without breakage.", opts: ["have", "have been", "were", "are being"], a: 1, whyCorrect: "'Since January' + Edilgen → Present Perfect Passive: 'have been transported'.", whyWrong: "'were' 'since' ile kullanılmaz; 'have' aktiftir." },
      { id: "d15q6", type: "error", topic: "Passive Voice", q: "[A] The final audit [B] report will send [C] to the board [D] by the logistics chief.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'by the logistics chief' edilgenlik gösterir → 'will be sent'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d15q7", type: "completion", topic: "Passive Voice", q: "The warehouse roof ___ repaired when the heavy rain started.", opts: ["was being", "was", "is being", "has been"], a: 0, whyCorrect: "Geçmişte süren edilgen eylem ('when... started') → 'was being repaired'.", whyWrong: "'is being' şimdiki zamandır." },
      { id: "d15q8", type: "error", topic: "Passive Voice", q: "[A] The parcel [B] was arrived [C] at the Izmir branch [D] before noon.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'arrive' geçişsiz fiildir; 'was arrived' yanlıştır → 'arrived'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "dispatch", tr: "sevk etmek / yola çıkarmak", upgrade: "send out → dispatch", ex: "Urgent orders are dispatched within four hours." },
      { word: "caliber", tr: "kalite düzeyi / standart", upgrade: "quality → caliber", ex: "Only high-caliber carriers are approved for export." },
      { word: "audit", tr: "denetlemek / teftiş", upgrade: "check closely → audit", ex: "Safety records are audited twice a year." },
      { word: "mandate", tr: "zorunlu kılmak / yetki", upgrade: "order → mandate", ex: "EU rules mandate digital traceability for packaging." },
      { word: "consolidate", tr: "birleştirmek / konsolide etmek", upgrade: "combine → consolidate", ex: "Small loads are consolidated at the regional hub." }
    ],
    reading: {
      title: "Automated Quality Control in Glass Manufacturing",
      text: "In modern glass packaging plants, thousands of bottles are produced every hour at extreme temperatures. Because tiny cracks cannot be reliably detected by the human eye at high speeds, optical inspection cameras are installed along every conveyor line. Each bottle is rotated and photographed from multiple angles in milliseconds. Any defective item is automatically pushed off the belt and recycled back into the furnace as cullet, minimizing waste.",
      questions: [
        { id: "d15r1", q: "Why are optical cameras used instead of manual inspection?", opts: ["Cameras are slower", "Tiny cracks cannot be reliably detected by human eyes at high speeds", "Workers prefer paper", "Bottles are invisible"], a: 1, evidence: "Because tiny cracks cannot be reliably detected by the human eye at high speeds, optical inspection cameras are installed along every conveyor line.", why: "Yüksek hızda mikro çatlaklar insan gözüyle güvenilir biçimde seçilemez." },
        { id: "d15r2", q: "What happens to defective bottles?", opts: ["They are sold cheaply", "They are recycled back into the furnace", "They are buried", "They are shipped abroad"], a: 1, evidence: "Any defective item is automatically pushed off the belt and recycled back into the furnace as cullet, minimizing waste.", why: "Hatalı şişeler kırık cam olarak fırına geri dönüştürülür." }
      ]
    },
    listening: {
      title: "Quality Assurance Announcement",
      script: "Good afternoon. Please note that Batch 702 is currently being re-inspected by Quality Assurance after a minor sensor alert on Line 3. Once the pallets are cleared, they will be moved to Bay 6 for tonight's Ankara dispatch.",
      questions: [
        { id: "d15l1", q: "What is happening to Batch 702 right now?", opts: ["It is on the highway", "It is being re-inspected by Quality Assurance", "It was canceled", "It is at Bay 6"], a: 1, why: "'currently being re-inspected by Quality Assurance' deniyor." },
        { id: "d15l2", q: "Where will the pallets be moved once cleared?", opts: ["Line 3", "Bay 6", "Izmir", "The furnace"], a: 1, why: "'moved to Bay 6' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Denetim Tamamlandı Bilgilendirmesi",
      prompt: "Write a short status email (50–75 words) to your plant manager confirming that the annual warehouse safety audit has been completed and two minor issues are being fixed today.",
      modelAnswer: "Dear Plant Manager,\n\nI am pleased to inform you that our annual warehouse safety audit has been completed successfully. Overall, the facility met all core compliance standards. Two minor issues regarding faded floor markings and a loose exit sign were identified during inspection. Both items are being fixed by the maintenance team today and will be verified tomorrow.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Fabrika Müdürü, Yıllık depo güvenlik denetiminin başarıyla tamamlandığını bildiririm. İki küçük sorun tespit edildi ve bakım ekibi tarafından bugün gideriliyor.",
      guidedSteps: ["1. Tamamlandı (Passive): Our annual audit has been completed.","2. Tespitler: Two minor issues were identified.","3. Aksiyon (Passive Continuous): Both items are being fixed today."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Bir Ürün Nasıl Üretilir / Teslim Edilir?",
      prompt: "Briefly explain the main steps of how an order or product is prepared and delivered in your field.",
      modelAnswer: "In my field, every order follows four clear steps. First, the customer request is checked in the system to verify stock availability. Second, pallets are picked and wrapped carefully in the warehouse. Third, shipping labels and invoices are printed and scanned at the loading gate. Finally, the truck departs and live delivery status is shared with the client."
    }
  },

  16: {
    day: 16, week: 3, title: "Causatives (have / get something done, make / let / help)", category: "Causatives",
    lesson: {
      formula: "Bir Şeyi Yaptırmak: have / get + Nesne + V3  |  Birine Yaptırmak: have/make/let + Kişi + V1  |  get + Kişi + to V1",
      rules: [
        "İşi başkasına (uzmana/servise) yaptırıyorsan: 'have/get + Nesne + V3' (I had my car serviced).",
        "'Make' (zorlamak) ve 'Let' (izin vermek) ardından kişiden sonra YALIN FİİL (V1) gelir: 'make him wait', 'let us go'.",
        "'Get + Kişi + to V1' ikna edip yaptırmaktır: 'I got the vendor to lower the fee.'",
        "'Make' edilgen olursa 'to' geri gelir: 'Drivers were made to wait.'"
      ],
      traps: [
        "'I had my laptop repair' (YANLIŞ) → 'I had my laptop repaired' (V3!).",
        "'The manager made us to stay late' (YANLIŞ) → 'made us stay late' ('to' yok!)."
      ],
      examples: [
        { ok: true, text: "We had the warehouse floor repainted over the weekend.", note: "have + nesne + V3." },
        { ok: true, text: "She got the IT team to unlock the reporting module.", note: "get + kişi + to V1." },
        { ok: false, text: "The supervisor let the interns to leave early.", fix: "The supervisor let the interns leave early." },
        { ok: false, text: "I need to get my motorcycle inspect before the trip.", fix: "I need to get my motorcycle inspected before the trip." }
      ]
    },
    questions: [
      { id: "d16q1", type: "completion", topic: "Causatives", q: "We had all twenty company forklifts ___ by certified technicians last week.", opts: ["service", "serviced", "to service", "servicing"], a: 1, whyCorrect: "have + nesne ('forklifts') + V3 ('serviced').", whyWrong: "Cansız nesne işi kendi yapmaz, V3 gerekir." },
      { id: "d16q2", type: "completion", topic: "Causatives", q: "The new customs software makes operators ___ every barcode twice.", opts: ["scan", "to scan", "scanned", "scanning"], a: 0, whyCorrect: "Aktif 'make + kişi + V1' (yalın fiil) → scan.", whyWrong: "'to scan' sadece edilgen ('are made to scan') yapıda gelir." },
      { id: "d16q3", type: "error", topic: "Causatives", q: "[A] Finally, Alex [B] got the carrier [C] sign the revised [D] SLA contract.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'get + kişi' sonrası 'to V1' gelir → 'to sign'.", whyWrong: "'have + kişi' olsaydı 'sign' doğru olurdu, 'get' 'to' ister." },
      { id: "d16q4", type: "completion", topic: "Causatives", q: "Because of the audit, drivers were made ___ at the gate for an extra hour.", opts: ["wait", "to wait", "waiting", "waited"], a: 1, whyCorrect: "Edilgen 'be made' arkasından 'to V1' alır → 'to wait'.", whyWrong: "Aktif 'made' yalın alır ama edilgen 'were made' mutlaka 'to' ister." },
      { id: "d16q5", type: "error", topic: "Causatives", q: "[A] Our boutique [B] let customers [C] to choose custom [D] curtain fabrics online.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'let + kişi + V1' ('to' almaz) → 'choose'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d16q6", type: "completion", topic: "Causatives", q: "The director had his assistant ___ the quarterly logistics figures.", opts: ["compile", "to compile", "compiled", "compiling"], a: 0, whyCorrect: "'have + kişi ('his assistant') + V1' → compile.", whyWrong: "'compiled' nesne olsaydı (had the figures compiled) doğru olurdu." },
      { id: "d16q7", type: "completion", topic: "Causatives", q: "Before summer, we should get the air conditioning units ___ in the office.", opts: ["clean", "cleaned", "to clean", "cleaning"], a: 1, whyCorrect: "'get + nesne + V3' → cleaned.", whyWrong: "Üniteler temizlenir (V3)." },
      { id: "d16q8", type: "completion", topic: "Causatives", q: "Modern AI tools help professionals ___ complex emails much faster.", opts: ["draft", "drafted", "drafting", "be draft"], a: 0, whyCorrect: "'help + kişi + V1 (veya to V1)' → draft.", whyWrong: "Diğer şıklar 'help' yapısına uymaz." }
    ],
    vocab: [
      { word: "outsource", tr: "dış kaynak kullanmak", upgrade: "hire outside → outsource", ex: "Many manufacturers outsource domestic trucking to specialists." },
      { word: "calibrate", tr: "kalibre etmek / hassas ayarlamak", upgrade: "adjust → calibrate", ex: "We have the truck scales calibrated every six months." },
      { word: "delegate", tr: "yetki devretmek", upgrade: "give task → delegate", ex: "Effective leaders delegate routine checks to key users." },
      { word: "commission", tr: "özel yaptırmak / devreye almak", upgrade: "order custom → commission", ex: "The store commissioned a 3D video for its new curtain line." },
      { word: "compel", tr: "mecbur bırakmak", upgrade: "force → compel", ex: "New regulations compelled factories to upgrade filters." }
    ],
    reading: {
      title: "Why Manufacturers Outsource Logistics",
      text: "Running an internal truck fleet requires massive capital for vehicle purchases, insurance, and maintenance. Consequently, many industrial producers choose to have their goods transported by third-party logistics (3PL) providers. Outsourcing lets core factory staff focus on production quality while specialized carriers manage driver shortages and route compliance. However, relying entirely on external firms can make a manufacturer vulnerable during peak seasons unless strong backup contracts exist.",
      questions: [
        { id: "d16r1", q: "Why do many factories outsource trucking to 3PL providers?", opts: ["To avoid high fleet capital and maintenance costs", "Because trucks are illegal to own", "To stop monitoring quality", "Because 3PLs are always free"], a: 0, evidence: "Running an internal truck fleet requires massive capital for vehicle purchases, insurance, and maintenance. Consequently, many industrial producers choose to have their goods transported by third-party logistics (3PL) providers.", why: "Yüksek araç sermayesi, sigorta ve bakım giderlerinden kaçınmak için dış kaynak kullanılır." },
        { id: "d16r2", q: "What is a potential risk of relying solely on external carriers?", opts: ["Lower glass quality", "Vulnerability during peak seasons", "Higher office rent", "Slower SAP logins"], a: 1, evidence: "However, relying entirely on external firms can make a manufacturer vulnerable during peak seasons unless strong backup contracts exist.", why: "Yoğun sezonlarda kırılganlık oluşabileceği belirtiliyor." }
      ]
    },
    listening: {
      title: "Equipment Maintenance Update",
      script: "Hi Alex, just letting you know we had the Gebze truck scale calibrated this morning and got the vendor to issue the new certificate immediately. That means we can let the export trucks load right after lunch without waiting.",
      questions: [
        { id: "d16l1", q: "What was calibrated this morning?", opts: ["A forklift", "The Gebze truck scale", "A barcode printer", "The glass kiln"], a: 1, why: "'had the Gebze truck scale calibrated' deniyor." },
        { id: "d16l2", q: "When can the export trucks start loading?", opts: ["Tomorrow", "Right after lunch", "At midnight", "Next week"], a: 1, why: "'right after lunch' olarak belirtiliyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Dış Kaynak (Outsourcing) vs. Şirket İçi Ekip",
      prompt: "Is it better for companies to outsource services like logistics and IT support, or keep them in-house? Discuss both perspectives and state your opinion (175–225 words).",
      modelAnswer: "As companies grow, they frequently debate whether specialized functions such as logistics and IT support should be outsourced to external providers or kept strictly in-house. Both models offer clear advantages, yet I believe outsourcing non-core tasks while retaining strategic oversight internally is the most effective approach.\n\nOn one hand, outsourcing delivers immediate access to advanced expertise, modern software, and flexible capacity. For example, partnering with an established logistics provider saves a manufacturer from buying dozens of trucks and managing driver schedules during quiet months. Similarly, external IT specialists can monitor cybersecurity around the clock far more affordably than a small internal team. This allows management to focus energy and capital on core product innovation.\n\nOn the other hand, keeping operations in-house provides greater direct control, faster internal communication, and stronger protection of confidential knowledge. If an external vendor performs poorly or raises fees unexpectedly, customer satisfaction can suffer quickly. Therefore, companies should avoid handing over critical decision-making entirely.\n\nIn conclusion, outsourcing routine execution reduces fixed costs and adds flexibility, while maintaining internal governance protects quality. The smartest organizations combine reliable outside partners with skilled in-house managers who monitor performance closely.",
      modelTr: "Şirketler lojistik ve BT gibi alanları dış kaynağa mı vermeli yoksa içeride mi tutmalı? Dış kaynak esneklik ve uzmanlık sağlar; şirket içi ekip ise daha fazla kontrol sunar. En iyi yaklaşım rutin uygulamayı dışarıdan alıp stratejik kontrolü içeride tutmaktır.",
      guidedSteps: ["1. Giriş: Both models offer advantages, yet I believe ...","2. Dış Kaynak (On one hand): Outsourcing delivers ...","3. Şirket İçi (On the other hand): Keeping operations in-house provides ...","4. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: İşi Kendin Yapmak vs. Uzmana Yaptırmak",
      prompt: "Do you prefer fixing technical problems yourself or hiring a professional service? Explain with an example.",
      modelAnswer: "For small everyday tasks, I usually try to fix simple technical problems myself first, such as setting up Wi-Fi or organizing computer files. However, when a problem involves safety or takes too much time—like car brakes or complex electrical wiring—I always hire a certified professional. It saves stress and prevents bigger damage."
    }
  },

  17: {
    day: 17, week: 3, title: "Relative Clauses – Defining & Non-defining (which vs. that, whose, where)", category: "Relative Clauses",
    lesson: {
      formula: "İnsan: who | Nesne: which | İyelik: whose + İsim | Yer (içinde): where | Virgül varsa: ASLA 'that' değil!",
      rules: [
        "İki virgül arasında ek bilgi varsa (Non-defining) 'that' YASAKTIR; mutlaka 'who' veya 'which' seç.",
        "Boşluktan sonra doğrudan isim gelip '-nın' anlamı kuruyorsa (carrier, whose fleet...) 'whose' kullan.",
        "Yer ismi + tam cümle (özne+fiil) → 'where' ('the depot where we store glass'); yer ismi + hemen fiil → 'which' ('the depot which opened in 2024').",
        "Tüm önceki cümleye atıf yapıyorsan (virgülden sonra): ', which surprised everyone.'"
      ],
      traps: [
        "'Istanbul, that is a huge hub...' (Virgül + that KESİNLİKLE YANLIŞ → which).",
        "'The plant which I work' (YANLIŞ → 'where I work' veya 'in which I work')."
      ],
      examples: [
        { ok: true, text: "The supplier, whose trucks operate 24/7, won the annual contract.", note: "İyelik + virgül → whose." },
        { ok: true, text: "Our on-time rate reached 99%, which impressed the European client.", note: "Tüm cümleye atıf → ', which'." },
        { ok: false, text: "Bolu, that sits between Istanbul and Ankara, has snowy winters.", fix: "Bolu, which sits between Istanbul and Ankara, has snowy winters." },
        { ok: false, text: "This is the warehouse where was built last year.", fix: "This is the warehouse which was built last year. (Hemen fiil var!)" }
      ]
    },
    questions: [
      { id: "d17q1", type: "completion", topic: "Relative Clauses", q: "The transport firm, ___ fleet includes 40 refrigerated trucks, bid lowest on the tender.", opts: ["who", "which", "whose", "that"], a: 2, whyCorrect: "'firmanın filosu' iyelik ilişkisi vardır → whose.", whyWrong: "'which' ve 'that' iyelik bildirmez." },
      { id: "d17q2", type: "error", topic: "Relative Clauses", q: "[A] SAP S/4HANA, [B] that is used [C] by global manufacturers, [D] accelerates real-time reporting.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Virgülden sonra (Non-defining) 'that' kullanılamaz → 'which'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d17q3", type: "completion", topic: "Relative Clauses", q: "This is the Gebze distribution hub ___ our regional shipments are consolidated.", opts: ["which", "where", "who", "whose"], a: 1, whyCorrect: "'hub' içinde gerçekleşen tam cümle var → 'where' (veya 'in which').", whyWrong: "'which' tek başına yer edatı ('in') olmadan eksiktir." },
      { id: "d17q4", type: "completion", topic: "Relative Clauses", q: "This is the Gebze distribution hub ___ handles 60% of our domestic volume.", opts: ["where", "which", "whose", "when"], a: 1, whyCorrect: "Boşluktan hemen sonra fiil ('handles') geliyor; 'hub' öznedir → 'which'.", whyWrong: "'where' özne olarak fiilin hemen önüne gelemez." },
      { id: "d17q5", type: "completion", topic: "Relative Clauses", q: "Fuel prices dropped by 7% this month, ___ improved our quarterly profit margin.", opts: ["that", "what", "which", "who"], a: 2, whyCorrect: "Önceki cümlenin tamamına virgülle atıf → ', which'.", whyWrong: "'that' ve 'what' virgülden sonra bu görevde kullanılmaz." },
      { id: "d17q6", type: "error", topic: "Relative Clauses", q: "[A] The customs broker [B] whom we hired him [C] last spring [D] resolved the issue rapidly.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Relative clause içinde fazladan nesne zamiri ('him') bırakılmaz → 'whom we hired'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d17q7", type: "completion", topic: "Relative Clauses", q: "The reason ___ the invoice was rejected was a missing tax number.", opts: ["which", "why", "where", "whom"], a: 1, whyCorrect: "'The reason' kalıbı 'why' alır.", whyWrong: "Diğer bağlaçlar sebep ismiyle uyuşmaz." },
      { id: "d17q8", type: "completion", topic: "Relative Clauses", q: "We reviewed three bids, none of ___ met our insurance requirement.", opts: ["them", "which", "that", "who"], a: 1, whyCorrect: "Virgülden sonra iki cümleyi tek cümlede bağlayan yapı: 'none of which'.", whyWrong: "'none of them' iki ana cümleyi virgülle bağlayamaz (comma splice); 'of that' yanlıştır." }
    ],
    vocab: [
      { word: "hub", tr: "ana dağıtım merkezi", upgrade: "center → hub", ex: "Istanbul serves as a strategic trade hub between continents." },
      { word: "criterion", tr: "ölçüt / kriter (çoğul: criteria)", upgrade: "rule → criterion", ex: "Reliability is our primary criterion when selecting vendors." },
      { word: "disclose", tr: "açıklamak / bildirmek", upgrade: "tell → disclose", ex: "Suppliers must disclose any subcontracted drivers." },
      { word: "adjacent", tr: "bitişik / hemen yanında", upgrade: "next to → adjacent", ex: "The new warehouse is adjacent to the northern ring road." },
      { word: "integral", tr: "ayrılmaz / temel parça", upgrade: "main part → integral", ex: "Accurate forecasting is an integral part of supply planning." }
    ],
    reading: {
      title: "Strategic Intermodal Hubs",
      text: "An intermodal hub is a specialized facility where cargo transfers seamlessly between ships, trains, and trucks. Cities like Rotterdam, which operates Europe's largest port, invest heavily in automated rail links that connect docks directly to inland factories. Companies whose distribution centers lie adjacent to these hubs enjoy lower fuel bills and faster customs clearance, which gives them a decisive edge in export markets.",
      questions: [
        { id: "d17r1", q: "What happens at an intermodal hub?", opts: ["Only air cargo is stored", "Cargo transfers between ships, trains, and trucks", "Factories manufacture glass", "Trucks are repaired"], a: 1, evidence: "An intermodal hub is a specialized facility where cargo transfers seamlessly between ships, trains, and trucks.", why: "Gemi, tren ve TIR arasında kesintisiz yük aktarımı yapılır." },
        { id: "d17r2", q: "What advantage do firms near intermodal hubs gain?", opts: ["Free raw materials", "Lower fuel bills and faster customs clearance", "No taxes", "Fewer employees"], a: 1, evidence: "Companies whose distribution centers lie adjacent to these hubs enjoy lower fuel bills and faster customs clearance, which gives them a decisive edge in export markets.", why: "Daha düşük yakıt faturası ve hızlı gümrük avantajı sağlarlar." }
      ]
    },
    listening: {
      title: "Boutique Site Visit",
      script: "This is the Kadikoy showroom where our interior design team meets clients. Notice the motorized curtain track, which runs silently even with heavy linen fabrics. Our fabric supplier, whose mill is located in Bursa, delivers custom weaves within five business days.",
      questions: [
        { id: "d17l1", q: "Where is the fabric supplier's mill located?", opts: ["Kadikoy", "Bursa", "Ankara", "Izmir"], a: 1, why: "'whose mill is located in Bursa' deniyor." },
        { id: "d17l2", q: "How long does delivery of custom weaves take?", opts: ["Two days", "Five business days", "Two weeks", "One month"], a: 1, why: "'within five business days' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Yeni Tedarikçi Tavsiyesi",
      prompt: "A colleague asked for a reliable regional carrier. Write a short email (50–75 words) recommending one carrier, mentioning its strengths using at least one 'which' or 'whose' clause.",
      modelAnswer: "Hi Team,\n\nRegarding your request for a reliable regional carrier, I strongly recommend Atlas Express, which has handled our Aegean routes for two years. It is a company whose dispatch team always responds within fifteen minutes during urgent shipments. Their on-time rate exceeded 98% last quarter, and their pricing remains fair. Let me know if you need their contact details.\n\nBest,\nDeniz",
      modelTr: "Merhaba Ekip, Güvenilir bölgesel taşıyıcı talebiniz için iki yıldır Ege hatlarımızı taşıyan Atlas Express'i öneririm. Sevkiyat ekibi acil durumlarda 15 dakikada yanıt veren bir şirkettir ve zamanında teslimat oranı %98 üzerindedir.",
      guidedSteps: ["1. Öneri + which: I recommend [Firma], which has ...","2. Güçlü yön + whose: It is a company whose ...","3. Kapanış: Let me know if you need contact details."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Sevdiğin Bir Yer / Şehir",
      prompt: "Describe a neighborhood or city you like visiting, explaining what makes it special.",
      modelAnswer: "A neighborhood I really enjoy visiting is Kuzguncuk in Istanbul. What makes it special is the peaceful atmosphere that feels very different from the busy city center. You can walk past colorful wooden houses, sit under old trees by the water, and drink tea at cozy local cafes. It is always a relaxing weekend escape."
    }
  },

  18: {
    day: 18, week: 3, title: "Reduced Relative Clauses (Participle Clauses: V-ing / V3 Kısaltmaları)", category: "Relative Clauses",
    lesson: {
      formula: "Aktif Kısaltma: who/which + fiil → V-ing  |  Edilgen Kısaltma: who/which + be + V3 → V3",
      rules: [
        "İsim işi KENDİ yapıyorsa (aktif) V-ing kullan: 'Trucks carrying glass...' (= Trucks which carry glass).",
        "İsim işten ETKİLENİYORSA (edilgen) V3 kullan: 'Goods stored in Bay 2...' (= Goods which are stored...).",
        "Cümle başındaki Participle (Driven by inflation, ...) ile ana cümlenin ÖZNESİ AYNI OLMALIDIR (Dangling Participle tuzağı!)."
      ],
      traps: [
        "'Products exporting to Europe...' (YANLIŞ: ürün kendini ihraç etmez!) → 'Products exported to Europe...'",
        "'Walking into the office, the phone rang' (YANLIŞ: telefon yürümüyor!) → 'Walking into the office, I heard the phone ring.'"
      ],
      examples: [
        { ok: true, text: "Shipments departing after 6:00 PM reach Ankara by morning.", note: "Aktif kısaltma → departing." },
        { ok: true, text: "The tariff approved by the board takes effect on Monday.", note: "Edilgen kısaltma → approved." },
        { ok: false, text: "The report writing by the analyst had zero errors.", fix: "The report written by the analyst had zero errors." },
        { ok: false, text: "Having checked the route, the truck was dispatched by Alex.", fix: "Having checked the route, Alex dispatched the truck." }
      ]
    },
    questions: [
      { id: "d18q1", type: "completion", topic: "Relative Clauses", q: "All glass jars ___ at the Eskisehir plant undergo laser inspection.", opts: ["producing", "produced", "are produced", "produce"], a: 1, whyCorrect: "Kavanozlar üretilir (edilgen kısaltma) → V3 'produced'. ('are produced' cümlede ikinci çekimli yüklem yaratır!)", whyWrong: "'producing' aktiftir; 'are produced' 'which' olmadan kullanılamaz." },
      { id: "d18q2", type: "completion", topic: "Relative Clauses", q: "Drivers ___ hazardous materials must hold an ADR certificate.", opts: ["transported", "transporting", "are transporting", "transport"], a: 1, whyCorrect: "Sürücüler malzemeyi taşır (aktif kısaltma) → 'transporting'.", whyWrong: "'transported' sürücünün taşındığı anlamını verir." },
      { id: "d18q3", type: "error", topic: "Relative Clauses", q: "[A] Built in 2019, [B] the logistics manager [C] praised the warehouse [D] for its energy efficiency.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Dangling Participle! 2019'da inşa edilen müdür değil depodur → 'the warehouse was praised...'", whyWrong: "Özne uyumu B kısmında bozulmuştur." },
      { id: "d18q4", type: "completion", topic: "Relative Clauses", q: "___ by rising diesel costs, several carriers requested a quarterly rate review.", opts: ["Pressuring", "Pressured", "To pressure", "Having pressure"], a: 1, whyCorrect: "Taşıyıcılar maliyet baskısı ALTINDA (edilgen) → 'Pressured'.", whyWrong: "'Pressuring' baskı yapan anlamına gelir." },
      { id: "d18q5", type: "completion", topic: "Relative Clauses", q: "The only person ___ the SAP error immediately was the key user.", opts: ["spotting", "spotted", "to spot", "spots"], a: 2, whyCorrect: "'The first / the last / the only + isim' kısaltmasında 'to + V1' kullanılır → 'to spot'.", whyWrong: "Sıra sayıları ve 'the only' ile 'to V1' standarttır." },
      { id: "d18q6", type: "error", topic: "Relative Clauses", q: "[A] Any invoice [B] submitting after [C] the 25th of the month [D] will be paid next cycle.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Fatura gönderilir (edilgen) → 'submitted'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d18q7", type: "completion", topic: "Relative Clauses", q: "___ all 15 questions accurately, the candidate moved on to the writing section.", opts: ["Answered", "Having answered", "Answer", "Being answered"], a: 1, whyCorrect: "Önce tüm soruları yanıtladı (aktif + önceki eylem) → 'Having answered'.", whyWrong: "'Answered' edilgendir." },
      { id: "d18q8", type: "completion", topic: "Relative Clauses", q: "The guidelines ___ in the employee handbook apply to all hybrid workers.", opts: ["outlining", "outlined", "outline", "are outlined"], a: 1, whyCorrect: "Kurallar el kitabında özetlenir (edilgen kısaltma) → 'outlined'.", whyWrong: "'are outlined' 'which' olmadan ikinci yüklem olur." }
    ],
    vocab: [
      { word: "concise", tr: "özlü / gereksiz sözden arınmış", upgrade: "short and clear → concise", ex: "Reduced clauses make executive reports more concise." },
      { word: "embed", tr: "yerleştirmek / gömmek", upgrade: "put inside → embed", ex: "QR codes are embedded on every shipping label." },
      { word: "derive", tr: "elde etmek / türetmek", upgrade: "get from → derive", ex: "We derive delivery forecasts from three years of SAP history." },
      { word: "retain", tr: "elinde tutmak / muhafaza etmek", upgrade: "keep → retain", ex: "Flexible schedules help firms retain experienced managers." },
      { word: "curb", tr: "dizginlemek / sınırlamak", upgrade: "control → curb", ex: "Route consolidation helped curb empty backhaul miles." }
    ],
    reading: {
      title: "Backhaul Optimization in Freight Networks",
      text: "Empty backhauls—trucks returning to their base with zero cargo after making a delivery—waste billions of liters of diesel globally every year. Driven by tighter margins, logistics platforms now match trucks returning from Anatolian cities with regional producers needing transport back to Istanbul. Algorithms analyzing thousands of routes in real time can cut empty mileage by up to 25%, lowering both emissions and freight prices.",
      questions: [
        { id: "d18r1", q: "What is an 'empty backhaul'?", opts: ["A broken trailer", "A truck returning to base with no cargo", "A delayed ferry", "An overloaded pallet"], a: 1, evidence: "Empty backhauls—trucks returning to their base with zero cargo after making a delivery—waste billions of liters of diesel globally every year.", why: "Teslimat sonrası üsse boş dönen TIR olarak tanımlanıyor." },
        { id: "d18r2", q: "By how much can route-matching algorithms reduce empty mileage?", opts: ["Up to 10%", "Up to 25%", "Up to 50%", "100%"], a: 1, evidence: "Algorithms analyzing thousands of routes in real time can cut empty mileage by up to 25%, lowering both emissions and freight prices.", why: "%25'e kadar boş kilometre azaltımı sağladığı belirtiliyor." }
      ]
    },
    listening: {
      title: "Backhaul Cost Saving Report",
      script: "Good news from the analytics team. Comparing last month's routes with Q1, trucks returning from Bursa carried return cargo on seventy percent of trips. Managed properly, this backhaul program will save our division nearly four hundred thousand liras this quarter.",
      questions: [
        { id: "d18l1", q: "On what share of Bursa return trips did trucks carry cargo?", opts: ["25%", "50%", "70%", "90%"], a: 2, why: "'seventy percent of trips' ifadesi geçer." },
        { id: "d18l2", q: "How much is the program expected to save this quarter?", opts: ["40,000 TL", "400,000 TL", "4 million TL", "100,000 TL"], a: 1, why: "'nearly four hundred thousand liras' deniyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Çevre Dostu Lojistik ve Maliyet Dengesi",
      prompt: "Reducing carbon emissions in freight transportation often requires upfront investment. Should governments subsidize green logistics or penalize high-emission vehicles? Give your opinion (175–225 words).",
      modelAnswer: "Transitioning to low-carbon freight transportation is essential for fighting climate change, yet cleaner trucks and charging infrastructure require substantial upfront investment. While some policymakers favor strict fines on polluting fleets, I believe governments should prioritize targeted subsidies alongside gradual emissions standards.\n\nFirst, positive financial incentives accelerate adoption far faster than penalties alone. Many small and medium-sized transport companies operate on thin profit margins and simply cannot afford electric vans or upgraded engines without support. Tax credits, low-interest green loans, and grants for depot chargers make sustainable choices financially realistic rather than punishing firms that are trying to survive.\n\nConversely, relying exclusively on heavy fines often backfires by pushing higher fuel and penalty costs straight onto everyday consumers in the form of more expensive groceries and goods. Penalties still play a useful role, especially for large corporations that refuse to modernize after support programs become widely available. Therefore, combining carrots with predictable long-term rules encourages innovation without disrupting supply chains.\n\nIn conclusion, shifting to green logistics benefits all of society, so its initial cost should be shared fairly. Well-designed subsidies paired with clear future targets create the fastest and most sustainable path toward cleaner transportation.",
      modelTr: "Yeşil lojistiğe geçiş yüksek ön yatırım gerektirir. Sadece ceza kesmek maliyetleri tüketiciye yansıtabilir. Bence hükümetler kademeli kurallarla birlikte hedefli teşvikler ve düşük faizli krediler sunmalıdır; böylece küçük firmalar da dönüşüme katılabilir.",
      guidedSteps: ["1. Giriş: While some favor fines, I believe governments should ...","2. Teşviklerin Avantajı: First, positive financial incentives ...","3. Sadece Cezanın Riski: Conversely, relying exclusively on fines ...","4. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Verimlilik ve İsrafı Önleme",
      prompt: "What is one common waste of time or resources you notice in daily life or business, and how would you solve it?",
      modelAnswer: "One common waste I notice in daily life is unnecessary paper printing in offices. Many people print long reports just to read them once and then throw them away. A simple solution is making double-sided printing the default setting and encouraging everyone to review PDF files on a tablet or second monitor instead."
    }
  },

  19: {
    day: 19, week: 3, title: "Gerunds vs. Infinitives (Anlam Değiştiren Fiiller: stop / remember / regret / try)", category: "Gerunds & Infinitives",
    lesson: {
      formula: "Edat + V-ing  |  enjoy/avoid/suggest/admit + V-ing  |  decide/afford/refuse/manage + to V1",
      rules: [
        "'look forward to, be used to, object to, be committed to' yapılarındaki 'to' EDATTIR → mutlaka V-ing gelir!",
        "'Stop + V-ing' = bırakmak (stopped smoking); 'Stop + to V1' = yapmak için durmak (stopped to refuel).",
        "'Remember/Forget + V-ing' = geçmişte yaptığını hatırlamak; 'Remember/Forget + to V1' = yapman gerekeni hatırlamak.",
        "'Regret + to say/inform' = üzgünüm ki bildiriyorum (resmî); 'Regret + V-ing' = geçmişte yaptığına pişman olmak."
      ],
      traps: [
        "'I look forward to hear from you' (YANLIŞ!) → 'I look forward to hearing from you.'",
        "'He suggested to change the route' (YANLIŞ!) → 'He suggested changing the route.'"
      ],
      examples: [
        { ok: true, text: "We regret to inform you that Gate 2 will remain closed until noon.", note: "Resmî bildirim → regret to inform." },
        { ok: true, text: "The driver stopped to refuel near Bolu before climbing the pass.", note: "Amaç için durmak → stopped to refuel." },
        { ok: false, text: "We are committed to reduce empty truck miles.", fix: "We are committed to reducing empty truck miles." },
        { ok: false, text: "Avoid to send large ZIP files to corporate email addresses.", fix: "Avoid sending large ZIP files to corporate email addresses." }
      ]
    },
    questions: [
      { id: "d19q1", type: "completion", topic: "Gerunds & Infinitives", q: "We look forward to ___ our 2027 freight partnership at Tuesday's meeting.", opts: ["discuss", "discussing", "discussed", "be discuss"], a: 1, whyCorrect: "'look forward to' + V-ing → discussing.", whyWrong: "Buradaki 'to' mastar değil edattır." },
      { id: "d19q2", type: "completion", topic: "Gerunds & Infinitives", q: "The logistics chief suggested ___ the night shift by one hour during winter.", opts: ["to move", "moving", "moved", "move"], a: 1, whyCorrect: "'suggest' fiili doğrudan V-ing alır → moving.", whyWrong: "'suggest to do' İngilizcede yanlıştır." },
      { id: "d19q3", type: "completion", topic: "Gerunds & Infinitives", q: "On the way to Duzce, we stopped ___ a quick coffee at the highway rest area.", opts: ["having", "to have", "have", "had"], a: 1, whyCorrect: "Kahve içmek İÇİN durduk → 'stopped to have'.", whyWrong: "'stopped having' kahve içmeyi tamamen bıraktık anlamına gelir." },
      { id: "d19q4", type: "error", topic: "Gerunds & Infinitives", q: "[A] Alex is used [B] to manage [C] high-pressure peak seasons [D] in the glass industry.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'be used to' ('alışkın olmak') + V-ing alır → 'to managing'.", whyWrong: "Sadece 'used to' (geçmiş alışkanlık) V1 alır; 'is used to' V-ing ister." },
      { id: "d19q5", type: "completion", topic: "Gerunds & Infinitives", q: "We regret ___ you that your flight has been rescheduled by two hours.", opts: ["informing", "to inform", "inform", "informed"], a: 1, whyCorrect: "Resmî kötü haber verme kalıbı: 'regret to inform / tell / say'.", whyWrong: "'regret informing' geçmişte bildirdiğine pişman olmaktır." },
      { id: "d19q6", type: "completion", topic: "Gerunds & Infinitives", q: "Please remember ___ the warehouse gate before leaving tonight.", opts: ["locking", "to lock", "lock", "locked"], a: 1, whyCorrect: "Henüz yapılmamış bir görevi hatırlatma → 'remember to lock'.", whyWrong: "'remember locking' daha önce kilitlediğini anımsamak demektir." },
      { id: "d19q7", type: "error", topic: "Gerunds & Infinitives", q: "[A] The vendor [B] refused accepting [C] the 4% surcharge [D] during the first call.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'refuse' fiili 'to + V1' alır → 'refused to accept'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d19q8", type: "completion", topic: "Gerunds & Infinitives", q: "___ 1,000 meters three times a week keeps my energy levels stable.", opts: ["Swim", "Swimming", "Swam", "To swimming"], a: 1, whyCorrect: "Cümle öznesi olarak eylem → Gerund (Swimming).", whyWrong: "Yalın fiil tek başına özne olmaz." }
    ],
    vocab: [
      { word: "reluctant", tr: "isteksiz / çekingen", upgrade: "not wanting → reluctant", ex: "Small firms are often reluctant to invest in ERP software." },
      { word: "endeavor", tr: "çaba göstermek / girişim", upgrade: "try hard → endeavor", ex: "We endeavor to respond to all client queries within two hours." },
      { word: "postpone", tr: "ertelemek", upgrade: "put off → postpone", ex: "We postponed the audit until the warehouse upgrade finishes." },
      { word: "acknowledge", tr: "kabul etmek / alındığını bildirmek", upgrade: "say yes → acknowledge", ex: "Please acknowledge receipt of the revised contract." },
      { word: "prohibit", tr: "yasaklamak", upgrade: "ban → prohibit", ex: "Company policy prohibits sharing internal data on public clouds." }
    ],
    reading: {
      title: "The Psychology of Habit Formation",
      text: "Behavioral psychologists emphasize that trying to build a new habit through sheer willpower rarely succeeds long term. Instead of attempting to study English for two hours once a week, learners who commit to practicing fifteen minutes every morning achieve far stronger retention. Pairing a new habit with an existing routine—such as reviewing five vocabulary cards right after morning coffee—helps the brain automate the behavior without mental resistance.",
      questions: [
        { id: "d19r1", q: "What study pattern produces stronger retention according to psychologists?", opts: ["Two hours once a week", "Fifteen minutes every morning", "Cramming the night before", "Studying only on weekends"], a: 1, evidence: "Instead of attempting to study English for two hours once a week, learners who commit to practicing fifteen minutes every morning achieve far stronger retention.", why: "Her sabah 15 dakika düzenli çalışma çok daha kalıcı öğrenme sağlar." },
        { id: "d19r2", q: "How does pairing a new habit with an existing routine help?", opts: ["It replaces coffee", "It helps the brain automate the behavior with less resistance", "It doubles study time", "It removes the need for review"], a: 1, evidence: "Pairing a new habit with an existing routine—such as reviewing five vocabulary cards right after morning coffee—helps the brain automate the behavior without mental resistance.", why: "Beynin direnç göstermeden davranışı otomatikleştirmesine yardımcı olur." }
      ]
    },
    listening: {
      title: "Email Closing Etiquette",
      script: "Quick tip for business emails: stop writing 'I look forward to hear from you'—that is one of the most common errors on the iTEP exam. Always use the gerund: 'I look forward to hearing from you.' Also, avoid starting formal emails with 'Hey' when writing to senior managers.",
      questions: [
        { id: "d19l1", q: "Which closing phrase is grammatically correct?", opts: ["I look forward to hear from you", "I look forward to hearing from you", "I looking forward hear you", "I look forward hearing you"], a: 1, why: "'look forward to + V-ing' kuralı vurgulanıyor." },
        { id: "d19l2", q: "What greeting should be avoided with senior managers?", opts: ["Dear", "Hello", "Hey", "Good morning"], a: 2, why: "'avoid starting formal emails with Hey' deniyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Üzülerek Bildirme / Erteleme Maili",
      prompt: "Write a polite email (50–75 words) using 'regret to inform' and 'look forward to + V-ing' to postpone a Wednesday supplier meeting to Friday afternoon.",
      modelAnswer: "Dear Supplier Team,\n\nI regret to inform you that we need to postpone our Wednesday supplier review meeting due to an urgent plant audit. Would it be possible to reschedule our call for Friday afternoon at 2:00 PM instead? Please let me know if this time works for you. We look forward to speaking with you soon.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Tedarikçi Ekibi, Acil bir fabrika denetimi nedeniyle Çarşamba toplantısını ertelemek zorunda olduğumuzu üzülerek bildiririm. Cuma öğleden sonra 14:00'e alabilir miyiz? Yakında görüşmeyi dört gözle bekliyoruz.",
      guidedSteps: ["1. Erteleme (regret to inform): I regret to inform you that ...","2. Yeni zaman: Would it be possible to reschedule for ...?","3. Kapanış (look forward to + V-ing): We look forward to speaking with you."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Günlük Bir Alışkanlığın",
      prompt: "Describe a healthy habit you maintain every week and explain how you stay consistent with it.",
      modelAnswer: "A healthy habit I maintain every week is swimming two or three times after work. Swimming helps clear my mind after sitting at a desk all day and keeps my energy steady. To stay consistent, I pack my sports bag the night before and put it right by the front door so I never make excuses."
    }
  },

  20: {
    day: 20, week: 3, title: "Noun Clauses & Embedded Questions (iTEP'in Favori Dizilim Tuzağı)", category: "Noun Clauses",
    lesson: {
      formula: "Dolaylı Soru / İsim Cümleciği: [Bağlaç: what / where / why / whether / how] + ÖZNE + FİİL (Soru devrikliği YOK!)",
      rules: [
        "'Could you tell me where the gate IS?' (DOĞRU) — '...where IS the gate?' (YANLIŞ!).",
        "Evet/Hayır soruları 'whether' veya 'if' ile bağlanır; cümle başında veya 'or not' hemen yanında ise sadece 'whether' kullanılır.",
        "'What' = 'the thing that' (neyi/ne); 'That' = '-dığı gerçeği' (tam cümle bağlar, eksiksiz cümle ister)."
      ],
      traps: [
        "'I don't know what time does the flight leave' (YANLIŞ!) → '...what time the flight leaves.'",
        "'If we expand or not depends on budget' (YANLIŞ!) → 'Whether we expand or not depends on budget.'"
      ],
      examples: [
        { ok: true, text: "Could you confirm what time the Ankara truck arrives at the depot?", note: "Düz cümle sırası: the Ankara truck arrives." },
        { ok: true, text: "Whether the tariff increases next month depends on global oil prices.", note: "Cümle öznesi olarak 'Whether'." },
        { ok: false, text: "The manager asked me why was the invoice delayed.", fix: "The manager asked me why the invoice was delayed." },
        { ok: false, text: "Do you know where did he put the signed contract?", fix: "Do you know where he put the signed contract?" }
      ]
    },
    questions: [
      { id: "d20q1", type: "completion", topic: "Noun Clauses", q: "Could you please check when ___ at Izmir Airport?", opts: ["does the flight land", "the flight lands", "lands the flight", "is landing the flight"], a: 1, whyCorrect: "Gömülü soruda (Embedded Question) düz cümle düzeni (Özne + Fiil) kullanılır → 'the flight lands'.", whyWrong: "Soru devrikliği (does/lands) gömülü soruda yanlıştır." },
      { id: "d20q2", type: "completion", topic: "Noun Clauses", q: "___ the project succeeds depends largely on clear team communication.", opts: ["If", "Whether", "What", "Which"], a: 1, whyCorrect: "Cümle başında özne olarak 'olup olmaması' anlamında sadece 'Whether' kullanılır ('If' cümle başına gelmez).", whyWrong: "'If' özne konumunda kullanılmaz." },
      { id: "d20q3", type: "error", topic: "Noun Clauses", q: "[A] Nobody in the office [B] understands why [C] did the system [D] reject the barcode.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Düz cümle sırası gerekir: 'why the system rejected'.", whyWrong: "A, B ve D düzeltme sonrası uyumludur." },
      { id: "d20q4", type: "completion", topic: "Noun Clauses", q: "___ surprised the entire finance team was how quickly fuel prices stabilized.", opts: ["That", "What", "Which", "Where"], a: 1, whyCorrect: "'...surprised' fiilinin öznesi eksik → 'Şaşırtan şey' anlamında 'What'.", whyWrong: "'That' arkasından eksiksiz tam cümle ister." },
      { id: "d20q5", type: "completion", topic: "Noun Clauses", q: "Please let us know ___ or not you require airport transfer.", opts: ["if", "whether", "that", "what"], a: 1, whyCorrect: "'or not' hemen bağlacın yanında geliyorsa mutlaka 'whether or not' kullanılır.", whyWrong: "'if or not' yan yana kullanılamaz." },
      { id: "d20q6", type: "error", topic: "Noun Clauses", q: "[A] I wonder [B] how much [C] will cost [D] the new warehouse lease.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Özne + Fiil sırası: 'how much the new warehouse lease will cost'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d20q7", type: "completion", topic: "Noun Clauses", q: "The fact ___ glass can be recycled endlessly makes it ideal for green packaging.", opts: ["what", "which", "that", "whether"], a: 2, whyCorrect: "'The fact that + tam cümle' kalıbıdır.", whyWrong: "'what' ve 'which' 'The fact' ile tam cümleyi bağlamaz." },
      { id: "d20q8", type: "completion", topic: "Noun Clauses", q: "Do you happen to know how long ___ to drive from Kadikoy to Gebze?", opts: ["does it take", "it takes", "takes it", "is it take"], a: 1, whyCorrect: "Gömülü soru → düz sıra: 'it takes'.", whyWrong: "Diğer şıklar devrik veya hatalıdır." }
    ],
    vocab: [
      { word: "clarify", tr: "netleştirmek / açıklığa kavuşturmak", upgrade: "make clear → clarify", ex: "Please clarify whether the quote includes VAT." },
      { word: "ambiguity", tr: "belirsizlik / muğlaklık", upgrade: "confusion → ambiguity", ex: "Clear contracts eliminate ambiguity during disputes." },
      { word: "ascertain", tr: "kesin olarak tespit etmek", upgrade: "find out → ascertain", ex: "We must ascertain why the pallet count differed." },
      { word: "disclose", tr: "ifşa etmek / bildirmek", upgrade: "share → disclose", ex: "The report did not disclose individual carrier tariffs." },
      { word: "rationale", tr: "gerekçe / temel mantık", upgrade: "reason → rationale", ex: "Management explained the rationale behind the shift change." }
    ],
    reading: {
      title: "Why Clear Prompts Improve AI Output",
      text: "Many professionals wonder why two people using the exact same AI model receive completely different results. Research on human-AI interaction reveals that what determines output quality is rarely the tool itself, but how clearly the user defines context, constraints, and verification rules. Ambiguous requests force the model to guess, whereas structured prompts with explicit criteria yield reliable, executive-ready drafts.",
      questions: [
        { id: "d20r1", q: "What primarily determines the quality of AI output according to the passage?", opts: ["The price of the laptop", "How clearly the user defines context, constraints, and verification rules", "Using longer greetings", "Writing in all caps"], a: 1, evidence: "Research on human-AI interaction reveals that what determines output quality is rarely the tool itself, but how clearly the user defines context, constraints, and verification rules.", why: "Bağlam, kısıtlar ve doğrulama kurallarının net tanımlanması kaliteyi belirler." },
        { id: "d20r2", q: "What happens when prompts are ambiguous?", opts: ["The tool refuses to run", "The model is forced to guess", "Costs drop to zero", "Outputs become shorter"], a: 1, evidence: "Ambiguous requests force the model to guess, whereas structured prompts with explicit criteria yield reliable, executive-ready drafts.", why: "Muğlak istekler modeli tahmine zorlar." }
      ]
    },
    listening: {
      title: "Client Clarification Call",
      script: "Hello Alex, I am calling about the Antalya shipment. Could you tell me whether the driver has already passed Afyon and what time he expects to reach our warehouse? Our receiving dock closes at six, so knowing his exact ETA will help us arrange overtime if needed.",
      questions: [
        { id: "d20l1", q: "What two things does the caller want to know?", opts: ["Fuel price and truck color", "Whether the driver passed Afyon and his expected arrival time", "Warehouse size and pallet weight", "Invoice number and tax ID"], a: 1, why: "'whether the driver has already passed Afyon and what time he expects to reach' soruluyor." },
        { id: "d20l2", q: "Why does the caller need the exact ETA?", opts: ["To cancel the order", "To arrange overtime if needed before the 6:00 PM dock closing", "To book a hotel", "To change the driver"], a: 1, why: "Saat 6'da kapanan kabul kapısı için gerekirse mesai ayarlamak istiyorlar." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: İş Hayatında Yapay Zeka Araçları",
      prompt: "Artificial intelligence tools are transforming daily office work such as drafting emails and analyzing spreadsheets. Should companies formally train employees to use AI, or restrict its usage due to security risks? (175–225 words)",
      modelAnswer: "Artificial intelligence tools are rapidly reshaping office work by speeding up tasks such as drafting emails, summarizing documents, and checking spreadsheets. Some executives fear data leaks and suggest banning these tools entirely, yet I firmly believe companies should train employees to use AI safely instead of restricting it.\n\nFirst, banning technology rarely stops employees from finding informal ways to use it when they feel overwhelmed by tight deadlines. Without official guidance, staff may accidentally paste confidential contracts into unapproved public apps, creating far greater security risks. Clear training teaches teams exactly which types of data are safe to share and how to use approved enterprise platforms responsibly.\n\nSecond, AI dramatically boosts individual productivity when paired with human verification. Routine drafting and basic formatting take minutes instead of hours, freeing employees to concentrate on strategic analysis, problem-solving, and client relationships. Companies that forbid AI risk falling behind faster competitors who empower their teams properly.\n\nIn conclusion, avoiding AI out of fear sacrifices both competitiveness and safety. Organizations should establish firm data-privacy rules, deploy secure tools, and invest in practical employee training so everyone can benefit responsibly.",
      modelTr: "Yapay zeka araçları ofis işlerini hızlandırıyor. Yasaklamak yerine çalışanları güvenli kullanım konusunda eğitmek çok daha doğrudur; aksi halde gizli veriler izinsiz uygulamalara sızabilir. Eğitimli ekipler hem verimlilik kazanır hem güvenliği korur.",
      guidedSteps: ["1. Giriş: Some executives fear data leaks, yet I believe ...","2. Yasağın Riski: First, banning technology rarely ...","3. Verimlilik: Second, AI dramatically boosts ...","4. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Net İletişim",
      prompt: "Why do misunderstandings happen so often in email communication, and how can professionals avoid them?",
      modelAnswer: "Misunderstandings happen often in emails because written messages do not show tone of voice or facial expressions. A short sentence can sound rude even when the writer is just busy. To avoid this, professionals should keep emails polite, state clear action points with dates, and pick up the phone whenever a topic becomes sensitive."
    }
  },

  21: {
    day: 21, week: 3, isBossFight: true, title: "3. Hafta Kriz Simülasyonu (Boss Fight 3) & Karma Test", category: "Week 3 Review",
    bossScenario: {
      title: "KRİZ SENARYOSU: Yeni Depo Otomasyonu & Üçüncü Parti Kurulum Gecikmesi",
      brief: "Gebze deposuna kurulan yeni otomatik barkod hattı yüklenici firma yüzünden 3 gün gecikti. Passive Voice, Causatives, Relative Clauses ve Embedded Questions kullanarak durumu raporla ve çözüm sun!"
    },
    lesson: {
      formula: "Boss Fight 3: Passive + Causatives + Relative/Participle + Gerunds + Noun Clauses",
      rules: [
        "15 soruluk Hafta 3 Karma Testini çöz.",
        "Reading & Listening'deki depo kurulum raporunu incele.",
        "Writing'de yükleniciye net revizyon maili, Speaking'de yönetime 60 sn durum özeti ver."
      ],
      traps: ["'was occurred', 'let + to', 'virgül + that', 'look forward to + V1' ve devrik gömülü soru tuzaklarını yakala!"],
      examples: [
        { ok: true, text: "The conveyor installed by the contractor is currently being recalibrated.", note: "Reduced Relative + Continuous Passive." },
        { ok: true, text: "Please clarify whether the system will be operational before Monday.", note: "Noun Clause + Passive." }
      ]
    },
    questions: [
      { id: "d21q1", type: "completion", topic: "Passive Voice", q: "The automated sorting line ___ tested by external engineers right now.", opts: ["is", "is being", "has", "was"], a: 1, whyCorrect: "'right now' + Edilgen → 'is being tested'.", whyWrong: "Diğerleri şimdiki zaman edilgenliğini vermez." },
      { id: "d21q2", type: "error", topic: "Passive Voice", q: "[A] The electrical fault [B] was happened [C] during the night [D] installation shift.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'happen' geçişsizdir, edilgen olmaz → 'happened'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d21q3", type: "completion", topic: "Causatives", q: "We had the damaged barcode sensors ___ overnight so morning shipping could resume.", opts: ["replace", "replaced", "to replace", "replacing"], a: 1, whyCorrect: "'have + nesne + V3' → replaced.", whyWrong: "Sensörler değiştirilir (V3)." },
      { id: "d21q4", type: "error", topic: "Causatives", q: "[A] The plant director [B] made the contractor [C] to assign [D] two extra technicians.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Aktif 'make + kişi + V1' ('to' almaz) → 'assign'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d21q5", type: "completion", topic: "Causatives", q: "Finally, we got the software vendor ___ a hotfix before noon.", opts: ["release", "to release", "released", "releasing"], a: 1, whyCorrect: "'get + kişi + to V1' → to release.", whyWrong: "Diğer şıklar 'get + kişi' kuralına uymaz." },
      { id: "d21q6", type: "completion", topic: "Relative Clauses", q: "The contractor, ___ engineers arrived from Izmir, promised completion by Friday.", opts: ["who", "which", "whose", "that"], a: 2, whyCorrect: "İyelik ('yüklenicinin mühendisleri') → whose.", whyWrong: "Diğerleri iyelik bildirmez." },
      { id: "d21q7", type: "error", topic: "Relative Clauses", q: "[A] Gebze Hub, [B] that handles half [C] of our volume, [D] is undergoing upgrades.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Virgülden sonra 'that' yasaktır → 'which'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d21q8", type: "completion", topic: "Relative Clauses", q: "Pallets ___ with the new RFID tags can be scanned in under two seconds.", opts: ["equipping", "equipped", "are equipped", "equip"], a: 1, whyCorrect: "Edilgen kısaltma (which are equipped) → V3 'equipped'.", whyWrong: "'equipping' aktiftir." },
      { id: "d21q9", type: "completion", topic: "Relative Clauses", q: "___ the delay carefully, the operations team opened a temporary manual lane.", opts: ["Assessed", "Assessing", "To assessed", "Being assess"], a: 1, whyCorrect: "Özne ('the operations team') değerlendirmeyi yapan taraftır (aktif) → 'Assessing'.", whyWrong: "'Assessed' edilgendir." },
      { id: "d21q10", type: "completion", topic: "Gerunds & Infinitives", q: "We look forward to ___ full automation speed early next week.", opts: ["reach", "reaching", "reached", "be reach"], a: 1, whyCorrect: "'look forward to' + V-ing → reaching.", whyWrong: "Edat sonrası V-ing zorunludur." },
      { id: "d21q11", type: "error", topic: "Gerunds & Infinitives", q: "[A] The project lead [B] suggested to run [C] a parallel manual check [D] until Monday.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'suggest + V-ing' → 'running'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d21q12", type: "completion", topic: "Gerunds & Infinitives", q: "We regret ___ you that the dock calibration will take four additional hours.", opts: ["informing", "to inform", "inform", "informed"], a: 1, whyCorrect: "Resmî bildirim kalıbı → 'regret to inform'.", whyWrong: "'informing' geçmiş pişmanlıktır." },
      { id: "d21q13", type: "completion", topic: "Noun Clauses", q: "Could you confirm what time ___ the final stress test?", opts: ["will the crew start", "the crew will start", "starts the crew", "does the crew start"], a: 1, whyCorrect: "Gömülü soruda düz sıra (Özne + Fiil) → 'the crew will start'.", whyWrong: "Devrik soru düzeni gömülü soruda yanlıştır." },
      { id: "d21q14", type: "completion", topic: "Noun Clauses", q: "___ or not we meet Tuesday's target depends on tonight's sensor test.", opts: ["If", "Whether", "What", "That"], a: 1, whyCorrect: "Cümle başında + 'or not' ile sadece 'Whether' kullanılır.", whyWrong: "'If' cümle başına ve 'or not' yanına gelmez." },
      { id: "d21q15", type: "error", topic: "Noun Clauses", q: "[A] Nobody knows [B] why did [C] the calibration tool [D] lose connection.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Düz sıralama: 'why the calibration tool lost connection'.", whyWrong: "A, C ve D düzeltme ile uyumludur." }
    ],
    vocab: [
      { word: "recalibrate", tr: "yeniden kalibre etmek", upgrade: "reset → recalibrate", ex: "Technicians recalibrated the optical gate in two hours." },
      { word: "contractor", tr: "yüklenici / taşeron", upgrade: "outside firm → contractor", ex: "The external contractor covered the overtime expense." },
      { word: "parallel", tr: "paralel / eşzamanlı", upgrade: "at same time → parallel", ex: "Running a parallel manual lane prevented backlog." },
      { word: "operational", tr: "çalışır / faal durumda", upgrade: "working → operational", ex: "Bay 4 will be fully operational by 7:00 AM." },
      { word: "backlog", tr: "birikmiş iş yükü", upgrade: "pile of work → backlog", ex: "Night shifts cleared the two-day shipping backlog." }
    ],
    reading: {
      title: "Gebze Automation Rollout Report (#IT-308)",
      text: "The new automated barcode gate, which was scheduled to go live on Wednesday, experienced a three-day setback after two optical sensors failed calibration. Rather than halting outbound deliveries, the logistics team opened a parallel manual scanning lane and had replacement sensors shipped overnight from Izmir. The contractor confirmed that all repairs are being finalized today and that the gate will be fully operational by Monday morning.",
      questions: [
        { id: "d21r1", q: "How did the logistics team avoid halting deliveries during the setback?", opts: ["They closed the depot", "They opened a parallel manual scanning lane", "They canceled orders", "They waited three days"], a: 1, evidence: "Rather than halting outbound deliveries, the logistics team opened a parallel manual scanning lane and had replacement sensors shipped overnight from Izmir.", why: "Paralel manuel tarama hattı açarak teslimatları sürdürdüler." },
        { id: "d21r2", q: "When will the automated gate be fully operational?", opts: ["Wednesday", "Friday night", "Monday morning", "Next month"], a: 2, evidence: "The contractor confirmed that all repairs are being finalized today and that the gate will be fully operational by Monday morning.", why: "Pazartesi sabahı tam faal olacağı teyit edildi." }
      ]
    },
    listening: {
      title: "Contractor Handover Call",
      script: "Hi Alex. We got the replacement sensors installed and calibrated an hour ago. Right now, our lead engineer is running a 500-pallet stress test. Could you let us know whether your night shift can run a live trial at 10:00 PM?",
      questions: [
        { id: "d21l1", q: "What is the lead engineer running right now?", opts: ["A 500-pallet stress test", "A budget review", "A forklift race", "A safety drill"], a: 0, why: "'running a 500-pallet stress test' deniyor." },
        { id: "d21l2", q: "What time does the contractor propose a live trial?", opts: ["8:00 AM", "6:00 PM", "10:00 PM", "Midnight"], a: 2, why: "'at 10:00 PM' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Boss Fight Writing: Yükleniciye Canlı Test Onayı",
      prompt: "Write a concise email (50–75 words) to the contractor confirming the 10:00 PM live trial and clarifying whether their engineer will stay on-site until midnight.",
      modelAnswer: "Hi Engineering Team,\n\nI am writing to confirm that our live barcode gate trial is scheduled to begin tonight at 10:00 PM at Gate 2. Our night supervisors will be ready for full testing. Could you please confirm whether your lead engineer will stay on-site until midnight to monitor performance and resolve any sync issues?\n\nBest regards,\nDeniz",
      modelTr: "Merhaba Mühendislik Ekibi, Canlı barkod kapı denemesinin bu gece 22:00'de 2. Kapıda başlayacağını teyit ediyorum. Mühendisinizin gece yarısına kadar sahada kalıp kalmayacağını onaylar mısınız?",
      guidedSteps: ["1. Teyit: I am writing to confirm that ...","2. Hazırlık: Our team will be ready for ...","3. Soru: Could you please confirm whether ...?"]
    },
    speaking: {
      part: 2,
      title: "Boss Fight Speaking: Yönetime 60 sn Otomasyon Güncellemesi",
      prompt: "Give a 60-second briefing explaining the Gebze barcode gate delay, how your parallel manual lane prevented a backlog, and when full automation goes live.",
      modelAnswer: "Earlier today, the automated barcode reader at our Gebze gate experienced a software timeout, causing a brief queue. To prevent a backlog, we immediately opened a parallel manual lane and kept outbound trucks moving smoothly. The contractor applied a patch this afternoon, and full automation will return live after tonight's 10 PM verification test."
    }
  }
});
