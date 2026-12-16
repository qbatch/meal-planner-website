/**
 * The illustrated dinners, drawn from above on ceramic plates.
 *
 * Every dish is generated from the same small set of brushes (leaf, grain,
 * strand, blob), with one light source at the top left, so the set reads as
 * one hand. A fixed seed keeps the output identical between builds.
 */

type Point = readonly [number, number];

const n = (value: number) => String(Math.round(value * 10) / 10);

function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rand = () => number;
const between = (rand: Rand, low: number, high: number) => low + rand() * (high - low);
const pick = <T>(rand: Rand, values: readonly T[]): T => values[Math.floor(rand() * values.length)] as T;

const circle = (x: number, y: number, r: number, fill: string, extra = "") =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${extra}/>`;

const ellipse = (x: number, y: number, rx: number, ry: number, angle: number, fill: string, extra = "") =>
  `<ellipse rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})"${extra}/>`;

const at = (x: number, y: number, angle: number, body: string, scale = 1) =>
  `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})${scale === 1 ? "" : ` scale(${scale})`}">${body}</g>`;

/** A closed, smooth outline through points placed around an ellipse. */
function blobPath(rand: Rand, rx: number, ry: number, wobble: number, count = 9): string {
  const points: Point[] = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const reach = 1 + between(rand, -wobble, wobble);
    return [Math.cos(angle) * rx * reach, Math.sin(angle) * ry * reach] as const;
  });
  const point = (i: number) => points[(i + count) % count] as Point;
  let d = `M${n(point(0)[0])} ${n(point(0)[1])}`;
  for (let i = 0; i < count; i++) {
    const [a, b, c, e] = [point(i - 1), point(i), point(i + 1), point(i + 2)];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return `${d}Z`;
}

const SHADE = "#4A2413";
const shadowOf = (path: string, dx = 4, dy = 6, opacity = 0.2) =>
  `<path d="${path}" transform="translate(${dx} ${dy})" fill="${SHADE}" opacity="${opacity}"/>`;

// MARK: Plates

interface Ceramic {
  rim: string;
  edge: string;
  well: string;
  deep: string;
  light: string;
}

const ceramics = {
  cream: { rim: "#FBF3E6", edge: "#E5D3BC", well: "#FFFBF4", deep: "#EADBC6", light: "#FFFFFF" },
  clay: { rim: "#C4623F", edge: "#97432A", well: "#D67B57", deep: "#A94F31", light: "#E79A7A" },
  sage: { rim: "#8FA58A", edge: "#6A8168", well: "#A9BCA2", deep: "#768D73", light: "#C3D2BC" },
  ink: { rim: "#3E4A4F", edge: "#272F33", well: "#526067", deep: "#2F383C", light: "#74848B" },
  sky: { rim: "#C9D8D8", edge: "#9FB5B6", well: "#E2ECEB", deep: "#B2C5C5", light: "#F5FAF9" },
  butter: { rim: "#EFC873", edge: "#C99A3E", well: "#F7DC9C", deep: "#D8AC55", light: "#FDEEC6" },
} as const satisfies Record<string, Ceramic>;

/** Speckles on the rim, as on hand-glazed stoneware. */
function speckle(rand: Rand, glaze: Ceramic): string {
  return Array.from({ length: 26 }, () => {
    const angle = between(rand, 0, Math.PI * 2);
    const reach = between(rand, 157, 179);
    return circle(200 + Math.cos(angle) * reach, 200 + Math.sin(angle) * reach, between(rand, 0.8, 1.9), glaze.edge, ' opacity=".55"');
  }).join("");
}

function plate(glaze: Ceramic, rand: Rand): string {
  return (
    circle(209, 217, 182, SHADE, ' opacity=".2"') +
    circle(200, 202, 184, glaze.edge) +
    circle(200, 199, 183, glaze.rim) +
    speckle(rand, glaze) +
    `<path d="M34 168A169 169 0 0 1 168 33" fill="none" stroke="${glaze.light}" stroke-width="7" stroke-linecap="round" opacity=".75"/>` +
    circle(200, 200, 152, glaze.deep) +
    circle(202, 204, 148, glaze.well)
  );
}

// MARK: Brushes

