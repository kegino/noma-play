import { createFileRoute } from "@tanstack/react-router";
import { Download, MessageSquare, Tv, CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o Noma Play — Instalação e Ativação Passo a Passo";
const DESCRIPTION =
  "Veja como instalar e ativar o Noma Play na sua Smart TV, Android TV, TV Box, Fire Stick ou celular em menos de 5 minutos com suporte humano.";

const STEPS = [
  {
    num: "01",
    icon: Download,
    title: "Instale o aplicativo compatível",
    description:
      "Abra a loja da sua Smart TV (Samsung Tizen, LG webOS, Roku ou Android TV), TV Box, Fire Stick ou celular e instale o app indicado pela nossa equipe.",
  },
  {
    num: "02",
    icon: MessageSquare,
    title: "Solicite seu login de teste ou assinatura",
    description:
      "Envie uma mensagem no WhatsApp do Noma Play. Em poucos minutos entregamos suas credenciais configuradas para o melhor servidor da sua região.",
  },
  {
    num: "03",
    icon: Tv,
    title: "Conecte e assista em 4K sem travamentos",
    description:
      "Insira os dados no aplicativo, aguarde a sincronização automática dos 35.000+ canais, filmes e séries e aproveite com guia EPG e favoritos.",
  },
];

const DEVICES = [
  "Smart TV Samsung (Tizen)",
  "Smart TV LG (webOS)",
  "Android TV e Google TV (TCL, Sony, Philips)",
  "Roku TV e Roku Express",
  "TV Box Android e Mi Box",
  "Amazon Fire TV Stick (Lite, HD e 4K)",
  "Celulares Android e iPhone / iPad",
  "Computadores Windows, Mac e receptores MAG",
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como instalar e ativar o Noma Play",
          description: DESCRIPTION,
          step: STEPS.map((s, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: s.title,
            text: s.description,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a Passo"
          title={
            <>
              Como ativar o <span className="gradient-text">Noma Play</span> em minutos
            </>
          }
          description="Todo o processo acontece online, sem instalação de antenas ou visitas técnicas. Nossa equipe acompanha você do início ao fim."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {STEPS.map(({ num, icon: Icon, title, description }) => (
            <article key={num} className="glass-card rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <div className="grid size-12 place-items-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-[#2DD4BF]">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <span className="font-display text-3xl font-bold text-cyan-400/35">{num}</span>
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#ECFEFF]">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8FB5BE]">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="glass-card rounded-3xl p-8">
            <h2 className="font-display text-2xl font-bold text-[#ECFEFF]">
              Dispositivos compatíveis com o Noma Play
            </h2>
            <p className="mt-2 text-sm text-[#8FB5BE]">
              Suporte completo a M3U, MAG, HLS, MPEGTS e RTMP para rodar com máxima fluidez em qualquer tela.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-sm text-[#ECFEFF]/90">
              {DEVICES.map((device) => (
                <li key={device} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                  <span>{device}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="aurora-panel rounded-3xl p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]">
              Requisitos Recomendados
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#ECFEFF] sm:text-3xl">
              Internet simples já entrega imagem incrível
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8FB5BE]">
              Graças à compressão H265 do Noma Play, uma conexão a partir de 15 Mbps roda canais HD e Full HD com estabilidade, e a partir de 30 Mbps garante reprodução lisa em 4K Ultra HD.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Como Funciona Teste Grátis Noma Play"
                label="Pedir Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Como Funciona Assinar Noma Play"
                label="Assinar Agora"
                variant="primary"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
