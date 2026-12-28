---
name: Script Card Codex — Borders, Corners and Dividers
description: '"Framing a script card: corner ornaments (one picture, rotated to
  each corner), running borders that repeat along a strip, and dividers that fit
  any width with a round dot that never stretches. Includes a plain set (a
  tapered line and a dot) to copy into any world, the layout code for a framed
  card, the percent-coordinate SVG trick behind width-proof art, sizes, and how
  they behave on phones."'
$craft:
  referenceId: 01a26737-ca0a-7254-a732-5991a3d7e3b4
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Borders, Corners and Dividers

> **"Can my card have a fancy border?"** Also asked as: *corner
> decorations*, *a divider between sections*, *a holly border for
> Christmas*, *make the card look framed*.

A card's frame is three kinds of pieces. Each one is drawn differently,
because each one behaves differently when the card changes width:

| Piece | Drawn as | `bgImageFit` | The `<svg>` root |
| --- | --- | --- | --- |
| **Corner** ornament | One fixed-size picture, rotated for each corner | `"contain"` | `width`/`height` + `viewBox` |
| **Running border** (holly, chevrons, a pattern) | One tile that repeats | `"tile_x"` | `width`/`height` + `viewBox` (it repeats at that size) |
| **Divider** that fits any width (a line with a dot) | Percent coordinates | `"cover"` | **No `viewBox`, no `width`/`height`** |

Kits: the plain set is below (section 5). The Yule Folk and Winter Frost sets
are in **Script Card Codex — Winter and Christmas Kit**. *See them (Guides +
Demos edition):* `Script Card Codex/Scripts/Codex Showcase`, **Winter** tab,
**Next Kit**.

## 1. Corners: one picture, four rotations

Draw the **top-left** corner only, with its arms running right along the top
edge and down the left edge. Rotating it 90° moves it to the top right, with
the arms along the top and down the right side. Rotating it 180° and −90°
covers the other two corners.

```js
const CORNERS = ["top-1 left-1", "top-1 right-1 rotate-90", "bottom-1 right-1 rotate-180", "bottom-1 left-1 -rotate-90"];
const corners = CORNERS.map((pos) =>
  el("Stack", { bgImage: { $state: "/art/corner" }, bgImageFit: "contain",
                className: "absolute w-10 h-10 pointer-events-none z-10 " + pos }));
// root: stack({ className: "relative rounded-2xl border ... px-5 py-4" }, [...corners, ...content])
// card() returns { root, elements, state: { art: { corner: cornerUri } } }
```

- **The picture is stored once, in the card's state** (`/art/corner`), and
  bound four times. Four copies of a 1.6 KB corner would be 6.4 KB.
  Starting state is limited to 4 KB, so keep a corner under about 3 KB.
- **The root needs `relative`**, and enough padding (`px-5 py-4`) that the
  corners don't sit on the text.
- **`pointer-events-none`** keeps them from catching taps. **`z-10`** puts
  them over the content's backgrounds.
- `rotate-90`, `rotate-180`, `-rotate-90`, `top-1`, `right-1`, `bottom-1`
  and `left-1` are all on the Compiled Class List.
- **Rotation, not mirroring.** A lopsided corner, such as holly leaves
  leaning one way, will lean the other way after a 180° turn. That's usually
  fine. For an exact mirror, draw a second picture.
- **Phones.** Corners are a fixed size (`w-10 h-10`), so they take a bigger
  share of a 340 px card. Use `w-8 h-8` if they crowd the title.

## 2. Running borders: one tile that repeats

A strip the full width of the card, with a motif every 96 px:

```js
el("Stack", { bgImage: stripUri, bgImageFit: "tile_x", className: "w-full h-6" })
```

- The tile **keeps `width='96' height='24'`**, so it repeats at exactly that
  size. Without them, the browser doesn't know how wide one repeat is.
- **Make the tile's height match the Stack's** (`h-6` is 24 px), or the tile
  sits at the top with a gap under it.
- **Design the edges to join.** Whatever touches x = 0 must continue at
  x = 96, or keep both edges empty. The last repeat is cut wherever the
  card ends, which is normal for a border.
- **For a vertical border**, draw the tile tall and use `"tile_y"` on a
  `w-6 h-full` Stack.

## 3. Dividers that fit any width: percent coordinates

A divider has to stretch to the card's width while its dot stays round. A
`viewBox` with `preserveAspectRatio='none'` stretches everything, so the dot
would become an oval. **Leave out the `viewBox` and the `width`/`height`**.
The SVG then fills the Stack at its real pixel size, and coordinates can be
percentages of it:

