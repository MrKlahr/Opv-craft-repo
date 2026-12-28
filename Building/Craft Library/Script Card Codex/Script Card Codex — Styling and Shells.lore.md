---
name: Script Card Codex — Styling and Shells
description: How to make a script's card look like the world's own sheets
  (colours, fonts, borders, background art through bgImage, bgColor, color and
  className), which layout components a card can and can't use, which card
  components to keep (Slot, FileTiles, choice Buttons), styling a card's
  Buttons, arbitrary Tailwind values, and the three card shells (framed panel,
  plain, toast) and when each fits. Read before styling or restyling any card.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-95ded2a428a0
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Styling and Shells

*Adapted from the Layout Codex's Script Cards guides (the Layout Codex is this package's sister package for file layouts). Keep the two in step.*

## A card takes the sheets' styling

A card is drawn from the same json-render format as a file type's layout.
Craft's docs now say so outright: a card can use **every layout component
except** `Include`, `SectionSwitch`, `FileReferenceGrid`,
`PageReferenceGrid`, `ReferenceValue`, `TurnTracker`, `Select` and
`VoiceSelect`, and **every component, card or layout, takes `className`**.
The layout components keep their styling props:

| Component | Styling that works in a card |
| --- | --- |
| `Stack`, `Grid`, `Card` | `bgColor`, `bgImage`, `bgImageFit`, `className` |
| `Text` | `color`, `className` |
| `Markdown` | `color`, `className` (`**bold**` and `*italic*` inside) |
| `Image` | `size` follows the card: `sm` is a 64 px thumbnail, `md` 160 px, `lg` 320 px |
| Card components (`Frame`, `Button`, `Slot`, `FileTiles`…) | `tone`, `className` |

**One spelling difference:** a layout prop value of more than one word is
written in snake_case in a card, like the rest of a script. `bgImageFit` is
`"tile_x"` or `"tile_y"` in a card where a sheet writes `"tile-x"`.

So everything the Layout Codex (the sister package) teaches for sheets carries over: a
`bgImage` frame, a gold border, a gradient, `font-serif italic` titles,
uppercase eyebrows with wide tracking. **Only classes the app already
ships work**, exactly as on a sheet: Tailwind can't build a class while the
game runs. Craft's docs list a set of motion, transform and glow classes
that **always** work in a card (see **Script Card Codex — Toasts, Motion and
Sound**); for anything else, check the Layout Codex's **Compiled Class List** (in the Layout Codex package). A class
that isn't compiled does nothing, silently.

**Arbitrary values** (`shadow-[0_0_16px_rgba(…)]`, `tracking-[0.2em]`) are
the risky kind. Craft's docs say to write a listed step instead
(`duration-2500`, not `duration-[2500ms]`). The arbitrary classes in these
guides were checked in the app and work because the app
happens to ship them; prefer a listed class where one exists
(`shadow-amber-400`, `drop-shadow-lg`, `tracking-widest`), and treat a new
arbitrary value as untested.

### Reuse the world's own art and colours

The quickest way to make a card belong is to take what the sheets already
use. Open the world's main file types (`.craft/file-types/<slug>.json`) and
collect:

- the **colours** their layouts write (`bgColor`, `color`, border classes):
  the ink, the heading colour, the label colour, the panel colour;
- the **uploaded art** their layouts use (`bgImage` and `src` URLs):
  panel textures, corner pieces, dividers, line icons;
- the **fonts**: the project's theme fonts show in a card as they do on a
  sheet; `font-serif` and the other compiled font classes work too.

Put them in constants at the top of the script (a `C` object for colours,
an `ART` object for image URLs), and build every card from those. A later
restyle is then one edit.

A file's picture field takes only a hosted URL (a pasted `data:` URL is
refused there). A card is different: its `bgImage` and `Image` `src` also
take a `data:image/svg+xml,…` URI the script builds, which is how every art
kit in this package works (**Script Card Codex — SVG Art in Cards**). A
file's own picture (an item's `image.url`) can be read in `run()` and passed
to the card in the result.

### Which components to build from

Craft's card components (`Frame`, `Outcome`, `Roll`, `Meter`, `Facts`…)
are made for the story's dark panel and look the same in every world. That
is their strength for a dice roll, and their limit for a card that should
look like your world. Use them where they fit, and build the rest from
`Stack`, `Grid` and `Text`:

- **Keep** `Roll`, `Dice`, `Meter`, `Changes`, `RollTable`, `Roster` and
  `Versus`: they do work no hand-built Stack can, and their look is shared
  on purpose.
- **Keep** `FileTiles` for any list of the world's files: it is the only
  way to show a file's picture and name and open it on a tap, and it is
  cheap in bytes. It now also does picking (`selected`), picture-only tiles
  (`face: "image"`), a sideways row (`layout: "row"`) and dragging.
- **Keep** `Slot` for anything the player fills: an ingredient, a gem
  setting, an equipment slot. It has an empty look and a filled one, and
  takes drag and drop (**Script Card Codex — Tap Targets and Pickers**).
