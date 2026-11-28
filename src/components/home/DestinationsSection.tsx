import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { destinations } from "@/data/excursiones";
import type { Locale } from "@/config/site";

type Props = { locale: string };

export default async function DestinationsSection({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "destinations" });
  const loc = locale as Locale;

  return (
    <section id="destinos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/50 to-sky-50/70">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <Link
              key={dest.id}
              href={`/${locale}/destinos/${dest.slug}`}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <Image
                src={dest.coverImage}
                alt={dest.name[loc]}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1">
                  {dest.region}
                </p>
                <h3 className="text-xl font-bold text-white mb-2">{dest.name[loc]}</h3>
                <span className="inline-flex items-center gap-1 text-white/80 text-sm group-hover:text-amber-400 transition-colors">
                  {t("explore")}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
