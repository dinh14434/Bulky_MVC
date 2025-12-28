# Do The Vinh – Portfolio Website

Modern, ATS-friendly portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Content is managed via `/content` JSON files for easy editing.

## Tech Stack
- Next.js 14+ (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- next-themes (dark/light mode)
- JSON content structure (`/content`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts
- `npm run dev` – start development server
- `npm run build` – build for production
- `npm run start` – start production server
- `npm run lint` – run Next.js lint checks

## Content Editing
- `content/site.json` – global profile data, impact metrics, skills, social links
- `content/projects.json` – project cards + detail data
- Case study page content lives in `app/case-studies/h2all-fastlink/page.tsx`

## Features
- Dark/light mode toggle with system preference support
- Sticky navigation with active link highlighting
- Smooth scrolling with reduced-motion support
- Per-page metadata, OpenGraph, sitemap, and robots.txt
- ATS-friendly typography and layout
- Contact form with honeypot + basic rate-limit simulation

## Deployment
This project is compatible with Vercel, Azure Static Web Apps, or any Node.js hosting.

```bash
npm run build
npm run start
```

## CV Placeholder
`public/cv.pdf` is a placeholder. Replace it with the real CV before publishing.
