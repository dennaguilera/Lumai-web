import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import CookieConsent from "@/components/ui/CookieConsent";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  const descriptions: Record<string, string> = {
    "pt-BR":
      "Passeios de barco, buggy, mergulho e city tours em Arraial do Cabo, Cabo Frio, Búzios e Rio de Janeiro.",
    es: "Paseos en barco, buggy, buceo y city tours en Arraial do Cabo, Cabo Frio, Búzios y Río de Janeiro.",
    en: "Boat trips, buggy rides, diving and city tours in Arraial do Cabo, Cabo Frio, Búzios and Rio de Janeiro.",
  };

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: "LUMAI — Experiências Turísticas",
      template: "%s | LUMAI",
    },
    description: descriptions[locale] || descriptions["pt-BR"],
    openGraph: {
      title: `LUMAI — ${t("title")}`,
      description: descriptions[locale] || descriptions["pt-BR"],
      type: "website",
      locale: locale,
      siteName: "LUMAI",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "pt-BR" | "es" | "en")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

  return (
    <html lang={locale} className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased bg-white text-stone-900">
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer locale={locale} />
          <FloatingWhatsApp />
          <CookieConsent locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
