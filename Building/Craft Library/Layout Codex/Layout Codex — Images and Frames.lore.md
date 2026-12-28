---
name: Layout Codex — Images and Frames
description: Using uploaded art as part of a layout (literal image URLs), the
  two hard limits (no inline images, 1 MB per layout), drawing art as SVG and
  shipping it as an uploaded PNG (and giving its motion back with classes),
  stretchable 3-slice frames, filling a box with an image, gradients of any
  colour, fades, and animation (compiled animation classes including slow spins,
  floats, delays and motion-safe variants; uploaded GIFs and video that play on
  hover; where Craft's docs and the CLI disagree; and when to hold back). Read
  before any decorative, frame or animation work, and before telling a user GIFs
  can't move.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-925f27432331
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Images and Frames

## Images can be part of the layout itself

`Image.src`, `ImageHeader.src` and the `bgImage` prop of `Stack`, `Grid` and
`Card` all accept a **literal URL written into the layout**, not only a binding
to a file's image field. That makes uploaded art part of the sheet's design:
frames, borders, dividers, icons, ornaments, textures. No field on the file is
needed.

```json
"tile-ring": { "type": "Image",
  "props": { "src": "https://media.craftrpgs.com/projects/…/images/…", "alt": "", "size": "full" },
  "children": [] }
```

### Two hard limits: no inline images, 1 MB per layout

Craft now refuses two things when a layout is saved or pushed:

- **Inline images.** A `data:` URI (`data:image/svg+xml,…`, a base64 PNG,
  anything) in `src`, `bgImage` or any other prop. Every picture in a layout
  is a hosted URL. This used to work, and older layouts (and older advice)
  are full of SVG data URIs. Never add one, and never copy one from an old
  layout into a new element; convert it (see "Drawn art: SVG source, PNG
  upload" below).
- **Layouts over 1 MB.** The whole `layout` of a file type, as JSON. Hand-
  built sheets are usually 20–150 KB, so this mostly bit layouts that carried
  large inline art. A layout near the limit is too big for other reasons too:
  split rarely used parts into a `Collapsible` or another tab, and repeat over
  computed arrays instead of writing out near-identical elements.

### Getting the art

The image must be hosted by Craft. There are two ways to get one:

- **The user's Studio.** Users can upload images to their Studio in the Craft
  app, and you can use images from there. This is the better route for a set of
  layout pieces (frame caps, a middle strip, icons, a ring). The user uploads
  them once, and they stay available for later sessions and other sheets. When a
  design needs art, ask whether it is already in their Studio, or suggest they
  upload it there.
- **An upload in this conversation.** The user can upload an image directly in
  the session with you. This is quicker for a single image or a quick test.

Either way, the layout needs the image's Craft-hosted URL written into `src` or
`bgImage`. Never invent a URL, and never use an image hosted outside Craft.

Limits:

- Uploads are capped at 4096 pixels on the long side; anything larger is
  scaled down.
- Animation depends on where the file was uploaded. See "Animation and
  video" below before promising a moving image.
- Keep transparent areas transparent: PNG or WebP with alpha.

### Asking for layout art

When the user needs to make the art, tell them the exact pieces and shapes the
layout expects. For a stretchable frame, that is three pieces of the same
width (see below). For a ring around a round tile, a square image with the
inside and outside left transparent. For a mask over an editable round grid,
a square image with a transparent middle and the corners painted in the
panel's background colour. A user who knows the shapes in advance saves a
round of re-cutting.

Simple geometric pieces (masks, rings, dot leaders, gradients) are still
easiest to *draw* as SVG, but they reach the layout as an uploaded PNG, like
any other art. See the next section.

## Drawn art: SVG source, PNG upload

An SVG is still the quickest way to make a mask, a ring, an icon, a gradient
or a fade: a few lines of text, exact colours, any size. It just can't go in
the layout itself any more. The route is:

1. **Write the SVG.** Keep the source; it is what you edit later.
2. **Render it to a PNG** at the size it will be shown, times 2–4 for sharp
   screens. Headless Chrome does it exactly as the browser would draw it:
   make a small HTML page holding the SVG in an `<img>` sized to the box, and
   screenshot it.

   ```
   chrome --headless=new --hide-scrollbars --default-background-color=00000000
          --window-size=128,128 --force-device-scale-factor=4
          --screenshot=ring.png page.html
   ```

   `page.html` is `<img src="…svg…" style="display:block;width:128px;height:128px">`
   with `margin:0` and a transparent `body`. The result is 512×512 with a
   transparent background. `--default-background-color=00000000` is what
   keeps the alpha.
3. **Upload the PNG** with `craft image upload ring.png`, or have the user
   upload it to their Studio. Uploads are re-encoded to WebP and keep their
   transparency.
4. **Write the returned URL** into `src` or `bgImage`.

You (the in-app assistant) can't run Chrome or upload files. Give the user
the SVG and the pixel size to render it at, or ask them for the finished
PNG, then write the URL they upload. A user working with the `craft` CLI and
a coding agent can do all four steps locally.

**A PNG is not an SVG.** Five things change, and each needs a decision when
you render:

- **It can't stretch.** `preserveAspectRatio='none'` stretched an SVG to
  any box; a PNG keeps its ratio. Under `bgImageFit: "cover"` it is scaled
  until it covers the box and the overflow is cropped from the middle; under
  `contain` it is letterboxed. So:
  - **Fixed-shape boxes** (`aspect-square`, `aspect-[9/10]`, `w-8 h-7`):
    render at the box's ratio.
  - **One-direction gradients** (a horizontal bar): render the gradient
    narrower than any box it fills, such as 1024×256 (4:1). `cover` then fits
    the width exactly and crops only from top and bottom, where every row is
    the same.
  - **Fixed-height bands of any width** (art behind a tab bar, `h-16`):
    render very wide, such as 2400×64 at 1.5× (3600×96). `cover` then fits
    the height exactly on any box up to 2400px wide and crops the sides, so
    draw nothing that must reach the ends.
  - **Things placed at fractions of a box** (dividers at 20/40/60/80%) can't
    survive cropping. Rebuild them as boxes in the layout, each with a small
    image (see "Art behind the tab bar").
- **Tiles repeat at pixel size.** `tile`, `tile-x` and `tile-y` draw the PNG
  one image pixel per screen pixel, so a 6×2 dot tile must be rendered at
  scale 1 to exactly 6×2. A 2× render repeats every 12px and is cut in half
  by a 2px-tall leader.
- **Lines thin out when scaled down.** Render at the CSS size the box will
  have, with `--force-device-scale-factor`, rather than enlarging the
  `viewBox`. Then `vector-effect='non-scaling-stroke'` and stroke widths come
  out at the size they were drawn for.
- **It doesn't move by itself.** A PNG is one frame. Render the resting
  frame: switch the SVG's `prefers-reduced-motion` rules on and stop its
  animations, so the shot isn't caught mid-fade. Then give the motion back
  with a class on the element that shows it: a ring that turned in the SVG
  can turn with `motion-safe:animate-spin-slow`, a glow that breathed with
  `motion-safe:animate-pulse` (see "Always-on motion"). For motion a class
  can't do (a flicker, a swirl), render the SVG's frames to an animated GIF
  and have the user upload it to their Studio as a hover clip (see "Hover
  clips").
- **It weighs more.** A `bgImage` URL loads the original file, unresized
  (see **Paperdoll Inventory — Images and Performance**). Icons and masks are
  a few KB; a gradient a few dozen; a 1600×900 backdrop about 1 MB as PNG and
  much less once re-encoded. Render no larger than it will be shown, times 2
  to 4 for small pieces.

*The Showcase's drawn art (masks, frames, icons, gradients, the backdrop, the
tab bar) was converted this way from the SVG data URIs it used to carry.*

## A frame that stretches with its content (3-slice)

A frame drawn as one picture cannot grow. Cut it into three pieces of the
**same width** instead:

1. **Top cap**: the decorated top edge.
2. **Middle strip**: one plain row of the frame (just the side rails and the
   fill), repeated into a tall image, about 4× as tall as it is wide.
3. **Bottom cap**: the decorated bottom edge.

```json
"sc-frame": { "type": "Stack", "props": { "direction": "vertical", "gap": "none" },
  "children": ["frame-top", "frame-mid", "frame-bottom"] },
"frame-top": { "type": "Image",
  "props": { "src": "<top cap url>", "alt": "", "size": "full", "className": "rounded-none" }, "children": [] },
"frame-mid": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<middle strip url>",
             "bgImageFit": "cover", "className": "px-8" },
  "children": ["frame-text"] },
"frame-bottom": { "type": "Image",
  "props": { "src": "<bottom cap url>", "alt": "", "size": "full", "className": "rounded-none" }, "children": [] }
```

*Showcase: `sc-frame`.*

Why it works:

- The caps are `Image`s at their natural ratio, so they scale with the sheet
  width.
- The middle strip uses `bgImageFit: "cover"`, which fits it to the width while
  the box is less than about 4× taller than wide. Because the strip is the same
  row over and over, any vertical crop looks identical, so the rails stay
  aligned with the caps.
- `rounded-none` stops the Image wrapper's default rounding from nicking the
  corners. `gap: "none"` removes seams.
- Pad the middle (`px-8`) so content sits inside the rails.

The same idea works sideways for pills and banners. Use two narrow end-cap
boxes and a middle strip made of one column repeated wide, all at a fixed
height such as `h-6`.

### Art sets: the user controls the look

The structure never changes; only the three image URLs do. A sheet can offer
several looks from one layout, and a user can restyle a frame by supplying
three new pieces. *Showcase: the Frames tab, `sc-frames-block` (`fv-scifi`,
`fv-medieval`, `fv-horror`, `fv-sleek`), each built exactly like `sc-frame`.*

To pick a set from data (a setting, a faction, a theme field), give each set
its own three elements and show one set with `visible` on that field, the
same way the paper doll picks its figure (see **Custom Grid Tiles**).

### Cutting a frame from a finished picture

Users often have a whole frame as one picture, sometimes with sample text in
it. To turn it into the three pieces:

1. **Top cap:** from the top edge down to just below the last top ornament
   (corner pieces, a centre crest). Include a little plain rail under it.
2. **Middle strip:** pick a band a few pixels tall where only the two side
   rails cross, with no ornaments and no text. Repeat that band down to a
   tall image (2.5–4× as tall as it is wide). Every row is identical, so
   `cover` can crop it anywhere.
3. **Bottom cap:** from just above the first bottom ornament to the bottom
   edge.
4. **All three the same width**, cut from the same columns.
5. **Remove anything inside the frame.** Sample text or a fill between the
   rails would show in every frame. Erase it, or cut the caps around it.
6. **Transparent background.** If the picture is on black, turn the black
   into transparency (alpha from brightness), or the frame shows as a black
   box on any other panel.

Ask the user for the pieces already cut when you can; say exactly which three
you need and that they must share a width. The Showcase's four sets were cut
this way from one sheet of four frames.

## Making an image fill a box

`Image` always keeps its natural ratio; it cannot be stretched to fill a taller
box. `ImageHeader` with `title` and `subtitle` set to `null` renders the image
absolutely positioned and cropped to cover its wrapper:

```json
{ "type": "ImageHeader",
  "props": { "src": { "$state": "/image" }, "title": null, "subtitle": null,
             "className": "h-full w-full rounded-none" },
  "children": [] }
```

Put it inside a box of definite size. It shows a gradient when there is no
image, so add `visible` on the image field if a plain background should show
instead.

## Round or clipped images

Wrap the image in a Stack with `rounded-full overflow-hidden`, at a fixed shape
such as `w-full aspect-square`. The wrapper clips whatever is inside, including
a reference card. For a reference grid that must stay editable, lay a mask
over it instead of clipping it. See **Custom Grid Tiles**.

## Backgrounds: `bgImage` and `bgImageFit`

- `cover` (default) crops to fill.
- `contain` fits the whole image inside.
- `tile`, `tile-x`, `tile-y` repeat at natural size, which suits seamless
  textures and dotted leader lines (see **Label and Value Rows**). Natural
  size is the image's pixel size, so render a tile at scale 1.

A Tailwind `bg-[url(…)]` class cannot work; use `bgImage`.

## Icons for enum values

To show an icon for a value (an item's category, a rarity, a damage type),
give each enum value its own small icon box and show only the one that
matches. This is how Skybride's Item sheet shows its category icons.

```json
"sp-rarity-row": { "type": "Stack",
  "props": { "direction": "horizontal", "gap": "sm", "align": "center" },
  "children": ["sp-rarity-label", "sp-rarity-icon-common", "sp-rarity-icon-uncommon",
               "sp-rarity-icon-rare", "sp-rarity-icon-legendary", "sp-rarity"] },
"sp-rarity-icon-legendary": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<legendary icon>",
             "bgImageFit": "contain", "className": "w-6 h-6 shrink-0" },
  "visible": { "$state": "/rarity", "eq": "Legendary" },
  "children": [] }
```

*Showcase: `sp-rarity-icon-*` on every Specimen's Rarity line (bound with
`$state`), and `leader-row-icon-*` on the Showcase's dot-leader rows (bound
with `{ "$item": "rarity", "eq": "Legendary" }` inside the repeat).*

- **One box per value, all in the same spot.** Only one is ever visible, so
  they take one slot in the row. Put them where the icon should appear,
  usually before the label or the value.
- **A sized `Stack` with `bgImage`**, not an `Image`: `w-6 h-6 shrink-0`
  fixes the size, `bgImageFit: "contain"` fits any art into it, and
  `shrink-0` stops a long label from squashing it.
- **`eq` must match the enum value exactly**, capitals included
  (`"Legendary"`, not `"legendary"`). Read the schema's `enum` list and
  write one box per entry.
- **Missing values.** If the field can be empty and needs an icon then too,
  add one more box with `{ "$state": "/rarity", "not": true }`. For free text
  with many spellings, normalise it in a computed field first (see the paper
  doll figure in **Custom Grid Tiles**).
- **The value stays editable.** The icon is decoration beside the bound
  `Text`. Pick a new rarity from the dropdown and the icon swaps.

**The icons can be drawn as SVG**, then rendered and uploaded as small
transparent PNGs (see "Drawn art: SVG source, PNG upload"; the Showcase's are
120×120 for a 20px box). The Showcase's four, drawn in the rarity colours the
sheet already uses, on a `viewBox='0 0 24 24'` with a translucent fill and a
1.6 stroke:

| Value | Shape | Colour |
| --- | --- | --- |
| Common | circle (`<circle cx='12' cy='12' r='7'/>`) | `#9a9a9a` |
| Uncommon | diamond (`M12 3.5L20.5 12L12 20.5L3.5 12Z`) | `#8fbf63` |
| Rare | cut gem (`M7 4H17L21 10L12 21L3 10Z`, plus facet lines) | `#7fc4d8` |
| Legendary | five-point star | `#e0b050` |

Keep icon shapes simple and distinct in outline, not just colour, so they
read at 20–24px and for colour-blind players. Detailed or painted icons
work the same way; Skybride's category icons are uploaded art.

## Gradients

`bgColor` becomes an inline `background-color`, so it **rejects gradient
strings**. Two routes work:

- **Compiled gradient classes** (dark tones only): `bg-gradient-to-t`
  (also `-b -l -r -br`) with `from-black/40` … `from-black/90`,
  `via-black/10` … `via-black/40` or `via-transparent`, and `to-transparent`.
- **Any colour**: a gradient PNG in `bgImage` with `bgImageFit: "cover"`,
  drawn as an SVG gradient and rendered (see "Drawn art: SVG source, PNG
  upload"). It can't stretch to the box, so render it at the box's ratio, or,
  for a gradient that runs in one direction only, narrower than any box it
  fills so `cover` crops only along the direction that doesn't change.

## Gradient progress bars

`Progress` can't take a gradient directly. Its track and fill are painted
with `background-color` (from `trackColor` and `color`), so a gradient string
in either is dropped silently, like `bgColor`. Don't tell the user it's
impossible, though: turn the bar inside out.

1. **The gradient is the bar.** A `Stack` the size of the bar carries the
   gradient as a PNG in `bgImage` (`cover`). Render it 4:1 (the Showcase's
   are 1024×256): any bar wider than four times its height then shows the
   whole gradient end to end, cropped only top and bottom.
2. **The Progress is a cover over the empty part.** Inside that Stack, a
   `Progress` with `trackColor: "transparent"` and `color` set to the empty
   colour, bound to **max minus the value** (a computed field).
3. **Flip the whole thing** with `rotate-180` on the gradient Stack, so the
   cover grows from the right, and write the gradient's stops in reverse
   (`x1='1' x2='0'`) so it reads left-to-right after the flip.

```json
"heat-plasma-bar": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<reversed gradient PNG url>", "bgImageFit": "cover",
             "className": "w-full rounded-full overflow-hidden rotate-180" },
  "children": ["heat-plasma-cover"] },
"heat-plasma-cover": { "type": "Progress",
  "props": { "value": { "$state": "/_heatCover" }, "max": 100, "color": "#1b1612",
             "trackColor": "transparent", "showValue": false, "className": "**:rounded-none" },
  "children": [] }
```

```json
"_heatCover": { "type": "number", "expression": "100 - clamp($self.heat ?? 0, 0, 100)" }
```

The gradient's SVG source, rendered at 512×128 with scale 2:

```
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 1' preserveAspectRatio='none'>
  <defs><linearGradient id='g' x1='1' x2='0' y1='0' y2='0'>
    <stop offset='0' stop-color='#1d3fb8'/><stop offset='0.45' stop-color='#2f8fe8'/>
    <stop offset='0.8' stop-color='#9fe3ff'/><stop offset='0.995' stop-color='#ffffff'/>
    <stop offset='1' stop-color='#1b1612'/>
  </linearGradient></defs><rect width='100' height='1' fill='url(#g)'/></svg>
```

*Showcase: the Rows & layout tab, `sc-heat-block` (`heat-plasma-*`,
`heat-toxic-*`, the `heat` field and `_heatCover`). The Heat stepper moves
both bars; at 100 they run all the way to white.*

- **The gradient stays put; the bar reveals it.** At 40% you see the first
  40% of the gradient, and the white-hot end appears only as the bar fills.
  That is usually what a heat or charge bar wants. A gradient that squeezes
  to fit the filled length is not possible this way.
- **Flip the outer Stack, not the Progress.** Flipping only the Progress puts
  it on its own layer, and the rounded clip leaves a thin sliver of gradient
  at the right end.
- **End the gradient in the cover colour** (`offset='0.995'` white, then `1`
  the cover colour). The bar's edge often lands on half a pixel, and the
  cover's last column only half covers; a white end would show through as a
  faint arc.
- **`**:rounded-none` on the Progress** squares the cover's own rounded ends,
  so the boundary between filled and empty is a straight edge. The outer
  Stack's `rounded-full overflow-hidden` rounds the bar as a whole.
- **No `showValue` or `label`** on the cover: flipped text would read upside
  down, and its numbers would be the empty amount. Show the value with a
  separate `Text`, `FormattedNumber` or `Stepper`, as the Showcase does.
- **Bind the cover to a stored value through a computed field.** The cover is
  display only; edit the real field (`heat`) with its own control. Don't set
  `stepper: true` on the cover, since its buttons would change the wrong
  number.

## Fades

No mask classes are compiled. To fade an edge, lay a gradient overlay over it
(an absolute Stack using one of the routes above): a transparent fade PNG in
`bgImage` with `cover`, rendered at the box's ratio.

## A faded backdrop behind the top of the sheet

A picture sits behind the top of the sheet and melts into the sheet colour
at the bottom and both sides. The title and tabs sit on top. Skybride's
location sheet does this with the file's own picture. **The fade is one
transparent gradient PNG**, the same on every file, drawn as SVG and
uploaded once.

*Showcase: the top of the Codex Showcase (`sc-root`, `sc-backdrop`,
`sc-bd-art`, `sc-bd-fade`, `sc-header`).*

Three layers, back to front:

| Layer | Element | Does |
| --- | --- | --- |
| Sheet | `sc-root`: `bgColor` set to the sheet colour, `className: "relative px-2 pb-4"` | The colour everything fades into; `relative` anchors the backdrop |
| Art | the file's picture (Skybride), or uploaded drawn art (the Showcase, `sc-bd-art`) | The picture |
| Fade | `sc-bd-fade`: `absolute inset-0`, `bgImage` = the fade PNG (source below), `bgImageFit: "cover"` | Feathers the sides, fades the bottom |

**The art layer, two ways:**

- **The file's own picture**, dimmed, so every file of the type gets its own
  backdrop. Skybride's locations do this. An `ImageHeader` fills the box; the
  `visible` check leaves the plain sheet colour when a file has no picture:

```json
"bd-photo": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "absolute inset-0 opacity-25" },
  "children": ["bd-img"] },
"bd-img": { "type": "ImageHeader",
  "props": { "src": { "$state": "/image" }, "title": null, "subtitle": null, "aspectRatio": null,
             "className": "h-full w-full rounded-none" },
  "visible": { "$and": [{ "$state": "/image/url" }] } }
```

- **Drawn art**, the same on every file. The Showcase draws a magic network:
  glowing strands, nodes, specks of light and glass polygons on deep indigo.
  It was written as SVG and uploaded as a 1600×900 PNG, shown in an `Image`
  with `className: "absolute inset-0 w-full h-full"`. Render it in the box's
  proportions (16:9 here) so it fills the box without bars.

Then the box that holds the art and the fade, pinned to the top of the
sheet, and the fade itself:

```json
"sc-backdrop": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none",
             "className": "absolute inset-x-0 top-0 w-full aspect-[16/9] overflow-hidden pointer-events-none" },
  "children": ["sc-bd-art", "sc-bd-fade"] },
"sc-bd-fade": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<fade PNG url>", "bgImageFit": "cover",
             "className": "absolute inset-0" } }
```

The fade's SVG source, with `#13121f` as the sheet colour. It has no
`viewBox`, so it fills whatever size it is rendered at; render it at the
box's ratio (the Showcase's is 800×450 at scale 2). A box of another shape
needs its own render.

```html
<svg xmlns='http://www.w3.org/2000/svg'><defs>
  <linearGradient id='h'>
    <stop offset='0' stop-color='#13121f' stop-opacity='0.9'/>
    <stop offset='0.18' stop-color='#13121f' stop-opacity='0'/>
    <stop offset='0.82' stop-color='#13121f' stop-opacity='0'/>
    <stop offset='1' stop-color='#13121f' stop-opacity='0.9'/>
  </linearGradient>
  <linearGradient id='v' x2='0' y2='1'>
    <stop offset='0' stop-color='#13121f' stop-opacity='0.35'/>
    <stop offset='0.3' stop-color='#13121f' stop-opacity='0'/>
    <stop offset='0.55' stop-color='#13121f' stop-opacity='0.2'/>
    <stop offset='0.8' stop-color='#13121f'/>
  </linearGradient></defs>
  <rect width='100%' height='100%' fill='url(#h)'/>
  <rect width='100%' height='100%' fill='url(#v)'/>
</svg>
```

- **`h` (horizontal)** darkens both side edges to 90% and leaves the middle
  64% clear: the feathering.
- **`v` (vertical)** shades the top a little (behind the title), clears the
  middle, and reaches the solid sheet colour 80% of the way down, so the
  picture has no bottom edge.
- Both rectangles fill the box, so the corners, where both fades are dark,
  are darkest.

Getting it right:

- **One colour, two places.** The root's `bgColor` and every `stop-color`
  in the fade must be the same colour, or the fade ends in a visible band.
  Changing the sheet colour means rendering and uploading the fade again.
- **Lift the content.** Give the header and the tabs `relative z-10`, or the
  absolutely placed backdrop paints over them.
- **Leave room.** The backdrop takes no space, so the header needs top
  padding (`pt-16`) for the picture to show above the content.
- **Tune** with the art's opacity (a photo usually wants `opacity-20` to
  `opacity-40`; drawn art can be full strength), the box's aspect
  (`aspect-[16/9]`, or `aspect-[3/1]` for a short band) and the `v` stops.
  Raise `0.8` to let the picture run further down.
