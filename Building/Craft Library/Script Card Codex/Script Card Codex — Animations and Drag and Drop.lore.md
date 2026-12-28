---
name: Script Card Codex — Animations and Drag and Drop
description: Every kind of animation a script can make - motion classes on any
  card element, components that animate by themselves (Meter, Hero, Dice, Roll,
  Slot, drop pop and refused shake), class changes bound to card state (flips,
  pulsing empty slots), one-shot and looping SMIL inside SVG art, and moments on
  the map (game.roll, game.effect, game.react with their delivery, projectile,
  element, approach and reaction words) - with which to reach for when. Then how
  drag and drop works in general, outside the shop - drag, drop, kind, accepts,
  reason, /drag in state, file tiles, tap-to-place and keyboard - with recipes
  for slots filled in the card, drops that run an action, several kinds of
  target, a hand of cards, sorting into bins, and the mistakes that make a drop
  do nothing.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-572e65955c6c
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Animations and Drag and Drop

Craft's script docs ("Script cards → Motion" and "Drag and drop" in
`scripts--cards.md`, and `scripts--rolls-and-effects.md`) are the source
of truth: read them for the exact lists. This guide is the map: **what
animates, where, and which to reach for**.

## Part 1: Animations

There are five places motion comes from. Most good cards use two at most.

| Source | Runs | Costs | Best for |
| --- | --- | --- | --- |
| **A. Motion classes** on any element | In the card, on the player's screen | A few bytes per class | Entrances, reveals in turn, hover and press, loops, glows |
| **B. Components that animate themselves** | In the card | Nothing extra | HP loss, a level up, dice, a drop landing |
| **C. Classes bound to the card's state** | In the card, as the player picks | A `$cond` per element | Flips, an empty slot pulsing, picked items floating |
| **D. SMIL inside SVG art** (`data:` URIs) | Inside one picture | 0.5–9 KB per picture | A chest opening, a bar draining with a slash, a sheen on a button |
| **E. Moments on the map** | On the game's map, with sound | Nothing in the card | Attacks, spells, effects, an NPC's "!" |

### A. Motion classes

