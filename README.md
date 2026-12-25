# Anmol Sharma — Developer [Portfolio](https://anmol-sharma.vercel.app/)

A Rails-first full stack developer portfolio featuring professional SaaS and CRM work, independent projects, technical skills, experience, and an existing contact form.

## Features

- Responsive portfolio homepage and crawlable project case studies with accessible navigation
- Selected work with professional and independent project filters
- Dark/light theme and optional motion controls, remembered locally
- Animated Ruby code illustration, responsive layout, and reduced-motion support
- Existing Express and Nodemailer contact route, with inline feedback
- SEO and social-preview metadata; no frontend build step or CDN dependency

## Run locally

```sh
npm install
npm start
```

Open http://localhost:3000. Set `PORT` to change the port.

The contact form uses these existing server environment variable names (including their spelling):

```env
SMPT_MAIL=your-sender-email
SMPT_PASSWORD=your-email-app-password
```

Keep these credentials in local environment variables or your deployment provider's secret settings. Never commit them. The portfolio works without SMTP credentials, but sending a message requires valid settings. The contact form delivers to the portfolio's configured recipient. The frontend is served from `public/`; the existing Vercel configuration routes requests through `server.js`.

## SEO and discovery

- The canonical production URL is configured as `https://anmol-sharma.vercel.app/`.
- The homepage exposes server-readable title, description, Open Graph/Twitter Card, and Schema.org WebSite, ProfilePage and Person data.
- `/robots.txt` and `/sitemap.xml` exist at the site root. The sitemap lists the canonical homepage and the two crawlable project case-study URLs. Each case study has a distinct title, description, canonical URL and breadcrumb structured data.
- Vercel previews are marked noindex; `/index.html` redirects to `/`, and the contact success page is noindex.
- If the production domain changes, update the canonical, social image URLs, JSON-LD identifiers, robots.txt and sitemap together. After production deployment, verify ownership in Google Search Console, submit the sitemap and use URL Inspection for the homepage. Search engine indexing and rankings are not guaranteed.

## Contact

[LinkedIn](https://www.linkedin.com/in/anmolsharma2704/) · [GitHub](https://github.com/anmolsharma2704) · [Contact form](https://anmol-sharma.vercel.app/#contact)
