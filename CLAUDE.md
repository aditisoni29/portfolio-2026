# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page personal portfolio for Aditi Soni, a software engineer (Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis, GSAP). Deployed on Vercel.

**`docs/AGENTS.md` is the standing design/content spec — read it before any design, structural, or content change.** If a request conflicts with it, flag the conflict instead of silently overriding it. (Its file links are absolute Windows paths from the author's machine; map them to repo-relative paths.)

## Commands

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # production build (also the type check)
npm run lint     # eslint (next core-web-vitals + typescript configs)
```

There is no test suite. Path alias: `@/*` → repo root.

## Architecture

- **Content vs. layout split:** all copy and data live in `content/*.ts` (profile, about, specialization, projects, techStack, timeline, certifications). Section components in `components/sections/` import from there. Never hardcode content in layout components; lists (e.g. projects) must be mapped over data arrays.
- **Page composition:** `app/page.tsx` renders `Nav` (fixed, outside the viewport wrapper) then all sections inside `SlideshowViewport` (a plain `<main>`). Fixed-position UI must stay outside that wrapper. `ScrollLine` is intentionally commented out.
- **Global providers (`app/layout.tsx`):** `Loader` (z-9999 intro overlay) and `CustomCursor` sit outside providers; then `ThemeProvider` → `SlideshowProvider` → page. Fonts are loaded via `next/font/google` as CSS variables; the body font is switched by the single `ACTIVE_BODY_FONT` constant.
- **Scrolling / section tracking (`components/ui/SlideshowProvider.tsx`):** initializes Lenis, tracks the active section with an `IntersectionObserver` (40% threshold) over `SECTION_IDS`, and exposes `goToSection(index)` via `useSlideshowContext()`. Adding/reordering a section requires updating `SECTION_IDS`, the section's `id`, and the hardcoded dark-index range in `goToSection` (indices 2–6 = dark).
- **Theme system:** strictly monochrome. `ThemeContext.setTheme()` only sets `<html data-theme>` (no React re-render). `app/globals.css` registers `--color-paper` / `--color-ink` with `@property` so one `:root` transition crossfades the whole page; components should use the `paper`/`ink` tokens (`bg-paper`, `text-ink`, etc.) rather than literal colors. Light↔dark switching is driven by scroll in `Specialization.tsx` (→ dark) and `Manifesto.tsx` (→ light), plus `goToSection` and the Footer's scroll-to-top.
- **Cursor:** `CustomCursor.tsx` morphs based on `data-cursor="large" | "text" | "subtle"` attributes and `<p>` hover; uses `mix-blend-mode: difference`, hidden on coarse pointers.
- **API routes:** `app/resume/route.ts` serves `public/resume.pdf`; `app/api/timeline-images/route.ts` lists images in `public/media/timeline-media/`.

## Design constraints (from docs/AGENTS.md)

- No accent colors ever; interaction states use inversion (`hover-invert` utility in `globals.css`), borders, or underlines.
- Avoid template/component-library aesthetics.
- Hero curtain reveals must use negative vertical `clipPath` insets (`inset(-50% 0% -50% 0%)`) and no negative vertical margins so italic descenders aren't clipped.
- Deferred — don't build unless asked: cursor-reactive AI mascot, dynamically repositioning vertical scroll line, hero intro rework.
- Prefer minimal, surgical edits; ask when a request requires an unspecified design decision.

## watchdog-test/

Unrelated to the portfolio: versioned HTML fixtures for testing an external page-change watchdog. `node watchdog-test/use.mjs <vN>` copies `versions/<vN>/{pricing,terms}.html` into `public/watchdog-test/` (served at `/watchdog-test/*`, `noindex` via `vercel.json`). See `watchdog-test/README.md` for the expected watchdog behavior per version.
