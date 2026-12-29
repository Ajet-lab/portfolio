<div align="center">

# De.Exceptional

### Personal portfolio of **Mustapha Olamilekan Ajetunmobi**, Cloud & DevOps Engineer

A fast, accessible, statically generated portfolio built with Next.js, TypeScript, Tailwind CSS and Framer Motion, deployed on Vercel.

[**Live site**](https://mustaf-plum.vercel.app) · [**GitHub**](https://github.com/Ajet-lab) · [**LinkedIn**](https://linkedin.com/in/ajetunmobi-mustapha-85700b309) · [**Resume (PDF)**](https://mustaf-plum.vercel.app/Mustapha_Resume.pdf)

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## Table of contents

1. [Overview](#1-overview)
2. [Features](#2-features)
3. [Tech stack](#3-tech-stack)
4. [Architecture and system design](#4-architecture-and-system-design)
5. [Project structure](#5-project-structure)
6. [Getting started](#6-getting-started)
7. [Environment variables](#7-environment-variables)
8. [Editing the content](#8-editing-the-content)
9. [Design system](#9-design-system)
10. [Accessibility, performance and SEO](#10-accessibility-performance-and-seo)
11. [Deployment](#11-deployment)
12. [Git workflow](#12-git-workflow)
13. [Post-deployment checklist](#13-post-deployment-checklist)
14. [Troubleshooting](#14-troubleshooting)
15. [Roadmap](#15-roadmap)
16. [License and usage](#16-license-and-usage)
17. [Contact](#17-contact)

---

## 1. Overview

This is the source code of my personal portfolio. It presents who I am, what I have built, and how I work as an early-career Cloud & DevOps engineer.

**Goals**

- Give a recruiter or engineering lead a clear picture of my skills and projects within seconds.
- Show real work only: every claim on the site comes from my CV, projects and certificate.
- Be a small, well-engineered project in its own right: typed, componentised, accessible and fast.

**What it is not:** it has no backend, database or API. It is a static site, which keeps it cheap, fast, secure and easy to operate.

---

## 2. Features

| Area | What it does |
|---|---|
| **Hero** | Name, title and call-to-action buttons, a darkened portrait with an orange accent, and a small terminal visual. |
| **About** | Short summary with clickable technology chips. |
| **Experience** | Vertical timeline: IOTBTECH fellowship (completed), Inspitech (ongoing), Women Development Centre. |
| **Skills** | Separates **hands-on** skills from **currently developing** ones. Every chip links to official documentation. |
| **Projects** | CivicSpring (capstone), CampusTopUp (hackathon), the 30-Day Linux Challenge and QRForge, each with role, what was done and live links. |
| **Journey** | A five-step timeline from 2023 to what comes next. |
| **Education** | B.Sc. Software Engineering (OAU), fellowship Certificate of Completion, and additional experience. |
| **Contact** | Email, LinkedIn, GitHub and a resume download. |
| **Navigation** | Sticky header that changes after scrolling. On mobile, an animated menu that smooth-scrolls and closes itself. |
| **Interactions** | Scroll reveals, a cursor-following spotlight on project cards, and a shared hover and press effect on every chip. |
| **Resilience** | Respects `prefers-reduced-motion` and works without JavaScript for the core content. |

---

## 3. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 14** (App Router) | Static prerendering, file-based routing, built-in metadata, SEO and image optimisation. |
| UI library | **React 18** | Component model. |
| Language | **TypeScript 5** | Type-safe content and components. |
| Styling | **Tailwind CSS 3** | Utility-first styling with design tokens in one config file. |
| Motion | **Framer Motion 11** | Declarative, GPU-friendly animations. |
| Icons | **lucide-react** | Small, consistent SVG icons. |
| Fonts | **Hanken Grotesk** and **IBM Plex Mono** via `next/font` | Self-hosted at build time, no layout shift, no external font request. |
| Hosting | **Vercel** | Git-driven deployments, global CDN, preview URLs. |

There is no state-management library, UI kit or CMS. The dependency list is intentionally short.

---

## 4. Architecture and system design

### 4.1 System overview

The site is **fully static**. Everything is rendered once at build time into HTML, CSS and JavaScript, then served from Vercel's global CDN. There is no server code running when a visitor opens the page.

```mermaid
flowchart LR
    V["Visitor<br/>(browser)"] -->|HTTPS request| DNS["DNS<br/>mustaf-plum.vercel.app"]
    DNS --> CDN["Vercel Edge Network / CDN"]

    subgraph Vercel["Vercel hosting"]
        CDN -->|cache hit| STATIC["Prerendered HTML<br/>+ JS and CSS bundles"]
        CDN -->|image request| IMG["Next.js image optimiser<br/>(WebP, resized)"]
        CDN -->|file request| PUB["Static files in /public<br/>resume PDF, certificate PDF, icon"]
    end

    STATIC -->|hydrates| APP["React app in the browser<br/>Framer Motion, scroll reveals"]
    APP -->|outbound links| EXT["External sites<br/>GitHub, LinkedIn, live projects,<br/>official tech docs"]
```

**Key decisions**

| Decision | Reason |
|---|---|
| Static generation, no backend | Nothing on the page changes per visitor, so there is no need for a server. This gives the best speed, lowest cost and smallest attack surface. |
| All content in one typed file (`lib/data.ts`) | Content is separate from layout. Updating a project or a skill never touches component code. |
| Mostly server components, client components only where needed | Only parts that need browser APIs or animation (`Nav`, `Hero`, `Projects`, `Reveal`, `SpotlightCard`) ship interactive JavaScript. |
| PDFs in `/public` | The resume and certificate are served as plain static files with stable URLs. |

### 4.2 Request and render flow

What happens from the moment someone opens the site:

```mermaid
sequenceDiagram
    autonumber
    participant B as Browser
    participant E as Vercel Edge (CDN)
    participant F as Static files
    participant R as React (client)

    B->>E: GET /
    E->>F: Serve prerendered index.html
    F-->>B: HTML + critical CSS (page is readable immediately)
    B->>E: Request JS chunks, WebP portrait, self-hosted fonts
    E-->>B: Cached assets
    B->>R: Hydrate interactive components
    R-->>B: Hero entrance animation, scroll listeners, nav state
    Note over B,R: Scroll reveals, spotlight and chip effects<br/>run only in the browser, no further network calls
```

### 4.3 Component architecture

`app/page.tsx` composes the page from independent sections. Every section reads its content from `lib/data.ts` and builds on a small set of shared UI primitives.

```mermaid
flowchart TD
    LAYOUT["app/layout.tsx<br/>fonts, metadata, html shell"] --> PAGE["app/page.tsx<br/>page composition"]

    PAGE --> NAV["Nav"]
    PAGE --> HERO["Hero"]
    PAGE --> ABOUT["About"]
    PAGE --> EXP["Experience"]
    PAGE --> SKILLS["Skills"]
    PAGE --> PROJ["Projects"]
    PAGE --> JOURNEY["Journey"]
    PAGE --> EDU["Education"]
    PAGE --> CONTACT["Contact"]
    PAGE --> FOOT["Footer"]

    DATA[("lib/data.ts<br/>site, nav, skills, experience,<br/>projects, journey, links")]
    DATA -.-> NAV
    DATA -.-> HERO
    DATA -.-> ABOUT
    DATA -.-> EXP
    DATA -.-> SKILLS
    DATA -.-> PROJ
    DATA -.-> JOURNEY
    DATA -.-> EDU
    DATA -.-> CONTACT
    DATA -.-> FOOT

    subgraph UI["components/ui, shared primitives"]
        SECTION["Section"]
        REVEAL["Reveal<br/>scroll animation"]
        SPOT["SpotlightCard<br/>cursor glow"]
        TECH["TechTag"]
        SKILL["SkillLink / chip<br/>shared hover style"]
    end

    ABOUT --> SECTION
    EXP --> REVEAL
    SKILLS --> SKILL
    PROJ --> SPOT
    PROJ --> TECH
    TECH --> SKILL
```

### 4.4 Content data flow

Content changes follow one path, so the site never gets out of sync:

```mermaid
flowchart LR
    CV["CV and project facts<br/>(source of truth)"] --> DATA["lib/data.ts<br/>typed content"]
    DATA --> COMP["React components"]
    COMP --> BUILD["next build<br/>static HTML"]
    BUILD --> LIVE["Live site"]

    LINKS["links map<br/>tag name to docs URL"] --> TT["TechTag"]
    TT -->|"URL found"| A["Clickable chip<br/>opens in a new tab"]
    TT -->|"no URL"| S["Same-styled static chip"]
    COMP --> TT
```

The `links` map in `lib/data.ts` decides whether a chip is clickable. Add a URL there and every chip with that name becomes a link everywhere on the site.

### 4.5 Build and deployment pipeline (CI/CD)

```mermaid
flowchart LR
    DEV["Developer<br/>local machine"] -->|git push| GH[("GitHub<br/>Ajet-lab/portfolio")]
    GH -->|webhook| VB["Vercel build"]

    subgraph Pipeline["Vercel pipeline"]
        VB --> INST["npm install"]
        INST --> TYPES["Type check and compile<br/>next build"]
        TYPES --> GEN["Static generation<br/>HTML, CSS, JS, images"]
    end

    GEN -->|branch is main| PROD["Production<br/>mustaf-plum.vercel.app"]
    GEN -->|any other branch or PR| PREV["Preview deployment<br/>unique URL"]
    GEN -.->|build fails| FAIL["Deployment blocked<br/>previous version stays live"]
```

A failed build never replaces the live site, because Vercel keeps serving the last successful deployment.

### 4.6 Animation system

Motion exists to communicate hierarchy, not to decorate:

| Effect | Where | Implementation |
|---|---|---|
| Entrance stagger | Hero | Framer Motion `initial` / `animate` with increasing delays |
| Scroll reveal | Every section | `Reveal` component using `whileInView`, `once: true` |
| Line draw | Linux challenge progress line | `scaleX` animation triggered when it scrolls into view |
| Menu expand and collapse | Mobile nav | `AnimatePresence` with height and opacity |
| Cursor spotlight | Project cards | CSS custom properties `--x` and `--y` updated on `mousemove` |
| Chip lift and glow | All chips | Tailwind transitions: translate, scale, border and shadow |

Every motion path checks `useReducedMotion()` or the `motion-reduce:` variants, so visitors who prefer less motion get a calm version.

---

## 5. Project structure

```text
portfolio/
├── app/
│   ├── layout.tsx            # HTML shell, fonts, global metadata (SEO, Open Graph)
│   ├── page.tsx              # Page composition: Nav, sections, Footer
│   ├── globals.css           # Tailwind layers, background grid, focus styles, reduced motion
│   ├── robots.ts             # /robots.txt
│   └── sitemap.ts            # /sitemap.xml
├── components/
│   ├── layout/
│   │   ├── Nav.tsx           # Sticky nav, mobile menu, smooth scroll handler
│   │   └── Footer.tsx
│   ├── hero/
│   │   └── Hero.tsx          # Name, CTAs, portrait, terminal visual
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Journey.tsx
│   │   ├── Education.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Section.tsx       # Section wrapper with heading hierarchy
│       ├── Reveal.tsx        # Scroll-reveal wrapper
│       ├── SpotlightCard.tsx # Card with cursor-following glow
│       ├── SkillLink.tsx     # Link chip and the shared chip style
│       ├── TechTag.tsx       # Picks a link chip or static chip from the links map
│       └── Tag.tsx           # Basic static tag
├── lib/
│   └── data.ts               # All site content: site info, skills, experience, projects, links
├── public/
│   ├── Mustapha_Resume.pdf
│   ├── IOTB_Fellowship_Certificate.pdf
│   ├── mustapha.webp         # Optimised portrait
│   └── icon.svg              # Favicon
├── tailwind.config.ts        # Design tokens: colours and font families
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .env.example              # Documented environment variables
└── package.json
```

---

## 6. Getting started

### Prerequisites

- **Node.js 18.17 or newer** (20 LTS recommended)
- **npm** (bundled with Node)
- **Git**

### Run locally

```bash
# 1. Clone
git clone https://github.com/Ajet-lab/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env.local        # Windows PowerShell: Copy-Item .env.example .env.local

# 4. Start the dev server
npm run dev
```

Open <http://localhost:3000>. The page hot-reloads as you edit files.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload on port 3000 |
| `npm run build` | Type-checks and creates the optimised production build |
| `npm run start` | Serves the production build locally (run `build` first) |
| `npx tsc --noEmit` | TypeScript check only, without building |

### Test the production build before pushing

```bash
npm run build && npm run start
```

If this works on your machine, it will work on Vercel.

---

## 7. Environment variables

| Variable | Required | Example | Used for |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes (in production) | `https://mustaf-plum.vercel.app` | Canonical URL, Open Graph URL, `sitemap.xml` and `robots.txt` |

`.env.example` is committed. `.env.local` is git-ignored and must **never** be committed.

> **Important:** if `NEXT_PUBLIC_SITE_URL` is not set, the site falls back to `https://example.com` for canonical and social-sharing links. Set it in Vercel under **Project → Settings → Environment Variables**, then redeploy. Update it again whenever you attach a custom domain.

Only variables that start with `NEXT_PUBLIC_` are exposed to the browser. This project has no secrets.

---

## 8. Editing the content

Almost every change is a one-file edit in **`lib/data.ts`**. No component changes needed.

| I want to... | Edit this |
|---|---|
| Change my email, GitHub, LinkedIn or location | `site` object |
| Add or remove a nav item | `nav` array (and add the matching section `id`) |
| Add a skill | `skills.handsOn[...]` or `skills.developing`, using `L("Name", "https://docs-url")` |
| Add a job | `experience` array |
| Add a team project | `teamProjects` array |
| Make a tag clickable | Add `"Tag name": "https://url"` to the `links` object |
| Update the timeline | `journey` array |
| Replace the resume | Overwrite `public/Mustapha_Resume.pdf` (keep the filename) |
| Replace the portrait | Overwrite `public/mustapha.webp` (square, about 900 px) |

**Example: adding a skill**

```ts
// lib/data.ts
{ group: "DevOps", items: [
  L("Docker", "https://docs.docker.com/"),
  L("GitHub Actions", "https://docs.github.com/actions"),   // new
] }
```

**Content rules for this repo**

- Only state things that are true and verifiable. No invented metrics, clients or certifications.
- Skills I am still learning stay in **Currently developing**.
- Private repositories are not linked. Projects link to their live site only.

---

## 9. Design system

Tokens live in `tailwind.config.ts`.

| Token | Value | Use |
|---|---|---|
| `ink` | `#14161a` | Page background |
| `panel` | `#1b1e24` | Cards and surfaces |
| `line` | `#2d313a` | Borders and dividers |
| `paper` | `#ece9e2` | Primary text |
| `mute` | `#9a9ca3` | Secondary text |
| `ember` | `#ff7a3d` | Single accent colour |

**Typography:** Hanken Grotesk for text and headings. IBM Plex Mono only for commands, tags and metadata.

**Principles**

- One accent colour, used sparingly.
- Monospace is for technical content, never body copy.
- Consistent interaction: anything small and rectangular lifts, glows and presses the same way.
- The portrait is slightly desaturated and darkened, with an orange tint and vignette, so it belongs to the dark theme.

---

## 10. Accessibility, performance and SEO

### Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a proper heading hierarchy.
- Visible keyboard focus ring on every interactive element.
- Icon-only buttons have `aria-label` and `title`.
- External links open in a new tab with `rel="noopener noreferrer"` and a screen-reader hint.
- Decorative elements are `aria-hidden`. The portrait has descriptive alt text.
- Reduced-motion support for animations and smooth scrolling.

### Performance

- Static prerendering: pages are served as ready-made HTML from a CDN.
- Fonts are self-hosted at build time through `next/font`, with no external font requests.
- The portrait is a compressed WebP served through `next/image`, with the hero image preloaded.
- Small dependency footprint and no client-side data fetching.

### SEO

- Title, description, canonical, Open Graph and Twitter metadata in `app/layout.tsx`.
- Generated `robots.txt` and `sitemap.xml`.
- Favicon at `public/icon.svg`.

---

## 11. Deployment

The site is deployed on **Vercel** from this repository.

### First-time setup

1. Push the repo to GitHub (see [Git workflow](#12-git-workflow)).
2. Go to [vercel.com](https://vercel.com), choose **Add New → Project**, and import `Ajet-lab/portfolio`.
3. Leave the framework preset on **Next.js**. The default build command (`next build`) and output settings are correct.
4. Add the environment variable `NEXT_PUBLIC_SITE_URL` with your production URL.
5. Click **Deploy**.

### Ongoing deployments

| Action | Result |
|---|---|
| Push to `main` | New production deployment |
| Push to any other branch or open a PR | Preview deployment with its own URL |

### Custom domain

1. In Vercel: **Project → Settings → Domains → Add**, and enter your domain.
2. At your DNS provider, add the record Vercel shows:
   - Apex domain (`example.com`): an **A** record to the IP Vercel gives you.
   - Subdomain (`www`): a **CNAME** record to the target Vercel gives you.
3. Wait for DNS to propagate. Vercel issues the HTTPS certificate automatically.
4. Update `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy.

---

## 12. Git workflow

First push:

```bash
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/Ajet-lab/portfolio.git
git push -u origin main
```

Day to day:

```bash
git checkout -b feat/short-description
# make changes
git add .
git commit -m "feat(projects): add new project card"
git push -u origin feat/short-description
# open a pull request, check the Vercel preview, then merge into main
```

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat`, `fix`, `docs`, `style`, `refactor`, `chore`. Keep them lowercase, in the present tense, with no trailing period.

**Windows tip:** you may see `LF will be replaced by CRLF` warnings. They are harmless. To keep line endings consistent, add a `.gitattributes` file containing:

```text
* text=auto
*.pdf binary
*.webp binary
*.png binary
*.jpg binary
```

---

## 13. Post-deployment checklist

- [ ] `NEXT_PUBLIC_SITE_URL` is set to the live URL, and the page source shows it in the canonical and `og:url` tags
- [ ] Nav links scroll to the right sections on desktop **and** mobile, and the mobile menu closes after a tap
- [ ] All project links open the correct live sites
- [ ] GitHub, LinkedIn and email links work
- [ ] Resume and certificate PDFs download and open
- [ ] Favicon appears in the browser tab
- [ ] Layout checked at 320, 375, 768, 1024 and 1440 px
- [ ] Keyboard-only navigation works, and focus is always visible
- [ ] Lighthouse run (Performance, Accessibility, Best Practices, SEO) and results reviewed
- [ ] Link preview checked by sharing the URL on LinkedIn or WhatsApp

---

## 14. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| Social previews or canonical URL show `example.com` | `NEXT_PUBLIC_SITE_URL` is missing. Set it in Vercel and redeploy. |
| `npm run build` fails on fonts | The build needs internet access to fetch Google Fonts once. Check your connection and retry. |
| Port 3000 already in use | Run `npm run dev -- -p 3001`. |
| Changes do not appear on the live site | Confirm the push reached `main` and the Vercel deployment finished. Then hard-refresh the browser. |
| Old resume still downloads | Browsers cache PDFs. Hard-refresh, or open the PDF URL in a private window. |
| `LF will be replaced by CRLF` warnings | Harmless on Windows. See the `.gitattributes` tip above. |

---

## 15. Roadmap

- [ ] Open Graph image for richer link previews
- [ ] Project screenshots on the cards
- [ ] Custom domain
- [ ] Add AWS certification and new projects as they are completed
- [ ] Automated Lighthouse check in CI

---

## 16. License and usage

The source code is shared so others can learn from its structure and techniques.

The **personal content is not licensed for reuse**: name, photograph, CV, certificate, project descriptions and written copy. If you want to base your own portfolio on this code, please replace all personal content with your own and give credit.

---

## 17. Contact

**Mustapha Olamilekan Ajetunmobi** · Cloud & DevOps Engineer · Ile-Ife, Nigeria

- Email: [ajetunmobimustapha123@gmail.com](mailto:ajetunmobimustapha123@gmail.com)
- LinkedIn: [linkedin.com/in/ajetunmobi-mustapha-85700b309](https://linkedin.com/in/ajetunmobi-mustapha-85700b309)
- GitHub: [github.com/Ajet-lab](https://github.com/Ajet-lab)

<div align="center">

*Built with curiosity, Linux, cloud infrastructure, and a lot of debugging.*

</div>
