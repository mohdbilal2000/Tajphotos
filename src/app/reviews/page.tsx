import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { TestimonialGrid } from "@/components/sections/Testimonial";
import { StatStrip } from "@/components/sections/StatStrip";
import { CtaCard } from "@/components/sections/CtaCard";
import { reviews } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Traveller Reviews of TajPhotos Tours in India",
  description: site.stats.ratingVerified
    ? "Genuine traveller reviews from Google and TripAdvisor."
    : "TajPhotos is a new Agra tour company. Reviews from our first travellers will appear here, unedited.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        image="taj-mahal-sunrise-2"
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
        eyebrow="Reviews"
        title="Traveller reviews"
      />
      <Section><StatStrip /></Section>
      <Section tone="surface">
        {reviews.length > 0 ? <TestimonialGrid reviews={reviews} /> : (
          <p className="mx-auto max-w-md text-center text-muted">
            We&apos;re just getting this page set up with real reviews from past travellers. If you&apos;ve toured with us,{" "}
            <a href="/review" className="link">leave one here</a> — it&apos;ll be one of the first.
          </p>
        )}
      </Section>
      <Section><CtaCard title="Ready to write your own review?" text="Book a tour with us and tell us how it went." className="mx-auto" /></Section>
    </>
  );
}
