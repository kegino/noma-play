import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#051317]";

const variants = {
  primary:
    "bg-gradient-to-r from-[#06B6D4] to-[#2DD4BF] text-[#031317] shadow-[0_0_28px_-6px_rgba(6,182,212,0.7)] hover:brightness-110",
  secondary:
    "bg-[#0B2229]/90 text-[#ECFEFF] border border-cyan-400/30 hover:border-teal-300/60 hover:bg-[#0F2E38]",
  whatsapp:
    "bg-[#22C55E] text-[#031317] shadow-[0_0_26px_-6px_rgba(34,197,94,0.65)] hover:brightness-110",
  ghost:
    "text-[#ECFEFF] border border-teal-400/20 bg-transparent hover:bg-cyan-400/10 hover:border-cyan-400/40",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "Noma Play",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
