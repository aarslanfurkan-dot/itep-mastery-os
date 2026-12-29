window.ITEP_DATA = window.ITEP_DATA || { days: {} };

Object.assign(window.ITEP_DATA.days, {
  8: {
    day: 8, week: 2, title: "Conditionals Type 0 & Type 1 (unless, provided that, in case)", category: "If Clauses",
    lesson: {
      formula: "Type 0: If + V1, V1  |  Type 1: If / Unless / Provided that + V1, will / can / should + V1",
      rules: [
        "Type 0 genel kural ve sistem mantığıdır (SAP'ta stok 0 olursa sistem sipariş uyarısı verir).",
        "Type 1 gelecekteki gerçekçi olasılıktır; koşul yan cümlesinde ASLA 'will' kullanılmaz.",
        "'Unless' = 'If ... not' (olmazsa); kendi içinde olumsuzdur, yanına bir daha 'not' gelmez.",
        "'In case' tedbir bildirir ('olursa diye'): 'Take a spare seal in case customs inspects the container.'"
      ],
      traps: [
        "'If the truck will arrive early...' (YANLIŞ) → 'If the truck arrives early...'",
        "'Unless you don't confirm...' (Çift olumsuzluk YANLIŞ) → 'Unless you confirm...'"
      ],
      examples: [
        { ok: true, text: "Provided that the supplier signs today, we will release the purchase order tomorrow.", note: "Provided that = şartıyla + V1." },
        { ok: true, text: "Unless the customs broker uploads the invoice by 5:00 PM, the truck will miss the ferry.", note: "Unless + olumlu fiil." },
        { ok: false, text: "If diesel prices will rise next month, freight rates will increase.", fix: "If diesel prices rise next month, freight rates will increase." },
        { ok: false, text: "Unless we don't fix the barcode error, SAP will block dispatch.", fix: "Unless we fix the barcode error, SAP will block dispatch." }
      ]
    },
    questions: [
      { id: "d8q1", type: "completion", topic: "If Clauses", q: "Unless the warehouse team ___ the pallet weights by noon, the export truck will be delayed.", opts: ["confirms", "will confirm", "does not confirm", "confirmed"], a: 0, whyCorrect: "'Unless' zaten olumsuzdur ve 'will' almaz; tekil özne 'team' ile 'confirms' gelir.", whyWrong: "'will confirm' koşul cümlesinde yasaktır; 'does not confirm' çift olumsuzluk yaratır." },
      { id: "d8q2", type: "error", topic: "If Clauses", q: "[A] If the new SAP update [B] will cause any slowdowns, [C] IT support will roll [D] back the version.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'If' cümleciği içine 'will' gelmez; Present Simple 'causes' olmalıdır.", whyWrong: "Ana cümledeki 'will roll back' (C) doğrudur." },
      { id: "d8q3", type: "completion", topic: "If Clauses", q: "We always carry printed backup manifests ___ the border Wi-Fi network fails.", opts: ["unless", "in case", "provided", "although"], a: 1, whyCorrect: "Tedbir ('ağ çökerse diye') anlamında 'in case' kullanılır.", whyWrong: "'unless' (-medikçe) ve 'although' (rağmen) anlamı bozar." },
      { id: "d8q4", type: "completion", topic: "If Clauses", q: "Provided that all safety checks ___ passed, the plant manager will approve night loading.", opts: ["are", "will be", "were", "have"], a: 0, whyCorrect: "Type 1 edilgen yapı: 'Provided that + are passed, ... will approve'.", whyWrong: "'will be' koşul içinde kullanılmaz; 'were' Type 2'ye kayar." },
      { id: "d8q5", type: "error", topic: "If Clauses", q: "[A] Unless the carrier [B] does not arrive [C] before 6:00 PM, [D] we must reschedule unloading.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'Unless' olumsuzdur; 'does not arrive' yerine 'arrives' olmalıdır.", whyWrong: "A, C ve D doğrudur." },
      { id: "d8q6", type: "completion", topic: "If Clauses", q: "If a glass furnace loses power for over two hours, the molten glass ___ rapidly.", opts: ["solidifies", "solidified", "would solidify", "is solidify"], a: 0, whyCorrect: "Bilimsel/fiziksel genel kural (Type 0) → her iki taraf Present Simple (solidifies).", whyWrong: "Type 2 veya geçmiş zaman genel kurala uymaz." },
      { id: "d8q7", type: "completion", topic: "If Clauses", q: "You can claim a full refund ___ you cancel the annual plan within 14 days.", opts: ["as long as", "despite", "unless", "whereas"], a: 0, whyCorrect: "'as long as' ('sürece / şartıyla') koşul bağlacıdır.", whyWrong: "'despite' isim ister; 'unless' anlamı tersine çevirir." },
      { id: "d8q8", type: "error", topic: "If Clauses", q: "[A] Should you [B] will need [C] extra pallets tomorrow, [D] please notify Bay 3.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Devrik Type 1 ('Should you need...') modal sonrası yalın fiil ister; 'will' fazladır.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "stipulate", tr: "şart koşmak / sözleşmede belirtmek", upgrade: "require → stipulate", ex: "The contract stipulates a 48-hour delivery window." },
      { word: "precaution", tr: "önlem / tedbir", upgrade: "safety step → precaution", ex: "Drivers carry snow chains as a precaution in winter." },
      { word: "penalty", tr: "ceza / gecikme tazminatı", upgrade: "fine → penalty", ex: "Late deliveries trigger a 2% contractual penalty." },
      { word: "comply", tr: "uymak / riayet etmek", upgrade: "obey → comply", ex: "All export loads must comply with EU packaging laws." },
      { word: "trigger", tr: "tetiklemek / başlatmak", upgrade: "cause → trigger", ex: "Low inventory automatically triggers a SAP reorder alert." }
    ],
    reading: {
      title: "Service Level Agreements in Domestic Logistics",
      text: "A Service Level Agreement (SLA) defines the exact delivery standards between a manufacturer and a transport carrier. Most industrial SLAs stipulate that at least 97% of monthly shipments must arrive within the agreed time window. If a carrier falls below this threshold without a force majeure event such as severe snowstorms, automatic financial penalties apply. Conversely, provided that the carrier maintains zero damage and high punctuality for two consecutive quarters, many firms award bonus volume.",
      questions: [
        { id: "d8r1", q: "When are carriers exempt from financial penalties for late deliveries?", opts: ["When fuel prices increase", "During a force majeure event like severe snowstorms", "During summer months", "When drivers work overtime"], a: 1, evidence: "If a carrier falls below this threshold without a force majeure event such as severe snowstorms, automatic financial penalties apply.", why: "Mücbir sebep (şiddetli kar fırtınası vb.) varsa ceza uygulanmaz." },
        { id: "d8r2", q: "How do companies reward consistently reliable carriers?", opts: ["By awarding bonus shipment volume", "By eliminating contracts", "By lowering safety checks", "By giving free trucks"], a: 0, evidence: "Conversely, provided that the carrier maintains zero damage and high punctuality for two consecutive quarters, many firms award bonus volume.", why: "İki çeyrek üst üste yüksek performans gösteren taşıyıcıya ek hacim verilir." }
      ]
    },
    listening: {
      title: "Customs Backup Procedure",
      script: "Team, please listen carefully. Provided that the Izmir ferry operates on schedule tonight, trucks 12 and 15 will reach the customer by 8:00 AM. However, keep the highway route plan ready in case strong winds cancel the ferry. Unless we receive confirmation from the port by 7:00 PM, switch both trucks to the highway immediately.",
      questions: [
        { id: "d8l1", q: "Why should the team keep the highway route ready?", opts: ["The ferry is too expensive", "In case strong winds cancel the ferry", "The customer changed address", "Truck 12 is broken"], a: 1, why: "'in case strong winds cancel the ferry' tedbir olarak belirtiliyor." },
        { id: "d8l2", q: "What is the deadline for port confirmation?", opts: ["8:00 AM", "5:00 PM", "7:00 PM", "Midnight"], a: 2, why: "'by 7:00 PM' olarak geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: SLA Uyarısı ve Koşullu Bildirim",
      prompt: "A transport carrier has been late three times this month. Write a polite but firm email (50–75 words) stating that unless punctuality improves next week, you will reallocate 20% of their routes.",
      modelAnswer: "Dear Transport Team,\n\nI am writing to address three late deliveries this month on our regional routes. Reliable timing is essential for our customers and daily schedule. Please review your dispatch plan immediately. Unless punctuality improves next week, we will need to reallocate 20% of these routes to another carrier. Thank you for your cooperation and prompt action.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Taşıma Ekibi, Bu ay bölgesel hatlarımızda yaşanan üç geç teslimat hakkında yazıyorum. Güvenilir zamanlama müşterilerimiz için kritik. Lütfen sevkiyat planınızı gözden geçirin. Gelecek hafta dakiklik artmazsa hatların %20'sini başka taşıyıcıya kaydırmamız gerekecek.",
      guidedSteps: ["1. Amaç: I am writing to address ...","2. Koşul (Unless): Unless punctuality improves ..., we will ...","3. Kapanış: Thank you for your cooperation."]
    },
    speaking: {
      part: 1,
      title: "Part 1: İş Kuralları ve Önlemler",
      prompt: "What backup plan or precaution do you usually take before an important trip or work deadline?",
      modelAnswer: "Before any important deadline or trip, I always prepare a simple backup plan. First, I check my schedule the evening before and leave at least twenty extra minutes for traffic. Second, I save digital copies of important documents on my phone. That way, even if something unexpected happens, I can stay calm and finish on time."
    }
  },

  9: {
    day: 9, week: 2, title: "Conditionals Type 2 (Varsayımsal İş Senaryoları & 'were' Kuralı)", category: "If Clauses",
    lesson: {
      formula: "If + Özne + V2 (were), Özne + would / could / might + V1  |  Devrik: Were + Özne + to V1, ...",
      rules: [
        "Şu anda gerçek olmayan veya düşük ihtimalli iş/hayat senaryolarını anlatır.",
        "iTEP'in resmi kuralı: Type 2'de I/he/she/it ile 'was' yerine 'were' seç.",
        "Devrik C1 formu: 'Were the company to expand...' = 'If the company expanded...'",
        "'If' tarafında 'would' kullanılmaz ('If I would have...' YANLIŞ)."
      ],
      traps: [
        "Cümlede V2 görünce geçmiş zaman sanıp 'would have' seçmek — Type 2 ŞİMDİ/GELECEK içindir.",
        "'If the warehouse was...' yerine resmi sınavda 'were' beklenmesi."
      ],
      examples: [
        { ok: true, text: "If our apartment building had home charging, I would buy an electric vehicle.", note: "Şu an yok (hayali) → Type 2." },
        { ok: true, text: "Were I responsible for the annual budget, I would prioritize solar panels.", note: "C1 Devrik Type 2." },
        { ok: false, text: "If fuel costs would drop by 30%, we would lower freight prices.", fix: "If fuel costs dropped by 30%, we would lower freight prices." },
        { ok: false, text: "If I was you, I would lock in the 12-month rate.", fix: "If I were you, I would lock in the 12-month rate." }
      ]
    },
    questions: [
      { id: "d9q1", type: "completion", topic: "If Clauses", q: "If our distribution center ___ closer to the railway line, we would cut carbon emissions in half.", opts: ["is", "were", "will be", "would be"], a: 1, whyCorrect: "Ana cümlede 'would cut' (Type 2) var; koşulda resmi 'were' kullanılır.", whyWrong: "'is' Type 1'dir; 'will be' ve 'would be' If içine gelmez." },
      { id: "d9q2", type: "error", topic: "If Clauses", q: "[A] If the supplier [B] would offer [C] a 15% discount, [D] we could double our order.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "If cümleciğinde 'would' kullanılmaz → 'offered'.", whyWrong: "Ana cümledeki 'could double' doğrudur." },
      { id: "d9q3", type: "completion", topic: "If Clauses", q: "___ the board to approve the automation proposal, loading speed would rise by 40%.", opts: ["If", "Were", "Had", "Should"], a: 1, whyCorrect: "Devrik Type 2: 'Were + özne + to V1' ('If the board approved...').", whyWrong: "'Had' Type 3 içindir; 'If' 'to approve' ile doğrudan kurulmaz." },
      { id: "d9q4", type: "completion", topic: "If Clauses", q: "What ___ you change first if you managed the entire supply chain?", opts: ["will", "would", "did", "have"], a: 1, whyCorrect: "'if you managed' (V2) → soru kısmında 'would + V1' gerekir.", whyWrong: "'will' Type 1'dir; 'did' gerçek geçmiş sorar." },
      { id: "d9q5", type: "error", topic: "If Clauses", q: "[A] If employees [B] knew more about [C] SAP shortcuts, they [D] will save hours every week.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'If + knew' (Type 2) ile ana cümle 'would save' olmalıdır.", whyWrong: "A, B ve C doğrudur." },
      { id: "d9q6", type: "completion", topic: "If Clauses", q: "If I ___ you, I would review the error log before taking the final exam.", opts: ["am", "were", "have been", "would be"], a: 1, whyCorrect: "Sabit tavsiye kalıbı: 'If I were you, I would...'", whyWrong: "Resmi iTEP kuralında 'were' zorunludur." },
      { id: "d9q7", type: "completion", topic: "If Clauses", q: "Without GPS telemetry, dispatchers ___ unable to track real-time delays.", opts: ["will be", "would be", "are being", "were been"], a: 1, whyCorrect: "'Without X' = 'If there were no X' (gizli Type 2) → 'would be'.", whyWrong: "'were been' hatalıdır; 'will be' varsayımsal tonu vermez." },
      { id: "d9q8", type: "error", topic: "If Clauses", q: "[A] Suppose you [B] win a grant [C] of $100,000; how [D] would you invest it?", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Ana cümlede 'would invest' (Type 2) var; 'Suppose you won...' (V2) uyumu gerekir.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "hypothetical", tr: "varsayımsal", upgrade: "imaginary → hypothetical", ex: "Let's test a hypothetical 20% spike in fuel prices." },
      { word: "incentive", tr: "teşvik / prim", upgrade: "reward → incentive", ex: "Tax incentives encourage firms to adopt green fleets." },
      { word: "overhead", tr: "genel işletme gideri", upgrade: "fixed cost → overhead", ex: "Remote work significantly reduced office overhead." },
      { word: "optimize", tr: "en verimli hale getirmek", upgrade: "make best → optimize", ex: "AI tools optimize truck loading sequences." },
      { word: "constraint", tr: "kısıt / sınırlama", upgrade: "limit → constraint", ex: "Budget constraints delayed the warehouse renovation." }
    ],
    reading: {
      title: "Four-Day Workweek Experiments",
      text: "Several European corporations recently piloted a four-day workweek with no reduction in pay. Critics argued that if companies cut weekly hours by 20%, customer service and output would suffer. Surprisingly, pilot data showed that employees eliminated unnecessary meetings and focused intensely on core tasks. However, industrial plants operating 24/7 noted that a four-day model would require hiring an additional shift, making it less viable in continuous manufacturing.",
      questions: [
        { id: "d9r1", q: "What did critics predict about the four-day workweek?", opts: ["Employees would quit", "Customer service and output would suffer", "Energy bills would double", "Meetings would get longer"], a: 1, evidence: "Critics argued that if companies cut weekly hours by 20%, customer service and output would suffer.", why: "Eleştirmenler müşteri hizmetleri ve üretimin zarar göreceğini öne sürdü." },
        { id: "d9r2", q: "Why is the model less viable for 24/7 industrial plants?", opts: ["Machines break faster", "It would require hiring an extra shift", "Workers dislike Fridays off", "Laws forbid it"], a: 1, evidence: "However, industrial plants operating 24/7 noted that a four-day model would require hiring an additional shift, making it less viable in continuous manufacturing.", why: "Kesintisiz üretimde ek vardiya işe alımı gerektireceği için daha az uygulanabilir bulunuyor." }
      ]
    },
    listening: {
      title: "Budget Brainstorm",
      script: "If we had an extra fifty thousand dollars in this year's logistics budget, where would you spend it? Personally, I would upgrade our dock scanners first. Faster scanning would eliminate manual entry errors and speed up loading by at least fifteen minutes per truck.",
      questions: [
        { id: "d9l1", q: "What would the speaker upgrade first with extra budget?", opts: ["Office chairs", "Dock scanners", "Delivery vans", "Security cameras"], a: 1, why: "'I would upgrade our dock scanners first' deniyor." },
        { id: "d9l2", q: "How much time would faster scanning save per truck?", opts: ["5 minutes", "15 minutes", "45 minutes", "1 hour"], a: 1, why: "'at least fifteen minutes per truck' olarak belirtiliyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: 4 Günlük Çalışma Haftası",
      prompt: "If companies switched to a four-day workweek with longer daily shifts, would employees and businesses benefit overall? Discuss and give your opinion (175–225 words).",
      modelAnswer: "In recent years, many companies have discussed switching from a five-day week to a four-day workweek with longer daily shifts. While this model requires careful planning, I believe both employees and businesses would benefit overall if it were introduced thoughtfully.\n\nFirst, having a three-day weekend dramatically improves work-life balance. Employees would have extra time for rest, family, sports, and personal errands. As a result, they would return to work on Monday feeling more refreshed, focused, and motivated. Second, businesses often see higher efficiency and lower overhead costs. Fewer commuting days save employees time and reduce office energy consumption. In addition, offering flexible schedules makes a company much more attractive when hiring talented staff.\n\nOf course, longer ten-hour daily shifts can be tiring, especially for physically demanding jobs or parents with young children. If companies forced everyone into rigid schedules without breaks, service quality could drop on peak days. However, rotating shifts across the team easily solves this problem and keeps customer support open five days a week.\n\nIn conclusion, a four-day workweek can boost morale, reduce burnout, and strengthen loyalty. Therefore, organizations should test it with clear productivity targets before adopting it permanently.",
      modelTr: "Son yıllarda birçok şirket daha uzun günlük vardiyalarla 4 günlük çalışma haftasına geçmeyi tartışıyor. Bence dikkatli planlanırsa hem çalışanlar hem şirketler fayda sağlar. İlk olarak üç günlük hafta sonu iş-yaşam dengesini güçlendirir. İkinci olarak şirketlerde verimlilik artar ve enerji maliyetleri düşer. Elbette uzun vardiyalar yorucu olabilir ama dönüşümlü vardiya bunu çözer.",
      guidedSteps: ["1. Giriş: While this model requires planning, I believe ...","2. Fayda 1 (Type 2): First, employees would ...","3. Fayda 2: Second, businesses often see ...","4. Risk + Çözüm: Of course, ... However, ...","5. Sonuç: In conclusion, ..."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Varsayımsal İş İyileştirmesi",
      prompt: "If you could change one rule or workflow in your current workplace or industry, what would you change and why?",
      modelAnswer: "If I could change one workflow in my workplace, I would reduce the number of long status meetings. Instead of spending an hour talking every week, each team could share a short five-bullet update before Monday morning. That way, we would only meet when a real problem needs discussion, and everyone would save valuable focus time."
    }
  },

  10: {
    day: 10, week: 2, title: "Conditionals Type 3 (Geçmiş Kök Neden & Devrik 'Had')", category: "If Clauses",
    lesson: {
      formula: "If + Özne + had + V3, Özne + would / could / might + have + V3  |  Devrik: Had + Özne + V3, ...",
      rules: [
        "Geçmişte yaşanmış, artık geri döndürülemeyen olayların 'şöyle olsaydı böyle olurdu' analizidir.",
        "Kök neden (Root Cause) raporlarında sık kullanılır: 'If we had verified the address, the cargo would not have been returned.'",
        "'If' atılarak 'Had' başa alınabilir: 'Had we known...' = 'If we had known...'"
      ],
      traps: [
        "If içine 'would have' koymak ('If we would have checked...' KESİNLİKLE YANLIŞ).",
        "Ana cümlede 'have'i unutup sadece 'would + V1' bırakmak (geçmiş olayda 'would have V3' şart)."
      ],
      examples: [
        { ok: true, text: "If the driver had checked the tire pressure, the breakdown would not have happened.", note: "Tam Type 3." },
        { ok: true, text: "Had the team backed up the database, zero records would have been lost.", note: "Devrik C1 Type 3 + Passive." },
        { ok: false, text: "If I would have known about the strike, I would have booked another carrier.", fix: "If I had known about the strike, I would have booked another carrier." },
        { ok: false, text: "If they had left on time, they wouldn't miss the flight yesterday.", fix: "If they had left on time, they wouldn't have missed the flight yesterday." }
      ]
    },
    questions: [
      { id: "d10q1", type: "completion", topic: "If Clauses", q: "If the export clerk had double-checked the HS code, the trucks ___ held at customs yesterday.", opts: ["would not be", "will not be", "would not have been", "had not been"], a: 2, whyCorrect: "Geçmiş olay ('yesterday') + Edilgen Type 3 → 'would not have been held'.", whyWrong: "'would not be' şimdiki zamandır; 'had not been' ana cümleye gelmez." },
      { id: "d10q2", type: "completion", topic: "If Clauses", q: "___ the supplier notified us on Monday, we could have arranged an alternative carrier.", opts: ["If", "Had", "Were", "Did"], a: 1, whyCorrect: "Devrik Type 3: 'Had + özne + V3'.", whyWrong: "'Were' Type 2 içindir; 'If' ardından 'had' isterdi." },
      { id: "d10q3", type: "error", topic: "If Clauses", q: "[A] If we [B] would have invested [C] in gold funds in 2024, [D] we would have doubled our return.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "If yan cümlesinde 'would have' kullanılmaz → 'had invested'.", whyWrong: "Ana cümledeki 'would have doubled' doğrudur." },
      { id: "d10q4", type: "completion", topic: "If Clauses", q: "Without your quick intervention last night, the production line ___ completely.", opts: ["would stop", "would have stopped", "stopped", "will have stopped"], a: 1, whyCorrect: "'last night' geçmişe işaret eder → gizli Type 3: 'would have stopped'.", whyWrong: "'would stop' şimdiki zamana kayar." },
      { id: "d10q5", type: "error", topic: "If Clauses", q: "[A] Had they [B] followed the SOP, [C] the forklift accident [D] wouldn't happen last week.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'last week' geçmiş olduğu için → 'wouldn't have happened'.", whyWrong: "A, B ve C (Had they followed) doğrudur." },
      { id: "d10q6", type: "completion", topic: "If Clauses", q: "If the warehouse ___ extra buffer stock before December, it wouldn't have run out.", opts: ["kept", "had kept", "has kept", "would keep"], a: 1, whyCorrect: "Ana cümlede 'wouldn't have run out' (Type 3) var → If + had kept.", whyWrong: "'kept' Type 2'dir; 'has kept' Type 3 ile uyuşmaz." },
      { id: "d10q7", type: "completion", topic: "If Clauses", q: "They might have won the tender if their proposal ___ more detailed cost tables.", opts: ["included", "had included", "includes", "would include"], a: 1, whyCorrect: "'might have won' (Type 3) → 'if + had included'.", whyWrong: "Diğer şıklar Type 3 yapısını tamamlamaz." },
      { id: "d10q8", type: "error", topic: "If Clauses", q: "[A] If she [B] hadn't forgot [C] her passport, [D] she would have boarded the flight.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'forget' fiilinin V3 hali 'forgotten'dır → 'hadn't forgotten'.", whyWrong: "A, C ve D doğrudur." }
    ],
    vocab: [
      { word: "oversight", tr: "gözden kaçma / ihmal", upgrade: "small mistake → oversight", ex: "A minor clerical oversight delayed the customs clearance." },
      { word: "retrospect", tr: "geriye dönüp bakıldığında", upgrade: "looking back → in retrospect", ex: "In retrospect, signing a two-year fixed rate was wiser." },
      { word: "preventable", tr: "önlenebilir", upgrade: "avoidable → preventable", ex: "Most loading dock accidents are completely preventable." },
      { word: "repercussion", tr: "istenmeyen sonuç / yankı", upgrade: "bad result → repercussion", ex: "Missed SLAs can have severe financial repercussions." },
      { word: "diligent", tr: "özenli / titiz", upgrade: "careful → diligent", ex: "Diligent auditing prevented an inventory shortfall." }
    ],
    reading: {
      title: "The 2021 Suez Canal Blockage",
      text: "In March 2021, a massive container ship ran aground in the Suez Canal, blocking roughly 12% of global trade for six days. Supply chain historians estimate that had tugboats not freed the vessel within a week, European factories would have suffered widespread component shortages. The event demonstrated how fragile 'just-in-time' inventory systems become when a single global chokepoint fails, prompting many manufacturers to diversify regional suppliers.",
      questions: [
        { id: "d10r1", q: "What percentage of global trade was affected by the Suez blockage?", opts: ["5%", "12%", "25%", "50%"], a: 1, evidence: "In March 2021, a massive container ship ran aground in the Suez Canal, blocking roughly 12% of global trade for six days.", why: "İlk cümlede küresel ticaretin yaklaşık %12'sinin etkilendiği yazıyor." },
        { id: "d10r2", q: "How did manufacturers respond to the fragility exposed by the crisis?", opts: ["They stopped using ships", "They diversified regional suppliers", "They closed European plants", "They eliminated safety stock"], a: 1, evidence: "The event demonstrated how fragile 'just-in-time' inventory systems become when a single global chokepoint fails, prompting many manufacturers to diversify regional suppliers.", why: "Bölgesel tedarikçilerini çeşitlendirmeye yöneldiler." }
      ]
    },
    listening: {
      title: "Post-Mortem Review",
      script: "Looking back at last Friday's outage, the root cause was simple. Had we tested the backup generator in November, we would have caught the faulty battery before the storm hit. Fortunately, our night crew moved the sensitive shipments to Bay 1 manually, preventing any glass breakage.",
      questions: [
        { id: "d10l1", q: "What would have caught the faulty battery earlier?", opts: ["Calling the supplier", "Testing the backup generator in November", "Hiring extra drivers", "Closing Bay 1"], a: 1, why: "'Had we tested the backup generator in November...' cümlesi geçer." },
        { id: "d10l2", q: "What did the night crew prevent?", opts: ["Power loss", "Glass breakage", "Storm damage", "Software crashes"], a: 1, why: "'preventing any glass breakage' deniyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Olay Sonrası Değerlendirme Notu",
      prompt: "A minor packing error caused a delivery return yesterday. Write a brief internal note (50–75 words) to your supervisor explaining what happened and what check you added so it will not recur.",
      modelAnswer: "Hi Manager,\n\nI am writing to report a minor packing error that caused a delivery return yesterday. If the warehouse team had double-checked the box labels before loading, the wrong items would not have left the depot. Starting today, I have added a barcode scan verification step to our final checklist so this mistake will not recur.\n\nBest regards,\nDeniz",
      modelTr: "Merhaba Müdürüm, Dün teslimat iadesine yol açan küçük bir paketleme hatasını bildiriyorum. Ekip etiketleri yüklemeden önce iki kez kontrol etseydi yanlış ürünler çıkmazdı. Bugünden itibaren son kontrol listesine barkod doğrulama adımı ekledim.",
      guidedSteps: ["1. Olay: I am writing to report ...","2. Type 3 Analiz: If ... had ..., ... would not have ...","3. Önlem: Starting today, I have added ..."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Keşke Farklı Yapsaydım",
      prompt: "Describe a decision you made in the past that you would handle differently if you had the chance today.",
      modelAnswer: "A few years ago, I booked a tight connecting flight to save a small amount of money. Unfortunately, the first plane was delayed, and I missed the second flight. If I had the chance today, I would choose a longer layover or a direct flight. That experience taught me that peace of mind is worth a little extra cost."
    }
  },

  11: {
    day: 11, week: 2, title: "Mixed Conditionals (Geçmiş Kararın Bugünkü Sonucu)", category: "If Clauses",
    lesson: {
      formula: "Geçmiş Koşul → Şimdiki Sonuç: If + had + V3, would + V1 (now/today)  |  Genel Durum → Geçmiş Sonuç: If + V2, would have + V3",
      rules: [
        "Cümle sonunda 'now, today, still, at the moment' varsa geçmiş koşulun ŞİMDİKİ sonucudur (would + V1).",
        "Kişinin genel özelliği (If he spoke fluent English...) geçmişteki bir olayı etkilediyse (would have got the job last year) ikinci tip Mixed Conditional olur.",
        "Zaman ipuçlarını ('last year' vs 'now') mutlaka daire içine al!"
      ],
      traps: [
        "'If we had bought the flat in 2023, we would have owned it now' (YANLIŞ) → '...we would own it now.'"
      ],
      examples: [
        { ok: true, text: "If we had locked in the annual internet price in December, we would pay less now.", note: "Geçmiş karar + 'now' şimdiki sonuç." },
        { ok: true, text: "If she were afraid of flying, she wouldn't have visited three countries last year.", note: "Genel özellik + geçmiş sonuç." },
        { ok: false, text: "If I had slept earlier last night, I wouldn't have been tired right now.", fix: "If I had slept earlier last night, I wouldn't be tired right now." },
        { ok: false, text: "If he knew SAP well, he would solve yesterday's error faster.", fix: "If he knew SAP well, he would have solved yesterday's error faster." }
      ]
    },
    questions: [
      { id: "d11q1", type: "completion", topic: "If Clauses", q: "If we had signed the fixed-rate energy deal in 2025, our factory ___ much lower bills today.", opts: ["would pay", "would have paid", "will pay", "paid"], a: 0, whyCorrect: "Geçmiş koşul (had signed) + şimdiki sonuç ('today') → Mixed: 'would pay'.", whyWrong: "'would have paid' geçmişte bitmiş sonucu anlatır, 'today' ile çelişir." },
      { id: "d11q2", type: "completion", topic: "If Clauses", q: "If Alex weren't so detail-oriented, he ___ that subtle invoice error last Tuesday.", opts: ["would miss", "would have missed", "will miss", "missed"], a: 1, whyCorrect: "Genel kişilik özelliği (weren't) + geçmiş olay ('last Tuesday') → 'would have missed'.", whyWrong: "'would miss' şu an içindir." },
      { id: "d11q3", type: "error", topic: "If Clauses", q: "[A] Had he taken [B] the direct morning flight, [C] he would have been [D] in Izmir right now.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'right now' şimdiki sonucu gösterir → 'would be'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d11q4", type: "completion", topic: "If Clauses", q: "If the firm ___ in automated shelving five years ago, it wouldn't face capacity bottlenecks now.", opts: ["invested", "had invested", "has invested", "would invest"], a: 1, whyCorrect: "'five years ago' geçmiş koşuldur → 'had invested'.", whyWrong: "'invested' Type 2'ye gider, 5 yıl öncesini vermez." },
      { id: "d11q5", type: "completion", topic: "If Clauses", q: "She ___ fluent in German now if she hadn't given up her evening classes in university.", opts: ["would be", "would have been", "is", "will be"], a: 0, whyCorrect: "'now' şimdiki sonuç → 'would be'.", whyWrong: "Diğerleri Mixed Conditional yapısını bozar." },
      { id: "d11q6", type: "error", topic: "If Clauses", q: "[A] If our depot [B] weren't located [C] near the highway, we [D] wouldn't meet last month's rush order.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "'last month' geçmiş sonuçtur → Mixed Conditional'da 'wouldn't have met' olmalıdır.", whyWrong: "'weren't located' (genel durum) ve A, C kısımları doğrudur." },
      { id: "d11q7", type: "completion", topic: "If Clauses", q: "If I had studied for iTEP six months ago, I ___ stressed about the deadline today.", opts: ["wouldn't feel", "wouldn't have felt", "didn't feel", "won't feel"], a: 0, whyCorrect: "Geçmiş koşul + 'today' → 'wouldn't feel'.", whyWrong: "'wouldn't have felt' 'today' ile uyuşmaz." },
      { id: "d11q8", type: "completion", topic: "If Clauses", q: "Had they not upgraded the RAM and SSD, that laptop ___ painfully slow right now.", opts: ["would have been", "would be", "will be", "was"], a: 1, whyCorrect: "Geçmiş aksiyon ('Had they not upgraded') + 'right now' → 'would be'.", whyWrong: "'would have been' geçmişte kalır." }
    ],
    vocab: [
      { word: "compounding", tr: "bileşik / katlanarak artan", upgrade: "growing fast → compounding", ex: "Early savings benefit from compounding returns over time." },
      { word: "hindsight", tr: "sonradan görülen gerçek", upgrade: "looking back → with hindsight", ex: "With hindsight, buying a home before inflation peaked was smart." },
      { word: "consequence", tr: "sonuç / doğurgusu", upgrade: "result → consequence", ex: "Short-term cuts often have long-term operational consequences." },
      { word: "proactive", tr: "önceden harekete geçen", upgrade: "acting early → proactive", ex: "Proactive maintenance prevents costly mid-week breakdowns." },
      { word: "leverage", tr: "kaldıraç olarak kullanmak / yararlanmak", upgrade: "use well → leverage", ex: "We leverage SAP data to negotiate better carrier tariffs." }
    ],
    reading: {
      title: "Long-Term Effects of Infrastructure Choices",
      text: "Urban planners frequently observe that transportation choices made decades ago still shape daily commutes today. If Istanbul had expanded its freight rail network in the 1980s, highway congestion around industrial zones would be far less severe now. Because road transport became dominant early on, modern logistics managers must now rely on night-time dispatching and intermodal ferries to keep delivery schedules predictable.",
      questions: [
        { id: "d11r1", q: "According to the text, what would reduce current highway congestion?", opts: ["Banning ferries", "Having expanded freight rail in the 1980s", "Building smaller factories", "Stopping night deliveries"], a: 1, evidence: "If Istanbul had expanded its freight rail network in the 1980s, highway congestion around industrial zones would be far less severe now.", why: "1980'lerde yük demiryolu genişletilmiş olsaydı bugünkü trafik çok daha az olurdu." },
        { id: "d11r2", q: "How do modern logistics managers keep schedules predictable today?", opts: ["By using air freight only", "Through night-time dispatching and intermodal ferries", "By avoiding industrial zones", "By reducing fleet size"], a: 1, evidence: "Because road transport became dominant early on, modern logistics managers must now rely on night-time dispatching and intermodal ferries to keep delivery schedules predictable.", why: "Gece sevkiyatı ve feribot kullanımı vurgulanıyor." }
      ]
    },
    listening: {
      title: "Investment Reflection",
      script: "Honestly, if we had diversified half of our savings into precious metal funds two years ago, our portfolio would be much stronger today. On the bright side, we avoided high-interest debt, so we still have full liquidity for new opportunities in 2027.",
      questions: [
        { id: "d11l1", q: "What would have made the portfolio stronger today?", opts: ["Taking a loan", "Diversifying into precious metal funds two years ago", "Selling all stocks yesterday", "Buying a new car"], a: 1, why: "'diversified half of our savings into precious metal funds two years ago' deniyor." },
        { id: "d11l2", q: "What advantage does the speaker currently have?", opts: ["Zero taxes", "Full liquidity for 2027 opportunities", "A bigger house", "Free office space"], a: 1, why: "'we still have full liquidity for new opportunities in 2027' ifadesi geçer." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Uzun Vadeli Planlama vs. Kısa Vadeli Esneklik",
      prompt: "In uncertain economic times, is it better for families and businesses to commit to long-term investments or stay flexible with liquid savings? Support your view with reasons (175–225 words).",
      modelAnswer: "During periods of high inflation and economic uncertainty, deciding between long-term investments and liquid savings is challenging for both families and businesses. In my opinion, maintaining a balanced strategy—prioritizing emergency liquidity first before committing to long-term investments—is the wisest choice.\n\nFirst, liquid savings act as a vital safety net during unexpected crises. If a family faced a sudden medical bill or a company experienced delayed customer payments, having accessible cash would prevent expensive high-interest borrowing. Without adequate liquidity, even profitable businesses can run into serious trouble during short-term downturns. Second, liquidity provides flexibility to seize rare opportunities. For example, cash-ready buyers can negotiate better discounts when market prices drop temporarily.\n\nOn the other hand, keeping all funds in cash for years carries a hidden cost because inflation steadily erodes purchasing power. Long-term assets such as productive equipment, education, or diversified investments protect wealth and generate future growth over time. Therefore, avoiding long-term commitments entirely can leave individuals and firms financially behind once stability returns.\n\nIn conclusion, neither extreme is ideal. Families and businesses should keep enough liquid cash to cover immediate risks while steadily allocating surplus resources toward well-researched long-term investments.",
      modelTr: "Belirsiz ekonomik dönemlerde likit birikim ve uzun vadeli yatırım arasında denge kurmak gerekir. Önce acil durum nakdi ayırmak krizlere karşı korur; kalan fazla kaynağı uzun vadeli yatırımlara yönlendirmek ise enflasyona karşı koruma sağlar. Sonuç olarak ne tamamen nakitte kalmak ne de tüm parayı bağlamak doğrudur.",
      guidedSteps: ["1. Giriş: In my opinion, maintaining a balanced strategy ...","2. Likit Nakit Önemi: First, liquid savings act as ...","3. Uzun Vadeli Yatırım: On the other hand, keeping all funds in cash ...","4. Sonuç: In conclusion, neither extreme is ideal."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Geçmiş Kararların Bugünkü Etkisi",
      prompt: "Talk about a skill or habit you started years ago that still benefits your daily life today.",
      modelAnswer: "Ten years ago, I started a simple habit of writing down my daily top three priorities every morning. Even though I began it as a student, it still helps me every single day. If I had not developed that habit, I would probably waste much more time on less important messages and feel more stressed at work."
    }
  },

  12: {
    day: 12, week: 2, title: "Modals of Obligation, Advice & Permission (must / have to / needn't)", category: "Modals",
    lesson: {
      formula: "Modal + V1 (yalın)  |  Yasak: mustn't  |  Gereksizlik: don't have to / needn't  |  Geçmiş Pişmanlık: should have V3",
      rules: [
        "'Mustn't' = KESİN YASAK (You mustn't smoke near fuel). 'Don't have to' = ZORUNLU DEĞİL (istersen yapabilirsin).",
        "'Must' geçmiş zamanda kullanılmaz; geçmiş zorunluluk için 'had to + V1' kullanılır.",
        "'Should have + V3' = yapmalıydın ama yapmadın; 'Shouldn't have + V3' = yapmamalıydın ama yaptın.",
        "'Needn't have + V3' = boşuna yaptın (gerek yoktu ama yaptın) vs 'Didn't need to + V1' = gerek yoktu (ve yapmadın)."
      ],
      traps: [
        "'You mustn't come if you are busy' (YANLIŞ: yasak gibi durur) → 'You don't have to come...'",
        "Modal sonrası 'to' koymak ('must to check' YANLIŞ)."
      ],
      examples: [
        { ok: true, text: "Drivers mustn't exceed 15 km/h inside the factory yard.", note: "Kesin yasak → mustn't." },
        { ok: true, text: "You don't have to attach a PDF; sharing the link is enough.", note: "Gereksizlik → don't have to." },
        { ok: false, text: "Yesterday I must work late to finish the customs manifest.", fix: "Yesterday I had to work late to finish the customs manifest." },
        { ok: false, text: "We should to double-check the weight before sealing.", fix: "We should double-check the weight before sealing." }
      ]
    },
    questions: [
      { id: "d12q1", type: "completion", topic: "Modals", q: "Entry to the high-voltage room is strictly forbidden; unauthorized staff ___ enter.", opts: ["don't have to", "needn't", "mustn't", "couldn't have"], a: 2, whyCorrect: "'strictly forbidden' (kesin yasak) → mustn't.", whyWrong: "'don't have to' ve 'needn't' sadece gerek olmadığını söyler, yasak bildirmez." },
      { id: "d12q2", type: "completion", topic: "Modals", q: "You ___ wear a suit to the warehouse inspection; smart casual attire is completely fine.", opts: ["mustn't", "don't have to", "can't", "shouldn't have"], a: 1, whyCorrect: "Gerek yok / zorunlu değil anlamı → don't have to.", whyWrong: "'mustn't' takım elbise giymeyi yasaklamış olur." },
      { id: "d12q3", type: "error", topic: "Modals", q: "[A] Last Friday, [B] the night shift [C] must stay [D] two extra hours due to snow.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "'Last Friday' geçmiş zorunluluktur; 'must' geçmişte kullanılmaz → 'had to stay'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d12q4", type: "completion", topic: "Modals", q: "We missed the morning ferry; we ___ the plant thirty minutes earlier.", opts: ["should leave", "should have left", "must leave", "had to left"], a: 1, whyCorrect: "Geçmişe dair pişmanlık/eleştiri → 'should have + V3' (should have left).", whyWrong: "'should leave' şu an/gelecek içindir; 'had to left' gramer hatalıdır." },
      { id: "d12q5", type: "completion", topic: "Modals", q: "You ___ printed fifty paper copies; everyone is reading the slides on their iPads!", opts: ["needn't have", "didn't have", "mustn't", "shouldn't"], a: 0, whyCorrect: "Boşuna yapılmış geçmiş eylem → 'needn't have + V3'.", whyWrong: "Diğer şıklar V3 ('printed') ile doğru kalıp oluşturmaz." },
      { id: "d12q6", type: "error", topic: "Modals", q: "[A] All contractors [B] must to complete [C] safety training [D] before entering Bay 2.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'must' modalı doğrudan yalın fiil alır → 'must complete'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d12q7", type: "completion", topic: "Modals", q: "Guests ___ park in the loading zone under any circumstances.", opts: ["don't need to", "are not allowed to", "might not", "didn't have to"], a: 1, whyCorrect: "'under any circumstances' (hiçbir koşulda) → 'are not allowed to' (yasak).", whyWrong: "Diğer şıklar yasak bildirmez." },
      { id: "d12q8", type: "completion", topic: "Modals", q: "You ___ better confirm the flight times before redeeming your card points.", opts: ["would", "had", "should", "must"], a: 1, whyCorrect: "Sabit güçlü tavsiye kalıbı: 'had better + V1'.", whyWrong: "'would better' ve 'should better' yanlıştır." }
    ],
    vocab: [
      { word: "mandatory", tr: "zorunlu", upgrade: "must do → mandatory", ex: "Steel-toe boots are mandatory inside the packaging hall." },
      { word: "discretionary", tr: "isteğe bağlı / takdir yetkisine dayalı", upgrade: "optional → discretionary", ex: "Travel upgrades are a discretionary budget item." },
      { word: "adhere", tr: "bağlı kalmak / uymak (+ to)", upgrade: "stick to → adhere to", ex: "Drivers must adhere strictly to highway rest regulations." },
      { word: "waive", tr: "feragat etmek / ücreti kaldırmak", upgrade: "cancel fee → waive", ex: "The bank agreed to waive the annual card fee." },
      { word: "protocol", tr: "resmî prosedür / protokol", upgrade: "rulebook → protocol", ex: "Following security protocol keeps corporate data safe." }
    ],
    reading: {
      title: "Corporate Cybersecurity & Firewall Policies",
      text: "Large industrial corporations enforce strict IT security protocols to protect trade secrets and ERP databases. Employees must not install unverified software or open suspicious email attachments on company laptops. However, IT departments recognize that staff still need access to educational resources. Therefore, employees do not have to request special clearance to use clean, static web pages that transmit zero external telemetry or personal data.",
      questions: [
        { id: "d12r1", q: "What are employees strictly forbidden from doing on company laptops?", opts: ["Reading static web pages", "Installing unverified software or opening suspicious attachments", "Using ERP databases", "Taking notes"], a: 1, evidence: "Employees must not install unverified software or open suspicious email attachments on company laptops.", why: "Doğrulanmamış yazılım kurmak ve şüpheli ekleri açmak yasaktır." },
        { id: "d12r2", q: "Why do static zero-telemetry web pages avoid extra IT clearance?", opts: ["They transmit zero external data or telemetry", "They are built by competitors", "They require VPNs", "They delete browser history"], a: 0, evidence: "Therefore, employees do not have to request special clearance to use clean, static web pages that transmit zero external telemetry or personal data.", why: "Dışarıya veri/telemetri göndermedikleri için özel izin gerektirmezler." }
      ]
    },
    listening: {
      title: "Warehouse Safety Reminder",
      script: "Attention all drivers. You mustn't leave truck engines running while docked at Bay 5 because of exhaust fumes. You don't have to unload the pallets yourself—our forklift operators will handle that. Just hand your paperwork to the desk and wait in the lounge.",
      questions: [
        { id: "d12l1", q: "What is strictly prohibited at Bay 5?", opts: ["Waiting in the lounge", "Leaving truck engines running", "Handing in paperwork", "Using forklifts"], a: 1, why: "'You mustn't leave truck engines running' deniyor." },
        { id: "d12l2", q: "Who unloads the pallets?", opts: ["The truck drivers", "Forklift operators", "Security guards", "Desk clerks"], a: 1, why: "'our forklift operators will handle that' ifadesi geçer." }
      ]
    },
    writing: {
      part: 1,
      title: "Part 1: Ziyaretçi Güvenlik Talimatı",
      prompt: "An external consultant is visiting your factory tomorrow. Write a short email (50–75 words) listing one mandatory safety rule and one thing they do not have to bring.",
      modelAnswer: "Dear Consultant,\n\nWe look forward to welcoming you to our factory tomorrow at 9:00 AM. For your safety, all visitors must wear closed-toe shoes and a high-visibility vest inside the production area. However, you do not have to bring a helmet because our security desk will provide one at reception. Please arrive ten minutes early for registration.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Danışman, Yarın saat 09:00'da fabrikamızda sizi ağırlamayı bekliyoruz. Güvenlik için tüm ziyaretçiler kapalı ayakkabı ve reflektörlü yelek giymelidir. Ancak baret getirmenize gerek yok; resepsiyonda verilecektir.",
      guidedSteps: ["1. Hoş geldin: We look forward to welcoming you ...","2. Zorunlu kural (must): All visitors must ...","3. Gerekli olmayan (don't have to): You do not have to bring ..."]
    },
    speaking: {
      part: 1,
      title: "Part 1: Önemli Bir İş Kuralı",
      prompt: "Describe one strict rule at your workplace or in traffic that you believe everyone should follow.",
      modelAnswer: "One strict rule I believe everyone should follow is wearing a seatbelt in every seat of a car. Even on short neighborhood drives, unexpected accidents can happen in seconds. Wearing a seatbelt takes less than two seconds, costs nothing, and saves countless lives every year. Safety rules exist to protect us, not to slow us down."
    }
  },

  13: {
    day: 13, week: 2, title: "Modals of Deduction & Past Modals (must have / can't have / might have)", category: "Modals",
    lesson: {
      formula: "Şimdi Çıkarım: must / might / can't + V1  |  Geçmiş Çıkarım: must / might / couldn't / can't + have + V3",
      rules: [
        "Güçlü olumlu tahmin ('kesin öyledir'): 'must' (geçmişte: 'must have V3').",
        "Güçlü olumsuz tahmin ('imkânsız / olamaz'): 'can't / couldn't' (geçmişte: 'can't/couldn't have V3'). ASLA 'mustn't have' değil!",
        "Belirsiz olasılık ('belki olmuştur'): 'may / might / could have V3'."
      ],
      traps: [
        "Olumsuz çıkarımda 'mustn't have V3' işaretlemek (iTEP'in en klasik çeldiricisidir → 'can't have V3' olmalı!).",
        "Geçmiş kanıt varken 'must + V1' bırakmak."
      ],
      examples: [
        { ok: true, text: "The loading dock is completely empty; the night crew must have finished early.", note: "Geçmişe dair güçlü çıkarım." },
        { ok: true, text: "He can't have approved the invoice; he has been on annual leave all week.", note: "İmkânsızlık → can't have V3." },
        { ok: false, text: "She mustn't have received my message because her phone was off.", fix: "She can't have received my message because her phone was off." },
        { ok: false, text: "The roads are wet; it must rain during the night.", fix: "The roads are wet; it must have rained during the night." }
      ]
    },
    questions: [
      { id: "d13q1", type: "completion", topic: "Modals", q: "All the office lights are off and the door is locked; everyone ___ home already.", opts: ["must go", "must have gone", "should go", "can't go"], a: 1, whyCorrect: "Geçmişte tamamlanmış olaya dair güçlü çıkarım → 'must have gone'.", whyWrong: "'must go' zorunluluk bildirir." },
      { id: "d13q2", type: "completion", topic: "Modals", q: "Alex ___ that email yet—he has been swimming for the past hour.", opts: ["mustn't have seen", "can't have seen", "shouldn't see", "needn't see"], a: 1, whyCorrect: "Olumsuz güçlü çıkarım 'can't have + V3' ile yapılır.", whyWrong: "'mustn't have' İngilizcede çıkarım için kullanılmaz." },
      { id: "d13q3", type: "error", topic: "Modals", q: "[A] The parcel [B] is soaking wet; [C] the courier must [D] leave it in the rain.", opts: ["A", "B", "C", "D"], a: 3, whyCorrect: "Geçmişte bırakmış olmalı → 'must have left'.", whyWrong: "A, B ve C doğrudur." },
      { id: "d13q4", type: "completion", topic: "Modals", q: "I am not sure why the truck is 20 minutes late; it ___ stuck in bridge traffic.", opts: ["must be", "might be", "can't be", "has to be"], a: 1, whyCorrect: "'I am not sure' (emin değilim) belirsiz olasılık → 'might be'.", whyWrong: "'must be' %95 kesinlik ister." },
      { id: "d13q5", type: "error", topic: "Modals", q: "[A] He [B] mustn't have [C] entered the wrong code [D] because the system rejected nobody else.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "Çıkarım olumsuzunda 'mustn't have' yanlıştır → 'can't / couldn't have'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d13q6", type: "completion", topic: "Modals", q: "The glass bottles arrived unbroken despite the rough road; they ___ packed very carefully.", opts: ["must have been", "must be", "can't have been", "might packing"], a: 0, whyCorrect: "Geçmiş edilgen çıkarım → 'must have been packed'.", whyWrong: "'must be' şimdiki zamandır; 'can't have been' anlamı tersine çevirir." },
      { id: "d13q7", type: "completion", topic: "Modals", q: "She looks thrilled after the exam; she ___ a very high score.", opts: ["must have got", "can't have got", "should get", "had to get"], a: 0, whyCorrect: "Güçlü olumlu tahmin → 'must have got'.", whyWrong: "Diğer şıklar kanıtla ('looks thrilled') çelişir." },
      { id: "d13q8", type: "completion", topic: "Modals", q: "Nobody answered at the reception; they ___ for their lunch break.", opts: ["may have stepped out", "must stepped out", "can't step", "should stepped"], a: 0, whyCorrect: "Olası geçmiş tahmin → 'may have + V3'.", whyWrong: "Diğer şıklar 'have' eksiktir veya gramer hatalıdır." }
    ],
    vocab: [
      { word: "deduce", tr: "çıkarım yapmak", upgrade: "figure out → deduce", ex: "From the GPS logs, we deduced the truck stopped near Bolu." },
      { word: "plausible", tr: "akla yatkın / makul", upgrade: "believable → plausible", ex: "A sensor glitch is the most plausible explanation." },
      { word: "erroneous", tr: "hatalı / yanlış", upgrade: "wrong → erroneous", ex: "The delay stemmed from an erroneous tariff entry." },
      { word: "unaccounted", tr: "kaydı bulunmayan / açıklanamayan", upgrade: "missing → unaccounted", ex: "Only two pallets remained unaccounted for after the count." },
      { word: "corroborate", tr: "doğrulamak / desteklemek", upgrade: "confirm → corroborate", ex: "Gate camera footage corroborated the driver's statement." }
    ],
    reading: {
      title: "The Mystery of Missing Inventory",
      text: "When an annual audit uncovers missing stock, managers often suspect theft first. However, forensic logistics studies reveal that administrative errors account for over 60% of inventory shrinkage. A worker might have scanned a pallet twice or shipped an order under an outdated SKU. Because modern security cameras monitor every exit, large-scale theft can't have occurred unnoticed in most automated depots; instead, data-entry discipline is usually the true culprit.",
      questions: [
        { id: "d13r1", q: "What causes more than 60% of inventory shrinkage?", opts: ["External theft", "Administrative and scanning errors", "Fire damage", "Broken cameras"], a: 1, evidence: "However, forensic logistics studies reveal that administrative errors account for over 60% of inventory shrinkage.", why: "Yüzde 60'tan fazlasının idari/veri giriş hatalarından kaynaklandığı belirtiliyor." },
        { id: "d13r2", q: "Why is large-scale theft unlikely in automated depots?", opts: ["Goods are too cheap", "Modern security cameras monitor every exit", "Depots have no doors", "Workers never enter the bay"], a: 1, evidence: "Because modern security cameras monitor every exit, large-scale theft can't have occurred unnoticed in most automated depots; instead, data-entry discipline is usually the true culprit.", why: "Her çıkış modern kameralarla izlendiği için fark edilmeden büyük hırsızlık olamaz." }
      ]
    },
    listening: {
      title: "Investigating a Late Delivery",
      script: "I just checked the tracking portal for the Antalya order. The truck left Istanbul on time, so the driver can't have overslept. Looking at the highway map, there must have been heavy fog around Bilecik this morning. Let's call him to confirm the new ETA.",
      questions: [
        { id: "d13l1", q: "Why does the speaker rule out the driver oversleeping?", opts: ["He called at 5 AM", "The truck left Istanbul on time", "He lives in Antalya", "It is an automated truck"], a: 1, why: "'The truck left Istanbul on time, so the driver can't have overslept' deniyor." },
        { id: "d13l2", q: "What does the speaker deduce caused the delay?", opts: ["A flat tire", "Heavy fog around Bilecik", "Customs hold", "Fuel shortage"], a: 1, why: "'there must have been heavy fog around Bilecik' şeklinde tahmin yürütüyor." }
      ]
    },
    writing: {
      part: 2,
      title: "Part 2: Veriye Dayalı Karar Alma vs. Sezgi",
      prompt: "In modern business management, should leaders rely exclusively on objective data and analytics, or does human intuition still play an important role? Give reasons and examples (175–225 words).",
      modelAnswer: "In today's competitive economy, advanced analytics tools allow managers to measure nearly every aspect of performance. While objective data is essential for smart planning, I believe leaders should not rely exclusively on numbers; human intuition and experience remain equally important.\n\nFirst, data excels at showing what happened in the past and revealing clear patterns. For example, tracking delivery times, defect rates, and customer complaints helps teams identify bottlenecks quickly without guessing. Relying only on gut feelings can lead to costly biases and poor budgeting decisions. Therefore, important operational choices must always be supported by verified evidence.\n\nHowever, spreadsheets cannot capture every real-world factor, especially during sudden crises or cultural shifts. Human intuition—built through years of direct experience—helps leaders read emotions, motivate stressed employees, and build trust with key partners. For instance, a manager might sense that a reliable supplier is struggling internally even before late shipments appear in the monthly dashboard. Pure data also struggles when launching truly innovative products that have no historical benchmarks yet.\n\nIn conclusion, data and intuition are complementary tools rather than rivals. The most effective leaders combine disciplined analytical evidence with thoughtful human judgment to guide their teams wisely.",
      modelTr: "Modern yönetimde nesnel veriler çok değerlidir ancak liderler sadece sayılara güvenmemelidir. Veri geçmiş desenleri net gösterir; insan sezgisi ve deneyimi ise kriz anlarında güven kurma ve yenilikçi kararlar almada kritik rol oynar. En etkili liderler ikisini birleştirir.",
      guidedSteps: ["1. Giriş: While objective data is essential, ...","2. Verinin Gücü: First, data excels at ...","3. İnsan Sezgisinin Gücü: However, spreadsheets cannot capture ...","4. Sonuç: In conclusion, data and intuition are complementary tools."]
    },
    speaking: {
      part: 2,
      title: "Part 2: Hata Analizi ve Sorumluluk",
      prompt: "When a team makes an operational mistake, is it better to focus on finding who is responsible or fixing the underlying system? Explain.",
      modelAnswer: "When a team makes a mistake, it is definitely better to fix the underlying system than to blame one person. If we only punish someone, others become afraid to report problems early. By reviewing the process calmly, we can find missing checklists or unclear steps and prevent the exact same error from happening again."
    }
  },

  14: {
    day: 14, week: 2, isBossFight: true, title: "2. Hafta Kriz Simülasyonu (Boss Fight 2) & Karma Test", category: "Week 2 Review",
    bossScenario: {
      title: "KRİZ SENARYOSU: Tedarikçi Grev Uyarısı & Alternatif Filo Pazarlığı",
      brief: "Ana yurtiçi nakliye tedarikçisi yakıt zammı nedeniyle Pazartesi gününden itibaren araç çekebileceğini bildirdi. Koşulları (If/Unless/Provided that) ve geçmiş çıkarımları (must have / should have) kullanarak krizi yönet!"
    },
    lesson: {
      formula: "Boss Fight 2: If Clauses (0-1-2-3-Mixed) + Modals (Obligation & Deduction)",
      rules: [
        "15 soruluk Hafta 2 Karma Testini çöz — özellikle 'unless', 'were', 'mixed conditional' ve 'can't have' tuzaklarına dikkat et.",
        "Reading & Listening'deki grev bildirimini analiz et.",
        "Writing'de koşullu rest/anlaşma maili yaz, Speaking'de yönetim kuruluna 60 sn özet geç."
      ],
      traps: ["'Unless + not', 'If + will/would' ve 'mustn't have' tuzaklarından sıfır hatayla geç!"],
      examples: [
        { ok: true, text: "Unless the carrier resumes service by Monday, we will shift 40% of loads to backup vendors.", note: "Net Type 1 koşul." },
        { ok: true, text: "Had we signed two backup carriers in January, we wouldn't face this bottleneck today.", note: "Mixed Conditional." }
      ]
    },
    questions: [
      { id: "d14q1", type: "completion", topic: "If Clauses", q: "Unless the carrier ___ our revised fuel index today, we will activate our backup fleet.", opts: ["accepts", "will accept", "does not accept", "accepted"], a: 0, whyCorrect: "'Unless' + olumlu Present Simple → accepts.", whyWrong: "'will' ve çift olumsuzluk yanlıştır." },
      { id: "d14q2", type: "error", topic: "If Clauses", q: "[A] If fuel prices [B] will fall next quarter, [C] transport margins [D] will recover quickly.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "If içinde 'will' kullanılmaz → 'fall'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d14q3", type: "completion", topic: "If Clauses", q: "If I ___ the procurement director, I would split the volume across three carriers.", opts: ["am", "were", "have been", "would be"], a: 1, whyCorrect: "Type 2 resmi kural → 'were'.", whyWrong: "Diğer şıklar Type 2 kuralını bozar." },
      { id: "d14q4", type: "completion", topic: "If Clauses", q: "___ the management to approve a 5% surcharge, the strike would end immediately.", opts: ["If", "Were", "Had", "Must"], a: 1, whyCorrect: "Devrik Type 2: 'Were + özne + to V1'.", whyWrong: "'Had' Type 3 içindir." },
      { id: "d14q5", type: "completion", topic: "If Clauses", q: "If we had diversified our carriers last year, we ___ scrambling for trucks right now.", opts: ["wouldn't be", "wouldn't have been", "won't be", "aren't"], a: 0, whyCorrect: "Geçmiş koşul + 'right now' → Mixed Conditional: 'wouldn't be'.", whyWrong: "'wouldn't have been' geçmişte kalır." },
      { id: "d14q6", type: "error", topic: "If Clauses", q: "[A] If they would have [B] warned us earlier, [C] we could have [D] pre-loaded ten extra trucks.", opts: ["A", "B", "C", "D"], a: 0, whyCorrect: "If içine 'would have' gelmez → 'If they had'.", whyWrong: "B, C ve D doğrudur." },
      { id: "d14q7", type: "completion", topic: "If Clauses", q: "Had the union waited until Friday, the contract ___ renewed smoothly.", opts: ["would be", "would have been", "will have been", "had been"], a: 1, whyCorrect: "Type 3 Edilgen → 'would have been renewed'.", whyWrong: "Diğerleri geçmiş edilgen koşulu vermez." },
      { id: "d14q8", type: "completion", topic: "Modals", q: "Drivers ___ enter the restricted glass kiln zone without a supervisor; it is strictly prohibited.", opts: ["don't have to", "mustn't", "needn't", "shouldn't have"], a: 1, whyCorrect: "Kesin yasak → mustn't.", whyWrong: "'don't have to' sadece gerek yok demektir." },
      { id: "d14q9", type: "completion", topic: "Modals", q: "You ___ attend the afternoon call if your regional shipments are already cleared.", opts: ["mustn't", "don't have to", "can't", "hadn't"], a: 1, whyCorrect: "Zorunluluk yok → don't have to.", whyWrong: "'mustn't' katılımı yasaklar." },
      { id: "d14q10", type: "error", topic: "Modals", q: "[A] Yesterday evening, [B] our dispatchers [C] must stay [D] until 10:00 PM.", opts: ["A", "B", "C", "D"], a: 2, whyCorrect: "Geçmiş zorunluluk → 'had to stay'.", whyWrong: "A, B ve D doğrudur." },
      { id: "d14q11", type: "completion", topic: "Modals", q: "He ___ signed the backup contract yet because the legal team only sent it two minutes ago.", opts: ["mustn't have", "can't have", "shouldn't", "needn't"], a: 1, whyCorrect: "Olumsuz güçlü çıkarım → 'can't have'.", whyWrong: "'mustn't have' çıkarım için kullanılmaz." },
      { id: "d14q12", type: "completion", topic: "Modals", q: "The depot gate is blocked by twenty trucks; the morning shift ___ a technical breakdown.", opts: ["must have had", "should have", "can't have", "had to"], a: 0, whyCorrect: "Güçlü geçmiş çıkarım → 'must have had'.", whyWrong: "Diğer şıklar anlam veya gramer olarak uymaz." },
      { id: "d14q13", type: "error", topic: "Modals", q: "[A] We should [B] to activate [C] our backup carriers [D] before Monday morning.", opts: ["A", "B", "C", "D"], a: 1, whyCorrect: "'should' sonrası 'to' gelmez → 'activate'.", whyWrong: "A, C ve D doğrudur." },
      { id: "d14q14", type: "completion", topic: "If Clauses", q: "Keep two standby vans ready ___ the express courier cancels.", opts: ["unless", "in case", "despite", "so that"], a: 1, whyCorrect: "Tedbir ('iptal ederse diye') → in case.", whyWrong: "Diğerleri tedbir anlamı vermez." },
      { id: "d14q15", type: "completion", topic: "Modals", q: "We ___ worried so much; the backup carrier delivered every single pallet on time!", opts: ["needn't have", "mustn't have", "didn't have", "couldn't"], a: 0, whyCorrect: "Boşuna yapılmış geçmiş eylem → 'needn't have worried'.", whyWrong: "Diğerleri V3 ile doğru kalıp oluşturmaz." }
    ],
    vocab: [
      { word: "ultimatum", tr: "son uyarı / kesin şart", upgrade: "final warning → ultimatum", ex: "The carrier's ultimatum pushed us to diversify suppliers." },
      { word: "surcharge", tr: "ek ücret / yakıt farkı", upgrade: "extra fee → surcharge", ex: "A temporary 4% fuel surcharge resolved the dispute." },
      { word: "leverage", tr: "pazarlık gücü", upgrade: "power → leverage", ex: "Having backup carriers gives us strong negotiation leverage." },
      { word: "reallocate", tr: "yeniden dağıtmak", upgrade: "move → reallocate", ex: "We reallocated 30% of Aegean routes to a second vendor." },
      { word: "standby", tr: "yedek / hazır bekleyen", upgrade: "backup → standby", ex: "Three standby trucks remained ready at the Gebze yard." }
    ],
    reading: {
      title: "Carrier Dispute Brief (#OPS-214)",
      text: "Our primary domestic carrier threatened to halt Monday pickups unless fuel compensation rates are revised upward by 8%. Finance confirmed that an immediate 8% increase exceeds our annual budget. However, our team already has two pre-approved regional carriers on standby. Provided that management approves a temporary 4% indexed surcharge for Q1, the primary carrier indicated it would withdraw the stoppage threat while long-term tenders are reopened.",
      questions: [
        { id: "d14r1", q: "What increase did the primary carrier initially demand?", opts: ["4%", "8%", "15%", "20%"], a: 1, evidence: "Our primary domestic carrier threatened to halt Monday pickups unless fuel compensation rates are revised upward by 8%.", why: "Başlangıçta %8 artış talep ettiği belirtiliyor." },
        { id: "d14r2", q: "Under what condition would the primary carrier withdraw its threat?", opts: ["Hiring new drivers", "A temporary 4% indexed surcharge for Q1", "Canceling standby carriers", "Closing Gebze yard"], a: 1, evidence: "Provided that management approves a temporary 4% indexed surcharge for Q1, the primary carrier indicated it would withdraw the stoppage threat while long-term tenders are reopened.", why: "İlk çeyrek için geçici %4 endeksli yakıt farkı onaylanırsa tehdidi geri çekecek." }
      ]
    },
    listening: {
      title: "CFO Emergency Call",
      script: "Alex, I reviewed your carrier contingency plan. You shouldn't accept an eight percent hike right away—that would break our Q1 margin. Offer them the four percent indexed surcharge for ninety days, and let them know we have standby carriers ready if they refuse.",
      questions: [
        { id: "d14l1", q: "Why does the CFO reject the 8% hike?", opts: ["It is illegal", "It would break the Q1 margin", "Fuel is free", "Backup carriers are cheaper"], a: 1, why: "'that would break our Q1 margin' ifadesi geçiyor." },
        { id: "d14l2", q: "For how long should the 4% surcharge be offered?", opts: ["30 days", "60 days", "90 days", "2 years"], a: 2, why: "'for ninety days' olarak belirtiliyor." }
      ]
    },
    writing: {
      part: 1,
      title: "Boss Fight Writing: Tedarikçiye Koşullu Teklif Maili",
      prompt: "Write a clear, professional email (50–75 words) to the carrier director offering a temporary 4% fuel surcharge for 90 days provided that Monday pickups proceed without disruption.",
      modelAnswer: "Dear Director,\n\nThank you for discussing recent fuel cost pressures with us. To ensure smooth operations for both sides, we are willing to offer a temporary 4% fuel surcharge for the next 90 days, provided that all Monday pickups proceed without disruption. Please confirm your agreement by Friday afternoon so we can update our system.\n\nBest regards,\nDeniz",
      modelTr: "Sayın Müdür, Son yakıt maliyeti baskılarını bizimle görüştüğünüz için teşekkürler. Pazartesi yüklemelerinin aksamadan sürmesi şartıyla önümüzdeki 90 gün için geçici %4 yakıt ek ücreti teklif ediyoruz.",
      guidedSteps: ["1. Bağlam: Thank you for discussing ...","2. Koşullu teklif (provided that): We are willing to offer ..., provided that ...","3. Onay çağrısı: Please confirm by Friday ..."]
    },
    speaking: {
      part: 2,
      title: "Boss Fight Speaking: Yönetim Kuruluna 60 sn Özet",
      prompt: "Deliver a 60-second executive briefing on the carrier dispute: state the risk, your backup contingency, and why the 4% temporary surcharge is the smartest option.",
      modelAnswer: "Good afternoon. If the carrier suspends Monday pickups, thirty percent of our outbound volume faces immediate delay. Although we lined up a backup carrier, switching fully would raise costs by twelve percent. Therefore, offering a temporary four percent fuel surcharge for ninety days—strictly tied to on-time performance—is the safest and most cost-effective decision right now."
    }
  }
});
