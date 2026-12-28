---
name: Script Card Codex — Compact Cards
description: How to make a tall script card fit the screen, since in a game a
  tall card is cut off or the story scrolls past it. Covers a header band in
  place of a stacked header, smaller fixed-size pictures, framed slots, one-row
  formulas and actions, result and EXP strips on one line, plain shells for
  read-only cards, and what prose to cut. Read when a user says a card is bulky,
  long, cut off or has empty space.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-685f3085352a
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Compact Cards

*Adapted from the Layout Codex's Script Cards guides (the Layout Codex is this package's sister package for file layouts). Keep the two in step.*

In a game, a card sits in the story column. A card taller than the screen
gets cut off, or the story's auto-scroll jumps past its top, and players
miss the header or the button. A card that fits on one screen gets used. When
a user says a card is "bulky", "long" or "cut off", work through this list
from the top; each step usually saves more than the next.

Ask the user for a screenshot or a mockup if they have one, and match it:
"compact" means different things to different people.

## 1. A header band, not a header stack

A picture above an eyebrow above a title above a subtitle above a tip is
five rows. Put them side by side instead:

```
[ round picture ] | EYEBROW · RANK 4       | *A tip with the **names** in bold,
                  | The item's name        |  wrapping beside the title*
                  | Makes X · a known way  |
```

- A horizontal Stack with `wrap: true`: on a phone it wraps to two rows by
  itself.
- The picture fixed and round: `w-20` or `w-24 aspect-square shrink-0 rounded-full`.
- The title column only as wide as it needs: `min-w-0 basis-48`.
- The tip takes the rest: `flex-1 min-w-0 basis-56`, with a thin divider
  before it (`w-px self-stretch` with the rule colour).
- Title `text-2xl`, not `text-3xl`: that alone saves a line on long names.

## 2. Fixed, smaller pictures

A picture box that fills its grid column grows with the screen: on a wide
screen four ingredients become four large squares. Give boxes a fixed size
instead:

| What | Size that worked |
| --- | --- |
| A slot picture (an ingredient, a gem) | `w-20 h-20` |
| A small option (a rune, a charm) | `w-14 h-14` |
| The toast's hero picture | `w-40 aspect-square` |
| A header medallion | `w-20`–`w-24` round |

Fixed sizes also stop pictures being **cropped** oddly: a tall picture in a
wide box loses its top and bottom. Use `bgImageFit: "contain"` for line art
and icons, and the default (cover) for painted pictures in square boxes.

## 3. Framed slots

Put the slot's picture, name and detail line inside **one** framed box (a
`rounded-xl border p-2` Stack), and make the whole frame the tap target. It
reads as one thing and saves the gap between a picture and a separate
caption. A `Grid` with `columns: 3` or `4` keeps them in one row.

Craft's `Slot` is a ready-made framed slot in one element (label, picture,
name and a detail line, in `size` `"sm"`, `"md"` or `"lg"`). Use
`size: "sm"` for a tight row of ingredients. Build your own frame only when
the slot must carry the world's art.

For a strip of many small pictures, `FileTiles` with `size: "xs"`,
`face: "image"` and `layout: "row"` keeps them on one line that scrolls
sideways instead of growing taller.

## 4. One row for each kind of thing

- **A formula or sequence**: its label and the sentence so far on the left
  (`shrink-0 w-28`), the options as a grid on the right
  (`flex-1 min-w-0 basis-56`). On a phone it wraps.
- **The result preview**: one centred line of pips
  (`On a 10+  POTENCY ✦✦✦✧✧  QUALITY ✦✦✦✦✧`), not a meter per number.
- **Actions**: every Button in one wrapping row, the primary first.
- **Section headings**: a small uppercase label with a rule running to the
  edge, on one line (`EYEBROW ———————— ✦`), not a heading and a separate
  divider.

Use `gap: "sm"` between a panel's sections; `md` and up adds a lot over a
whole card.

## 5. Cut the prose

Explanations are the longest and least-read part of a card. On a work card:

- one short tip, in italics, with the key words in bold, and nothing more;
- no sentence under each option saying why it doesn't fit: dim it, and
  give the reason in one short detail line or the Button's `reason`;
- no description in picker rows: the tile's picture opens the file for
  anyone who wants to read it.

## 6. Results on one line

The card after the work is done often grows a row per fact. Fold them:

- **What was made**: the toast (**Script Card Codex — Toasts, Motion and Sound**),
  or for a plain result one row: the item's tile, then a line of marks
  (traits, quality) in the accent colour, then "Next: …".
- **Experience**: one line, then one bar:
  ```
  +2 CRAFT EXP   first Athanor seal kit         ✦ RANK 4 REACHED
  [=========-------------]   6 to Rank 5 · 8 total
  ```
  A horizontal wrapping Stack of three Texts for the line (the amount in the
  heading font, the reasons `flex-1 min-w-0`, the rank-up mark
  `whitespace-nowrap`), then a `Progress` in a `flex-1 min-w-0` Stack beside
  a `whitespace-nowrap` caption. Put a rule above it (`border-t
  border-amber-300/30 pt-2`). This replaced a Hero, a Meter and a list, at
  about a third of the height.

## 7. Plain shells for read-only cards

A long read-only card (a survey of what's in a room, an inspection, a
welcome with a list of tasks) is shorter and lighter without the panel:
no padding, no border, no corners. Use the plain shell from **Script Cards
— Styling and Shells** and lay the content straight on the story's page:

- group long lists under small uppercase headings, with each group as a
  `FileTiles` row (`layout: "row"`, `size: "sm"`), which scrolls sideways
  instead of growing taller;
- put the most useful line first; a player reading a survey wants "what
  can I do here", not the history of the place.

## Before and after

Tell the user what you changed and what it saved, in rows and lines, not
pixels: "the header is now one band instead of five rows; slots are 80 px
instead of full width; the tip moved beside the title". Then ask them to
look in a game, not only in the editor: a card that fits in the editor's
test run can still be too tall in a game's story column.
