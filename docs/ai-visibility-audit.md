# AI search visibility audit (31 December 2026)

No platform has published "2027 rules". These are the rules in force at the end of 2026.
No one can guarantee a top-5 place. Status: ✅ done · ⚠️ partial · ❌ missing.

## What each platform says or appears to use

| Platform | What matters | Evidence |
|---|---|---|
| Google AI Overviews, AI Mode | Normal SEO; indexed with snippet; included in AI features in Search Console; first-hand content; Business Profile. llms.txt, chunking, AI-only rewrites and structured data are not required. | [Google guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| Gemini | Business Profile, Maps reviews; Viator and GetYourGuide bookable in Gemini | vendor studies, weaker |
| ChatGPT | OAI-SearchBot allowed; no published ranking formula; no paid route into answers | [OpenAI bots](https://developers.openai.com/api/docs/bots) |
| Claude | Claude-SearchBot and Claude-User allowed | [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Perplexity | PerplexityBot allowed; studies show heavy use of Reddit, YouTube, TripAdvisor | [Perplexity bots](https://docs.perplexity.ai/guides/bots) |
| Copilot | Bing index, IndexNow, Bing Webmaster AI Performance report | third-party only (official page did not load) |
| Siri, Meta AI, Grok | Apple Maps listing likely helps Siri; no reliable source for Meta AI or Grok | weak |

## Spam rules that touch us (Google)

- Manipulating AI answers is now spam.
- Scaled content: many pages without added value.
- Doorway: several domains or region pages funnelling to one business.
- Fake authors or credentials; bought or exchanged links.
[Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)

## Where we stand

| # | Item | Status | Fix | Who |
|---|---|---|---|---|
| 1 | www.tajphotos.com shows a certificate error | ❌ | Add www in Vercel > Domains, redirect to apex | Owner, 5 min |
| 2 | Search Console: verified, sitemap, AI features included | ❌ no verification record found | Verify by DNS TXT in GoDaddy | Owner 10 min |
| 3 | Bing Webmaster Tools | ❌ no verification record found | Import from Search Console | Owner 5 min |
| 4 | Google Business Profile (service-area, real name) | ❌ | Create and verify | Owner |
| 5 | Reviews (Google, TripAdvisor) | ❌ zero on site | Ask every past guest; never invented | Owner |
| 6 | TripAdvisor, Viator, GetYourGuide listings | ❌ | Same name, phone, prices everywhere | Owner + us |
| 7 | Social profiles and sameAs links | ❌ empty | Instagram, YouTube, Facebook | Owner + us |
| 8 | Named people, photos, licence numbers | ❌ anonymous byline | Real guide and photographer pages | Owner gives, we build |
| 9 | First-hand content (own photos, trip notes, prices seen) | ⚠️ mostly researched text | Add field notes to top 10 pages | Both |
| 10 | Scaled-content risk: 47 guides, weekly auto-writer | ⚠️ job failing | Switch off auto-writer; improve, don't multiply | Us |
| 11 | Doorway risk: several sister domains, 7 country pages | ⚠️ not yet checked | Compare domains for duplicate text; keep country pages distinct or merge | Us |
| 12 | Third-party mentions (blogs, forums, press, Reddit, YouTube) | ❌ none found | Honest participation and outreach; no paid links | Both |
| 13 | Buyer-query presence | ❌ absent from 3 test queries (US proxy search) | Items 4 to 12 | Both |
| 14 | Measurement | ❌ | GSC AI report, Bing AI report, analytics, monthly 20-question AI test | Us after 2, 3 |
| 15 | Core Web Vitals on the live site | ⚠️ not measured (API quota) | Run PageSpeed and fix | Us |
| 16 | Crawlers allowed | ✅ robots.txt | | |
| 17 | Sitemap, IndexNow, fast HTML, schema | ✅ | | |
| 18 | Answer-first pages, FAQ, sources | ✅ | | |
| 19 | llms.txt and .md copies | ✅ harmless, no Google benefit | none | |
| 20 | Email SPF, DMARC | ✅ present | Add Resend to SPF when connected | |

Indexing: a site-restricted search returned our pages, and a brand-plus-company search did not.

## Order of work

1. Items 1 to 4 (this week)
2. Items 5 to 7 (first 30 days)
3. Items 8 to 11
4. Items 12 to 15, then monthly review
