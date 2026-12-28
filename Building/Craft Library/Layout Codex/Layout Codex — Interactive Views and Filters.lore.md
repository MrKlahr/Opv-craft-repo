---
name: Layout Codex — Interactive Views and Filters
description: "\"How to build toggleable rule explanations, point-buy cost
  tables, full-sheet reference guides, custom one-tap filter pills, sort
  controls, and view switchers using Toggle (variant: 'chip'), editPath, inline
  enum dropdowns, and SectionSwitch.\""
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-9729a40527e0
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Interactive Views and Filters

Open the demo file "Interactive Showcase" (it went with the package; a copy is kept with the builders). Click **? How This Sheet
Works · Rules & Point-Buy** in the header to toggle a full-sheet reference
guide, or choose the **Views & Filters** tab to try inline **? How Derived
Stats Work** and **▸ How to Buy Points (Cost Table)** toggle buttons alongside
live filtering and view switching.

Although file layouts have no general `onClick` or `on.press` event handler,
they *can* open and close reference panels, help guides, and filtered views
whenever a click writes to a stored UI-state field (`activeStates.statRulesHelp`,
`activeStates.pointBuyHelp`, `activeStates.rulesGuideMode`, `featuredOnly`,
`viewMode`).

## 1. Toggleable Help, Point-Buy & Stat Explanation Panels (`Toggle` with `variant: "chip"`)

A `Toggle` with `variant: "chip"`, `label: null`, and `color: null` renders as
a single `<button>` whose text comes from `onLabel` (when `true`) and
`offLabel` (when `false`). Because there is no separate switch or checkbox
box, **`className` styles the button directly** — no invisible `opacity-0`
overlay is needed.

This makes `Toggle` (`variant: "chip"`) ideal for the things players only need
on demand: **how derived stats work, point-buy / level-up cost tables, and
sheet reference guides**.

*Interactive Showcase: `vw-help-card` (`vw-help-stat-btn`, `vw-help-pb-btn`)
on the Views & Filters tab, plus `guide-open-btn` and `guide-screen` in the
sheet header.*

### Inline Help / Cost Table Toggles (`vw-help-card`)

1. **Store UI flags in a single object (`activeStates`).**
   ```json
   "activeStates": {
     "type": "object",
     "properties": {
       "statRulesHelp": { "type": "boolean" },
       "pointBuyHelp": { "type": "boolean" },
       "rulesGuideMode": { "type": "boolean" }
     }
   }
   ```
2. **Place a row of compact `Toggle` chip buttons (`vw-help-stat-btn`, `vw-help-pb-btn`).**
   Include `editPath` so clicking works even on files where `activeStates` has
   never been saved yet:
   ```json
   "vw-help-stat-btn": {
     "type": "Toggle",
     "props": {
       "label": null,
       "color": null,
       "variant": "chip",
       "value": { "$state": "/activeStates/statRulesHelp" },
       "editPath": { "value": "/activeStates/statRulesHelp" },
       "offLabel": "? How Derived Stats Work",
       "onLabel": "▾ Hide Stat Rules",
       "className": "shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider leading-none active:scale-95 bg-white/5 text-foreground ring-1 ring-inset ring-white/20 hover:bg-white/10 cursor-pointer"
     },
     "children": []
   }
   ```
3. **Gate the explanation box on the same flag, with a Close button at the bottom.**
   Put a second `Toggle` (`vw-help-stat-close`) at the bottom of the revealed
   panel bound to the **exact same path** (`/activeStates/statRulesHelp`) with
   `onLabel` and `offLabel` both set to `"✓ Got it · hide explanation"`:
   ```json
   "vw-help-stat-box": {
     "type": "Stack",
     "props": {
       "direction": "vertical",
       "gap": "sm",
       "bgColor": "#13121f",
       "className": "p-3.5 rounded-lg border border-white/15 mt-2"
     },
     "visible": { "$state": "/activeStates/statRulesHelp", "eq": true },
     "children": ["vw-help-stat-title", "vw-help-stat-txt", "vw-help-stat-close"]
   }
   ```

### Full-Sheet Reference Guide Mode (`guide-open-btn` + `guide-screen`)

For a longer reference (like a full Point-Buy table + Derived Stat rules), put
the trigger `Toggle` in the sheet header (`guide-open-btn`), hide `main-sheet`
when `/activeStates/rulesGuideMode` is `true`, and show `guide-screen` with a
full-width **`✓ Done · back to my sheet`** `Toggle` (`guide-close-foot`) at the
bottom so players can close the guide without scrolling back up.

## 2. Custom one-tap filter pills (invisible `Toggle` overlay)

When you want a pill whose **border and fill change dynamically** between
active and inactive states, wrap the pill in a `relative` `Stack` with a
computed `className` and stretch an invisible `Toggle` (`absolute inset-0
opacity-0 z-10 cursor-pointer`) over it:

```json
"vw-feat-pill": {
  "type": "Stack",
  "props": {
    "direction": "horizontal",
    "gap": "xs",
    "align": "center",
    "className": { "$state": "/_filterPills/featuredClass" }
  },
  "children": ["vw-feat-label", "vw-feat-toggle"]
},
"vw-feat-label": {
  "type": "Text",
  "props": {
    "text": "★ Featured Only",
    "variant": "caption",
    "className": "pointer-events-none select-none font-medium"
  },
  "children": []
},
"vw-feat-toggle": {
  "type": "Toggle",
  "props": {
    "value": { "$state": "/featuredOnly" },
    "variant": "chip",
    "className": "absolute inset-0 opacity-0 z-10 cursor-pointer"
  },
  "children": []
}
```

*Interactive Showcase: `vw-feat-pill` and `vw-stock-pill`.*

## 3. Compact enum switchers (`Text` bound to an `enum` field)

A `Text` component bound to a schema field with an `enum` (`viewMode`,
`rarityFilter`, `sortOrder`) automatically renders as an **inline dropdown**
with a small chevron (`vw-dropdowns-row`).

## 4. Filtering, sorting, and `SectionSwitch`

Chain `.filter(...)` and `.toSorted(...)` in one computed array
(`_filteredSpecimens`), and mount your `Cards` vs `Ledger` layouts from
`layout.sections` using `SectionSwitch` (`vw-switch`) paired with an empty-state
message (`vw-empty`, visible when `/_filteredSpecimens/0` is `not: true`).
