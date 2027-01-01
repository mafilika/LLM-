# LLM Electrical Engineering & Construction Website

Static, responsive HTML/CSS/vanilla JavaScript website prepared from the supplied LLM company profile.

## Project structure
- `index.html` — complete landing page and sections
- `assets/css/styles.css` — responsive visual system and layout
- `assets/js/main.js` — mobile menu, reveal effects, gallery lightbox and WhatsApp enquiry hand-off
- `assets/images/` — page extracts from the supplied company profile
- `assets/favicon.svg`, `robots.txt`, `sitemap.xml`

## Deploy
Upload the contents of this folder to the publishing directory of your static hosting provider (for example Netlify's `public` folder or a GitHub Pages root). No build command or database is required.

## Important configuration before going live
1. Confirm which business telephone number is the preferred WhatsApp destination. Current form and WhatsApp links use `+27 61 036 0332`; alternate profile number `+27 65 325 0467` is also displayed.
2. Confirm whether both listed addresses are current. The profile cover lists 135 Cilliers, Sunnyside, Pretoria 0002, while its contact page identifies 1 Torpa Street, Extension 18, Middelburg 1050 as Head Office. The site intentionally displays both and does not assert one verified map pin.
3. Replace `VIDEO_ID` in `assets/js/main.js` with the approved YouTube video ID. The video frame remains a labelled placeholder until then.
4. Confirm company email addresses and website domain.
5. Verify any claims, project names, reference permissions and accreditation information before publishing. The supplied profile contains a B-BBEE Level 1 statement and other organisation marks; these have not been promoted as current verified badges on the website.
6. Replace illustrative service photography (Unsplash-hosted images) with approved company photographs if available. The portfolio section uses page extracts from the supplied profile and labels them as such.

## Enquiry form
The form validates the required fields and opens WhatsApp with a prefilled message. The visitor must review and press Send in WhatsApp. It does not claim that an enquiry was submitted to a server and does not store leads.

## SEO
The page includes a title, meta description, canonical URL, Open Graph metadata, a `GeneralContractor` JSON-LD block, sitemap and robots file. Check the public URL and business details before launch. LocalBusiness structured data should only be expanded once the primary address and operating area are confirmed.

## Privacy and external assets
Google Fonts and Unsplash image URLs are loaded from third-party services. Replace them with locally hosted, licensed assets if required by your deployment/privacy policy.
