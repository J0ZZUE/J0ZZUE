import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "projects.json");
const ASSETS_DIR = path.join(ROOT, "assets");
const CHECK_MODE = process.argv.includes("--check");

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const { profile, techBadges = [], skillIcons = {}, stackColumns, projects } = data;
const featured = projects.filter((p) => p.status === "featured");
const publicCount = featured.filter((p) => p.visibility === "public").length;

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
    elev: "#161D2A",
    border: "#222A38",
    text: "#F8FAFC",
    sub: "#CBD5E1",
    muted: "#8E9AAF",
    accent: "#36C2D6",
    ok: "#3DD68C",
  },
  light: {
    bg: "#F9F8F4",
    card: "#FFFFFF",
    elev: "#F3F2EC",
    border: "#DDDCD4",
    text: "#14171A",
    sub: "#334155",
    muted: "#5B6472",
    accent: "#0B6B7A",
    ok: "#157A46",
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

function renderTelemetry(mode) {
  const c = PALETTE[mode];
  const isDark = mode === "dark";
  const kpis = [
    { label: "SHIPPED SYSTEMS", value: String(featured.length).padStart(2, "0"), hint: `${publicCount} Open Source`, color: isDark ? "#36C2D6" : "#0B6B7A" },
    { label: "CI PIPELINES", value: "100%", hint: "All workflows green", color: c.ok },
    { label: "ARCHITECTURE", value: esc(profile.stats?.adrsDocumented || "11+ ADRs"), hint: "Documented decisions", color: isDark ? "#818CF8" : "#4338CA" },
    { label: "CORE RUNTIMES", value: esc(profile.stats?.ecosystems || "Py · Java · TS"), hint: "Multi-stack depth", color: isDark ? "#EA7054" : "#B83B28" },
  ];

  const cards = kpis
    .map(
      (k, idx) => `
  <g transform="translate(${24 + idx * 314}, 54)">
    <rect width="290" height="92" rx="14" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <text x="18" y="26" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="700" letter-spacing="1.1" fill="${k.color}">${k.label}</text>
    <text x="18" y="59" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="25" font-weight="800" fill="${c.text}">${k.value}</text>
    <text x="18" y="79" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.5" fill="${c.muted}">${esc(k.hint)}</text>
  </g>`
    )
    .join("");

  const segColors = featured.slice(0, 4).map((p) => (isDark ? p.accentDark : p.accentLight));
  const segs = segColors
    .map((color, idx) => {
      const segW = 298;
      const gap = 12;
      return `<rect x="${24 + idx * (segW + gap)}" y="164" width="${segW}" height="6" rx="3" fill="${color}" fill-opacity="0.88"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 188" width="1280" height="188" role="img" aria-label="Portfolio Engineering Telemetry">
  <style>
    @keyframes pulseDot {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .pulse { animation: pulseDot 2.4s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .pulse { animation: none; }
    }
  </style>
  <rect width="1280" height="188" rx="20" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>
  <circle class="pulse" cx="32" cy="30" r="4.5" fill="${c.ok}"/>
  <text x="46" y="34" font-family="'SFMono-Regular', Consolas, monospace" font-size="11" font-weight="700" letter-spacing="1.4" fill="${c.muted}">ENGINEERING SNAPSHOT · CONTINUOUSLY VERIFIED</text>
  <text x="1256" y="34" text-anchor="end" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" fill="${c.muted}">ZERO-TRUST · WCAG 2.1 AA · DOCKER</text>
  ${cards}
  ${segs}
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

function renderMermaid(lang) {
  const isEs = lang === "es";
  const projNodes = featured
    .map((p) => {
      const dom = isEs ? p.domainEs || p.domain : p.domain;
      return `    ${p.id}["${p.name} (${dom})"]`;
    })
    .join("\n");
  const edges = featured
    .map((p, idx) => {
      const targets = [
        "sec",
        "data",
        "ui",
        "ops",
      ];
      return `  ${p.id} --> ${targets[idx % targets.length]}`;
    })
    .join("\n");

  const labelSys = isEs ? "Sistemas en Produccion" : "Shipped Systems";
  const labelCore = isEs ? "Pilares Compartidos" : "Shared Foundations";
  const sec = isEs ? "Zero-Trust y Aislamiento" : "Zero-Trust & Isolation";
  const dat = "PostgreSQL & Valkey 8";
  const ui = isEs ? "UI Editorial WCAG 2.1 AA" : "Editorial WCAG 2.1 AA UI";
  const ops = isEs ? "CI/CD y SBOM Automatizado" : "Automated CI & SBOM";

  return `\`\`\`mermaid
flowchart LR
  subgraph SYS["${labelSys}"]
${projNodes}
  end
  subgraph CORE["${labelCore}"]
    sec["${sec}"]
    data["${dat}"]
    ui["${ui}"]
    ops["${ops}"]
  end
${edges}
  sec --> ops
  data --> ops
  ui --> ops
\`\`\``;
}

function renderTechMatrix(lang) {
  const isEs = lang === "es";
  const rows = techBadges
    .map((group) => {
      const cat = isEs ? group.categoryEs : group.categoryEn;
      const badges = group.badges
        .map((b) => {
          const encoded = encodeURIComponent(b.label);
          return `<img src="https://img.shields.io/badge/${encoded}-${b.color}?style=flat-square&amp;logo=${b.logo}&amp;logoColor=white" alt="${b.label}" />`;
        })
        .join(" ");
      return `| **${cat}** | ${badges} |`;
    })
    .join("\n");

  return `| ${isEs ? "Categoría" : "Category"} | ${isEs ? "Tecnologías principales" : "Core Technologies"} |\n| :--- | :--- |\n${rows}`;
}

function renderDeepDives(lang) {
  const isEs = lang === "es";
  return featured
    .map((p) => {
      const dom = isEs ? p.domainEs || p.domain : p.domain;
      const challenge = isEs ? p.challengeEs || p.challengeEn : p.challengeEn;
      const arch = isEs ? p.architectureEs || p.architectureEn : p.architectureEn;
      const highlights = (isEs ? p.highlightsEs || p.highlightsEn : p.highlightsEn) || [];
      const bullets = highlights.map((h) => `- ${h}`).join("\n");
      const links =
        p.visibility === "public" && p.repo
          ? `**${isEs ? "Enlaces" : "Links"}:** [Repository](https://github.com/${p.repo}) · [Release \`${p.version}\`](https://github.com/${p.repo}/releases/tag/${p.version}) · [Actions CI](https://github.com/${p.repo}/actions/workflows/ci.yml) · [Security](https://github.com/${p.repo}/blob/main/SECURITY.md)`
          : `**${isEs ? "Disponibilidad" : "Availability"}:** \`Private · Proprietary\` — ${isEs ? "Código cerrado, todos los derechos reservados." : "Closed-source, all rights reserved."}`;

      return `<details>
<summary><strong>${p.name} \`${p.version}\`</strong> — ${dom}</summary>

<br />

- **${isEs ? "Problema" : "Challenge"}:** ${challenge}
- **${isEs ? "Arquitectura" : "Architecture"}:** ${arch}

${bullets}

${links}

</details>`;
    })
    .join("\n\n");
}

function renderReadme(lang) {
  const isEs = lang === "es";
  const langToggle = isEs
    ? `<a href="README.md">English</a> · <strong>Español</strong>`
    : `<strong>English</strong> · <a href="README.es.md">Español</a>`;

  const tableRows = featured
    .map((p) => {
      const dom = isEs ? p.domainEs || p.domain : p.domain;
      const met = isEs ? p.metricEs || p.metric : p.metric;
      const link =
        p.visibility === "public" && p.repo
          ? `[**${p.name}**](https://github.com/${p.repo})`
          : `**${p.name}**`;
      const rel =
        p.visibility === "public" && p.repo
          ? `[\`${p.version}\`](https://github.com/${p.repo}/releases/tag/${p.version})`
          : `\`${p.version}\``;
      const status =
        p.visibility === "public" && p.repo
          ? `[![CI](https://github.com/${p.repo}/actions/workflows/ci.yml/badge.svg)](https://github.com/${p.repo}/actions/workflows/ci.yml)`
          : `\`Private · Proprietary\``;
      return `| ${link} | ${dom} | ${rel} | ${met} | ${status} |`;
    })
    .join("\n");

  const currently = (isEs ? profile.currentlyEs : profile.currentlyEn)
    .map((item) => `<li>${item.replaceAll("**", "<strong>").replace(/<strong>(.*?)<strong>/g, "<strong>$1</strong>")}</li>`)
    .join("\n        ");

  const whatIBuild = ((isEs ? profile.whatIBuildEs : profile.whatIBuildEn) || [])
    .map((item) => `<li>${item.replaceAll("**", "<strong>").replace(/<strong>(.*?)<strong>/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>")}</li>`)
    .join("\n        ");

  const typingLines = ((isEs ? profile.typingLinesEs : profile.typingLinesEn) || [isEs ? profile.roleEs : profile.role])
    .map((line) => encodeURIComponent(line))
    .join(";");

  const row1 = (skillIcons.row1 || []).join(",");
  const row2 = (skillIcons.row2 || []).join(",");
  const skillIconsBlock =
    row1 && row2
      ? `<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=${row1}&amp;theme=dark&amp;perline=9" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=${row1}&amp;theme=light&amp;perline=9" />
    <img alt="Core Languages &amp; Frameworks" src="https://skillicons.dev/icons?i=${row1}&amp;theme=dark&amp;perline=9" />
  </picture>
  <br />
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=${row2}&amp;theme=dark&amp;perline=9" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=${row2}&amp;theme=light&amp;perline=9" />
    <img alt="Data, Security &amp; Infrastructure" src="https://skillicons.dev/icons?i=${row2}&amp;theme=dark&amp;perline=9" />
  </picture>
</p>`
      : "";

  const user = profile.handle;
  const statsUrlDark = `https://github-readme-stats.vercel.app/api?username=${user}&amp;show_icons=true&amp;hide_border=false&amp;bg_color=090C12&amp;border_color=222A38&amp;title_color=36C2D6&amp;icon_color=3DD68C&amp;text_color=CBD5E1&amp;border_radius=12`;
  const statsUrlLight = `https://github-readme-stats.vercel.app/api?username=${user}&amp;show_icons=true&amp;hide_border=false&amp;bg_color=F9F8F4&amp;border_color=DDDCD4&amp;title_color=0B6B7A&amp;icon_color=157A46&amp;text_color=334155&amp;border_radius=12`;
  const streakUrlDark = `https://streak-stats.demolab.com/?user=${user}&amp;background=090C12&amp;border=222A38&amp;stroke=222A38&amp;ring=36C2D6&amp;fire=3DD68C&amp;currStreakLabel=36C2D6&amp;currStreakNum=F8FAFC&amp;sideNums=F8FAFC&amp;sideLabels=8E9AAF&amp;dates=8E9AAF&amp;border_radius=12`;
  const streakUrlLight = `https://streak-stats.demolab.com/?user=${user}&amp;background=F9F8F4&amp;border=DDDCD4&amp;stroke=DDDCD4&amp;ring=0B6B7A&amp;fire=157A46&amp;currStreakLabel=0B6B7A&amp;currStreakNum=14171A&amp;sideNums=14171A&amp;sideLabels=5B6472&amp;dates=5B6472&amp;border_radius=12`;
  const langsUrlDark = `https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&amp;layout=compact&amp;langs_count=8&amp;bg_color=090C12&amp;border_color=222A38&amp;title_color=36C2D6&amp;text_color=CBD5E1&amp;border_radius=12`;
  const langsUrlLight = `https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&amp;layout=compact&amp;langs_count=8&amp;bg_color=F9F8F4&amp;border_color=DDDCD4&amp;title_color=0B6B7A&amp;text_color=334155&amp;border_radius=12`;
  const prodUrlDark = `https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=${user}&amp;theme=tokyonight&amp;utcOffset=-6`;
  const prodUrlLight = `https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=${user}&amp;theme=default&amp;utcOffset=-6`;
  const summaryUrlDark = `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${user}&amp;theme=tokyonight`;
  const summaryUrlLight = `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${user}&amp;theme=default`;

  return `<a id="top"></a>
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png" />
    <img alt="${profile.handle} — ${isEs ? profile.roleEs : profile.role}" src="assets/banner-dark.png" width="100%" />
  </picture>

  <br />

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=36C2D6&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=${typingLines}" />
    <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=0B6B7A&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=${typingLines}" />
    <img alt="${isEs ? profile.roleEs : profile.role}" src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=36C2D6&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=${typingLines}" />
  </picture>

  <p>${langToggle}</p>

  <p>
    <a href="https://github.com/${profile.handle}/${profile.handle}/actions/workflows/verify.yml"><img src="https://github.com/${profile.handle}/${profile.handle}/actions/workflows/verify.yml/badge.svg" alt="Profile CI" /></a>
    <img src="https://img.shields.io/badge/Systems-${featured.length}%20Shipped-0B6B7A?style=flat-square" alt="Systems Shipped" />
    <img src="https://img.shields.io/badge/Focus-AI%20%C2%B7%20APIs%20%C2%B7%20AppSec-4338CA?style=flat-square" alt="Focus Areas" />
    <img src="https://img.shields.io/badge/Standard-Zero--Trust%20%C2%B7%20WCAG%20AA-157A46?style=flat-square" alt="Engineering Standards" />
  </p>

  <p>
    <a href="${isEs ? "#sobre-mí" : "#about"}"><strong>${isEs ? "Sobre mí" : "About"}</strong></a> ·
    <a href="${isEs ? "#ecosistema-de-ingeniería" : "#engineering-ecosystem"}"><strong>${isEs ? "Ecosistema" : "Ecosystem"}</strong></a> ·
    <a href="${isEs ? "#sistemas-destacados" : "#featured-systems"}"><strong>${isEs ? "Proyectos" : "Featured Systems"}</strong></a> ·
    <a href="#stack--craft"><strong>Stack</strong></a> ·
    <a href="${isEs ? "#analítica-y-actividad" : "#analytics--activity"}"><strong>${isEs ? "Analítica" : "Analytics"}</strong></a> ·
    <a href="${isEs ? "#principios-de-ingeniería" : "#engineering-principles"}"><strong>${isEs ? "Principios" : "Principles"}</strong></a> ·
    <a href="docs/ADDING-PROJECTS.md"><strong>${isEs ? "Agregar proyectos" : "Add Projects"}</strong></a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/divider-light.svg" />
  <img alt="" src="assets/divider-dark.svg" width="100%" />
</picture>

## ${isEs ? "Sobre mí" : "About"}

${isEs ? profile.aboutEs : profile.aboutEn}

> [!TIP]
> **${isEs ? "Enfoque distintivo:" : "Core philosophy:"}** ${isEs ? "combinar rigor de arquitectura, seguridad por diseño y evidencia real con interfaces sobrias, rápidas y accesibles — pensadas para personas, no solo para compilar." : "pairing backend rigor, security-by-design, and verifiable evidence with calm, fast, accessible interfaces crafted for humans — not just to compile."}

<table>
  <tr>
    <th width="50%" align="left">${isEs ? "Qué construyo" : "What I Engineer"}</th>
    <th width="50%" align="left">${isEs ? "En qué estoy trabajando ahora" : "Currently Building &amp; Exploring"}</th>
  </tr>
  <tr>
    <td valign="top">
      <ul>
        ${whatIBuild}
      </ul>
    </td>
    <td valign="top">
      <ul>
        ${currently}
      </ul>
    </td>
  </tr>
</table>

---

## ${isEs ? "Ecosistema de ingeniería" : "Engineering Ecosystem"}

${renderMermaid(lang)}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/telemetry-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/telemetry-light.svg" />
    <img alt="Engineering Telemetry Snapshot" src="assets/telemetry-dark.svg" width="100%" />
  </picture>
</p>

---

## ${isEs ? "Sistemas destacados" : "Featured Systems"}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/projects-light.png" />
    <img alt="Featured Systems Gallery" src="assets/projects-dark.png" width="100%" />
  </picture>
</p>

| ${isEs ? "Sistema" : "System"} | ${isEs ? "Dominio" : "Domain"} | Release | ${isEs ? "Destacado" : "Highlight"} | ${isEs ? "Estado" : "Status"} |
| :--- | :--- | :---: | :--- | :---: |
${tableRows}

### ${isEs ? "Fichas de arquitectura (desplegables)" : "Architecture Deep-Dives"}

${renderDeepDives(lang)}

---

## Stack & Craft

${skillIconsBlock}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg" />
    <img alt="Engineering Stack & Capabilities" src="assets/stack-dark.svg" width="100%" />
  </picture>
</p>

<details>
<summary><strong>${isEs ? "Ver matriz completa de tecnologías (Shields.io)" : "Expand full technology badge matrix (Shields.io)"}</strong></summary>

<br />

${renderTechMatrix(lang)}

</details>

---

## ${isEs ? "Analítica y actividad" : "Analytics & Activity"}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${summaryUrlDark}" />
    <source media="(prefers-color-scheme: light)" srcset="${summaryUrlLight}" />
    <img alt="${user} Profile Summary" src="${summaryUrlDark}" width="100%" />
  </picture>
</p>

<table align="center" width="100%">
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="${statsUrlDark}" />
        <source media="(prefers-color-scheme: light)" srcset="${statsUrlLight}" />
        <img alt="${user} GitHub Stats" src="${statsUrlDark}" width="100%" />
      </picture>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="${streakUrlDark}" />
        <source media="(prefers-color-scheme: light)" srcset="${streakUrlLight}" />
        <img alt="${user} Streak Stats" src="${streakUrlDark}" width="100%" />
      </picture>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="${langsUrlDark}" />
        <source media="(prefers-color-scheme: light)" srcset="${langsUrlLight}" />
        <img alt="${user} Top Languages" src="${langsUrlDark}" width="100%" />
      </picture>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="${prodUrlDark}" />
        <source media="(prefers-color-scheme: light)" srcset="${prodUrlLight}" />
        <img alt="${user} Productive Time" src="${prodUrlDark}" width="100%" />
      </picture>
    </td>
  </tr>
</table>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/${user}/${user}/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/${user}/${user}/output/github-snake.svg" />
    <img alt="Contribution Snake Animation" src="https://raw.githubusercontent.com/${user}/${user}/output/github-snake-dark.svg" width="100%" />
  </picture>
</p>

---

## ${isEs ? "Principios de ingeniería" : "Engineering Principles"}

<table>
  <tr>
    <td width="50%">
      <strong>${isEs ? "Seguridad por diseño" : "Security by Design"}</strong><br />
      <sub>${isEs ? "Aislamiento multi-tenant, redacción de secretos, protección Anti-SSRF, workers Docker <em>air-gapped</em> y permisos <code>default-deny</code> desde la arquitectura." : "Tenant isolation, secret redaction, anti-SSRF guards, air-gapped Docker workers, and <code>default-deny</code> permissions baked into the core architecture."}</sub>
    </td>
    <td width="50%">
      <strong>${isEs ? "Operación reproducible" : "Reproducible Operations"}</strong><br />
      <sub>${isEs ? "Entornos contenedorizados, CI/CD automatizado en GitHub Actions, escaneo de dependencias y releases versionados en cada sistema." : "Containerized local stacks, automated GitHub Actions CI, dependency scanning, and versioned releases across every system."}</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>${isEs ? "Evidencia verificable" : "Verifiable Evidence"}</strong><br />
      <sub>${isEs ? "Benchmarks reales, tipado estricto, pruebas automatizadas y documentación operativa honesta." : "Real benchmarks, strict static typing, automated test suites, and transparent operational documentation — never vaporware."}</sub>
    </td>
    <td width="50%">
      <strong>${isEs ? "Acabado editorial" : "Editorial Craft"}</strong><br />
      <sub>${isEs ? "Sistemas de diseño claro/oscuro con intención, accesibilidad (<strong>WCAG 2.1 AA</strong>) e interfaces limpias sin ruido visual." : "Intentional light/dark design systems, accessibility (<strong>WCAG 2.1 AA</strong>), and calm, high-contrast interfaces free of visual noise."}</sub>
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
  <sub><a href="#top">↑ ${isEs ? "Volver arriba" : "Back to top"}</a> · ${isEs ? "Para agregar futuros proyectos:" : "To add a future project:"} <a href="data/projects.json"><code>data/projects.json</code></a> → <code>npm run generate &amp;&amp; npm run render</code></sub>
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
  ["assets/telemetry-dark.svg", renderTelemetry("dark")],
  ["assets/telemetry-light.svg", renderTelemetry("light")],
  ["assets/stack-dark.svg", renderStack("dark")],
  ["assets/stack-light.svg", renderStack("light")],
  ["assets/footer-dark.svg", renderFooter("dark")],
  ["assets/footer-light.svg", renderFooter("light")],
  ["README.md", renderReadme("en")],
  ["README.es.md", renderReadme("es")],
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
