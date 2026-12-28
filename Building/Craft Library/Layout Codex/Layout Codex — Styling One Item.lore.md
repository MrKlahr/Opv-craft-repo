---
name: Layout Codex — Styling One Item
description: How to make one item in a repeated list or grid look different —
  larger, dimmed, highlighted, animated, a different colour — using per-row
  bindings or gated variants. Read before saying list items can't be styled
  individually.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-234e92f869af
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Styling One Item

Inside a `repeat`, almost any prop can bind to the current row with `$item`:
`className`, `color`, `bgColor`, `src`, `text`, `value`, and the `visible`
condition. That is how one item gets styled differently from the rest. There
are two routes.

## Route 1: gated variants (no schema change)

Write one copy of the element per look, and show each copy only for the
values it serves:

```json
"tile-rarity-rare": { "type": "Text",
  "props": { "text": "Rare", "color": "#7fc4d8", "variant": "caption" },
  "visible": { "$item": "rarity", "eq": "Rare" }, "children": [] },
"tile-rarity-legendary": { "type": "Text",
  "props": { "text": "Legendary", "color": "#e0b050", "variant": "caption" },
  "visible": { "$item": "rarity", "eq": "Legendary" }, "children": [] }
```

*Showcase: `tile-rarity-common` … `tile-rarity-legendary`.*

Use this route when:

- the item already stores the value the look depends on (a rarity, a slot, a
  type);
- there are only a few looks.

It keeps presentation in the layout and adds nothing to the schema. Outside a
repeat, the same idea works with `$state`.

## Route 2: a class carried on the row

When the array the layout repeats over is a **computed** field, the expression
can add a style field to each row, and the layout binds `className` to it:

```
($self.specimens ?? []).filter(s => s.item).map(s => ({
  slug: s.item?.slug ?? s.item,
  name: load(s.item)?.name ?? null,
  tileClass: s.featured === true ? 'scale-110'
           : (load(s.item)?.rarity === 'Common' ? 'opacity-60' : ''),
  stripClass: 'flex-1 min-w-0'
             + (load(s.item)?.rarity === 'Legendary' ? ' scale-125 relative z-20'
             : load(s.item)?.rarity === 'Rare' ? ' scale-110 relative z-10' : '')
             + (s.featured === true ? ' animate-pulse' : '')
}))
```

```json
"tile-scale": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none", "className": { "$item": "tileClass" } },
  "children": ["tile-disc"] }
```

*Showcase: `tile-scale` (featured scaled up, commons dimmed) and `strip-cell`
(scaled by rarity, the featured one pulsing).*

**A scaled item must also be raised.** A scaled tile grows over its
neighbours, but each scaled (or pulsing) tile is painted in its own layer,
and those layers stack in page order, so the next tile is drawn over the
bigger one. Put `relative` and a `z-*` class in the same class string as the
scale, higher for the bigger scale (`scale-125 relative z-20`,
`scale-110 relative z-10`), so the largest always wins an overlap.

**One line that never wraps.** `sc-strip` is a horizontal `Stack` with
`className: "flex-nowrap"` rather than a `Grid`, and every cell carries
`flex-1 min-w-0` (the first part of `stripClass`). The cells share the width
equally and shrink as items are added, so the strip stays one row however
long the list gets. A `Grid` with a fixed column count wraps to a second row
as soon as the list outgrows it.

Don't use `wrap: false` for this. It looks the same on a desktop, but below
448 px it turns the row into a column and the `flex-1` cells collapse to
nothing; the Showcase's own strip did this on phones until it was fixed. See
**Mobile and Narrow Screens**.

Use this route when:

- the look depends on several values at once, or on other rows ("the one
  acting now", "the next in line");
- there are many looks;
- or the same element needs both size and animation.

A combat tracker that pulses the current combatant and fades the defeated
works this way.

**Only add it to an array that already exists for another reason.** In the
Showcase, `_tiles` exists to fetch each specimen's live name. The classes ride
along at no extra cost. A computed field that exists *only* to carry a class
string adds schema for the sake of presentation. Prefer Route 1 in that case.

**A note on audits.** The platform's file-type audit guidance lists "an
expression building CSS classes" as a pattern to remove. That advice targets
presentation strings computed in place of real data. A class field on a row of
an array the layout already repeats over is the one way to style one row
differently, so it is legitimate. Do not strip it in an audit; removing it
silently undoes the per-item styling.

## Bindable props

`color`, `bgColor`, `borderColor`, `trackColor` take any CSS colour, so a row
can carry a colour too (`{ "$item": "hpColor" }` on a `Progress`). No class
needs to be compiled for that.

## Effects that work per item

All of these are compiled (2026-10-11; motion re-read 2026-11-21): `scale-75 90 110 125 [0.98] [1.01]`,
`opacity-0 … 100` (no `opacity-30`), `animate-pulse`, `animate-spin`,
`animate-ping`, `animate-shake`, and since then `animate-float`,
`animate-spin-slow`, `animate-wiggle`, `motion-safe:` versions of each, and
coloured glows `shadow-amber-400` / `drop-shadow-amber-400` (also yellow,
violet, sky, emerald, rose, red at 400 or 500), `drop-shadow-*`, `blur-lg`, `rotate-45`,
`rotate-90`, `ring-1`, `grayscale`.

Scaled items grow over their neighbours rather than pushing them; give the
grid enough `gap` and padding (`py-4 px-2`) to take it.

Check the **Compiled Class List** before using any other class.