function leaf(x: number, y: number, length: number, width: number, angle: number, tone: readonly [string, string, string]): string {
  const [l, w] = [length, width / 2];
  const top = `M0 0C${n(l * 0.25)} ${n(-w * 1.3)} ${n(l * 0.75)} ${n(-w)} ${n(l)} 0`;
  return at(
    x, y, angle,
    `<path d="${top}C${n(l * 0.75)} ${n(w)} ${n(l * 0.25)} ${n(w * 1.3)} 0 0Z" fill="${SHADE}" opacity=".2" transform="translate(2 4)"/>` +
      `<path d="${top}C${n(l * 0.75)} ${n(w)} ${n(l * 0.25)} ${n(w * 1.3)} 0 0Z" fill="${tone[0]}"/>` +
      `<path d="${top}Z" fill="${tone[1]}"/>` +
      `<path d="M0 0L${n(l * 0.86)} 0" stroke="${tone[2]}" stroke-width="1.6" stroke-linecap="round"/>`,
  );
}

const BASIL = ["#2F6B3C", "#438A4E", "#A9CF9B"] as const;
const SPINACH = ["#2B5B36", "#3B7646", "#8FBB87"] as const;
const THYME = ["#4B6F40", "#688F56", "#A9C396"] as const;

function sprig(x: number, y: number, length: number, angle: number): string {
  let body = `<path d="M0 0Q${n(length / 2)} -8 ${n(length)} 0" fill="none" stroke="#6B5A36" stroke-width="2.4" stroke-linecap="round"/>`;
  for (let step = 0.14; step <= 1; step += 0.145) {
    const px = length * step;
    const py = -16 * step * (1 - step);
    const size = 13 - step * 4;
    body += leaf(px, py, size, size * 0.62, -58, THYME) + leaf(px, py, size, size * 0.62, 58, THYME);
  }
  return at(x, y, angle, body);
}

function citrus(x: number, y: number, r: number, angle: number, lime = false): string {
  const [rind, pith, flesh, light] = lime
    ? ["#6E9B3C", "#EAF2C8", "#B5D169", "#CFE28F"]
    : ["#EDB92E", "#FFF6D6", "#F8D34F", "#FCE58A"];
  let body = circle(3, 5, r, SHADE, ' opacity=".2"') + circle(0, 0, r, rind as string) + circle(0, 0, r * 0.88, pith as string);
  for (let i = 0; i < 9; i++) {
    const [a, b] = [((i + 0.1) / 9) * Math.PI * 2, ((i + 0.9) / 9) * Math.PI * 2];
    const mid = (a + b) / 2;
    const reach = r * 0.78;
    body += `<path d="M${n(Math.cos(mid) * r * 0.12)} ${n(Math.sin(mid) * r * 0.12)}L${n(Math.cos(a) * reach)} ${n(Math.sin(a) * reach)}Q${n(Math.cos(mid) * reach * 1.1)} ${n(Math.sin(mid) * reach * 1.1)} ${n(Math.cos(b) * reach)} ${n(Math.sin(b) * reach)}Z" fill="${i % 3 === 0 ? light : flesh}" stroke="${i % 3 === 0 ? light : flesh}" stroke-width="1.5" stroke-linejoin="round"/>`;
  }
  return at(x, y, angle, body);
}

function citrusWedge(x: number, y: number, r: number, angle: number, lime = false): string {
  const [rind, pith, flesh] = lime ? ["#5E8C33", "#EAF2C8", "#B5D169"] : ["#EDB92E", "#FFF6D6", "#F8D34F"];
  const half = (size: number) => `M${n(-size)} 0A${n(size)} ${n(size)} 0 0 0 ${n(size)} 0Z`;
  return at(
    x, y, angle,
    `<path d="${half(r)}" fill="${SHADE}" opacity=".2" transform="translate(3 6)"/>` +
      `<path d="${half(r)}" fill="${rind}"/><path d="${half(r * 0.86)}" fill="${pith}"/><path d="${half(r * 0.76)}" fill="${flesh}"/>` +
      [40, 75, 108, 142]
        .map((deg) => {
          const a = (deg * Math.PI) / 180;
          return `<path d="M0 1L${n(Math.cos(a) * r * 0.74)} ${n(Math.sin(a) * r * 0.74)}" stroke="${pith}" stroke-width="2"/>`;
        })
        .join(""),
  );
}

