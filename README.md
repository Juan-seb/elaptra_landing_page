# ELAPTRA landing page (starter kit)

React 19 + Vite 8 + Tailwind CSS 3.4, plain JavaScript. Spanish and English, the brand colors drive the whole theme.

## Run it

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview    # serve dist/ locally
    npm run check      # project rules: copy keys, colors, class names, imports, sizes

Needs Node 20.19+ or 22.12+.

## What is in it

All 12 sections plus the privacy page are built: Header, Hero, Problem, Value, Services, HowItWorks, Pricing
(companies / small business tabs), Security, Team, Faq, Contact (validated form), Footer, and the privacy route
(`#/privacidad`). Spanish is the default, English is one click away (button in the header).

Tested on Linux with Node 22 and headless Chrome: no horizontal overflow from 360 to 1536 px, FAQ, language
switch, privacy route, form validation, mobile menu, and the six color presets. Not yet built on Windows.
Sizes: about 84 KB JS and 4.4 KB CSS (gzip).

Where to edit:

- Text: `src/content/es/*.js` and `src/content/en/*.js` (one file per section; keep both languages in sync).
- Prices: `src/data/prices.js` (integers in COP).
- Colors: only the inputs `brand`, `accent` and `ink` in `src/theme/theme.js`; never write color literals elsewhere.
- Rules are enforced by `npm run check` (run it before every commit).

## Try other brand colors

    http://localhost:5173/?theme=coral
    http://localhost:5173/?brand=123B34&accent=B08D57
    http://localhost:5173/?lab=1        # color pickers and presets

Presets: elaptra, navy (first palette), forest, coral, azure, violet, sun.

## Dark and light

On the first visit the page follows the visitor's device; the button in the header changes it. To force one, set
`DEFAULT_MODE` in `src/theme/theme.js` to `'dark'` or `'light'`. Try either one with `?mode=light` or `?mode=dark`.
In titles, the part between asterisks in `src/content` is the highlighted one.

## Demo section

Texts: `src/content/*/demo.js`. Minutes per case and monthly volumes: `src/data/demoCases.js`. The minutes are example
assumptions; replace them with measured ones when you have them.

## Before publishing

- Contact form: `api/contact.js` (Vercel Function) validates each request and emails it through https://resend.com.
  In Vercel > Settings > Environment Variables set `RESEND_API_KEY` and `CONTACT_TO`, then redeploy.
  Until a domain is verified in Resend, `CONTACT_TO` must be the email of the Resend account. After that, set
  `CONTACT_FROM`, e.g. `Elaptra <web@yourdomain.com>`. Never write the key in the code.
  `npm run dev` does not run the function (the form shows its error); use `npx vercel dev` for that.
- Rate limit: Vercel > Firewall, one rule for the path `/api/contact` (for example 5 requests per 60 s per IP).
- Security headers for Vercel are in vercel.json (public/_headers is only for Cloudflare Pages or Netlify).
- Replace [DOMINIO] and [CORREO] in index.html, public/robots.txt and public/sitemap.xml.
- Confirm the prices in src/data/prices.js (they are hypotheses from the market study).
- Fill the placeholders in square brackets: NIT (footer) and the privacy text in
  src/components/PrivacyPage.jsx ([razón social], [dirección], [fecha]...).
- Team section (src/content/*/team.js) already has both founders' names, roles and bios; add Juan's
  surname there if you want it shown, and keep any employer names out.
  Have a lawyer review the privacy text.
- The logo in src/data/logoPaths.js was traced from an image; replace it with the designer's original vector if available.
