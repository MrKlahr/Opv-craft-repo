---
name: Script Card Codex — Tap Targets and Pickers
description: How players pick things on a script card. First Craft's own tools
  (Slot with drag and drop, FileTiles with selected and tile buttons, choice
  Buttons), then the hand-built patterns for a card in the world's own look - a
  see-through Button over a picture, a gold glow and ✦ on what's selected,
  tapping again to undo, a fixed order, and slots that open an inline picker
  with the card's state (Dialog and Drawer don't exist in cards). Read before
  building any card where players pick things.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-9e6c16e22a0e
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Tap Targets and Pickers

*Adapted from the Layout Codex's Script Cards guides (the Layout Codex is this package's sister package for file layouts). Keep the two in step.*

Players pick ingredients, runes, gear and options far more happily when
they can tap the thing itself rather than a "Choose" button next to it. A
card can do that.

## Start with Craft's own tools

When these guides were first written, a card had no way to make a picture
tappable or to fill a slot, so everything below was built by hand. Craft
now ships the pieces, and its script docs describe them ("Drag and drop",
"Slot", "File tiles", "The card's own state"). Reach for them first; they
cost fewer bytes and elements, work with a keyboard, and handle phones.

| The job | Craft's way |
| --- | --- |
| Tap a file's picture to pick it | `FileTiles` with a tile `button` that sets a pick, and `selected` bound to it (`selected: { $state: "/picks/ring" }`) |
| A pick among a few options | `Button` with `variant: "choice"` (icon, label, description, `meta`), `selected` on the picked one |
| A socket to fill (an ingredient, a gem setting, an equipment slot) | `Slot`, filled by **drag and drop** or by tapping the thing and then the slot |
| Only some things fit a socket | The target's `drop: { kind, accepts, reason }`: those that would take it light up, the rest dim, and a wrong drop shakes and shows `reason` |
| A strip of small pictures to drag from | `FileTiles` with `size: "xs"`, `face: "image"`, `layout: "row"`, and `drag` on each tile |

A drag-and-drop socket, in short:

```js
{
  type: "Slot",
  props: { label: "Accent", hint: "Drop a stone", shape: "round",
           title: { $state: "/picks/accent/$name" }, image: { $state: "/picks/accent/$image" } },
  drop: { kind: "stone", accepts: { $state: "/drag/data/rarity", neq: "Common" },
          reason: "${/drag/data/$name} is too plain for an accent" },
  on: { drop: { action: "setState", params: { statePath: "/picks/accent", value: { $state: "/drag/data" } } } },
}
// ...and the things to drag:
{ type: "FileTiles", props: { size: "xs", face: "image", layout: "row",
  files: stones.map((s) => ({ file: s.id, drag: { kind: "stone", data: { rarity: s.rarity } } })) } }
```

- `drag` and `drop` go **beside** `props`, like `on` and `visible`.
- A tile's drag always carries its file in `data` as `$id`, `$name`,
  `$image` and `$type`, so the Slot can show the picture and name at once.
- The picks stay in the card's state, in the player's browser, until a
  Button sends them (`params: { accent: { $state: "/picks/accent/$id" } }`).
  The action must check them again: a player can send anything, and a
  `$state` param with no value is left out of the input.
- A landed drop pops and a refused one shakes, with nothing to write.
  Players who asked for less motion see a short glow instead.

The Layout Codex's **Script Card Showcase** (its `drag` card) is this pattern in full: two Slots, a row
of specimens to drag, an accent that refuses Common stones, and an action
that checks the picks. It was run with `craft scripts test`, which drew it
and refused a Common accent with the action's own words. **How dragging
feels on a phone is untested**: ask the user to try it there.

Use the hand-built patterns below when the card must wear the world's own
art (a carved socket, a framed panel) and Craft's look won't do, or when
the tap should run an action at once rather than fill a pick.

## A picture that is a button

Lay a see-through `Button` over the picture box. The box must be `relative`;
the Button fills it.

```js
// Tap target: a see-through Button over a `relative` picture box.
const TAP_CLS = "absolute inset-0 md:h-full rounded-xl border-transparent bg-transparent hover:bg-amber-300/10 hover:border-amber-300/70";
const NO_LABEL = "​"; // zero-width: a label is required, and a visible one shows on hover

el("Stack", { bgColor: C.disc, bgImage: stone.image, className: "relative w-14 h-14 rounded-xl border border-amber-300/40" }, [
  el("Button", { label: NO_LABEL, className: TAP_CLS }, null, { press: { action: "charm", params: { n: j } } }),
]);
```

Why each part is there:

- **`absolute inset-0`** spreads the Button over the box.
- **`md:h-full`**: on wide screens a small Button keeps its own height
  (`md:h-7`, about 28 px), so without this only the **top strip** of the
  picture is tappable on a PC, and players report "it only works when I
  hover over the top". On phones it works without it.
- **`bg-transparent border-transparent`** hides the Button; the hover
  classes give a soft gold wash and edge so players can see it's live.
- **The zero-width label** (`"​"`): a Button needs a label, and a
  visible one shows over the picture when hovered.
- **Rounded to match** the box (`rounded-xl` on both), so the hover edge
  follows the picture's corners.

The name and any detail go **under** the box, as `Text`, not in the
Button's label.

Any binding works on the press: one of the script's actions, or a
`setState` that opens a picker (below). A tap target can sit over a whole
framed slot (picture, name and detail in one box) just as well as over a
bare picture: put `relative` on the frame and the Button last among its
children.

