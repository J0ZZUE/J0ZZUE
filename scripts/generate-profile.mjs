import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "projects.json");
const ASSETS_DIR = path.join(ROOT, "assets");
const CHECK_MODE = process.argv.includes("--check");

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const { profile, architectureNotes = [], techBadges = [], skillIcons = {}, stackColumns, projects } = data;
const featured = projects.filter((p) => p.status === "featured");

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const FONT_MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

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
    violet: "#818CF8",
    coral: "#EA7054",
    amber: "#F0B354",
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
    violet: "#4338CA",
    coral: "#B83B28",
    amber: "#B4690E",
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

const SECTIONS = [
  { num: "01", en: "IDENTITY & LIVE TERMINAL", es: "IDENTIDAD Y TERMINAL EN VIVO", metaEn: "INTERACTIVE BENTO", metaEs: "BENTO INTERACTIVO" },
  { num: "02", en: "FEATURED SYSTEMS", es: "SISTEMAS DESTACADOS", metaEn: "CLICKABLE BENTO 2×2", metaEs: "BENTO 2×2 CLICABLE" },
  { num: "03", en: "SYSTEMS ARCHITECTURE & ADRS", es: "ARQUITECTURA Y ADRS", metaEn: "SIGNAL FLOW", metaEs: "FLUJO DE SEÑALES" },
  { num: "04", en: "STACK, TELEMETRY & 3D SKYLINE", es: "STACK, TELEMETRÍA Y SKYLINE 3D", metaEn: "AUTO-SYNC · 6H", metaEs: "SYNC AUTO · 6H" },
  { num: "05", en: "ENGINEERING PRINCIPLES & PLAYGROUND", es: "PRINCIPIOS Y PLAYGROUND", metaEn: "STANDARDS", metaEs: "ESTÁNDARES" },
];

