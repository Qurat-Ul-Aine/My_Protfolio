# Qurat Ul Ain — Developer Portfolio

A responsive personal portfolio for **Qurat Ul Ain**, Full Stack Developer. The site showcases her full-stack projects, technical skills, experience, certifications, and contact options.

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide icons and native interaction APIs
- `jspdf` for downloadable resume generation

## Local development

### Prerequisites

- Node.js 20 or newer
- npm, pnpm, yarn, or Bun

### Install and run

```bash
npm install
npm run dev
```

The development server runs on port `3000`.

### Quality and production checks

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` creates the production output in `dist/` and prerenders the static HTML.

## Configuration

The portfolio can use an optional public Formspree endpoint for contact submissions:

```env
VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

Copy `.env.example` to `.env.local` for local configuration. Never add private credentials to Vite environment variables; values prefixed with `VITE_` are visible in the browser. When no endpoint is configured, the contact form safely opens a pre-filled email draft.

## Content

Portfolio content is maintained in:

- `src/data/portfolio.ts`
- `src/data/projects.ts`
- `src/data/lumoraCaseStudy.ts`

The interactive hero avatar and its assets live in `src/components/HeroAvatar.tsx` and `src/assets/avatar/`.

## Deployment

Build the project and publish the `dist/` directory to any static hosting provider:

```bash
npm run build
```

Before deployment, set the final public domain in page metadata and add that domain to a sitemap or search configuration if required. Do not commit `.env` or `.env.local` files.

## Repository status

This project is prepared for a public repository. Git remotes, commits, publication, and deployment are intentionally left for the repository owner.
