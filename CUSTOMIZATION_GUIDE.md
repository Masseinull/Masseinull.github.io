# Portfolio Modification & GitHub Pages Deployment Guide

Your portfolio is organized so that **every text entry, project, hobby card, and theme color lives in clean, dedicated files**. You never need to hunt through complex UI logic just to update your bio, add a repository, fill in your hobbies, or change the color palette.

---

## 1. Quick File Map

| What you want to modify | File to edit |
| --- | --- |
| Name, headline, bio, co-op status, dossier facts, email, social links, CV download | `client/src/data/profile.ts` |
| Featured & top GitHub projects, filters, metrics, repository URLs | `client/src/data/projects.ts` |
| Work experience, Teaching Assistantships, Research theses, Education, Coursework, Skills | `client/src/data/experience.ts` |
| Entertainment & Hobbies section (cinema, football, books, music, games, custom cards) | `client/src/data/hobbies.ts` |
| Top navigation bar items & footer colophon | `client/src/data/navigation.ts` |
| **Bright (Light) & Dark theme colors** and typography tokens | `client/src/index.css` |
| Page title, SEO meta description, Google Fonts, favicon | `client/index.html` |
| Individual section layouts (if you want structural design changes) | `client/src/components/*.tsx` |
| Section ordering on the page | `client/src/pages/Home.tsx` |
| GitHub Pages automatic deployment workflow (`masseinull.github.io`) | `.github/workflows/deploy-pages.yml` |

---

## 2. How to Edit Each Part of the Website

### A. Profile, Bio, Status & CV Download (`client/src/data/profile.ts`)
Open `client/src/data/profile.ts` and edit any field in the `PROFILE` object:
- **Portrait photo**: Replace `client/public/portrait.webp` with a new square image (or set `portraitUrl: ""` in `profile.ts` to hide it).
- **Hero text**: Update `eyebrow`, `roleTitle`, `headlineLead`, `headlineEmphasis`, and `bio`.
- **Dossier ledger (right-side hero card)**: Add, edit, or reorder objects in `dossier` (`label`, `value`, `detail`).
- **Active status badge**: Toggle `status.active` (`true`/`false`) or update `status.label`.
- **Adding a downloadable CV PDF**: Copy your PDF to `client/public/CV.pdf` and change `cvDownloadUrl: ""` to `cvDownloadUrl: "/CV.pdf"`. A **CV (PDF)** button will appear automatically in the hero.
- **Privacy note**: Your phone number is intentionally left out of the public HTML by default to protect against scrapers. If you want to publish it, add it as an entry in `dossier`.

### B. Top Projects & GitHub Repositories (`client/src/data/projects.ts`)
Every project card is a single object inside the `PROJECTS` array.
- **Add a new project**: Copy any existing object in `PROJECTS`, give it a unique `id` and `index` (e.g., `"P—08"`), set `category` to `"AI & ML"`, `"Research & NLP"`, or `"Systems & OOP"`, and paste the exact `https://github.com/Masseinull/...` URL into `repoUrl`.
- **Change the wide featured lead card**: Move `featured: true` onto whichever project you want highlighted at the top of the Projects section when the `"All"` filter is active.
- **Add a new filter category**: Add its name to both `ProjectCategory` and `PROJECT_CATEGORIES`.

### C. Experience, Research, Education & Skills (`client/src/data/experience.ts`)
This file contains five clean arrays:
- `EXPERIENCES`: Industry internships and Teaching Assistantships (`type: "Industry" | "Teaching"`).
- `RESEARCH`: MSc and BSc theses (supports optional `linkUrl` and `linkLabel` for papers, demos, or repos).
- `EDUCATION`: Degrees, universities, GPA, and honors.
- `COURSEWORK`: Bullet list of graduate and core courses.
- `SKILL_GROUPS`: The 3-column Technical Stack matrix (`Languages`, `Frameworks, Data & Cloud`, `AI, Research & Craft`).

### D. Completing Your Entertainment & Hobbies Section (`client/src/data/hobbies.ts`)
This section was built specifically so you can fill it in at your own pace:
1. Open `client/src/data/hobbies.ts`.
2. Edit any card's `category`, `title`, `description`, and `items` array with your real favorite films, football teams/matches, poetry/books, albums, or games.
3. Change `isPlaceholder: true` to `isPlaceholder: false` on each card you finish. That switches the card from the subtle dashed template border to solid archival styling and removes the `"Template · Ready to personalize"` label. Once all cards have `isPlaceholder: false`, the section header's `"Editable corner"` hint disappears automatically.
4. You can pick `icon` from `"film" | "trophy" | "book" | "music" | "gamepad" | "compass"`, and optionally add `linkUrl` + `linkLabel` (for example, your Letterboxd, Spotify, or Goodreads profile).

