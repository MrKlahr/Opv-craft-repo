---
name: Layout Codex — Mobile and Narrow Screens
description: Making a sheet work on phones and in the narrow in-game sidebar.
  Grids that drop from 3 columns to 2, cards that become a list, a portrait that
  moves above the text, rows that swipe sideways, showing or hiding parts by
  width, the common phone problems, and how to preview a phone on a PC. Read
  before any layout meant for phones, and when a user says a sheet looks wrong
  on mobile.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-09a758e350ff
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Mobile and Narrow Screens

A sheet is shown at very different widths:

| Where | Sheet width, roughly |
| --- | --- |
| Desktop, file open in the editor | 656 px (never wider) |
| In-game sidebar | 450–590 px |
| Phone | 340–390 px |

Design for 656 px and check that everything still works at **360 px**.

The working example is the **Mobile Showcase** file (role `Mobile`, section
`mobile` of the Layout Demo type). Every block in it responds to width, and
the element ids below (`mb-…`) are in its layout.

## Respond to the sheet, not the screen

Tailwind's `sm:`, `md:` and `lg:` classes follow the **browser window**. A
sheet in a 450 px sidebar on a wide monitor still gets the wide version, so
don't use them for layout.

Three tools follow the **sheet's own width**, everywhere:

1. **Wrapping by basis.** Columns with a starting width that drop underneath
   when there is no room. See **Sizing, Scrolling and Wrapping**.
2. **Container-query classes.** A class on a box makes it measurable; classes
   on its children switch at a set width. The table below lists every one the
   app ships.
3. **An auto-fill grid.** The browser picks how many columns fit.

## The container-query classes

Put the **container class** on a full-width Stack, and the **switching
classes** on Stacks, Images or Texts inside it.

| Container class | Switching classes | What it does | Switches at |
| --- | --- | --- | --- |
| *(none: the sheet itself is one)* | `@md:flex-row` on a vertical Stack | Column on narrow, row on wide | 448 px |
| `@container/entries` | `grid grid-cols-2 @md/entries:grid-cols-3` | Grid: 3 columns, 2 on narrow (`grid-cols-1` for 1) | 448 px |
| `@container/md-frontmatter` | `@md/md-frontmatter:flex-row` on the row, `w-full @md/md-frontmatter:w-48 @md/md-frontmatter:shrink-0` on the picture | Picture beside the text on wide, above it on narrow | 448 px |
| `@container/vn-reader` | wide: `hidden @min-[40rem]/vn-reader:flex`; narrow: `@min-[40rem]/vn-reader:hidden` | Two versions, one shown | 640 px |
| `@container/bulk` | wide: `hidden @xl/bulk:inline`; narrow: `@xl/bulk:hidden` | Two versions, one shown | 576 px |
| `@container/gmroll` | wide: `@max-sm/gmroll:hidden`; phone: `hidden @max-sm/gmroll:flex` | Something only phones see | 384 px |
| `@container/system` | `@max-lg/system:hidden` | Hide on narrow | 512 px |
| *(none)* | `@lg:block`, `@lg:flex-1` | Show or grow on wide | 512 px |

And one grid that needs no container:
`grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))]` gives two
columns at full width and one below about 610 px (`340px` is the other
compiled size).

Rules that matter:

