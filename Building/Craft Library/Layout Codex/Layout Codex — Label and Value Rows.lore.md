---
name: Layout Codex — Label and Value Rows
description: Stat-block style rows with the label on the left, the value on the
  right and a dotted leader line ("Strength ........ +2") filling the space
  between. Covers the three-part row, the tiled dot image, repeating rows over
  an array, and the traps. Read before building any label/value list, stat line,
  price list or modifier table.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-040facec36bb
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Label and Value Rows

## The row

A leader row is a horizontal `Stack` with three children: the label, a
**leader** that takes all the spare width, and the value.

```json
"leader-role": { "type": "Stack",
  "props": { "direction": "horizontal", "gap": "sm", "align": "center", "justify": "between" },
  "children": ["leader-role-label", "leader-role-dots", "leader-role-value"] },
"leader-role-label": { "type": "Text",
  "props": { "text": "Role", "variant": "body", "color": "#9a8f80",
             "className": "uppercase tracking-widest text-xs shrink-0" },
  "children": [] },
"leader-role-dots": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "none",
             "bgImage": "<dot tile PNG url>", "bgImageFit": "tile-x",
             "className": "flex-1 min-w-0 h-0.5" },
  "children": [] },
"leader-role-value": { "type": "Text",
  "props": { "text": { "$state": "/role" }, "variant": "body", "color": "#e8e0d4",
             "className": "shrink-0" },
  "children": [] }
```

*Showcase: `sc-leader-block` (`leader-role` and `leader-row`). The pattern
comes from Skybride's Item, Gear and Consumable sheets (the modifier and
recovery lists).*

- **The leader is an empty `Stack`** with `flex-1` (take the spare width),
  `min-w-0` (allowed to shrink to nothing when the label is long) and `h-0.5`
  (2px tall, the height of one dot).
- **The dots are a tiled image.** `bgImageFit: "tile-x"` repeats the image at
  its natural size along the row, so the dots stay round and evenly spaced at
  any width. Don't use `cover`: it stretches one dot across the whole line.
- **`shrink-0` on the label and the value** so they never wrap or squash; the
  leader gives way instead.
- **`align: "center"`** puts the dots level with the middle of the text.

## The dot tile

A tiny uploaded PNG: one dot and the gap after it. `tile-x` repeats it at
its **pixel size**, so the PNG's width is the spacing and its height is the
leader's height. Here, a 2px dot every 6px, drawn as SVG:

```
<svg xmlns='http://www.w3.org/2000/svg' width='6' height='2'><circle cx='1' cy='1' r='1' fill='#8a7d6b'/></svg>
```

Render it at **scale 1**, to exactly 6×2 pixels, and upload it (see "Drawn
art: SVG source, PNG upload" in **Images and Frames**). An inline SVG data
URI used to go straight into `bgImage`; that is refused now. A 2× render
won't work here: it repeats every 12px, and a 2px-tall leader shows only the
top half of each dot.

Change the spacing with `width`, the dot size with `r` and `height`, and the
colour with `fill`, then render again. Keep the leader's height equal to the
tile's height. Skybride uses a small uploaded WebP the same way.

## Rows from an array

Put `repeat` on a vertical `Stack` and bind the label and value with `$item`:

```json
"sc-leader-rows": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "sm" },
  "repeat": { "statePath": "/_tiles", "key": "slug" },
  "children": ["leader-row"] },
"leader-row-label": { "type": "Text",
  "props": { "text": { "$item": "name" }, "variant": "body", "color": "#e8e0d4", "className": "shrink-0" },
  "children": [] },
"leader-row-value": { "type": "FormattedNumber",
  "props": { "value": { "$item": "quantity" }, "color": "#e8e0d4", "className": "shrink-0" },
  "children": [] }
```

`leader-row` and `leader-row-dots` are the same as the single row above.

## Values that stay editable

The leader is decoration only, so the value can be any component:

- A `Text` bound with `$state` stays editable in place. Bound to an `enum`
  field, it renders as a dropdown (the Showcase's Role row shows a chevron).
- For read-only numbers use `FormattedNumber`. A `Text` bound with `$item`
  renders as editable and paints a dark box behind itself at rest.
- A sign in front of a number, like Skybride's "+2", is a separate `Text`
  with `"+"` shown only when the value is positive
  (`"visible": { "$state": "/modifiers/strength", "gt": 0 }`), placed with the
  number in a small horizontal `Stack`. Negative numbers bring their own minus.

## Traps

- **Not a dotted border.** `border-dotted` is not compiled (only
  `border-dashed` is), so it does nothing. Use the tiled image.
- **Typing dots into a `Text`** (`"Strength ........"`) never fills the row
  exactly, and breaks when the sheet resizes.
- **No `flex-1` on the leader** gives it zero width, and the dots vanish.
