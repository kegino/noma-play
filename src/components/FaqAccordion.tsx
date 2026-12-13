import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden",
              isOpen
                ? "border-cyan-400/45 bg-[#0B2229]/95 shadow-[0_0_30px_-14px_rgba(6,182,212,0.5)]"
                : "border-teal-400/20 bg-[#0B2229]/65 hover:border-cyan-400/35",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left transition-colors"
            >
              <span className="font-display text-base font-semibold text-[#ECFEFF] sm:text-lg">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all",
                  isOpen
                    ? "border-cyan-400/50 bg-cyan-400/15 text-[#2DD4BF] rotate-180"
                    : "border-teal-400/20 bg-[#051317]/60 text-[#8FB5BE]",
                )}
              >
                <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-teal-400/15 px-5 py-4 sm:px-6 sm:pb-5 text-sm sm:text-base text-[#8FB5BE] leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
