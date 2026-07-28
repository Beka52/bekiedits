# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A portfolio and contact site for Beki Edits, a freelance video editor, photo editor, and cinematographer. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── content
│   ├── education
│   │   ├── camera-workshop.md      # Training entry
│   │   └── software-training.md   # Training entry
│   ├── jobs
│   │   ├── adama-productions.md   # Work experience entry
│   │   └── freelance.md           # Work experience entry
│   └── projects
│       └── *.md                   # Portfolio pieces (role: Video Editing | Photo Editing | Cinematography)
├── public
│   ├── contact.html   # Static form skeleton so Netlify's build bot detects the contact form
│   ├── favicon.ico
│   └── headshot-on-white.jpg
├── src
│   ├── components/ui   # Radix-based UI primitives (Card, Badge, Separator, HoverCard, Checkbox)
│   ├── lib/utils.ts     # cn() class-merge helper
│   ├── routes
│   │   ├── __root.tsx   # Root layout: nav, footer, fonts, meta
│   │   ├── index.tsx    # Home: hero, services, featured work, contact strip
│   │   ├── projects.tsx # Portfolio grid with role filter
│   │   ├── resume.tsx   # Experience & training timeline
│   │   └── contact.tsx  # Contact details + Netlify form
│   ├── router.tsx
│   └── styles.css       # Tailwind + theme tokens (oklch) + fonts
├── content-collections.ts  # Zod schemas for jobs, education, projects
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:
- `__root.tsx` — root layout wrapping all pages (nav, footer)
- `index.tsx` — `/`
- `projects.tsx` — `/projects` (labeled "Portfolio" in nav)
- `resume.tsx` — `/resume` (labeled "Experience" in nav)
- `contact.tsx` — `/contact`

### Content Collections

Markdown files under `content/` are typed via Zod schemas in `content-collections.ts` and exposed as `allJobs`, `allEducations`, `allProjects` from the virtual `content-collections` module. Add a new portfolio piece by dropping a new `.md` file into `content/projects/` with frontmatter matching the `projects` schema (title, description, role, client, year, tags, content).

### Contact Form

The contact form uses Netlify Forms. Because it's rendered client-side by React, `public/contact.html` holds a hidden static copy of the same form fields so Netlify's build-time bot can detect and register it. Submissions go through an AJAX POST from `src/routes/contact.tsx` to `/contact.html`.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs, education, and projects frontmatter |
| `styles.css` | Tailwind imports, theme tokens (oklch colors), and font imports |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Conventions

### Design
- Dark, cinematic theme: near-black background, warm amber accent (`--primary`).
- Display headings use "Bebas Neue"; body text uses "Manrope" (imported in `styles.css`).
- A subtle fixed grain overlay is applied via the `.grain` class on `<body>`.

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- `cn()` helper for conditional class merging
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation
