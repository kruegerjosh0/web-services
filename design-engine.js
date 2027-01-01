// ============================================================
// design-engine.js — Dynamic Multi-Architecture Layout Engine
// Renders distinct DOM & CSS architectures per industry preset.
// Safe standalone module: zero Firestore writes, XSS-escaped.
// ============================================================

import { FONT_MAP, getTemplatePreset } from "./templates.js";

const isSafeHex = (v) => /^#[0-9a-f]{3,8}$/i.test(String(v || "").trim());

export const esc = (v) => String(v ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

export const isSafeUrl = (u) => {
  const s = String(u || "").trim();
  if (!s) return false;
  if (s.startsWith("#") || s.startsWith("/") || s.startsWith("./")) return true;
  if (/^(https?:|mailto:|tel:)/i.test(s)) return true;
  return false;
};

export const isSafeImageUrl = (u) => {
  const s = String(u || "").trim();
  if (!s) return false;
  return /^https?:\/\//i.test(s) || s.startsWith("/") || s.startsWith("./");
};

export const isPlaceholderStubImage = (url) => {
  const s = String(url || "").trim();
  if (!s) return true;
  return /placehold\.co|via\.placeholder\.com|dummyimage\.com/i.test(s);
};

// Choose crisp dark or light button ink based on hex luminance
export function getContrastInk(hex) {
  const clean = String(hex || "").replace("#", "").trim();
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.slice(0, 6);
  if (full.length !== 6) return "#0b0d10";
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#0b0d10" : "#ffffff";
}

// Determine theme polarity from explicit preset or bg luminance
export function resolveThemeMode(preset, bgHex) {
  if (preset?.themeMode === "light" || preset?.themeMode === "dark") {
    return preset.themeMode;
  }
  const clean = String(bgHex || "").replace("#", "").trim();
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.slice(0, 6);
  if (full.length !== 6) return "dark";
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? "light" : "dark";
}

// ============================================================
// CLEAN INLINE SVG ICON SYSTEM (Zero-Emoji Defaults)
// ============================================================
export const ICON_SVGS = {
  droplet: `<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>`,
  flame: `<path d="M12 2c.5 3.5-2.5 5-2.5 8a3.5 3.5 0 0 0 7 0c0-2-1-3.5-1-3.5S19 9 19 13a7 7 0 1 1-14 0c0-4 3.5-7 7-11z"/>`,
  pipe: `<path d="M4 9h10a3 3 0 0 1 3 3v8"/><path d="M4 13h10"/><path d="M14 20h6"/><path d="M4 6v10"/>`,
  wrench: `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,
  shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,
  valve: `<circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M4 12h4M16 12h4M8 2h8"/>`,
  building: `<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2"/>`,
  home: `<path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"/>`,
  leaf: `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`,
  tree: `<path d="M12 2L6 10h3l-4 7h14l-4-7h3z"/><path d="M12 17v5"/>`,
  layers: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
  "cloud-rain": `<path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9"/><path d="M8 19v2M12 17v4M16 19v2"/>`,
  grid: `<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>`,
  hammer: `<path d="M15 12l-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>`,
  tool: `<path d="M12 2l3 3-9 9-3-3z"/><path d="M15 5l4 4"/><path d="M5 19l-2 2"/><circle cx="17" cy="17" r="4"/>`,
  stairs: `<path d="M4 20h16V4"/><path d="M4 20v-4h4v-4h4V8h4V4"/>`,
  clipboard: `<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>`,
  car: `<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/><path d="M9.5 17h5"/>`,
  sparkle: `<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>`,
  scissors: `<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/>`,
  gem: `<polygon points="6 3 18 3 22 9 12 22 2 9 6 3"/><path d="M2 9h20"/>`,
  palette: `<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.12-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>`,
  brush: `<path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>`,
  bolt: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
  target: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`,
  sliders: `<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>`,
  check: `<polyline points="20 6 9 17 4 12"/>`,
  star: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`
};

const LEGACY_EMOJI_ICON_MAP = {
  "💧": "droplet", "🔥": "flame", "🚿": "pipe", "🔧": "wrench",
  "🛡️": "shield", "🛡": "shield", "🚰": "valve", "🏢": "building",
  "🏠": "home", "🏡": "home", "🌿": "leaf", "🌳": "tree",
  "🪨": "layers", "🌧️": "cloud-rain", "🌧": "cloud-rain", "🧱": "grid",
  "🔨": "hammer", "🛠️": "tool", "🛠": "tool", "🪜": "stairs",
  "📋": "clipboard", "🚘": "car", "✨": "sparkle", "✂️": "scissors",
  "✂": "scissors", "💇": "sparkle", "💅": "gem", "🎨": "palette",
  "🖌️": "brush", "🖌": "brush", "⚡": "bolt", "🎯": "target",
  "🎛️": "sliders", "🎛": "sliders", "✓": "check", "✦": "sparkle"
};

export function renderIcon(nameOrLegacy, fallback = "sparkle") {
  const raw = String(nameOrLegacy || "").trim();
  const key = ICON_SVGS[raw]
    ? raw
    : (LEGACY_EMOJI_ICON_MAP[raw] || fallback);
  const paths = ICON_SVGS[key] || ICON_SVGS.sparkle;
  return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

// ============================================================
// APPLY THEME TOKENS, POLARITY & LAYOUT ARCHITECTURE
// ============================================================
export function applyDesignTokens(data, slug) {
  const preset = getTemplatePreset(slug);
  const b = data?.branding || {};
  const t = data?.theme || {};

  const primary = isSafeHex(t.primaryColor)
    ? t.primaryColor
    : (isSafeHex(b.colorPrimary) ? b.colorPrimary : preset.primaryColor);
  const accent = isSafeHex(t.accentColor)
    ? t.accentColor
    : (isSafeHex(b.colorAccent) ? b.colorAccent : preset.accentColor);
  const accentHover = isSafeHex(t.accentHover) ? t.accentHover : accent;
  const bg = isSafeHex(t.bgColor)
    ? t.bgColor
    : (isSafeHex(b.colorBg) ? b.colorBg : preset.bgColor);

  const themeMode = resolveThemeMode(preset, bg);
  const isLight = themeMode === "light";

  const surface = preset.surfaceColor || (isLight ? "#ffffff" : "#121722");
  const surfaceAlt = preset.surfaceAltColor || (isLight ? "#eaf0f6" : "#1a2232");
  const text = isSafeHex(t.textColor)
    ? t.textColor
    : (preset.textColor || (isLight ? "#0f172a" : "#f8fafc"));
  const muted = isSafeHex(t.mutedColor)
    ? t.mutedColor
    : (preset.mutedColor || (isLight ? "#475569" : "#9ca3af"));
  const border = preset.borderColor || (isLight ? "rgba(15,23,42,0.12)" : "rgba(255,255,255,0.10)");
  const btnInk = getContrastInk(primary);

  const root = document.documentElement.style;
  root.setProperty("--primary", primary);
  root.setProperty("--primary-ink", btnInk);
  root.setProperty("--accent", accent);
  root.setProperty("--accent-hover", accentHover);
  root.setProperty("--bg", bg);
  root.setProperty("--surface", surface);
  root.setProperty("--surface-alt", surfaceAlt);
  root.setProperty("--card", isLight ? surface : `color-mix(in srgb, ${surface} 86%, transparent)`);
  root.setProperty("--card-solid", surface);
  root.setProperty("--text", text);
  root.setProperty("--muted", muted);
  root.setProperty("--border", border);
  root.setProperty("--border-strong", isLight ? "rgba(15,23,42,0.20)" : "rgba(255,255,255,0.20)");
  root.setProperty("--header-bg", isLight ? `color-mix(in srgb, ${surface} 92%, transparent)` : `color-mix(in srgb, ${bg} 86%, transparent)`);
  root.setProperty("--radius", t.buttonRadius || preset.radius || "12px");
  root.setProperty("--card-radius", preset.cardRadius || "14px");

  // Data attributes drive distinct CSS layout engines per industry
  const body = document.body;
  body.dataset.template = preset.slug;
  body.dataset.themeMode = themeMode;
  body.dataset.heroArch = preset.heroArch || "studio-split";
  body.dataset.serviceArch = preset.serviceArch || "flat-cards-3col";
  body.dataset.galleryArch = preset.galleryArch || "browser-grid";
  body.dataset.reviewsArch = preset.reviewsArch || "grid-3";
  body.dataset.mobileNavStyle = preset.mobileNavStyle || "top-compact";
  body.dataset.shape = preset.shapeLanguage || "studio-modern";
  body.dataset.elevation = preset.cardElevation || "glass";
  body.dataset.buttonStyle = t.buttonStyle === "outline" ? "outline" : (preset.buttonStyle || "solid");

  // 3 independent per-area font fields (top-level sites/{siteId} or nested theme.*)
  const fontHeading = data?.fontHeading || t.fontHeading || t.headingFont || preset.headingFont || t.fontFamily || "Plus Jakarta Sans";
  const fontBody = data?.fontBody || t.fontBody || t.bodyFont || preset.bodyFont || t.fontFamily || "Inter";
  const fontNum = data?.fontNum || t.fontNum || t.numFont || t.priceFont || preset.numFont || fontBody || "Inter";

  // Dynamically load ONLY the 1–3 fonts actually selected (never preload all 20)
  const selectedSpecs = Array.from(new Set(
    [fontHeading, fontBody, fontNum]
      .map((name) => FONT_MAP[name])
      .filter(Boolean)
  ));
  if (selectedSpecs.length > 0) {
    let fontLink = document.getElementById("dynamic-fonts-link");
    if (!fontLink) {
      fontLink = document.createElement("link");
      fontLink.id = "dynamic-fonts-link";
      fontLink.rel = "stylesheet";
      document.head.appendChild(fontLink);
    }
    const nextHref = `https://fonts.googleapis.com/css2?${selectedSpecs.map((f) => `family=${f}`).join("&")}&display=swap`;
    if (fontLink.href !== nextHref) {
      fontLink.href = nextHref;
    }
  }

  // fontHeading -> hero titles, section headings & header brand wordmark
  root.setProperty("--font-heading", `"${fontHeading}", "Plus Jakarta Sans", system-ui, sans-serif`);
  root.setProperty("--font-brand", `"${fontHeading}", "Plus Jakarta Sans", system-ui, sans-serif`);
  // fontBody -> paragraphs, card descriptions, buttons & nav links
  root.setProperty("--font-body", `"${fontBody}", system-ui, sans-serif`);
  // fontNum -> prices, stats & ETAs with tabular-nums
  root.setProperty("--font-num", `"${fontNum}", system-ui, sans-serif`);

  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) metaTheme.content = bg;

  return preset;
}

// ============================================================
// DISPATCH / EMERGENCY STICKY TOP BAR (Plumbing, HVAC, Roofing)
// ============================================================
export function renderDispatchBar(preset, containerEl) {
  if (!containerEl) return;
  if (!preset?.dispatchBar) {
    containerEl.hidden = true;
    containerEl.innerHTML = "";
    return;
  }
  const d = preset.dispatchBar;
  containerEl.hidden = false;
  containerEl.innerHTML = `
    <div class="dispatch-bar-inner">
      <div class="dispatch-bar-left">
        <span class="dispatch-badge">${esc(d.badge || "LIVE SERVICE")}</span>
        <span class="dispatch-text">${esc(d.text || "")}</span>
      </div>
      <a class="dispatch-cta" href="#estimate">${esc(d.cta || "Request Priority Service")} →</a>
    </div>
  `;
}

// ============================================================
// DISTINCT HERO COMPANION PANEL (Replaces cloned 3D agency mockup)
// ============================================================
export function renderTradeHeroCompanion(preset, phoneText) {
  const slug = preset.slug;
  const biz = esc(preset.bizName);
  const cleanPhone = esc(phoneText || "(262) 555-0194");

  if (preset.heroArch === "sticky-dispatch" || preset.heroArch === "dispatch-banner") {
    const items = preset.industryModule?.items || [];
    return `
      <div class="hero-companion hero-companion-dispatch">
        <div class="companion-head">
          <span class="companion-dot"></span>
          <span>${esc(preset.dispatchBar?.badge || "PRIORITY DISPATCH")}</span>
        </div>
        <h3>Book a Plumber Today</h3>
        <p>Fast callback or dispatch — or call <strong>${cleanPhone}</strong>.</p>
        <form class="hero-inline-form" onsubmit="event.preventDefault(); const st=this.querySelector('.hero-form-status'); if(st){st.textContent='Request received — dispatch will call within 15 minutes.';} this.reset();">
          <input class="input" type="text" name="name" placeholder="Your full name" required />
          <input class="input" type="tel" name="phone" placeholder="(262) 555-0199" required />
          <select class="input" name="issue">
            ${items.map((it) => `<option value="${esc(it.label)}">${esc(it.label)}${it.eta ? ` (${esc(it.eta)})` : ""}</option>`).join("")}
            <option value="General Plumbing Estimate">General Plumbing Estimate</option>
          </select>
          <button type="submit" class="btn btn-primary" style="width:100%;">Request Dispatch →</button>
          <div class="hero-form-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    `;
  }

  if (preset.heroArch === "industrial-split") {
    const specs = preset.proof || [];
    return `
      <div class="hero-companion hero-companion-industrial">
        <div class="industrial-grid-header">
          <span>SYSTEM SPEC // ${esc(slug.toUpperCase())}</span>
          <span>CODE COMPLIANT</span>
        </div>
        <div class="industrial-metrics">
          ${specs.map((s) => `
            <div class="industrial-metric-box">
              <div class="industrial-metric-val">${esc(s.value)}</div>
              <div class="industrial-metric-lbl">${esc(s.label)}</div>
            </div>
          `).join("")}
        </div>
        <div class="industrial-note">
          <strong>${biz}</strong> — Full permits pulled, clean EMT conduit runs, and written load calculations.
        </div>
      </div>
    `;
  }

  if (preset.heroArch === "punchlist-split") {
    const checks = (preset.industryModule?.items || []).slice(0, 4);
    return `
      <div class="hero-companion hero-companion-ticket">
        <div class="ticket-header">
          <strong>Today's Quick Punch List</strong>
          <span>Half &amp; Full Day Rates</span>
        </div>
        <ul class="ticket-list">
          ${checks.map((c) => `<li><span class="check-icon">${renderIcon("check")}</span> ${esc(c)}</li>`).join("")}
        </ul>
        <a class="btn btn-primary" href="#estimate" style="width:100%;margin-top:14px;">Text or Send Your List →</a>
      </div>
    `;
  }

  if (preset.heroArch === "editorial-minimal") {
    const firstTab = preset.serviceTabs?.[0];
    return `
      <div class="hero-companion hero-companion-arch">
        <div class="arch-eyebrow">Signature Menu Preview</div>
        <h3 class="arch-title">${biz}</h3>
        <div class="arch-menu-list">
          ${(firstTab?.items || []).map((item) => `
            <div class="arch-menu-row">
              <div>
                <strong>${esc(item.title)}</strong>
                <span>${esc(item.duration || "")}</span>
              </div>
              <span class="arch-price">${esc(item.price)}</span>
            </div>
          `).join("")}
        </div>
        <a class="btn btn-primary" href="#services" style="width:100%;margin-top:16px;">View Full Service Menu</a>
      </div>
    `;
  }

  if (preset.heroArch === "editorial-split") {
    const seasons = preset.industryModule?.items || [];
    return `
      <div class="hero-companion hero-companion-organic">
        <div class="organic-tag">Seasonal Route Open</div>
        <h3>${biz}</h3>
        <div class="organic-season-stack">
          ${seasons.map((s) => `
            <div class="organic-season-item">
              <strong>${esc(s.season)}</strong>
              <span>${esc(s.title)}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (preset.heroArch === "split-showcase") {
    const swatches = preset.industryModule?.swatches || [];
    return `
      <div class="hero-companion hero-companion-swatches">
        <div class="swatch-panel-title">Trending Finish Palette</div>
        <div class="swatch-stack">
          ${swatches.slice(0, 4).map((sw) => `
            <div class="swatch-row">
              <span class="swatch-chip" style="background:${esc(sw.hex)};"></span>
              <div>
                <strong>${esc(sw.name)}</strong>
                <span>${esc(sw.code)} · ${esc(sw.use)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // Fallback minimalist proof card for full-bleed / centered heroes
  return "";
}

// ============================================================
// INDUSTRY-SPECIFIC MODULES
// ============================================================
export function renderIndustryModule(preset, sectionEl, onPrefillQuote) {
  if (!sectionEl) return;
  const mod = preset?.industryModule;
  if (!mod) {
    sectionEl.hidden = true;
    sectionEl.innerHTML = "";
    return;
  }

  sectionEl.hidden = false;
  let innerHtml = "";

  if (mod.type === "emergency-picker") {
    const processStrip = preset.slug === "plumbing" ? `
      <div class="plumb-process-strip">
        <div class="plumb-process-step">
          <span class="plumb-step-num">01</span>
          <div><strong>Call or Request Online</strong><p>Same-day local routing with live ETA updates.</p></div>
        </div>
        <div class="plumb-process-step">
          <span class="plumb-step-num">02</span>
          <div><strong>Upfront Flat-Rate Quote</strong><p>Exact written price before any wrench turns.</p></div>
        </div>
        <div class="plumb-process-step">
          <span class="plumb-step-num">03</span>
          <div><strong>Fixed Same-Day &amp; Spotless</strong><p>Shoe covers, drop cloths, and 2-year warranty.</p></div>
        </div>
      </div>
    ` : "";
    innerHtml = `
      ${processStrip}
      <div class="emergency-picker-grid">
        ${(mod.items || []).map((it) => `
          <button type="button" class="emergency-card" data-prefill-note="${esc(it.note || it.label)}">
            <div class="emergency-card-top">
              <span class="emergency-icon">${renderIcon(it.icon, "bolt")}</span>
              <span class="emergency-eta">${esc(it.eta || "Fast Dispatch")}</span>
            </div>
            <h3>${esc(it.label)}</h3>
            <span class="emergency-action">Select &amp; Request Dispatch →</span>
          </button>
        `).join("")}
      </div>
    `;
  } else if (mod.type === "panel-checker") {
    innerHtml = `
      <div class="panel-checker-grid">
        ${(mod.items || []).map((it) => `
          <button type="button" class="panel-check-card" data-prefill-note="${esc(it.note || it.label)}">
            <span class="panel-spec-badge">${esc(it.spec || "Code Ready")}</span>
            <h3>${esc(it.label)}</h3>
            <p>${esc(it.note || "")}</p>
            <span class="panel-check-cta">Start Estimate for This →</span>
          </button>
        `).join("")}
      </div>
    `;
  } else if (mod.type === "before-after-strip") {
    const roofExtras = preset.slug === "roofing" ? `
      <div class="roof-float-card">
        <div class="roof-float-copy">
          <span class="roof-float-kicker">FREE 24-HR TURNAROUND</span>
          <h3>Drone Storm Inspection &amp; Photo Report</h3>
          <p>We document hail hits, lifted shingles, and flashing wear before your adjuster arrives.</p>
        </div>
        <button type="button" class="btn btn-primary" data-prefill-note="Schedule free drone roof inspection & photo report">Schedule Free Inspection →</button>
      </div>
      <div class="shingle-compare-wrap">
        <table class="shingle-compare-table">
          <thead>
            <tr>
              <th>Roofing System</th>
              <th>Wind Rating</th>
              <th>Warranty</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Architectural Shingle</strong></td>
              <td>130 MPH</td>
              <td>30-Yr Limited</td>
              <td>Best overall value</td>
            </tr>
            <tr class="is-recommended">
              <td><strong>Class 4 Impact Shingle</strong> <span class="tier-rec-tag">Popular</span></td>
              <td>140 MPH</td>
              <td>50-Yr Lifetime</td>
              <td>Hail resistance &amp; insurance savings</td>
            </tr>
            <tr>
              <td><strong>Standing Seam Metal</strong></td>
              <td>160+ MPH</td>
              <td>50-Yr Finish</td>
              <td>Decades of low-maintenance protection</td>
            </tr>
          </tbody>
        </table>
      </div>
    ` : "";
    innerHtml = `
      ${roofExtras}
      <div class="ba-strip-grid">
        ${(mod.pairs || []).map((p) => `
          <article class="ba-card">
            <h3>${esc(p.area)}</h3>
            <div class="ba-cols">
              <div class="ba-col ba-before">
                <span class="ba-label">Before</span>
                <p>${esc(p.before)}</p>
              </div>
              <div class="ba-col ba-after">
                <span class="ba-label">After</span>
                <p>${esc(p.after)}</p>
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  } else if (mod.type === "seasonal-plans") {
    innerHtml = `
      <div class="seasonal-grid">
        ${(mod.items || []).map((it) => `
          <article class="seasonal-card">
            <span class="seasonal-badge">${esc(it.season)}</span>
            <h3>${esc(it.title)}</h3>
            <p>${esc(it.desc)}</p>
          </article>
        `).join("")}
      </div>
    `;
  } else if (mod.type === "punchlist-builder") {
    innerHtml = `
      <div class="punchlist-box">
        <div class="punchlist-items">
          ${(mod.items || []).map((item, i) => `
            <label class="punchlist-item">
              <input type="checkbox" class="punchlist-cb" value="${esc(item)}" ${i < 2 ? "checked" : ""} />
              <span>${esc(item)}</span>
            </label>
          `).join("")}
        </div>
        <div class="punchlist-footer">
          <span id="punchlist-count">2 items selected for your punch list</span>
          <button type="button" class="btn btn-primary" id="punchlist-apply-btn">Send Checked List to Quote →</button>
        </div>
      </div>
    `;
  } else if (mod.type === "feature-pills-strip") {
    innerHtml = `
      <div class="feature-strip-grid">
        ${(mod.items || []).map((it) => `
          <article class="feature-strip-card">
            <span class="feature-strip-icon">${renderIcon(it.icon, "sparkle")}</span>
            <h3>${esc(it.title)}</h3>
            <p>${esc(it.desc)}</p>
          </article>
        `).join("")}
      </div>
    `;
  } else if (mod.type === "swatch-strip") {
    innerHtml = `
      <div class="swatch-strip-grid">
        ${(mod.swatches || []).map((sw) => `
          <article class="swatch-card">
            <div class="swatch-card-color" style="background:${esc(sw.hex)};"></div>
            <div class="swatch-card-body">
              <strong>${esc(sw.name)}</strong>
              <span class="swatch-code">${esc(sw.code)}</span>
              <span class="swatch-use">${esc(sw.use)}</span>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  sectionEl.innerHTML = `
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">${esc(mod.eyebrow || "Industry Specialty")}</span>
        <h2>${esc(mod.heading || "")}</h2>
        ${mod.sub ? `<p>${esc(mod.sub)}</p>` : ""}
      </div>
      ${innerHtml}
    </div>
  `;

  // Wire interactive triggers
  sectionEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
    });
  });

  const applyPunchBtn = sectionEl.querySelector("#punchlist-apply-btn");
  if (applyPunchBtn) {
    const countEl = sectionEl.querySelector("#punchlist-count");
    const cbs = sectionEl.querySelectorAll(".punchlist-cb");
    const updateCount = () => {
      const checked = Array.from(cbs).filter((c) => c.checked);
      if (countEl) countEl.textContent = `${checked.length} item${checked.length === 1 ? "" : "s"} selected for your punch list`;
    };
    cbs.forEach((cb) => cb.addEventListener("change", updateCount));
    applyPunchBtn.addEventListener("click", () => {
      const checked = Array.from(cbs).filter((c) => c.checked).map((c) => `• ${c.value}`);
      const note = checked.length
        ? `Punch list items:\n${checked.join("\n")}`
        : "General home repair punch list request";
      if (typeof onPrefillQuote === "function") onPrefillQuote(note);
    });
  }
}

// ============================================================
// SERVICES RENDERER (5 Distinct DOM Architectures)
// ============================================================
export function renderServicesByArchitecture(preset, servicesList, gridEl, onPrefillQuote) {
  if (!gridEl) return;
  const arch = preset?.serviceArch || "flat-cards-3col";
  gridEl.dataset.arch = arch;
  gridEl.className = `services-arch services-arch--${arch}`;

  // 1. Tabbed Service Menu (Salon 2-column pricing sheet)
  if (arch === "tabbed-menu" && Array.isArray(preset.serviceTabs) && preset.serviceTabs.length > 0) {
    let activeTabId = preset.serviceTabs[0].id;
    const isTwoCol = preset.slug === "salon";
    const drawTabs = () => {
      const current = preset.serviceTabs.find((t) => t.id === activeTabId) || preset.serviceTabs[0];
      gridEl.innerHTML = `
        <div class="service-tabs-bar" role="tablist">
          ${preset.serviceTabs.map((t) => `
            <button type="button" role="tab" class="service-tab-btn ${t.id === activeTabId ? "is-active" : ""}" data-tab-id="${esc(t.id)}">${esc(t.label)}</button>
          `).join("")}
        </div>
        <div class="service-menu-list ${isTwoCol ? "service-menu-list--2col" : ""}">
          ${(current.items || []).map((item) => `
            <article class="service-menu-row">
              <div class="service-menu-info">
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.description)}</p>
                ${item.duration ? `<span class="service-menu-duration">${esc(item.duration)}</span>` : ""}
              </div>
              <div class="service-menu-aside">
                <span class="service-menu-price">${esc(item.price || "")}</span>
                <button type="button" class="btn btn-secondary btn-sm" data-prefill-note="Interested in: ${esc(item.title)}">${preset.slug === "salon" ? "Book" : "Request"}</button>
              </div>
            </article>
          `).join("")}
        </div>
      `;
      gridEl.querySelectorAll("[data-tab-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTabId = btn.dataset.tabId;
          drawTabs();
        });
      });
      gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
        });
      });
    };
    drawTabs();
    return;
  }

  // 2. Tiered Package Matrix with Vehicle-Size Toggle (Auto Detailing)
  if (arch === "tiered-matrix" && Array.isArray(preset.detailTiers) && preset.detailTiers.length > 0) {
    const sizes = [
      { id: "sedan", label: "Sedan / Coupe", mult: 1, addon: 0 },
      { id: "suv", label: "SUV / Crossover", mult: 1.15, addon: 40 },
      { id: "truck", label: "Truck / 3-Row", mult: 1.3, addon: 80 }
    ];
    let activeSizeId = "sedan";
    const adjustPrice = (rawPrice, sz) => {
      const m = String(rawPrice || "").match(/(\$)\s*([0-9,]+)(.*)/);
      if (!m) return rawPrice || "";
      const base = parseInt(m[2].replace(/,/g, ""), 10);
      if (!Number.isFinite(base)) return rawPrice;
      const adjusted = Math.round((base + sz.addon) / 5) * 5;
      return `${m[1]}${adjusted.toLocaleString()}${m[3]}`;
    };
    const drawMatrix = () => {
      const sz = sizes.find((s) => s.id === activeSizeId) || sizes[0];
      gridEl.innerHTML = `
        <div class="vehicle-toggle-bar" role="group" aria-label="Select vehicle size">
          <span class="vehicle-toggle-lbl">Vehicle Size:</span>
          <div class="vehicle-toggle-pills">
            ${sizes.map((s) => `
              <button type="button" class="vehicle-toggle-btn ${s.id === activeSizeId ? "is-active" : ""}" data-veh-size="${s.id}">${esc(s.label)}</button>
            `).join("")}
          </div>
        </div>
        <div class="tier-matrix-grid">
          ${preset.detailTiers.map((tier) => {
            const displayPrice = adjustPrice(tier.price, sz);
            return `
              <article class="tier-matrix-card ${tier.popular ? "is-popular" : ""}">
                ${tier.popular ? `<span class="popular-ribbon">Most Booked</span>` : ""}
                <div class="tier-matrix-name">${esc(tier.name)}</div>
                <div class="tier-matrix-price">${esc(displayPrice)}</div>
                <p class="tier-matrix-desc">${esc(tier.desc)}</p>
                <ul class="feature-list">
                  ${(tier.features || []).map((f) => `<li><span>${esc(f)}</span></li>`).join("")}
                </ul>
                <button type="button" class="btn ${tier.popular ? "btn-primary" : "btn-secondary"}" style="width:100%;" data-prefill-note="Package requested: ${esc(tier.name)} for ${esc(sz.label)} (${esc(displayPrice)})">Book ${esc(tier.name)} →</button>
              </article>
            `;
          }).join("")}
        </div>
      `;
      gridEl.querySelectorAll("[data-veh-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSizeId = btn.dataset.vehSize;
          drawMatrix();
        });
      });
      gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
        });
      });
    };
    drawMatrix();
    return;
  }

  // 2b. Stacked Flat-Rate Service Rows (Plumbing / HVAC)
  if (arch === "stacked-rows") {
    gridEl.innerHTML = servicesList.map((s) => {
      const hasImg = isSafeImageUrl(s.imageUrl) && !isPlaceholderStubImage(s.imageUrl);
      const mediaHtml = hasImg
        ? `<div class="service-row-thumb"><img src="${esc(s.imageUrl)}" alt="${esc(s.title || "")}" loading="lazy" /></div>`
        : `<span class="service-h-icon">${renderIcon(s.icon, "wrench")}</span>`;
      return `
      <article class="service-stacked-row">
        <div class="service-stacked-left">
          ${mediaHtml}
          <div>
            <h3>${esc(s.title || "")}</h3>
            <p>${esc(s.description || "")}</p>
          </div>
        </div>
        <div class="service-stacked-right">
          ${s.meta ? `<span class="service-h-meta">${esc(s.meta)}</span>` : `<span class="service-h-meta">Flat-Rate Quote</span>`}
          <button type="button" class="btn btn-secondary btn-sm" data-prefill-note="Service needed: ${esc(s.title || "")}">Book →</button>
        </div>
      </article>
      `;
    }).join("");
    gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
      });
    });
    return;
  }

  // 2c. Staggered Room / Finish Cards (Painting / Drywall)
  if (arch === "staggered-rooms") {
    gridEl.innerHTML = servicesList.map((s, idx) => {
      const hasImg = isSafeImageUrl(s.imageUrl) && !isPlaceholderStubImage(s.imageUrl);
      return `
        <article class="staggered-room-card ${idx % 2 === 1 ? "is-offset" : ""}">
          <div class="staggered-room-swatch ${hasImg ? "has-photo" : ""}">
            ${hasImg ? `<img class="card-cover-img" src="${esc(s.imageUrl)}" alt="${esc(s.title || "")}" loading="lazy" />` : ""}
            <span class="card-photo-scrim" aria-hidden="true"></span>
            <span class="staggered-room-icon">${renderIcon(s.icon, "palette")}</span>
            <span class="staggered-room-tag">${esc(s.tag || `Finish 0${idx + 1}`)}</span>
          </div>
          <div class="staggered-room-body">
            <h3>${esc(s.title || "")}</h3>
            <p>${esc(s.description || "")}</p>
            <button type="button" class="btn btn-secondary btn-sm" data-prefill-note="Walkthrough request for: ${esc(s.title || "")}">Estimate Walkthrough →</button>
          </div>
        </article>
      `;
    }).join("");
    gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
      });
    });
    return;
  }

  // 3. 2-Column Horizontal Photo List (Handyman)
  if (arch === "icon-list-2col") {
    gridEl.innerHTML = servicesList.map((s) => {
      const hasImg = isSafeImageUrl(s.imageUrl) && !isPlaceholderStubImage(s.imageUrl);
      const mediaHtml = hasImg
        ? `<div class="service-row-thumb service-row-thumb--lg"><img src="${esc(s.imageUrl)}" alt="${esc(s.title || "")}" loading="lazy" /></div>`
        : `<span class="service-h-icon">${renderIcon(s.icon, "wrench")}</span>`;
      return `
      <article class="service-h-item ${hasImg ? "has-thumb" : ""}">
        ${mediaHtml}
        <div class="service-h-body">
          <div class="service-h-top">
            <h3>${esc(s.title || "")}</h3>
            ${s.meta ? `<span class="service-h-meta">${esc(s.meta)}</span>` : ""}
          </div>
          <p>${esc(s.description || "")}</p>
        </div>
      </article>
      `;
    }).join("");
    return;
  }

  // 4. Expandable Checklist Accordion (Cleaning)
  if (arch === "checklist-accordion") {
    gridEl.innerHTML = servicesList.map((s, idx) => `
      <details class="service-acc-item" ${idx === 0 ? "open" : ""}>
        <summary>
          <span class="service-acc-left">
            <span class="service-acc-icon">${renderIcon(s.icon, "check")}</span>
            <strong>${esc(s.title || "")}</strong>
          </span>
          <span class="service-acc-toggle">Checklist</span>
        </summary>
        <div class="service-acc-body">
          <p>${esc(s.description || "")}</p>
          ${Array.isArray(s.checklist) && s.checklist.length > 0 ? `
            <ul class="service-acc-checklist">
              ${s.checklist.map((item) => `<li><span class="check-icon">${renderIcon("check")}</span> ${esc(item)}</li>`).join("")}
            </ul>
          ` : ""}
        </div>
      </details>
    `).join("");
    return;
  }

  // 5. Alternating Left/Right Zig-Zag Narrative Rows (Landscaping, Roofing)
  if (arch === "zigzag-rows") {
    gridEl.innerHTML = servicesList.map((s, idx) => {
      const hasImg = isSafeImageUrl(s.imageUrl) && !isPlaceholderStubImage(s.imageUrl);
      return `
        <article class="service-zigzag-row ${idx % 2 === 1 ? "is-reversed" : ""}">
          <div class="zigzag-visual ${hasImg ? "has-photo" : ""}">
            ${hasImg ? `<img class="card-cover-img" src="${esc(s.imageUrl)}" alt="${esc(s.title || "")}" loading="lazy" />` : `<span class="zigzag-big-icon">${renderIcon(s.icon, "sparkle")}</span>`}
            <span class="card-photo-scrim" aria-hidden="true"></span>
            <span class="zigzag-tag">${esc(s.tag || s.meta || `Specialty 0${idx + 1}`)}</span>
          </div>
          <div class="zigzag-copy">
            <h3>${esc(s.title || "")}</h3>
            <p>${esc(s.description || "")}</p>
            <button type="button" class="btn btn-secondary btn-sm" data-prefill-note="Quote request for: ${esc(s.title || "")}">Request Estimate →</button>
          </div>
        </article>
      `;
    }).join("");
    gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
      });
    });
    return;
  }

  // 6. Default: Crisp 3-Column Bordered Flat Cards (Studio / Fallback)
  gridEl.innerHTML = servicesList.map((s) => {
    const hasImg = isSafeImageUrl(s.imageUrl) && !isPlaceholderStubImage(s.imageUrl);
    return `
    <article class="value-pillar ${hasImg ? "has-photo" : ""}">
      ${hasImg ? `
        <div class="value-pillar-photo">
          <img class="card-cover-img" src="${esc(s.imageUrl)}" alt="${esc(s.title || "")}" loading="lazy" />
          <span class="card-photo-scrim" aria-hidden="true"></span>
          ${s.meta ? `<span class="gal-overlay-pill">${esc(s.meta)}</span>` : ""}
        </div>
      ` : `
        <div class="value-pillar-top">
          <span class="value-icon-chip">${renderIcon(s.icon, "sparkle")}</span>
          ${s.meta ? `<span class="service-h-meta">${esc(s.meta)}</span>` : ""}
        </div>
      `}
      <h3>${esc(s.title || "")}</h3>
      <p>${esc(s.description || "")}</p>
    </article>
    `;
  }).join("");
}