function rice(x: number, y: number, rx: number, ry: number, rand: Rand, tint = "#F4EAD6"): string {
  const path = blobPath(rand, rx, ry, 0.05, 14);
  let body = shadowOf(path) + `<path d="${path}" fill="${tint}"/>`;
  const count = Math.round((rx * ry) / 50);
  for (let i = 0; i < count; i++) {
    const angle = between(rand, 0, Math.PI * 2);
    const reach = Math.sqrt(rand()) * 0.96;
    const [gx, gy, turn] = [Math.cos(angle) * rx * reach, Math.sin(angle) * ry * reach, between(rand, 0, 180)];
    body += ellipse(gx + 0.8, gy + 1.6, 6, 2.3, turn, "#D9C6A4") + ellipse(gx, gy, 6, 2.3, turn, pick(rand, ["#FFFDF6", "#FBF4E4", "#FFF9EC"]));
  }
  return at(x, y, 0, body);
}

/** A twirled nest of noodles: overlapping arcs, each with its own dark edge. */
function nest(x: number, y: number, radius: number, rand: Rand, width: number, count: number, tones: readonly string[], edge: string): string {
  let body = circle(5, 8, radius, SHADE, ' opacity=".2"') + circle(0, 0, radius * 0.97, edge);
  for (let i = 0; i < count; i++) {
    const r = radius * (1 - (i / count) * 0.86) - between(rand, 0, 8);
    const [cx, cy] = [between(rand, -7, 7), between(rand, -7, 7)];
    const start = between(rand, 0, Math.PI * 2);
    const sweep = between(rand, 1.5, 3.6);
    const squash = between(rand, 0.86, 1);
    const turn = between(rand, 0, 180);
    const p = (a: number) => `${n(cx + Math.cos(a) * r)} ${n(cy + Math.sin(a) * r * squash)}`;
    const d = `M${p(start)}A${n(r)} ${n(r * squash)} 0 ${sweep > Math.PI ? 1 : 0} 1 ${p(start + sweep)}`;
    const line = (color: string, w: number) =>
      `<path d="${d}" stroke="${color}" stroke-width="${n(w)}"/>`;
    body += `<g transform="rotate(${n(turn)})">${line(edge, width + 3)}${line(pick(rand, tones), width)}</g>`;
  }
  return at(x, y, 0, `<g fill="none" stroke-linecap="round">${body}</g>`);
}

function tomato(x: number, y: number, r: number, angle: number): string {
  const pocket = (a: number) =>
    at(0, 0, a, `<path d="M${n(r * 0.2)} 0Q${n(r * 0.5)} ${n(-r * 0.42)} ${n(r * 0.74)} 0Q${n(r * 0.5)} ${n(r * 0.42)} ${n(r * 0.2)} 0Z" fill="#F08A5D"/>` + ellipse(r * 0.42, -r * 0.06, 2.4, 1.5, 20, "#FBE0A6") + ellipse(r * 0.58, r * 0.08, 2.4, 1.5, -20, "#FBE0A6"));
  return at(
    x, y, angle,
    circle(2, 4, r, SHADE, ' opacity=".22"') + circle(0, 0, r, "#BE3A26") + circle(-1, -1, r * 0.88, "#DD5A3C") + pocket(0) + pocket(120) + pocket(240),
  );
}

function bean(x: number, y: number, angle: number, scale = 1): string {
  return at(x, y, angle, ellipse(1, 3, 9.5, 6.2, 0, SHADE, ' opacity=".3"') + ellipse(0, 0, 9.5, 6.2, 0, "#2E2226") + ellipse(-2, -2, 4.5, 1.6, -8, "#78646A"), scale);
}

function chickpea(x: number, y: number, r: number, angle: number): string {
  return at(x, y, angle, circle(1.5, 3.5, r, SHADE, ' opacity=".25"') + circle(0, 0, r, "#DDA94F") + circle(-1.5, -2, r * 0.74, "#F0C878") + `<path d="M${n(r * 0.2)} ${n(-r * 0.6)}Q${n(r * 0.6)} 0 ${n(r * 0.2)} ${n(r * 0.6)}" fill="none" stroke="#B9833A" stroke-width="1.6" stroke-linecap="round"/>`);
}

