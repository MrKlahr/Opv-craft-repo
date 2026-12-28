# File types

A file type is the blueprint for one kind of file in a world: characters,
spells, items, places, quests. Every file has exactly one type. The type
says what its files store (the schema), how they look (the layout), and
whether Craft treats them in a special way (the designation). The schema
is also the shared vocabulary of the world: the GM, Orbit and the players
all read and write a file through its fields.

## How it is used

- **Content type.** A type's files are either Markdown, for prose like
  lore and journals, or JSON, for records with named fields like a
  character sheet. Scripts are a third kind, JavaScript, kept for the
  Script type alone.
- **Schema.** A JSON type's schema lists the fields its files can have,
  with their types, limits and defaults. Every file also has a name, a
  description and a picture, which Craft adds to every type for you (see
  [the base fields](.craft/instructions/file-types--field-types.md#base-fields)).
- **Slug.** A type's slug is its name in lower case, with spaces and
  other marks turned into dashes: "Side Quest" is `side-quest`. References, filters and
  computed fields name other types by slug, and so do the paths agents
  use.
- **The GM** reads a file's fields when the story needs them, and writes
  changes back to them during play. A change that doesn't fit the schema
  is refused, so limits and choice lists keep the GM's bookkeeping honest.
  When the GM makes a new file, it fills in the fields the schema has.
  Fields marked key stay in its context after it reads
  them (see [key fields](#key-fields)).
- **Players** see each file through the type's
  [layout](.craft/instructions/layouts.md), and change
  play-time values (hit points, spell slots) where the layout lets them.
- **Designations** tell Craft a type's files are people, places, game
  openings or scripts, which turns on features like maps and character
  picking. Most types have none (see [designations](.craft/instructions/file-types--designations.md)).
- **Versions.** Each save of a type keeps a version of the whole type:
  name, schema, layout, creation flow and settings. Going back to an
  earlier one changes none of the files.
- **Games.** A game started from a world gets its own copy of the world's
  types, and takes changes to them only when it syncs with the world (see
  [game sync](.craft/instructions/publishing--game-sync.md)).

## Making a type

Types live in `.craft/file-types/<slug>.json`. A JSON type's schema lists its
own fields only, for example a Quest:

```json
{
  "type": "object",
  "properties": {
    "status": { "type": "string", "enum": ["open", "active", "complete"], "default": "open" },
    "reward": { "type": "number", "minimum": 0 }
  }
}
```

Run `craft type new "Quest"` (`--markdown` for prose, `--designation
<value>` for a designation). It writes the type file with an empty schema
and no `fileTypeId` or `schemaHash`: that absence marks a type not pushed
yet, so never add them or copy them from another type. Fill in the
schema, make files named `<Name>.quest.json` anywhere (no folder is made
for you), and push them together with `craft push --include-types`. After
the push the server writes the type file back with its ids, a
`schemaHash` and the base fields merged into the schema: leave those as
they are. `duplicate_slug` means the type already exists in the app:
`craft pull` to adopt it, or pick another name. A type file takes only
its own keys: an unknown one stops the workspace loading.

To change a type that already has files, read
[changing a type](.craft/instructions/file-types--changing-a-type.md) first: it says what
happens to the files for each kind of change.

## Key fields

What the GM read from a file is cleared from its
context when the turn ends. A key field stays: on later turns the GM still has it
without reading the file again. Mark the few fields the story leans on
as key: who someone is, how they look and sound, and in a very
mechanical game the handful of stats used every turn (a D&D character's
ability scores). Leave long fields like inventories, spell lists and
features unmarked; the GM reads them again when a turn needs them.

A file's description and fields named like a summary or a look are key unless you
turn them off: `description`, `summary`, `appearance`, `looks`, `physicalDescription`, `physique`, `hair`, `hairColor`, `eyes`, `eyeColor`, `height` (at the top level, or
one level inside an object field). The mark is
`keyField` on the field, and `false` turns a
default off.

## Doing it well

- **Places are locations.** A type for places the party can be at or
  travel between (towns, rooms, star systems, stations) takes the
  location designation, or the GM can't put the party there or move them.
  Connections between places (roads, lanes, jump routes with a distance)
  are [linked locations](.craft/instructions/place-relations.md) or map exits, not a route
  type of their own.
- **People are characters.** A type for people takes the character
  designation: the ones players play (survivors, trainers, investigators),
  or nobody can pick one in the lobby, and the ones the GM puts in scenes
  (teachers, villains), or the GM can't bring them in or let them speak.
  Each game start sets which characters players pick. A player's "make
  your own" offers every character type (a picker when there are
  several), and only a type with a creation flow gets its steps. In a new world that is
  the starter Character type renamed and reshaped; a second type can also
  be designated character, since several types can share it. Say which
  type players pick from.
- **Units come from the creator.** Don't add a unit the creator didn't
  name (title a weight field "Weight", not "Weight (lbs)"), or say the
  unit is your choice. Fields that will be compared use the same unit (a
  ship's jump range and a route's distance, both in jumps).
- **A field naming a person or place the world keeps as files is a
  reference,** not text: a bounty's target is the outlaw's file.
- **Store a link on one side.** Keep it on the side that holds one (a
  place's holder); the side with many (a gang's turf) is a list, or is
  read from the other side, never both kept by hand.
- **Decide what each field is before adding it.** It is one of four
  things:
  - a fact that changes or a choice someone made (current hit points, a
    quest's status): store it;
  - a definition many files share (a class's progression, an item's
    weight): put it on the file that owns it, and point at that file
    with a reference;
  - something worked out from other values (a modifier, a total weight):
    make it a [computed field](.craft/instructions/computed-fields.md);
  - presentation (labels, icons, "●●○○○", "STR +3"): leave it out. That
    is the layout's job.
- **Never store what can be worked out.** A stored modifier goes wrong
  the moment the score changes. If you can say "this field should always
  equal …", it is a computed field.
- **One list, never numbered fields.** `item1`, `item2`, `item3` is a
  list with a limit of three. When slots mean different things (main
  hand, off hand, armor), name them in an object instead.
- **One map for a family of things.** Eighteen skills don't need
  eighteen flags, eighteen modifiers and eighteen display fields. Store
  one object keyed by skill (or one list of enum values), and compute one
  list from it for the sheet. A new skill is then one new key, not a
  schema change.
- **Rules live on the type that owns them.** A rage or ki pool, a spell
  slot table, a species' traits belong on the class or species file as
  data. The character keeps a reference to its class and the current
  values only. A new class then needs a new class file, not a new
  character schema.
- **Enum or reference.** Use an enum for a short, closed set of words
  (a status, a size, a damage type). When a choice deserves its own
  description, picture or stats (classes, factions, spells), make it a
  type and point at it with a reference. References give backlinks (a
  file's page lists the files that point at it under Referenced by; a
  sheet can't), and computed fields can read through them. A list field
  kept by hand beside them drifts: nothing keeps it in step.
- **Object or its own file.** Keep data in an object field when it only
  matters to this file (a stat block). Give it its own type when many
  files share it, when the GM should look it up on its own, or when
  players think of it as a thing in the world.
- **Pictures are image fields.** Never a text field holding a link.
- **Set limits and defaults.** A minimum and maximum, a length limit, a
  cap on a list, a starting value for new files. They catch mistakes and
  keep the GM's changes in bounds.
- **Not everything is a file.** The scene's state (time, objectives, a
  fight's turn order, a ticking clock) belongs in trackers, and the GM
  remembers earlier play on its own. Don't make types for session logs
  or a "campaign state" (see [trackers](.craft/instructions/trackers.md)).
- **Keep it lean.** Every field is something a creator fills in, the GM
  considers and the layout shows. A schema near the
  200-field limit almost always has a family that
  wants to be one map, copies of values that should be computed, or rules
  that belong on another type.
- **Use designations only for what they're for.** A spell, quest or
  faction type needs none.

Respect the scope you were given. When the user names one field, change
that field: don't add companion fields, rename neighbors or rewrite
totals unless the change can't work without it. If a save is refused,
make the smallest fix that still does what was asked.

For an audit or a broad cleanup of a type, read
[improving file types](.craft/instructions/improving-file-types.md) before you edit.

## Mistakes

- **Defining the base fields.** `name`, `description` and `image` are
  added to every type and override any copy you write, and `voice` is
  reserved. Don't add a `title` or `portrait2` that repeats them.
- **A string for a picture.** Use the image field type.
- **A reference to a type that doesn't exist yet.** The save goes
  through, but the field can't link to anything. Make the target type
  first.
- **A computed field in `required`, or inside an object.** Both are
  refused: computed fields are top-level and never stored.
- **More than 50 enum values.** Refused.
  A list that long wants to be its own type.
- **Too many fields.** A type can have at most
  200 top-level fields, and an object field at
  most 100. A type already over a limit
  can be saved with the same number or fewer, never more.
- **A default that breaks its own limits.** A default outside the
  minimum and maximum, or not one of the enum values, is refused.
- **Changing a schema without thinking about the files.** Removing,
  renaming or retyping a field leaves the old values in every existing
  file. Plan the change to the files with the change to the schema.
- **A designation for a type that isn't one.** It changes how Craft
  treats the files. When unsure, leave it empty.

## Reference

- [Changing a type](.craft/instructions/file-types--changing-a-type.md): What happens to the files that already exist when you add, remove, rename or retype a field, rename or redesignate a type, or delete one.
- [Designations](.craft/instructions/file-types--designations.md): The designations a file type can have, what each one turns on, and which types are fixed.
- [Field types](.craft/instructions/file-types--field-types.md): Every kind of field a schema can have, with its JSON Schema, options, limits and an example.
