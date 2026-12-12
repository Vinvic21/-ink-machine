# Ink Machine Tattoo & Piercing website

React 18 + Vite 5, plain CSS (claymorphism), no routing and no extra UI libraries.
Single page with anchor navigation, so it loads directly on any static host.

## Run locally
```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Deploy (Vercel or Cloudflare Pages)
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none
- No redirects or rewrites are needed (there is no client-side routing).

## After deployment
1. Open the live HTTPS URL and check the page, every nav link, the tel: link and the images.
2. Add the canonical tag to `index.html`: `<link rel="canonical" href="https://YOUR-DOMAIN/" />`
   and, optionally, `"url": "https://YOUR-DOMAIN/"` in the JSON-LD. Add `og:url` too.
3. Optional `public/sitemap.xml` (one URL, the homepage) and a `Sitemap:` line in `robots.txt`.
4. Add the site in Google Search Console and verify ownership (DNS record or HTML tag).
5. In the Google Business Profile, add the URL under Website. Google decides on approval.

## Business details to verify with the owner
- Authorisation to publish this as the official website and to use all photos (client tattoos, interior, exterior).
- The exterior photo (hero background) looks like a processed street-level shot. Confirm the shop owns or may use it, or replace it with the owner's own photo.
- Hours (Tue-Fri 12-7:30 pm, Sat 12-6:30 pm, closed Sun/Mon) are from the Maps listing; holidays may differ.
- No website, social links or email were supplied, so none are shown and there is no contact form.
- Artist names appear only in customer reviews, so they are not used.
- Photos left out on purpose: a Google Street View screenshot (Google watermark), the interior mural (film imagery and nudity), a photo of a tablet drawing, and a low-quality photo of a small forearm tattoo.
- Photos are low resolution; replace with originals in `public/images/` for sharper results.

## Edit content
All business facts, services and gallery items live in `src/data/businessInfo.js`.
The JSON-LD in `index.html` must be kept in step with that file by hand.
