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
    title:
      locale === "pt-BR"
        ? "Créditos Fotográficos | LUMAI"
        : locale === "es"
        ? "Créditos Fotográficos | LUMAI"
        : "Photo Credits | LUMAI",
    description: "Créditos, fontes e licenças das fotografias e mídias visuais utilizadas no portal LUMAI.",
  };
}

export default async function CreditosPage({ params }: Props) {
  const { locale } = await params;
  const loc = locale as Locale;
  setRequestLocale(locale);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200/80 shadow-sm space-y-8">
        <div>
          <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">
            {loc === "pt-BR" ? "Transparência e Autoria" : loc === "es" ? "Transparencia y Autoría" : "Transparency & Authorship"}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2">
            {loc === "pt-BR"
              ? "Créditos Fotográficos e Recursos Visuais"
              : loc === "es"
              ? "Créditos Fotográficos y Recursos Visuales"
              : "Photo Credits & Visual Assets"}
          </h1>
          <p className="text-sm text-stone-400 mt-2">
            {loc === "pt-BR" ? "Atualizado: Outubro de 2026" : loc === "es" ? "Actualizado: Octubre de 2026" : "Updated: October 2026"}
          </p>
        </div>

        <div className="prose prose-stone max-w-none text-stone-700 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            {loc === "pt-BR"
              ? "A LUMAI valoriza a autoria e os direitos de propriedade intelectual de fotógrafos e criadores de conteúdo que registram as belezas da Região dos Lagos e do Rio de Janeiro. Abaixo detalhamos as fontes e licenças das fotografias e recursos incorporados ao portal:"
              : loc === "es"
              ? "LUMAI valora la autoría y los derechos de propiedad intelectual de fotógrafos y creadores que retratan las bellezas de la Região dos Lagos y Río de Janeiro. A continuación detallamos las fuentes y licencias de las fotografías y recursos incorporados al portal:"
              : "LUMAI honors the authorship and intellectual property rights of photographers and visual artists capturing the wonders of the Região dos Lagos and Rio de Janeiro. Below are the sources and licenses for visual assets on this platform:"}
          </p>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h2 className="text-base font-bold text-stone-900 mb-1">
                {loc === "pt-BR" ? "Fotografia Principal do Hero (Praia do Forno, Arraial do Cabo)" : loc === "es" ? "Fotografía Principal del Hero (Praia do Forno, Arraial do Cabo)" : "Hero Main Photograph (Praia do Forno, Arraial do Cabo)"}
              </h2>
              <p className="text-xs text-stone-600 mb-2">
                Fotógrafo: <strong>Willian Justen de Freitas</strong> (@willianjusten).
              </p>
              <p className="text-xs text-stone-500">
                Licença: Unsplash License (livre para uso comercial e não-comercial com atribuição espontânea).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h2 className="text-base font-bold text-stone-900 mb-1">
                {loc === "pt-BR" ? "Fotografias das Excursões e Destinos" : loc === "es" ? "Fotografías de las Excursiones y Destinos" : "Tours and Destinations Photographs"}
              </h2>
              <p className="text-xs text-stone-600 mb-2">
                {loc === "pt-BR"
                  ? "Imagens de arquivo próprio dos operadores locais parceiros da LUMAI em Arraial do Cabo, Cabo Frio, Armação dos Búzios e Rio de Janeiro."
                  : loc === "es"
                  ? "Imágenes de archivo propio de los operadores locales asociados a LUMAI en Arraial do Cabo, Cabo Frio, Armação dos Búzios y Río de Janeiro."
                  : "Original archive imagery provided by local partner operators in Arraial do Cabo, Cabo Frio, Búzios, and Rio de Janeiro."}
              </p>
              <p className="text-xs text-stone-500">
                Licença: Uso comercial autorizado para divulgação turística na plataforma LUMAI.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h2 className="text-base font-bold text-stone-900 mb-1">
                {loc === "pt-BR" ? "Identidade Visual e Logotipo LUMAI" : loc === "es" ? "Identidad Visual y Logotipo LUMAI" : "Visual Identity and LUMAI Logo"}
              </h2>
              <p className="text-xs text-stone-600 mb-2">
                {loc === "pt-BR"
                  ? "Propriedade e direitos reservados exclusivamente à marca comercial LUMAI."
                  : loc === "es"
                  ? "Propiedad y derechos reservados exclusivamente a la marca comercial LUMAI."
                  : "Proprietary design, strictly reserved to the LUMAI commercial brand."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