### E. Changing Bright & Dark Theme Colors or Fonts (`client/src/index.css`)
All colors are centralized as CSS custom properties at the top of `client/src/index.css`:
- Edit `:root { ... }` to adjust **Bright (Light) mode** (currently Warm Alabaster `#FAF9F6`, Deep Ink `#171717`, Editorial Crimson `#B93827`).
- Edit `.dark { ... }` to adjust **Dark mode** (currently Deep Ink-Slate `#0F1115`, Paper Ink `#F2EFE9`, Signal Vermilion `#E85D4A`).
- To change fonts, update the Google Fonts `<link>` in `client/index.html` and adjust `--font-serif`, `--font-sans`, or `--font-mono` inside `@theme inline` in `client/src/index.css`.

### F. Reordering or Adding Sections (`client/src/pages/Home.tsx`)
`client/src/pages/Home.tsx` simply stacks the section components (`HeroSection`, `ProjectsSection`, `ExperienceSection`, `ResearchEducationSection`, `SkillsSection`, `HobbiesSection`, `FooterSection`). To reorder sections, move their JSX tags in `Home.tsx` and update `NAV_ITEMS` in `client/src/data/navigation.ts` to match.

---

## 3. Running Locally on Your Machine

Make sure you have **Node.js 20+** and **pnpm 10.18** installed (`corepack enable`), then run:

```bash
pnpm install
pnpm dev:static
```

Your local preview opens at `http://localhost:3000`. Run `pnpm check`, `pnpm test`, and `pnpm build:static` before pushing major edits.

---

## 4. Publishing to Your Free Domain: `https://masseinull.github.io`

Because your GitHub username is **`Masseinull`**, GitHub gives you the free user-site domain **`https://masseinull.github.io`** (currently unclaimed).

### Step-by-Step GitHub Pages Setup
1. **Create the repository on GitHub**: Go to [github.com/new](https://github.com/new) and create a **public** repository named **`Masseinull.github.io`** (exact match with your username + `.github.io`). Leave it empty (do not initialize with a README).
2. **Push your portfolio code to that repository**:
   - You can download/clone this project or connect your GitHub account from Manus, then push the repository to `https://github.com/Masseinull/Masseinull.github.io.git` on the `main` branch:
     ```bash
     git remote add github https://github.com/Masseinull/Masseinull.github.io.git
     git push -u github main
     ```
3. **Enable GitHub Pages via GitHub Actions**:
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. **Automatic deployment**:
   - The included workflow (`.github/workflows/deploy-pages.yml`) automatically installs pinned dependencies, runs `pnpm build:static`, and deploys `dist/public` to **`https://masseinull.github.io`** every time you push to `main` (usually live within 1–2 minutes, with automatic free HTTPS!).

*(Optional later: if you ever buy a custom domain like `mehrshadarsalan.com`, you can add it in the same GitHub Pages settings panel or in Manus Dashboard → Settings → Domains.)*

---

## 5. Security & Safety Highlights

Your site is engineered to stay safe without maintenance overhead:
- **Zero backend / database attack surface**: Everything compiles to pure static HTML, CSS, and JS—no server endpoints, user credentials, or databases to compromise.
- **Safe outbound links (`client/src/lib/security.ts` & `SafeExternalLink.tsx`)**: Every link is protocol-checked (`https:`, `http:`, `mailto:`, `#`, or relative `/`) to block accidental `javascript:` or `data:` URLs, and external links always apply `target="_blank" rel="noopener noreferrer"`.
- **No XSS sinks or trackers**: No `dangerouslySetInnerHTML`, no `eval`, and zero third-party ad/tracking scripts.
- **Strict referrer policy & privacy**: `client/index.html` sets `strict-origin-when-cross-origin`, and your personal phone number is excluded from public markup by default.
- **Least-privilege CI/CD**: `.github/workflows/deploy-pages.yml` requests only `contents: read`, `pages: write`, and `id-token: write`.
