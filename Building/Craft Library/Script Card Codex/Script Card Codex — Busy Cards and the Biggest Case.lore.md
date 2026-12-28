---
name: Script Card Codex — Busy Cards and the Biggest Case
description: Lessons from a combat move picker that fit a one-on-one fight but
  fell back to a plain card in a four-against-four one. How to find and test the
  biggest case a card will meet, why to measure the built card instead of
  estimating, when art should be an inline SVG and when an uploaded PNG, which
  default props are safe to drop, and the script's own 64 KB. Read before
  building a card whose rows grow with the party, the foes or a list, or when a
  card "works in testing but goes plain in play".
$craft:
  referenceId: 01a26737-ca0a-7254-a732-5fdadc30c236
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Busy Cards and the Biggest Case

A move picker for fights drew a rich card in testing: one hero, one toad,
three moves. In play the party grew to four against four, and the card
turned into its plain fallback. Nothing had broken. The card had been
designed and guarded for the small case. This guide is what fixing it
taught (November 2026). The limits themselves are in **Script Card Codex —
Size Budget**; read that first.

## 1. Find what grows

List every part of the card that repeats with the game's data, and the
largest number each can reach in real play:

| Grows with | Example | Largest |
| --- | --- | --- |
| The party | An HP row per ally | 4 |
| The foes | A target tile per creature | 4 |
| The actor's options | A move row per talent or skill | 3–5 |
| A list in a file | Items, recipes, stock | The world's biggest |

The card's worst case is **all of them at their largest at once**, not each
on its own. Here are the measured numbers for the move picker:

| Fight | Moves | Elements | Size |
| --- | --- | --- | --- |
| 1 hero vs 1 toad | 3 | 90 | 23.2 KB |
| 4 vs 4 | 2 | 123 | 28.7 KB |
| 4 vs 4 | 3 | 132 | 31.5 KB |

Two things stand out. **Bytes ran out first, not elements**: 132 of 200
elements, but within a whisker of 32 KB. And **one extra move** pushed the
4-vs-4 card over the safety line.

## 2. Test the biggest case with a scene

Write a scene for it and keep it in the workspace's `.test-scenes/` (never
pushed):

```json
{
  "place": { "file": "<a place>" },
  "grid": { "columns": 32, "rows": 18 },
  "people": [
    { "file": "<hero 1>", "side": "ally", "square": "J14" },
    { "file": "<hero 2>", "side": "ally", "square": "K14" },
    { "file": "<hero 3>", "side": "ally", "square": "L14" },
    { "file": "<hero 4>", "side": "ally", "square": "M14" },
    { "name": "Foe 1", "of": "<creature>", "side": "enemy", "square": "J16" },
    { "name": "Foe 2", "of": "<creature>", "side": "enemy", "square": "K16" },
    { "name": "Foe 3", "of": "<creature>", "side": "enemy", "square": "L16" },
    { "name": "Foe 4", "of": "<creature>", "side": "enemy", "square": "M16" }
  ]
}
```

Then run the card **once for each actor**, because each has different
options:

```
craft scripts test "Scripts/Your Move.script.js" --as "<hero 1>" --input '{"who":"<hero 3>"}' --scene .test-scenes/four-v-four.json
```

and read the `Card: drawn, 28.0 of 32 KB, 132 of 200 elements` line for
each. The actor with the most options is the one that matters.

## 3. Measure the card, don't estimate it

The picker had a guard written when cards were capped at 100 elements:

```js
// Rough estimate: guessed at the elements, before building anything.
if (12 * moves.length + 10 * (foes.length + allies.length) > 89) return plainCard(result);
```

The estimate said 104, so it threw away a 4-vs-4 card that was really 123
of 200 elements. Guards written as formulas go stale when Craft's limits
change, and they're wrong whenever a row's real cost moves. Build the card,
then measure it:

```js
const card = { root, state };
// Bytes as Craft counts them (UTF-8), and elements in a nested tree.
const bytes = encodeURIComponent(JSON.stringify(card)).replace(/%[0-9A-F]{2}/g, "x").length;
const count = (x) => x && typeof x === "object" ? (x.type ? 1 : 0) + (x.children || []).reduce((a, c) => a + count(c), 0) : 0;
return bytes > 31500 || count(card.root) > 190 ? plainCard(result) : card;
```

(For a card built flat, `{ root, elements }`, count `Object.keys(elements)`
instead; **Size Budget** has that version and a guard that drops optional
parts one by one.)

