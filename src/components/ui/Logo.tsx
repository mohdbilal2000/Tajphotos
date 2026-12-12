import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The mark's outline, shared with app/icon.tsx and the PNG icons: a disc (sun, lens) with the Taj cut out of it. */
export const LOGO_MARK_PATH =
  "M20 0a20 20 0 1 1-.01 0ZM12 32C12 26 16 23.5 20 15.5 24 23.5 28 26 28 32ZM19.3 16 20 8 20.7 16ZM6 32V23L7 21 8 23V32ZM32 32V23L33 21 34 23V32Z";

/** A single-colour shape, so it takes whatever `text-*` colour its parent sets. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("size-10 shrink-0 fill-current", className)}>
      <path fillRule="evenodd" d={LOGO_MARK_PATH} />
    </svg>
  );
}

/** Mark and wordmark. `tone` is the ground it sits on: dark ground gets brass and white, light ground sandstone and ink. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" translate="no" aria-label={`${site.name} home`} className={cn("group inline-flex items-center gap-3", tone === "dark" ? "text-white" : "text-ink", className)}>
      <LogoMark className={cn("size-9 transition-transform duration-500 group-hover:rotate-[-12deg]", tone === "dark" ? "text-highlight" : "text-accent")} />
      <span className="font-display text-[1.75rem] leading-none tracking-[-0.015em]">
        Taj<i className="font-light">photos</i>
      </span>
    </Link>
  );
}
