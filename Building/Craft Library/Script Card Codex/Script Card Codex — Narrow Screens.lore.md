---
name: Script Card Codex — Narrow Screens
description: Making a card work on phones and in narrow columns when you can't
  see it. The widths a card is shown at, why Grid columns and sm/md classes
  don't follow the card, the three things that do (wrapping by basis, container
  classes, rows that never wrap), working out a card's break points on paper,
  the common phone problems, and how the creator checks a phone width. Read
  before drawing any card with columns, grids or side-by-side panes, and when a
  creator says a card is misaligned or cramped.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-8a98e07b5c2f
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Narrow Screens

> **"The card looks wrong on my phone."** Also: *the two sides don't line
> up*, *the grid is squashed*, *the text is cut off*, *make it work on
> mobile*.

*Adapted from the Layout Codex's **Mobile and Narrow Screens**, which covers
sheets. The two guides should be kept in step.*

**You can't see the card**, and you usually can't open a browser either. So
don't wait to be told something broke: **work out each row's width on
paper** before you send the card (section 4). Then tell the creator exactly
what they should see at each width.

## 1. How wide a card is

| Where | Card width, roughly |
| --- | --- |
| The script editor's Test tab, desktop | about 575 px (the demo shop, measured from a screenshot) |
| A game's story column, desktop | depends on the window; assume 500–650 px |
| Phone | 340–390 px |

Take off the card's own padding (`px-4` is 32 px), so the content of a phone
card can be as narrow as **about 310 px**. **Design for about 560 and check
every row at 310.**

## 2. What does not follow the card's width

- **`Grid`'s `columns`** is written as an inline style. `columns: 2` is two
  columns at every width, and `columns: 4` is four tiles squeezed into
  whatever room there is. Use it for tiles that can shrink, never for side
  by side panes.
- **`sm:`, `md:`, `lg:`, `xl:` classes** follow the **browser window**, not
  the card. A card in a 450 px column on a wide monitor still gets the wide
  version. Don't use them for layout.
- **`wrap: false` on a horizontal Stack** is not "one row". It renders
  `@container flex-col @md:flex-row`: a row above 448 px and a column below,
  where `flex-1` children squeeze to nothing. Use the class `flex-nowrap`
  instead.
- **Classes that aren't compiled do nothing.** `@xl:grid-cols-4`,
  `@sm:…` and most named container variants that aren't listed below don't
  exist in the app's stylesheet. Check the Layout Codex's **Compiled Class
  List**.

## 3. What does follow it

### Wrapping by basis (the default answer)

A horizontal Stack **wraps by default** (`flex-wrap`). Give each child a
starting width, let it grow, and let it shrink below its content:

```js
// Two panes side by side, stacked on phones.
row({ gap: "md", align: "start", className: "w-full" }, [
  stack({ className: "w-56 grow min-w-0" }, [/* stock */]),
  stack({ className: "w-56 grow min-w-0" }, [/* bag */]),
]);
```

- `w-56` (14rem, 224 px) is the starting width (`basis-56` works too).
- `grow` shares out any spare room.
- `min-w-0` lets the pane shrink instead of pushing the card wider.
- **The break point is the sum of the bases plus the gaps.** Here it's
  224 + 12 + 224 = **460 px** of content. Wider than that, the panes sit
  side by side. Narrower, the second drops under the first, and each takes
  the full width.
- To move the break point, change the bases: `w-48` (192 px) breaks at
  396 px, and `w-64` (256 px) at 524 px. `w-1/2`, `w-3/5` and `w-2/5` are
  fractions of the row, so they only wrap when the content can't shrink.
- `align: "start"` keeps the tops level when the panes are different
  heights.

### Container classes

These switch at a set width **of a box**, not of the window. Put the
container class on a full-width Stack and the switching classes on Stacks
inside it. Only these exact pairs exist:

| Container class | Inside it | Does | Switches at |
| --- | --- | --- | --- |
| *(the nearest `@container`; a `wrap: false` Stack is one)* | `@md:flex-row` on a vertical Stack | Column on narrow, row on wide | 448 px |
| `@container/entries` | `grid grid-cols-2 @md/entries:grid-cols-3` | A 3-column grid that drops to 2 | 448 px |
| `@container/vn-reader` | wide: `hidden @min-[40rem]/vn-reader:flex`, narrow: `@min-[40rem]/vn-reader:hidden` | Two versions of a part, one shown | 640 px |
| `@container/gmroll` | `hidden @max-sm/gmroll:flex` (phones only), `@max-sm/gmroll:hidden` (never on phones) | Something only phones see, or never see | 384 px |
| `@container/system` | `@max-lg/system:hidden` | Hidden when narrow | 512 px |

*These were checked on file sheets in the Layout Codex. Cards use the same
stylesheet, so they should behave the same, but treat them as untested in a
card until the creator has seen one switch.*

- **Padding shrinks what is measured.** A container with `px-4` measures
  32 px less than its width. Keep padding off the container itself.
- **The nearest container wins.** Name the container (`/entries`) so a
  `wrap: false` Stack in between doesn't change what is measured.
- **These classes can disappear** when the app is rebuilt. A card should
  still be usable if a switch stops working.

### Rows that must not wrap

A heading with a number on the right, a name with a price, a tile's label:
when a row like that wraps on one side of a card and not on the other, the
two sides go out of line. Keep it on one line, and let the text give way:

