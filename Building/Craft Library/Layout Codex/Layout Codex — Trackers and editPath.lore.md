---
name: Layout Codex — Trackers and editPath
description: How to build one-tap play-time trackers (Dots, Clock, Progress with
  stepper, Stepper, Multi-state TrackBoxes, ConditionToggles, and Toggle), keep
  trackers over computed arrays editable with editPath, and build an
  Achievements & Unlocks sub-tab with a progress bar and lock overlays.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-28c397160650
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Trackers, `editPath`, and Achievements

Open the demo file "Interactive Showcase" (it went with the package; a copy is kept with the builders) and choose **Trackers &
editPath**. That tab contains a secondary `Tabs` bar (`trk-subtabs`) with two
sub-tabs:

1. **Pools, Skills & Tracks** (`trk-pools-pane`) — one-tap resource trackers,
   computed skill rows, multi-state wound boxes, and condition chips.
2. **Achievements & Unlocks** (`trk-ach-pane`) — a milestone progress bar,
   counter orb, and a 2-column grid of unlocked and locked (`🔒`) milestones
   computed live from the sheet's stats.

## Choosing the right play-time tracker

| Component | Best for | Stored value shape |
| --- | --- | --- |
| `Dots` | Small pools up to 10–15 (spell slots, ki, focus, uses per rest) | `number` (`0..max`) |
| `Clock` | Countdowns, ritual progress, project or faction clocks (2–12 segments) | `number` (`0..segments`) |
| `Progress` (`stepper: true`) | Larger pools (HP, ward charge, heat, XP) that need a bar **and** `−/+` buttons | `number` (`0..max`) |
| `Stepper` | Unbounded or wide counters (gold, ammo, level, attribute score); also click-to-type | `number` |
| `TrackBoxes` (`value`) | Simple box tracks up to ~20 boxes | `number` (`0..boxes`) |
| `TrackBoxes` (`states` + `stateOptions`) | Multi-state wound or stress tracks where each box cycles through states (`[ ]` → `/` → `X`) | `string[]` (one symbol per box) |
| `Toggle` | One-tap boolean (`switch`, `chip`, or `checkbox`) | `boolean` |
| `ConditionToggles` | Always-visible status roster; clicking a chip toggles membership in the array | `string[]` |

**Don't pair a `Progress` bar with a separate `Stepper` for the same field.**
Set `stepper: true` and `showValue: true` on the `Progress` instead; it adds
hover `−/+` buttons directly on the bar.

## Editable trackers over a computed array (`editPath`)

When a resource's **maximum** comes from a formula or a referenced class file
(`load($self.class)`), the resource rows live in a **computed array**. Computed
fields are read-only, so a `Dots`, `Clock` or `Progress` repeating over that
array would normally be locked.

`props.editPath` solves this. It tells the component: *"Display the computed
row's value, but when the player clicks, write the new value to this stored
path instead."*

*Interactive Showcase: `trk-res-card` (`trk-res-list` > `trk-res-row` >
`trk-res-dots`, `trk-res-clock`, `trk-res-bar`).*

### 1. The schema: one stored map + one computed array

```json
"resourceState": {
  "type": "object",
  "additionalProperties": {
    "type": "object",
    "properties": { "current": { "type": "number" } }
  }
},
"_resources": {
  "type": "array",
  "expression": "[{ key: 'aether-pool', name: 'Aether Pool (Dots)', style: 'dots', maximum: clamp(2 + floor(($self.characterLevel ?? 5) / 2), 1, 10) }, { key: 'ritual-clock', name: 'Ritual Convergence (Clock)', style: 'clock', maximum: 6 }, { key: 'ward-charge', name: 'Ward Charge (Progress + Stepper)', style: 'bar', maximum: ($self.characterLevel ?? 5) * 4 }].map(r => ({ key: r.key, name: r.name, style: r.style, maximum: r.maximum, current: clamp($self.resourceState?.[r.key]?.current ?? 0, 0, r.maximum) }))"
}
```

### 2. The layout: repeat + `editPath`

```json
"trk-res-list": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "md" },
  "repeat": { "statePath": "/_resources", "key": "key" },
  "children": ["trk-res-row"]
},
"trk-res-row": {
  "type": "Stack",
  "props": { "direction": "vertical", "gap": "xs", "bgColor": "rgba(0,0,0,0.2)",
             "className": "p-3 rounded-lg border border-white/10" },
  "children": ["trk-res-dots", "trk-res-clock", "trk-res-bar"]
},
"trk-res-dots": {
  "type": "Dots",
  "props": {
    "label": { "$item": "name" },
    "value": { "$item": "current" },
    "max": { "$item": "maximum" },
    "color": "#c9a45c",
    "emptyColor": "#2a283d",
    "size": "md",
    "showValue": true,
    "editPath": { "value": "/resourceState/{key}/current" }
  },
  "visible": { "$item": "style", "eq": "dots" },
  "children": []
}
```

`trk-res-clock` (`Clock`) and `trk-res-bar` (`Progress` with `stepper: true`)
use the exact same `"editPath": { "value": "/resourceState/{key}/current" }`
and gate on `style`.

## Computed skill rows with editable checkboxes (`Toggle` + `editPath`)

