from pathlib import Path

F = Path("src/components/physiology-lesson.tsx")
s = F.read_text(encoding="utf-8")

LESSONS = r'''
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
  },'''

EXTRAS = r'''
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
  },'''

if '"topic-5"' not in s:
    a, b = "\n};\n\ntype X", "\n};\n\nconst navy ="
    if a not in s or b not in s:
        raise SystemExit("STOP: run the earlier scripts first")
    s = s.replace(a, LESSONS + a, 1).replace(b, EXTRAS + b, 1)
    s = s.replace("type X = { intro: P; img: string;", "type X = { intro: P; img: string; imgAr?: string;", 1)
    s = s.replace("src={file + x.img}", "src={file + (ar && x.imgAr ? x.imgAr : x.img)}", 1)
    s = s.replace("function Figure({ topic }: { topic: string }) {\n  return (", 'function Figure({ topic }: { topic: string }) {\n  if (!["topic-2", "topic-3", "topic-4"].includes(topic)) return null;\n  return (', 1)
    F.write_text(s, encoding="utf-8")
print("OK")
