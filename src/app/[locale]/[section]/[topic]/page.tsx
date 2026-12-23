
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
    topic !== "topic-1"
  ) {
    notFound();
  }

  const ar = locale === "ar";

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            PHYSIO ACADEMY / {ar ? "العلوم التشريحية" : "ANATOMICAL SCIENCES"}
          </div>
          <h1>
            {ar ? "مدخل إلى علم التشريح" : "Introduction to Anatomy"}
          </h1>
          <p>
            {ar
              ? "دراسة بنية جسم الإنسان وعلاقته بالوظيفة والحركة والتأهيل."
              : "Study of human body structure and its relationship to function, movement, and rehabilitation."}
          </p>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">

          <div className="section-kicker">
            {ar ? "المادة العلمية" : "ACADEMIC LESSON"}
          </div>

          <h2>{ar ? "1. تعريف علم التشريح" : "1. Definition of Anatomy"}</h2>

          <p>
            {ar
              ? "علم التشريح (Anatomy) هو أحد العلوم الطبية الأساسية التي تدرس تركيب جسم الإنسان، بما يشمل الأعضاء والأنسجة والعظام والعضلات والمفاصل والأعصاب والأوعية الدموية. يهتم هذا العلم بتحديد شكل الأجزاء ومواقعها وعلاقاتها التشريحية بعضها ببعض."
              : "Anatomy is a fundamental medical science concerned with the structure of the human body, including organs, tissues, bones, muscles, joints, nerves, and blood vessels. It examines the shape, location, and anatomical relationships of body structures."}
          </p>

          <p>
            {ar
              ? "يمثل علم التشريح أساسًا مهمًا لممارسة العلاج الطبيعي؛ إذ يحتاج أخصائي العلاج الطبيعي إلى معرفة دقيقة بمواقع العضلات ومناشئها ومرتكزاتها، واتجاهات المفاصل، ومسارات الأعصاب، لفهم الحركة وتقييم الاضطرابات الوظيفية."
              : "Anatomy is essential to physiotherapy practice. Physiotherapists need to understand muscle origins and insertions, joint structures, and nerve pathways to interpret movement and assess functional impairments."}
          </p>

          <h2>{ar ? "2. الأهداف التعليمية" : "2. Learning Objectives"}</h2>

          <p>
            {ar
              ? "بنهاية هذا الدرس، يُتوقع أن يكون الطالب قادرًا على:"
              : "By the end of this lesson, students should be able to:"}
          </p>

          <ul>
            {(ar
              ? [
                  "تعريف علم التشريح وشرح أهميته في العلوم الصحية.",
                  "تمييز مستويات التنظيم البنيوي لجسم الإنسان.",
                  "تحديد الوضع التشريحي القياسي.",
                  "شرح المستويات والمحاور التشريحية.",
                  "استخدام المصطلحات الاتجاهية بصورة صحيحة.",
                  "ربط المعرفة التشريحية بالتطبيقات الأساسية للعلاج الطبيعي."
                ]
              : [
                  "Define anatomy and explain its importance in healthcare.",
                  "Identify the levels of structural organization.",
                  "Describe the standard anatomical position.",
                  "Explain anatomical planes and axes.",
                  "Use directional anatomical terminology correctly.",
                  "Relate anatomical knowledge to basic physiotherapy applications."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h2>{ar ? "3. مستويات التنظيم في جسم الإنسان" : "3. Levels of Organization"}</h2>

          <p>
            {ar
              ? "يتكون جسم الإنسان من مستويات بنيوية متدرجة، يبدأ أصغرها بالمستوى الكيميائي، ثم الخلوي، فالنسيجي، ثم الأعضاء، والأجهزة، وصولًا إلى الكائن الحي المتكامل."
              : "The human body consists of hierarchical structural levels, beginning with the chemical level, followed by cells, tissues, organs, organ systems, and finally the complete organism."}
          </p>

          <ol>
            {(ar
              ? [
                  ["المستوى الكيميائي", "يشمل الذرات والجزيئات التي تكوّن المادة الحية."],
                  ["المستوى الخلوي", "الخلية هي الوحدة الأساسية للتركيب والوظيفة."],
                  ["المستوى النسيجي", "مجموعة من الخلايا المتشابهة والمتخصصة تؤدي وظيفة معينة."],
                  ["مستوى الأعضاء", "يتكون العضو من عدة أنواع من الأنسجة تعمل معًا."],
                  ["مستوى الأجهزة", "مجموعة أعضاء تتعاون لأداء وظائف مترابطة."],
                  ["مستوى الكائن الحي", "الجسم الإنساني بوصفه وحدة متكاملة."]
                ]
              : [
                  ["Chemical Level", "Atoms and molecules that form living matter."],
                  ["Cellular Level", "The cell is the basic structural and functional unit."],
                  ["Tissue Level", "Groups of specialized cells performing related functions."],
                  ["Organ Level", "Different tissues working together as an organ."],
                  ["Organ System Level", "Organs cooperating to perform related functions."],
                  ["Organism Level", "The complete human body as an integrated unit."]
                ]
            ).map(([heading, description]) => (
              <li key={heading}>
                <strong>{heading}:</strong> {description}
              </li>
            ))}
          </ol>

          <h2>{ar ? "4. الوضع التشريحي القياسي" : "4. Standard Anatomical Position"}</h2>

          <p>
            {ar
              ? "الوضع التشريحي القياسي هو الوضع المرجعي المستخدم لوصف مواقع أجزاء الجسم وعلاقاتها المكانية. يقف الشخص منتصبًا، ويكون الرأس والعينان متجهين إلى الأمام، والذراعان بجانب الجسم، وراحَتا اليدين متجهتين إلى الأمام، والقدمان متجهتين إلى الأمام."
              : "The standard anatomical position is the reference posture used to describe body locations and spatial relationships. The person stands upright, faces forward, keeps the arms at the sides, turns the palms forward, and points the feet forward."}
          </p>

          <h2>{ar ? "5. المستويات التشريحية" : "5. Anatomical Planes"}</h2>

          <p>
            {ar
              ? "تُستخدم المستويات التشريحية لتقسيم الجسم بصورة مرجعية، كما تساعد على وصف اتجاهات الحركة وتحليلها."
              : "Anatomical planes provide reference divisions of the body and help describe and analyze movement."}
          </p>

          <ul>
            <li>
              <strong>{ar ? "المستوى السهمي (Sagittal Plane):" : "Sagittal Plane:"}</strong>{" "}
              {ar
                ? "يقسم الجسم إلى أجزاء يمنى ويسرى. ويُسمى المستوى الناصف عندما يقسمه إلى نصفين متساويين."
                : "Divides the body into right and left portions. The midsagittal plane creates equal halves."}
            </li>
            <li>
              <strong>{ar ? "المستوى الجبهي (Frontal Plane):" : "Frontal Plane:"}</strong>{" "}
              {ar
                ? "يقسم الجسم إلى جزأين أمامي وخلفي."
                : "Divides the body into anterior and posterior portions."}
            </li>
            <li>
              <strong>{ar ? "المستوى المستعرض (Transverse Plane):" : "Transverse Plane:"}</strong>{" "}
              {ar
                ? "يقسم الجسم إلى جزأين علوي وسفلي."
                : "Divides the body into superior and inferior portions."}
            </li>
          </ul>

          <h2>{ar ? "6. المصطلحات التشريحية الاتجاهية" : "6. Directional Anatomical Terms"}</h2>

          <p>
            {ar
              ? "تُستخدم المصطلحات الاتجاهية لوصف موقع تركيب تشريحي بالنسبة إلى تركيب آخر، وتُفسر وفق الوضع التشريحي القياسي."
              : "Directional terms describe the position of one anatomical structure relative to another and are interpreted using the standard anatomical position."}
          </p>

          <ul>
            {(ar
              ? [
                  ["علوي (Superior)", "باتجاه الرأس أو أعلى الجسم."],
                  ["سفلي (Inferior)", "باتجاه القدمين أو أسفل الجسم."],
                  ["أمامي (Anterior)", "باتجاه السطح الأمامي للجسم."],
                  ["خلفي (Posterior)", "باتجاه السطح الخلفي للجسم."],
                  ["إنسي (Medial)", "أقرب إلى الخط الناصف للجسم."],
                  ["وحشي (Lateral)", "أبعد عن الخط الناصف للجسم."],
                  ["قريب (Proximal)", "أقرب إلى منشأ الطرف أو نقطة اتصاله بالجذع."],
                  ["بعيد (Distal)", "أبعد عن منشأ الطرف أو نقطة اتصاله بالجذع."]
                ]
              : [
                  ["Superior", "Toward the head or upper part of the body."],
                  ["Inferior", "Toward the feet or lower part of the body."],
                  ["Anterior", "Toward the front of the body."],
                  ["Posterior", "Toward the back of the body."],
                  ["Medial", "Closer to the body's midline."],
                  ["Lateral", "Farther from the body's midline."],
                  ["Proximal", "Closer to the origin or attachment of a limb."],
                  ["Distal", "Farther from the origin or attachment of a limb."]
                ]
            ).map(([term, explanation]) => (
              <li key={term}>
                <strong>{term}:</strong> {explanation}
              </li>
            ))}
          </ul>

          <h2>{ar ? "7. الأهمية السريرية في العلاج الطبيعي" : "7. Clinical Relevance in Physiotherapy"}</h2>

          <p>
            {ar
              ? "تساعد المعرفة التشريحية أخصائي العلاج الطبيعي على فهم العلاقة بين تركيب الجسم ووظيفته. فعند تقييم حركة مفصل الكتف، مثلًا، يحتاج الأخصائي إلى فهم تركيب المفصل والعظام والعضلات المحيطة به، إضافة إلى الأعصاب التي تسهم في التحكم الحركي."
              : "Anatomical knowledge helps physiotherapists understand the relationship between body structure and function. For example, assessing shoulder movement requires knowledge of the joint, surrounding bones and muscles, and the nerves involved in motor control."}
          </p>

          <p>
            {ar
              ? "كما تساعد المصطلحات التشريحية الدقيقة على توثيق نتائج الفحص والتواصل العلمي بين أعضاء الفريق الصحي."
              : "Accurate anatomical terminology also supports examination documentation and scientific communication among healthcare professionals."}
          </p>

          <h2>{ar ? "8. ملخص الدرس" : "8. Lesson Summary"}</h2>

          <ul>
            {(ar
              ? [
                  "علم التشريح يدرس بنية جسم الإنسان والعلاقات بين أجزائه.",
                  "يمثل أساسًا لفهم الحركة والتقييم في العلاج الطبيعي.",
                  "يتدرج تنظيم الجسم من الخلايا إلى الأنسجة والأعضاء والأجهزة.",
                  "الوضع التشريحي القياسي هو المرجع لوصف المواقع.",
                  "تساعد المستويات والمصطلحات الاتجاهية على وصف البنية والحركة بدقة."
                ]
              : [
                  "Anatomy studies human body structure and relationships.",
                  "It is fundamental to movement science and physiotherapy assessment.",
                  "Body organization progresses from cells to tissues, organs, and systems.",
                  "The anatomical position is the reference for describing locations.",
                  "Anatomical planes and directional terms support accurate descriptions."
                ]
            ).map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h2>{ar ? "9. اختبار قصير" : "9. Knowledge Check"}</h2>

          <p>
            {ar
              ? "أي مستوى تشريحي يتكون من مجموعة من الأنسجة تعمل معًا لأداء وظيفة محددة؟"
              : "Which level of organization consists of different tissues working together to perform a specific function?"}
          </p>

          <ol>
            {(ar
              ? ["المستوى الخلوي", "مستوى الأعضاء", "المستوى الكيميائي", "مستوى الأجهزة"]
              : ["Cellular level", "Organ level", "Chemical level", "Organ system level"]
            ).map((answer) => <li key={answer}>{answer}</li>)}
          </ol>

          <details>
            <summary>
              {ar ? "إظهار الإجابة والتفسير" : "Show answer and explanation"}
            </summary>
            <p>
              {ar
                ? "الإجابة الصحيحة: مستوى الأعضاء. فالعضو يتكون من أنواع مختلفة من الأنسجة تعمل معًا لأداء وظيفة معينة."
                : "Correct answer: Organ level. An organ consists of different tissue types working together to perform a specific function."}
            </p>
          </details>

          <h2>{ar ? "10. المراجع العلمية المقترحة" : "10. Suggested Academic References"}</h2>

          <ul>
            <li>
              Moore, Dalley & Agur. Clinically Oriented Anatomy.
            </li>
            <li>
              Drake, Vogl & Mitchell. Gray's Anatomy for Students.
            </li>
            <li>
              OpenStax. Anatomy and Physiology.
            </li>
          </ul>

          <p>
            <strong>
              {ar ? "ملاحظة أكاديمية:" : "Academic note:"}
            </strong>{" "}
            {ar
              ? "هذا درس تأسيسي تعليمي، ويجب مراجعته واعتماده من مختص أكاديمي قبل نشره بوصفه مادة معتمدة."
              : "This is an introductory educational lesson and requires academic review before publication as approved material."}
          </p>

        </article>
      </div>
    </main>
  );
}
