import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Planos", to: "/planos" },
  { label: "Benefícios", to: "/beneficios" },
  { label: "Como Funciona", to: "/como-funciona" },
  { label: "Teste Grátis", to: "/teste" },
  { label: "FAQ", to: "/faq" },
  { label: "Blog", to: "/blog" },
  { label: "Contato", to: "/contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-400/15 bg-[#051317]/80 backdrop-blur-xl">
      {/* Subtle bioluminescent top line */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#06B6D4]/70 to-transparent"
        aria-hidden="true"
      />
      <div className="container-page flex h-[70px] items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-full pr-2"
          aria-label="Noma Play — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logo Noma Play"
            title="Noma Play — Aplicativo e Assinatura IPTV 4K"
            width={40}
            height={40}
            decoding="async"
            className="size-10 rounded-full ring-2 ring-cyan-400/40 shadow-[0_0_20px_-4px_rgba(6,182,212,0.7)] transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#ECFEFF]">
              Noma <span className="text-[#2DD4BF]">Play</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8FB5BE]">
              IPTV 4K Ultra
            </span>
          </div>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/"
                : pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-cyan-400/15 text-[#2DD4BF] ring-1 ring-cyan-400/30"
                    : "text-[#8FB5BE] hover:bg-cyan-400/10 hover:text-[#ECFEFF]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <WhatsAppButton
            keyword="Teste Grátis Noma Play"
            label="Teste Grátis"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="grid size-10 place-items-center rounded-full border border-teal-400/25 bg-[#0B2229]/80 text-[#ECFEFF] transition-colors hover:border-cyan-400/50 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-cyan-400/15 bg-[#051317]/95 backdrop-blur-2xl lg:hidden">
          <nav aria-label="Menu mobile" className="container-page flex flex-col gap-1 py-4">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    active
                      ? "bg-cyan-400/15 text-[#2DD4BF] border border-cyan-400/25"
                      : "text-[#8FB5BE] hover:bg-[#0B2229] hover:text-[#ECFEFF]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-teal-400/15">
              <WhatsAppButton
                keyword="Teste Grátis Noma Play Mobile"
                label="Solicitar Teste Grátis"
                variant="primary"
                className="w-full"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
