---
name: Layout Codex — Hover Cards, Tooltips and Card Hands
description: How to build pure-CSS floating stat-breakdown tooltips, hover
  popovers, and fanned tarot/spell card hands using group, group-hover:block,
  -space-x-3, and per-item rotation classes.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-8fc7817c891b
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Hover Cards, Tooltips and Card Hands

Open the demo file "Interactive Showcase" (it went with the package; a copy is kept with the builders) and choose **Popovers &
Hands**. Because `group`, `group-hover:block`, `bottom-full`, `-space-x-3`,
`-rotate-6` and `rotate-6` are all compiled in the app's stylesheet, layouts
can build rich floating tooltips and overlapping card hands without JavaScript.

## 1. Floating stat-breakdown tooltips (`group` + `group-hover:block`)

Derived stats (`Armor Class 17`, `Spell Potency DC 16`) are much clearer when
hovering the stat reveals the math behind it (`10 base + 3 attribute + 2
Blessed + 2 featured`).

*Interactive Showcase: `pop-stats-card` (`pop-ac-plaque`, `pop-pot-plaque`,
`pop-vlt-plaque`).*

```json
"pop-ac-plaque": {
  "type": "Stack",
  "props": {
    "direction": "vertical",
    "gap": "xs",
    "align": "center",
    "bgColor": "#13121f",
    "className": "group relative flex-1 min-w-0 p-3 rounded-lg border border-amber-300/30 hover:border-amber-300/70 cursor-help"
  },
  "children": ["pop-ac-lbl", "pop-ac-val", "pop-ac-tip"]
},
"pop-ac-tip": {
  "type": "Stack",
  "props": {
    "direction": "vertical",
    "gap": "xs",
    "bgColor": "#0d0d10",
    "className": "hidden group-hover:block absolute left-0 top-20 z-30 w-56 p-3 rounded-lg border border-amber-300/50 shadow-xl pointer-events-none"
  },
  "children": ["pop-ac-tip-title", "pop-ac-tip-1", "pop-ac-tip-2", "pop-ac-tip-3", "pop-ac-tip-4"]
}
```

### Rules that prevent clipped or misaligned tooltips

- **Check which position offsets are compiled.** `bottom-full` is compiled (use
  `bottom-full mb-2` to float a popover **above** its trigger). `top-full` is
  **not** compiled; to float a popover **below** its trigger, use a compiled
  fixed offset matching the trigger's height (`top-16` or `top-20`).
- **Align the popover so it stays inside the sheet:**
  - Leftmost plaque: `left-0`
  - Middle plaque: `left-1/2 -translate-x-1/2`
  - Rightmost plaque: `right-0`
- **Leave room or allow overflow.** A `Card` or `Stack` with `overflow-hidden`
  clips any tooltip that reaches outside its box. Either add `overflow-visible`
  on the container (`pop-stats-card`) and bottom padding (`pb-16` on
  `pop-stats-row`), or float the tooltip upward into reserved top padding
  (`pt-24` on `pop-hand-stage`).
- **Always add `pointer-events-none`** to the tooltip so it never steals hover
  or blocks adjacent controls.

## 2. Fanned card hands (`-space-x-3` + per-card rotation)

For a hand of spells, tarot cards, gambits, or featured relics, overlap the
cards horizontally with `-space-x-3` and assign each card its own rotation and
vertical offset in the computed array:

*Interactive Showcase: `pop-hand-card` (`pop-hand-stage` > `pop-hand-row` >
`pop-hand-item`).*

```
($self.specimens ?? []).filter(s => s.item).slice(0, 5).map((s, i) => ({
  key: 'hand-' + string(i),
  card: [s.item],
  name: load(s.item)?.name ?? 'Specimen',
  rarity: load(s.item)?.rarity ?? 'Common',
  description: load(s.item)?.description ?? '',
  image: load(s.item)?.image ?? null,
  rarityColor: load(s.item)?.rarity == 'Legendary' ? '#e0b050'
             : load(s.item)?.rarity == 'Rare' ? '#7fc4d8'
             : load(s.item)?.rarity == 'Uncommon' ? '#8fbf63' : '#9a9a9a',
  fanClass: 'group relative w-28 shrink-0 transition duration-200 hover:scale-110 hover:-translate-y-1 '
          + (i == 0 ? '-rotate-6 z-0 mt-2'
           : i == 1 ? '-rotate-6 z-10 mt-1'
           : i == 2 ? 'rotate-0 z-20'
           : i == 3 ? 'rotate-6 z-10 mt-1'
                    : 'rotate-6 z-0 mt-2')
}))
```

```json
"pop-hand-row": {
  "type": "Stack",
  "props": {
    "direction": "horizontal",
    "gap": "none",
    "align": "center",
    "justify": "center",
    "className": "flex-nowrap -space-x-3 justify-center"
  },
  "repeat": { "statePath": "/_cardHand", "key": "key" },
  "children": ["pop-hand-item"]
}
```

### How each card in the hand works

1. **The outer wrapper (`pop-hand-item`)** carries `fanClass` (`group relative
   w-28 shrink-0 transition duration-200 hover:scale-110 hover:-translate-y-1
   ...`).
2. **The floating inspect popover (`pop-hand-tip`)** sits inside `pop-hand-item`
   with `hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2
   mb-2 z-30 w-44`. Hovering a card reveals its name and description in the
   stage space above the hand (`pt-24` on `pop-hand-stage`).
3. **The card face (`pop-hand-frame`)** is an `aspect-[3/4]` frame with a
   rarity-coloured border (`borderColor: { "$item": "rarityColor" }`), the
   specimen's art (`ImageHeader` with `h-full w-full`), a title strip at the
   bottom, and an invisible 1-item `FileReferenceGrid` (`pop-hand-click` at
   `absolute inset-0 z-20 opacity-0`) so clicking any card in the hand opens
   the referenced file.

## Compiled-class traps to avoid

- **`group-hover:rotate-0` is not compiled.** Base `-rotate-6`, `rotate-0`, and
  `rotate-6` exist, and `hover:scale-110` + `hover:-translate-y-1` exist, so
  use scale and lift on hover rather than trying to un-rotate with
  `group-hover:rotate-0`.
- **Keep `-space-x-3` paired with `gap: "none"`.** A Stack's default `gap`
  fights negative `space-x` margins unless `gap` is explicitly `"none"`.
- **Touch screens have no hover.** Make sure the primary action on a card hand
  (clicking the card to open the file) works on tap, or pair hover tooltips
  with an always-visible value on the plaque itself.
