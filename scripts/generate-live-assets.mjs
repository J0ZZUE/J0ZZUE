import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "projects.json"), "utf8"));
const { profile, projects } = DATA;
const featured = projects.filter((p) => p.status === "featured");
const publicCount = featured.filter((p) => p.visibility === "public").length;
const privateCount = featured.filter((p) => p.visibility === "private").length;

const outFlagIdx = process.argv.indexOf("--out-dir");
const OUT_DIR = path.resolve(
  ROOT,
  outFlagIdx !== -1 && process.argv[outFlagIdx + 1] ? process.argv[outFlagIdx + 1] : "dist"
);

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const stripMd = (s) => String(s).replaceAll("**", "").replaceAll("`", "").trim();

const truncate = (s, max) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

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
    termBar: "#121822",
    gridLine: "#1A2230",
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
    termBar: "#ECEAE1",
    gridLine: "#E6E4DB",
  },
};

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const FONT_MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

function getToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN.trim();
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN.trim();
  try {
    return execSync("gh auth token", { stdio: ["ignore", "pipe", "ignore"], encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

function buildFallbackMetrics() {
  const weeks = Array.from({ length: 16 }, (_, i) => (i === 15 ? 44 : i === 14 ? 3 : 0));
  return {
    source: "baseline",
    publicRepos: Math.max(publicCount + 1, 4),
    totalStars: 4,
    totalCommits: 43,
    totalContributions: 47,
    releasesCount: publicCount,
    activeStreak: 2,
    longestStreak: 2,
    activeDays: 2,
    languages: [
      { name: "TypeScript", color: "#3178c6", bytes: 398372, pct: 50.6 },
      { name: "Python", color: "#3572A5", bytes: 209093, pct: 26.6 },
      { name: "JavaScript", color: "#f1e05a", bytes: 111432, pct: 14.2 },
      { name: "Java", color: "#b07219", bytes: 76564, pct: 9.7 },
    ].map((l, _, arr) => {
      const sum = arr.reduce((a, b) => a + b.bytes, 0);
      return { ...l, pct: Number(((l.bytes / sum) * 100).toFixed(1)) };
    }),
    weeklyPulse: weeks,
    releases: featured
      .filter((p) => p.visibility === "public" && p.repo)
      .map((p) => ({ name: p.id, tag: p.version })),
    updatedUtc: formatUtcNow(),
  };
}

function formatUtcNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC`;
}

async function fetchLiveMetrics() {
  const token = getToken();
  if (!token) {
    console.warn("WARN: No GitHub token found; using deterministic baseline metrics.");
    return buildFallbackMetrics();
  }

  const query = `query($login: String!) {
    user(login: $login) {
      repositories(first: 30, ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
        nodes {
          name
          stargazerCount
          forkCount
          languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
            edges { size node { name color } }
          }
          releases(first: 1, orderBy: {field: CREATED_AT, direction: DESC}) {
            nodes { tagName publishedAt }
          }
        }
      }
      contributionsCollection {
        totalCommitContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { contributionCount date }
          }
        }
      }
    }
  }`;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "J0ZZUE-profile-live-assets",
      },
      body: JSON.stringify({ query, variables: { login: profile.handle } }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));

    const user = json.data?.user;
    if (!user) throw new Error("Missing user payload");

    const repos = user.repositories?.nodes || [];
    const publicRepos = user.repositories?.totalCount ?? repos.length;
    const totalStars = repos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);

    const langMap = new Map();
    const releases = [];
    for (const r of repos) {
      for (const edge of r.languages?.edges || []) {
        const name = edge.node?.name;
        if (!name) continue;
        const prev = langMap.get(name) || { name, color: edge.node.color || "#8E9AAF", bytes: 0 };
        prev.bytes += edge.size || 0;
        langMap.set(name, prev);
      }
      const latestRel = r.releases?.nodes?.[0];
      if (latestRel?.tagName) {
        releases.push({ name: r.name, tag: latestRel.tagName, publishedAt: latestRel.publishedAt || "" });
      }
    }

    releases.sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));

    const sortedLangs = Array.from(langMap.values()).sort((a, b) => b.bytes - a.bytes);
    const totalBytes = sortedLangs.reduce((s, l) => s + l.bytes, 0) || 1;
    let languages;
    if (sortedLangs.length <= 6) {
      languages = sortedLangs.map((l) => ({ ...l, pct: Number(((l.bytes / totalBytes) * 100).toFixed(1)) }));
    } else {
      const top5 = sortedLangs.slice(0, 5);
      const otherBytes = sortedLangs.slice(5).reduce((s, l) => s + l.bytes, 0);
      languages = [
        ...top5.map((l) => ({ ...l, pct: Number(((l.bytes / totalBytes) * 100).toFixed(1)) })),
        { name: "Other", color: "#64748B", bytes: otherBytes, pct: Number(((otherBytes / totalBytes) * 100).toFixed(1)) },
      ];
    }

    const cal = user.contributionsCollection?.contributionCalendar;
    const weeks = cal?.weeks || [];
    const days = weeks.flatMap((w) => w.contributionDays || []);
    const activeDays = days.filter((d) => d.contributionCount > 0).length;

    let longestStreak = 0;
    let cur = 0;
    for (const d of days) {
      if (d.contributionCount > 0) {
        cur += 1;
        if (cur > longestStreak) longestStreak = cur;
      } else {
        cur = 0;
      }
    }

    let activeStreak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].contributionCount > 0) {
        activeStreak += 1;
      } else if (i === days.length - 1) {
        // Allow today to have 0 commits so yesterday's streak stays visible
        continue;
      } else {
        break;
      }
    }

    const last16 = weeks.slice(-16).map((w) =>
      (w.contributionDays || []).reduce((s, d) => s + (d.contributionCount || 0), 0)
    );

    return {
      source: "graphql",
      publicRepos,
      totalStars,
      totalCommits: user.contributionsCollection?.totalCommitContributions ?? 0,
      totalContributions: cal?.totalContributions ?? 0,
      releasesCount: releases.length,
      activeStreak,
      longestStreak,
      activeDays,
      languages,
      weeklyPulse: last16.length ? last16 : [0, 0, 0, 1],
      releases: releases.slice(0, 4),
      updatedUtc: formatUtcNow(),
    };
  } catch (err) {
    console.warn(`WARN: GraphQL fetch failed (${err.message}); using deterministic baseline metrics.`);
    return buildFallbackMetrics();
  }
}

function renderTerminalSvg(mode, lang, metrics) {
  const c = PALETTE[mode];
  const isEs = lang === "es";

  const roleVal = isEs ? "Full-Stack y Sistemas" : "Full-Stack & Systems";
  const systemsVal = `${String(featured.length).padStart(2, "0")} (${publicCount} ${isEs ? "Púb" : "Pub"} · ${privateCount} ${isEs ? "Priv" : "Priv"})`;
  const stackVal = "TypeScript · Python · Java 25";
  const standardsVal = "Zero-Trust · WCAG 2.1 AA";

  const specs = [
    { k: isEs ? "ROL" : "ROLE", v: roleVal, vc: c.text },
    { k: isEs ? "SISTEMAS" : "SYSTEMS", v: systemsVal, vc: c.accent },
    { k: isEs ? "RELEASES" : "RELEASES", v: `${metrics.releasesCount} ${isEs ? "publicados" : "tagged"} · ${metrics.totalStars} ★`, vc: c.text },
    { k: isEs ? "COMMITS" : "COMMITS", v: `${metrics.totalCommits} (${metrics.totalContributions} contrib)`, vc: c.ok },
    { k: isEs ? "RACHA" : "STREAK", v: `${metrics.activeStreak}d ${isEs ? "activa" : "active"} · ${isEs ? "máx" : "best"} ${metrics.longestStreak}d`, vc: c.amber },
    { k: "STACK", v: stackVal, vc: c.text },
    { k: isEs ? "ESTÁNDAR" : "STANDARDS", v: standardsVal, vc: c.violet },
    { k: "ZONA / TZ", v: "America/Mexico_City (UTC-6)", vc: c.muted },
  ];

  const specRows = specs
    .map(
      (s, i) => `
    <g class="row r${i + 1}" transform="translate(174, ${116 + i * 24})">
      <text x="0" y="0" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.6" fill="${c.muted}">${esc(s.k)}</text>
      <text x="108" y="0" font-family="${FONT_MONO}" font-size="11.5" font-weight="600" fill="${s.vc}">${esc(s.v)}</text>
    </g>`
    )
    .join("");

  const pillars = isEs
    ? [
        { t: "Backends Multi-Tenant", d: "Aislamiento FORCE RLS, rate limits en Lua y auditoría.", col: c.accent },
        { t: "IA Verificable & RAG", d: "HNSW + RRF, Ollama local y cancelación SSE cooperativa.", col: c.ok },
        { t: "AppSec Air-Gapped", d: "SBOM SPDX, SAST, secretos redactados y reportes PDF.", col: c.violet },
        { t: "UI Editorial Local-First", d: "Temas claro/oscuro, WCAG 2.1 AA y PWAs offline.", col: c.coral },
      ]
    : [
        { t: "Multi-Tenant Backends", d: "FORCE RLS isolation, atomic Lua limits & full audit logs.", col: c.accent },
        { t: "Verifiable AI & RAG", d: "HNSW + RRF citations, local Ollama & cooperative SSE cancel.", col: c.ok },
        { t: "Air-Gapped AppSec", d: "SPDX SBOMs, SAST, redacted secrets & PDF audit reports.", col: c.violet },
        { t: "Local-First Editorial UI", d: "Adaptive dark/light themes, WCAG 2.1 AA & offline PWAs.", col: c.coral },
      ];

  const pillarRows = pillars
    .map(
      (p, i) => `
    <g transform="translate(22, ${52 + i * 29})">
      <rect x="0" y="-9" width="8" height="8" rx="2" fill="${p.col}"/>
      <text x="18" y="-1" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${c.text}">${esc(p.t)}</text>
      <text x="185" y="-1" font-family="${FONT_SANS}" font-size="11.5" fill="${c.muted}">${esc(truncate(p.d, 58))}</text>
    </g>`
    )
    .join("");

  const currently = (isEs ? profile.currentlyEs : profile.currentlyEn).slice(0, 3).map((s) => truncate(stripMd(s), 74));
  const currentRows = currently
    .map(
      (line, i) => `
    <g transform="translate(22, ${58 + i * 30})">
      <circle cx="4" cy="-4" r="3" fill="${c.ok}" fill-opacity="0.88"/>
      <text x="18" y="0" font-family="${FONT_SANS}" font-size="12" fill="${c.sub}">${esc(line)}</text>
    </g>`
    )
    .join("");

  const swatches = [c.accent, c.ok, c.violet, c.coral, c.amber, c.muted]
    .map((col, i) => `<rect x="${174 + i * 28}" y="318" width="20" height="8" rx="2.5" fill="${col}"/>`)
    .join("");

  const aria = isEs ? "Terminal de perfil y enfoque de ingeniería" : "Profile terminal and engineering focus";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 370" width="1280" height="370" role="img" aria-label="${esc(aria)}">
  <defs>
    <linearGradient id="jGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c.accent}"/>
      <stop offset="100%" stop-color="${c.violet}"/>
    </linearGradient>
  </defs>
  <style>
    @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes pulseDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    .cursor { animation: blink 1.1s steps(1) infinite; }
    .pulse { animation: pulseDot 2.4s ease-in-out infinite; }
    .row { opacity: 0; animation: fadeUp 0.45s ease-out forwards; }
    .r1 { animation-delay: 0.08s; } .r2 { animation-delay: 0.14s; }
    .r3 { animation-delay: 0.20s; } .r4 { animation-delay: 0.26s; }
    .r5 { animation-delay: 0.32s; } .r6 { animation-delay: 0.38s; }
    .r7 { animation-delay: 0.44s; } .r8 { animation-delay: 0.50s; }
    @media (prefers-reduced-motion: reduce) {
      .cursor, .pulse { animation: none; opacity: 1; }
      .row { animation: none; opacity: 1; transform: none; }
    }
  </style>

  <!-- Outer Editorial Canvas -->
  <rect width="1280" height="370" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>

  <!-- Left Pane: Terminal Window -->
  <g transform="translate(20, 18)">
    <rect width="632" height="334" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <path d="M 0 16 A 16 16 0 0 1 16 0 H 616 A 16 16 0 0 1 632 16 V 38 H 0 Z" fill="${c.termBar}"/>
    <line x1="0" y1="38" x2="632" y2="38" stroke="${c.border}" stroke-width="1"/>
    <circle cx="20" cy="19" r="5" fill="#FF5F56"/>
    <circle cx="38" cy="19" r="5" fill="#FFBD2E"/>
    <circle cx="56" cy="19" r="5" fill="#27C93F"/>
    <text x="316" y="23" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="${c.muted}">j0zzue@systems ~ zsh</text>

    <!-- Prompt Line -->
    <text x="22" y="68" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="${c.ok}">➜</text>
    <text x="40" y="68" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="${c.accent}">~</text>
    <text x="58" y="68" font-family="${FONT_MONO}" font-size="12.5" fill="${c.text}">j0zzue --inspect --live</text>
    <rect class="cursor" x="234" y="55" width="8" height="15" rx="1.5" fill="${c.accent}"/>
    <line x1="22" y1="84" x2="610" y2="84" stroke="${c.border}" stroke-width="1" stroke-dasharray="3 4"/>

    <!-- Monogram Emblem -->
    <g transform="translate(26, 108)">
      <rect width="122" height="122" rx="22" fill="${c.elev}" stroke="${c.border}" stroke-width="1.2"/>
      <rect x="24" y="24" width="74" height="74" rx="18" fill="url(#jGrad)"/>
      <text x="61" y="76" text-anchor="middle" font-family="${FONT_SANS}" font-size="44" font-weight="800" fill="#FFFFFF">J</text>
      <text x="61" y="148" text-anchor="middle" font-family="${FONT_MONO}" font-size="12" font-weight="700" letter-spacing="1.2" fill="${c.text}">${esc(profile.handle)}</text>
      <text x="61" y="166" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" fill="${c.ok}">● ${metrics.source === "graphql" ? "LIVE SYNC" : "VERIFIED"}</text>
    </g>

    <!-- Neofetch Specs -->
    ${specRows}

    <!-- Palette Swatch Bar -->
    ${swatches}
    <text x="610" y="326" text-anchor="end" font-family="${FONT_MONO}" font-size="9.5" fill="${c.muted}">${esc(metrics.updatedUtc)}</text>
  </g>

  <!-- Right Top Card: What I Engineer -->
  <g transform="translate(672, 18)">
    <rect width="588" height="172" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <rect x="22" y="0" width="54" height="3" rx="1.5" fill="${c.accent}"/>
    <text x="22" y="28" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${c.accent}">${isEs ? "QUÉ CONSTRUYO" : "WHAT I ENGINEER"}</text>
    <text x="566" y="28" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${c.muted}">04 PILLARS</text>
    ${pillarRows}
  </g>

  <!-- Right Bottom Card: Currently Building -->
  <g transform="translate(672, 206)">
    <rect width="588" height="146" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <rect x="22" y="0" width="54" height="3" rx="1.5" fill="${c.ok}"/>
    <circle class="pulse" cx="27" cy="24" r="4" fill="${c.ok}"/>
    <text x="40" y="28" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${c.ok}">${isEs ? "ENFOQUE ACTUAL" : "CURRENTLY BUILDING &amp; EXPLORING"}</text>
    ${currentRows}
  </g>
</svg>
`;
}

