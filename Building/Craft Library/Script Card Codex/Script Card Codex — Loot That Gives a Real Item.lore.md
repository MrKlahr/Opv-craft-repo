---
name: Script Card Codex — Loot That Gives a Real Item
description: "\"\\\"How do I make a chest open and give the player an actual
  item from my world?\\\" A loot reveal on a script card (tech pod, isometric
  chest or isometric gift box) where a real item file rises out and a Take
  button puts it in the player's inventory. Covers wiring it to the world's own
  player, item type and inventory field (a list of items, or rows with
  quantities), rewards that play on arrival vs. tap to open, the Take action,
  high-end vs. budget animation, recoloring, and size budgets.\""
$craft:
  referenceId: 01a26737-ca0a-7254-a732-83cebf9c2f2b
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Loot That Gives a Real Item

> **"How do I make a chest open and give the player an actual item from my
> world?"** Also asked as: *a loot box after a fight*, *a gift that gives a
> sword*, *a reward card with a Take button*, *a supply drop*.

**The short answer.** Three parts, all in one script:

1. **`run()` decides the reward**: it looks up the player and the item's file
   and puts what the card needs (name, category, picture) in the result.
2. **`card()` plays the reveal**: a container opens and the item rises out
   (this guide, with the drawings from **Script Card Codex — Loot Reveal
   Containers**).
3. **A Take action changes the game**: it adds the item to the player's
   inventory field and saves. Or skip the button and grant it in `run()`.

*Try it (Guides + Demos edition):* `Script Card Codex/Scripts/Codex Loot Chest`.
Run it from the script editor's **Test** tab, tap the chest, then **Take**:
the test lists the change to **Codex Adventurer**'s bag (test runs save
nothing). Change `object`, `tier` and `item` in the test form to try the others.

---

## 1. What the world needs

| Piece | In the demo | In your world |
| --- | --- | --- |
| An item type | `Codex Item` (category, rarity, value, picture) | Your own: "Equipment", "Item", "Gear"… Any type works; the card reads its name, picture and a category if it has one |
| Who gets it | A `Codex Hero` looked up by name | `await game.playerCharacter()`: whoever pressed the button |
| Where it goes | The hero's `bag`: rows of `{ item, quantity }` | Your character's inventory field, in one of two shapes (below) |

Open the world's character type (`.craft/file-types/<slug>.json`) and find
its inventory field. It is one of these:

- **A list of items**: `"inventory": { "type": "array", "items": { "type":
  "string", "referencedFileTypeSlug": "equipment" } }`. Each entry is one item;
  two swords are two entries.
- **Rows with a quantity**: `"bag": { "type": "array", "items": { "type":
  "object", "properties": { "item": { …reference… }, "quantity": { "type":
  "integer" } } } }`. One row per kind of item.

`.craft/types/world.d.ts` shows the exact field names for scripts.

## 2. The Take action

