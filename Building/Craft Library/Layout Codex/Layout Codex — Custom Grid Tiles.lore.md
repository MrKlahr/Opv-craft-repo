---
name: Layout Codex — Custom Grid Tiles
description: How to customise the items of a FileReferenceGrid — round tiles
  that stay editable, frames, names that wrap, metadata moved out of the card,
  badges, more than three columns, tiles that shrink into a grid as the list
  grows (one large crest, then a pair, then 2×2, 3×3) — either by masking the
  real grid or by giving each item its own one-item grid inside a repeat. Read
  before saying a grid item cannot be changed, and before building a second grid
  just for editing.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-83c3c5d0aeca
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Custom Grid Tiles

## What can't be changed, and what can

A `FileReferenceGrid` draws its cards itself. The card's markup is closed to
the layout: `className` on the grid lands on a wrapper above the cards, and
there is no prop for card shape. So these statements are true **of the
grid's own cards**:

- the card can't be restyled from outside;
- the card can't be made round by a prop;
- its title and metadata sit where the grid puts them.

None of them limits the **sheet**, because a layout never has to style the
card from outside. It can paint over the card, or own the cell instead.

## Pick one of two moves

| | Mask the real grid | One grid per item |
| --- | --- | --- |
| Add, remove, edit metadata | Yes, in place | No; needs a second, ordinary grid somewhere |
| Round, hex, triangle or framed tiles | Yes | Yes |
| Name and a value under the tile | Yes, one line each | Yes, and names can wrap |
| Per-item scale, badges, captions | Overlays only | Anything |
| Columns | 3 at most | Any |

Use **one** of them for a list. When the list must be editable on the sheet,
mask the real grid and don't build a second grid for editing. Use one grid
per item when the tiles are display only, or when they need long wrapping
names, per-item scaling, or more than three columns.

## Editable shaped tiles: mask the real grid

The real `FileReferenceGrid` stays the only grid, with its add control, its card
menu (the **⋮** on hover: open, replace, remove) and its metadata dialog. Lay
a **mask** over each card's square image: an image whose corners are painted
in the panel's background colour and whose middle is a transparent hole. The
card shows through the hole (a circle, hexagon, triangle, or any outline you
can draw), and its corners disappear into the panel. Below the image, an
opaque **caption strip** covers the card's own title and metadata and shows
your own text instead: the name and one more value.

*Showcase: `sc-rings-block` (`sc-rings-panel` > `sc-rings-wrap` >
`sc-rings-grid` + `sc-rings-masks`). The pattern comes from Skybride's
character sheet (the paper-doll equipment slots and the Path ring). The
Showcase cycles circle, hex and triangle across the items to show the range;
a real sheet normally uses one shape.*

### A single slot

For one reference field, wrap it in a one-item list, the way an equipment
slot does. Put the grid and its masks in a square box:

```json
"slot-ring": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "justify": "center",
             "className": "w-full aspect-square overflow-hidden relative" },
  "children": ["slot-grid", "slot-mask", "slot-mask-empty"] },
"slot-grid": { "type": "FileReferenceGrid",
  "props": { "items": [{ "$state": "/slotHead" }], "referenceField": null,
             "fileTypeSlug": "gear", "columns": 1, "size": "sm",
             "imageAspectRatio": "square", "titlePosition": "hidden",
             "emptyState": "+", "addNewVariant": "inline" },
  "children": [] },
"slot-mask": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<mask>", "bgImageFit": "cover",
             "className": "absolute inset-0 z-0 pointer-events-none" },
  "visible": { "$state": "/slotHead" },
  "children": [] },
"slot-mask-empty": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<empty mask>", "bgImageFit": "cover",
             "className": "absolute inset-0 z-0 pointer-events-none" },
  "visible": { "$state": "/slotHead", "not": true },
  "children": [] }
```

The filled mask shows while the slot holds something. The empty mask is
fully opaque, with a faint ring and a **+**, and covers the grid's add tile
while the slot is empty. A click on it goes through to the add tile.

`justify: "center"` on the slot box matters. The empty grid's add tile is
only about 88px tall. Centred, it sits under the **+**, where people click.
Without it, the tile hugs the top of the box, and clicks low in the slot hit
nothing.

### A paper doll