- **Prefer** `Button` with `variant: "choice"` for a pick among options: a
  full-width row with an icon, a description, a price and a check on the
  `selected` one, in one element.
- **Replace** `Frame` with your own shell when the card should look like the
  sheets. Its header is fixed; a Stack shell can carry the world's panel art,
  a picture of the thing being made, your own fonts. Keep `Frame` when the
  card should read as one of Craft's own (a roll, an attack, a loot drop);
  `Frame` takes `className` too, so a border or a glow can still be yours.
- `Outcome` is fine for a short warning ("Not ready yet") even in a styled
  card.

Copy component names, prop names and values exactly as Craft's script
docs give them: a prop that isn't listed doesn't exist, and a value that
isn't listed is refused (`craft check` reports it with its line).

## Styling a Button

A card's `Button` merges `className` onto the `<button>` element. Craft's
docs now list `className` on every component; it is how a picture becomes a
button (**Script Card Codex — Tap Targets and Pickers**) and how a button
answers the pointer.

- Try Craft's own props first: `variant` (`default` for the card's one
  primary action, `secondary`, `outline`, `danger`, `choice`), `icon` (a
  card icon name or an emoji), `meta` (a price after the label),
  `description` (on a choice row), `selected`, and `disabled` with a
  `reason`.
- A Button's text is always small (12 px), whatever its label or class.
  Make a button feel big with its box (`h-10 px-6`), not its text, or put
  large `Text` beside it.
- `variant` still sets its colours, and `className` adds to them. A see-through
  Button (`bg-transparent border-transparent`) is proven; recolouring a
  visible one is untested, so try it on one button before restyling them all.
- A press that feels alive, from Craft's docs:
  `"transition duration-150 hover:scale-105 active:scale-95"`. Without
  `transition` the hover snaps.
- A refused press already shakes the Button; don't add your own.
- On wide screens a small Button carries its own height (`md:h-7`). To
  stretch one, add `md:h-full` (or another `md:` height) so yours wins.

## Three shells

Most cards in a game are one of three kinds. Give each kind its own shell,
and use it the same way on every card, so players learn what each look
means.

### 1. The panel: a card players work in

A shop, a crafting bench, a choice with buttons. A framed box set apart from
the story: the world's panel colour or texture, a gold border, rounded
corners, padding. Corner ornaments and a medallion header (a round icon or
the item's picture, an eyebrow, a title, a rule) make it read as the
world's own.

```js
const panel = (kids) => el("Stack", {
  direction: "vertical", gap: "sm", bgColor: C.panel,
  // bgImage: ART.glass, for a texture behind it
  className: "relative overflow-hidden rounded-2xl border border-amber-300/40 shadow-[0_0_18px_rgba(0,0,0,0.35)] px-4 py-4 min-w-0",
}, kids);
```

- Corner pieces are four small `absolute` Stacks with the corner art as
  `bgImage` and `rotate-90`, `rotate-180`, `-rotate-90` for the other three.
  They cost four elements and four image URLs: make them the first thing
  the size guard drops (**Script Card Codex — Size Budget**).
- A frosted look (`backdrop-blur-md` over a semi-transparent `bgColor`)
  works on the story's dark page.

### 2. Plain: a card players read

An inspection, a survey of what's around, a welcome, a verdict: words and
tiles, nothing to press, or one button. A full panel around these looks
heavy and makes a long card longer. Draw them straight on the story's
page:

- one header line: a small icon, the eyebrow, the title, all on one row;
- a thin gold rule under it;
- then the content, with no box around it.

This is also the right shell when a card is long: it saves the panel's
padding and border on every side.

### 3. The toast: an accomplishment

Something was made, repaired, discovered, learned. Everything centred: a
gold-starred eyebrow ("✦ Crafted ✦"), the item's picture large on a soft
glowing halo, its name large, then its numbers as gold ✦ pips. Keep it
short: it is a moment, not a report. See **Script Card Codex — Toasts, Motion and
Sound** for the halo, the shine and the pips.

### A shared kit

When a world has several card scripts, write the shells once as functions
(`panel(kids)`, `plain(header, kids)`, `toast(t, kids)`) and copy the same
block into each script. A script can't import code from another, and a
script called by name draws no card, so each script needs its own copy.
Mark the block with comment lines (`// ---- card kit ----` and
`// ---- end card kit ----`) and tell the user it is shared, so a change to
one copy is made to all.

## Words on a card

- **Words go under pictures, not over them.** A name or a check mark laid
  over art is hard to read and hides it. Put the name, then a short
  detail line, under the picture box.
- **Eyebrows** are short and uppercase with wide tracking
  (`uppercase tracking-[0.2em] text-xs`); **titles** large in the heading
  font (`text-2xl font-serif italic leading-tight`); **detail lines**
  `text-xs` in the label colour.
- **Bold names in a tip.** Use `Markdown` for a hint with names in bold:
  `content: "*Write **Calcinate** before **Dissolve**.*"`.
- Light text on a light picture: add `drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]`.
