---
name: Layout Codex — Sizing, Scrolling and Wrapping
description: How wide a Craft sheet really is, how to make columns sit side by
  side and stack on narrow screens, and how to make a box that scrolls. Read
  before building multi-column layouts.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-12da92ffd601
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Sizing, Scrolling and Wrapping

## How wide a sheet is

A file's sheet is never wider than about **656–672 px**, even on a large
monitor. It is often narrower:

- the in-game sidebar shows it at roughly 450–590 px;
- phones narrower still.

Design for a maximum of about 660 px, and make the layout adapt **downward**.

## Columns that wrap

Side-by-side columns that stack when there is no room:

```json
"sc-wrap": { "type": "Stack",
  "props": { "direction": "horizontal", "gap": "md", "align": "stretch" },
  "children": ["sc-col-main", "sc-col-side"] },
"sc-col-main": { "type": "Card",
  "props": { "title": "Main column", "className": "w-3/5 grow min-w-0" }, "children": ["…"] },
"sc-col-side": { "type": "Card",
  "props": { "title": "Side column", "className": "w-48 grow" }, "children": ["…"] }
```

*Showcase: `sc-wrap`.*

- Horizontal Stacks wrap **by default** (`flex-wrap`).
- Each column starts at a basis (`w-3/5`, `w-48`) and `grow`s into spare room.
- When the row is narrower than the bases plus the gap, the second column
  drops underneath and both take the full width.
- In the Showcase the break comes at about 510 px: three fifths of the row,
  plus 12rem, plus the gap.
- `min-w-0` lets a column shrink below its content's natural width instead of
  overflowing.

**Tuning the break point.** A fractional basis (`w-3/5`) lowers the width at
which wrapping happens. A fixed basis (`w-48`) sets a floor. To change the
break, change the bases, not the gap.

**Don't set `wrap: false`.** On a horizontal Stack it renders
`@container flex-col @md:flex-row`: a row above 448 px and a **column** below,
which squeezes `flex-1` children to nothing on phones. Leave `wrap` unset. For
a row that must never wrap, add `flex-nowrap` to its `className` instead, and
`shrink-0` to children that must keep their width.

**Why not `sm:` / `md:` classes.** Those respond to the browser window, not the
sheet. On a wide monitor the window is wide even when the sheet sits in a
450 px sidebar, so `md:flex-row` stays on where it should be off. Wrapping by
basis follows the sheet's real width everywhere, and so do the container-query
classes in **Mobile and Narrow Screens**, which also switch grids from 3
columns to 2, swap a card grid for a list, and show or hide parts by width.

## A box that scrolls

Cap the height and let the content scroll:

```json
"sc-scroll": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "bgColor": "rgba(0, 0, 0, 0.25)",
             "className": "max-h-40 overflow-y-auto px-3" },
  "repeat": { "statePath": "/_tiles", "key": "slug" },
  "children": ["scroll-row"] }
```

*Showcase: `sc-scroll`.*

- Put `repeat` on the scrolling Stack itself; the rows then render inside it.
- Compiled caps include `max-h-20 28 32 40 44 48 56 64 72 80 96` and several
  `max-h-[…]` values. Check the class list.
- The scrollbar is themed by the app.

**A column that scrolls beside a taller one.** To make a side list exactly as
tall as its neighbour and scroll the rest:

1. Make the side column `relative` with a minimum height (`min-h-[30rem]`).
2. Place the list inside it in an `absolute inset-0 overflow-y-auto` Stack.
3. Absolute content adds no height, so the neighbour sets the row height and
   the list scrolls within it.

## Grids

- `Grid` takes `columns` 1–12. Children span with the compiled
  `col-span-2 3 4 5 7 8 full` and `row-span-2 4`.
- `auto-rows-fr` makes every row the same height. One oversized cell then
  stretches every row, so keep cell content inside its span.
- `columns` is written as an inline style, so it is the same at every width.
  No class can change it. A grid that changes its column count is a `Stack`
  with grid classes; see **Mobile and Narrow Screens**.
- A 4- or 5-column grid of tiles reads well down to phone width. Below that,
  tiles shrink rather than wrap. Keep the content inside a tile small (a
  picture, one line of text).

## Things that throw width off

- An inline-editable `Text` carries negative horizontal margins (about
  `-mx-3`). A literal `Text` placed just left of it can be covered by its edit
  box. Give the literal one `relative z-10`.
- Text set `whitespace-nowrap` forces its column wider. Use it only on short
  labels.