```js
function plainDivider(color) {
  return toUri("<svg xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='g'>" +
    "<stop stop-color='" + color + "' stop-opacity='0'/><stop offset='.5' stop-color='" + color + "'/>" +
    "<stop offset='1' stop-color='" + color + "' stop-opacity='0'/></linearGradient></defs>" +
    // A lens 96% wide and 2.2 px tall: thick in the middle, tapering to nothing.
    "<ellipse cx='50%' cy='50%' rx='48%' ry='1.1' fill='url(#g)'/>" +
    // A 1 px nested <svg> at the centre, drawn outside itself: px shapes around a % point.
    "<svg x='50%' y='50%' width='1' height='1' overflow='visible'>" +
    "<circle r='5' fill='none' stroke='" + color + "' stroke-width='.8'/><circle r='2.6' fill='" + color + "'/>" +
    "<circle cx='-10' r='1.3' fill='" + color + "'/><circle cx='10' r='1.3' fill='" + color + "'/></svg></svg>");
}
// el("Stack", { bgImage: plainDivider("#d8c9a3"), bgImageFit: "cover", className: "w-full h-3" })
```

**What accepts percentages:** `x`, `y`, `width` and `height` on `rect`,
`svg` and `image`; `cx`, `cy` and `r` on circles; `cx`, `cy`, `rx` and `ry`
on ellipses; `x1`, `x2`, `y1` and `y2` on lines. **What doesn't:** `path`
data, `polygon` points and `transform`. For a shape that must sit at a
percentage, wrap it in a nested **1 × 1 `<svg>` with `overflow='visible'`**
at that percentage, and draw the shape around its (0, 0) in pixels.

This is also how the progress bars in **Script Card Codex — Winter and
Christmas Kit** keep their pip round. SMIL can animate the percentages
(`<animate attributeName='x' from='0%' to='35%'/>`), so a pip can slide
along a bar of any width.

Checked in a desktop browser at 560 and 320 px, with the same SVGs the
Showcase draws. **Not yet seen in Craft's own card.** Ask the creator to
look at the Showcase's Winter tab once.

## 4. A framed card, start to finish

```js
const root = stack({ gap: "sm", bgColor: panel, className: "relative rounded-2xl border " + border + " px-5 py-4 min-w-0" }, [
  ...corners,                                                        // section 1
  txt(title, head, "w-full text-center font-serif uppercase tracking-[0.16em] text-xs font-semibold"),
  el("Stack", { bgImage: stripUri, bgImageFit: "tile_x", className: "w-full h-6" }),   // section 2
  /* the card's content */
  el("Stack", { bgImage: plainDivider(gold), bgImageFit: "cover", className: "w-full h-3" }),  // section 3
  /* buttons */
]);
```

Use the running border **once**, under the title. Dividers are lighter, so
use them between sections. A border at the top and bottom plus four corners
is usually too much on a card that's only 300 px tall.

## 5. The plain set (any world)

Recolor it with one color. Use the world's trim color from **Script Card
Codex — Genre Palettes**.

**Corner (`48×48`)**: two tapered lines from a dot. About 300 B. Slot: `C`.

```js
const plainCorner = (C) => toUri("<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'><g fill='" + C + "'>" +
  "<polygon points='5,3.2 47,5 5,6.8'/><polygon points='3.2,5 5,47 6.8,5'/><circle cx='5' cy='5' r='3.2'/><circle cx='12' cy='12' r='1.4'/></g></svg>");
```

**Divider**: `plainDivider(color)` in section 3. About 640 B. For a running
border under the title, the plain set uses the divider too.

**Variations, all safe without seeing them:**

- **A diamond instead of a dot:** replace `<circle r='2.6'…/>` with
  `<path d='M0 -4L3 0L0 4L-3 0Z' fill='…'/>`.
- **A thinner line:** `ry='.7'`. **A shorter line:** `rx='35%'`.
- **No side dots:** remove the two `r='1.3'` circles.
- **A gold-to-transparent fade** is already in the gradient. For a solid
  line, give all three stops the same opacity.

## 6. Size

| Piece | Bytes |
| --- | --- |
| Plain corner | ~300 (stored once in state) |
| Plain divider | ~640 |
| Yule holly corner / Frost snowflake corner | ~1,600 / ~1,350 (stored once in state); Lite ~790 / ~360 |
| Yule / Frost running border tile | ~1,100 / ~1,600; Lite ~450 / ~350 |

A fully framed card (corners, border, two dividers) costs about 3–4 KB of the
32 KB limit. See **Script Card Codex — Size Budget**.
