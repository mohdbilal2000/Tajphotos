import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqList } from "@/components/content/RichText";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, faqJsonLd, graph, webPageJsonLd } from "@/lib/seo";
import { faqGroups } from "@/content/faqs";
import { JumpNav } from "@/components/ui/JumpNav";

export const metadata: Metadata = buildMetadata({ title: "India & Taj Mahal Tour FAQ for US and EU Visitors", description: "Visa and e-Arrival card, deposits, hidden charges, cars and drivers, vaccines, tiger safaris and Taj Mahal tickets, answered for US and European travellers.", path: "/faq" });

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph(webPageJsonLd({ path: "/faq", name: "Frequently asked questions", description: "Answers on Taj Mahal tickets, timings, Friday closures, visas and booking." }), faqJsonLd(faqGroups.flatMap((g) => g.faqs)))} />
      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="Questions"
        title="India tour questions from US and European travellers"
        text="Tickets, timings, closures, safety, payments and cancellations, answered in the first sentence."
      />
      <JumpNav label="FAQ topics" items={faqGroups.map((g) => ({ id: g.id, label: g.title, count: g.faqs.length }))} />
      {faqGroups.map((g) => (
        <Section key={g.id} id={g.id} className="scroll-mt-32 !py-8 sm:!py-12 lg:scroll-mt-36">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 font-display text-3xl text-ink">{g.title}</h2>
            <FaqList items={g.faqs} />
          </div>
        </Section>
      ))}
    </>
  );
}
