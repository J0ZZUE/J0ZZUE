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

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const PALETTE = {
  dark: {
    bg: "#090C12",
    card: "#10151E",
    border: "#222A38",
    text: "#F8FAFC",
    sub: "#CBD5E1",
    muted: "#8E9AAF",
    accent: "#36C2D6",
  },
  light: {
    bg: "#F9F8F4",
    card: "#FFFFFF",
    border: "#DDDCD4",
    text: "#14171A",
    sub: "#334155",
    muted: "#5B6472",
    accent: "#0B6B7A",
  },
};

function renderDivider(mode) {
  const c = PALETTE[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 24" width="1280" height="24" role="img" aria-label="">
  <line x1="0" y1="12" x2="588" y2="12" stroke="${c.border}" stroke-width="1"/>
  <circle cx="640" cy="12" r="3.5" fill="${c.accent}"/>
  <line x1="692" y1="12" x2="1280" y2="12" stroke="${c.border}" stroke-width="1"/>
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
            `<circle cx="24" cy="${92 + i * 24}" r="2.5" fill="${accent}" /><text x="36" y="${96 + i * 24}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12.5" fill="${c.sub}">${esc(item)}</text>`
        )
        .join("");
      return `
  <g transform="translate(${x}, 20)">
    <rect width="298" height="202" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2" />
    <rect x="20" y="0" width="54" height="3" rx="1.5" fill="${accent}" />
    <text x="20" y="32" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" font-weight="700" letter-spacing="1" fill="${accent}">${esc(col.eyebrow)}</text>
    <text x="20" y="59" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="16" font-weight="700" fill="${c.text}">${esc(col.title)}</text>
    ${rows}
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 242" width="1280" height="242" role="img" aria-label="Engineering Stack &amp; Capabilities">
  <rect width="1280" height="242" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5" />
  ${cols}
</svg>
`;
}

function renderFooter(mode) {
  const c = PALETTE[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 84" width="1280" height="84" role="img" aria-label="${esc(profile.handle)} Footer">
  <rect width="1280" height="84" rx="18" fill="${c.bg}" stroke="${c.border}" stroke-width="1.2" />
  <text x="640" y="38" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="700" fill="${c.text}">${esc(profile.handle)} — Engineering with Security, Clarity &amp; Craft</text>
  <text x="640" y="59" text-anchor="middle" font-family="'SFMono-Regular', Consolas, monospace" font-size="11.5" fill="${c.muted}">Generated from data/projects.json · Modular &amp; ready for future systems</text>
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
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png" />
    <img alt="${profile.handle} — ${profile.role}" src="assets/banner-dark.png" width="100%" />
  </picture>

  <br />

  <p>
    <a href="#featured-systems"><strong>Featured Systems</strong></a> ·
    <a href="#stack--craft"><strong>Stack &amp; Craft</strong></a> ·
    <a href="#engineering-principles"><strong>Principles</strong></a> ·
    <a href="docs/ADDING-PROJECTS.md"><strong>Add Future Projects</strong></a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/divider-light.svg" />
  <img alt="" src="assets/divider-dark.svg" width="100%" />
</picture>

## Featured Systems

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/projects-light.png" />
    <img alt="Featured Systems Gallery" src="assets/projects-dark.png" width="100%" />
  </picture>
</p>

| System | Domain | Release | Highlight | Status |
| :--- | :--- | :---: | :--- | :---: |
${tableRows}

<br />

## Stack & Craft

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg" />
    <img alt="Engineering Stack & Capabilities" src="assets/stack-dark.svg" width="100%" />
  </picture>
</p>

<br />

## Engineering Principles

<table>
  <tr>
    <td width="50%">
      <strong>Security by Design</strong><br />
      <sub>Tenant isolation, secret redaction, anti-SSRF guards, air-gapped Docker workers, and <code>default-deny</code> permissions baked into the core architecture.</sub>
    </td>
    <td width="50%">
      <strong>Reproducible Operations</strong><br />
      <sub>Containerized local stacks, automated GitHub Actions CI, dependency scanning, and versioned releases across every system.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Verifiable Evidence</strong><br />
      <sub>Real benchmarks, strict static typing, automated test suites, and transparent operational documentation — never vaporware.</sub>
    </td>
    <td width="50%">
      <strong>Editorial Craft</strong><br />
      <sub>Intentional light/dark design systems, accessibility (<strong>WCAG 2.1 AA</strong>), and calm, high-contrast interfaces free of visual noise.</sub>
    </td>
  </tr>
</table>

<br />

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/footer-light.svg" />
    <img alt="${profile.handle} Footer" src="assets/footer-dark.svg" width="100%" />
  </picture>
  <br />
  <sub>To add a future project: edit <a href="data/projects.json"><code>data/projects.json</code></a>, run <code>npm run generate &amp;&amp; npm run render</code>, and push.</sub>
</div>
`;
}

const REQUIRED_PNGS = [
  "assets/banner-dark.png",
  "assets/banner-light.png",
  "assets/projects-dark.png",
  "assets/projects-light.png",
  "assets/social-preview.png",
];

const outputs = new Map([
  ["assets/divider-dark.svg", renderDivider("dark")],
  ["assets/divider-light.svg", renderDivider("light")],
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
  for (const png of REQUIRED_PNGS) {
    if (!fs.existsSync(path.join(ROOT, png))) {
      console.error(`MISSING: ${png}. Run: npm run render`);
      drift = true;
    }
  }
  if (drift) process.exit(1);
  console.log(`OK: ${outputs.size} generated files + ${REQUIRED_PNGS.length} Retina PNGs verified`);
} else {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  for (const [rel, content] of outputs) {
    fs.writeFileSync(path.join(ROOT, rel), content, "utf8");
    console.log(`wrote ${rel}`);
  }
}
