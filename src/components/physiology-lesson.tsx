import Link from "next/link";

type P = [string, string];
type Lesson = { title: P; fig: P; parts: [P, P][]; quiz: [P, P[], number][]; refs: string };

const lessons: Record<string, Lesson> = {
  "topic-2": {
    title: ["فسيولوجيا الخلية والاتزان الداخلي", "Cell Physiology and Homeostasis"],
    fig: ["غشاء الخلية: طبقتان من الدهون الفسفورية يخترقهما بروتين ناقل (بالذهبي).", "Cell membrane: a phospholipid bilayer crossed by a transport protein (gold)."],
    
    parts: [
      [["مفهوم الخلية والتنظيم الخلوي", "Cell Concept and Organization"], [
        "الخلية هي الوحدة التركيبية والوظيفية الأساسية في جسم الإنسان. تختلف الخلايا في الشكل والحجم تبعًا لوظيفتها؛ فالخلية العصبية متخصصة في استقبال الإشارات ونقلها، والخلية العضلية في توليد القوة، وخلايا الدم الحمراء في نقل الغازات التنفسية. تتكون الخلية حقيقية النواة من غشاء بلازمي وسيتوبلازم ونواة وعضيات متخصصة. ويعتمد بقاؤها على التكامل بين هذه المكونات، وعلى قدرتها على إنتاج الطاقة وتنظيم المواد والاستجابة للتغيرات المحيطة.",
        "The cell is the basic structural and functional unit of the human body. Cells differ in shape and size according to their functions. Neurons receive and transmit signals, muscle cells generate force, and red blood cells transport respiratory gases. A human eukaryotic cell contains a plasma membrane, cytoplasm, nucleus, and specialized organelles. Its survival depends on coordination between these components, energy production, material regulation, and responses to environmental changes."
      ]],
      [["الغشاء البلازمي وتركيبه", "Plasma Membrane Structure"], [
        "يتكون الغشاء البلازمي وفق نموذج الفسيفساء المائع من طبقتين من الدهون الفسفورية؛ تتجه الرؤوس المحبة للماء نحو السوائل داخل الخلية وخارجها، بينما تتقابل الذيول الكارهة للماء في الوسط. وتوجد بروتينات غشائية تعمل قنوات وناقلات ومستقبلات وإنزيمات. ويساعد الكوليسترول على تنظيم سيولة الغشاء وثباته، بينما تسهم السلاسل الكربوهيدراتية في التعرف الخلوي. وتسمح هذه البنية بالنفاذية الاختيارية، فتتحكم الخلية في دخول المواد وخروجها. وتعبر الغازات والجزيئات الصغيرة الذائبة في الدهون بسهولة نسبية، بينما تحتاج الأيونات والجزيئات القطبية إلى بروتينات نقل متخصصة.",
        "The plasma membrane follows the fluid mosaic model and consists of a phospholipid bilayer. Hydrophilic heads face the intracellular and extracellular fluids, while hydrophobic tails face inward. Membrane proteins function as channels, carriers, receptors, and enzymes. Cholesterol regulates membrane fluidity and stability, while carbohydrate chains contribute to cell recognition. This structure provides selective permeability. Gases and small lipid-soluble molecules cross relatively easily, whereas ions and polar molecules require specialized transport proteins."
      ]],
      [["العضيات ووظائفها", "Organelles and Their Functions"], [
        "تحفظ النواة الحمض النووي DNA وتشارك في تنظيم التعبير الجيني. وتنتج الميتوكوندريا معظم ATP عبر التنفس الخلوي، ولذلك تزداد أهميتها في الخلايا ذات الاحتياج المرتفع للطاقة مثل الخلايا العضلية. تصنع الريبوسومات البروتينات، وتشارك الشبكة الإندوبلازمية الخشنة في تصنيع البروتينات الموجهة للإفراز أو الأغشية، بينما تسهم الشبكة الملساء في تصنيع الدهون واستقلاب بعض المركبات. ويعدل جهاز جولجي البروتينات والدهون ويصنفها ويوجهها إلى وجهاتها. أما الليسوسومات فتشارك في الهضم داخل الخلية وإعادة تدوير المكونات التالفة. وفي الخلايا العضلية تخزن الشبكة الساركوبلازمية أيونات الكالسيوم وتطلقها للمساهمة في بدء الانقباض.",
        "The nucleus stores DNA and helps regulate gene expression. Mitochondria produce most ATP through cellular respiration and are especially important in energy-demanding cells such as muscle cells. Ribosomes synthesize proteins. Rough endoplasmic reticulum produces proteins for secretion and membranes, while smooth endoplasmic reticulum participates in lipid synthesis and metabolism. The Golgi apparatus modifies, sorts, and directs proteins and lipids. Lysosomes digest and recycle cellular components. In muscle cells, the sarcoplasmic reticulum stores and releases calcium ions to help initiate contraction."
      ]],
      [["النقل السلبي عبر الغشاء", "Passive Membrane Transport"], [
        "لا يتطلب النقل السلبي استهلاكًا مباشرًا للطاقة من ATP، وتتحرك المواد فيه وفق تدرج التركيز أو التدرج الكهروكيميائي. يحدث الانتشار البسيط عندما تنتقل الجزيئات من منطقة أعلى تركيزًا إلى منطقة أقل تركيزًا، مثل الأكسجين وثاني أكسيد الكربون. أما الانتشار المسهل فيعتمد على بروتينات القنوات أو النواقل، ويسمح بعبور مواد مثل الأيونات والجلوكوز. وتتمثل الأسموزية في انتقال الماء عبر غشاء منفذ انتقائيًا استجابةً لاختلاف تركيز المواد المذابة الفعالة أسموزيًا. وقد تنتفخ الخلية في الوسط منخفض التوتر وتنكمش في الوسط مرتفع التوتر، بينما يحافظ الوسط متساوي التوتر على حجمها بصورة أكثر استقرارًا.",
        "Passive transport does not directly consume ATP. Substances move down their concentration or electrochemical gradients. Simple diffusion moves molecules from higher to lower concentration, as with oxygen and carbon dioxide. Facilitated diffusion uses channel or carrier proteins to transport substances such as ions and glucose. Osmosis is water movement across a selectively permeable membrane in response to differences in effective solute concentration. Cells may swell in hypotonic solutions and shrink in hypertonic solutions, while isotonic conditions tend to maintain cell volume."
      ]],
      [["النقل النشط والنقل الحويصلي", "Active and Vesicular Transport"], [
        "ينقل النقل النشط المواد عكس تدرجها الكهروكيميائي، ولذلك يحتاج إلى الطاقة. في النقل النشط الأولي تستخدم البروتينات الناقلة طاقة ATP مباشرة، ومن أهم أمثلته مضخة الصوديوم والبوتاسيوم التي تخرج ثلاثة أيونات صوديوم من الخلية وتدخل أيونَي بوتاسيوم مقابل كل جزيء ATP. وتساعد المضخة على المحافظة على التدرجات الأيونية وحجم الخلية وجهد الغشاء. أما النقل النشط الثانوي فيستفيد من الطاقة المخزنة في تدرج أيوني، مثل النقل المشترك للصوديوم والجلوكوز. وتنقل الخلية المواد الكبيرة أيضًا بالإدخال الخلوي، حيث تتكون حويصلات لإدخال المواد، والإخراج الخلوي الذي تندمج فيه الحويصلات مع الغشاء لإطلاق محتوياتها.",
        "Active transport moves substances against their electrochemical gradients and requires energy. Primary active transport uses ATP directly. The sodium-potassium pump moves three sodium ions out and two potassium ions in per ATP molecule, helping maintain ionic gradients, cell volume, and membrane potential. Secondary active transport uses energy stored in an ion gradient, as in sodium-glucose cotransport. Large substances are transported through vesicles by endocytosis, which brings materials into the cell, and exocytosis, in which vesicles fuse with the membrane to release their contents."
      ]],
      [["جهد الغشاء وجهد الراحة", "Membrane Potential and Resting Potential"], [
        "جهد الغشاء هو فرق الجهد الكهربائي بين جانبي الغشاء الخلوي، وينشأ عن التوزيع غير المتساوي للأيونات واختلاف نفاذية الغشاء لها. يكون داخل كثير من العصبونات في حالة الراحة سالبًا مقارنة بالخارج، ويبلغ عادةً نحو −70 ملي فولت، بينما قد يبلغ نحو −90 ملي فولت في الألياف العضلية الهيكلية. تسهم قنوات تسرب البوتاسيوم في تكوين هذا الجهد، وتحافظ مضخة الصوديوم والبوتاسيوم على التدرجات الأيونية. ويعد جهد الراحة أساسًا لاستثارة الخلايا العصبية والعضلية وتوليد الإشارات الكهربائية اللازمة لنقل السيالات العصبية وبدء الانقباض العضلي.",
        "Membrane potential is the electrical voltage difference across the cell membrane. The resting interior of many neurons is negative relative to the exterior, typically around −70 mV, while skeletal muscle fibers may be around −90 mV. Potassium leak channels contribute to this potential, while the sodium-potassium pump maintains ion gradients. Resting potential is essential for neuronal and muscular excitability, enabling nerve impulse transmission and the initiation of muscle contraction."
      ]],
      [["الاتزان الداخلي وآليات تنظيمه", "Homeostasis and Its Regulation"], [
        "الاتزان الداخلي هو قدرة الجسم على المحافظة على بيئة داخلية مستقرة نسبيًا رغم التغيرات المستمرة. ولا يعني ثبات القيم بصورة مطلقة، بل بقاءها ضمن نطاقات فسيولوجية مناسبة. تتكون آلية التنظيم عادةً من مستقبل يرصد التغير، ومركز تحكم يستقبل المعلومات ويقارنها بالقيمة المرجعية، ومستجيب ينفذ الاستجابة التصحيحية. وتعتمد التغذية الراجعة السلبية على معاكسة التغير وإعادة المتغير باتجاه نطاقه الطبيعي، مثل تنظيم درجة حرارة الجسم وتركيز الجلوكوز في الدم. أما التغذية الراجعة الإيجابية فتزيد التغير مؤقتًا حتى اكتمال حدث معين، مثل زيادة انقباضات الرحم أثناء الولادة.",
        "Homeostasis is the body's ability to maintain a relatively stable internal environment despite continuous changes. It does not mean that values remain absolutely constant, but that they stay within appropriate physiological ranges. A regulatory system usually includes a receptor that detects change, a control center that compares the information with a reference value, and an effector that produces a corrective response. Negative feedback opposes change and moves a variable toward its normal range, as in temperature and blood glucose regulation. Positive feedback temporarily amplifies change until a specific event is completed, as in uterine contractions during childbirth."
      ]],
      [["التطبيقات الفسيولوجية في العلاج الطبيعي", "Physiological Applications in Physiotherapy"], [
        "ترتبط وظائف الخلايا مباشرة باستجابة الجسم للنشاط البدني والتأهيل. أثناء التمرين تزداد حاجة الخلايا العضلية إلى ATP، ويرتفع استهلاك الأكسجين وإنتاج ثاني أكسيد الكربون والحرارة. تستجيب أجهزة الجسم بزيادة التهوية الرئوية وتدفق الدم إلى العضلات والتعرق للمساعدة في المحافظة على الاتزان الداخلي. كما تعتمد استعادة وظيفة العضلات بعد الإصابة على تصنيع البروتين وإصلاح الأغشية والأنسجة والتكيف مع الأحمال التدريبية. ويساعد فهم النقل عبر الأغشية والتدرجات الأيونية ووظيفة العضيات على تفسير الاستجابة العصبية والعضلية للتمرين. وفي الممارسة السريرية، ينبغي مراقبة الأعراض والعلامات الحيوية والاستجابة للجهد، وتعديل شدة النشاط وفق حالة المريض وقدرته على التحمل.",
        "Cellular function is directly related to the body's response to exercise and rehabilitation. During exercise, muscle cells require more ATP and increase oxygen consumption, carbon dioxide production, and heat generation. The body responds by increasing ventilation, directing more blood to active muscles, and producing sweat to help maintain homeostasis. Muscle recovery after injury also depends on protein synthesis, membrane and tissue repair, and adaptation to training loads. Understanding membrane transport, ion gradients, and organelle function helps explain neuromuscular responses to exercise. In clinical practice, symptoms, vital signs, and exercise tolerance should be monitored, and activity intensity adjusted to the patient's condition."
      ]],
    ],
    quiz: [
      [["أي العمليات تستهلك ATP مباشرة؟", "Which process directly uses ATP?"], [["الانتشار", "Diffusion"], ["مضخة الصوديوم والبوتاسيوم", "Sodium-potassium pump"], ["الأسموزية", "Osmosis"]], 1],
      [["أين يُنتج معظم ATP؟", "Where is most ATP produced?"], [["الميتوكوندريا", "Mitochondria"], ["النواة", "Nucleus"], ["جهاز جولجي", "Golgi apparatus"]], 0],
    ],
    refs: "OpenStax, Anatomy and Physiology 2e, Chapters 1 and 3.",
  },
  "topic-4": {

  "topic-4": {
    title: ["فسيولوجيا العضلات", "Muscle Physiology"],
    fig: ["القسيم العضلي: خيوط الأكتين (بالكحلي) تنزلق على الميوسين (بالذهبي) بين خطّي Z.", "Sarcomere: actin (navy) slides over myosin (gold) between Z lines."],
    parts: [
      [["التركيب", "Structure"], ["العضلة حزم من الألياف، وكل ليف يحوي لييفات مكونة من قسيمات متتالية. القسيم هو وحدة الانقباض، ويمتد بين خطّي Z.", "Muscle contains bundles of fibers; each fiber holds myofibrils made of sarcomeres. The sarcomere, between two Z lines, is the contractile unit."]],
      [["اقتران الإثارة بالانقباض", "Excitation-contraction coupling"], ["يتحرر الأستيل كولين في الوصلة العصبية العضلية، فينتقل جهد الفعل عبر الأنابيب المستعرضة، ويخرج الكالسيوم من الشبكة الساركوبلازمية ويرتبط بالتروبونين فتنكشف مواقع ارتباط الميوسين.", "Acetylcholine at the neuromuscular junction triggers an action potential down T tubules; calcium released from the sarcoplasmic reticulum binds troponin, exposing myosin binding sites."]],
      [["الخيوط المنزلقة", "Sliding filaments"], ["ترتبط رؤوس الميوسين بالأكتين وتسحبه ثم تنفصل بارتباط ATP جديد. تقصر المنطقة I والمنطقة H، ويبقى طول الشريط A ثابتًا.", "Myosin heads attach to actin, pull, and detach when new ATP binds. The I band and H zone shorten; the A band stays the same."]],
      [["الطاقة وأنواع الألياف", "Energy and fiber types"], ["فوسفات الكرياتين للجهد القصير جدًا، ثم تحلل الجلوكوز، ثم الأكسدة الهوائية للجهد الطويل. ألياف النوع I بطيئة ومقاومة للتعب، وIIa سريعة ومقاومة نسبيًا، وIIx أسرع وأسرع تعبًا.", "Creatine phosphate fuels very brief effort, then glycolysis, then oxidative metabolism. Type I fibers are slow and fatigue-resistant, IIa fast and fairly resistant, IIx fastest and fatigable."]],
      [["القوة وأنواع الانقباض", "Force and contraction types"], ["تزداد القوة بتجنيد وحدات حركية أكثر، من الأصغر إلى الأكبر، وبزيادة معدل إطلاقها. والانقباض إما ثابت (متساوي الطول) أو متحرك: مركزي تقصر فيه العضلة، أو لامركزي تطول.", "Force rises by recruiting motor units, small to large, and increasing firing rate. Contractions are isometric, concentric (shortening), or eccentric (lengthening)."]],
      [["في العلاج الطبيعي", "In physiotherapy"], ["تحسن القوة في الأسابيع الأولى يعود أساسًا للتكيف العصبي، ثم يتضح التضخم. والتمرين اللامركزي غير المعتاد قد يسبب ألمًا متأخرًا، فيُدرّج الحمل بحسب حالة المريض.", "Early strength gains are mainly neural, with hypertrophy becoming clearer later. Unfamiliar eccentric work can cause delayed soreness, so load is progressed to the patient."]],
    ],
    quiz: [
      [["بماذا يرتبط الكالسيوم في العضلة الهيكلية؟", "What does calcium bind in skeletal muscle?"], [["التروبونين", "Troponin"], ["الكولاجين", "Collagen"], ["الميالين", "Myelin"]], 0],
      [["أي الألياف أكثر مقاومة للتعب؟", "Which fiber type resists fatigue most?"], [["IIx", "IIx"], ["IIa", "IIa"], ["I", "I"]], 2],
    ],
    refs: "OpenStax, Anatomy and Physiology 2e, ch. 10.",
  },
  "topic-5": {
    title: ["فسيولوجيا الجهاز القلبي الوعائي", "Cardiovascular Physiology"],
    fig: ["مفهوم أساسي: النتاج القلبي = معدل القلب × حجم الضربة.", "Key concept: cardiac output = heart rate × stroke volume."],
    parts: [
      [["الوظيفة والدورتان", "Function and circuits"], ["ينقل الجهاز القلبي الوعائي الأكسجين والغذاء والهرمونات والحرارة ويزيل الفضلات. يضخ الجانب الأيمن الدم إلى الرئتين بضغط منخفض، ويضخه الأيسر إلى الجسم بضغط أعلى، ولذلك جدار البطين الأيسر أسمك. وتمنع الصمامات رجوع الدم.", "It delivers oxygen, nutrients, hormones, and heat and removes waste. The right side pumps to the lungs at low pressure; the left pumps to the body at higher pressure, so its wall is thicker. Valves prevent backflow."]],
      [["التوصيل الكهربائي", "Electrical conduction"], ["تبدأ الإشارة من العقدة الجيبية الأذينية (60 إلى 100 نبضة في الدقيقة راحةً عند البالغين)، ثم العقدة الأذينية البطينية حيث تتأخر ليمتلئ البطينان، ثم حزمة هِس وفرعيها وألياف بوركنجي. ويعدّل الجهاز الودي المعدل بالزيادة ونظير الودي بالنقصان.", "Impulses start in the SA node (60 to 100 bpm at rest in adults), pause at the AV node to allow filling, then travel through the bundle of His, branches, and Purkinje fibers. Sympathetic input speeds the rate; parasympathetic slows it."]],
      [["الدورة القلبية", "Cardiac cycle"], ["في الانبساط يرتخي البطينان ويمتلئان. وفي الانقباض يرتفع الضغط فتغلق الصمامات الأذينية البطينية (الصوت الأول)، ثم تنفتح الهلالية ويُقذف الدم، ثم تغلق (الصوت الثاني).", "In diastole the ventricles relax and fill. In systole pressure rises, AV valves close (first sound), semilunar valves open and blood is ejected, then they close (second sound)."]],
      [["النتاج القلبي", "Cardiac output"], ["يبلغ نحو 5 لترات في الدقيقة راحةً (مثلًا 70 نبضة × 70 مل). ويتأثر حجم الضربة بالتحميل القبلي وقوة الانقباض والتحميل البعدي. وبحسب قانون فرانك ستارلنغ تزيد قوة الانقباض بزيادة امتلاء البطين ضمن حدود.", "About 5 L/min at rest (for example 70 bpm × 70 mL). Stroke volume depends on preload, contractility, and afterload. By Frank-Starling, greater filling increases force within limits."]],
      [["الأوعية وضغط الدم", "Vessels and blood pressure"], ["الشرايين تنقل بضغط عالٍ، والشرينات تنظم المقاومة، والشعيرات للتبادل، والأوردة خزان للدم. يعتمد الضغط على النتاج القلبي والمقاومة الطرفية، ويضبطه سريعًا منعكس مستقبلات الضغط، وعلى المدى الأطول الكلى والهرمونات.", "Arteries carry high-pressure flow, arterioles set resistance, capillaries exchange, veins store blood. Pressure depends on cardiac output and resistance, regulated quickly by baroreflexes and over time by kidneys and hormones."]],
      [["استجابة التمرين", "Exercise response"], ["يزداد معدل القلب وحجم الضربة، وتتوسع أوعية العضلات العاملة. يرتفع الضغط الانقباضي عادةً، ويبقى الانبساطي قريبًا من حاله أو يتغير قليلًا. والتدريب الهوائي يزيد حجم الضربة ويخفض معدل الراحة.", "Heart rate and stroke volume rise and muscle vessels dilate. Systolic pressure normally rises while diastolic changes little. Aerobic training raises stroke volume and lowers resting heart rate."]],
      [["في العلاج الطبيعي", "In physiotherapy"], ["تُراقب العلامات الحيوية والأعراض وشدة الجهد المُدرَك. ألم الصدر أو الدوخة أو ضيق التنفس غير المعتاد أو هبوط الضغط الانقباضي مع زيادة الجهد تستدعي إيقاف التمرين وطلب تقييم طبي.", "Monitor vital signs, symptoms, and perceived exertion. Chest pain, dizziness, unusual breathlessness, or a fall in systolic pressure with rising effort call for stopping and seeking medical assessment."]],
    ],
    quiz: [
      [["أين تبدأ الإشارة القلبية طبيعيًا؟", "Where does the heartbeat start?"], [["العقدة الأذينية البطينية", "AV node"], ["العقدة الجيبية الأذينية", "SA node"], ["ألياف بوركنجي", "Purkinje fibers"]], 1],
      [["ما معادلة النتاج القلبي؟", "Cardiac output equals?"], [["المعدل × حجم الضربة", "Rate × stroke volume"], ["الضغط × المقاومة", "Pressure × resistance"], ["المعدل ÷ حجم الضربة", "Rate ÷ stroke volume"]], 0],
      [["أي الأوعية تنظم المقاومة أساسًا؟", "Which vessels mainly set resistance?"], [["الأوردة", "Veins"], ["الشعيرات", "Capillaries"], ["الشرينات", "Arterioles"]], 2],
    ],
    refs: "OpenStax, Anatomy and Physiology 2e, ch. 19-20.",
  },
  "topic-6": {
    title: ["فسيولوجيا الجهاز التنفسي", "Respiratory Physiology"],
    fig: ["مفهوم أساسي: الغازات تنتشر من الضغط الجزئي الأعلى إلى الأقل.", "Key concept: gases diffuse from higher to lower partial pressure."],
    parts: [
      [["التهوية والتنفس", "Ventilation and respiration"], ["التهوية حركة الهواء دخولًا وخروجًا، والتنفس الخارجي تبادل الغازات في الرئة، والداخلي تبادلها في الأنسجة.", "Ventilation moves air; external respiration exchanges gas in the lungs; internal respiration exchanges it in tissues."]],
      [["ميكانيكا التنفس", "Breathing mechanics"], ["في الشهيق ينقبض الحجاب الحاجز والعضلات الوربية الخارجية فيزيد حجم الصدر ويقل الضغط فيدخل الهواء. الزفير الهادئ سلبي بالارتداد المرن، والقسري تساعد فيه عضلات البطن والوربية الداخلية.", "Diaphragm and external intercostals enlarge the chest, lowering pressure so air enters. Quiet expiration is passive recoil; forced expiration uses abdominals and internal intercostals."]],
      [["المطاوعة والمقاومة", "Compliance and resistance"], ["المطاوعة سهولة تمدد الرئة والصدر. ويقلل السورفاكتانت التوتر السطحي فيحد من انخماص الحويصلات. وتزداد المقاومة بشدة عند تضيق المجاري الهوائية.", "Compliance is ease of expansion. Surfactant lowers surface tension and limits alveolar collapse. Resistance rises sharply when airways narrow."]],
      [["الحجوم الرئوية", "Lung volumes"], ["الحجم المدّي نحو 500 مل لكل نفس عند بالغ متوسط، بمعدل 12 إلى 20 نفسًا في الدقيقة. السعة الحيوية أقصى زفير بعد أقصى شهيق، والحجم المتبقي ما يبقى بعد الزفير الأقصى.", "Tidal volume is about 500 mL at 12 to 20 breaths per minute in an average adult. Vital capacity is the maximum exhalation after a maximum inhalation; residual volume remains."]],
      [["نقل الغازات", "Gas transport"], ["ينتقل معظم الأكسجين (نحو 98%) مرتبطًا بالهيموغلوبين. وثاني أكسيد الكربون ينتقل أساسًا على شكل بيكربونات، وبعضه مع الهيموغلوبين أو ذائبًا. ويسهل تحرر الأكسجين بارتفاع الحرارة وانخفاض pH في العضلة العاملة.", "About 98% of oxygen travels on hemoglobin. CO2 travels mainly as bicarbonate, some on hemoglobin or dissolved. Heat and lower pH in working muscle favor oxygen release."]],
      [["التحكم بالتنفس", "Control of breathing"], ["مراكز في النخاع المستطيل والجسر تحدد الإيقاع. والمحفز الأهم عادةً ارتفاع ثاني أكسيد الكربون الذي يغير pH فترصده المستقبلات الكيميائية المركزية، وترصد الطرفية انخفاض الأكسجين أيضًا.", "The medulla and pons set rhythm. The main drive is usually CO2 changing pH, sensed centrally; peripheral chemoreceptors also sense low oxygen."]],
      [["في العلاج الطبيعي", "In physiotherapy"], ["يشمل التقييم معدل التنفس ونمطه وتمدد الصدر واستخدام العضلات المساعدة وتشبع الأكسجين. وتُختار تمارين التنفس وتنظيف المجاري الهوائية والتأهيل الرئوي بحسب التقييم.", "Assess rate, pattern, chest expansion, accessory muscle use, and oxygen saturation, then select breathing exercises, airway clearance, and pulmonary rehabilitation."]],
    ],
    quiz: [
      [["ما العضلة الرئيسية للشهيق؟", "Main muscle of inspiration?"], [["الحجاب الحاجز", "Diaphragm"], ["البطنية المستقيمة", "Rectus abdominis"], ["شبه المنحرفة", "Trapezius"]], 0],
      [["كيف ينتقل معظم الأكسجين؟", "How is most oxygen carried?"], [["ذائبًا", "Dissolved"], ["مع الهيموغلوبين", "On hemoglobin"], ["على شكل بيكربونات", "As bicarbonate"]], 1],
      [["ما وظيفة السورفاكتانت؟", "What does surfactant do?"], [["يزيد المقاومة", "Raises resistance"], ["ينقل الأكسجين", "Carries oxygen"], ["يقلل التوتر السطحي", "Lowers surface tension"]], 2],
    ],
    refs: "OpenStax, Anatomy and Physiology 2e, ch. 22.",
  },
};

type X = { intro: P; img: string; imgAr?: string; imgPage: string; goals: P[]; seqTitle: P; seq: P[]; terms: [string, string, P][] };
const file = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const page = "https://commons.wikimedia.org/wiki/File:";

const extras: Record<string, X> = {
  "topic-2": {
    intro: ["الخلية هي أصغر وحدة حية قادرة على أداء وظائف الحياة. يعرض هذا الدرس تركيب غشائها، وكيف تنتقل المواد عبره، وكيف يحافظ الجسم على استقرار بيئته الداخلية التي تعيش فيها الخلايا.", "The cell is the smallest living unit. This lesson covers its membrane, how substances cross it, and how the body keeps the cells' internal environment stable."],
    img: "Cell_membrane_detailed_diagram_en.svg", imgPage: "Cell_membrane_detailed_diagram_en.svg",
    goals: [["وصف تركيب الغشاء والعضيات.", "Describe the membrane and organelles."], ["التمييز بين أنواع النقل.", "Differentiate transport types."], ["شرح جهد الراحة.", "Explain the resting potential."], ["تتبع حلقة التغذية الراجعة.", "Trace a feedback loop."]],
    seqTitle: ["حلقة تنظيم حرارة الجسم", "Temperature control loop"],
    seq: [["ارتفاع حرارة الجسم.", "Body temperature rises."], ["ترصده المستقبلات الحرارية.", "Thermoreceptors detect it."], ["يقارنه تحت المهاد بالقيمة المرجعية.", "The hypothalamus compares it with the set point."], ["تتوسع أوعية الجلد ويزداد التعرق.", "Skin vessels dilate and sweating increases."], ["تعود الحرارة نحو طبيعتها.", "Temperature returns toward normal."]],
    terms: [["الانتشار", "Diffusion", ["حركة المواد من التركيز الأعلى إلى الأقل.", "Movement from high to low concentration."]], ["الأسموزية", "Osmosis", ["حركة الماء عبر غشاء منفذ انتقائيًا.", "Water movement across a selective membrane."]], ["النقل النشط", "Active transport", ["نقل يستهلك طاقة.", "Transport that uses energy."]], ["الاتزان الداخلي", "Homeostasis", ["استقرار نسبي للبيئة الداخلية.", "A relatively stable internal environment."]]],
  },
  "topic-3": {
    intro: ["الجهاز العصبي يستقبل المعلومات ويعالجها ويصدر الأوامر. يعرض هذا الدرس كيف تتولد الإشارة العصبية وتنتقل، وكيف يتحكم الجهاز العصبي في الحركة.", "The nervous system receives, processes, and responds to information. This lesson covers how signals are generated and transmitted and how movement is controlled."],
    img: "Spinal_Cord_Sectional_Anatomy.png", imgPage: "Spinal_Cord_Sectional_Anatomy.png",
    goals: [["وصف تنظيم الجهاز العصبي.", "Describe nervous system organization."], ["شرح جهد الفعل.", "Explain the action potential."], ["وصف النقل المشبكي.", "Describe synaptic transmission."], ["تتبع قوس المنعكس.", "Trace a reflex arc."]],
    seqTitle: ["خطوات منعكس الرضفة", "Knee-jerk reflex steps"],
    seq: [["طرق وتر الرضفة.", "The patellar tendon is tapped."], ["تتمدد العضلة رباعية الرؤوس ومغازلها.", "The quadriceps and its spindles stretch."], ["ينقل العصبون الحسي الإشارة إلى الحبل الشوكي.", "The sensory neuron signals the spinal cord."], ["يتشابك مع العصبون الحركي.", "It synapses with the motor neuron."], ["تنقبض العضلة وتنبسط الركبة.", "The muscle contracts and the knee extends."]],
    terms: [["العصبون", "Neuron", ["خلية تنقل الإشارات العصبية.", "A signal-conducting cell."]], ["المشبك", "Synapse", ["موضع انتقال الإشارة بين خليتين.", "Junction between cells."]], ["الميالين", "Myelin", ["غمد يسرّع التوصيل.", "A sheath that speeds conduction."]], ["اللدونة العصبية", "Neuroplasticity", ["قدرة الجهاز العصبي على التكيف.", "The ability of the nervous system to adapt."]]],
  },
  "topic-4": {
    intro: ["العضلات الهيكلية تحوّل الطاقة الكيميائية إلى قوة وحركة. يعرض هذا الدرس تركيبها وآلية انقباضها ومصادر طاقتها وتكيفها مع التمرين.", "Skeletal muscle converts chemical energy into force and movement. This lesson covers its structure, contraction, energy, and adaptation."],
    img: "Muscular_System.jpg", imgPage: "Muscular_System.jpg",
    goals: [["وصف تركيب العضلة والقسيم.", "Describe muscle and sarcomere structure."], ["شرح اقتران الإثارة بالانقباض.", "Explain excitation-contraction coupling."], ["مقارنة أنواع الألياف.", "Compare fiber types."], ["التمييز بين أنواع الانقباض.", "Differentiate contraction types."]],
    seqTitle: ["من الإشارة إلى الانقباض", "From signal to contraction"],
    seq: [["يصل السيال إلى الوصلة العصبية العضلية.", "The impulse reaches the neuromuscular junction."], ["يتحرر الأستيل كولين.", "Acetylcholine is released."], ["ينتقل جهد الفعل عبر الأنابيب المستعرضة.", "The action potential travels down T tubules."], ["يخرج الكالسيوم ويرتبط بالتروبونين.", "Calcium is released and binds troponin."], ["يسحب الميوسين الأكتين.", "Myosin pulls actin."], ["يعاد ضخ الكالسيوم فترتخي العضلة.", "Calcium is pumped back and the muscle relaxes."]],
    terms: [["القسيم العضلي", "Sarcomere", ["وحدة الانقباض.", "The contractile unit."]], ["الوحدة الحركية", "Motor unit", ["عصبون حركي والألياف التي يغذيها.", "A motor neuron and its fibers."]], ["الانقباض اللامركزي", "Eccentric", ["انقباض تطول فيه العضلة.", "Contraction while lengthening."]], ["التضخم", "Hypertrophy", ["زيادة حجم الألياف.", "Increase in fiber size."]]],
  },
  "topic-5": {
    intro: ["القلب مضخة تحرك الدم في شبكة من الأوعية. يشرح هذا الدرس كهرباء القلب ودورته ونتاجه وضبط ضغط الدم واستجابته للتمرين.", "The heart pumps blood through a vascular network. This lesson covers conduction, the cardiac cycle, output, blood pressure, and exercise responses."],
    img: "Heart_diagram-en.svg", imgAr: "Heart_diagram-ar.svg", imgPage: "Heart_diagram-en.svg",
    goals: [["تتبع مسار الدم والإشارة الكهربائية.", "Trace blood and electrical flow."], ["شرح الدورة القلبية.", "Explain the cardiac cycle."], ["حساب النتاج القلبي.", "Calculate cardiac output."], ["تمييز استجابات التمرين المقلقة.", "Recognize warning responses."]],
    seqTitle: ["مسار الدم عبر القلب", "Blood flow through the heart"],
    seq: [["الوريدان الأجوفان إلى الأذين الأيمن.", "Venae cavae to right atrium."], ["البطين الأيمن ثم الشريان الرئوي.", "Right ventricle, then pulmonary artery."], ["تبادل الغازات في الرئتين.", "Gas exchange in the lungs."], ["الأوردة الرئوية إلى الأذين الأيسر.", "Pulmonary veins to left atrium."], ["البطين الأيسر ثم الأبهر.", "Left ventricle, then aorta."]],
    terms: [["حجم الضربة", "Stroke volume", ["دم يقذفه البطين في كل نبضة.", "Blood ejected per beat."]], ["التحميل القبلي", "Preload", ["تمدد البطين قبل الانقباض.", "Ventricular stretch before contraction."]], ["التحميل البعدي", "Afterload", ["المقاومة أمام القذف.", "Resistance to ejection."]], ["مستقبلات الضغط", "Baroreceptors", ["ترصد تمدد الشرايين.", "Sense arterial stretch."]]],
  },
  "topic-6": {
    intro: ["يوفر الجهاز التنفسي الأكسجين ويتخلص من ثاني أكسيد الكربون. يشرح هذا الدرس ميكانيكا التنفس والحجوم ونقل الغازات والتحكم.", "The respiratory system supplies oxygen and removes CO2. This lesson covers mechanics, volumes, gas transport, and control."],
    img: "Respiratory_system_complete_ar.svg", imgPage: "Respiratory_system_complete_ar.svg",
    goals: [["شرح ميكانيكا الشهيق والزفير.", "Explain breathing mechanics."], ["تعريف الحجوم الرئوية.", "Define lung volumes."], ["وصف نقل الغازات.", "Describe gas transport."], ["شرح التحكم بالتنفس.", "Explain breathing control."]],
    seqTitle: ["رحلة الأكسجين", "The path of oxygen"],
    seq: [["يدخل الهواء عبر الأنف أو الفم.", "Air enters the nose or mouth."], ["يمر بالقصبة والشعب.", "It passes the trachea and bronchi."], ["يصل إلى الحويصلات.", "It reaches the alveoli."], ["ينتشر إلى الشعيرات.", "It diffuses into capillaries."], ["يحمله الهيموغلوبين إلى الأنسجة.", "Hemoglobin carries it to tissues."]],
    terms: [["الحجم المدّي", "Tidal volume", ["هواء النفس الهادئ.", "Air in a quiet breath."]], ["السعة الحيوية", "Vital capacity", ["أقصى هواء يُزفر بعد أقصى شهيق.", "Maximum exhalable air."]], ["المطاوعة", "Compliance", ["سهولة تمدد الرئة.", "Ease of lung expansion."]], ["نقص الأكسجة", "Hypoxemia", ["انخفاض أكسجين الدم الشرياني.", "Low arterial blood oxygen."]]],
  },
};

const navy = "#243746";
const gold = "#b18b56";

function Figure({ topic }: { topic: string }) {
  if (!["topic-2", "topic-3", "topic-4"].includes(topic)) return null;
  return (
    <svg viewBox="0 0 400 160" style={{ width: "100%", maxWidth: 560 }} aria-hidden="true" fill="none" stroke={navy} strokeWidth="3">
      {topic === "topic-2" && (
        <>
          {Array.from({ length: 18 }, (_, i) => 20 + i * 21).filter((x) => x < 170 || x > 230).map((x) => (
            <g key={x}>
              <circle cx={x} cy="45" r="8" /><path d={`M${x} 53v24`} />
              <circle cx={x} cy="115" r="8" /><path d={`M${x} 107v-24`} />
            </g>
          ))}
          <path d="M180 30q20 20 0 50t0 50M220 30q-20 20 0 50t0 50" stroke={gold} strokeWidth="10" />
        </>
      )}
      {topic === "topic-3" && (
        <>
          <circle cx="70" cy="80" r="28" /><circle cx="70" cy="80" r="8" fill={navy} />
          <path d="M45 65L15 35M42 82H8M48 100L20 130M70 52V20M98 80H330M330 80l45-35M330 80h55M330 80l45 35" />
          {[120, 175, 230, 285].map((x) => <rect key={x} x={x} y="68" width="38" height="24" rx="10" fill={gold} stroke="none" />)}
        </>
      )}
      {topic === "topic-4" && (
        <>
          <path d="M30 20v120M370 20v120" strokeWidth="6" />
          <path d="M30 40h120M30 80h120M30 120h120M250 40h120M250 80h120M250 120h120" />
          <path d="M100 60h200M100 100h200" stroke={gold} strokeWidth="10" />
        </>
      )}
    </svg>
  );
}

export function PhysiologyLesson({ locale, topic }: { locale: string; topic: string }) {
  const ar = locale === "ar";
  const i = ar ? 0 : 1;
  const lesson = lessons[topic];
  const x = extras[topic];
  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}/human-physiology`}>{ar ? "علم وظائف الأعضاء" : "Human Physiology"}</Link>
          </div>
          <h1>{lesson ? lesson.title[i] : ar ? "هذا الدرس قيد الإعداد" : "This lesson is in preparation"}</h1>
          {x && <p>{x.intro[i]}</p>}
          {x && <p>{ar ? "المستوى: جامعي · المجال: علم وظائف الأعضاء" : "Level: Undergraduate · Field: Human Physiology"}</p>}
        </div>
      </section>
      {lesson && (
        <div className="container content-layout">
          <article className="content-main">
            <h2>{ar ? "أهداف التعلم" : "Learning Objectives"}</h2>
            <ul>{x.goals.map((g) => <li key={g[1]}>{g[i]}</li>)}</ul>
            <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4" }}>
              <img src={file + (ar && x.imgAr ? x.imgAr : x.img)} alt={lesson.title[i]} style={{ width: "100%", maxHeight: 480, objectFit: "contain" }} loading="lazy" />
              <figcaption style={{ fontSize: 12 }}>
                <a href={page + x.imgPage} target="_blank" rel="noreferrer">{ar ? "مصدر الصورة وترخيصها: Wikimedia Commons" : "Image source and license: Wikimedia Commons"}</a>
              </figcaption>
            </figure>
            <figure style={{ margin: 0, padding: 18, background: "#f4efe4", textAlign: "center" }}>
              <Figure topic={topic} />
              <figcaption style={{ fontSize: 13 }}>{lesson.fig[i]}</figcaption>
            </figure>
            {lesson.parts.map(([title, body]) => (
              <section key={title[1]} style={{ padding: 18, margin: "16px 0", border: "1px solid var(--line)", background: "#fbf8f1" }}>
                <h2>{title[i]}</h2>
                <p>{body[i]}</p>
              </section>
            ))}
            <h2>{x.seqTitle[i]}</h2>
            <ol>{x.seq.map((t) => <li key={t[1]}>{t[i]}</li>)}</ol>
            <h2>{ar ? "المصطلحات" : "Terminology"}</h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {x.terms.map(([a, e, d]) => (
                    <tr key={e} style={{ borderBottom: "1px solid var(--line)" }}>
                      <td style={{ padding: 10 }}>{a}</td>
                      <td style={{ padding: 10 }}>{e}</td>
                      <td style={{ padding: 10 }}>{d[i]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h2>{ar ? "اختبر فهمك" : "Check Your Understanding"}</h2>
            {lesson.quiz.map(([q, options, answer]) => (
              <div key={q[1]}>
                <h3>{q[i]}</h3>
                <ul>{options.map((o) => <li key={o[1]}>{o[i]}</li>)}</ul>
                <details>
                  <summary>{ar ? "إظهار الإجابة" : "Show answer"}</summary>
                  <p>{options[answer][i]}</p>
                </details>
              </div>
            ))}
            <h2>{ar ? "المراجع" : "References"}</h2>
            <p>{lesson.refs}</p>
            <p>{ar ? "محتوى تعليمي يحتاج إلى مراجعة أكاديمية." : "Educational content that requires academic review."}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href={`/${locale}/human-physiology/topic-${Number(topic.split("-")[1]) - 1}`} className="button-primary">{ar ? "الدرس السابق" : "Previous lesson"}</Link>
              <Link href={`/${locale}/human-physiology/topic-${Number(topic.split("-")[1]) + 1}`} className="button-primary">{ar ? "الدرس التالي" : "Next lesson"}</Link>
            </div>
          </article>
          <aside className="content-aside">
            <h3>{ar ? "محاور الدرس" : "Contents"}</h3>
            <ol>{lesson.parts.map(([title]) => <li key={title[1]}>{title[i]}</li>)}</ol>
          </aside>
        </div>
      )}
    </main>
  );
}
