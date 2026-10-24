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
    title: locale === "pt-BR" ? "Política de Cancelamento | LUMAI" : locale === "es" ? "Política de Cancelación | LUMAI" : "Cancellation Policy | LUMAI",
    description: "Orientações sobre cancelamentos, reagendamentos e condições operacionais.",
  };
}

export default async function CancellationPage({ params }: Props) {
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
              ? "Política de Cancelamento e Reagendamento"
              : loc === "es"
              ? "Política de Cancelación y Reprogramación"
              : "Cancellation & Rescheduling Policy"}
          </h1>
          <p className="text-sm text-stone-400 mt-2">
            {loc === "pt-BR" ? "Vigência: Outubro de 2026" : loc === "es" ? "Vigencia: Octubre de 2026" : "Effective: October 2026"}
          </p>
        </div>

        <div className="prose prose-stone max-w-none text-stone-700 space-y-6 text-sm sm:text-base leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">1. Cancelamentos por Condições Climáticas ou Determinação da Marinha</h2>
            <p>
              Caso uma atividade náutica seja cancelada em virtude de fechamento de porto determinado pela Capitania dos Portos (Marinha do Brasil) ou por razões de segurança meteorológica:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Oferece-se prioritariamente o <strong>reagendamento sem custo adicional</strong> para nova data disponível dentro do período de estada do cliente.</li>
              <li>Caso não seja viável o reagendamento, aplicam-se as diretrizes de reembolso integral ou conversão em crédito acordadas com o operador respectivo.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">2. Cancelamento Solicitado pelo Cliente</h2>
            <p>
              Prazos de antecedência mínima e eventuais retenções de sinal dependem das normas operacionais de cada prestador (embarcações compartilhadas, lanchas privadas, operadores de mergulho e city tours).
            </p>
            <p className="bg-stone-100 p-4 rounded-xl border border-stone-200">
              Essas condições específicas serão detalhadas pela equipe comercial no WhatsApp antes da confirmação da reserva.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">3. Não Comparecimento (No-Show)</h2>
            <p>
              O não comparecimento no local e horário estipulados de embarque ou busca, sem aviso prévio nos prazos informados pelo operador, enseja a perda do valor investido em virtude da reserva de vaga e custos operacionais incorridos.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
