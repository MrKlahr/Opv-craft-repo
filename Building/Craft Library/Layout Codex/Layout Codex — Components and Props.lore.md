---
name: Layout Codex — Components and Props
description: Layout components and props that work in Craft but are missing from
  the platform's layout docs (List, Callout, ReferenceValue, Checkbox, Switch,
  FileReferenceGrid titlePosition and metadataPosition, enum dropdowns), plus
  documented components that behave differently than described.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-7c8f75b1f258
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Components and Props

The platform docs list 34 components. The renderer's catalog accepts 71 names,
and at least 43 of them render. This guide covers the useful ones the docs
leave out, and the documented ones that behave differently than described.

## Rendered components missing from the docs

**`List`.** A plain list of strings or objects.

- `items`, `variant` (`bullet` default, `numbered`, `inline`), `labelField`,
  `descriptionField`, `separator` (for `inline`, default ` · `), `color`,
  `emptyText`, `showAddNew`, `showAddNewOnHover`, `className`.
- A bound string list is editable inline.

**`Callout`.** A framed block for lore, quotes or flavour text.

- `text`, `title`, `attribution`, `icon` (any emoji or text), `variant`,
  `color`, `bgColor`, `className`.
- `variant` is `quote` (italic, left accent border, em-dash attribution;
  the default) or `panel` (a soft filled box with icon and title).

**`ReferenceValue`.** Reads a value live from a referenced file, with no
copying and no computed field.

- `source` is bound to a reference field (single or list). `field` is the path
  to read on the target (`acBonus`, `stats.speed`, or `$name`).
- Also takes `label`, `format` (`badge` renders chips), `separator`, `color`,
  `fileTypeSlug` / `fileTypeSlugs`, `className`.
- It is read-only.

**`Checkbox` and `Switch`.** A boolean field with a checkbox or a switch look.
Props are `checked`, `label`, `color`, `className`.

These four are in the renderer but not in the docs. Tell the user they are
undocumented before relying on one, and ask them to look at the result.

## Components that pass validation but may not render

The catalog also accepts generic interface components: `Dialog`, `Drawer`,
`Carousel`, `Tooltip`, `Popover`, `Input`, `Textarea`, `Radio`, `Slider`,
`Button`, `Link`, `DropdownMenu`, `ToggleGroup`, `ButtonGroup`, `Pagination`,
`Skeleton`, `Spinner`. They save without error. Whether they render on a Craft
sheet is **untested**. Do not promise them; if the user wants to experiment,
say so and try one at a time.

## Props missing from the docs

**`FileReferenceGrid`**

- `titlePosition`: `bottom` (default), `top`, `overlay`, `hidden`.
- `metadataPosition`: `inline` (default), `below`, `hidden`.
- `metadataFields[]` entries are `{ "name": "<row field>", "type":
  "number" | "string" | "boolean" }`, and accept `label` and `hidden: true`
  (kept editable in the card dialog, not shown). The key is `name`; an entry
  written with `field` is ignored and no metadata shows.
- `className` is accepted (it lands on a wrapper).
- `columns` is clamped to 3. See **Custom Grid Tiles** for more.

**`Text`**

- Accepts `className` and `editPath`.
- Bound to a field with an `enum`, it renders as an **in-place dropdown**. The
  user can change the value right on the sheet, no `Select` needed.
  *Showcase: the Rarity line on any Specimen.*
- Bound with `$item` inside a repeat, it is inline-editable.
- **Long text turns into markdown.** If the text is longer than 100
  characters, contains a line break, or contains markdown (`**bold**`,
  `*italic*`, `_italic_`, `` `code` ``, `[link](url)`), it renders as a
  markdown block at body size and the `variant` styling is dropped. A
  `caption` that suddenly looks larger than its neighbours has usually
  crossed 100 characters. Keep captions short, or split them into two
  `Text` elements.

**`Tabs`**

- Accepts `className`, which lands on the root only.
- `orientation` is accepted and stored but **not applied**. Vertical tabs are
  not possible.
- Tab labels are plain strings, but unicode symbols work (`⚔︎ Gear`). Put the invisible
  character U+FE0E (VS15) after a symbol to stop it rendering as a colour emoji.
- Tabs can sit inside a tab panel.
- `bgColor: "transparent"` removes the bar's fill, so art can show behind
  the buttons. The buttons themselves can't be restyled. See "Art behind the
  tab bar" in **Images and Frames**.

**`Image`**

- Accepts `className`, which lands on the wrapper.
- `src` can be a literal image object, which is how uploaded GIFs and video
  play (on hover only; there is no `autoPlay` prop). See "Animation and
  video" in **Images and Frames**.
- `src` must be a hosted URL or image object. A `data:` URI (an inline SVG
  or base64 image) is refused when the layout is saved; see "Two hard
  limits" in **Images and Frames**.

## Documented behaviour that differs

- **`Badge` with `color`.** The text and an inset outline take the colour; the
  background stays **transparent**. Over artwork, back it with a Stack that has
  a solid `bgColor` and `rounded: "full"`.
- **`Collapsible`.** The trigger has a built-in border no class removes.
- **`Stack` `wrap`.** Horizontal Stacks wrap by default. `wrap: false` does
  not mean "one row": it switches to a container-query layout that becomes a
  column below 448 px and can squeeze children to zero. Use
  `className: "flex-nowrap"` for one row. See
  **Sizing, Scrolling and Wrapping**.
- **"Validated on write".** Validation checks component names, enum values and
  section ids. It does not look inside object or array prop values, and it never
  checks what a `className` contains. A layout that saves can still render
  wrong, so ask the user to look.

## Sections

`sections`, `Include` and `SectionSwitch` are documented in the platform guide.
One addition: a `SectionSwitch` on an enum field is a clean way to give one
file type two different sheets. *Showcase: `switch` picks the `specimen` or
`showcase` section from `role`.*

## Fields the layout never shows

The app adds an **Other fields** panel at the bottom of a sheet listing any
schema field the layout does not bind. If the user asks what that panel is,
it is this. To remove a field from it, bind the field somewhere in the layout.
