import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides, getGuide, relatedTours as relatedToursFn, relatedGuides as relatedGuidesFn, getTeamMember, guidesForCategory } from "@/content";
import { getImage } from "@/content/images";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RichText, FaqList } from "@/components/content/RichText";
import { TourCardRow } from "@/components/tours/TourCard";
import { ArticleCard } from "@/components/guides/ArticleCard";
import { CtaCard } from "@/components/sections/CtaCard";
import { ReaderControls } from "@/components/guides/ReaderControls";
import { JsonLd } from "@/components/JsonLd";
import { slugify } from "@/lib/utils";
import Link from "next/link";
import { buildMetadata, articleJsonLd, faqJsonLd, graph, webPageJsonLd } from "@/lib/seo";
import { absoluteUrl, blockWordCount, formatDate, readingTime } from "@/lib/utils";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  const img = getImage(g.heroImage);
  return buildMetadata({ title: g.title, description: g.summary, path: `/guides/${g.slug}`, image: img.src.src, imageAlt: img.alt, type: "article", publishedTime: g.datePublished, modifiedTime: g.dateModified, keywords: g.keywords, authors: [getTeamMember(g.author).name], section: g.category.replace(/-/g, " ") });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const heroImg = getImage(g.heroImage);
  const author = getTeamMember(g.author);
  const words = blockWordCount(g.body);
  const related = relatedToursFn(g.relatedTours);
  // Never leave a guide as an internal-linking dead end: fall back to guides in the same category.
  const explicitRelated = relatedGuidesFn(g.relatedGuides);
  const relatedArticles = explicitRelated.length ? explicitRelated : guidesForCategory(g.category).filter((x) => x.slug !== g.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={graph(
          webPageJsonLd({ path: `/guides/${g.slug}`, name: g.title, description: g.summary, datePublished: g.datePublished, dateModified: g.dateModified, mainEntityId: `${absoluteUrl(`/guides/${g.slug}`)}#article` }),
          articleJsonLd(g, { image: heroImg.src.src, author, wordCount: words }),
          faqJsonLd(g.faqs),
        )}
      />

      <div aria-hidden className="read-progress" />

      <header className="relative isolate flex min-h-[56svh] items-end overflow-hidden bg-ink">
        <Image src={heroImg.src} alt={heroImg.alt} preload fetchPriority="high" sizes="(max-width: 640px) 150vw, 100vw" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
        <div className="container-site relative pb-12 pt-28 text-white">
          <Breadcrumbs items={[{ name: "Guides", path: "/guides" }, { name: g.title, path: `/guides/${g.slug}` }]} light />
          <p className="mt-6 text-shadow-hero text-sm font-semibold capitalize text-highlight">{g.category.replace(/-/g, " ")} · {readingTime(words)} min read</p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] tracking-tight text-shadow-hero">{g.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{g.summary}</p>
        </div>
      </header>

      <div id="reader" data-size="m" data-mode="day" className="reader">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <aside className="hidden lg:block">
            <nav aria-label="In this guide" className="sticky top-28 text-sm">
              <p className="font-semibold text-[var(--reader-ink)]">In this guide</p>
              <ol className="reader-toc mt-3 space-y-2.5">
                {g.body.filter((b): b is Extract<typeof b, { type: "h2" }> => b.type === "h2").map((h) => (
                  <li key={h.text}><a href={`#${h.id ?? slugify(h.text)}`} className="block leading-snug text-[var(--reader-muted)] transition hover:text-[var(--reader-ink)]">{h.text}</a></li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="reader-col min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--reader-rule)] pb-5 text-sm text-[var(--reader-muted)]">
              <span>
                By <Link href={`/about#${author.slug}`} rel="author" className="font-semibold text-[var(--reader-ink)] hover:underline">{author.name}</Link>
                {" · "}Updated <time dateTime={g.dateModified}>{formatDate(g.dateModified)}</time>
              </span>
              <ReaderControls />
            </div>

            <section aria-label="In 30 seconds" className="reader-tldr mt-8">
              <p className="text-sm font-semibold text-highlight">In 30 seconds</p>
              <ol className="speakable mt-4 space-y-3">
                {g.keyTakeaways.map((k, i) => (
                  <li key={i} className="flex gap-4"><span className="font-display text-2xl leading-none text-highlight">{i + 1}</span><span>{k}</span></li>
                ))}
              </ol>
            </section>

            <RichText blocks={g.body} className="reader-body mt-10" />

            <div className="mt-14">
              <h2 className="font-display text-3xl text-[var(--reader-ink)]">Questions people ask</h2>
              <FaqList items={g.faqs} className="mt-6" />
            </div>

            {g.sources && g.sources.length > 0 && (
              <div className="mt-10 border-t border-[var(--reader-rule)] pt-6 text-sm text-[var(--reader-muted)]">
                <p className="font-semibold text-[var(--reader-ink)]">Sources</p>
                <ul className="mt-2 space-y-1">
                  {g.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.title}</a></li>)}
                </ul>
              </div>
            )}
          </article>
        </div>
      </div>

      {related.length > 0 && (
        <Section tone="surface">
          <SectionHeader eyebrow="Book the trip" title="Tours that cover this" />
          <TourCardRow tours={related} className="mt-8" />
        </Section>
      )}

      {relatedArticles.length > 0 && (
        <Section>
          <SectionHeader eyebrow="Keep reading" title="Related guides" />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">{relatedArticles.map((rg) => <ArticleCard key={rg.slug} guide={rg} />)}</div>
        </Section>
      )}

      <Section tone="surface">
        <CtaCard title="Ready to book?" text="We'll turn this into a real itinerary with dates and prices." className="mx-auto" />
      </Section>
    </>
  );
}
