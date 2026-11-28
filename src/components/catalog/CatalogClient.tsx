"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { excursiones, destinations, type ExcursionCategory } from "@/data/excursiones";
import type { Locale } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import CategoryIcon from "@/components/ui/CategoryIcon";

type Props = {
  locale: Locale;
  /** Categoría preseleccionada desde la URL: /excursiones?categoria=surf */
  initialCategory?: string;
};

export default function CatalogClient({ locale, initialCategory }: Props) {
  const t = useTranslations("categories");
  const tCommon = useTranslations("common");
  const tExc = useTranslations("excursion");
  const tFeatured = useTranslations("featured");

  const [selectedDestination, setSelectedDestination] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory && excursiones.some((e) => e.category === initialCategory) ? initialCategory : "all"
  );

  const filteredExcursions = useMemo(() => {
    return excursiones.filter((exc) => {
      const matchDest = selectedDestination === "all" || exc.destinationId === selectedDestination;
      const matchCat = selectedCategory === "all" || exc.category === selectedCategory;
      return matchDest && matchCat;
    });
  }, [selectedDestination, selectedCategory]);

  const categories: { id: ExcursionCategory | "all"; label: string }[] = [
    { id: "all", label: tCommon("allCategories") },
    { id: "barco", label: t("barco") },
    { id: "buggy", label: t("buggy") },
    { id: "quadriciclo", label: t("quadriciclo") },
    { id: "mergulho", label: t("mergulho") },
    { id: "lancha", label: t("lancha") },
    { id: "jetski", label: t("jetski") },
    { id: "surf", label: t("surf") },
    { id: "kayak", label: t("kayak") },
    { id: "transfer", label: t("transfer") },
    { id: "city-tour", label: t("city-tour") },
  ];

  return (
    <div className="space-y-10">
      {/* Filtros */}
      <div className="bg-stone-50 border border-stone-200/70 rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
            {tCommon("filterByDestination")}
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedDestination("all")}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedDestination === "all"
                  ? "bg-teal-700 text-white shadow"
                  : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              {tCommon("allDestinations")}
            </button>
            {destinations.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDestination(d.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedDestination === d.id
                    ? "bg-teal-700 text-white shadow"
                    : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
                }`}
              >
                {d.name[locale]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
            {tCommon("filterByCategory")}
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  selectedCategory === c.id
                    ? "bg-[var(--color-lumai-sunset)] text-white shadow font-bold"
                    : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
                }`}
              >
                {c.id !== "all" && <CategoryIcon category={c.id} className="w-4 h-4 flex-shrink-0" />}
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between text-sm text-stone-500 px-1">
        <span>
          {filteredExcursions.length}{" "}
          {locale === "pt-BR"
            ? "excursões encontradas"
            : locale === "es"
            ? "excursiones encontradas"
            : "excursions found"}
        </span>
        {(selectedDestination !== "all" || selectedCategory !== "all") && (
          <button
            onClick={() => {
              setSelectedDestination("all");
              setSelectedCategory("all");
            }}
            className="text-teal-700 hover:underline font-medium"
          >
            {locale === "pt-BR" ? "Limpar filtros" : locale === "es" ? "Limpiar filtros" : "Clear filters"}
          </button>
        )}
      </div>

      {/* Grid de resultados */}
      {filteredExcursions.length === 0 ? (
        <div className="text-center py-16 bg-stone-50 rounded-2xl border border-stone-100">
          <p className="text-stone-500 text-lg">
            {locale === "pt-BR"
              ? "Nenhuma excursão encontrada com os filtros selecionados."
              : locale === "es"
              ? "No se encontraron excursiones con los filtros seleccionados."
              : "No excursions found with the selected filters."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExcursions.map((exc) => {
            const destObj = destinations.find((d) => d.id === exc.destinationId);
            const destName = destObj ? destObj.name[locale] : exc.destinationId;
            const waDefaultMessage =
              locale === "pt-BR"
                ? `Olá! Gostaria de consultar informações sobre ${exc.name[locale]} em ${destName}.`
                : locale === "es"
                ? `Hola! Quisiera consultar información sobre ${exc.name[locale]} en ${destName}.`
                : `Hello! I would like to inquire about ${exc.name[locale]} in ${destName}.`;
            const waLink = buildWhatsAppLink(waDefaultMessage);

            return (
              <div
                key={exc.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <Image
                    src={exc.coverImage}
                    alt={exc.name[locale]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="bg-white/95 backdrop-blur-sm text-stone-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                      <CategoryIcon category={exc.category} className="w-3.5 h-3.5 text-teal-700" />
                      <span className="capitalize">{t(exc.category)}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-teal-700 font-bold uppercase tracking-wider mb-1">
                      {destName}
                    </p>
                    <h3 className="text-xl font-bold text-stone-900 mb-2 leading-snug">
                      {exc.name[locale]}
                    </h3>
                    <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                      {exc.shortDescription[locale]}
                    </p>

                    <div className="space-y-1.5 mb-5 text-xs text-stone-500 border-t border-stone-100 pt-3">
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span><strong>{tExc("duration")}:</strong> {exc.duration[locale]}</span>
                      </div>
                      {exc.capacity && (
                        <div className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <span>{exc.capacity[locale]}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Link
                      href={`/${locale}/excursiones/${exc.slug}`}
                      className="flex-1 text-center border border-stone-200 hover:border-teal-600 hover:text-teal-700 text-stone-800 text-sm font-semibold px-3 py-2.5 rounded-xl transition-colors"
                    >
                      {tFeatured("details")}
                    </Link>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-3 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      {tFeatured("consult")}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
