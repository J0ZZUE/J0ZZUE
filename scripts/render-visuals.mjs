import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ASSETS = path.join(ROOT, "assets");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "projects.json"), "utf8"));
const { profile, projects } = DATA;
const featured = projects.filter((p) => p.status === "featured");
const publicCount = featured.filter((p) => p.visibility === "public").length;
const privateCount = featured.filter((p) => p.visibility === "private").length;

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const FONT_ROOT = "c:\\Users\\Jossue\\Documents\\Apps\\folio\\node_modules";

const FONTS = {
  "/fonts/jakarta.woff2": path.join(FONT_ROOT, "@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2"),
  "/fonts/instrument.woff2": path.join(FONT_ROOT, "@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2"),
  "/fonts/jetbrains.woff2": path.join(FONT_ROOT, "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2"),
};

const FONT_CSS = `
  @font-face { font-family: 'Plus Jakarta Sans'; src: url('/fonts/jakarta.woff2') format('woff2'); font-weight: 200 800; font-display: block; }
  @font-face { font-family: 'Instrument Serif'; src: url('/fonts/instrument.woff2') format('woff2'); font-weight: 400; font-display: block; }
  @font-face { font-family: 'JetBrains Mono'; src: url('/fonts/jetbrains.woff2') format('woff2'); font-weight: 100 800; font-display: block; }
`;

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function buildBannerHtml(mode) {
  const isDark = mode === "dark";
  const bg = isDark ? "#090C12" : "#F9F8F4";
  const card = isDark ? "rgba(17, 22, 31, 0.84)" : "rgba(255, 255, 255, 0.92)";
  const elev = isDark ? "rgba(24, 30, 42, 0.9)" : "#F3F2EC";
  const border = isDark ? "rgba(255, 255, 255, 0.11)" : "rgba(20, 23, 26, 0.1)";
  const text = isDark ? "#F8FAFC" : "#14171A";
  const sub = isDark ? "#CBD5E1" : "#334155";
  const muted = isDark ? "#8E9AAF" : "#64748B";
  const accent = isDark ? "#36C2D6" : "#0B6B7A";
  const accent2 = isDark ? "#818CF8" : "#4338CA";
  const dot = isDark ? "rgba(241,245,249,0.06)" : "rgba(20,23,26,0.055)";
  const glow1 = isDark ? "rgba(54,194,214,0.18)" : "rgba(11,107,122,0.10)";
  const glow2 = isDark ? "rgba(129,140,248,0.14)" : "rgba(67,56,202,0.08)";
  const ok = isDark ? "#3DD68C" : "#157A46";

  const rows = featured.slice(0, 4).map((p) => {
    const c = isDark ? p.accentDark : p.accentLight;
    return `<div class="snap-row">
      <div class="snap-left"><span class="snap-dot" style="background:${c}"></span><span class="snap-name">${esc(p.name)}</span></div>
      <div class="snap-right"><span class="snap-domain">${esc(p.domain.split("&")[0].trim())}</span><span class="snap-ver">${esc(p.version)}</span></div>
    </div>`;
  }).join("");

  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    ${FONT_CSS}
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1280px; height: 360px; overflow: hidden; background: ${bg}; }
    .canvas {
      position: relative; width: 1280px; height: 360px;
      display: flex; align-items: center; justify-content: space-between;
      padding: 38px 52px;
      background-color: ${bg};
      background-image:
        radial-gradient(ellipse 52% 65% at 84% 18%, ${glow1}, transparent 65%),
        radial-gradient(ellipse 46% 60% at 12% 92%, ${glow2}, transparent 65%),
        radial-gradient(${dot} 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 24px 24px;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      color: ${text};
      -webkit-font-smoothing: antialiased;
    }
    .left { width: 714px; display: flex; flex-direction: column; gap: 18px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .mono-mark {
      width: 44px; height: 44px; border-radius: 12px;
      background: linear-gradient(135deg, ${accent}, ${accent2});
      color: #FFFFFF; font-weight: 800; font-size: 22px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 8px 24px -8px ${accent}99;
    }
    .eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; font-weight: 700; letter-spacing: 0.16em; color: ${accent}; }
    .role { font-size: 12.5px; color: ${muted}; margin-top: 2px; }
    .name { font-family: 'Instrument Serif', Georgia, serif; font-size: 82px; font-weight: 400; line-height: 0.92; letter-spacing: -0.02em; color: ${text}; }
    .sub { font-size: 16.5px; line-height: 1.45; color: ${sub}; max-width: 684px; }
    .pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
    .pill {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 6px 12px; border-radius: 999px;
      background: ${elev}; border: 1px solid ${border};
      font-size: 11.5px; font-weight: 600; color: ${sub};
    }
    .pdot { width: 6px; height: 6px; border-radius: 999px; }

    .snapshot {
      width: 424px; border-radius: 20px; padding: 20px 22px;
      background: ${card}; border: 1px solid ${border};
      box-shadow: ${isDark ? "0 20px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)" : "0 18px 40px rgba(20,23,26,0.07), inset 0 1px 0 rgba(255,255,255,0.9)"};
    }
    .snap-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: 12px; border-bottom: 1px solid ${border}; }
    .snap-title { display: flex; align-items: center; gap: 8px; font-family: 'JetBrains Mono', monospace; font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em; color: ${muted}; }
    .live { width: 7px; height: 7px; border-radius: 999px; background: ${ok}; box-shadow: 0 0 8px ${ok}; }
    .snap-count { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: ${accent}; font-weight: 700; }
    .snap-summary { margin: 12px 0 10px; font-size: 13px; color: ${muted}; }
    .snap-summary strong { color: ${text}; font-weight: 700; }
    .snap-rows { display: flex; flex-direction: column; gap: 7px; }
    .snap-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 11px; border-radius: 10px;
      background: ${elev}; border: 1px solid ${border};
    }
    .snap-left { display: flex; align-items: center; gap: 9px; }
    .snap-dot { width: 8px; height: 8px; border-radius: 999px; }
    .snap-name { font-size: 13px; font-weight: 700; color: ${text}; }
    .snap-right { display: flex; align-items: center; gap: 9px; }
    .snap-domain { font-size: 11px; color: ${muted}; }
    .snap-ver { font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; color: ${sub}; background: ${isDark ? "rgba(255,255,255,0.06)" : "rgba(20,23,26,0.06)"}; padding: 2px 7px; border-radius: 6px; }
  </style></head><body>
    <div class="canvas">
      <div class="left">
        <div class="brand">
          <div class="mono-mark">J</div>
          <div>
            <div class="eyebrow">${esc(profile.handle)} · SOFTWARE &amp; SYSTEMS ENGINEERING</div>
            <div class="role">${esc(profile.role)}</div>
          </div>
        </div>
        <h1 class="name">${esc(profile.name)}</h1>
        <p class="sub">${esc(profile.tagline)}</p>
        <div class="pills">
          ${profile.focusAreas.slice(0, 4).map((a, i) => `<span class="pill"><span class="pdot" style="background:${[accent, ok, accent2, isDark ? "#EA7054" : "#B83B28"][i]}"></span>${esc(a)}</span>`).join("")}
        </div>
      </div>
      <div class="snapshot">
        <div class="snap-head">
          <div class="snap-title"><span class="live"></span>PORTFOLIO SNAPSHOT</div>
          <div class="snap-count">${String(featured.length).padStart(2, "0")} SYSTEMS</div>
        </div>
        <div class="snap-summary"><strong>${publicCount} Open Source</strong> · ${privateCount} Proprietary</div>
        <div class="snap-rows">${rows}</div>
      </div>
    </div>
  </body></html>`;
}

function buildProjectsHtml(mode) {
  const isDark = mode === "dark";
  const bg = isDark ? "#090C12" : "#F9F8F4";
  const card = isDark ? "#10151E" : "#FFFFFF";
  const elev = isDark ? "#161D2A" : "#F4F3EE";
  const border = isDark ? "rgba(255,255,255,0.10)" : "rgba(20,23,26,0.10)";
  const text = isDark ? "#F8FAFC" : "#14171A";
  const sub = isDark ? "#CBD5E1" : "#334155";
  const muted = isDark ? "#8E9AAF" : "#5B6472";
  const ok = isDark ? "#3DD68C" : "#157A46";
  const warn = isDark ? "#F0B354" : "#B4690E";

  const rows = Math.ceil(featured.length / 2);
  const cardH = 344;
  const gap = 22;
  const pad = 22;
  const totalH = pad * 2 + rows * cardH + Math.max(0, rows - 1) * gap;

  const cardsHtml = featured.map((p) => {
    const accent = isDark ? p.accentDark : p.accentLight;
    const visColor = p.visibility === "public" ? ok : warn;
    const visLabel = p.visibility === "public" ? "PUBLIC" : "PRIVATE";
    const shotUrl = isDark ? (p.screenshotDark ? `/shot/${p.id}-dark.png` : null) : (p.screenshotLight ? `/shot/${p.id}-light.png` : null);
    const preview = shotUrl
      ? `<img class="shot" src="${shotUrl}" />`
      : `<div class="shot-fallback" style="background:radial-gradient(circle at 20% 20%, ${accent}40, transparent 70%), ${elev};"></div>`;

    return `<div class="card">
      <div class="media">
        ${preview}
        <div class="media-fade"></div>
        <div class="top-badges">
          <span class="badge-ver">${esc(p.version)}</span>
          <span class="badge-vis" style="color:${visColor};border-color:${visColor}77;background:${isDark ? "rgba(9,12,18,0.82)" : "rgba(255,255,255,0.9)"}">${visLabel}</span>
        </div>
      </div>
      <div class="body">
        <div class="domain" style="color:${accent}">${esc(p.domain.toUpperCase())}</div>
        <div class="title">${esc(p.name)}</div>
        <div class="summary">${esc(p.summary)}</div>
        <div class="metric" style="color:${accent}">◆ ${esc(p.metric)}</div>
        <div class="tags">${(p.stack || []).slice(0, 5).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>
    </div>`;
  }).join("");

  return {
    totalH,
    html: `<!doctype html><html><head><meta charset="utf-8"/><style>
      ${FONT_CSS}
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 1280px; height: ${totalH}px; overflow: hidden; background: ${bg}; }
      .grid {
        width: 1280px; height: ${totalH}px; padding: ${pad}px;
        display: grid; grid-template-columns: repeat(2, 1fr); gap: ${gap}px;
        background: ${bg}; font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        height: ${cardH}px; border-radius: 20px; overflow: hidden;
        background: ${card}; border: 1px solid ${border};
        box-shadow: ${isDark ? "0 14px 36px rgba(0,0,0,0.45)" : "0 10px 28px rgba(20,23,26,0.06)"};
        display: flex; flex-direction: column;
      }
      .media { position: relative; height: 158px; overflow: hidden; background: ${elev}; border-bottom: 1px solid ${border}; }
      .shot { width: 100%; height: 100%; object-fit: cover; object-position: left top; display: block; }
      .shot-fallback { width: 100%; height: 100%; }
      .media-fade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 52%, ${card} 100%); pointer-events: none; }
      .top-badges { position: absolute; top: 12px; right: 12px; display: flex; gap: 6px; }
      .badge-ver, .badge-vis {
        font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700;
        padding: 4px 9px; border-radius: 999px; border: 1px solid ${border};
        background: ${isDark ? "rgba(9,12,18,0.82)" : "rgba(255,255,255,0.9)"};
        color: ${sub};
      }
      .body { flex: 1; padding: 14px 22px 18px; display: flex; flex-direction: column; gap: 6px; }
      .domain { font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; }
      .title { font-size: 24px; font-weight: 800; letter-spacing: -0.025em; color: ${text}; line-height: 1.1; }
      .summary { font-size: 13px; line-height: 1.42; color: ${muted}; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      .metric { margin-top: 2px; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; }
      .tags { margin-top: auto; display: flex; flex-wrap: wrap; gap: 6px; padding-top: 6px; }
      .tag {
        font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 600;
        color: ${sub}; background: ${elev}; border: 1px solid ${border};
        padding: 3px 8px; border-radius: 6px;
      }
    </style></head><body><div class="grid">${cardsHtml}</div></body></html>`,
  };
}

function buildCardHtml(p, mode) {
  const isDark = mode === "dark";
  const bg = isDark ? "#090C12" : "#F9F8F4";
  const card = isDark ? "#10151E" : "#FFFFFF";
  const elev = isDark ? "#161D2A" : "#F4F3EE";
  const border = isDark ? "rgba(255,255,255,0.11)" : "rgba(20,23,26,0.10)";
  const text = isDark ? "#F8FAFC" : "#14171A";
  const sub = isDark ? "#CBD5E1" : "#334155";
  const muted = isDark ? "#8E9AAF" : "#5B6472";
  const ok = isDark ? "#3DD68C" : "#157A46";
  const warn = isDark ? "#F0B354" : "#B4690E";
  const accent = isDark ? p.accentDark : p.accentLight;
  const visColor = p.visibility === "public" ? ok : warn;
  const visLabel = p.visibility === "public" ? "PUBLIC" : "PRIVATE";
  const actionLabel = p.visibility === "public" ? "↗ OPEN REPO" : "PROPRIETARY";
  const shotUrl = isDark
    ? (p.screenshotDark ? `/shot/${p.id}-dark.png` : null)
    : (p.screenshotLight ? `/shot/${p.id}-light.png` : null);
  const preview = shotUrl
    ? `<img class="shot" src="${shotUrl}" />`
    : `<div class="shot-fallback" style="background:radial-gradient(circle at 20% 20%, ${accent}40, transparent 70%), ${elev};"></div>`;

  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    ${FONT_CSS}
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 640px; height: 400px; overflow: hidden; background: ${bg}; }
    .wrap {
      width: 640px; height: 400px; padding: 6px;
      background: ${bg}; font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      position: relative; width: 100%; height: 100%; border-radius: 20px; overflow: hidden;
      background: ${card}; border: 1px solid ${border};
      box-shadow: ${isDark ? "0 16px 40px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.08)" : "0 12px 30px rgba(20,23,26,0.07), inset 0 1px 0 rgba(255,255,255,0.9)"};
      display: flex; flex-direction: column;
    }
    .accent-bar { position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, ${accent}, transparent 75%); z-index: 3; }
    .media { position: relative; height: 196px; overflow: hidden; background: ${elev}; border-bottom: 1px solid ${border}; display: flex; flex-direction: column; }
    .media-bar {
      height: 30px; flex-shrink: 0; display: flex; align-items: center; justify-content: space-between;
      padding: 0 12px; background: ${elev}; border-bottom: 1px solid ${border};
    }
    .bar-left { display: flex; align-items: center; gap: 10px; }
    .win-dots { display: flex; align-items: center; gap: 5px; }
    .win-dots span { width: 7px; height: 7px; border-radius: 999px; background: ${isDark ? "rgba(255,255,255,0.18)" : "rgba(20,23,26,0.18)"}; }
    .bar-slug { font-family: 'JetBrains Mono', monospace; font-size: 9.5px; font-weight: 600; color: ${muted}; letter-spacing: 0.04em; }
    .shot-wrap { position: relative; flex: 1; overflow: hidden; background: ${card}; }
    .shot { width: 100%; height: 100%; object-fit: cover; object-position: left top; display: block; }
    .shot-fallback { width: 100%; height: 100%; }
    .media-fade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 70%, ${card} 100%); pointer-events: none; }
    .top-badges { display: flex; align-items: center; gap: 6px; }
    .action-pill {
      margin-left: auto;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px; font-weight: 700; letter-spacing: 0.05em;
      padding: 3px 9px; border-radius: 999px;
      background: ${isDark ? "rgba(255,255,255,0.04)" : "rgba(20,23,26,0.04)"};
      border: 1px solid ${p.visibility === "public" ? accent + "66" : border};
      color: ${p.visibility === "public" ? accent : muted};
      white-space: nowrap;
    }
    .badge-ver, .badge-vis {
      font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700;
      padding: 2px 8px; border-radius: 999px; border: 1px solid ${border};
      background: ${isDark ? "rgba(9,12,18,0.8)" : "rgba(255,255,255,0.92)"};
      color: ${sub};
    }
    .body { flex: 1; padding: 12px 22px 16px; display: flex; flex-direction: column; gap: 5px; }
    .domain { font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; color: ${accent}; }
    .title { font-size: 25px; font-weight: 800; letter-spacing: -0.025em; color: ${text}; line-height: 1.08; }
    .summary { font-size: 13px; line-height: 1.44; color: ${muted}; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .metric { margin-top: 2px; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: ${accent}; }
    .tags { margin-top: auto; display: flex; align-items: center; gap: 6px; padding-top: 6px; }
    .tag {
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px; font-weight: 600;
      color: ${sub}; background: ${elev}; border: 1px solid ${border};
      padding: 3px 8px; border-radius: 6px; white-space: nowrap;
    }
  </style></head><body>
    <div class="wrap">
      <div class="card">
        <div class="accent-bar"></div>
        <div class="media">
          <div class="media-bar">
            <div class="bar-left">
              <div class="win-dots"><span></span><span></span><span></span></div>
              <span class="bar-slug">${esc(p.id)}.workspace</span>
            </div>
            <div class="top-badges">
              <span class="badge-ver">${esc(p.version)}</span>
              <span class="badge-vis" style="color:${visColor};border-color:${visColor}77;">${visLabel}</span>
            </div>
          </div>
          <div class="shot-wrap">
            ${preview}
            <div class="media-fade"></div>
          </div>
        </div>
        <div class="body">
          <div class="domain">${esc(p.domain.toUpperCase())}</div>
          <div class="title">${esc(p.name)}</div>
          <div class="summary">${esc(p.summary)}</div>
          <div class="metric">◆ ${esc(p.metric)}</div>
          <div class="tags">${(p.stack || []).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}<span class="action-pill">${actionLabel}</span></div>
        </div>
      </div>
    </div>
  </body></html>`;
}