// ============================================================
// GALLERY / PROOF OF WORK (Wired to Firestore/Cloudinary URLs)
// Supports 5 interactive galleryStyle modes:
//   coverflow | two-up | orbit | deck | before-after
// ============================================================
export function normalizeGalleryStyle(raw) {
  const s = String(raw || "").trim().toLowerCase();
  if (["coverflow", "two-up", "orbit", "deck", "before-after"].includes(s)) return s;
  if (s === "2-up" || s === "twoup" || s === "spotlight") return "two-up";
  if (s === "before_after" || s === "beforeafter" || s === "slider") return "before-after";
  if (s === "stack" || s === "stacked") return "deck";
  return "";
}

function buildGalleryCardInner(item, preset) {
  const mediaBlock = item.imageUrl
    ? `<div class="gal-media gal-media-photo has-photo">
         <img class="card-cover-img" src="${esc(item.imageUrl)}" alt="${esc(item.title || preset.bizName)}" loading="lazy" />
         <span class="card-photo-scrim" aria-hidden="true"></span>
         <span class="gal-cat-pill gal-overlay-pill">${esc(item.category)}</span>
         <span class="gal-metric-tag gal-overlay-pill">${esc(item.metric)}</span>
       </div>`
    : `<div class="gal-media gal-media-styled" style="--gal-accent:${esc(preset.primaryColor)};">
         <span class="gal-cat-pill">${esc(item.category)}</span>
         <span class="gal-metric-tag">${esc(item.metric)}</span>
       </div>`;

  return `
    ${mediaBlock}
    <div class="gal-body">
      <div class="gal-meta">
        <span class="trade-pill">${esc(item.category)}</span>
        <span class="style-tag">${esc(item.metric)}</span>
      </div>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.summary)}</p>
    </div>
  `;
}

