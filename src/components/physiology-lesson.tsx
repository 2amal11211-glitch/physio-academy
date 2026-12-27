
import Link from "next/link";

type Pair = [string, string];

type Part = {
  title: Pair;
  body: Pair;
};

type Question = {
  question: Pair;
  options: Pair[];
  answer: number;
  explanation: Pair;
};

type Lesson = {
  title: Pair;
  subtitle: Pair;
  image: string;
  imageCaption: Pair;
  introduction: Pair;
  objectives: Pair[];
  parts: Part[];
  terms: [string, string, Pair][];
  questions: Question[];
  references: string[];
};

const imageBase =
  "https://commons.wikimedia.org/wiki/Special:FilePath/";

const lessons: Record<string, Lesson> = {
  "topic-2": {
    title: ["فسيولوجيا الخلية والاتزان الداخلي", "Cell Physiology and Homeostasis"],
    subtitle: ["كيف تحافظ الخلايا على الحياة؟", "How cells maintain life"],
    image: imageBase + "Cell_membrane_detailed_diagram_en.svg",
    imageCaption: ["التركيب التفصيلي لغشاء الخلية", "Detailed structure of the cell membrane"],
    introduction: [
      "تُعد الخلية الوحدة التركيبية والوظيفية الأساسية في جسم الإنسان. وتؤدي الخلايا وظائفها من خلال عمليات حيوية منظمة تشمل إنتاج الطاقة، ونقل المواد، والاستجابة للمؤثرات، والمحافظة على بيئة داخلية مستقرة.",
      "The cell is the basic structural and functional unit of the human body. Cells perform their functions through organized biological processes, including energy production, transport, responses to stimuli, and maintenance of a stable internal environment."
    ],
    objectives: [
      ["شرح تركيب الغشاء البلازمي ووظائفه.", "Explain the structure and functions of the plasma membrane."],
      ["التمييز بين أنواع النقل عبر الغشاء.", "Differentiate between membrane transport mechanisms."],
      ["توضيح دور العضيات في وظائف الخلية.", "Describe the roles of organelles in cellular functions."],
      ["فهم مفهوم الاتزان الداخلي وآليات تنظيمه.", "Understand homeostasis and its regulatory mechanisms."]
    ],
    parts: [
      {
        title: ["1. الغشاء البلازمي", "1. Plasma Membrane"],
        body: [
          "يتكون الغشاء البلازمي بصورة أساسية من طبقتين من الدهون الفسفورية تتخللهما بروتينات غشائية. ويعمل حاجزًا انتقائيًا ينظم دخول المواد إلى الخلية وخروجها، كما يساهم في استقبال الإشارات والتواصل الخلوي.",
          "The plasma membrane consists mainly of a phospholipid bilayer containing membrane proteins. It acts as a selectively permeable barrier, regulating the movement of substances into and out of the cell while supporting signaling and cellular communication."
        ]
      },
      {
        title: ["2. النقل عبر الغشاء", "2. Membrane Transport"],
        body: [
          "يشمل النقل السلبي الانتشار البسيط والانتشار الميسر والتناضح، ولا يتطلب استهلاكًا مباشرًا للطاقة. أما النقل النشط فيستخدم الطاقة لنقل المواد عكس تدرج التركيز، مثل عمل مضخة الصوديوم والبوتاسيوم.",
          "Passive transport includes simple diffusion, facilitated diffusion, and osmosis, and does not directly require cellular energy. Active transport uses energy to move substances against their concentration gradients, as in the sodium-potassium pump."
        ]
      },
      {
        title: ["3. عضيات الخلية", "3. Cell Organelles"],
        body: [
          "تؤدي العضيات وظائف متخصصة؛ فالنواة تحتوي على المادة الوراثية، والميتوكندريا تنتج معظم ATP، والريبوسومات تصنع البروتينات، بينما يشارك جهاز غولجي والشبكة الإندوبلازمية في تعديل البروتينات ونقلها.",
          "Organelles perform specialized functions. The nucleus contains genetic material, mitochondria produce most cellular ATP, ribosomes synthesize proteins, and the Golgi apparatus and endoplasmic reticulum participate in protein processing and transport."
        ]
      },
      {
        title: ["4. الاتزان الداخلي", "4. Homeostasis"],
        body: [
          "الاتزان الداخلي هو قدرة الجسم على المحافظة على استقرار البيئة الداخلية ضمن حدود مناسبة رغم التغيرات الخارجية والداخلية. ومن أمثلته تنظيم درجة الحرارة وسكر الدم ودرجة الحموضة وتوازن السوائل.",
          "Homeostasis is the body's ability to maintain a relatively stable internal environment despite external and internal changes. Examples include regulation of body temperature, blood glucose, pH, and fluid balance."
        ]
      },
      {
        title: ["5. التغذية الراجعة", "5. Feedback Mechanisms"],
        body: [
          "تعمل التغذية الراجعة السلبية على تقليل الانحراف عن القيمة الطبيعية، مثل تنظيم حرارة الجسم. أما التغذية الراجعة الإيجابية فتزيد الاستجابة حتى اكتمال حدث معين، مثل تقلصات الرحم أثناء الولادة.",
          "Negative feedback reduces deviations from a normal set point, such as body temperature regulation. Positive feedback amplifies a response until a specific event is completed, such as uterine contractions during childbirth."
        ]
      }
    ],
    terms: [
      ["Cell membrane", "الغشاء الخلوي", ["حاجز انتقائي يحيط بالخلية وينظم تبادل المواد.", "A selective barrier surrounding the cell and regulating material exchange."]],
      ["Diffusion", "الانتشار", ["انتقال الجزيئات من تركيز مرتفع إلى تركيز منخفض.", "Movement of molecules from higher to lower concentration."]],
      ["Osmosis", "التناضح", ["انتقال الماء عبر غشاء شبه منفذ.", "Movement of water across a semipermeable membrane."]],
      ["ATP", "أدينوسين ثلاثي الفوسفات", ["الجزيء الأساسي المستخدم لنقل الطاقة داخل الخلية.", "The primary molecule used for energy transfer in cells."]],
      ["Homeostasis", "الاتزان الداخلي", ["المحافظة على استقرار البيئة الداخلية للجسم.", "Maintenance of a stable internal environment."]]
    ],
    questions: [
      {
        question: ["ما الوظيفة الأساسية للغشاء البلازمي؟", "What is the primary function of the plasma membrane?"],
        options: [
          ["إنتاج البروتينات", "Protein production"],
          ["تنظيم مرور المواد", "Regulating substance movement"],
          ["تخزين المادة الوراثية", "Storing genetic material"],
          ["إنتاج الهرمونات فقط", "Producing hormones only"]
        ],
        answer: 1,
        explanation: ["ينظم الغشاء البلازمي دخول المواد وخروجها بفضل نفاذيته الاختيارية.", "The plasma membrane regulates entry and exit through selective permeability."]
      },
      {
        question: ["أي عضية مسؤولة عن إنتاج معظم ATP؟", "Which organelle produces most ATP?"],
        options: [
          ["النواة", "Nucleus"],
          ["جهاز غولجي", "Golgi apparatus"],
          ["الميتوكندريا", "Mitochondria"],
          ["الريبوسومات", "Ribosomes"]
        ],
        answer: 2,
        explanation: ["تنتج الميتوكندريا معظم ATP من خلال التنفس الخلوي.", "Mitochondria produce most ATP through cellular respiration."]
      },
      {
        question: ["أي نوع من التغذية الراجعة يحافظ غالبًا على الاتزان الداخلي؟", "Which feedback mechanism commonly maintains homeostasis?"],
        options: [
          ["الإيجابية", "Positive"],
          ["السلبية", "Negative"],
          ["العشوائية", "Random"],
          ["لا توجد تغذية راجعة", "No feedback"]
        ],
        answer: 1,
        explanation: ["تقلل التغذية الراجعة السلبية الانحراف عن القيمة المرجعية.", "Negative feedback reduces deviation from the set point."]
      }
    ],
    references: [
      "OpenStax. Anatomy and Physiology 2e. Chapter 3: The Cellular Level of Organization.",
      "Guyton and Hall. Textbook of Medical Physiology."
    ]
  },

  "topic-3": {
    title: ["فسيولوجيا الجهاز العصبي", "Nervous System Physiology"],
    subtitle: ["الاتصال والتحكم والاستجابة", "Communication, control, and response"],
    image: imageBase + "Complete_neuron_cell_diagram_en.svg",
    imageCaption: ["تركيب الخلية العصبية", "Structure of a neuron"],
    introduction: [
      "الجهاز العصبي شبكة اتصالية متخصصة تستقبل المعلومات الحسية وتعالجها ثم تنظم الاستجابات الحركية والوظائف الداخلية. ويعتمد عمله على الإشارات الكهربائية والكيميائية بين الخلايا العصبية.",
      "The nervous system is a specialized communication network that receives sensory information, processes it, and coordinates motor responses and internal functions. Its activity depends on electrical and chemical signaling between neurons."
    ],
    objectives: [
      ["تحديد أقسام الجهاز العصبي.", "Identify the divisions of the nervous system."],
      ["شرح تركيب الخلية العصبية.", "Explain the structure of a neuron."],
      ["فهم جهد الفعل وانتقال السيالات العصبية.", "Understand action potentials and nerve impulse transmission."],
      ["توضيح دور المشابك والنواقل العصبية.", "Describe the roles of synapses and neurotransmitters."]
    ],
    parts: [
      {
        title: ["1. أقسام الجهاز العصبي", "1. Divisions of the Nervous System"],
        body: [
          "ينقسم الجهاز العصبي تشريحيًا إلى الجهاز العصبي المركزي، ويشمل الدماغ والحبل الشوكي، والجهاز العصبي الطرفي الذي يربط الجهاز المركزي ببقية الجسم. وينقسم الطرفي وظيفيًا إلى جسدي وذاتي.",
          "Anatomically, the nervous system is divided into the central nervous system, which includes the brain and spinal cord, and the peripheral nervous system, which connects the central nervous system to the rest of the body. Functionally, the peripheral system includes somatic and autonomic divisions."
        ]
      },
      {
        title: ["2. الخلية العصبية", "2. The Neuron"],
        body: [
          "تتكون الخلية العصبية من جسم الخلية الذي يحتوي على النواة، والتغصنات التي تستقبل الإشارات، والمحور العصبي الذي ينقل الإشارة إلى خلايا أخرى. وقد يغطي المحور غمد الميالين الذي يزيد سرعة التوصيل.",
          "A neuron consists of a cell body containing the nucleus, dendrites that receive signals, and an axon that transmits signals to other cells. The axon may be covered by a myelin sheath that increases conduction speed."
        ]
      },
      {
        title: ["3. جهد الغشاء وجهد الفعل", "3. Membrane Potential and Action Potential"],
        body: [
          "تحافظ الخلية العصبية في حالة الراحة على فرق في الشحنة الكهربائية بين داخلها وخارجها. وعند وصول منبه مناسب إلى العتبة، تنفتح قنوات أيونية معتمدة على الجهد، فيحدث إزالة الاستقطاب ثم إعادة الاستقطاب.",
          "At rest, a neuron maintains an electrical potential difference between its interior and exterior. When a sufficient stimulus reaches threshold, voltage-gated ion channels open, producing depolarization followed by repolarization."
        ]
      },
      {
        title: ["4. المشابك العصبية", "4. Synapses"],
        body: [
          "المشبك هو منطقة اتصال وظيفي بين خلية عصبية وأخرى أو بين عصبون وخلية مستجيبة. في المشابك الكيميائية تُفرز النواقل العصبية من النهاية قبل المشبكية وترتبط بمستقبلات الخلية التالية.",
          "A synapse is a functional junction between neurons or between a neuron and an effector cell. At chemical synapses, neurotransmitters are released from the presynaptic terminal and bind to receptors on the next cell."
        ]
      },
      {
        title: ["5. الجهاز العصبي الذاتي", "5. Autonomic Nervous System"],
        body: [
          "ينظم الجهاز العصبي الذاتي الوظائف اللاإرادية مثل معدل ضربات القلب والهضم وضغط الدم. ويشمل القسم الودي الذي يهيئ الجسم للنشاط والطوارئ، والقسم نظير الودي الذي يدعم الراحة والهضم.",
          "The autonomic nervous system regulates involuntary functions such as heart rate, digestion, and blood pressure. Its sympathetic division prepares the body for activity and emergencies, while the parasympathetic division supports rest and digestion."
        ]
      }
    ],
    terms: [
      ["Neuron", "خلية عصبية", ["خلية متخصصة في استقبال ونقل المعلومات.", "A cell specialized in receiving and transmitting information."]],
      ["Axon", "محور عصبي", ["امتداد ينقل الإشارات بعيدًا عن جسم الخلية.", "An extension that carries signals away from the cell body."]],
      ["Dendrite", "تغصن عصبي", ["امتداد يستقبل الإشارات من الخلايا الأخرى.", "An extension that receives signals from other cells."]],
      ["Action potential", "جهد الفعل", ["تغير سريع ومؤقت في جهد غشاء الخلية.", "A rapid, temporary change in membrane potential."]],
      ["Synapse", "مشبك عصبي", ["منطقة اتصال وظيفي بين خليتين.", "A functional junction between two cells."]]
    ],
    questions: [
      {
        question: ["ما الجزء الذي ينقل الإشارة بعيدًا عن جسم الخلية العصبية؟", "Which part carries signals away from the neuron cell body?"],
        options: [["التغصنات", "Dendrites"], ["المحور العصبي", "Axon"], ["النواة", "Nucleus"], ["جسم الخلية", "Cell body"]],
        answer: 1,
        explanation: ["المحور العصبي ينقل الإشارات بعيدًا عن جسم الخلية.", "The axon carries signals away from the cell body."]
      },
      {
        question: ["أي قسم يرتبط باستجابة الكر والفر؟", "Which division is associated with the fight-or-flight response?"],
        options: [["نظير الودي", "Parasympathetic"], ["الودي", "Sympathetic"], ["الجسدي", "Somatic"], ["الحسي فقط", "Sensory only"]],
        answer: 1,
        explanation: ["القسم الودي يهيئ الجسم للنشاط والاستجابة للطوارئ.", "The sympathetic division prepares the body for activity and emergencies."]
      }
    ],
    references: [
      "OpenStax. Anatomy and Physiology 2e. Chapter 12: The Nervous System.",
      "Guyton and Hall. Textbook of Medical Physiology."
    ]
  },

  "topic-4": {
    title: ["فسيولوجيا العضلات", "Muscle Physiology"],
    subtitle: ["من الإشارة العصبية إلى الحركة", "From neural signal to movement"],
    image: imageBase + "Sarcomere_diagram.svg",
    imageCaption: ["الوحدة الوظيفية لانقباض العضلات: الساركومير", "The functional contractile unit: the sarcomere"],
    introduction: [
      "تسمح العضلات لجسم الإنسان بالحركة والمحافظة على الوضعية وإنتاج الحرارة. ويعتمد الانقباض العضلي على التفاعل المنظم بين الأكتين والميوسين، وعلى توفر أيونات الكالسيوم والطاقة.",
      "Muscles enable movement, posture maintenance, and heat production. Muscle contraction depends on the coordinated interaction of actin and myosin and the availability of calcium ions and energy."
    ],
    objectives: [
      ["التمييز بين أنواع الأنسجة العضلية.", "Differentiate between muscle tissue types."],
      ["شرح تركيب الليف العضلي والساركومير.", "Explain the structure of a muscle fiber and sarcomere."],
      ["توضيح آلية الانقباض العضلي.", "Describe the mechanism of muscle contraction."],
      ["فهم العلاقة بين القوة العضلية والتعب.", "Understand the relationship between muscle force and fatigue."]
    ],
    parts: [
      {
        title: ["1. أنواع العضلات", "1. Types of Muscle"],
        body: [
          "توجد ثلاثة أنواع رئيسية: العضلات الهيكلية المخططة التي تتحكم بها الإرادة غالبًا، والعضلات القلبية التي تكوّن جدار القلب، والعضلات الملساء الموجودة في جدران الأعضاء الداخلية والأوعية الدموية.",
          "There are three main types: skeletal striated muscle, which is usually under voluntary control; cardiac muscle, which forms the heart wall; and smooth muscle, found in the walls of internal organs and blood vessels."
        ]
      },
      {
        title: ["2. التركيب العضلي", "2. Muscle Structure"],
        body: [
          "تتكون العضلة الهيكلية من حزم، وتتكون الحزم من ألياف عضلية. تحتوي الألياف على لييفات عضلية تتألف من وحدات متكررة تسمى الساركوميرات، وهي الوحدات الوظيفية الأساسية للانقباض.",
          "Skeletal muscle is organized into bundles, which contain muscle fibers. Fibers contain myofibrils made of repeating units called sarcomeres, the basic functional units of contraction."
        ]
      },
      {
        title: ["3. نظرية الخيوط المنزلقة", "3. Sliding Filament Theory"],
        body: [
          "أثناء الانقباض ترتبط رؤوس الميوسين بمواقع على الأكتين وتسحب الخيوط الرفيعة نحو مركز الساركومير. يؤدي ذلك إلى تقارب خطوط Z وقصر الساركومير، دون أن تقصر خيوط الأكتين والميوسين نفسها.",
          "During contraction, myosin heads bind to sites on actin and pull the thin filaments toward the center of the sarcomere. This brings Z-lines closer and shortens the sarcomere without shortening the actin or myosin filaments themselves."
        ]
      },
      {
        title: ["4. دور الكالسيوم والطاقة", "4. Role of Calcium and Energy"],
        body: [
          "يؤدي ارتفاع تركيز الكالسيوم داخل الليف العضلي إلى ارتباطه بالتروبونين، مما يكشف مواقع ارتباط الميوسين على الأكتين. ويوفر ATP الطاقة اللازمة لدورة الجسور العرضية وفصل الميوسين عن الأكتين.",
          "An increase in intracellular calcium allows calcium to bind to troponin, exposing myosin-binding sites on actin. ATP provides the energy needed for cross-bridge cycling and myosin detachment from actin."
        ]
      },
      {
        title: ["5. التعب العضلي", "5. Muscle Fatigue"],
        body: [
          "التعب العضلي انخفاض مؤقت في قدرة العضلة على إنتاج القوة أو المحافظة عليها. وقد يرتبط بعوامل متعددة تشمل التغيرات الأيضية، واضطراب تنظيم الأيونات، وانخفاض كفاءة الإشارات العصبية والعضلية.",
          "Muscle fatigue is a temporary reduction in the ability of a muscle to produce or sustain force. It may involve several factors, including metabolic changes, altered ion regulation, and reduced efficiency of neuromuscular signaling."
        ]
      }
    ],
    terms: [
      ["Sarcomere", "الساركومير", ["الوحدة الانقباضية الأساسية في العضلة المخططة.", "The basic contractile unit of striated muscle."]],
      ["Actin", "الأكتين", ["الخيط البروتيني الرفيع في اللييف العضلي.", "The thin protein filament in a myofibril."]],
      ["Myosin", "الميوسين", ["الخيط البروتيني السميك المسؤول عن توليد القوة.", "The thick protein filament responsible for force generation."]],
      ["Troponin", "التروبونين", ["بروتين تنظيمي يرتبط بالكالسيوم أثناء الانقباض.", "A regulatory protein that binds calcium during contraction."]],
      ["Muscle fatigue", "التعب العضلي", ["انخفاض القدرة على إنتاج القوة العضلية.", "A reduction in the ability to produce muscle force."]]
    ],
    questions: [
      {
        question: ["ما الوحدة الوظيفية الأساسية للانقباض العضلي؟", "What is the basic functional unit of muscle contraction?"],
        options: [["الليف العضلي", "Muscle fiber"], ["الساركومير", "Sarcomere"], ["العصبون", "Neuron"], ["الوتر", "Tendon"]],
        answer: 1,
        explanation: ["الساركومير هو الوحدة الانقباضية الأساسية في العضلات المخططة.", "The sarcomere is the basic contractile unit of striated muscle."]
      },
      {
        question: ["ما دور الكالسيوم في انقباض العضلات الهيكلية؟", "What is the role of calcium in skeletal muscle contraction?"],
        options: [["إنتاج الأكسجين", "Producing oxygen"], ["الارتباط بالتروبونين", "Binding to troponin"], ["تكسير الأكتين", "Breaking down actin"], ["إيقاف إنتاج ATP", "Stopping ATP production"]],
        answer: 1,
        explanation: ["يرتبط الكالسيوم بالتروبونين ويسمح بكشف مواقع ارتباط الميوسين.", "Calcium binds to troponin and allows myosin-binding sites to be exposed."]
      }
    ],
    references: [
      "OpenStax. Anatomy and Physiology 2e. Chapter 10: Muscle Tissue.",
      "Guyton and Hall. Textbook of Medical Physiology."
    ]
  },

  "topic-5": {
    title: ["فسيولوجيا الجهاز القلبي الوعائي", "Cardiovascular Physiology"],
    subtitle: ["القلب والدورة الدموية ونقل الأكسجين", "The heart, circulation, and oxygen transport"],
    image: imageBase + "Heart_diagram-en.svg",
    imageCaption: ["رسم توضيحي لتركيب القلب", "Illustration of heart structure"],
    introduction: [
      "يعمل الجهاز القلبي الوعائي على نقل الدم والأكسجين والمواد الغذائية إلى الأنسجة، ويساعد على التخلص من الفضلات ونقل الهرمونات وتنظيم حرارة الجسم. ويتكون من القلب والدم والأوعية الدموية.",
      "The cardiovascular system transports blood, oxygen, and nutrients to tissues, helps remove waste products, carries hormones, and contributes to temperature regulation. It consists of the heart, blood, and blood vessels."
    ],
    objectives: [
      ["شرح حجرات القلب وصماماته.", "Explain the chambers and valves of the heart."],
      ["تتبع مسار الدم خلال الدورة الدموية.", "Trace blood flow through the circulation."],
      ["فهم الدورة القلبية والنتاج القلبي.", "Understand the cardiac cycle and cardiac output."],
      ["توضيح تنظيم ضغط الدم.", "Describe blood pressure regulation."]
    ],
    parts: [
      {
        title: ["1. تركيب القلب", "1. Structure of the Heart"],
        body: [
          "يتكون القلب من أربع حجرات: أذين أيمن وأذين أيسر وبطين أيمن وبطين أيسر. تفصل الصمامات بين الحجرات ومخارجها، وتضمن تدفق الدم في اتجاه واحد وتمنع رجوعه.",
          "The heart has four chambers: right and left atria and right and left ventricles. Valves separate the chambers and their outlets, ensuring one-way blood flow and preventing backflow."
        ]
      },
      {
        title: ["2. مسار الدم", "2. Blood Flow"],
        body: [
          "يعود الدم غير المؤكسج من الجسم إلى الأذين الأيمن، ثم ينتقل إلى البطين الأيمن ويُضخ إلى الرئتين. وبعد الأكسجة يعود إلى الأذين الأيسر، ثم البطين الأيسر الذي يضخه إلى جميع أنحاء الجسم.",
          "Deoxygenated blood returns from the body to the right atrium, passes into the right ventricle, and is pumped to the lungs. After oxygenation, it returns to the left atrium, then the left ventricle pumps it throughout the body."
        ]
      },
      {
        title: ["3. الدورة القلبية", "3. Cardiac Cycle"],
        body: [
          "تتكون الدورة القلبية من مرحلتي الانبساط والانقباض. في الانبساط تسترخي حجرات القلب وتمتلئ بالدم، وفي الانقباض ينقبض القلب لدفع الدم إلى الشرايين.",
          "The cardiac cycle consists of diastole and systole. During diastole, the heart chambers relax and fill with blood. During systole, the heart contracts to eject blood into the arteries."
        ]
      },
      {
        title: ["4. النتاج القلبي", "4. Cardiac Output"],
        body: [
          "النتاج القلبي هو حجم الدم الذي يضخه أحد البطينين خلال دقيقة واحدة. ويُحسب بضرب حجم الضربة في معدل ضربات القلب. ويتغير تبعًا لاحتياجات الجسم والنشاط البدني والتنظيم العصبي والهرموني.",
          "Cardiac output is the volume of blood pumped by one ventricle per minute. It is calculated by multiplying stroke volume by heart rate. It changes according to body demands, physical activity, and neural and hormonal regulation."
        ]
      },
      {
        title: ["5. ضغط الدم", "5. Blood Pressure"],
        body: [
          "ضغط الدم هو القوة التي يؤثر بها الدم على جدران الأوعية الدموية. ويتأثر بالنتاج القلبي والمقاومة الوعائية المحيطية وحجم الدم ومرونة الشرايين، ويساهم الجهاز العصبي والكلى والهرمونات في تنظيمه.",
          "Blood pressure is the force exerted by blood against vessel walls. It is influenced by cardiac output, peripheral vascular resistance, blood volume, and arterial elasticity. The nervous system, kidneys, and hormones contribute to its regulation."
        ]
      }
    ],
    terms: [
      ["Cardiac cycle", "الدورة القلبية", ["الأحداث المتتابعة لانقباض القلب وانبساطه.", "The sequence of contraction and relaxation events in the heart."]],
      ["Systole", "الانقباض", ["مرحلة انقباض القلب ودفع الدم.", "The phase when the heart contracts and ejects blood."]],
      ["Diastole", "الانبساط", ["مرحلة ارتخاء القلب وامتلائه بالدم.", "The phase when the heart relaxes and fills with blood."]],
      ["Stroke volume", "حجم الضربة", ["كمية الدم التي يضخها البطين في الضربة الواحدة.", "The amount of blood ejected by a ventricle per beat."]],
      ["Cardiac output", "النتاج القلبي", ["حجم الدم المضخوخ في الدقيقة.", "The volume of blood pumped per minute."]]
    ],
    questions: [
      {
        question: ["أي حجرة تضخ الدم المؤكسج إلى الدورة الدموية الكبرى؟", "Which chamber pumps oxygenated blood into systemic circulation?"],
        options: [["الأذين الأيمن", "Right atrium"], ["البطين الأيمن", "Right ventricle"], ["الأذين الأيسر", "Left atrium"], ["البطين الأيسر", "Left ventricle"]],
        answer: 3,
        explanation: ["يضخ البطين الأيسر الدم المؤكسج إلى الشريان الأبهر.", "The left ventricle pumps oxygenated blood into the aorta."]
      },
      {
        question: ["كيف يُحسب النتاج القلبي؟", "How is cardiac output calculated?"],
        options: [
          ["ضغط الدم × المقاومة", "Blood pressure × resistance"],
          ["حجم الضربة × معدل القلب", "Stroke volume × heart rate"],
          ["معدل التنفس × حجم الرئة", "Respiratory rate × lung volume"],
          ["النبض ÷ حجم الضربة", "Heart rate ÷ stroke volume"]
        ],
        answer: 1,
        explanation: ["النتاج القلبي يساوي حجم الضربة مضروبًا في معدل ضربات القلب.", "Cardiac output equals stroke volume multiplied by heart rate."]
      }
    ],
    references: [
      "OpenStax. Anatomy and Physiology 2e. Chapters 19–20.",
      "Guyton and Hall. Textbook of Medical Physiology."
    ]
  },

  "topic-6": {
    title: ["فسيولوجيا الجهاز التنفسي", "Respiratory Physiology"],
    subtitle: ["التهوية وتبادل الغازات", "Ventilation and gas exchange"],
    image: imageBase + "Respiratory_system_complete_en.svg",
    imageCaption: ["الأعضاء الرئيسية للجهاز التنفسي", "Major organs of the respiratory system"],
    introduction: [
      "يؤمن الجهاز التنفسي تبادل الغازات بين الجسم والبيئة الخارجية؛ إذ يدخل الأكسجين اللازم لعمليات الأيض ويُطرح ثاني أكسيد الكربون الناتج عنها. كما يساهم في تنظيم التوازن الحمضي القاعدي.",
      "The respiratory system enables gas exchange between the body and the external environment. It supplies oxygen needed for metabolism and removes carbon dioxide produced by metabolic processes. It also contributes to acid-base balance."
    ],
    objectives: [
      ["تحديد الأجزاء الرئيسية للجهاز التنفسي.", "Identify the major parts of the respiratory system."],
      ["شرح آلية الشهيق والزفير.", "Explain the mechanisms of inspiration and expiration."],
      ["توضيح تبادل الغازات في الحويصلات.", "Describe gas exchange in the alveoli."],
      ["فهم دور الجهاز التنفسي في تنظيم درجة الحموضة.", "Understand the respiratory role in pH regulation."]
    ],
    parts: [
      {
        title: ["1. مكونات الجهاز التنفسي", "1. Respiratory System Components"],
        body: [
          "يتكون الجهاز التنفسي من الممرات الهوائية العلوية والسفلية، والرئتين، والحويصلات الهوائية. وتعمل الممرات على توصيل الهواء وتنقيته وترطيبه وتدفئته قبل وصوله إلى مناطق تبادل الغازات.",
          "The respiratory system includes the upper and lower airways, lungs, and alveoli. The airways conduct, filter, humidify, and warm incoming air before it reaches the gas-exchange regions."
        ]
      },
      {
        title: ["2. ميكانيكية التنفس", "2. Mechanics of Breathing"],
        body: [
          "أثناء الشهيق ينقبض الحجاب الحاجز ويتحرك إلى الأسفل، وتتسع القفص الصدري، فينخفض الضغط داخل الرئتين ويدخل الهواء. أما أثناء الزفير الهادئ فيرتخي الحجاب الحاجز وتعود الرئتان إلى حجمهما السابق بفعل الارتداد المرن.",
          "During inspiration, the diaphragm contracts and moves downward, expanding the thoracic cavity. This lowers pressure within the lungs and draws air inward. During quiet expiration, the diaphragm relaxes and elastic recoil helps the lungs return toward their resting volume."
        ]
      },
      {
        title: ["3. تبادل الغازات", "3. Gas Exchange"],
        body: [
          "يحدث تبادل الغازات عبر الغشاء التنفسي في الحويصلات الهوائية بالانتشار تبعًا لفروق الضغط الجزئي. ينتقل الأكسجين من الحويصلات إلى الدم، بينما ينتقل ثاني أكسيد الكربون من الدم إلى الحويصلات ليُطرح مع الزفير.",
          "Gas exchange occurs across the alveolar respiratory membrane by diffusion down partial pressure gradients. Oxygen moves from the alveoli into the blood, while carbon dioxide moves from the blood into the alveoli to be exhaled."
        ]
      },
      {
        title: ["4. نقل الأكسجين وثاني أكسيد الكربون", "4. Transport of Oxygen and Carbon Dioxide"],
        body: [
          "ينتقل معظم الأكسجين في الدم مرتبطًا بالهيموغلوبين داخل كريات الدم الحمراء. أما ثاني أكسيد الكربون فيُنقل بطرق متعددة، وأهمها على هيئة بيكربونات في البلازما.",
          "Most oxygen is transported in blood bound to hemoglobin in red blood cells. Carbon dioxide is transported in several forms, mainly as bicarbonate in the plasma."
        ]
      },
      {
        title: ["5. تنظيم التنفس", "5. Regulation of Breathing"],
        body: [
          "تُنظم مراكز التنفس في جذع الدماغ نمط التنفس ومعدله، وتتأثر بمعلومات مستقبلات كيميائية تستجيب للتغيرات في ثاني أكسيد الكربون ودرجة الحموضة والأكسجين.",
          "Respiratory centers in the brainstem regulate breathing pattern and rate. They are influenced by chemoreceptors that respond to changes in carbon dioxide, pH, and oxygen."
        ]
      }
    ],
    terms: [
      ["Alveoli", "الحويصلات الهوائية", ["أكياس هوائية دقيقة يحدث فيها تبادل الغازات.", "Tiny air sacs where gas exchange occurs."]],
      ["Ventilation", "التهوية الرئوية", ["حركة الهواء إلى داخل الرئتين وخارجهما.", "Movement of air into and out of the lungs."]],
      ["Inspiration", "الشهيق", ["دخول الهواء إلى الرئتين.", "Movement of air into the lungs."]],
      ["Expiration", "الزفير", ["خروج الهواء من الرئتين.", "Movement of air out of the lungs."]],
      ["Hemoglobin", "الهيموغلوبين", ["بروتين في كريات الدم الحمراء ينقل الأكسجين.", "A protein in red blood cells that transports oxygen."]]
    ],
    questions: [
      {
        question: ["أين يحدث معظم تبادل الغازات في الرئتين؟", "Where does most gas exchange occur in the lungs?"],
        options: [["القصبة الهوائية", "Trachea"], ["الحنجرة", "Larynx"], ["الحويصلات الهوائية", "Alveoli"], ["البلعوم", "Pharynx"]],
        answer: 2,
        explanation: ["تتميز الحويصلات بجدران رقيقة وشبكة شعيرات دموية تسمح بانتشار الغازات.", "Alveoli have thin walls and a capillary network that allow gas diffusion."]
      },
      {
        question: ["ما العضلة الرئيسية المسؤولة عن الشهيق الهادئ؟", "What is the primary muscle responsible for quiet inspiration?"],
        options: [["الحجاب الحاجز", "Diaphragm"], ["العضلة ذات الرأسين", "Biceps"], ["العضلة الماضغة", "Masseter"], ["عضلات الساق", "Leg muscles"]],
        answer: 0,
        explanation: ["انقباض الحجاب الحاجز يزيد حجم التجويف الصدري ويساعد على دخول الهواء.", "Diaphragm contraction increases thoracic volume and helps draw air into the lungs."]
      }
    ],
    references: [
      "OpenStax. Anatomy and Physiology 2e. Chapter 22: The Respiratory System.",
      "Guyton and Hall. Textbook of Medical Physiology."
    ]
  }
};