A paper doll is just several single slots around a figure. Each slot is its
own single-reference field (`slotHead`, `slotBody`, `slotFeet`,
`slotMainHand`, `slotOffHand`, `slotRing`), each with the same reference
filter so its picker offers only the right files.

```
sc-doll-panel   Stack horizontal, align "stretch", bgColor "#16120e", p-4
├─ pd-left      Stack vertical, gap md, w-1/4 shrink-0   → pd-head, pd-body, pd-feet
├─ pd-figure    Stack, relative flex-1 min-w-0           → pd-figure-male, pd-figure-female
└─ pd-right     Stack vertical, gap md, w-1/4 shrink-0   → pd-main-hand, pd-off-hand, pd-ring

pd-head         Stack vertical, gap sm, align "stretch"  → pd-head-box, pd-head-label
pd-head-box     Stack, justify "center", relative w-full aspect-square overflow-hidden
                → pd-head-grid, pd-head-frame, pd-head-empty
```

*Showcase: `sc-doll-block`.*

- **No positioning needed.** Two columns of slots and a figure between them,
  in one horizontal `Stack`. `align: "stretch"` makes the figure as tall as
  the slot columns, and `bgImageFit: "contain"` keeps it in proportion.
- **The slots are square here**, with a square frame mask (rounded corners
  painted in the panel colour) and a dashed empty mask. Any mask shape from
  this guide works.
- **The figure is a layer per silhouette** inside `pd-figure` (a
  `relative` Stack). Each layer is an `absolute inset-0` Stack with the art
  in `bgImage` and `bgImageFit: "contain"`, shown by a `visible` condition.
  See the next section.
- `pd-*-label` is a plain `Text` under each slot.
- **Keep it to a handful of slots.** At `w-1/4`, three slots per side fill
  the panel's height. More slots means smaller squares, or a second row of
  slots under the figure.

### Choosing the figure: male or female silhouette

Stack one layer per silhouette in the figure box and show exactly one.

```json
"pd-figure": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "relative flex-1 min-w-0" },
  "children": ["pd-figure-male", "pd-figure-female"] },
"pd-figure-male": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<male art url>", "bgImageFit": "contain",
             "className": "absolute inset-0 pointer-events-none" },
  "visible": { "$state": "/_dollFigure", "eq": "male" },
  "children": [] },
"pd-figure-female": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<female art url>", "bgImageFit": "contain",
             "className": "absolute inset-0 pointer-events-none" },
  "visible": { "$state": "/_dollFigure", "eq": "female" },
  "children": [] }
```

The choice is made **once**, in a computed field, not in the conditions:

```json
"_dollFigure": { "type": "string",
  "expression": "['female', 'f', 'woman', '♀', '♀️'].includes(string($self.gender ?? '').trim().toLowerCase()) ? 'female' : 'male'" }
```

*Showcase: `pd-figure`, `pd-figure-male`, `pd-figure-female`, the
`_dollFigure` field, and the editable Gender line above the doll (try
"Female", "f", "male", or nothing).*

**Test against whatever decides gender on the sheet you are building.** The
Showcase's free-text `gender` field is a stand-in. Before writing the
expression, read the character type's schema and find the real field:

- **An `enum`** (`"Female"`, `"Male"`, `"Nonbinary"`, …): compare to the exact
  enum values, `$self.gender === 'Female' ? 'female' : 'male'`. No spelling
  list is needed.
- **Free text**, as in Skybride and the Showcase: normalise with
  `string(...).trim().toLowerCase()` and match a list of spellings, as above.
- **Something else** decides the body (a `bodyType` field, the race, a
  referenced file): read that instead, with `load()` for a reference
  (`load($self.race)?.bodyType`).
- **No such field:** ask the user what should pick the figure, or offer one
  silhouette only. Don't add a gender field just for the paper doll without
  asking.

Rules that keep it working:

- **One default.** Every value that doesn't match goes to the default figure
  (here `male`), including a blank field, so exactly one layer always shows.
  Never write two conditions that can both be false.
- **Match whole values, not substrings.** `'female'.includes('male')` is
  true. Testing whether the text contains "male" would give women the male
  figure. Compare complete normalised values.
- **More figures** are more values and more layers: return `'nonbinary'`,
  `'child'` or `'beast'` from the expression and add one layer for each.
