# Praveenkumar M — Portfolio

A dark, aurora-lit personal brand site built with React 19, TypeScript, Tailwind CSS, and Framer Motion. Every fact on the site (projects, internship, certifications, education) is pulled straight from the resume — nothing invented.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. To build for production:

```bash
npm run build
npm run preview
```

## Before you publish — fill these in

Everything content-related lives in **`src/data/resume.ts`**, so you only need to edit one file:

- `profile.linkedin` — your real LinkedIn URL
- `profile.github` — your real GitHub profile URL
- `profile.githubUsername` — your GitHub username (powers the live contribution graph and stats in the GitHub section)
- `profile.resumeFile` — a link to your resume PDF (e.g. drop it in `public/` and point here, like `/resume.pdf`)
- `projects[].github` / `projects[].demo` — real repo and live-demo links for each project

The contact form (`src/components/Contact.tsx`) is currently front-end only — wire the `handleSubmit` function to a service like Formspree, EmailJS, or your own API route to actually receive messages.

## Special feature

Press **Ctrl+J** (or **⌘+J** on Mac) anywhere on the site to open the AI terminal. Try commands like `help`, `skills`, `projects`, `resume`, `contact`, `github`, `education`.

## Stack

React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons · Vite
