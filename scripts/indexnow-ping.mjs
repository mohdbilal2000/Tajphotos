/**
 * Tells Bing, Yandex, Naver, Seznam and Yep (via IndexNow) about every URL in the live sitemap.
 * Bing's index also feeds ChatGPT search and Copilot, so this is the fastest honest route to
 * "discoverable" for a new domain. Google does NOT use IndexNow: it needs Search Console.
 *
 * Usage: node scripts/indexnow-ping.mjs [https://tajphotos.com]
 * Run automatically after each deploy by .github/workflows/indexnow.yml.
 */
const site = (process.argv[2] ?? "https://tajphotos.com").replace(/\/$/, "");
const host = new URL(site).hostname;
const key = process.env.INDEXNOW_KEY ?? "05a410760e86497a9fa453c71fa5d13b";

const keyRes = await fetch(`${site}/${key}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== key) {
  console.error(`Key file ${site}/${key}.txt is not live yet (HTTP ${keyRes.status}); deploy first.`);
  process.exit(1);
}
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) { console.error("No URLs in sitemap."); process.exit(1); }

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs, HTTP ${res.status} (200/202 = accepted).`);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