// Wrap modular offset into [-half, +half] for infinite loops
function circularOffset(index, active, total) {
  let diff = index - active;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
}

function bindSwipe(el, onPrev, onNext) {
  let startX = 0;
  let dragging = false;
  el.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    dragging = true;
  }, { passive: true });
  el.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    if (dx > 45) onPrev();
    else if (dx < -45) onNext();
  }, { passive: true });
}

export function renderGalleryByArchitecture(preset, firestoreGallery, gridEl, galleryStyleOverride = "") {
  if (!gridEl) return;

  const chosenStyle = normalizeGalleryStyle(galleryStyleOverride);
  document.body.dataset.galleryStyle = chosenStyle || "grid";

  // Use real Firestore/Cloudinary uploaded images if available
  const uploaded = (Array.isArray(firestoreGallery) ? firestoreGallery : [])
    .filter((g) => g && g.active !== false && isSafeImageUrl(g.imageUrl) && !isPlaceholderStubImage(g.imageUrl));

  const baseItems = uploaded.length > 0
    ? uploaded.map((g) => ({
        title: g.title || `${preset.bizName} Completed Work`,
        category: g.category || g.album || preset.label,
        metric: g.album || "Verified Photo",
        summary: g.caption || "Completed on schedule with clean prep and quality inspection.",
        imageUrl: g.imageUrl,
        beforeImageUrl: isSafeImageUrl(g.beforeImageUrl) && !isPlaceholderStubImage(g.beforeImageUrl) ? g.beforeImageUrl : "",
        afterImageUrl: isSafeImageUrl(g.afterImageUrl) && !isPlaceholderStubImage(g.afterImageUrl) ? g.afterImageUrl : g.imageUrl
      }))
    : (preset.projects || []).map((p) => {
        const safeImg = isSafeImageUrl(p.imageUrl) && !isPlaceholderStubImage(p.imageUrl) ? p.imageUrl : "";
        return {
          title: p.title,
          category: p.category || preset.label,
          metric: p.metric || "Verified Craft",
          summary: p.summary || "Completed on schedule with full walkthrough.",
          imageUrl: safeImg,
          beforeImageUrl: isSafeImageUrl(p.beforeImageUrl) && !isPlaceholderStubImage(p.beforeImageUrl) ? p.beforeImageUrl : "",
          afterImageUrl: isSafeImageUrl(p.afterImageUrl) && !isPlaceholderStubImage(p.afterImageUrl) ? p.afterImageUrl : safeImg
        };
      });

  // Ensure carousels always have enough items to showcase side/peek cards cleanly
  const items = (chosenStyle && chosenStyle !== "before-after" && baseItems.length > 0 && baseItems.length < 4)
    ? [...baseItems, ...baseItems].slice(0, Math.max(4, baseItems.length * 2)).map((it, idx) =>
        idx < baseItems.length ? it : { ...it, _dup: true }
      )
    : baseItems;

  if (items.length === 0) {
    gridEl.innerHTML = "";
    return;
  }

  // -------------------------------------------------------
  // STYLE 5: BEFORE / AFTER SPLIT SLIDER
  // -------------------------------------------------------
  if (chosenStyle === "before-after") {
    gridEl.className = "gs-wrap gs-wrap--before-after";
    const pairs = items.slice(0, 3);
    gridEl.innerHTML = pairs.map((item, idx) => {
      const hasBothPhotos = item.beforeImageUrl && item.afterImageUrl && item.beforeImageUrl !== item.afterImageUrl;
      const beforeBg = hasBothPhotos
        ? `style="background-image:url('${esc(item.beforeImageUrl.replace(/'/g, "%27"))}');"`
        : "";
      const afterBg = item.afterImageUrl
        ? `style="background-image:url('${esc(item.afterImageUrl.replace(/'/g, "%27"))}');"`
        : "";
      return `
        <article class="gs-ba-card" data-ba-index="${idx}">
          <div class="gs-ba-stage" style="--split: 50%;">
            <div class="gs-ba-layer gs-ba-after ${item.afterImageUrl ? "has-photo" : ""}" ${afterBg}>
              <span class="gs-ba-chip gs-ba-chip-after">After</span>
              ${!item.afterImageUrl ? `<div class="gs-ba-fallback"><strong>${esc(item.title)}</strong><span>${esc(item.metric)} · Finished Result</span></div>` : ""}
            </div>
            <div class="gs-ba-layer gs-ba-before ${hasBothPhotos ? "has-photo" : ""}" ${beforeBg}>
              <span class="gs-ba-chip gs-ba-chip-before">Before</span>
              ${!hasBothPhotos ? `<div class="gs-ba-fallback gs-ba-fallback-before"><strong>Prior Condition</strong><span>Wear, aging &amp; prep baseline before ${esc(preset.bizName)}</span></div>` : ""}
            </div>
            <div class="gs-ba-divider" aria-hidden="true">
              <span class="gs-ba-handle">⇆</span>
            </div>
            <input type="range" class="gs-ba-range" min="5" max="95" value="50" aria-label="Drag to compare before and after for ${esc(item.title)}" />
          </div>
          <div class="gal-body">
            <div class="gal-meta">
              <span class="trade-pill">${esc(item.category)}</span>
              <span class="style-tag">${esc(item.metric)}</span>
            </div>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.summary)}</p>
          </div>
        </article>
      `;
    }).join("");

    gridEl.querySelectorAll(".gs-ba-card").forEach((card) => {
      const stage = card.querySelector(".gs-ba-stage");
      const range = card.querySelector(".gs-ba-range");
      if (stage && range) {
        range.addEventListener("input", () => {
          stage.style.setProperty("--split", `${range.value}%`);
        });
      }
    });
    return;
  }

  // -------------------------------------------------------
  // STYLE 4: STACKED CARD DECK
  // -------------------------------------------------------
  if (chosenStyle === "deck") {
    let active = 0;
    const total = baseItems.length;
    gridEl.className = "gs-wrap gs-wrap--deck";
    gridEl.innerHTML = `
      <div class="gs-deck-stage">
        ${baseItems.map((item, idx) => `
          <article class="gal-card gs-deck-card" data-idx="${idx}">
            ${buildGalleryCardInner(item, preset)}
          </article>
        `).join("")}
      </div>
      <div class="gs-controls">
        <button type="button" class="gs-nav-btn" data-dir="prev" aria-label="Previous card">←</button>
        <span class="gs-counter" id="gs-deck-counter">1 / ${total} · Tap card to cycle</span>
        <button type="button" class="gs-nav-btn" data-dir="next" aria-label="Next card">→</button>
      </div>
    `;
    const cards = Array.from(gridEl.querySelectorAll(".gs-deck-card"));
    const counter = gridEl.querySelector("#gs-deck-counter");
    const paint = () => {
      cards.forEach((card, i) => {
        const pos = (i - active + total) % total;
        card.dataset.pos = String(Math.min(pos, 3));
        card.style.zIndex = String(total - pos);
        card.style.pointerEvents = pos === 0 ? "auto" : "none";
      });
      if (counter) counter.textContent = `${active + 1} / ${total} · Tap card to cycle`;
    };
    const next = () => { active = (active + 1) % total; paint(); };
    const prev = () => { active = (active - 1 + total) % total; paint(); };
    cards.forEach((card) => card.addEventListener("click", next));
    gridEl.querySelector('[data-dir="prev"]')?.addEventListener("click", prev);
    gridEl.querySelector('[data-dir="next"]')?.addEventListener("click", next);
    bindSwipe(gridEl.querySelector(".gs-deck-stage"), prev, next);
    paint();
    return;
  }

  // -------------------------------------------------------
  // STYLE 1: COVERFLOW | STYLE 2: TWO-UP | STYLE 3: ORBIT
  // -------------------------------------------------------
  if (chosenStyle === "coverflow" || chosenStyle === "two-up" || chosenStyle === "orbit") {
    let active = 0;
    const total = items.length;
    gridEl.className = `gs-wrap gs-wrap--${chosenStyle}`;
    gridEl.innerHTML = `
      <div class="gs-track-stage gs-track--${chosenStyle}">
        ${items.map((item, idx) => `
          <article class="gal-card gs-slide" data-idx="${idx}">
            ${buildGalleryCardInner(item, preset)}
          </article>
        `).join("")}
      </div>
      <div class="gs-controls">
        <button type="button" class="gs-nav-btn" data-dir="prev" aria-label="Previous project">←</button>
        <div class="gs-dots">
          ${items.map((_, i) => `<button type="button" class="gs-dot" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`).join("")}
        </div>
        <button type="button" class="gs-nav-btn" data-dir="next" aria-label="Next project">→</button>
      </div>
    `;

    const slides = Array.from(gridEl.querySelectorAll(".gs-slide"));
    const dots = Array.from(gridEl.querySelectorAll(".gs-dot"));

    const paint = () => {
      slides.forEach((slide, i) => {
        const off = circularOffset(i, active, total);
        const abs = Math.abs(off);

        if (chosenStyle === "coverflow") {
          slide.classList.toggle("is-center", off === 0);
          const x = off * 58;
          const rot = Math.max(-28, Math.min(28, off * -20));
          const scale = off === 0 ? 1 : (abs === 1 ? 0.82 : 0.68);
          const opacity = off === 0 ? 1 : (abs === 1 ? 0.72 : (abs === 2 ? 0.35 : 0));
          slide.style.transform = `translate(-50%, -50%) translateX(${x}%) perspective(900px) rotateY(${rot}deg) scale(${scale})`;
          slide.style.opacity = String(opacity);
          slide.style.zIndex = String(20 - abs);
          slide.style.pointerEvents = abs <= 2 ? "auto" : "none";
        } else if (chosenStyle === "two-up") {
          // 2 full-size centered side-by-side (-0.5 & +0.5 visually) + 1 faded peek left & right = 4 visible
          const slot = off;
          slide.classList.toggle("is-center", slot === 0 || slot === 1);
          const shift = (slot - 0.5) * 102;
          const isMain = slot === 0 || slot === 1;
          const isPeek = slot === -1 || slot === 2;
          const opacity = isMain ? 1 : (isPeek ? 0.38 : 0);
          const scale = isMain ? 1 : 0.88;
          slide.style.transform = `translate(-50%, -50%) translateX(${shift}%) scale(${scale})`;
          slide.style.opacity = String(opacity);
          slide.style.zIndex = String(isMain ? 15 : (isPeek ? 8 : 1));
          slide.style.pointerEvents = (isMain || isPeek) ? "auto" : "none";
        } else {
          // Orbit: continuous looping arc with gentle depth curve, no hard end
          slide.classList.toggle("is-center", off === 0);
          const x = off * 66;
          const arcY = Math.min(54, abs * abs * 18);
          const rotZ = Math.max(-10, Math.min(10, off * 4.5));
          const scale = Math.max(0.72, 1 - abs * 0.14);
          const opacity = abs > 2.5 ? 0 : Math.max(0.32, 1 - abs * 0.28);
          slide.style.transform = `translate(-50%, -50%) translateX(${x}%) translateY(${arcY}px) rotate(${rotZ}deg) scale(${scale})`;
          slide.style.opacity = String(opacity);
          slide.style.zIndex = String(20 - abs);
          slide.style.pointerEvents = abs <= 2 ? "auto" : "none";
        }
      });
      dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
    };

    const next = () => { active = (active + 1) % total; paint(); };
    const prev = () => { active = (active - 1 + total) % total; paint(); };

    slides.forEach((slide, i) => {
      slide.addEventListener("click", () => {
        if (i !== active) { active = i; paint(); }
      });
    });
    dots.forEach((d, i) => d.addEventListener("click", () => { active = i; paint(); }));
    gridEl.querySelector('[data-dir="prev"]')?.addEventListener("click", prev);
    gridEl.querySelector('[data-dir="next"]')?.addEventListener("click", next);
    bindSwipe(gridEl.querySelector(".gs-track-stage"), prev, next);
    paint();
    return;
  }

  // Distinct per-template gallery architectures (no URL galleryStyle override)
  const arch = preset?.galleryArch || "uniform-grid";

  if (arch === "horizontal-slider") {
    gridEl.className = "gallery-arch gallery-arch--horizontal-slider";
    gridEl.innerHTML = `
      <div class="gal-slider-track" role="region" aria-label="Completed project gallery">
        ${baseItems.map((item, idx) => `
          <article class="gal-card gal-slider-card" data-slide-idx="${idx}">
            ${buildGalleryCardInner(item, preset)}
          </article>
        `).join("")}
      </div>
      <div class="gal-slider-controls">
        <span class="gal-slider-hint">Swipe or scroll to browse projects →</span>
        <div class="gal-slider-btns">
          <button type="button" class="gs-nav-btn" data-gal-dir="prev" aria-label="Scroll projects left">←</button>
          <button type="button" class="gs-nav-btn" data-gal-dir="next" aria-label="Scroll projects right">→</button>
        </div>
      </div>
    `;
    const track = gridEl.querySelector(".gal-slider-track");
    const step = () => {
      const card = track?.querySelector(".gal-slider-card");
      return card ? card.getBoundingClientRect().width + 18 : 340;
    };
    gridEl.querySelector('[data-gal-dir="prev"]')?.addEventListener("click", () => {
      track?.scrollBy({ left: -step(), behavior: "smooth" });
    });
    gridEl.querySelector('[data-gal-dir="next"]')?.addEventListener("click", () => {
      track?.scrollBy({ left: step(), behavior: "smooth" });
    });
    return;
  }

  if (arch === "bento-split" || arch === "asymmetric-bento") {
    gridEl.className = "gallery-arch gallery-arch--bento-split";
    gridEl.innerHTML = baseItems.map((item, idx) => `
      <article class="gal-card ${idx === 0 ? "is-bento-lead" : "is-bento-tile"}">
        ${buildGalleryCardInner(item, preset)}
      </article>
    `).join("");
    return;
  }

  if (arch === "stacked-cards") {
    gridEl.className = "gallery-arch gallery-arch--stacked-cards";
    gridEl.innerHTML = baseItems.map((item, idx) => `
      <article class="gal-card gal-stacked-card ${idx % 2 === 1 ? "is-reversed" : ""}">
        ${buildGalleryCardInner(item, preset)}
      </article>
    `).join("");
    return;
  }

  // Default: uniform-grid
  gridEl.className = "gallery-arch gallery-arch--uniform-grid";
  gridEl.innerHTML = baseItems.map((item) => `
    <article class="gal-card gal-uniform-card">
      ${buildGalleryCardInner(item, preset)}
    </article>
  `).join("");
}

