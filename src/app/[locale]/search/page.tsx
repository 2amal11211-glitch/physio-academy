import Link from "next/link";
import { sections } from "@/lib/sections";

export default async function SearchPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string }> }) {
  const { locale } = await params;
  const { q = "" } = await searchParams;
  const ar = locale === "ar";
  const query = q.toLowerCase().trim();
  const results = sections.filter(s => [s.title.ar, s.title.en, s.description.ar, s.description.en, ...s.groups.ar, ...s.groups.en].some(v => v.toLowerCase().includes(query)));
  return <main>
    <section className="page-hero"><div className="container"><div className="breadcrumb">PHYSIO ACADEMY / SEARCH</div><h1>{ar ? "نتائج البحث" : "Search results"}</h1><p>{ar ? `نتائج البحث عن: ${q}` : `Results for: ${q}`}</p></div></section>
    <section className="container section-block" style={{paddingBottom:80}}>
      {results.length ? <div className="section-grid">{results.map(s => <Link className="section-card" key={s.slug} href={`/${locale}/${s.slug}`}><h3>{s.title[ar ? "ar":"en"]}</h3><p>{s.description[ar ? "ar":"en"]}</p></Link>)}</div> : <p>{ar ? "لا توجد نتائج مطابقة في الفهرس الأولي." : "No matching results in the initial index."}</p>}
    </section>
  </main>;
}