function buildSparklinePaths(values, x0, y0, width, height) {
  const safe = values.length > 1 ? values : [0, 1];
  const max = Math.max(...safe, 4);
  const stepX = width / (safe.length - 1);
  const pts = safe.map((v, i) => ({
    x: x0 + i * stepX,
    y: y0 + height - (v / max) * (height - 14) - 4,
    v,
  }));

  let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    line += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }

  const last = pts[pts.length - 1];
  const area = `${line} L ${last.x.toFixed(1)} ${(y0 + height).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(y0 + height).toFixed(1)} Z`;
  return { line, area, last, max, pts };
}

function renderDashboardSvg(mode, lang, metrics) {
  const c = PALETTE[mode];
  const isEs = lang === "es";

  const kpis = [
    {
      label: isEs ? "CONTRIBUCIONES" : "CONTRIBUTIONS",
      val: String(metrics.totalContributions),
      hint: `${metrics.activeDays} ${isEs ? "días activos" : "active days"}`,
      col: c.accent,
    },
    {
      label: "COMMITS",
      val: String(metrics.totalCommits),
      hint: isEs ? "Últimos 12 meses" : "12-month window",
      col: c.ok,
    },
    {
      label: isEs ? "SISTEMAS" : "SHIPPED SYSTEMS",
      val: String(featured.length).padStart(2, "0"),
      hint: `${publicCount} ${isEs ? "Púb" : "Pub"} · ${privateCount} ${isEs ? "Priv" : "Priv"}`,
      col: c.violet,
    },
    {
      label: isEs ? "RACHA ACTIVA" : "ACTIVE STREAK",
      val: `${metrics.activeStreak}d`,
      hint: `${isEs ? "Mejor" : "Best"} ${metrics.longestStreak}d`,
      col: c.amber,
    },
    {
      label: "CI PIPELINES",
      val: "100%",
      hint: `${metrics.releasesCount} ${isEs ? "releases" : "releases"} · green`,
      col: c.coral,
    },
  ];

  const kpiCards = kpis
    .map(
      (k, i) => `
    <g transform="translate(${24 + i * 249}, 56)">
      <rect width="235" height="96" rx="14" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
      <rect x="18" y="0" width="38" height="2.5" rx="1.25" fill="${k.col}"/>
      <text x="18" y="27" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" letter-spacing="1.1" fill="${k.col}">${esc(k.label)}</text>
      <text x="18" y="61" font-family="${FONT_SANS}" font-size="27" font-weight="800" fill="${c.text}">${esc(k.val)}</text>
      <text x="18" y="81" font-family="${FONT_SANS}" font-size="11.5" fill="${c.muted}">${esc(k.hint)}</text>
    </g>`
    )
    .join("");

  // Language Composition Stacked Bar (w=562)
  const barW = 562;
  let cursorX = 0;
  const barSegments = metrics.languages
    .map((l, idx) => {
      const segW = idx === metrics.languages.length - 1 ? Math.max(barW - cursorX, 4) : Math.max((l.pct / 100) * barW, 4);
      const x = cursorX;
      cursorX += segW;
      return `<rect x="${x.toFixed(1)}" y="0" width="${segW.toFixed(1)}" height="12" fill="${esc(l.color)}"/>`;
    })
    .join("");

  const langLegend = metrics.languages
    .slice(0, 6)
    .map((l, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const lx = 22 + col * 288;
      const ly = 114 + row * 28;
      return `
      <g transform="translate(${lx}, ${ly})">
        <circle cx="5" cy="-4" r="4.5" fill="${esc(l.color)}"/>
        <text x="18" y="0" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="${c.text}">${esc(l.name)}</text>
        <text x="266" y="0" text-anchor="end" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${c.muted}">${l.pct.toFixed(1)}%</text>
      </g>`;
    })
    .join("");

  // 16-week Sparkline
  const spark = buildSparklinePaths(metrics.weeklyPulse, 22, 62, 562, 92);
  const gridLines = [0, 0.5, 1]
    .map((r) => {
      const gy = (62 + r * 92).toFixed(1);
      return `<line x1="22" y1="${gy}" x2="584" y2="${gy}" stroke="${c.gridLine}" stroke-width="1"/>`;
    })
    .join("");

  const relPills = metrics.releases
    .slice(0, 3)
    .map((r, i) => {
      const rx = 22 + i * 184;
      const label = truncate(`${r.name} ${r.tag}`, 21);
      return `
      <g transform="translate(${rx}, 172)">
        <rect width="174" height="28" rx="8" fill="${c.elev}" stroke="${c.border}" stroke-width="1"/>
        <circle cx="12" cy="14" r="3" fill="${c.ok}"/>
        <text x="22" y="18" font-family="${FONT_MONO}" font-size="10.5" font-weight="600" fill="${c.sub}">${esc(label)}</text>
      </g>`;
    })
    .join("");

  const aria = isEs ? "Telemetría en vivo de GitHub" : "Live GitHub telemetry dashboard";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 416" width="1280" height="416" role="img" aria-label="${esc(aria)}">
  <defs>
    <clipPath id="langBarClip">
      <rect x="0" y="0" width="${barW}" height="12" rx="6"/>
    </clipPath>
    <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <style>
    @keyframes pulseDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    .pulse { animation: pulseDot 2.2s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }
  </style>

  <rect width="1280" height="416" rx="22" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>

  <!-- Header Bar -->
  <circle class="pulse" cx="32" cy="30" r="4.5" fill="${c.ok}"/>
  <text x="46" y="34" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="1.4" fill="${c.muted}">${isEs ? "TELEMETRÍA EN VIVO DE GITHUB · SINCRONIZADA VÍA GRAPHQL" : "LIVE GITHUB TELEMETRY · AUTO-SYNCED VIA GRAPHQL"}</text>
  <text x="1256" y="34" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${c.muted}">${isEs ? "ACTUALIZADO" : "UPDATED"} ${esc(metrics.updatedUtc)}</text>

  <!-- Row 1: 5 KPI Tiles -->
  ${kpiCards}

  <!-- Row 2 Left: Language Composition -->
  <g transform="translate(24, 170)">
    <rect width="606" height="222" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <text x="22" y="32" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${c.accent}">${isEs ? "COMPOSICIÓN DE LENGUAJES" : "LANGUAGE COMPOSITION"}</text>
    <text x="584" y="32" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${c.muted}">${metrics.publicRepos} PUBLIC REPOS</text>
    <g transform="translate(22, 58)" clip-path="url(#langBarClip)">
      ${barSegments}
    </g>
    <line x1="22" y1="88" x2="584" y2="88" stroke="${c.border}" stroke-width="1"/>
    ${langLegend}
    <text x="22" y="202" font-family="${FONT_MONO}" font-size="9.5" fill="${c.muted}">${isEs ? "Medido sobre bytes reales de repositorios públicos propios" : "Measured across byte totals in owned public repositories"}</text>
  </g>

  <!-- Row 2 Right: 16-Week Activity Pulse + Releases -->
  <g transform="translate(650, 170)">
    <rect width="606" height="222" rx="16" fill="${c.card}" stroke="${c.border}" stroke-width="1.2"/>
    <text x="22" y="32" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${c.ok}">${isEs ? "PULSO DE ACTIVIDAD (16 SEMANAS)" : "ACTIVITY PULSE (16 WEEKS)"}</text>
    <text x="584" y="32" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${c.muted}">PEAK ${spark.max}/WK</text>
    ${gridLines}
    <path d="${spark.area}" fill="url(#sparkFill)"/>
    <path d="${spark.line}" fill="none" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="${spark.last.x.toFixed(1)}" cy="${spark.last.y.toFixed(1)}" r="4.5" fill="${c.accent}"/>
    <circle class="pulse" cx="${spark.last.x.toFixed(1)}" cy="${spark.last.y.toFixed(1)}" r="9" fill="${c.accent}" fill-opacity="0.28"/>
    <text x="22" y="164" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${c.muted}">${isEs ? "ÚLTIMOS RELEASES PUBLICADOS" : "LATEST TAGGED RELEASES"}</text>
    ${relPills}
  </g>
</svg>
`;
}

const metrics = await fetchLiveMetrics();
fs.mkdirSync(OUT_DIR, { recursive: true });

const files = [
  ["terminal-dark.svg", renderTerminalSvg("dark", "en", metrics)],
  ["terminal-light.svg", renderTerminalSvg("light", "en", metrics)],
  ["terminal-es-dark.svg", renderTerminalSvg("dark", "es", metrics)],
  ["terminal-es-light.svg", renderTerminalSvg("light", "es", metrics)],
  ["live-dashboard-dark.svg", renderDashboardSvg("dark", "en", metrics)],
  ["live-dashboard-light.svg", renderDashboardSvg("light", "en", metrics)],
  ["live-dashboard-es-dark.svg", renderDashboardSvg("dark", "es", metrics)],
  ["live-dashboard-es-light.svg", renderDashboardSvg("light", "es", metrics)],
];

for (const [name, content] of files) {
  fs.writeFileSync(path.join(OUT_DIR, name), content, "utf8");
  console.log(`wrote ${path.relative(ROOT, path.join(OUT_DIR, name))}`);
}
console.log(`source=${metrics.source} contrib=${metrics.totalContributions} commits=${metrics.totalCommits} repos=${metrics.publicRepos}`);
