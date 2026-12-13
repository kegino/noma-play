import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  Film,
  Cpu,
  CalendarClock,
  Lock,
  Headphones,
  Download,
  KeyRound,
  PlayCircle,
  ArrowRight,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { HOME_FAQ } from "@/content/faq";

const TITLE = "Noma Play — Aplicativo e Assinatura IPTV 4K Sem Travamentos";
const DESCRIPTION =
  "Conheça o Noma Play: 35.000+ canais ao vivo, filmes, séries e esportes em 4K H265 para Smart TV, Android TV, TV Box, Fire Stick e celular. Solicite teste grátis.";

const BENTO_CAPABILITIES = [
  {
    icon: Zap,
    tag: "Zapping Instantâneo",
    title: "Troca rápida de canais sem espera",
    description:
      "Interface leve projetada para abrir canais ao vivo em frações de segundo, sem menus lentos ou congelamentos ao navegar pela grade.",
  },
  {
    icon: Film,
    tag: "Biblioteca VOD",
    title: "Filmes e séries organizados por gênero",
    description:
      "Acervo sob demanda atualizado continuamente com capas, sinopses, busca ágil e opções dubladas e legendadas em alta definição.",
  },
  {
    icon: Cpu,
    tag: "Codec H265 4K",
    title: "Fluidez Ultra HD mesmo em redes comuns",
    description:
      "Compressão moderna H265 combinada com rotas otimizadas no Brasil para manter estabilidade em finais esportivas e estreias.",
  },
  {
    icon: CalendarClock,
    tag: "Guia EPG",
    title: "Programação em tempo real na tela",
    description:
      "Consulte o que está passando agora e o que vem na sequência em cada canal diretamente pelo controle remoto da sua TV.",
  },
  {
    icon: Lock,
    tag: "Controle Familiar",
    title: "Favoritos e bloqueio parental por PIN",
    description:
      "Salve seus canais preferidos no topo da tela e proteja a categoria adulto (+18) com senha personalizada para total tranquilidade.",
  },
  {
    icon: Headphones,
    tag: "Atendimento Humano",
    title: "Configuração assistida no WhatsApp",
    description:
      "Pessoas reais disponíveis todos os dias para orientar a instalação no seu aparelho, ajustar o player e tirar dúvidas sem robôs.",
  },
];