- **Custom art first.** Skybride also lets a character upload its own figure
  (an image field, `paperDollArt`). Put that check first in the expression,
  `$self.paperDollArt ? 'custom' : ...`, and add a layer with
  `"bgImage": { "$state": "/paperDollArt" }` shown on `'custom'`.

Skybride writes the same logic directly in the `visible` conditions instead,
repeating each spelling:

```json
"visible": { "$and": [
  { "$or": [{ "$state": "/gender", "eq": "female" }, { "$state": "/gender", "eq": "Female" },
            { "$state": "/gender", "eq": "FEMALE" }, { "$state": "/gender", "eq": "♀" }] },
  { "$state": "/paperDollArt", "not": true } ] }
```

with the male layer as the mirror image (`neq` on every spelling, combined
with `$and`). It works, but each new spelling or figure must be added to
every layer in two forms. The computed field keeps the list in one place.

Silhouette art should be tall, with a **transparent background** (PNG or
WebP), so `contain` can centre it on any panel colour. The Showcase's two
silhouettes are uploaded PNGs.

### A list

For an array, put an overlay `Grid` with the **same column count** over the
real grid, repeating one cell per row. Each overlay cell is a square **face**
(the masks) above a **caption** strip:

```json
"sc-rings-panel": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgColor": "#16120e", "className": "p-4" },
  "children": ["sc-rings-wrap"] },
"sc-rings-wrap": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "relative w-full" },
  "children": ["sc-rings-grid", "sc-rings-masks"] },
"sc-rings-grid": { "type": "FileReferenceGrid",
  "props": { "items": { "$state": "/specimens" }, "referenceField": "item",
             "fileTypeSlug": "layout-demo", "columns": 3, "size": "sm", "label": null,
             "imageAspectRatio": "square", "titlePosition": "bottom", "metadataPosition": "below",
             "metadataFields": [{ "name": "quantity", "type": "number", "label": "Quantity" },
                                { "name": "featured", "type": "boolean", "label": "Featured" }],
             "addNewVariant": "aside", "showAddNewOnHover": false },
  "children": [] },
"sc-rings-masks": { "type": "Grid",
  "props": { "columns": 3, "className": "absolute inset-0 pt-10 gap-3 auto-rows-fr pointer-events-none" },
  "repeat": { "statePath": "/_rings" },
  "children": ["ring-cell"] },
"ring-cell": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "w-full h-full" },
  "children": ["ring-face", "ring-caption"] },
"ring-face": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "relative w-full aspect-square shrink-0" },
  "children": ["ring-mask-circle", "ring-mask-hex", "ring-mask-tri"] },
"ring-mask-hex": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<hex mask>", "bgImageFit": "cover",
             "className": "absolute inset-0 z-0 pointer-events-none" },
  "visible": { "$item": "shape", "eq": "hex" },
  "children": [] },
"ring-caption": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "align": "center", "bgColor": "#16120e",
             "className": "flex-1 min-h-0 w-full pt-1 overflow-hidden" },
  "children": ["ring-name", "ring-rarity"] },
"ring-name": { "type": "Text",
  "props": { "text": { "$item": "name" }, "variant": "body", "color": "#e8e0d4",
             "className": "w-full truncate text-center text-sm leading-5" },
  "children": [] },
"ring-rarity": { "type": "Text",
  "props": { "text": { "$item": "rarity" }, "variant": "caption", "color": "#a89c8c",
             "className": "uppercase tracking-wider text-[11px]" },
  "children": [] }
```

The circle and triangle masks follow the same pattern as the hex one. With
one shape, drop the `visible` test and keep a single mask.

The overlay repeats a computed array with exactly one row per stored row.
Each row carries what the caption shows, read from the referenced file with
`load()`, and here the shape:

```
($self.specimens ?? []).map((s, i) => ({
  shape: ['circle', 'hex', 'triangle'][i % 3],
  name: load(s.item)?.name ?? null,
  rarity: load(s.item)?.rarity ?? null
}))
```

What makes it line up and stay usable, all checked in the browser:

- **The card's shape.** With `imageAspectRatio: "square"`, the card is a
  square image with its title strip (32px, `titlePosition: "bottom"`) and
  metadata row (25px, `metadataPosition: "below"`) under it. That leaves room
  for a two-line caption. For a bare square with no caption, set both to
  `"hidden"`; the caption then has no height and can be left out.
- **The face is the top square.** `w-full aspect-square shrink-0` matches the
  card's image exactly; the caption takes the rest of the cell (`flex-1`).
