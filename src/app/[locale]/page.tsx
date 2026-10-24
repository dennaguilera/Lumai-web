import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Hero from "@/components/home/Hero";
import DestinationsSection from "@/components/home/DestinationsSection";
import FeaturedExcursions from "@/components/home/FeaturedExcursions";
import HowItWorks from "@/components/home/HowItWorks";
import Benefits from "@/components/home/Benefits";
import FAQ from "@/components/home/FAQ";
import CTASection from "@/components/home/CTASection";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const descriptions: Record<string, string> = {
    "pt-BR": "Passeios de barco, buggy, mergulho e city tours em Arraial do Cabo, Cabo Frio, Búzios e Rio de Janeiro. Consulte pelo WhatsApp.",
    es: "Paseos en barco, buggy, buceo y city tours en Arraial do Cabo, Cabo Frio, Búzios y Río de Janeiro. Consultá por WhatsApp.",
    en: "Boat trips, buggy rides, diving and city tours in Arraial do Cabo, Cabo Frio, Búzios and Rio de Janeiro. Ask on WhatsApp.",
  };

  return {
    title: "LUMAI — Experiências Turísticas na Região dos Lagos",
    description: descriptions[locale] ?? descriptions["pt-BR"],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "pt-BR": "/pt-BR",
        es: "/es",
        en: "/en",
      },
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero locale={locale} />
      <DestinationsSection locale={locale} />
      <FeaturedExcursions locale={locale} />
      <HowItWorks locale={locale} />
      <Benefits locale={locale} />
      <FAQ />
      <CTASection locale={locale} />
    </>
  );
}
