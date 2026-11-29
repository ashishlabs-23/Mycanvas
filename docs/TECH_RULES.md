# Tech Rules and Stack Definition

**Product:** Ashish N Portfolio  
**Version:** 1.0  
**Status:** Selected baseline for implementation

## 1. Technical approach

Build a static, client-rendered portfolio. The site is primarily editorial content, project cards, a personal timeline and external contact links. It does not currently need a backend, database, authentication, CMS, AI chatbot or server-side API.

## 2. Selected stack

| Area | Selected technology | Rule |
|---|---|---|
| UI framework | React | Component-based page sections and reusable UI. |
| Language | TypeScript | Use strict typing for project, milestone and skill data. |
| Build tool | Vite | Use the React + TypeScript starter template. |
| Styling | Custom CSS with CSS variables and CSS Modules where useful | Do not add Tailwind for the first version; maintain a deliberate design system and avoid class-heavy markup. |
| Animation | Motion for React (`motion` package) plus CSS transitions | Use only for scroll progress/reveals and useful micro-interactions. CSS handles simple effects. |
| Icons | Lucide React or inline SVG | Use a small icon set; no emoji as functional UI icons. |
| Content data | Local TypeScript/JSON modules | No CMS or database. Keep editable content separate from layout components. |
| Package manager | npm | Use package-lock.json and reproducible installs. |
| Hosting | Vercel (static deployment) | Deploy after local build and owner review. A static host is sufficient. |
| Contact | `mailto:` link | No backend contact form in v1. |
| Version control | Git + GitHub | Initialize before feature implementation and commit in small steps. |
| Code review | CodeRabbit on GitHub pull requests | Add after the first working version is pushed and PR workflow exists. |

### Rationale and official references

- Vite documents a React + TypeScript starter workflow and the current Node.js compatibility requirements: https://vite.dev/guide/ . At setup time, install a supported Node.js LTS release matching the live Vite requirement; do not hard-code an outdated version from this document.
- React documents TypeScript usage: https://react.dev/learn/typescript .
- Motion's official React documentation shows installation with `npm install motion` and imports from `motion/react`: https://motion.dev/docs/react .

Do not pin exact package versions in the planning document. Use compatible stable versions at implementation kickoff and commit the generated lockfile.

## 3. Project structure

Use a structure similar to:

```text
ashish-portfolio/
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── navigation/
│   │   ├── hero/
│   │   ├── journey/
│   │   ├── projects/
│   │   ├── skills/
│   │   └── contact/
│   ├── data/
│   │   ├── journey.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   └── main.tsx
├── docs/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Adjust filenames if needed, but keep data, components and styles understandable and avoid a single oversized component.

## 4. Engineering rules

- Use semantic HTML and accessible React components.
- Keep section content in typed data files where practical.
- Use small, cohesive components; do not over-engineer simple sections.
- Use CSS variables for colour, typography, spacing, radius and motion tokens.
- Use responsive layouts with mobile-first breakpoints.
- Respect reduced-motion preferences and ensure content works without animation.
- Avoid unnecessary dependencies, backend services and third-party trackers.
- Optimize images; use WebP/AVIF when practical and provide dimensions/alt text.
- Use external fonts sparingly and define fallbacks.
- Never put credentials, tokens, personal certificate IDs or private data in the repository.
- Do not add a contact form that appears functional but does not send messages.
- Do not introduce fake loading states, fake analytics, fake user metrics or fake project status.

## 5. Content integrity rules

- SplitSpace may be labelled completed based on owner confirmation; still check its public demo before saying a particular feature works.
- BTCognitive is ongoing research only; no profitability, accuracy or trading claims without verified evidence.
- Excerpt: only clip generation is owner-confirmed working; other features are on hold.
- Foresight is an experimental learning project.
- SIH current-cycle outcome is pending; do not claim selection or an award.
- Project contributions and solo/team status are not confirmed; do not invent individual ownership.
- Exact Samsung/NPTEL course titles and certificates will be added later.

## 6. Git workflow

1. Initialize Git before starting implementation.
2. Add `.gitignore` and README before the first commit.
3. Make small commits with clear messages, e.g. `feat: add responsive hero section`.
4. Use a feature branch for a substantial change; merge only after local checks.
5. Keep environment secrets out of version control.
6. Confirm the GitHub repository name and public/private visibility before publishing. Proposed working name: `ashish-portfolio`.

## 7. GitHub and CodeRabbit workflow

1. Build and test the site locally.
2. Push the working project to GitHub.
3. Open a pull request for a meaningful feature or review branch.
4. Install/configure CodeRabbit for the repository.
5. Review its comments; verify findings rather than accepting every suggestion blindly.
6. Fix confirmed bugs, accessibility issues, security problems and maintainability concerns.
7. Record accepted exceptions and merge after checks pass.

## 8. Quality gates

Before release:

- `npm run build` completes successfully.
- Lint/type checks pass if configured.
- No console errors on primary navigation or section interactions.
- Test mobile, tablet and desktop sizes.
- Test keyboard navigation and visible focus.
- Test reduced-motion mode.
- Test GitHub, LinkedIn, project/demo and email links.
- Check page title, description, favicon and social preview.
- Optimize images and check loading behaviour.
- Review dependency and security warnings.
- Verify the deployed URL after publishing.
