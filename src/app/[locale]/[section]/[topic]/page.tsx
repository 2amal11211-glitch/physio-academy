

import Link from "next/link";
import { notFound } from "next/navigation";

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
  section !== "anatomical-sciences" ||
  !["topic-1", "topic-2", "topic-3"].includes(topic)
) {
  notFound();
}  
  
  const ar = locale === "ar";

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
