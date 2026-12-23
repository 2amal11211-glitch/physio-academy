import Link from "next/link";
import { BookOpen, Menu, Globe2 } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function SiteHeader({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const links = [
    ["", t("home")], ["/learning-paths", t("paths")], ["/encyclopedia", t("encyclopedia")],
    ["/specialties", t("specialties")], ["/conditions", t("conditions")],
    ["/clinical-practice", t("clinical")], ["/research", t("research")],
    ["/career", t("career")], ["/library", t("library")]
  ];
  const other = locale === "ar" ? "en" : "ar";
  return <header className="site-header">
    <div className="header-inner">
      <Link href={`/${locale}`} className="brand">
        <span className="brand-mark"><BookOpen size={23}/></span>
        <span><strong>PHYSIO</strong><small>ACADEMY</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([href, label]) => <Link key={href} href={`/${locale}${href}`}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <Link className="language-switch" href={`/${other}`} aria-label="Switch language"><Globe2 size={16}/><span>{locale === "ar" ? "EN" : "ع"} </span></Link>
        <button className="menu-button" aria-label="Menu"><Menu size={22}/></button>
      </div>
    </div>
  </header>;
}
