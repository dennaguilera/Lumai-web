import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { whatsappConfig } from "@/config/site";

type Props = { locale: string };

export default async function Hero({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "hero" });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image: fotografía paradisíaca real de alta calidad de Praia do Forno, Arraial do Cabo */}
      <div className="absolute inset-0">
        <Image
          src="/images/brand/hero-praia-forno.jpg"
          alt="Região dos Lagos — Praia do Forno, Arraial do Cabo, Brasil"
          fill
          className="object-cover object-center"
          priority
          quality={90}
          sizes="100vw"
        />
        {/* Capa superpuesta sutil: equilibra contraste sin apagar la belleza del mar */}
        <div className="hero-gradient absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-28 pb-32">
        <div className="mb-6">
          <span className="inline-block bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/30 shadow-sm">
            Arraial do Cabo · Cabo Frio · Búzios · Rio de Janeiro
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-md tracking-tight">
          {t("title")}
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl text-white/95 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow font-normal">
          {t("subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href={`/${locale}/excursiones`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--color-lumai-sunset)] hover:bg-[var(--color-lumai-sunset-hover)] active:opacity-90 text-white font-bold text-lg px-9 py-4 rounded-full transition-all hover:scale-105 shadow-xl shadow-[var(--color-lumai-sunset)]/25"
          >
            {t("cta")}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <a
            href={`https://wa.me/${whatsappConfig.number}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/15 hover:bg-white/25 active:bg-white/30 backdrop-blur-md text-white font-bold text-lg px-8 py-4 rounded-full border border-white/40 transition-all shadow-md"
          >
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t("whatsapp")}
          </a>
        </div>
      </div>

      {/* Indicador de scroll anclado a la base de la sección, completamente despejado de los botones */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none z-10 hidden sm:block">
        <div className="w-5 h-9 border-2 border-white/40 rounded-full flex items-start justify-center pt-1.5 backdrop-blur-xs">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
