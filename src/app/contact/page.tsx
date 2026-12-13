import { WhatsappIcon } from "@/components/ui/BrandIcons";
import type { Metadata } from "next";
import {Mail, Phone, MapPin, Clock} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { ButtonLink } from "@/components/ui/Button";
import { site, defaultWhatsappMessage } from "@/config/site";
import { buildMetadata, graph, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({ title: "Contact Our Agra Team: WhatsApp, Phone, Email", description: `Reach the ${site.name} team in Agra by WhatsApp, phone or email, or send your dates through our trip-planning form. We reply in about 15 minutes.`, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph({ ...webPageJsonLd({ path: "/contact", type: "ContactPage", name: `Contact ${site.name}`, description: `Reach ${site.name} by WhatsApp, phone or email.` }), mainEntity: { "@id": `${site.url}/#organization` } })} />
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Get in touch"
        title="Contact us"
        text="WhatsApp is fastest and gets you a person, not a ticket number."
      />
      <Section>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative rounded-[2rem] bg-surface p-7 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98]">
            <WhatsappIcon className="size-6 text-whatsapp-ink" />
            <p className="mt-3 font-semibold text-ink">WhatsApp</p>
            <p className="mt-1 text-sm text-muted">Fastest response, {site.contact.hoursNote.toLowerCase()}</p>
            <WhatsAppLink message={defaultWhatsappMessage} event="whatsapp_click_contact_page" className="btn-whatsapp mt-4 w-full justify-center after:absolute after:inset-0 after:rounded-[2rem] after:content-['']">Chat now</WhatsAppLink>
          </div>
          <div className="relative rounded-[2rem] bg-surface p-7 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98]">
            <Phone className="size-6 text-primary" aria-hidden />
            <p className="mt-3 font-semibold text-ink">Phone</p>
            <TrackedContactLink event="tel_click" href={`tel:${site.contact.phoneE164}`} className="mt-1 block text-sm text-muted after:absolute after:inset-0 after:rounded-[2rem] after:content-[''] hover:text-ink">{site.contact.phoneDisplay}</TrackedContactLink>
          </div>
          <div className="relative rounded-[2rem] bg-surface p-7 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98]">
            <Mail className="size-6 text-primary" aria-hidden />
            <p className="mt-3 font-semibold text-ink">Email</p>
            <TrackedContactLink event="email_click" href={`mailto:${site.contact.email}`} className="mt-1 block text-sm text-muted after:absolute after:inset-0 after:rounded-[2rem] after:content-[''] hover:text-ink">{site.contact.email}</TrackedContactLink>
          </div>
          <div className="relative rounded-[2rem] bg-surface p-7 transition-transform duration-500 hover:-translate-y-1 active:scale-[0.98]">
            <MapPin className="size-6 text-primary" aria-hidden />
            <p className="mt-3 font-semibold text-ink">Office</p>
            <a href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`${site.address.streetAddress ?? ""} ${site.address.addressLocality} ${site.address.postalCode ?? ""}`.trim())}`} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-muted after:absolute after:inset-0 after:rounded-[2rem] after:content-[''] hover:text-ink">{[site.address.streetAddress, site.address.addressLocality, site.address.postalCode].filter(Boolean).join(", ")}, India</a>
          </div>
        </div>
        <div className="mt-8 flex items-center gap-2 text-sm text-muted"><Clock className="size-4" aria-hidden /> {site.contact.hoursNote}</div>
        <div className="mt-10"><ButtonLink href="/plan-my-trip">Use the trip-planning form instead</ButtonLink></div>
      </Section>
    </>
  );
}
