// ============================================================
// preview-params.js — Persistent URL & sessionStorage Preview
// Safe standalone ES module (no Firestore writes)
// Supports: ?name=...&trade=...&phone=...&city=...&bio=...&logoUrl=...&cardTheme=...
// Persists in sessionStorage under key "washcoPreview"
// ============================================================

export const PREVIEW_STORAGE_KEY = "washcoPreview";
const PREVIEW_KEYS = ["name", "trade", "phone", "city", "bio", "logoUrl", "cardTheme"];

export function sanitizeLogoUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^(javascript:|vbscript:|data:|blob:)/i.test(s)) return "";
  if (/^(https?:\/\/|\/|\.\/|\.\.\/)/i.test(s)) return s;
  return "";
}

export function formatPhoneDisplay(raw) {
  const str = String(raw || "").trim();
  if (!str) return "";
  const digits = str.replace(/\D/g, "");
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return str;
}

export function cleanPhoneDigits(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);
  return digits;
}

function getSafeStorage(overrideStorage) {
  if (overrideStorage !== undefined) return overrideStorage;
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

function hydratePreview(rawObj, source = "none") {
  const name = String(rawObj?.name || "").trim();
  const phone = String(rawObj?.phone || "").trim();
  const city = String(rawObj?.city || "").trim();
  const trade = String(rawObj?.trade || "").trim();
  const bio = String(rawObj?.bio || "").trim();
  const logoUrl = sanitizeLogoUrl(rawObj?.logoUrl);
  const cardTheme = String(rawObj?.cardTheme || "").trim().replace(/[^a-zA-Z0-9_#-]/g, "");
  const active = Boolean(name || phone || city || trade || bio || logoUrl || cardTheme);
  return {
    active,
    source: active ? source : "none",
    name,
    phone,
    phoneFormatted: formatPhoneDisplay(phone),
    phoneDigits: cleanPhoneDigits(phone),
    city,
    trade,
    bio,
    logoUrl,
    cardTheme
  };
}

export function saveStoredPreview(rawObj, overrideStorage) {
  const storage = getSafeStorage(overrideStorage);
  if (!storage) return;
  try {
    const clean = {};
    for (const k of PREVIEW_KEYS) {
      const v = String(rawObj?.[k] || "").trim();
      if (v) clean[k] = v;
    }
    if (Object.keys(clean).length > 0) {
      storage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(clean));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearStoredPreview(overrideStorage) {
  const storage = getSafeStorage(overrideStorage);
  if (!storage) return;
  try {
    storage.removeItem(PREVIEW_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function readStoredPreview(overrideStorage) {
  const storage = getSafeStorage(overrideStorage);
  if (!storage) return null;
  try {
    const raw = storage.getItem(PREVIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function parsePreviewParams(search = window.location.search, overrideStorage) {
  const sp = new URLSearchParams(search || "");
  const fromUrl = {};
  let hasUrlValue = false;
  for (const k of PREVIEW_KEYS) {
    const v = (sp.get(k) || "").trim();
    if (v) {
      fromUrl[k] = v;
      hasUrlValue = true;
    }
  }

  if (hasUrlValue) {
    saveStoredPreview(fromUrl, overrideStorage);
    return hydratePreview(fromUrl, "url");
  }

  const stored = readStoredPreview(overrideStorage);
  if (stored) {
    return hydratePreview(stored, "session");
  }

  return hydratePreview({}, "none");
}

export function buildPreviewQueryParams(preview) {
  const sp = new URLSearchParams();
  if (!preview?.active) return sp;
  for (const k of PREVIEW_KEYS) {
    if (preview[k]) sp.set(k, preview[k]);
  }
  return sp;
}

export function appendPreviewQuery(rawHref, preview) {
  if (!preview?.active || !rawHref) return rawHref;
  const str = String(rawHref).trim();
  if (!str || /^(#|mailto:|tel:|sms:|javascript:)/i.test(str)) return rawHref;

  const hashIdx = str.indexOf("#");
  const hash = hashIdx >= 0 ? str.slice(hashIdx) : "";
  const noHash = hashIdx >= 0 ? str.slice(0, hashIdx) : str;

  const qIdx = noHash.indexOf("?");
  const base = qIdx >= 0 ? noHash.slice(0, qIdx) : noHash;
  const sp = new URLSearchParams(qIdx >= 0 ? noHash.slice(qIdx + 1) : "");

  for (const k of PREVIEW_KEYS) {
    if (preview[k] && !sp.has(k)) {
      sp.set(k, preview[k]);
    }
  }

  const qs = sp.toString();
  return `${base}${qs ? `?${qs}` : ""}${hash}`;
}

export function rewriteDemoLinks(preview) {
  if (!preview?.active || typeof document === "undefined") return;
  document.querySelectorAll('a[href*="?demo="]').forEach((a) => {
    const cur = a.getAttribute("href");
    if (cur) a.setAttribute("href", appendPreviewQuery(cur, preview));
  });
}

export function applyPreviewOverridesToData(data, preview) {
  if (!preview?.active || !data) return data;

  const next = {
    ...data,
    branding: { ...(data.branding || {}) },
    hero: { ...(data.hero || {}) },
    seo: { ...(data.seo || {}) }
  };

  if (preview.name) {
    next.bizName = preview.name;
    next.branding.bizName = preview.name;
    next.seo.title = preview.city
      ? `${preview.name} | ${preview.city}`
      : `${preview.name} | Preview`;
  }

  if (preview.phoneFormatted) {
    next.branding.phone = preview.phoneFormatted;
  }

  if (preview.city) {
    const areaLabel = /surrounding|area|county|metro/i.test(preview.city)
      ? preview.city
      : `${preview.city} & Surrounding Areas`;
    next.branding.serviceAreas = areaLabel;
  }

  if (preview.bio) {
    next.hero.heroDesc = preview.bio;
  }

  if (preview.trade) {
    next.branding.tagline = next.branding.tagline || preview.trade;
  }

  if (preview.logoUrl) {
    next.logoUrl = preview.logoUrl;
    next.branding.logoUrl = preview.logoUrl;
  }

  if (preview.cardTheme) {
    next.theme = { ...(next.theme || {}), cardTheme: preview.cardTheme };
  }

  return next;
}

export function injectPreviewBanner(preview, options = {}) {
  if (!preview?.active || typeof document === "undefined") return;
  if (document.getElementById("preview-mode-bar")) return;

  const isDemoPage = Boolean(options.isDemoPage);
  const bizLabel = preview.name || "Your Business";

  const bar = document.createElement("div");
  bar.id = "preview-mode-bar";
  bar.setAttribute("role", "status");
  bar.style.cssText = [
    "position:relative",
    "z-index:80",
    "display:flex",
    "align-items:center",
    "justify-content:center",
    "flex-wrap:wrap",
    "gap:10px",
    "padding:8px 42px 8px 14px",
    "background:#0d0f12",
    "color:#f3f4f6",
    "border-bottom:1px solid #262b35",
    "font-family:Inter,system-ui,-apple-system,sans-serif",
    "font-size:12.5px",
    "line-height:1.35",
    "text-align:center"
  ].join(";");

  const label = document.createElement("span");
  label.textContent = isDemoPage
    ? `Preview mock-up for ${bizLabel} • Built with WashCo Web`
    : `Preview mode for ${bizLabel} — tap any template below to see your info inside it`;
  bar.appendChild(label);

  if (isDemoPage) {
    const backLink = document.createElement("a");
    backLink.href = "./#work";
    backLink.textContent = "← All Demos";
    backLink.style.cssText = [
      "color:#f3f4f6",
      "text-decoration:none",
      "font-weight:700",
      "padding:2px 9px",
      "border-radius:999px",
      "border:1px solid #323846",
      "background:#16191f",
      "white-space:nowrap"
    ].join(";");
    bar.appendChild(backLink);
  }

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Exit preview mode");
  closeBtn.textContent = "×";
  closeBtn.style.cssText = [
    "position:absolute",
    "right:10px",
    "top:50%",
    "transform:translateY(-50%)",
    "width:24px",
    "height:24px",
    "border-radius:6px",
    "border:1px solid #262b35",
    "background:#16191f",
    "color:#f3f4f6",
    "font-size:15px",
    "line-height:1",
    "cursor:pointer",
    "display:inline-flex",
    "align-items:center",
    "justify-content:center",
    "padding:0"
  ].join(";");
  closeBtn.addEventListener("click", () => {
    clearStoredPreview();
    const cleanUrl = new URL(window.location.href);
    for (const k of PREVIEW_KEYS) cleanUrl.searchParams.delete(k);
    window.location.href = cleanUrl.toString();
  });

  bar.appendChild(closeBtn);
  document.body.prepend(bar);
}

export function applyPreviewDomPatches(preview, options = {}) {
  if (!preview?.active || typeof document === "undefined") return;

  const isDemoPage = Boolean(options.isDemoPage);

  if (isDemoPage) {
    if (preview.name) {
      document.title = preview.city
        ? `${preview.name} | ${preview.city}`
        : `${preview.name} | WashCo Web Preview`;

      const brandEl = document.getElementById("brand-name");
      if (brandEl) brandEl.textContent = preview.name;

      const footerBiz = document.getElementById("footer-biz");
      if (footerBiz) footerBiz.textContent = preview.name;

      const footerCopy = document.getElementById("footer-copy-biz");
      if (footerCopy) footerCopy.textContent = preview.name;

      const monoEl = document.getElementById("brand-mono");
      if (monoEl) {
        const initials = preview.name.trim().split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
        if (initials) monoEl.textContent = initials;
      }

      const heroEyebrow = document.getElementById("hero-eyebrow");
      if (heroEyebrow) {
        const parts = [preview.name, preview.trade, preview.city].filter(Boolean);
        heroEyebrow.textContent = parts.join(" · ");
      }
    }

    if (preview.logoUrl) {
      const logoEl = document.getElementById("brand-logo");
      const monoEl = document.getElementById("brand-mono");
      if (logoEl) {
        logoEl.src = preview.logoUrl;
        logoEl.alt = preview.name || "Business logo";
        logoEl.hidden = false;
        logoEl.style.display = "block";
        if (monoEl) {
          monoEl.hidden = true;
          monoEl.style.display = "none";
        }
        logoEl.onerror = () => {
          logoEl.hidden = true;
          logoEl.style.display = "none";
          if (monoEl) {
            monoEl.hidden = false;
            monoEl.style.display = "";
          }
        };
      }
    }

    if (preview.cardTheme) {
      document.body.dataset.cardTheme = preview.cardTheme;
    }

    if (preview.phoneDigits) {
      const telHref = `tel:${preview.phoneDigits}`;
      const smsHref = `sms:${preview.phoneDigits}`;
      document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
        a.setAttribute("href", telHref);
        if (preview.phoneFormatted && /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(a.textContent || "")) {
          a.textContent = a.textContent.replace(/\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g, preview.phoneFormatted);
        }
      });
      document.querySelectorAll('a[href^="sms:"]').forEach((a) => {
        a.setAttribute("href", smsHref);
      });
    }

    if (preview.city) {
      const areaText = /surrounding|area|county|metro/i.test(preview.city)
        ? preview.city
        : `${preview.city} & Surrounding Areas`;
      const footerAreas = document.getElementById("footer-areas");
      if (footerAreas) footerAreas.textContent = `Serving ${areaText}`;
    }

    if (preview.bio) {
      const heroDesc = document.getElementById("hero-desc");
      if (heroDesc) heroDesc.textContent = preview.bio;
    }
  }

  rewriteDemoLinks(preview);

  if (!options.hideBanner) {
    injectPreviewBanner(preview, { isDemoPage });
  }
}
