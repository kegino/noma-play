import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — Noma Play";
const DESCRIPTION =
  "Política de Privacidade do Noma Play: transparência sobre coleta mínima de dados, cookies e direitos previstos na LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#ECFEFF] sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-[#8FB5BE]">Última atualização: 12 de outubro de 2026</p>

        <div className="mt-8 space-y-6 text-[#B5D2DA] leading-relaxed">
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">1. Dados coletados</h2>
            <p className="mt-2 text-sm sm:text-base">
              No Noma Play, coletamos apenas as informações estritamente necessárias para ativação e suporte da sua conta: nome, número de WhatsApp, e-mail (quando informado) e confirmação do pagamento enviada pelo processador financeiro. Não armazenamos números de cartão de crédito em nossos servidores.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">2. Finalidade do uso</h2>
            <p className="mt-2 text-sm sm:text-base">
              Os dados são usados exclusivamente para envio de credenciais de teste ou assinatura, atendimento técnico, orientações de instalação e avisos relacionados ao funcionamento do Noma Play. Não vendemos nem compartilhamos seus dados com terceiros para fins publicitários.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">3. Cookies e métricas</h2>
            <p className="mt-2 text-sm sm:text-base">
              Utilizamos cookies essenciais para o carregamento adequado do site e medições agregadas de audiência voltadas à melhoria de desempenho e navegação.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">4. Direitos do titular (LGPD)</h2>
            <p className="mt-2 text-sm sm:text-base">
              Conforme a Lei Geral de Proteção de Dados (LGPD), você pode solicitar a consulta, atualização ou exclusão dos seus dados de contato a qualquer momento por meio do nosso WhatsApp oficial.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">5. Canal de contato</h2>
            <p className="mt-2 text-sm sm:text-base">
              Dúvidas sobre privacidade ou proteção de dados podem ser encaminhadas diretamente pelo WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
