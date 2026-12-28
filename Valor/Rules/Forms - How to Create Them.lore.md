---
name: Forms - How to Create Them
description: Step-by-step guide to adding forms to a character sheet —
  transformations, Zoan shapes and lasting new looks after a timeskip — with
  every field explained and worked examples.
image:
  url: https://media.craftrpgs.com/containers/01a18653-744f-767c-afd0-f520f05b535f/images/1ef37826-844c-440a-ba3a-34f3df832483
  generation:
    status: success
    startedAt: 2026-11-14T15:15:15.449Z
    finishedAt: 2026-11-14T15:15:58.759Z
    prompt: "A polished tabletop RPG guide cover icon: a single dramatic, humanlike
      fantasy shapeshifter centered and filling most of the frame, midway
      through a visual transformation—one side their everyday self, the other
      emerging into a vivid beast-hybrid form, with flowing hair and clothing
      bridging the two. Emphasize that this is a change of appearance, not a
      change in power: no stats, symbols, or mechanical effects. Strong
      expressive pose, clear readable silhouette, characterful face and voice
      suggested by an open, confident expression. Bold, clean black anime
      lineart, exaggerated shapes, flat cel shading and smooth gradients in the
      energetic style of a grand pirate-adventure manga. Warm nautical palette
      with saturated crimson and gold accents; soft glowing rim light behind the
      figure. Aged cream-and-tan sea-chart parchment background with faint
      compass roses, rolling waves, and coiled-rope motifs, softly vignetted
      edges. Crisp, high-detail, painterly hand-drawn finish, clean icon
      composition, no border, no text, no labels, no watermarks."
$craft:
  referenceId: 01a1daa0-6d69-75b8-9817-acb043851ffb
  settings:
    contextVisibility: hidden
---

# Forms — How to Create Them

A **form** is a shape or look a character can take: Chopper's Heavy Point, Luffy's Gear Fourth, Marco's phoenix, Lucci's leopard, or simply "after the two-year timeskip". Forms live on the character sheet under **Identity → ✦ Forms**. Open it with **Read ▾**, then use **Add or edit forms**.

## The one rule to remember

**A form is only the look and the voice.** It changes the portrait, the appearance text and how the character speaks. It never changes numbers. The rules of a transformation (extra damage, a Boost, granted Skills) come from the **Technique** that causes it. Gear Second is a Boost Technique; the Gear Second *form* is just how Luffy looks and sounds while it's running.

## Step 1 — Start with the base row

The first row is always the character's normal self:

| Field | Value |
| --- | --- |
| Key | `base` |
| Kind | `base` |
| Form name | e.g. "Brain Point (usual self)" or just their name |
| How they enter it | e.g. "Their everyday shape" |

Leave **Appearance** and **Image** empty on the base row. It always uses the sheet's own appearance and main portrait.

## Step 2 — Pick the kind

| Kind | Use it for | Example |
| --- | --- | --- |
| `base` | Their normal self (first row only) | — |
| `era` | A lasting new look that replaces the old one | Post-timeskip Luffy, Zoro with the eye scar |
| `beast` | A full Zoan animal shape | Chopper's Walk Point, Lucci's full leopard |
| `hybrid` | A Zoan half-human shape | Heavy Point, Lucci's hybrid |
| `power` | Any other transformation | Gear Fourth, Sulong, Rumble Ball points, awakenings |

`beast`, `hybrid` and `power` forms are **temporary**: the character goes back to their lasting form when it ends. `era` forms are **lasting**: once reached, they become the new normal.

## Step 3 — Fill in the fields

- **Key**: a short id with dashes, no spaces: `heavy-point`, `gear-fourth`, `timeskip`. It has to be unique on the sheet.
- **Form name**: the name players see: "Heavy Point", "Gear Fourth: Boundman".
- **How they enter it**: a few words: "Shifts at will", "Only with a Rumble Ball", "Bites the arm and inflates", "After the two-year timeskip".
- **Comes from (Kit)**: the Devil Fruit or style the form belongs to. Leave it empty for an `era` form.
- **Unlocks at mastery tier**: the Kit tier needed (1–5). Typical Zoan ladder: hybrid **1**, full beast **3**, awakened **5**.
- **Extra level gate**: an optional second lock on character level. Leave it at **1** for none.
- **Awakened**: only matters when the sheet has **no** mastery row for that Kit, or the form has no Kit (eras). Tick it after the story moment where they first take the form on screen.
- **Appearance**: what they look like in this form. Write it like the sheet's main appearance: concrete, visual, a few sentences.
- **Image**: the portrait for this form.
- **Voice and mannerisms**: how their speech changes. Leave it empty if it doesn't.
- **Dialogue voice**: a different voice for this form. Leave it empty to keep their normal voice.
- **Notes**: anything for the GM, e.g. "Does not exist in the story until the campaign reaches the timeskip."

## Step 4 — Check the status

When the panel is open, each form shows its status:

- **Ready**: it can be used now.
- **Active**: the character is in it right now.
- **Locked until Tier N / level N**: the Kit tier or level isn't there yet.
- **Not yet awakened / Not yet reached**: the story moment hasn't happened (set **Awakened** when it does).

A locked form **does not exist in the story yet**. The GM should never describe it.

## Step 5 — Current and lasting form

- **Current form** (`active_form`) is the key of the form they're in right now. Only switch to a form that shows **Ready**.
- **Lasting form** (`lasting_form`) is where they return when a transformation ends. It's `base` until an era is reached, then that era's key.

When a `power` or Zoan form ends, set the current form back to the lasting form.

## Step 6 — Link the Technique (for power forms)

If the form comes from a move, such as Gear Second, Sulong or a Rumble Ball, build that move as a normal **Technique** (usually a Boost) from the same Kit. The Technique carries all the numbers. The form carries the look. Mention the form in the Technique's description so the GM connects them.

## Worked example — Chopper

| Key | Kind | Kit | Tier | How they enter it |
| --- | --- | --- | --- | --- |
| `base` | base | — | — | His everyday shape |
| `walk-point` | beast | Hito Hito no Mi | 1 | Shifts at will |
| `heavy-point` | hybrid | Hito Hito no Mi | 1 | Shifts at will |
| `guard-point` | power | Hito Hito no Mi | 1 | Only with a Rumble Ball |
| `monster-point` | power | Hito Hito no Mi | 3 | A Rumble Ball overdose; he cannot control it |
| `timeskip` | era | — | — | After the two-year timeskip (Awakened off until then) |

## Checklist

- [ ] First row is `base` / `base`, with no appearance or image
- [ ] Every key is unique and uses dashes, not spaces
- [ ] Kit-tied forms have **Comes from (Kit)** and a sensible unlock tier
- [ ] Era forms have no Kit and **Awakened** left off until the story reaches them
- [ ] Every non-base form has an appearance (and ideally an image)
- [ ] Power forms have a matching Technique that holds the rules
- [ ] Current and lasting form both point at a real key (usually `base`)
