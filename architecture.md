# Existing portfolio architecture

The website is a static Vite + React 19 + TypeScript app. Content is in local TypeScript data modules, section components in `src/components`, and styles in CSS Modules plus shared tokens. The existing editorial design uses Instrument Serif for the name, Inter/Space Grotesk for supporting UI, graphite surfaces in dark mode, and warm paper in light mode. Preserve the accepted layout and current copy; do not redesign unrelated sections.

The managed development command is `npm run dev -- --host 0.0.0.0 --port 3000 --strictPort`. Production uses `npm ci && npm run build` with output in `dist`. The site needs no database, backend, or authentication. Manus origin checkpoints automatically publish; GitHub Mycanvas is a separate authorized mirror.

## Portrait rendering

`HeroPortrait.tsx` lazy-loads the native Three.js renderer and keeps a source fallback for unsupported rendering. `HeroPortraitCanvas.tsx` samples the measured 630×1211 crop, excludes the black background, and draws one point object with an orthographic camera and custom shaders. Scroll progress drives the dust dissolve. Theme comes from the existing Appearance context/document theme.

Light-mode correction: remove CSS invert/contrast/brightness processing and emit warm graphite colors directly from sampled source luminance. Preserve the original shadow/highlight ordering: glasses and hair darker than skin, shirt lighter and subordinate. Use fuller point coverage for the head but weight only existing foreground samples; do not invent a filled ellipse. Keep the dark output visually unchanged. Define color-space conversion explicitly in the custom fragment shader instead of relying on ambiguous implicit handling.

## Research informing the correction

- Go Media, “How to Halftone Photos”: establish grayscale/contrast before halftone and adapt dot frequency to display size and resolution; inspect at actual scale. https://gomedia.com/tutorials/how-to-halftone-photos-design-tip-of-the-week/
- Three.js Color Management: custom ShaderMaterial implementations must perform output color conversion; incorrect input/output conversions can wash out or darken the image, and brightness changes alone do not solve it. https://threejs.org/manual/en/color-management.html
- The supplied screenshot confirms a low-detail, pale face and relatively dense shirt. Source inspection confirms the sunglasses are naturally dark, so global inversion destroys the intended facial contrast.

## Verification

Use source/type/build checks, targeted persistent portrait regression tests, and real browser theme toggling at desktop/tablet/mobile sizes. Managed screenshots alter opacity and freeze some animations, so verify tonal effects with the interactive browser. Check live canonical robots/sitemap and Lighthouse accessibility/SEO after publication. Performance limitations from continuously running WebGL and large bundles are reported separately, not disguised by audit settings.