Keep a plain fallback, but treat it as a safety net. If a real game reaches
it, the card is too heavy for the biggest case: slim it (sections 4–5).

## 4. Inline SVG or uploaded PNG

Inline SVG (**Script Card Codex — SVG Art in Cards**) costs its whole
encoded text **every time it is written into the card**. An uploaded image
costs its URL, about 110 bytes. On a busy card that difference decides
whether it fits. Three inline pictures on the move picker (a header badge,
a shield icon and a column divider ornament) were about 2.1 KB; as uploaded
PNGs they're about 360 bytes.

| Keep it inline SVG when… | Upload it as PNG when… |
| --- | --- |
| It must **stretch to any box** (`cover` with `preserveAspectRatio='none'`, or no size at all): a slanted banner edge, a frame, a bar | It keeps **one shape**: an icon, a badge, an ornament, a medallion |
| Its **colors come from the data** (a rarity, a Sphere, a side) | Its colors never change |
| It **animates** with SMIL (a liquid bar, a shimmer) | It's still |
| It's tiny (under about 150 bytes) | It's bigger than a URL, and especially if it repeats on every row |

The stretch case is the one to watch. An SVG with no fixed proportions
stretches to fill a `cover` box of any shape; a PNG has fixed proportions,
so `cover` **crops** it. A slanted cut that lines up at desktop width would
be cut off at phone width. Keep stretchy art inline.

**Uploading.** Craft's uploader takes GIF, PNG, JPEG and WebP, **not SVG**,
and stores a still WebP (at most 4096 px a side). Uploads are free. Render
the SVG to a PNG first, at about 4× the size it shows at, then upload:

```js
// node render.cjs: needs the sharp package (npm i sharp)
const sharp = require("sharp");
const svg = decodeURIComponent(DATA_URI.slice("data:image/svg+xml,".length))
  .replace(/<svg/, "<svg width='384' height='72'");   // 4× a 96×18 badge
await sharp(Buffer.from(svg)).png().toFile("badge.png");
```

```
craft image upload badge.png
```

It prints the image's URL; put that in the script where the `data:` URI was.
Look at the PNG before uploading, because a missing `%23` (a raw `#`) gives
an empty picture.

## 5. Leave out what is already the default

Every prop on every element is written into the card. On the move picker,
the helper that made every Stack wrote `direction: "vertical"`, 78 times,
about 1.6 KB. Craft's renderer lays a Stack out vertically unless its
`direction` is `"horizontal"`, so it could go.

Check a default before dropping it. Not every prop defaults to what you'd
guess:

| Prop | Default | Safe to drop |
| --- | --- | --- |
| Stack `direction: "vertical"` | vertical | **Yes** |
| Stack `gap` | `"md"` | Only where you meant `"md"`. `gap: "xs"` or `"none"` must stay |
| `bgImageFit: "cover"` | cover | **Yes** |
| Stack `align` | `"stretch"` (vertical) / `"start"` (horizontal) | Only where that's what you want |

Fix it once in the shared helper (`pane`, `el`, `stack`) and every element
on every card gets lighter.

## 6. Other savings that helped

- **Dead constants.** Old art URLs and colors left over from a redesign cost
  the script's source, not the card, but the source has its own limit
  (section 7).
- **Comments.** Keep one line that says why; the history lives in the push
  messages.
- **Big strings in state.** The move picker keeps three repeated animated
  SVGs in the card's starting `state` and binds them where needed, so each
  is written once. State has its own 4 KB limit, so this only works for a
  few.

## 7. The script's own 64 KB

The card's 32 KB is per card; the **script file** has its own limit of
64 KB, counted on the source. Inline SVG builders, kit functions and two or
three card layouts add up. `craft check` reports a script over it ("A
script can be at most 64 KB"), and the GM skips that script until it's
fixed. When a script is close:

- remove what nothing uses (`grep` each constant: a name found once is
  only its definition);
- build repeated SVG from small helpers instead of writing it out four
  times;
- move a card that is its own step into its own script (**Size Budget**).

Check after every change, not only at the end. A few hundred bytes of new
art can tip a script that was fine.

For the check to run every time such a card changes (the pass line, testing
each actor, proving the full design was drawn), see **Script Card Codex —
Checking a Card Before You Hand It Over**.

See also **Script Card Codex — Size Budget** (the limits, measuring, a size
guard), **Script Card Codex — Full or Lite** (choosing lighter art for busy
cards) and **Script Card Codex — SVG Art in Cards** (writing inline SVG).