function buildSocialHtml() {
  const tiles = featured.slice(0, 4).map((p) => {
    const src = p.screenshotDark ? `/shot/${p.id}-dark.png` : null;
    return `<div class="tile">
      ${src ? `<img src="${src}" />` : ""}
      <div class="tile-shade"></div>
      <div class="tile-tag"><span class="t-dot" style="background:${p.accentDark}"></span>${esc(p.name)}</div>
    </div>`;
  }).join("");

  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    ${FONT_CSS}
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1280px; height: 640px; overflow: hidden; background: #090C12; }
    .canvas {
      position: relative; width: 1280px; height: 640px;
      display: flex; align-items: center; padding: 50px 54px 50px 62px; gap: 36px;
      background-color: #090C12;
      background-image:
        radial-gradient(ellipse 52% 56% at 80% 18%, rgba(54,194,214,0.22), transparent 68%),
        radial-gradient(ellipse 46% 50% at 16% 88%, rgba(129,140,248,0.18), transparent 65%),
        radial-gradient(rgba(241,245,249,0.06) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 24px 24px;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif; color: #F8FAFC;
      -webkit-font-smoothing: antialiased;
    }
    .left { width: 446px; flex-shrink: 0; display: flex; flex-direction: column; gap: 26px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .mark {
      width: 50px; height: 50px; border-radius: 14px;
      background: linear-gradient(135deg, #36C2D6, #818CF8);
      color: #FFFFFF; font-size: 26px; font-weight: 800;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 10px 28px -8px rgba(54,194,214,0.6);
    }
    .eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: #36C2D6; }
    .role { font-size: 12.5px; color: #94A3B8; margin-top: 3px; }
    .name { font-family: 'Instrument Serif', Georgia, serif; font-size: 92px; font-weight: 400; line-height: 0.92; letter-spacing: -0.02em; }
    .tagline { margin-top: 14px; font-size: 18px; line-height: 1.44; color: #CBD5E1; }
    .tagline strong { color: #36C2D6; font-weight: 600; }
    .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; }
    .kpi {
      background: rgba(17,22,31,0.82); border: 1px solid rgba(255,255,255,0.11);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
      border-radius: 14px; padding: 13px 14px;
    }
    .k-val { font-size: 22px; font-weight: 800; color: #F8FAFC; white-space: nowrap; }
    .k-lbl { margin-top: 3px; font-family: 'JetBrains Mono', monospace; font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; color: #94A3B8; white-space: nowrap; }

    .mosaic-wrap { position: relative; flex: 1; height: 486px; }
    .mosaic {
      width: 100%; height: 100%; border-radius: 20px; padding: 14px;
      background: rgba(16, 21, 30, 0.85); border: 1px solid rgba(255,255,255,0.14);
      box-shadow: 0 24px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.14);
      display: grid; grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(2, 1fr); gap: 12px;
    }
    .tile {
      position: relative; border-radius: 12px; overflow: hidden;
      border: 1px solid rgba(255,255,255,0.1); background: #0B0E12;
    }
    .tile img { width: 100%; height: 100%; object-fit: cover; object-position: left top; display: block; }
    .tile-shade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 58%, rgba(9,12,18,0.85) 100%); }
    .tile-tag {
      position: absolute; left: 10px; bottom: 9px;
      display: inline-flex; align-items: center; gap: 6px;
      padding: 4px 10px; border-radius: 999px;
      background: rgba(9,12,18,0.84); border: 1px solid rgba(255,255,255,0.14);
      font-family: 'JetBrains Mono', monospace; font-size: 10.5px; font-weight: 700; color: #F1F5F9;
    }
    .t-dot { width: 6px; height: 6px; border-radius: 999px; }
    .float-pill {
      position: absolute; left: 50%; transform: translateX(-50%); bottom: -18px;
      display: inline-flex; align-items: center; gap: 8px;
      padding: 9px 16px; border-radius: 999px;
      background: rgba(11,15,23,0.94); border: 1px solid rgba(54,194,214,0.5);
      box-shadow: 0 14px 32px rgba(0,0,0,0.65);
      font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 600; color: #E2E8F0;
      white-space: nowrap;
    }
    .f-dot { width: 7px; height: 7px; border-radius: 999px; background: #3DD68C; box-shadow: 0 0 10px #3DD68C; }
  </style></head><body>
    <div class="canvas">
      <div class="left">
        <div class="brand">
          <div class="mark">J</div>
          <div>
            <div class="eyebrow">GITHUB.COM/${esc(profile.handle)}</div>
            <div class="role">${esc(profile.role)}</div>
          </div>
        </div>
        <div>
          <h1 class="name">${esc(profile.name)}</h1>
          <p class="tagline">AI Platforms, Reactive Gateways,<br/><strong>AppSec Tooling &amp; Editorial Apps.</strong></p>
        </div>
        <div class="kpis">
          <div class="kpi"><div class="k-val" style="color:#36C2D6">${String(featured.length).padStart(2, "0")}</div><div class="k-lbl">SYSTEMS</div></div>
          <div class="kpi"><div class="k-val" style="color:#3DD68C">${String(publicCount).padStart(2, "0")}</div><div class="k-lbl">OPEN SOURCE</div></div>
          <div class="kpi"><div class="k-val" style="color:#818CF8">100%</div><div class="k-lbl">CI VERIFIED</div></div>
        </div>
      </div>
      <div class="mosaic-wrap">
        <div class="mosaic">${tiles}</div>
        <div class="float-pill"><span class="f-dot"></span><span>AI · Gateways · AppSec · Local-First PWA</span></div>
      </div>
    </div>
  </body></html>`;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  const p = url.pathname;
  if (FONTS[p]) {
    res.setHeader("Content-Type", "font/woff2");
    return res.end(fs.readFileSync(FONTS[p]));
  }
  const shotMatch = p.match(/^\/shot\/([a-z0-9-]+)-(dark|light)\.png$/);
  if (shotMatch) {
    const proj = projects.find((x) => x.id === shotMatch[1]);
    const file = proj ? (shotMatch[2] === "dark" ? proj.screenshotDark : proj.screenshotLight) : null;
    if (file && fs.existsSync(file)) {
      res.setHeader("Content-Type", "image/png");
      return res.end(fs.readFileSync(file));
    }
  }
  if (p === "/banner/dark") { res.setHeader("Content-Type", "text/html; charset=utf-8"); return res.end(buildBannerHtml("dark")); }
  if (p === "/banner/light") { res.setHeader("Content-Type", "text/html; charset=utf-8"); return res.end(buildBannerHtml("light")); }
  const cardMatch = p.match(/^\/card\/([a-z0-9-]+)\/(dark|light)$/);
  if (cardMatch) {
    const proj = featured.find((x) => x.id === cardMatch[1]);
    if (proj) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      return res.end(buildCardHtml(proj, cardMatch[2]));
    }
  }
  if (p === "/social") { res.setHeader("Content-Type", "text/html; charset=utf-8"); return res.end(buildSocialHtml()); }
  res.statusCode = 404; res.end();
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const debugPort = 9222 + Math.floor(Math.random() * 500);
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "j0zzue-vis-"));
const edge = spawn(EDGE, [
  "--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage",
  `--remote-debugging-port=${debugPort}`, `--user-data-dir=${userDataDir}`, "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60; i++) {
  try { const r = await fetch(`http://127.0.0.1:${debugPort}/json/list`); if (r.ok) { targets = await r.json(); break; } } catch {}
  await sleep(250);
}
const ws = new WebSocket((targets.find((t) => t.type === "page") || targets[0]).webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 1;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(String(ev.data));
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(m.error) : p.res(m.result); }
});
const send = (method, params = {}) => new Promise((res, rej) => { const mid = id++; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params })); });

