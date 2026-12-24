// One-off: builds WebP renditions from the client's images (veon/research/site-img) into public/img.
import sharp from "sharp";
import fs from "node:fs";
const SRC = "../veon/research/site-img/";
const OUT = "public/img/";
fs.mkdirSync(OUT, { recursive: true });
// crop: [left, top, width, height] as fractions of the source; ratio crops are done by `ratio` + `pos`
const jobs = [
  { out: "tarnavsky-wide", src: "prop-zhk-tarnavsky", widths: [640, 960, 1440, 1920, 2560] },
  { out: "tarnavsky-m", src: "prop-zhk-tarnavsky", ratio: 1.3333, x: 0.4, widths: [480, 720, 960] },
  { out: "tarnavsky-row", src: "prop-zhk-tarnavsky", ratio: 1.5, x: 1, widths: [480, 720, 960, 1280] },
  { out: "central", src: "prop-zhk-central", ratio: 1.5, widths: [480, 720, 960] },
  { out: "parkovyj", src: "prop-biznes-czentr-parkovyj", ratio: 1.5, y: 0.35, widths: [480, 720, 960, 1280] },
  { out: "druzhnij-dim", src: "prop-zhk-druzhnij-dim", ratio: 1.5, widths: [480, 720, 960, 1280] },
  { out: "garmoniya", src: "prop-zhk-garmoniya", ratio: 1.5, widths: [480, 720, 960, 1280] },
  { out: "galyczkyj-dvir", src: "prop-zhk-galyczkyj-dvir", ratio: 1.5, widths: [480, 720, 960, 1280] },
  { out: "sportyvnyj", src: "prop-zhk-sportyvnyj", ratio: 1.5, widths: [480, 720, 960, 1280] },
  { out: "prostir", src: "prop-zhk-prostir", ratio: 1.5, widths: [480, 720, 960, 1280] },
  { out: "advantages", src: "5312", widths: [640, 960, 1441] },
  // 4:3 crop that keeps the welder and drops the watermark in the lower-left corner
  { out: "about", src: "biblioteka-media-2025-12-22", box: [0.175, 0, 0.5625, 1], widths: [480, 720, 1080] },
];
for (const j of jobs) {
  const file = SRC + j.src + ".webp";
  const meta = await sharp(file).metadata();
  let region = { left: 0, top: 0, width: meta.width, height: meta.height };
  if (j.ratio) {
    let w = meta.width, h = Math.round(w / j.ratio);
    if (h > meta.height) { h = meta.height; w = Math.round(h * j.ratio); }
    region = { left: Math.round((meta.width - w) * (j.x ?? 0.5)), top: Math.round((meta.height - h) * (j.y ?? 0.5)), width: w, height: h };
  }
  if (j.box) {
    const [l, t, w, h] = j.box;
    region = { left: Math.round(l * meta.width), top: Math.round(t * meta.height), width: Math.round(w * meta.width), height: Math.round(h * meta.height) };
  }
  const info = [];
  for (const w of j.widths) {
    const width = Math.min(w, region.width);
    const buf = await sharp(file).extract(region).resize({ width }).webp({ quality: 76 }).toBuffer({ resolveWithObject: true });
    fs.writeFileSync(`${OUT}${j.out}-${w}.webp`, buf.data);
    info.push(`${w}:${buf.info.width}x${buf.info.height}`);
  }
  console.log(j.out, info.join(" "));
}
