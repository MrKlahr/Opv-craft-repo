# References and computed fields

A reference field points from one file to another: a character's class,
the armor they wear, the spells they know. Each of those things lives once,
in its own file, and the character only stores the link. A computed field
works out its value from an expression instead of storing one: a modifier
from an ability score, a total weight from an inventory, armor class from
the armor a character wears. Together they keep each fact in one place.
Edit the armor once and every character wearing it shows the new armor
class.

## How it is used

- **References are links, not copies.** A reference stores which file it
  points at, by a lasting id and the file's slug. Renaming the target
  doesn't break it.
- **Pickers.** In the app, a reference field is a picker that searches the
  target type's files. A filter on the field narrows what the picker
  offers: only spells of the character's class, only gear the character
  can afford.
- **Computed values are worked out when a file is read.** They are never
  stored. Every place that shows a file (its page, the layout, the GM's
  reads, Orbit's reads) works them out fresh from the stored fields, so
  they are never out of date.
- **Computed values are read-only.** Nobody sets them by hand: not a
  player, not the GM, not Orbit. To change one, change a field it reads,
  the file it loads, or the expression itself.
- **Expressions can read across a reference.** `load($self.armor)` gives
  the armor's content, so a character's armor class can include the
  armor's bonus. Swap the armor and the number follows.
  Over a list of references, `sum($self.gear, g => load(g)?.weight ?? 0)`
  totals what each carried item weighs.
- **The GM reads computed values like any other field.** When it reads a
  character, it sees the worked-out modifiers and totals. When something
  changes in play, it changes the stored fields (a level, an inventory
  row) and the computed values follow.

## Adding a reference field

A reference field is defined in the `schema` of `.craft/file-types/<slug>.json`. A single
reference names one target type:

```json
{ "armor": { "type": "string", "referencedFileTypeSlug": "armor" } }
```

A list of references is an array of them, and a field that accepts several
types lists its targets, each with an optional filter.
[Reference fields](.craft/instructions/computed-fields--references.md) has every form, the
filter grammar and the limits.

To point a file at another one, write the target file's slug into the field as plain text (`"leather-armor"`).

Cloned files hold references in their stored form,
`{ "slug", "referenceId", "fileTypeSlug" }`. Leave those as they are
unless you are changing what the field points at. A slug you write is
resolved on push, and the push rewrites your file to the stored form.

## Adding a computed field

A computed field is an ordinary field with an `expression`. Its `type` is
the type of the value the expression gives. A typed field's limits
(`minimum`, `maximum`) are fixed numbers: a limit from another field
(HP no higher than Max HP) is a GM rule.

```json
{
  "dexModifier": {
    "type": "number",
    "expression": "floor((($self.dexterity ?? 10) - 10) / 2)"
  }
}
```

The language is a small, safe part of JavaScript: `$self` is the file's
own content, `load()` reads a referenced file, and a short list of
functions does the rest. See [the expression language](.craft/instructions/computed-fields--expressions.md)
and [the functions](.craft/instructions/computed-fields--builtins.md).

The schema is checked when it is saved: an expression that doesn't parse,
reads a field the schema doesn't have, calls a function that doesn't
exist, or loops back on itself is refused with the reason. To see what an
expression gives, open a file of the type in the app: computed values never appear in the workspace's files.

Run `craft check` after editing a schema. Its `file-types` check runs the
same validation the server runs on push, and `computed-field-values` warns
about values stored under computed fields, which a push drops without a
word. Push type changes with `craft push --include-types`.

## Doing it well

- **Check it on every kind it covers.** After adding a computed field,
  read it on one file of each kind the rule covers; a type or group left
  out, or at 0, is a question to raise.
- **A total counts what its name says.** "Favors owed by its courtiers"
  counts only debts they owe: keep a list one way (owes) or split it
  (owes, owed), and filter before counting.
- **Make a thing a file when it is used in more than one place.** Spells,
  items, classes and factions belong in their own types, with references
  to them. Then a fact about a spell is written once.
- **Put relationship details on the row, not the target.** "Mira carries
  three potions": the quantity belongs to Mira's inventory row, next to
  the item reference, not on the potion's file.
- **Store inputs, compute everything derived.** A modifier, a total, a
  bonus or a yes/no that follows from other fields should be computed, so
  it can't drift from what it is based on.
- **Build small expressions and reuse them.** A `dexModifier` field that
  other expressions read is easier to check than the same sum written out
  three times. Expressions can read other computed fields of the same
  file.
- **Guard every read that can be empty.** A missing field, an empty
  reference or a file that isn't there gives `null`. Give a default with
  `??`: `($self.hp ?? 0) + 1`, `load($self.armor)?.bonus ?? 0`.
- **Keep tables as data.** A progression table (spell slots by level) is
  an array of rows on the class file, read by an expression, not a string
  of numbers to parse. For a whole leveling system, see
  [designing progression](.craft/instructions/designing-progression.md).
- **One computed list instead of many fields.** For skills, saves or
  resources, store one small map of what the player chose
  (`skillProficiencies`) and compute one list that joins it with the
  definitions. Two fields replace dozens. The
  [expression reference](.craft/instructions/computed-fields--expressions.md#computed-lists)
  shows the pattern, and a layout can make each row editable.
- **Prefer an enum and a filter over many similar types.** If guards,
  merchants and nobles share a shape, make one type with a `role` enum and
  filter by it. Use separate types and a reference with several targets
  only when the shapes really differ, like weapons and armor.
- **Filter with references.** To offer only a class's spells, compare the
  reference fields themselves (`target.class` equals `source.class`), not
  a copied class name in a text field.

## Mistakes

- **Reading a field off the reference itself.** `$self.armor.bonus` would
  always be `null`, because a reference only says which file, so the
  schema is refused. Read through `load($self.armor)?.bonus`.
- **Loading from a loaded file's expression.** Cross-file reads go one
  level deep. If a character's expression reads a computed field of the
  armor, that field may not use `load()`, and the character's schema is
  refused.
- **Writing a computed value into a file.** It is dropped, because it is
  never stored. Change the fields it reads.
- **A computed field in `required`.** Refused: it is never stored, so it
  can't be required.
- **An expression inside a nested object or list item.** Refused.
  Expressions go only on top-level fields. For a value per item, make the
  whole list a computed field.
- **Filtering on a computed field.** Refused. Filters can only see stored
  fields.
- **A bare slug that matches files of two target types.** It stays
  unresolved. In a field with several target types, write `type/slug`.
- **Treating `load()` of a slug as working.** `load()` needs the stored
  reference (or its id). A slug that hasn't been saved as a reference yet
  gives `null`.
- **Expecting reverse links.** A character pointing at a faction doesn't
  add the character to the faction's `members`, and an expression can't
  find the files that point at this one. For a total over them (a house's
  favors across its courtiers), give the faction a roster list and sum
  over it: `sum($self.members, m => load(m)?.favors ?? 0)`. Nothing keeps
  the roster and each member's faction in step: say so to the creator,
  and change both in one update. When you write many files, update the
  roster once at the end, not file by file.

## Reference

- [Expression functions](.craft/instructions/computed-fields--builtins.md): Every function and method an expression can call, with what it takes and gives, and an example.
- [The expression language](.craft/instructions/computed-fields--expressions.md): What a computed field's expression can say: $self, operators, null handling, functions passed to methods, load(), dependencies, limits and the checks on save.
- [Reference fields](.craft/instructions/computed-fields--references.md): How a reference field is declared, how its value is stored and written, and how filters narrow what it can point at.
