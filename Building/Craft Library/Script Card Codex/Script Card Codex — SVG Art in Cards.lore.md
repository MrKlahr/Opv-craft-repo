---
name: Script Card Codex — SVG Art in Cards
description: Read before writing, editing or recoloring any SVG on a script
  card. How a script builds data:image/svg+xml art (toUri and the %23 rule),
  which bgImageFit to use and when the svg keeps its width and height, SMIL
  animation and how to replay it, the color-slot ladder for recoloring without
  seeing the card, ten ready color ramps, safe and unsafe blind edits, and a
  checklist.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-9a6b5bdb738d
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — SVG Art in Cards

Every piece of art in this package (buttons, combat bars, loot containers,
item icons) is an SVG the script writes as text and hands to the card as a
`data:` URI. Nothing is uploaded, any color can be swapped in code, and the
art can animate itself.

Inline art costs its whole text every time it's written into a card. On a
busy card, a fixed-shape picture that never changes color is often cheaper
as an uploaded PNG: **Script Card Codex — Busy Cards and the Biggest Case**
(section 4) says which to choose.

## 1. From SVG text to a card

A `Stack`'s `bgImage` and an `Image`'s `src` take a `data:image/svg+xml,…`
URI. (A **file's** picture field does not: it takes only a hosted URL. This
works on cards because the card gets the URI straight from the script.)

```js
const toUri = (svg) => "data:image/svg+xml," +
  svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");

el("Stack", { bgImage: toUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 40' preserveAspectRatio='none'>…</svg>"),
  bgImageFit: "cover", className: "h-10 w-full" });
```

- **Every `#` must become `%23`.** A raw `#` (in a hex color or `url(#g)`)
  ends the URI there, and the picture comes out empty with no error. `toUri`
  does it for you; a hand-written URI must already have it.
- **Single quotes inside the SVG** (`fill='…'`), so the string sits in the
  script's double quotes with no escaping.
- **No newlines** in the URI.
- **Gradient ids only need to be unique inside one SVG.** Each `data:` image
  is its own document.

## 2. Which fit, and does the `<svg>` keep its size?

| `bgImageFit` | Use for | The `<svg>` root |
| --- | --- | --- |
| `"cover"` | Buttons, frames, combat bars: art that should stretch to the box | **No `width`/`height`**, only `viewBox` + `preserveAspectRatio='none'`; add `vector-effect='non-scaling-stroke'` to outlines |
| `"contain"` | Objects that must keep their shape: loot containers, item icons | **No `width`/`height`**, `viewBox` only (keeps its aspect ratio, letterboxed) |
| `"tile_x"` / `"tile_y"` | A strip that repeats: a bar fill pattern, a running border | **Keeps `width='W' height='H'`** so it repeats at that exact size |
| `"cover"`, **no `viewBox`** | Art that fills any width but must keep round shapes round: a divider's dot, a progress bar's pip | **No `viewBox`, no `width`/`height`**. Coordinates are the box's real pixels, and `x`, `width`, `cx`, `rx`… take percentages. See **Script Card Codex — Borders, Corners and Dividers**, section 3 |

Cards spell multi-word values in snake_case: `"tile_x"`, never `"tile-x"`
(that spelling falls back to the default card). With `"cover"`, a `width` and
`height` on the `<svg>` give it a fixed aspect ratio, and the edges get
cropped in any box of another shape: that is the #1 cause of buttons with
their borders cut off.

## 3. Animation: SMIL, not CSS

Inside a `data:` SVG, CSS animations don't run. SMIL does:
`<animate>`, `<animateTransform>`, `<set>`, and `<animate attributeName='points'>`
to morph a polygon.

- **The clock starts when the image loads**, which is when the card shows.
  `begin='0.35s'` means 0.35 s after the card appears. Two SVGs on one card
  each have their own clock; keep them in step by matching `begin` times.
- **A one-shot animation** ends with `fill='freeze'` so it stays where it
  stopped. **A loop** uses `repeatCount='indefinite'`.
- **To replay it on the next card**, the URI must change, or the browser
  reuses the image it already played. Put a counter in a comment:
  `"<svg …><!--" + result.seq + "-->…"`, and add 1 to `seq` in every action
  that should replay it.
  - **Different numbers are not enough.** A bar drawn from `prev` and `cur`
    looks unique, but the same pair comes round again: 0% → 20% after a
    reset, or the same hit from full health. The browser then shows the
    earlier picture **on the earlier picture's clock**, so the bar jumps to
    its end instead of sliding. That makes it look random: "sometimes it
    slides, sometimes it doesn't". Checked in Chrome: an image reused 3 s
    later was mid-way through the first one's animation, while the same SVG
    with a different comment started from zero.
  - **Bump `seq` in every action, not just the ones that change the bar.**
    The simplest way is in the one helper all actions use:
    `const put = (r, key, patch) => ({ ...r, [key]: { ...r[key], ...patch, seq: (r[key].seq || 0) + 1 } })`.
    For a press that shouldn't move the bar, set `prev` to `cur`: the bar
    redraws where it is.