// ============================================================
// DISTINCT REVIEWS ARCHITECTURES
//   grid-3 | carousel | featured-split | badge-rows
// ============================================================
export function renderReviewsByArchitecture(preset, reviewsList, gridEl, fallbackRole = "Verified Customer") {
  if (!gridEl) return;
  const list = Array.isArray(reviewsList) ? reviewsList : [];
  const arch = preset?.reviewsArch || "grid-3";
  document.body.dataset.reviewsArch = arch;

  if (list.length === 0) {
    gridEl.innerHTML = "";
    return;
  }

  const getInitials = (name) =>
    String(name || "VC")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const getStars = (r) =>
    renderIcon("star").repeat(Math.max(1, Math.min(5, Number(r.rating) || 5)));

  const buildStandardCard = (r, extraClass = "") => {
    const authorName = r.displayAuthor || r.author || "Verified Client";
    return `
      <article class="review-card ${extraClass}">
        <div>
          <div class="review-stars">${getStars(r)}</div>
          <p class="review-quote">“${esc(r.quote || "")}”</p>
        </div>
        <div class="review-author-row">
          <span class="review-avatar">${esc(getInitials(authorName))}</span>
          <div>
            <span class="review-author-name">${esc(authorName)}</span>
            <span class="review-author-role">${esc(r.role || fallbackRole)}</span>
          </div>
        </div>
      </article>
    `;
  };

  if (arch === "featured-split") {
    const [lead, ...rest] = list;
    const leadName = lead.displayAuthor || lead.author || "Verified Client";
    gridEl.className = "reviews-arch reviews-arch--featured-split";
    gridEl.innerHTML = `
      <article class="review-card review-featured-lead">
        <div class="review-lead-top">
          <span class="review-featured-kicker">Featured Local Review</span>
          <div class="review-stars">${getStars(lead)}</div>
        </div>
        <blockquote class="review-lead-quote">“${esc(lead.quote || "")}”</blockquote>
        <div class="review-author-row">
          <span class="review-avatar review-avatar-lg">${esc(getInitials(leadName))}</span>
          <div>
            <span class="review-author-name">${esc(leadName)}</span>
            <span class="review-author-role">${esc(lead.role || fallbackRole)}</span>
          </div>
        </div>
      </article>
      <div class="review-side-list">
        ${rest.map((r) => buildStandardCard(r, "review-side-item")).join("")}
      </div>
    `;
    return;
  }

  if (arch === "badge-rows") {
    gridEl.className = "reviews-arch reviews-arch--badge-rows";
    gridEl.innerHTML = list.map((r) => {
      const authorName = r.displayAuthor || r.author || "Verified Client";
      return `
        <article class="review-card review-badge-row">
          <div class="review-badge-head">
            <div class="review-badge-author">
              <span class="review-avatar">${esc(getInitials(authorName))}</span>
              <div>
                <span class="review-author-name">${esc(authorName)}</span>
                <span class="review-author-role">${esc(r.role || fallbackRole)}</span>
              </div>
            </div>
            <div class="review-badge-meta">
              <div class="review-stars">${getStars(r)}</div>
              <span class="review-verified-pill">✓ Verified</span>
            </div>
          </div>
          <p class="review-quote">“${esc(r.quote || "")}”</p>
        </article>
      `;
    }).join("");
    return;
  }

  if (arch === "carousel") {
    gridEl.className = "reviews-arch reviews-arch--carousel";
    gridEl.innerHTML = `
      <div class="rev-carousel-track" role="region" aria-label="Customer reviews carousel">
        ${list.map((r, i) => buildStandardCard(r, `rev-carousel-slide${i === 0 ? " is-active" : ""}`)).join("")}
      </div>
      <div class="rev-carousel-controls">
        <button type="button" class="gs-nav-btn" data-rev-dir="prev" aria-label="Previous review">←</button>
        <div class="gs-dots">
          ${list.map((_, i) => `<button type="button" class="gs-dot${i === 0 ? " is-active" : ""}" data-rev-dot="${i}" aria-label="View review ${i + 1}"></button>`).join("")}
        </div>
        <button type="button" class="gs-nav-btn" data-rev-dir="next" aria-label="Next review">→</button>
      </div>
    `;
    const track = gridEl.querySelector(".rev-carousel-track");
    const slides = Array.from(gridEl.querySelectorAll(".rev-carousel-slide"));
    const dots = Array.from(gridEl.querySelectorAll(".gs-dot"));
    let active = 0;

    const setActive = (idx) => {
      active = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === active));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
      const target = slides[active];
      if (track && target) {
        track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
      }
    };

    gridEl.querySelector('[data-rev-dir="prev"]')?.addEventListener("click", () => setActive(active - 1));
    gridEl.querySelector('[data-rev-dir="next"]')?.addEventListener("click", () => setActive(active + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => setActive(i)));
    if (track) {
      let scrollTimer;
      track.addEventListener("scroll", () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const trackLeft = track.scrollLeft;
          let closest = 0;
          let bestDist = Infinity;
          slides.forEach((s, i) => {
            const dist = Math.abs((s.offsetLeft - track.offsetLeft) - trackLeft);
            if (dist < bestDist) { bestDist = dist; closest = i; }
          });
          active = closest;
          slides.forEach((s, i) => s.classList.toggle("is-active", i === active));
          dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
        }, 80);
      }, { passive: true });
    }
    return;
  }

  // Default: grid-3
  gridEl.className = "reviews-arch reviews-arch--grid-3 grid-3";
  gridEl.innerHTML = list.map((r) => buildStandardCard(r)).join("");
}

// ============================================================
// SECTION REORDERING PER TRADE PRESET (Standalone Demo Mode)
// ============================================================
export function applySectionOrder(preset, isDemoMode) {
  const main = document.getElementById("top");
  if (!main || !isDemoMode || !Array.isArray(preset?.sectionOrder)) return;

  const idMap = {
    hero: "hero-section",
    industryModule: "industry-module-section",
    services: "services",
    gallery: "gallery",
    reviews: "reviews",
    faq: "faq",
    estimate: "estimate"
  };

  preset.sectionOrder.forEach((key) => {
    const el = document.getElementById(idMap[key]);
    if (el && el.parentElement === main) {
      main.appendChild(el);
    }
  });
}
