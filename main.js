/* ==========================================================================
   Company Template: rendering engine
   Reads window.SITE (from site.config.js) and builds the page.
   You normally don't need to edit this file. Edit site.config.js instead.
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) {
    console.error("site.config.js did not load. Check it for a typo (a missing comma or quote).");
    return;
  }

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const initials = (name) => String(name).split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const fmt = (n) => Number(n).toLocaleString();

  const icon = (name) => {
    const p = ICONS[name] || ICONS.spark;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  };
  const ICONS = {
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1-4 4.5-8 12-9-1 7.5-5 11-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.8c2 .7 3.2 2.6 3.5 5.2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart: '<path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.7 1.1-1.6 2.7-2.7 4.7-2.7 3.1 0 5.3 2.9 4.3 6.2-1.5 4.7-9 9.3-9 9.3z"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 1114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    quote: '<path d="M10 7H6a2 2 0 00-2 2v3a2 2 0 002 2h2v1a3 3 0 01-3 3M20 7h-4a2 2 0 00-2 2v3a2 2 0 002 2h2v1a3 3 0 01-3 3"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
    play: '<path d="M7 5l12 7-12 7z" fill="currentColor"/>',
  };
  const SOCIAL = {
    linkedin: '<path d="M6.5 9.5V18M6.5 6v.01M10.5 18v-5a3 3 0 016 0v5M10.5 9.5V18"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.01"/>',
    facebook: '<path d="M15 3.5h-2.5A3.5 3.5 0 009 7v3H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7.5a1 1 0 011-1H15z"/>',
    x: '<path d="M4 4l16 16M20 4L4 20"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5"/>',
    github: '<path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.5a3 3 0 00-.9-2.4c3-.3 6-1.5 6-6.6a5.2 5.2 0 00-1.4-3.6 4.8 4.8 0 00-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 00-6.5 0C6 1.9 4.9 2.2 4.9 2.2a4.8 4.8 0 00-.1 3.6A5.2 5.2 0 003.4 9.4c0 5.1 3 6.3 6 6.6a3 3 0 00-.9 2.4V22"/>',
  };
  const socialIcon = (label) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL[label.toLowerCase()] || ICONS.globe}</svg>`;

  const head = (sec, extra = "") => `
    <div class="section-head" data-reveal>
      ${sec.eyebrow ? `<span class="eyebrow">${esc(sec.eyebrow)}</span>` : ""}
      <h2>${esc(sec.title)}</h2>
      ${sec.subtitle ? `<p>${esc(sec.subtitle)}</p>` : ""}
      ${extra}
    </div>`;

  /* ---------- Brand, theme & meta ---------- */
  const root = document.documentElement;
  if (S.brand?.primaryColor) root.style.setProperty("--brand", S.brand.primaryColor);
  if (S.brand?.accentColor) root.style.setProperty("--accent", S.brand.accentColor);
  if (S.brand?.theme === "light" || S.brand?.theme === "dark") {
    root.dataset.theme = S.brand.theme;
    $('meta[name="color-scheme"]').content = S.brand.theme;
  }
  document.title = S.seo?.title || S.brand?.name || document.title;
  $('meta[name="description"]').content = S.seo?.description || S.brand?.tagline || "";

  const logoHTML = S.brand?.logo
    ? `<img src="${esc(S.brand.logo)}" alt="${esc(S.brand.name)}">`
    : `<span class="logo-mark" aria-hidden="true">${esc(initials(S.brand?.name || "C").slice(0, 1))}</span><span>${esc(S.brand?.name)}</span>`;
  $('[data-slot="logo"]').innerHTML = logoHTML;
  $('[data-slot="logo"]').setAttribute("aria-label", `${S.brand?.name || "Home"}, back to top`);

  /* ---------- Section renderers ---------- */
  const R = {};

  R.nav = () => {
    const links = (S.nav?.links || []).map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("");
    const cta = S.nav?.cta ? `<li class="nav-cta"><a href="${esc(S.nav.cta.href)}">${esc(S.nav.cta.label)}</a></li>` : "";
    $('[data-slot="nav"]').innerHTML = links + cta;
  };

  R.hero = (h) => `
      <div class="container">
        ${h.kicker ? `<p class="hero-kicker">${esc(h.kicker)}</p>` : ""}
        <h1>${esc(h.title)}</h1>
        <div class="hero-row">
          <p class="hero-sub">${esc(h.subtitle)}</p>
          <div class="hero-actions">
            ${h.primaryCta ? `<a class="btn" href="${esc(h.primaryCta.href)}">${esc(h.primaryCta.label)} ${icon("arrow")}</a>` : ""}
            ${h.secondaryCta ? `<a class="btn btn-ghost" href="${esc(h.secondaryCta.href)}">${esc(h.secondaryCta.label)}</a>` : ""}
          </div>
        </div>
        ${(h.facts || []).length ? `
        <dl class="hero-facts">
          ${h.facts.map((f) => `<div><dt>${esc(f.value)}</dt><dd>${esc(f.label)}</dd></div>`).join("")}
        </dl>` : ""}
      </div>`;

  R.clients = (c) => `
      <div class="container clients-inner">
        <p>${esc(c.title)}</p>
        <ul class="client-names">${(c.names || []).map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      </div>`;

  R.services = (s) => `
    <div class="container">
      ${head(s)}
      <div class="services-grid">
        ${(s.items || []).map((it) => `
          <article class="service" data-reveal>
            <span class="service-icon">${icon(it.icon)}</span>
            <h3>${esc(it.title)}</h3>
            <p>${esc(it.text)}</p>
          </article>`).join("")}
      </div>
    </div>`;

  R.about = (a) => `
    <div class="container about-grid">
      <div class="about-copy" data-reveal>
        ${a.eyebrow ? `<span class="eyebrow">${esc(a.eyebrow)}</span>` : ""}
        <h2>${esc(a.title)}</h2>
        ${(a.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
        <ul class="checklist">${(a.points || []).map((p) => `<li>${icon("check")}${esc(p)}</li>`).join("")}</ul>
      </div>
      <div class="stats">
        ${(a.stats || []).map((st) => `
          <div class="stat" data-reveal>
            <span class="stat-value" data-count="${Number(st.value) || 0}" data-suffix="${esc(st.suffix)}">${fmt(st.value)}${esc(st.suffix)}</span>
            <span class="stat-label">${esc(st.label)}</span>
          </div>`).join("")}
      </div>
    </div>`;

  R.process = (p) => `
    <div class="container">
      ${head(p)}
      <ol class="steps" role="list">
        ${(p.steps || []).map((st, i) => `
          <li class="step" data-reveal>
            <span class="step-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
            <h3>${esc(st.title)}</h3>
            <p>${esc(st.text)}</p>
          </li>`).join("")}
      </ol>
    </div>`;

  R.work = (w) => {
    const covers = [
      "color-mix(in oklab, var(--brand) 14%, var(--bg))",
      "color-mix(in oklab, var(--accent) 16%, var(--bg))",
      "var(--bg-alt)",
    ];
    return `
      <div class="container">
        ${head(w)}
        <div class="grid-3">
          ${(w.items || []).map((it, i) => `
            <article class="work-card" data-reveal>
              <div class="work-cover" style="--cover:${covers[i % covers.length]}">
                <span class="work-tag">${esc(it.category)}</span>
                ${it.image ? `<img src="${esc(it.image)}" alt="" loading="lazy" decoding="async">` : `<span class="work-art" aria-hidden="true"></span>`}
              </div>
              <div class="work-body">
                <span class="work-client">${esc(it.client)}</span>
                <h3>${esc(it.title)}</h3>
                <div class="work-metric"><strong>${esc(it.metric)}</strong><span>${esc(it.metricLabel)}</span></div>
              </div>
            </article>`).join("")}
        </div>
      </div>`;
  };

  R.testimonials = (t) => `
    <div class="container">
      ${head(t)}
      <div class="grid-3">
        ${(t.items || []).map((it) => `
          <figure class="quote-card" data-reveal>
            <blockquote><p>${esc(it.quote)}</p></blockquote>
            <figcaption><strong>${esc(it.name)}</strong><span>${esc(it.role)}</span></figcaption>
          </figure>`).join("")}
      </div>
    </div>`;

  R.pricing = (p) => {
    const toggle = `
      <div class="billing-toggle" role="group" aria-label="Billing period">
        <button type="button" data-billing="monthly" aria-pressed="true">${esc(p.monthlyLabel || "Monthly")}</button>
        <button type="button" data-billing="yearly" aria-pressed="false">${esc(p.yearlyLabel || "Yearly")} ${p.yearlyNote ? `<small>${esc(p.yearlyNote)}</small>` : ""}</button>
      </div>`;
    return `
      <div class="container">
        ${head(p, toggle)}
        <div class="pricing-grid">
          ${(p.plans || []).map((pl) => `
            <article class="plan${pl.featured ? " featured" : ""}" data-reveal>
              ${pl.badge ? `<span class="plan-badge">${esc(pl.badge)}</span>` : ""}
              <h3>${esc(pl.name)}</h3>
              <p class="plan-desc">${esc(pl.description)}</p>
              <div class="plan-price" aria-live="polite">
                ${pl.monthly == null
                  ? `<strong>${esc(pl.priceText || "Custom")}</strong>`
                  : `<strong data-monthly="${esc(p.currency)}${fmt(pl.monthly)}" data-yearly="${esc(p.currency)}${fmt(pl.yearly ?? pl.monthly)}">${esc(p.currency)}${fmt(pl.monthly)}</strong><span>${esc(p.perLabel || "/mo")}</span>`}
              </div>
              <ul>${(pl.features || []).map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>
              <a class="btn${pl.featured ? "" : " btn-ghost"}" href="#contact">${esc(pl.cta)}</a>
            </article>`).join("")}
        </div>
      </div>`;
  };

  R.faq = (f) => `
    <div class="container faq-wrap">
      ${head({ ...f, title: f.title })}
      <div class="accordion" role="group" aria-label="${esc(f.title)}">
        ${(f.items || []).map((it, i) => `
          <details data-reveal${i === 0 ? " open" : ""}>
            <summary>${esc(it.q)}</summary>
            <div class="answer"><p>${esc(it.a)}</p></div>
          </details>`).join("")}
      </div>
    </div>`;

  R.cta = (c) => `
    <div class="container">
      <div class="cta-box" data-reveal>
        <div>
          <h2>${esc(c.title)}</h2>
          <p>${esc(c.text)}</p>
        </div>
        ${c.button ? `<a class="btn btn-light" href="${esc(c.button.href)}">${esc(c.button.label)} ${icon("arrow")}</a>` : ""}
      </div>
    </div>`;

  R.contact = (c) => `
    <div class="container contact-grid">
      <div class="contact-info" data-reveal>
        ${c.eyebrow ? `<span class="eyebrow">${esc(c.eyebrow)}</span>` : ""}
        <h2>${esc(c.title)}</h2>
        <p>${esc(c.text)}</p>
        <ul class="contact-list">
          ${c.email ? `<li><span class="ic">${icon("mail")}</span><span><small>Email</small><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></span></li>` : ""}
          ${c.phone ? `<li><span class="ic">${icon("phone")}</span><span><small>Phone</small><a href="tel:${esc(c.phone.replace(/[^\d+]/g, ""))}">${esc(c.phone)}</a></span></li>` : ""}
          ${c.address ? `<li><span class="ic">${icon("pin")}</span><span><small>Office</small><span>${esc(c.address)}</span></span></li>` : ""}
          ${c.hours ? `<li><span class="ic">${icon("clock")}</span><span><small>Hours</small><span>${esc(c.hours)}</span></span></li>` : ""}
        </ul>
      </div>
      <form class="form" id="contact-form" data-reveal ${c.formAction ? `action="${esc(c.formAction)}" method="post"` : ""}>
        <div class="form-row">
          <div class="field">
            <label for="cf-name">Full name</label>
            <input id="cf-name" name="name" type="text" required autocomplete="name" data-error="cf-name-error">
            <div id="cf-name-error" class="error-msg">Please enter your name.</div>
          </div>
          <div class="field">
            <label for="cf-email">Work email</label>
            <input id="cf-email" name="email" type="email" required autocomplete="email" aria-describedby="cf-email-hint" data-error="cf-email-error">
            <div id="cf-email-error" class="error-msg">Enter an email in the format you@company.com.</div>
            <span id="cf-email-hint" class="hint visually-hidden">Format: you@company.com</span>
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="cf-company">Company <span class="opt">(optional)</span></label>
            <input id="cf-company" name="company" type="text" autocomplete="organization">
          </div>
          <div class="field">
            <label for="cf-service">I'm interested in</label>
            <select id="cf-service" name="service" required data-error="cf-service-error">
              <option value="">Choose one</option>
              ${(c.services || []).map((s) => `<option>${esc(s)}</option>`).join("")}
            </select>
            <div id="cf-service-error" class="error-msg">Please choose a service.</div>
          </div>
        </div>
        <div class="field">
          <label for="cf-message">Tell us about your project</label>
          <textarea id="cf-message" name="message" required minlength="10" data-error="cf-message-error"></textarea>
          <div id="cf-message-error" class="error-msg">Please write at least 10 characters.</div>
        </div>
        <div class="form-status" role="status"></div>
        <div class="form-foot">
          <p>We only use your details to reply.</p>
          <button class="btn" type="submit">Send message ${icon("arrow")}</button>
        </div>
      </form>
    </div>`;

  R.footer = (f) => `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="site-logo" href="#top">${logoHTML}</a>
          <p>${esc(f.about)}</p>
          <ul class="socials">
            ${(f.social || []).map((s) => `<li><a href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${socialIcon(s.label)}</a></li>`).join("")}
          </ul>
        </div>
        ${(f.columns || []).map((col) => `
          <nav class="footer-col" aria-label="${esc(col.title)}">
            <h3>${esc(col.title)}</h3>
            <ul>${(col.links || []).map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul>
          </nav>`).join("")}
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${esc(S.brand?.name)}. ${esc(f.copyright)}</span>
        <a href="#top">Back to top</a>
      </div>
    </div>`;

  /* ---------- Render ---------- */
  R.nav();
  for (const el of $$("[data-section]")) {
    const key = el.dataset.section;
    const data = S[key];
    if (!data || data.show === false || !R[key]) {
      el.remove();
      continue;
    }
    el.innerHTML = R[key](data);
  }
  // Drop nav links that point at hidden sections
  for (const a of $$(".site-menu a[href^='#']")) {
    if (a.getAttribute("href").length > 1 && !document.getElementById(a.getAttribute("href").slice(1))) a.closest("li").remove();
  }

  /* ---------- Popover polyfill (only where unsupported) ---------- */
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
  }

  /* ---------- Responsive navigation: inline when it fits, popover when not ---------- */
  const header = $(".site-header");
  const inner = $(".header-inner");
  const menu = $("#site-menu");
  let lastWidth = 0;

  const updateNavLayout = () => {
    const width = inner.clientWidth;
    const wasWide = header.classList.contains("is-wide");
    // While collapsed, only re-measure when the header has grown (avoids layout thrash)
    if (!wasWide && width <= lastWidth) { lastWidth = width; return; }
    lastWidth = width;

    const wasOpen = menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    const wide = inner.scrollWidth <= inner.clientWidth;
    header.classList.toggle("is-wide", wide);

    if (wide) {
      menu.removeAttribute("popover");
    } else if (!menu.hasAttribute("popover")) {
      menu.setAttribute("popover", "auto");
      if (wasOpen) menu.showPopover();
    }
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };
  const ro = new ResizeObserver(updateNavLayout);
  ro.observe(inner);
  ro.observe(menu);

  // Close the collapsed menu after choosing a link
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") && menu.hasAttribute("popover") && menu.matches(":popover-open")) menu.hidePopover();
  });

  /* ---------- Scrollspy: highlight the section in view ---------- */
  const navLinks = $$(".site-menu li:not(.nav-cta) a[href^='#']");
  if (CSS.supports("scroll-target-group: auto")) {
    const sync = () => {
      const current = $(".site-menu a:target-current");
      navLinks.forEach((l) => l.setAttribute("aria-current", l === current ? "true" : "false"));
    };
    sync();
    document.addEventListener("scrollend", sync);
  } else {
    const byId = new Map(navLinks.map((l) => [l.getAttribute("href").slice(1), l]));
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((l) => {
          const on = l === byId.get(entry.target.id);
          l.classList.toggle("target-current", on);
          l.setAttribute("aria-current", on ? "true" : "false");
        });
      }
    }, { rootMargin: "-50% 0px -50% 0px" });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Animated stat counters ---------- */
  const counters = $$("[data-count]");
  if (!reduceMotion.matches && counters.length) {
    const cio = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        obs.unobserve(entry.target);
        const el = entry.target;
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const dur = 1400;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = fmt(Math.round(end * eased)) + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.6 });
    counters.forEach((c) => { c.textContent = "0" + (c.dataset.suffix || ""); cio.observe(c); });
  }

  /* ---------- Pricing: monthly / yearly ---------- */
  $$("[data-billing]").forEach((btn) => btn.addEventListener("click", () => {
    const period = btn.dataset.billing;
    $$("[data-billing]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    $$(".plan-price strong[data-monthly]").forEach((s) => { s.textContent = s.dataset[period]; });
  }));

  /* ---------- Contact form: validate after interaction + submit ---------- */
  const form = $("#contact-form");
  if (form) {
    const status = $(".form-status", form);
    const fields = $$("input, select, textarea", form);

    const linkError = (el, shown) => {
      const id = el.dataset.error;
      if (!id) return;
      const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((x) => x && x !== id);
      if (shown) ids.push(id);
      ids.length ? el.setAttribute("aria-describedby", ids.join(" ")) : el.removeAttribute("aria-describedby");
    };
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const touched = new WeakSet();
    const isUserInvalid = (el) => supportsUserInvalid ? el.matches(":user-invalid") : (touched.has(el) && !el.validity.valid);
    const sync = (el) => {
      if (!el.matches?.("input, select, textarea")) return;
      const invalid = isUserInvalid(el);
      el.setAttribute("aria-invalid", String(invalid));
      linkError(el, invalid);
    };
    fields.forEach((el) => el.setAttribute("aria-invalid", "false"));
    form.addEventListener("blur", (e) => { touched.add(e.target); sync(e.target); }, true);
    form.addEventListener("input", (e) => sync(e.target));
    form.addEventListener("change", (e) => { touched.add(e.target); sync(e.target); }, true);
    form.addEventListener("invalid", (e) => { touched.add(e.target); sync(e.target); }, true);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = "";
      if (!form.checkValidity()) {
        fields.forEach((el) => { touched.add(el); sync(el); });
        form.querySelector("[aria-invalid='true']")?.focus();
        return;
      }
      const btn = $("button[type=submit]", form);
      btn.setAttribute("aria-busy", "true");
      btn.disabled = true;
      try {
        if (S.contact.formAction) {
          const res = await fetch(S.contact.formAction, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } else {
          await new Promise((r) => setTimeout(r, 700)); // demo mode
        }
        form.reset();
        fields.forEach((el) => { el.setAttribute("aria-invalid", "false"); linkError(el, false); });
        status.classList.add("is-success");
        status.textContent = S.contact.successMessage;
      } catch (err) {
        status.classList.add("is-error");
        status.textContent = `Sorry, the message didn't send. Please email us at ${S.contact.email}.`;
      } finally {
        btn.removeAttribute("aria-busy");
        btn.disabled = false;
      }
    });
  }
})();