```js
row({ justify: "between", className: "w-full flex-nowrap" }, [
  txt(name,  color, "min-w-0 truncate ..."),             // shrinks, ends in "…"
  txt(price, color, "shrink-0 whitespace-nowrap ..."),   // always whole
]);
```

- `flex-nowrap` on the row: one line.
- `min-w-0 truncate` on the part that may be long. A flex child won't
  shrink below its longest word without `min-w-0`.
- `shrink-0 whitespace-nowrap` on the short part that must stay whole.
- **Put the long part where truncating it costs least.** The demo shop used
  to say `CODEX ADVENTURER · BAG 3/8` on the left and `60 g` on the right.
  That heading wrapped in a 260 px pane and pushed the bag's grid lower
  than the stock's. Now the name stands alone (it can be cut short), and
  `3/8 · 60 g` stays whole on the right.

## 4. Working it out without seeing it

Before sending a card, go through each horizontal row and grid. Work out its
width at **560** and at **310** px of content. A rough text width is
**character count × 0.55 × font size** (× 0.62 for uppercase with wide
tracking, × 0.6 for monospace).

| Check | Example: the demo shop |
| --- | --- |
| Side-by-side panes: the sum of bases + gaps | 224 + 12 + 224 = 460. At 560 they sit side by side, about 274 px each. At 310 they stack, 310 px each |
| Tile grids: (pane − padding − gaps) ÷ columns | At 560: (274 − 16 − 12) ÷ 4 ≈ 61 px tiles. At 310: (310 − 16 − 12) ÷ 4 ≈ 70 px. A 36 px icon plus `p-1.5` (12 px) fits both |
| Each one-line row: does the text fit? | `CODEX ADVENTURER` at 11 px: 16 × 0.62 × 11 ≈ 110 px, plus `3/8 · 60 g` ≈ 60 px = 170. That fits 274, so nothing truncates |
| Fixed widths (`w-64`, `min-w-48`) inside a narrow pane | None |
| Buttons in a row | A horizontal Stack wraps them. That's fine |

**Anything over its width at 310 needs a decision:** let it wrap, drop
columns, or truncate. **Anything that wraps on one side of a split and not
the other** needs `flex-nowrap` (section 3).

Then tell the creator what to expect. For example: *"At full width the stock
and your bag sit side by side, with their grids starting level. On a phone
the bag moves under the stock, and each grid is the full card width with
four tiles a row."*

## 5. Patterns

- **Two panes → stacked:** wrapping by basis (section 3). Use it for a shop,
  a trade, a stash or a before/after.
- **Fewer tile columns on phones:** a Stack with
  `grid grid-cols-2 @md/entries:grid-cols-3` inside a `@container/entries`.
  For 4 → 3 or 4 → 2 there are no compiled classes. Stack the panes instead,
  so each grid gets the full width.
- **A swipe row:** a horizontal Stack with `flex-nowrap overflow-x-auto pb-2`
  and children `w-28 shrink-0`. The tiles keep their size, and people swipe
  sideways. This suits a long line of rewards or party portraits.
- **A row that just shrinks:** `flex-nowrap` on the row and `flex-1 min-w-0`
  on the cells. This works up to about five cells, then names become "Du…".
- **A part only for wide cards:** the `system` or `vn-reader` pairs. Never
  hide something essential, such as a price or a button.

## 6. Common phone problems

- **Hover does nothing on a touch screen.** `hover:` effects never trigger,
  so never put anything essential behind hover. A see-through Button does
  get taps.
- **Fixed widths overflow.** `w-64`, `w-[440px]` or a large `min-w-*` can be
  wider than a phone card. Prefer a basis with `grow min-w-0`, or add
  `max-w-full`.
- **Icons overflow small tiles.** Give a fixed-size icon `max-w-full
  max-h-full`, so it shrinks with the tile.
- **Absolute badges drift.** Place them with `bottom-1 right-1`, `inset-0` or
  percentages, not pixel offsets from the top left.
- **Tiny text and targets.** Text under 10–11 px is hard to read, and a
  control under about 40 px is hard to tap. A 4-column grid at phone width
  gives 70 px tiles, which is fine. Six columns are not.
- **Drag on phones** needs a finger held still a moment before it moves.
  Always offer a tap and a button as well (**Script Card Codex — Tap Targets
  and Pickers**).
- **Height.** A stacked card is twice as tall. Cut empty slots (show 4
  instead of 8 when the bag holds 2), or use a scrolling grid
  (`max-h-60 overflow-y-auto`). See **Script Card Codex — Compact Cards**.

## 7. How the creator checks

Tell the creator the first time you change a card for phones:

1. **Device mode (best).** Open the script's **Test** tab in Chrome or Edge.
   Press **F12**, then **Ctrl+Shift+M** (Cmd+Shift+M on a Mac), type a width
   of **360**, reload, and run the test. Dragging the width handle shows the
   moment the panes stack.
2. **A narrow window.** Restore the browser from maximized and drag it
   narrow. Most systems stop at about 500 px.
3. **A real phone, once.** Use it to check touch, holding to drag, and
   anything that scrolls.

Ask about **three widths**: full, about 500, and 360. Name the one thing to
look at in each ("do the two grids start level?", "does the bag drop under
the stock?").
