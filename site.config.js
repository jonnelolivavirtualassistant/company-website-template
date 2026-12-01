/* ==========================================================================
   SITE CONFIG. This is the only file you need to edit.
   --------------------------------------------------------------------------
   Change the text, colors, logo and contact details below, save, and refresh
   the page. You don't need to touch index.html, styles.css or main.js.

   Tips
   - Keep the quotes "..." around text. If your text contains a quote mark,
     write it as \" (e.g. "We say \"yes\" a lot").
   - Every list ([ ... ]) can have more or fewer items. Copy a { ... } block,
     paste it after a comma, and edit it.
   - To hide a whole section, set  show: false  on it.
   - Icon names you can use: spark, chart, shield, rocket, users, layers,
     globe, chat, bolt, target, clock, heart, code, cog, leaf, star
   ========================================================================== */

window.SITE = {
  /* ---------- Brand ---------- */
  brand: {
    name: "Sample WordPress Website",                 // Company name (logo text, footer, page title)
    tagline: "Websites and brand design for B2B companies",
    logo: "",                           // Path to a logo image, e.g. "assets/logo.svg". Leave "" to use the text logo.
    primaryColor: "#2f4bd8",            // Main brand color (buttons, links, highlights)
    accentColor: "#e8613c",             // Small accents only (badges, one or two details)
    theme: "light",                     // "light", "dark" or "auto" (follows the visitor's device)
  },

  /* ---------- Search engines & social sharing ---------- */
  seo: {
    title: "Sample WordPress Website | Websites and brand design for B2B companies",
    description: "Sample WordPress Website is a 24-person studio in San Francisco. We design and build websites, brands and products for companies that sell to other companies.",
  },

  /* ---------- Top navigation ---------- */
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "About", href: "#about" },
      { label: "Process", href: "#process" },
      { label: "Work", href: "#work" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: { label: "Contact us", href: "#contact" },
  },

  /* ---------- Hero (first screen) ---------- */
  hero: {
    kicker: "Design and development studio, San Francisco",
    title: "We design and build websites for companies that sell to other companies.",
    subtitle: "Strategy, design and development all happen in-house, so one team owns your project from the first workshop to launch day.",
    primaryCta: { label: "Start a project", href: "#contact" },
    secondaryCta: { label: "See recent work", href: "#work" },
    // Three short facts shown under the headline
    facts: [
      { value: "6 to 10 weeks", label: "for a typical website" },
      { value: "Fixed price", label: "agreed before any work starts" },
      { value: "120+ clients", label: "since 2016" },
    ],
  },

  /* ---------- Client name strip ---------- */
  clients: {
    show: true,
    title: "Some of the companies we've worked with",
    names: ["Northpeak", "Atlas Labs", "Bluefin", "Orbitly", "Kestrel Health", "Mosaic", "Verdant", "Quantia"],
  },

  /* ---------- Services ---------- */
  services: {
    show: true,
    eyebrow: "Services",
    title: "What we do",
    subtitle: "Most clients hire us for two or three of these at once.",
    items: [
      { icon: "target", title: "Brand strategy", text: "Positioning workshops, naming, and a messaging guide your sales team will actually use." },
      { icon: "layers", title: "Product design", text: "User interviews, wireframes and interface design for web and mobile apps." },
      { icon: "code", title: "Web development", text: "WordPress and custom builds. Every site we ship scores 90 or higher on Google Lighthouse." },
      { icon: "chart", title: "Growth marketing", text: "SEO, paid campaigns and analytics setup, with a monthly report written in plain English." },
      { icon: "bolt", title: "Automation", text: "We connect your CRM, forms and email tools so new leads don't sit in an inbox for two days." },
      { icon: "chat", title: "Ongoing support", text: "A monthly retainer for updates, fixes and small features after launch." },
    ],
  },

  /* ---------- About ---------- */
  about: {
    show: true,
    eyebrow: "About",
    title: "A small team, on purpose",
    paragraphs: [
      "We started Sample WordPress Website in 2016 after ten years at large agencies, where clients met senior people at the pitch and junior staff did the work.",
      "Here, the people in your first meeting are the people doing the work. We cap ourselves at eight active projects so that stays true.",
    ],
    points: ["Senior designers and developers on every project", "One weekly call and one shared project board"],
    stats: [
      { value: 10, suffix: "", label: "years in business" },
      { value: 240, suffix: "+", label: "projects shipped" },
      { value: 98, suffix: "%", label: "of clients hire us again" },
      { value: 24, suffix: "", label: "people on the team" },
    ],
  },

  /* ---------- Process ---------- */
  process: {
    show: true,
    eyebrow: "Process",
    title: "How a project runs",
    steps: [
      { title: "Discover", text: "A half-day workshop with your team. We leave with goals, audience, and a written list of what's out of scope." },
      { title: "Plan", text: "You get a scope document, a timeline and a fixed price. Nothing starts until you sign off." },
      { title: "Design and build", text: "Two-week sprints. You can see work in progress on a staging site at any time." },
      { title: "Launch", text: "We launch, set up analytics, and check in at 30 and 90 days to see what's working." },
    ],
  },

  /* ---------- Case studies ---------- */
  work: {
    show: true,
    eyebrow: "Work",
    title: "Recent projects",
    items: [
      { client: "Atlas Labs", category: "Brand and website", title: "Repositioning a SaaS startup for enterprise buyers", metric: "3x", metricLabel: "demo requests in one quarter", image: "" },
      { client: "Verdant", category: "E-commerce", title: "A faster store for a home goods brand", metric: "1.2s", metricLabel: "average page load, down from 4.8s", image: "" },
      { client: "Kestrel Health", category: "Product design", title: "Redesigning a patient app used by 80,000 people", metric: "-52%", metricLabel: "support tickets after launch", image: "" },
    ],
  },

  /* ---------- Testimonials ---------- */
  testimonials: {
    show: true,
    eyebrow: "Clients",
    title: "What clients say",
    items: [
      { quote: "They told us our homepage was trying to say six things at once. The new one says one thing, and demo requests tripled in the first quarter.", name: "Sarah Lim", role: "CEO, Atlas Labs" },
      { quote: "We launched on the date they gave us in the first proposal. I've hired a lot of agencies and that almost never happens.", name: "Marco Reyes", role: "Head of Marketing, Verdant" },
      { quote: "Most of our patients are over 60. The Sample WordPress Website team tested every screen with them before building anything, and our support tickets dropped by half.", name: "Priya Nair", role: "Product Lead, Kestrel Health" },
    ],
  },

  /* ---------- Pricing ---------- */
  pricing: {
    show: true,
    eyebrow: "Pricing",
    title: "Monthly plans",
    subtitle: "For ongoing work. Need a one-off project instead? We'll quote it after a short call.",
    currency: "$",
    monthlyLabel: "Billed monthly",
    yearlyLabel: "Billed yearly",
    yearlyNote: "-20%",
    plans: [
      { name: "Starter", monthly: 1490, yearly: 1190, description: "One project at a time. Good for small teams with a single site.", features: ["1 active project", "Website updates and fixes", "Email support, 1 business day reply", "Monthly report"], cta: "Choose Starter", featured: false },
      { name: "Growth", monthly: 3490, yearly: 2790, description: "Design, development and marketing running in parallel.", features: ["3 active projects", "Design and development", "SEO and campaign management", "Weekly call"], cta: "Choose Growth", featured: true, badge: "Most clients pick this" },
      { name: "Enterprise", monthly: null, yearly: null, priceText: "Custom", description: "A dedicated team for larger companies.", features: ["Unlimited projects", "Dedicated designers and developers", "Integrations with your internal tools", "Security review and SLA"], cta: "Talk to us", featured: false },
    ],
    perLabel: "/month",
  },

  /* ---------- FAQ ---------- */
  faq: {
    show: true,
    eyebrow: "FAQ",
    title: "Common questions",
    items: [
      { q: "How long does a website project take?", a: "Six to ten weeks for most sites. Brand and app projects vary, and you'll have a written timeline before we start." },
      { q: "Do you work with companies in other countries?", a: "Yes. About a third of our clients are outside the US. We schedule calls in your time zone." },
      { q: "What do you need from us to get started?", a: "A 30-minute call about your goals. We send a proposal with scope, price and timeline within three business days." },
      { q: "Can we edit the website ourselves after launch?", a: "Yes. We build on WordPress or a CMS you choose, and we run a one-hour training session for your team." },
      { q: "How does payment work?", a: "Projects are split into milestones, usually three. Monthly plans can be cancelled with 30 days' notice." },
    ],
  },

  /* ---------- Call to action banner ---------- */
  cta: {
    show: true,
    title: "Have a project in mind?",
    text: "Tell us what you're working on. We reply within one business day.",
    button: { label: "Book a 30-minute call", href: "#contact" },
  },

  /* ---------- Contact ---------- */
  contact: {
    show: true,
    eyebrow: "Contact",
    title: "Get in touch",
    text: "Use the form or email us directly. A person on the team reads every message.",
    email: "hello@example.com",
    phone: "+1 (555) 010-2030",
    address: "123 Market Street, Suite 400, San Francisco, CA",
    hours: "Mon to Fri, 9am to 6pm PT",
    // Where form submissions go. Leave "" to show a demo success message.
    // Works with services like Formspree (https://formspree.io): paste your form URL here.
    formAction: "",
    services: ["Brand strategy", "Product design", "Web development", "Growth marketing", "Something else"],
    successMessage: "Thanks, your message is on its way. We'll reply within one business day.",
  },

  /* ---------- Footer ---------- */
  footer: {
    about: "A design and development studio in San Francisco, working with B2B companies since 2016.",
    columns: [
      { title: "Company", links: [{ label: "About", href: "#about" }, { label: "Work", href: "#work" }, { label: "Pricing", href: "#pricing" }] },
      { title: "Services", links: [{ label: "Brand strategy", href: "#services" }, { label: "Product design", href: "#services" }, { label: "Web development", href: "#services" }] },
      { title: "Support", links: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }, { label: "Privacy policy", href: "#" }] },
    ],
    social: [
      { label: "LinkedIn", href: "https://www.linkedin.com/" },
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "Facebook", href: "https://www.facebook.com/" },
      { label: "X", href: "https://x.com/" },
    ],
    copyright: "All rights reserved.",
  },
};
