# Content update checklist

Items to add or confirm when the details become available. Nothing below is invented on the site today.

- [x] Portrait photograph — integrated in the hero (`public/images/portrait.webp` and `.jpg`).
- [ ] Samsung AI programme: exact official title, provider, dates and completion status. Update `src/components/Education.tsx` and add a certificate image if desired.
- [ ] NPTEL: the three official course titles, weeks and completion status.
- [ ] Dance certificates or photographs, if Ashish wants them shown in “Beyond code”.
- [ ] SplitSpace: confirm whether it was solo or team-built, and which modules Ashish personally handled.
- [ ] BTCognitive: confirm the technologies used (currently described conceptually, not by stack).
- [ ] Excerpt: confirm the stack and the intended remaining features before changing the status label.
- [ ] Foresight: confirm current capabilities and personal contribution.
- [ ] SIH108: project title, problem statement, team and role — only then add a project card. Keep the current “submitted, results pending” wording until results are known.
- [ ] Replace the relative `og:image` URL in `index.html` with the absolute production URL after the domain is chosen.
- [ ] Optional: add `sitemap.xml` once the domain is fixed.

## Rules for edits

- Never add awards, selection results, user counts, accuracy figures, returns or proficiency percentages that cannot be verified.
- Project status labels must match `src/data/projects.ts` and reality: Completed, Ongoing research, In progress, Experimental.
- Keep skill levels as text labels (Intermediate / Basic), not bars or scores.
- Keep the career direction open — “still exploring” is intentional.
