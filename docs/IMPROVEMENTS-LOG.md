# UI improvement pass — working log

Repo: /home/ubuntu/ashishfolio (Manus project wdp_996e1038b8a7b855f43b9f34)
Live: https://mycanvas.manus.space · GitHub: ashishlabs-23/Mycanvas (remote `github`) · mirror /home/ubuntu/ashish-portfolio (remote `origin`)
Last published commit before this pass: b4ff759.

## Hero portrait invariant

Keep the hero portrait in the supplied reference treatment even when the source image changes: a centered neutral charcoal/ivory halftone with the complete head and face readable, natural shoulder fade into the background, restrained rest-state brightness, and no gold or colored patch. `HeroPortraitCanvas.tsx` owns this luminance-first grayscale conversion; future portrait assets must not bypass it.

## Bugs found by the functional sweep (Playwright, desktop + mobile)

1. **CRITICAL — mobile menu was dead.** `.header` sets `pointer-events: none`; only `.bar` re-enabled it, so `#mobile-menu` (a child of header) inherited `none`. Every menu link was unclickable by pointer. Fixed with `.overlay { pointer-events: auto; }`.
2. **Skip link did not move focus** — `#main` was not focusable. Fixed with `tabIndex={-1}` on `<main id="main">`.
3. **og:image was a relative path** (`/og-image.jpg`) → blank social cards. Now absolute `https://mycanvas.manus.space/og-image.jpg` + og:url + canonical + twitter card + Person JSON-LD (url fixed to the site, not GitHub).
4. **color-scheme was hard-coded dark** → dark scrollbars/controls in Paper theme. Now `light dark` in index.html and updated at runtime by Appearance.
5. Copy button, settings toggles, beyond accordion, nav anchors, project links — all verified working (no bug).

Corrections to my earlier review (verified in code):
- A "Skip to content" link already existed; a scroll progress bar already existed.
- The education "NOW" marker was already at the correct ~2026.9 position (81.7%).
- Project cards below the index already carry diagram art, tech chips, status and repo/live links.

## Changes made in this pass

- Appearance: new `ThemeChoice` = dark | light | **system**; default stays **dark** (brand), System follows `prefers-color-scheme` live; sets `data-theme`, `data-theme-choice`, theme-color and color-scheme metas.
- Settings: three theme options (Ink / Paper / System); exported `DisplayGroups` reused in the mobile overlay; trigger 44px, options 36px (44px on mobile), close 36px.
- Mobile overlay: Display settings block + Résumé link; social/email rows 44px.
- ScrollText: unlit floor 0.16 → **0.45**.
- Nav: `.header::before` scrim (bg → transparent) so the marquee never collides with the pill; `.navLink` min-height 44px.
- Education: NOW marker positioned from `Date.now()` between Jun 2022 and Jun 2028 instead of a hard-coded 81.7%.
- Résumé: `/public/ashish-n-resume.pdf` generated with Typst (`@preview/basic-resume:0.2.9`, Carlito, A4, accent #a8702f, one page). Source at /tmp/cv/resume/main.typ. Linked from hero actions, contact cards (3-column grid now), footer, mobile overlay. `site.resume` added to data.
- Work index: 4.25rem (3.25rem mobile) thumbnail of each project's own SVG art added to every row; mobile grid re-laid out (num | thumb | name/meta/status).

## Still to do in this pass

- Hero availability chip (e.g. "Open to Summer 2027 internships") linking to contact.
- Adaptive point-cloud density (lower sample width on low-core / low-memory devices, cap DPR 1.5).
- Beyond accordion affordance (+/− and hover lift); nav label size 8–9px → 10px; journey index clickable.
- Verify: typecheck, build, screenshots desktop+mobile both themes, mobile menu click test, tap targets re-measure.
- Commit, push origin (auto-publish), push github, sync mirror (rm -rf src public docs scripts; tar; npm install; build; commit; push).
- Reply with summary + corrected review points.
