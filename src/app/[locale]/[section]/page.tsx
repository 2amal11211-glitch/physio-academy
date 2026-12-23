import { notFound } from "next/navigation";
import { sections } from "@/lib/sections";

export function generateStaticParams() {
  return sections.map((section) => ({ section: section.slug }));
}

export default async function SectionPage({ params }: { params: Promise<{ locale: string; section: string }> }) {
  const { locale, section: slug } = await params;
  const section = sections.find((item) => item.slug === slug);
  if (!section) notFound();
  const ar = locale === "ar";
  const title = section.title[ar ? "ar" : "en"];
  const description = section.description[ar ? "ar" : "en"];
  const groups = section.groups[ar ? "ar" : "en"];
  return <main>
    <section className="page-hero"><div className="container">
      <div className="breadcrumb">PHYSIO ACADEMY / {ar ? "الموسوعة" : "ENCYCLOPEDIA"}</div>
      <h1>{title}</h1><p>{description}</p>
    </div></section>
    <div className="container content-layout">
      <article className="content-main">
        <div className="section-kicker">{ar ? "نظرة عامة" : "OVERVIEW"}</div>
        <h2>{ar ? "عن هذا القسم" : "About this section"}</h2>
        <p>{ar ? "يقدم هذا القسم مدخلًا منظمًا إلى الموضوع، ويجمع بين الشرح المبسط والتعمق الأكاديمي. ستُضاف الدروس والمراجع تدريجيًا بعد إعدادها ومراجعتها علميًا." : "This section provides a structured introduction, combining accessible explanations with academic depth. Lessons and references will be added progressively after preparation and scientific review."}</p>
        <h2>{ar ? "الموضوعات الرئيسية" : "Core topics"}</h2>
        <ul>{groups.map((g) => <li key={g}>{g}</li>)}</ul>
        <div className="section-kicker" style={{marginTop: 34}}>{ar ? "حالة المحتوى" : "CONTENT STATUS"}</div>
        <p>{ar ? "الهيكل الأولي جاهز. المحتوى التفصيلي قيد الإعداد." : "The initial structure is ready. Detailed content is being prepared."}</p>
      </article>
      <aside className="content-aside">
        <h3>{ar ? "داخل هذا القسم" : "In this section"}</h3>
        <ul>{groups.map((g) => <li key={g}>{g}</li>)}</ul>
        <p>{ar ? "سيُضاف لكل موضوع درس مستقل ومصادر موثوقة واختبارات عند توفر المحتوى المعتمد." : "Each topic will have a dedicated lesson, reliable sources, and assessments as approved content becomes available."}</p>
      </aside>
    </div>
  </main>;
}
