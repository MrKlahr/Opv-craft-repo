---
name: Layout Codex — After a Schema Save
description: What happens to a hand-built layout when a file type's schema is
  saved without a layout, and the cleanup the assistant must do every time. Read
  before and after changing any schema on a type with a custom layout.
$craft:
  referenceId: 01a26737-ca02-755f-a0eb-fe17ac8b8866
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# After a Schema Save

## What happens

When a schema is saved without a `layout`, Craft syncs the layout. It keeps the
existing layout and **appends default components for any new fields to the end
of the element tree**. On a plain sheet that is harmless.

On a hand-built sheet, the end of the tree is rarely a sensible place. The new
components can land:

- inside the last tab, or the last section;
- under a frame, or below an absolute overlay;
- after a closing ornament, so they float below the design.

The platform describes this sync as "sensible". On a custom layout it needs
cleaning up every time.

## What to do

**Before the save**

1. Note which fields you are adding, renaming or removing.
2. Read the current layout (`/file-types/<slug>/layout.json`) so you know its
   last element and its structure.

**After the save**

3. Read the layout again. Find the elements that were not there before; they
   bind the new fields and sit at the end.
4. For each one, decide with the user:
   - **move** it to where it belongs (change which element lists it in
     `children`);
   - **restyle** it to match its neighbours (component, `className`, colours);
   - or **delete** it, when the field is meant to stay off the sheet (state
     maps, internal keys).
5. Check removed or renamed fields too. Their bindings go stale and render
   blank with no error. Search the layout for every `$state` and `$item` path
   that named them.
6. Tell the user what you moved, restyled and deleted, and ask them to look at
   the sheet.

## Preferred: change both together

When you are writing both schema and layout yourself, send them in one
write of the file type, with the new field's component already placed. Then
nothing is appended.

## Never rewrite a large layout from memory

Use dot-path updates (`layout.sections.<id>`, `elements.<key>.props.…`) for
small changes, and `revert` to undo. A full rewrite of a long layout is where
hand-built detail gets lost.
