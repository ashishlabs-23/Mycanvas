# Portfolio audit and motion pass

Manus AI · December 2026

This covers what a portfolio has to do in 2026, what this one was missing, and what changed in this pass. The site is a React/TypeScript build published at mycanvas.manus.space and mirrored to github.com/ashishlabs-23/Mycanvas.

## What the research says

Motion on the web has moved from decoration to narrative. The 2026 animation reports put scrollytelling, kinetic typography and native scroll-driven CSS at the top, with one filter over all of them: performance and restraint. Motion is now judged by Core Web Vitals, and heavy JavaScript animation is a named cause of poor Interaction to Next Paint scores; the advice is to animate only `transform` and `opacity`, load animation code lazily, and respect `prefers-reduced-motion` [1]. The trend list that matters for a personal site is small: pinned or scroll-linked stories, type that splits and moves, staggered grid reveals, selective WebGL as garnish rather than the meal, and cursor micro-interactions that make a site feel expensive without adding weight [1].

Kinetic typography gets its own treatment: variable fonts and the CSS scroll-driven animation API made animated headlines cheap, and the common patterns are letters arriving on scroll, headings that shift weight on hover, and smooth transitions between phrases. The same source is blunt about the failure mode — animate headlines, never body copy, keep flashes under three per second, and treat a static fallback as an accessibility requirement rather than a nicety [2].

The hiring side is less romantic. Recruiters give a portfolio about a minute: headline and role first, then the first project card, then the live demo, the code, and contact [4]. The failures are consistent across reviews of thirty sites: an intro animation that delays the work, an archive of everything instead of a curated six to eight, deliverables with no story, template copy left in place, mobile never tested, full-size images, faint text, and a contact step buried at the bottom [3].

For a student, the practical reading is that the site is project zero. It has to be fast, readable and obviously made by the person it describes, because it is evidence of the skill it claims.

## What was wrong with this site

**One 1.36 MB bundle blocked the first paint.** The three.js point cloud, the whole WebGL engine, was imported statically, so the browser had to download and parse all of it before the hero could appear. This was the single largest performance problem on the site and exactly the INP failure the 2026 reports warn about [1].

**The hero lead was vague.** "I build small, useful things for the web. Still working out what comes next" tells a recruiter nothing about role, stack or place in the ten seconds they actually spend [4]. The headline also repeated the same three facts in three places: the top line, a kicker above the name, and the right-hand top line.

**No résumé.** Recruiters look for a PDF that matches the site inside the first minute [4]. The site has a plain email, which is right [3], but no CV link.

**The type was static.** Section titles faded up as blocks. The name arrived as one unit. Nothing on the page moved in a way that belonged to the subject, which is what separates a designed site from a themed template [1] [3].

**No micro-interactions.** No custom cursor, no magnetic targets, no hover vocabulary. These are the cheapest signals of craft on the web and they were entirely absent [1].

**The statement was a grey block.** The About paragraph is the most human writing on the site and it was set as static text that the eye slides past.

## What changed

The hero now opens with the name set letter by letter, each character rising out of its own line box and leaning up when the pointer passes over it — kinetic type used on the headline only, as the research recommends [2]. The lead now states role, place and stack in one sentence: third-year computer science at RNSIT, Bengaluru, building for the web with React and TypeScript. A live Bengaluru clock sits in the top line, which signals that a real person is behind the page. The kicker was removed because it duplicated the top line and sat over the brightest part of the portrait.

The hero also gained scroll parallax: as you scroll, the type block drifts up and softens while the portrait dissolves into dust, so the first screen hands over to the next section instead of ending.

The point cloud now answers the pointer. Points near the cursor are pushed aside and lit warm, then settle back — a small physical behaviour that makes the portrait feel alive rather than played back. It runs in the vertex shader, so it costs nothing measurable.

Around the page: a custom cursor with a trailing ring that prints a contextual label over project visuals and links; magnetic primary buttons that lean toward the pointer; section titles that rise out of a mask rather than fading; the About statement lit word by word as it crosses the viewport, so the sentence is read at reading speed; and a serif marquee between Work and Skills that carries the project and tool names, pausing on hover.

Underneath: the WebGL layer is now a separate chunk fetched after first paint, so the photograph appears immediately and the cloud fades in behind it. The main bundle dropped from 1.36 MB to 445 KB, with the 922 KB engine loaded lazily. Every new animation is transform or opacity, every one checks `prefers-reduced-motion`, and the cursor is disabled entirely on touch devices [1] [2].

## What is still open

A résumé PDF linked from the hero and the contact section is the highest-value missing item; it needs the actual document, not a placeholder. A custom domain would protect the address if the hosting changes [3]. Project outcomes still have no numbers, which is deliberate — the brief forbids invented metrics — but each project could gain one honest, verifiable detail, such as what it was tested on or what broke first. And the site should be reviewed every few months, since a stale link reads worse than a thin portfolio [3].

## References

[1]: https://motionkit.io/blog/web-animation-trends-2026 "Web Animation Trends 2026: The Complete Report"
[2]: https://itamde.com/en/kinetic-typography-is-the-web-design-trend-you-cant-ignore/ "Kinetic typography is the web design trend you cannot ignore in 2026"
[3]: https://emergent.sh/learn/portfolio-website-mistakes "10 Portfolio Website Mistakes to Avoid, 2026 Review"
[4]: https://www.weekday.works/post/developer-portfolio "Developer Portfolio Guide 2026: What Recruiters Check"
