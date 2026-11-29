# Ashish N — Portfolio

A dark, editorial personal portfolio for **Ashish N**, a Computer Science student at RNS Institute of Technology (Class of 2028). The site tells the story from a computer at home in childhood through school in Kollegal to third-year engineering, and presents three current projects with honest, owner-confirmed statuses.

**Design idea:** “Curiosity that keeps moving forward.” Graphite surfaces, warm off-white type, a single champagne accent, and motion used only where it supports the story.

## Stack

| Area | Choice |
| --- | --- |
| UI | React 19 + TypeScript (strict) |
| Build | Vite |
| Styling | Custom CSS with design tokens and CSS Modules — no utility framework |
| Motion | `motion` for React (scroll-linked timeline progress and section reveals) + CSS transitions |
| Icons | Lucide React and small inline SVG marks |
| Fonts | Self-hosted Space Grotesk and Inter (latin subset, variable) |
| Content | Typed local data modules in `src/data/` |
| Contact | `mailto:` link, no backend |

## Getting started

Requires Node.js 20.19+ or 22.12+ (Vite 8) and npm.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

## Project structure

```text
ashish-portfolio/
├── public/
│   ├── favicon.svg, apple-touch-icon.png, og-image.jpg
│   ├── fonts/            # self-hosted woff2 files
│   └── images/           # portrait (webp + jpg)
├── src/
│   ├── components/       # one folder-level module per section
│   ├── data/             # site, journey, projects, skills, beyond
│   ├── hooks/            # active-section tracking
│   ├── styles/           # tokens.css, global.css
│   ├── App.tsx
│   └── main.tsx
├── docs/                 # planning documents (PRD, design, tech rules, references)
└── index.html            # metadata, Open Graph, JSON-LD
```

## Editing content

All copy that changes regularly lives in `src/data/`:

- `site.ts` — name, positioning line, email, GitHub, LinkedIn, navigation.
- `journey.ts` — timeline milestones (marker, title, body, optional tags).
- `projects.ts` — project cards: summary, status, detail sections, tech, links.
- `skills.ts` — skill groups and self-reported levels.
- `beyond.ts` — dance, cricket, drawing and mathematics copy.

Components only render this data, so wording can change without touching layout.

### Content integrity

The site deliberately avoids invented achievements, metrics or credentials:

- **SplitSpace** is labelled *Completed*; the live app is linked from the repository README.
- **BTCognitive** is *Ongoing research*. It has no broker connection and makes no profitability or accuracy claims. One evaluated strategy failed its economic hurdle, and the copy says so.
- **Excerpt** is *In progress*: clip generation works, other features are on hold.
- **Foresight** is an *Experimental* learning project.
- **SIH** is shown only as a submitted project awaiting results — never as a selection or award.
- Skill levels are self-reported; there are no percentages or star ratings.
- Samsung AI programme and NPTEL entries are marked “details to be added” until exact titles and dates are confirmed.

## Design references

The portfolios and articles that shaped the layout — and what was deliberately *not* borrowed — are recorded in [docs/INSPIRATION.md](docs/INSPIRATION.md), together with how the layered 3D portrait is built.

## Deploying

The build is a static site, so any static host works.

**Vercel:** import the repository, framework preset *Vite*, build command `npm run build`, output directory `dist`.

**GitHub Pages:** publish the `dist/` folder. For a project page (`https://<user>.github.io/ashish-portfolio/`), set `base: "/ashish-portfolio/"` in `vite.config.ts` and copy `dist/index.html` to `dist/404.html` for client-side fallback.

After deploying, replace the relative Open Graph image URL in `index.html` with the production domain's absolute URL so social previews resolve everywhere.

## Accessibility and performance

- Semantic landmarks, one `h1`, labelled sections and a skip link.
- Visible keyboard focus, 44px minimum touch targets and a focus-trapped mobile menu that closes on `Escape`.
- `prefers-reduced-motion` is respected: reveals, timeline progress and ambient animation fall back to static states.
- Images are WebP with a JPEG fallback and explicit dimensions; fonts are subset and preloaded.
- No trackers, no third-party scripts, no fake forms or loading states.

## Fonts and credits

Space Grotesk and Inter are distributed under the SIL Open Font License. Portrait photography belongs to Ashish N.
