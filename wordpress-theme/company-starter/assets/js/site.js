/* Company Starter: small front-end behaviors. No dependencies. */
(() => {
  "use strict";
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Pricing: monthly / yearly switch */
  $$(".cs-billing").forEach((group) => {
    const section = group.closest(".cs-pricing") || document;
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-billing]");
      if (!btn) return;
      $$("[data-billing]", group).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      section.classList.toggle("is-yearly", btn.dataset.billing === "yearly");
    });
  });

  /* Numbers count up the first time they scroll into view. Reads "240+", "98%", etc. */
  const stats = $$(".cs-stat-value");
  if (!reduceMotion && stats.length) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const el = entry.target;
        const m = el.textContent.trim().match(/^([^\d]*)([\d,]+)(.*)$/);
        if (!m) continue;
        const [, pre, num, post] = m;
        const end = Number(num.replace(/,/g, ""));
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / 1200);
          el.textContent = pre + Math.round(end * (1 - Math.pow(1 - t, 3))).toLocaleString() + post;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.6 });
    stats.forEach((s) => io.observe(s));
  }

  /* Scrollspy: mark the nav link whose section is in view */
  const links = $$(".site-nav a[href^='#']").filter((a) => a.getAttribute("href").length > 1);
  const byId = new Map();
  links.forEach((a) => {
    const id = decodeURIComponent(a.getAttribute("href").slice(1));
    const target = document.getElementById(id);
    if (target) (byId.get(target) || byId.set(target, []).get(target)).push(a);
  });
  if (byId.size) {
    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => { a.classList.remove("is-current"); a.removeAttribute("aria-current"); });
        (byId.get(entry.target) || []).forEach((a) => { a.classList.add("is-current"); a.setAttribute("aria-current", "true"); });
      }
    }, { rootMargin: "-50% 0px -50% 0px" });
    byId.forEach((_, section) => spy.observe(section));
  }

  /* Mobile menu: close the overlay after tapping a link to a section on this page */
  document.addEventListener("click", (e) => {
    const link = e.target.closest(".wp-block-navigation__responsive-container.is-menu-open a[href^='#']");
    if (!link) return;
    const target = document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)));
    if (!target) return;
    e.preventDefault();
    link.closest(".wp-block-navigation__responsive-container")
      ?.querySelector(".wp-block-navigation__responsive-container-close")
      ?.click();
    // The overlay locks page scrolling while open, so scroll after it has closed
    requestAnimationFrame(() => requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      history.pushState(null, "", link.getAttribute("href"));
    }));
  });

  /* Contact form: keep aria-invalid in sync with :user-invalid and link the error text */
  const form = document.querySelector(".cs-form");
  if (form) {
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const touched = new WeakSet();
    const linkError = (el, shown) => {
      const id = el.dataset.error;
      if (!id) return;
      const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((x) => x && x !== id);
      if (shown) ids.push(id);
      ids.length ? el.setAttribute("aria-describedby", ids.join(" ")) : el.removeAttribute("aria-describedby");
    };
    const sync = (el) => {
      if (!el.matches?.("input, select, textarea") || el.type === "hidden") return;
      const invalid = supportsUserInvalid ? el.matches(":user-invalid") : touched.has(el) && !el.validity.valid;
      el.setAttribute("aria-invalid", String(invalid));
      linkError(el, invalid);
    };
    $$("input:not([type=hidden]), select, textarea", form).forEach((el) => el.setAttribute("aria-invalid", "false"));
    form.addEventListener("blur", (e) => { touched.add(e.target); sync(e.target); }, true);
    form.addEventListener("input", (e) => sync(e.target));
    form.addEventListener("change", (e) => { touched.add(e.target); sync(e.target); }, true);
    form.addEventListener("invalid", (e) => { touched.add(e.target); sync(e.target); }, true);
    form.addEventListener("submit", () => {
      const btn = form.querySelector(".cs-submit");
      if (btn) { btn.setAttribute("aria-busy", "true"); btn.disabled = true; }
    });

    // After sending, move focus to the status message so it is announced
    const status = form.querySelector(".cs-form-status");
    if (status) {
      // Wait for the #contact jump to finish, otherwise the browser resets focus to the page
      const focusStatus = () => requestAnimationFrame(() => status.focus({ preventScroll: true }));
      document.readyState === "complete" ? focusStatus() : addEventListener("load", focusStatus, { once: true });
    }
  }
})();
