---
name: Script Card Codex — Themed Buttons
description: Genre-themed SVG buttons for script cards (Royal Filigree, Neo-HUD,
  Starry Nebula, Ink & Blossom) in Full Animated and Lite Static weights, the
  see-through Button that makes art tappable, why SVG borders crop under cover
  and the fix, and ready-made color fills for Primary, Secondary and Danger
  buttons.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-a42ab1f3357d
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Themed Buttons

Craft's `Button` only works on **script cards**, and its look is Craft's own. To
give a card's actions your world's look (a gilded plaque, a neon HUD tab, an ink
seal), draw the button as an SVG and lay a see-through `Button` over it. Every
button below comes in two weights: **Full Animated** (a sheen or sparkle, about
1–1.3 KB) and **Lite Static** (about 0.5 KB, 54–77% smaller) for cards with many
buttons. A card can be 32 KB, so weight matters only on busy cards.

---

## 1. How Themed SVG Buttons Work in Craft Script Cards

Because `Button` has a fixed native chrome, draw the button art on a `relative`
`Stack` and lay a **transparent `Button` tap target** over it (the same pattern
taught in **Script Card Codex — Tap Targets and Pickers**):

```js
const NO_LABEL = "\u200b"; // zero-width space (empty label is refused)
const TAP_CLS =
  "absolute inset-0 md:h-full border-transparent bg-transparent hover:bg-white/10";

// Themed SVG button helper:
const themedBtn = (label, uri, textColor, onPress) =>
  el("Stack", {
    direction: "horizontal", align: "center", justify: "center", gap: "none",
    bgImage: uri, bgImageFit: "cover",
    className: "relative h-10 px-5 min-w-0 overflow-hidden",
  }, [
    el("Text", { text: label, color: textColor, className: "text-xs font-semibold uppercase tracking-widest pointer-events-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]" }),
    el("Button", { label: NO_LABEL, className: TAP_CLS }, null, onPress),
  ]);
```

- **Do NOT set `bgColor` on the button `Stack`** — leave it unset so pointed
  and chamfered SVG corners stay cleanly transparent against the card.
- **Keep labels short** (1–2 words) so text never crowds the pointed tips.
- **Script API v2 `bgImageFit` spelling:** File layouts use `"tile-x"` / `"tile-y"`,
  but Script API v2 `card()` uses snake_case (`"tile_x"` / `"tile_y"`). Using
  `"tile-x"` inside a v2 script card falls back to the default card.

### Critical Gotcha: Why SVG Borders Get Cut Off Under `bgImageFit: "cover"`

If an SVG button, frame, or full-width bar has its **left/right** or **top/bottom**
borders cropped inside a `Stack` with `bgImageFit: "cover"`, the cause is almost
always **fixed `width` and `height` attributes on the `<svg>` root**:

- Adding `width='220' height='40'` gives the SVG an intrinsic `5.5:1` aspect
  ratio. CSS `background-size: cover` then scales the SVG to preserve `5.5:1`
  and **crops left/right** on any narrower box (like a 3-button row) and
  **crops top/bottom** on any wider box (like a full-width banner).
- **The 1-line fix for `bgImageFit: "cover"` SVGs:** **Omit `width` and `height`
  from `<svg>`** — keep ONLY `viewBox='0 0 W H' preserveAspectRatio='none'`, and
  add `vector-effect='non-scaling-stroke'` to border paths. With no intrinsic
  dimensions and `preserveAspectRatio='none'`, `background-size: cover` stretches
  the SVG cleanly to `100% × 100%` of any box with **zero cropping**.
- **Rule of thumb:**
  - `bgImageFit: "cover"` (buttons, frames, div wrappers, spectrum bars, hit bars) → **NO `width`/`height` on `<svg>`** + `preserveAspectRatio='none'` + `vector-effect='non-scaling-stroke'`.
  - `bgImageFit: "tile-x"` / `"tile_x"` (repeating bar fills) → **KEEP `width='W' height='H'`** so `repeat-x` knows the pixel tile width.

---

## 2. Button Templates (Full Animated vs. Lite Static)

Remember: every `#` inside `data:image/svg+xml,` MUST be `%23`. Use the
**color-slot ladder** (`D → M → L → SP`) from **Script Card Codex — SVG Art in
Cards**.

