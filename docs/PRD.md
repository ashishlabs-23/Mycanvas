# Product Requirements Document (PRD)

**Product:** Ashish N — Personal Portfolio Website  
**Version:** 1.0  
**Status:** Planning baseline finalized; ready for implementation kickoff  
**Last updated:** 29 November 2026

## 1. Product overview

Build a distinctive, responsive personal portfolio for **Ashish N**, a Computer Science student at RNS Institute of Technology. The website should introduce Ashish, tell an authentic story from childhood curiosity through school and college, showcase a small set of meaningful software projects, communicate current skills and learning, and make contact straightforward.

The desired visual direction is **dark, premium and cinematic**. Visual polish must support the content rather than obscure it. The result should feel personal and crafted, not like a generic AI-generated template.

## 2. Product goals

1. Help visitors understand who Ashish is within the first screen.
2. Tell a truthful, human story from early exposure to computers to the present stage of engineering study.
3. Showcase selected projects with their problem, purpose, current status and verifiable links.
4. Present skills, education, workshops and learning credentials accurately.
5. Show that Ashish has interests beyond coding, including dance, cricket, drawing and mathematics.
6. Make GitHub, LinkedIn and email easy to access.
7. Deliver a high-quality desktop and mobile experience with accessible, restrained motion.

## 3. Target audience

The portfolio is intended for a broad audience:

- Recruiters and HR professionals looking for internship or entry-level potential.
- Software developers and technical teams evaluating practical work.
- Faculty, mentors and academic contacts.
- Potential collaborators and fellow builders.
- Friends and visitors interested in Ashish's journey.

The site should remain understandable to non-specialists while providing enough technical detail for developers.

## 4. Confirmed profile

### Education and identity

- Display name: **Ashish N**.
- Primary identity: Student.
- Degree: **B.Tech in Computer Science**.
- Institution: **RNS Institute of Technology**.
- Current stage reported by owner: **3rd year, 5th semester**.
- Expected graduation: **2028**.
- Career direction: **Still exploring**; do not assign a fixed specialization or job title.
- Current public email: `manuashi2018@gmail.com`.
- GitHub: https://github.com/ashishlabs-23
- LinkedIn: https://www.linkedin.com/in/ashish-n-jun2006a/
- Personal portrait: owner will provide after the initial website build.

### Origin story and personal interests

- Ashish's mother was a computer instructor.
- A computer was present at home from childhood; this helped spark Ashish's curiosity about computers.
- School: **Nisarga Vidyanikethana English Medium School, Kollegal**, from **2012 to 2022**.
- Mathematics was his favourite school subject.
- He enjoyed drawing.
- He spent much of his free time playing cricket with friends at a nearby ground.
- He attended Western-style / freestyle dance classes through a dedicated academy and participated in approximately 5–6 competitions. He has related certificates; no wins or awards have been confirmed.
- He chose Computer Science because his interest in computers began during childhood.

### College journey and learning

- Ashish attended several hackathons from his early college years, including SIH participation from the first year.
- Some early hackathons were difficult, and he paused participation for a period.
- He resumed attending hackathons in the third year after gaining more coding knowledge.
- He attended workshops related to Git/GitHub and Generative AI.
- SIH: Ashish reports not being selected in the first two years. A project was submitted to the SIH portal in the current cycle and results are pending. Do not claim selection, finalist status, an award or a result.

### Self-reported skills

- **Intermediate:** C, C++, Python and Java.
- **Basic:** HTML, CSS and JavaScript.

Use these as text labels. Do not use arbitrary proficiency percentages, skill bars or claims of expert-level capability.

### Learning credentials

Ashish reports:
- A Samsung-related AI programme/certificate involving model training, Generative AI and machine-learning algorithms.
- Three NPTEL courses.

Exact official programme/course titles, dates and completion status will be added later when Ashish provides them. Display a clean placeholder or omit certificate cards until accurate details are available.

## 5. Projects to showcase

### 5.1 SplitSpace — completed; primary featured project

- Repository: https://github.com/ashishlabs-23/splitspace
- Live application listed in repository README: https://splitspace-9d28f.web.app
- Motivation: Ashish travels frequently and found splitting group expenses difficult.
- Owner-confirmed status: **Completed**.
- Public repository README describes a group expense-splitting application. It lists Next.js, React, Tailwind CSS, Framer Motion and Firebase technologies.
- Present as a practical product built around a personal problem. Confirm demo availability and exact feature details during implementation review. Do not invent usage metrics or claim features that have not been tested.
- Ashish's precise module ownership and whether the work was solo or team-based have not yet been specified. Do not make a specific individual-contribution claim until confirmed.

### 5.2 BTCognitive — major ongoing research project

