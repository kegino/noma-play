import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyan-400/20 bg-[#040F13]">
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#2DD4BF]/60 to-transparent"
        aria-hidden="true"
      />
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.webp"
                alt="Logo Noma Play"
                title="Noma Play"
                width={42}
                height={42}
                loading="lazy"
                decoding="async"
                className="size-10 ring-cyan-400/40 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
              />
              <div>
                <span className="font-display text-xl font-bold text-[#ECFEFF]">
                  Noma <span className="text-[#2DD4BF]">Play</span>
                </span>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8FB5BE]">
                  Streaming 4K &amp; IPTV
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#8FB5BE]">
              Experiência de TV ao vivo, filmes e séries sob demanda no aplicativo Noma Play com
              rotas H265 otimizadas, guia EPG completo e suporte humano todos os dias no WhatsApp.
            </p>
            <div className="mt-5">
              <WhatsAppButton
                keyword="Atendimento Rodapé Noma Play"
                label="Falar no WhatsApp"
                variant="whatsapp"
                size="sm"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8FB5BE]">
              <li><Link to="/" className="hover:text-[#ECFEFF] transition-colors">Início</Link></li>
              <li><Link to="/planos" className="hover:text-[#ECFEFF] transition-colors">Planos Noma Play</Link></li>
              <li><Link to="/beneficios" className="hover:text-[#ECFEFF] transition-colors">Benefícios</Link></li>
              <li><Link to="/como-funciona" className="hover:text-[#ECFEFF] transition-colors">Como Funciona</Link></li>
              <li><Link to="/teste" className="hover:text-[#ECFEFF] transition-colors">Teste Grátis</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
              Central &amp; Conteúdo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8FB5BE]">
              <li><Link to="/blog" className="hover:text-[#ECFEFF] transition-colors">Blog e Tutoriais</Link></li>
              <li><Link to="/faq" className="hover:text-[#ECFEFF] transition-colors">Perguntas Frequentes</Link></li>
              <li><Link to="/contato" className="hover:text-[#ECFEFF] transition-colors">Suporte e Contato</Link></li>
              <li><Link to="/politica-de-privacidade" className="hover:text-[#ECFEFF] transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/termos-de-uso" className="hover:text-[#ECFEFF] transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
              Protocolos &amp; Suporte
            </h3>
            <p className="mt-4 text-sm text-[#8FB5BE]">
              Compatível com Smart TV Samsung, LG, Android TV, TV Box, Fire TV Stick, celulares Android e iOS.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["H265", "4K", "M3U", "MAG", "HLS", "MPEGTS", "RTMP"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-teal-400/20 bg-[#0B2229] px-2 py-0.5 text-[11px] font-medium text-[#67E8F9]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#8FB5BE]">
              WhatsApp Oficial: <strong className="text-[#ECFEFF]">{WHATSAPP_DISPLAY}</strong>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-teal-400/15 pt-6 text-xs text-[#8FB5BE] sm:flex-row">
          <p>© {year} Noma Play — Todos os direitos reservados.</p>
          <p>nomaplay.site · Atendimento humano todos os dias</p>
        </div>
      </div>
    </footer>
  );
}