const ACTIVATION_STEPS = [
  {
    step: "01",
    icon: Download,
    title: "Instale o Noma Play no seu dispositivo",
    description:
      "Baixe o aplicativo compatível na sua Smart TV Samsung, LG, Android TV, TV Box, Fire TV Stick ou celular com orientação do nosso suporte.",
  },
  {
    step: "02",
    icon: KeyRound,
    title: "Receba seu login e teste no WhatsApp",
    description:
      "Chame nossa equipe em um toque e receba suas credenciais configuradas em poucos minutos — sem cartão de crédito e sem burocracia.",
  },
  {
    step: "03",
    icon: PlayCircle,
    title: "Assista 35.000+ canais, filmes e séries em 4K",
    description:
      "Sincronize a grade com EPG e VOD organizados e aproveite esportes ao vivo, cinema e programação completa sem travamentos.",
  },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Noma Play — Assinatura IPTV 4K",
  description: DESCRIPTION,
  image: `${SITE_URL}/og-image.webp`,
  brand: { "@type": "Brand", name: "Noma Play" },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    worstRating: "1",
    reviewCount: "6210",
  },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "BRL",
    lowPrice: "35",
    highPrice: "280",
    offerCount: "4",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/planos`,
  },
};

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/" }),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(productSchema) },
      { type: "application/ld+json", children: JSON.stringify(homeFaqSchema) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      {/* 1. Futuristic Aurora Cinema Hero */}
      <Hero />

      {/* 2. 2x3 Glass Bento App Capabilities Grid */}
      <section className="relative py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Recursos do Aplicativo"
            title={
              <>
                Tudo o que faz o <span className="gradient-text">Noma Play</span> rodar liso
              </>
            }
            description="Combinamos interface leve, organização impecável e rotas de alta capacidade para transformar sua Smart TV ou TV Box em uma central 4K."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {BENTO_CAPABILITIES.map(({ icon: Icon, tag, title, description }) => (
              <article
                key={title}
                className="group glass-card relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 size-36 rounded-full bg-cyan-400/10 blur-2xl transition-opacity group-hover:bg-teal-300/20"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="grid size-12 place-items-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-[#06B6D4]/20 to-[#2DD4BF]/10 text-[#2DD4BF]">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-teal-400/20 bg-[#051317]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#67E8F9]">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#ECFEFF]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8FB5BE]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Plans Section — Frosted Deep-Teal Pricing Deck */}
      <section id="planos" className="relative py-20 sm:py-24 border-y border-teal-400/15 bg-[#041014]/70">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos Noma Play"
            title={
              <>
                Escolha seu ciclo e ative <span className="gradient-text">hoje mesmo</span>
              </>
            }
            description="Todos os planos liberam o mesmo acervo completo com 35.000+ canais, filmes, séries, esportes e suporte humano diário."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2DD4BF] hover:text-[#67E8F9] transition-colors"
            >
              Comparar detalhes de todos os planos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. 3-Step Noma Play Activation Flow */}
      <section className="relative py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ativação Descomplicada"
            title={
              <>
                Comece a assistir em <span className="gradient-text">3 passos simples</span>
              </>
            }
            description="Sem antenas, sem técnicos na sua casa e sem contratos amarrados. Do primeiro contato ao 4K na tela em poucos minutos."
          />

          <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
            <div
              className="pointer-events-none absolute top-14 left-12 right-12 hidden h-px bg-gradient-to-r from-cyan-400/10 via-[#2DD4BF]/50 to-cyan-400/10 lg:block"
              aria-hidden="true"
            />
            {ACTIVATION_STEPS.map(({ step, icon: Icon, title, description }) => (
              <article
                key={step}
                className="relative glass-card rounded-2xl p-7 text-left transition-all hover:border-cyan-400/45"
              >
                <div className="flex items-center gap-4">
                  <div className="relative grid size-14 shrink-0 place-items-center rounded-2xl border border-cyan-400/40 bg-[#051317] text-[#2DD4BF] shadow-[0_0_24px_-8px_rgba(6,182,212,0.7)]">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-4xl font-bold tracking-tight text-cyan-400/30">
                    {step}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-[#ECFEFF]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8FB5BE]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Aurora Cyan/Teal Gradient CTA Banner */}
      <section className="py-10 sm:py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-300/35 bg-gradient-to-br from-[#083B47] via-[#072630] to-[#05171D] p-8 sm:p-12 lg:p-16 text-center shadow-[0_24px_70px_-24px_rgba(6,182,212,0.5)]">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#06B6D4]/40 to-[#2DD4BF]/35 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-[#051317]/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#67E8F9]">
                Teste Grátis Sem Compromisso
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-[#ECFEFF] sm:text-4xl lg:text-5xl">
                Experimente o <span className="gradient-text">Noma Play</span> na sua própria tela agora
              </h2>
              <p className="mt-4 text-base text-[#B6D8E0] sm:text-lg">
                Avalie a nitidez 4K, a rapidez do zapping e a organização do catálogo antes de escolher seu plano.
                Liberação imediata pelo WhatsApp.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <WhatsAppButton
                  keyword="Banner Teste Grátis Noma Play"
                  label="Pedir Teste Grátis Agora"
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Banner Assinar Noma Play"
                  label="Assinar Agora"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title={
              <>
                Perguntas sobre o <span className="gradient-text">Noma Play</span>
              </>
            }
            description="Respostas diretas sobre instalação, dispositivos compatíveis, teste grátis e funcionamento dos planos."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2DD4BF] hover:text-[#67E8F9] transition-colors"
            >
              Ver todas as perguntas frequentes
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
