// ============================================================
// preview-params.js — Dynamic URL-Parameter Preview Support
// Safe standalone ES module (no Firestore writes)
// Supports: ?name=...&phone=...&city=...&trade=...&bio=...
// ============================================================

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

export function parsePreviewParams(search = window.location.search) {
  const sp = new URLSearchParams(search || "");
  const name = (sp.get("name") || "").trim();
  const phone = (sp.get("phone") || "").trim();
  const city = (sp.get("city") || "").trim();
  const trade = (sp.get("trade") || "").trim();
  const bio = (sp.get("bio") || "").trim();

  const active = Boolean(name || phone || city || trade || bio);
  return {
    active,
    name,
    phone,
    phoneFormatted: formatPhoneDisplay(phone),
    phoneDigits: cleanPhoneDigits(phone),
    city,
    trade,
    bio
  };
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

  return next;
}

export function injectPreviewBanner(preview) {
  if (!preview?.active) return;
  if (document.getElementById("preview-mode-bar")) return;

  const bar = document.createElement("div");
  bar.id = "preview-mode-bar";
  bar.setAttribute("role", "status");
  bar.style.cssText = [
    "position:relative",
    "z-index:80",
    "display:flex",
    "align-items:center",
    "justify-content:center",
    "gap:10px",
    "padding:7px 40px 7px 14px",
    "background:#0d0f12",
    "color:#f3f4f6",
    "border-bottom:1px solid #262b35",
    "font-family:Inter,system-ui,-apple-system,sans-serif",
    "font-size:12.5px",
    "line-height:1.35",
    "text-align:center"
  ].join(";");

  const label = document.createElement("span");
  const bizLabel = preview.name || "Your Business";
  label.textContent = `Preview mock-up generated for ${bizLabel} • Built with WashCo Web`;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Dismiss preview banner");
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
  closeBtn.addEventListener("click", () => bar.remove());

  bar.appendChild(label);
  bar.appendChild(closeBtn);
  document.body.prepend(bar);
}

export function applyPreviewDomPatches(preview, options = {}) {
  if (!preview?.active) return;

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
      heroEyebrow.textContent = preview.city
        ? `${preview.name} · ${preview.city}`
        : preview.name;
    }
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

  if (!options.hideBanner) {
    injectPreviewBanner(preview);
  }
}
