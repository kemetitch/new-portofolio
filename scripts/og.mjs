// Draws the 1200×630 link-preview image (public/og.png) in the site's style:
// clean white, one green accent, and the same perspective dot wave as the hero.
// Run with: npm run og
import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200;
const H = 630;

// Same maths as src/components/DotWave.tsx, frozen at one moment.
function dots() {
  const out = [];
  const cols = 70;
  const rows = 30;
  const time = 2.6;
  const fov = 520;
  const depth = 900;
  const horizon = H * 0.3;
  const lift = H * 0.66;
  const spanX = W * 1.8;
  for (let j = rows - 1; j >= 0; j--) {
    const s = fov / (fov + (j / (rows - 1)) * depth);
    const far = j / rows;
    for (let i = 0; i < cols; i++) {
      const u = i / (cols - 1) - 0.5;
      const wave =
        Math.sin(i * 0.21 + time * 0.8) * 16 +
        Math.cos(j * 0.32 - time * 0.6) * 14 +
        Math.sin((i - j) * 0.09 + time * 0.4) * 10;
      const x = W / 2 + u * spanX * s;
      const y = horizon + (lift + wave) * s;
      if (x < 0 || x > W || y > H) continue;
      // Fade toward the top and the left, where the text sits.
      const fadeY = Math.min(1, Math.max(0, (y - H * 0.42) / (H * 0.3)));
      const fadeX = Math.min(1, Math.max(0.25, x / (W * 0.7)));
      const alpha = (0.1 + 0.6 * s * s) * (0.8 + wave / 90) * (1 - far * 0.55) * fadeY * fadeX;
      if (alpha < 0.02) continue;
      out.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.7 + 1.7 * s).toFixed(2)}" fill="#1b8354" fill-opacity="${Math.min(1, alpha).toFixed(3)}"/>`,
      );
    }
  }
  return out.join('');
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.7">
      <stop offset="0" stop-color="#1b8354" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#1b8354" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#fbfcfb"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${dots()}
  <g font-family="Segoe UI, Arial, sans-serif">
    <rect x="72" y="72" width="52" height="52" rx="14" fill="#1b8354"/>
    <text x="98" y="106" text-anchor="middle" font-size="21" font-weight="600" fill="#ffffff">KS</text>
    <text x="68" y="262" font-size="104" font-weight="600" fill="#0f1a16" letter-spacing="-3">Kareem Shehab</text>
    <text x="72" y="330" font-size="42" fill="#1b8354">Frontend engineer</text>
    <text x="72" y="384" font-size="25" fill="#56625c">Angular, React and Next.js. Arabic and English interfaces.</text>
  </g>
</svg>`;

const png = new Resvg(svg, {
  font: { loadSystemFonts: true, defaultFontFamily: 'Segoe UI' },
  fitTo: { mode: 'width', value: W },
})
  .render()
  .asPng();

await writeFile(resolve(root, 'public', 'og.png'), png);
console.log(`public/og.png written (${Math.round(png.length / 1024)} KB)`);