Any card component's `className`. The full list is Craft's ("Script cards →
Motion"); **Script Card Codex — Toasts, Motion and Sound** has it as a
table with uses. In short:

- **Comes in once:** `animate-in` + `fade-in`, `zoom-in-50`…`zoom-in-150`,
  `slide-in-from-bottom-2` (top, left, right; `-1`…`-16`, `-full`),
  `spin-in-90`, `blur-in`.
- **Leaves once:** `animate-out` + `fade-out`, `zoom-out-95`,
  `slide-out-to-right-full`, `spin-out-90`, `blur-out`, with
  `fill-mode-forwards` to stay gone.
- **Timing:** `delay-0`…`delay-3000` (steps of 50) with
  `fill-mode-backwards`; `duration-0`…`duration-3000`; `ease-*`;
  `repeat-1`…`repeat-3`, `repeat-infinite`, `direction-alternate`.
- **Loops:** `animate-pulse`, `animate-ping`, `animate-bounce`,
  `animate-spin`, `animate-spin-slow`, `animate-wiggle`, `animate-float`.
- **Pointer:** `transition` with `hover:`, `active:`, `focus-visible:`,
  `group-hover:`, `group-active:` before `scale-*`, `rotate-*`,
  `translate-*`, `brightness-*`, `shadow-*`, `opacity-*`.
- **3D:** `perspective-near`…`perspective-distant`, `transform-3d`,
  `backface-hidden`, `rotate-x-*`, `rotate-y-*` (0, 12, 45, 90, 180).
- **Glows and tints:** `drop-shadow-*`, `blur-*`, `saturate-*`,
  `hue-rotate-*`, `grayscale`, `sepia`; `shadow-`/`drop-shadow-` in amber,
  yellow, violet, sky, emerald, rose or red at 400 or 500.

Write **listed steps only** (`duration-2500`, never `duration-[2500ms]`):
a card only gets the classes Craft ships. The patterns Craft's docs give:

- **A reveal in turn:** the same entrance on each part, rising
  `delay-*`, all with `fill-mode-backwards`.
- **A cut-in:** an outer Stack that leaves (`animate-out … delay-2100
  fill-mode-forwards`) around a banner that comes in, then the result with
  `delay-2400 fill-mode-backwards`. One element can't both come in and leave.
- **Buttons that answer:** `transition duration-150 hover:scale-105 active:scale-95`.

### B. Components that animate by themselves

Write the data; Craft draws the motion. Reach for these **before** drawing
your own, since they cost nothing and players already know them.

| Component | What moves |
| --- | --- |
| `Meter` with `from` | A loss drains and leaves an outlined ghost of what was lost (health shows a skull at zero); a gain glows; the change shows signed |
| `Hero` with `tone: "critical"` | The number celebrates in gold with a burst (a level up, a milestone) |
| `Dice` / `Roll` | Each die drawn as its shape; a kept d20's natural 20 glows gold, a natural 1 breaks; `kept: false` strikes a die out |
| `Roll` | The verdict as a stamp ("Hit", "Miss") |
| `Versus` with `winner` | That side crowned, the other dimmed |
| `Slot` | Dashed and empty, then filled with the dropped thing's picture and name as the player drops |
| Any drop target | Lights up when what's held fits, dims when it doesn't; **pops** when a drop lands, **shakes** with its reason when refused |
| A refused Button | **Shakes**, with the thrown Error's words under it |

Players who ask for less motion see a short glow in place of the pop and
shake, with nothing for you to write.

### C. Classes bound to the card's state

`className` takes a condition, so an element's motion can follow what the
player is doing, before anything reaches the server:

```js
// An empty slot pulses until something is dropped in it.
className: { $cond: { $state: "/picks/extract", not: true }, $then: "animate-pulse", $else: "" }
```

Only the class changes (the element isn't redrawn), so with `transition`
the change eases in. **The flip** is the standard example: an outer Stack
`perspective-distant`; inside it a Stack `relative h-28 transform-3d
transition-transform duration-700` whose class adds `rotate-y-180` while
`/flipped` is set; inside that two faces, each `absolute inset-0
backface-hidden`, the back one also `rotate-y-180`. A Button with
`setState` on `/flipped` turns it.

Other uses: `animate-float` on the picked tile, `grayscale opacity-50` on
what's been used, `scale-105 shadow-amber-400` on the chosen option.

### D. SMIL inside SVG art

A picture passed as a `data:image/svg+xml,` URI (a `bgImage` or an
`Image` `src`) can animate inside itself with `<animate>`,
`<animateTransform>` and `<animateMotion>`. This is how the Codex's richer
pieces move:

| Piece | Motion | Guide |
| --- | --- | --- |
| Loot containers (pod, chest, gift) | One-shot open: shake, burst, lid, beam, then an idle loop | **Loot That Gives a Real Item**, **Loot Reveal Containers** |
| Combat bars | One-shot drain with a lingering buffer and an impact slash; a heal grows | **Combat Bars**, **HP Bars That Take Hits** |
| Themed buttons (Full) | Sheen, scanline, twinkles, a drifting petal, looping | **Themed Buttons** |
| Winter kit (Full) | Glow pulse, glints, a turning snowflake, a pip sliding along a bar | **Winter and Christmas Kit** |
| Written text / cipher reveal | One-shot feathered ink-sweep line by line, glowing nib, optional dissolving ciphertext | **Written Text and Cipher Reveals** |

- One-shot animation (`fill='freeze'`) plays **when the picture first
  loads**. To replay it on a press, the URI must change: put a counter in
  it (`<!--seq-->`) and bump `seq` in the action (**SVG Art in Cards**,
  section 3).
- Inline `<svg>` elements are refused; only the `data:` URI route works.
- Every looping SVG animation is bytes in the card. This is where the Lite
  versions save most (**Script Card Codex — Full or Lite**).
- SMIL ignores the player's reduced-motion setting. Keep loops gentle and
  make sure the last frame looks finished.

### E. Moments on the map

`game.roll()`, `game.effect()` and `game.react()` play on the game's map
(and the story) **with sound**, before the GM's next words. They need the
people they name to be in the current state, and **nothing plays in a test
run**: the test lists them as lines. Test them in a game (**Script Card
Codex — A Debug Game Start**).

```js
await game.roll("1d20+6", { by: "Kar", at: "Ogre", kind: "attack", delivery: "bolt", element: "fire" });
await game.react({ by: "Sister Vey", as: "alert" });
```

Check the exact signature of each call in `.craft/types/world.d.ts`
(`RollOptions`, `EffectOptions`, `ReactOptions`) before writing one.

| Word | Values |
| --- | --- |
| `kind` (rolls) | `attack`, `damage`, `heal`, `save`, `check`, `contest`, `chance` |
| `delivery` | `strike`, `claw`, `shot`, `thrown`, `bolt`, `beam`, `arc`, `wave`, `spray`, `burst`, `touch` |
| `projectile` | `shaft`, `blade`, `ball`, `slug`, `missile`, `bead`, `line`, `swarm` |
| `element` (colour, mark and **sound**) | `physical`, `fire`, `cold`, `lightning`, `acid`, `poison`, `shadow`, `light`, `mind`, `arcane`, `sonic`, `nature`, `life` |
| `approach` (checks, contests) | `sneak`, `notice`, `search`, `read`, `persuade`, `deceive`, `intimidate`, `perform`, `force`, `agility`, `endure`, `know`, `tinker`, `tend`, `wild`, `magic` |
| `as` (reactions) | `alert`, `question`, `love`, `anger`, `fear`, `joy`, `sleep`, `idea`, `sad`, `silence` |

Any other word is refused. A run can show at most 40 moments.
`cardOrder` on the script says whether its card shows **with** the moment
(`"together"`, an attack) or **before** it (`"card_first"`, a table that
calls up what happens next). A card's own entrance waits until its moment
shows, so a reveal in the card lands as the blow does.

### Which to use

| The creator wants… | Use |
| --- | --- |
| A result that builds itself | A: a reveal in turn |
| Text fading in like it's being written (a solved cipher, a letter) | D: **Written Text and Cipher Reveals** (SVG ink-sweep for multi-line / cipher decode) or A (staggered word bloom for short phrases) |
| HP going down | B: `Meter` with `from`; D: a combat bar only for a framed, themed look |
| A level up, a big number | B: `Hero` `tone: "critical"` |
| A chest or gift opening | D: a loot container (high-end), or A on two still frames (budget) |
| A card flip, a reveal on tap | C |
| A picked thing to look picked | C: `animate-float` or a glow bound to state |
| A fireball, an arrow, a heal on someone | E |
| An NPC noticing, a heart over someone | E: `game.react` |
| Buttons that feel alive | A for press and hover; D (Full themed button) only on the main action |

Motion manners (one moving thing per card, two at most; nothing flashing
over three times a second; a finished still frame): **Toasts, Motion and
Sound**.

## Part 2: Drag and drop

Any element of a card can be picked up and dropped on any other. The shop
(**A Shop With Stock and Bag**) is one use; the same pieces make crafting
slots, gem settings, spell components, sorting puzzles and hands of cards.

### How it works

| Piece | Goes | What it is |
| --- | --- | --- |
| `drag: { kind, data, disabled }` | On the thing to pick up, beside `props` | `kind` a word for what it is (`"herb"`, `"gem"`); `data` what it carries; `disabled` stops it (can be bound to state) |
| `on: { drop: … }` | On the target, beside `props` | What a drop runs: a script action, or the card's own `setState`/`pushState`/`removeState`; a chain of up to 5 |
| `drop: { kind, accepts, reason }` | On the target | `kind`: the kinds it takes (one or a list); `accepts`: a condition on what's held; `reason`: why it refuses, can name it (`"${/drag/data/$name} won't fit"`, up to 200 characters) |
| `/drag` | In the card's state, while something is held | `{ kind, data }`. Conditions, `visible`, classes and a drop's params can read it. The card can't write it |

- **A file tile** takes `drag` too, and always carries its file in `data`
  as `$id`, `$name`, `$image` and `$type`, plus whatever you add.
- **Players** drag with a mouse or finger, or **tap the thing, then tap
  where it goes**. On a phone a finger holds still a moment before a drag
  starts, so swiping still scrolls the story. Keyboard: Enter picks up,
  Enter drops.
- **Every target works out `accepts`** the moment something is picked up,
  in the browser: fitting targets light up, the rest dim, a wrong drop
  shakes and shows `reason`. Nothing reaches the server until a drop lands.
- **An action a drop runs checks again on the server**, as a press does:
  `accepts` is for the player's eyes, not for trust (**Trusting a press**
  in Craft's docs).

### Two kinds of drop

1. **Into the card's state** (`setState`, `pushState`): instant, nothing
   sent, nothing saved. The player arranges, then a **Confirm** Button
   sends it all to one action. Use it for recipes, loadouts, anything with
   an "are you sure".
2. **Straight to an action**: each drop is a server call that changes
   files. Use it when each move stands alone (buy one, stash one).

### Recipe 1: slots filled in the card, then confirmed

The pattern from Craft's docs, extended to several slots. Each slot takes
one kind and stores the drop under its own path; the Confirm reads them all.

```js
const slot = (key, label, kind) => ({
  type: "Slot",
  props: { label, hint: "Drop a " + kind, title: { $state: "/picks/" + key + "/$name" }, image: { $state: "/picks/" + key + "/$image" } },
  drop: { kind },
  on: { drop: { action: "setState", params: { statePath: "/picks/" + key, value: { $state: "/drag/data" } } } },
});

// …slot("base", "Base", "herb"), slot("catalyst", "Catalyst", "mineral")
// Tiles below carry their kind:
//   { file: m.$id, badge: "×" + m.count, drag: { kind: m.kind, data: { kind: m.kind } } }

{ type: "Button", props: { label: "Brew" },
  on: { press: { action: "brew", params: { base: { $state: "/picks/base/$id" }, catalyst: { $state: "/picks/catalyst/$id" } } } } }
```

Start the card with `state: { picks: {} }`. A **Clear** Button with
`setState` on `/picks` and `value: {}` empties every slot. To let only
certain herbs into a slot, add `accepts: { $state: "/drag/data/potency", gte: 2 }`
and a `reason`.

### Recipe 2: one target, several kinds

A target's `drop.kind` can be a list. A cauldron that takes herbs **and**
minerals but no tools:

```js
drop: { kind: ["herb", "mineral"], reason: "${/drag/data/$name} doesn't go in the pot" },
on: { drop: { action: "pushState", params: { statePath: "/pot", value: { $state: "/drag/data" } } } },
```

`pushState` adds to a list in state, so the pot fills with each drop.
Show the list with a small `FileTiles` bound to `/pot`, or count it.

### Recipe 3: stop using the same thing twice

Grey out a tile once it sits in a slot, and stop it being picked up again.
Give each tile its index in `data`, and compare each slot's stored index
with the tile's own when you build the tile in `card()`:

```js
// The slots store what was dropped: /picks/a, /picks/b (Recipe 1).
const inUse = (i) => ({ $or: [
  { $state: "/picks/a/n", eq: i },
  { $state: "/picks/b/n", eq: i },
] });

// Each gem tile, built in a loop over the gems with index i:
drag: { kind: "gem", data: { n: i }, disabled: inUse(i) },
className: { $cond: inUse(i), $then: "opacity-40 grayscale", $else: "transition hover:scale-105" },
```

Emptying a slot (`setState` on `/picks/a` with `value: null`) frees its gem
again with nothing else to write. The action still checks that no gem was
sent twice. **Untested** on `drag.disabled` with an `$or`: if the tile can
still be picked up, keep the grey look and let the slot's `accepts` refuse
it instead (`accepts: { $state: "/picks/b/n", neq: { $state: "/drag/data/n" } }`).

### Recipe 4: sorting into bins (a puzzle)

Three bins, each taking one kind; tiles carry their true kind. `accepts`
alone makes it a puzzle: a wrong drop shakes with a hint and nothing is
sent.

```js
const bin = (kind, label) => ({
  type: "Stack", props: { className: "relative min-h-24 w-32 grow rounded-lg border border-dashed border-white/30 p-2" },
  drop: { kind: "rune", accepts: { $state: "/drag/data/school", eq: kind }, reason: "${/drag/data/$name} isn't " + label },
  on: { drop: { action: "pushState", params: { statePath: "/bins/" + kind, value: { $state: "/drag/data" } } } },
  children: [ /* label, then the dropped runes from /bins/<kind> */ ],
});
```

For a real puzzle, don't put the answer in `data`: give `data` an index
and check in the action (`accepts` runs in the player's browser, so its
answer is visible to anyone who looks).

### Recipe 5: a hand of cards played to a table

Cards in hand are draggable Stacks with `data: { n }`; the table is a
target whose drop runs an action (`play`), which removes the card from the
hand in the result and applies it. Each drop is a real move, shown to
every player at once, so the action checks it's still that player's turn
and the card is still in their hand.

### When a drop does nothing

| Symptom | Cause |
| --- | --- |
| Can't pick it up | `drag` put **inside `props`**: it goes beside `props`, as `on` does. Or `disabled` is true |
| Target doesn't light up | Its `drop.kind` doesn't include the dragged `kind` (spelling, singular/plural) |
| Lights up, drop does nothing | `on.drop` missing or inside `props`; or an action name that isn't in `actions` |
| Action gets `null` params | Params read a path that `data` doesn't have (`/drag/data/id` vs `/drag/data/$id`) |
| Works in the browser, refused by the server | The action's own check disagrees with `accepts`; make them the same rule |
| Drops on the wrong thing on a phone | Targets too small or too close: 44 px at least (**Tap Targets and Pickers**, **Narrow Screens**) |
| A target in `elements` never takes drops | It isn't reachable from the card's root |

Always tell the creator to try **both** dragging and tap-then-tap, and on a
phone width (**Script Card Codex — Testing a Card**).