- Repository: https://github.com/ashishlabs-23/bitcoin-prediction-lab
- Owner description: research to forecast the next event/movement in BTC/USD and explore strategy-based entry, take-profit (TP) and stop-loss (SL) approaches.
- Owner-confirmed status: **Ongoing; described by Ashish as his biggest project**.
- The public README describes a Bitcoin market-risk research/analysis terminal and explicitly sets research-only boundaries, with production trading disabled and no broker/order-execution path.
- Public research documentation also records an evaluated strategy that failed its economic hurdle. This must not be hidden by making unsupported performance claims.
- Describe this as a quantitative/ML learning and research project, not a profitable trading product, financial recommendation, or proven prediction system. Do not publish invented accuracy, returns or success metrics.

### 5.3 Excerpt — partial / clip generation working

- Repository: https://github.com/ashishlabs-23/Excerpt
- Owner-confirmed status: **Almost complete for clip generation; other features are on hold**.
- Present its implemented capability narrowly: it can generate clips. Other functions must be labelled planned, paused or omitted until verified.
- Do not imply the entire product is complete.

### 5.4 Foresight — experimental learning project

- Repository: https://github.com/ashishlabs-23/foresight_release
- Owner description: made for fun while learning model training and algorithms.
- Present as a secondary learning experiment, not a flagship production product. Exact current capabilities and personal contribution have not been fully confirmed.

### 5.5 SIH108 — details pending

- Ashish refers to an SIH project as **SIH108** and says it was submitted to the SIH portal in the current cycle; results are pending.
- Exact repository, project title, problem statement, team and personal role have not been verified.
- Keep it as a simple SIH participation/submission milestone only if necessary; do not create a project case-study card until the project details are supplied.

## 6. Website structure

Required sections:

1. **Hero** — Ashish N, Computer Science student, concise positioning, links to work and contact.
2. **About / The person behind the code** — early computer exposure, personality and learning approach.
3. **Journey** — school-to-present milestones and an open-ended continuation into the future.
4. **Selected work** — SplitSpace, BTCognitive and Excerpt; Foresight optional/secondary; SIH108 held until identified.
5. **Skills** — clearly grouped languages and web fundamentals with self-reported levels.
6. **Education and learning** — RNS Institute of Technology, B.Tech Computer Science, expected 2028, with credential placeholders.
7. **Beyond code** — dance, cricket, drawing and mathematics, represented respectfully and without overstatement.
8. **Contact** — public email, GitHub and LinkedIn.

## 7. Functional requirements

- Responsive layout for mobile, tablet and desktop.
- Working section navigation and clear calls to action.
- Project cards link to the correct GitHub repository; SplitSpace may also link to its listed live app after it is checked.
- Journey timeline remains readable and understandable when animations are disabled.
- Email link uses `mailto:manuashi2018@gmail.com`.
- GitHub and LinkedIn use the exact URLs supplied above.
- Content such as project details, journey milestones and skills should be kept in structured local data files so later edits do not require rewriting layout components.
- Portrait and certificate areas must work gracefully before assets are supplied; do not insert fake photos or fake certificate thumbnails.
- No backend, authentication, database, CMS or AI chatbot is required for the first release.

## 8. Non-functional requirements

- Fast first load; optimized images and fonts.
- Semantic HTML, keyboard navigation, visible focus indicators and sensible colour contrast.
- Respect `prefers-reduced-motion`.
- Avoid scroll-jacking, forced horizontal scrolling and hover-only interactions.
- Search/social metadata, page title, description, favicon and Open Graph preview.
- No credentials, tokens or private information committed to Git.
- Test external links and `mailto` behaviour before release.

## 9. Content integrity requirements

- Never invent awards, hackathon outcomes, selection results, course names, certificate dates, team roles, project metrics, project users, model accuracy or profitability.
- Do not call SIH108 selected or finalist; current cycle status is submitted and awaiting results.
- Do not present BTCognitive as financial advice or a proven profitable prediction system.
- Do not label Excerpt fully complete; only clip generation is owner-confirmed working.
- Do not claim specific personal ownership of project modules until Ashish confirms what he personally handled and whether each project was solo/team-built.
- Keep the career statement open: Ashish is still exploring.

## 10. Success criteria

The first release is acceptable when:

- All required sections exist and contain accurate copy.
- The visual direction is consistent across desktop and mobile.
- The timeline works with keyboard, touch and reduced-motion settings.
- Project/status labels match this PRD.
- GitHub, LinkedIn, project and email links work.
- There are no fake metrics, invented credentials, placeholder lorem ipsum or broken UI controls.
- The site passes production build, basic accessibility checks and manual responsive review.
