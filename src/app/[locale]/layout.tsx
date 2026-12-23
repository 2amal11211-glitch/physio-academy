import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { routing } from "@/i18n/routing";
import "../globals.css";

export const metadata: Metadata = {
  title: "Physio Academy | علم العلاج الطبيعي",
  description: "An independent bilingual academic physiotherapy encyclopedia.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "ar" | "en")) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <body>
      <NextIntlClientProvider messages={messages}>
        <SiteHeader locale={locale}/>
        {children}
        <SiteFooter locale={locale}/>
      </NextIntlClientProvider>
    </body>
  </html>;
}
