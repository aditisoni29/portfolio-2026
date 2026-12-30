# Project Context — Aditi Soni's Portfolio Website

This file is the standing source of truth for this project. Read it fully before making
any design, structural, or content decisions. If a request conflicts with something
here, flag the conflict instead of silently overriding it.

## Who this is for
Aditi Soni, software engineer (B.Tech CSE, Manipal University Jaipur, 2021 to 2025), working
across React, full-stack web development and multimodal AI training data. Use only facts from
`content/*.ts` and the CV in `public/resume.pdf`; never invent metrics or credentials.

## Non-negotiable design system
- **Color/Theme System:** Strictly monochrome black & white. No accent colors, ever. Interactivity (hover, active, focus states) is signaled ONLY through inversion (black↔white swap), borders, or underlines — never color. The site implements a dynamic scroll-linked theme progress system ([ThemeContext.tsx](../components/ui/ThemeContext.tsx)) transitioning between warm off-white (`#F5F4F0`) paper-tone dominant and near-black (`#111110`) ink-tone. The theme transitions to dark mode during the Specialization section scroll, stays dark through Projects, Tech Stack, Timeline, and Certifications, and fades back to light mode during the Manifesto section scroll.
- **Mood:** "Soft brutalism" — off-white/light paper-tone background dominant overall, but utilizing dynamic dark sections as described above. Calm and editorial, not harsh or aggressive. Generous whitespace.
- **Typography:** Bold serif display font for headlines (heavy Times/Georgia-style character) + clean sans-serif for body text. Multiple fonts across different sections is encouraged and intentional. Treat font choice as a deliberate per-section design decision, not a fixed global pair.
- **Layout & Scrolling:** Built on Lenis smooth vertical scrolling ([SlideshowProvider.tsx](../components/ui/SlideshowProvider.tsx)) with a natural vertical layout ([SlideshowViewport.tsx](../components/ui/SlideshowViewport.tsx)), overriding any discrete slide snapping. Section positions are monitored via an `IntersectionObserver` to track the active section index globally.
  - *Introductory Sections (e.g. Hero):* Constrain height to strictly 1 viewport height (`!h-screen !max-h-screen !min-h-screen overflow-hidden`). About section overlaps the bottom of Hero using a `-mt-20` offset and a transparent-to-paper gradient bridge.
  - *Editorial & Stacking Sections (e.g. About, Specialization):* Allow the section container to expand naturally (`min-h-screen`). Specialization features sticky problem-solving cards stacking vertically as the user scrolls.
  - *Scroll Runway Sections (e.g. Projects):* Projects uses a `600vh` scroll runway containing a sticky `100vh` viewport, translating cards horizontally on vertical scroll to act as a horizontal slide track.
- **Uniqueness constraint:** This must not look like a template. Avoid default component-library looks (no default shadcn/Bootstrap/Tailwind-UI aesthetic bleeding through). Every section should feel deliberately composed.

## Animation & Transition philosophy
- The centerpiece consists of **scroll-driven transitions and layouts** (e.g., Timeline's SVG drawing path, Projects' horizontal scroll runway, and fanning card decks in Certifications), paired with the scroll-linked light-to-dark theme transitions.
- VERTICAL MARKER LINE: An animated vertical dividing-line ([ScrollLine.tsx](../components/ui/ScrollLine.tsx)) draws an organic noise-based path with knots/loops based on the active section index. Note: This component is temporarily commented out in [page.tsx](../app/page.tsx) pending layout refinements.
- **Hero Typography & Reveal Integrity:** The Hero centerpiece displays First Name ("Aditi", upright display serif) and Last Name ("Soni", ~8% smaller italic display serif stacked below). Horizontal curtain reveals via `clipPath` must use negative vertical insets (`inset(-50% 0% -50% 0%)`) and containers must avoid negative vertical margins so italic descenders and flourishes are never vertically clipped.
- **Loader Signature Intro:** The loading screen ([Loader.tsx](../components/ui/Loader.tsx)) incorporates a signature intro beat using the "Allura" font before executing the curved upward peel animation.
- Standard scroll-triggered reveal animations (fade/slide-in on scroll) are coordinated with the global scroll transitions.
- Nav menu clicks trigger programmatic smooth-scrolling via the slideshow context (`goToSection` mapping to native `scrollIntoView`), ensuring it plays nicely with Lenis and entrance animations.
- Navigation Menu: Triggered by a fixed Hamburger menu button in the top-right corner. It toggles a fullscreen overlay menu ([Nav.tsx](../components/sections/Nav.tsx)) that displays sections, current section tracker, and external connection links.
- Framework/library: Next.js + Framer Motion (already decided — do not suggest switching frameworks without being asked).

## Future ideas (explicitly deferred — do not build without being asked)
- The vertical transition line may eventually need to span dynamically across the
  screen — e.g. shifting from the left side to behind right-positioned media in
  sections where content sits on the right, rather than staying fixed on one side for
  the whole page. Not in scope yet; only implement when explicitly requested.