- **Rows the same height as the cards.** The overlay `Grid` gets
  `auto-rows-fr` and the cell gets `h-full`. The overlay fills the grid's
  height (`absolute inset-0`), so its rows divide that height evenly. That
  only matches when **every cell of the real grid is a card**, which is why
  the add control goes beside the grid (next point). Without a caption,
  `content-start` works instead.
- **The add button goes beside the grid, not in it.** With
  `addNewVariant: "inline"`, the add tile takes a grid cell. When it lands
  alone in a new row it is only about 84px tall, not card height. The grid
  gets shorter than the overlay expects, the equal rows shrink, and the
  masks and captions slide up over the wrong cards. `addNewVariant: "aside"`
  draws one **+ Add** button in a header row above the grid instead. That
  header is 40px (a 32px row plus an 8px margin) whether or not there is a
  `label`, so the overlay gets `pt-10` to start where the cards start. Keep
  `label: null`; a label can make the header taller.
- `showAddNewOnHover: false` keeps the **+ Add** button visible on desktop,
  so the header never changes height.
- **Same spacing.** The grid's cells sit `gap-3` apart. Give the overlay
  `Grid` `className: "gap-3"` rather than a `gap` prop.
- **The caption hides the card's own title and badges.** That is safe: a
  click on them, like a click anywhere on the card, opens the file. Quantity
  and the other metadata are edited from the card's **⋮** menu.
- **Captions are one line each.** The name uses `truncate`; a name too long
  for the tile ends in an ellipsis. If names must wrap, use one grid per item
  instead.
- **`pointer-events-none`** on the overlay and every mask, so clicks reach
  the cards underneath.
- **`z-0` on the masks.** The card's **⋮** menu button is `z-10`, so it
  appears above the mask on hover, in the masked corner, and stays clickable.
  Don't raise the masks above `z-10`.
- **The corners must match what is behind them.** Put the grid on a panel with
  an explicit `bgColor` (`#16120e` here) and paint the mask corners in the
  same colour. The default sheet background changes with the user's theme, so
  never rely on it.
- Three columns at most: the overlay must match the grid, and the grid clamps
  at 3.

### Making the masks

Draw them as SVG, render them to square transparent PNGs and upload them
(see "Drawn art: SVG source, PNG upload" in **Images and Frames**; inline SVG
data URIs are refused now). The Showcase's are 512×512. The ring mask: a full
square in the panel colour with a circular hole cut out by
`fill-rule='evenodd'`, plus a ring stroke:

```
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>
  <path fill='#16120e' fill-rule='evenodd' d='M0 0H100V100H0ZM50 4A46 46 0 1 0 50 96A46 46 0 1 0 50 4Z'/>
  <circle cx='50' cy='50' r='46.5' fill='none' stroke='#c9a45c' stroke-width='2'/>
</svg>
```

The empty mask, for a single slot's add tile: the same square, filled solid,
with a faint ring and a plus:

```
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>
  <rect width='100' height='100' fill='#16120e'/>
  <circle cx='50' cy='50' r='46' fill='#1e1913' stroke='#c9a45c' stroke-opacity='0.45'/>
  <path d='M43 50H57M50 43V57' stroke='#c9a45c' stroke-opacity='0.6' stroke-width='1.2'/>
</svg>
```

