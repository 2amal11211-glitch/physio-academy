


import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "@/lib/sections";

export function generateStaticParams() {
  return sections.map((section) => ({
    section: section.slug,
  }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section: slug } = await params;
  const section = sections.find((item) => item.slug === slug);

  if (!section) notFound();

  const ar = locale === "ar";
  const title = section.title[ar ? "ar" : "en"];
  const description = section.description[ar ? "ar" : "en"];
  const groups = section.groups[ar ? "ar" : "en"];

  const anatomyDescriptions = ar
    ? [
        "مقدمة في علم التشريح والمصطلحات التشريحية.",
        "دراسة العظام والمفاصل والعضلات والتنظيم الحركي.",
        "دراسة الدماغ والحبل الشوكي والأعصاب والمسارات العصبية.",
        "دراسة القلب وحجراته وصماماته والأوعية والدورة الدموية.",
     "دراسة المفاصل والأربطة وتركيبها وثباتها وحركتها.", ]
    : [
        "Introduction to anatomy and anatomical terminology.",
        "Study of bones, joints, muscles, and movement.",
        "Study of the brain, spinal cord, nerves, and neural pathways.",
        "Study of the heart, chambers, valves, vessels, and circulation.",
   "Joint and ligament structure, stability, and movement.",   ];

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            PHYSIO ACADEMY / {ar ? "الموسوعة" : "ENCYCLOPEDIA"}
          </div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <div className="container content-layout">
        <article className="content-main">
          <div className="section-kicker">
            {ar ? "المحتوى الأكاديمي" : "ACADEMIC CONTENT"}
          </div>

          <h2>
            {ar ? "موضوعات هذا القسم" : "Topics in this section"}
          </h2>

          <p>
            {ar
              ? "اختر موضوعًا للانتقال إلى مادته العلمية ودراسته بالتفصيل."
              : "Choose a topic to explore its academic lesson in detail."}
          </p>

          <div className="section-grid">
            {groups.map((group, index) => (
              <div className="section-card" key={group}>
           {(
  slug === "anatomical-sciences" ||
  slug === "human-physiology"
) ? (
  <Link href={`/${locale}/${slug}/topic-${index + 1}`}>
    <h3>{group}</h3>
    <p>
      {slug === "anatomical-sciences"
        ? anatomyDescriptions[index]
        : ar
          ? "دراسة أكاديمية تفصيلية لوظائف الجسم وآليات عمل أجهزته."
          : "A detailed academic study of body functions and organ systems."}
    </p>
    <span className="card-bottom">
      {ar ? "ابدأ الدرس ←" : "Start lesson →"}
    </span>
  </Link>
) : (
                  <Link href={`/${locale}/${slug}/topic-${index + 1}`}>
                    <h3>{group}</h3>
                    <p>{anatomyDescriptions[index]}</p>
                    <span className="card-bottom">
                      {ar ? "ابدأ الدرس ←" : "Start lesson →"}
                    </span>
                  </Link>
                ) : (
                  <>
                    <h3>{group}</h3>
                    <p>
                      {ar
                        ? "سيُضاف الدرس التفصيلي لهذا الموضوع."
                        : "The detailed lesson for this topic will be added."}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </article>

        <aside className="content-aside">
          <h3>{ar ? "عن القسم" : "About this section"}</h3>
          <p>{description}</p>
          <p>
            {ar
              ? "تُعد المواد التعليمية جزءًا من موسوعة أكاديمية ثنائية اللغة."
              : "The learning materials are part of a bilingual academic encyclopedia."}
          </p>
        </aside>
      </div>
    </main>
  );
}