**Rows with a quantity** (the demo's shape):

```js
lootTake: {
  async run(input, { game, result }) {
    if (result.phase !== "open") throw new Error("Open it first.");
    if (result.taken) return result;                                  // a second tap does nothing
    const me = await game.playerCharacter({ include: ["bag"] });      // demo: files("Codex Hero").get(name, …)
    if (!me) throw new Error("Join the game to take it.");
    const slug = result.item.slug;                                    // read from the file when the card opened
    const bag = (me.bag || []).filter((r) => r.item);                 // skip rows whose item was deleted
    const row = bag.find((r) => r.item.$slug === slug);               // compare slugs, not names
    if (!row && bag.length >= (me.bagSize ?? 8)) throw new Error("Your bag is full.");
    const next = row
      ? bag.map((r) => ({ item: r.item, quantity: (r.quantity || 1) + (r === row ? 1 : 0) }))
      : [...bag.map((r) => ({ item: r.item, quantity: r.quantity || 1 })), { item: slug, quantity: 1 }];
    await me.update({ bag: next });                                   // send the whole list back
    return { ...result, taken: true, takenNote: result.item.name + " is in your bag." };
  },
},
```

**A list of items** (like the starter Character's `inventory` of Equipment):

```js
const me = await game.playerCharacter({ include: ["inventory"] });
const item = await game.files("Equipment").get(result.item.slug);
await me.update({ inventory: [...(me.inventory || []), item] });
```

- **Include the list** (`include: ["bag"]`) so each row's `item` is the file
  itself; then `r.item.$slug === slug` finds it. Comparing names misses
  "runed-shortsword" vs. "Runed Shortsword".
- **One read, not two.** The item was read when the card opened, and its
  slug is in the result, so Take reads only the player. Every read counts
  toward the run's 3 seconds (section 10).
- **Write the whole list back.** `update` replaces a field; there is no
  "append". A row's `item` can be the file object or its slug.
- **Throw to refuse.** The card shows the message and nothing is saved: a
  full bag, a missing item, a second Take.
- **Show what happened.** Draw `takenNote` where the Take button was, so the
  player sees the item went in.
- **The GM hears it.** Each press, and what it changed, reaches the GM at the
  start of the next turn; no need to tell it again.

To give the item **without a button** (a quest reward), do the same
`update` in `run()` and draw the card already "taken".

## 3. The card: three layers on one stage

The stage is a `relative` `Stack` (`w-44 h-40`). Everything inside it is
`absolute inset-0`, stacked in this order:

1. **Container** — a `Stack` whose `bgImage` is the container's SVG
   (`bgImageFit: "contain"`). It holds the box, its glow, beam, burst, sparks
   and confetti. The SVG does its own animation (SMIL), so it plays the moment
   the card shows, with no wait on the server.
2. **Reward** — a `Stack` holding the item's art. It rises out with Craft's
   motion classes, then floats. It is **not** part of the container drawing,
   so one reward design works with every container, and an item's own picture
   can be used.
3. **Tap target** (tap-to-open only) — a transparent `Button` over the whole
   stage. The stage has `transition-transform duration-150 active:scale-95`,
   so it squashes the instant it's pressed, before the server answers.

After the reveal, the toast shows the item's name and a **Take** button
(`variant: "default"`, `icon: "bag"`), with the same entrance delay as the
toast. Once taken, the button becomes a line of text:

```js
s.taken
  ? txt("✓ " + s.takenNote, c.SP, "text-xs pt-1")
  : el("Button", { label: "Take", variant: "default", icon: "bag",
      className: "mt-1 px-6 transition duration-150 hover:scale-105 active:scale-95" }, null, press("lootTake"))
```

## 4. Recipe A — a reward that plays as the card appears

For loot after a fight, a quest reward, a daily gift: no tap, the reveal
plays as soon as the player sees the card. `run()` decides the reward (and
gives it to the character, if your world tracks that), then returns what the
card needs.

```js
async run({ item }, { game }) {
  const file = await game.files("Equipment").get(item);
  if (!file) throw new Error("No item called " + item);
  // …add it to the character here, if your world tracks inventory…
  return {
    item: { name: file.$name, category: file.category || "Treasure", value: file.value ?? null,
            image: (file.image && file.image.url) || null },
    seq: 1,
  };
},
card(result) {
  const c = CHEST_PAL.arcane;                       // or the world's own palette
  const it = result.item;
  const art = it.image
    ? { type: "Stack", props: { bgImage: it.image, bgImageFit: "cover",
        className: "w-14 h-14 rounded-xl border-2 border-white/80 shadow-lg overflow-hidden" } }
    : { type: "Stack", props: { bgImage: ITEM_ICONS[it.category] || ITEM_ICONS.Treasure,
        bgImageFit: "contain", className: "w-14 h-14 drop-shadow-lg" } };
  return {
    type: "Stack", props: { direction: "vertical", gap: "sm", align: "center", className: "w-full" },
    children: [
      { type: "Stack", props: { className: "relative w-44 h-40" }, children: [
        { type: "Stack", props: { bgImage: chestSequence(c, result.seq), bgImageFit: "contain",
            className: "absolute inset-0" } },
        { type: "Stack", props: { direction: "vertical", align: "center", gap: "none",
            className: "absolute inset-0 pt-2 pointer-events-none animate-in fade-in zoom-in-50 slide-in-from-bottom-12 duration-700 delay-900 fill-mode-backwards" },
          children: [{ type: "Stack", props: { className: "animate-float" }, children: [art] }] },
      ] },
      { type: "Text", props: { text: it.name, color: c.SP,
          className: "text-sm font-semibold uppercase tracking-[0.2em] animate-in fade-in slide-in-from-bottom-2 duration-500 delay-1500 fill-mode-backwards" } },
    ],
  };
},
```

- **The reward layer needs two Stacks.** The outer one comes in
  (`animate-in …`); the inner one floats (`animate-float`). One element can't
  do both.
- **`fill-mode-backwards`** keeps the reward hidden until its delay ends.
  Without it, it shows, then jumps back to start.
- **Players who ask for less motion** see the card as it ends: open container,
  reward in place. Nothing to write for that.

## 5. Recipe B — a loot box the player taps open

Keep a `phase` in the result. The card draws `frame(c, "active")` with a
transparent tap `Button` while `phase` is `"idle"`, and the Recipe A layers
once it is `"open"`.

```js
actions: {
  open: {
    run(input, { result }) {
      if (result.phase === "open") return result;          // a second tap does nothing
      return { ...result, phase: "open", seq: result.seq + 1 };
    },
  },
},
// In card(), while idle:
//   container layer: frame(c, "active", false) with className "absolute inset-0 animate-float"
//   tap layer: { type: "Button", props: { label: "​",
//       className: "absolute inset-0 md:h-full border-transparent bg-transparent hover:bg-white/5 rounded-xl" },
//     on: { press: { action: "open" } } }
// and give the stage "relative w-44 h-40 transition-transform duration-150 active:scale-95".
```

- **`seq` makes every open replay.** The sequence SVG carries it in a comment
  (`<!--seq-->`), so each open is a new image and its timeline restarts. Bump
  it on every action that should replay the animation.
- **The press waits for the server** (about 1–2 s on a slow moment) before the
  card redraws as open; the `active:scale-95` squash answers the tap at once.

## 6. Two tiers

| | **High-End** | **Budget** |
| --- | --- | --- |
| Container | One SVG, `sequence(c, seq)`, plays the whole open as one SMIL timeline, then idles (beam flicker, glow pulse, rising motes) | Two still frames (`active`, `open`) plus a 410 B burst ring |
| Motion | Shake, sparks, burst ring, lid/panels open, glow, beam: all timed inside the SVG | Closed frame `animate-wiggle`, then `animate-out zoom-out-95` at 400 ms; open frame `animate-in zoom-in-75` at 400 ms |
| Container bytes | Pod ≈ 5.6 KB · Chest ≈ 8.9 KB · Gift ≈ 7.6 KB | ≈ 4–7 KB (two frames + burst) |
| Reward rises at | `delay-900` | `delay-500` |
| Toast at | `delay-1500` | `delay-1000` |
| Use when | The reveal is the moment: a chest after a boss, a daily reward | The card already holds a lot, or reveals repeat often (a shop's Buy) |

### High-end timeline (all three containers follow it)

| Time | What happens |
| --- | --- |
| 0–0.35 s | Container shakes; sparks flash (pod, chest) |
| 0.3 s | Burst ring expands; confetti flies (gift) |
| 0.35–1.0 s | Opens: pod panels fan out · chest lid swings back on its hinge · gift lid pops off, spins and flies away |
| 0.45–0.7 s | Mouth glows, light beam rises |
| 0.9 s | Reward rises out (Craft classes, on the reward layer) |
| 1.2 s on | Idle: beam flickers, glow pulses, motes drift up |
| 1.5 s | Toast with the item's name slides in |

## 7. The five keyframes

Every container comes as five still frames, `frame(c, name, lite)`:

| Frame | Shows | Use it for |
| --- | --- | --- |
| `inactive` | Closed, lights dimmed, no glow | Locked or not yet earned |
| `active` | Closed, glowing (looping glow and ring/twinkles unless `lite`) | Ready to open; the idle state of a loot box |
| `pressed` | Closed, with sparks or confetti | A thumbnail of the tap moment |
| `opening` | Halfway: lid lifting or swinging | A thumbnail, or a third crossfade step |
| `open` | Open, mouth glowing, light beam | After the reveal; a "claimed" state |

`lite = true` drops the looping animation inside the SVG and saves a few
hundred bytes; use it for thumbnails and for the budget tier.

## 8. Recoloring blind

Every color in a container comes from its palette: a plain object of named
**slots**. To theme a container for a world, write a new palette and pass it
as `c`. Never edit the drawing's code to change a color.

| Slot | Pod | Chest | Gift |
| --- | --- | --- | --- |
| `D` | Darkest body face | Darkest wood (right face) | Box right face (shadow side) |
| `M` | Mid body face | Mid wood (front face, lid underside) | Box front face |
| `L` | Lightest body face (lid) | Light wood (lid top) | Lid top |
| `T` | — | Metal trim, straps, lock | Ribbon and bow |
| `TD` | — | Trim shadow, edge lines | Ribbon shadow side, bow knot |
| `RIM` | Light strips, ring, glow, beam | Runes, glow, beam | Glow, beam, some confetti |
| `SP` | Sparks, burst, motes | Sparks, burst, motes | Burst, motes, confetti |
| `PAT` | — | — | Pattern dots (`null` = plain box) |
| `name` | Shown in the toast | Shown in the toast | Shown in the toast |

Rules that keep a recolor looking right without seeing it:

- **`D` → `M` → `L` must get lighter, in that order.** The faces are lit from
  the top-left; swapping them turns the box inside out.
- **`RIM` is the one saturated color**: the glow, beam and magic. Pick it from
  the world's accent (see **Script Card Codex — Genre Palettes**).
- **`SP` is near-white, tinted toward `RIM`** (`#fff4c8` for a gold glow,
  `#e6fcff` for cyan).
- **`T` must stand out from `M`**: gold or silver trim on dark wood, a strong
  ribbon on a pale box. `TD` is `T` darkened about 40%.
- **Same drawing, new mood.** The gift's Luxury, Sage and Christmas are one
  drawing:

| Palette | D | M | L | T | TD | RIM | SP | PAT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Luxury Gold | `#cdb9a5` | `#efe1d3` | `#f8efe6` | `#cfa548` | `#8a6a24` | `#ffcf73` | `#fff7e0` | `null` |
| Christmas | `#1d5232` | `#2b7444` | `#3a8f56` | `#d32f2f` | `#861c1c` | `#ffd26e` | `#fff4c8` | `#e8fff0` |

The reward's icons keep fixed colors on purpose: the item is the item,
whatever box it came out of.

## 9. The reward item

The reward is any item file, looked up by name in `run()`:

- **With a picture** (`image.url`): shown in a framed tile, `bgImageFit:
  "cover"`, so any picture works.
- **Without one**: an icon for its `category` from `ITEM_ICONS`: Weapon
  (sword), Armor (shield), Consumable (potion), Gear and Treasure (gem).
- The toast shows its name, then its category and value (`Weapon · 25 gp`).

*Example file:* `Script Card Codex/Demo World/Items/Runed Shortsword` (a Weapon
with no picture, so it shows the sword icon).

## 10. Size budgets

| Limit | Value | What it means here |
| --- | --- | --- |
| A card | 32 KB, 200 elements | A reveal with its reward and toast is 7–12 KB, leaving plenty of room |
| One still frame | Pod 2.0–2.4 KB · Chest 2.8–3.2 KB · Gift 1.5–3.2 KB | A strip of all five costs 10–16 KB: show it only in a demo |
| A script's source | 64 KB | The three containers' code is ≈ 22 KB; copy only the ones a world uses |
| A run, file reads and changes included | 3 s | Building a reveal takes under 1 ms. The run is ~80 ms, almost all of it file reads |

**"The script ran too long."** Craft's file reads usually take tens of
milliseconds, but now and then one stalls. In testing, 1 run in 10 of the
loot demo's start stalled past 3 s, and another took 0.7 s. The script's own
work takes under 1 ms. So:

- **Read as few files as possible.** Keep what you need in the result, and
  don't read it again in an action unless it can have changed.
- **Read in parallel**, not one after another:
  `const [item, me] = await Promise.all([game.files("Item").get(name), game.playerCharacter({ include: ["bag"] })]);`
- **One `get` with `include`** beats a `get` for each row of a list.
- **If it happens anyway**, run it again. A stall is Craft's, and nothing
  was saved: a run that fails saves none of its changes.

## 11. Drawing a new container

Draw it in the same isometric system so it sits with the others
(`isoXY`, `isoPts`, `poly` in the Containers guide):

- **2:1 isometric.** `x` runs down-right, `y` down-left, `z` up. A box shows
  three faces: front-left (`y = Y`, color `M`), front-right (`x = X`, `D`)
  and top (`z = H`, `L`).
- **Painter's order.** Draw what's behind first. An open box is: lid parts
  that are behind it, `isoInterior()` (floor, far walls, shadow), mouth glow,
  beam, then the box's front faces, which hide the inside below the rim.
- **A hinged lid** can't rotate in 3D, so each lid face's `points` are
  animated through a few angles (`<animate attributeName='points'
  values='0°;22°;45°'>`). Past 45° the underside faces the viewer, so the
  lid is drawn as two face sets: the outer set (0–45°) hides at 0.6 s with
  `<set attributeName='visibility' to='hidden'>`, the underside set (45–105°)
  shows at the same moment.
- **A lid that comes off** is simpler: one group with a translate, a rotate
  and an opacity fade, all from 0.35 s.
- **Set the edge stroke once on a `<g>`**, not on every face: it saves about
  1 KB per frame.
- **Keep the timeline's times** (shake 0–0.35 s, open from 0.35 s, beam by
  0.7 s) so a new container's reward and toast delays still fit.
- **SMIL times start when the image loads**, which is when the card shows.
  Each image has its own clock, so two SVGs on one card can't be synced to
  each other except by matching their `begin` times.
