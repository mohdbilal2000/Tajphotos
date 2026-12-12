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

/**
 * The wordmark: lowercase "tajphotos" in heavy Archivo, where the dot over the j is a brass sun.
 * The j is the dotless ȷ (latin-ext) with a drawn dot, so screen readers get "TajPhotos" from the
 * sr-only text instead. `tone` is the ground it sits on.
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" translate="no" aria-label={`${site.name} home`} className={cn("group inline-flex items-center", tone === "dark" ? "text-white" : "text-ink", className)}>
      <span className="sr-only">{site.name}</span>
      <span aria-hidden className="font-sans text-[2rem] font-extrabold leading-none tracking-[-0.04em]">
        ta
        <span className="relative inline-block">
          ȷ
          <span className={cn("absolute left-[0.075em] top-[0.02em] size-[0.19em] rounded-full transition-transform duration-500 group-hover:-translate-y-1", tone === "dark" ? "bg-highlight" : "bg-accent")} />
        </span>
        <span className="font-medium">photos</span>
      </span>
    </Link>
  );
}
