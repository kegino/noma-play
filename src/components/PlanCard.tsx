import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyHint: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ canais ao vivo no Noma Play",
  "Catálogo completo de Filmes e Séries VOD",
  "Resolução 4K, Full HD, HD e SD",
  "Futebol, Esportes e Pay-Per-View ao vivo",
  "Canais Infantis e Desenhos organizados",
  "Categoria Adulto (+18) com senha opcional",
  "Áudio Dublado e Legendado disponíveis",
  "Rotas anti-travamento com codec H265",
  "Compatível M3U, MAG, HLS, MPEGTS e RTMP",
  "Suporte humano diário pelo WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso completo",
    monthlyHint: "Sem fidelidade",
    keyword: "Plano Mensal Noma Play",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    period: "3 meses de acesso completo",
    monthlyHint: "Equivale a R$33,33/mês",
    keyword: "Plano Trimestral Noma Play",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso completo",
    monthlyHint: "Equivale a R$28,33/mês",
    keyword: "Plano Semestral Noma Play",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    period: "12 meses de acesso completo",
    monthlyHint: "Equivale a R$25,00/mês",
    keyword: "Plano Anual Noma Play",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5",
        plan.featured
          ? "border border-[#06B6D4]/70 bg-gradient-to-b from-[#0C313B] via-[#0B2229] to-[#07181E] shadow-[0_0_45px_-12px_rgba(6,182,212,0.55)]"
          : "border border-teal-400/20 bg-[#0B2229]/80 backdrop-blur-xl hover:border-cyan-400/45",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#06B6D4] to-[#2DD4BF] px-3.5 py-1 text-xs font-bold text-[#031317] shadow-[0_0_24px_-4px_rgba(6,182,212,0.85)]">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="border-b border-teal-400/15 pb-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]">
          Noma Play {plan.name}
        </p>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span className="font-display text-5xl font-bold tracking-tight text-[#ECFEFF]">
            {plan.price}
          </span>
        </div>
        <p className="mt-2 text-sm text-[#8FB5BE]">{plan.period}</p>
        <span className="mt-2.5 inline-block rounded-full border border-cyan-400/20 bg-[#051317]/75 px-3 py-0.5 text-xs font-medium text-[#67E8F9]">
          {plan.monthlyHint}
        </span>
      </header>

      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-cyan-400/15 text-[#2DD4BF]">
              <Check className="size-3" aria-hidden="true" />
            </span>
            <span className="text-[#8FB5BE] leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} Noma Play`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