## Open revisit items (address during polish stage, not now)
- The hero mount/intro animation is functionally working (correct staggering, doesn't
  replay on re-scroll) but its feel/choreography isn't what's wanted long-term. Don't
  rework it now — revisit during the polish stage.

## Custom cursor (locked spec)
- Elastic-lag circle cursor: the visible circle chases the real mouse position with damped/eased following — creating a soft trailing feel, powered by [CustomCursor.tsx](../components/ui/CustomCursor.tsx).
- Direction-based stretch/squeeze: the circle elongates/deforms along its direction of travel based on movement speed, and snaps back to a circle at rest.
- Morphing hover states:
  - Morph to a Hand shape when hovering clickable or interactive elements (e.g., `data-cursor="large"`).
  - Morph to a tall, narrow I-beam text shape when hovering `<p>` body text tags (or `data-cursor="text"`).
  - Shrink to a smaller circle when hovering subtle elements (e.g., `data-cursor="subtle"`).
- STRICT: no color. Uses pure white with `mix-blend-mode: difference` for a clean, color-inverted look against the black/white background.
- Standard cursor accessibility fallback: hidden on touch/coarse devices (`@media (hover: hover) and (pointer: fine)`).
- NOTE: The Phase 2 "cursor-reactive AI character/mascot" idea remains deferred separately.

## Explicitly deferred — do not build yet
- A cursor-reactive AI character/mascot (e.g., eyes or a small character that tracks cursor position) is a confirmed Phase 2 feature. Do not build or scaffold this until explicitly requested. Focus on the foundational skeleton first.

## Content & structure rules
- **Everything must be easily editable.** Do not hardcode content (project details,
  specialization copy, resume link, etc.) directly into layout components.
  Use separate data files (e.g. a `content/` or `data/` directory with `.ts`/`.json`
  files) that components pull from, so content can change without touching layout code.
- Projects section must scale cleanly to any number of projects — build it as a mapped
  list over a data array, not individually hardcoded project blocks.
- Current project content is placeholder — structure the data schema sensibly (title,
  description, tech stack, links, etc.) but do not invent fake specific claims about
  real projects.
- Specialization section needs two distinct visual treatments: (1) technical
  skills/stack, and (2) the type of problems solved — narrative framing, not a tech list.
- Contact section = a dual-layout interface with a contact form (Formspree, or the visitor's email app until `formspreeId` is set) and a Cal.com embed (direct contact links until `calLink` is set). Both are set in `content/profile.ts`.
- **Sections confirmed & ordered so far:**
  1. Animated intro/loader ([Loader.tsx](../components/ui/Loader.tsx) global overlay, with Allura signature beat & upward peel)
  2. Hero (Section 01: stacked "Aditi Soni" + web and AI tagline — powered by [profile.ts](../content/profile.ts))
  3. About (Section 02: architecture & ethos, B.Tech 2025 graduation, design-to-code-to-data narrative — powered by [about.ts](../content/about.ts))
  4. Specialization (Section 03: sticky stacked problem-solving card structure — powered by [specialization.ts](../content/specialization.ts))
  5. Projects (Section 04: horizontal-scrolling card track with hover description overlay and "View More" ledger modal — powered by [projects.ts](../content/projects.ts))
  6. Tech Stack (Section 05: dynamic mask scrolling marquee — powered by [techStack.ts](../content/techStack.ts))
  7. Timeline (Section 06: SVG path animation and traveling location-marker pin — powered by [timeline.ts](../content/timeline.ts))
  8. Certifications (Section 07: fanning credential cards and "View All Credentials" ledger modal — powered by [certifications.ts](../content/certifications.ts))
  9. Methodology (Section 08: high-density editorial grid layout — powered by [Manifesto.tsx](../components/sections/Manifesto.tsx))
  10. Contact (Section 09: dual-layout with Formspree contact form + Cal.com 30min meeting scheduler embed — powered by [Contact.tsx](../components/sections/Contact.tsx))
  11. Footer (Section 10: bottom navigation links, dynamic random core belief quote reveal, local IST clock, and scroll-to-top button — powered by [Footer.tsx](../components/sections/Footer.tsx))
  12. Navigation Overlay (fixed Hamburger menu button in top right, toggling a fullscreen navigation overlay with current section tracker and connect links — powered by [Nav.tsx](../components/sections/Nav.tsx))
- Hero line must communicate one thing clearly: builds web products and
  prepares the data AI learns from. Don't write generic "aspiring developer" copy.

## Working style
- This is being built incrementally across multiple Antigravity sessions, following a
  staged plan (scaffold → design system → nav/hero → sections → transition choreography
  → polish/responsive → deploy). Don't jump ahead to later stages unprompted.
- Prefer minimal, surgical changes when editing existing code. Explain what changed and
  why in plain language.
- If a request is ambiguous or would require assuming a design decision not covered in
  this file, ask rather than assuming.