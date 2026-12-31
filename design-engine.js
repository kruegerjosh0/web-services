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
  body.dataset.shape = preset.shapeLanguage || "studio-modern";
  body.dataset.elevation = preset.cardElevation || "glass";
  body.dataset.buttonStyle = t.buttonStyle === "outline" ? "outline" : (preset.buttonStyle || "solid");

  // Load distinct industry font pairing
  const headingFont = t.headingFont || preset.headingFont || t.fontFamily || "Plus Jakarta Sans";
  const bodyFont = t.bodyFont || preset.bodyFont || t.fontFamily || "Inter";
  const families = Array.from(new Set([
    FONT_MAP[headingFont] || FONT_MAP["Plus Jakarta Sans"],
    FONT_MAP[bodyFont] || FONT_MAP.Inter,
    "JetBrains+Mono:wght@500;700"
  ]));
  const fontLink = document.getElementById("dynamic-fonts-link");
  if (fontLink) {
    fontLink.href = `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join("&")}&display=swap`;
  }
  root.setProperty("--font-heading", `"${headingFont}", "Plus Jakarta Sans", system-ui, sans-serif`);
  root.setProperty("--font-body", `"${bodyFont}", system-ui, sans-serif`);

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
    const items = preset.industryModule?.items?.slice(0, 3) || [];
    return `
      <div class="hero-companion hero-companion-dispatch">
        <div class="companion-head">
          <span class="companion-dot"></span>
          <span>${esc(preset.dispatchBar?.badge || "PRIORITY REQUEST")}</span>
        </div>
        <h3>Need a tech today?</h3>
        <p>Select your issue below for immediate routing or call <strong>${cleanPhone}</strong>.</p>
        <div class="companion-quick-list">
          ${items.map((it) => `
            <button type="button" class="companion-quick-btn" data-prefill-note="${esc(it.note || it.label)}">
              <span>${esc(it.icon || "⚡")} ${esc(it.label)}</span>
              <span class="companion-eta">${esc(it.eta || "Fast ETA")}</span>
            </button>
          `).join("")}
        </div>
        <a class="btn btn-primary" href="#estimate" style="width:100%;margin-top:12px;">Schedule Priority Visit →</a>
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
          ${checks.map((c) => `<li><span>✓</span> ${esc(c)}</li>`).join("")}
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
    innerHtml = `
      <div class="emergency-picker-grid">
        ${(mod.items || []).map((it) => `
          <button type="button" class="emergency-card" data-prefill-note="${esc(it.note || it.label)}">
            <div class="emergency-card-top">
              <span class="emergency-icon">${esc(it.icon || "⚡")}</span>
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
    innerHtml = `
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
            <span class="feature-strip-icon">${esc(it.icon || "✦")}</span>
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

  // 1. Tabbed Service Menu (HVAC, Salon)
  if (arch === "tabbed-menu" && Array.isArray(preset.serviceTabs) && preset.serviceTabs.length > 0) {
    let activeTabId = preset.serviceTabs[0].id;
    const drawTabs = () => {
      const current = preset.serviceTabs.find((t) => t.id === activeTabId) || preset.serviceTabs[0];
      gridEl.innerHTML = `
        <div class="service-tabs-bar" role="tablist">
          ${preset.serviceTabs.map((t) => `
            <button type="button" role="tab" class="service-tab-btn ${t.id === activeTabId ? "is-active" : ""}" data-tab-id="${esc(t.id)}">${esc(t.label)}</button>
          `).join("")}
        </div>
        <div class="service-menu-list">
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

  // 2. Tiered Package Matrix (Auto Detailing)
  if (arch === "tiered-matrix" && Array.isArray(preset.detailTiers) && preset.detailTiers.length > 0) {
    gridEl.innerHTML = preset.detailTiers.map((tier) => `
      <article class="tier-matrix-card ${tier.popular ? "is-popular" : ""}">
        ${tier.popular ? `<span class="popular-ribbon">Most Booked</span>` : ""}
        <div class="tier-matrix-name">${esc(tier.name)}</div>
        <div class="tier-matrix-price">${esc(tier.price)}</div>
        <p class="tier-matrix-desc">${esc(tier.desc)}</p>
        <ul class="feature-list">
          ${(tier.features || []).map((f) => `<li><span>${esc(f)}</span></li>`).join("")}
        </ul>
        <button type="button" class="btn ${tier.popular ? "btn-primary" : "btn-secondary"}" style="width:100%;" data-prefill-note="Package requested: ${esc(tier.name)} (${esc(tier.price)})">Select ${esc(tier.name)} →</button>
      </article>
    `).join("");
    gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
      });
    });
    return;
  }

  // 3. 2-Column Horizontal Icon List (Plumbing, Handyman)
  if (arch === "icon-list-2col") {
    gridEl.innerHTML = servicesList.map((s) => `
      <article class="service-h-item">
        <span class="service-h-icon">${esc(s.icon || "✦")}</span>
        <div class="service-h-body">
          <div class="service-h-top">
            <h3>${esc(s.title || "")}</h3>
            ${s.meta ? `<span class="service-h-meta">${esc(s.meta)}</span>` : ""}
          </div>
          <p>${esc(s.description || "")}</p>
        </div>
      </article>
    `).join("");
    return;
  }

  // 4. Expandable Checklist Accordion (Cleaning)
  if (arch === "checklist-accordion") {
    gridEl.innerHTML = servicesList.map((s, idx) => `
      <details class="service-acc-item" ${idx === 0 ? "open" : ""}>
        <summary>
          <span class="service-acc-left">
            <span class="service-acc-icon">${esc(s.icon || "✓")}</span>
            <strong>${esc(s.title || "")}</strong>
          </span>
          <span class="service-acc-toggle">Checklist</span>
        </summary>
        <div class="service-acc-body">
          <p>${esc(s.description || "")}</p>
          ${Array.isArray(s.checklist) && s.checklist.length > 0 ? `
            <ul class="service-acc-checklist">
              ${s.checklist.map((item) => `<li><span>✓</span> ${esc(item)}</li>`).join("")}
            </ul>
          ` : ""}
        </div>
      </details>
    `).join("");
    return;
  }

  // 5. Alternating Left/Right Zig-Zag Narrative Rows (Landscaping, Painting)
  if (arch === "zigzag-rows") {
    gridEl.innerHTML = servicesList.map((s, idx) => `
      <article class="service-zigzag-row ${idx % 2 === 1 ? "is-reversed" : ""}">
        <div class="zigzag-visual">
          <span class="zigzag-big-icon">${esc(s.icon || "✦")}</span>
          <span class="zigzag-tag">${esc(s.tag || `Specialty 0${idx + 1}`)}</span>
        </div>
        <div class="zigzag-copy">
          <h3>${esc(s.title || "")}</h3>
          <p>${esc(s.description || "")}</p>
          <button type="button" class="btn btn-secondary btn-sm" data-prefill-note="Quote request for: ${esc(s.title || "")}">Request Estimate →</button>
        </div>
      </article>
    `).join("");
    gridEl.querySelectorAll("[data-prefill-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof onPrefillQuote === "function") onPrefillQuote(btn.dataset.prefillNote);
      });
    });
    return;
  }

  // 6. Default: Crisp 3-Column Bordered Flat Cards (Electrical, Roofing, Studio)
  gridEl.innerHTML = servicesList.map((s) => `
    <article class="value-pillar">
      <div class="value-pillar-top">
        <span class="value-icon-chip">${esc(s.icon || "✦")}</span>
        ${s.meta ? `<span class="service-h-meta">${esc(s.meta)}</span>` : ""}
      </div>
      <h3>${esc(s.title || "")}</h3>
      <p>${esc(s.description || "")}</p>
    </article>
  `).join("");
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
    ? `<div class="gal-media gal-media-photo" style="background-image:url('${esc(item.imageUrl.replace(/'/g, "%27"))}');"></div>`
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
    : (preset.projects || []).map((p) => ({
        title: p.title,
        category: p.category || preset.label,
        metric: p.metric || "Verified Craft",
        summary: p.summary || "Completed on schedule with full walkthrough.",
        imageUrl: "",
        beforeImageUrl: "",
        afterImageUrl: ""
      }));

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

  // Fallback: standard preset gallery architecture grid
  const arch = preset?.galleryArch || "spec-grid";
  gridEl.className = `gallery-arch gallery-arch--${arch}`;
  gridEl.innerHTML = baseItems.map((item, idx) => `
    <article class="gal-card ${arch === "asymmetric-bento" && idx === 0 ? "is-featured" : ""}">
      ${buildGalleryCardInner(item, preset)}
    </article>
  `).join("");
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
