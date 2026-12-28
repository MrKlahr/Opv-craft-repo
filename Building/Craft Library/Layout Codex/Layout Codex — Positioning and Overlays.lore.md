---
name: Layout Codex — Positioning and Overlays
description: How to place one layout element on top of another (badges, frames,
  overlays, art behind content), keep a box at a fixed shape, and position
  things exactly over artwork. Absolute positioning works in Craft layouts.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-0eb495e2b1ee
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Positioning and Overlays

Layout elements are not limited to a flat flow of stacks and grids. `relative`,
`absolute`, `inset-*`, `z-*` and `pointer-events-*` are compiled, so any element
can sit on top of another.

## The overlay pattern

A parent `Stack` with `relative`, and children with `absolute`:

```json
"tile-disc": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": "relative w-full aspect-square" },
  "children": ["tile-clip", "tile-ring", "tile-featured", "tile-qty"]
},
"tile-ring": {
  "type": "Image",
  "props": { "src": "<ring image url>", "alt": "", "size": "full",
             "className": "absolute inset-0 pointer-events-none" },
  "children": []
},
"tile-qty": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "none",
             "className": "absolute bottom-0 right-1 pointer-events-none" },
  "children": ["tile-qty-num"]
}
```

*Showcase: `tile-disc` and its children.*

Rules that make it work:

- **The parent needs a size.** Absolute children take up no space. If every
  child is absolute, give the parent a size: `w-full aspect-square`, or an
  in-flow child that sets the height.
- **Later siblings paint on top.** Without `z-*`, the last child in `children`
  is drawn above the earlier ones. Use `z-10` to lift one explicitly, and `-z-10`
  to push art behind content.
- **Overlays must let clicks through.** Put `pointer-events-none` on any overlay
  that covers something clickable (a frame over a reference card, a number over
  a tile). Put `pointer-events-auto` back on a child of the overlay that should
  be clickable itself.
- **Mind built-in menus.** A reference card's own menu sits at `z-10`. A frame
  at `z-10` or above hides it; keep decorative frames at `z-0`, or simply
  earlier in the order.

## A translucent badge only looks "behind"

A `Badge` with a `color` gets a tinted text and outline but a **transparent
background**. Over artwork it looks as if it sits behind the art even when its
z-index is higher. Back it with a solid pill:

```json
"tile-featured-pill": {
  "type": "Stack",
  "props": { "direction": "horizontal", "gap": "none",
             "bgColor": "rgba(16, 13, 10, 0.9)", "rounded": "full" },
  "children": ["tile-featured-badge"]
}
```

*Showcase: `tile-featured` > `tile-featured-pill` > `tile-featured-badge`.*

## Boxes with a fixed shape

Any `Stack` can hold a ratio with `aspect-*`: `aspect-square`, `aspect-video`,
`aspect-[3/4]`, `aspect-[4/3]`, `aspect-[2/1]`, `aspect-[3/1]`, `aspect-[16/9]`,
`aspect-[14/5]` and others (see the class list).

**A centred child collapses.** A `w-full aspect-square` box inside a Stack with
`align: "center"` gets zero width, because centring sizes children to their
content and the box has none. Use `align: "stretch"` on the parent and centre
text with `text-center` instead.

## Placing things exactly over artwork

Arbitrary percentage offsets (`left-[30%]`) are not compiled, so an element
cannot be dropped at a coordinate. Two methods work instead.

**Spacer boxes.** Stack invisible boxes of known shape above the element you
want to place. A spacer with `w-full aspect-[3/1]` is exactly one third of the
width tall, so the next element starts one third of the width down, at any
sheet width. Combine fractional widths and compiled aspects to land text or a
portrait inside a window in frame art. Choose the layout first, then crop the
art to match the spacer arithmetic.

**A grid of cells.** A `Grid` with `columns: 12`,
`className: "relative aspect-[3/4] auto-rows-fr gap-0"` makes a board of
equal cells. Fill the cells you don't need with empty spacer elements, and use
the compiled `col-span-*` and `row-span-*` to size the ones you do. Every cell
stays proportional to the board's width.

## Art behind content

To lay artwork behind a block:

1. Make the block `relative`.
2. Make the art's container its **first** child, with
   `absolute inset-0 -z-10` (or `z-0`, with the content after it at `z-10`).
3. Give the content its own padding so it sits inside the art.

An absolute child takes no grid cell, so this also works inside a `Grid`.

## Text inside a sized box

To centre text inside a shape (a plaque, a medallion):

- Use a `relative` Stack holding an in-flow spacer that sets the size.
- Add a second child with `absolute inset-0`, `justify: "center"` and
  `align: "center"`, holding the text.

The spacer keeps the shape at every width, and the text stays centred in it.
