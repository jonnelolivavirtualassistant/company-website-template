# Company website template

Two versions of the same company site. The placeholder company is "Sample WordPress Website".

| Folder | Use it when |
| --- | --- |
| `wordpress-theme/` | The client wants to edit the site in WordPress. Upload `wordpress-theme/company-starter.zip`. Instructions are in `wordpress-theme/README.md`. |
| Plain HTML in this folder | You want a static site (Netlify, Vercel, any web host) with no CMS. |

## Plain HTML version

Open `site.config.js` and edit it. It holds every piece of text, the brand colors, the logo path, contact details and the pricing. Save, then refresh the page. You don't need to touch `index.html`, `styles.css` or `main.js`.

- **Preview locally.** Double-click `index.html`, or run `npx vite` in this folder.
- **Hide a section.** Set `show: false` on it in `site.config.js`.
- **Contact form.** By default it shows a demo success message. To receive real messages, create a free form at formspree.io and paste its URL into `contact.formAction`.
- **Deploy.** Upload the four files (`index.html`, `styles.css`, `main.js`, `site.config.js`) plus any images to your host.
