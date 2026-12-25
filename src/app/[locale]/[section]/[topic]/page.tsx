

import Link from "next/link";
import { notFound } from "next/navigation";
import { PhysiologyLesson } from "@/components/physiology-lesson";

export default async function TopicPage({
  params,
}: {
  params: Promise<{
    locale: string;
    section: string;
    topic: string;
  }>;
}) {
  const { locale, section, topic } = await params;

if (
  !(
    section === "anatomical-sciences" &&
    ["topic-1", "topic-2", "topic-3", "topic-4", "topic-5", "topic-6"].includes(topic)
  ) &&
  !(
    section === "human-physiology" &&
    ["topic-1", "topic-2", "topic-3", "topic-4", "topic-5", "topic-6", "topic-7", "topic-8", "topic-9", "topic-10", "topic-11", "topic-12"].includes(topic)
  )
) {
  notFound();
}
  
  const ar = locale === "ar";
  if (section === "human-physiology" && topic !== "topic-1") {
    return <PhysiologyLesson locale={locale} topic={topic} />;
  }

if (section === "human-physiology" && topic === "topic-1") {
  const content = ar
    ? [
        {
          title: "1. مفهوم علم وظائف الأعضاء ونطاقه",
          body: `علم وظائف الأعضاء (Physiology) هو أحد العلوم الأساسية في العلوم الطبية والحيوية، ويختص بدراسة الوظائف الطبيعية للكائن الحي، والآليات الفيزيائية والكيميائية التي تعمل من خلالها الخلايا والأنسجة والأعضاء والأجهزة للمحافظة على الحياة.

لا يقتصر هذا العلم على وصف وظيفة عضو معين، بل يدرس كيفية حدوث الوظيفة، والعوامل التي تنظمها، وكيفية استجابة الجسم للتغيرات البيئية والداخلية. فعلى سبيل المثال، لا يدرس فسيولوجيا القلب ضخ الدم فحسب، بل تشمل دراسة النشاط الكهربائي للقلب، وتنظيم معدل ضرباته، والعوامل المؤثرة في قوة انقباض عضلته، والتفاعل بين القلب والأوعية الدموية والجهاز العصبي.

يمكن تقسيم دراسة وظائف الأعضاء إلى مجالات متعددة، منها فسيولوجيا الخلية، والفسيولوجيا العصبية، وفسيولوجيا العضلات، وفسيولوجيا القلب والأوعية الدموية، والفسيولوجيا التنفسية، وفسيولوجيا الكلى، وفسيولوجيا الغدد الصماء، وفسيولوجيا التمارين.

ويُعد فهم هذه المجالات أساسًا لتفسير الاستجابات الطبيعية للجسم، وفهم التغيرات التي تحدث أثناء المرض والإصابة والتأهيل.`
        },
        {
          title: "2. العلاقة بين التشريح وعلم وظائف الأعضاء",
          body: `يرتبط علم التشريح (Anatomy) بعلم وظائف الأعضاء ارتباطًا وثيقًا؛ إذ يدرس التشريح تركيب الجسم ومكوناته ومواقعها وعلاقاتها المكانية، بينما يدرس علم وظائف الأعضاء كيفية عمل هذه التراكيب.

تعتمد الوظيفة الطبيعية للعضو على خصائص تركيبه. فتركيب الحويصلات الهوائية في الرئتين، على سبيل المثال، يوفر مساحة سطحية كبيرة وجدرانًا رقيقة تسمح بتبادل الغازات بكفاءة. كما أن ترتيب الألياف العضلية والبروتينات الانقباضية داخل العضلة يتيح إنتاج القوة والحركة.

ويُعبّر عن هذه العلاقة بمبدأ أساسي في العلوم الطبية: التركيب والوظيفة مترابطان، ولا يمكن فهم أحدهما بصورة كاملة دون الآخر.

أمثلة:
- القلب: يتكون جداره من طبقات متخصصة تساعده على الانقباض وضخ الدم.
- الكلية: تحتوي على وحدات وظيفية تسمى النيفرونات، تقوم بترشيح الدم وتنظيم الماء والأملاح.
- العضلات الهيكلية: تتكون من ألياف متخصصة قادرة على الانقباض استجابة للتنبيه العصبي.
- الرئتان: تحتويان على حويصلات هوائية تتيح تبادل الأكسجين وثاني أكسيد الكربون.`
        },
        {
          title: "3. مستويات التنظيم الوظيفي في جسم الإنسان",
          body: `يعمل جسم الإنسان وفق مستويات تنظيمية مترابطة، يبدأ أصغرها بالمكونات الكيميائية وينتهي بالكائن الحي المتكامل.

أولًا: المستوى الكيميائي (Chemical Level): يشمل الذرات والجزيئات والمركبات الحيوية، مثل الماء والأيونات والبروتينات والدهون والكربوهيدرات والأحماض النووية. وتشارك هذه المكونات في التفاعلات الكيميائية اللازمة للحياة.

ثانيًا: المستوى الخلوي (Cellular Level): الخلية هي الوحدة التركيبية والوظيفية الأساسية للحياة. وتحتوي على عضيات متخصصة تؤدي وظائف مثل إنتاج الطاقة، وتصنيع البروتينات، وتنظيم انتقال المواد.

ثالثًا: المستوى النسيجي (Tissue Level): تتجمع الخلايا المتشابهة والمتعاونة لتكوين الأنسجة. وتشمل الأنسجة الأساسية النسيج الطلائي، والضام، والعضلي، والعصبي.

رابعًا: مستوى الأعضاء (Organ Level): يتكون العضو من نوعين أو أكثر من الأنسجة تعمل معًا لأداء وظيفة محددة، مثل القلب والرئتين والكليتين.

خامسًا: مستوى الأجهزة (Organ-System Level): تتعاون مجموعة من الأعضاء لتكوين جهاز يؤدي مجموعة من الوظائف، مثل الجهاز العصبي والجهاز العضلي الهيكلي والجهاز التنفسي.

سادسًا: مستوى الكائن الحي (Organism Level): يمثل المستوى الذي تتكامل فيه جميع الأجهزة للحفاظ على حياة الإنسان وقدرته على التكيف والاستجابة للبيئة.

أهمية هذه المستويات: أي تغير في مستوى معين قد يؤثر في المستويات الأخرى؛ فالتغيرات الكيميائية داخل الخلية قد تؤثر في وظيفة النسيج، ثم العضو، ثم أداء الجهاز بأكمله.`
        },
        {
          title: "4. البيئة الداخلية والاتزان الداخلي",
          body: `البيئة الداخلية (Internal Environment) هي الوسط السائل المحيط بخلايا الجسم، ويُعد السائل خارج الخلوي (Extracellular Fluid) مكونًا رئيسيًا فيها. ويشمل السائل خارج الخلوي السائل الخلالي المحيط بالخلايا وبلازما الدم داخل الأوعية الدموية.

تحتاج الخلايا إلى بيئة مناسبة لتعمل بكفاءة، تشمل توافر الأكسجين والمواد الغذائية، والمحافظة على تركيزات مناسبة للأيونات، ودرجة الحموضة، ودرجة الحرارة، وتوازن الماء.

الاتزان الداخلي (Homeostasis) هو قدرة الجسم على المحافظة على استقرار نسبي للمتغيرات الداخلية ضمن نطاقات فسيولوجية مناسبة، رغم استمرار التغيرات داخل الجسم وخارجه.

لا يعني الاتزان الداخلي ثبات جميع القيم بصورة مطلقة، بل يعني تنظيمها ضمن نطاقات محددة تتغير أحيانًا وفق النشاط البدني والوقت والحالة الفسيولوجية.

من أهم المتغيرات التي ينظمها الجسم:
- درجة حرارة الجسم.
- تركيز الجلوكوز في الدم.
- ضغط الدم.
- تركيز الأيونات مثل الصوديوم والبوتاسيوم والكالسيوم.
- توازن السوائل وحجم الدم.
- درجة الحموضة (pH).
- تركيز الأكسجين وثاني أكسيد الكربون.

تعتمد المحافظة على الاتزان الداخلي على عمل أجهزة الجسم بصورة متكاملة، وخاصة الجهاز العصبي وجهاز الغدد الصماء والدورة الدموية والكليتين والرئتين.`
        },
        {
          title: "5. آليات التغذية الراجعة",
          body: `تستخدم أجهزة الجسم آليات تنظيمية لمراقبة التغيرات والاستجابة لها. وتُعد آليات التغذية الراجعة (Feedback Mechanisms) من أهم الوسائل المستخدمة في المحافظة على الاتزان الداخلي.

تتكون حلقة التنظيم عادة من ثلاثة عناصر رئيسية:

1. المستقبل (Receptor): يستشعر التغير في أحد المتغيرات الفسيولوجية ويرسل المعلومات.
2. مركز التحكم (Control Center): يستقبل المعلومات ويقارنها بالقيمة أو النطاق المرجعي، ثم يحدد الاستجابة المناسبة.
3. العضو المنفذ (Effector): ينفذ الاستجابة التي تؤدي إلى تعديل المتغير.

التغذية الراجعة السلبية (Negative Feedback):
هي الآلية الأكثر شيوعًا في تنظيم وظائف الجسم. تعمل على مقاومة التغير الأولي وإعادة المتغير نحو نطاقه الفسيولوجي المناسب.

مثال تنظيم درجة الحرارة: عندما ترتفع درجة حرارة الجسم، تستشعر المستقبلات الحرارية هذا التغير، ويعالج مركز التنظيم الحراري في منطقة تحت المهاد المعلومات، ثم تنشط استجابات مثل التعرق وتوسع الأوعية الدموية الجلدية، مما يساعد على فقدان الحرارة.

وعندما تنخفض درجة الحرارة، تنشط استجابات مثل الارتعاش وتضيق الأوعية الجلدية للمساعدة على المحافظة على الحرارة.

التغذية الراجعة الإيجابية (Positive Feedback):
تعمل على تعزيز التغير بدلًا من مقاومته، وتستمر عادة حتى اكتمال حدث فسيولوجي محدد.

مثال الولادة: يؤدي تمدد عنق الرحم إلى زيادة الإشارات العصبية التي تحفز إفراز الأوكسيتوسين، فيزداد انقباض الرحم، مما يؤدي إلى مزيد من تمدد عنق الرحم. تستمر الحلقة حتى اكتمال الولادة.

الفرق الأساسي: التغذية الراجعة السلبية تقلل الانحراف عن النطاق الفسيولوجي، بينما التغذية الراجعة الإيجابية تضخم الاستجابة حتى الوصول إلى نتيجة محددة.`
        },
        {
          title: "6. التكامل بين أجهزة الجسم",
          body: `لا تعمل أجهزة الجسم بصورة مستقلة، بل تعتمد على التواصل والتكامل المستمر فيما بينها. وتظهر أهمية هذا التكامل عند أداء الأنشطة اليومية أو مواجهة التغيرات الفسيولوجية، مثل ممارسة التمارين الرياضية.

أثناء النشاط البدني:
- الجهاز العصبي: ينظم الحركة ويضبط التنسيق بين العضلات.
- الجهاز العضلي الهيكلي: ينتج القوة اللازمة للحركة ويحافظ على وضعية الجسم.
- الجهاز القلبي الوعائي: يزيد توصيل الدم والأكسجين والمواد الغذائية إلى الأنسجة النشطة.
- الجهاز التنفسي: يزيد التهوية الرئوية لدعم تبادل الغازات.
- الجهاز العصبي والغدد الصماء: يساهمان في تنظيم الاستجابة وتعديل نشاط الأعضاء.
- الكلى: تشارك في تنظيم توازن الماء والأملاح، خاصة مع استمرار الجهد والتعرق.

توضح هذه الاستجابات أن الأداء البدني يعتمد على التنسيق بين عدة أجهزة، وليس على وظيفة العضلات وحدها.`
        },
        {
          title: "7. المتغيرات الفسيولوجية والنطاقات المرجعية",
          body: `تُستخدم المتغيرات الفسيولوجية (Physiological Variables) لوصف حالة الجسم ووظائف أجهزته. ويستفيد المختصون من قياس هذه المتغيرات لمتابعة الحالة الصحية والاستجابة للنشاط البدني والتدخلات العلاجية.

من الأمثلة المهمة:
- معدل ضربات القلب (Heart Rate): عدد ضربات القلب خلال الدقيقة.
- ضغط الدم (Blood Pressure): الضغط الذي يمارسه الدم على جدران الأوعية الدموية.
- معدل التنفس (Respiratory Rate): عدد دورات التنفس خلال الدقيقة.
- درجة حرارة الجسم (Body Temperature): مؤشر على التوازن الحراري.
- تشبع الأكسجين (SpO₂): تقدير نسبة الهيموغلوبين المرتبط بالأكسجين في الدم الشرياني المحيطي.

تختلف القيم المرجعية باختلاف العمر والحالة الصحية واللياقة البدنية والأدوية والظروف المحيطة. لذلك يجب تفسير القياسات في سياقها السريري، وعدم الاعتماد على رقم واحد بمعزل عن الأعراض والتاريخ الصحي.

في العلاج الطبيعي، تساعد مراقبة هذه المؤشرات على تقييم استجابة المريض للتمارين، وملاحظة التغيرات غير المتوقعة، وتحديد الحاجة إلى تعديل شدة النشاط أو إيقافه وفق التقييم السريري.`
        },
        {
          title: "8. أهمية علم وظائف الأعضاء في العلاج الطبيعي",
          body: `يُعد علم وظائف الأعضاء أساسًا علميًا للممارسة المهنية في العلاج الطبيعي؛ لأنه يساعد على فهم كيفية استجابة الجسم للحركة والتمارين والإصابات وبرامج التأهيل.

أولًا: فهم وظيفة العضلات: يوضح كيفية حدوث الانقباض العضلي، ودور الجهاز العصبي في تنشيط الألياف العضلية، والعوامل المؤثرة في إنتاج القوة والتعب.

ثانيًا: فهم الاستجابة القلبية التنفسية: يساعد على تفسير تغير معدل ضربات القلب والتهوية الرئوية واستهلاك الأكسجين أثناء النشاط البدني.

ثالثًا: فهم التكيف مع التمارين: يوضح كيف تؤدي الممارسة المنتظمة للنشاط البدني إلى تغيرات فسيولوجية في الجهاز العضلي والقلبي الوعائي والتنفسي.

رابعًا: تفسير التعب والاستشفاء: يساعد على فهم العوامل المرتبطة بانخفاض القدرة على الاستمرار في النشاط، وأهمية الراحة والتعافي والتدرج في الحمل التدريبي.

خامسًا: التقييم السريري: يدعم تفسير العلامات الحيوية والاستجابات الفسيولوجية قبل التمرين وأثناءه وبعده.

سادسًا: تصميم برامج التأهيل: يساهم في اختيار شدة التمارين ومدتها وتكرارها بما يتناسب مع الحالة الوظيفية للمريض وأهداف التأهيل.

يجب أن تُبنى القرارات العلاجية على التقييم الشامل والأدلة العلمية والحالة الفردية للمريض، وليس على المبادئ النظرية وحدها.`
        },
        {
          title: "9. تطبيق سريري: استجابة الجسم للمشي",
          body: `الحالة: يبدأ شخص سليم بالمشي بسرعة معتدلة لمدة عشر دقائق.

الملاحظات الفسيولوجية المتوقعة:
1. يزداد نشاط العضلات الهيكلية لتوليد القوة اللازمة للحركة.
2. يرتفع معدل ضربات القلب تدريجيًا لدعم زيادة تدفق الدم.
3. تزداد التهوية الرئوية لتلبية الاحتياجات المتزايدة للأكسجين والتخلص من ثاني أكسيد الكربون.
4. يزداد تدفق الدم إلى العضلات النشطة نتيجة آليات تنظيم الدورة الدموية.
5. يزداد إنتاج الحرارة في العضلات، وتعمل آليات تنظيم الحرارة على المساعدة في المحافظة على درجة حرارة الجسم.

التحليل الفسيولوجي:
تمثل هذه التغيرات استجابات تكيفية متكاملة تهدف إلى تلبية متطلبات النشاط البدني والمحافظة على الاتزان الداخلي قدر الإمكان.

الأهمية في العلاج الطبيعي:
يمكن للمختص متابعة استجابة المريض للمشي من خلال مراقبة الأعراض ومعدل ضربات القلب والتنفس وتشبع الأكسجين عند الحاجة، ثم تعديل مدة النشاط وشدته وفق الحالة السريرية.`
        }
      ]
    : [
        {
          title: "1. Definition and Scope of Human Physiology",
          body: `Physiology is a fundamental biomedical science concerned with the normal functions of living organisms and the physical and chemical mechanisms that sustain life.

It does not simply describe what an organ does. It examines how a function occurs, how it is regulated, and how the body responds to internal and external changes. For example, cardiovascular physiology examines cardiac pumping, electrical activity, heart rate regulation, myocardial contraction, and interactions between the heart and blood vessels.

Major areas include cell physiology, neurophysiology, muscle physiology, cardiovascular physiology, respiratory physiology, renal physiology, endocrine physiology, and exercise physiology.

Understanding these areas provides the foundation for interpreting normal body responses and the physiological changes associated with disease, injury, and rehabilitation.`
        },
        {
          title: "2. Relationship Between Anatomy and Physiology",
          body: `Anatomy and physiology are closely related biomedical sciences. Anatomy studies the structures of the body, their locations, and their spatial relationships, whereas physiology examines how these structures function.

The normal function of an organ depends on its structural characteristics. For example, the thin walls and large surface area of pulmonary alveoli facilitate gas exchange. Similarly, the arrangement of contractile proteins within skeletal muscle fibers enables force production.

Structure and function are therefore interdependent, and neither can be fully understood in isolation.

Examples:
- Heart: Its specialized wall structure supports contraction and blood pumping.
- Kidney: Its functional units, called nephrons, filter blood and regulate water and electrolytes.
- Skeletal muscle: Specialized muscle fibers contract in response to neural stimulation.
- Lungs: Their alveoli provide the surface for oxygen and carbon dioxide exchange.`
        },
        {
          title: "3. Levels of Functional Organization",
          body: `The human body is organized into interconnected levels, progressing from chemical components to the complete organism.

1. Chemical level: Includes atoms, molecules, and biological compounds such as water, ions, proteins, lipids, carbohydrates, and nucleic acids.
2. Cellular level: The cell is the basic structural and functional unit of life. Its organelles perform specialized functions, including energy production and protein synthesis.
3. Tissue level: Groups of similar and cooperating cells form tissues. The four primary tissue types are epithelial, connective, muscle, and nervous tissue.
4. Organ level: An organ consists of two or more tissue types working together to perform specific functions.
5. Organ-system level: Multiple organs cooperate to perform broader functions, such as movement, circulation, and respiration.
6. Organism level: All body systems integrate to maintain life and enable adaptation to the environment.

A change at one level may influence other levels. For example, altered cellular chemistry can affect tissue function, organ performance, and ultimately the function of an entire body system.`
        },
        {
          title: "4. Internal Environment and Homeostasis",
          body: `The internal environment refers to the fluid surrounding body cells. Extracellular fluid is a major component and includes interstitial fluid surrounding cells and blood plasma within blood vessels.

Cells require an appropriate environment to function effectively. This includes adequate oxygen and nutrients, suitable ion concentrations, proper pH, temperature regulation, and fluid balance.

Homeostasis is the body's ability to maintain relative stability of its internal conditions within appropriate physiological ranges despite continuous internal and external changes.

Homeostasis does not mean that every variable remains absolutely constant. Instead, regulatory mechanisms maintain variables within suitable ranges that may change with physical activity, time, and physiological state.

Important regulated variables include:
- Body temperature.
- Blood glucose concentration.
- Blood pressure.
- Electrolyte concentrations, including sodium, potassium, and calcium.
- Fluid balance and blood volume.
- Blood pH.
- Oxygen and carbon dioxide levels.

Homeostasis depends on coordinated activity among several systems, particularly the nervous, endocrine, cardiovascular, respiratory, and renal systems.`
        },
        {
          title: "5. Feedback Mechanisms",
          body: `The body uses regulatory mechanisms to detect changes and produce appropriate responses. Feedback mechanisms are essential for maintaining homeostasis.

A basic regulatory loop includes three components:

1. Receptor: Detects a change in a physiological variable and sends information.
2. Control center: Receives and processes the information, compares it with an appropriate reference range, and determines the response.
3. Effector: Produces the response that modifies the regulated variable.

Negative feedback:
This is the most common regulatory mechanism in the body. It counteracts the initial change and moves a variable toward its appropriate physiological range.

Example: Temperature regulation. When body temperature rises, thermoreceptors detect the change. The hypothalamus processes the information and activates responses such as sweating and cutaneous vasodilation, which promote heat loss.

When body temperature falls, responses such as shivering and cutaneous vasoconstriction help conserve or generate heat.

Positive feedback:
Positive feedback amplifies an initial change rather than opposing it. It generally continues until a specific physiological event is completed.

Example: Childbirth. Cervical stretching stimulates neural signals that promote oxytocin release. Oxytocin increases uterine contractions, causing further cervical stretching. This cycle continues until delivery.

The key difference is that negative feedback reduces deviation from a regulated range, whereas positive feedback amplifies a response until a defined outcome occurs.`
        },
        {
          title: "6. Integration of Body Systems",
          body: `Body systems do not function independently. They communicate and coordinate continuously to maintain physiological function.

This integration becomes especially clear during physical activity.

During exercise:
- The nervous system coordinates movement and regulates muscle activation.
- The musculoskeletal system produces force and maintains posture.
- The cardiovascular system increases the delivery of blood, oxygen, and nutrients to active tissues.
- The respiratory system increases ventilation to support gas exchange.
- The nervous and endocrine systems contribute to regulation and adjustment of organ activity.
- The kidneys participate in fluid and electrolyte regulation, particularly during prolonged activity and sweating.

These responses demonstrate that physical performance depends on coordinated activity across multiple systems rather than muscle function alone.`
        },
        {
          title: "7. Physiological Variables and Reference Ranges",
          body: `Physiological variables are measurable indicators of body function. They are used to monitor health, evaluate responses to physical activity, and assess clinical interventions.

Important examples include:
- Heart rate: The number of heartbeats per minute.
- Blood pressure: The pressure exerted by circulating blood against vessel walls.
- Respiratory rate: The number of breathing cycles per minute.
- Body temperature: An indicator of thermal regulation.
- Peripheral oxygen saturation (SpO2): An estimate of the percentage of arterial hemoglobin bound to oxygen.

Reference values vary with age, health status, fitness, medication, and environmental conditions. Measurements should therefore be interpreted in their clinical context rather than as isolated numbers.

In physiotherapy, monitoring these variables can help evaluate a patient's response to exercise, identify unexpected changes, and guide decisions about modifying or stopping activity when clinically indicated.`
        },
        {
          title: "8. Importance of Physiology in Physiotherapy",
          body: `Physiology provides an essential scientific foundation for physiotherapy practice because it explains how the body responds to movement, exercise, injury, and rehabilitation.

1. Muscle function: Explains muscle contraction, neural activation, force production, and factors contributing to fatigue.
2. Cardiorespiratory responses: Helps interpret changes in heart rate, pulmonary ventilation, and oxygen consumption during physical activity.
3. Exercise adaptation: Explains physiological changes that occur with regular physical activity in the muscular, cardiovascular, and respiratory systems.
4. Fatigue and recovery: Provides a basis for understanding reduced exercise capacity and the importance of rest, recovery, and progressive loading.
5. Clinical assessment: Supports interpretation of vital signs and physiological responses before, during, and after exercise.
6. Rehabilitation planning: Helps guide the selection of exercise intensity, duration, and frequency according to functional status and rehabilitation goals.

Clinical decisions should be based on comprehensive assessment, scientific evidence, and the individual patient's condition rather than theoretical principles alone.`
        },
        {
          title: "9. Clinical Application: Physiological Responses to Walking",
          body: `Case: A healthy individual begins walking at a moderate pace for ten minutes.

Expected physiological responses:
1. Skeletal muscle activity increases to generate the force required for movement.
2. Heart rate gradually rises to support increased blood flow.
3. Pulmonary ventilation increases to meet oxygen requirements and eliminate additional carbon dioxide.
4. Blood flow to active muscles increases through cardiovascular regulatory mechanisms.
5. Heat production in active muscles rises, and thermoregulatory mechanisms help maintain body temperature.

Physiological interpretation:
These changes represent coordinated adaptive responses that meet the demands of physical activity while maintaining homeostasis as effectively as possible.

Physiotherapy relevance:
A physiotherapist may monitor symptoms, heart rate, respiratory response, and oxygen saturation when clinically indicated, then adjust exercise duration and intensity according to the patient's clinical condition.`
        }
      ];

  const objectives = ar
    ? [
        "تعريف علم وظائف الأعضاء وتوضيح نطاقه في العلوم الطبية.",
        "شرح العلاقة التكاملية بين التشريح ووظائف الأعضاء.",
        "تحديد مستويات التنظيم الوظيفي في جسم الإنسان.",
        "تفسير مفهوم البيئة الداخلية والاتزان الداخلي.",
        "شرح مكونات آليات التغذية الراجعة والتمييز بين أنواعها.",
        "توضيح التكامل الوظيفي بين أجهزة الجسم.",
        "تحديد أهم المتغيرات الفسيولوجية وطرق الاستفادة منها سريريًا.",
        "ربط المبادئ الفسيولوجية بتقييم المرضى وبرامج العلاج الطبيعي."
      ]
    : [
        "Define physiology and describe its scope in biomedical sciences.",
        "Explain the relationship between anatomy and physiology.",
        "Identify the levels of functional organization in the human body.",
        "Explain the internal environment and homeostasis.",
        "Describe feedback mechanisms and distinguish between their types.",
        "Explain the functional integration of body systems.",
        "Identify major physiological variables and their clinical relevance.",
        "Relate physiological principles to patient assessment and physiotherapy."
      ];

  const terms = ar
    ? [
        ["علم وظائف الأعضاء", "Physiology", "دراسة وظائف الجسم والآليات التي تنظمها."],
        ["علم التشريح", "Anatomy", "دراسة تراكيب الجسم ومواقعها وعلاقاتها."],
        ["الخلية", "Cell", "الوحدة التركيبية والوظيفية الأساسية للحياة."],
        ["البيئة الداخلية", "Internal Environment", "الوسط السائل الذي يحيط بخلايا الجسم."],
        ["الاتزان الداخلي", "Homeostasis", "المحافظة على استقرار نسبي للمتغيرات الداخلية."],
        ["التغذية الراجعة السلبية", "Negative Feedback", "آلية تقلل التغير وتعيد المتغير نحو نطاقه المناسب."],
        ["التغذية الراجعة الإيجابية", "Positive Feedback", "آلية تعزز التغير حتى اكتمال حدث محدد."],
        ["المستقبل", "Receptor", "عنصر يستشعر التغير في المتغير الفسيولوجي."],
        ["مركز التحكم", "Control Center", "يعالج المعلومات وينظم الاستجابة."],
        ["العضو المنفذ", "Effector", "ينفذ الاستجابة التنظيمية."]
      ]
    : [
        ["Physiology", "علم وظائف الأعضاء", "Study of body functions and their regulatory mechanisms."],
        ["Anatomy", "علم التشريح", "Study of body structures and their relationships."],
        ["Cell", "الخلية", "The basic structural and functional unit of life."],
        ["Internal Environment", "البيئة الداخلية", "The fluid environment surrounding body cells."],
        ["Homeostasis", "الاتزان الداخلي", "Relative stability of internal physiological conditions."],
        ["Negative Feedback", "التغذية الراجعة السلبية", "A mechanism that counteracts a change."],
        ["Positive Feedback", "التغذية الراجعة الإيجابية", "A mechanism that amplifies a change until an event is completed."],
        ["Receptor", "المستقبل", "Detects a change in a physiological variable."],
        ["Control Center", "مركز التحكم", "Processes information and coordinates a response."],
        ["Effector", "العضو المنفذ", "Carries out the regulatory response."]
      ];

  const questions = ar
    ? [
        {
          question: "ما الهدف الأساسي من علم وظائف الأعضاء؟",
          options: [
            "دراسة شكل الأعضاء ومواقعها فقط",
            "دراسة وظائف الجسم والآليات التي تنظمها",
            "تصنيف الأمراض حسب شدتها",
            "دراسة تركيب العظام فقط"
          ],
          answer: 1,
          explanation: "يدرس علم وظائف الأعضاء كيفية عمل الخلايا والأنسجة والأعضاء والأجهزة، والآليات التي تنظم وظائفها."
        },
        {
          question: "ما العلاقة الصحيحة بين التشريح وعلم وظائف الأعضاء؟",
          options: [
            "لا توجد علاقة بينهما",
            "التشريح يدرس الوظيفة والفسيولوجيا تدرس التركيب",
            "التشريح يدرس التركيب والفسيولوجيا تدرس الوظيفة",
            "كلاهما يدرس الأمراض فقط"
          ],
          answer: 2,
          explanation: "يدرس التشريح بنية الجسم، بينما تدرس الفسيولوجيا وظائف هذه البنى، وهما مجالان متكاملان."
        },
        {
          question: "ما الوحدة التركيبية والوظيفية الأساسية للحياة؟",
          options: ["النسيج", "العضو", "الخلية", "الجهاز"],
          answer: 2,
          explanation: "الخلية هي أصغر وحدة حية تؤدي الوظائف الأساسية اللازمة للحياة."
        },
        {
          question: "أي مما يلي يمثل المستوى الذي يتكون من مجموعة أنسجة تعمل معًا؟",
          options: ["المستوى الكيميائي", "المستوى الخلوي", "مستوى العضو", "مستوى الكائن الحي"],
          answer: 2,
          explanation: "يتكون العضو من نوعين أو أكثر من الأنسجة التي تتعاون لأداء وظيفة محددة."
        },
        {
          question: "ما المقصود بالاتزان الداخلي؟",
          options: [
            "إيقاف جميع التغيرات داخل الجسم",
            "المحافظة على استقرار نسبي للبيئة الداخلية",
            "منع الجسم من الاستجابة للتمارين",
            "ثبات جميع المتغيرات عند قيمة واحدة"
          ],
          answer: 1,
          explanation: "الاتزان الداخلي يعني تنظيم المتغيرات الفسيولوجية ضمن نطاقات مناسبة، وليس منع التغير بصورة مطلقة."
        },
        {
          question: "أي آلية تغذية راجعة تُعد الأكثر شيوعًا في جسم الإنسان؟",
          options: [
            "التغذية الراجعة الإيجابية",
            "التغذية الراجعة السلبية",
            "التغذية العشوائية",
            "لا توجد آليات تغذية راجعة"
          ],
          answer: 1,
          explanation: "التغذية الراجعة السلبية هي الآلية الأكثر شيوعًا؛ لأنها تقاوم التغير وتساعد على المحافظة على الاتزان الداخلي."
        },
        {
          question: "ما الجزء الذي يستشعر التغير في حلقة التغذية الراجعة؟",
          options: ["العضو المنفذ", "المستقبل", "النسيج العضلي", "الجهاز التنفسي"],
          answer: 1,
          explanation: "المستقبل يستشعر التغير ويرسل المعلومات إلى مركز التحكم."
        },
        {
          question: "أي مما يلي يمثل مثالًا على التغذية الراجعة الإيجابية؟",
          options: [
            "التعرق عند ارتفاع درجة الحرارة",
            "تضيق الأوعية عند البرد",
            "انقباضات الرحم أثناء الولادة",
            "تنظيم مستوى الجلوكوز"
          ],
          answer: 2,
          explanation: "تؤدي انقباضات الرحم إلى مزيد من تمدد عنق الرحم، مما يعزز الانقباضات حتى اكتمال الولادة."
        },
        {
          question: "لماذا يزداد معدل ضربات القلب أثناء المشي؟",
          options: [
            "لتقليل تدفق الدم إلى العضلات",
            "لدعم زيادة احتياجات الأنسجة النشطة من الدم والأكسجين",
            "لإيقاف التهوية الرئوية",
            "لمنع إنتاج الحرارة"
          ],
          answer: 1,
          explanation: "يساعد ارتفاع معدل ضربات القلب على دعم النتاج القلبي وتوصيل الدم إلى الأنسجة النشطة أثناء النشاط البدني."
        },
        {
          question: "كيف يستفيد اختصاصي العلاج الطبيعي من علم وظائف الأعضاء؟",
          options: [
            "تحديد لون الملابس العلاجية",
            "فهم الاستجابات الفسيولوجية للحركة والتمارين ومراقبتها",
            "الاستغناء عن التقييم السريري",
            "تحديد التشخيص اعتمادًا على معدل القلب وحده"
          ],
          answer: 1,
          explanation: "يساعد علم وظائف الأعضاء على تفسير استجابة الجسم للنشاط البدني ودعم التقييم والتخطيط العلاجي."
        }
      ]
    : [
        {
          question: "What is the primary purpose of physiology?",
          options: [
            "To study organ shapes and locations only",
            "To study body functions and their regulatory mechanisms",
            "To classify diseases by severity",
            "To study bone structure only"
          ],
          answer: 1,
          explanation: "Physiology examines how cells, tissues, organs, and systems function and how these functions are regulated."
        },
        {
          question: "Which statement correctly describes anatomy and physiology?",
          options: [
            "They are unrelated sciences",
            "Anatomy studies function and physiology studies structure",
            "Anatomy studies structure and physiology studies function",
            "Both study diseases only"
          ],
          answer: 2,
          explanation: "Anatomy examines body structures, whereas physiology examines how those structures function."
        },
        {
          question: "What is the basic structural and functional unit of life?",
          options: ["Tissue", "Organ", "Cell", "Organ system"],
          answer: 2,
          explanation: "The cell is the smallest living unit capable of performing the essential functions of life."
        },
        {
          question: "Which level consists of multiple tissues working together?",
          options: ["Chemical level", "Cellular level", "Organ level", "Organism level"],
          answer: 2,
          explanation: "An organ consists of two or more tissue types that cooperate to perform a specific function."
        },
        {
          question: "What does homeostasis mean?",
          options: [
            "Elimination of all internal changes",
            "Maintenance of relative stability in the internal environment",
            "Prevention of responses to exercise",
            "Keeping all variables at one exact value"
          ],
          answer: 1,
          explanation: "Homeostasis regulates physiological variables within appropriate ranges rather than preventing all changes."
        },
        {
          question: "Which feedback mechanism is most common in the human body?",
          options: [
            "Positive feedback",
            "Negative feedback",
            "Random feedback",
            "No feedback mechanisms"
          ],
          answer: 1,
          explanation: "Negative feedback is the most common mechanism because it counteracts changes and supports homeostasis."
        },
        {
          question: "Which component detects a change in a feedback loop?",
          options: ["Effector", "Receptor", "Muscle tissue", "Respiratory system"],
          answer: 1,
          explanation: "The receptor detects a change and sends information to the control center."
        },
        {
          question: "Which is an example of positive feedback?",
          options: [
            "Sweating when body temperature rises",
            "Vasoconstriction in cold conditions",
            "Uterine contractions during childbirth",
            "Regulation of blood glucose"
          ],
          answer: 2,
          explanation: "Uterine contractions promote further cervical stretching, which strengthens contractions until delivery."
        },
        {
          question: "Why does heart rate increase during walking?",
          options: [
            "To reduce blood flow to muscles",
            "To support increased blood and oxygen demands of active tissues",
            "To stop pulmonary ventilation",
            "To prevent heat production"
          ],
          answer: 1,
          explanation: "An increased heart rate helps support cardiac output and blood delivery to active tissues."
        },
        {
          question: "How does physiology benefit physiotherapists?",
          options: [
            "By selecting treatment clothing",
            "By explaining and monitoring physiological responses to movement and exercise",
            "By eliminating the need for clinical assessment",
            "By diagnosing patients using heart rate alone"
          ],
          answer: 1,
          explanation: "Physiology helps clinicians interpret responses to physical activity and supports assessment and rehabilitation planning."
        }
      ];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10" dir={ar ? "rtl" : "ltr"}>
      <header className="space-y-4">
        <p className="text-sm font-semibold text-blue-600">
          {ar ? "علم وظائف الأعضاء | المستوى التمهيدي" : "Human Physiology | Introductory Level"}
        </p>
        <h1 className="text-3xl font-bold leading-tight">
          {ar ? "مقدمة في علم وظائف الأعضاء" : "Introduction to Human Physiology"}
        </h1>
        <p className="text-lg leading-8 text-gray-600">
          {ar
            ? "مدخل علمي لفهم وظائف جسم الإنسان، وتنظيم البيئة الداخلية، والتكامل بين أجهزة الجسم، وتطبيق المبادئ الفسيولوجية في العلاج الطبيعي."
            : "A scientific introduction to human body functions, internal regulation, the integration of body systems, and the application of physiological principles in physiotherapy."}
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            ar ? "المفاهيم الأساسية" : "Core Concepts",
            ar ? "الاتزان الداخلي" : "Homeostasis",
            ar ? "التكامل الوظيفي" : "System Integration",
            ar ? "التطبيق السريري" : "Clinical Application"
          ].map((tag) => (
            <span key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <section className="rounded-2xl border p-6 space-y-4">
        <h2 className="text-xl font-bold">
          {ar ? "أهداف التعلم" : "Learning Objectives"}
        </h2>
        <p className="leading-7 text-gray-600">
          {ar
            ? "بعد إكمال هذا الدرس، يُتوقع أن يكون الطالب قادرًا على:"
            : "After completing this lesson, the student should be able to:"}
        </p>
        <ul className="list-disc space-y-2 pr-5 leading-7">
          {objectives.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold">
          {ar ? "المحتوى العلمي" : "Academic Content"}
        </h2>
        {content.map((item, index) => (
          <article key={index} className="rounded-2xl border p-6 space-y-3">
            <h3 className="text-xl font-bold leading-8">{item.title}</h3>
            <p className="whitespace-pre-line leading-8 text-gray-700">
              {item.body}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border p-6 space-y-5">
        <h2 className="text-xl font-bold">
          {ar ? "رسم توضيحي: حلقة التغذية الراجعة" : "Diagram: The Feedback Loop"}
        </h2>
        <p className="leading-7 text-gray-600">
          {ar
            ? "توضح العناصر الأساسية التي تعمل معًا لاكتشاف التغير وتنظيم الاستجابة الفسيولوجية."
            : "The diagram illustrates the main components involved in detecting a change and coordinating a physiological response."}
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: ar ? "1. المستقبل" : "1. Receptor",
              body: ar ? "يكتشف التغير ويرسل المعلومات." : "Detects the change and sends information."
            },
            {
              title: ar ? "2. مركز التحكم" : "2. Control Center",
              body: ar ? "يعالج المعلومات ويحدد الاستجابة." : "Processes information and determines the response."
            },
            {
              title: ar ? "3. العضو المنفذ" : "3. Effector",
              body: ar ? "ينفذ الاستجابة التنظيمية." : "Carries out the regulatory response."
            }
          ].map((item, index) => (
            <div key={index} className="rounded-xl bg-blue-50 p-4 text-center space-y-2">
              <div className="font-bold text-blue-800">{item.title}</div>
              <p className="text-sm leading-6 text-gray-700">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm font-semibold text-blue-700">
          {ar
            ? "المستقبل ← مركز التحكم ← العضو المنفذ ← الاستجابة"
            : "Receptor → Control Center → Effector → Response"}
        </p>
        <p className="text-sm leading-7 text-gray-600">
          {ar
            ? "في التغذية الراجعة السلبية، تساعد الاستجابة على تقليل التغير الأولي وإعادة المتغير نحو نطاقه المناسب."
            : "In negative feedback, the response counteracts the initial change and moves the regulated variable toward its appropriate range."}
        </p>
      </section>

      <section className="rounded-2xl border p-6 space-y-4">
        <h2 className="text-xl font-bold">
          {ar ? "جدول المصطلحات العلمية" : "Scientific Terminology"}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b text-right">
                <th className="p-3">{ar ? "المصطلح" : "Term"}</th>
                <th className="p-3">{ar ? "باللغة الأخرى" : "Translation"}</th>
                <th className="p-3">{ar ? "التعريف" : "Definition"}</th>
              </tr>
            </thead>
            <tbody>
              {terms.map((term, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="p-3 font-semibold">{term[0]}</td>
                  <td className="p-3">{term[1]}</td>
                  <td className="p-3 leading-6">{term[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border p-6 space-y-5">
        <h2 className="text-xl font-bold">
          {ar ? "اختبر فهمك" : "Test Your Understanding"}
        </h2>
        <p className="text-sm leading-6 text-gray-600">
          {ar
            ? "اختر الإجابة المناسبة، ثم افتح قسم التفسير لمراجعة المفهوم العلمي."
            : "Select the best answer, then open the explanation to review the underlying concept."}
        </p>
        {questions.map((q, index) => (
          <div key={index} className="space-y-3 border-b pb-5 last:border-0">
            <p className="font-semibold leading-7">
              {index + 1}. {q.question}
            </p>
            <ol className="list-[upper-alpha] space-y-2 pr-6 leading-7">
              {q.options.map((option, optionIndex) => (
                <li key={optionIndex}>{option}</li>
              ))}
            </ol>
            <details className="rounded-lg bg-gray-50 p-3">
              <summary className="cursor-pointer font-semibold">
                {ar ? "إظهار الإجابة والتفسير" : "Show Answer and Explanation"}
              </summary>
              <p className="mt-3 leading-7">
                <strong>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}</strong>
                {q.options[q.answer]}
              </p>
              <p className="mt-2 leading-7 text-gray-600">{q.explanation}</p>
            </details>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border p-6 space-y-4">
        <h2 className="text-xl font-bold">
          {ar ? "المراجع العلمية" : "Scientific References"}
        </h2>
        <ol className="list-decimal space-y-3 pr-5 text-sm leading-7 text-gray-700">
          <li>
            Hall, J. E., & Hall, M. E. (2021). <em>Guyton and Hall Textbook of Medical Physiology</em> (14th ed.). Elsevier.
          </li>
          <li>
            OpenStax. (2022). <em>Anatomy and Physiology 2e</em>. Rice University.
            <a className="break-all text-blue-600 underline" href="https://openstax.org/details/books/anatomy-and-physiology-2e" target="_blank" rel="noreferrer">
              {" "}OpenStax textbook
            </a>
          </li>
          <li>
            Silverthorn, D. U. (2019). <em>Human Physiology: An Integrated Approach</em> (8th ed.). Pearson.
          </li>
        </ol>
        <p className="text-xs leading-6 text-gray-500">
          {ar
            ? "تُستخدم هذه المراجع للتوسع والتحقق من المفاهيم. ينبغي مطابقة أرقام الصفحات والفصول مع النسخة المعتمدة من كل كتاب."
            : "These references support further study and verification. Page and chapter numbers should be checked against the specific edition used."}
        </p>
      </section>
    </main>
  );
}

  const content = ar
    ? [
        {
          title: "ما علم وظائف الأعضاء؟",
          body: "علم وظائف الأعضاء هو العلم الذي يدرس وظائف أعضاء الجسم وأجهزته، والآليات الحيوية والكيميائية التي تحافظ على الحياة. يهتم بفهم كيفية عمل الخلايا والأنسجة والأعضاء بصورة منفردة ومتكاملة."
        },
        {
          title: "مستويات التنظيم الوظيفي",
          body: "يُنظّم الجسم في مستويات مترابطة تبدأ بالمستوى الكيميائي، ثم الخلوي، فالنسيجي، ثم الأعضاء، فالأجهزة، وصولًا إلى الكائن الحي. ويعتمد الأداء الطبيعي للجسم على تكامل هذه المستويات."
        },
        {
          title: "الاتزان الداخلي",
          body: "الاتزان الداخلي (Homeostasis) هو قدرة الجسم على المحافظة على بيئة داخلية مستقرة نسبيًا رغم التغيرات الداخلية والخارجية. يشمل ذلك تنظيم درجة الحرارة، وتركيز الجلوكوز، وضغط الدم، وتوازن السوائل والأيونات."
        },
        {
          title: "آليات التغذية الراجعة",
          body: "تُعد التغذية الراجعة السلبية الآلية الأكثر شيوعًا للمحافظة على الاتزان الداخلي؛ إذ تقلل الاستجابة من التغير الحاصل وتعيد المتغير نحو نطاقه الطبيعي. أما التغذية الراجعة الإيجابية فتُعزز التغير وتستمر حتى اكتمال حدث محدد، مثل انقباضات الولادة."
        },
        {
          title: "أهمية علم وظائف الأعضاء في العلاج الطبيعي",
          body: "يساعد فهم وظائف الأعضاء اختصاصي العلاج الطبيعي على تفسير استجابات الجسم للحركة والتمارين، وفهم التعب العضلي والتكيف القلبي التنفسي، وتحديد الاستجابات الطبيعية وغير الطبيعية أثناء التأهيل."
        }
      ]
    : [
        {
          title: "What Is Human Physiology?",
          body: "Human physiology is the study of the functions of the body's organs and systems, including the biological and chemical mechanisms that sustain life. It explains how cells, tissues, and organs work individually and together."
        },
        {
          title: "Levels of Functional Organization",
          body: "The body is organized into interconnected levels: chemical, cellular, tissue, organ, organ-system, and organism levels. Normal body function depends on the integration of all these levels."
        },
        {
          title: "Homeostasis",
          body: "Homeostasis is the body's ability to maintain a relatively stable internal environment despite internal and external changes. It involves regulating body temperature, blood glucose, blood pressure, fluid balance, and electrolyte concentrations."
        },
        {
          title: "Feedback Mechanisms",
          body: "Negative feedback is the most common mechanism for maintaining homeostasis. It counteracts a change and moves a variable toward its normal range. Positive feedback amplifies a change until a specific event is completed, such as uterine contractions during childbirth."
        },
        {
          title: "Importance of Physiology in Physiotherapy",
          body: "Understanding physiology helps physiotherapists interpret the body's responses to movement and exercise, understand muscle fatigue and cardiorespiratory adaptation, and distinguish normal from abnormal responses during rehabilitation."
        }
      ];

  const objectives = ar
    ? [
        "تعريف علم وظائف الأعضاء وتحديد نطاق دراسته.",
        "شرح مستويات التنظيم الوظيفي في جسم الإنسان.",
        "توضيح مفهوم الاتزان الداخلي وأهميته.",
        "التمييز بين التغذية الراجعة السلبية والإيجابية.",
        "ربط المبادئ الفسيولوجية بالممارسة السريرية للعلاج الطبيعي."
      ]
    : [
        "Define human physiology and describe its scope.",
        "Explain the levels of functional organization in the human body.",
        "Describe homeostasis and its importance.",
        "Differentiate between negative and positive feedback.",
        "Relate physiological principles to physiotherapy practice."
      ];

  const questions = ar
    ? [
        {
          question: "ما المقصود بعلم وظائف الأعضاء؟",
          options: [
            "دراسة تركيب الجسم فقط",
            "دراسة وظائف الجسم وآليات عمل أجهزته",
            "دراسة الأمراض المعدية فقط",
            "دراسة الأدوية وتأثيراتها فقط"
          ],
          answer: 1,
          explanation: "يركز علم وظائف الأعضاء على كيفية عمل الخلايا والأنسجة والأعضاء والأجهزة."
        },
        {
          question: "أي مما يلي يمثل مثالًا على الاتزان الداخلي؟",
          options: [
            "زيادة طول العظام",
            "تنظيم درجة حرارة الجسم",
            "تغير لون الشعر",
            "نمو الأظافر"
          ],
          answer: 1,
          explanation: "ينظم الجسم درجة حرارته ضمن نطاق مناسب رغم تغير الظروف المحيطة."
        },
        {
          question: "ما نوع التغذية الراجعة الأكثر شيوعًا في تنظيم الجسم؟",
          options: [
            "التغذية الراجعة الإيجابية",
            "التغذية الراجعة السلبية",
            "التغذية العشوائية",
            "لا توجد آليات تنظيم"
          ],
          answer: 1,
          explanation: "تقاوم التغذية الراجعة السلبية التغير وتحافظ على استقرار البيئة الداخلية."
        }
      ]
    : [
        {
          question: "What is human physiology?",
          options: [
            "The study of body structure only",
            "The study of body functions and mechanisms",
            "The study of infectious diseases only",
            "The study of drugs only"
          ],
          answer: 1,
          explanation: "Physiology focuses on how cells, tissues, organs, and systems function."
        },
        {
          question: "Which is an example of homeostasis?",
          options: [
            "Increase in bone length",
            "Regulation of body temperature",
            "Change in hair color",
            "Growth of nails"
          ],
          answer: 1,
          explanation: "The body regulates its temperature within a suitable range despite environmental changes."
        },
        {
          question: "Which feedback mechanism is most common in body regulation?",
          options: [
            "Positive feedback",
            "Negative feedback",
            "Random feedback",
            "No regulatory mechanism"
          ],
          answer: 1,
          explanation: "Negative feedback counteracts changes and helps maintain internal stability."
        }
      ];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10" dir={ar ? "rtl" : "ltr"}>
      <div className="space-y-3">
        <p className="text-sm font-semibold text-blue-600">
          {ar ? "علم وظائف الأعضاء" : "Human Physiology"}
        </p>
        <h1 className="text-3xl font-bold">
          {ar ? "مقدمة في علم وظائف الأعضاء" : "Introduction to Human Physiology"}
        </h1>
        <p className="text-gray-500">
          {ar
            ? "مدخل إلى وظائف الجسم وآليات المحافظة على الحياة والاتزان الداخلي."
            : "An introduction to body functions, life-sustaining mechanisms, and homeostasis."}
        </p>
      </div>

      <section className="rounded-2xl border p-6 space-y-4">
        <h2 className="text-xl font-bold">
          {ar ? "أهداف التعلم" : "Learning Objectives"}
        </h2>
        <ul className="list-disc space-y-2 pr-5">
          {objectives.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        {content.map((item, index) => (
          <article key={index} className="rounded-2xl border p-6 space-y-3">
            <h2 className="text-xl font-bold">{item.title}</h2>
            <p className="leading-8 text-gray-700">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border p-6 space-y-5">
        <h2 className="text-xl font-bold">
          {ar ? "اختبر فهمك" : "Test Your Understanding"}
        </h2>
        {questions.map((q, index) => (
          <div key={index} className="space-y-3">
            <p className="font-semibold">{index + 1}. {q.question}</p>
            <ol className="list-[upper-alpha] space-y-2 pr-6">
              {q.options.map((option, optionIndex) => (
                <li key={optionIndex}>{option}</li>
              ))}
            </ol>
            <details className="rounded-lg bg-gray-50 p-3">
              <summary className="cursor-pointer font-semibold">
                {ar ? "إظهار الإجابة والتفسير" : "Show answer and explanation"}
              </summary>
              <p className="mt-2">
                {ar ? "الإجابة الصحيحة: " : "Correct answer: "}
                {q.options[q.answer]}
              </p>
              <p className="mt-1 text-gray-600">{q.explanation}</p>
            </details>
          </div>
        ))}
      </section>
    </main>
  );
}
if (section === "anatomical-sciences" && topic === "topic-4") {
  const topics = ar
    ? [
        ["الموقع والتجويف القلبي", "يقع القلب داخل المنصف الأوسط في التجويف الصدري، بين الرئتين، خلف عظم القص وأمام العمود الفقري. يحيط به غشاء التامور، ويتكون جداره من النِّخاب وعضلة القلب والشغاف."],
        ["حجرات القلب", "يتكون القلب من أربع حجرات: الأذين الأيمن والأذين الأيسر والبطين الأيمن والبطين الأيسر. يستقبل الأذينان الدم، بينما تضخ البطينات الدم إلى الدورة الرئوية والجهازية. يفصل الحاجز بين الجانب الأيمن والأيسر."],
        ["صمامات القلب", "تشمل الصمامات الأذينية البطينية: ثلاثي الشرفات بين الأذين الأيمن والبطين الأيمن، والتاجي بين الأذين الأيسر والبطين الأيسر. وتشمل الصمامات الهلالية: الرئوي والأبهري. تضمن الصمامات تدفق الدم باتجاه واحد."],
        ["الأوعية الدموية الكبرى", "يدخل الدم إلى الأذين الأيمن عبر الوريدين الأجوفين العلوي والسفلي، ويخرج من البطين الأيمن عبر الجذع الرئوي. تعيد الأوردة الرئوية الدم إلى الأذين الأيسر، ويضخه البطين الأيسر إلى الأبهر."],
        ["الدورة الدموية", "تنقل الدورة الرئوية الدم من البطين الأيمن إلى الرئتين لتبادل الغازات، ثم تعيده إلى الأذين الأيسر. أما الدورة الجهازية فتنقل الدم من البطين الأيسر عبر الأبهر إلى أنسجة الجسم، ثم تعيده الأوردة إلى الأذين الأيمن."],
        ["التروية الدموية للقلب", "تغذي الشرايين التاجية عضلة القلب. ينشأ الشريان التاجي الأيمن والأيسر من بداية الأبهر الصاعد. ويتفرع الأيسر غالبًا إلى الشريان الأمامي النازل والشريان المنعطف. ويُصرّف معظم الدم الوريدي القلبي عبر الجيب التاجي إلى الأذين الأيمن."],
        ["الجهاز الناقل للقلب", "يتكون نظام التوصيل من العقدة الجيبية الأذينية، والعقدة الأذينية البطينية، وحزمة هِس، وفرعي الحزمة الأيمن والأيسر، وألياف بوركنجي. ينسق هذا النظام النشاط الكهربائي الذي يسبق انقباض عضلة القلب."],
        ["الأهمية في العلاج الطبيعي", "يساعد فهم التشريح القلبي الوعائي على تفسير استجابة النبض وضغط الدم والنتاج القلبي للجهد البدني. كما يدعم فهم التأهيل القلبي ومراقبة الاستجابة للتمرين، مع مراعاة الحالة الطبية والتقييم السريري."]
      ]
    : [
        ["Location and Pericardium", "The heart lies in the middle mediastinum within the thoracic cavity, between the lungs, posterior to the sternum and anterior to the vertebral column. It is enclosed by the pericardium. Its wall consists of the epicardium, myocardium, and endocardium."],
        ["Heart Chambers", "The heart has four chambers: right atrium, left atrium, right ventricle, and left ventricle. The atria receive blood, while the ventricles propel it into the pulmonary and systemic circuits. The septum separates the right and left sides."],
        ["Heart Valves", "The atrioventricular valves are the tricuspid valve and mitral valve. The semilunar valves are the pulmonary and aortic valves. Together, they maintain unidirectional blood flow."],
        ["Major Blood Vessels", "The superior and inferior venae cavae return blood to the right atrium. The right ventricle ejects blood into the pulmonary trunk. Pulmonary veins return blood to the left atrium, and the left ventricle ejects blood into the aorta."],
        ["Pulmonary and Systemic Circulation", "The pulmonary circuit carries blood from the right ventricle to the lungs for gas exchange and returns it to the left atrium. The systemic circuit carries blood from the left ventricle through the aorta to body tissues and returns it to the right atrium."],
        ["Coronary Circulation", "The coronary arteries supply the myocardium. The right and left coronary arteries arise from the root of the ascending aorta. The left coronary artery commonly divides into the anterior interventricular artery and circumflex artery. Most cardiac venous blood drains through the coronary sinus into the right atrium."],
        ["Cardiac Conduction System", "The conduction system includes the sinoatrial node, atrioventricular node, bundle of His, right and left bundle branches, and Purkinje fibers. This system coordinates the electrical activity that precedes myocardial contraction."],
        ["Relevance to Physiotherapy", "Cardiovascular anatomy helps explain changes in heart rate, blood pressure, and cardiac output during physical activity. It supports understanding of cardiac rehabilitation and exercise monitoring alongside appropriate clinical assessment."]
      ];

  const terms = ar
    ? [
        ["الأذين", "Atrium", "حجرة علوية تستقبل الدم العائد إلى القلب."],
        ["البطين", "Ventricle", "حجرة سفلية تضخ الدم خارج القلب."],
        ["الحاجز القلبي", "Septum", "جدار يفصل الجانب الأيمن عن الأيسر."],
        ["الصمام التاجي", "Mitral Valve", "يفصل الأذين الأيسر عن البطين الأيسر."],
        ["الأبهر", "Aorta", "الشريان الرئيسي الذي ينقل الدم من البطين الأيسر."],
        ["الشرايين التاجية", "Coronary Arteries", "أوعية تمد عضلة القلب بالدم."],
        ["عضلة القلب", "Myocardium", "الطبقة العضلية المسؤولة عن ضخ الدم."],
        ["النتاج القلبي", "Cardiac Output", "حجم الدم الذي يضخه القلب في الدقيقة."]
      ]
    : [
        ["Atrium", "الأذين", "An upper chamber that receives blood returning to the heart."],
        ["Ventricle", "البطين", "A lower chamber that pumps blood out of the heart."],
        ["Septum", "الحاجز القلبي", "A wall separating the right and left sides."],
        ["Mitral Valve", "الصمام التاجي", "The valve between the left atrium and left ventricle."],
        ["Aorta", "الأبهر", "The main artery carrying blood from the left ventricle."],
        ["Coronary Arteries", "الشرايين التاجية", "Vessels supplying the myocardium."],
        ["Myocardium", "عضلة القلب", "The muscular layer responsible for pumping blood."],
        ["Cardiac Output", "النتاج القلبي", "The volume of blood pumped by the heart per minute."]
      ];

  const questions = ar
    ? [
        { q: "أي حجرة تضخ الدم إلى الدورة الرئوية؟", options: ["الأذين الأيمن", "البطين الأيمن", "الأذين الأيسر", "البطين الأيسر"], answer: 1, why: "يضخ البطين الأيمن الدم إلى الجذع الرئوي باتجاه الرئتين." },
        { q: "ما الصمام الواقع بين الأذين الأيسر والبطين الأيسر؟", options: ["ثلاثي الشرفات", "الرئوي", "التاجي", "الأبهري"], answer: 2, why: "الصمام التاجي هو الصمام الأذيني البطيني الأيسر." },
        { q: "ما الوعاء الذي يعيد الدم المؤكسج من الرئتين؟", options: ["الشريان الرئوي", "الأبهر", "الوريد الأجوف", "الأوردة الرئوية"], answer: 3, why: "تعيد الأوردة الرئوية الدم المؤكسج إلى الأذين الأيسر." },
        { q: "ما الوظيفة الأساسية للشرايين التاجية؟", options: ["تغذية عضلة القلب", "نقل الدم إلى الرئتين", "إعادة الدم إلى الأذين الأيمن", "توصيل الإشارات العصبية"], answer: 0, why: "توفر الشرايين التاجية الأكسجين والمواد الغذائية لعضلة القلب." },
        { q: "أين توجد العقدة الجيبية الأذينية؟", options: ["في البطين الأيسر", "في الأذين الأيمن", "في الحاجز بين البطينين", "في الأبهر"], answer: 1, why: "تقع العقدة الجيبية الأذينية في جدار الأذين الأيمن قرب مدخل الوريد الأجوف العلوي." }
      ]
    : [
        { q: "Which chamber pumps blood into the pulmonary circuit?", options: ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle"], answer: 1, why: "The right ventricle pumps blood into the pulmonary trunk toward the lungs." },
        { q: "Which valve lies between the left atrium and left ventricle?", options: ["Tricuspid", "Pulmonary", "Mitral", "Aortic"], answer: 2, why: "The mitral valve is the left atrioventricular valve." },
        { q: "Which vessels return oxygenated blood from the lungs?", options: ["Pulmonary arteries", "Aorta", "Venae cavae", "Pulmonary veins"], answer: 3, why: "Pulmonary veins return oxygenated blood to the left atrium." },
        { q: "What is the primary function of the coronary arteries?", options: ["Supply the myocardium", "Carry blood to the lungs", "Return blood to the right atrium", "Conduct nerve signals"], answer: 0, why: "Coronary arteries supply oxygen and nutrients to the myocardium." },
        { q: "Where is the sinoatrial node located?", options: ["Left ventricle", "Right atrium", "Interventricular septum", "Aorta"], answer: 1, why: "The sinoatrial node is located in the right atrium near the superior vena cava opening." }
      ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}`}>PHYSIO ACADEMY</Link>
            {" / "}
            <Link href={`/${locale}/anatomical-sciences`}>
              {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
            </Link>
            {" / "}
            {ar ? "تشريح الجهاز القلبي الوعائي" : "CARDIOVASCULAR ANATOMY"}
          </div>
          <div className="section-kicker" style={{ marginTop: 25 }}>
            {ar ? "الدرس الرابع · تشريح الجهاز القلبي الوعائي" : "LESSON 04 · CARDIOVASCULAR ANATOMY"}
          </div>
          <h1>
            {ar ? "تشريح الجهاز القلبي الوعائي: القلب والأوعية والدورة الدموية" : "Cardiovascular Anatomy: The Heart, Vessels and Circulation"}
          </h1>
          <p>
            {ar
              ? "دراسة البنية التشريحية للقلب وحجراته وصماماته والأوعية الدموية، ومسارات الدورة الرئوية والجهازية، والتروية التاجية ونظام التوصيل القلبي، مع ربطها بالتطبيقات الأساسية في العلاج الطبيعي."
              : "A study of the heart, chambers, valves, blood vessels, pulmonary and systemic circuits, coronary circulation, and cardiac conduction, with foundational applications to physiotherapy."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 25, fontSize: 12 }}>
            <span>{ar ? "المستوى: جامعي" : "Level: Undergraduate"}</span>
            <span>{ar ? "المجال: العلوم التشريحية" : "Field: Anatomical Sciences"}</span>
            <span>{ar ? "اللغة: عربي / English" : "Language: English / Arabic"}</span>
          </div>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">
          <div className="section-kicker">01 · {ar ? "مقدمة" : "INTRODUCTION"}</div>
          <h2>{ar ? "ما التشريح القلبي الوعائي؟" : "What Is Cardiovascular Anatomy?"}</h2>
          <p>
            {ar
              ? "يدرس التشريح القلبي الوعائي البنية المادية للقلب والأوعية الدموية وعلاقاتها المكانية. ويُعد فهم هذه التراكيب أساسًا لفهم نقل الأكسجين والمواد الغذائية، والمحافظة على تروية الأنسجة، والاستجابة الفسيولوجية للنشاط البدني."
              : "Cardiovascular anatomy examines the structural organization of the heart and blood vessels and their spatial relationships. It provides the foundation for understanding oxygen and nutrient delivery, tissue perfusion, and physiological responses to physical activity."}
          </p>

          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src={ar
                ? "https://commons.wikimedia.org/wiki/Special:FilePath/Heart_diagram-ar.svg"
                : "https://commons.wikimedia.org/wiki/Special:FilePath/Heart_diagram-en.svg"}
              alt={ar ? "رسم تشريحي للقلب وحجراته وصماماته" : "Labeled anatomical diagram of the human heart"}
              style={{ width: "100%", maxHeight: 480, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)" }}>
              {ar ? "مخطط تشريحي للقلب ومسارات الدم. المصدر: Wikimedia Commons، ترخيص CC BY-SA." : "Labeled heart anatomy and blood-flow pathways. Source: Wikimedia Commons, CC BY-SA."}
              {" "}
              <a href={ar
                ? "https://commons.wikimedia.org/wiki/File:Heart_diagram-ar.svg"
                : "https://commons.wikimedia.org/wiki/File:Heart_diagram-en.svg"}
                target="_blank" rel="noreferrer">Wikimedia Commons</a>
            </figcaption>
          </figure>

          <div className="section-kicker">02 · {ar ? "الأهداف التعليمية" : "LEARNING OBJECTIVES"}</div>
          <h2>{ar ? "بنهاية الدرس ستكون قادرًا على:" : "By the end of this lesson, you should be able to:"}</h2>
          <ul>
            {(ar ? [
              "تحديد موقع القلب ووصف طبقاته وغلافه.",
              "تمييز حجرات القلب والصمامات ووظائفها.",
              "تتبع مسار الدم خلال القلب والدورتين الرئوية والجهازية.",
              "التعرف على الأوعية الدموية الكبرى والتروية التاجية.",
              "شرح المكونات التشريحية لنظام التوصيل القلبي.",
              "ربط البنية القلبية الوعائية باستجابات الجسم للتمرين."
            ] : [
              "Locate the heart and describe its coverings and wall layers.",
              "Differentiate the cardiac chambers and valves.",
              "Trace blood flow through the heart and both circulatory circuits.",
              "Identify major vessels and coronary circulation.",
              "Describe the anatomical components of the cardiac conduction system.",
              "Relate cardiovascular structure to exercise responses."
            ]).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker">03 · {ar ? "المحتوى العلمي" : "CORE ANATOMY"}</div>
          <h2>{ar ? "التراكيب القلبية الوعائية" : "Cardiovascular Structures"}</h2>
          <div style={{ display: "grid", gap: 16 }}>
            {topics.map(([title, text], i) => (
              <section key={title} style={{ padding: 18, border: "1px solid var(--line)", background: i % 2 === 0 ? "#fbf8f1" : "#fff" }}>
                <h3 style={{ color: "var(--navy)", marginTop: 0 }}>{String(i + 1).padStart(2, "0")}. {title}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>04 · {ar ? "مسار تدفق الدم" : "BLOOD FLOW SEQUENCE"}</div>
          <h2>{ar ? "تتبّع مسار الدم عبر القلب" : "Trace Blood Flow Through the Heart"}</h2>
          <ol>
            {(ar ? [
              "الوريدان الأجوفان العلوي والسفلي.",
              "الأذين الأيمن.",
              "الصمام ثلاثي الشرفات.",
              "البطين الأيمن.",
              "الصمام الرئوي ثم الشرايين الرئوية.",
              "الشعيرات الدموية الرئوية لتبادل الغازات.",
              "الأوردة الرئوية ثم الأذين الأيسر.",
              "الصمام التاجي ثم البطين الأيسر.",
              "الصمام الأبهري ثم الأبهر إلى أنسجة الجسم."
            ] : [
              "Superior and inferior venae cavae.",
              "Right atrium.",
              "Tricuspid valve.",
              "Right ventricle.",
              "Pulmonary valve and pulmonary arteries.",
              "Pulmonary capillaries for gas exchange.",
              "Pulmonary veins and left atrium.",
              "Mitral valve and left ventricle.",
              "Aortic valve and aorta to systemic tissues."
            ]).map((item) => <li key={item}>{item}</li>)}
          </ol>

          <div className="section-kicker" style={{ marginTop: 38 }}>05 · {ar ? "المصطلحات" : "TERMINOLOGY"}</div>
          <h2>{ar ? "مصطلحات تشريحية أساسية" : "Key Anatomical Terminology"}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "#fff" }}>
                  <th style={{ padding: 12 }}>{ar ? "العربية" : "Arabic"}</th>
                  <th style={{ padding: 12 }}>{ar ? "English" : "English"}</th>
                  <th style={{ padding: 12 }}>{ar ? "التعريف" : "Definition"}</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((term, i) => (
                  <tr key={term[1]} style={{ background: i % 2 ? "#fbf8f1" : "#fff", borderBottom: "1px solid var(--line)" }}>
                    {term.map((cell) => <td key={cell} style={{ padding: 12 }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>06 · {ar ? "التطبيق السريري" : "CLINICAL RELEVANCE"}</div>
          <h2>{ar ? "لماذا يهم هذا الدرس أخصائي العلاج الطبيعي؟" : "Why Does This Matter in Physiotherapy?"}</h2>
          <p>
            {ar
              ? "تتطلب برامج التأهيل الحركي فهم العلاقة بين الجهد البدني والطلب العضلي على الأكسجين واستجابة القلب والأوعية. ويساعد ذلك على فهم مراقبة معدل ضربات القلب وضغط الدم والأعراض أثناء التمرين، وتفسير مبادئ التأهيل القلبي. ويجب أن تُحدد شدة التمرين وفق التقييم السريري والحالة الصحية لكل مريض."
              : "Rehabilitation requires an understanding of the relationship between physical effort, muscular oxygen demand, and cardiovascular responses. This supports interpretation of heart rate, blood pressure, and symptoms during exercise, as well as the principles of cardiac rehabilitation. Exercise intensity must be guided by clinical assessment and the individual's health status."}
          </p>

          <div className="section-kicker" style={{ marginTop: 38 }}>07 · {ar ? "اختبر فهمك" : "KNOWLEDGE CHECK"}</div>
          <h2>{ar ? "اختبار قصير" : "Short Quiz"}</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {questions.map((question, i) => (
              <details key={question.q} style={{ padding: 16, border: "1px solid var(--line)", background: "#fff" }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {i + 1}. {question.q}
                </summary>
                <ol type="A" style={{ marginTop: 12 }}>
                  {question.options.map((option) => <li key={option}>{option}</li>)}
                </ol>
                <p style={{ color: "var(--navy)", fontWeight: 600 }}>
                  {ar ? "الإجابة الصحيحة: " : "Correct answer: "}
                  {question.options[question.answer]}
                </p>
                <p>{question.why}</p>
              </details>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>08 · {ar ? "المراجع" : "REFERENCES"}</div>
          <h2>{ar ? "مصادر للتوسع والمراجعة" : "Further Reading"}</h2>
          <ul>
            <li>OpenStax. Anatomy and Physiology 2e, Chapter 19: The Cardiovascular System: The Heart.</li>
            <li>OpenStax. Anatomy and Physiology 2e, Chapter 20: The Cardiovascular System: Blood Vessels and Circulation.</li>
            <li>Moore, K. L., Dalley, A. F., & Agur, A. M. R. Clinically Oriented Anatomy.</li>
            <li>Standring, S. Gray's Anatomy: The Anatomical Basis of Clinical Practice.</li>
          </ul>

          <p style={{ fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            {ar
              ? "ملاحظة أكاديمية: المحتوى تعليمي، ويحتاج إلى مراجعة أكاديمية قبل اعتماده رسميًا، ولا يُعد بديلًا عن التقييم الطبي أو السريري."
              : "Academic note: This educational content requires academic review before formal adoption and is not a substitute for medical or clinical assessment."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 25 }}>
            <Link href={`/${locale}/anatomical-sciences/topic-3`} className="button-primary">
              {ar ? "الدرس السابق: التشريح العصبي" : "Previous Lesson: Neuroanatomy"}
            </Link>
            <Link href={`/${locale}/anatomical-sciences`} className="button-primary">
              {ar ? "العودة إلى العلوم التشريحية" : "Back to Anatomical Sciences"}
            </Link>
          </div>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "محاور الدرس" : "Lesson Contents"}</h3>
          <ol style={{ paddingInlineStart: 20, lineHeight: 2.2, fontSize: 12 }}>
            {(ar
              ? ["مقدمة", "الأهداف", "موقع القلب وطبقاته", "حجرات القلب", "الصمامات", "الأوعية الكبرى", "الدورة الدموية", "التروية التاجية", "نظام التوصيل", "الأهمية السريرية", "المصطلحات", "الاختبار", "المراجع"]
              : ["Introduction", "Objectives", "Location and Layers", "Heart Chambers", "Valves", "Major Vessels", "Circulation", "Coronary Supply", "Conduction System", "Clinical Relevance", "Terminology", "Quiz", "References"]
            ).map((item) => <li key={item}>{item}</li>)}
          </ol>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 18 }}>
            <h3>{ar ? "مفهوم أساسي" : "Key Concept"}</h3>
            <p>
              {ar
                ? "الجانب الأيمن من القلب يضخ الدم نحو الرئتين، والجانب الأيسر يضخه نحو أنسجة الجسم."
                : "The right side pumps blood to the lungs; the left side pumps blood to the systemic tissues."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

if (section === "anatomical-sciences" && topic === "topic-5") {
  const topics = ar
    ? [
        ["التنظيم العام للجهاز التنفسي", "يتكون الجهاز التنفسي من أجزاء علوية وأخرى سفلية. تشمل الأجزاء العلوية الأنف والتجويف الأنفي والجيوب جانب الأنفية والبلعوم، بينما تشمل الأجزاء السفلية الحنجرة والقصبة الهوائية والشعب الهوائية والقصيبات والرئتين. وتعمل هذه التراكيب بصورة متكاملة لتوصيل الهواء إلى مناطق التبادل الغازي."],
        ["التجويف الأنفي والجيوب جانب الأنفية", "يمثل التجويف الأنفي المدخل الطبيعي للهواء، ويساهم الغشاء المخاطي والأهداب والشعيرات في ترطيبه وتدفئته وتنقيته. وتتصل به الجيوب جانب الأنفية، وهي تجاويف هوائية داخل عظام الجمجمة، وتساهم في تخفيف وزن الجمجمة ورنين الصوت."],
        ["البلعوم والحنجرة", "البلعوم ممر عضلي مشترك للهواء والطعام، وينقسم إلى البلعوم الأنفي والفموي والحنجري. تقع الحنجرة بين البلعوم والقصبة الهوائية، وتحتوي على الأحبال الصوتية، كما يساهم لسان المزمار في حماية مدخل المجرى التنفسي أثناء البلع."],
        ["القصبة الهوائية والشعب الهوائية", "تمتد القصبة الهوائية من الحنجرة إلى مستوى الانقسام إلى الشعبة الهوائية الرئيسية اليمنى واليسرى. تدعمها حلقات غضروفية غير مكتملة على شكل حرف C، وتبطنها ظهارة تنفسية مهدبة. تتفرع الشعب إلى شعب فصية ثم قطعية، ثم إلى قصيبات أصغر."],
        ["الرئتان والفصوص الرئوية", "تقع الرئتان داخل التجويف الصدري على جانبي المنصف. تتكون الرئة اليمنى من ثلاثة فصوص: علوي وأوسط وسفلي، بينما تتكون الرئة اليسرى من فصين: علوي وسفلي، وتتميز بوجود الثلمة القلبية لاستيعاب موضع القلب. تفصل الشقوق بين الفصوص الرئوية."],
        ["غشاء الجنب والتجويف الجنبي", "يحيط بكل رئة غشاء مصلي يسمى غشاء الجنب، ويتكون من طبقة حشوية تلتصق بسطح الرئة وطبقة جدارية تبطن جدار الصدر والحجاب الحاجز والمنصف. يحتوي التجويف الجنبي بين الطبقتين على كمية قليلة من السائل الذي يقلل الاحتكاك ويساعد على اقتران حركة الرئة بحركة جدار الصدر."],
        ["القصيبات والحويصلات الهوائية", "تتفرع القصيبات إلى قصيبات نهائية ثم قصيبات تنفسية وقنوات حويصلية تنتهي بالأكياس والحويصلات الهوائية. تمثل الحويصلات الموقع الأساسي للتبادل الغازي، وتحيط بها شبكة كثيفة من الشعيرات الدموية. تتكون الحاجزات الهوائية الدموية من طبقات رقيقة تسمح بانتشار الأكسجين وثاني أكسيد الكربون."],
        ["عضلات التنفس", "يُعد الحجاب الحاجز العضلة الرئيسية للشهيق، إذ ينقبض ويتحرك إلى الأسفل فيزداد الحجم الرأسي للتجويف الصدري. تساهم العضلات الوربية الخارجية في رفع الأضلاع وتوسيع القفص الصدري. وفي التنفس القسري قد تشارك العضلات المساعدة للشهيق، بينما تساهم العضلات الوربية الداخلية وعضلات جدار البطن في الزفير القسري."],
        ["الأهمية في العلاج الطبيعي", "يساعد فهم تشريح الجهاز التنفسي أخصائي العلاج الطبيعي على فهم ميكانيكا التنفس وحركة القفص الصدري، وتقييم نمط التنفس واستخدام العضلات المساعدة، وفهم المبادئ التشريحية لتقنيات تنظيف مجرى الهواء والتأهيل الرئوي. كما يدعم الربط بين البنية التشريحية والقدرة على أداء الأنشطة الوظيفية."]
      ]
    : [
        ["General Organization of the Respiratory System", "The respiratory system consists of upper and lower respiratory structures. The upper tract includes the nose, nasal cavity, paranasal sinuses, and pharynx. The lower tract includes the larynx, trachea, bronchi, bronchioles, and lungs. These structures work together to conduct air to the sites of gas exchange."],
        ["Nasal Cavity and Paranasal Sinuses", "The nasal cavity is the natural entry route for inspired air. Its mucosa, cilia, and hairs contribute to warming, humidifying, and filtering the air. The paranasal sinuses are air-filled spaces within the skull bones and contribute to reducing skull weight and voice resonance."],
        ["Pharynx and Larynx", "The pharynx is a muscular passage shared by the respiratory and digestive systems. It is divided into the nasopharynx, oropharynx, and laryngopharynx. The larynx lies between the pharynx and trachea, contains the vocal folds, and helps protect the airway during swallowing through the action of the epiglottis."],
        ["Trachea and Bronchial Tree", "The trachea extends from the larynx and divides into the right and left main bronchi. It is supported by incomplete C-shaped cartilage rings and lined by ciliated respiratory epithelium. The main bronchi divide into lobar and segmental bronchi, followed by progressively smaller bronchioles."],
        ["Lungs and Pulmonary Lobes", "The lungs lie within the thoracic cavity on either side of the mediastinum. The right lung has three lobes: superior, middle, and inferior. The left lung has two lobes: superior and inferior, and contains a cardiac notch to accommodate the heart. Fissures separate the pulmonary lobes."],
        ["Pleura and Pleural Cavity", "Each lung is surrounded by a serous membrane called the pleura. The visceral pleura covers the lung surface, while the parietal pleura lines the thoracic wall, diaphragm, and mediastinum. A small amount of fluid within the pleural cavity reduces friction and helps couple lung movement to the thoracic wall."],
        ["Bronchioles and Alveoli", "Bronchioles branch into terminal bronchioles, respiratory bronchioles, alveolar ducts, and alveolar sacs. Alveoli are the primary sites of gas exchange and are surrounded by dense capillary networks. The thin air-blood barrier permits diffusion of oxygen and carbon dioxide."],
        ["Respiratory Muscles", "The diaphragm is the primary muscle of inspiration. When it contracts, it descends and increases the vertical dimension of the thoracic cavity. The external intercostal muscles elevate the ribs and expand the thorax. Accessory inspiratory muscles may assist during increased respiratory demand, while the internal intercostals and abdominal muscles contribute to forced expiration."],
        ["Relevance to Physiotherapy", "Understanding respiratory anatomy helps physiotherapists interpret breathing mechanics and thoracic movement, assess breathing patterns and accessory muscle use, and understand the anatomical principles underlying airway clearance techniques and pulmonary rehabilitation. It also links structural anatomy to functional activity."]
      ];

  const terms = ar
    ? [
        ["القصبة الهوائية", "Trachea", "أنبوب هوائي يصل الحنجرة بالشعب الهوائية الرئيسية."],
        ["الشعبة الهوائية", "Bronchus", "فرع من القصبة الهوائية ينقل الهواء إلى الرئتين."],
        ["القصيبة الهوائية", "Bronchiole", "مجرى هوائي صغير يتفرع من الشعب الهوائية."],
        ["الحويصلة الهوائية", "Alveolus", "كيس هوائي مجهري يحدث فيه التبادل الغازي."],
        ["غشاء الجنب", "Pleura", "غشاء مصلي يحيط بالرئة ويبطن أجزاء من التجويف الصدري."],
        ["الحجاب الحاجز", "Diaphragm", "العضلة الرئيسية المسؤولة عن الشهيق."],
        ["المنصف", "Mediastinum", "الحيز المركزي في الصدر بين التجويفين الرئويين."],
        ["الحاجز الهوائي الدموي", "Blood-Air Barrier", "حاجز رقيق يسمح بتبادل الغازات بين الحويصلات والشعيرات."]
      ]
    : [
        ["Trachea", "القصبة الهوائية", "An airway connecting the larynx to the main bronchi."],
        ["Bronchus", "الشعبة الهوائية", "A branch of the trachea conducting air into the lungs."],
        ["Bronchiole", "القصيبة الهوائية", "A small airway branching from the bronchi."],
        ["Alveolus", "الحويصلة الهوائية", "A microscopic air sac where gas exchange occurs."],
        ["Pleura", "غشاء الجنب", "A serous membrane surrounding the lungs and lining parts of the thorax."],
        ["Diaphragm", "الحجاب الحاجز", "The primary muscle of inspiration."],
        ["Mediastinum", "المنصف", "The central compartment between the two pleural cavities."],
        ["Blood-Air Barrier", "الحاجز الهوائي الدموي", "A thin barrier allowing gas exchange between alveoli and capillaries."]
      ];

  const questions = ar
    ? [
        { q: "كم عدد فصوص الرئة اليمنى؟", options: ["فص واحد", "فصان", "ثلاثة فصوص", "أربعة فصوص"], answer: 2, why: "تتكون الرئة اليمنى من ثلاثة فصوص: علوي وأوسط وسفلي." },
        { q: "ما الموقع الأساسي للتبادل الغازي؟", options: ["القصبة الهوائية", "الحنجرة", "الحويصلات الهوائية", "البلعوم"], answer: 2, why: "تسمح جدران الحويصلات الرقيقة بانتشار الغازات مع الشعيرات الدموية المحيطة." },
        { q: "ما العضلة الرئيسية للشهيق؟", options: ["العضلة المستقيمة البطنية", "الحجاب الحاجز", "العضلة الوربية الداخلية", "العضلة شبه المنحرفة"], answer: 1, why: "ينقبض الحجاب الحاجز ويهبط أثناء الشهيق، مما يزيد حجم التجويف الصدري." },
        { q: "أي طبقة من غشاء الجنب تلتصق مباشرة بسطح الرئة؟", options: ["الجدارية", "الحشوية", "الليفية", "المخاطية"], answer: 1, why: "تغطي الطبقة الحشوية سطح الرئة مباشرة." },
     { q: "كم عدد فصوص الرئة اليسرى؟", options: ["فص واحد", "فصان", "ثلاثة فصوص", "أربعة فصوص"], answer: 1, why: "تتكون الرئة اليسرى من فصين، علوي وسفلي، مع وجود الثلمة القلبية." },
      ]
    : [
        { q: "How many lobes does the right lung have?", options: ["One", "Two", "Three", "Four"], answer: 2, why: "The right lung has superior, middle, and inferior lobes." },
        { q: "What is the primary site of gas exchange?", options: ["Trachea", "Larynx", "Alveoli", "Pharynx"], answer: 2, why: "Thin alveolar walls allow gases to diffuse across the surrounding capillary network." },
        { q: "What is the primary muscle of inspiration?", options: ["Rectus abdominis", "Diaphragm", "Internal intercostal", "Trapezius"], answer: 1, why: "The diaphragm contracts and descends during inspiration, increasing thoracic volume." },
        { q: "Which pleural layer directly covers the lung surface?", options: ["Parietal", "Visceral", "Fibrous", "Mucosal"], answer: 1, why: "The visceral pleura directly covers the lung surface." },
   { q: "How many lobes does the left lung have?", options: ["One", "Two", "Three", "Four"], answer: 1, why: "The left lung has superior and inferior lobes and a cardiac notch." },
      ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}`}>PHYSIO ACADEMY</Link>
            {" / "}
            <Link href={`/${locale}/anatomical-sciences`}>
              {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
            </Link>
            {" / "}
            {ar ? "تشريح الجهاز التنفسي" : "RESPIRATORY ANATOMY"}
          </div>

          <div className="section-kicker" style={{ marginTop: 25 }}>
            {ar ? "الدرس الخامس · تشريح الجهاز التنفسي" : "LESSON 05 · RESPIRATORY ANATOMY"}
          </div>

          <h1>
            {ar
              ? "تشريح الجهاز التنفسي: الممرات الهوائية والرئتان وعضلات التنفس"
              : "Respiratory Anatomy: Airways, Lungs and Respiratory Muscles"}
          </h1>

          <p>
            {ar
              ? "دراسة البنية التشريحية للجهاز التنفسي، من التجويف الأنفي والبلعوم والحنجرة إلى القصبة الهوائية والشعب والرئتين والحويصلات الهوائية، مع فهم غشاء الجنب وعضلات التنفس والتطبيقات الأساسية في العلاج الطبيعي."
              : "A comprehensive study of respiratory structures, from the nasal cavity and pharynx to the tracheobronchial tree, lungs, and alveoli, including pleural anatomy, respiratory muscles, and foundational applications to physiotherapy."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 25, fontSize: 12 }}>
            <span>{ar ? "المستوى: جامعي" : "Level: Undergraduate"}</span>
            <span>{ar ? "المجال: العلوم التشريحية" : "Field: Anatomical Sciences"}</span>
            <span>{ar ? "اللغة: عربي / English" : "Language: English / Arabic"}</span>
          </div>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">
          <div className="section-kicker">01 · {ar ? "مقدمة" : "INTRODUCTION"}</div>
          <h2>{ar ? "ما تشريح الجهاز التنفسي؟" : "What Is Respiratory Anatomy?"}</h2>
          <p>
            {ar
              ? "يدرس تشريح الجهاز التنفسي التراكيب المسؤولة عن مرور الهواء من البيئة الخارجية إلى الرئتين، والعلاقات التشريحية بين الممرات الهوائية والرئتين والقفص الصدري وعضلات التنفس. ويشكل فهم هذه البنية أساسًا لدراسة التهوية الرئوية والتبادل الغازي ووظائف الجهاز التنفسي."
              : "Respiratory anatomy examines the structures responsible for moving air from the external environment into the lungs and the anatomical relationships among the airways, lungs, thoracic cage, and respiratory muscles. It provides the structural foundation for understanding pulmonary ventilation and gas exchange."}
          </p>

          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Respiratory_system_complete_ar.svg"
              alt={ar ? "رسم تشريحي للجهاز التنفسي البشري" : "Anatomical illustration of the human respiratory system"}
              style={{ width: "100%", maxHeight: 560, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)" }}>
              {ar
                ? "رسم تشريحي للجهاز التنفسي يوضح الممرات الهوائية والرئتين وعضلات التنفس. المصدر: Wikimedia Commons، ملكية عامة."
                : "Anatomical illustration of the respiratory tract, lungs, and respiratory muscles. Source: Wikimedia Commons, public domain."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/File:Respiratory_system_complete_ar.svg" target="_blank" rel="noreferrer">
                Wikimedia Commons
              </a>
            </figcaption>
          </figure>

          <div className="section-kicker">02 · {ar ? "الأهداف التعليمية" : "LEARNING OBJECTIVES"}</div>
          <h2>{ar ? "بنهاية الدرس ستكون قادرًا على:" : "By the end of this lesson, you should be able to:"}</h2>
          <ul>
            {(ar
              ? [
                  "تمييز الأجزاء العلوية والسفلية للجهاز التنفسي.",
                  "وصف تشريح البلعوم والحنجرة والقصبة الهوائية.",
                  "تحديد الشعب الهوائية وتفرعاتها.",
                  "مقارنة الفصوص الرئوية اليمنى واليسرى.",
                  "شرح تركيب غشاء الجنب والحويصلات الهوائية.",
                  "تحديد العضلات الرئيسية والمساعدة للتنفس.",
                  "ربط التشريح التنفسي بالتقييم والتأهيل في العلاج الطبيعي."
                ]
              : [
                  "Differentiate the upper and lower respiratory tracts.",
                  "Describe the anatomy of the pharynx, larynx, and trachea.",
                  "Identify the bronchi and their branches.",
                  "Compare the right and left pulmonary lobes.",
                  "Explain pleural and alveolar anatomy.",
                  "Identify the primary and accessory respiratory muscles.",
                  "Relate respiratory anatomy to physiotherapy assessment and rehabilitation."
                ]).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker">03 · {ar ? "المحتوى العلمي" : "CORE ANATOMY"}</div>
          <h2>{ar ? "التراكيب التشريحية للجهاز التنفسي" : "Anatomical Structures of the Respiratory System"}</h2>
          <div style={{ display: "grid", gap: 16 }}>
            {topics.map(([title, text], i) => (
              <section key={title} style={{ padding: 18, border: "1px solid var(--line)", background: i % 2 === 0 ? "#fbf8f1" : "#fff" }}>
                <h3 style={{ color: "var(--navy)", marginTop: 0 }}>
                  {String(i + 1).padStart(2, "0")}. {title}
                </h3>
                <p>{text}</p>
              </section>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>04 · {ar ? "مسار الهواء" : "AIRFLOW PATHWAY"}</div>
          <h2>{ar ? "تتبّع مسار الهواء إلى الحويصلات الهوائية" : "Trace the Airflow Pathway to the Alveoli"}</h2>
          <ol>
            {(ar
              ? [
                  "الأنف أو التجويف الفموي.",
                  "التجويف الأنفي أو الفموي.",
                  "البلعوم.",
                  "الحنجرة.",
                  "القصبة الهوائية.",
                  "الشعب الهوائية الرئيسية.",
                  "الشعب الفصية والقطعية.",
                  "القصيبات الهوائية.",
                  "القصيبات التنفسية والقنوات الحويصلية.",
                  "الأكياس والحويصلات الهوائية."
                ]
              : [
                  "Nose or oral cavity.",
                  "Nasal or oral passage.",
                  "Pharynx.",
                  "Larynx.",
                  "Trachea.",
                  "Main bronchi.",
                  "Lobar and segmental bronchi.",
                  "Bronchioles.",
                  "Respiratory bronchioles and alveolar ducts.",
                  "Alveolar sacs and alveoli."
                ]).map((item) => <li key={item}>{item}</li>)}
          </ol>

          <div className="section-kicker" style={{ marginTop: 38 }}>05 · {ar ? "المصطلحات" : "TERMINOLOGY"}</div>
          <h2>{ar ? "مصطلحات تشريحية أساسية" : "Key Anatomical Terminology"}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "#fff" }}>
                  <th style={{ padding: 12 }}>{ar ? "العربية" : "Arabic"}</th>
                  <th style={{ padding: 12 }}>English</th>
                  <th style={{ padding: 12 }}>{ar ? "التعريف" : "Definition"}</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((term, i) => (
                  <tr key={term[1]} style={{ background: i % 2 ? "#fbf8f1" : "#fff", borderBottom: "1px solid var(--line)" }}>
                    {term.map((cell) => <td key={cell} style={{ padding: 12 }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>06 · {ar ? "التطبيق السريري" : "CLINICAL RELEVANCE"}</div>
          <h2>{ar ? "أهمية التشريح التنفسي في العلاج الطبيعي" : "Respiratory Anatomy in Physiotherapy"}</h2>
          <p>
            {ar
              ? "يعتمد التقييم التنفسي في العلاج الطبيعي على فهم حركة القفص الصدري والحجاب الحاجز، وملاحظة نمط التنفس وتناسق حركة جانبي الصدر واستخدام العضلات المساعدة. كما ترتبط المعرفة التشريحية بتطبيق تقنيات التنفس، والتوسيع الصدري، وتنظيف مجرى الهواء، وبرامج التأهيل الرئوي. ويجب اختيار التدخلات وفق التقييم السريري واحتياجات المريض."
              : "Respiratory physiotherapy assessment relies on understanding thoracic and diaphragmatic movement, observing breathing patterns, assessing chest expansion, and identifying accessory muscle use. Anatomical knowledge also supports breathing techniques, thoracic expansion, airway clearance, and pulmonary rehabilitation. Interventions should be selected according to clinical assessment and individual patient needs."}
          </p>

          <div className="section-kicker" style={{ marginTop: 38 }}>07 · {ar ? "اختبر فهمك" : "KNOWLEDGE CHECK"}</div>
          <h2>{ar ? "اختبار قصير" : "Short Quiz"}</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {questions.map((question, i) => (
              <details key={question.q} style={{ padding: 16, border: "1px solid var(--line)", background: "#fff" }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {i + 1}. {question.q}
                </summary>
                <ol type="A" style={{ marginTop: 12 }}>
                  {question.options.map((option) => <li key={option}>{option}</li>)}
                </ol>
                <p style={{ color: "var(--navy)", fontWeight: 600 }}>
                  {ar ? "الإجابة الصحيحة: " : "Correct answer: "}
                  {question.options[question.answer]}
                </p>
                <p>{question.why}</p>
              </details>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>08 · {ar ? "المراجع" : "REFERENCES"}</div>
          <h2>{ar ? "مصادر للتوسع والمراجعة" : "Further Reading"}</h2>
          <ul>
            <li>OpenStax. Anatomy and Physiology 2e. Chapter 22: The Respiratory System.</li>
            <li>Drake, R. L., Vogl, A. W., & Mitchell, A. W. M. Gray's Anatomy for Students.</li>
            <li>Standring, S. Gray's Anatomy: The Anatomical Basis of Clinical Practice.</li>
            <li>Moore, K. L., Dalley, A. F., & Agur, A. M. R. Clinically Oriented Anatomy.</li>
          </ul>

          <p style={{ fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            {ar
              ? "ملاحظة أكاديمية: المحتوى تعليمي ويحتاج إلى مراجعة أكاديمية قبل اعتماده رسميًا، ولا يُعد بديلًا عن التقييم الطبي أو السريري."
              : "Academic note: This educational content requires academic review before formal adoption and is not a substitute for medical or clinical assessment."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 25 }}>
            <Link href={`/${locale}/anatomical-sciences/topic-4`} className="button-primary">
              {ar ? "الدرس السابق: تشريح القلب والأوعية" : "Previous Lesson: Cardiovascular Anatomy"}
            </Link>
            <Link href={`/${locale}/anatomical-sciences`} className="button-primary">
              {ar ? "العودة إلى العلوم التشريحية" : "Back to Anatomical Sciences"}
            </Link>
          </div>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "محاور الدرس" : "Lesson Contents"}</h3>
          <ol style={{ paddingInlineStart: 20, lineHeight: 2.2, fontSize: 12 }}>
            {(ar
              ? ["مقدمة", "الأهداف التعليمية", "التنظيم العام", "التجويف الأنفي", "البلعوم والحنجرة", "القصبة والشعب", "الرئتان والفصوص", "غشاء الجنب", "القصيبات والحويصلات", "عضلات التنفس", "الأهمية السريرية", "المصطلحات", "الاختبار", "المراجع"]
              : ["Introduction", "Learning Objectives", "General Organization", "Nasal Cavity", "Pharynx and Larynx", "Trachea and Bronchi", "Lungs and Lobes", "Pleura", "Bronchioles and Alveoli", "Respiratory Muscles", "Clinical Relevance", "Terminology", "Quiz", "References"]
            ).map((item) => <li key={item}>{item}</li>)}
          </ol>

          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 18 }}>
            <h3>{ar ? "مفهوم أساسي" : "Key Concept"}</h3>
            <p>
              {ar
                ? "تحدث عملية التبادل الغازي في الحويصلات الهوائية، بينما تعمل الممرات الهوائية على توصيل الهواء إليها."
                : "Gas exchange occurs in the alveoli, while the conducting airways transport air to them."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

 if (section === "anatomical-sciences" && topic === "topic-6") {
  const content = ar
    ? [
        ["مقدمة في تشريح المفاصل", "المفصل (Joint) هو موضع اتصال عظمتين أو أكثر، أو اتصال العظم بالغضروف. تؤدي المفاصل دورًا أساسيًا في الحركة ونقل الأحمال والمحافظة على ثبات الهيكل العظمي. وتختلف المفاصل في تركيبها ومدى حركتها بحسب وظيفتها وموقعها."],
        ["التصنيف البنيوي للمفاصل", "تصنف المفاصل بنيويًا إلى ثلاثة أنواع رئيسية: المفاصل الليفية التي ترتبط فيها العظام بنسيج ضام ليفي، والمفاصل الغضروفية التي تتصل فيها العظام بالغضروف، والمفاصل الزلالية التي تتميز بوجود تجويف مفصلي يسمح بالحركة."],
        ["المفاصل الليفية والغضروفية", "تشمل المفاصل الليفية الدروز الموجودة بين عظام الجمجمة، والارتباطات الليفية بين بعض العظام. أما المفاصل الغضروفية فتشمل المفاصل الغضروفية الأولية مثل اتصال الضلع الأول بالقص، والثانوية مثل الارتفاق العاني والأقراص بين الفقرات."],
        ["تركيب المفصل الزلالي", "يتكون المفصل الزلالي من أسطح عظمية مغطاة بالغضروف المفصلي، وتجويف مفصلي يحتوي على السائل الزلالي، ومحفظة مفصلية تحيط بالمفصل. تتكون المحفظة من طبقة ليفية خارجية وغشاء زلالي داخلي يبطن معظم سطحها الداخلي."],
        ["الغضروف المفصلي والسائل الزلالي", "الغضروف المفصلي نسيج غضروفي زجاجي يغطي الأسطح العظمية المتقابلة، ويساعد على توزيع الأحمال وتقليل الاحتكاك. أما السائل الزلالي فيساهم في تزييت الأسطح المفصلية وتغذية الغضروف الذي لا يحتوي على أوعية دموية."],
        ["الأربطة وتصنيفها", "الأربطة (Ligaments) أشرطة من نسيج ضام كثيف تربط العظام ببعضها، وتساهم في توجيه الحركة ومقاومة الحركة الزائدة. قد تكون محفظية، أو خارج المحفظة، أو داخل المحفظة. وتختلف خصائصها بحسب موقعها ووظيفتها واتجاه أليافها."],
        ["التراكيب المساعدة للمفاصل", "تشمل التراكيب المساعدة الأقراص المفصلية والغضاريف الهلالية التي تساعد على توزيع الأحمال وتحسين التوافق بين الأسطح، والشفة المفصلية التي تزيد عمق بعض التجاويف مثل الحق الحُقّي والتجويف الحقاني، والأجربة الزلالية التي تقلل الاحتكاك بين الأنسجة المتحركة."],
        ["تصنيف المفاصل الزلالية حسب الشكل", "تشمل المفاصل الزلالية المسطحة، والرَزّية، والمحورية، واللقمية، والسرجية، والكروية الحُقّية. يرتبط شكل السطح المفصلي باتجاهات الحركة الممكنة ومدى الحرية الحركية في المفصل."],
        ["حركة المفاصل ومدى الحركة", "تشمل الحركات المفصلية الثني والمد، والتبعيد والتقريب، والدوران الداخلي والخارجي، والحركة الدائرية، والانزلاق. يُقاس مدى الحركة المفصلية (Range of Motion) باستخدام القياس الزاوي (Goniometry)، مع مراعاة الحركة النشطة والسلبية والمقارنة بين الجانبين."],
        ["ثبات المفاصل والعوامل المؤثرة فيه", "يعتمد ثبات المفصل على التوافق بين الأسطح المفصلية، وقوة المحفظة والأربطة، ونشاط العضلات المحيطة، والضغط داخل المفصل، والتحكم العصبي العضلي. ويختلف دور كل عامل باختلاف المفصل والوضعية والحمل الواقع عليه."],
        ["الأهمية في العلاج الطبيعي", "تساعد معرفة تشريح المفاصل والأربطة على فهم نتائج فحص مدى الحركة، وتقييم الثبات المفصلي، وتحليل القيود الحركية. كما تدعم فهم إصابات الأربطة والالتواءات ومبادئ التأهيل التدريجي، دون الاعتماد على اختبار واحد لتحديد التشخيص."]
      ]
    : [
        ["Introduction to Joint Anatomy", "A joint is the site where two or more bones meet, or where bone meets cartilage. Joints are essential for movement, load transmission, and skeletal stability. Their structure and range of motion vary according to their location and function."],
        ["Structural Classification of Joints", "Structurally, joints are classified into three major groups: fibrous joints, in which bones are connected by fibrous connective tissue; cartilaginous joints, in which bones are connected by cartilage; and synovial joints, which contain a joint cavity that permits movement."],
        ["Fibrous and Cartilaginous Joints", "Fibrous joints include skull sutures and fibrous connections between certain bones. Cartilaginous joints include primary cartilaginous joints, such as the first sternocostal joint, and secondary cartilaginous joints, such as the pubic symphysis and intervertebral discs."],
        ["Structure of a Synovial Joint", "A synovial joint consists of articular surfaces covered by articular cartilage, a joint cavity containing synovial fluid, and an articular capsule. The capsule has an outer fibrous layer and an inner synovial membrane lining most of its internal surface."],
        ["Articular Cartilage and Synovial Fluid", "Articular cartilage is hyaline cartilage covering opposing bone surfaces. It helps distribute loads and reduce friction. Synovial fluid lubricates articular surfaces and contributes to cartilage nutrition, as articular cartilage is avascular."],
        ["Ligaments and Their Classification", "Ligaments are bands of dense connective tissue connecting bones. They guide movement and resist excessive joint motion. They may be capsular, extracapsular, or intracapsular. Their properties vary according to location, function, and fiber orientation."],
        ["Accessory Structures of Joints", "Accessory structures include articular discs and menisci, which help distribute loads and improve joint congruence; labra, which deepen certain joint cavities such as the acetabulum and glenoid cavity; and bursae, which reduce friction between moving tissues."],
        ["Classification of Synovial Joints by Shape", "Synovial joints include plane, hinge, pivot, condyloid, saddle, and ball-and-socket types. The shape of the articular surfaces influences the available directions and freedom of movement."],
        ["Joint Movements and Range of Motion", "Joint movements include flexion and extension, abduction and adduction, internal and external rotation, circumduction, and gliding. Range of motion is commonly assessed using goniometry, considering active and passive movement and comparison between sides."],
        ["Joint Stability and Its Determinants", "Joint stability depends on articular congruence, the strength of the capsule and ligaments, surrounding muscle activity, intra-articular pressure, and neuromuscular control. The contribution of each factor varies by joint, posture, and applied load."],
        ["Relevance to Physiotherapy", "Knowledge of joint and ligament anatomy supports the assessment of range of motion, joint stability, and movement restrictions. It also provides a foundation for understanding ligament injuries, sprains, and progressive rehabilitation principles. No single test should be used in isolation to establish a diagnosis."]
      ];

  const terms = ar
    ? [
        ["المفصل", "Joint", "موضع اتصال عظمتين أو أكثر."],
        ["المحفظة المفصلية", "Articular Capsule", "غلاف يحيط بالمفصل الزلالي."],
        ["الغضروف المفصلي", "Articular Cartilage", "غضروف يغطي الأسطح العظمية داخل المفصل."],
        ["السائل الزلالي", "Synovial Fluid", "سائل يساهم في تزييت المفصل وتغذية الغضروف."],
        ["الرباط", "Ligament", "نسيج ضام يربط العظام ببعضها."],
        ["الوتر", "Tendon", "نسيج ضام ينقل قوة العضلة إلى العظم."],
        ["الغضروف الهلالي", "Meniscus", "تركيب غضروفي يساعد على توزيع الأحمال في بعض المفاصل."],
        ["الشفة المفصلية", "Labrum", "حافة غضروفية تزيد عمق بعض التجاويف المفصلية."],
        ["مدى الحركة", "Range of Motion", "مقدار الحركة المتاح في المفصل."],
        ["القياس الزاوي", "Goniometry", "طريقة قياس الزوايا ومدى الحركة المفصلية."]
      ]
    : [
        ["Joint", "المفصل", "The site where two or more bones meet."],
        ["Articular Capsule", "المحفظة المفصلية", "A capsule surrounding a synovial joint."],
        ["Articular Cartilage", "الغضروف المفصلي", "Cartilage covering the articular bone surfaces."],
        ["Synovial Fluid", "السائل الزلالي", "Fluid that lubricates the joint and supports cartilage nutrition."],
        ["Ligament", "الرباط", "Connective tissue connecting bone to bone."],
        ["Tendon", "الوتر", "Connective tissue transmitting muscle force to bone."],
        ["Meniscus", "الغضروف الهلالي", "A fibrocartilaginous structure helping distribute loads in certain joints."],
        ["Labrum", "الشفة المفصلية", "A fibrocartilaginous rim that deepens certain joint cavities."],
        ["Range of Motion", "مدى الحركة", "The amount of movement available at a joint."],
        ["Goniometry", "القياس الزاوي", "Measurement of joint angles and range of motion."]
      ];

  const questions = ar
    ? [
        { q: "ما الأنواع البنيوية الرئيسية للمفاصل؟", options: ["ليفية وغضروفية وزلالية", "طويلة وقصيرة ومسطحة", "سطحية وعميقة ومختلطة", "متحركة وثابتة فقط"], answer: 0, why: "التصنيف البنيوي الأساسي يشمل المفاصل الليفية والغضروفية والزلالية." },
        { q: "أي تركيب يبطن السطح الداخلي للمحفظة المفصلية؟", options: ["الغضروف المفصلي", "الغشاء الزلالي", "الوتر", "السمحاق"], answer: 1, why: "يبطن الغشاء الزلالي معظم السطح الداخلي للمحفظة ويساهم في إنتاج السائل الزلالي." },
        { q: "ما الوظيفة الأساسية للأربطة؟", options: ["ربط العضلات بالعظام", "ربط العظام ببعضها والمساهمة في الثبات", "إنتاج خلايا الدم", "تكوين السائل الزلالي"], answer: 1, why: "تربط الأربطة العظام وتساعد على توجيه الحركة ومقاومة الحركة الزائدة." },
        { q: "أي نوع من المفاصل الزلالية يسمح بالدوران حول محور واحد؟", options: ["السرجي", "المسطح", "المحوري", "الكروي الحُقّي"], answer: 2, why: "المفصل المحوري يسمح بحركة الدوران حول محور طولي." },
        { q: "ما الأداة الشائعة لقياس مدى الحركة المفصلية؟", options: ["مقياس التأكسج", "مقياس الزوايا", "السماعة الطبية", "ميزان الحرارة"], answer: 1, why: "يستخدم القياس الزاوي (Goniometry) لتقدير زوايا المفصل ومدى حركته." }
      ]
    : [
        { q: "What are the three major structural classes of joints?", options: ["Fibrous, cartilaginous, and synovial", "Long, short, and flat", "Superficial, deep, and mixed", "Mobile and fixed only"], answer: 0, why: "The major structural classes are fibrous, cartilaginous, and synovial joints." },
        { q: "Which structure lines the inner surface of the articular capsule?", options: ["Articular cartilage", "Synovial membrane", "Tendon", "Periosteum"], answer: 1, why: "The synovial membrane lines most of the internal capsule and contributes to synovial fluid production." },
        { q: "What is a primary function of ligaments?", options: ["Connect muscle to bone", "Connect bones and contribute to stability", "Produce blood cells", "Form synovial fluid"], answer: 1, why: "Ligaments connect bones, guide movement, and resist excessive motion." },
        { q: "Which synovial joint type permits rotation around a single axis?", options: ["Saddle", "Plane", "Pivot", "Ball-and-socket"], answer: 2, why: "A pivot joint permits rotation around a longitudinal axis." },
        { q: "Which instrument is commonly used to measure joint range of motion?", options: ["Pulse oximeter", "Goniometer", "Stethoscope", "Thermometer"], answer: 1, why: "Goniometry is used to measure joint angles and range of motion." }
      ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}`}>PHYSIO ACADEMY</Link>
            {" / "}
            <Link href={`/${locale}/anatomical-sciences`}>
              {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
            </Link>
            {" / "}
            {ar ? "تشريح المفاصل والأربطة" : "JOINT AND LIGAMENT ANATOMY"}
          </div>
          <div className="section-kicker" style={{ marginTop: 25 }}>
            {ar ? "الدرس السادس · تشريح المفاصل والأربطة" : "LESSON 06 · JOINT AND LIGAMENT ANATOMY"}
          </div>
          <h1>
            {ar
              ? "تشريح المفاصل والأربطة: التركيب والثبات والحركة"
              : "Joint and Ligament Anatomy: Structure, Stability and Movement"}
          </h1>
          <p>
            {ar
              ? "دراسة التصنيف البنيوي للمفاصل، وتركيب المفاصل الزلالية، والغضاريف والأربطة والتراكيب المساعدة، وآليات الثبات ومدى الحركة، مع تطبيقات في التقييم والتأهيل الحركي."
              : "A study of joint classification, synovial joint structure, cartilage, ligaments, accessory structures, stability, and range of motion, with applications to physiotherapy assessment and rehabilitation."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 25, fontSize: 12 }}>
            <span>{ar ? "المستوى: جامعي" : "Level: Undergraduate"}</span>
            <span>{ar ? "المجال: العلوم التشريحية" : "Field: Anatomical Sciences"}</span>
            <span>{ar ? "اللغة: عربي / English" : "Language: English / Arabic"}</span>
          </div>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">
          <div className="section-kicker">01 · {ar ? "مقدمة" : "INTRODUCTION"}</div>
          <h2>{ar ? "ما أهمية تشريح المفاصل؟" : "Why Is Joint Anatomy Important?"}</h2>
          <p>
            {ar
              ? "تربط المفاصل أجزاء الهيكل العظمي وتسمح بدرجات مختلفة من الحركة، كما تنقل القوى بين القطاعات الجسمية. ويعتمد فهم الحركة الطبيعية والاضطرابات العضلية الهيكلية على معرفة بنية المفصل والأنسجة المحيطة به."
              : "Joints connect parts of the skeleton, permit different degrees of movement, and transmit forces between body segments. Understanding normal movement and musculoskeletal disorders requires knowledge of joint structure and surrounding tissues."}
          </p>

          <div className="section-kicker" style={{ marginTop: 35 }}>02 · {ar ? "الأهداف التعليمية" : "LEARNING OBJECTIVES"}</div>
          <ul>
            {(ar
              ? ["تصنيف المفاصل بنيويًا ووظيفيًا.", "شرح مكونات المفصل الزلالي.", "تمييز وظائف الغضروف المفصلي والسائل الزلالي.", "شرح تركيب الأربطة وأنواعها.", "التعرف على التراكيب المفصلية المساعدة.", "ربط شكل المفصل بالحركة والثبات.", "فهم مبادئ قياس مدى الحركة في العلاج الطبيعي."]
              : ["Classify joints structurally and functionally.", "Describe the components of a synovial joint.", "Differentiate the roles of articular cartilage and synovial fluid.", "Explain ligament structure and classification.", "Identify accessory joint structures.", "Relate joint shape to movement and stability.", "Understand the principles of range-of-motion measurement in physiotherapy."]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 35 }}>03 · {ar ? "التصنيف البنيوي" : "STRUCTURAL CLASSIFICATION"}</div>
          <h2>{ar ? "الأنواع الرئيسية للمفاصل" : "Major Joint Types"}</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {[
              {
                name: ar ? "المفاصل الليفية" : "Fibrous Joints",
                example: ar ? "مثال: دروز الجمجمة" : "Example: Skull sutures",
                description: ar ? "ترتبط العظام بنسيج ضام ليفي، وتكون الحركة معدومة أو محدودة جدًا." : "Bones are connected by fibrous connective tissue, with absent or very limited movement."
              },
              {
                name: ar ? "المفاصل الغضروفية" : "Cartilaginous Joints",
                example: ar ? "مثال: الأقراص بين الفقرات" : "Example: Intervertebral discs",
                description: ar ? "ترتبط العظام بالغضروف، وتسمح عادة بحركة محدودة أو تساعد على امتصاص الأحمال." : "Bones are connected by cartilage, generally allowing limited movement or helping absorb loads."
              },
              {
                name: ar ? "المفاصل الزلالية" : "Synovial Joints",
                example: ar ? "مثال: الركبة والكتف" : "Example: Knee and shoulder",
                description: ar ? "تحتوي على تجويف مفصلي وسائل زلالي ومحفظة مفصلية، وتسمح بمدى واسع من الحركة." : "They contain a joint cavity, synovial fluid, and an articular capsule, allowing a wide range of movement."
              }
            ].map((item) => (
              <section key={item.name} style={{ padding: 18, border: "1px solid var(--line)", background: "#fbf8f1" }}>
                <h3 style={{ color: "var(--navy)", marginTop: 0 }}>{item.name}</h3>
                <p>{item.description}</p>
                <strong style={{ color: "var(--gold)" }}>{item.example}</strong>
              </section>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 35 }}>04 · {ar ? "تركيب المفصل الزلالي" : "SYNOVIAL JOINT ANATOMY"}</div>
          <h2>{ar ? "المكونات الأساسية للمفصل الزلالي" : "Main Components of a Synovial Joint"}</h2>
          <p>
            {ar
              ? "يُعد المفصل الزلالي النموذج الأكثر شيوعًا للمفاصل واسعة الحركة. يوضح المخطط التالي العلاقة بين مكوناته الأساسية بصورة تخطيطية تعليمية."
              : "Synovial joints are the most common type of freely movable joints. The following schematic illustrates the relationships between their main components."}
          </p>
          <div style={{ border: "1px solid var(--line)", padding: 18, background: "#f4efe4", display: "grid", gap: 8, textAlign: "center" }}>
            <div style={{ padding: 12, background: "#d9c5a2", color: "#352d25", borderRadius: 6 }}>
              <strong>{ar ? "العظم العلوي" : "Upper bone"}</strong>
              <div style={{ fontSize: 12 }}>{ar ? "مغطى بالغضروف المفصلي" : "Covered by articular cartilage"}</div>
            </div>
            <div style={{ padding: 12, border: "2px dashed #9b805b", background: "#fff", borderRadius: 6 }}>
              <strong>{ar ? "التجويف المفصلي" : "Joint cavity"}</strong>
              <div style={{ fontSize: 12 }}>{ar ? "يحتوي على السائل الزلالي" : "Contains synovial fluid"}</div>
            </div>
            <div style={{ padding: 12, background: "#d9c5a2", color: "#352d25", borderRadius: 6 }}>
              <strong>{ar ? "العظم السفلي" : "Lower bone"}</strong>
              <div style={{ fontSize: 12 }}>{ar ? "مغطى بالغضروف المفصلي" : "Covered by articular cartilage"}</div>
            </div>
            <div style={{ padding: 12, background: "#e7e0d4", border: "1px solid #9b805b", borderRadius: 6, fontSize: 13 }}>
              {ar ? "تحيط المحفظة المفصلية بالمكونات السابقة، وتبطنها طبقة الغشاء الزلالي من الداخل." : "The articular capsule surrounds these components, with the synovial membrane lining its inner surface."}
            </div>
          </div>

          <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
            {(ar
              ? ["الأسطح المفصلية: مناطق التقاء العظام داخل المفصل.", "الغضروف المفصلي: يقلل الاحتكاك ويساعد على توزيع الأحمال.", "التجويف المفصلي: حيز بين الأسطح المفصلية.", "الغشاء الزلالي: يبطن السطح الداخلي للمحفظة وينتج السائل الزلالي.", "المحفظة الليفية: توفر غلافًا ميكانيكيًا داعمًا للمفصل."]
              : ["Articular surfaces: The areas where bones meet within the joint.", "Articular cartilage: Reduces friction and helps distribute loads.", "Joint cavity: The space between the articular surfaces.", "Synovial membrane: Lines the inner capsule and contributes to synovial fluid production.", "Fibrous capsule: Provides a supportive mechanical envelope around the joint."]
            ).map((item) => <div key={item} style={{ padding: 13, borderInlineStart: "3px solid var(--gold)", background: "#fbf8f1" }}>{item}</div>)}
          </div>

          <div className="section-kicker" style={{ marginTop: 35 }}>05 · {ar ? "الأربطة" : "LIGAMENTS"}</div>
          <h2>{ar ? "تركيب الأربطة ووظائفها" : "Ligament Structure and Functions"}</h2>
          <p>
            {ar
              ? "تتكون الأربطة أساسًا من ألياف الكولاجين المنظمة ضمن نسيج ضام كثيف، وتتميز بقدرتها على مقاومة قوى الشد. تربط العظام ببعضها وتساهم في توجيه الحركة والحد من الحركة غير الطبيعية، لكنها ليست العامل الوحيد المسؤول عن ثبات المفصل."
              : "Ligaments consist primarily of collagen fibers organized within dense connective tissue and are adapted to resist tensile forces. They connect bones, guide movement, and limit excessive motion, but they are not the only contributors to joint stability."}
          </p>
          <ul>
            {(ar
              ? ["الأربطة المحفظية: تمثل مناطق متخصصة أو سميكة من المحفظة المفصلية.", "الأربطة خارج المحفظة: تقع خارج المحفظة وتدعم المفصل من الخارج.", "الأربطة داخل المحفظة: تقع داخل حدود المحفظة الليفية، وقد تكون خارج التجويف الزلالي."]
              : ["Capsular ligaments: Specialized or thickened regions of the articular capsule.", "Extracapsular ligaments: Located outside the capsule and support the joint externally.", "Intracapsular ligaments: Located within the fibrous capsule, but may remain outside the synovial cavity."]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>
            {ar
              ? "من الأمثلة المعروفة الرباط الصليبي الأمامي والرباط الصليبي الخلفي في الركبة، والرباط الجانبي الزندي في المرفق، والأربطة الحرقفية الفخذية والعانية الفخذية والإسكية الفخذية في مفصل الورك."
              : "Examples include the anterior and posterior cruciate ligaments of the knee, the ulnar collateral ligament of the elbow, and the iliofemoral, pubofemoral, and ischiofemoral ligaments of the hip."}
          </p>

          <div className="section-kicker" style={{ marginTop: 35 }}>06 · {ar ? "التراكيب المساعدة" : "ACCESSORY STRUCTURES"}</div>
          <h2>{ar ? "الغضاريف الهلالية والأقراص والأجربة" : "Menisci, Discs, Labra and Bursae"}</h2>
          <ul>
            {(ar
              ? ["الغضاريف الهلالية: مثل غضروفي الركبة الإنسي والوحشي، ويساعدان على توزيع الحمل وتحسين التوافق بين الأسطح.", "الأقراص المفصلية: تراكيب غضروفية ليفية قد تقسم التجويف المفصلي جزئيًا أو كليًا، مثل القرص المفصلي في المفصل القصي الترقوي.", "الشفة المفصلية: حافة من الغضروف الليفي تزيد عمق التجويف، كما في مفصلي الكتف والورك.", "الأجربة الزلالية: أكياس صغيرة مملوءة بسائل تقلل الاحتكاك بين الأوتار والعضلات والعظام."]
              : ["Menisci: The medial and lateral menisci of the knee help distribute loads and improve articular congruence.", "Articular discs: Fibrocartilaginous structures that may partially or completely divide a joint cavity, such as the sternoclavicular disc.", "Labra: Fibrocartilaginous rims that deepen joint cavities, as in the shoulder and hip.", "Bursae: Small fluid-filled sacs that reduce friction between tendons, muscles, and bones."]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 35 }}>07 · {ar ? "أنواع المفاصل الزلالية" : "SYNOVIAL JOINT TYPES"}</div>
          <h2>{ar ? "التصنيف حسب شكل الأسطح المفصلية" : "Classification by Articular Shape"}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 500 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "#fff" }}>
                  <th style={{ padding: 11 }}>{ar ? "النوع" : "Type"}</th>
                  <th style={{ padding: 11 }}>{ar ? "طبيعة الحركة" : "Movement"}</th>
                  <th style={{ padding: 11 }}>{ar ? "مثال" : "Example"}</th>
                </tr>
              </thead>
              <tbody>
                {(ar
                  ? [["مسطح", "انزلاق", "المفاصل بين عظام الرسغ"], ["رَزّي", "ثني ومد", "المفصل العضدي الزندي"], ["محوري", "دوران حول محور", "المفصل الأطلسي المحوري"], ["لقمي", "ثنائي المحور", "المفصل الكعبري الرسغي"], ["سرجي", "ثنائي المحور", "المفصل الرسغي المشطي الأول"], ["كروي حُقّي", "متعدد المحاور", "الكتف والورك"]]
                  : [["Plane", "Gliding", "Intercarpal joints"], ["Hinge", "Flexion and extension", "Humeroulnar joint"], ["Pivot", "Rotation around an axis", "Atlantoaxial joint"], ["Condyloid", "Biaxial movement", "Radiocarpal joint"], ["Saddle", "Biaxial movement", "First carpometacarpal joint"], ["Ball-and-socket", "Multiaxial movement", "Shoulder and hip"]]
                ).map((item) => (
                  <tr key={item[0]} style={{ borderBottom: "1px solid var(--line)" }}>
                    {item.map((cell) => <td key={cell} style={{ padding: 11 }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 35 }}>08 · {ar ? "الحركة والثبات" : "MOVEMENT AND STABILITY"}</div>
          <h2>{ar ? "العلاقة بين شكل المفصل والحركة" : "Relationship Between Joint Shape and Movement"}</h2>
          <p>
            {ar
              ? "تحدد هندسة الأسطح المفصلية اتجاهات الحركة الممكنة، بينما تحد الأربطة والمحفظة والعضلات من الحركة الزائدة. فمفصل الكتف يتميز بمدى حركة واسع مقابل اعتماد أكبر على التحكم العضلي والأنسجة الرخوة للثبات، في حين يوفر مفصل الورك توافقًا عظميًا أكبر وثباتًا نسبيًا مع السماح بالحركة في عدة محاور."
              : "Articular geometry influences available movement directions, while ligaments, the capsule, and muscles limit excessive motion. The shoulder has a wide range of movement and relies substantially on muscular and soft-tissue control for stability. The hip has greater bony congruence and relative stability while still permitting movement in multiple axes."}
          </p>
          <p>
            {ar
              ? "من الحركات الأساسية: الثني والمد، والتبعيد والتقريب، والدوران الداخلي والخارجي، والحركة الدائرية والانزلاق. ويعتمد توصيف الحركة على المفصل والوضعية التشريحية المرجعية."
              : "Fundamental movements include flexion, extension, abduction, adduction, internal and external rotation, circumduction, and gliding. Movement descriptions depend on the joint and the standard anatomical reference position."}
          </p>

          <div className="section-kicker" style={{ marginTop: 35 }}>09 · {ar ? "التطبيق في العلاج الطبيعي" : "PHYSIOTHERAPY APPLICATION"}</div>
          <h2>{ar ? "تقييم المفاصل والأربطة" : "Joint and Ligament Assessment"}</h2>
          <p>
            {ar
              ? "يشمل التقييم السريري أخذ التاريخ المرضي، وملاحظة الوضعية والتورم، وقياس مدى الحركة النشطة والسلبية، وتقييم القوة العضلية، وإجراء اختبارات خاصة عند الحاجة. تُفسر النتائج مجتمعة وفق آلية الإصابة والأعراض والفحص، ولا يُعتمد على اختبار منفرد لتشخيص إصابة رباط."
              : "Clinical assessment includes history taking, observation of posture and swelling, measurement of active and passive range of motion, muscle strength assessment, and selected special tests when indicated. Findings must be interpreted together with the injury mechanism, symptoms, and examination; no single test should be used alone to diagnose a ligament injury."}
          </p>

          <div className="section-kicker" style={{ marginTop: 35 }}>10 · {ar ? "المصطلحات" : "TERMINOLOGY"}</div>
          <h2>{ar ? "مصطلحات تشريحية أساسية" : "Key Anatomical Terminology"}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "#fff" }}>
                  <th style={{ padding: 11 }}>{ar ? "العربية" : "Arabic"}</th>
                  <th style={{ padding: 11 }}>English</th>
                  <th style={{ padding: 11 }}>{ar ? "التعريف" : "Definition"}</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((term, index) => (
                  <tr key={term[1]} style={{ background: index % 2 ? "#fbf8f1" : "#fff", borderBottom: "1px solid var(--line)" }}>
                    {term.map((cell) => <td key={cell} style={{ padding: 11 }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 35 }}>11 · {ar ? "اختبر فهمك" : "KNOWLEDGE CHECK"}</div>
          <h2>{ar ? "اختبار قصير" : "Short Quiz"}</h2>
          <div style={{ display: "grid", gap: 13 }}>
            {questions.map((question, index) => (
              <details key={question.q} style={{ padding: 16, border: "1px solid var(--line)", background: "#fff" }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {index + 1}. {question.q}
                </summary>
                <ol type="A" style={{ marginTop: 12 }}>
                  {question.options.map((option) => <li key={option}>{option}</li>)}
                </ol>
                <details style={{ padding: 12, background: "#f4efe4" }}>
                  <summary style={{ cursor: "pointer", color: "var(--gold)" }}>
                    {ar ? "إظهار الإجابة والتفسير" : "Reveal answer and explanation"}
                  </summary>
                  <p>
                    <strong>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}</strong>
                    {question.options[question.answer]}
                  </p>
                  <p>{question.why}</p>
                </details>
              </details>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 35 }}>12 · {ar ? "المراجع" : "REFERENCES"}</div>
          <h2>{ar ? "المراجع العلمية" : "Academic References"}</h2>
          <ol>
            <li>OpenStax. <em>Anatomy and Physiology 2e</em>, Chapter 9: Joints.</li>
            <li>Moore, K. L., Dalley, A. F., & Agur, A. M. R. <em>Clinically Oriented Anatomy.</em></li>
            <li>Standring, S. <em>Gray's Anatomy: The Anatomical Basis of Clinical Practice.</em></li>
            <li>Neumann, D. A. <em>Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation.</em></li>
          </ol>
          <p style={{ fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            {ar
              ? "ملاحظة أكاديمية: المحتوى تعليمي ويحتاج إلى مراجعة أكاديمية قبل اعتماده رسميًا، ولا يُعد بديلًا عن التقييم السريري."
              : "Academic note: This educational content requires academic review before formal adoption and is not a substitute for clinical assessment."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 25 }}>
            <Link href={`/${locale}/anatomical-sciences/topic-5`} className="button-primary">
              {ar ? "الدرس السابق: تشريح الجهاز التنفسي" : "Previous Lesson: Respiratory Anatomy"}
            </Link>
            <Link href={`/${locale}/anatomical-sciences`} className="button-primary">
              {ar ? "العودة إلى العلوم التشريحية" : "Back to Anatomical Sciences"}
            </Link>
          </div>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "محاور الدرس" : "Lesson Contents"}</h3>
          <ol style={{ paddingInlineStart: 20, lineHeight: 2.2, fontSize: 12 }}>
            {(ar
              ? ["مقدمة", "الأهداف", "تصنيف المفاصل", "المفصل الزلالي", "الأربطة", "التراكيب المساعدة", "أنواع المفاصل الزلالية", "الحركة والثبات", "التطبيق السريري", "المصطلحات", "الاختبار", "المراجع"]
              : ["Introduction", "Objectives", "Joint Classification", "Synovial Joint", "Ligaments", "Accessory Structures", "Synovial Joint Types", "Movement and Stability", "Clinical Application", "Terminology", "Quiz", "References"]
            ).map((item) => <li key={item}>{item}</li>)}
          </ol>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 18 }}>
            <h3>{ar ? "مفهوم أساسي" : "Key Concept"}</h3>
            <p>
              {ar
                ? "ثبات المفصل ينتج عن تكامل شكل الأسطح المفصلية والمحفظة والأربطة والعضلات والتحكم العصبي العضلي."
                : "Joint stability results from the combined contribution of articular shape, capsule, ligaments, muscles, and neuromuscular control."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

if (topic === "topic-3") {
  const topics = ar
    ? [
        {
          title: "1. التنظيم العام للجهاز العصبي",
          text: "الجهاز العصبي شبكة متخصصة في استقبال المعلومات الحسية ومعالجتها وإصدار الاستجابات المناسبة. وينقسم تشريحيًا إلى الجهاز العصبي المركزي، ويشمل الدماغ والحبل الشوكي، والجهاز العصبي الطرفي، ويشمل الأعصاب والعقد العصبية خارج الجهاز المركزي."
        },
        {
          title: "2. الجهاز العصبي المركزي",
          text: "يتكون الجهاز العصبي المركزي من الدماغ والحبل الشوكي. يستقبل المعلومات ويحللها وينسق الاستجابات الحركية والحسية والوظائف المعرفية. يحمي الجمجمة الدماغ، بينما تحيط الفقرات بالحبل الشوكي."
        },
        {
          title: "3. أقسام الدماغ الرئيسية",
          text: "يشمل الدماغ المخ، والمخيخ، وجذع الدماغ. يتكون المخ من نصفي كرة مخية، ويشارك في الإدراك والحركة الإرادية والذاكرة واللغة. يساهم المخيخ في تنسيق الحركة والتوازن والتعلم الحركي. أما جذع الدماغ فيربط الدماغ بالحبل الشوكي ويساهم في تنظيم وظائف حيوية."
        },
        {
          title: "4. الفصوص المخية",
          text: "يقسم كل نصف كرة مخية إلى فصوص رئيسية: الفص الجبهي المرتبط بالتخطيط والحركة الإرادية والوظائف التنفيذية، والفص الجداري المرتبط بمعالجة المعلومات الحسية الجسدية، والفص الصدغي المرتبط بالسمع والذاكرة وفهم اللغة، والفص القذالي المسؤول بصورة أساسية عن معالجة المعلومات البصرية."
        },
        {
          title: "5. الحبل الشوكي",
          text: "يمتد الحبل الشوكي داخل القناة الفقرية، وينقل المعلومات بين الدماغ وأجزاء الجسم، كما يشارك في تنفيذ المنعكسات الشوكية. تتصل به الأعصاب الشوكية عبر جذور خلفية حسية وجذور أمامية حركية."
        },
        {
          title: "6. المادة الرمادية والمادة البيضاء",
          text: "تحتوي المادة الرمادية بصورة أساسية على أجسام الخلايا العصبية والتشابكات العصبية، بينما تحتوي المادة البيضاء على ألياف عصبية يغطي كثيرًا منها غمد الميالين. يختلف ترتيب المادتين بين الدماغ والحبل الشوكي."
        },
        {
          title: "7. الخلايا العصبية والخلايا الدبقية",
          text: "العصبون هو الوحدة الوظيفية الأساسية للجهاز العصبي، ويتكون عادة من جسم الخلية والتغصنات والمحور العصبي. تستقبل التغصنات الإشارات، وينقل المحور السيالات العصبية. أما الخلايا الدبقية فتدعم الخلايا العصبية وتحميها وتساهم في تغذيتها وعزل أليافها."
        },
        {
          title: "8. الجهاز العصبي الطرفي",
          text: "يتكون الجهاز العصبي الطرفي من الأعصاب القحفية والأعصاب الشوكية والعقد العصبية. تنقل الأعصاب الحسية المعلومات من المستقبلات إلى الجهاز العصبي المركزي، بينما تنقل الأعصاب الحركية الأوامر إلى العضلات والغدد."
        },
        {
          title: "9. الجهاز العصبي الذاتي",
          text: "ينظم الجهاز العصبي الذاتي كثيرًا من الوظائف اللاإرادية، مثل معدل ضربات القلب والهضم ونشاط الغدد. وينقسم وظيفيًا إلى الجهاز الودي والجهاز نظير الودي، اللذين يتكاملان في تنظيم وظائف الأعضاء."
        },
        {
          title: "10. المسارات الحسية والحركية",
          text: "تنقل المسارات الحسية معلومات مثل اللمس والألم والحرارة ووضعية المفاصل إلى الجهاز العصبي المركزي. أما المسارات الحركية فتنقل الأوامر من المراكز العصبية إلى العضلات، وتشارك في التحكم بالحركة الإرادية والوضعية والتوازن."
        }
      ]
    : [
        {
          title: "1. General Organization of the Nervous System",
          text: "The nervous system is a specialized network that receives sensory information, processes it, and produces appropriate responses. Anatomically, it is divided into the central nervous system, consisting of the brain and spinal cord, and the peripheral nervous system, consisting of nerves and ganglia outside the central nervous system."
        },
        {
          title: "2. Central Nervous System",
          text: "The central nervous system consists of the brain and spinal cord. It receives and processes information and coordinates sensory, motor, and cognitive functions. The skull protects the brain, while the vertebral column surrounds the spinal cord."
        },
        {
          title: "3. Major Divisions of the Brain",
          text: "The major divisions include the cerebrum, cerebellum, and brainstem. The cerebrum contributes to perception, voluntary movement, memory, and language. The cerebellum contributes to movement coordination, balance, and motor learning. The brainstem connects the brain to the spinal cord and participates in vital functions."
        },
        {
          title: "4. Cerebral Lobes",
          text: "Each cerebral hemisphere is divided into major lobes. The frontal lobe contributes to planning, voluntary movement, and executive functions. The parietal lobe processes somatic sensory information. The temporal lobe contributes to hearing, memory, and language comprehension. The occipital lobe is primarily responsible for visual processing."
        },
        {
          title: "5. Spinal Cord",
          text: "The spinal cord runs within the vertebral canal. It carries information between the brain and the body and participates in spinal reflexes. Spinal nerves connect through posterior sensory roots and anterior motor roots."
        },
        {
          title: "6. Gray Matter and White Matter",
          text: "Gray matter primarily contains neuronal cell bodies and synapses, whereas white matter contains nerve fibers, many of which are covered by myelin. The arrangement of these tissues differs between the brain and spinal cord."
        },
        {
          title: "7. Neurons and Glial Cells",
          text: "The neuron is the basic functional unit of the nervous system. It typically consists of a cell body, dendrites, and an axon. Dendrites receive signals, while the axon conducts nerve impulses. Glial cells support, protect, nourish, and insulate nervous tissue."
        },
        {
          title: "8. Peripheral Nervous System",
          text: "The peripheral nervous system includes cranial nerves, spinal nerves, and ganglia. Sensory nerves carry information from receptors to the central nervous system, while motor nerves transmit commands to muscles and glands."
        },
        {
          title: "9. Autonomic Nervous System",
          text: "The autonomic nervous system regulates many involuntary functions, including heart rate, digestion, and glandular activity. It is functionally divided into sympathetic and parasympathetic divisions, which work together to regulate organ function."
        },
        {
          title: "10. Sensory and Motor Pathways",
          text: "Sensory pathways carry information such as touch, pain, temperature, and joint position to the central nervous system. Motor pathways transmit commands from neural centers to muscles and contribute to voluntary movement, posture, and balance."
        }
      ];

  const terms = ar
    ? [
        ["الدماغ", "Brain", "الجزء الرئيسي من الجهاز العصبي المركزي الموجود داخل الجمجمة."],
        ["الحبل الشوكي", "Spinal Cord", "تركيب عصبي ينقل المعلومات بين الدماغ والجسم ويساهم في المنعكسات."],
        ["العصبون", "Neuron", "خلية متخصصة في استقبال الإشارات العصبية ومعالجتها ونقلها."],
        ["التغصنات", "Dendrites", "امتدادات خلوية تستقبل الإشارات من خلايا أخرى."],
        ["المحور العصبي", "Axon", "امتداد ينقل السيال العصبي بعيدًا عن جسم الخلية."],
        ["الميالين", "Myelin", "غمد عازل يحيط بكثير من المحاور العصبية ويساعد على سرعة التوصيل."],
        ["المشبك العصبي", "Synapse", "منطقة اتصال وظيفي تنتقل عبرها الإشارة بين الخلايا."],
        ["المنعكس", "Reflex", "استجابة عصبية سريعة ونمطية لمنبه معين."]
      ]
    : [
        ["Brain", "الدماغ", "The main part of the central nervous system located inside the skull."],
        ["Spinal Cord", "الحبل الشوكي", "A neural structure that carries information between the brain and body and participates in reflexes."],
        ["Neuron", "العصبون", "A specialized cell that receives, processes, and transmits neural signals."],
        ["Dendrites", "التغصنات", "Cellular extensions that receive signals from other cells."],
        ["Axon", "المحور العصبي", "An extension that carries nerve impulses away from the cell body."],
        ["Myelin", "الميالين", "An insulating sheath surrounding many axons and supporting faster conduction."],
        ["Synapse", "المشبك العصبي", "A functional junction through which signals pass between cells."],
        ["Reflex", "المنعكس", "A rapid, stereotyped neural response to a stimulus."]
      ];

  const questions = ar
    ? [
        {
          q: "ما المكونان الرئيسيان للجهاز العصبي المركزي؟",
          options: ["الدماغ والحبل الشوكي", "الأعصاب والعضلات", "الأعصاب القحفية والعقد", "المخيخ والأعصاب الطرفية"],
          answer: 0,
          why: "يتكون الجهاز العصبي المركزي من الدماغ والحبل الشوكي."
        },
        {
          q: "أي جزء من الدماغ يساهم بصورة أساسية في تنسيق الحركة والتوازن؟",
          options: ["الفص القذالي", "المخيخ", "الفص الصدغي", "المهاد"],
          answer: 1,
          why: "يساهم المخيخ في تنسيق الحركة والتوازن والتعلم الحركي."
        },
        {
          q: "أي جذر من جذور العصب الشوكي ينقل المعلومات الحسية إلى الحبل الشوكي؟",
          options: ["الجذر الأمامي", "الجذر الخلفي", "الجذر العضلي", "الجذر الجانبي"],
          answer: 1,
          why: "الجذر الخلفي حسي، بينما الجذر الأمامي حركي."
        },
        {
          q: "ما الوظيفة الأساسية للميالين؟",
          options: ["إنتاج الهرمونات", "تكوين العظام", "المساعدة على سرعة توصيل السيال العصبي", "إنتاج السائل الزلالي"],
          answer: 2,
          why: "يساعد غمد الميالين على زيادة سرعة انتقال السيالات العصبية على طول المحور."
        },
        {
          q: "أي فص يرتبط بصورة أساسية بمعالجة المعلومات البصرية؟",
          options: ["الجبهي", "الجداري", "الصدغي", "القذالي"],
          answer: 3,
          why: "الفص القذالي هو المركز الرئيسي لمعالجة المعلومات البصرية."
        },
        {
          q: "ما القسم المسؤول عن تنظيم كثير من الوظائف اللاإرادية؟",
          options: ["الجهاز العصبي الذاتي", "الجهاز الهيكلي", "الجهاز العضلي", "الجهاز الحسي الجسدي فقط"],
          answer: 0,
          why: "ينظم الجهاز العصبي الذاتي وظائف مثل نشاط القلب والهضم والغدد."
        }
      ]
    : [
        {
          q: "What are the two main components of the central nervous system?",
          options: ["Brain and spinal cord", "Nerves and muscles", "Cranial nerves and ganglia", "Cerebellum and peripheral nerves"],
          answer: 0,
          why: "The central nervous system consists of the brain and spinal cord."
        },
        {
          q: "Which brain structure primarily contributes to movement coordination and balance?",
          options: ["Occipital lobe", "Cerebellum", "Temporal lobe", "Thalamus"],
          answer: 1,
          why: "The cerebellum contributes to movement coordination, balance, and motor learning."
        },
        {
          q: "Which spinal nerve root carries sensory information into the spinal cord?",
          options: ["Anterior root", "Posterior root", "Muscular root", "Lateral root"],
          answer: 1,
          why: "The posterior root is sensory, whereas the anterior root is motor."
        },
        {
          q: "What is the main function of myelin?",
          options: ["Hormone production", "Bone formation", "Supporting faster nerve impulse conduction", "Synovial fluid production"],
          answer: 2,
          why: "Myelin increases the speed of impulse transmission along many axons."
        },
        {
          q: "Which lobe is primarily associated with visual processing?",
          options: ["Frontal", "Parietal", "Temporal", "Occipital"],
          answer: 3,
          why: "The occipital lobe is the main cortical region for visual processing."
        },
        {
          q: "Which division regulates many involuntary functions?",
          options: ["Autonomic nervous system", "Skeletal system", "Muscular system", "Somatic sensory system only"],
          answer: 0,
          why: "The autonomic nervous system regulates functions such as cardiac activity, digestion, and glandular activity."
        }
      ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}`}>PHYSIO ACADEMY</Link>
            {" / "}
            <Link href={`/${locale}/anatomical-sciences`}>
              {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
            </Link>
            {" / "}
            {ar ? "التشريح العصبي" : "NEUROANATOMY"}
          </div>

          <div className="section-kicker" style={{ marginTop: 25 }}>
            {ar ? "الدرس الثالث · التشريح العصبي" : "LESSON 03 · NEUROANATOMY"}
          </div>

          <h1>
            {ar
              ? "التشريح العصبي: بنية الجهاز العصبي وتنظيمه"
              : "Neuroanatomy: Structure and Organization of the Nervous System"}
          </h1>

          <p>
            {ar
              ? "استكشف البنية التشريحية للجهاز العصبي، وأقسام الدماغ والحبل الشوكي، والخلايا العصبية والمسارات الحسية والحركية، وعلاقتها بالوظيفة الحركية في العلاج الطبيعي."
              : "Explore the anatomical organization of the nervous system, the brain and spinal cord, neurons, sensory and motor pathways, and their relationship to movement in physiotherapy."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 25, fontSize: 12 }}>
            <span>{ar ? "المستوى: جامعي" : "Level: Undergraduate"}</span>
            <span>{ar ? "المجال: العلوم التشريحية" : "Field: Anatomical Sciences"}</span>
            <span>{ar ? "اللغة: عربي / English" : "Language: English / Arabic"}</span>
          </div>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">
          <div className="section-kicker">01 · {ar ? "مقدمة" : "INTRODUCTION"}</div>
          <h2>{ar ? "ما التشريح العصبي؟" : "What Is Neuroanatomy?"}</h2>
          <p>
            {ar
              ? "التشريح العصبي (Neuroanatomy) هو فرع من علم التشريح يدرس البنية المادية للجهاز العصبي، بما يشمل الدماغ والحبل الشوكي والأعصاب والخلايا العصبية، والعلاقات بين هذه التراكيب."
              : "Neuroanatomy is the branch of anatomy concerned with the physical structure of the nervous system, including the brain, spinal cord, nerves, neurons, and the relationships between these structures."}
          </p>
          <p>
            {ar
              ? "يمثل الجهاز العصبي حلقة الاتصال والتحكم بين أجزاء الجسم؛ فهو يستقبل المعلومات من البيئة الداخلية والخارجية، ويعالجها، وينسق الاستجابات المناسبة. وتُعد معرفته ضرورية لفهم التحكم الحركي والتوازن والإحساس والتعلم الحركي في العلاج الطبيعي."
              : "The nervous system provides communication and control throughout the body. It receives information from the internal and external environments, processes it, and coordinates appropriate responses. Understanding it is essential for studying motor control, balance, sensation, and motor learning in physiotherapy."}
          </p>

          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Brain_human_sagittal_section.svg"
              alt="Human brain sagittal section anatomical illustration"
              style={{ width: "100%", maxHeight: 460, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)" }}>
              {ar ? "مقطع سهمي تشريحي للدماغ يوضح عددًا من التراكيب الداخلية." : "Sagittal anatomical section of the brain showing internal structures."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/Special:FilePath/Brain_human_sagittal_section.svg" target="_blank" rel="noreferrer">Wikimedia Commons</a>
            </figcaption>
          </figure>

          <div className="section-kicker">02 · {ar ? "الأهداف التعليمية" : "LEARNING OBJECTIVES"}</div>
          <h2>{ar ? "بنهاية الدرس ستكون قادرًا على:" : "By the end of this lesson, you should be able to:"}</h2>
          <ul>
            {(ar
              ? [
                  "التمييز بين الجهاز العصبي المركزي والطرفي.",
                  "تحديد الأقسام الرئيسية للدماغ ووظائفها العامة.",
                  "شرح التنظيم التشريحي للحبل الشوكي.",
                  "التمييز بين المادة الرمادية والمادة البيضاء.",
                  "وصف تركيب العصبون ووظائف الخلايا الدبقية.",
                  "شرح المبادئ الأساسية للمسارات الحسية والحركية.",
                  "ربط التشريح العصبي بالتحكم الحركي والتوازن في العلاج الطبيعي."
                ]
              : [
                  "Differentiate the central and peripheral nervous systems.",
                  "Identify the major brain divisions and their general functions.",
                  "Describe the anatomical organization of the spinal cord.",
                  "Differentiate gray matter from white matter.",
                  "Describe neuron structure and glial cell functions.",
                  "Explain the basic principles of sensory and motor pathways.",
                  "Relate neuroanatomy to motor control and balance in physiotherapy."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker">03 · {ar ? "التنظيم العصبي" : "NERVOUS SYSTEM ORGANIZATION"}</div>
          <h2>{ar ? "التقسيم التشريحي للجهاز العصبي" : "Anatomical Divisions of the Nervous System"}</h2>
          <p>
            {ar
              ? "يقسم الجهاز العصبي تشريحيًا إلى قسمين رئيسيين، يعملان بصورة متكاملة:"
              : "The nervous system is anatomically divided into two major components that function together:"}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, margin: "22px 0" }}>
            <div style={{ padding: 20, background: "#f4efe4", border: "1px solid var(--line)" }}>
              <h3 style={{ color: "var(--navy)", marginTop: 0 }}>{ar ? "الجهاز العصبي المركزي" : "Central Nervous System"}</h3>
              <strong>Central Nervous System (CNS)</strong>
              <p>{ar ? "الدماغ والحبل الشوكي. يمثل مركز استقبال المعلومات ومعالجتها وتنسيق الاستجابات." : "The brain and spinal cord. It receives and processes information and coordinates responses."}</p>
            </div>
            <div style={{ padding: 20, background: "#fff", border: "1px solid var(--line)" }}>
              <h3 style={{ color: "var(--navy)", marginTop: 0 }}>{ar ? "الجهاز العصبي الطرفي" : "Peripheral Nervous System"}</h3>
              <strong>Peripheral Nervous System (PNS)</strong>
              <p>{ar ? "الأعصاب والعقد العصبية خارج الجهاز المركزي، وتربط الجهاز المركزي ببقية الجسم." : "Nerves and ganglia outside the CNS, connecting it to the rest of the body."}</p>
            </div>
          </div>

          <div className="section-kicker">04 · {ar ? "الدماغ" : "THE BRAIN"}</div>
          <h2>{ar ? "الأقسام الرئيسية للدماغ" : "Major Divisions of the Brain"}</h2>
          <p>
            {ar
              ? "الدماغ تركيب معقد داخل الجمجمة، ويضم مناطق متخصصة تتعاون في التحكم بالحركة والإحساس والوظائف المعرفية والوظائف الحيوية."
              : "The brain is a complex structure within the skull. Its specialized regions work together to control movement, sensation, cognition, and vital functions."}
          </p>

          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Basic_structures_of_the_brain_highlighted.png"
              alt="Major anatomical structures of the human brain"
              style={{ width: "100%", maxHeight: 430, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
              {ar ? "رسم تشريحي يوضح التراكيب الرئيسية للدماغ." : "Anatomical illustration of the major brain structures."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/Special:FilePath/Basic_structures_of_the_brain_highlighted.png" target="_blank" rel="noreferrer">Wikimedia Commons</a>
            </figcaption>
          </figure>

          <div style={{ display: "grid", gap: 12 }}>
            {(ar
              ? [
                  ["المخ (Cerebrum)", "أكبر أجزاء الدماغ، ويتكون من نصفي كرة مخية. يشارك في الإدراك والتفكير والذاكرة واللغة والحركة الإرادية."],
                  ["المخيخ (Cerebellum)", "يساهم في تنسيق الحركة والتوازن ودقة الأداء والتعلم الحركي."],
                  ["جذع الدماغ (Brainstem)", "يتكون من الدماغ الأوسط والجسر والنخاع المستطيل، ويربط الدماغ بالحبل الشوكي ويشارك في تنظيم وظائف حيوية."]
                ]
              : [
                  ["Cerebrum", "The largest part of the brain, consisting of two cerebral hemispheres. It contributes to perception, thinking, memory, language, and voluntary movement."],
                  ["Cerebellum", "Contributes to movement coordination, balance, movement accuracy, and motor learning."],
                  ["Brainstem", "Consists of the midbrain, pons, and medulla oblongata. It connects the brain to the spinal cord and participates in vital functions."]
                ]
            ).map(([name, description]) => (
              <div key={name} style={{ padding: 18, border: "1px solid var(--line)", background: "#fff" }}>
                <h3 style={{ color: "var(--navy)", marginTop: 0 }}>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>

          <h3>{ar ? "الفصوص المخية" : "Cerebral Lobes"}</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 430 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "white" }}>
                  <th style={{ padding: 12 }}>{ar ? "الفص" : "Lobe"}</th>
                  <th style={{ padding: 12 }}>{ar ? "الوظائف العامة" : "General Functions"}</th>
                </tr>
              </thead>
              <tbody>
                {(ar
                  ? [
                      ["الجبهي Frontal", "التخطيط والوظائف التنفيذية والحركة الإرادية وإنتاج الكلام."],
                      ["الجداري Parietal", "معالجة المعلومات الحسية الجسدية والإدراك المكاني."],
                      ["الصدغي Temporal", "السمع والذاكرة وفهم اللغة."],
                      ["القذالي Occipital", "المعالجة البصرية."]
                    ]
                  : [
                      ["Frontal", "Planning, executive functions, voluntary movement, and speech production."],
                      ["Parietal", "Somatic sensory processing and spatial awareness."],
                      ["Temporal", "Hearing, memory, and language comprehension."],
                      ["Occipital", "Visual processing."]
                    ]
                ).map(([name, desc], i) => (
                  <tr key={name} style={{ background: i % 2 ? "#fbf8f1" : "white", borderBottom: "1px solid var(--line)" }}>
                    <td style={{ padding: 12 }}>{name}</td>
                    <td style={{ padding: 12 }}>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>05 · {ar ? "الحبل الشوكي" : "SPINAL CORD"}</div>
          <h2>{ar ? "تركيب الحبل الشوكي ووظائفه" : "Spinal Cord Structure and Functions"}</h2>
          <p>
            {ar
              ? "الحبل الشوكي امتداد للجهاز العصبي المركزي داخل القناة الفقرية. ينقل المعلومات الحسية إلى الدماغ، وينقل الأوامر الحركية إلى أجزاء الجسم، كما يشارك في دوائر المنعكسات."
              : "The spinal cord is an extension of the central nervous system within the vertebral canal. It carries sensory information toward the brain, transmits motor commands to the body, and participates in reflex circuits."}
          </p>

          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Spinal_Cord_Sectional_Anatomy.png"
              alt="Cross section of spinal cord anatomy"
              style={{ width: "100%", maxHeight: 420, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
              {ar ? "مقطع عرضي يوضح التنظيم التشريحي للحبل الشوكي." : "Cross-sectional view showing the anatomical organization of the spinal cord."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/Special:FilePath/Spinal_Cord_Sectional_Anatomy.png" target="_blank" rel="noreferrer">Wikimedia Commons</a>
            </figcaption>
          </figure>

          <h3>{ar ? "الجذور العصبية" : "Nerve Roots"}</h3>
          <ul>
            {(ar
              ? [
                  "الجذر الخلفي (Dorsal Root): يحمل المعلومات الحسية باتجاه الحبل الشوكي، وتوجد أجسام الخلايا العصبية الحسية في العقدة الجذرية الخلفية.",
                  "الجذر الأمامي (Ventral Root): يحمل الألياف الحركية بعيدًا عن الحبل الشوكي باتجاه العضلات أو الأهداف الأخرى."
                ]
              : [
                  "Dorsal root: Carries sensory information toward the spinal cord. Sensory neuron cell bodies are located in the dorsal root ganglion.",
                  "Ventral root: Carries motor fibers away from the spinal cord toward muscles and other targets."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>06 · {ar ? "الأنسجة العصبية" : "NEURAL TISSUE"}</div>
          <h2>{ar ? "المادة الرمادية والمادة البيضاء" : "Gray Matter and White Matter"}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            <div style={{ padding: 18, border: "1px solid var(--line)", background: "#fbf8f1" }}>
              <h3>{ar ? "المادة الرمادية" : "Gray Matter"}</h3>
              <p>{ar ? "تحتوي بصورة أساسية على أجسام الخلايا العصبية والتغصنات والمشابك العصبية، وتشارك في معالجة المعلومات." : "Primarily contains neuronal cell bodies, dendrites, and synapses, and participates in information processing."}</p>
            </div>
            <div style={{ padding: 18, border: "1px solid var(--line)", background: "#fff" }}>
              <h3>{ar ? "المادة البيضاء" : "White Matter"}</h3>
              <p>{ar ? "تتكون بصورة أساسية من ألياف عصبية، كثير منها مغطى بالميالين، وتساهم في نقل الإشارات بين المناطق العصبية." : "Primarily consists of nerve fibers, many covered by myelin, and supports communication between neural regions."}</p>
            </div>
          </div>
          <p style={{ marginTop: 16 }}>
            {ar
              ? "ملاحظة مهمة: في الدماغ تقع المادة الرمادية غالبًا في القشرة الخارجية مع وجود نوى عميقة، بينما تقع المادة الرمادية في الحبل الشوكي مركزيًا وتحيط بها المادة البيضاء."
              : "Important: In the brain, gray matter is commonly found in the outer cortex as well as in deep nuclei. In the spinal cord, gray matter is centrally located and surrounded by white matter."}
          </p>

          <div className="section-kicker" style={{ marginTop: 38 }}>07 · {ar ? "الخلايا العصبية" : "NEURONS"}</div>
          <h2>{ar ? "تركيب العصبون" : "Neuron Structure"}</h2>
          <p>
            {ar
              ? "العصبون خلية متخصصة في استقبال المعلومات ونقل الإشارات العصبية. تختلف أشكال العصبونات بحسب وظيفتها وموقعها، لكن كثيرًا منها يتكون من جسم الخلية والتغصنات والمحور العصبي."
              : "A neuron is a specialized cell that receives information and transmits neural signals. Neurons vary in shape according to their function and location, but many consist of a cell body, dendrites, and an axon."}
          </p>
          <ul>
            {(ar
              ? [
                  "جسم الخلية (Cell Body): يحتوي النواة والمكونات الخلوية الأساسية.",
                  "التغصنات (Dendrites): تستقبل الإشارات من الخلايا الأخرى.",
                  "المحور العصبي (Axon): ينقل السيال العصبي بعيدًا عن جسم الخلية.",
                  "غمد الميالين (Myelin Sheath): عازل يحيط بكثير من المحاور ويساعد على سرعة التوصيل.",
                  "النهايات المحورية (Axon Terminals): تشارك في نقل الإشارة إلى الخلية التالية عبر المشبك."
                ]
              : [
                  "Cell body: Contains the nucleus and essential cellular components.",
                  "Dendrites: Receive signals from other cells.",
                  "Axon: Conducts nerve impulses away from the cell body.",
                  "Myelin sheath: Insulates many axons and supports faster conduction.",
                  "Axon terminals: Participate in transmitting signals to the next cell across a synapse."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h3>{ar ? "الخلايا الدبقية" : "Glial Cells"}</h3>
          <p>
            {ar
              ? "الخلايا الدبقية (Glial Cells) ليست مجرد خلايا داعمة؛ بل تؤدي وظائف أساسية في الحفاظ على بيئة الجهاز العصبي، وتكوين الميالين، والمساهمة في الحماية المناعية وتنظيم البيئة المحيطة بالعصبونات."
              : "Glial cells are not merely structural support cells. They perform essential roles in maintaining the neural environment, forming myelin, contributing to immune protection, and regulating the environment surrounding neurons."}
          </p>

          <div className="section-kicker" style={{ marginTop: 38 }}>08 · {ar ? "الأعصاب الطرفية" : "PERIPHERAL NERVES"}</div>
          <h2>{ar ? "الأعصاب القحفية والشوكية" : "Cranial and Spinal Nerves"}</h2>
          <p>
            {ar
              ? "يضم الجهاز العصبي الطرفي 12 زوجًا من الأعصاب القحفية تنشأ من الدماغ أو جذع الدماغ، و31 زوجًا من الأعصاب الشوكية تتصل بالحبل الشوكي. وتختلف وظائفها بين الحسية والحركية والمختلطة."
              : "The peripheral nervous system includes 12 pairs of cranial nerves arising from the brain or brainstem and 31 pairs of spinal nerves connected to the spinal cord. Their functions may be sensory, motor, or mixed."}
          </p>
          <div style={{ padding: 20, background: "#eae4d8", borderInlineStart: "4px solid var(--gold)", margin: "22px 0" }}>
            <strong>{ar ? "ارتباط بالعلاج الطبيعي" : "Physiotherapy Connection"}</strong>
            <p>
              {ar
                ? "يساعد فهم توزيع الأعصاب على تفسير أنماط الضعف العضلي والتغيرات الحسية، وربط نتائج الفحص بالتوزيع العصبي المحتمل. ويجب تفسير هذه النتائج ضمن تقييم سريري متكامل."
                : "Understanding nerve distribution helps interpret patterns of muscle weakness and sensory changes and relate examination findings to possible neural involvement. These findings must be interpreted within a comprehensive clinical assessment."}
            </p>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>09 · {ar ? "الجهاز العصبي الذاتي" : "AUTONOMIC NERVOUS SYSTEM"}</div>
          <h2>{ar ? "الودي ونظير الودي" : "Sympathetic and Parasympathetic Divisions"}</h2>
          <p>
            {ar
              ? "ينظم الجهاز العصبي الذاتي وظائف الأعضاء الداخلية بصورة لا إرادية. ويشمل قسمين رئيسيين يتكاملان في المحافظة على الاتزان الداخلي."
              : "The autonomic nervous system regulates internal organ functions involuntarily. It includes two major divisions that work together to maintain internal balance."}
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 440 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "white" }}>
                  <th style={{ padding: 12 }}>{ar ? "القسم" : "Division"}</th>
                  <th style={{ padding: 12 }}>{ar ? "الدور العام" : "General Role"}</th>
                </tr>
              </thead>
              <tbody>
                {(ar
                  ? [
                      ["الودي Sympathetic", "يساهم في تهيئة الجسم للاستجابة للجهد أو التهديد، مثل زيادة معدل ضربات القلب."],
                      ["نظير الودي Parasympathetic", "يساهم في وظائف الراحة والهضم والمحافظة على الطاقة."]
                    ]
                  : [
                      ["Sympathetic", "Supports responses to effort or threat, such as increasing heart rate."],
                      ["Parasympathetic", "Supports rest, digestion, and energy conservation."]
                    ]
                ).map(([name, desc], i) => (
                  <tr key={name} style={{ background: i % 2 ? "#fbf8f1" : "white", borderBottom: "1px solid var(--line)" }}>
                    <td style={{ padding: 12 }}>{name}</td>
                    <td style={{ padding: 12 }}>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>10 · {ar ? "المسارات العصبية" : "NEURAL PATHWAYS"}</div>
          <h2>{ar ? "المسارات الحسية والحركية" : "Sensory and Motor Pathways"}</h2>
          <p>
            {ar
              ? "تحتاج الحركة الطبيعية إلى استقبال معلومات حسية مستمر، ومعالجتها في الجهاز العصبي، ثم إرسال أوامر حركية إلى العضلات. ويعمل هذا التكامل على ضبط الحركة والتوازن والاستجابة للتغيرات في البيئة."
              : "Normal movement requires continuous sensory input, processing within the nervous system, and motor commands sent to muscles. This integration helps regulate movement, balance, and responses to environmental changes."}
          </p>
          <div style={{ display: "grid", gap: 12 }}>
            <div style={{ padding: 18, border: "1px solid var(--line)" }}>
              <h3>{ar ? "المسارات الحسية (Afferent)" : "Sensory Pathways (Afferent)"}</h3>
              <p>{ar ? "تنقل المعلومات من المستقبلات الحسية باتجاه الجهاز العصبي المركزي، مثل اللمس والألم والحرارة والإحساس بوضعية المفصل." : "Carry information from sensory receptors toward the central nervous system, including touch, pain, temperature, and joint position."}</p>
            </div>
            <div style={{ padding: 18, border: "1px solid var(--line)" }}>
              <h3>{ar ? "المسارات الحركية (Efferent)" : "Motor Pathways (Efferent)"}</h3>
              <p>{ar ? "تنقل الأوامر من الجهاز العصبي المركزي إلى العضلات والغدد، وتساهم في تنفيذ الحركة والاستجابات." : "Carry commands from the central nervous system to muscles and glands, contributing to movement and other responses."}</p>
            </div>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>11 · {ar ? "الأهمية السريرية" : "CLINICAL RELEVANCE"}</div>
          <h2>{ar ? "التشريح العصبي في العلاج الطبيعي" : "Neuroanatomy in Physiotherapy"}</h2>
          <p>
            {ar
              ? "تساعد معرفة التشريح العصبي على فهم العلاقة بين الجهاز العصبي والأداء الحركي. فعند تقييم التوازن أو المشي أو التحكم في الأطراف، يحتاج أخصائي العلاج الطبيعي إلى فهم التكامل بين المعلومات الحسية والمعالجة المركزية والاستجابة العضلية."
              : "Neuroanatomical knowledge helps explain the relationship between the nervous system and motor performance. When assessing balance, gait, or limb control, physiotherapists need to understand the integration of sensory input, central processing, and muscular response."}
          </p>
          <ul>
            {(ar
              ? [
                  "فهم دور الجهاز العصبي في التحكم بالوضعية والتوازن.",
                  "ربط الإحساس العميق والتغذية الراجعة الحسية بالتحكم الحركي.",
                  "فهم الأساس التشريحي للمنعكسات.",
                  "التعرف على العلاقة بين الأعصاب الطرفية والوظيفة العضلية.",
                  "تفسير بعض التغيرات الحسية والحركية ضمن التقييم السريري."
                ]
              : [
                  "Understand the nervous system's role in postural control and balance.",
                  "Relate proprioception and sensory feedback to motor control.",
                  "Understand the anatomical basis of reflexes.",
                  "Recognize the relationship between peripheral nerves and muscle function.",
                  "Interpret selected sensory and motor changes within clinical assessment."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>12 · {ar ? "المصطلحات" : "TERMINOLOGY"}</div>
          <h2>{ar ? "قاموس التشريح العصبي" : "Neuroanatomy Terminology"}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 450 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "white" }}>
                  <th style={{ padding: 12 }}>{ar ? "العربية" : "Arabic"}</th>
                  <th style={{ padding: 12 }}>English</th>
                  <th style={{ padding: 12 }}>{ar ? "التعريف" : "Definition"}</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((term, i) => (
                  <tr key={term[1]} style={{ background: i % 2 ? "#fbf8f1" : "white", borderBottom: "1px solid var(--line)" }}>
                    <td style={{ padding: 11 }}>{term[0]}</td>
                    <td style={{ padding: 11 }}>{term[1]}</td>
                    <td style={{ padding: 11 }}>{term[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>13 · {ar ? "الخلاصة" : "SUMMARY"}</div>
          <h2>{ar ? "أهم النقاط" : "Key Takeaways"}</h2>
          <ul>
            {(ar
              ? [
                  "يتكون الجهاز العصبي المركزي من الدماغ والحبل الشوكي.",
                  "يتكون الجهاز العصبي الطرفي من الأعصاب والعقد العصبية.",
                  "يساهم المخ في الإدراك والحركة الإرادية والوظائف المعرفية.",
                  "يساهم المخيخ في تنسيق الحركة والتوازن.",
                  "تنقل المسارات الحسية المعلومات إلى الجهاز العصبي المركزي، وتنقل المسارات الحركية الأوامر إلى الأهداف.",
                  "يتكامل الجهاز العصبي مع الجهاز العضلي الهيكلي لإنتاج الحركة الوظيفية."
                ]
              : [
                  "The central nervous system consists of the brain and spinal cord.",
                  "The peripheral nervous system includes nerves and ganglia.",
                  "The cerebrum contributes to cognition and voluntary movement.",
                  "The cerebellum contributes to movement coordination and balance.",
                  "Sensory pathways carry information toward the CNS, while motor pathways carry commands to their targets.",
                  "The nervous and musculoskeletal systems work together to produce functional movement."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>14 · {ar ? "اختبر معلوماتك" : "KNOWLEDGE CHECK"}</div>
          <h2>{ar ? "اختبار الدرس الثالث" : "Lesson 3 Quiz"}</h2>
          <p>{ar ? "حاول الإجابة أولًا، ثم افتح التفسير للتحقق من فهمك." : "Try to answer first, then reveal the explanation to check your understanding."}</p>
          {questions.map((question, i) => (
            <details key={question.q} style={{ padding: 17, margin: "12px 0", border: "1px solid var(--line)", background: "white" }}>
              <summary style={{ cursor: "pointer", color: "var(--navy)", fontWeight: 600 }}>
                {i + 1}. {question.q}
              </summary>
              <ol style={{ marginTop: 14 }}>
                {question.options.map((option) => <li key={option}>{option}</li>)}
              </ol>
              <details style={{ padding: 12, background: "#f4efe4" }}>
                <summary style={{ cursor: "pointer", color: "var(--gold)" }}>
                  {ar ? "إظهار الإجابة والتفسير" : "Show answer and explanation"}
                </summary>
                <p>
                  <strong>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}</strong>
                  {question.options[question.answer]}
                </p>
                <p>{question.why}</p>
              </details>
            </details>
          ))}

          <div className="section-kicker" style={{ marginTop: 38 }}>15 · {ar ? "المراجع" : "REFERENCES"}</div>
          <h2>{ar ? "المصادر العلمية" : "Academic References"}</h2>
          <ol>
            <li>
              OpenStax, <em>Anatomy and Physiology 2e</em>, The Nervous System.
              {" "}
              <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/12-introduction" target="_blank" rel="noreferrer">OpenStax reference</a>
            </li>
            <li>
              Blumenfeld, H. <em>Neuroanatomy Through Clinical Cases.</em>
            </li>
            <li>
              Snell, R. S. <em>Clinical Neuroanatomy.</em>
            </li>
            <li>
              Standring, S. <em>Gray's Anatomy: The Anatomical Basis of Clinical Practice.</em>
            </li>
          </ol>

          <p style={{ fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            {ar
              ? "ملاحظة أكاديمية: هذا المحتوى تعليمي تأسيسي، ويحتاج إلى مراجعة مختص أكاديمي قبل اعتماده رسميًا. لا يُعد بديلًا عن التقييم السريري أو الإرشاد الطبي."
              : "Academic note: This is foundational educational content and requires academic review before formal adoption. It is not a substitute for clinical assessment or medical advice."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 25 }}>
            <Link href={`/${locale}/anatomical-sciences/topic-2`} className="button-primary">
              {ar ? "الدرس السابق: الجهاز العضلي الهيكلي" : "Previous Lesson: Musculoskeletal Anatomy"}
            </Link>
            <Link href={`/${locale}/anatomical-sciences`} className="button-primary">
              {ar ? "العودة إلى العلوم التشريحية" : "Back to Anatomical Sciences"}
            </Link>
          </div>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "محاور الدرس" : "Lesson Contents"}</h3>
          <ol style={{ paddingInlineStart: 20, lineHeight: 2.2, fontSize: 12 }}>
            {(ar
              ? ["مقدمة", "الأهداف", "التنظيم العصبي", "الدماغ", "الحبل الشوكي", "الأنسجة العصبية", "الخلايا العصبية", "الأعصاب الطرفية", "الجهاز الذاتي", "المسارات العصبية", "الأهمية السريرية", "المصطلحات", "الخلاصة", "الاختبار", "المراجع"]
              : ["Introduction", "Objectives", "Organization", "Brain", "Spinal Cord", "Neural Tissue", "Neurons", "Peripheral Nerves", "Autonomic System", "Neural Pathways", "Clinical Relevance", "Terminology", "Summary", "Quiz", "References"]
            ).map((item) => <li key={item}>{item}</li>)}
          </ol>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 18 }}>
            <h3>{ar ? "مفهوم أساسي" : "Key Concept"}</h3>
            <p>
              {ar
                ? "المسارات الحسية تنقل المعلومات إلى الجهاز العصبي المركزي، والمسارات الحركية تنقل الأوامر منه إلى العضلات."
                : "Sensory pathways carry information toward the CNS; motor pathways carry commands from it to muscles."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

if (topic === "topic-2") {
  const sectionsContent = ar
    ? [
        {
          title: "وظائف الجهاز الهيكلي",
          text: "يوفر الهيكل العظمي الدعامة للجسم، ويساهم في الحركة من خلال عمل العظام كروافع، ويحمي الأعضاء الداخلية، ويخزن المعادن مثل الكالسيوم والفوسفات، كما يحتوي نخاع العظم على أنسجة مسؤولة عن تكوين خلايا الدم.",
        },
        {
          title: "تقسيم الهيكل العظمي",
          text: "ينقسم الهيكل العظمي إلى الهيكل المحوري، الذي يضم الجمجمة والعمود الفقري والقفص الصدري، والهيكل الطرفي الذي يضم عظام الأطراف والأحزمة التي تربطها بالجذع. يتكون الهيكل العظمي البالغ عادة من 206 عظام.",
        },
        {
          title: "تصنيف العظام",
          text: "تصنف العظام وفق شكلها إلى عظام طويلة مثل عظم الفخذ، وقصيرة مثل عظام الرسغ، ومسطحة مثل عظام الجمجمة، وغير منتظمة مثل الفقرات، وسمسمانية مثل الرضفة.",
        },
        {
          title: "الأنسجة العظمية",
          text: "يتكون العظم من نسيج عظمي كثيف (Compact Bone) ونسيج إسفنجي (Spongy Bone). ويحتوي النسيج العظمي على خلايا متخصصة تشمل بانيات العظم (Osteoblasts)، وناقضات العظم (Osteoclasts)، والخلايا العظمية الناضجة (Osteocytes).",
        },
        {
          title: "المفاصل وتصنيفها",
          text: "المفصل هو موضع اتصال عظمتين أو أكثر. تصنف المفاصل بنيويًا إلى ليفية وغضروفية وزلالية، كما يمكن تصنيفها وظيفيًا وفق مقدار الحركة إلى عديمة الحركة وقليلة الحركة وحرة الحركة.",
        },
        {
          title: "العضلات وأنواعها",
          text: "توجد ثلاثة أنواع رئيسية من النسيج العضلي: الهيكلي المخطط، والقلبي المخطط، والملساء غير المخططة. العضلات الهيكلية ترتبط غالبًا بالعظام عبر الأوتار، وتؤدي دورًا أساسيًا في الحركة الإرادية والثبات والتحكم في وضعية الجسم.",
        },
      ]
    : [
        {
          title: "Functions of the Skeletal System",
          text: "The skeleton supports the body, facilitates movement by acting as a system of levers, protects internal organs, stores minerals such as calcium and phosphate, and houses bone marrow responsible for blood cell production.",
        },
        {
          title: "Divisions of the Skeleton",
          text: "The axial skeleton includes the skull, vertebral column, and thoracic cage. The appendicular skeleton includes the bones of the limbs and the girdles connecting them to the trunk. The typical adult skeleton contains 206 bones.",
        },
        {
          title: "Bone Classification",
          text: "Bones are classified by shape into long bones such as the femur, short bones such as carpals, flat bones such as cranial bones, irregular bones such as vertebrae, and sesamoid bones such as the patella.",
        },
        {
          title: "Bone Tissue",
          text: "Bone consists of compact bone and spongy bone. Specialized bone cells include osteoblasts, osteoclasts, and mature osteocytes.",
        },
        {
          title: "Joints and Their Classification",
          text: "A joint is the site where two or more bones meet. Structurally, joints are classified as fibrous, cartilaginous, or synovial. Functionally, they may be classified according to their degree of movement.",
        },
        {
          title: "Muscles and Their Types",
          text: "The three major muscle tissue types are skeletal, cardiac, and smooth muscle. Skeletal muscles are usually connected to bones by tendons and play a major role in voluntary movement, stability, and posture.",
        },
      ];

  const terms = [
    ["العظم", "Bone", "نسيج ضام متخصص يوفر الدعامة والحماية ويساهم في الحركة."],
    ["الغضروف", "Cartilage", "نسيج ضام مرن يدعم التراكيب ويغطي الأسطح المفصلية."],
    ["المفصل", "Joint", "موضع اتصال عظمتين أو أكثر."],
    ["الوتر", "Tendon", "نسيج ضام قوي ينقل قوة العضلة إلى العظم."],
    ["الرباط", "Ligament", "نسيج ضام يربط العظام ببعضها ويساهم في ثبات المفصل."],
    ["اللفافة", "Fascia", "نسيج ضام يحيط بالعضلات والتراكيب ويفصل بينها أو يربطها."],
    ["السمحاق", "Periosteum", "غشاء ضام يغطي معظم السطح الخارجي للعظم."],
    ["الغشاء الزلالي", "Synovial Membrane", "يبطن السطح الداخلي للمحفظة المفصلية ويساهم في إنتاج السائل الزلالي."],
  ];

  const jointTypes = [
    {
      name: ar ? "المفاصل الليفية" : "Fibrous Joints",
      example: ar ? "دروز الجمجمة" : "Skull sutures",
      desc: ar
        ? "ترتبط العظام فيها بنسيج ضام ليفي، وتكون حركتها معدومة أو محدودة جدًا."
        : "Bones are connected by dense fibrous connective tissue, with absent or very limited movement.",
    },
    {
      name: ar ? "المفاصل الغضروفية" : "Cartilaginous Joints",
      example: ar ? "الأقراص بين الفقرات" : "Intervertebral discs",
      desc: ar
        ? "ترتبط العظام فيها بالغضروف، وتسمح عادة بحركة محدودة أو توفر امتصاصًا للأحمال."
        : "Bones are connected by cartilage and generally allow limited movement or help absorb loads.",
    },
    {
      name: ar ? "المفاصل الزلالية" : "Synovial Joints",
      example: ar ? "مفصل الركبة والكتف" : "Knee and shoulder joints",
      desc: ar
        ? "تحتوي على تجويف مفصلي وسائل زلالي، وتسمح بدرجات متفاوتة من الحركة."
        : "They contain a joint cavity and synovial fluid, allowing varying degrees of movement.",
    },
  ];

  const questions = [
    {
      q: ar ? "أي العظام التالية تُعد من العظام الطويلة؟" : "Which of the following is a long bone?",
      options: ar
        ? ["الرضفة", "عظم الفخذ", "عظام الرسغ", "إحدى الفقرات"]
        : ["Patella", "Femur", "Carpals", "Vertebra"],
      answer: 1,
      explanation: ar
        ? "عظم الفخذ مثال على العظام الطويلة، إذ يتميز بجسم طويل ونهايتين."
        : "The femur is a long bone with a shaft and two ends.",
    },
    {
      q: ar ? "أي نوع من المفاصل يحتوي على تجويف مفصلي؟" : "Which joint type contains a joint cavity?",
      options: ar
        ? ["الليفي", "الغضروفي", "الزلالي", "جميعها"]
        : ["Fibrous", "Cartilaginous", "Synovial", "All of them"],
      answer: 2,
      explanation: ar
        ? "المفصل الزلالي يتميز بوجود تجويف مفصلي يحتوي على السائل الزلالي."
        : "Synovial joints are characterized by a joint cavity containing synovial fluid.",
    },
    {
      q: ar ? "ما النسيج الذي يربط العضلة بالعظم غالبًا؟" : "Which tissue usually connects muscle to bone?",
      options: ar
        ? ["الرباط", "الوتر", "الغضروف", "الغشاء الزلالي"]
        : ["Ligament", "Tendon", "Cartilage", "Synovial membrane"],
      answer: 1,
      explanation: ar
        ? "الأوتار تنقل القوة الناتجة عن انقباض العضلة إلى العظم."
        : "Tendons transmit the force generated by muscle contraction to bone.",
    },
    {
      q: ar ? "أي الخلايا مسؤولة عن بناء نسيج عظمي جديد؟" : "Which cells are responsible for building new bone tissue?",
      options: ar
        ? ["ناقضات العظم", "بانيات العظم", "الخلايا العصبية", "الخلايا العضلية"]
        : ["Osteoclasts", "Osteoblasts", "Neurons", "Muscle cells"],
      answer: 1,
      explanation: ar
        ? "بانيات العظم Osteoblasts مسؤولة عن تكوين المصفوفة العظمية والمساهمة في تمعدنها."
        : "Osteoblasts produce bone matrix and contribute to its mineralization.",
    },
    {
      q: ar ? "ما نوع العضلات التي ترتبط غالبًا بالعظام وتساهم في الحركة الإرادية؟" : "Which muscle type is usually attached to bones and produces voluntary movement?",
      options: ar
        ? ["الملساء", "القلبية", "الهيكلية", "جميعها"]
        : ["Smooth", "Cardiac", "Skeletal", "All of them"],
      answer: 2,
      explanation: ar
        ? "العضلات الهيكلية عضلات مخططة تخضع غالبًا للتحكم الإرادي."
        : "Skeletal muscles are striated and are generally under voluntary control.",
    },
  ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href={`/${locale}`}>PHYSIO ACADEMY</a>
            {" / "}
            <a href={`/${locale}/anatomical-sciences`}>
              {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
            </a>
            {" / "}
            {ar ? "الجهاز العضلي الهيكلي" : "MUSCULOSKELETAL SYSTEM"}
          </div>

          <div className="section-kicker" style={{ marginTop: 25 }}>
            {ar ? "الدرس الثاني · التشريح الوظيفي" : "LESSON 02 · FUNCTIONAL ANATOMY"}
          </div>

          <h1>
            {ar
              ? "التنظيم التشريحي للجهاز العضلي الهيكلي"
              : "Anatomical Organization of the Musculoskeletal System"}
          </h1>

          <p>
            {ar
              ? "دراسة تكامل العظام والمفاصل والعضلات والأوتار والأربطة في دعم الجسم وإنتاج الحركة والمحافظة على الثبات."
              : "Study how bones, joints, muscles, tendons, and ligaments work together to support the body, produce movement, and maintain stability."}
          </p>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">
          <div className="section-kicker">01 · {ar ? "مقدمة" : "INTRODUCTION"}</div>
          <h2>{ar ? "ما الجهاز العضلي الهيكلي؟" : "What Is the Musculoskeletal System?"}</h2>
          <p>
            {ar
              ? "الجهاز العضلي الهيكلي (Musculoskeletal System) هو منظومة مترابطة تتكون من العظام والعضلات والمفاصل والغضاريف والأوتار والأربطة والأنسجة الضامة. لا تعمل هذه المكونات بصورة منفصلة؛ بل تتكامل لتوفير الدعم والحماية والثبات وإنتاج الحركة."
              : "The musculoskeletal system is an integrated system consisting of bones, muscles, joints, cartilage, tendons, ligaments, and connective tissues. These components work together to provide support, protection, stability, and movement."}
          </p>
          <p>
            {ar
              ? "في العلاج الطبيعي، لا تُدرس هذه التراكيب بوصفها أجزاء منفصلة فقط، بل تُفهم ضمن سلسلة وظيفية تربط الجهاز العصبي بالعضلات والمفاصل والعظام، وتفسر كيفية تنفيذ المهام الحركية مثل المشي وصعود الدرج ورفع الذراع."
              : "In physiotherapy, these structures are not studied in isolation. They are understood as part of a functional chain involving the nervous system, muscles, joints, and bones, explaining tasks such as walking, stair climbing, and arm elevation."}
          </p>

          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Skeleton_and_muscles.png"
              alt="Human skeleton and muscular system anatomical illustration"
              style={{ width: "100%", maxHeight: 520, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)" }}>
              {ar
                ? "رسم تشريحي يوضح تكامل الجهازين الهيكلي والعضلي. المصدر: Wikimedia Commons، ملف Skeleton and muscles."
                : "Anatomical illustration showing the skeletal and muscular systems. Source: Wikimedia Commons, Skeleton and muscles."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/File:Skeleton_and_muscles.png" target="_blank" rel="noreferrer">Image source</a>
            </figcaption>
          </figure>

          <div className="section-kicker">02 · {ar ? "الأهداف التعليمية" : "LEARNING OBJECTIVES"}</div>
          <h2>{ar ? "بنهاية الدرس ستكون قادرًا على:" : "By the end of this lesson, you should be able to:"}</h2>
          <ul>
            {(ar
              ? [
                  "شرح الوظائف الرئيسية للجهاز العضلي الهيكلي.",
                  "التمييز بين الهيكل المحوري والهيكل الطرفي.",
                  "تصنيف العظام وفق أشكالها.",
                  "التعرف على أنواع المفاصل وخصائصها.",
                  "توضيح الاختلاف بين الأوتار والأربطة والغضاريف.",
                  "شرح دور العضلات في الحركة والثبات.",
                  "ربط المفاهيم التشريحية بالتطبيقات الحركية في العلاج الطبيعي.",
                ]
              : [
                  "Explain the major functions of the musculoskeletal system.",
                  "Differentiate the axial and appendicular skeleton.",
                  "Classify bones according to their shapes.",
                  "Identify joint types and their characteristics.",
                  "Distinguish tendons, ligaments, and cartilage.",
                  "Explain the role of muscles in movement and stability.",
                  "Relate anatomical concepts to movement in physiotherapy.",
                ]
            ).map((x) => <li key={x}>{x}</li>)}
          </ul>

          <div className="section-kicker">03 · {ar ? "المكونات والوظائف" : "COMPONENTS AND FUNCTIONS"}</div>
          <h2>{ar ? "المكونات الرئيسية للجهاز" : "Main Components"}</h2>
          {sectionsContent.map((item, i) => (
            <section key={item.title} style={{ margin: "22px 0", paddingBottom: 18, borderBottom: "1px solid var(--line)" }}>
              <h3 style={{ color: "var(--navy)" }}>{i + 1}. {item.title}</h3>
              <p>{item.text}</p>
            </section>
          ))}

          <div className="section-kicker">04 · {ar ? "تشريح المفصل" : "JOINT ANATOMY"}</div>
          <h2>{ar ? "المفصل الزلالي ومكوناته" : "The Synovial Joint and Its Structures"}</h2>
          <p>
            {ar
              ? "تُعد المفاصل الزلالية من أكثر أنواع المفاصل أهمية في الحركة الوظيفية. وتتميز بوجود تجويف مفصلي بين الأسطح العظمية، وتغطي الأسطح المتقابلة طبقة من الغضروف المفصلي الذي يقلل الاحتكاك ويساعد على توزيع الأحمال."
              : "Synovial joints are especially important for functional movement. They contain a joint cavity between articulating bones, and the opposing surfaces are covered by articular cartilage, which reduces friction and helps distribute loads."}
          </p>
          <figure style={{ margin: "25px 0", padding: 18, background: "#f4efe4", border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Synovial_Joint.png"
              alt="Anatomical diagram of a synovial joint"
              style={{ width: "100%", maxHeight: 430, objectFit: "contain" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
              {ar ? "رسم توضيحي لتركيب المفصل الزلالي." : "Illustration of synovial joint anatomy."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/File:Synovial_Joint.png" target="_blank" rel="noreferrer">BruceBlaus · CC BY-SA 4.0</a>
            </figcaption>
          </figure>
          <ul>
            {(ar
              ? [
                  "الغضروف المفصلي: يغطي الأسطح العظمية المتقابلة ويساعد على تقليل الاحتكاك.",
                  "المحفظة المفصلية: تحيط بالمفصل وتوفر الدعم البنيوي.",
                  "الغشاء الزلالي: يبطن السطح الداخلي للمحفظة ويساهم في إفراز السائل الزلالي.",
                  "السائل الزلالي: يساعد في تزييت المفصل وتغذية الغضروف المفصلي.",
                  "الأربطة: تعزز الثبات وتحد من الحركة المفرطة في اتجاهات معينة.",
                ]
              : [
                  "Articular cartilage: Covers opposing bone surfaces and helps reduce friction.",
                  "Joint capsule: Surrounds the joint and provides structural support.",
                  "Synovial membrane: Lines the inner capsule and produces synovial fluid.",
                  "Synovial fluid: Lubricates the joint and supports articular cartilage nutrition.",
                  "Ligaments: Reinforce stability and limit excessive movement in specific directions.",
                ]
            ).map((x) => <li key={x}>{x}</li>)}
          </ul>

          <h3>{ar ? "التصنيف البنيوي للمفاصل" : "Structural Classification of Joints"}</h3>
          <div style={{ display: "grid", gap: 12 }}>
            {jointTypes.map((joint) => (
              <div key={joint.name} style={{ padding: 18, border: "1px solid var(--line)", background: "#fff" }}>
                <h3 style={{ color: "var(--navy)", marginTop: 0 }}>{joint.name}</h3>
                <p>{joint.desc}</p>
                <strong style={{ color: "var(--gold)", fontSize: 12 }}>
                  {ar ? "مثال: " : "Example: "}{joint.example}
                </strong>
              </div>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>05 · {ar ? "العضلات والحركة" : "MUSCLES AND MOVEMENT"}</div>
          <h2>{ar ? "كيف تنتج العضلات الحركة؟" : "How Do Muscles Produce Movement?"}</h2>
          <p>
            {ar
              ? "عندما تنقبض العضلة الهيكلية، تولد قوة تنتقل عبر الوتر إلى العظم. وإذا أثرت القوة في عظم يعبر مفصلًا، فقد ينتج عنها دوران أو حركة للجزء المرتبط به. تعتمد النتيجة على اتجاه القوة وموقع ارتباط العضلة ومحور المفصل ووضع الطرف."
              : "When a skeletal muscle contracts, it generates force that is transmitted through a tendon to bone. If the force acts across a joint, it may produce rotation or movement of the attached segment. The outcome depends on force direction, muscle attachments, joint axis, and limb position."}
          </p>
          <h3>{ar ? "أدوار العضلات أثناء الحركة" : "Muscle Roles During Movement"}</h3>
          <ul>
            {(ar
              ? [
                  "المحرك الأساسي (Agonist): العضلة التي تنتج المساهمة الرئيسية في الحركة المحددة.",
                  "المضاد (Antagonist): العضلة التي تنتج فعلًا معاكسًا أو تتحكم في الحركة المقابلة.",
                  "المساعد (Synergist): يساهم في الحركة أو يقلل الحركات غير المرغوبة.",
                  "المثبت (Stabilizer): يساعد على تثبيت جزء من الجسم لتوفير قاعدة مستقرة للحركة.",
                ]
              : [
                  "Agonist: The muscle producing the primary contribution to a particular movement.",
                  "Antagonist: A muscle producing an opposing action or controlling the opposite movement.",
                  "Synergist: Assists the movement or reduces unwanted actions.",
                  "Stabilizer: Helps hold a body segment steady to provide a stable base for movement.",
                ]
            ).map((x) => <li key={x}>{x}</li>)}
          </ul>

          <div style={{ padding: 22, background: "#eae4d8", borderInlineStart: "4px solid var(--gold)", margin: "25px 0" }}>
            <strong>{ar ? "مثال حركي: ثني المرفق" : "Movement Example: Elbow Flexion"}</strong>
            <p>
              {ar
                ? "عند ثني المرفق، تساهم العضلة ذات الرأسين العضدية والعضلة العضدية في إنتاج العزم القابض. وتشارك العضلة ثلاثية الرؤوس العضدية في التحكم بالحركة بوصفها عضلة مضادة بحسب المهمة وسرعة الحركة والحمل."
                : "During elbow flexion, the biceps brachii and brachialis contribute to the flexion torque. The triceps brachii may act as an antagonist, helping control the movement depending on the task, speed, and load."}
            </p>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>06 · {ar ? "المصطلحات" : "TERMINOLOGY"}</div>
          <h2>{ar ? "قاموس المصطلحات الأساسية" : "Essential Terminology"}</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 420 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "white" }}>
                  <th style={{ padding: 12 }}>{ar ? "العربية" : "Arabic"}</th>
                  <th style={{ padding: 12 }}>{ar ? "English" : "English"}</th>
                  <th style={{ padding: 12 }}>{ar ? "التعريف" : "Definition"}</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((term, i) => (
                  <tr key={term[1]} style={{ background: i % 2 ? "#fbf8f1" : "white", borderBottom: "1px solid var(--line)" }}>
                    <td style={{ padding: 11 }}>{term[0]}</td>
                    <td style={{ padding: 11, fontFamily: "Arial" }}>{term[1]}</td>
                    <td style={{ padding: 11 }}>{term[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>07 · {ar ? "التطبيق السريري" : "CLINICAL APPLICATION"}</div>
          <h2>{ar ? "لماذا تهم هذه المعرفة في العلاج الطبيعي؟" : "Clinical Relevance to Physiotherapy"}</h2>
          <p>
            {ar
              ? "يساعد فهم العلاقة بين العظام والمفاصل والعضلات على تحليل الحركة وتفسير محدودية المدى الحركي، واختيار الفحص المناسب، وفهم العوامل الميكانيكية المؤثرة في الأداء. فعند تقييم صعود الدرج، مثلًا، يحتاج الأخصائي إلى فهم عمل مفصل الورك والركبة والكاحل، والعضلات المنتجة للحركة والمتحكمة فيها، إضافة إلى التوازن والتحكم العصبي."
              : "Understanding the relationship between bones, joints, and muscles supports movement analysis, interpretation of range-of-motion limitations, selection of appropriate assessments, and understanding mechanical factors affecting performance. During stair ascent, for example, the clinician considers the hip, knee, and ankle joints, the muscles producing and controlling movement, as well as balance and neuromotor control."}
          </p>

          <div className="section-kicker" style={{ marginTop: 38 }}>08 · {ar ? "الخلاصة" : "SUMMARY"}</div>
          <h2>{ar ? "تذكر هذه النقاط" : "Key Takeaways"}</h2>
          <ul>
            {(ar
              ? [
                  "الجهاز العضلي الهيكلي منظومة متكاملة وليس مجموعة تراكيب منفصلة.",
                  "العظام توفر الدعامة والحماية وتعمل كروافع للحركة.",
                  "المفاصل تربط العظام وتختلف في بنيتها ومدى حركتها.",
                  "الأوتار تربط العضلات بالعظام، بينما تربط الأربطة العظام ببعضها.",
                  "العضلات الهيكلية تولد القوة وتساهم في الحركة والثبات والتحكم.",
                  "الحركة الوظيفية تنتج من تفاعل الجهاز العضلي الهيكلي مع الجهاز العصبي.",
                ]
              : [
                  "The musculoskeletal system is an integrated system, not isolated structures.",
                  "Bones provide support and protection and act as levers.",
                  "Joints connect bones and differ in structure and mobility.",
                  "Tendons connect muscles to bones, while ligaments connect bones to bones.",
                  "Skeletal muscles generate force and contribute to movement, stability, and control.",
                  "Functional movement results from interaction between musculoskeletal and nervous systems.",
                ]
            ).map((x) => <li key={x}>{x}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>09 · {ar ? "اختبر معلوماتك" : "KNOWLEDGE CHECK"}</div>
          <h2>{ar ? "اختبار الدرس" : "Lesson Quiz"}</h2>
          <p>{ar ? "اختر الإجابة، ثم افتح التفسير للتحقق من فهمك." : "Review each question and reveal the explanation to check your understanding."}</p>
          {questions.map((question, i) => (
            <details key={question.q} style={{ padding: 17, margin: "12px 0", border: "1px solid var(--line)", background: "white" }}>
              <summary style={{ cursor: "pointer", color: "var(--navy)", fontWeight: 600 }}>
                {i + 1}. {question.q}
              </summary>
              <ol style={{ marginTop: 14 }}>
                {question.options.map((option) => <li key={option}>{option}</li>)}
              </ol>
              <details style={{ padding: 12, background: "#f4efe4" }}>
                <summary style={{ cursor: "pointer", color: "var(--gold)" }}>
                  {ar ? "إظهار الإجابة والتفسير" : "Show answer and explanation"}
                </summary>
                <p>
                  <strong>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}</strong>
                  {question.options[question.answer]}
                  <br />
                  {question.explanation}
                </p>
              </details>
            </details>
          ))}

          <div className="section-kicker" style={{ marginTop: 38 }}>10 · {ar ? "المراجع" : "REFERENCES"}</div>
          <h2>{ar ? "المصادر العلمية" : "Academic References"}</h2>
          <ol>
            <li>
              OpenStax, <em>Anatomy and Physiology 2e</em>, Chapter 6: The Functions of the Skeletal System.
              {" "}
              <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/6-1-the-functions-of-the-skeletal-system" target="_blank" rel="noreferrer">Read chapter</a>
            </li>
            <li>
              OpenStax, <em>Anatomy and Physiology 2e</em>, Chapter 9: Joints.
              {" "}
              <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/9-introduction" target="_blank" rel="noreferrer">Read chapter</a>
            </li>
            <li>
              OpenStax, <em>Anatomy and Physiology 2e</em>, Chapter 11: The Muscular System.
              {" "}
              <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction" target="_blank" rel="noreferrer">Read chapter</a>
            </li>
            <li>
              Moore, K. L., Dalley, A. F., & Agur, A. M. R. <em>Clinically Oriented Anatomy.</em>
            </li>
          </ol>

          <p style={{ fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            {ar
              ? "ملاحظة أكاديمية: هذا محتوى تعليمي تأسيسي، ويحتاج إلى مراجعة مختص أكاديمي قبل اعتماده رسميًا. لا يُعد بديلًا عن التقييم السريري أو الإرشاد الطبي."
              : "Academic note: This is foundational educational content and requires academic review before formal adoption. It is not a substitute for clinical assessment or medical advice."}
          </p>

          <Link href={`/${locale}/anatomical-sciences/topic-1`} className="button-primary" style={{ display: "inline-flex", marginTop: 20 }}>
            {ar ? "الدرس السابق: مقدمة علم التشريح" : "Previous Lesson: Introduction to Anatomy"}
          </Link>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "محاور الدرس" : "Lesson Topics"}</h3>
          <ol style={{ paddingInlineStart: 20, lineHeight: 2.2, fontSize: 12 }}>
            {(ar
              ? ["مقدمة", "الأهداف", "المكونات والوظائف", "المفاصل", "العضلات والحركة", "المصطلحات", "التطبيق السريري", "الخلاصة", "الاختبار", "المراجع"]
              : ["Introduction", "Objectives", "Components", "Joints", "Muscles and Movement", "Terminology", "Clinical Relevance", "Summary", "Quiz", "References"]
            ).map((x) => <li key={x}>{x}</li>)}
          </ol>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 18 }}>
            <h3>{ar ? "مفهوم أساسي" : "Key Concept"}</h3>
            <p>
              {ar
                ? "الوتر يربط العضلة بالعظم، أما الرباط فيربط العظم بالعظم."
                : "A tendon connects muscle to bone; a ligament connects bone to bone."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

  const objectives = ar
    ? [
        "تعريف علم التشريح وشرح علاقته بالعلوم الطبية والعلاج الطبيعي.",
        "تحديد مستويات التنظيم البنيوي في جسم الإنسان.",
        "وصف الوضع التشريحي القياسي وأهميته.",
        "التمييز بين المستويات التشريحية والمحاور الحركية.",
        "استخدام المصطلحات الاتجاهية لتحديد مواقع التراكيب.",
        "تطبيق المفاهيم التشريحية على أمثلة من الفحص والعلاج الطبيعي.",
      ]
    : [
        "Define anatomy and explain its relationship to medical sciences and physiotherapy.",
        "Identify the structural levels of the human body.",
        "Describe the standard anatomical position and its importance.",
        "Differentiate anatomical planes from movement axes.",
        "Use directional terms to describe anatomical locations.",
        "Apply anatomical concepts to physiotherapy assessment examples.",
      ];

  const levels = ar
    ? [
        ["المستوى الكيميائي", "الذرات والجزيئات التي تكوّن المادة الحية، مثل الماء والبروتينات والدهون."],
        ["المستوى الخلوي", "الخلايا هي الوحدات الأساسية للتركيب والوظيفة في الجسم."],
        ["المستوى النسيجي", "مجموعة خلايا متخصصة تتعاون لأداء وظيفة مشتركة."],
        ["مستوى الأعضاء", "تراكيب تتكون من عدة أنواع من الأنسجة تعمل معًا، مثل القلب والعضلات."],
        ["مستوى الأجهزة", "مجموعة من الأعضاء تؤدي وظائف مترابطة، مثل الجهاز العضلي الهيكلي."],
        ["مستوى الكائن الحي", "الجسم الإنساني كاملًا بوصفه وحدة متكاملة."],
      ]
    : [
        ["Chemical Level", "Atoms and molecules that form living matter, including water, proteins, and lipids."],
        ["Cellular Level", "Cells are the basic structural and functional units of the body."],
        ["Tissue Level", "Groups of specialized cells working together to perform a shared function."],
        ["Organ Level", "Structures made of different tissue types, such as the heart and muscles."],
        ["Organ System Level", "Groups of organs performing related functions, such as the musculoskeletal system."],
        ["Organism Level", "The complete human body functioning as an integrated whole."],
      ];

  const terms = ar
    ? [
        ["علوي", "Superior", "باتجاه الرأس أو الجزء الأعلى من الجسم."],
        ["سفلي", "Inferior", "باتجاه القدمين أو الجزء الأسفل من الجسم."],
        ["أمامي", "Anterior", "باتجاه السطح الأمامي للجسم."],
        ["خلفي", "Posterior", "باتجاه السطح الخلفي للجسم."],
        ["إنسي", "Medial", "أقرب إلى الخط الناصف للجسم."],
        ["وحشي", "Lateral", "أبعد عن الخط الناصف للجسم."],
        ["قريب", "Proximal", "أقرب إلى منشأ الطرف أو نقطة اتصاله بالجذع."],
        ["بعيد", "Distal", "أبعد عن منشأ الطرف أو نقطة اتصاله بالجذع."],
        ["سطحي", "Superficial", "أقرب إلى سطح الجسم."],
        ["عميق", "Deep", "أبعد عن سطح الجسم باتجاه الداخل."],
        ["مماثل الجانب", "Ipsilateral", "يقع في الجانب نفسه من الجسم."],
        ["مقابل الجانب", "Contralateral", "يقع في الجانب المقابل من الجسم."],
      ]
    : [
        ["Superior", "علوي", "Toward the head or upper part of the body."],
        ["Inferior", "سفلي", "Toward the feet or lower part of the body."],
        ["Anterior", "أمامي", "Toward the front surface of the body."],
        ["Posterior", "خلفي", "Toward the back surface of the body."],
        ["Medial", "إنسي", "Closer to the body's midline."],
        ["Lateral", "وحشي", "Farther from the body's midline."],
        ["Proximal", "قريب", "Closer to the origin or attachment of a limb."],
        ["Distal", "بعيد", "Farther from the origin or attachment of a limb."],
        ["Superficial", "سطحي", "Closer to the body surface."],
        ["Deep", "عميق", "Farther from the body surface."],
        ["Ipsilateral", "مماثل الجانب", "Located on the same side of the body."],
        ["Contralateral", "مقابل الجانب", "Located on the opposite side of the body."],
      ];

  const planes = ar
    ? [
        ["المستوى السهمي", "Sagittal Plane", "يقسم الجسم إلى جزء أيمن وجزء أيسر. وعندما يمر عبر الخط الناصف ويقسم الجسم إلى نصفين متساويين يسمى المستوى السهمي الناصف."],
        ["المستوى الجبهي", "Frontal / Coronal Plane", "يقسم الجسم إلى جزء أمامي وجزء خلفي."],
        ["المستوى المستعرض", "Transverse / Horizontal Plane", "يقسم الجسم إلى جزء علوي وجزء سفلي."],
        ["المستوى المائل", "Oblique Plane", "يمر بالجسم بزاوية مائلة لا تكون موازية للمستويات التشريحية الرئيسية."],
      ]
    : [
        ["Sagittal Plane", "المستوى السهمي", "Divides the body into right and left portions. The midsagittal plane passes through the midline, creating equal halves."],
        ["Frontal / Coronal Plane", "المستوى الجبهي", "Divides the body into anterior and posterior portions."],
        ["Transverse / Horizontal Plane", "المستوى المستعرض", "Divides the body into superior and inferior portions."],
        ["Oblique Plane", "المستوى المائل", "Passes through the body at an angle that is not parallel to the principal anatomical planes."],
      ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}`}>PHYSIO ACADEMY</Link>
            {" / "}
            <Link href={`/${locale}/anatomical-sciences`}>
              {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
            </Link>
            {" / "}
            {ar ? "المبادئ الأساسية" : "FOUNDATIONS"}
          </div>

          <div className="section-kicker" style={{ marginTop: 25 }}>
            {ar ? "الدرس الأول · أساسيات التشريح" : "LESSON 01 · ANATOMY FOUNDATIONS"}
          </div>

          <h1>
            {ar
              ? "مدخل إلى علم التشريح والمصطلحات التشريحية"
              : "Introduction to Anatomy & Anatomical Terminology"}
          </h1>

          <p>
            {ar
              ? "تعرّف على بنية جسم الإنسان، والوضع التشريحي القياسي، والمستويات والمصطلحات التي تشكل لغة التواصل العلمي في العلوم الصحية."
              : "Explore human body structure, the standard anatomical position, and the planes and terminology used in healthcare sciences."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 25, fontSize: 12 }}>
            <span>{ar ? "المستوى: جامعي تأسيسي" : "Level: Undergraduate Foundation"}</span>
            <span>{ar ? "المجال: العلوم التشريحية" : "Field: Anatomical Sciences"}</span>
            <span>{ar ? "اللغة: عربي / English" : "Language: English / Arabic"}</span>
          </div>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">

          <div className="section-kicker">
            {ar ? "01 · مقدمة الدرس" : "01 · LESSON INTRODUCTION"}
          </div>

          <h2>{ar ? "ما علم التشريح؟" : "What Is Anatomy?"}</h2>

          <p>
            {ar
              ? "علم التشريح (Anatomy) هو العلم الذي يدرس البنية والتركيب المادي لجسم الإنسان، بما يشمل الخلايا والأنسجة والأعضاء والأجهزة، ويبحث في أشكال التراكيب التشريحية ومواقعها وعلاقاتها المكانية بعضها ببعض."
              : "Anatomy is the scientific study of the structure of the human body. It examines cells, tissues, organs, and organ systems, including their forms, locations, and spatial relationships."}
          </p>

          <p>
            {ar
              ? "يُعد التشريح من العلوم الأساسية في التعليم الصحي؛ إذ لا يمكن فهم الوظيفة الطبيعية أو تفسير الخلل الوظيفي دون معرفة البنية التي تؤدي تلك الوظيفة. وفي العلاج الطبيعي، ترتبط المعرفة التشريحية بفهم الحركة، وتحديد التراكيب المسؤولة عنها، وتحليل الإصابات والقيود الحركية."
              : "Anatomy is a foundational healthcare science. Normal function and dysfunction cannot be fully understood without understanding the structures responsible for them. In physiotherapy, anatomical knowledge supports movement analysis, identification of involved structures, and interpretation of injuries and movement limitations."}
          </p>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "02 · الأهداف التعليمية" : "02 · LEARNING OBJECTIVES"}
          </div>

          <h2>{ar ? "ماذا ستتعلم؟" : "Learning Objectives"}</h2>

          <p>
            {ar
              ? "بنهاية هذا الدرس، يُتوقع أن تكون قادرًا على:"
              : "By the end of this lesson, you should be able to:"}
          </p>

          <ul>
            {objectives.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "03 · التنظيم البنيوي" : "03 · STRUCTURAL ORGANIZATION"}
          </div>

          <h2>{ar ? "مستويات التنظيم في جسم الإنسان" : "Levels of Organization"}</h2>

          <p>
            {ar
              ? "يتكون جسم الإنسان من مستويات بنيوية متدرجة ومترابطة. يبدأ التنظيم من مكونات كيميائية دقيقة، ثم تتحد هذه المكونات لتكوين الخلايا والأنسجة والأعضاء والأجهزة، وصولًا إلى الكائن الحي المتكامل."
              : "The human body is organized into interconnected structural levels. Chemical components form cells, which organize into tissues, organs, and organ systems, ultimately forming the complete organism."}
          </p>

          <div style={{ display: "grid", gap: 10, margin: "24px 0" }}>
            {levels.map(([name, description], index) => (
              <div
                key={name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "42px 1fr",
                  gap: 14,
                  padding: 17,
                  border: "1px solid var(--line)",
                  background: index % 2 === 0 ? "#fbf8f1" : "#fff",
                }}
              >
                <strong style={{ color: "var(--gold)", fontSize: 20 }}>
                  {index + 1}
                </strong>
                <div>
                  <strong style={{ color: "var(--navy)" }}>{name}</strong>
                  <p style={{ margin: "5px 0 0" }}>{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "04 · المرجع المكاني" : "04 · SPATIAL REFERENCE"}
          </div>

          <h2>{ar ? "الوضع التشريحي القياسي" : "Standard Anatomical Position"}</h2>

          <p>
            {ar
              ? "الوضع التشريحي القياسي (Anatomical Position) هو الوضع المرجعي المتفق عليه لوصف مواقع أجزاء الجسم وعلاقاتها. وتُستخدم المصطلحات التشريحية بناءً عليه حتى لو كان الشخص مستلقيًا أو جالسًا أو في وضع مختلف."
              : "The anatomical position is the standardized reference posture used to describe body locations and relationships. Anatomical terms are interpreted from this reference even when a person is lying down, sitting, or positioned differently."}
          </p>

          <p>{ar ? "يتضمن الوضع التشريحي القياسي ما يلي:" : "The standard anatomical position includes:"}</p>

          <ul>
            {(ar
              ? [
                  "الوقوف منتصبًا مع توجيه الرأس والعينين إلى الأمام.",
                  "الذراعان بجانب الجسم.",
                  "راحة اليدين متجهة إلى الأمام والإبهامان إلى الخارج.",
                  "القدمان متجهتان إلى الأمام.",
                ]
              : [
                  "Standing upright with the head and eyes facing forward.",
                  "Arms positioned at the sides.",
                  "Palms facing forward with thumbs pointing outward.",
                  "Feet directed forward.",
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <figure style={{ margin: "28px 0", background: "#f4efe4", padding: 18, border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Regions_of_Human_Body.jpg"
              alt="Anterior and posterior views of the human body in anatomical position"
              style={{ display: "block", width: "100%", maxHeight: 470, objectFit: "contain", margin: "auto" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)", marginTop: 12 }}>
              {ar
                ? "منظر أمامي وخلفي لجسم الإنسان في الوضع التشريحي القياسي، مع توضيح مناطق الجسم."
                : "Anterior and posterior views of the human body in anatomical position, showing body regions."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/File:Regions_of_Human_Body.jpg" target="_blank" rel="noreferrer" style={{ color: "var(--gold)" }}>
                {ar ? "مصدر الصورة وترخيصها" : "Image source and license"}
              </a>
            </figcaption>
          </figure>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "05 · المستويات التشريحية" : "05 · ANATOMICAL PLANES"}
          </div>

          <h2>{ar ? "المستويات التشريحية" : "Anatomical Planes"}</h2>

          <p>
            {ar
              ? "المستوى التشريحي هو سطح تخيلي يُستخدم لتقسيم الجسم أو أحد أعضائه إلى أجزاء. وله أهمية في دراسة التشريح، ووصف الحركة، وقراءة الصور الطبية مثل التصوير المقطعي والرنين المغناطيسي."
              : "An anatomical plane is an imaginary surface used to divide the body or an organ into portions. Planes are important in anatomy, movement description, and interpretation of medical images such as CT and MRI scans."}
          </p>

          <figure style={{ margin: "25px 0", background: "#f4efe4", padding: 18, border: "1px solid var(--line)" }}>
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Human_anatomy_planes,_labeled.jpg"
              alt="Labeled sagittal, frontal, and transverse anatomical planes"
              style={{ display: "block", width: "100%", maxHeight: 440, objectFit: "contain", margin: "auto" }}
              loading="lazy"
            />
            <figcaption style={{ fontSize: 12, lineHeight: 1.8, color: "var(--muted)", marginTop: 12 }}>
              {ar
                ? "رسم توضيحي للمستويات السهمية والجبهيّة والمستعرضة."
                : "Illustration of sagittal, frontal, and transverse anatomical planes."}
              {" "}
              <a href="https://commons.wikimedia.org/wiki/File:Human_anatomy_planes,_labeled.jpg" target="_blank" rel="noreferrer" style={{ color: "var(--gold)" }}>
                {ar ? "المصدر والترخيص CC BY-SA 4.0" : "Source and CC BY-SA 4.0 license"}
              </a>
            </figcaption>
          </figure>

          <div style={{ display: "grid", gap: 13 }}>
            {planes.map(([name, english, description], index) => (
              <div key={english} style={{ border: "1px solid var(--line)", padding: 19 }}>
                <div style={{ color: "var(--gold)", fontSize: 11, marginBottom: 8 }}>
                  {ar ? `المستوى ${index + 1}` : `PLANE ${index + 1}`}
                </div>
                <h3 style={{ color: "var(--navy)", margin: "0 0 8px", fontSize: 19 }}>
                  {name}
                </h3>
                <strong style={{ font: "12px Arial", color: "var(--muted)" }}>
                  {english}
                </strong>
                <p style={{ marginBottom: 0 }}>{description}</p>
              </div>
            ))}
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "06 · المحاور الحركية" : "06 · MOVEMENT AXES"}
          </div>

          <h2>{ar ? "المحاور التشريحية والحركة" : "Anatomical Axes and Movement"}</h2>

          <p>
            {ar
              ? "المحور خط تخيلي تدور حوله الحركة. ويجب التمييز بين المستوى الذي تحدث فيه الحركة والمحور الذي تدور حوله؛ فهما مفهومان مرتبطان لكنهما ليسا الشيء نفسه."
              : "An axis is an imaginary line around which movement occurs. It is important to distinguish the plane in which movement occurs from the axis around which it rotates; they are related but different concepts."}
          </p>

          <ul>
            {(ar
              ? [
                  "المحور العرضي أو الإنسي الوحشي: يمتد من جانب إلى آخر، وترتبط به حركات الثني والمد في المستوى السهمي.",
                  "المحور الأمامي الخلفي: يمتد من الأمام إلى الخلف، وترتبط به حركات التبعيد والتقريب في المستوى الجبهي.",
                  "المحور الطولي أو الرأسي: يمتد من الأعلى إلى الأسفل، وترتبط به حركات الدوران في المستوى المستعرض.",
                ]
              : [
                  "Mediolateral axis: Runs from side to side; associated with flexion and extension in the sagittal plane.",
                  "Anteroposterior axis: Runs from front to back; associated with abduction and adduction in the frontal plane.",
                  "Longitudinal or vertical axis: Runs from superior to inferior; associated with rotation in the transverse plane.",
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "07 · اللغة التشريحية" : "07 · ANATOMICAL LANGUAGE"}
          </div>

          <h2>{ar ? "المصطلحات التشريحية الاتجاهية" : "Directional Anatomical Terms"}</h2>

          <p>
            {ar
              ? "تصف المصطلحات الاتجاهية موقع تركيب تشريحي بالنسبة إلى تركيب آخر، وتُستخدم بدقة لتجنب الغموض في الوصف الطبي والتواصل بين أعضاء الفريق الصحي."
              : "Directional terms describe the location of one anatomical structure relative to another. They provide precision and reduce ambiguity in clinical descriptions and healthcare communication."}
          </p>

          <div style={{ overflowX: "auto", margin: "20px 0" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 430, fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--navy)", color: "white", textAlign: ar ? "right" : "left" }}>
                  <th style={{ padding: 12 }}>{ar ? "المصطلح العربي" : "Arabic Term"}</th>
                  <th style={{ padding: 12 }}>{ar ? "المصطلح الإنجليزي" : "English Term"}</th>
                  <th style={{ padding: 12 }}>{ar ? "المعنى" : "Meaning"}</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((term, index) => (
                  <tr key={term[1]} style={{ background: index % 2 ? "#fbf8f1" : "white", borderBottom: "1px solid var(--line)" }}>
                    <td style={{ padding: 12 }}>{ar ? term[0] : term[1]}</td>
                    <td style={{ padding: 12, fontFamily: "Arial" }}>{ar ? term[1] : term[0]}</td>
                    <td style={{ padding: 12 }}>{term[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "08 · التطبيق السريري" : "08 · CLINICAL APPLICATION"}
          </div>

          <h2>{ar ? "أهمية التشريح في العلاج الطبيعي" : "Why Anatomy Matters in Physiotherapy"}</h2>

          <p>
            {ar
              ? "تساعد المعرفة التشريحية أخصائي العلاج الطبيعي على تفسير نتائج الفحص وربط الأعراض بالتراكيب المحتمل ارتباطها بها. فعند تقييم حركة مفصل الكتف، مثلًا، لا يكفي وصف مدى الحركة فقط؛ بل ينبغي فهم العلاقة بين العظام والمفصل والمحفظة والأربطة والعضلات والأعصاب المشاركة في الحركة."
              : "Anatomical knowledge helps physiotherapists interpret examination findings and relate symptoms to potentially involved structures. For example, assessing shoulder movement requires more than describing range of motion; it requires understanding the relationship between bones, the joint, capsule, ligaments, muscles, and nerves involved in movement."}
          </p>

          <div style={{ padding: 22, background: "#eae4d8", margin: "22px 0", borderInlineStart: "4px solid var(--gold)" }}>
            <strong style={{ color: "var(--navy)" }}>
              {ar ? "مثال تطبيقي" : "Clinical Example"}
            </strong>
            <p style={{ marginBottom: 0 }}>
              {ar
                ? "عند وصف ألم في الجزء الوحشي من الكتف، يساعد استخدام المصطلح الاتجاهي (Lateral) على تحديد المنطقة بدقة. ثم تُستكمل عملية التقييم بالفحص السريري المناسب، دون افتراض أن موضع الألم وحده يحدد النسيج المصاب."
                : "When describing pain over the lateral shoulder, the directional term 'lateral' identifies the region precisely. Further clinical assessment is still required; pain location alone does not establish which tissue is involved."}
            </p>
          </div>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "09 · خلاصة الدرس" : "09 · LESSON SUMMARY"}
          </div>

          <h2>{ar ? "أهم النقاط" : "Key Takeaways"}</h2>

          <ul>
            {(ar
              ? [
                  "علم التشريح يدرس بنية جسم الإنسان وعلاقات أجزائه.",
                  "يتدرج تنظيم الجسم من المستوى الكيميائي إلى الكائن الحي.",
                  "الوضع التشريحي القياسي هو المرجع الأساسي لوصف المواقع.",
                  "المستويات التشريحية تقسم الجسم إلى أجزاء مرجعية.",
                  "المحاور تصف الخطوط التي تدور حولها الحركات.",
                  "المصطلحات الاتجاهية ضرورية للتواصل والفحص السريري.",
                ]
              : [
                  "Anatomy studies human body structure and relationships.",
                  "Body organization progresses from the chemical level to the organism.",
                  "The anatomical position is the reference for describing locations.",
                  "Anatomical planes divide the body into reference portions.",
                  "Axes describe the lines around which movements occur.",
                  "Directional terms are essential for clinical communication and examination.",
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "10 · اختبر فهمك" : "10 · TEST YOUR KNOWLEDGE"}
          </div>

          <h2>{ar ? "اختبار قصير" : "Knowledge Check"}</h2>

          {[
            {
              q: ar ? "أي مستوى يتكون من عدة أنواع من الأنسجة تعمل معًا؟" : "Which level consists of different tissue types working together?",
              a: ar ? ["المستوى الخلوي", "مستوى الأعضاء", "المستوى الكيميائي", "مستوى الأجهزة"] : ["Cellular level", "Organ level", "Chemical level", "Organ system level"],
              correct: 1,
              why: ar ? "العضو يتكون من عدة أنواع من الأنسجة تعمل معًا لأداء وظيفة محددة." : "An organ consists of different tissue types working together to perform a specific function.",
            },
            {
              q: ar ? "أي مستوى تشريحي يقسم الجسم إلى جزء أمامي وجزء خلفي؟" : "Which anatomical plane divides the body into anterior and posterior portions?",
              a: ar ? ["السهمي", "المستعرض", "الجبهي", "المائل"] : ["Sagittal", "Transverse", "Frontal", "Oblique"],
              correct: 2,
              why: ar ? "المستوى الجبهي أو الإكليلي يقسم الجسم إلى جزء أمامي وآخر خلفي." : "The frontal or coronal plane divides the body into anterior and posterior portions.",
            },
            {
              q: ar ? "مصطلح Distal يعني:" : "The term Distal means:",
              a: ar ? ["أقرب إلى الجذع", "أبعد عن منشأ الطرف", "أقرب إلى الخط الناصف", "باتجاه الرأس"] : ["Closer to the trunk", "Farther from the limb's origin", "Closer to the midline", "Toward the head"],
              correct: 1,
              why: ar ? "يصف مصطلح بعيد (Distal) موقعًا أبعد عن منشأ الطرف أو نقطة اتصاله بالجذع." : "Distal describes a location farther from the origin or attachment of a limb.",
            },
            {
              q: ar ? "في الوضع التشريحي القياسي، تكون راحة اليدين:" : "In the standard anatomical position, the palms face:",
              a: ar ? ["إلى الخلف", "إلى الداخل", "إلى الأمام", "إلى الأسفل"] : ["Backward", "Inward", "Forward", "Downward"],
              correct: 2,
              why: ar ? "تكون راحة اليدين متجهة إلى الأمام في الوضع التشريحي القياسي." : "The palms face forward in the standard anatomical position.",
            },
          ].map((question, index) => (
            <details key={index} style={{ border: "1px solid var(--line)", padding: 17, margin: "12px 0", background: "white" }}>
              <summary style={{ color: "var(--navy)", cursor: "pointer", fontWeight: 600 }}>
                {index + 1}. {question.q}
              </summary>
              <ol style={{ marginTop: 15 }}>
                {question.a.map((answer) => <li key={answer}>{answer}</li>)}
              </ol>
              <details style={{ padding: 12, background: "#f4efe4" }}>
                <summary style={{ cursor: "pointer", color: "var(--gold)" }}>
                  {ar ? "إظهار الإجابة والتفسير" : "Reveal answer and explanation"}
                </summary>
                <p style={{ marginBottom: 0 }}>
                  <strong>{ar ? "الإجابة الصحيحة: " : "Correct answer: "}</strong>
                  {question.a[question.correct]}
                  <br />
                  {question.why}
                </p>
              </details>
            </details>
          ))}

          <div className="section-kicker" style={{ marginTop: 38 }}>
            {ar ? "11 · المراجع" : "11 · REFERENCES"}
          </div>

          <h2>{ar ? "المراجع العلمية" : "Academic References"}</h2>

          <ol>
            <li>
              OpenStax. <em>Anatomy and Physiology</em>, Section 1.6: Anatomical Terminology.
              {" "}
              <a href="https://openstax.org/books/anatomy-and-physiology/pages/1-6-anatomical-terminology" target="_blank" rel="noreferrer" style={{ color: "var(--gold)" }}>Open reference</a>
            </li>
            <li>
              Moore, K. L., Dalley, A. F., & Agur, A. M. R. <em>Clinically Oriented Anatomy.</em>
            </li>
            <li>
              Drake, R. L., Vogl, W., & Mitchell, A. W. M. <em>Gray's Anatomy for Students.</em>
            </li>
          </ol>

          <p style={{ fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 18 }}>
            {ar
              ? "ملاحظة أكاديمية: هذا المحتوى تعليمي تأسيسي، ويحتاج إلى مراجعة واعتماد مختص أكاديمي قبل استخدامه بوصفه مادة تعليمية رسمية."
              : "Academic note: This is foundational educational content and requires review by a qualified academic before being used as officially approved teaching material."}
          </p>

          <div style={{ marginTop: 30, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
            <Link href={`/${locale}/anatomical-sciences`} className="button-primary">
              {ar ? "العودة إلى العلوم التشريحية" : "Back to Anatomical Sciences"}
            </Link>
          </div>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "محتويات الدرس" : "Lesson Contents"}</h3>
          <ol style={{ paddingInlineStart: 20, lineHeight: 2.3, fontSize: 12 }}>
            {(ar
              ? ["مقدمة", "الأهداف التعليمية", "مستويات التنظيم", "الوضع التشريحي", "المستويات التشريحية", "المحاور الحركية", "المصطلحات الاتجاهية", "التطبيق السريري", "الخلاصة", "الاختبار", "المراجع"]
              : ["Introduction", "Objectives", "Organization", "Anatomical Position", "Planes", "Axes", "Directional Terms", "Clinical Application", "Summary", "Quiz", "References"]
            ).map((item) => <li key={item}>{item}</li>)}
          </ol>

          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18, marginTop: 18 }}>
            <h3>{ar ? "تذكّر" : "Remember"}</h3>
            <p>
              {ar
                ? "تُفسّر المصطلحات الاتجاهية دائمًا بالرجوع إلى الوضع التشريحي القياسي."
                : "Directional terms are always interpreted using the standard anatomical position."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