## Showing what's selected

Mark a selected picture three ways at once, so it reads at a glance and
without colour alone:

1. **A gold edge and glow**:
   `border-amber-300/80 shadow-[0_0_16px_rgba(251,191,36,0.45)]` in place of
   the idle `border-amber-300/40`.
2. **A ✦ in the corner**, as a `Text` laid over the box:
   `absolute top-1 right-1.5 text-lg leading-none pointer-events-none drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]`.
   `pointer-events-none` lets taps through to the Button under it. Put it
   after the Button among the box's children, so it draws on top.
3. **Optional motion**: `animate-float` on the box makes a picked rune bob
   gently (**Script Card Codex — Toasts, Motion and Sound**). Older guides called
   it `animate-prelude-float`; `animate-float` is the name Craft's docs list.

The glow above is an arbitrary value that was checked in the app. Craft's
docs list coloured shadows that always work in a card: `shadow-lg
shadow-amber-400` is the listed way to get a gold glow.

Mark **everything that is in use the same way**, including what the
script picked for the player (the only batch that fits, a default). A
player who sees one gold ✦ and one plain slot thinks the plain one is still
empty.

Dim what can't be picked (`opacity-60`) rather than hiding it, and say why
in the detail line under it, or in the Button's `reason` on a normal
button.

## Every pick needs a way back

If a tap picks something, a second tap on the same thing should take it off.
Players expect it, and a card with no way back forces them to start over.

```js
charm: {
  input: { n: { type: "integer", minimum: 0 } },
  run({ n }, { result }) {
    if (!result.stones[n]) throw new Error("No such stone.");
    if (result.charms.includes(n)) return { ...result, charms: result.charms.filter((c) => c !== n) };
    if (result.charms.length >= MAX_CHARMS) throw new Error("Two charms at most.");
    return { ...result, charms: [...result.charms, n] };
  },
},
```

When a choice is full (two of two picked), leave the picked ones tappable
(to take off) and the rest without a Button.

## Keep options where they are

Draw options in a **fixed order** every time the card redraws. If the
picked option jumps to the front, or the list re-sorts by what's in use,
the next tap lands on a different thing from the one the player aimed at.
That reads as "I tapped one and the other lit up". Sort once in `run()`,
and keep that order for the life of the card.

Two options that look identical (two batches of the same cloth) need
something under the picture that tells them apart: a quality, a quantity,
where it came from.

## Slots with an inline picker

For each slot, a framed box shows what's in it; tapping the box opens a list
of what could go there, **inside the card**, under the slots. Picking from
the list fills the slot.

For a slot the player fills by picking a thing, **a `Slot` with drag and
drop** (above) is now the simpler answer. Use this inline picker when the
list needs more than a picture to pick by (a detail line, an "In use"
badge, a price), or when the slot is drawn in the world's own art.

`Dialog` and `Drawer` aren't card or layout components: a card that uses
one is refused ("unknown component type", and players get the default
card). Build the picker from the card's own state instead:

1. Give the card `state: { open: "" }`.
2. Each slot's tap target sets which picker is open:
   `{ press: { action: "setState", params: { statePath: "/open", value: "setting" } } }`.
3. Each slot's list is a `FileTiles` with `layout: "list"`, shown only while
   it is the open one: set `visible: { $state: "/open", eq: "setting" }` on
   the element (beside `type` and `props`, not inside `props`).
4. Put the lists in one inset panel with a heading and a **Done** button
   that sets `/open` back to `""`, and show the panel while anything is open:
   `visible: { $state: "/open", neq: "" }`.
5. Each row's button runs the action that fills the slot. The row in use
   gets a badge instead (`badge: "In use"`).

```js
const p = el("FileTiles", {
  layout: "list", size: "sm",
  files: listed.map((j) => ({
    file: S[j].id, detail: S[j].rarity,
    ...(j === at ? { badge: "In use" } : { button: { label: "Use", press: { action: "pick", params: { slot: "setting", n: j } } } }),
  })),
});
els[p].visible = { $state: "/open", eq: "setting" };
```

What to know about it:

- **The state is the player's own**, in their browser. Opening a picker
  doesn't open it for anyone else and saves nothing; a reload closes it.
  The pick itself is an action, so it is saved and every player sees it.
- **After an action, the card redraws** from the new result, and the slot
  shows the new pick. Ask the user whether the picker should close after a
  pick or stay open for another. A normal `Button` can close it with
  `onSuccess: { set: { "/open": "" } }`. A tile's button `press` can now be
  a chain of up to 5 bindings, like a Button's, so it can fill the slot and
  then close the picker:
  `press: [{ action: "pick", params: { slot: "setting", n: j } }, { action: "setState", params: { statePath: "/open", value: "" } }]`.
  A refusal stops the chain, so the picker stays open when the pick fails.
  (The chain on a tile button is from Craft's docs and untested here; the
  Layout Codex's Showcase still closes with its **Done** button.)
- **Hidden pickers still count** toward the card's 32 KB: every slot's list
  is in the spec. Cap each list (six rows is a good start) and always
  include the option in use.
- **A tile's picture opens the file**, so the list doubles as "read more":
  the detail line only needs what players pick by (quality, quantity, a
  trait), not the description.

## Side by side for comparing

When a slot's choices differ by a number or two (quality, quantity, price),
a `layout: "list"` FileTiles is the easiest to compare: one row each, the
numbers in the detail line, the button at the end. A grid of pictures is
better when the picture is what tells them apart (runes, gems, colours).
