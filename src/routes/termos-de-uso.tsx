import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — Noma Play";
const DESCRIPTION =
  "Termos de Uso do Noma Play: regras de contratação, vigência dos planos, uso individual de credenciais e política de suporte.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#ECFEFF] sm:text-5xl">Termos de Uso</h1>
        <p className="mt-4 text-sm text-[#8FB5BE]">Última atualização: 12 de outubro de 2026</p>

        <div className="mt-8 space-y-6 text-[#B5D2DA] leading-relaxed">
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">1. Aceitação das condições</h2>
            <p className="mt-2 text-sm sm:text-base">
              Ao solicitar um teste grátis ou contratar qualquer plano do Noma Play, o usuário declara estar ciente e de acordo com estes Termos de Uso e com a nossa Política de Privacidade.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">2. Escopo do serviço</h2>
            <p className="mt-2 text-sm sm:text-base">
              O Noma Play disponibiliza acesso a listas de canais ao vivo e conteúdos sob demanda via internet durante o período exato do plano contratado (Mensal, Trimestral, Semestral ou Anual).
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">3. Uso individual das credenciais</h2>
            <p className="mt-2 text-sm sm:text-base">
              O login e a senha fornecidos são pessoais e intransferíveis. O compartilhamento indevido ou uso simultâneo acima do contratado pode gerar instabilidade ou suspensão preventiva do acesso.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">4. Pagamento e renovação</h2>
            <p className="mt-2 text-sm sm:text-base">
              A liberação ocorre após a confirmação do pagamento no ambiente de checkout. Não há cobrança recorrente automática; a renovação depende sempre da escolha expressa do cliente ao final do período.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">5. Suporte técnico</h2>
            <p className="mt-2 text-sm sm:text-base">
              Oferecemos atendimento humano diário via WhatsApp para orientar instalação, configuração em dispositivos compatíveis e resolução de dúvidas operacionais.
            </p>
          </section>
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFEFF]">6. Atualizações deste documento</h2>
            <p className="mt-2 text-sm sm:text-base">
              Estes termos podem ser atualizados sempre que necessário para refletir melhorias operacionais ou exigências legais, passando a vigorar a partir de sua publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
