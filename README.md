# Tanish Singh — Backend Engineer Portfolio

Personal portfolio website built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Features

- Curated project showcase with category filters, interactive modals, and live GitHub repository explorer (with verified static fallback).
- Interactive architecture flow explorer for OrderMitra, HospIntel, and HireHub.
- Engineering principles, categorized tech stack, achievements with lightbox view, and downloadable resume.
- Dark-mode-first interface with responsive layout and smooth scroll reveals.
- Contact section with one-click email copy and pre-filled message composer.

## Local Development

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Build & Typecheck

```bash
npm run lint
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Deployment

This is a static Vite SPA and can be deployed directly with zero environment variables required:

- **Vercel:** Import the repository, keep the default Vite preset (`npm run build`, output directory `dist`), and deploy.
- **Netlify:** Connect the repository with build command `npm run build` and publish directory `dist`.
- **Cloudflare Pages:** Use framework preset `Vite` (`npm run build`, output directory `dist`).
