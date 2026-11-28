import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { excursiones, type ExcursionCategory } from "@/data/excursiones";
import CategoryIcon from "@/components/ui/CategoryIcon";

type Props = { locale: string };

/** Orden y foto de cada actividad (fotos limpias, sin texto encima) */
const CATEGORIES: { id: ExcursionCategory; image: string }[] = [
  { id: "barco", image: "/images/arraial-do-cabo/barco-aereo.png" },
  { id: "mergulho", image: "/images/arraial-do-cabo/snorkel-diver.jpg" },
  { id: "jetski", image: "/images/cabo-frio/jetski-5.jpeg" },
  { id: "buggy", image: "/images/arraial-do-cabo/buggy-arubinha-2.jpeg" },
  { id: "lancha", image: "/images/cabo-frio/passeio-lancha-2.jpeg" },
  { id: "surf", image: "/images/cabo-frio/surf-2.jpg" },
  { id: "kayak", image: "/images/arraial-do-cabo/kayak-2.jpg" },
  { id: "quadriciclo", image: "/images/arraial-do-cabo/quadriciclo.png" },
  { id: "city-tour", image: "/images/rio-de-janeiro/pao-de-acucar.jpg" },
  { id: "transfer", image: "/images/rio-de-janeiro/transfer-2.jpeg" },
];

const COPY: Record<string, { one: string; many: string; subtitle: string }> = {
  "pt-BR": { one: "opção", many: "opções", subtitle: "Escolha uma atividade e veja todas as opções disponíveis" },
  es: { one: "opción", many: "opciones", subtitle: "Elegí una actividad y mirá todas las opciones disponibles" },
  en: { one: "option", many: "options", subtitle: "Pick an activity and see all available options" },
};

export default async function CategoriesSection({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "categories" });
  const copy = COPY[locale] ?? COPY["pt-BR"];

  const items = CATEGORIES.map((c) => ({
    ...c,
    count: excursiones.filter((e) => e.category === c.id).length,
  })).filter((c) => c.count > 0);

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-50 via-teal-50/60 to-amber-50/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-3">{t("title")}</h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {items.map((c) => (
            <Link
              key={c.id}
              href={`/${locale}/excursiones?categoria=${c.id}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={c.image}
                alt={t(c.id)}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col items-start gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-teal-700 shadow-sm transition-colors group-hover:bg-[var(--color-lumai-sunset)] group-hover:text-white">
                  <CategoryIcon category={c.id} className="h-5 w-5" />
                </span>
                <span className="text-lg font-bold leading-tight text-white drop-shadow">{t(c.id)}</span>
                <span className="text-xs font-semibold text-white/80">
                  {c.count} {c.count === 1 ? copy.one : copy.many} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
