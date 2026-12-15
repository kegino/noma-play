import { Star, Tv, Layers, Zap, ShieldCheck, Radio } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const PLATFORMS = ["Smart TV", "Android TV", "TV Box", "Fire Stick", "Celular"];

const TELEMETRY = [
  { icon: Zap, label: "Interface Leve", sub: "Zapping instantâneo" },
  { icon: Radio, label: "35.000+ Canais 4K", sub: "Codec H265 estável" },
  { icon: Layers, label: "EPG + VOD Organizado", sub: "Filmes e séries em dia" },
  { icon: ShieldCheck, label: "Ativação Rápida", sub: "Suporte humano 7 dias" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Full-bleed hero image + deep-teal directional gradient mask */}
      <div className="absolute inset-0 -z-20">
        <img
          src={heroBg}
          alt="Noma Play rodando em cinema residencial 4K com interface aurora em Smart TV"
          title="Noma Play — Aplicativo e assinatura IPTV 4K sem travamentos"
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#051317]/80 via-[#051317]/75 to-[#051317]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051317]/85 via-transparent to-[#051317]/85"
          aria-hidden="true"
        />
      </div>

      {/* Glowing Aurora top accent strip & bioluminescent atmospheric halo */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-72 w-[min(920px,95vw)] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#06B6D4]/30 via-[#2DD4BF]/25 to-[#06B6D4]/30 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-4xl text-center">
          {/* App platform chips */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-teal-400/25 bg-[#0B2229]/85 px-4 py-1.5 backdrop-blur-md">
            <Tv className="size-3.5 text-[#2DD4BF]" aria-hidden="true" />
            {PLATFORMS.map((platform, idx) => (
              <span key={platform} className="flex items-center gap-2 text-xs font-medium text-[#ECFEFF]/90">
                <span>{platform}</span>
                {idx < PLATFORMS.length - 1 && (
                  <span className="size-1 rounded-full bg-[#06B6D4]" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>

          {/* Centered AIDA Headline */}
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#ECFEFF] sm:text-6xl lg:text-[4.25rem]">
            <span className="gradient-text">Noma Play</span>: sua TV em 4K com fluidez real e zero travamentos
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#8FB5BE] sm:text-xl">
            Ative o aplicativo Noma Play com mais de{" "}
            <strong className="font-semibold text-[#ECFEFF]">35.000 canais ao vivo</strong>, filmes em lançamento,
            séries completas e esportes em 4K H265. Configuração guiada em minutos no seu aparelho.
          </p>

          {/* Dual Conversion CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Noma Play"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
              className="w-full sm:w-auto"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar Agora Noma Play"
              label="Assinar Agora"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            />
          </div>

          {/* Social Proof */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-cyan-400/20 bg-[#051317]/75 px-4 py-2 text-sm backdrop-blur-md">
            <div className="flex items-center gap-0.5 text-[#2DD4BF]" role="img" aria-label="Avaliação 4,9 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="font-semibold text-[#ECFEFF]">4,9/5</span>
            <span className="text-cyan-400/50" aria-hidden="true">•</span>
            <span className="text-[#8FB5BE]">Mais de 6.200 usuários ativos no Noma Play</span>
          </div>
        </div>

        {/* Sleek 4-Metric Frosted Teal Telemetry Strip */}
        <div className="mx-auto mt-14 max-w-5xl rounded-2xl border border-teal-400/25 bg-[#0B2229]/80 p-3 backdrop-blur-xl shadow-[0_20px_60px_-24px_rgba(6,182,212,0.35)]">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {TELEMETRY.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-xl border border-cyan-400/10 bg-[#051317]/65 px-4 py-3.5 transition-colors hover:border-cyan-400/35"
              >
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#06B6D4]/25 to-[#2DD4BF]/15 text-[#2DD4BF] ring-1 ring-cyan-400/30">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 text-left">
                  <p className="font-display text-sm font-bold text-[#ECFEFF] truncate">{label}</p>
                  <p className="text-xs text-[#8FB5BE] truncate">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