- **Choose the sheet colour from the art.** The fade ends in it, so take a
  dark colour from the art's own palette. The Showcase's indigo art fades into
  `#13121f`; a warm brown would show a muddy band.
- **Keep the busy parts away from the title.** The middle band of the box
  sits behind the title and tabs. Leave it calm (the Showcase keeps its
  polygons out of it), or the title gets hard to read.
- **A title that isn't an edit box.** A `Heading` or `Text` bound to `/name`
  is editable and paints a dark box behind itself, which looks wrong over a
  picture. Bind the title to a computed copy (`_title` with
  `"expression": "$self.name ?? ''"`); a computed value can't be edited, so
  it draws plain.
- **No picture, no backdrop.** With the file's picture, the `visible` check
  on `/image/url` leaves the plain sheet colour when the file has no image.

Tailwind's compiled gradient classes can't do this: they only fade to black
or transparent, never to a sheet colour of your choice.

### Drawing the art

The Showcase's art is about 18 KB of SVG, written by a small script rather
than by hand: strands are cubic curves through a few points, nodes and
specks are circles, and polygons are triangles with one inner facet line and
a pale gradient fill. Rendered at 1600×900 it is a 0.9 MB PNG, smaller once
the upload re-encodes it. Some things to copy:

- **Glow without filters.** A node is a small solid circle on top of a larger
  circle filled with a white-to-transparent `radialGradient`. It looks like a
  bloom and renders cleanly at any size.