function renderSectionHeader(section, mode, lang) {
  const c = PALETTE[mode];
  const isEs = lang === "es";
  const title = isEs ? section.es : section.en;
  const meta = isEs ? section.metaEs : section.metaEn;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 54" width="1280" height="54" role="img" aria-label="${esc(`${section.num} ${title}`)}">
  <rect x="0" y="14" width="38" height="24" rx="7" fill="${c.elev}" stroke="${c.border}" stroke-width="1"/>
  <text x="19" y="30" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${c.accent}">${section.num}</text>
  <text x="52" y="31" font-family="${FONT_SANS}" font-size="14" font-weight="800" letter-spacing="1.4" fill="${c.text}">${esc(title)}</text>
  <line x1="0" y1="49" x2="1280" y2="49" stroke="${c.border}" stroke-width="1"/>
  <rect x="0" y="48" width="96" height="2" rx="1" fill="${c.accent}"/>
  <text x="1280" y="30" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" font-weight="600" letter-spacing="1.1" fill="${c.muted}">${esc(meta)}</text>
</svg>
`;
}

function renderEcosystem(mode, lang) {
  const c = PALETTE[mode];
  const isDark = mode === "dark";
  const isEs = lang === "es";

  const sysNodes = featured.slice(0, 4).map((p, i) => ({
    y: 72 + i * 74,
    name: p.name,
    sub: (isEs ? p.domainEs || p.domain : p.domain).split("&")[0].trim(),
    ver: p.version,
    col: isDark ? p.accentDark : p.accentLight,
  }));

  const foundations = [
    { y: 72, t: isEs ? "Zero-Trust y Aislamiento" : "Zero-Trust & Isolation", s: "FORCE RLS · Air-Gap · Anti-SSRF", col: c.accent },
    { y: 146, t: isEs ? "Motores de Datos" : "Data & Streaming Engines", s: "PG 18 · pgvector · Valkey 8 Lua", col: c.violet },
    { y: 220, t: isEs ? "Sistema Editorial UI" : "Editorial Design System", s: "Dark/Light · WCAG 2.1 AA · PWA", col: c.coral },
    { y: 294, t: isEs ? "CI/CD y Supply Chain" : "Automated CI & Supply Chain", s: "GitHub Actions · Trivy · SPDX", col: c.ok },
  ];

  const slos = [
    { y: 72, t: "15.4 ms SSE Cancel", s: isEs ? "Aether · Cancelación cooperativa" : "Aether · Cooperative abort", col: c.accent },
    { y: 146, t: "8.4 ms Gateway p95", s: "APIForge · Netty + Lua", col: isDark ? "#38BDF8" : "#0369A1" },
    { y: 220, t: "4 SHA-256 Scanners", s: isEs ? "DevVault · Workers air-gapped" : "DevVault · Air-gapped workers", col: c.violet },
    { y: 294, t: "100% Client-Side PWA", s: isEs ? "Folio · 20+ formatos offline" : "Folio · 20+ formats offline", col: c.coral },
  ];

  const curves = [
    { x1: 318, y1: sysNodes[0].y + 29, x2: 472, y2: foundations[0].y + 29, col: sysNodes[0].col },
    { x1: 318, y1: sysNodes[0].y + 29, x2: 472, y2: foundations[1].y + 29, col: sysNodes[0].col },
    { x1: 318, y1: sysNodes[1].y + 29, x2: 472, y2: foundations[0].y + 29, col: sysNodes[1].col },
    { x1: 318, y1: sysNodes[1].y + 29, x2: 472, y2: foundations[1].y + 29, col: sysNodes[1].col },
    { x1: 318, y1: sysNodes[2].y + 29, x2: 472, y2: foundations[0].y + 29, col: sysNodes[2].col },
    { x1: 318, y1: sysNodes[2].y + 29, x2: 472, y2: foundations[3].y + 29, col: sysNodes[2].col },
    { x1: 318, y1: sysNodes[3].y + 29, x2: 472, y2: foundations[2].y + 29, col: sysNodes[3].col },
    { x1: 318, y1: sysNodes[3].y + 29, x2: 472, y2: foundations[3].y + 29, col: sysNodes[3].col },
    { x1: 792, y1: foundations[0].y + 29, x2: 948, y2: slos[0].y + 29, col: c.accent },
    { x1: 792, y1: foundations[1].y + 29, x2: 948, y2: slos[1].y + 29, col: c.violet },
    { x1: 792, y1: foundations[2].y + 29, x2: 948, y2: slos[3].y + 29, col: c.coral },
    { x1: 792, y1: foundations[3].y + 29, x2: 948, y2: slos[2].y + 29, col: c.ok },
  ];

  const pathsBase = curves
    .map((p) => {
      const mx = (p.x1 + p.x2) / 2;
      return `<path d="M ${p.x1} ${p.y1} C ${mx} ${p.y1}, ${mx} ${p.y2}, ${p.x2} ${p.y2}" fill="none" stroke="${c.border}" stroke-width="1.4"/>`;
    })
    .join("");

  const pathsFlow = curves
    .map((p, i) => {
      const mx = (p.x1 + p.x2) / 2;
      const delay = (i * 0.2).toFixed(1);
      return `<path class="flow" style="animation-delay:${delay}s" d="M ${p.x1} ${p.y1} C ${mx} ${p.y1}, ${mx} ${p.y2}, ${p.x2} ${p.y2}" fill="none" stroke="${p.col}" stroke-width="1.8" stroke-opacity="0.78" stroke-dasharray="6 14"/>`;
    })
    .join("");

  const sysCards = sysNodes
    .map(
      (n) => `
    <g transform="translate(36, ${n.y})">
      <rect width="282" height="58" rx="12" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
      <rect x="0" y="14" width="3" height="30" rx="1.5" fill="${n.col}"/>
      <text x="18" y="26" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${c.text}">${esc(n.name)}</text>
      <text x="18" y="44" font-family="${FONT_SANS}" font-size="11" fill="${c.muted}">${esc(n.sub)}</text>
      <rect x="218" y="18" width="48" height="22" rx="6" fill="${c.elev}" stroke="${c.border}" stroke-width="1"/>
      <text x="242" y="33" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${c.sub}">${esc(n.ver)}</text>
    </g>`
    )
    .join("");

  const fndCards = foundations
    .map(
      (f) => `
    <g transform="translate(472, ${f.y})">
      <rect width="320" height="58" rx="12" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
      <circle cx="20" cy="29" r="5" fill="${f.col}" fill-opacity="0.22" stroke="${f.col}" stroke-width="1.5"/>
      <circle cx="20" cy="29" r="2" fill="${f.col}"/>
      <text x="36" y="26" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${c.text}">${esc(f.t)}</text>
      <text x="36" y="44" font-family="${FONT_MONO}" font-size="10" fill="${c.muted}">${esc(f.s)}</text>
    </g>`
    )
    .join("");

  const sloCards = slos
    .map(
      (s) => `
    <g transform="translate(948, ${s.y})">
      <rect width="296" height="58" rx="12" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
      <circle class="pulse" cx="20" cy="29" r="4" fill="${s.col}"/>
      <text x="36" y="26" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="${c.text}">${esc(s.t)}</text>
      <text x="36" y="44" font-family="${FONT_SANS}" font-size="11" fill="${c.muted}">${esc(s.s)}</text>
    </g>`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 382" width="1280" height="382" role="img" aria-label="${isEs ? "Arquitectura de sistemas" : "Systems architecture blueprint"}">
  <style>
    @keyframes flowDash { to { stroke-dashoffset: -40; } }
    @keyframes pulseDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    .flow { animation: flowDash 2.2s linear infinite; }
    .pulse { animation: pulseDot 2.4s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .flow, .pulse { animation: none; }
    }
  </style>
  <rect width="1280" height="382" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>

  <!-- Column Headers -->
  <text x="36" y="44" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${c.muted}">${isEs ? "01 · SISTEMAS EN PRODUCCIÓN" : "01 · SHIPPED SYSTEMS"}</text>
  <text x="472" y="44" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${c.accent}">${isEs ? "02 · PILARES COMPARTIDOS" : "02 · SHARED FOUNDATIONS"}</text>
  <text x="948" y="44" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${c.ok}">${isEs ? "03 · RESULTADOS VERIFICADOS" : "03 · VERIFIED OUTCOMES"}</text>

  <!-- Signal Paths -->
  ${pathsBase}
  ${pathsFlow}

  <!-- Nodes -->
  ${sysCards}
  ${fndCards}
  ${sloCards}
</svg>
`;
}

