import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getFeaturedExcursiones } from "@/data/excursiones";
import type { Locale } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import CategoryIcon from "@/components/ui/CategoryIcon";

type Props = { locale: string };

export default async function FeaturedExcursions({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "featured" });
  const loc = locale as Locale;
  const excursions = getFeaturedExcursiones();

  return (
    <section id="excursiones" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {excursions.map((exc) => {
            const link = buildWhatsAppLink(
              `Hola! Me interesa ${exc.name[loc]} en ${exc.destinationId.replace(/-/g, " ")}. ¿Podrían informarme precio y disponibilidad? ¡Muchas gracias!`
            );
            return (
              <div
                key={exc.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={exc.coverImage}
                    alt={exc.name[loc]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/95 backdrop-blur-sm text-stone-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                      <CategoryIcon category={exc.category} className="w-3.5 h-3.5 text-teal-700" />
                      <span className="capitalize">
                        {exc.category === "mergulho"
                          ? (loc === "es" ? "Buceo" : loc === "en" ? "Diving" : "Mergulho")
                          : exc.category === "quadriciclo"
                          ? (loc === "es" ? "Cuatriciclo" : loc === "en" ? "ATV Quad" : "Quadriciclo")
                          : exc.category}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-1">
                    {exc.destinationId.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                  </p>
                  <h3 className="text-xl font-bold text-stone-900 mb-2 leading-snug">
                    {exc.name[loc]}
                  </h3>
                  <p className="text-stone-500 text-sm mb-4 line-clamp-2">
                    {exc.shortDescription[loc]}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-stone-400 mb-5">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {exc.duration[loc]}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/${locale}/excursiones/${exc.slug}`}
                      className="flex-1 text-center border border-stone-200 hover:border-teal-500 hover:text-teal-600 text-stone-700 text-sm font-semibold px-3 py-2.5 rounded-xl transition-colors"
                    >
                      {t("details")}
                    </Link>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-3 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      {t("consult")}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href={`/${locale}/excursiones`}
            className="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white font-semibold px-8 py-3 rounded-full transition-all"
          >
            {t("viewAll")}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
