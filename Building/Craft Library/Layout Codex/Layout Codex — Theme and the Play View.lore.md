---
name: Layout Codex — Theme and the Play View
description: Why a sheet can look different in the builder and in a game (theme
  variables, corner radius, game snapshots), and how to make styling hold in
  both. Read when the user says the sheet looks different in play, or that a
  change did not reach their game.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-24220932d634
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Theme and the Play View

## A running game keeps the layout it started with

A game copies the project's file types, layouts included, **when the game
starts**. Changing a layout afterwards does not reach that game, and neither
does publishing a release. Only games started later get the new layout.

When the user says "I changed the layout but my game looks the same", this is
why. Ask them to start a **new** game to check a layout change in play.

## The builder and the game use different defaults

The project's theme (`settings.theme` in project settings) sets colours and
the corner radius **in the builder**. The game view does not apply the
project theme. So:

- **Corners differ.** A project with a square theme (radius 0) shows square
  cards and tabs in the builder, and rounded ones (the app default) in the game.
- **Theme colours differ.** Anything relying on the theme's `card`,
  `background` or `foreground` colours may look different in the game.

**Make the look hold in both** by setting it literally in the layout:

- **Corners:** `rounded-none`, or `**:rounded-none` on a container to square
  everything inside it. `**:` reaches every descendant, including round chips
  and avatars, so `*:rounded-none` (direct children only) is gentler.
- **Colours:** use `bgColor` / `color` props with explicit values rather than
  relying on the theme.

## The game sheet is translucent

In the game, sheets sit on a semi-transparent panel. Art with opaque corners,
or a ring painted against a particular background colour, can show its edges
there. Give such a section an explicit `bgColor`, or draw the art with
transparent surroundings.

## A dark box behind editable text

An editable text field in view mode paints the theme's `card` colour behind
itself at rest. This comes from an app stylesheet rule, not the layout, and no
project setting removes it without side effects. Work around it:

- show read-only numbers with `FormattedNumber` and read-only text with a
  literal or `Markdown`;
- or choose a panel background close to the theme's `card` colour so the box
  blends in.

## Tabs

The active tab's colours come from the project theme and cannot be set per
layout. Tab rounding follows the theme radius in the builder and the app
default in the game. `**:rounded-none` on the `Tabs` element squares it in
both.