function floret(x: number, y: number, size: number, angle: number, rand: Rand): string {
  let body = `<path d="M${n(-size * 0.2)} ${n(size * 0.2)}L${n(-size * 0.26)} ${n(size * 1.12)}Q0 ${n(size * 1.3)} ${n(size * 0.26)} ${n(size * 1.12)}L${n(size * 0.2)} ${n(size * 0.2)}Z" fill="#8DB56A"/><path d="M${n(-size * 0.1)} ${n(size * 0.3)}L${n(-size * 0.12)} ${n(size * 1.08)}" stroke="#B5D08F" stroke-width="3" stroke-linecap="round"/>`;
  const crown: Point[] = [[-0.62, 0.1], [0.62, 0.08], [-0.36, -0.42], [0.36, -0.44], [0, 0.12], [0, -0.62], [0, -0.2]];
  body = crown.map(([cx, cy]) => circle(cx * size + 4, cy * size + 6, size * 0.46, SHADE, ' opacity=".12"')).join("") + body;
  body += crown.map(([cx, cy]) => circle(cx * size, cy * size, size * 0.46, "#2F6A3B")).join("");
  body += crown.map(([cx, cy]) => circle(cx * size - 2, cy * size - 3, size * 0.34, "#43854A")).join("");
  for (let i = 0; i < 26; i++) {
    const [cx, cy] = pick(rand, crown);
    body += circle(cx * size + between(rand, -0.3, 0.26) * size, cy * size + between(rand, -0.34, 0.2) * size, between(rand, 1.5, 2.9), pick(rand, ["#6DAA62", "#5A9A55", "#8BC07B"]));
  }
  return at(x, y, angle, body);
}

function roast(x: number, y: number, rx: number, ry: number, angle: number, rand: Rand): string {
  const path = blobPath(rand, rx, ry, 0.08, 10);
  let body = shadowOf(path, 5, 9, 0.28) + `<path d="${path}" fill="#A65722"/><path d="${path}" transform="translate(-2 -3) scale(.93)" fill="#C97A30"/><path d="${path}" transform="translate(-5 -7) scale(.74)" fill="#DF9A47"/>`;
  for (let i = 0; i < 9; i++) {
    body += ellipse(between(rand, -0.62, 0.62) * rx, between(rand, -0.6, 0.6) * ry, between(rand, 4, 11), between(rand, 2.5, 5), between(rand, 0, 180), pick(rand, ["#8E4519", "#B5662A", "#F0B868"]), ' opacity=".6"');
  }
  for (let i = 0; i < 12; i++) {
    body += ellipse(between(rand, -0.66, 0.66) * rx, between(rand, -0.62, 0.62) * ry, 3.2, 1.2, between(rand, 0, 180), "#4B6F40");
  }
  body += `<path d="M${n(-rx * 0.6)} ${n(-ry * 0.32)}Q${n(-rx * 0.35)} ${n(-ry * 0.72)} ${n(rx * 0.05)} ${n(-ry * 0.72)}" fill="none" stroke="#F9D79A" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
  return at(x, y, angle, body);
}

function potato(x: number, y: number, size: number, angle: number, rand: Rand): string {
  const path = blobPath(rand, size, size * 0.68, 0.06, 8);
  return at(
    x, y, angle,
    shadowOf(path) + `<path d="${path}" fill="#C58A37"/><path d="${path}" transform="translate(-1 -2) scale(.86)" fill="#F3CF7C"/><path d="${path}" transform="translate(-3 -4) scale(.55)" fill="#FAE3A6"/>` +
      ellipse(size * 0.3, size * 0.16, 6, 3, 20, "#C9862F", ' opacity=".6"') + ellipse(-size * 0.36, size * 0.2, 4.5, 2.2, -30, "#C9862F", ' opacity=".5"'),
  );
}

function beef(x: number, y: number, length: number, angle: number, rand: Rand): string {
  const path = blobPath(rand, length / 2, 11, 0.13, 10);
  return at(
    x, y, angle,
    shadowOf(path, 2, 5, 0.3) + `<path d="${path}" fill="#5F2D1E"/><path d="${path}" transform="translate(-1 -2) scale(.92 .74)" fill="#87452C"/>` +
      `<path d="M${n(-length * 0.32)} -4Q0 -8 ${n(length * 0.28)} -4" fill="none" stroke="#C98561" stroke-width="3" stroke-linecap="round"/>`,
  );
}

function greenBean(x: number, y: number, length: number, angle: number, bend: number): string {
  const d = `M${n(-length / 2)} 0Q0 ${n(bend)} ${n(length / 2)} 0`;
  return at(
    x, y, angle,
    `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${SHADE}" opacity=".22" stroke-width="12" transform="translate(2 5)"/><path d="${d}" stroke="#39723B" stroke-width="12"/><path d="${d}" stroke="#5B9B4F" stroke-width="8" transform="translate(0 -1)"/><path d="${d}" stroke="#A5CE86" stroke-width="2" transform="translate(0 -3)" stroke-dasharray="${n(length * 0.5)} ${n(length)}" stroke-dashoffset="${n(-length * 0.14)}"/></g>`,
  );
}

