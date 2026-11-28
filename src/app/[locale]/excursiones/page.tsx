import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/config/site";
import CatalogClient from "@/components/catalog/CatalogClient";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ categoria?: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    "pt-BR": "Catálogo de Excursões e Passeios | LUMAI",
    es: "Catálogo de Excursiones y Paseos | LUMAI",
    en: "Excursions & Tours Catalog | LUMAI",
  };

  const descriptions: Record<string, string> = {
    "pt-BR": "Consulte nosso catálogo completo de passeios de barco, buggy, mergulho, quadriciclo e city tours em Arraial do Cabo, Cabo Frio, Búzios e Rio de Janeiro.",
    es: "Consultá nuestro catálogo completo de paseos en barco, buggy, buceo, cuatriciclo y city tours en Arraial do Cabo, Cabo Frio, Búzios y Río de Janeiro.",
    en: "Explore our full catalog of boat trips, buggy rides, scuba diving, ATV and city tours in Arraial do Cabo, Cabo Frio, Búzios and Rio de Janeiro.",
  };

  return {
    title: titles[locale] || titles["pt-BR"],
    description: descriptions[locale] || descriptions["pt-BR"],
    alternates: {
      canonical: `/${locale}/excursiones`,
      languages: {
        "pt-BR": "/pt-BR/excursiones",
        es: "/es/excursiones",
        en: "/en/excursiones",
      },
    },
  };
}

export default async function ExcursionesPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { categoria } = (await searchParams) ?? {};
  setRequestLocale(locale);

  const headings: Record<string, { title: string; subtitle: string }> = {
    "pt-BR": {
      title: "Catálogo de Experiências",
      subtitle: "Descubra e selecione o melhor passeio para sua viagem. Atendimento e reservas diretamente pelo WhatsApp.",
    },
    es: {
      title: "Catálogo de Experiencias",
      subtitle: "Descubrí y seleccioná el mejor paseo para tu viaje. Atención y reservas directamente por WhatsApp.",
    },
    en: {
      title: "Experience Catalog",
      subtitle: "Discover and select the best tour for your trip. Assistance and booking directly via WhatsApp.",
    },
  };

  const heading = headings[locale] || headings["pt-BR"];

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-stone-900 mb-4 tracking-tight">
          {heading.title}
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          {heading.subtitle}
        </p>
      </div>

      <CatalogClient locale={locale as Locale} initialCategory={categoria} />
    </div>
  );
}