- **Glass.** A polygon filled with a diagonal gradient at 10–30% opacity,
  with a pale outline, reads as translucent glass.
- **It is a still.** The art used to sway and twinkle as an inline animated
  SVG; that is refused now, and the upload is its resting frame. A hover
  clip is still the only route for painted motion across the whole
  backdrop. Small pieces laid over it (a twinkle, a drifting wisp) can move
  again as separate transparent PNGs with `motion-safe:` classes and
  staggered delays (see "Always-on motion").

## Art behind the tab bar

The tab buttons themselves can't be restyled: there are no classes for the
active tab, and the active button keeps its dark fill. What a layout can do
is make the bar **transparent** and put art behind it. Skybride's Item and
Gear sheets do this with an ornate bar picture.

*Showcase: the tab bar of the Codex Showcase (`sc-tabs-wrap`,
`sc-tabbar-band`, `sc-tabbar-div`, `sc-tabbar-orn`, `sc-tabs`). It is drawn
as SVG to match the backdrop and uploaded as three PNGs: a glass band, a
divider line, and a diamond on a glowing node.*

```json
"sc-tabs-wrap": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "relative" },
  "children": ["sc-tabbar-band", "sc-tabbar-div", "sc-tabbar-orn", "sc-tabs"] },
"sc-tabbar-band": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<band PNG url>", "bgImageFit": "cover",
             "className": "absolute inset-x-0 top-0 h-16 pointer-events-none" } },
"sc-tabbar-div": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none",
             "className": "hidden @lg:block absolute inset-x-0 top-0 h-16 pointer-events-none" },
  "children": ["sc-tabbar-div-row"] },
"sc-tabbar-div-row": { "type": "Stack",
  "props": { "direction": "horizontal", "gap": "none", "className": "w-full h-full flex-nowrap" },
  "children": ["sc-tabbar-div-1", "sc-tabbar-div-2", "sc-tabbar-div-3", "sc-tabbar-div-4", "sc-tabbar-div-5"] },
"sc-tabbar-div-2": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<divider PNG url>", "bgImageFit": "tile-y",
             "className": "flex-1 min-w-0 h-full" } },
"sc-tabbar-orn": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none",
             "className": "absolute top-0 left-1/2 -translate-x-1/2 w-64 z-20 pointer-events-none" },
  "children": ["sc-tabbar-orn-img"] },
"sc-tabs": { "type": "Tabs",
  "props": { "tabs": ["…"], "defaultValue": "frames", "bgColor": "transparent",
             "className": "relative z-10 pt-7" } }
```

