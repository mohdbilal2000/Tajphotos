"use client";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import {ShieldCheck, BadgePercent, Clock3} from "lucide-react";
import type { Tour } from "@/content/types";
import { Price } from "@/components/ui/Price";
import { CurrencySwitcher } from "@/components/ui/CurrencySwitcher";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/config/site";
import { startingPrice, startingBasis, isQuoteOnly, CUSTOM_QUOTE_LINE } from "@/lib/tour";

export function BookingCard({ tour }: { tour: Tour }) {
  const message = `Hi ${site.name}! I'd like to check availability for "${tour.title}". My dates: ___. Number of travellers: ___.`;
  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div>
          {isQuoteOnly(tour) ? (
            <>
              <p className="text-xs tracking-wide text-muted">Tailor-made</p>
              <p className="font-display text-3xl font-semibold text-accent">Custom quote</p>
            </>
          ) : (
            <>
          <p className="text-xs tracking-wide text-muted">Starting from</p>
          <p className="font-display text-3xl font-semibold text-accent"><Price usd={startingPrice(tour)} showUsdReference /></p>
          <p className="text-xs text-muted">{/per day/i.test(tour.priceNote) ? "per day" : "per person"}{startingBasis(tour) && startingBasis(tour) !== "per day" ? `, ${startingBasis(tour)}` : ""}</p>
            </>
          )}
          <p className="mt-2 max-w-[16rem] text-xs text-ink/70">{CUSTOM_QUOTE_LINE}</p>
        </div>
        <CurrencySwitcher />
      </div>

      <ul className="mt-5 space-y-2 text-sm text-ink/85">
        <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" aria-hidden /> {tour.cancellation}</li>
        <li className="flex items-center gap-2"><BadgePercent className="size-4 text-success" aria-hidden /> No hidden costs, no shopping stops</li>
        <li className="flex items-center gap-2"><Clock3 className="size-4 text-success" aria-hidden /> {site.contact.hoursNote}</li>
      </ul>

      <div className="mt-6 flex flex-col gap-3">
        <WhatsAppLink message={message} event="whatsapp_click_booking_card" className="btn-whatsapp w-full">
          <WhatsappIcon className="size-4" /> Check availability on WhatsApp
        </WhatsAppLink>
        <ButtonLink href="/plan-my-trip" variant="secondary" className="w-full">Get my custom quote</ButtonLink>
      </div>
      {tour.rating && (
        <p className="mt-4 text-center text-xs text-muted">★ {tour.rating.value.toFixed(1)} from {tour.rating.count} travellers</p>
      )}
    </div>
  );
}
