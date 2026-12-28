---
name: Craft Library - Computed Fields
$craft:
  referenceId: 01a26952-10a0-7349-84e7-8bc422b83670
  settings:
    contextVisibility: hidden
---

Craft rules for a field with an `expression` in a type's schema, and for references and filters. What our own formulas cost and how the helper fields work is in Craft Library - Scripts.

- A computed field goes on the top level of a type only: never inside an object or a list item, never in `required`, with no `default`. For a value per row, compute the whole list in one top-level field.
- A value written under a computed field is dropped on save without a word. Change what the formula reads instead.
- A reference filter cannot read a computed field: a picker filtered by a computed level is refused. Store the value it must filter on.
- `load()` reads one level deep, and only files this file's own reference fields point at. `$self.armor.bonus` (straight through a link) is refused: write `load($self.armor)?.bonus`. `load(load($self.a)?.b)` gives null in the app, while Craft's server works it out, so scripts see the value and the sheet shows a blank card. For a second level, the sheet itself must point at the file: Character and Monster keep these links in links.files. build-linked-files.js fills the world's sheets and run-all checks them; rerun it after a change to Kits, races, Techniques or Equipment. In play Do First keeps the list of the player's character only, from the next reply; other sheets made in a game get none.
- A formula that reads another file's computed field is refused when that field itself uses `load()`. Read the stored fields it is made from.
- `load()` takes a stored reference or a referenceId. A slug or a missing file gives null.
- Limits: one expression of 5,000 characters; 64 levels of nesting; functions inside functions 8 deep; 100,000 steps a field (each step inside a list function counts again per item); a result of 10,000 items and 262,144 characters. A result that is too big, too slow or of the wrong type makes that one field null; the sheet still opens.
- Not there: statements, `{ }` function bodies, assignment, `new`, regular expressions, Math, Date, JSON. Also no `Math.floor`, `lookup`, `any`, `all`, `first`, `last` or `sort`: write `floor`, `filter` with `at`, `some`, `every`, `at(0)`, `at(-1)`, `toSorted`. An unknown name or a wrong number of arguments makes the push refuse the schema.
- Null: a field of null is null, arithmetic or ordering with a null side is null, and so is a division by zero. Give each input a default with `??`. `+` joins text when either side is text: convert with `number(x)`. Empty lists and objects count as true, so test a list by its length.
- `$self[key]` and `$self.aFieldThatIsNotThere` are refused: every field a formula reads must be in the schema, so search the formulas before you remove a field.
- Type limits: 200 top-level fields; 100 fields inside one object or list item; 50 values in one enum; 5 target types for one reference field. A type already over a limit can be saved with the same number or fewer, never more. `name`, `description`, `image` and, for characters, `voice` are Craft's own fields.
