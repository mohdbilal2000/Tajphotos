import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The mark: a Taj dome inside a camera lens. Single source for header, footer and any future use. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("size-10 shrink-0", className)}>
      <circle cx="20" cy="20" r="19" className="fill-highlight" />
      <circle cx="20" cy="20" r="14.5" fill="none" stroke="#141210" strokeWidth="1.6" opacity=".35" />
      <path d="M20 8.5v4M12.5 29V22.5a7.5 7.5 0 0 1 15 0V29M10 29h20M16 29v-4.5a4 4 0 0 1 8 0V29" fill="none" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Mark + bold wordmark. `tone` flips text colour for dark or light grounds. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "dark" ? "text-white" : "text-ink";
  return (
    <Link href="/" translate="no" aria-label={`${site.name} home`} className={cn("group inline-flex items-center gap-3", className)}>
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105" />
      <span className="leading-none">
        <span className={cn("block text-[1.35rem] font-extrabold tracking-[0.06em]", text)}>TAJPHOTOS</span>
        <span className={cn("mt-1 block text-[0.6875rem] font-medium tracking-[0.2em]", tone === "dark" ? "text-white/60" : "text-muted")}>AGRA · INDIA</span>
      </span>
    </Link>
  );
}
