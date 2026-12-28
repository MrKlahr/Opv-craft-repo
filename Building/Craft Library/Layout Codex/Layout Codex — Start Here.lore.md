---
name: Layout Codex — Start Here
description: Read this first, before designing, editing or auditing any
  file-type layout, and before telling a user a layout effect is impossible.
  When the user asks you to read these guides, it says how to reply (with a menu
  of what you can now do for them). Explains what the Craft layout docs leave
  out, how to work without seeing the result, and which Layout Codex guide
  covers what.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-1914e2c9e1f9
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Layout Codex — Start Here

This package teaches what file-type layouts can do beyond what the Craft
platform's layout instructions describe. Everything in these guides was built
and checked in a real browser. The platform instructions are accurate as far as
they go, but they leave out most of the styling surface. That includes most
places `className` works, positioning and overlays, image-based frames, custom
grid tiles, per-item effects, and several components and props.

## When the user asks you to read these guides

If the user asks you to read the Layout Codex (or "the layout guides", or
"these files") **without naming a task**, read this guide and skim the rest.
Then reply with the menu below, so they can pick what to do next. Don't start
editing anything before they choose.

Reply in your own words, but keep this shape: one opening line, the menu
grouped as below, and a closing question. Keep each item to one line and in
plain language; the user may not know Tailwind or layout terms. Only offer
what the guides cover.

> I've read the Layout Codex. Here's what I can now do with your file-type
> layouts. Pick one, or describe what you want:
>
> **Make a sheet look the way you want**
> 1. Restyle a sheet: colours, fonts, spacing, borders, rounded or square
>    corners. Fonts can go well beyond the theme's menu: about 130 Google
>    Fonts, picked by genre (gothic, sci-fi, western, pixel…).
> 2. Frame sections with your own art (borders that stretch, dividers,
>    ornaments, backgrounds, colour fades), or put a backdrop behind the top
>    of the sheet that fades into the background: the file's own picture, or
>    drawn art. Dress the tab bar with art behind it.
> 3. Lay out columns that stack neatly on narrow screens, and boxes that
>    scroll.
> 4. Make a sheet work on phones: grids that go from 3 columns to 2, cards
>    that turn into a list, rows you swipe sideways, parts shown only on
>    wide or narrow screens.
>
> **Lists of linked files** (inventory, abilities, party, spells)
> 5. Turn a list into round, hexagon or triangle tiles that stay editable,
>    with the name and a value under each.
> 6. Show tiles more than three across, with wrapping names and badges such
>    as quantity or "Featured".
> 7. Show a list (factions, allies, crests) in a box that never changes size:
>    one large shield, then a pair, then a 2×2 or 3×3 grid as it grows.
> 8. Make one item stand out: bigger, glowing, dimmed or pulsing, by rarity,
>    status or anything else on it.
> 9. Build equipment slots or a paper doll around a figure, with a male or
>    female silhouette chosen from the character.
> 10. Group a list under category or level headings without nested repeats, or
>     add live filter pills, sort controls, and a Cards/Ledger view switcher.
>
> **Stats, trackers and popovers**
> 11. Stat lines with dotted leaders ("Strength ........ +2").
> 12. Icons next to a value, such as a different icon for each rarity or item
>     type, and progress bars with a gradient fill (blue to white-hot).
> 13. One-tap play-time trackers (dots, clocks, bars with −/+, multi-state
>     wound boxes, condition chips, and skill checkboxes) that stay editable
>     even when their maximums or bonuses are computed (`editPath`).
> 14. Floating hover tooltips showing a stat's math breakdown, and fanned
>     tarot or spell card hands that lift on hover.
> 15. Show or hide parts of a sheet depending on a value (class, type, level,
>     whether a field is filled in).
>
> **Motion** (used sparingly)
> 16. Add a little movement: a gentle bob, a pulse or a slow turn on any
>     piece of art (still for players who asked for less motion), or a GIF
>     or video from your Studio that plays when you hover over it.
> 17. Bring a character to life in a scene: an animated portrait that plays
>     on hover, or a figure that gently bobs in front of layered art.
>
> **Fixing and checking**
> 18. Review an existing sheet and suggest improvements.
> 19. Fix something that looks wrong: overlapping pieces, misaligned tiles,
>     something hidden or showing when it shouldn't.
>
> **Script cards**
> 20. Style the cards your scripts show players (shops, crafting, results)
>     to match your sheets, with tappable pictures and celebratory toasts.
>
> Which file type should we work on, and what would you like it to do?

