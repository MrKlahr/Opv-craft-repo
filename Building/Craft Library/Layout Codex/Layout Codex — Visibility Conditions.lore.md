---
name: Layout Codex — Visibility Conditions
description: The cases where a layout visible condition shows or hides the wrong
  thing (pre-folded truthy checks, empty arrays, absent fields, editor-only
  rendering) and the gate that works for each. Read when an element appears or
  disappears unexpectedly.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-2fefcf80f8a1
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Visibility Conditions

The condition grammar in the platform docs is correct. These are the cases
where it behaves differently from what the grammar suggests.

## A bare truthy check can be removed before it runs

When the app prepares a sheet, it pre-evaluates simple truthy conditions of the
form `{ "$state": "/x" }`. If it judges one true, it **deletes the condition**,
and the element always renders. This misfires on computed fields that read
another file with `load()`, because those can be null when the sheet actually
renders.

**Fix:** wrap the check in a one-item `$and`. Compound conditions are always
evaluated live:

```json
"visible": { "$and": [{ "$state": "/_allyName" }] }
```

Use this form whenever a gate on a computed field hides something that takes up
layout space. Inside a repeat it is harmless, so the Showcase uses it for the
featured badge (`tile-featured`).

## An empty array counts as present

`[]` is truthy to the condition evaluator, so this never hides an empty list:

```json
"visible": { "$state": "/effects", "not": true }
```

Test the **first element** instead. `/effects/0` is missing both when the list
is empty and when the field is absent:

```json
"visible": { "$state": "/effects/0", "not": true }   // shows "None" when empty
"visible": { "$state": "/effects/0" }                // shows the list when not empty
```

## A field missing from the file entirely

A gate on `/storedField/0` can render as visible when `storedField` does not
exist in the file at all, with or without `not`. Try these first:

- gate on the field itself;
- gate on a sibling the same section displays;
- restructure, so the empty state is the component's own empty state
  (`FileReferenceGrid`'s `emptyState`, `Checklist`'s `emptyText`).

A computed boolean such as `_hasEntries` fixes it reliably. But a field that
exists only to drive the layout adds schema for presentation's sake, so use
it only where no layout-side gate works.

## The editor keeps some hidden things visible

In the builder, an element whose truthy gate is a field the element itself
displays stays rendered when that field is empty. That way the empty field can
still be filled in. In a game it hides. So:

- the user may see a half-empty section in the builder that is gone in play;
- gates on a *different* field, and gates with `eq`, `gt` and the like, hide
  in both.

When the user reports "it still shows", ask whether they are looking at the
builder or a game.

## Sections and `Include`

An `Include` element's own `visible` is combined with the section root's
`visible` into an `$and`. Removing the `Include`'s gate can expose the
section root's bare truthy check to the pre-folding above. Keep the gate on the
`Include`, or make the section root's gate compound.

## Row conditions inside a repeat

- `{ "$item": "field", "eq": "value" }` gates one row.
- `{ "$index": true, "eq": 0 }` gates by position. It is handy for a separator
  that only the first or every-but-first row should show.
- A comparison value may itself be a binding:
  `{ "$item": "minLevel", "lte": { "$state": "/level" } }`.
- Use one comparison operator per condition, and combine with `$and` / `$or`.
