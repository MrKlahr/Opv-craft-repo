---
name: Layout Codex — Styling and Tailwind
description: Which layout components accept className, which element the class
  actually lands on, why only some Tailwind classes work, and the workarounds
  for common missing ones.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-1c5fed60cf76
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Styling and Tailwind

## `className` works on almost every component

The platform docs list `className` on `Stack`, `Grid` and `Card` only. The
renderer accepts it on nearly every component, including `Text`, `Heading`,
`Image`, `ImageHeader`, `Badge`, `Markdown`, `StatGrid`, `DerivedStatGrid`,
`BadgeList`, `Checklist`, `Progress`, `Dots`, `Stepper`, `Toggle`,
`TrackBoxes`, `Clock`, `DataTable`, `FieldList`, `FormattedNumber`,
`FormattedDate`, `Select`, `Tabs`, `Collapsible` and `FileReferenceGrid`.

`className` can also be **bound**: `{ "$item": "rowClass" }` inside a repeat, or
`{ "$state": "/someClass" }`. See **Styling One Item**.

## Where the class lands

A class goes on the component's outermost element, which is not always the
part you want to style.

| Component | `className` lands on | Consequence |
| --- | --- | --- |
| `Stack`, `Grid`, `Card` | the container itself | Works as expected. |
| `Image` | a wrapper `div` (`relative overflow-hidden rounded-lg`) around the `<img>` | Sizing, position and rounding work. The `<img>` itself always keeps its natural ratio (`h-auto w-full`). |
| `ImageHeader` | its wrapper | With `title` and `subtitle` null, the image fills the wrapper: the way to fill a box. See **Images and Frames**. |
| `Tabs` | the root only | `bgColor` goes on the tab bar. Nothing reaches individual tab buttons. |
| `FileReferenceGrid` | a wrapper above the cards | Cards cannot be styled from here. See **Custom Grid Tiles**. |
| `Collapsible` | the root | The trigger's border is built in and cannot be removed. |

## Only compiled classes work

The Craft app ships a stylesheet built from the classes its own code uses. A
layout cannot add to it. A class that is not in that stylesheet does nothing:
no error when the layout is saved, no warning, nothing on screen.

So `className` accepts real Tailwind syntax, but only a subset of Tailwind.
Some ordinary classes are missing. As of 2026-10-11:

| Missing | Use instead |
| --- | --- |
| `opacity-30` | `opacity-25` or `opacity-35` |
| `scale-105` (plain) | `scale-110`, or `scale-[1.01]`; `hover:scale-105` does exist |
| `px-10` | `px-8` |
| `delay-*` (any) | No delay is possible. |
| `text-shadow-*` (any) | Stacked `drop-shadow-[…]` wrappers; see below |
| `-rotate-45`, `rotate-12` | `rotate-45`, `rotate-90` only |
| `left-[30%]`-style arbitrary offsets | Spacer boxes; see **Positioning and Overlays** |
| `mask-*` | A gradient overlay or a fade image; see **Images and Frames** |
| `col-span-6`, `row-span-3` | the compiled spans: `col-span-2 3 4 5 7 8 full`, `row-span-2 4` |

**Check the Compiled Class List guide before relying on a class.** It lists
every class the stylesheet contained on 2026-10-11. The app is rebuilt
often, so treat the list as very likely, not certain:

- On the list: use it.
- Off the list: assume it does nothing. If the design truly needs it, try it,
  tell the user it is untested, and ask them to look.
- Variants are separate entries. `hover:scale-105` existing says nothing about
  `scale-105`.

## Useful families that exist

- **Position:** `relative absolute sticky inset-0 inset-x-0 inset-y-0 top-0 … right-0 … bottom-0 … -left-10 z-0 z-10 z-20 -z-10 pointer-events-none pointer-events-auto`
- **Size:** fractional widths `w-1/4 1/3 1/2 3/5 2/3 3/4 4/5 5/6 11/12 full`, many fixed `w-*`, `min-w-0`, `max-h-40`…`max-h-96`, `h-full`, `aspect-square aspect-video aspect-[3/4] aspect-[4/3] aspect-[16/9] aspect-[2/1] aspect-[3/1] aspect-[14/5]`
- **Flex:** `grow grow-0 shrink-0 flex-1 flex-wrap basis-full self-start self-center self-end order-first order-last`
- **Text:** `text-xs sm base lg xl 2xl`, `text-[11px] text-[13px]`, `font-semibold font-bold`, `italic uppercase tracking-wider leading-none leading-tight whitespace-nowrap truncate tabular-nums text-center`
- **Effects:** `opacity-0 … 100` (no 30), `scale-75 90 110 125 [0.98] [1.01]`, `drop-shadow drop-shadow-sm/md/lg` plus arbitrary `drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]` and others, `blur-lg blur-2xl`, `mix-blend-screen`
- **Animation:** `animate-pulse animate-spin animate-ping animate-shake`, and since 2026-11 `animate-float animate-spin-slow animate-wiggle animate-bounce`, `animate-in` with fade/zoom/slide entrances, `delay-0`…`delay-3000`, `duration-0`…`duration-3000`, `motion-safe:` and `motion-reduce:animate-none` (full list in **Compiled Class List**; on a sheet use `motion-safe:` so players who asked for less motion see it still), `transition`
- **Hover:** `group` on a parent with `group-hover:opacity-100` / `group-hover:scale-[1.02]` on a child; `hover:scale-105`
- **Overflow:** `overflow-hidden overflow-y-auto overflow-auto`
- **Descendants:** `*:rounded-none` (direct children), `**:rounded-none` and `**:rounded-full` (every descendant)

## Workarounds

- **Text shadow.** Wrap the text in a Stack with
  `drop-shadow-[0_0_2px_rgba(0,0,0,0.8)]`. For a stronger halo, nest two or
  three such Stacks; each adds its own shadow. Give these wrappers no
  `bgColor` or `bgImage`, or the shadow traces the box instead of the letters.
- **A reverse scale that is missing.** Scales multiply. Put `scale-110` on an
  outer wrapper and `scale-[0.98]` on an inner one for about 108%.
- **Line height lost.** Put `leading-*` after any `text-*` size class in the
  same string. Tailwind-merge drops a `leading-*` that comes first.
- **Colour.** Prefer the component's own `color`, `bgColor`, `borderColor`
  props. They take any CSS colour and need nothing compiled.

## Arbitrary values

Bracket values (`w-[26rem]`, `aspect-[3/4]`) work only when that exact string
is compiled. The list includes many, because the app uses them. Write them
exactly as listed, character for character.