Adapt it to the project when you can. If you know the project's file types,
name one or two real examples ("for example, round tiles for your
Character's Abilities list"). If you already looked at a sheet, put the
items that fit it first. Leave out an item that clearly can't apply.

**Skip the menu** when the user already asked for something specific ("read
the guides, then make my inventory round"). Do the task instead, following
the guide it needs.

When they pick an item, open the guide for it (see "Which guide to read"
below), look at their file type's schema and layout, and say what you plan
to change before you change it.

## The rule that matters most

**Undocumented is a different thing from impossible.** When the platform
instructions say nothing about an effect, check these guides. If they say
nothing either, the honest answer is "untested", and the next step is to try it.

## Two limits Craft enforces

These are refused when a layout is saved or pushed, so check before you
write:

- **No inline images.** No `data:` URI anywhere in a layout: not in `src`,
  not in `bgImage`. Older layouts and older advice put SVG straight into the
  layout; that no longer saves. Every image is a hosted URL. Craft's own
  docs say the same, and SVG isn't an upload format (GIF, PNG, JPEG and WebP
  are). Simple art can still be drawn as SVG, then rendered to PNG and
  uploaded, and an animated SVG's motion given back with `motion-safe:`
  classes (see "Drawn art: SVG source, PNG upload" in **Images and
  Frames**).
- **1 MB per layout.** The whole `layout` of a file type, as JSON. Typical
  hand-built sheets are 20–150 KB.

If you find an inline image in a layout you are editing, don't copy it and
don't build on it: tell the user it has to be converted to an uploaded image
before the layout will save again.

## You cannot see the sheet

You cannot open a browser, render a layout, or take a screenshot. The user can.
So before you tell a user that something is impossible, or that you cannot do
it, say this first, in your own words:

> I can't see how a layout renders, and Craft's layout documentation is
> incomplete, so I can't rule this out just because it isn't documented. I can
> try it, and you can tell me what you see.

Then offer to try. Decline only when a guide says the thing does not work, and
name the guide when you do.

## Working without seeing the result

1. **Change one thing at a time.** A small change that fails is easy to
   diagnose from the user's description. Five changes that fail together are
   not.
2. **Say what the user should see, and where.** "The three specimen tiles
   should now be round, with a gold ring, under the Round tiles heading." A
   precise prediction lets the user confirm or correct you in one line.
3. **Ask them to look**, and wait for the answer before building on the change.
4. **Treat their description as the truth.** If they say the badge looks
   behind the ring, it looks behind the ring, whatever the z-index says.
5. **Keep the way back.** Before a large rewrite, note that
   `revert /file-types/<slug>.json` restores the previous version. Prefer dot-path
   updates to one section over rewriting the whole layout.
6. **Never report a visual result as done until the user has confirmed it.**
   Say "pushed; please check X" instead.

## Which guide to read

| Task | Guide |
| --- | --- |
| Any `className` styling, or choosing a Tailwind class | **Styling and Tailwind**, then **Compiled Class List** |
| Putting one element on top of another; badges, overlays, fixed shapes | **Positioning and Overlays** |
| Frames, borders made of art, decorative images, icons for enum values, gradients (including gradient progress bars), a faded backdrop behind the sheet, art behind the tab bar, the no-inline-images and 1 MB limits, drawing art as SVG and uploading it as PNG, animation: compiled classes, GIFs and video | **Images and Frames** |
| Reference grids: round tiles (editable or not), equipment slots and paper dolls, moved names or metadata, more than three columns, tiles that resize with the list length | **Custom Grid Tiles** |
| A list of carried items beside a large item preview, with expandable rows on touch | **Split Inventory** |
| One-tap play-time trackers (`Dots`, `Clock`, `Progress` with `stepper`, `Stepper`, multi-state `TrackBoxes`, `ConditionToggles`, skill `Toggle` rows) and editing computed arrays with `editPath` | **Trackers and editPath** |
| Custom one-tap filter pills (invisible `Toggle` overlays), inline enum sort/filter bars, and view switchers (`SectionSwitch`) | **Interactive Views and Filters** |
| Floating stat-breakdown hover tooltips (`group-hover:block`) and fanned tarot/spell card hands (`-space-x-3` + rotation) | **Hover Cards, Tooltips and Card Hands** |
| Grouping a list by level, rarity, or category without nested repeats (flat interleaved header rows vs outer group repeat) | **Grouped Lists Without Nested Repeats** |
| Label/value lists and stat lines with dotted leaders ("Strength ..... +2") | **Label and Value Rows** |
| Making one item in a list look different from the others | **Styling One Item** |
| Columns, scrolling boxes, sheet width | **Sizing, Scrolling and Wrapping** |
| Phones and the in-game sidebar: grids that change column count, cards that become a list, swipe rows, showing or hiding by width, previewing a phone on a PC | **Mobile and Narrow Screens** |
| A `visible` condition that shows or hides the wrong thing | **Visibility Conditions** |
| A component or prop the platform docs don't list | **Components and Props** |
| Saving a schema on a type that has a hand-built layout | **After a Schema Save** |
| Corners, colours, or a sheet that looks different in a game | **Theme and the Play View** |
| Changing the project's fonts, a font not in the theme menu, fonts for a genre | **Fonts** |
| The card a script draws for players (its `card()`): styling, size, tappable pictures, pickers, toasts | **Script Cards — Start Here** (in `/Layout Codex/Script Cards/`) |

## The worked examples

The package installs three showcase file types in `/Layout Codex/Demos/`:

- **Layout Demo** (`layout-demo`) powers the demo file "Codex Showcase" (it went with the package; a copy is kept with the builders) (five
  tabs: **Frames**, **Tiles**, **Paper doll**, **Rows & layout** and
  **Motion**) and the demo file "Mobile Showcase" (it went with the package; a copy is kept with the builders) (responsive width ruler, grids
  that drop to 2 columns, cards that become a list, a portrait that stacks, and
  swipe rows). Its `role` field picks the layout section (`showcase`, `mobile`,
  or `specimen` for the sample items in `/Layout Codex/Demos/Specimens/`).
- **Inventory Browser** (`inventory-browser`) powers
  the demo file "Inventory Showcase" (it went with the package; a copy is kept with the builders) (a narrow list beside a large hover
  preview, with expandable rows and a mobile preview picker). See **Split
  Inventory**.
- **Interactive Showcase** (`interactive-showcase`) powers
  the demo file "Interactive Showcase" (it went with the package; a copy is kept with the builders), with four tabs covering the
  interactive patterns: **Trackers & editPath**, **Views & Filters**,
  **Popovers & Hands**, and **Grouped Lists**.

Don't edit the showcase types or demo files to experiment; they are the
reference. Build in the user's own type.
