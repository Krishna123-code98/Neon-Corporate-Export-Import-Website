# NEON Global Trade — Premium UI/UX Edition

A responsive React homepage for an international export/import business, built with React 18, Vite, HTML and CSS. This edition preserves all 17 mandatory assignment sections in their required sequence and upgrades the interface with a refined corporate design system and practical interactions.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## All 17 mandatory homepage sections
1. Corporate Header & Navigation
2. Global Trade Hero Section (trade enquiry panel and transport modes)
3. Our Comprehensive Services
4. Explore Our Global Product Portfolio
5. Procurement Solutions
6. Why Choose Our Procurement Network?
7. Documentation & Compliance
8. Customs & Trade Compliance
9. Quality Assurance
10. End-to-End Logistics Supply Chain Operations
11. How Global Trade Works
12. Warehousing & Distribution
13. Global Buyers & Suppliers
14. Why Businesses Choose NEON
15. Trusted by Businesses Worldwide (trust statement and FAQ; no invented testimonials)
16. Global Business Enquiry & Call to Action
17. Corporate Footer

## Premium UI/UX improvements
- Refined navy, warm-neutral and copper visual system with consistent spacing, typography and card treatments.
- More polished hero and enquiry panel, section hierarchy, product tiles, service cards and contact form.
- Responsive desktop, tablet and mobile layouts.
- Sticky navigation with active-section state, mobile menu keyboard dismissal and scroll progress.
- Product catalogue search and category filters.
- Product and service selections prefill the enquiry form with useful context.
- FAQ accordion, back-to-top control, skip link, visible focus states and reduced-motion support.
- SEO description and Open Graph metadata.

## Before publishing
- Replace `hello@neonglobaltrade.com` with the verified company email in `src/main.jsx`.
- Replace generic LinkedIn, Instagram and Facebook links with verified company profiles.
- The enquiry form opens the visitor's email application with a prefilled draft. It does not submit to a server; connect a backend/API to store or deliver enquiries automatically.
- Product and hero photography is loaded from Unsplash and requires an internet connection.
- Add certifications, client testimonials, shipment statistics, offices, routes or other company claims only after they are verified.

## Technology
React 18, Vite 6, CSS3 and lucide-react. No additional runtime dependencies were added for this edition.
