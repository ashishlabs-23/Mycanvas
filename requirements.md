# Portfolio requirements

This existing portfolio introduces Ashish N, a third-year Computer Science student at RNSIT, Bengaluru, graduating in 2028. Preserve the current content, verified project destinations, contact links, navigation, journey, education, skills, interests, and footer display/motion controls. The baseline content and engineering requirements remain documented in `docs/PRD.md` and the existing components; later owner-approved copy takes precedence over the original baseline.

## Hero portrait

Use the supplied real portrait as an interactive Three.js point cloud. Preserve its natural silhouette, measured crop `(130, 7)–(760, 1218)`, shoulder treatment, and scroll-driven dust dissolve. The face, hair, sunglasses, nose, lips, and jaw must remain legible in dark and light themes. Do not add an oval, external contour, rectangular frame, large glow, synthetic face fill, dark face overlay, or heavy gold tint. Keep the source intact and avoid zooming to conceal a tonal defect. Use a direct warm graphite palette on paper that preserves source shadow/highlight ordering, rather than CSS inversion of the dark render.

The body boundary must be detected independently of its brightness: retain dark hair and arm pixels belonging to the person and reject background residue. Use an inspected soft person alpha mask from the supplied source, without reconstructing facial pixels or inventing anatomy. Keep the silhouette stable at rest; scatter should occur on interaction/scroll rather than continually fraying the shoulder edges. Preserve a readable shirt/shoulder contour on paper while keeping the natural lower-body blend.

## Accessibility, indexing, and delivery

Essential text must remain readable before and during animation, with WCAG AA text contrast in both themes. Respect system and footer motion preferences. Maintain valid list semantics, visible keyboard focus, and accessible link names that include their visible text. `https://mycanvas.manus.space/` is the canonical indexable URL; canonical metadata, robots policy, and sitemap must agree. The platform's non-canonical alias may remain blocked from indexing to avoid duplicates.

Validate light/dark themes on desktop, tablet, and mobile without horizontal overflow. Check live accessibility and SEO with Lighthouse; automated scores do not replace manual accessibility verification. The owner has authorized committing, pushing to Manus origin and GitHub `ashishlabs-23/Mycanvas`, and publishing the approved fixes. Never invent personal facts, project achievements, credentials, metrics, or links.
