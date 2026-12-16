# Mehrshad Arsalan — Developer & AI Researcher Portfolio

Live website: **[https://masseinull.github.io](https://masseinull.github.io)**

A responsive, security-hardened static developer portfolio built with React, TypeScript, Vite, and Tailwind CSS in a **Swiss Editorial Research** theme supporting both **Bright (Warm Paper)** and **Dark (Deep Ink)** modes.

## Quick Customization

Every section of the site is driven by clean modular files so you can update content or restyle colors without digging into layout code:

- `client/src/data/profile.ts` — Bio, headline, dossier facts, co-op status, email, social links, optional CV PDF
- `client/src/data/projects.ts` — Top projects, categories, metrics, and GitHub repository links
- `client/src/data/experience.ts` — Industry experience, Teaching Assistantships, Research theses, Education, Coursework, Skills
- `client/src/data/hobbies.ts` — Entertainment & Hobbies cards (flip `isPlaceholder: false` as you fill in your picks)
- `client/src/data/navigation.ts` — Header nav items and footer colophon
- `client/src/index.css` — All Bright (`:root`) and Dark (`.dark`) color tokens and fonts

See **[CUSTOMIZATION_GUIDE.md](./CUSTOMIZATION_GUIDE.md)** for full step-by-step instructions on modifying every part of the site.

## Local Development

```bash
pnpm install
pnpm dev
```

## Verification & Production Build

```bash
pnpm check        # TypeScript check
pnpm test         # Automated security & data-integrity tests
pnpm build:static # Production static bundle -> dist/public
```
