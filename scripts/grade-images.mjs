/**
 * One consistent colour grade for every stock photo, so a Unsplash sunrise, a Wikimedia fort and a
 * Flickr lake read as one brand: slightly lower saturation, a touch more contrast, a warm film cast,
 * a soft vignette and fine grain. Our own session photos (taj-photoshoot-*) are left untouched.
 *
 * Run ONCE on the originals (the originals live in git history; `git checkout -- src/assets/images`
 * resets them). Usage: node scripts/grade-images.mjs [--only id1,id2] [--out dir]
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("src/assets/images");
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1];
const only = arg("only")?.split(",");
const out = path.resolve(arg("out") ?? "src/assets/images");
await fs.mkdir(out, { recursive: true });

const files = (await fs.readdir(dir)).filter((f) => f.endsWith(".jpg") && !f.startsWith("taj-photoshoot-") && (!only || only.includes(f.replace(".jpg", ""))));

for (const f of files) {
  const src = await fs.readFile(path.join(dir, f));
  const { width: w, height: h } = await sharp(src).metadata();
  const vignette = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><radialGradient id="v" cx="50%" cy="48%" r="75%"><stop offset="55%" stop-color="#fff"/><stop offset="100%" stop-color="#b9aea0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/></svg>`);
  const grain = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.22"/></svg>`);
  const graded = await sharp(src)
    .rotate()
    .modulate({ saturation: 0.9, brightness: 1.01 })
    .linear(1.08, -9)
    .recomb([[1.045, 0.015, 0], [0.005, 1.0, 0], [0, 0.02, 0.925]])
    .composite([{ input: vignette, blend: "multiply" }, { input: grain, blend: "soft-light" }])
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await fs.writeFile(path.join(out, f), graded);
}
console.log(`graded ${files.length} images -> ${out}`);
