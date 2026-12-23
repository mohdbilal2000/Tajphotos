import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { site } from "@/config/site";
import { InlineText } from "@/components/content/RichText";
import { cn } from "@/lib/utils";

/**
 * The closing panel: ink ground, brass micro-label, one display line, two ways to start. The two
 * blurred colour orbs the previous version used as decoration are gone — they were the single most
 * "generated landing page" element on the site, and an ink panel with a hairline rail says premium
 * on its own.
 */
export function CtaCard({
  title,
  text,
  tourSlug,
  label,
  className,
  headingLevel: Heading = "h2",
}: {
  title: string;
  text?: string;
  tourSlug?: string;
  label?: string;
  className?: string;
  /**
   * CtaCard is always its own top-level page section (every call site wraps it in its own
   * <Section>, a sibling of the page's other <h2> sections, never nested under one) — so h2 is
   * correct everywhere except inline use inside RichText's long-form article body, where a
   * preceding h2 subsection makes h3 the right level instead. Defaults to h2.
   */
  headingLevel?: "h2" | "h3";
}) {
  const msg = `Hi ${site.name}! I'm interested in ${tourSlug ? `the ${tourSlug.replace(/-/g, " ")}` : "planning a trip"}. Could you help?`;
  return (
    <aside data-closing-cta={Heading === "h2" || undefined} className={cn("overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-10", className)}>
      <div className="grid gap-6">
        <div>
          <Heading className="!mt-0 max-w-2xl !font-display text-display-3 !font-light !text-white">{title}</Heading>
          {text && (
            <p className="mt-3 max-w-xl !text-[0.9375rem] leading-relaxed !text-white/75">
              <InlineText text={text} />
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <WhatsAppLink message={msg} event="whatsapp_click_cta" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold !text-ink !no-underline transition hover:-translate-y-0.5">
            Chat on WhatsApp
          </WhatsAppLink>
          <ButtonLink href={tourSlug ? (`/tours/${tourSlug}` as "/tours") : "/plan-my-trip"} variant="secondary" className="!rounded-full !border-white/30 !bg-white !px-6 !py-3.5 !text-ink !no-underline">
            {label ?? (tourSlug ? "See this tour" : "Plan my trip")} <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </aside>
  );
}