function renderBenchmarks(mode, lang) {
  const c = PALETTE[mode];
  const isEs = lang === "es";
  const items = [
    {
      name: "Aether",
      ver: "v0.2.0",
      badge: "15.4 ms SSE",
      detail: isEs ? "p95 5.6 ms · 22/22 pytest · RAG híbrido" : "p95 5.6 ms · 22/22 pytest · Hybrid RAG",
      pct: 92,
      col: c.accent,
    },
    {
      name: "APIForge",
      ver: "v1.0.0",
      badge: "8.4 ms p95",
      detail: isEs ? "PG18 FORCE RLS · 5/5 Maven · 7/7 Vitest" : "PG18 FORCE RLS · 5/5 Maven · 7/7 Vitest",
      pct: 88,
      col: mode === "dark" ? "#60A5FA" : "#1D4ED8",
    },
    {
      name: "DevVault",
      ver: "v1.0.0",
      badge: "4 SHA-256",
      detail: isEs ? "Air-gap · gin 8.1s · bloqueo symlink zod" : "Air-gap · gin 8.1s · zod symlink guard",
      pct: 94,
      col: c.violet,
    },
    {
      name: "Folio",
      ver: "v1.0.0",
      badge: isEs ? "0 B subidos" : "0 B upload",
      detail: isEs ? "20+ formatos · 53/53 Vitest · Privado" : "20+ formats · 53/53 Vitest · Private",
      pct: 100,
      col: c.coral,
    },
  ];

  const cards = items
    .map((it, i) => {
      const colIdx = i % 2;
      const rowIdx = Math.floor(i / 2);
      const x = 28 + colIdx * 622;
      const y = 78 + rowIdx * 96;
      const barW = 554;
      const fillW = Math.round((it.pct / 100) * barW);
      return `
  <g transform="translate(${x}, ${y})">
    <rect width="602" height="80" rx="14" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <rect x="0" y="18" width="3" height="44" rx="1.5" fill="${it.col}"/>
    <text x="20" y="30" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${c.text}">${esc(it.name)}</text>
    <rect x="92" y="16" width="52" height="19" rx="6" fill="${c.elev}" stroke="${c.border}" stroke-width="1"/>
    <text x="118" y="29" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${c.sub}">${esc(it.ver)}</text>
    <text x="580" y="30" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${it.col}">${esc(it.badge)}</text>
    <text x="20" y="49" font-family="${FONT_MONO}" font-size="10.2" fill="${c.muted}">${esc(it.detail)}</text>
    <rect x="20" y="60" width="${barW}" height="6" rx="3" fill="${c.elev}"/>
    <rect class="bar" style="animation-delay:${(i * 0.1).toFixed(2)}s" x="20" y="60" width="${fillW}" height="6" rx="3" fill="${it.col}"/>
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 286" width="1280" height="286" role="img" aria-label="${isEs ? "Comparativa de SLOs y telemetría cruzada" : "Cross-system SLO and telemetry matrix"}">
  <style>
    @keyframes barIn { from { transform: scaleX(0.15); opacity: 0.4; } to { transform: scaleX(1); opacity: 1; } }
    @keyframes pulseDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    .bar { transform-box: fill-box; transform-origin: left center; animation: barIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .pulse { animation: pulseDot 2.2s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .bar, .pulse { animation: none; transform: none; opacity: 1; }
    }
  </style>
  <rect width="1280" height="286" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>
  <rect x="28" y="0" width="84" height="3" rx="1.5" fill="${c.accent}"/>
  <circle class="pulse" cx="38" cy="34" r="4" fill="${c.ok}"/>
  <text x="50" y="38" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.3" fill="${c.accent}">${isEs ? "TELEMETRÍA CRUZADA · SLOS Y SEGURIDAD ZERO-TRUST" : "CROSS-SYSTEM TELEMETRY · SLOS &amp; ZERO-TRUST GUARDS"}</text>
  <text x="28" y="60" font-family="${FONT_SANS}" font-size="15.5" font-weight="800" fill="${c.text}">${isEs ? "Evidencia medida en los 4 sistemas desplegados" : "Measured evidence across all 4 shipped systems"}</text>
  <text x="1252" y="38" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${c.muted}">${isEs ? "VERIFICADO EN CI" : "CI VERIFIED"}</text>
  ${cards}
</svg>
`;
}

function stackGlyph(idx, color) {
  if (idx === 0) {
    return `<g transform="translate(254, 22)" stroke="${color}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="18" height="6" rx="2"/><rect x="2" y="12" width="18" height="6" rx="2"/><circle cx="6" cy="5" r="0.8" fill="${color}"/><circle cx="6" cy="15" r="0.8" fill="${color}"/></g>`;
  }
  if (idx === 1) {
    return `<g transform="translate(254, 22)" stroke="${color}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M11 1l2.2 6.8L20 10l-6.8 2.2L11 19l-2.2-6.8L2 10l6.8-2.2z"/></g>`;
  }
  if (idx === 2) {
    return `<g transform="translate(254, 22)" stroke="${color}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="18" height="14" rx="2.5"/><line x1="2" y1="8" x2="20" y2="8"/><line x1="8" y1="8" x2="8" y2="17"/></g>`;
  }
  return `<g transform="translate(254, 22)" stroke="${color}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M11 1L3 4.5v5.8C3 15 6.4 18.8 11 20c4.6-1.2 8-5 8-9.7V4.5z"/><path d="M8 10.5l2 2 4-4"/></g>`;
}

function renderStack(mode) {
  const c = PALETTE[mode];
  const depthFilled = [5, 4, 5, 5];
  const cols = stackColumns
    .map((col, idx) => {
      const x = 20 + idx * 314;
      const accent = mode === "dark" ? col.accentDark : col.accentLight;
      const rows = col.items
        .map(
          (item, i) =>
            `<circle cx="24" cy="${96 + i * 24}" r="2.5" fill="${accent}" /><text x="36" y="${100 + i * 24}" font-family="${FONT_SANS}" font-size="12.5" fill="${c.sub}">${esc(item)}</text>`
        )
        .join("");
      const segs = Array.from({ length: 5 }, (_, s) => {
        const filled = s < (depthFilled[idx] ?? 4);
        return `<rect x="${20 + s * 52}" y="228" width="46" height="4" rx="2" fill="${filled ? accent : c.border}" fill-opacity="${filled ? "0.9" : "0.6"}"/>`;
      }).join("");
      return `
  <g transform="translate(${x}, 20)">
    <rect width="298" height="248" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2" />
    <rect x="20" y="0" width="54" height="3" rx="1.5" fill="${accent}" />
    ${stackGlyph(idx, accent)}
    <text x="20" y="32" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1" fill="${accent}">${esc(col.eyebrow)}</text>
    <text x="20" y="61" font-family="${FONT_SANS}" font-size="16" font-weight="700" fill="${c.text}">${esc(col.title)}</text>
    ${rows}
    ${segs}
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 288" width="1280" height="288" role="img" aria-label="Engineering Stack &amp; Capabilities">
  <rect width="1280" height="288" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5" />
  ${cols}
</svg>
`;
}

function principleIcon(idx, color) {
  if (idx === 0) {
    return `<path d="M12 2L4 5.5v6C4 16.5 7.4 20.6 12 22c4.6-1.4 8-5.5 8-10.5v-6z" stroke="${color}" stroke-width="1.8" fill="none" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (idx === 1) {
    return `<rect x="4" y="4" width="16" height="6" rx="2" stroke="${color}" stroke-width="1.8" fill="none"/><rect x="4" y="14" width="16" height="6" rx="2" stroke="${color}" stroke-width="1.8" fill="none"/><circle cx="8" cy="7" r="1" fill="${color}"/><circle cx="8" cy="17" r="1" fill="${color}"/>`;
  }
  if (idx === 2) {
    return `<polyline points="3 13 8 13 10.5 6 14 18 16.5 13 21 13" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return `<rect x="4" y="4" width="7" height="7" rx="1.5" stroke="${color}" stroke-width="1.8" fill="none"/><rect x="13" y="4" width="7" height="7" rx="1.5" stroke="${color}" stroke-width="1.8" fill="none"/><rect x="4" y="13" width="7" height="7" rx="1.5" stroke="${color}" stroke-width="1.8" fill="none"/><rect x="13" y="13" width="7" height="7" rx="1.5" stroke="${color}" stroke-width="1.8" fill="${color}" fill-opacity="0.25"/>`;
}

function renderPrinciples(mode, lang) {
  const c = PALETTE[mode];
  const isEs = lang === "es";

  const cards = isEs
    ? [
        {
          t: "Seguridad por diseño",
          l1: "Aislamiento multi-tenant, redacción de secretos, Anti-SSRF,",
          l2: "workers Docker air-gapped y permisos default-deny.",
          col: c.accent,
        },
        {
          t: "Operación reproducible",
          l1: "Stacks contenedorizados, CI/CD automatizado en Actions,",
          l2: "escaneo de dependencias y releases versionados.",
          col: c.ok,
        },
        {
          t: "Evidencia verificable",
          l1: "Benchmarks reales, tipado estricto, pruebas automatizadas",
          l2: "y documentación operativa transparente.",
          col: c.violet,
        },
        {
          t: "Acabado editorial",
          l1: "Sistemas de diseño claro/oscuro con intención, contraste",
          l2: "WCAG 2.1 AA e interfaces limpias sin ruido visual.",
          col: c.coral,
        },
      ]
    : [
        {
          t: "Security by Design",
          l1: "Tenant isolation, secret redaction, anti-SSRF guards,",
          l2: "air-gapped Docker workers & default-deny permissions.",
          col: c.accent,
        },
        {
          t: "Reproducible Operations",
          l1: "Containerized stacks, automated GitHub Actions CI/CD,",
          l2: "dependency scanning & versioned releases everywhere.",
          col: c.ok,
        },
        {
          t: "Verifiable Evidence",
          l1: "Real benchmarks, strict static typing, automated suites",
          l2: "and transparent operational docs — never vaporware.",
          col: c.violet,
        },
        {
          t: "Editorial Craft",
          l1: "Intentional light/dark design systems, WCAG 2.1 AA",
          l2: "contrast & calm interfaces free of visual clutter.",
          col: c.coral,
        },
      ];

  const items = cards
    .map((k, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 22 + col * 628;
      const y = 22 + row * 124;
      return `
    <g transform="translate(${x}, ${y})">
      <rect width="608" height="108" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
      <rect x="0" y="22" width="3" height="64" rx="1.5" fill="${k.col}"/>
      <g transform="translate(24, 30)">
        <rect width="44" height="44" rx="12" fill="${c.elev}" stroke="${k.col}" stroke-opacity="0.35" stroke-width="1.2"/>
        <g transform="translate(10, 10)">${principleIcon(idx, k.col)}</g>
      </g>
      <text x="86" y="42" font-family="${FONT_SANS}" font-size="16" font-weight="700" fill="${c.text}">${esc(k.t)}</text>
      <text x="86" y="66" font-family="${FONT_SANS}" font-size="12.5" fill="${c.muted}">${esc(k.l1)}</text>
      <text x="86" y="84" font-family="${FONT_SANS}" font-size="12.5" fill="${c.muted}">${esc(k.l2)}</text>
    </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 276" width="1280" height="276" role="img" aria-label="${isEs ? "Principios de ingeniería" : "Engineering Principles"}">
  <rect width="1280" height="276" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>
  ${items}
</svg>
`;
}

function renderRepoOrbit(mode, lang) {
  const c = PALETTE[mode];
  const isDark = mode === "dark";
  const isEs = lang === "es";

  const radii = [54, 86, 118, 146];
  const durations = [14, 20, 28, 36];
  const startAngles = [-35, 70, 190, 300];
  const planets = featured.slice(0, 4).map((p, idx) => ({
    r: radii[idx],
    dur: durations[idx],
    angle: startAngles[idx],
    name: p.name,
    domain: (isEs ? p.domainEs || p.domain : p.domain).split("&")[0].trim(),
    ver: p.version,
    vis: p.visibility === "public" ? "PUBLIC" : "PRIVATE",
    col: isDark ? p.accentDark : p.accentLight,
    ring: idx === 1,
  }));

  const cx = 290;
  const cy = 170;

  const orbitRings = planets
    .map(
      (pl) =>
        `<circle cx="${cx}" cy="${cy}" r="${pl.r}" fill="none" stroke="${c.border}" stroke-width="1.2" stroke-dasharray="4 6"/>`
    )
    .join("");

  const orbitBodies = planets
    .map(
      (pl, i) => `
    <g class="orb o${i + 1}" style="transform-origin:${cx}px ${cy}px; animation-duration:${pl.dur}s;">
      <g transform="rotate(${pl.angle}, ${cx}, ${cy})">
        ${pl.ring ? `<ellipse cx="${cx + pl.r}" cy="${cy}" rx="14" ry="5" fill="none" stroke="${pl.col}" stroke-opacity="0.65" stroke-width="1.4" transform="rotate(-18, ${cx + pl.r}, ${cy})"/>` : ""}
        <circle cx="${cx + pl.r}" cy="${cy}" r="11" fill="${pl.col}" fill-opacity="0.22"/>
        <circle cx="${cx + pl.r}" cy="${cy}" r="6.5" fill="${pl.col}"/>
      </g>
    </g>`
    )
    .join("");

  const listRows = planets
    .map(
      (pl, i) => `
    <g transform="translate(24, ${64 + i * 56})">
      <rect width="584" height="44" rx="11" fill="${c.elev}" stroke="${c.border}" stroke-width="1"/>
      <circle cx="20" cy="22" r="5" fill="${pl.col}"/>
      <text x="36" y="19" font-family="${FONT_MONO}" font-size="9" font-weight="700" letter-spacing="1" fill="${c.muted}">ORBIT 0${i + 1} · ${pl.dur}s</text>
      <text x="36" y="34" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${c.text}">${esc(pl.name)}</text>
      <text x="160" y="34" font-family="${FONT_SANS}" font-size="11.5" fill="${c.muted}">${esc(pl.domain)}</text>
      <rect x="444" y="11" width="54" height="22" rx="6" fill="${c.card}" stroke="${c.border}" stroke-width="1"/>
      <text x="471" y="25.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${c.sub}">${esc(pl.ver)}</text>
      <text x="564" y="26" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${pl.vis === "PUBLIC" ? c.ok : c.amber}">${pl.vis}</text>
    </g>`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 340" width="1280" height="340" role="img" aria-label="${isEs ? "Sistema solar de repositorios" : "Repository solar system orbit"}">
  <defs>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunCore" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c.accent}"/>
      <stop offset="100%" stop-color="${c.violet}"/>
    </linearGradient>
  </defs>
  <style>
    @keyframes orbitSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .orb { animation: orbitSpin 20s linear infinite; }
    @media (prefers-reduced-motion: reduce) {
      .orb { animation: none; }
    }
  </style>

  <rect width="1280" height="340" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>

  <!-- Left: Solar System -->
  <circle cx="${cx}" cy="${cy}" r="154" fill="url(#sunGlow)" fill-opacity="0.24"/>
  ${orbitRings}
  ${orbitBodies}
  <circle cx="${cx}" cy="${cy}" r="28" fill="url(#sunCore)"/>
  <text x="${cx}" y="${cy + 7}" text-anchor="middle" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="#FFFFFF">J</text>
  <text x="34" y="34" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${c.accent}">${isEs ? "ÓRBITA DE REPOSITORIOS" : "REPOSITORY SOLAR SYSTEM"}</text>

  <!-- Right: Active Orbits Telemetry -->
  <g transform="translate(612, 22)">
    <rect width="632" height="296" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <text x="24" y="34" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${c.accent}">${isEs ? "ÓRBITAS ACTIVAS DEL ECOSISTEMA" : "ACTIVE ECOSYSTEM ORBITS"}</text>
    <text x="608" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${c.muted}">${featured.length} SYSTEMS</text>
    ${listRows}
  </g>
</svg>
`;
}

function renderFooter(mode) {
  const c = PALETTE[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 84" width="1280" height="84" role="img" aria-label="${esc(profile.handle)} Footer">
  <rect width="1280" height="84" rx="18" fill="${c.bg}" stroke="${c.border}" stroke-width="1.2" />
  <text x="640" y="38" text-anchor="middle" font-family="${FONT_SANS}" font-size="14" font-weight="700" fill="${c.text}">${esc(profile.handle)} — Engineering with Security, Clarity &amp; Craft</text>
  <text x="640" y="59" text-anchor="middle" font-family="${FONT_MONO}" font-size="11.5" fill="${c.muted}">Generated from data/projects.json · Modular &amp; ready for future systems</text>
</svg>
`;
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

function renderProjectBentoGrid(lang) {
  const isEs = lang === "es";
  const rows = [];
  for (let i = 0; i < featured.length; i += 2) {
    const pair = featured.slice(i, i + 2);
    const cells = pair
      .map((p) => {
        const pic = `<picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/card-${p.id}-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="assets/card-${p.id}-light.png" />
        <img alt="${p.name} — ${isEs ? p.domainEs || p.domain : p.domain}" src="assets/card-${p.id}-dark.png" width="100%" />
      </picture>`;
        const media =
          p.visibility === "public" && p.repo
            ? `<a href="https://github.com/${p.repo}">${pic}</a>`
            : pic;
        const bar =
          p.visibility === "public" && p.repo
            ? `<a href="https://github.com/${p.repo}/actions/workflows/ci.yml"><img src="https://github.com/${p.repo}/actions/workflows/ci.yml/badge.svg" alt="${p.name} CI" /></a> &nbsp; <a href="https://github.com/${p.repo}"><strong>${isEs ? "Repo" : "Repo"}</strong></a> · <a href="https://github.com/${p.repo}/releases/tag/${p.version}"><code>${p.version}</code></a> · <a href="https://github.com/${p.repo}/blob/main/SECURITY.md">Security</a>`
            : `<code>Private · Proprietary · ${p.version}</code> · <sub>${isEs ? "Todos los derechos reservados" : "All rights reserved"}</sub>`;
        return `    <td width="50%" align="center" valign="top">
      ${media}
      <br />
      ${bar}
    </td>`;
      })
      .join("\n");
    rows.push(`  <tr>\n${cells}\n  </tr>`);
  }
  return `<table width="100%">\n${rows.join("\n")}\n</table>`;
}

function renderArchitectureNotes(lang) {
  if (!architectureNotes.length) return "";
  const isEs = lang === "es";
  const items = architectureNotes
    .map((n) => {
      const title = isEs ? n.titleEs || n.titleEn : n.titleEn;
      const url = (isEs ? n.urlEs || n.url : n.urlEn || n.url) || "#";
      return `- **[\`${n.tag}\`](${url})** — ${title}`;
    })
    .join("\n");
  return `<details>
<summary><strong>${isEs ? `Decisiones de arquitectura y benchmarks verificados (${architectureNotes.length} notas)` : `Read verified Architecture Decisions &amp; Benchmarks (${architectureNotes.length} deep-dives)`}</strong></summary>

<br />

${items}

</details>`;
}

function renderConnectBar(lang) {
  const isEs = lang === "es";
  const user = profile.handle;
  const links = profile.links || {};
  const location = profile.location || "Puebla, Pue., Mexico";
  const availability = isEs
    ? profile.availabilityEs || "Disponible · Freelance"
    : profile.availabilityEn || "Available · Freelance";
  const btns = [];
  if (links.email) {
    btns.push(`<a href="mailto:${links.email}"><img src="https://img.shields.io/badge/Gmail-${encodeURIComponent(links.email)}-157A46?style=flat-square&amp;logo=gmail&amp;logoColor=white" alt="Gmail" /></a>`);
  }
  if (links.emailAlt) {
    btns.push(`<a href="mailto:${links.emailAlt}"><img src="https://img.shields.io/badge/Hotmail-${encodeURIComponent(links.emailAlt)}-0B6B7A?style=flat-square&amp;logo=microsoftoutlook&amp;logoColor=white" alt="Hotmail" /></a>`);
  }
  if (links.linkedin) {
    btns.push(`<a href="${links.linkedin}"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&amp;logo=linkedin&amp;logoColor=white" alt="LinkedIn" /></a>`);
  }
  if (links.website) {
    btns.push(`<a href="${links.website}"><img src="https://img.shields.io/badge/Portfolio-j0zzue.github.io-0B6B7A?style=flat-square&amp;logo=googlechrome&amp;logoColor=white" alt="Portfolio" /></a>`);
  }
  btns.push(`<a href="${links.discussions || `https://github.com/${user}/${user}/discussions`}"><img src="https://img.shields.io/badge/${encodeURIComponent(isEs ? "Iniciar Conversación" : "Start a Discussion")}-4338CA?style=flat-square&amp;logo=github&amp;logoColor=white" alt="GitHub Discussions" /></a>`);
  btns.push(`<a href="https://github.com/${user}"><img src="https://img.shields.io/badge/${encodeURIComponent(isEs ? "Perfil GitHub" : "GitHub Profile")}-161D2A?style=flat-square&amp;logo=github&amp;logoColor=white" alt="GitHub Profile" /></a>`);
  return `<div align="center">
  <p><strong>${isEs ? "Conectar y colaborar" : "Connect &amp; Collaborate"}</strong><br /><sub>${esc(location)} · ${esc(availability)}</sub></p>
  <p>
    ${btns.join("\n    ")}
  </p>
</div>`;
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

function sectionPic(num, lang, alt) {
  const suffix = lang === "es" ? "-es" : "";
  return `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/section-${num}${suffix}-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/section-${num}${suffix}-light.svg" />
  <img alt="${esc(alt)}" src="assets/section-${num}${suffix}-dark.svg" width="100%" />
</picture>`;
}

function renderReadme(lang) {
  const isEs = lang === "es";
  const user = profile.handle;
  const suffix = isEs ? "-es" : "";
  const langToggle = isEs
    ? `<a href="README.md">English</a> · <strong>Español</strong>`
    : `<strong>English</strong> · <a href="README.es.md">Español</a>`;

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

  const liveBase = `https://raw.githubusercontent.com/${user}/${user}/output`;

  return `<a id="top"></a>
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png" />
    <img alt="${user} — ${isEs ? profile.roleEs : profile.role}" src="assets/banner-dark.png" width="100%" />
  </picture>

  <br />

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=36C2D6&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=${typingLines}" />
    <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=0B6B7A&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=${typingLines}" />
    <img alt="${isEs ? profile.roleEs : profile.role}" src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=36C2D6&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=${typingLines}" />
  </picture>

  <p>${langToggle}</p>

  <p>
    <a href="https://github.com/${user}/${user}/actions/workflows/verify.yml"><img src="https://github.com/${user}/${user}/actions/workflows/verify.yml/badge.svg" alt="Verify Profile CI" /></a>
    <a href="https://github.com/${user}/${user}/actions/workflows/dynamic-assets.yml"><img src="https://github.com/${user}/${user}/actions/workflows/dynamic-assets.yml/badge.svg" alt="Dynamic Assets" /></a>
    <img src="https://komarev.com/ghpvc/?username=${user}&amp;label=Visitors&amp;color=0B6B7A&amp;style=flat-square" alt="Profile Visitors" />
    <img src="https://img.shields.io/badge/Systems-${featured.length}%20Shipped-0B6B7A?style=flat-square" alt="Systems Shipped" />
    <img src="https://img.shields.io/badge/${isEs ? "Disponible-Freelance" : "Available-Freelance"}-157A46?style=flat-square" alt="Availability" />
    <img src="https://img.shields.io/badge/Standard-Zero--Trust%20%C2%B7%20WCAG%20AA-157A46?style=flat-square" alt="Engineering Standards" />
  </p>

  <p>
    <a href="#about"><strong>01 Terminal</strong></a> ·
    <a href="#systems"><strong>${isEs ? "02 Sistemas" : "02 Systems"}</strong></a> ·
    <a href="#architecture"><strong>${isEs ? "03 Arquitectura" : "03 Architecture"}</strong></a> ·
    <a href="#telemetry"><strong>${isEs ? "04 Telemetría" : "04 Telemetry"}</strong></a> ·
    <a href="#principles"><strong>${isEs ? "05 Principios &amp; Lounge" : "05 Principles &amp; Lounge"}</strong></a> ·
    <a href="https://j0zzue.github.io/#lab"><strong>✦ ${isEs ? "Lab en Vivo" : "Live Lab"}</strong></a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/divider-light.svg" />
  <img alt="" src="assets/divider-dark.svg" width="100%" />
</picture>

<a id="about"></a>
${sectionPic("01", lang, isEs ? "Identidad y Terminal" : "Identity & Live Terminal")}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/terminal${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/terminal${suffix}-light.svg" />
    <img alt="${user} Live Terminal &amp; Focus" src="${liveBase}/terminal${suffix}-dark.svg" width="100%" />
  </picture>
</p>

<br />

<a id="systems"></a>
${sectionPic("02", lang, isEs ? "Sistemas Destacados" : "Featured Systems")}

${renderProjectBentoGrid(lang)}

<br />

<details>
<summary><strong>▶ ${isEs ? "Ver demostraciones en vivo y pruebas reales (4 grabaciones lossless 1440×900)" : "Watch live system executions &amp; real tests (4 lossless 1440×900 recordings)"}</strong></summary>

<br />

<table width="100%">
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://github.com/J0ZZUE/aether"><img src="https://raw.githubusercontent.com/J0ZZUE/aether/main/docs/demo.webp" alt="Aether live lossless demo" width="100%" /></a>
      <br />
      <sub><strong>Aether</strong> — Hybrid RAG · 15.4 ms Valkey SSE cancel · 22/22 pytest</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://github.com/J0ZZUE/apiforge"><img src="https://raw.githubusercontent.com/J0ZZUE/apiforge/main/docs/demo.webp" alt="APIForge live lossless demo" width="100%" /></a>
      <br />
      <sub><strong>APIForge</strong> — Netty 8.4 ms p95 · Lua 429 · Anti-SSRF · 5/5 Maven</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://github.com/J0ZZUE/devvault"><img src="https://raw.githubusercontent.com/J0ZZUE/devvault/main/docs/demo.webp" alt="DevVault live lossless demo" width="100%" /></a>
      <br />
      <sub><strong>DevVault</strong> — Air-gapped SHA-256 Docker · Real repos + zod symlink block</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="assets/demo-folio.webp" alt="Folio live lossless demo" width="100%" />
      <br />
      <sub><strong>Folio</strong> — 0 B uploaded · OOXML &lt;w:tbl&gt; · AES-256 · 53/53 Vitest <code>(Private)</code></sub>
    </td>
  </tr>
</table>

</details>

<br />

<details>
<summary><strong>${isEs ? "Explorar fichas de arquitectura completas (4 sistemas)" : "Expand architecture deep-dives (4 systems)"}</strong></summary>

<br />

${renderDeepDives(lang)}

</details>

<br />

<a id="architecture"></a>
${sectionPic("03", lang, isEs ? "Arquitectura y ADRs" : "Systems Architecture & ADRs")}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/ecosystem${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/ecosystem${suffix}-light.svg" />
    <img alt="Systems Architecture Blueprint" src="assets/ecosystem${suffix}-dark.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/benchmarks${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/benchmarks${suffix}-light.svg" />
    <img alt="${isEs ? "Comparativa de SLOs y telemetría cruzada" : "Cross-system SLO and telemetry matrix"}" src="assets/benchmarks${suffix}-dark.svg" width="100%" />
  </picture>
</p>

${renderArchitectureNotes(lang)}

<br />

<a id="telemetry"></a>
${sectionPic("04", lang, isEs ? "Stack, Telemetría y Skyline 3D" : "Stack, Telemetry & 3D Skyline")}

${skillIconsBlock}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg" />
    <img alt="Engineering Stack &amp; Capabilities" src="assets/stack-dark.svg" width="100%" />
  </picture>
</p>

<details>
<summary><strong>${isEs ? "Ver matriz completa de tecnologías (Shields.io)" : "Expand full technology badge matrix (Shields.io)"}</strong></summary>

<br />

${renderTechMatrix(lang)}

</details>

<br />

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/live-dashboard${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/live-dashboard${suffix}-light.svg" />
    <img alt="${user} Live GitHub Telemetry Dashboard" src="${liveBase}/live-dashboard${suffix}-dark.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/profile-3d-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/profile-3d-light.svg" />
    <img alt="${user} 3D Isometric Contribution Skyline" src="${liveBase}/profile-3d-dark.svg" width="100%" />
  </picture>
</p>

<br />

<a id="principles"></a>
${sectionPic("05", lang, isEs ? "Principios y Playground" : "Engineering Principles & Playground")}

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/principles${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/principles${suffix}-light.svg" />
    <img alt="${isEs ? "Principios de Ingeniería" : "Engineering Principles"}" src="assets/principles${suffix}-dark.svg" width="100%" />
  </picture>
</p>

<br />

<details>
<summary><strong>✦ ${isEs ? "Playground: Órbita de repos, Pins en vivo, Contribution Snake, Dev Lounge y Chiste" : "Playground: Repo Orbit, Live Pins, Contribution Snake, Dev Lounge &amp; Joke"}</strong></summary>

<br />

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/repo-orbit${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/repo-orbit${suffix}-light.svg" />
    <img alt="Repository Solar System Orbit" src="assets/repo-orbit${suffix}-dark.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/repo-pins${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/repo-pins${suffix}-light.svg" />
    <img alt="${isEs ? "Tarjetas en vivo de repositorios públicos" : "Live public repository cards"}" src="${liveBase}/repo-pins${suffix}-dark.svg" width="100%" />
  </picture>
  <br />
  <sub><a href="https://github.com/J0ZZUE/aether"><strong>aether</strong></a> · <a href="https://github.com/J0ZZUE/apiforge"><strong>apiforge</strong></a> · <a href="https://github.com/J0ZZUE/devvault"><strong>devvault</strong></a></sub>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/github-snake.svg" />
    <img alt="Contribution Snake Animation" src="${liveBase}/github-snake-dark.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/dev-lounge${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/dev-lounge${suffix}-light.svg" />
    <img alt="Dev Lounge &amp; Companion Bot" src="${liveBase}/dev-lounge${suffix}-dark.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${liveBase}/dev-quote${suffix}-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="${liveBase}/dev-quote${suffix}-light.svg" />
    <img alt="${isEs ? "Cita de ingeniería de sistemas" : "Systems engineering quote"}" src="${liveBase}/dev-quote${suffix}-dark.svg" width="100%" />
  </picture>
</p>

</details>

<br />

${renderConnectBar(lang)}

<br />

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/footer-light.svg" />
    <img alt="${user} Footer" src="assets/footer-dark.svg" width="100%" />
  </picture>
  <br />
  <sub><a href="#top">↑ ${isEs ? "Volver arriba" : "Back to top"}</a> · ${isEs ? "Para agregar futuros proyectos:" : "To add a future project:"} <a href="data/projects.json"><code>data/projects.json</code></a> → <code>npm run render &amp;&amp; npm run generate</code></sub>
  <br /><br />
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://capsule-render.vercel.app/api?type=waving&amp;section=footer&amp;height=86&amp;color=0:090C12,55:0B6B7A,100:36C2D6" />
    <source media="(prefers-color-scheme: light)" srcset="https://capsule-render.vercel.app/api?type=waving&amp;section=footer&amp;height=86&amp;color=0:F9F8F4,55:5BBAD0,100:0B6B7A" />
    <img alt="" src="https://capsule-render.vercel.app/api?type=waving&amp;section=footer&amp;height=86&amp;color=0:090C12,55:0B6B7A,100:36C2D6" width="100%" />
  </picture>
</div>
`;
}

const REQUIRED_PNGS = [
  "assets/banner-dark.png",
  "assets/banner-light.png",
  "assets/social-preview.png",
  "assets/demo-folio.webp",
  ...featured.flatMap((p) => [`assets/card-${p.id}-dark.png`, `assets/card-${p.id}-light.png`]),
];

const outputs = new Map([
  ["assets/divider-dark.svg", renderDivider("dark")],
  ["assets/divider-light.svg", renderDivider("light")],
  ["assets/ecosystem-dark.svg", renderEcosystem("dark", "en")],
  ["assets/ecosystem-light.svg", renderEcosystem("light", "en")],
  ["assets/ecosystem-es-dark.svg", renderEcosystem("dark", "es")],
  ["assets/ecosystem-es-light.svg", renderEcosystem("light", "es")],
  ["assets/benchmarks-dark.svg", renderBenchmarks("dark", "en")],
  ["assets/benchmarks-light.svg", renderBenchmarks("light", "en")],
  ["assets/benchmarks-es-dark.svg", renderBenchmarks("dark", "es")],
  ["assets/benchmarks-es-light.svg", renderBenchmarks("light", "es")],
  ["assets/repo-orbit-dark.svg", renderRepoOrbit("dark", "en")],
  ["assets/repo-orbit-light.svg", renderRepoOrbit("light", "en")],
  ["assets/repo-orbit-es-dark.svg", renderRepoOrbit("dark", "es")],
  ["assets/repo-orbit-es-light.svg", renderRepoOrbit("light", "es")],
  ["assets/stack-dark.svg", renderStack("dark")],
  ["assets/stack-light.svg", renderStack("light")],
  ["assets/principles-dark.svg", renderPrinciples("dark", "en")],
  ["assets/principles-light.svg", renderPrinciples("light", "en")],
  ["assets/principles-es-dark.svg", renderPrinciples("dark", "es")],
  ["assets/principles-es-light.svg", renderPrinciples("light", "es")],
  ["assets/footer-dark.svg", renderFooter("dark")],
  ["assets/footer-light.svg", renderFooter("light")],
  ["README.md", renderReadme("en")],
  ["README.es.md", renderReadme("es")],
]);

for (const s of SECTIONS) {
  outputs.set(`assets/section-${s.num}-dark.svg`, renderSectionHeader(s, "dark", "en"));
  outputs.set(`assets/section-${s.num}-light.svg`, renderSectionHeader(s, "light", "en"));
  outputs.set(`assets/section-${s.num}-es-dark.svg`, renderSectionHeader(s, "dark", "es"));
  outputs.set(`assets/section-${s.num}-es-light.svg`, renderSectionHeader(s, "light", "es"));
}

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