function mushroomSlice(x: number, y: number, size: number, angle: number): string {
  const s = size;
  const d = `M${n(-s)} ${n(s * 0.12)}C${n(-s)} ${n(-s * 0.9)} ${n(s)} ${n(-s * 0.9)} ${n(s)} ${n(s * 0.12)}C${n(s)} ${n(s * 0.46)} ${n(s * 0.5)} ${n(s * 0.36)} ${n(s * 0.28)} ${n(s * 0.26)}L${n(s * 0.32)} ${n(s * 0.86)}Q0 ${n(s * 1.06)} ${n(-s * 0.32)} ${n(s * 0.86)}L${n(-s * 0.28)} ${n(s * 0.26)}C${n(-s * 0.5)} ${n(s * 0.36)} ${n(-s)} ${n(s * 0.46)} ${n(-s)} ${n(s * 0.12)}Z`;
  return at(
    x, y, angle,
    shadowOf(d, 3, 5, 0.26) + `<path d="${d}" fill="#9A6A43"/><path d="${d}" transform="translate(0 1) scale(.86)" fill="#F1DFC4"/><path d="M${n(-s * 0.6)} ${n(s * 0.08)}Q0 ${n(-s * 0.24)} ${n(s * 0.6)} ${n(s * 0.08)}" fill="none" stroke="#B98B62" stroke-width="3.4" stroke-linecap="round"/>`,
  );
}

