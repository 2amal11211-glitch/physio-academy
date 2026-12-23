import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowUpLeft, ArrowUpRight, BookOpen, Search } from "lucide-react";
import { sections } from "@/lib/sections";
import { SectionCard } from "@/components/section-card";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const rtl = locale === "ar";
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;
  const paths = sections.slice(0, 6);
  return <>
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="eyebrow">{t("home.eyebrow")}</div>
            <h1>{t("home.title")}</h1>
            <p>{t("home.description")}</p>
            <div className="hero-actions">
              <Link className="button-primary" href={`/${locale}/learning-paths`}>{t("home.explore")} <Arrow size={17}/></Link>
              <Link className="button-secondary" href={`/${locale}/about`}>{t("nav.about")}</Link>
            </div>
          </div>
          <div className="hero-plate">
            <div className="plate-content">
              <BookOpen size={74} strokeWidth={1}/>
              <span>SCIENTIA MOTUS</span>
              <small>KNOWLEDGE · MOVEMENT · REHABILITATION</small>
            </div>
          </div>
        </div>
      </section>
      <div className="search-wrap">
        <form className="search-box" action={`/${locale}/search`}>
          <Search size={20}/>
          <input name="q" placeholder={t("home.search")} aria-label={t("home.search")}/>
          <button className="button-primary" type="submit">{rtl ? "بحث" : "Search"}</button>
        </form>
      </div>
      <section className="container section-block">
        <div className="section-heading">
          <div><div className="section-kicker">LEARNING JOURNEY</div><h2>{t("home.pathsTitle")}</h2><p>{t("home.pathsDescription")}</p></div>
          <Link className="card-bottom" href={`/${locale}/learning-paths`}>{t("common.readMore")} <Arrow size={17}/></Link>
        </div>
        <div className="section-grid">{paths.map(s => <SectionCard key={s.slug} section={s} locale={locale}/>)}</div>
      </section>
      <section className="container section-block">
        <div className="section-heading">
          <div><div className="section-kicker">THE ENCYCLOPEDIA</div><h2>{t("home.sectionsTitle")}</h2><p>{t("home.sectionsDescription")}</p></div>
        </div>
        <div className="section-grid">{sections.slice(6).map(s => <SectionCard key={s.slug} section={s} locale={locale}/>)}</div>
      </section>
      <section className="container">
        <div className="feature-band">
          <div><div className="section-kicker">OUR APPROACH</div><h2>{t("home.featured")}</h2><p>{t("home.featuredText")}</p><Link className="button-primary" href={`/${locale}/about`}>{t("nav.about")} <Arrow size={16}/></Link></div>
          <div className="feature-stats">
            <div className="stat"><strong>12</strong><span>{rtl ? "قسمًا معرفيًا" : "Knowledge sections"}</span></div>
            <div className="stat"><strong>02</strong><span>{rtl ? "لغتان" : "Languages"}</span></div>
            <div className="stat"><strong>∞</strong><span>{rtl ? "فرص للتعلم" : "Learning opportunities"}</span></div>
            <div className="stat"><strong>Free</strong><span>{rtl ? "متاحة للجميع" : "Open to everyone"}</span></div>
          </div>
        </div>
      </section>
    </main>
  </>;
}