### A. AAA JRPG · Royal Filigree (`viewBox 220×40`, no `width`/`height`)
- **Full Animated (`~1,220 B`)** — sweeping specular sheen + diamond studs (`D`, `M`, `L`, `RIM`, `SP`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='L'/%3E%3Cstop offset='.48' stop-color='M'/%3E%3Cstop offset='1' stop-color='D'/%3E%3C/linearGradient%3E%3ClinearGradient id='s'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='0'/%3E%3Cstop offset='.5' stop-color='%23fff' stop-opacity='.38'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/linearGradient%3E%3CclipPath id='c'%3E%3Cpath d='M12 2H208L218 20L208 38H12L2 20Z'/%3E%3C/clipPath%3E%3C/defs%3E%3Cpath d='M12 2H208L218 20L208 38H12L2 20Z' fill='url(%23g)' stroke='RIM' stroke-width='1.5' vector-effect='non-scaling-stroke'/%3E%3Cpath d='M15 5H205L213 20L205 35H15L7 20Z' fill='none' stroke='RIM' stroke-opacity='.45' stroke-width='.8' vector-effect='non-scaling-stroke'/%3E%3Crect x='-60' width='60' height='40' fill='url(%23s)' clip-path='url(%23c)'%3E%3Canimate attributeName='x' values='-60;240;240' keyTimes='0;.45;1' dur='4.2s' repeatCount='indefinite'/%3E%3C/rect%3E%3Cpath d='M14 20L18 16L22 20L18 24ZM198 20L202 16L206 20L202 24Z' fill='SP' fill-opacity='.8'/%3E%3C/svg%3E
```
- **Lite Static (`~570 B`, -53%)** — ideal for Secondary buttons & dense cards (`D`, `M`, `RIM`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='M'/%3E%3Cstop offset='1' stop-color='D'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M12 2H208L218 20L208 38H12L2 20Z' fill='url(%23g)' stroke='RIM' stroke-width='1.5' vector-effect='non-scaling-stroke'/%3E%3Cpath d='M15 5H205L213 20L205 35H15L7 20Z' fill='none' stroke='RIM' stroke-opacity='.35' stroke-width='.7' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E
```

### B. Cyberpunk · Neo-HUD (`viewBox 220×40`, no `width`/`height`)
- **Full Animated (`~1,100 B`)** — chamfered HUD plaque + radar scanline (`D`, `M`, `L`, `RIM`, `SC`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='L' stop-opacity='.28'/%3E%3Cstop offset='.5' stop-color='M' stop-opacity='.45'/%3E%3Cstop offset='1' stop-color='D'/%3E%3C/linearGradient%3E%3ClinearGradient id='s'%3E%3Cstop offset='0' stop-color='SC' stop-opacity='0'/%3E%3Cstop offset='.75' stop-color='SC' stop-opacity='.55'/%3E%3Cstop offset='1' stop-color='SC' stop-opacity='0'/%3E%3C/linearGradient%3E%3CclipPath id='c'%3E%3Cpath d='M10 2H218V28L208 38H2V10Z'/%3E%3C/clipPath%3E%3C/defs%3E%3Cpath d='M10 2H218V28L208 38H2V10Z' fill='url(%23g)' stroke='RIM' stroke-width='1.5' vector-effect='non-scaling-stroke'/%3E%3Cpath d='M14 5H34M186 35H204' stroke='RIM' stroke-width='2' vector-effect='non-scaling-stroke'/%3E%3Crect x='-45' width='45' height='40' fill='url(%23s)' clip-path='url(%23c)'%3E%3Canimate attributeName='x' values='-45;240;240' keyTimes='0;.48;1' dur='3s' repeatCount='indefinite'/%3E%3C/rect%3E%3C/svg%3E
```
- **Lite Static (`~535 B`, -51%)** (`D`, `M`, `RIM`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='M' stop-opacity='.38'/%3E%3Cstop offset='1' stop-color='D'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M10 2H218V28L208 38H2V10Z' fill='url(%23g)' stroke='RIM' stroke-width='1.5' vector-effect='non-scaling-stroke'/%3E%3Cpath d='M14 5H34M186 35H204' stroke='RIM' stroke-width='2' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E
```

### C. Celestial · Starry Nebula (`viewBox 220×40`, no `width`/`height`)
- **Full Animated (`~1,167 B`)** — pointed nebula plaque + twinkling stars + crescent moon (`D`, `M`, `L`, `RIM`, `SP`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='D'/%3E%3Cstop offset='.5' stop-color='M'/%3E%3Cstop offset='1' stop-color='L'/%3E%3C/linearGradient%3E%3CclipPath id='c'%3E%3Cpath d='M14 2H206L218 20L206 38H14L2 20Z'/%3E%3C/clipPath%3E%3C/defs%3E%3Cpath d='M14 2H206L218 20L206 38H14L2 20Z' fill='url(%23g)' stroke='RIM' stroke-width='1.4' vector-effect='non-scaling-stroke'/%3E%3Cg clip-path='url(%23c)' fill='SP'%3E%3Ccircle cx='34' cy='11' r='1.1'%3E%3Canimate attributeName='opacity' values='.2;1;.2' dur='2.4s' repeatCount='indefinite'/%3E%3C/circle%3E%3Ccircle cx='186' cy='28' r='1.2'%3E%3Canimate attributeName='opacity' values='.9;.15;.9' dur='2.1s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/g%3E%3Cpath d='M18 14A6 6 0 1 0 18 26A4.5 4.5 0 1 1 18 14Z' fill='RIM' fill-opacity='.85'/%3E%3C/svg%3E
```
- **Lite Static (`~519 B`, -56%)** (`D`, `M`, `RIM`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop stop-color='D'/%3E%3Cstop offset='1' stop-color='M'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M14 2H206L218 20L206 38H14L2 20Z' fill='url(%23g)' stroke='RIM' stroke-width='1.4' vector-effect='non-scaling-stroke'/%3E%3Cpath d='M18 14A6 6 0 1 0 18 26A4.5 4.5 0 1 1 18 14Z' fill='RIM' fill-opacity='.75'/%3E%3C/svg%3E
```

### D. East Asian · Ink & Blossom (`viewBox 220×40`, no `width`/`height`)
- **Full Animated (`~1,326 B`)** — lacquered rounded plaque + drifting petal + blossom studs (`D`, `M`, `L`, `RIM`, `SP` = petal color):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='L'/%3E%3Cstop offset='.5' stop-color='M'/%3E%3Cstop offset='1' stop-color='D'/%3E%3C/linearGradient%3E%3CclipPath id='c'%3E%3Crect x='2' y='2' width='216' height='36' rx='6'/%3E%3C/clipPath%3E%3C/defs%3E%3Crect x='2' y='2' width='216' height='36' rx='6' fill='url(%23g)' stroke='RIM' stroke-width='1.5' vector-effect='non-scaling-stroke'/%3E%3Crect x='6' y='6' width='208' height='28' rx='3' fill='none' stroke='RIM' stroke-opacity='.4' stroke-width='.8' vector-effect='non-scaling-stroke'/%3E%3Cg clip-path='url(%23c)' fill='SP'%3E%3Cellipse cx='32' cy='12' rx='3' ry='1.3' opacity='.75'%3E%3CanimateTransform attributeName='transform' type='translate' from='0 0' to='36 6' dur='5s' repeatCount='indefinite'/%3E%3C/ellipse%3E%3C/g%3E%3Ccircle cx='18' cy='20' r='3' fill='SP'/%3E%3Ccircle cx='202' cy='20' r='3' fill='SP'/%3E%3C/svg%3E
```
- **Lite Static (`~540 B`, -59%)** (`D`, `M`, `RIM`):
```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='0' y2='1'%3E%3Cstop stop-color='M'/%3E%3Cstop offset='1' stop-color='D'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='2' y='2' width='216' height='36' rx='6' fill='url(%23g)' stroke='RIM' stroke-width='1.5' vector-effect='non-scaling-stroke'/%3E%3Crect x='6' y='6' width='208' height='28' rx='3' fill='none' stroke='RIM' stroke-opacity='.35' stroke-width='.7' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E
```

### Ready-made color fills (`D`, `M`, `L`, `RIM`, `SP`)

| Genre | Primary | Secondary (Lite: `D`, `M`, `RIM`) | Danger |
| --- | --- | --- | --- |
| **Royal Filigree** | `#0c5e4b` `#1a9e74` `#47d9a8` `#e4c27a` `#fff4cc` | `#161420` `#272336` `#c4a76c` | `#5c0e16` `#b82332` `#e85443` `#ff997a` `#ffe0a3` |
| **Starry Nebula** | `#181442` `#353c8c` `#27879e` `#c5cae9` `#ffffff` | `#111326` `#1f2447` `#9fa8da` | `#29091c` `#7a1a42` `#c73c5f` `#ff8ca3` `#ffe0eb` |
| **Ink & Blossom** | `#11382e` `#1f785f` `#44ab8a` `#d4ad63` `#f7df99` | `#1a1412` `#2b221e` `#b89554` | `#4f160c` `#b53521` `#e06c38` `#f0b86e` `#ffe8a3` |
| **Neo-HUD** | `#081c2b` `#0e8aa6` `#3bf4ff` `#3bf4ff` `#ffffff` | `#0a101a` `#14293d` `#2c99b8` | `#290710` `#b51838` `#ff3355` `#ff3355` `#ffd6de` |

For a Lite Primary or Danger button, pass `D`, `M` and the ramp's 4th color as `RIM`.

**Seasonal skins** (Yule Folk, Winter Frost), with an inactive plaque, a
pressed state (`active:scale-95`) and the icon kept out of the stretched
art: **Script Card Codex — Winter and Christmas Kit**.

---

*Live example (Guides + Demos edition only):* `Script Card Codex/Scripts/Codex Showcase` — run it from the script
editor's **Test** tab and open **Buttons** to click all four genres' buttons and
compare Full vs. Lite card sizes live.