function shrimp(x: number, y: number, r: number, angle: number): string {
  const p = (deg: number, radius = r) => [Math.cos((deg * Math.PI) / 180) * radius, Math.sin((deg * Math.PI) / 180) * radius] as const;
  const arc = (from: number, to: number) => `M${p(from).map(n).join(" ")}A${n(r)} ${n(r)} 0 1 1 ${p(to).map(n).join(" ")}`;
  const body = arc(150, 60);
  const [tx, ty] = p(60);
  let out = `<g fill="none" stroke-linecap="round"><path d="${body}" stroke="${SHADE}" opacity=".25" stroke-width="${n(r * 0.86)}" transform="translate(4 7)"/>`;
  out += `<path d="${body}" stroke="#E0694B" stroke-width="${n(r * 0.86)}"/><path d="${body}" stroke="#F59B7C" stroke-width="${n(r * 0.58)}"/></g>`;
  for (let deg = 172; deg < 410; deg += 30) {
    const [a, b] = [p(deg, r * 0.64), p(deg + 6, r * 1.38)];
    out += `<path d="M${a.map(n).join(" ")}L${b.map(n).join(" ")}" stroke="#FCD2BC" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  const fin = (turn: number) => at(tx, ty, turn, `<path d="M0 0C6 -9 20 -10 25 -3C20 6 8 7 0 0Z" fill="#C94F34"/>`);
  return at(x, y, angle, fin(128) + fin(172) + out);
}

function carrot(x: number, y: number, r: number): string {
  return circle(x + 2, y + 4, r, SHADE, ' opacity=".25"') + circle(x, y, r, "#D96A1F") + circle(x - 1, y - 1, r * 0.84, "#F0883A") + circle(x - 1, y - 1, r * 0.42, "#F8AE63");
}

// MARK: Dishes

/** The plate, then an open group that enlarges the food; `dishSvg` closes it. */
const P = (glaze: keyof typeof ceramics, rand: Rand) =>
  `${plate(ceramics[glaze], rand)}<g transform="translate(200 202) scale(1.1) translate(-200 -202)">`;

const recipes: Record<string, (rand: Rand) => string> = {
  empty: (rand) => P("cream", rand),

  crumbs: (rand) => {
    let out = P("cream", rand);
    for (let i = 0; i < 34; i++) {
      const angle = between(rand, -0.6, 2.4);
      const reach = between(rand, 10, 112);
      out += ellipse(200 + Math.cos(angle) * reach, 205 + Math.sin(angle) * reach, between(rand, 1.5, 6), between(rand, 1.2, 3.6), between(rand, 0, 180), pick(rand, ["#C98A44", "#E0AC68", "#A66A2C"]));
    }
    return out + leaf(150, 168, 34, 20, -24, BASIL);
  },

  chicken: (rand) =>
    P("sky", rand) +
    [[116, 226, 34, 20], [146, 276, 36, -24], [206, 298, 35, 8], [262, 282, 33, -36], [104, 172, 29, 70]]
      .map(([x, y, s, a]) => potato(x as number, y as number, s as number, a as number, rand)).join("") +
    citrus(276, 140, 35, 12) + citrus(302, 190, 32, 40) +
    roast(172, 168, 66, 46, -24, rand) + roast(228, 222, 62, 43, 28, rand) +
    sprig(128, 116, 88, 18) + sprig(236, 284, 78, -42),

  tacos: (rand) => {
    const taco = (x: number, y: number, angle: number) => {
      const shell = blobPath(rand, 66, 63, 0.025, 12);
      let body = shadowOf(shell, 4, 8, 0.28) + `<path d="${shell}" fill="#D9A24A"/><path d="${shell}" transform="translate(-1 -2) scale(.95)" fill="#F3CF84"/>`;
      for (let i = 0; i < 13; i++) {
        const a = between(rand, 0, Math.PI * 2);
        const r = between(rand, 34, 58);
        body += ellipse(Math.cos(a) * r, Math.sin(a) * r, between(rand, 3, 7), between(rand, 2, 4), between(rand, 0, 180), "#C9832F", ' opacity=".45"');
      }
      for (let i = 0; i < 27; i++) body += bean(between(rand, -50, 50), between(rand, -23, 23), between(rand, 0, 180), 0.95);
      for (let i = 0; i < 15; i++) {
        const [sx, sy, turn] = [between(rand, -44, 44), between(rand, -17, 17), between(rand, -50, 50)];
        body += at(sx, sy, turn, `<path d="M-10 1Q0 -4 10 1" fill="none" stroke="${pick(rand, ["#F2A52E", "#F8BE4E"])}" stroke-width="4" stroke-linecap="round"/>`);
      }
      for (let i = 0; i < 6; i++) {
        const [sx, sy, turn] = [between(rand, -40, 40), between(rand, -16, 16), between(rand, 0, 180)];
        body += at(sx, sy, turn, `<path d="M-9 4Q0 -8 9 4" fill="none" stroke="#A8497A" stroke-width="3.6" stroke-linecap="round"/><path d="M-8 2.6Q0 -8 8 2.6" fill="none" stroke="#EBC3DA" stroke-width="1.6" stroke-linecap="round"/>`);
      }
      return at(x, y, angle, body);
    };
    return P("clay", rand) + taco(200, 124, 8) + taco(142, 232, -62) + taco(258, 234, 58) + citrusWedge(200, 290, 28, 8, true) + citrusWedge(104, 144, 25, 128, true);
  },

  pasta: (rand) =>
    P("sage", rand) +
    nest(200, 203, 112, rand, 8.5, 60, ["#F4CE74", "#F8DB90", "#EDC05E", "#FBE4A6"], "#C18A34") +
    at(200, 200, 0, `<path d="${blobPath(rand, 58, 50, 0.14, 11)}" fill="#A93420"/><path d="${blobPath(rand, 50, 42, 0.14, 11)}" fill="#CB4A2E" transform="translate(-2 -3)"/><path d="M-30 -14Q-14 -32 12 -28" fill="none" stroke="#F08C6A" stroke-width="5" stroke-linecap="round"/>`) +
    tomato(160, 226, 21, 14) + tomato(240, 184, 22, 60) + tomato(214, 252, 19, 100) +
    leaf(196, 206, 54, 34, -132, BASIL) + leaf(200, 206, 58, 36, -32, BASIL) + leaf(196, 208, 46, 29, 82, BASIL) +
    Array.from({ length: 22 }, () => at(between(rand, 124, 276), between(rand, 130, 276), between(rand, 0, 180), `<rect x="-6" y="-2" width="12" height="4" rx="1.6" fill="#FFF6DC"/>`)).join(""),

  stirfry: (rand) =>
    P("ink", rand) + rice(156, 206, 92, 108, rand) +
    Array.from({ length: 11 }, (_, i) => beef(between(rand, 214, 290), 116 + i * 17, between(rand, 58, 78), between(rand, -50, 40), rand)).join("") +
    floret(218, 128, 30, -18, rand) + floret(296, 190, 29, 64, rand) + floret(226, 262, 31, 196, rand) + floret(200, 196, 25, -74, rand) +
    beef(258, 168, 72, -24, rand) + beef(262, 232, 70, 30, rand) +
    Array.from({ length: 12 }, () => at(between(rand, 212, 298), between(rand, 130, 270), between(rand, 0, 180), `<rect x="-10" y="-1.7" width="20" height="3.6" rx="1.6" fill="#F6DD92"/>`)).join(""),

  salmon: (rand) => {
    const fillet = "M-104 6C-104 -30 -70 -44 -20 -44C40 -44 92 -34 106 -10C112 8 96 30 60 38C10 48 -60 46 -88 36C-100 30 -104 20 -104 6Z";
    let fish = shadowOf(fillet, 5, 11, 0.28) + `<path d="${fillet}" fill="#C95F46"/><path d="${fillet}" transform="translate(-1 -4) scale(.965 .92)" fill="#F08D70"/><path d="${fillet}" transform="translate(-4 -10) scale(.86 .62)" fill="#F7A68B"/>`;
    for (let x = -74; x < 88; x += 23) fish += `<path d="M${x + 12} -33Q${x - 12} -4 ${x + 14} 30" fill="none" stroke="#FFDDCB" stroke-width="3.6" stroke-linecap="round" opacity=".9"/>`;
    for (let i = 0; i < 20; i++) fish += circle(between(rand, -80, 84), between(rand, -28, 26), between(rand, 1.2, 2.3), pick(rand, ["#5E3323", "#4B6F40"]));
    return (
      P("cream", rand) +
      Array.from({ length: 13 }, (_, i) => greenBean(between(rand, 186, 214), 222 + i * 6.4, between(rand, 130, 172), between(rand, -13, 13), between(rand, -20, 20))).join("") +
      at(200, 164, -9, fish) + citrus(168, 148, 29, 10) + citrus(212, 140, 29, 30) + sprig(226, 178, 66, -12)
    );
  },

  curry: (rand) => {
    const pool = blobPath(rand, 126, 124, 0.02, 14);
    let out = P("butter", rand) + at(200, 203, 0, `<path d="${pool}" fill="#B9561A"/><path d="${pool}" transform="translate(-1 -2) scale(.965)" fill="#DE7F2C"/><path d="${pool}" transform="translate(-10 -12) scale(.7)" fill="#E89240" opacity=".7"/>`);
    out += rice(138, 178, 64, 78, rand);
    const peas: Point[] = [[232, 118], [262, 146], [222, 154], [286, 186], [246, 194], [218, 232], [264, 238], [232, 274], [190, 286], [284, 226], [204, 192], [160, 282], [250, 96]];
    out += peas.map(([x, y]) => chickpea(x, y, between(rand, 12.5, 15), between(rand, 0, 360))).join("");
    out += tomato(258, 272, 19, 30) + tomato(290, 150, 18, 80) + tomato(228, 206, 18, 10);
    out += `<path d="M206 108Q252 120 244 164T276 212Q272 252 226 250T178 296" fill="none" stroke="#FFF3DC" stroke-width="6.5" stroke-linecap="round" opacity=".95"/>`;
    return out + leaf(214, 172, 46, 30, -38, SPINACH) + leaf(250, 214, 44, 29, 148, SPINACH) + leaf(196, 252, 46, 30, 22, SPINACH);
  },

  soup: (rand) => {
    let out = P("clay", rand) + circle(202, 204, 128, "#C98A2C") + circle(200, 201, 125, "#E9B654") + circle(186, 186, 86, "#F2C970", ' opacity=".55"');
    for (let i = 0; i < 60; i++) {
      const [a, r, turn] = [between(rand, 0, Math.PI * 2), Math.sqrt(rand()) * 112, between(rand, 0, 180)];
      out += ellipse(200 + Math.cos(a) * r, 202 + Math.sin(a) * r, 6.4, 2.6, turn, "#FFF7E2", ' opacity=".92"');
    }
    const pieces: Array<[number, number, number, number]> = [[160, 160, 34, -28], [244, 170, 36, 24], [184, 236, 36, 10], [256, 240, 30, -48], [206, 118, 28, 6], [130, 214, 28, 70]];
    out += pieces.map(([x, y, s, a]) => {
      const path = blobPath(rand, s, s * 0.56, 0.13, 9);
      return at(x, y, a, shadowOf(path, 2, 6, 0.24) + `<path d="${path}" fill="#D9AE72"/><path d="${path}" transform="translate(-1 -3) scale(.88)" fill="#F6DEB4"/><path d="M${n(-s * 0.6)} -3Q0 -9 ${n(s * 0.6)} -3M${n(-s * 0.5)} 5Q0 0 ${n(s * 0.5)} 5" fill="none" stroke="#DDB67E" stroke-width="2.4" stroke-linecap="round"/>`);
    }).join("");
    out += ([[204, 180, 17], [136, 262, 16], [222, 282, 17], [292, 200, 16], [172, 108, 15], [262, 120, 16], [110, 176, 15], [226, 216, 15]] as Array<[number, number, number]>).map(([x, y, r]) => carrot(x, y, r)).join("");
    for (let i = 0; i < 16; i++) out += circle(between(rand, 112, 288), between(rand, 112, 292), between(rand, 2.5, 5.5), "#FBE3A0", ' opacity=".8"');
    return out + sprig(176, 210, 74, -34);
  },

  mushroom: (rand) =>
    P("sky", rand) +
    nest(200, 203, 112, rand, 12, 44, ["#F3DDA4", "#F8E8BC", "#EBD08D", "#FBEFCB"], "#BF9650") +
    leaf(150, 150, 60, 42, 28, SPINACH) + leaf(268, 168, 56, 40, 128, SPINACH) + leaf(152, 262, 58, 40, -30, SPINACH) + leaf(262, 270, 52, 36, -120, SPINACH) +
    mushroomSlice(176, 158, 27, -24) + mushroomSlice(246, 200, 29, 34) + mushroomSlice(168, 226, 28, 12) + mushroomSlice(220, 262, 26, -38) + mushroomSlice(226, 138, 24, 70) +
    leaf(196, 206, 46, 32, -50, SPINACH) +
    Array.from({ length: 18 }, () => at(between(rand, 128, 272), between(rand, 132, 274), between(rand, 0, 180), `<rect x="-6" y="-2" width="12" height="4" rx="1.6" fill="#FFFAEA"/>`)).join(""),

  shrimp: (rand) =>
    P("ink", rand) + rice(200, 204, 116, 112, rand) +
    shrimp(150, 152, 31, -20) + shrimp(232, 146, 32, 50) + shrimp(270, 214, 30, 120) + shrimp(212, 226, 32, -70) + shrimp(142, 232, 30, 200) + shrimp(204, 288, 26, 20) +
    citrusWedge(284, 284, 30, -42) + citrusWedge(104, 284, 27, 34) +
    Array.from({ length: 30 }, () => ellipse(between(rand, 112, 288), between(rand, 112, 292), 4, 1.7, between(rand, 0, 180), pick(rand, ["#4F8A48", "#75AC62"]))).join(""),
};

export const dishIds = Object.keys(recipes);

export function dishSvg(id: string): string {
  const draw = recipes[id];
  if (!draw) throw new Error(`Unknown dish ${id}`);
  const seed = [...id].reduce((sum, char) => sum * 31 + char.charCodeAt(0), 7);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 408">${draw(seeded(seed))}</g></svg>`;
}
