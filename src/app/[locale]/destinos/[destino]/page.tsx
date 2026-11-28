import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { destinations, getDestinationById, getExcursionesByDestination } from "@/data/excursiones";
import type { Locale } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type Props = {
  params: Promise<{ locale: string; destino: string }>;
};

export function generateStaticParams() {
  const params: { locale: string; destino: string }[] = [];
  for (const locale of routing.locales) {
    for (const d of destinations) {
      params.push({ locale, destino: d.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, destino } = await params;
  const dest = getDestinationById(destino);
  if (!dest) return {};

  const loc = locale as Locale;
  const title = `${dest.name[loc]} — Excursões e Passeios | LUMAI`;
  const description = dest.description[loc];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: dest.coverImage }],
    },
    alternates: {
      canonical: `/${locale}/destinos/${destino}`,
      languages: {
        "pt-BR": `/pt-BR/destinos/${destino}`,
        es: `/es/destinos/${destino}`,
        en: `/en/destinos/${destino}`,
      },
    },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { locale, destino } = await params;
  const loc = locale as Locale;
  setRequestLocale(locale);
  const tCat = await getTranslations({ locale, namespace: "categories" });

  const dest = getDestinationById(destino);
  if (!dest) {
    notFound();
  }

  const excursions = getExcursionesByDestination(dest.id);

  return (
    <div className="pt-24 pb-20 bg-stone-50 min-h-screen">
      {/* Hero del destino */}
      <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-stone-900">
        <Image
          src={dest.coverImage}
          alt={dest.name[loc]}
          fill
          priority
          className="object-cover opacity-80"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
          <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-2">
            {dest.region}
          </p>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            {dest.name[loc]}
          </h1>
          <p className="text-white/90 text-lg sm:text-xl max-w-2xl mt-3 leading-relaxed">
            {dest.description[loc]}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex items-center justify-between mb-8 border-b border-stone-200 pb-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            {loc === "pt-BR"
              ? `Experiências em ${dest.name[loc]}`
              : loc === "es"
              ? `Experiencias en ${dest.name[loc]}`
              : `Experiences in ${dest.name[loc]}`}
          </h2>
          <span className="text-sm text-stone-500 font-medium">
            {excursions.length}{" "}
            {loc === "pt-BR" ? "atividades" : loc === "es" ? "actividades" : "activities"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {excursions.map((exc) => {
            const waDefaultMessage =
              loc === "pt-BR"
                ? `Olá! Gostaria de consultar informações sobre ${exc.name[loc]} em ${dest.name[loc]}.`
                : loc === "es"
                ? `Hola! Quisiera consultar información sobre ${exc.name[loc]} en ${dest.name[loc]}.`
                : `Hello! I would like to inquire about ${exc.name[loc]} in ${dest.name[loc]}.`;
            const waLink = buildWhatsAppLink(waDefaultMessage);

            return (
              <div
                key={exc.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <Image
                    src={exc.coverImage}
                    alt={exc.name[loc]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm capitalize">
                      {tCat(exc.category)}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-stone-900 mb-2 leading-snug">
                      {exc.name[loc]}
                    </h3>
                    <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                      {exc.shortDescription[loc]}
                    </p>

                    <div className="text-xs text-stone-500 space-y-1 mb-5 border-t border-stone-100 pt-3">
                      <p><strong>{loc === "pt-BR" ? "Duração:" : loc === "es" ? "Duración:" : "Duration:"}</strong> {exc.duration[loc]}</p>
                      {exc.capacity && <p><strong>{loc === "pt-BR" ? "Capacidade:" : loc === "es" ? "Capacidad:" : "Capacity:"}</strong> {exc.capacity[loc]}</p>}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Link
                      href={`/${locale}/excursiones/${exc.slug}`}
                      className="flex-1 text-center border border-stone-200 hover:border-teal-600 hover:text-teal-700 text-stone-800 text-sm font-semibold px-3 py-2.5 rounded-xl transition-colors"
                    >
                      {loc === "pt-BR" ? "Ver detalhes" : loc === "es" ? "Ver detalles" : "View details"}
                    </Link>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-3 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
