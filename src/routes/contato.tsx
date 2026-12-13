import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, RefreshCw, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato Noma Play — Atendimento Humano pelo WhatsApp";
const DESCRIPTION =
  "Fale com o suporte oficial do Noma Play no WhatsApp. Atendimento humano todos os dias para teste grátis, assinatura, renovação e ajuda na instalação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "Noma Play",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a equipe <span className="gradient-text">Noma Play</span>
            </>
          }
          description="Atendimento direto e humano no WhatsApp todos os dias, sem filas intermináveis. Escolha o assunto abaixo para iniciar sua conversa."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis e Assinatura",
              d: "Quer experimentar o Noma Play em 4K ou ativar seu plano hoje? Liberamos seu login em poucos minutos.",
              k: "Teste e Assinatura Noma Play",
            },
            {
              icon: RefreshCw,
              t: "Renovação de Plano",
              d: "Seu acesso está perto de vencer? Renove mantendo sua lista de favoritos e configurações intactas.",
              k: "Renovação Noma Play",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa configurar em uma Smart TV nova, Fire Stick ou TV Box? Nossa equipe orienta cada etapa.",
              k: "Suporte Técnico Noma Play",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="glass-card flex flex-col rounded-2xl p-7">
              <div className="grid size-11 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-[#2DD4BF]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#ECFEFF]">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#8FB5BE]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 aurora-panel rounded-3xl p-10 text-center">
          <p className="text-sm font-medium text-[#2DD4BF]">Suporte humano · Todos os dias da semana</p>
          <p className="mt-2 font-display text-2xl font-bold text-[#ECFEFF] sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
