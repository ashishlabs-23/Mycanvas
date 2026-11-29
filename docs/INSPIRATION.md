# Portfolio references and what we borrowed

A short record of the portfolios and guidance reviewed while refining this site, and the decisions that came out of them. Sources are listed so future edits can revisit the reasoning.

## References reviewed

| Source | What it does well | What we took |
| --- | --- | --- |
| [Brittany Chiang](https://brittanychiang.com) (via [Gleam Studio's 2026 roundup](https://www.gleamstudio.design/blog-post/best-portfolio-websites)) | Sticky identity column beside a scrolling career; every entry lists its stack as tags. | A project **index** above the work cards, so the three projects are scannable before the first card. |
| [Emil Kowalski](https://emilkowalski.ski) | A “Today” section that says what he is working on right now. | “Now” is already carried by the hero caption (third year · fifth semester) and the timeline’s present milestone. |
| [Dennis Snellenberg](https://dennissnellenberg.com) | Location and availability in the hero. | Kept out on purpose: the PRD does not confirm a location or availability statement, and we do not invent either. |
| [Abhay Rohit](https://abhayrohit.com) | A visible “pause motion” control — reduced motion done by hand. | A persistent **Pause motion** toggle in the footer, alongside automatic `prefers-reduced-motion` support. |
| [Rauno Freiberg](https://rauno.me), [Josh W. Comeau](https://www.joshwcomeau.com) | The statement is the hero; content is the proof. | The hero remains a single positioning line plus one clear action. |
| [maxibestof.one — portfolio patterns](https://maxibestof.one/websites/portfolio) | “Strong project images, short case-study context, navigation that keeps work easy to find.” | Case-study disclosures on each card and the new work index. |
| NN/g first-impressions research (cited by Gleam Studio) | Judgements form in ~50 ms, so the first screen must carry the meaning. | Name, role, institution and class year all sit above the fold. |

## Guidance that shaped the decisions

- Show three to six projects with clear status rather than a long thumbnail wall — this site shows three featured projects plus one experiment.
- Keep the motion cheap and skippable: no WebGL, no scroll hijacking, and a static fallback whenever motion is reduced or paused.
- Respect reduced motion and never hijack scrolling (WCAG 2.2 SC 2.3.3). Parallax here is pointer-only, disabled on touch and when motion is paused.
- Keep contact one click from anywhere — the nav CTA, hero button and contact panel all reach the same email.

## Hero layout: what the research says

The hero was rebuilt after reviewing how portfolio sites handle a photograph and what belongs above the fold.

- [HeroGrids' split-screen collection](https://herogrids.com/layout/split-screen) and its sibling layouts (centred, left-aligned, full-bleed) describe the split as "a two-column split of copy and visual" that should "lead with a clear value proposition, one primary call to action, and a focused visual". A split-screen was the first attempt: name, one-line positioning, two buttons and social links on the left, the portrait on the right. It was replaced (see the editorial pass below) because it read as a standard template rather than a portfolio with a point of view.
- [Codrops' guide to portfolio hero images](https://tympanus.net/codrops/2022/11/15/how-to-design-the-ideal-hero-image-for-your-online-portfolio/) argues the image should connect to the person, that the creator must decide whether the picture sits in the background or the foreground, and that the hero needs an interaction and a clear next step. The portrait is the foreground subject; the dissolve is the interaction; "Explore my work" is the next step.
- The [Hero Image for Portfolio collection on Awwwards](https://www.awwwards.com/inspiration/hero-image-for-portfolio-creamu-inc-2) shows the same pattern at the high end: one large subject, lots of negative space, type doing the positioning.

What was deliberately left out: an availability badge. Your planning files do not confirm an availability statement, and inventing one would break the content rules.

## The digital portrait

The figure is no longer a static cut-out. It is rendered as a living layer:

1. The photograph was separated from its background (u2net human segmentation), the edge trimmed and feathered, and cropped at the hip. It ships as `portrait-figure.webp`.
2. Behind it sits a gradient light field (warm key light, cool fill), so there is no rectangle to look pasted onto.
3. Thin viewfinder corners, a `FIG. 01` tag and a pulsing `SCROLL — DISSOLVE` label give the portrait a screen-like frame without drawing a box around it.
4. On scroll the figure is sampled into about 5,000 particles, each holding its own colour. They lift off with a stagger, drift upward and outward, and fade — the portrait crumbles into dust. Scrolling back up reassembles it.
5. The pointer repels nearby dust and tilts the scene a few degrees, so the effect is touchable rather than decorative.

Performance and accessibility notes for future edits:

- Particles are composited into one `ImageData` buffer and blitted once per frame. Drawing them with per-particle `fillRect` calls halved the frame rate (33 ms per frame); the buffer version holds 60 fps.
- The loop only runs while the portrait is on screen and the tab is visible.
- With `prefers-reduced-motion` or the footer's Pause motion toggle, the canvas is skipped entirely and the photograph stays static.
- The image keeps its `alt` text and the layout height never changes, so nothing shifts when the dust clears.

### Editorial layout (second pass)

The hero was rebuilt again after a second round of research, because the split layout still read as safe:

- [DiverseKit's hero examples](https://diversekit.com/blog/hero-section-design-examples) describe three patterns worth stealing. Noksh (architecture) puts the image on one half and the title "oversized and aligned to the bottom of the container", with a thin rule between halves. VOWEL treats the hero like a magazine cover: a single full-screen image with a short headline in the lower third. GrowiX runs a massive display headline over a desaturated, darkened image with no paragraph text.
- Their checklist is blunt about what a hero owes a visitor: explain the site in under ten words, keep the CTA above the fold, one primary action, and pass the squint test on contrast.
- [HeroGrids' full-bleed gallery](https://herogrids.com/layout/full-bleed-image) confirms the edge-to-edge image as a recognised layout, with the same rule: one focused visual supporting one message.

The result: the photograph is now full-bleed behind the whole hero, graded dark on the left so type stays readable, with the name set oversized and anchored to the bottom, a thin rule above the meta row, and a cursor spotlight that restores full colour inside a soft circle. Scrolling dissolves the photograph itself into dust.

## Sections after the hero

With the hero settled, the rest of the page had the opposite problem: every section used the same eyebrow, headline, lede and card grid, so the page read as a template repeated seven times. A second round of research looked at how portfolios handle the sections after the fold.

[Framer's Portfolio Rows](https://www.framer.com/marketplace/components/portfolio-rows/) is the pattern most good portfolios now use for work: large titles on thin dividers, where hovering brings up a picture that trails the pointer on a spring, the active title moves and the other rows fade back. Keyboard focus is supported, and touch devices open the image inline. [Hover Blur List](https://www.framer.com/marketplace/components/hover-blur-list/) does the same with the image coming into focus beside the list. Both treat the project list as an editorial contents page rather than a grid of cards.

[Designmodo's developer portfolio guide](https://designmodo.com/dev-portfolio-tips/) makes the simpler point that visitors want three things — the work, the person, and a way to make contact — so a dev portfolio should be direct and clear, with the work linked out rather than decorated.

On skills, the recurring advice is to avoid percentage bars: they are unfalsifiable and most readers distrust them. The site keeps text levels only, so the section became a typographic ledger with big tool names and a quiet level label, plus a slow marquee of the same names as a single moving element.

The section-by-section decisions:

- **Work** — the index is now the interactive part (rows of oversized titles, hairline rules, cursor-following preview of the project's own artwork), followed by squared-off case notes rather than rounded cards.
- **Journey** — a sticky left column carries the section title and a live "03 / 06" counter that advances as the milestones scroll past; the timeline itself is compact and ruled.
- **Skills** — a full-width ledger (No. / Tool / Level) with a sweeping highlight on hover, closed by a marquee band.
- **About** — a magazine spread: sticky grayscale portrait that returns to colour on hover, a large opening statement, two columns of body text, then a five-cell "at a glance" strip.
- **Education** — a 2024–2028 ruler with a "now" marker, so the degree has a position in time instead of being a card.
- **Beyond** — four panels that expand on hover or focus, with the title rotating from vertical to horizontal as the panel opens.
- **Contact** — no card: the email is set large enough to be the call to action, with the social links as ruled rows.

## Journey — scroll-reveal with a drawing rail

The milestones were flat: all seven paragraphs visible at once, nothing tied to the act of scrolling. The reference for the fix is Codrops' *Sticky Grid Scroll* (Manusco): page scroll is mapped to a single progress value, and that value drives discrete visual states rather than one long animation. The same idea from the Codrops scroll-driven animations article — a progress value read once per frame, then fed into CSS transforms.

Applied here:

- One `useScroll` target on the list (offsets `start 70%` → `end 75%`), smoothed with `useSpring`, feeds the counter number, the left progress bar, the rail fill (`scaleY`, origin top) and the current-milestone index.
- Each milestone is its own `whileInView` reveal (`once: false`, `amount: 0.3`, bottom margin `-6%`), so items pop in as they enter and reset when they leave — scroll up and the section replays.
- The reveal is nested: the item arrives as one block (opacity + 72px rise + 0.94 scale, spring), then marker, title, body and tags settle in sequence via `staggerChildren`.
- The marker dot is absolutely placed on the rail, scales up with a spring when it becomes current, and emits one expanding ring; the counter number and chapter label re-key on index change so they re-enter.
- Everything degrades: reduced motion or the pause toggle renders the static state (all content visible, rail at 100%), and the rail is hidden under 900px.

Sources: Codrops, *Sticky Grid Scroll*; Codrops, scroll-driven animations collection; Motion (Framer) docs, `whileInView` + `staggerChildren`.

## Hero — the portrait as a printed plate

Reference: Sarthak Sharma's portfolio hero (centred duotone portrait, oversized serif name crossing the chest, two actions, thin meta rails at the corners). It works because the face is the anchor and the type is allowed to overlap it, which a left-aligned split layout can never do.

How it is built here:

- The supplied photo is a wide full-body shot, so the bust is cropped (head to chest), upscaled with Lanczos + unsharp mask, graded to a warm duotone between the page black and a cream highlight, and vignetted with a hard 24% edge feather so the plate has no visible rectangle.
- A fine halftone screen (3px dot grid, multiply, 42% opacity) sits over it for the printed feel — the same trick hides the upscale.
- The name moved to Instrument Serif at 15.5vw; the photo is centred behind it and the chest sinks into a gradient scrim so the type sits on darkness.
- The scroll dissolve, pointer spotlight and reduced-motion calm state all still apply: the canvas samples the new plate through the same object-fit mapping.

## Hero — the portrait as a point cloud (reference technique)
The 3D bust read as a mannequin and was dropped. The reference hero (sarthak-sharma-portfolio) does not render a mesh at all: its `.scene-backdrop` is a three.js `Points` cloud built from a still portrait. Reading its bundle (`chunks/1ekmt9b23jbw-.js`) gave the exact recipe, which is what `HeroPortrait.tsx` now implements:

- The portrait is drawn into an offscreen 2D canvas at 300 px wide (180 on mobile) and read back with `getImageData`.
- Every pixel above a luminance floor becomes one point: position `((x/w − .5) · w/h, .5 − y/h, .025 · L)`, its RGB as `aColor`, and `(127x + 311y) % 997 / 997` as a per-point seed.
- A `ShaderMaterial` sizes each point by `(1.15 + luminance · 0.9) · dpr`, so bright pixels are fat and shadows are fine grain; the vertex shader adds `sin(uTime · .3 + seed · 40) · .008` of breathing, and a fragment shader discards anything outside a soft circle.
- Scroll (`uProgress`, damped at 3) blends every point toward a scattered target — `(seed − .5) · 2.5` in x, a sine in y, a small z — so the face dissolves into dust as the hero leaves. Colour lerps toward orange on the way out.
- The group turns with `pointer.x` (0.015 rad, damped), the photo stays underneath at 0.18 opacity as an anchor, and the cloud is measured against that anchor's rect so it lands exactly where the image sits at any breakpoint.

Differences from the reference: their photo has a dark studio background, so the supplied outdoor portrait is cropped to head-and-shoulders and cut with a hand-traced silhouette polygon feathered to black, which keeps the background out of the point field.
