import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { site } from "@/config/site";
import { tours, destinations, latestGuides } from "@/content";
import { cn } from "@/lib/utils";
import { BookingBand } from "./BookingBand";

const year = 2026;

/** Small column heading — the same micro-label as the rest of the site, on a hairline. */
function ColHead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-sm font-semibold text-white", className)}>{children}</p>;
}

const linkCls = "block py-1.5 text-sm text-white/60 transition-colors hover:text-white";

export function Footer() {
  const topTours = tours.slice(0, 7);
  return (
    <>
    <section aria-label="Plan your trip" className="booking-band"><BookingBand /></section>
    <footer className="site-footer bg-ink text-white">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm font-display text-xl leading-snug text-white">
            Private Taj Mahal and Golden Triangle journeys, photographed by the people who live there.
          </p>
          <address className="mt-6 space-y-1 text-sm not-italic text-white/60">
            {site.address.streetAddress && <p>{site.address.streetAddress}</p>}
            <p>{[site.address.addressLocality, site.address.postalCode].filter(Boolean).join(" ")}, {site.address.addressRegion}, India</p>
            <p className="pt-3">
              <TrackedContactLink event="tel_click" href={`tel:${site.contact.phoneE164}`} className="tabular-nums transition-colors hover:text-white">{site.contact.phoneDisplay}</TrackedContactLink>
            </p>
            <p>
              <TrackedContactLink event="email_click" href={`mailto:${site.contact.email}`} className="transition-colors hover:text-white">{site.contact.email}</TrackedContactLink>
            </p>
          </address>
          <p className="mt-5 max-w-xs text-xs leading-relaxed text-white/60">{site.contact.hoursNote}.</p>
          <div className="mt-6 flex gap-2">
            {site.social.instagram && <a href={site.social.instagram} aria-label="Instagram" className="border border-white/10 p-2.5 text-white transition-colors hover:border-white" target="_blank" rel="noopener noreferrer"><InstagramIcon /></a>}
            {site.social.facebook && <a href={site.social.facebook} aria-label="Facebook" className="border border-white/10 p-2.5 text-white transition-colors hover:border-white" target="_blank" rel="noopener noreferrer"><FacebookIcon /></a>}
            {site.social.youtube && <a href={site.social.youtube} aria-label="YouTube" className="border border-white/10 p-2.5 text-white transition-colors hover:border-white" target="_blank" rel="noopener noreferrer"><YoutubeIcon /></a>}
          </div>
        </div>

        <div>
          <ColHead>Journeys</ColHead>
          <ul className="mt-3">
            {topTours.map((t) => (
              <li key={t.slug}><Link href={`/tours/${t.slug}` as "/tours"} className={linkCls}>{t.shortTitle ?? t.title}</Link></li>
            ))}
            <li><Link href="/tours" className="mt-2 inline-block text-sm font-semibold text-highlight hover:text-white">All tours →</Link></li>
          </ul>
        </div>

        <div>
          <ColHead>Where you go</ColHead>
          <ul className="mt-3">
            {destinations.map((d) => (
              <li key={d.slug}><Link href={`/destinations/${d.slug}` as "/destinations"} className={linkCls}>{d.name}</Link></li>
            ))}
            <li><Link href="/stays" className={linkCls}>Hotels we book</Link></li>
            <li><Link href="/services" className={linkCls}>Services &amp; availability</Link></li>
          </ul>
          <ColHead className="mt-9">Reading</ColHead>
          <ul className="mt-3">
            {latestGuides(4).map((g) => (
              <li key={g.slug}><Link href={`/guides/${g.slug}` as "/guides"} className={linkCls}>{g.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <ColHead>Company</ColHead>
          <ul className="mt-3 columns-2 gap-6 lg:columns-1">
            <li><Link href="/about" className={linkCls}>About us</Link></li>
            <li><Link href="/reviews" className={linkCls}>Reviews</Link></li>
            <li><Link href="/discover" className={linkCls}>Discover</Link></li>
            <li><Link href="/for" className={linkCls}>Plan from your country</Link></li>
            <li><Link href="/tools" className={linkCls}>Free planning tools</Link></li>
            <li><Link href="/faq" className={linkCls}>FAQ</Link></li>
            <li><Link href="/plan-my-trip" className={linkCls}>Plan my trip</Link></li>
            <li><Link href="/contact" className={linkCls}>Contact</Link></li>
            <li><Link href="/privacy" className={linkCls}>Privacy policy</Link></li>
            <li><Link href="/terms" className={linkCls}>Terms &amp; cancellation</Link></li>
            <li><Link href="/credits" className={linkCls}>Photo credits</Link></li>
          </ul>
          {site.credentials.length > 0 && <ul className="mt-7 space-y-2 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/60">
            {site.credentials.map((c) => (
              <li key={c.short} className="flex gap-2"><span aria-hidden className="mt-2 h-px w-2.5 shrink-0 bg-accent" />{c.label}</li>
            ))}
          </ul>}
        </div>
      </div>

      {/* The wordmark set as a full-width rule of type — the one piece of unashamed display typography
          in the footer, and the cheapest way to make a page end deliberately rather than just stop. */}
      <div className="container-site overflow-hidden pb-6" aria-hidden>
        <p className="select-none whitespace-nowrap text-[17vw] font-extrabold leading-[0.9] tracking-[-0.05em] text-white/[0.06]">tajphotos</p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}</p>
          <p className="max-w-xl sm:text-right">Prices in USD per person unless stated. Monument tickets are set by the Archaeological Survey of India and change without notice.</p>
        </div>
      </div>
    </footer>
    </>
  );
}