async function renderPage(route, outFile, width, height, maxBytes = null) {
  await send("Page.navigate", { url: `http://127.0.0.1:${port}${route}` });
  await sleep(600);
  await send("Runtime.evaluate", {
    expression: `Promise.all([document.fonts.ready, ...Array.from(document.images).map(i => i.complete ? Promise.resolve() : new Promise(r => { i.onload = r; i.onerror = r; }))])`,
    awaitPromise: true,
  });
  await sleep(200);

  let buf = null;
  let usedScale = 2;
  const scales = maxBytes ? [2, 1.5, 1.25, 1] : [2];
  for (const s of scales) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: s, mobile: false });
    await sleep(120);
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    buf = Buffer.from(data, "base64");
    usedScale = s;
    if (!maxBytes || buf.length <= maxBytes) break;
  }
  fs.writeFileSync(path.join(ASSETS, outFile), buf);
  console.log(`rendered ${outFile}: ${Math.round(width * usedScale)}x${Math.round(height * usedScale)} @${usedScale}x — ${(buf.length / 1024).toFixed(1)} KB`);
}

try {
  fs.mkdirSync(ASSETS, { recursive: true });
  await send("Page.enable");
  await send("Runtime.enable");
  await renderPage("/banner/dark", "banner-dark.png", 1280, 360);
  await renderPage("/banner/light", "banner-light.png", 1280, 360);
  for (const proj of featured) {
    await renderPage(`/card/${proj.id}/dark`, `card-${proj.id}-dark.png`, 640, 400);
    await renderPage(`/card/${proj.id}/light`, `card-${proj.id}-light.png`, 640, 400);
  }
  await renderPage("/social", "social-preview.png", 1280, 640, 980_000);
} finally {
  ws.close();
  edge.kill("SIGKILL");
  server.close();
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
