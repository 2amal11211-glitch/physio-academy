from pathlib import Path

PAGE = Path("src/app/[locale]/[section]/[topic]/page.tsx")
COMPONENT = Path("src/components/physiology-lesson.tsx")

TSX = r'''import Link from "next/link";

type T = { ar: string; en: string };

const objectives: T[] = [
  { ar: "وصف تركيب غشاء الخلية ووظيفة العضيات الرئيسية.", en: "Describe the cell membrane and the main organelles." },
  { ar: "التمييز بين النقل السلبي والنقل النشط.", en: "Differentiate passive from active transport." },
  { ar: "شرح نشأة جهد الغشاء أثناء الراحة.", en: "Explain the origin of the resting membrane potential." },
  { ar: "وصف مكونات حلقة التغذية الراجعة.", en: "Describe the components of a feedback loop." },
];

const parts: { title: T; body: T }[] = [
  {
    title: { ar: "غشاء الخلية", en: "The Cell Membrane" },
    body: { ar: "طبقة مزدوجة من الدهون الفسفورية تتخللها بروتينات وكوليسترول. وهو منفذ انتقائي: تعبره الغازات والجزيئات الصغيرة الذائبة في الدهون بسهولة، بينما تحتاج الأيونات والجلوكوز إلى بروتينات ناقلة أو قنوات.", en: "A phospholipid bilayer containing proteins and cholesterol. It is selectively permeable: gases and small lipid-soluble molecules cross easily, while ions and glucose need channels or transporters." },
  },
  {
    title: { ar: "العضيات الرئيسية", en: "Main Organelles" },
    body: { ar: "تحوي النواة المادة الوراثية، وتنتج الميتوكوندريا معظم جزيئات ATP، وتشارك الريبوسومات في بناء البروتين، ويخزن الجسيم الشبكي العضلي الكالسيوم في الخلايا العضلية.", en: "The nucleus holds genetic material, mitochondria produce most ATP, ribosomes build proteins, and the sarcoplasmic reticulum stores calcium in muscle cells." },
  },
  {
    title: { ar: "النقل عبر الغشاء", en: "Membrane Transport" },
    body: { ar: "النقل السلبي (الانتشار، والانتشار المسهل، والأسموزية) يتبع التدرج ولا يستهلك طاقة مباشرة. أما النقل النشط فيحرك المواد عكس تدرجها باستخدام الطاقة، ومثاله مضخة الصوديوم والبوتاسيوم التي تخرج 3 أيونات صوديوم وتدخل أيونَي بوتاسيوم مقابل كل جزيء ATP.", en: "Passive transport (diffusion, facilitated diffusion, osmosis) follows gradients without direct energy use. Active transport moves substances against their gradient using energy. The sodium-potassium pump moves 3 sodium ions out and 2 potassium ions in per ATP." },
  },
  {
    title: { ar: "جهد الغشاء أثناء الراحة", en: "Resting Membrane Potential" },
    body: { ar: "داخل الخلية سالب مقارنة بخارجها، ويبلغ نحو −70 ملي فولت في كثير من العصبونات ونحو −90 ملي فولت في العضلات الهيكلية. ينشأ أساسًا من نفاذية الغشاء للبوتاسيوم وتدرجات الأيونات التي تحافظ عليها المضخة.", en: "The inside of the cell is negative relative to the outside: about −70 mV in many neurons and −90 mV in skeletal muscle. It arises mainly from potassium permeability and ion gradients maintained by the pump." },
  },
  {
    title: { ar: "الاتزان الداخلي وحلقة التحكم", en: "Homeostasis and Control Loops" },
    body: { ar: "تتكون حلقة التحكم من مستقبِل يرصد التغير، ومركز تحكم يقارنه بالقيمة المرجعية، ومنفذ يعدّله. مثال: عند ارتفاع حرارة الجسم تتوسع أوعية الجلد ويزداد التعرق.", en: "A control loop has a receptor that detects change, a control center that compares it with a set point, and an effector that corrects it. When body temperature rises, skin vessels dilate and sweating increases." },
  },
  {
    title: { ar: "الأهمية في العلاج الطبيعي", en: "Relevance to Physiotherapy" },
    body: { ar: "يرفع التمرين استهلاك ATP وإنتاج الحرارة، فيستجيب الجسم بزيادة التهوية وتدفق الدم والتعرق. وفهم ذلك يساعد على مراقبة المريض أثناء التأهيل ومعرفة متى تستدعي استجابته إيقاف التمرين وتقييمه.", en: "Exercise raises ATP demand and heat production, so ventilation, blood flow, and sweating increase. This supports patient monitoring and recognizing responses that call for stopping and reassessing." },
  },
];

const quiz: { q: T; options: T[]; answer: number }[] = [
  { q: { ar: "أي العمليات تستهلك ATP مباشرة؟", en: "Which process uses ATP directly?" }, options: [{ ar: "الانتشار البسيط", en: "Simple diffusion" }, { ar: "مضخة الصوديوم والبوتاسيوم", en: "Sodium-potassium pump" }, { ar: "الأسموزية", en: "Osmosis" }], answer: 1 },
  { q: { ar: "أين يُنتج معظم ATP؟", en: "Where is most ATP produced?" }, options: [{ ar: "الميتوكوندريا", en: "Mitochondria" }, { ar: "النواة", en: "Nucleus" }, { ar: "الريبوسومات", en: "Ribosomes" }], answer: 0 },
  { q: { ar: "ما دور المستقبِل في حلقة التحكم؟", en: "What does a receptor do in a control loop?" }, options: [{ ar: "ينفذ التصحيح", en: "Carries out the correction" }, { ar: "يحدد القيمة المرجعية", en: "Sets the set point" }, { ar: "يرصد التغير", en: "Detects the change" }], answer: 2 },
];

export function PhysiologyLesson({ locale, topic }: { locale: string; topic: string }) {
  const ar = locale === "ar";
  const l = ar ? "ar" : "en";
  const ready = topic === "topic-2";
  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href={`/${locale}/human-physiology`}>{ar ? "علم وظائف الأعضاء" : "Human Physiology"}</Link>
          </div>
          <h1>{ready ? (ar ? "فسيولوجيا الخلية والاتزان الداخلي" : "Cell Physiology and Homeostasis") : (ar ? "هذا الدرس قيد الإعداد" : "This lesson is in preparation")}</h1>
        </div>
      </section>
      {ready && (
        <div className="container content-layout">
          <article className="content-main">
            <h2>{ar ? "أهداف التعلم" : "Learning Objectives"}</h2>
            <ul>{objectives.map((o) => <li key={o.en}>{o[l]}</li>)}</ul>
            {parts.map((p) => (
              <section key={p.title.en}>
                <h2>{p.title[l]}</h2>
                <p>{p.body[l]}</p>
              </section>
            ))}
            <h2>{ar ? "اختبر فهمك" : "Check Your Understanding"}</h2>
            {quiz.map((item) => (
              <details key={item.q.en}>
                <summary>{item.q[l]}</summary>
                <ol>{item.options.map((o) => <li key={o.en}>{o[l]}</li>)}</ol>
                <p><strong>{ar ? "الإجابة: " : "Answer: "}{item.options[item.answer][l]}</strong></p>
              </details>
            ))}
            <h2>{ar ? "المراجع" : "References"}</h2>
            <ul>
              <li>OpenStax. Anatomy and Physiology 2e, Chapters 1 and 3.</li>
              <li>Hall, J. E. Guyton and Hall Textbook of Medical Physiology.</li>
            </ul>
            <p>{ar ? "محتوى تعليمي يحتاج إلى مراجعة أكاديمية قبل اعتماده." : "Educational content that requires academic review."}</p>
          </article>
          <aside className="content-aside">
            <h3>{ar ? "محاور الدرس" : "Contents"}</h3>
            <ol>{parts.map((p) => <li key={p.title.en}>{p.title[l]}</li>)}</ol>
          </aside>
        </div>
      )}
    </main>
  );
}
'''

page = PAGE.read_text(encoding="utf-8")
if "PhysiologyLesson" not in page:
    imp = 'import { notFound } from "next/navigation";'
    mark = 'const ar = locale === "ar";'
    if imp not in page or mark not in page:
        raise SystemExit("STOP: page.tsx is different, nothing changed")
    page = page.replace(imp, imp + '\nimport { PhysiologyLesson } from "@/components/physiology-lesson";', 1)
    page = page.replace(mark, mark + '\n  if (section === "human-physiology" && topic !== "topic-1") {\n    return <PhysiologyLesson locale={locale} topic={topic} />;\n  }', 1)
    COMPONENT.write_text(TSX, encoding="utf-8")
    PAGE.write_text(page, encoding="utf-8")
print("OK")
