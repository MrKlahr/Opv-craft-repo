---
name: Script Card Codex — Size Budget
description: The limits a script card must fit (32 KB and 200 elements per card,
  4 KB starting state, 10 live files, 80-character tile details, 64 KB script
  source and result), how to measure a card with craft scripts test, what costs
  the most, ways to make a card smaller, and a size guard that drops optional
  parts. Read before building a large card, or when a card shows nothing or the
  default card.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-8f2ec11c6752
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Size Budget

*Adapted from the Layout Codex's Script Cards guides (the Layout Codex is this package's sister package for file layouts). Keep the two in step.*

## The limits

These are Craft's own numbers (the script docs, "Script cards → Limits").
Earlier versions of these guides said 16 KB and 100 elements; Craft has
since doubled both.

| What | Limit |
| --- | --- |
| A card, as `card()` returns it | **32 KB** |
| Elements in one card | **200** |
| Files across a card's tiles | 100 |
| A card's starting `state` | 4 KB |
| Files a card reads live (`files`) | 10 |
| A tile's `detail` or `badge` | 80 characters |
| A tile button's `label` or `reason` | 60 characters |
| A drop target's `reason` | 200 characters |
| Actions one script declares | 20 |
| Bindings one press runs in a chain | 5 |
| A script's source file | 64 KB |
| What `run()` or an action returns | 64 KB |

A card over a limit doesn't fail the script: what it did still counts, but
players see **no card of yours**, and the test run says why. A **press**
is stricter: if an action works but the card it would draw next is over a
limit, the press fails and saves nothing. The player is told only that the
card hit a problem; an editor of the world is told why ("the card is
34.7 KB; a card can be at most 32 KB").

## Measure it: `craft scripts test`

You can now measure a card without the app. From the workspace:

```
craft scripts test "<path to the script>" --input '{"item":"Runed Shortsword"}'
```

It runs the script as a dry run against the world's files as the server has
them (your source on disk, saved or not) and ends with a line like

```
Card: drawn, 13.7 of 32 KB, 70 of 200 elements
```

or the reason the card can't be drawn. Add `--as <character>` to set who
`game.playerCharacter()` is, and `--press <action> --params '<json>'` to
press a Button after the run and see the card that press draws. A script
must have been pushed once before it can be tested this way.

Test with **the largest input you expect**: the most slots, the longest
names, every optional line shown. `craft check` and `craft push` also warn
when a card's written-out parts alone come near a limit, but they can't see
the run's data, so a test run is still the real check. Tell the user the
number ("about 14 KB at its fullest, of 32") with the card.

You still can't see the card itself. Ask the user to look at it in the
script editor's **Test** tab.

## What costs the most

A crafting bench (a header, two slots with their pickers, nine tappable
items) measured 13.7 KB and 70 elements. With 32 KB to spend, most cards now
fit easily; the bytes still go on the same things, and they still add up on
a big shop or a long picker:

- **Image URLs.** A hosted image URL is about 110 bytes, and it is written
  out in full every time it is used. Nine pictures are 1 KB before anything
  else. `FileTiles` costs nothing here: Craft fills in each tile's picture
  after the run.
- **Class strings.** A see-through tap target's classes are about 120
  bytes, and every tappable picture repeats them. A glow is another 40.
- **Picker lists.** Every row is a file id (36 bytes), a detail line and a
  button with its press.
- **Text in other alphabets and symbols.** The limit counts UTF-8 bytes,
  not characters: `✦` is 3 bytes, an emoji 4.

## Counting inside the script

When a script needs to know its own size (the size guard below), count the
way Craft does:

```js
// Bytes as the card limit counts them (UTF-8), not characters.
const bytes = (v) => encodeURIComponent(JSON.stringify(v)).replace(/%[0-9A-F]{2}/g, "x").length;
```

`JSON.stringify(spec).length` counts characters and undercounts every `✦`.
Don't count on `TextEncoder` or `Buffer` being there in a script; the
`encodeURIComponent` trick is plain JavaScript.

## Making a card smaller

In rough order of how much each saves:

1. **Lists of files as `FileTiles`, not Button rows.** A tile is a file id
   and a few short fields; Craft fills in the name and picture after the
   run. A row of Stack, Text and Button costs five times more. Craft's docs
   say the same: 25 rows of Buttons and Text reach the element limit.
2. **Craft's card components over hand-built ones.** A `Slot` is one
   element where a hand-built framed slot with a tap target is five. A
   `Button` with `variant: "choice"` is one option row with an icon, a
   description, a price and a check mark.
3. **Ids, not whole files.** Return `$id`s from `run()`; never pass whole
   file handles into a tile list.
4. **Live values instead of copies.** A value read from a file with the
   card's `files` (`{ $state: "/files/me/gold" }`) is a short binding, and
   it stays right as the sheet changes.
5. **Short params.** A button's `params` are written into the card. Send an
   index (`{ n: 3 }`) and look the thing up in the action, rather than an
   id or a name. The action must still check that the index exists.
6. **Leave out defaults.** Don't write a prop at its default value:
   `bgImageFit: "cover"` is the default, `gap` on a Stack with one child
   does nothing.
7. **Repeated classes in a constant.** It doesn't save bytes in the output,
   but it keeps every copy identical, so you can shorten one string and
   shrink them all.
8. **Cap long lists.** Past about 12 tiles, set `shown: 8` and a
   `moreLabel` on `FileTiles`: the card shows 8 and a button that opens the
   rest in a window players can scroll and search. For a hand-built picker,
   list the first six and always include the one in use.
9. **Drop the prose.** A paragraph explaining what the card does is the
   first thing players skip. A one-line tip is enough.

For a card whose rows grow with the party, the foes or the options (and
when to swap an inline SVG for an uploaded PNG), see **Script Card Codex —
Busy Cards and the Biggest Case**.

## A size guard

Some parts of a card are nice to have: corner ornaments, a tip, a long
confirm message, the last rows of a picker. Collect them in a list as you
build, in the order you'd give them up, and drop them only if the card is
too big. This version is for a card built flat (`{ root, elements }`), as
that bench is:

```js
const LIMIT = 31500;       // a little under 32 KB
const MAX_ELEMENTS = 190;  // a little under 200
const optional = [];       // keys of elements to drop first, in order

// ...while building:
const tip = txt("Tap a slot to choose its stone.", C.label, "text-sm italic");
optional.push(tip);

// ...last thing in card():
function finish(root) {
  for (const k of optional) {
    if (bytes({ root, elements: els, state }) <= LIMIT && Object.keys(els).length <= MAX_ELEMENTS) break;
    for (const e of Object.values(els)) if (e.children) e.children = e.children.filter((c) => c !== k);
    delete els[k];
  }
  return state ? { root, elements: els, state } : { root, elements: els };
}
```

The guard keeps the card showing in the rare case the data is bigger than
you planned for (a recipe with seven ingredients, a name 60 letters long).
Design for the guard never firing in ordinary play. With 32 KB, many cards
don't need one; add it when a list in the card grows with the world's data.

## The script's own 64 KB

Shared kit code, long rule tables and two or three card layouts add up. A
script that draws a menu, a work card and a result card can reach 60 KB.
When one is close:

- move a card that is its own step into its own script (a menu script that
  opens the bench script's card, rather than one script for both);
- copy only the kit functions a script actually uses;
- keep long reference text in the world's files and read it in `run()`.