- **Craft's motion classes** (`animate-in`, `delay-900`, `animate-float`…)
  move the elements around the art. Use them for the card's parts and SMIL
  for what happens inside a picture. See **Script Card Codex — Toasts,
  Motion and Sound**.
- **Players who ask for less motion** see a card's elements at their end
  state; SMIL inside an SVG still plays. Keep loops gentle.

## 4. Recoloring without seeing the card: color slots

Every drawing in this package takes its colors from a **palette**: a plain
object of named slots. To theme it, write a new palette. Never edit the
drawing's code to change a color.

| Slot | Role | Brightness |
| --- | --- | --- |
| `D` | Shadow side, deepest tone | Very dark (15–25%) |
| `M` | Main body color | Midtone (40–55%) |
| `L` | Lit side, highlights | Bright (70–82%) |
| `SP` | Sparkles, rims, the hottest glow | Near-white, tinted (90–100%) |
| `RIM` | The accent: glows, light strips, runes, beams | The world's one saturated color |
| `T` / `TD` | Trim (metal, ribbon) and its shadow | `T` stands out from `M`; `TD` is `T` about 40% darker |

**Keep `D` → `M` → `L` → `SP` getting brighter, in that order.** The art is lit
from the top-left; swap two and it turns inside out. Pick `RIM` from the
world's accent (**Script Card Codex — Genre Palettes**).

### Ten ready ramps (`D`, `M`, `L`, `SP`)

| Mood | `D` | `M` | `L` | `SP` |
| --- | --- | --- | --- | --- |
| Emerald | `#0c5e4b` | `#1fc28e` | `#8efcd2` | `#eafff7` |
| Crimson | `#4a0e0e` | `#b92b1d` | `#ff8c38` | `#ffe4a1` |
| Sapphire | `#14276e` | `#2876e8` | `#7ee8ff` | `#eefcff` |
| Violet Aether | `#2c144a` | `#8f2de0` | `#d4abff` | `#f6ebff` |
| Amber | `#4a2c0a` | `#c7851e` | `#ffd166` | `#fff4cc` |
| Solar Gold | `#7a4e0b` | `#e8b438` | `#fff09e` | `#ffffff` |
| Cyber Cyan | `#062b3d` | `#0dbad6` | `#78fbff` | `#ffffff` |
| Neon Magenta | `#36093d` | `#c425b8` | `#ff8cf7` | `#ffe6fd` |
| Danger Red | `#5e0c14` | `#d92638` | `#ff8c52` | `#ffe0a3` |
| Eldritch Poison | `#181f0b` | `#495e1a` | `#98b33b` | `#e5f59d` |

Written with `#` here: `toUri` encodes them. Pasted into a hand-written URI,
each `#` must be `%23`.

## 5. Safe and unsafe edits when you can't see it

| Safe without looking | Ask the user to look first |
| --- | --- |
| Swapping slot colors in a palette | Drawing new curves or shapes from scratch |
| Making an animation faster or slower (`dur`) | Changing a `viewBox` (every coordinate depends on it) |
| Moving a `begin` time, keeping the order of events | Changing a painted shape's points |
| Mixing any button, bar, cap, container and icon from this package | Removing `preserveAspectRatio='none'` from a stretched SVG |
| Changing a card's size classes (`w-44 h-40`) | Adding `width`/`height` to an SVG used with `cover` |

When you draw something new, preview it before handing it over: write the
SVGs into a local HTML page (one `<div>` per frame with the URI as its
`background-image`) and look at it in a browser, or ask the user to run the
script's test and describe what they see.

## 6. Checklist before you hand art over

1. No raw `#` in any hand-written URI; built URIs go through `toUri`.
2. The right fit and `<svg>` size for its use (section 2).
3. One-shot animations end with `fill='freeze'`; replays bump `seq`.
4. Colors come from palette slots; `D` → `M` → `L` → `SP` brighten in order.
5. The card's size, measured with `craft scripts test`, leaves room under
   32 KB (**Script Card Codex — Size Budget**). A typical button is 0.5–1.3 KB,
   a combat bar about 2 KB, a loot container's timeline 5.6–8.9 KB.