export default function PhysiologyLesson({
  locale,
  topic
}: {
  locale: string;
  topic: string;
}) {
  const ar = locale === "ar";
  const lesson = lessons[topic];

  if (!lesson) {
    return (
      <main className="mx-auto max-w-5xl px-5 py-16 text-center" dir={ar ? "rtl" : "ltr"}>
        <h1 className="text-2xl font-bold text-slate-800">
          {ar ? "الدرس غير متاح حاليًا" : "Lesson currently unavailable"}
        </h1>
        <Link
          href={`/${locale}/human-physiology`}
          className="mt-6 inline-block rounded-xl bg-blue-700 px-5 py-3 text-white"
        >
          {ar ? "العودة إلى علم وظائف الأعضاء" : "Back to Human Physiology"}
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6" dir={ar ? "rtl" : "ltr"}>
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/${locale}/human-physiology`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          <span>{ar ? "← العودة إلى علم وظائف الأعضاء" : "← Back to Human Physiology"}</span>
        </Link>

        <header className="rounded-3xl bg-white p-6 shadow-sm sm:p-9">
          <p className="mb-3 text-sm font-bold text-blue-700">
            {ar ? "أكاديمية العلاج الطبيعي | العلوم الأساسية" : "Physio Academy | Basic Sciences"}
          </p>
          <h1 className="text-3xl font-extrabold leading-relaxed text-slate-900 sm:text-4xl">
            {lesson.title[ar ? 0 : 1]}
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            {lesson.subtitle[ar ? 0 : 1]}
          </p>
        </header>

        <section className="mt-7 overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="bg-slate-100 p-4 sm:p-7">
            <img
              src={lesson.image}
              alt={lesson.imageCaption[ar ? 0 : 1]}
              className="mx-auto max-h-[420px] w-full object-contain"
            />
            <p className="mt-3 text-center text-sm text-slate-500">
              {lesson.imageCaption[ar ? 0 : 1]}
            </p>
          </div>
          <div className="p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              {ar ? "مقدمة الدرس" : "Lesson Introduction"}
            </h2>
            <p className="mt-4 text-base leading-9 text-slate-700">
              {lesson.introduction[ar ? 0 : 1]}
            </p>
          </div>
        </section>

        <section className="mt-7 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {ar ? "مخرجات التعلم" : "Learning Objectives"}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {lesson.objectives.map((item, index) => (
              <li key={index} className="flex gap-3 rounded-2xl bg-blue-50 p-4 text-slate-700">
                <span className="font-bold text-blue-700">{index + 1}.</span>
                <span className="leading-7">{item[ar ? 0 : 1]}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7 space-y-5">
          {lesson.parts.map((part, index) => (
            <article key={index} className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold leading-relaxed text-slate-900">
                {part.title[ar ? 0 : 1]}
              </h2>
              <p className="mt-4 text-base leading-9 text-slate-700">
                {part.body[ar ? 0 : 1]}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-7 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {ar ? "المصطلحات العلمية" : "Scientific Terminology"}
          </h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-800">
                  <th className="p-3 text-start">{ar ? "المصطلح" : "Term"}</th>
                  <th className="p-3 text-start">{ar ? "المقابل" : "Translation"}</th>
                  <th className="p-3 text-start">{ar ? "التعريف" : "Definition"}</th>
                </tr>
              </thead>
              <tbody>
                {lesson.terms.map((term, index) => (
                  <tr key={index} className="border-b border-slate-100">
                    <td className="p-3 font-semibold text-blue-800">{term[0]}</td>
                    <td className="p-3 text-slate-700">{term[1]}</td>
                    <td className="p-3 leading-7 text-slate-600">{term[2][ar ? 0 : 1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-7 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {ar ? "اختبر فهمك" : "Test Your Understanding"}
          </h2>
          <div className="mt-6 space-y-7">
            {lesson.questions.map((question, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 p-5">
                <h3 className="font-bold leading-8 text-slate-800">
                  {index + 1}. {question.question[ar ? 0 : 1]}
                </h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <li key={optionIndex} className="rounded-xl bg-slate-50 p-3 text-slate-700">
                      <span className="me-2 font-bold text-blue-700">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      {option[ar ? 0 : 1]}
                    </li>
                  ))}
                </ol>
                <details className="mt-4 rounded-xl bg-blue-50 p-4">
                  <summary className="cursor-pointer font-semibold text-blue-800">
                    {ar ? "إظهار الإجابة والتفسير" : "Show answer and explanation"}
                  </summary>
                  <p className="mt-3 font-bold text-green-800">
                    {question.options[question.answer][ar ? 0 : 1]}
                  </p>
                  <p className="mt-2 leading-7 text-slate-700">
                    {question.explanation[ar ? 0 : 1]}
                  </p>
                </details>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            {ar ? "المراجع العلمية" : "References"}
          </h2>
          <ul className="mt-4 list-inside list-disc space-y-3 text-sm leading-7 text-slate-600">
            {lesson.references.map((reference, index) => (
              <li key={index}>{reference}</li>
            ))}
          </ul>
        </section>

        <footer className="mt-8 rounded-2xl bg-slate-900 p-5 text-center text-sm text-slate-300">
          Physio Academy · {ar ? "موسوعة أكاديمية مستقلة للعلاج الطبيعي" : "Independent Physiotherapy Encyclopedia"}
        </footer>
      </div>
    </main>
  );
}