- **The wrapper** holds the whole `Tabs`, panels included. The art layers
  sit at its top only (`top-0 h-16`), so the panels below are untouched.
- **`bgColor: "transparent"`** removes the bar's own fill, and `pt-7`
  (28 px) pushes the 32 px button row down into the art's band. Measure the
  art from that: the Showcase's band runs from 22 to 64 px.
- **Build it in pieces, not one picture.** A single bar picture in an `Image`
  keeps its proportions, so on a phone it shrinks (to about 38 px tall at
  360 px wide) while the buttons don't, and they slide off the band. Instead:
  - the **band** is a fixed-height layer (`h-16`) whose PNG is drawn very
    wide: 2400×64, rendered at 1.5× (3600×96). Under `cover` any bar up to
    2400px wide is scaled to exactly 64px tall and cropped at the sides.
    Draw only things that survive losing the ends: fills and horizontal
    rims;
  - the **ornament** is a separate fixed-size `Image` (`w-64`) centred with
    `left-1/2 -translate-x-1/2`, so it is never squashed.
- **Dividers are boxes, not one picture.** They used to be one stretched
  SVG with lines at 20%, 40%, 60% and 80%; a PNG can't stretch, and cropping
  would slide the lines off the tab edges. Instead, a row of five equal
  `flex-1` cells spans the bar, and cells 2–5 carry a 2×64 PNG (one 2×26
  gradient line at y = 30) with `bgImageFit: "tile-y"`. A tile is drawn at
  its natural size from the cell's top-left corner, so each line sits on the
  cell's left edge, which is a tab edge, at any width. For a different
  number of tabs, change the number of cells. Render the line at scale 1:
  a tile repeats at pixel size.
