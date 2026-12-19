#!/usr/bin/env node
/* Genera l'immagine Open Graph (1200x630) di brand in public/og.png.
   Riproducibile: node scripts/make-og.mjs */
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "public");

const W = 1200, H = 630;
const bg = "#0b0c0e", surface = "#16181c", border = "#23262f";
const accent = "#f7931a", text = "#f4f4f5", dim = "#9ea3ad";

// griglia tecnica tenue
let grid = "";
for (let x = 0; x <= W; x += 48) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${border}" stroke-opacity="0.25" stroke-width="1"/>`;
for (let y = 0; y <= H; y += 48) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${border}" stroke-opacity="0.25" stroke-width="1"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${bg}"/>
  ${grid}
  <g transform="translate(90, 150)">
    <rect x="0" y="0" width="92" height="92" rx="16" fill="${accent}"/>
    <text x="46" y="68" font-family="Helvetica, Arial, sans-serif" font-size="58" font-weight="700" fill="${bg}" text-anchor="middle">B</text>
    <text x="120" y="66" font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="700" fill="${dim}">MAINNET · READ-ONLY</text>
  </g>
  <text x="90" y="350" font-family="Helvetica, Arial, sans-serif" font-size="92" font-weight="700" fill="${text}" letter-spacing="-3">Sats Suite</text>
  <text x="90" y="420" font-family="Helvetica, Arial, sans-serif" font-size="38" fill="${dim}">Bitcoin tools to understand, self-custody and</text>
  <text x="90" y="468" font-family="Helvetica, Arial, sans-serif" font-size="38" fill="${dim}">live calmly with your bitcoin.</text>
  <g transform="translate(90, 520)">
    <rect x="0" y="0" width="300" height="56" rx="8" fill="${surface}" stroke="${border}"/>
    <text x="24" y="37" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="${text}">No tracking · Open source</text>
  </g>
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${accent}"/>
</svg>`;

async function main() {
  await mkdir(OUT, { recursive: true });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng();
  await writeFile(resolve(OUT, "og.png"), png);
  console.log(`og.png generato (${(png.length / 1024).toFixed(0)} KB) in public/`);
}
main().catch((e) => { console.error(e); process.exit(1); });
