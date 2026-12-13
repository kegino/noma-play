import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis Noma Play — Peça no WhatsApp e Avalie em 4K";
const DESCRIPTION =
  "Solicite seu teste grátis do Noma Play pelo WhatsApp e experimente 35.000+ canais, filmes, séries e esportes em 4K H265 sem cartão e sem compromisso.";

const INCLUDES = [
  "Liberação rápida direto no WhatsApp em poucos minutos",
  "Acesso a mais de 35.000 canais ao vivo em 4K, Full HD e HD",
  "Catálogo VOD com filmes recentes e séries dubladas e legendadas",
  "Futebol, esportes ao vivo e canais pay-per-view incluídos",
  "Compatível com Smart TV, Android TV, TV Box, Fire Stick e celular",
  "Acompanhamento humano para instalar e configurar o aplicativo",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Teste Grátis Noma Play"
              title={
                <>
                  Avalie o Noma Play na sua TV <span className="gradient-text">sem pagar nada</span>
                </>
              }
              description="Antes de assinar qualquer plano, comprove na prática a nitidez 4K, a rapidez do zapping e a estabilidade da nossa lista na sua internet."
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#8FB5BE]">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#2DD4BF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Solicitar Teste Grátis Noma Play"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar Agora Página Teste Noma Play"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="aurora-panel rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2DD4BF]">
              Liberação Imediata
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#ECFEFF] sm:text-3xl">
              3 passos para começar seu teste agora
            </h2>
            <ol className="mt-6 space-y-5 text-sm text-[#8FB5BE]">
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cyan-400/20 font-display text-xs font-bold text-[#67E8F9]">
                  1
                </span>
                <span>
                  Toque em <strong className="text-[#ECFEFF]">Solicitar Teste Grátis</strong> para abrir nosso atendimento oficial no WhatsApp.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cyan-400/20 font-display text-xs font-bold text-[#67E8F9]">
                  2
                </span>
                <span>
                  Informe qual aparelho você usa (Smart TV, TV Box, Fire Stick ou celular) para receber o tutorial exato e o login.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cyan-400/20 font-display text-xs font-bold text-[#67E8F9]">
                  3
                </span>
                <span>
                  Conecte no aplicativo e navegue livremente por canais ao vivo, esportes, filmes e séries em 4K.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
