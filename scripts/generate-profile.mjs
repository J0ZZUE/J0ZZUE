import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "projects.json");
const ASSETS_DIR = path.join(ROOT, "assets");
const CHECK_MODE = process.argv.includes("--check");

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const { profile, stackColumns, projects } = data;
const featured = projects.filter((p) => p.status === "featured");
const publicCount = featured.filter((p) => p.visibility === "public").length;
const privateCount = featured.filter((p) => p.visibility === "private").length;

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function wrapText(text, maxChars = 64, maxLines = 2) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxChars && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    } else {
      cur = next;
    }
  }
  const usedWords = lines.join(" ").split(/\s+/).filter(Boolean).length;
  const rest = words.slice(usedWords).join(" ");
  if (rest) lines.push(rest.length > maxChars + 4 ? `${rest.slice(0, maxChars + 1)}…` : rest);
  return lines.slice(0, maxLines);
}

const PALETTE = {
  dark: {
    bg: "#0A0D12",
    bg2: "#10151E",
    card: "#11161F",
    cardElev: "#161C27",
    border: "#222A38",
    text: "#F1F5F9",
    sub: "#CBD5E1",
    muted: "#8E9AAF",
    accent: "#36C2D6",
    accent2: "#818CF8",
    ok: "#3DD68C",
    dot: "#F1F5F9",
    dotOp: "0.055",
  },
  light: {
    bg: "#F7F7F4",
    bg2: "#EFEFE9",
    card: "#FFFFFF",
    cardElev: "#F5F5F0",
    border: "#DDDCD4",
    text: "#14171A",
    sub: "#334155",
    muted: "#5B6472",
    accent: "#0B6B7A",
    accent2: "#4338CA",
    ok: "#157A46",
    dot: "#14171A",
    dotOp: "0.06",
  },
};

