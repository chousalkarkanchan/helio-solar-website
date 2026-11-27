# Helio Solar Co. — website template

A 5-page, fully responsive, animated website template for a solar installation company:
**Home**, **Services**, **Projects**, **About** and **Get a Quote**.

Plain static site — no build step. Hosted on Vercel; also works on GitHub Pages or any static host.

## Structure

| Path | What it is |
| --- | --- |
| `index.html`, `services.html`, `projects.html`, `about.html`, `quote.html` | Pages with SEO meta tags and schema.org data |
| `js/*.js` | Page content and interactivity (calculator, filters, quote form, animations) |
| `js/vendor/preact.module.js` | Preact 10 (MIT), the only dependency |
| `sitemap.xml`, `robots.txt` | Search-engine files |

## Before going live

1. Replace all sample content: company name, phone, email, address, figures, projects, team.
2. Home page reviews are layout samples — replace them with genuine customer reviews.
3. Replace the grey photo placeholders with real photos (with descriptive alt text).
4. Replace `yourdomain.com` and `[City]` in page heads, `sitemap.xml` and `robots.txt`.
5. Connect the quote form to a real backend or form service.
