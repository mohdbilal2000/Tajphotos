import { BadgeCheck } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The credentials, set as one compact row each. */
export function TrustWall({ className }: { className?: string }) {
  if (!site.credentials.length) return null;
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-3", className)}>
      {site.credentials.map((c) => (
        <li key={c.short} className="flex items-center gap-3 rounded-2xl bg-bg px-5 py-4 ring-1 ring-border/60">
          <BadgeCheck className="size-5 shrink-0 text-primary" aria-hidden />
          <span className="text-sm leading-relaxed text-ink">{c.label}</span>
        </li>
      ))}
    </ul>
  );
}
