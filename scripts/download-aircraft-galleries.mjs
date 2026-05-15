#!/usr/bin/env node
// Download per-aircraft gallery images from morbihan-aero-musee.fr (assoconnect CDN)
// and save them under public/images/avions/<slug>/NN.jpg
//
// Usage: node scripts/download-aircraft-galleries.mjs

import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_ROOT = join(ROOT, "public", "images", "avions");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const REFERER = "https://www.morbihan-aero-musee.fr/";

const GALLERIES = {
  "nord-2501-noratlas": [
    "https://app.assoconnect.com/services/storage?id=6468546&type=picture&secret=Wuf6ZgHtnawcwcXba52TzJEblSeGMMpr3qwMS9YH&timestamp=1768570383",
    "https://app.assoconnect.com/services/storage?id=6468630&type=picture&secret=u75Zn8WQZS31i8hbt8BgyVhwnN0yLn6F8SPNEnA8&timestamp=1768570827",
    "https://app.assoconnect.com/services/storage?id=6468656&type=picture&secret=4CcAHGNrKj6mWyGIy8TQsUP5HPHTw36v1Y6NclMg&timestamp=1768571072",
    "https://app.assoconnect.com/services/storage?id=6546398&type=picture&secret=Ebmqc2HgU8HBEB3Jrm6fOJ8qgpROUuT1jDxTTOtk&timestamp=1770634354",
  ],
  "transall-c-160": [
    "https://app.assoconnect.com/services/storage?id=6468957&type=picture&secret=WIhpJwL0LBavQRwsKJ0P4rhbsPCmxImTJ4qmPHOI&timestamp=1768574069",
    "https://app.assoconnect.com/services/storage?id=6469014&type=picture&secret=mPXr4ClQMV5EBziPD2LaeLP3s5U0TrpeeIQyl4IQ&timestamp=1768574734",
    "https://app.assoconnect.com/services/storage?id=6469017&type=picture&secret=zBI8WgyNs56B1zX6NnD4U6p5aB84nvgvbfVPBr1N&timestamp=1768574758",
    "https://app.assoconnect.com/services/storage?id=6469047&type=picture&secret=c8tC8sWbDEblI9sMg7boZoempVhnEBx5cYaRVzXt&timestamp=1768575099",
  ],
  "etendard-iv": [
    "https://app.assoconnect.com/services/storage?id=6469203&type=picture&secret=FAjjnUakRcJsOD4pL4QRbp6fZ5lWCNJnEmvhVxXo&timestamp=1768577388",
    "https://app.assoconnect.com/services/storage?id=6469212&type=picture&secret=Ylw1jluaDbtE949jMvCeLiuaN1MutuX070gC7XHn&timestamp=1768577480",
    "https://app.assoconnect.com/services/storage?id=6469217&type=picture&secret=fGcik0O1JMMEJzFjbPc3tzn7EL4HFVHEw6ZD0ClK&timestamp=1768577547",
    "https://app.assoconnect.com/services/storage?id=6469865&type=picture&secret=2i3UfnBpFKZzJCBuZbFBW953Lchipa5aamtT0iRX&timestamp=1768587831",
    "https://app.assoconnect.com/services/storage?id=6469239&type=picture&secret=FhCmdpiZ86hkwkSQrbcdrYtSFkQq0szywG4EDTdk&timestamp=1768577933",
    "https://app.assoconnect.com/services/storage?id=6469238&type=picture&secret=F7h3rN1QEApVZJDGL77KOTKEFqyyLUyCrD1QgxC5&timestamp=1768577924",
    "https://app.assoconnect.com/services/storage?id=6469236&type=picture&secret=AJy1ewtCSueHehbzvwyckUhRMwOrWuf8XQJK1UQO&timestamp=1768577912",
  ],
  "fouga-cm-170-magister": [
    "https://app.assoconnect.com/services/storage?id=6469293&type=picture&secret=Y5LRp3qbw8LKTiXuCryeTBc9wGK9QnyWcMhJgwC5&timestamp=1768578832",
    "https://app.assoconnect.com/services/storage?id=6469329&type=picture&secret=BW8Tfar1UCyXGBi9bSFcbfysBgwEbzS9tT4BVL8F&timestamp=1768579279",
    "https://app.assoconnect.com/services/storage?id=6469331&type=picture&secret=Qiazt696HKs5kOUHy5n64qlUszaRP3h3DbFBElIO&timestamp=1768579293",
  ],
  "lockheed-t-33-silver-star": [
    "https://app.assoconnect.com/services/storage?id=6469362&type=picture&secret=4YPbOmMw5M1aGHUxDDWakoMiNIuSBPxICYfFe2RI&timestamp=1768579768",
    "https://app.assoconnect.com/services/storage?id=6469868&type=picture&secret=E3kcMtooICEaJJVmjMuVx7sAFvOKKdMkEe1zjNkh&timestamp=1768587940",
    "https://app.assoconnect.com/services/storage?id=6469380&type=picture&secret=p14jaAa4f0zDAiNI0tYCxqC5QqW7jZTHd4Qk5CnG&timestamp=1768580004",
    "https://app.assoconnect.com/services/storage?id=6469381&type=picture&secret=41pyf96ZEUTbxVdjriPP9LYUYQjC2qcGJ710USPU&timestamp=1768580025",
    "https://app.assoconnect.com/services/storage?id=6469382&type=picture&secret=grZrfEF2D0LJ72wwjNBRdANUjY2yP9Hc56Hv9utN&timestamp=1768580035",
  ],
  "f-4-phantom": [
    "https://app.assoconnect.com/services/storage?id=6469616&type=picture&secret=eEt3L7ksDSFd1chgVmqGKKEZGhARaGl7ejydBlUV&timestamp=1768583511",
    "https://app.assoconnect.com/services/storage?id=6469634&type=picture&secret=Ebc8s5lE8WLtqqhC2MTwXMkrqPXoNKABIoPbVMTv&timestamp=1768583757",
    "https://app.assoconnect.com/services/storage?id=6469638&type=picture&secret=5stDh6cHMLYpZTh7UYV1TqSjwAzMDMK0k4d5Pi9e&timestamp=1768583800",
  ],
  "sikorsky-h-34": [
    "https://app.assoconnect.com/services/storage?id=6469136&type=picture&secret=FCtVNX87EbReAOEtSnZFfjm8ZozClCDrva7PwUE3&timestamp=1768576324",
    "https://app.assoconnect.com/services/storage?id=6469143&type=picture&secret=t3LhM1N48UMAq7kLO8Ogi1dNEbkgPvUZPHrJru8P&timestamp=1768576437",
    "https://app.assoconnect.com/services/storage?id=6469148&type=picture&secret=XP9M8CaPByvnf97O1TtKauZYo8YHSZdhhYB8ADAo&timestamp=1768576489",
    "https://app.assoconnect.com/services/storage?id=6469149&type=picture&secret=tImAFPeNfNjKthUA5aogrsRoauTmk62BT8af76qN&timestamp=1768576500",
  ],
  "pitts-special-s1d": [
    "https://app.assoconnect.com/services/storage?id=6469663&type=picture&secret=Fvq2DmWE1PpND1B5l5zVHdzvKyXgb07NOWN4DbHy&timestamp=1768584256",
    "https://app.assoconnect.com/services/storage?id=6469831&type=picture&secret=uHN54vYhXgHINh2cqpws4HmwoGLrnbUdnDCQHWc5&timestamp=1768587457",
  ],
  "morane-saulnier-ms733-alcyon": [
    "https://app.assoconnect.com/services/storage?id=6596221&type=picture&secret=5uDXeo6455SNo8WK5sChC0F5MJ1VmAY6jcydXc6k&timestamp=1771883841",
    "https://app.assoconnect.com/services/storage?id=6596080&type=picture&secret=dVZdPqoihv35JEIjXFkOS4OcNrLGgpnuPqKVopur&timestamp=1771882582",
    "https://app.assoconnect.com/services/storage?id=6596165&type=picture&secret=RLCRIySlbfbh2yTBf2goZqXwa9ZKeUkgLbiGszNQ&timestamp=1771883402",
    "https://app.assoconnect.com/services/storage?id=6596174&type=picture&secret=s28XPIWvLM48ikSYxOUiIc91R2qTVdQPPhUs56D1&timestamp=1771883446",
    "https://app.assoconnect.com/services/storage?id=6596189&type=picture&secret=t669C0rTwgXTZPFKzoGiXIHCvU4Dwymj6YvSigsu&timestamp=1771883487",
    "https://app.assoconnect.com/services/storage?id=6596218&type=picture&secret=mswHpB04Pl0OuoN7T20Um3btCTDpRJJPZf0iasK6&timestamp=1771883733",
    "https://app.assoconnect.com/services/storage?id=6596222&type=picture&secret=0In5RVQPij6k9WQGnHUV3iLL6rjntIRAXmNVr72N&timestamp=1771883901",
  ],
  "mauboussin-corsaire": [
    "https://app.assoconnect.com/services/storage?id=6545226&type=picture&secret=kjoRVibwjtmQKC6nBLEd9mwkWzaoGo9eKUR5TdnG&timestamp=1770587470",
    "https://app.assoconnect.com/services/storage?id=6545246&type=picture&secret=C87sSrYKHmUEHk7ej1mcCUYHSPvTZTLwABWcMz7c&timestamp=1770588125",
    "https://app.assoconnect.com/services/storage?id=6545227&type=picture&secret=RwsHhZntnf9xD6jN45shreqdEPwY4&timestamp=1770587521",
    "https://app.assoconnect.com/services/storage?id=6545229&type=picture&secret=Mvkb8eJmjVEdihPF1a9TBiKg4Qqz809dQmdVmdZ4&timestamp=1770587570",
    "https://app.assoconnect.com/services/storage?id=6720934&type=picture&secret=5UrDy9AH4iIUoWU2GpS0NXtb5gRt8Dgdex0fNFmi&timestamp=1775424595",
    "https://app.assoconnect.com/services/storage?id=6720937&type=picture&secret=5ik210Hi0xsDXFcYR3uGAAr5zhWN3zuRrL5C8XbX&timestamp=1775424651",
    "https://app.assoconnect.com/services/storage?id=6720938&type=picture&secret=zynnAnxEtIAGFyqDui5eD06DZrG2cNbKWTkpWCx1&timestamp=1775424664",
    "https://app.assoconnect.com/services/storage?id=6720947&type=picture&secret=mvJ6dKgE7vJU3xWQ3gbJHm1bD5fn317wVUdMej4f&timestamp=1775424979",
    "https://app.assoconnect.com/services/storage?id=6545298&type=picture&secret=q2sUKRIOdXwDy1I3FdBbMq46hIOHl44LTzYnyp5k&timestamp=1770589321",
  ],
  "schneider-sg-38": [
    "https://app.assoconnect.com/services/storage?id=6724520&type=picture&secret=qlCPwtil4dzzEiij1vGPqJlue2NMKmotVVEoja0d&timestamp=1775506181",
    "https://app.assoconnect.com/services/storage?id=6724628&type=picture&secret=9Tx1XcCKAQtq2Ip8b7pFgDcpUvJIhANfTAWyckvN&timestamp=1775506613",
    "https://app.assoconnect.com/services/storage?id=6720971&type=picture&secret=h72UA8DC4n1N3lq7FWLxFS9PB2tTIQ0JgQETZjic&timestamp=1775426540",
    "https://app.assoconnect.com/services/storage?id=6724637&type=picture&secret=RQHgJbyQ8JAUlmUn8LpVzKveakc0KqXI2YPNz2zR&timestamp=1775506966",
    "https://app.assoconnect.com/services/storage?id=6724640&type=picture&secret=uBQaxTcCKAQtq2Ip8b7pFgDcpUvJIhANfTAWyckvN&timestamp=1775507050",
    "https://app.assoconnect.com/services/storage?id=6724642&type=picture&secret=uBQaxTcCKAQtq2Ip8b7pFgDcpUvJIhANfTAWyckvN&timestamp=1775507073",
    "https://app.assoconnect.com/services/storage?id=6720972&type=picture&secret=cIvfRU87Ex5Tm8NFU6KuNHUAmdk02CKVyXcFalfe&timestamp=1775426564",
  ],
  "pou-du-ciel": [
    "https://app.assoconnect.com/services/storage?id=6724826&type=picture&secret=47N8hBU771rj1jrCVnylGiSPjIcqrkFJSIjVReAN&timestamp=1775509154",
    "https://app.assoconnect.com/services/storage?id=6724819&type=picture&secret=Shk3LdDsvVYaMGW5UTQavHJiFPLJ5W12tUldAVnz&timestamp=1775508710",
    "https://app.assoconnect.com/services/storage?id=6720973&type=picture&secret=B3cQCBjT29ucS5sTl1nP1A4cgw0gG8ZofP5n0kMO&timestamp=1775426602",
    "https://app.assoconnect.com/services/storage?id=6738925&type=picture&secret=sy3ykQ0zosXxPfTDC5dsLTa2rtOPlxLJJJgXfMsK&timestamp=1775936071",
    "https://app.assoconnect.com/services/storage?id=6720974&type=picture&secret=d6gHFIVIt9oAxXcvwxRfpXDZ85SQb6WRBU73u26h&timestamp=1775426626",
  ],
  "caudron-c-800": [
    "https://app.assoconnect.com/services/storage?id=6720797&type=picture&secret=10L2HivhwqlkoKLMwOKjLHDP1H6YvkhgKx56h5wt&timestamp=1775422450",
    "https://app.assoconnect.com/services/storage?id=6720785&type=picture&secret=gya1sqYi5m8VAqIOLqohgeerNYbPqLxttz7bfFDD&timestamp=1775421486",
    "https://app.assoconnect.com/services/storage?id=6720786&type=picture&secret=dwle0qk42pqwPaQ3REwqrA6rUGOCTuKennm53i4O&timestamp=1775421540",
    "https://app.assoconnect.com/services/storage?id=6720791&type=picture&secret=62jme4yL83wTXrr4prQA5Nc0qgvXvfeJat780Du0&timestamp=1775421893",
    "https://app.assoconnect.com/services/storage?id=6720793&type=picture&secret=mCEOt034JuF56IPc1eIwGGsD6Lpp7fOeR7JYgnyb&timestamp=1775421915",
    "https://app.assoconnect.com/services/storage?id=6720968&type=picture&secret=5rWDQ0luFPeLKLdfhvFEJ0W2dn4LsDwx5GzTaOp0&timestamp=1775426426",
    "https://app.assoconnect.com/services/storage?id=6728959&type=picture&secret=c3EKKTlfyzF8Jqxv4ltQsWP4VtHfTCge2aEaboRG&timestamp=1775636522",
    "https://app.assoconnect.com/services/storage?id=6728960&type=picture&secret=z8MIqeXIuyC3kPrWOfWEHxA43Qlt1NwuWa8v4qKT&timestamp=1775636534",
    "https://app.assoconnect.com/services/storage?id=6720969&type=picture&secret=H3zkYVBalfoKqtMHHruryU4ni8ZzUneskaH2wTQH&timestamp=1775426464",
  ],
};

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Referer: REFERER, Accept: "image/*,*/*" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const ct = res.headers.get("content-type") || "";
  const buf = Buffer.from(await res.arrayBuffer());
  let ext = ".jpg";
  if (/png/i.test(ct)) ext = ".png";
  else if (/webp/i.test(ct)) ext = ".webp";
  else if (/jpeg|jpg/i.test(ct)) ext = ".jpg";
  return { buf, ext };
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  for (const [slug, urls] of Object.entries(GALLERIES)) {
    const dir = join(OUT_ROOT, slug);
    await mkdir(dir, { recursive: true });
    console.log(`\n→ ${slug} (${urls.length} images)`);

    let i = 0;
    for (const url of urls) {
      i += 1;
      const base = String(i).padStart(2, "0");
      const candidates = [".jpg", ".png", ".webp"].map((e) => join(dir, base + e));
      const already = await Promise.all(candidates.map(exists));
      if (already.some(Boolean)) {
        console.log(`  · ${base} déjà présent`);
        skipped += 1;
        continue;
      }
      try {
        const { buf, ext } = await fetchBuffer(url);
        if (buf.length < 1024) {
          console.log(`  ⚠ ${base}: trop petit (${buf.length} octets), skip`);
          failed += 1;
          continue;
        }
        const dest = join(dir, base + ext);
        await writeFile(dest, buf);
        downloaded += 1;
        console.log(`  ✓ ${base}${ext} (${(buf.length / 1024).toFixed(0)} KB)`);
      } catch (e) {
        failed += 1;
        console.log(`  ✗ ${base}: ${e.message}`);
      }
      await new Promise((r) => setTimeout(r, 60));
    }
  }

  console.log(`\n──────────────────────────────────`);
  console.log(`Téléchargées : ${downloaded}`);
  console.log(`Déjà présentes : ${skipped}`);
  console.log(`Échouées : ${failed}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