- **Dividers only line up while the tabs are equal widths.** With no side
  padding on the `Tabs`, five tabs split the bar into exact fifths, and so do
  five equal cells. But once the longest label no longer fits (below about
  470 px for the Showcase's labels), its tab widens and the dividers cut
  through words. So they are a third layer, shown only from 512 px up
  (`hidden @lg:block`; see **Mobile and Narrow Screens**).
- **Draw vertical gradient lines as thin rects.** An SVG gradient on a
  perfectly vertical (or horizontal) `<line>` paints nothing: the line's box
  has zero width, and the gradient has nothing to stretch across. The
  Showcase's first dividers were invisible for this reason.
- Avoid `**:rounded-none` on the Tabs here (Skybride uses it to square the
  buttons): it squares every rounded thing inside every panel too.

## Animation and video

Layouts can move in two ways: compiled animation classes, which run all the
time, and uploaded clips, which play on hover. The Showcase's **Motion** tab
shows a hover clip (`mo-clip`) and two pieces that used to move as inline
animated SVG and are now uploaded PNGs moved by classes: the ring turns
with `motion-safe:animate-spin-slow` and the glow breathes with
`motion-safe:animate-pulse` (`mo-ring`, `mo-glow`).

*Updated 2026-11-21.* Craft has since shipped a much larger set of motion
classes for script cards, and they are in the same stylesheet sheets use:
slow spins, a float, a wiggle, entrances, delays and `motion-safe:`
variants. Several things this section used to call impossible (a slow
turn, a staggered twinkle, motion that stops for reduced motion) can be
done again with classes. See "Always-on motion" below.

### Read this first: design caution

Motion is the strongest thing on a sheet; it pulls the eye away from
everything else. Before adding any, tell the user this in your own words and
agree what deserves it:

- **One moving thing per screen.** A rare item's glow, a turning ring on the
  active character. Several animations compete with each other and with the
  text players need to read.
- **Slow and small.** Loops of 3 seconds or longer, soft fades and slow turns.
  Never animate text or numbers players have to read.
- **Never flash.** Nothing that blinks or strobes more than three times a
  second; that can trigger seizures.
- **The still frame must look finished.** Phones have no hover, so a hover
  clip shows only its first frame there. Players who ask their device for
  reduced motion should see the art standing still, and it should still look
  right.
- **Weight.** Every clip is a download. A sheet with a dozen videos loads
  slowly in a game.

If the user wants motion everywhere, build one piece first and let them
look at it before adding more.

### What plays, and where

Tested in the app:

| Source | Uploaded through | What happens |
| --- | --- | --- |
| Compiled **`animate-*` classes** on any element | Nothing to upload | **Plays all the time**. A few fixed motions only (below) |
| Animated **SVG** written as a data URI | — | **Refused.** Inline images can't be saved in a layout any more (see "Two hard limits") |
| An SVG rendered to PNG and uploaded | `craft image upload` or the Studio | A still: its resting frame |
| Animated **GIF** or **WebP** | The Studio | Becomes an MP4 (plus WebM and a poster). Plays **on hover** as an image object. **Transparency is lost** |
| **MP4** or **WebM** video | The Studio | Stored as a video. Plays **on hover** as an image object |
| Animated GIF or APNG | `craft image upload` | Flattened to a single still WebP. Re-checked 2026-11-21 with CLI 0.2.3 (a 3-frame GIF came back as one still, with no `animation`) |
| Animated WebP, MP4, WebM | `craft image upload` | Refused ("could not be decoded as an image") when tested. Craft's docs now list WebP as accepted; an animated WebP is untested since |

**Craft's docs and the CLI disagree here.** Craft's image docs now say an
uploaded animated GIF, PNG or WebP "is stored as a video with a still", and
that a picture with `animation` plays its video "where it can". That is
what the **Studio** does. The CLI's `craft image upload` still returns a
still only, so for a moving picture, have the user upload it to their
Studio. If a later CLI prints an `animation` block, the upload kept its
motion: use the object as printed.

Things that do not work:

- A bare `.mp4` URL as `src` renders nothing. Wrap it in an image object.
- An image object in `bgImage` shows only its poster. Clips play only in
  `Image` or `ImageHeader`.
- There is no `autoPlay` prop. A layout clip always waits for hover. (The
  project's Glimpses gallery plays clips on its own; layouts don't.)
- An inline animated SVG, in `src` or `bgImage`, is refused on save. It used
  to be the way to get always-on motion with no upload; that route is gone.

### Always-on motion: compiled animation classes

With inline SVG gone, the motion that runs without hover is a compiled
Tailwind animation on an element's `className`. Put it on the Stack or
`Image` that carries an uploaded still, and the whole piece moves.

These were read from the live app's stylesheet on 2026-11-21. The ones
marked *new* came with Craft's script-card motion classes; they are
documented for cards (the script docs' "Motion" section) and are in the
stylesheet sheets use, but haven't been looked at on a sheet yet:

| Class | Motion | Fits |
| --- | --- | --- |
| `animate-pulse` | Fades to half opacity and back, every 2 s | A glow behind art, a "ready" marker |
| `animate-prelude-float` | Bobs 5 px up and down every 5 s | A figure, a floating rune |
| `animate-float` *(new)* | Bobs 6 px up and down every 3 s | The same, a little livelier |
| `animate-spin-slow` *(new)* | One full turn every 3 s | A rune ring, a compass rose. Still quicker than the old 24 s SVG ring |
| `animate-wiggle` *(new)* | Rocks 3° each way, once a second | A "new" or "ready" mark. Loud: use it rarely |
| `animate-bounce` *(new)* | Bounces, once a second | Too loud for decoration |
| `animate-spin` | One full turn per second | Loading marks only; far too fast for a ring |
| `animate-ping` | Grows and fades out, once a second | An alert dot; too loud for decoration |
| `animate-shake` | A shake (the app's own; untested here) | Look at it before using it |
| `animate-in` with `fade-in`, `zoom-in-90`, `slide-in-from-bottom-2`, `blur-in`… *(new)* | Comes in once, when the sheet draws | A header that settles in |
| `delay-0` … `delay-3000` *(new)*, `duration-*`, `repeat-*`, `direction-alternate` | Start later, run longer | Staggering several pieces |

- **Reduced motion: use `motion-safe:`.** `animate-prelude-float` stops by
  itself for players who asked their device for reduced motion. On a sheet
  the others don't. But the stylesheet now has `motion-safe:` versions of
  `animate-pulse`, `animate-float`, `animate-spin-slow`, `animate-wiggle`,
  `animate-bounce`, `animate-ping`, `animate-in` and the entrance classes,
  plus `motion-reduce:animate-none`. Write `motion-safe:animate-spin-slow`,
  not `animate-spin-slow`, and the piece stands still for those players.
  (On a script card Craft stills every animation for them by itself.)
- **Staggered motion is possible again.** Three firefly specks each with
  `motion-safe:animate-pulse` and a different `delay-*` (`delay-0`,
  `delay-700`, `delay-1400`) breathe one after another instead of together.
- **The motion is still the class's.** Speed, distance and easing are fixed
  per class; there is no 24-second turn. A shine sweeping across a picture
  needs an arbitrary animation (`motion-safe:animate-[shine_3.2s_linear_infinite]`
  over a `bg-[linear-gradient(…)]`, as in **Script Cards — Toasts, Motion
  and Sound**). It is in the stylesheet, so it may work on a sheet too, but
  that is untested.
- See **Styling One Item** for picking a class per item from data, and the
  **Compiled Class List** for what exists (its motion entries were added on
  2026-11-21).

### Still art that used to move

The Showcase's ring, glow, mist and fireflies were inline animated SVGs.
They are now PNGs of their resting frame, rendered with the SVG's own
reduced-motion rules switched on (see "Drawn art: SVG source, PNG upload").
Since 2026-11-21 the ring and the glow move again through classes on the
elements that show them (`mo-ring-art`, `mo-glow-bg`); the mist and
fireflies are still still.
If you inherit an older layout with animated SVG, convert it the same way.
Then give back what you can: a turning ring gets
`motion-safe:animate-spin-slow` on its `Image` (faster than it was, so ask
the user), a breathing glow `motion-safe:animate-pulse`, twinkles the
staggered delays above. Tell the user what moves differently, and offer a
hover clip for motion a class can't match.

Draw the SVG so that its resting frame (no animation) is the finished look;
that frame is what gets uploaded.

The source of the Showcase's ring (`mo-ring-art`), rendered at 128×128,
scale 3:

```html
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>
  <style>
    @keyframes t{to{transform:rotate(360deg)}}
    .r{transform-origin:50px 50px;animation:t 24s linear infinite}
    @media (prefers-reduced-motion: reduce){*{animation:none!important}}
  </style>
  <g class='r' fill='none' stroke='#e8b04a'>
    <circle cx='50' cy='50' r='46' stroke-width='1.5'/>
    <circle cx='50' cy='50' r='42' stroke-width='3' stroke-dasharray='1.5 5.1'/>
  </g>
</svg>
```

It sits over the round specimen image as an `absolute inset-0
pointer-events-none` `Image`. The glow (`mo-glow-bg`) is a radial gradient
PNG, set as the `bgImage` of an `absolute inset-0` Stack behind the art.

### Hover clips: uploaded GIF, WebP or video

For painted or filmed motion (a swirling portal, a flickering torch), the
user uploads the file to their **Studio**, not through an image field. Write
it as an **image object** in the `src` of an `Image` or `ImageHeader`:

```json
{ "url": "<poster url>",
  "animation": { "kind": "animated_gif", "posterUrl": "<poster url>",
                 "mp4Url": "<mp4 url>", "webmUrl": "<webm url>" } }
```

- For a **GIF or WebP** uploaded to the Studio, use `kind: "animated_gif"`.
  Its addresses share one id: `…/studio/<user>/images/<id>.poster.jpg`,
  `…/images/<id>.mp4` and `…/images/<id>.webm`. `webmUrl` is optional.
- For a **video** uploaded to the Studio, use `kind: "generated_video"`, with
  `mp4Url` set to its `…/studio/<user>/videos/<id>` address. A Studio video
  has no poster of its own, so ask the user for a still image to use as
  `url` and `posterUrl`.
- A file's own `image` can hold the same object, and then
  `{ "$state": "/image" }` plays it the same way.

The clip shows its poster, starts when the pointer enters its box, loops
muted, and goes back to the poster when the pointer leaves. Choose a poster
(the first frame of a GIF) that looks finished on its own.

Ask the user for the Studio addresses; never guess an id. All of it must be
hosted by Craft.

### Animated figures (a character in a scene)

Users often want a character that moves: idling, breathing, hair in the
wind. Before you plan one, know this:

**Uploaded clips lose transparency.** A transparent GIF or WebP uploaded to
the Studio comes back as an MP4 and WebM with a solid background (white from
a WebP, black with a jagged edge from a GIF). So a moving figure cannot be laid
over a separate background picture. Don't promise it, and don't try
`mix-blend-screen` to hide the black: it turns the character see-through.

There are two routes that work. The Showcase's **Animated figures** row shows
both with the same character (`fig-baked`, `fig-live`).

**1. Baked scene (most reliable).** The user composites the character into
the background in their animation tool and uploads one video to the Studio.
Write it as a hover clip (`kind: "generated_video"`). Upload a sharp still
of the first frame with `craft image upload` and use it as `url` and
`posterUrl`, because the poster is what most players see most of the time.
A large video (the Showcase's is 1440 px, 4 MB) only downloads when someone
hovers, but keep it as small as looks good.

**2. Live layers (a figure that bobs, no video).** Stack still layers in one
`relative overflow-hidden` box, back to front, each `absolute inset-0`:

| Layer | Element | Moves by |
| --- | --- | --- |
| Background | Stack with `bgImage` (`cover`) | Still |
| Mist | `Image`, a transparent PNG | Still (it drifted as inline SVG; that is refused now) |
| Figure | `Image`, a **transparent still** uploaded with `craft image upload` (it keeps its alpha) | `animate-prelude-float`: a 5 px bob every 5 s |
| Fireflies | `Image`, a transparent PNG, `pointer-events-none` | Still (they twinkled as inline SVG) |

Only the figure moves in the Showcase. The fireflies could twinkle again:
split them into two or three transparent PNGs, each with
`motion-safe:animate-pulse` and its own `delay-*`, so they breathe in turn
and stand still for players who asked for reduced motion (see "Always-on
motion"; untested on the Showcase).

- **`animate-prelude-float`** is a compiled class that gently bobs anything
  up and down. It already stops for players who ask for reduced motion.
- **Hide the bob's edge.** If the figure is cut off at the bottom of the box,
  lifting it shows a hard line across the body. Add `translate-y-2` to push
  it 8 px down first; the 5 px lift then stays hidden.
- **Layers in front of the figure** need `pointer-events-none` so they don't
  block clicks.
- Ask the user for the figure as a transparent PNG or WebP, framed the same
  size as the background, so `inset-0` lines them up.

The live route can't animate the figure itself (no blinking, no hair
movement). If the user needs that, use the baked scene.

## Images load lazily

Images below the fold load only when scrolled into view. A user glancing at
the top of a sheet may report a frame or icon as missing when it simply has
not loaded. Ask them to scroll to it before concluding it is broken.