**Other shapes** change only the outline. Put the same outline in the hole
(after `M0 0H100V100H0Z` in the mask's path) and in the stroke:

| Shape | Outline (inside a 100×100 box) |
| --- | --- |
| Circle | `M50 4A46 46 0 1 0 50 96A46 46 0 1 0 50 4Z` |
| Hexagon, point up | `M50 4L89.84 27V73L50 96L10.16 73V27Z` |
| Triangle, point up | `M50 5L96 90H4Z` |

For example, the hex mask:

```
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>
  <path fill='#16120e' fill-rule='evenodd' d='M0 0H100V100H0ZM50 4L89.84 27V73L50 96L10.16 73V27Z'/>
  <path d='M50 4L89.84 27V73L50 96L10.16 73V27Z' fill='none' stroke='#c9a45c' stroke-width='2'/>
</svg>
```

In an empty triangle, move the plus down to the triangle's centre
(`M43 62H57M50 55V69`). Other closed outlines (a diamond, a shield) are the
same technique but have not been tried in the Showcase. Keep the outline
inside the box. Pointed shapes show less of the image, so the art's subject
should sit in the middle.

Render each one square, at 4× or so the tile's size, and put the uploaded
URL in `bgImage`. The Showcase's `ring-mask-circle`, `ring-mask-hex` and
`ring-mask-tri` hold the uploaded masks. Painted art works the same way (a
square PNG or WebP with a transparent hole and coloured corners); Skybride
uses painted frames.

### Painted border art

A mask doesn't have to be a drawn SVG. Painted border art works the same
way, as long as the mask image does both jobs: it carries the border, and it
fills everything **outside the border's inner edge** with the panel colour,
so the card only shows through the middle.

The package includes nine painted borders (three styles × three shapes),
each in two versions:

- **Plain (no corner fill):** just the border, transparent inside and out.
  Use it for read-only tiles, over art, on any background, or as the
  starting point for a new mask.
- **Card mask:** the same border with everything outside its inside filled in
  `#16120e`, the Showcase's panel colour. Lay it over a card exactly like the
  drawn masks.

| Style | Shape | Plain (no corner fill) | Card mask (`#16120e` panel) |
| --- | --- | --- | --- |
| Sci-fi | Circle | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/2e4c08cb-79e6-454c-b66e-59a8f50f0d96` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/7178470b-2b7d-4dc8-b915-2a9efc29e314` |
| Sci-fi | Hexagon | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/f8c8c4dc-9f42-45dc-aa7b-20d61a6ac6e4` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/c5b70bd1-1294-4d31-b130-9b6586936769` |
| Sci-fi | Triangle | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/f746ea8b-f96a-475b-b8de-9189f5549863` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/6f92c8f4-4ba8-4613-9578-a332495f071c` |
| Medieval | Circle | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/39337e0d-6fe5-4d7b-a3ee-bd99eb2c4e75` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/61616cc9-e177-47ee-9ef2-9676c30556a9` |
| Medieval | Hexagon | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/7641234a-f573-40e5-9f25-2ce542ff216d` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/93927b61-48ce-46c9-8b2c-76aab9e475a3` |
| Medieval | Triangle | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/91ed5ef5-bc49-4519-82ac-78368e3362c6` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/9c5a943d-f970-43d3-a29b-b82899cb85a0` |
| Sleek | Circle | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/dc847f04-1c6d-4028-8829-59b4a5cc4088` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/d8f00772-8320-499e-bfdf-53234b0272bb` |
| Sleek | Hexagon | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/fb987ed9-b644-4764-9352-5d3a039ddd24` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/f7539436-11d9-435d-a8b5-68746990d936` |
| Sleek | Triangle | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/9922a14d-6bc4-495d-93cd-097f612bca36` | `https://media.craftrpgs.com/projects/01a12ec3-eda4-7f78-a9ca-69bf0d1086dc/images/172aee74-3af5-492a-8d21-d1b5ebcd5dcb` |

*Showcase: the Tiles tab. The editable tiles mix the drawn masks and these
card masks (`ring-art-<style>-<shape>`), and the **Border art library**
block (`sc-borders-block`) shows all nine plain borders, labelled.*

To mix styles in one grid, give each row a `style` as well as a `shape`, and
show the mask whose two values match:

```
($self.specimens ?? []).map((s, i) => ({
  shape: ['circle', 'hex', 'triangle'][i % 3],
  style: ['svg', 'scifi', 'medieval', 'sleek'][i % 4],
  ...
}))
```

```json
"ring-art-medieval-hex": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<medieval hexagon card mask>",
             "bgImageFit": "cover", "className": "absolute inset-0 z-0 pointer-events-none" },
  "visible": { "$and": [{ "$item": "style", "eq": "medieval" }, { "$item": "shape", "eq": "hex" }] },
  "children": [] }
```

A real sheet would usually pick one style for the whole grid, or pick it from
data (rarity, faction, element) the same way.

**Plain borders on read-only tiles.** A plain border has no corner fill, so
something else must hide the square card's corners:

- **Circle:** clip the card with `rounded-full overflow-hidden` and lay the
  plain circle on top, exactly like `tile-clip` + `tile-ring` in
  "Round tiles (one grid per item)" below. Works on any background.
- **Hexagon and triangle:** no compiled class can clip to those shapes (there
  is no `clip-path` or `mask`). Either use the card mask on a matching panel,
  or keep the picture smaller than the shape: put the card in a box that fits
  inside the border's opening (roughly the middle 55% for a hexagon, a
  smaller box low in the middle for a triangle) and lay the plain border over
  the whole tile. That inset layout has not been built in the Showcase yet,
  so check it with the user.

