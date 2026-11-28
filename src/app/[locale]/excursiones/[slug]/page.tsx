import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  excursiones,
  destinations,
  getExcursionBySlug,
  getExcursionesByDestination,
} from "@/data/excursiones";
import type { Locale } from "@/config/site";
import ExcursionForm from "@/components/whatsapp/ExcursionForm";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import ExcursionGallery from "@/components/catalog/ExcursionGallery";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const exc of excursiones) {
      params.push({ locale, slug: exc.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const exc = getExcursionBySlug(slug);
  if (!exc) return {};

  const loc = locale as Locale;
  const title = `${exc.name[loc]} | LUMAI`;
  const description = exc.shortDescription[loc];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: exc.coverImage ? [{ url: exc.coverImage }] : [],
      type: "website",
    },
    alternates: {
      canonical: `/${locale}/excursiones/${slug}`,
      languages: {
        "pt-BR": `/pt-BR/excursiones/${slug}`,
        es: `/es/excursiones/${slug}`,
        en: `/en/excursiones/${slug}`,
      },
    },
  };
}

export default async function ExcursionDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  setRequestLocale(locale);
  const tCat = await getTranslations({ locale, namespace: "categories" });

  const excursion = getExcursionBySlug(slug);
  if (!excursion) {
    notFound();
  }

  const destination = destinations.find((d) => d.id === excursion.destinationId);
  const destinationName = destination ? destination.name[loc] : excursion.destinationId;

  const related = getExcursionesByDestination(excursion.destinationId)
    .filter((e) => e.slug !== excursion.slug)
    .slice(0, 3);

  // Schema.org Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: excursion.name[loc],
    description: excursion.description[loc],
    touristType: ["Family", "Solo", "Couples", "Adventure"],
    itinerary: {
      "@type": "ItemList",
      itemListElement: excursion.route[loc].map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item,
      })),
    },
    provider: {
      "@type": "TravelAgency",
      name: "LUMAI",
      telephone: "+5521972604116",
      url: "https://lumai.com.br",
    },
  };

  const defaultWaText =
    loc === "pt-BR"
      ? `Olá! Gostaria de consultar informações sobre ${excursion.name[loc]} em ${destinationName}.`
      : loc === "es"
      ? `Hola! Quisiera consultar información sobre ${excursion.name[loc]} en ${destinationName}.`
      : `Hello! I would like to inquire about ${excursion.name[loc]} in ${destinationName}.`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 pb-20 bg-stone-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-stone-500">
            <Link href={`/${locale}`} className="hover:text-stone-900 transition-colors">
              {loc === "pt-BR" ? "Início" : loc === "es" ? "Inicio" : "Home"}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/excursiones`} className="hover:text-stone-900 transition-colors">
              {loc === "pt-BR" ? "Excursões" : loc === "es" ? "Excursiones" : "Excursions"}
            </Link>
            <span>/</span>
            <Link
              href={`/${locale}/destinos/${excursion.destinationId}`}
              className="hover:text-stone-900 transition-colors"
            >
              {destinationName}
            </Link>
            <span>/</span>
            <span className="text-stone-900 font-medium truncate max-w-xs">{excursion.name[loc]}</span>
          </nav>

          {/* Header de la ficha */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {destinationName}
              </span>
              <span className="bg-stone-200 text-stone-700 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                {tCat(excursion.category)}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-4">
              {excursion.name[loc]}
            </h1>
            <p className="text-lg text-stone-600 max-w-3xl leading-relaxed">
              {excursion.shortDescription[loc]}
            </p>
          </div>

          {/* Grid principal: Galería y contenido a la izquierda, Formulario y WhatsApp a la derecha */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contenido principal (8 cols) */}
            <div className="lg:col-span-7 space-y-10">
              {/* Galería de imágenes con Lightbox interactivo */}
              <ExcursionGallery
                coverImage={excursion.coverImage}
                images={excursion.images}
                title={excursion.name[loc]}
              />

              {/* Ficha rápida de características */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
                <div>
                  <p className="text-xs text-stone-400 font-semibold uppercase">
                    {loc === "pt-BR" ? "Duração" : loc === "es" ? "Duración" : "Duration"}
                  </p>
                  <p className="text-sm font-bold text-stone-800 mt-1">{excursion.duration[loc]}</p>
                </div>
                {excursion.schedules.length > 0 && (
                  <div>
                    <p className="text-xs text-stone-400 font-semibold uppercase">
                      {loc === "pt-BR" ? "Horários" : loc === "es" ? "Horarios" : "Times"}
                    </p>
                    <p className="text-sm font-bold text-stone-800 mt-1">{excursion.schedules.join(" · ")}</p>
                  </div>
                )}
                {excursion.capacity && (
                  <div>
                    <p className="text-xs text-stone-400 font-semibold uppercase">
                      {loc === "pt-BR" ? "Capacidade" : loc === "es" ? "Capacidad" : "Capacity"}
                    </p>
                    <p className="text-sm font-bold text-stone-800 mt-1">{excursion.capacity[loc]}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-stone-400 font-semibold uppercase">
                    {loc === "pt-BR" ? "Idiomas" : loc === "es" ? "Idiomas" : "Languages"}
                  </p>
                  <p className="text-sm font-bold text-stone-800 mt-1">
                    {excursion.languages.map((l) => (l === "pt-BR" ? "Português" : l === "es" ? "Español" : "English")).join(", ")}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-2">
                  <p className="text-xs text-teal-700 font-bold uppercase">
                    {loc === "pt-BR" ? "Preço e Disponibilidade" : loc === "es" ? "Precio y Disponibilidad" : "Price & Availability"}
                  </p>
                  <p className="text-sm font-semibold text-stone-700 mt-1">{excursion.priceNote[loc]}</p>
                </div>
              </div>

              {/* Descripción detallada */}
              <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
                <h2 className="text-2xl font-bold text-stone-900">
                  {loc === "pt-BR" ? "Sobre a experiência" : loc === "es" ? "Sobre la experiencia" : "About this experience"}
                </h2>
                <div className="text-stone-700 leading-relaxed space-y-4 whitespace-pre-line">
                  {excursion.description[loc]}
                </div>
              </div>

              {/* Recorrido / Itinerario */}
              {excursion.route[loc].length > 0 && (
                <div className="bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
                  <h2 className="text-2xl font-bold text-stone-900">
                    {loc === "pt-BR" ? "Roteiro e Paradas" : loc === "es" ? "Recorrido y Paradas" : "Itinerary & Stops"}
                  </h2>
                  <ol className="space-y-3 relative border-l-2 border-teal-500/30 ml-3 pl-6">
                    {excursion.route[loc].map((stop, idx) => (
                      <li key={idx} className="relative">
                        <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-teal-600 ring-4 ring-white" />
                        <span className="text-sm font-medium text-stone-800">{stop}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Qué incluye y qué no incluye */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {excursion.includes[loc].length > 0 && (
                  <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-3">
                    <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      {loc === "pt-BR" ? "O que inclui" : loc === "es" ? "Qué incluye" : "What's included"}
                    </h3>
                    <ul className="space-y-2">
                      {excursion.includes[loc].map((item, idx) => (
                        <li key={idx} className="text-sm text-stone-700 flex items-start gap-2">
                          <span className="text-green-500 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {excursion.notIncludes[loc].length > 0 && (
                  <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-3">
                    <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <span className="text-red-500 font-bold">✕</span>
                      {loc === "pt-BR" ? "Não inclui / Taxas" : loc === "es" ? "No incluye / Tasas" : "Not included / Fees"}
                    </h3>
                    <ul className="space-y-2">
                      {excursion.notIncludes[loc].map((item, idx) => (
                        <li key={idx} className="text-sm text-stone-700 flex items-start gap-2">
                          <span className="text-red-400 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Requisitos y restricciones */}
              {(excursion.requirements[loc].length > 0 || excursion.restrictions[loc].length > 0) && (
                <div className="bg-amber-50/60 p-6 rounded-3xl border border-amber-200/80 space-y-3">
                  <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                    <span>⚠️</span>
                    {loc === "pt-BR" ? "Requisitos e Observações Importantes" : loc === "es" ? "Requisitos y Observaciones Importantes" : "Requirements & Important Notes"}
                  </h3>
                  <ul className="space-y-2">
                    {excursion.requirements[loc].map((item, idx) => (
                      <li key={`req-${idx}`} className="text-sm text-amber-950 flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                    {excursion.restrictions[loc].map((item, idx) => (
                      <li key={`res-${idx}`} className="text-sm text-amber-950 flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nota meteorológica */}
              {excursion.weatherNote && (
                <div className="bg-sky-50 p-5 rounded-2xl border border-sky-100 flex items-start gap-3">
                  <svg className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-sky-900 leading-relaxed">
                    {excursion.weatherNote[loc]}
                  </p>
                </div>
              )}
            </div>

            {/* Columna derecha: Formulario interactivo y WhatsApp (5 cols sticky) */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-lg">
                  <div className="border-b border-stone-100 pb-4 mb-6">
                    <h2 className="text-xl font-extrabold text-stone-900">
                      {loc === "pt-BR"
                        ? "Consultar esta excursão"
                        : loc === "es"
                        ? "Consultar esta excursión"
                        : "Inquire about this tour"}
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      {loc === "pt-BR"
                        ? "Complete os dados para preparar sua mensagem personalizada de WhatsApp."
                        : loc === "es"
                        ? "Completá los datos para preparar tu mensaje personalizado de WhatsApp."
                        : "Fill in the details to prepare your customized WhatsApp inquiry."}
                    </p>
                  </div>

                  <ExcursionForm
                    excursion={excursion}
                    locale={loc}
                    destinationName={destinationName}
                  />
                </div>

                {/* Acceso rápido directo a WhatsApp */}
                <div className="bg-stone-100/80 p-5 rounded-2xl text-center">
                  <p className="text-xs text-stone-600 mb-3">
                    {loc === "pt-BR"
                      ? "Prefere falar diretamente sem preencher o formulário?"
                      : loc === "es"
                      ? "¿Preferís hablar directamente sin completar el formulario?"
                      : "Prefer to chat directly without filling the form?"}
                  </p>
                  <WhatsAppButton
                    message={defaultWaText}
                    locale={loc}
                    size="sm"
                    label={loc === "pt-BR" ? "Falar no WhatsApp" : loc === "es" ? "Hablar por WhatsApp" : "Chat on WhatsApp"}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Excursiones relacionadas */}
          {related.length > 0 && (
            <div className="mt-20 pt-12 border-t border-stone-200">
              <h2 className="text-2xl font-bold text-stone-900 mb-8">
                {loc === "pt-BR"
                  ? `Outras experiências em ${destinationName}`
                  : loc === "es"
                  ? `Otras experiencias en ${destinationName}`
                  : `Other experiences in ${destinationName}`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/${locale}/excursiones/${rel.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-stone-100 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={rel.coverImage}
                        alt={rel.name[loc]}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-teal-700 font-bold uppercase">{tCat(rel.category)}</p>
                        <h3 className="font-bold text-stone-900 group-hover:text-teal-700 transition-colors mt-1">
                          {rel.name[loc]}
                        </h3>
                      </div>
                      <p className="text-xs text-stone-500 mt-3">{rel.duration[loc]}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
