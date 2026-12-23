/** Draws public/og.png and public/apple-touch-icon.png from the site's own art. Run with `npm run og`. */
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { decompress } from "wawoff2";
import { siteConfig } from "../src/config/site.ts";
import { dishSvg } from "../src/illustrations/dishes.ts";

// The renderer cannot read WOFF2, so unpack the site's font to a temporary file.
const folder = mkdtempSync(join(tmpdir(), "og-"));
const font = join(folder, "young-serif.ttf");
writeFileSync(font, await decompress(readFileSync("node_modules/@fontsource/young-serif/files/young-serif-latin-400-normal.woff2")));

const dish = (id: string, x: number, y: number, size: number) =>
  dishSvg(id).replace("<svg ", `<svg x="${x}" y="${y}" width="${size}" height="${size * 1.02}" `);
const mark = readFileSync("public/favicon.svg", "utf8");

/** The name goes into SVG text, where & and < have a meaning. */
const name = siteConfig.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs><linearGradient id="cloth" x2="1" y2="1"><stop stop-color="#F6D9C4"/><stop offset="1" stop-color="#F2B48F"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#cloth)"/>
  ${dish("curry", 640, -130, 340)}${dish("pasta", 905, 20, 340)}${dish("chicken", 620, 225, 340)}${dish("tacos", 890, 375, 340)}
  ${mark.replace("<svg ", '<svg x="72" y="68" width="56" height="56" ')}
  <g font-family="Young Serif" fill="#1F1A17">
    <text x="146" y="109" font-size="38">${name}</text>
    <text x="68" y="330" font-size="124" letter-spacing="-4">Dinner,</text>
    <text x="68" y="452" font-size="124" letter-spacing="-4">sorted.</text>
    <text x="72" y="548" font-size="31" fill="#5C4030">Your week becomes one grocery list.</text>
  </g>
</svg>`;

const png = (svg: string, width: number) =>
  new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: { fontFiles: [font], loadSystemFonts: false, defaultFontFamily: "Young Serif" },
  })
    .render()
    .asPng();

writeFileSync("public/og.png", png(og, 1200));
// iOS rounds the corners itself, so the touch icon fills its square.
writeFileSync("public/apple-touch-icon.png", png(mark.replace('<circle cx="16" cy="16" r="16"', '<rect width="32" height="32"'), 180));
rmSync(folder, { recursive: true });
console.log("Wrote public/og.png and public/apple-touch-icon.png");
