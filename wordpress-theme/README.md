# Company Starter (WordPress block theme)

A company website theme for self-hosted WordPress 6.6 or newer. You edit everything with regular WordPress blocks. No page builder, no extra plugins.

## Install

1. In WordPress, go to **Appearance > Themes > Add New Theme > Upload Theme**.
2. Choose `company-starter.zip` and click **Install Now**, then **Activate**.
3. Open the dashboard once. The theme creates a page called **Home** with every section filled in and sets it as the front page. If you already have a static front page, it leaves yours alone.

## Make it yours

| What | Where |
| --- | --- |
| Company name | Settings > General > Site Title |
| Logo | Appearance > Editor > Patterns > Header > click the logo block |
| Brand colors | Appearance > Editor > Styles > Colors > Palette. Change **Brand** and **Accent**. Buttons, links, icons and borders follow. |
| Fonts | Appearance > Editor > Styles > Typography |
| Homepage text | Pages > Home. Click any text and type. |
| Menu links | Appearance > Editor > Patterns > Header > Navigation |
| Footer text and social links | Appearance > Editor > Patterns > Footer |
| Where form messages go | Settings > General > Administration Email Address |

### Sections

The Home page uses 11 sections: hero, client names, services, about with numbers, process, case studies, testimonials, pricing, FAQ, call to action and contact. To add one to any page, click **+**, open **Patterns**, then **Company sections**. To remove one, select the section and press Delete.

The menu links jump to sections by their anchor (`#services`, `#about` and so on). If you add a section, set its anchor under **Block settings > Advanced > HTML anchor** and add a menu link to `#your-anchor`.

### Things that take one extra step

- **Service icons.** Select a service box, open **Advanced > Additional CSS class**, and change `icon-target` to one of: `icon-target`, `icon-layers`, `icon-code`, `icon-chart`, `icon-bolt`, `icon-chat`, `icon-users`, `icon-shield`, `icon-globe`, `icon-heart`.
- **Pricing.** Each plan has two price lines. The first is the monthly price and the second is the yearly price. The editor shows both, and the live site shows one at a time depending on the monthly/yearly switch.
- **Case study images.** Click inside a colored project cover and add an Image block. It fills the cover and replaces the placeholder drawing.
- **Numbers in the About section.** Type any number with an optional symbol, like `240+` or `98%`. It counts up when visitors scroll to it.
- **Contact form choices.** Edit the shortcode block in the contact section. Options go between the quotes, separated by `|`.

### Email delivery

The contact form sends mail with WordPress's built-in `wp_mail()`. Many hosts drop those emails. Install a free SMTP plugin such as **WP Mail SMTP** and connect it to your email provider. The form includes a spam honeypot and allows one message per minute per visitor.

## Files

```
company-starter/
  style.css            theme name and version
  theme.json           colors, fonts, sizes (edited by Appearance > Editor > Styles)
  functions.php        loads assets, creates the Home page on first run
  inc/contact-form.php the [company_contact_form] shortcode and its handler
  patterns/            one file per section
  templates/, parts/   page layouts, header, footer
  assets/css/site.css  section styles
  assets/js/site.js    pricing switch, counting numbers, active menu link, form helpers
```

## Rebuild the zip after editing files

From PowerShell, in the `wordpress-theme` folder:

```powershell
tar -a -c -f company-starter.zip company-starter
```

Use `tar` instead of `Compress-Archive`. Windows PowerShell 5.1's `Compress-Archive` writes backslashes into the zip, and Linux web hosts then unpack the files with the wrong names.
