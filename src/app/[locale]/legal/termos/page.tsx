import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/config/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "pt-BR" ? "Termos e Condições | LUMAI" : locale === "es" ? "Términos y Condiciones | LUMAI" : "Terms and Conditions | LUMAI",
    description: "Termos de uso e condições gerais de intermediação turística da LUMAI.",
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(locale);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200/80 shadow-sm space-y-8">
        <div>
          <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">
            {loc === "pt-BR" ? "Informação Legal" : loc === "es" ? "Información Legal" : "Legal Information"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2">
            {loc === "pt-BR"
              ? "Termos e Condições de Intermediação"
              : loc === "es"
              ? "Términos y Condiciones de Intermediación"
              : "Terms and Conditions of Tourism Intermediation"}
          </h1>
          <p className="text-sm text-stone-400 mt-2">
            {loc === "pt-BR" ? "Vigência: Outubro de 2026" : loc === "es" ? "Vigencia: Octubre de 2026" : "Effective: October 2026"}
          </p>
        </div>

        <div className="prose prose-stone max-w-none text-stone-700 space-y-6 text-sm sm:text-base leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">1. Natureza da Plataforma</h2>
            <p>
              A <strong>LUMAI</strong> atua como canal digital de divulgação, informação e intermediação de serviços turísticos realizados por operadores parceiros independentes e devidamente habilitados na Região dos Lagos e no Rio de Janeiro.
            </p>
            <p className="font-semibold text-stone-900 bg-stone-100 p-4 rounded-xl border border-stone-200">
              O sítio web não realiza transações financeiras, não cobra reservas e não emite vouchers imediatos. A consulta enviada via WhatsApp constitui solicitação de orçamento e disponibilidade, não equivalendo a reserva confirmada.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">2. Confirmação e Preços</h2>
            <p>
              Os valores finais, formas de pagamento, horários de saída, pontos de encontro ou busca (quando aplicável) e disponibilidade de vagas serão formalmente informados pela equipe comercial via WhatsApp antes de qualquer efetivação de reserva.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">3. Condições Climáticas e Segurança da Navegação</h2>
            <p>
              Passeios náuticos (barco, lancha, mergulho) e passeios off-road estão estritamente sujeitos às condições meteorológicas e às determinações da Capitania dos Portos (Marinha do Brasil) e órgãos ambientais competentes.
            </p>
            <p>
              Roteiros, paradas ou tempo de permanência podem sofrer alterações sem aviso prévio para salvaguarda da segurança de passageiros e tripulantes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">4. Taxas de Embarque</h2>
            <p>
              Determinadas atividades (como passeio de barco e mergulho em Arraial do Cabo) possuem taxas municipais de embarque recolhidas diretamente pelos órgãos gestores ou pelo operador. Os valores informados neste catálogo refletem a tabela comunicada pelos operadores e devem ter sua vigência confirmada no momento da consulta.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