- **Only these exact classes exist.** They are borrowed from the app's own
  components (the names `vn-reader`, `bulk`, `gmroll` are the app's), so there
  is no `@md/entries:grid-cols-4` or `@max-lg/system:flex`. Pair classes only
  as the table does.
- **Padding shrinks the measured box.** The container measures its own
  content width. A `p-3` container on a 656 px sheet measures 632 px and
  never reaches 640. Keep horizontal padding off the container and put it on
  the children (the Showcase's ruler does this).
- **The nearest container wins.** `@md:flex-row` measures the closest box
  marked as a container. A Stack with `wrap: false`, or any `@container`
  class, between them changes what is measured. Named containers avoid this.
- **The `inline` in `@xl/bulk:inline`** makes that wrapper an inline box. It
  works for a block of content, but prefer the `vn-reader` pair when 640 px
  suits.
- **These classes can disappear** when the app is rebuilt. If a switch stops
  working, check the Mobile Showcase's width ruler first.

## Patterns

### Card grid: 3 columns, 2 on phones (`mb-grid`)

`Grid`'s `columns` is an inline style and never changes, and a
`FileReferenceGrid` keeps its own column count (at most 3). For a grid that
changes, use a **Stack with grid classes**, repeated over the items, with a
one-item `FileReferenceGrid` as each cell:

```json
"mb-grid-wrap": { "type": "Stack",
  "props": { "direction": "vertical", "className": "@container/entries" },
  "children": ["mb-grid"] },
"mb-grid": { "type": "Stack",
  "props": { "direction": "vertical", "gap": "md",
             "className": "grid grid-cols-2 @md/entries:grid-cols-3" },
  "repeat": { "statePath": "/_tiles", "key": "slug" },
  "children": ["mb-cell"] },
"mb-cell": { "type": "Stack", "props": { "direction": "vertical", "gap": "none", "className": "min-w-0" },
  "children": ["mb-card"] },
"mb-card": { "type": "FileReferenceGrid",
  "props": { "items": [{ "$item": "slug" }], "columns": 1, "size": "sm",
             "fileTypeSlug": "layout-demo", "showAddNew": false, "referenceField": null,
             "titlePosition": "bottom", "metadataPosition": "hidden", "imageAspectRatio": "square" } }
```

The repeat needs a computed array of the items (here `_tiles`; see
**Styling One Item**). These cards are for display: they don't add, remove or
reorder. Keep the editable list elsewhere on the sheet (a Collapsible works),
or accept the fixed columns of a plain `FileReferenceGrid`.

One column of square cards fills a phone screen per item, so 3 → 2 usually
reads better than 3 → 1.

### Cards on desktop, a list on narrow sheets (`mb-swap`)

Build two versions inside a `@container/vn-reader` Stack. The wide one is the
card grid with `hidden @min-[40rem]/vn-reader:flex`. The narrow one is a list
with `@min-[40rem]/vn-reader:hidden`. Each row of the list is a horizontal
Stack with `flex-nowrap`:

- a small `Image` (`w-10 h-10 rounded-md shrink-0`) bound to the item's
  picture;
- the name, with `truncate min-w-0 grow`;
- a value, with `shrink-0`.

The in-game sidebar and phones both get the list.

### Portrait beside text, stacked on phones (`mb-hero`)

A character header: picture on the left, name and details on the right. Below
448 px the picture moves on top and fills the width. Use the `md-frontmatter`
row in the table. Give the text column `min-w-0` so long words wrap.

### Swipe row (`mb-swipe`)

Tiles that keep their size and scroll sideways: the usual phone answer for a
long row of items.

- Row: a horizontal Stack with `className: "flex-nowrap overflow-x-auto pb-2"`.
- Cells: `w-28 shrink-0`.

The `pb-2` leaves room for the scrollbar. On a phone people swipe; on a PC
they drag the scrollbar or use Shift+wheel.

### One line that shrinks (`mb-strip`)

`flex-nowrap` on the row and `flex-1 min-w-0` on the cells: every tile stays
on one row and shrinks. Fine for up to about five items. At phone width the
Mobile Showcase's six tiles cut their names to "Du…", which is when to switch
to a swipe row.

## Common problems on phones

- **`wrap: false` collapses.** It is not "one row": below 448 px it becomes a
  column and `flex-1` children shrink to nothing. Use `flex-nowrap`.
- **Fixed widths overflow.** `w-64`, `w-[440px]` or a large `min-w-*` can be
  wider than a phone sheet. Prefer fractions (`w-1/2`), or add `max-w-full`.
- **Long names push columns wide.** A flex child won't shrink below its
  longest word unless it has `min-w-0`. Then use `truncate` (one line) or
  `line-clamp-2`. Avoid `whitespace-nowrap` on anything but short labels.
- **Nothing hovers on a touch screen.** `hover:` and `group-hover:` effects,
  `showAddNewOnHover`, and hover-to-play clips never trigger on a phone. Don't
  hide anything essential behind hover.
- **Tabs crowd.** Five one-word tabs fit at 360 px; more get squeezed. Keep
  labels short, or group tabs inside tabs.
- **Overlays drift.** Badges and masks placed with fixed px offsets stay put
  while the tile under them shrinks. Position with `inset-0`, percentages or
  `bottom-0 right-0`.
- **Tiny text and targets.** Text under 11 px is hard to read on a phone, and
  a control smaller than about 40 px is hard to tap.
- **Weight.** Large images and video cost phone data. Upload pictures at about
  twice the size they show at, not at full resolution.

## Previewing a phone on a PC

The user does this; you can't see the sheet (see **Start Here**). Tell them
how:

1. **Browser device mode (best).** In Chrome or Edge press **F12**, then
   **Ctrl+Shift+M** (Cmd+Shift+M on a Mac). Pick a phone, or type a width such
   as 360, and reload. The whole app switches to its phone layout. Dragging
   the width handle shows each switch happen.
2. **A narrow window.** Restore the browser window from maximized and drag it
   narrow. Quick, but most systems stop at about 500 px.
3. **The game.** Opening the sheet in the in-game sidebar shows the
   450–590 px range.
4. **A real phone, once.** For touch, swiping, and anything hover-based.

Check three widths: **656** (desktop), **about 500** (sidebar) and **360**
(phone). While building, it helps to copy the Mobile Showcase's width ruler
(`mb-ruler`) into the sheet; it says which side of each switch the sheet is
on. Remove it when done.

When you change a layout for phones, tell the user what they should see at
each width ("at 360 px the cards become a list with small pictures on the
left") so they can confirm in one look.
