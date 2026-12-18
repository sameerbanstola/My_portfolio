# Project Context – Sameer Banstola Portfolio

> Read this file first. Then read TASKS.md and DESIGN_SYSTEM.md before changing anything.

## What this is
A personal portfolio for Sameer Banstola (IT student, Pokhara, Nepal). Plain **HTML + CSS + vanilla JavaScript**. No framework, no build step, no dependencies. Fonts load from Google Fonts (Plus Jakarta Sans, JetBrains Mono, Noto Serif JP) with system fallbacks.

## Repository layout
```
index.html      Structure of the 8 slides (static markup, filled in by JS)
css/style.css   All styling, responsive rules, animations
js/script.js    Content config (top of file) + all interactions
assets/images/  Photos, movie posters, owl and chest images (webp/png/jpg)
README.md       Run, deploy and edit instructions
```

## Architecture
- **Slide deck, not a scrolling page.** Each `<section>` is `position:fixed` and fills the screen; only the one with class `on` is visible. Slide order lives in `SL` in `script.js`: `hero, about, education, skill, work, gallery, contact, finale` (8 slides; pager shows `/08`).
- **Navigation:** mouse wheel, trackpad, touch swipe, arrow keys, pager dots, and the top nav pill. Features hook into slide changes with `onSlide(fn)` (`fn(currentIndex, previousIndex)`).
- **Content is data.** Everything an owner edits is a constant at the top of `js/script.js`: `CONFIG`, `SKILL_GROUPS`, `SKILL_COLUMNS`, `EXPLORING`, `PROJECT_SETTINGS`, `PROJECTS`, `HOBBY` (movies and owl clues), `EDU`. The JS renders these into the empty containers in `index.html`.
- **Image maps:** `SITE_IMG` and `POSTERS` map names to files in `assets/images/`.
- **Scaling:** `fitSlides()` scales each `.fit` wrapper so content fits the viewport.
- **Storage:** only `localStorage`, for projects added through the on-page "Add project" form. Wrapped in try/catch. Visitor-local, never shared.
- **Contact:** a compose box that builds a `mailto:` link, plus a treasure chest (double-click / double-tap) that reveals social links.

## Decisions to keep
1. Stay framework-free and build-free so it deploys as-is on GitHub Pages (all paths relative).
2. Keep content in the config block, not scattered in HTML.
3. Keep the slide-deck interaction model and the existing visual identity (see DESIGN_SYSTEM.md).
4. Respect `prefers-reduced-motion`; custom cursor is disabled on touch devices.
5. Skills are honestly levelled (Beginner / Familiar / Practising). Keep wording honest.

## Known issues
See TASKS.md (pending section).

## Working rules for contributors (human or AI)
1. Read PROJECT_CONTEXT.md, TASKS.md, DESIGN_SYSTEM.md first.
2. Inspect existing code before adding a feature; do not rewrite components unnecessarily.
3. Work on a separate branch; merge only after checking for conflicts. Never overwrite someone else's unfinished work.
4. After work, update TASKS.md, CHANGELOG.md, and this file if architecture or decisions changed. State which files you modified.
