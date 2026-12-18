# Design System – extracted from css/style.css

## Colour tokens (`:root`)
| Token | Value | Use |
| --- | --- | --- |
| `--light` | `#f7f7f5` | Light slide background |
| `--dark` | `#05050c` | Dark slide background |
| `--ink` | `#0a0a0a` | Text on light slides |
| `--mute` | `#9a9a9a` | Muted text |
| `--blue` | `#2f4fe0` | Accent |
| `--sky` | `#8fb4f5` | Secondary accent |

## Typography
- Body/headings: **Plus Jakarta Sans** (400/500/700/800, italic 700), fallback Helvetica Neue, Arial.
- Mono labels: **JetBrains Mono**.
- Japanese accent text on Home (kanji): **Noto Serif JP** 600.
- Section titles `h2.t`: `clamp(36px,5vw,60px)`, weight 800, letter-spacing -0.03em.
- Subtext `.sub`: 14px, line-height 1.6, grey `#8a8a8a`, max-width 420px.

## Signature patterns
- **Alternating slides:** `.light` and `.dark` sections.
- **Gradient italic word:** every title ends with `<em class="grad">` (light: `#2f4fe0 → #59b7f0`; dark: `#7ea6ee → #c3d8ff`).
- **Eyebrow labels:** small uppercase tag above titles (`.eyebrow`).
- **Pill UI:** top nav is a dark rounded pill (`rgba(14,14,16,.94)`, blur); active link is white-on-black; CTA is a black pill that lifts 2px on hover.
- **Cards** lift `translateY(-8px)` on hover.
- **Layout:** `.fit` wrapper, padding `92px 7vw 36px`, content vertically centred.

## Motion
- Loader slides up after a logo grow animation; header items fade/slide in with staggered delays once `.go` is set.
- Easing used throughout: `cubic-bezier(.2,.7,.2,1)` and `cubic-bezier(.65,0,.25,1)`.
- Text reveals use blur + translate + opacity.
- All heavy animation must have a `prefers-reduced-motion` fallback.

## Responsive
- Main breakpoint: `max-width: 820px` (sections stack to one column, decorative elements hidden).
- Safe-area insets are respected for notched phones.
- Custom cursor (`#cur-dot`, `#cur-ring`) only on `(hover:hover) and (pointer:fine)`.

## Rules
Do not change the palette, fonts, or slide-deck feel without a reason recorded in PROJECT_CONTEXT.md. New sections should reuse `.fit`, `h2.t`, `em.grad`, `.eyebrow`, `.sub`.
