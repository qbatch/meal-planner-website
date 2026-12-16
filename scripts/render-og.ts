import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const fraunces = "scripts/fonts/Fraunces.ttf";
const sans = "scripts/fonts/SourceSans3.ttf";

const og = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FBF7F2"/>
  <circle cx="100" cy="92" r="16" fill="none" stroke="#1F1A17" stroke-width="1.6"/>
  <path d="M94 84.5v4.2M96.2 84.5v4.2M98.4 84.5v4.2M96.2 88.4v7.2" fill="none" stroke="#1F1A17" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M105 84.5v8.5c.2 1.6-1.2 2.4-1.2 2.4" fill="none" stroke="#1F1A17" stroke-width="1.4" stroke-linecap="round"/>
  <text x="128" y="104" fill="#1F1A17" font-family="Fraunces" font-size="40" font-weight="600">MealPlanner</text>
  <text x="80" y="290" fill="#1F1A17" font-family="Fraunces" font-size="112" font-weight="600">Dinner,</text>
  <text x="80" y="410" fill="#1F1A17" font-family="Fraunces" font-size="112" font-weight="600">sorted.</text>
  <text x="84" y="500" fill="#6B5F57" font-family="Source Sans 3" font-size="32" font-weight="400">One tap plans the week.</text>
  <text x="84" y="546" fill="#6B5F57" font-family="Source Sans 3" font-size="32" font-weight="400">The week becomes one grocery list.</text>
  <g transform="translate(748 125) scale(1.9)">
    <ellipse cx="100" cy="176" rx="72" ry="8" fill="#3C2012" opacity="0.15"/>
    <circle cx="100" cy="96" r="84" fill="#F3E6D8"/>
    <circle cx="100" cy="96" r="68" fill="#FFFAF5"/>
    <circle cx="100" cy="96" r="74" fill="none" stroke="#E4D3C2" stroke-width="2.5"/>
    <ellipse cx="64" cy="122" rx="22" ry="15" fill="#E4C48E" transform="rotate(-16 64 122)"/>
    <ellipse cx="84" cy="132" rx="16" ry="11" fill="#F0D7AE" transform="rotate(14 84 132)"/>
    <ellipse cx="112" cy="92" rx="38" ry="24" fill="#E0A15C" transform="rotate(-22 112 92)"/>
    <ellipse cx="96" cy="78" rx="11" ry="4.5" fill="#3F6E49" transform="rotate(-36 96 78)"/>
    <ellipse cx="122" cy="70" rx="8" ry="3.5" fill="#5C8A5C" transform="rotate(18 122 70)"/>
    <path d="M144 66a16 16 0 0 1 16 18h-16Z" fill="#F0D56B"/>
  </g>
</svg>`;

function png(svg: string, width: number): Buffer {
  const renderer = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: {
      fontFiles: [fraunces, sans],
      loadSystemFonts: false,
      defaultFontFamily: "Fraunces",
    },
  });
  return renderer.render().asPng();
}

writeFileSync("public/og.png", png(og, 1200));
writeFileSync("public/apple-touch-icon.png", png(readFileSync("public/favicon.svg", "utf8"), 180));
console.log("Wrote public/og.png and public/apple-touch-icon.png");
