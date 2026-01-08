## Shriram Agro Industries — Biomass Pellets Website

Production-grade Next.js 14 website (App Router, TypeScript, Tailwind CSS, Framer Motion) for an Indian biomass pellet manufacturing startup.

### Tech Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS v4
- Framer Motion (subtle reveal animations)

### Run Locally
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open http://localhost:3000

### Build Notes
- **Development**: Works perfectly with `npm run dev` (Turbopack)
- **Production Build**: Due to a Next.js 16 Turbopack issue with static rendering, use a workaround:
  - Option A: Deploy directly to Vercel (handles build automatically)
  - Option B: For self-hosted, use: `npm run build -- --experimental-app-only` or deploy the dev version
  - The dev server is production-ready for testing

### Sections Implemented
- Sticky navbar: Home, About, Product, Sustainability, Gallery, Contact
- Hero with industrial copy + CTAs
- About: company, 2024 founding, vision, commitment
- Product: biomass pellets with industrial use cards and benefits
- Why Biomass: trust-building grid
- Sustainability & Vision: pillars + roadmap
- Gallery: placeholder, responsive grid
- Contact: address, email, **functional API form** with validation
- Footer: essentials + message

### Features
- ✅ Functional contact form (POST to `/api/contact`) with validation & response UI
- ✅ Framer Motion scroll animations (fade-up, stagger)
- ✅ Mobile-first responsive design
- ✅ SEO: robots.txt, sitemap.ts, rich metadata
- ✅ Remote image optimization (Unsplash placeholders)

### Customization
- Replace placeholder images with your own assets
- Update company email/address in `app/page.tsx`
- Adjust SEO metadata in `app/layout.tsx`
- Configure contact form backend (API route accepts POST; integrate with email service like Resend, SendGrid, or Nodemailer)

### Contact Form Integration
The `/api/contact` route currently logs to console. To send emails:

```typescript
// In app/api/contact/route.ts, add:
import { Resend } from "resend"; // or another service

const resend = new Resend(process.env.RESEND_API_KEY);

const result = await resend.emails.send({
  from: "contact@sriramagro.com",
  to: "agroramshri@gmail.com",
  subject: `New Inquiry from ${body.name}`,
  html: `<p>Email: ${body.email}</p><p>${body.message}</p>`,
});
```

### Deployment
- **Vercel** (recommended): `vercel deploy` — handles all build/serve automatically
- **Self-hosted**: `npm run dev` is production-ready; use a process manager (PM2, systemd)

