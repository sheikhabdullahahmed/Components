@AGENTS.md

# Saylbot landing page

Next.js 16 (App Router, TypeScript, Tailwind CSS 4) landing page built from the Figma file `Sayl Bot (3).fig` — page `References`, frame `Design` (1440 wide).

## Commands

- `npm run dev` — dev server (shows the Agentation toolbar, dev only)
- `npm run build` — production build
- `npx tsc --noEmit` — type-check
- `npm run lint`

## Structure

- `src/app/layout.tsx` — fonts and root layout
- `src/app/globals.css` — Tailwind theme tokens (`--primary: #4735fd`, font variables)
- `src/app/page.tsx` — composes the sections in order: Nav, Hero, Brands, Features, Faq, UseCases, Footer
- `src/components/` — one file per section; `ScaledCanvas.tsx` scales the 1440px absolute-positioned use-cases layout to the viewport
- `src/fonts/` — local fonts (Figtree, Poppins, Stack Sans Text)
- `public/images/` — images and SVGs exported from Figma

## Conventions

- Match the Figma values exactly (sizes, weights, colors, line-height); the user pastes Figma properties and Agentation feedback.
- Fonts: Figtree is the default. Hero accent word uses Fraunces italic, code block uses JetBrains Mono. Poppins and Stack Sans Text are registered (`font-poppins`, `font-stack`) but not used by the Figma landing frame.
- Headings mix weights with spans (e.g. Regular 400 text, ExtraBold 800 keyword, Medium 500 period).
- Desktop layout targets 1440px; below that, sections scale or fall back to responsive grids.
- Prefer the user's exported SVGs in `public/images/` over hand-drawn replacements.
- Ask before making changes the user did not request.
