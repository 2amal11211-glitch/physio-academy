import { sections } from "@/lib/sections";
import { SectionCard } from "@/components/section-card";

export default async function LearningPaths({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ar = locale === "ar";
  return <main>
    <section className="page-hero"><div className="container">
      <div className="breadcrumb">PHYSIO ACADEMY / LEARNING PATHS</div>
      <h1>{ar ? "المسارات التعليمية" : "Learning Paths"}</h1>
      <p>{ar ? "رحلات تعليمية متدرجة تربط العلوم الأساسية بالتقييم والتأهيل والممارسة المهنية." : "Progressive learning journeys connecting foundational sciences with assessment, rehabilitation, and professional practice."}</p>
    </div></section>
    <section className="container section-block" style={{paddingBottom: 80}}>
      <div className="section-grid">{sections.map(s => <SectionCard key={s.slug} section={s} locale={locale}/>)}</div>
    </section>
  </main>;
}
