import { createFileRoute } from "@tanstack/react-router";
import {
  Tv,
  Film,
  Trophy,
  Cpu,
  CalendarClock,
  ShieldCheck,
  Smartphone,
  Headphones,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do Noma Play — 35.000+ Canais 4K, VOD e EPG";
const DESCRIPTION =
  "Descubra os diferenciais do Noma Play: interface leve, 35.000+ canais em 4K H265, filmes e séries VOD, esportes ao vivo, guia EPG e suporte humano diário.";

const BENEFITS = [
  {
    icon: Tv,
    title: "Mais de 35.000 canais organizados",
    description:
      "Canais abertos, fechados, notícias, documentários, filmes, infantis e regionais agrupados de forma clara para você encontrar tudo em segundos.",
  },
  {
    icon: Film,
    title: "Filmes e séries sob demanda (VOD)",
    description:
      "Catálogo atualizado semanalmente com lançamentos de cinema, sagas completas e temporadas de séries dubladas e legendadas.",
  },
  {
    icon: Trophy,
    title: "Futebol e esportes em alta definição",
    description:
      "Campeonatos brasileiros, torneios europeus, lutas, basquete e pay-per-view com rotas preparadas para grandes picos de audiência.",
  },
  {
    icon: Cpu,
    title: "Tecnologia H265 sem travamentos",
    description:
      "Compressão avançada que entrega nitidez 4K e Full HD consumindo menos banda de internet e reduzindo drasticamente o buffering.",
  },
  {
    icon: CalendarClock,
    title: "Guia EPG e zapping ágil",
    description:
      "Acompanhe a grade horária de cada emissora em tempo real e troque de canal com fluidez sem telas congeladas.",
  },
  {
    icon: Smartphone,
    title: "Compatibilidade total de protocolos",
    description:
      "Suporte nativo a M3U, MAG, HLS, MPEGTS e RTMP em Smart TVs Samsung, LG, Roku, Android TV, TV Box, Fire Stick, celulares e notebooks.",
  },
  {
    icon: ShieldCheck,
    title: "Controle parental na categoria +18",
    description:
      "Proteja a categoria adulto (+18) com senha PIN personalizada diretamente no aplicativo para manter a sala segura para crianças.",
  },
  {
    icon: Headphones,
    title: "Suporte humano no WhatsApp",
    description:
      "Atendimento todos os dias com especialistas reais para instalar, configurar players, otimizar a rede e renovar sua assinatura.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Benefícios do Noma Play",
          itemListElement: BENEFITS.map((b, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: b.title,
            description: b.description,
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
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Por que Noma Play"
          title={
            <>
              Recursos pensados para quem exige <span className="gradient-text">qualidade real</span>
            </>
          }
          description="Cada detalhe da nossa infraestrutura e organização de catálogo foi desenhado para entregar streaming estável no seu dia a dia."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <div className="grid size-11 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-[#2DD4BF]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#ECFEFF]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#8FB5BE]">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 aurora-panel rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="font-display text-2xl font-bold text-[#ECFEFF] sm:text-3xl">
            Veja todos esses recursos funcionando na sua tela
          </h2>
          <p className="mt-3 text-[#8FB5BE]">
            Peça agora seu teste grátis do Noma Play e comprove a velocidade dos canais e do catálogo VOD.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Benefícios Teste Grátis Noma Play"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Benefícios Assinar Noma Play"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