Eighteen skills never need eighteen stored booleans and eighteen computed
modifier fields. Store one map (`skillProficiencies`) and compute one array
(`_skills`), then pair a `Toggle` (`variant: "checkbox"`) with a dotted
leader row:

```json
"trk-skill-row": {
  "type": "Stack",
  "props": { "direction": "horizontal", "gap": "sm", "align": "center", "className": "w-full py-1" },
  "children": ["trk-skill-toggle", "trk-skill-dots", "trk-skill-bonus"]
},
"trk-skill-toggle": {
  "type": "Toggle",
  "props": {
    "label": { "$item": "name" },
    "value": { "$item": "proficient" },
    "variant": "checkbox",
    "color": "#c9a45c",
    "editPath": { "value": "/skillProficiencies/{key}" }
  },
  "children": []
}
```

*Interactive Showcase: `trk-skills-card` (`trk-skills-list` > `trk-skill-row`).*

## Multi-state `TrackBoxes` and `ConditionToggles`

For damage or stress systems where boxes have more than two states (such as
Superficial `/` vs Aggravated `X`), bind `states` (a string array) instead of
`value`, and declare `stateOptions`:

```json
"trk-wounds": {
  "type": "TrackBoxes",
  "props": {
    "label": "Wound Track (Multi-State Cycling)",
    "boxes": 6,
    "groupEvery": 3,
    "color": "#f87171",
    "size": "md",
    "showValue": true,
    "states": { "$state": "/woundStates" },
    "stateOptions": [
      { "label": "Superficial", "symbol": "/" },
      { "label": "Aggravated", "symbol": "X" }
    ]
  },
  "children": []
}
```

For status effects (`Blessed`, `Hasted`, `Hexed`, `Exhausted`),
`ConditionToggles` renders an always-visible row of chips with per-option
colours (`options: [{ label, value, color }]`).

## Achievements & Unlocks sub-tab (`ach-hero`, `ach-bar`, `ach-lock`)

A `Tabs` component can sit inside another tab panel (`trk-subtabs` inside
`tab-trackers`). Use a secondary tab to house a milestone or achievement
tracker so it doesn't crowd the main combat trackers.

*Interactive Showcase: `trk-ach-pane` (`ach-hero` + `ach-grid`).*

### 1. The computed milestone summary (`_achievementView`)

Compute both the unlocked count (`n`) and the array of milestone cards
(`items`), deriving each row's `unlocked` boolean, `cardClass`, and `orbClass`
from the sheet's live fields:

```
({
  max: 6,
  n: [($self.characterLevel ?? 5) >= 5, ...].filter(x => x == true).length,
  items: [
    { key: 'deed-lvl5', title: 'Seasoned Adept', desc: 'Reach Character Level 5 or higher.', icon: '⚔︎', unlocked: ($self.characterLevel ?? 5) >= 5 },
    ...
  ].map(a => ({
    key: a.key,
    title: a.title,
    desc: a.desc,
    icon: a.icon,
    unlocked: a.unlocked,
    cardClass: 'relative p-3 rounded-lg border flex-row items-center gap-3 '
      + (a.unlocked ? 'border-sky-400/30 bg-sky-500/10' : 'border-white/10 bg-black/30 opacity-60'),
    orbClass: 'relative size-12 shrink-0 rounded-full items-center justify-center border '
      + (a.unlocked ? 'border-sky-400/50 bg-sky-500/15' : 'border-white/15 bg-black/50')
  }))
})
```

### 2. The Hero Banner (`ach-hero`) and Lock Cards (`ach-item-card`)

- **Counter Orb (`ach-orb`):** A `size-20 shrink-0 rounded-full` Stack holding
  a large `FormattedNumber` (`/_achievementView/n`) above a small caption
  (`"of 6 Unlocked"`).
- **Divider (`ach-fil`):** A horizontal Stack of `[ach-fil-line-l, ach-fil-gem,
  ach-fil-line-r]` where the two lines are empty Stacks with `flex-1 h-px` and
  `bgColor: "rgba(255, 255, 255, 0.14)"`.
- **Progress Bar (`ach-bar`):** A `Progress` bar with `value: { "$state":
  "/_achievementView/n" }`, `max: 6`, and `showValue: false`.
- **Milestone Emblem & Lock Overlay (`ach-item-orb`):** Each card in `ach-grid`
  places `ach-item-icon` (`visible: { "$item": "unlocked", "eq": true }`) and
  `ach-lock` (`"🔒"` with `absolute inset-0 flex items-center justify-center
  pointer-events-none`, `visible: { "$item": "unlocked", "eq": false }`) inside
  the circular emblem.

## Traps that break `editPath`

1. **The computed `current` must read back the exact path `editPath` writes.**
   If `editPath` writes to `/resourceState/{key}/current` but the computed
   expression reads `$self.resources?.[r.key]`, the click saves to storage
   while the dots on screen never move.
2. **Never use digit-only keys (`"1"`, `"2"`).** A numeric segment in
   `/resourceState/1/current` is treated as an array index, not an object key.
   Always prefix keys with letters (`"slot-1"`, `"aether-pool"`).
3. **`editPath` keys must be identifier names.** `{key}` works; `{item.key}`
   is rejected when the layout is saved.
