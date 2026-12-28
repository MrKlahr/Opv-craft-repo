---
name: Layout Codex — Grouped Lists Without Nested Repeats
description: How to render grouped collections (spells by level, items by
  rarity, quests by region) despite Craft's single-level repeat rule, using
  either a flat interleaved header-and-row array or an outer group repeat paired
  with inner List/Checklist/BadgeList components.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-885e28a8046b
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Grouped Lists Without Nested Repeats

Open the demo file "Interactive Showcase" (it went with the package; a copy is kept with the builders) and choose **Grouped Lists**.

In Craft layouts, `repeat.statePath` is always an absolute path to a top-level
(or fixed nested) array. **A `repeat` cannot sit inside another `repeat`.**
When a sheet needs items grouped under headings — spells by level, inventory by
rarity, or quests by region — use one of the two patterns below.

## Pick the right pattern

| | Pattern 1: Flat Interleaved Array | Pattern 2: Outer Group Repeat + Inner Component |
| --- | --- | --- |
| **How it works** | One computed array interleaves header rows (`isHeader: true`) and item rows (`isHeader: false`) | One computed array of group objects, each passing `items` to `List`, `Checklist`, or `BadgeList` |
| **Clickable file thumbnails** | **Yes** (each item row can hold a 1-item `FileReferenceGrid`) | No (inner `List` / `Checklist` renders text only) |
| **Dotted leaders, per-row badges, `editPath` controls** | **Yes** (items are ordinary layout elements) | Limited to what `List`, `Checklist`, or `BadgeList` supports |
| **Multi-column card of groups (e.g. 2×2 grid of tiers)** | No (flows as one vertical list) | **Yes** (`repeat` on a 2-column `Grid` of group boxes) |

## Pattern 1: Flat interleaved header + item rows

Use `flatMap` over your category list to emit one header object (`isHeader:
true`) followed by its matching item objects (`isHeader: false`) into a single
flat array. Skip empty categories by returning `[]`.

*Interactive Showcase: `grp-flat-card` (`grp-flat-list` > `grp-flat-entry` >
`grp-flat-hdr` + `grp-flat-row`).*

### 1. The computed expression (`_flatGroupedByRarity`)

```
['Legendary', 'Rare', 'Uncommon', 'Common'].flatMap(tier =>
  (($self.specimens ?? []).filter(s => s.item && (load(s.item)?.rarity ?? 'Common') == tier).length == 0)
    ? []
    : [{
        isHeader: true,
        key: 'hdr-' + tier,
        tier: tier,
        count: ($self.specimens ?? []).filter(s => s.item && (load(s.item)?.rarity ?? 'Common') == tier).length,
        color: tier == 'Legendary' ? '#e0b050'
             : tier == 'Rare' ? '#7fc4d8'
             : tier == 'Uncommon' ? '#8fbf63' : '#9a9a9a',
        name: '',
        quantity: 0,
        description: '',
        card: []
      }].concat(
        ($self.specimens ?? [])
          .filter(s => s.item && (load(s.item)?.rarity ?? 'Common') == tier)
          .map(s => ({
            isHeader: false,
            key: 'item-' + (s.item?.slug ?? string(s.item)),
            tier: tier,
            count: 0,
            color: tier == 'Legendary' ? '#e0b050'
                 : tier == 'Rare' ? '#7fc4d8'
                 : tier == 'Uncommon' ? '#8fbf63' : '#9a9a9a',
            name: load(s.item)?.name ?? 'Specimen',
            quantity: s.quantity ?? 0,
            description: load(s.item)?.description ?? '',
            card: [s.item]
          }))
      )
)
```

Keep the same keys on both header and item objects so the schema validator sees
a uniform row shape.

### 2. The single `repeat` in the layout

```json
"grp-flat-list": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "xs" },
  "repeat": { "statePath": "/_flatGroupedByRarity", "key": "key" },
  "children": ["grp-flat-entry"]
},
"grp-flat-entry": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "none" },
  "children": ["grp-flat-hdr", "grp-flat-row"]
},
"grp-flat-hdr": {
  "type": "Stack",
  "props": { "direction": "horizontal", "gap": "sm", "align": "center", "justify": "between",
             "className": "w-full pt-3 pb-1 border-b border-white/15" },
  "visible": { "$item": "isHeader", "eq": true },
  "children": ["grp-flat-hdr-title", "grp-flat-hdr-count"]
},
"grp-flat-row": {
  "type": "Stack",
  "props": { "direction": "horizontal", "gap": "sm", "align": "center",
             "className": "w-full py-1 pl-2" },
  "visible": { "$item": "isHeader", "eq": false },
  "children": ["grp-flat-thumb", "grp-flat-name", "grp-flat-dots", "grp-flat-qty"]
}
```

Because `grp-flat-row` is a normal repeated element, it can hold a 1-item
`FileReferenceGrid` thumbnail (`grp-flat-thumb`), a dotted leader
(`grp-flat-dots`), or even an interactive `Dots` / `Toggle` with `editPath`!

## Pattern 2: Outer group repeat + inner `List` / `Checklist` / `BadgeList`

When each group should sit in its own card (such as a 2×2 grid of spell schools
or rarity tiers), repeat over an array of group objects (`_tierGroups`) and let
a built-in list component render each group's inner array:

*Interactive Showcase: `grp-nested-card` (`grp-nested-grid` > `grp-tier-box` >
`grp-tier-hdr` + `grp-tier-list`).*

```json
"grp-nested-grid": {
  "type": "Grid",
  "props": { "columns": 2, "gap": "md" },
  "repeat": { "statePath": "/_tierGroups", "key": "tier" },
  "children": ["grp-tier-box"]
},
"grp-tier-box": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "sm", "bgColor": "#13121f",
             "className": "p-3 rounded-lg border border-white/10 h-full" },
  "children": ["grp-tier-hdr", "grp-tier-list"]
},
"grp-tier-list": {
  "type": "List",
  "props": {
    "items": { "$item": "items" },
    "labelField": "name",
    "descriptionField": "description",
    "variant": "bullet",
    "color": "#e8e0d4",
    "showAddNew": false
  },
  "children": []
}
```

Always set `showAddNew: false` on a `List` or `BadgeList` bound to a computed
group's inner array, since computed arrays cannot be added to directly.
