# EK Legal

A modern, professional website for a solo-practice law firm, built with
Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- Fresh, minimal design — white background, dark charcoal type, deep green
  accent — deliberately steering away from the classic navy/gold/serif
  "law firm" look
- Home, About ("Η Δικηγόρος & Ομάδα"), Services, and Contact pages, all in
  Greek
- Practice-area content and firm details centralized in `src/lib/site.ts`
- Contact form that composes a pre-filled `mailto:` message (no backend
  required)
- Logo extracted from the provided PDF as a cropped, transparent PNG plus a
  generated favicon

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All firm-specific copy (name, contact details, practice areas, process
steps) lives in `src/lib/site.ts` — update the placeholder lawyer name,
bar registration number, address, phone, and email there before going
live. The founder/team photo blocks on the Home and About pages are
placeholder monogram tiles; swap in a real portrait when available.

## Project structure

```
src/
  app/            routes (home, about, services, contact)
  components/     Header, Footer, ContactForm, line-icon set
  lib/site.ts     firm name, contact info, practice areas, process steps
public/logo.png   cropped logo extracted from the source PDF
```

## Deploying

Deploys cleanly to [Vercel](https://vercel.com/new) or any Next.js host.
