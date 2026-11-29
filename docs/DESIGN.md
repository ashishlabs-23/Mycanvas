# Design Document

**Product:** Ashish N Portfolio  
**Version:** 1.0  
**Status:** Design baseline finalized for first implementation

## 1. Creative direction

**Mood:** Dark, premium and cinematic.  
**Narrative idea:** **“Curiosity that keeps moving forward.”**

The visual experience should feel like a carefully art-directed personal story: confident typography, deep graphite surfaces, editorial spacing, real project visuals and a timeline that gives the story a sense of movement. Avoid generic dashboard UI and overused AI-template effects.

## 2. Visual system

### Colour palette

Use a restrained cinematic palette:

- Main background: `#0B0D10` (near-black graphite).
- Raised surface: `#14181E`.
- Secondary surface: `#1B2028`.
- Primary text: `#F3F0E9` (warm off-white).
- Secondary text: `#A6A8AD`.
- Borders/dividers: `rgba(243, 240, 233, 0.12)`.
- Accent: `#D6A56A` (muted warm amber/champagne).
- Accent hover: a slightly brighter warm amber, used sparingly.

Accent colour is reserved for key actions, active timeline progress, small labels and selected details. Do not apply bright gradients to every card.

### Typography

- Display/headings: **Space Grotesk**, with a system sans-serif fallback.
- Body/UI: **Inter**, with a system sans-serif fallback.
- Use strong type scale contrast, short line lengths and generous line height.
- Load fonts efficiently; use local/system fallback so text remains readable if web fonts fail.

### Layout and imagery

- Desktop: generous margins and a restrained max content width; use asymmetry where it supports the story.
- Mobile: single-column flow, no content requiring horizontal scrolling.
- Use authentic screenshots from SplitSpace, BTCognitive and Excerpt when available.
- Until the owner provides a portrait, use a typographic or abstract visual hero treatment rather than a stock face.
- Avoid stock imagery that implies a personal event or achievement that did not happen.

## 3. Page architecture

### 3.1 Navigation

A compact sticky navigation with anchors: **About · Journey · Work · Skills · Contact**. On mobile, use an accessible compact menu. Keep navigation visually quiet and ensure keyboard operation.

### 3.2 Hero

- Large display: “Ashish N”.
- Positioning line: “Computer Science student exploring ideas and building useful things.”
- Small context: “B.Tech Computer Science · RNS Institute of Technology · Class of 2028”.
- Primary CTA: “Explore my work”.
- Secondary CTA: “Get in touch”.
- Link to GitHub and LinkedIn.
- Portrait is optional and will be integrated after the first build when supplied.

### 3.3 About — The person behind the code

Short narrative explaining that curiosity began at home because Ashish's mother was a computer instructor and a computer was available from childhood. Keep this personal and concise; do not over-romanticize or infer childhood achievements.

### 3.4 Journey — A path still unfolding

Use a vertical timeline with a thin connecting line, milestone nodes and cards. As the visitor scrolls, the line may illuminate progressively. On mobile, use a simple left-side line and stacked cards; avoid horizontal timelines.

Milestones:

1. **The first spark — childhood:** computer at home; mother was a computer instructor; curiosity about computers began.
2. **School years — 2012–2022:** Nisarga Vidyanikethana English Medium School, Kollegal. Mathematics, drawing, cricket and Western/free-style dance were part of school life.
3. **Choosing Computer Science:** childhood interest influenced the choice of B.Tech Computer Science.
4. **Trying, pausing, returning:** early hackathon experiences were challenging; after gaining more coding knowledge, Ashish returned to hackathons in the third year.
5. **Building now — present:** RNS Institute of Technology; third year/fifth semester as reported; SplitSpace, BTCognitive and Excerpt.
6. **The path continues:** an open-ended final node, such as “Still exploring. Still building.” Do not add invented future milestones.

Only school years have confirmed calendar dates. Do not invent B.Tech start dates, hackathon dates or age-based dates.

### 3.5 Selected work

Use large editorial project cards with one clear visual, title, concise problem/solution, honest status, technologies (only where known), and repository/demo links.

- **SplitSpace — Completed:** group expense splitting, inspired by the difficulty of dividing shared costs during trips. GitHub + live application (verify before release).
- **BTCognitive — Ongoing research:** BTC/USD forecasting and research into strategy-based entry, TP and SL. Show a research/experimental label and no profitability claims.
- **Excerpt — In progress:** clip generation is working; remaining features are on hold. Make this status explicit.
- **Foresight — Experimental:** optional smaller card under “Experiments and learning”.
- **SIH108:** omit from project showcase until exact project/repository details are confirmed.

Each project case study can expand to show: context → problem → approach → what works now → what is next → links. Personal contribution should be added only after Ashish confirms it.

### 3.6 Skills

Display clear groups:
- Programming: C, C++, Python, Java — Intermediate (self-reported).
- Web fundamentals: HTML, CSS, JavaScript — Basic (self-reported).

Use typographic tags or compact lists. No percentage bars, star ratings or fabricated proficiency scores.

### 3.7 Education and learning

Show RNS Institute of Technology, B.Tech Computer Science, third year/fifth semester as reported, expected graduation 2028. Leave a reserved credential area for the Samsung AI learning credential and three NPTEL courses; keep it hidden or display “Credentials to be added” only if the owner approves that label.

### 3.8 Beyond code

A compact, personal section for Western/free-style dance, participation in approximately 5–6 competitions, cricket, drawing and mathematics. Certificates or photos can be integrated later. Do not imply competition wins.

### 3.9 Contact

- Email: `manuashi2018@gmail.com`.
- GitHub: `https://github.com/ashishlabs-23`.
- LinkedIn: `https://www.linkedin.com/in/ashish-n-jun2006a/`.

Keep the contact action prominent and test every destination.

## 4. Motion and interaction rules

- Use subtle entrance transitions and section reveals.
- Use the Motion library for React only where it adds clear value: timeline progress, reveal transitions or small interaction feedback.
- Prefer CSS for simple hover/focus transitions.
- Avoid perpetual decorative animation, cursor-follow effects that obstruct reading, and scroll-jacking.
- Use short, consistent durations and ease curves; never animate essential text in a way that makes it hard to read.
- Respect `prefers-reduced-motion`; provide a fully understandable static timeline.
- On touch devices, do not rely on hover to expose content.

## 5. Responsive behaviour

- Mobile-first CSS and fluid type with sensible maximum sizes.
- Project cards become one column on small screens.
- Timeline switches to a compact left-rail layout.
- Navigation becomes a keyboard-accessible menu.
- Avoid fixed viewport-height sections that clip content on mobile.
- Ensure tap targets are comfortably sized.

## 6. Accessibility and quality

- Semantic headings and landmarks.
- Text contrast meeting WCAG AA targets where practical.
- Visible keyboard focus and logical tab order.
- Descriptive link labels and meaningful image alt text.
- Formless contact links for the first version; no fake form submission.
- Reduced-motion support and no essential content hidden behind animation.

## 7. Visual acceptance criteria

The first design pass is acceptable when:

- It reads as a coherent personal brand rather than a generic template.
- The hero explains Ashish's identity clearly within seconds.
- The journey can be followed from childhood to the present and ends openly.
- Project status is visually clear and accurate.
- The dark palette remains readable and accent colour is restrained.
- Mobile experience is intentionally designed, not merely compressed desktop.
- All sections remain usable with motion disabled.
