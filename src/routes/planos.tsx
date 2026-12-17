import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Tv, Zap } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Planos Noma Play — Assinatura IPTV 4K a partir de R$35/mês";
const DESCRIPTION =
  "Confira os planos Noma Play: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. 35.000+ canais ao vivo, filmes, séries e esportes em 4K H265.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos Noma Play",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `Noma Play ${p.name}`,
            price: p.price.replace("R$", ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos Noma Play"
          title={
            <>
              O mesmo catálogo 4K completo <span className="gradient-text">em todos os ciclos</span>
            </>
          }
          description="Escolha a duração que faz mais sentido para sua rotina — sem fidelidade, sem letras miúdas e com liberação rápida."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Zap,
              title: "Ativação imediata",
              text: "Após a confirmação, enviamos suas credenciais do Noma Play e orientamos a instalação completa.",
            },
            {
              icon: Tv,
              title: "Multidispositivos",
              text: "Funciona em Smart TV Samsung, LG, Roku, Android TV, TV Box, Fire TV Stick, celular e PC.",
            },
            {
              icon: ShieldCheck,
              title: "Sem renovação automática",
              text: "Você tem controle total: nenhuma cobrança surpresa no cartão ao final do ciclo contratado.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass-card rounded-2xl p-6">
              <div className="grid size-10 place-items-center rounded-xl bg-cyan-400/15 text-[#2DD4BF]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#ECFEFF]">{title}</h2>
              <p className="mt-2 text-sm text-[#8FB5BE]">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 aurora-panel rounded-3xl p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl font-bold text-[#ECFEFF] sm:text-3xl">
            Quer testar antes de escolher seu plano?
          </h2>
          <p className="mt-3 text-[#8FB5BE]">
            Converse com nossa equipe no WhatsApp, receba um teste grátis e comprove a estabilidade do Noma Play na sua TV.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Dúvidas sobre Planos Noma Play"
              label="Falar com Atendente"
              variant="whatsapp"
            />
            <WhatsAppButton
              keyword="Teste Grátis Página Planos Noma Play"
              label="Solicitar Teste Grátis"
              variant="primary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