**The card masks only suit a `#16120e` panel.** Their outside is painted in
that colour. On a different panel, put the grid on a `#16120e` panel as the
Showcase does, or make new masks from the plain borders with the new colour:
fill everything outside the border's inner line, leave the inside
transparent, and keep the border on top. Drawn masks are the quick
alternative: their colour is one value in the SVG source, so a new panel
colour is an edit and a re-render.

### Why not `rounded-full`?

`**:rounded-full` on the grid does make every card round. But the card clips
its own contents, and the **⋮** menu sits in the card's top-right corner,
outside the circle. It gets cut off, and with it the way to remove an item.
Masking keeps the corner, and the menu, in place.

## The core move: one grid per item

Put `repeat` on a `Grid` over the array, and give each cell a
`FileReferenceGrid` that holds exactly **one** item:

```json
"sc-tiles": {
  "type": "Grid",
  "props": { "columns": 4, "gap": "md" },
  "repeat": { "statePath": "/_tiles", "key": "slug" },
  "children": ["tile"]
},
"tile": {
  "type": "Stack",
  "props": { "direction": "vertical", "align": "stretch", "gap": "sm", "className": "text-center" },
  "children": ["tile-disc", "tile-name"]
},
"tile-card": {
  "type": "FileReferenceGrid",
  "props": {
    "items": [{ "$item": "slug" }],
    "fileTypeSlug": "layout-demo",
    "referenceField": null,
    "columns": 1,
    "size": "sm",
    "imageAspectRatio": "square",
    "titlePosition": "hidden",
    "metadataPosition": "hidden",
    "showAddNew": false
  },
  "children": []
}
```

*Showcase: `sc-tiles` and everything under `tile`.*

- `items: [{ "$item": "slug" }]` puts the current row's reference into a
  one-item list. `$item` works inside `items`.
- When the array holds plain references rather than objects, use
  `[{ "$item": "" }]` for the whole item.
- The card still opens the file when clicked.
- Everything else in the cell is an ordinary layout element: frames, captions,
  badges, overlays, per-item visibility.

**These tiles are display only.** The one-item grids have `showAddNew: false`,
so they can't add or remove. If the list must also be editable on this sheet,
either mask the real grid instead (above) or put one ordinary
`FileReferenceGrid` over the same field elsewhere, for example a collapsed
`Collapsible` titled "Edit list" or another tab. Don't show two full grids of
the same list side by side. In the Showcase, the editable round tiles
(`sc-rings-block`) edit the same `specimens` list these tiles display.

## Round tiles (one grid per item)

1. A disc Stack with `relative w-full aspect-square`.
2. Inside it, a clip Stack with `absolute inset-0 rounded-full overflow-hidden`,
   holding the one-item grid.
3. Optionally, a ring image over it: an `Image` with
   `absolute inset-0 pointer-events-none`. Draw the ring with a transparent
   inside **and** outside, so it works on any background.

*Showcase: `tile-disc`, `tile-clip`, `tile-ring`.*

The parent `tile` must use `align: "stretch"`. With `align: "center"`, the
`w-full aspect-square` disc collapses to zero width.

**Trap: inherited square corners.** If an ancestor carries `**:rounded-none`
(some sheets use it to square off tabs), it beats `rounded-full` on every
descendant, and the clip turns square. Then either move that class, or draw
the circle with art: a mask whose corners are filled with the background
colour hides the square card underneath, exactly as in the editable round
tiles above. Masks don't depend on `rounded-*`, so they work on sheets that
square everything off.

## Names that wrap

A grid card's title is always truncated with an ellipsis, with no tooltip.
Hide it (`titlePosition: "hidden"`) and put a `Text` bound to the row's name
under the disc. `Text` wraps. *Showcase: `tile-name`.*

The row needs the name. If the array holds only references, use a computed
array that reads each name with `load()`. That is one hop over the file's own
references, which the server accepts:

