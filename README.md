# Beki Edits

A portfolio and contact site for Beki Edits — freelance video editor, photo editor, and cinematographer.

The site presents a hero introduction, a filterable portfolio grid (video editing, photo editing, cinematography), an experience/training timeline, and a contact page with direct phone, email, and Telegram links plus a working contact form.

## Tech Stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router)
- Vite 7
- Tailwind CSS 4
- Content Collections for type-safe markdown (work history, training, portfolio pieces)
- Netlify Forms for the contact form
- Deployed on Netlify

## Running Locally

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000` by default.

## Editing Content

- Portfolio pieces live in `content/projects/*.md`
- Work experience lives in `content/jobs/*.md`
- Training/education lives in `content/education/*.md`

Each file's frontmatter is validated against the schemas in `content-collections.ts`.

## Building

```bash
npm run build
```
