# DJS Helios — Official Website

[![Live Site](https://img.shields.io/badge/Live-www.djshelios.com-FFA052?style=flat-square&logo=vercel&logoColor=black)](https://www.djshelios.com)
[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square&logo=next.js)](https://nextjs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

Official website for **DJS Helios**, the student-run Solar Electric Vehicle (SEV) committee of **Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai**.

Live at **[www.djshelios.com](https://www.djshelios.com)**

---

## Features

- **Multi-page showcase:** Dedicated routes for our vehicles, engineering subsystems, legacy & achievements, photo gallery, team, partners, and contact.
- **High-contrast solar theme:** Dark UI (`#000000` / `#080808`) accented with Solar Gold (`#F2B84B`) and Warm Orange (`#FFA052`), built with `Chakra Petch` and `Outfit` typography.
- **Smooth motion & accessibility:** Scroll-linked reveals, marquee sections, chamfered buttons, and `prefers-reduced-motion` support via Framer Motion.
- **Direct inquiry pipeline:** Contact form connected to `/api/inquiry` (powered by Resend) alongside one-click Gmail compose, clipboard copy, and embedded Google Maps for our workshop and college addresses.
- **SEO & discoverability:** Auto-generated `sitemap.xml`, `robots.txt`, and OpenGraph metadata targeting `https://www.djshelios.com`.

---

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Email / Inquiries:** Resend API (`/api/inquiry`)
- **Deployment & Hosting:** Vercel (auto-deployed from `main`)

---

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Hero, overview, and highlights |
| `/cars` | Solar electric vehicle editions & specs |
| `/subsystems` | Engineering subsystems breakdown |
| `/legacy-achievements` | Competition history, milestones & awards |
| `/gallery` | Workshop, build & competition photography |
| `/team` | Current members & department leads |
| `/partners` | Sponsors & corporate collaborators |
| `/contact` | Workshop/college locations, socials & inquiry form |

---

## Local Development

1. **Clone the repository**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/djs-helios-website.git
   cd djs-helios-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SITE_URL=[https://www.djshelios.com](https://www.djshelios.com)
   RESEND_API_KEY=your_resend_api_key_here
   ```

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment

This project is connected to **Vercel**. Every push to the `main` branch automatically triggers a production build and deploys to **`www.djshelios.com`** (with `djshelios.com` redirecting to `www`).

- **Pre-push check:**
  ```bash
  npm run lint && npm run build
  ```
- **Adding a new page:** Add its route to `src/app/sitemap.ts` so search engines pick it up on the next crawl.

---

## Workshop & Contact

- **Workshop:** Shree Auto Care Pvt. Ltd., Plot No 6, Vir Sanghvi Marg, Udyog Nagar, Goregaon West, Mumbai 400104
- **College:** Dwarkadas J. Sanghvi College of Engineering, Vile Parle West, Mumbai
- **Socials:** [LinkedIn](https://www.linkedin.com/company/djs-helios/posts/?feedView=all) · [Instagram](https://www.instagram.com/djs_helios/) · [Facebook](https://www.facebook.com/DJSHelios/) · [X](https://x.com/djs_helios)

---

Built by **Paras Bhambhani (DJS Helios Junior Member)**.