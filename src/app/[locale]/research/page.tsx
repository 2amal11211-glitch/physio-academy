export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ar = locale === "ar";
  return <main>
    <section className="page-hero"><div className="container">
      <div className="breadcrumb">PHYSIO ACADEMY / RESEARCH</div>
      <h1>{ar ? "البحث العلمي" : "Research & Evidence"}</h1>
      <p>{ar ? "تعلم قراءة الأبحاث وتقييم الأدلة وتطبيق المعرفة العلمية." : "Learn to read research, appraise evidence, and apply scientific knowledge."}</p>
    </div></section>
    <section className="container section-block" style={{paddingBottom: 90}}>
      <div className="content-main">
        <div className="section-kicker">{ar ? "قيد التطوير" : "IN DEVELOPMENT"}</div>
        <h2>{ar ? "هذا القسم ضمن هيكل الموسوعة" : "This section is part of the encyclopedia structure"}</h2>
        <p>{ar ? "تم إنشاء الصفحة الأساسية، وسيُضاف المحتوى التفصيلي تدريجيًا بعد إعداده ومراجعته وتوثيق مصادره." : "The foundational page is in place. Detailed content will be added progressively after preparation, review, and source verification."}</p>
      </div>
    </section>
  </main>;
}
