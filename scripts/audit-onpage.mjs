/**
 * On-page SEO audit across every URL in the sitemap of a running site (default: local production
 * build). Each page is scored out of 100 against one explicit checklist, so "100/100" means the
 * list below passes, not a vibe. Exits non-zero if any page is under the threshold.
 *
 * Usage: node scripts/audit-onpage.mjs [http://localhost:3111] [--min 95]
 */
const base = (process.argv[2]?.startsWith("http") ? process.argv[2] : "http://localhost:3111").replace(/\/$/, "");
const min = Number(process.argv[process.argv.indexOf("--min") + 1]) || 95;

const get = async (u) => { const r = await fetch(u, { redirect: "manual" }); return { status: r.status, html: await r.text() }; };
const attr = (tag, name) => tag.match(new RegExp(`${name}=["']([^"']*)["']`, "i"))?.[1];
const text = (h) => h.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, base));

const CHECKS = [
  ["200 OK", 10, (p) => p.status === 200],
  ["Slug: lowercase, hyphens, no underscores, ≤ 75 chars", 5, (p) => { const s = new URL(p.url).pathname; return s === s.toLowerCase() && !s.includes("_") && !s.includes("//") && s.length <= 75 && (s === "/" || !s.endsWith("/")); }],
  ["Title 25–60 characters", 10, (p) => p.title.length >= 25 && p.title.length <= 60],
  ["Meta description 70–165 characters", 10, (p) => p.desc.length >= 70 && p.desc.length <= 165],
  ["Exactly one <h1>", 10, (p) => p.h1s === 1],
  ["Self-referencing canonical", 8, (p) => p.canonical && p.canonical.replace(/\/$/, "") === `https://tajphotos.com${new URL(p.url).pathname}`.replace(/\/$/, "")],
  ["Indexable (no noindex)", 8, (p) => !/noindex/i.test(p.robots ?? "")],
  ["og:image + twitter:image", 5, (p) => p.ogImage && p.twImage],
  ["<html lang> and viewport", 4, (p) => p.lang && p.viewport],
  ["Every <img> has alt text", 6, (p) => p.imgsNoAlt === 0],
  ["Valid JSON-LD (parses, ≥ 1 block)", 6, (p) => p.ld.length > 0 && p.ldValid],
  ["Breadcrumb or WebPage schema", 3, (p) => /BreadcrumbList|WebPage|CollectionPage/.test(p.ld.join(""))],
  ["At least 3 internal links", 5, (p) => p.internal >= 3],
  ["H2 structure (content pages) or utility page", 5, (p) => p.h2s >= 1 || p.utility],
  ["Word count ≥ 250 (content pages)", 5, (p) => p.words >= 250 || p.utility],
];

const UTILITY = /^\/(privacy|terms|credits|contact|reviews|plan-my-trip)$/;
const results = [];
for (const url of urls) {
  const { status, html } = await get(url);
  const head = html.split("</head>")[0] ?? "";
  const metaTag = (re) => (head.match(re) ?? [""])[0];
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let ldValid = true; for (const l of lds) { try { JSON.parse(l); } catch { ldValid = false; } }
  const body = html.split("<body")[1] ?? html;
  const hrefs = [...body.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].map((m) => m[1]).filter((h) => h.startsWith("/") && !h.startsWith("//") || h.includes("tajphotos.com"));
  const path = new URL(url).pathname;
  const p = {
    url, status,
    title: (head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/&amp;/g, "&").trim(),
    desc: (attr(metaTag(/<meta[^>]*name="description"[^>]*>/i), "content") ?? "").replace(/&amp;/g, "&"),
    h1s: (body.match(/<h1[\s>]/gi) ?? []).length,
    h2s: (body.match(/<h2[\s>]/gi) ?? []).length,
    canonical: attr(metaTag(/<link[^>]*rel="canonical"[^>]*>/i), "href"),
    robots: attr(metaTag(/<meta[^>]*name="robots"[^>]*>/i), "content"),
    ogImage: /property="og:image"/.test(head), twImage: /name="twitter:image"/.test(head),
    lang: /<html[^>]*\slang="/.test(html), viewport: /name="viewport"/.test(head),
    imgsNoAlt: [...body.matchAll(/<img\b[^>]*>/gi)].filter((m) => !/\salt=/.test(m[0])).length,
    ld: lds, ldValid, internal: new Set(hrefs).size,
    words: text(body).split(" ").length, utility: UTILITY.test(path),
  };
  let score = 0; const fails = [];
  for (const [name, pts, fn] of CHECKS) { let ok = false; try { ok = Boolean(fn(p)); } catch {} if (ok) score += pts; else fails.push(name); }
  results.push({ path, score, fails });
}

results.sort((a, b) => a.score - b.score);
const avg = results.reduce((n, r) => n + r.score, 0) / results.length;
for (const r of results.filter((r) => r.score < 100)) console.log(`${String(r.score).padStart(3)}  ${r.path}\n       ✗ ${r.fails.join("\n       ✗ ")}`);
console.log(`\nPages: ${results.length} · average ${avg.toFixed(1)}/100 · perfect: ${results.filter((r) => r.score === 100).length} · below ${min}: ${results.filter((r) => r.score < min).length}`);
process.exit(results.some((r) => r.score < min) ? 1 : 0);
