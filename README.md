# TechieAnmol — Anmol Sharma's portfolio

A Rails-first full stack developer portfolio featuring professional SaaS and CRM work, independent projects, technical skills, experience, and an existing contact form.

## Features

- Responsive, single-page portfolio with accessible anchor navigation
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
SMPT_SENT_MAIL_TO=your-recipient-email
```

Keep these credentials in local environment variables or your deployment provider's secret settings. Never commit them. The portfolio works without SMTP credentials, but sending a message requires valid settings. The frontend is served from `public/`; the existing Vercel configuration routes requests through `server.js`.

## Contact

[LinkedIn](https://www.linkedin.com/in/anmolsharma2704/) · [GitHub](https://github.com/anmolsharma2704) · [Email](mailto:2704anmolsharma@gmail.com)