function renderBanner(mode) {
  const c = PALETTE[mode];
  const countLabel = `${featured.length} Shipped Systems`;
  const splitLabel = `${publicCount} Open Source · ${privateCount} Proprietary`;
  const focusRows = profile.focusAreas
    .slice(0, 4)
    .map((area, idx) => {
      const col = idx % 2 === 0 ? 24 : 204;
      const row = idx < 2 ? 120 : 162;
      const dotColor = [c.accent, c.ok, c.accent2, mode === "dark" ? "#EA7054" : "#B83B28"][idx];
      return `
      <rect x="${col}" y="${row}" width="168" height="32" rx="10" fill="${c.cardElev}" stroke="${c.border}" />
      <circle cx="${col + 16}" cy="${row + 16}" r="4" fill="${dotColor}" />
      <text x="${col + 28}" y="${row + 20}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.5" font-weight="600" fill="${c.sub}">${esc(area)}</text>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 300" width="1280" height="300" role="img" aria-label="${esc(profile.handle)} — ${esc(profile.role)}">
  <defs>
    <linearGradient id="bg-${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg}" />
      <stop offset="100%" stop-color="${c.bg2}" />
    </linearGradient>
    <radialGradient id="g1-${mode}" cx="82%" cy="18%" r="52%">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="${mode === "dark" ? "0.2" : "0.12"}" />
      <stop offset="100%" stop-color="${c.bg}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="g2-${mode}" cx="14%" cy="88%" r="46%">
      <stop offset="0%" stop-color="${c.accent2}" stop-opacity="${mode === "dark" ? "0.16" : "0.09"}" />
      <stop offset="100%" stop-color="${c.bg}" stop-opacity="0" />
    </radialGradient>
    <pattern id="dots-${mode}" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${c.dot}" fill-opacity="${c.dotOp}" />
    </pattern>
  </defs>
  <rect width="1280" height="300" rx="22" fill="url(#bg-${mode})" />
  <rect width="1280" height="300" rx="22" fill="url(#dots-${mode})" />
  <rect width="1280" height="300" rx="22" fill="url(#g1-${mode})" />
  <rect width="1280" height="300" rx="22" fill="url(#g2-${mode})" />
  <rect x="0.75" y="0.75" width="1278.5" height="298.5" rx="21.25" fill="none" stroke="${c.border}" stroke-width="1.5" />

  <g transform="translate(64, 54)">
    <rect width="48" height="48" rx="13" fill="${c.accent}" />
    <text x="24" y="34" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="26" font-weight="800" fill="${mode === "dark" ? "#081216" : "#FFFFFF"}">J</text>
    <text x="64" y="21" font-family="'SFMono-Regular', Consolas, monospace" font-size="12" font-weight="700" letter-spacing="2" fill="${c.accent}">${esc(profile.handle)} · ENGINEERING PORTFOLIO</text>
    <text x="64" y="42" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12.5" fill="${c.muted}">${esc(profile.role)}</text>

    <text x="0" y="114" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="60" font-weight="800" letter-spacing="-1.8" fill="${c.text}">${esc(profile.name)}</text>
    <text x="0" y="150" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="16" fill="${c.sub}">Building secure, observable, production-grade platforms —</text>
    <text x="0" y="174" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="16" fill="${c.muted}">from AI orchestration &amp; reactive gateways to AppSec &amp; local-first apps.</text>
  </g>

  <g transform="translate(820, 42)">
    <rect width="396" height="216" rx="18" fill="${c.card}" stroke="${c.border}" stroke-width="1.2" />
    <circle cx="28" cy="30" r="4.5" fill="${c.ok}" />
    <text x="42" y="34" font-family="'SFMono-Regular', Consolas, monospace" font-size="11" font-weight="700" letter-spacing="1.2" fill="${c.muted}">PORTFOLIO SNAPSHOT</text>
    <line x1="24" y1="50" x2="372" y2="50" stroke="${c.border}" />
    <text x="24" y="80" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="800" fill="${c.text}">${esc(countLabel)}</text>
    <text x="24" y="102" font-family="'SFMono-Regular', Consolas, monospace" font-size="11.5" fill="${c.muted}">${esc(splitLabel)}</text>
    ${focusRows}
  </g>
</svg>
`;
}

function renderProjects(mode) {
  const c = PALETTE[mode];
  const cols = 2;
  const rows = Math.ceil(featured.length / cols);
  const pad = 20;
  const gap = 20;
  const cardW = 610;
  const cardH = 196;
  const totalH = pad * 2 + rows * cardH + Math.max(0, rows - 1) * gap;

  const cards = featured
    .map((p, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = pad + col * (cardW + gap);
      const y = pad + row * (cardH + gap);
      const accent = mode === "dark" ? p.accentDark : p.accentLight;
      const visLabel = p.visibility === "public" ? "PUBLIC" : "PRIVATE";
      const visColor = p.visibility === "public" ? c.ok : mode === "dark" ? "#F0B354" : "#B4690E";
      const descLines = wrapText(p.summary, 66, 2);

      let chipX = 24;
      const chips = (p.stack || [])
        .slice(0, 5)
        .map((t) => {
          const w = Math.max(54, Math.round(t.length * 6.8 + 18));
          const svg = `<rect x="${chipX}" y="152" width="${w}" height="24" rx="7" fill="${c.cardElev}" stroke="${c.border}" /><text x="${chipX + w / 2}" y="168" text-anchor="middle" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" fill="${c.sub}">${esc(t)}</text>`;
          chipX += w + 8;
          return svg;
        })
        .join("");

      return `
  <g transform="translate(${x}, ${y})">
    <rect width="${cardW}" height="${cardH}" rx="18" fill="${c.card}" stroke="${c.border}" stroke-width="1.2" />
    <rect x="24" y="0" width="68" height="3.5" rx="1.75" fill="${accent}" />
    <text x="24" y="34" font-family="'SFMono-Regular', Consolas, monospace" font-size="11" font-weight="700" letter-spacing="1.2" fill="${accent}">${esc(p.domain.toUpperCase())}</text>

    <rect x="${cardW - 152}" y="18" width="62" height="22" rx="11" fill="${c.cardElev}" stroke="${c.border}" />
    <text x="${cardW - 121}" y="33" text-anchor="middle" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="700" fill="${c.sub}">${esc(p.version)}</text>
    <rect x="${cardW - 82}" y="18" width="58" height="22" rx="11" fill="${visColor}" fill-opacity="0.14" stroke="${visColor}" stroke-opacity="0.45" />
    <text x="${cardW - 53}" y="33" text-anchor="middle" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="700" fill="${visColor}">${visLabel}</text>

    <text x="24" y="68" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="24" font-weight="800" letter-spacing="-0.4" fill="${c.text}">${esc(p.name)}</text>
    <text x="24" y="94" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" fill="${c.sub}">${esc(descLines[0] || "")}</text>
    <text x="24" y="113" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" fill="${c.muted}">${esc(descLines[1] || "")}</text>

    <text x="24" y="138" font-family="'SFMono-Regular', Consolas, monospace" font-size="11" font-weight="700" fill="${accent}">◆ ${esc(p.metric)}</text>
    ${chips}
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 ${totalH}" width="1280" height="${totalH}" role="img" aria-label="Featured Projects by ${esc(profile.handle)}">
  <rect width="1280" height="${totalH}" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5" />
  ${cards}
</svg>
`;
}

function renderStack(mode) {
  const c = PALETTE[mode];
  const cols = stackColumns
    .map((col, idx) => {
      const x = 20 + idx * 314;
      const accent = mode === "dark" ? col.accentDark : col.accentLight;
      const rows = col.items
        .map(
          (item, i) =>
            `<circle cx="24" cy="${88 + i * 24}" r="2.5" fill="${accent}" /><text x="35" y="${92 + i * 24}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12.5" fill="${c.sub}">${esc(item)}</text>`
        )
        .join("");
      return `
  <g transform="translate(${x}, 20)">
    <rect width="298" height="196" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2" />
    <rect x="20" y="0" width="52" height="3" rx="1.5" fill="${accent}" />
    <text x="20" y="32" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" font-weight="700" letter-spacing="1" fill="${accent}">${esc(col.eyebrow)}</text>
    <text x="20" y="58" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="16" font-weight="700" fill="${c.text}">${esc(col.title)}</text>
    ${rows}
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 236" width="1280" height="236" role="img" aria-label="Engineering Stack &amp; Capabilities">
  <rect width="1280" height="236" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5" />
  ${cols}
</svg>
`;
}

function renderFooter(mode) {
  const c = PALETTE[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 84" width="1280" height="84" role="img" aria-label="${esc(profile.handle)} Footer">
  <rect width="1280" height="84" rx="18" fill="${c.bg}" stroke="${c.border}" stroke-width="1.2" />
  <text x="640" y="38" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="700" fill="${c.text}">${esc(profile.handle)} — Engineering with Security, Clarity &amp; Craft</text>
  <text x="640" y="59" text-anchor="middle" font-family="'SFMono-Regular', Consolas, monospace" font-size="11.5" fill="${c.muted}">Generated automatically from data/projects.json · Zero external dependencies</text>
</svg>
`;
}

function renderReadme() {
  const tableRows = featured
    .map((p) => {
      const link =
        p.visibility === "public" && p.repo
          ? `[**${p.name}**](https://github.com/${p.repo})`
          : `**${p.name}**`;
      const status =
        p.visibility === "public" && p.repo
          ? `[![CI](https://github.com/${p.repo}/actions/workflows/ci.yml/badge.svg)](https://github.com/${p.repo}/actions/workflows/ci.yml)`
          : `\`Private · Proprietary\``;
      return `| ${link} | ${p.domain} | \`${p.version}\` | ${p.metric} | ${status} |`;
    })
    .join("\n");

  return `<a id="top"></a>
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg" />
    <img alt="${profile.handle} — ${profile.role}" src="assets/banner-dark.svg" width="100%" />
  </picture>

  <br />

  <p align="center">
    <sub>${profile.tagline}</sub>
  </p>
</div>

---

## Featured Systems

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/projects-light.svg" />
    <img alt="Featured Projects Grid" src="assets/projects-dark.svg" width="100%" />
  </picture>
</p>

| System | Domain | Release | Highlight | Status |
| :--- | :--- | :---: | :--- | :---: |
${tableRows}

---

## Engineering Stack & Focus

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg" />
    <img alt="Engineering Stack & Capabilities" src="assets/stack-dark.svg" width="100%" />
  </picture>
</p>

---

## Engineering Standards

- **Security by design:** strict tenant isolation, secret redaction, SSRF guards, air-gapped Docker workers, and \`default-deny\` permissions.
- **Reproducible operations:** clean container stacks, automated CI pipelines, dependency scanning, and versioned releases.
- **Verifiable evidence:** real benchmarks, strict static typing, automated tests, and honest operational documentation.
- **Editorial craft:** intentional light/dark design systems, accessibility (**WCAG 2.1 AA**), and distraction-free interfaces.

---

<p align="center">
  <sub>Want to add a new project to this portfolio? Edit <a href="data/projects.json"><code>data/projects.json</code></a> and run <code>npm run generate</code> — see <a href="docs/ADDING-PROJECTS.md"><strong>ADDING-PROJECTS.md</strong></a>.</sub>
</p>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/footer-light.svg" />
    <img alt="${profile.handle} Footer" src="assets/footer-dark.svg" width="100%" />
  </picture>
</div>
`;
}

const outputs = new Map([
  ["assets/banner-dark.svg", renderBanner("dark")],
  ["assets/banner-light.svg", renderBanner("light")],
  ["assets/projects-dark.svg", renderProjects("dark")],
  ["assets/projects-light.svg", renderProjects("light")],
  ["assets/stack-dark.svg", renderStack("dark")],
  ["assets/stack-light.svg", renderStack("light")],
  ["assets/footer-dark.svg", renderFooter("dark")],
  ["assets/footer-light.svg", renderFooter("light")],
  ["README.md", renderReadme()],
]);

if (CHECK_MODE) {
  let drift = false;
  for (const [rel, expected] of outputs) {
    const abs = path.join(ROOT, rel);
    const actual = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
    if (actual !== expected) {
      console.error(`DRIFT: ${rel} is out of date. Run: npm run generate`);
      drift = true;
    }
  }
  if (drift) process.exit(1);
  console.log(`OK: ${outputs.size} generated files match data/projects.json`);
} else {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  for (const [rel, content] of outputs) {
    fs.writeFileSync(path.join(ROOT, rel), content, "utf8");
    console.log(`wrote ${rel}`);
  }
}
