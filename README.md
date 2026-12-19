# Socle (DIST ERP) landing page

Marketing site for Socle, the ERP for wholesale and van-sales distribution businesses.
Static HTML, CSS and JavaScript: no build step, no dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8080
```

## Structure

```text
index.html       all page content (French is the source text)
css/style.css    styles, light and dark themes, RTL rules for Arabic
js/i18n.js       English and Arabic translations, keyed by data-i18n
js/main.js       language switch, flow stepper, product tabs, menu, reveal, demo form
assets/          IBM Plex fonts (OFL) and Socle logos from the design system
RESEARCH.md      landing-page research and the design decisions taken from it
```

## Editing

- Text: change the French in `index.html`, then the same `data-i18n` key in `js/i18n.js` for English and Arabic.
- Demo form: requests go to `CONTACT_EMAIL` at the top of `js/main.js`. The form opens the visitor's mail app with the request filled in; there is no server.
- Colours and fonts come from the Socle design system tokens (`docs/design-system/tokens` in the ERP repo).

## Deploy

Any static host works: GitHub Pages (Settings, Pages, deploy from `main`, root), Netlify, Vercel or Render static site.
