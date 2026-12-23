import Link from "next/link";
import { getTranslations } from "next-intl/server";

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "common" });
  return <footer className="site-footer">
    <div className="footer-inner">
      <div><div className="footer-brand">PHYSIO ACADEMY</div><p>{t("footer")}</p></div>
      <div className="footer-links">
        <Link href={`/${locale}/about`}>{locale === "ar" ? "عن الموسوعة" : "About"}</Link>
        <Link href={`/${locale}/editorial-policy`}>{locale === "ar" ? "السياسة التحريرية" : "Editorial policy"}</Link>
        <Link href={`/${locale}/disclaimer`}>{locale === "ar" ? "إخلاء المسؤولية" : "Disclaimer"}</Link>
        <Link href={`/${locale}/contact`}>{locale === "ar" ? "تواصل معنا" : "Contact"}</Link>
      </div>
      <small>© {new Date().getFullYear()} Physio Academy</small>
    </div>
  </footer>;
}