```
($self.specimens ?? []).filter(s => s.item).map(s => ({
  slug: s.item?.slug ?? s.item,
  name: load(s.item)?.name ?? null
}))
```

## Moving metadata

The grid's own props move the built-in parts:

- `titlePosition`: `bottom` (default), `top`, `overlay`, `hidden`.
- `metadataPosition`: `inline` (default), `below`, `hidden`.
- `metadataFields` entries name the row's field with **`name`** (not
  `field`), plus `type` (`"number"`, `"string"`, `"boolean"`), and take
  `label` and `hidden: true` (editable in the card's dialog but not shown).
  An entry keyed `field` is ignored, and no metadata appears.

For any other placement, hide it and draw it yourself from `$item`. For example,
a quantity in the corner:

```json
"tile-qty": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none",
             "className": "absolute bottom-0 right-1 pointer-events-none drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]" },
  "visible": { "$item": "quantity", "gt": 0 },
  "children": ["tile-qty-num"] },
"tile-qty-num": { "type": "FormattedNumber",
  "props": { "value": { "$item": "quantity" }, "color": "#f1e6cf", "className": "text-base font-semibold" },
  "children": [] }
```

Use `FormattedNumber` for read-only numbers. A `Text` bound with `$item`
renders as editable, and paints a dark box behind itself at rest.

**Keeping the real grid and overlaying it.** When the grid must stay as it is
(for its add and remove controls), keep it with `metadataPosition: "hidden"`.
Then lay a second `Grid` over it with the same column count and
`absolute inset-0 gap-3 content-start pointer-events-none`, repeating the same
array, and put the numbers in its cells. Wrap both in a `relative` Stack. This
is the same overlay as the ring masks, and the two combine: a mask cell can
hold a quantity badge too.

## More than three columns

`FileReferenceGrid` clamps `columns` to **3** with an inline style no class can
override. For four or more across, use the one-grid-per-item move with a
`Grid` of `columns: 4` (or 5). *Showcase: `sc-tiles` (4).* For a single row
of any length, repeat over a horizontal `Stack` with `flex-1 min-w-0` cells
instead. *Showcase: `sc-strip` (see **Styling One Item**).*

## Tiles that size themselves to the count

A panel of crests, portraits or icons that always fills the same box: one
item is shown large, two sit side by side, four make a 2×2 grid, and six or
nine make 3×3. The box never grows or shrinks, so the rest of the sheet stays
put however long the list is. Skybride's location sheet shows its factions
this way, as shields above the fold.

*Showcase: the **Tiles** tab, "Tiles that resize with the list"
(`sc-crest-block`, everything under `crest-`). Its stepper sets how many
specimens to show, so each size can be tried.*

**1. Choose the size from the count in the computed array.** Every row gets
the same class, picked from the array's length:

```
($self.faction ?? []).filter(f => f).map((f, i) => ({
  key: 'crest-' + i,
  name: load(f)?.name ?? '',
  image: load(f)?.image ?? null,
  card: [f],
  tileClass: (($self.faction ?? []).filter(f => f).length === 1 ? 'w-4/5'
           : ($self.faction ?? []).filter(f => f).length <= 4 ? 'w-1/2'
           : ($self.faction ?? []).filter(f => f).length <= 9 ? 'w-1/3' : 'w-1/4') + ' p-1'
}))
```

| Items | Class | Arrangement |
| --- | --- | --- |
| 1 | `w-4/5` | One large tile |
| 2 | `w-1/2` | A pair |
| 3–4 | `w-1/2` | 2×2 (three leaves one centred below) |
| 5–9 | `w-1/3` | 3×3 |
| 10+ | `w-1/4` | 4 across |

Expressions have no variables, so the count is written out each time it is
needed. A text size can follow the count the same way (`nameClass` in the
Showcase: `text-sm`, `text-xs`, `text-[11px]`).

**2. Repeat into a wrapping row, inside a fixed box.**

```json
"crest-box": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "justify": "center",
             "className": "w-full max-w-72 aspect-[4/5] mx-auto p-3 overflow-hidden" },
  "children": ["crest-row"] },
"crest-row": { "type": "Stack",
  "props": { "direction": "horizontal", "gap": "none", "justify": "center", "className": "w-full" },
  "repeat": { "statePath": "/_crests", "key": "key" },
  "children": ["crest-tile"] },
"crest-tile": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "align": "center",
             "className": { "$item": "tileClass" } },
  "children": ["crest-shield", "crest-name"] }
```

- The **box** has a fixed width and aspect, so its size never depends on the
  list. `justify: "center"` centres the tiles in it from top to bottom.
- The **row** is a horizontal Stack, which wraps by default, with
  `justify: "center"`, so a short last row is centred.
- Use `gap: "none"` and put spacing inside each tile (`p-1`). A gap would be
  added to the fractions, and `w-1/2 + w-1/2 + gap` no longer fits on one
  line.
- Check the tallest case fits: at 3×3, three rows of tiles plus names must be
  shorter than the box. The Showcase's 288 × 360 px box holds six with room to
  spare.
- The box can instead take its height from a neighbour, as in Skybride, where
  the faction column stretches beside a location picture (`align: "stretch"`
  on the row holding both).

**3. Build each tile from layers, with a click layer on top.**

```json
"crest-shield": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "relative w-full aspect-[9/10] overflow-hidden" },
  "children": ["crest-photo", "crest-frame", "crest-click"] },
"crest-photo": { "type": "Stack", "props": { "direction": "vertical", "gap": "none", "className": "absolute inset-0" },
  "children": ["crest-photo-img"] },
"crest-photo-img": { "type": "ImageHeader",
  "props": { "src": { "$item": "image" }, "title": null, "subtitle": null, "aspectRatio": null,
             "className": "h-full w-full rounded-none" } },
"crest-frame": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgImage": "<shield frame>", "bgImageFit": "cover",
             "className": "absolute inset-0 z-10 pointer-events-none" } },
"crest-click": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "absolute inset-0 z-20 opacity-0 overflow-hidden" },
  "children": ["crest-link"] },
"crest-link": { "type": "FileReferenceGrid",
  "props": { "items": { "$item": "card" }, "columns": 1, "size": "sm", "fileTypeSlug": "layout-demo",
             "referenceField": null, "showAddNew": false, "showAddNewOnHover": false,
             "titlePosition": "hidden", "metadataPosition": "hidden", "imageAspectRatio": "square" } }
```

- **Photo:** an `ImageHeader` with `h-full w-full` fills the shield. An
  `Image` keeps its own proportions instead.
- **Frame:** a shield drawn with its outside filled in the panel colour (a
  mask, as in "Making the masks" above). Put it in a Stack's **`bgImage`**
  with `cover`, and render it at the shield box's own ratio (9:10 here; the
  Showcase's is 720×800), so `cover` fills the box without cropping the
  outline. The Showcase's shield is drawn as SVG and uploaded as a PNG.
- **Click layer:** an invisible (`opacity-0`) one-item `FileReferenceGrid`
  over everything. Clicking the shield opens the file, as a normal card
  would.
- `card: [f]` in the computed row is the one-item list the click layer needs.

**The other way: one repeat per count.** Skybride builds the repeat three
times (`fac-one`, `fac-two`, `fac-many`), each with
`"visible": { "$state": "/_factionCount", "eq": 1 }` (or `eq: 2`, `gte: 3`)
and its own fixed width class. It needs a `_factionCount` computed number. It
takes more elements, but each count's tile can differ completely, for
example names only on the large shield. Use the computed class when the tiles
differ only in size.

Like every one-grid-per-item tile, these are display only. Keep an ordinary
`FileReferenceGrid` over the same field where the list is edited (Skybride
puts it in a collapsed "Edit factions" section).

## The add tile

The grid's inline "Add" tile takes a grid cell, which can leave a blank row.
`addNewVariant: "aside"` puts one small add button beside the grid label
instead, and takes no cell.

**What the picker offers is set by the schema, not the layout.** The add
picker lists files the reference field accepts, minus the ones already in the
list. To narrow it to some files of a type, give the field a reference filter
instead of `referencedFileTypeSlug`. The Showcase's `specimens[].item` accepts
only Layout Demo files whose `role` is `Specimen`, so the Showcase itself
never appears:

```json
"item": { "type": "string",
  "reference": { "targets": [{ "fileTypeSlug": "layout-demo",
    "filter": { "op": "eq", "left": { "scope": "target", "path": "role" },
                "right": { "scope": "literal", "value": "Specimen" } } }] } }
```

The filtered field can be an `enum`, text, number, boolean or reference on
the target file. A separate file type is not needed just to restrict a picker.
