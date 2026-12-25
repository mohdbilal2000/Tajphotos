import { tours, destinations, guides } from "@/content";
import { absoluteUrl } from "@/lib/utils";
import { destinationMarkdown, guideMarkdown, tourMarkdown } from "@/lib/markdown";

/** Every tour, guide and destination as Markdown, prerendered. Reached as `<page URL>.md` through a rewrite. */
const render: Record<string, (slug: string) => string | undefined> = {
  tours: (s) => { const t = tours.find((x) => x.slug === s); return t && tourMarkdown(t); },
  guides: (s) => { const g = guides.find((x) => x.slug === s); return g && guideMarkdown(g); },
  destinations: (s) => { const d = destinations.find((x) => x.slug === s); return d && destinationMarkdown(d); },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...tours.map((t) => ({ type: "tours", slug: `${t.slug}.md` })),
    ...guides.map((g) => ({ type: "guides", slug: `${g.slug}.md` })),
    ...destinations.map((d) => ({ type: "destinations", slug: `${d.slug}.md` })),
  ];
}

export async function GET(_request: Request, { params }: { params: Promise<{ type: string; slug: string }> }) {
  const { type, slug: file } = await params;
  const slug = file.replace(/\.md$/, "");
  const body = render[type]?.(slug);
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
      // The HTML page stays the one search engines index; this copy is for agents that fetch it directly.
      link: `<${absoluteUrl(`/${type}/${slug}`)}>; rel="canonical"`,
      "x-robots-tag": "noindex, follow",
    },
  });
}
