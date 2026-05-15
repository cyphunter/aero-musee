#!/usr/bin/env node
// Scrape images from the source site (morbihan-aero-musee.fr) for local use.
// Usage : node scripts/scrape-images.mjs
//
// Warning: ensure you have the rights to use these images before deploying.

import { mkdir, writeFile, access } from "node:fs/promises";
import { join, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_DIR = join(ROOT, "public", "images", "source");

const BASE = "https://www.morbihan-aero-musee.fr";

const PAGES = [
  { slug: "accueil", url: `${BASE}/page/3707416-accueil` },
  { slug: "nos-avions", url: `${BASE}/page/3723581-nos-avions` },
  { slug: "horaires-tarifs", url: `${BASE}/page/3725879-horaires-tarifs` },
  { slug: "actualite", url: `${BASE}/page/3726055-l-actualite` },
  { slug: "soutenir", url: `${BASE}/page/3725885-soutenir-le-musee` },
  { slug: "contact", url: `${BASE}/page/3725891-contact` },
  { slug: "association", url: `${BASE}/page/3707420-l-association` },
  { slug: "revue-de-presse", url: `${BASE}/page/3736060-revue-de-presse` },
  // Sous-pages musée probables
  { slug: "histoire-aerodrome", url: `${BASE}/page/3707423-l-histoire-de-l-aerodrome` },
  { slug: "conquete-spatiale", url: `${BASE}/page/3707424-la-conquete-spatiale` },
  { slug: "aeronautique", url: `${BASE}/page/3707425-l-aeronautique` },
  { slug: "hangars", url: `${BASE}/page/3707422-les-hangars-pieces-de-musee` },
];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const IMG_RE = /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*(?:\balt=["']([^"']*)["'])?[^>]*>/gi;
const ALT_RE = /\balt=["']([^"']*)["']/i;
// Also pick up <source srcset="..."> from <picture> elements
const SOURCE_RE = /<source\b[^>]*\bsrcset=["']([^"']+)["'][^>]*>/gi;

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function abs(src) {
  src = decodeEntities(src);
  if (src.startsWith("//")) return "https:" + src;
  if (src.startsWith("/")) return BASE + src;
  if (src.startsWith("http")) return src;
  return BASE + "/" + src;
}

function ext(url) {
  const clean = url.split("?")[0].split("#")[0];
  const e = extname(clean).toLowerCase();
  if ([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"].includes(e)) return e;
  return ".jpg";
}

function safeName(url, i) {
  const clean = url.split("?")[0].split("#")[0];
  let name = basename(clean) || `img-${i}`;
  // Truncate hashed long names
  if (name.length > 80) name = name.slice(0, 80);
  name = name.replace(/[^a-z0-9.\-_]/gi, "_");
  // For assoconnect.com URLs the basename is "storage" — fall back to id param
  if (name === "storage" || name.length < 4) {
    const idMatch = url.match(/[?&]id=(\d+)/);
    if (idMatch) name = `image-${idMatch[1]}`;
    else name = `img-${i}`;
  }
  return name;
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return await res.text();
}

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Referer: BASE + "/" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

function extractImages(html) {
  const seen = new Set();
  const out = [];

  const push = (rawSrc, alt) => {
    if (!rawSrc) return;
    if (rawSrc.startsWith("data:")) return;
    const src = abs(rawSrc);
    if (seen.has(src)) return;
    // Skip obvious UI / theme / icon images of the builder
    if (/\/css\/|\/skin\/|\/template\/|\/sprite|\/legacy\/common\/ico\//i.test(src))
      return;
    if (/legacy\/spark\/image\/_\.gif/i.test(src)) return;
    seen.add(src);
    out.push({ src, alt: alt || "" });
  };

  for (const m of html.matchAll(IMG_RE)) {
    const tag = m[0];
    const altMatch = tag.match(ALT_RE);
    push(m[1], altMatch ? altMatch[1] : "");
  }

  for (const m of html.matchAll(SOURCE_RE)) {
    // srcset can be "url 1x, url2 2x" — take the first URL
    const first = m[1].split(",")[0].trim().split(/\s+/)[0];
    push(first, "");
  }

  return out;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = [];
  let total = 0;
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  for (const page of PAGES) {
    const pageDir = join(OUT_DIR, page.slug);
    await mkdir(pageDir, { recursive: true });

    let html;
    try {
      console.log(`\nFETCH page  ${page.slug}  ${page.url}`);
      html = await fetchText(page.url);
    } catch (e) {
      console.log(`  ✗ ${e.message}`);
      continue;
    }

    const imgs = extractImages(html);
    console.log(`  ${imgs.length} images détectées`);

    let i = 0;
    for (const img of imgs) {
      i += 1;
      total += 1;
      const fileName = `${String(i).padStart(2, "0")}-${safeName(img.src, i)}`;
      const ensureExt = /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(fileName)
        ? fileName
        : fileName + ext(img.src);
      const dest = join(pageDir, ensureExt);

      if (await exists(dest)) {
        skipped += 1;
        manifest.push({
          page: page.slug,
          src: img.src,
          alt: img.alt,
          local: `/images/source/${page.slug}/${ensureExt}`,
        });
        continue;
      }

      try {
        const buf = await fetchBuffer(img.src);
        if (buf.length < 1024) {
          console.log(`  ⚠ trop petit, skip ${img.src}`);
          continue;
        }
        await writeFile(dest, buf);
        downloaded += 1;
        manifest.push({
          page: page.slug,
          src: img.src,
          alt: img.alt,
          local: `/images/source/${page.slug}/${ensureExt}`,
          bytes: buf.length,
        });
        process.stdout.write(`  ✓ ${ensureExt} (${(buf.length / 1024).toFixed(0)} KB)\n`);
      } catch (e) {
        failed += 1;
        console.log(`  ✗ ${img.src} → ${e.message}`);
      }
      // Petite politesse
      await new Promise((r) => setTimeout(r, 80));
    }
  }

  await writeFile(
    join(OUT_DIR, "manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf-8",
  );

  console.log(`\n──────────────────────────────────`);
  console.log(`Total détectées :  ${total}`);
  console.log(`Téléchargées :     ${downloaded}`);
  console.log(`Déjà présentes :   ${skipped}`);
  console.log(`Échouées :         ${failed}`);
  console.log(`Manifest :         public/images/source/manifest.json`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
