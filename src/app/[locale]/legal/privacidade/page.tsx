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
    title: locale === "pt-BR" ? "Política de Privacidade | LUMAI" : locale === "es" ? "Política de Privacidad | LUMAI" : "Privacy Policy | LUMAI",
    description: "Política de privacidade e proteção de dados pessoais da LUMAI.",
  };
}

export default async function PrivacyPage({ params }: Props) {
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
              ? "Política de Privacidade"
              : loc === "es"
              ? "Política de Privacidad"
              : "Privacy Policy"}
          </h1>
          <p className="text-sm text-stone-400 mt-2">
            {loc === "pt-BR"
              ? "Última atualização: Outubro de 2026"
              : loc === "es"
              ? "Última actualización: Octubre de 2026"
              : "Last updated: October 2026"}
          </p>
        </div>

        <div className="prose prose-stone max-w-none text-stone-700 space-y-6 text-sm sm:text-base leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">1. Identificação do Responsável</h2>
            <p>
              A <strong>LUMAI</strong> opera este sítio web como canal de informação, catálogo e captação de consultas comerciais para experiências turísticas na Região dos Lagos e no Rio de Janeiro.
            </p>
            <p className="text-xs bg-amber-50 text-amber-900 p-3 rounded-xl border border-amber-200">
              <strong>Nota legal pendente:</strong> Razão social, CNPJ, cadastro CADASTUR e endereço fiscal definitivo serão inseridos previamente ao lançamento comercial pleno da plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">2. Princípio de Minimização de Dados (LGPD)</h2>
            <p>
              Em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD), nosso sítio web opera sob o princípio de estrita minimização:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Não solicitamos dados bancários nem cartões de crédito no site.</strong> Não existe checkout nem cobrança automatizada na web.</li>
              <li><strong>Não gravamos em banco de dados os formulários preenchidos.</strong> Os dados digitados no formulário de cada excursão destinam-se exclusivamente a formatar o texto da mensagem que você voluntariamente enviará pelo WhatsApp.</li>
              <li><strong>O início da conversa é sempre voluntário:</strong> o sítio apenas abre seu aplicativo de WhatsApp com a mensagem pré-preenchida, cabendo ao usuário revisar, editar e acionar o envio.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">3. Dados de Equipamento (Mergulho)</h2>
            <p>
              Para a atividade de mergulho, o formulário web solicita medidas orientativas (tamanho de roupa de neoprene, peso aproximado e número de calçado para nadadeiras) estritamente para que o operador prepare o equipamento adequado. <strong>Não coletamos prontuários médicos nem dados sensíveis de saúde pelo site.</strong> A ficha médica e o termo de aptidão física são de responsabilidade do operador credenciado e devem ser preenchidos presencialmente no local de embarque.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">4. Comunicação pelo WhatsApp</h2>
            <p>
              Ao iniciar contato pelo WhatsApp com o número oficial <strong>+55 21 97260-4116</strong>, as interações sujeitam-se também aos termos de serviço e privacidade da plataforma WhatsApp (Meta). As tratativas comerciais, orçamentos, confirmação de vagas e orientações de pagamento são conduzidas diretamente pelo canal de atendimento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-2">5. Seus Direitos</h2>
            <p>
              Você pode, a qualquer momento, solicitar a confirmação, correção ou exclusão de dados mantidos nas conversas de atendimento comercial entrando em contato pelo canal de atendimento oficial da LUMAI.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
