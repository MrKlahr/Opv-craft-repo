# The game API

A script reads and changes the world through `game`, the second argument of
`run` and of a card's actions. Each entry below is one call or value, with
its signature and the shapes it takes and returns, as the world's
declarations write them.

```js
export default defineScript({
  description: "Equips an item, unequipping whatever uses the same slots.",
  beforeNarrationTrigger: "A character puts on, wields or swaps equipment.",
  input: {
    character: { type: "string", description: "The character's slug or name" },
    item: { type: "string", description: "The item's slug or name" },
  },
  async run({ character, item }, { game }) {
    const hero = await game.files("Character").get(character, { include: ["inventory"] });
    if (!hero) throw new Error("No character " + character);
    const gloves = await game.files("Item").get(item);
    if (!gloves) throw new Error("No item " + item);
    // One object per file: the gloves looked up are the ones in the inventory.
    const carried = hero.inventory.map((entry) => entry.item).filter(Boolean);
    if (!carried.includes(gloves)) throw new Error(hero.$name + " isn't carrying " + gloves.$name);
    for (const file of carried) {
      if (file !== gloves && file.equipped && file.slots.some((slot) => gloves.slots.includes(slot))) {
        await file.update({ equipped: false });
      }
    }
    await gloves.update({ equipped: true });
    return { equipped: gloves.$name };
  },
});
```

Before writing a script that uses `game`, read `.craft/types/world.d.ts`, which declares `game`, `scripts` and every file type's fields for this world (Craft rewrites it on clone, pull and push: don't edit it; when the workspace has scripts written for more than one version of scripts, it declares the latest, and a file beside it such as `world.v1.d.ts` declares each older one: edit each script in its own version's names).
The entries below use placeholder types (`AnyFile`, `FileType`); the
world's declarations give each of its file types its own, with its fields.

`await` every call. A call that fails throws where it was made, with `error.code`, `error.file` and
`error.field`, so a mistake is never silent. A script can catch an error
with `try { await … } catch (error) { … }` and carry on; the codes are at
the end. A `.catch()` written on a game call never runs, because the call
throws before it returns anything to chain on, so version 2 refuses one.
`get()` answers null for a file that isn't there without one.

**Names.** The keys the calls take and return are camelCase
(`game.playerCharacter()`, `succeedsOn`), values of more than one word are
snake_case (`succeedsOn: "or_lower"`), and the error codes are constants in
capitals (`NOT_IN_CURRENT_STATE`). The world's own words, such as slugs,
names and field names, keep their spelling. See
[API conventions](.craft/instructions/scripts--defining.md#api-conventions).

**What scripts reach.** A script reads and changes the files of the world or
game it runs in, and only those. Files of fields can be read and changed.
Markdown pages can be read (`name`, `description`, `image`, `content`) but
not changed. A place's map and its links to other places are read and
changed through the place's own methods (`place.map()`, `place.link()`).
Scripts never reach other scripts or the Game Start file. Files hidden from
the GM, by their own visibility or their type's, aren't found either.

**At a table with several players.** Everyone sends a move and the GM
answers the whole round in one reply. A script that acts for one character runs
once for each character it is for:

- **The GM says whose move it is.** For a script whose `run` reads
  `game.playerCharacter()` or `person.isPlayer`, asks with
  `game.askPlayerToRoll`, or draws a card for `"$playerCharacter"`, the GM
  names the character the run is for. If
  two characters both brew a potion, the script runs twice, once for each.
  If the GM names no one, the run is for the player whose turn it is.
- **The run acts for that character.** `game.playerCharacter()` is their
  character, and in `game.currentState.get()` they are the one with
  `isPlayer`.
- **Their player rolls.** `game.askPlayerToRoll` gives the roll button to
  the player whose character its `by` names. When `by` names no player's
  character (a monster, or nobody), the player of the run's character
  rolls.
- **Everyone can roll at once.** `game.askPartyToRoll` gives every
  player their own roll button for the same roll, and the script goes on
  once they have all rolled.
- **A script for the whole party** (one that reads `game.party()` and none
  of the above) runs once, for no one character.
- **A card can belong to one player.** Give a card `for:
  "$playerCharacter"` and only that character's player can press its
  buttons ([whose card it is](.craft/instructions/scripts--cards.md#whose-card-it-is)).

Played solo, none of this changes anything: the run acts for your
character.

## File types

### game.files

A file type by name, slug or id: game.files("Item").get("rope"). Throws FILE_TYPE_NOT_FOUND when the world has no such type.

```ts
files(type: string): FileType
```

```js
const items = game.files("Item");
const rope = await items.get("rope");
```

Name types as the world has them: a script naming a type the world doesn't
have is invalid when it is saved, and the GM skips it.

### game.fileTypes().get

A file type by name, slug or id, or null when there is none.

```ts
get(type: string): Promise<FileType | null>
```

**A file type** (`FileTypeInfo`):

| Field | Type | What it is |
|---|---|---|
| `$id` | `string` | The file type's id. |
| `name` | `string` | The type's name ("Character"). |
| `slug` | `string` | The type's slug ("character"), as file names and references use it. |
| `contentType` | `"json" \| "markdown"` | "json" for files of fields, which scripts read and change; "markdown" for pages of prose, which they only read. |
| `fields` | `readonly FieldInfo[]` | Its top-level fields, name, description and image included. |

**Each of its fields** (`FieldInfo`):

| Field | Type | What it is |
|---|---|---|
| `name` | `string` | The field's name, as files store it. |
| `type` | `string` | The JSON Schema type ("string", "number", "array"…), or "reference" for a reference field. |
| `required` | `boolean` | Whether every file must have it, and create() needs it. |
| `computed` | `boolean` | Worked out from other fields: read it, never set it. |
| `enum?` | `readonly (string \| number \| boolean)[]` | The only values it takes, when it has a fixed list. |
| `references?` | `readonly string[]` | The file type slugs a reference (or a list of them) may point to. |

### game.fileTypes().list

Every file type scripts can reach.

```ts
list(): Promise<FileType[]>
```

## Files

### fileType.get

A file of this type by slug, name or id, or null when there is none. include names reference fields to load with it (true: all of them); an included reference reads as the file itself.

```ts
get(slugOrId: FileLookup, options?: { include?: true | readonly string[] }): Promise<File | null>
```

**What every file carries** (`FileMeta`):

| Field | Type | What it is |
|---|---|---|
| `$id` | `string` | The file's id: pass it to get(), or list it on a card. |
| `$referenceId` | `string` | The id references and the current state name the file by (person.file.referenceId): compare with it to tell the person in the scene is this file. |
| `$slug` | `string` | The file's slug, as references store it. |
| `$name` | `string` | The file's name, as players see it. |
| `$path` | `string` | Where the file sits, like "/Heroes/Kael.character.json". |
| `$fileTypeSlug` | `Slug` | The slug of the file's type. |

```js
const hero = await game.files("Character").get("Kael", { include: ["inventory"] });
if (!hero) throw new Error("No character Kael");
hero.inventory[0].item.slots; // the item itself, loaded by include
```

- **Check for null.** No match is null, never an error. A name two files
  share throws `AMBIGUOUS_NAME`: pass an id then.
- **Take names or slugs, never compare them yourself.** `get` matches an id,
  a slug, a name, a stored reference or a file, and a slug that differs only
  in hyphens ("ka-cha" for Ka'Cha) still finds the one file it can mean.
  Look up both sides and compare files (`carried.includes(gloves)`).
- **Include is one level deep.** An included file's own references stay
  stored references, which you can pass to another `get`. A missing
  referenced file reads as null.
- **A file's fields are read-only** and flat, computed fields included.
  Change them with `update`.

### fileType.getMany

get() for a list, in one call: the files in the keys' order, null where a key names none. At most 100 keys.

```ts
getMany(slugsOrIds: readonly FileLookup[], options?: { include?: true | readonly string[] }): Promise<readonly (File | null)[]>
```

```js
const [rope, torch, lantern] = await game.files("Item").getMany(["rope", "torch", "Storm Lantern"]);
const stock = (await game.files("Item").getMany(shop.stock)).filter(Boolean);
```

- **Use it wherever a loop would call `get`.** The whole list is read at
  once, where a `get` per key reads them one after another and slows the
  turn.
- **The answer keeps the keys' order**, with null where a key names no
  file. Each key is matched the way `get` matches it, and takes the same
  `include`.
- **Each key counts as a lookup**, and one call takes at most
  100 keys.

### fileType.create

Creates a file of this type; it saves when the run ends.

```ts
create(fields: Create, options?: CreateOptions): Promise<File>
```

**Options** (`CreateOptions`):

| Field | Type | What it is |
|---|---|---|
| `folder?` | `string` | The folder path for the new file, made when the run saves if it doesn't exist. Default: the folder holding most files of its type. |
| `inside?` | `FileLookup` | For a place: the place it is inside (a file, its id, slug or name), linked as the map editor links one. |

```js
const rope = await game.files("Item").create({ name: "Rope", weight: 5 }, { folder: "/World/Items" });
await hero.update({ inventory: [...hero.inventory, { item: rope, quantity: 1 }] });
```

Give every required field. A reference field takes a file from `get` or
`create`, or a slug, so a file made earlier in the run can be referenced at
once. Without a `folder`, the file goes in the folder that holds most files
of its type. A folder that doesn't exist yet is made when the run saves, so
a world whose files of a kind are all made in play needn't ship an empty
folder for them.

A new place can be made inside another with `inside`, as the map editor's
Linked locations links one: `await game.files("Location").create({ name:
"The Larder" }, { inside: here })`. Its `parent()` is that place at once.

### file.update

Changes top-level fields; the change saves when the run ends. Computed fields can't be set.

```ts
update(changes: { [field: string]: unknown }): Promise<AnyFile>
```

```js
await file.update({ stats: { ...file.stats, hp: 5 } });
```

Only the top-level fields you pass change. To change part of a list or an
object, send the whole new one. To add to a list, find the entry that is
already there (compare files: `entry.item === rope`), raise its quantity and
write the whole list back. The file shows its new values at once, computed
fields worked out again.

### game.currentLocation

The file of the place the scene is in, or null while the party is on the way somewhere, at a place with no file, or outside a game.

```ts
currentLocation(options?: { include?: true | readonly string[] }): Promise<PlaceFile | null>
```

### game.playerCharacter

The character this run acts for: who tapped the card's Button, or whose move the GM's run resolves. Null with no one (a test run with no character picked), so check it.

```ts
playerCharacter(options?: { include?: true | readonly string[] }): Promise<AnyFile | null>
```

```js
const me = await game.playerCharacter();
if (!me) throw new Error("Pick a character to test as.");
```

In the GM's run it is the character of the player whose message started the
turn; in a card's action, the character of whoever pressed. A test run with
no character picked gets `null`. At a table with several players, it is the
character whose move the GM's run resolves (see "At a table with several
players" above).

### game.party

The party, as the Party lists it: every player's character at the table (the run's own included) and the companions who travel with them. Played solo, the player's character and their companions; a world with no Party has the players' characters alone.

```ts
party(options?: { include?: true | readonly string[] }): Promise<readonly PartyMember[]>
```

**Each member** (`PartyMember`):

| Field | Type | What it is |
|---|---|---|
| `name` | `string` | Their name, as the Party lists them. |
| `character` | `AnyFile \| null` | Their file, as get() hands one over; null for a companion with no file, or one of a type scripts can't reach. |
| `isPlayerCharacter` | `boolean` | A player plays them: true for every player's character at the table, the run's own included; false for a companion the GM plays. |
| `player` | `{ readonly name: string \| null; readonly isHost: boolean } \| null` | Their player at a shared table; else null. |

```js
const party = await game.party();
const players = party.filter((member) => member.isPlayerCharacter);
const companions = party.filter((member) => !member.isPlayerCharacter).map((member) => member.name);
```

Version 2. Everyone in the party, in the order the Party tracker lists them:
`{ name, character, isPlayerCharacter, player }`. `character` is their file, as
`get()` hands one over, or `null` for a companion with no file.
`isPlayerCharacter` is true for every player's character at the table, the
one whose move ran the script included, and false for a companion the GM
plays. Pass `{ include: ["inventory"] }` to load the files their fields
point at, as with `get()`. A field only some of them have (a companion of
another kind may have no inventory) loads for those who have it; a field
none of them has is an error.

`player` is who plays that character at a table with several players:
`{ name, isHost }`, where `name` is their username and `isHost` is true for
the player who runs the game. It is `null` for a companion and in a game
played solo.

Played solo, the party is your character and your companions. In a world
with no Party tracker it is the players' characters alone. A test run with
no scene gets the character you test as.

## The current state

### game.currentState.get

The current state as it stands, with this run's changes so far.

```ts
get(): Promise<CurrentState>
```

**The current state** (`CurrentState`):

| Field | Type | What it is |
|---|---|---|
| `place` | `{ readonly name: string; readonly file: CurrentStateFileRef \| null } \| null` | Where the scene is, with the place's file when it has one; null while the party travels. |
| `map` | `{ readonly file: CurrentStateFileRef \| null; readonly name: string; readonly isParentMap: boolean; readonly grid: { readonly columns: number; readonly rows: number; readonly square: MapDistance; } \| null; } \| null` | The map the scene is played on: the place whose map it is (read it with place.map()), whether it is a parent's (no one has a square on it), and its squares; null with no map or while the party travels. |
| `travel` | `{ readonly from: string \| null; readonly to: string; readonly via: string \| null } \| null` | Where the party is going while it travels, and from where and by which way; null otherwise. |
| `time` | `string \| null` | The time in the world's own words; null in a game that keeps no time. |
| `purpose` | `string` | What the scene is about now. |
| `people` | `readonly CurrentStatePerson[]` | Everyone and everything in the scene. |
| `trackers` | `readonly CurrentStateTracker[]` | The scene's trackers: a turn order, a clock, the objectives. |

**Each person** (`CurrentStatePerson`):

| Field | Type | What it is |
|---|---|---|
| `name` | `string` | The name every change names them by. |
| `file` | `CurrentStateFileRef \| null` | Their own file; null for an extra, who lives only in the current state. |
| `of` | `CurrentStateFileRef \| null` | For an instance ("Goblin 2"), the kind's file it is one of. |
| `isPlayer` | `boolean` | Whether they are the character this run acts for (game.playerCharacter()). |
| `isPlayerCharacter` | `boolean` | Whether a player plays them: true for every player's character at the table, the run's own included; false for everyone the GM plays. |
| `what` | `string \| null` | What they are, in a few words ("a goblin archer"). |
| `area` | `string \| null` | The part of the place they are in. |
| `side` | `CurrentStateSide \| null` | Whose side they are on: "ally", "enemy" or "neutral". |
| `out` | `string \| null` | Out of action in the story's words ("unconscious"), or null. |
| `hidden` | `CurrentStateHidden \| null` | How they are hidden from the player ("unseen", "sensed" or "disguised", and as what), or null. |
| `details` | `{ readonly [detail: string]: string \| number \| boolean }` | An extra's own state (hp, conditions); someone with a file keeps theirs in it. |
| `square` | `string \| null` | The map square(s) they stand on ("M13", "J9–K10"); null off a grid or with no token. |
| `distances` | `{ readonly [name: string]: number } \| null` | Feet to everyone else here with a token, by name, as the map measures it; null off a map. |
| `look` | `{ readonly image: string \| null; readonly size: { readonly width: number; readonly height: number } }` | How their token looks: a picture in place of their own (null for their own) and the squares it covers. |

**Each tracker** (`CurrentStateTracker`):

| Field | Type | What it is |
|---|---|---|
| `name` | `string` | The tracker's name, as changes name it ("Fight"). |
| `fields` | `CurrentStateTrackerField[]` | What it tracks, in order: numbers, lists, a turn order, text, records (at most 8). |
| `for?` | `string \| null` | Someone in the current state it is about. |
| `hidden?` | `boolean \| null` | The GM's alone: players never see it. |
| `lasts?` | `"here" \| "game" \| null` | "here" (the default) ends when the party leaves the place; "game" stays. |

**A tracker's field kinds:** `count`, `clock`, `scale`, `list`, `text`, `order`, `ref`, `records`, `links`. One field of a tracker: a number, a list, a turn order, a short text, a file or person it points at, records (one per person or file, each with fields of its own) or links (one per pair of them, with fields between the two). show names live values drawn beside each person a field names: a stat the current state shows ("HP") or "where".

```js
const scene = await game.currentState.get();
const foes = scene.people.filter((person) => person.side === "enemy" && !person.out);
```

Someone with a file keeps their state in it: read it with
`game.files(person.file.fileTypeSlug).get(person.file)`. Outside a game
(a test run) the current state is empty.

`person.isPlayer` is true for the character whose move ran the script (at a
table with several players, the character the run is for).
`person.isPlayerCharacter` is true for every player's character at the
table, that one included, and false for everyone the GM plays.

`scene.map` is the map the scene is played on: `{ file, name,
isParentMap, grid }`. `file` is the place whose map it is: read the map
itself with `place.map()` on that place's file. `isParentMap` is true when
the scene's place has no map of its own and shows on a parent's, where
no one has a square. `grid` is `{ columns, rows, square: { value, unit } }`,
or null with no grid. Each person has `square`, `distances` (feet to
everyone else with a token) and `look`: `{ image, size }`, the picture
their token shows in place of their own (null for their own) and the
squares it covers (`{ width, height }`). More on trackers and their fields:
[Trackers](.craft/instructions/trackers--kinds.md).

### game.currentState.turnOrder

The turn order as it stands, with this run's changes so far; null when none runs.

```ts
turnOrder(): Promise<CurrentStateTurnOrder | null>
```

**The turn order** (`CurrentStateTurnOrder`):

| Field | Type | What it is |
|---|---|---|
| `tracker` | `string` | The tracker it is in ("Fight"). |
| `round` | `number` | The round, from 1. |
| `current` | `string \| null` | Whose turn it is, by their name in the order; null before the first turn. |
| `next` | `string \| null` | Whose turn comes next: the next in the order who isn't out of action, the first again after the last. |
| `entries` | `readonly CurrentStateTurnOrderEntry[]` | Everyone in the order, in turn. |

**Each entry** (`CurrentStateTurnOrderEntry`):

| Field | Type | What it is |
|---|---|---|
| `name` | `string` | Their name in the order. |
| `score` | `number \| null` | Their initiative or speed, when the game rolled for the order. |
| `person` | `CurrentStatePerson \| null` | Them in the current state; null for an entry nobody in it is called (a group: "Goblins"). |

**A change to it** (`CurrentStateTurnOrderChange`):

| Field | Type | What it is |
|---|---|---|
| `remove?` | `string[]` | Who leaves the order, by name. When it's their turn, the turn passes to the next, and advance doesn't move it again. |
| `add?` | `{ name: string; score?: number \| null }[]` | Who joins the order, placed by score (highest first, after anyone with the same); without one, last. At most 20 in all. |
| `round?` | `number` | The round, from 1. |
| `current?` | `string` | Whose turn it is now, by name. Not with advance. |
| `advance?` | `boolean` | true passes the turn to whoever is next, and the round goes up when it comes round to the first again. |

```js
const order = await game.currentState.turnOrder();
// { tracker: "Fight", round: 2, current: "Kael", next: "Goblin 2",
//   entries: [{ name: "Kael", score: 17, person: { … } }, …] }, or null
```

The turn order of the fight that's on, whichever tracker it is in, with
the round, whose turn it is and whose turn comes next. Someone out of
action is passed over for `next`. An entry's `person` is them in the
current state; it is null for a name nobody in it has, such as a group
("Wolves"). It is `null` when no turn order runs.

Change it with `turnOrder` in an update:

```js
// Goblin 2 falls on its own turn: the turn passes to whoever follows it.
await game.currentState.update({
  people: { "Goblin 2": { out: "dead" } },
  turnOrder: { remove: ["Goblin 2"], advance: true },
});
```

- `advance: true` passes the turn to whoever is next. The round goes up
  when the turn comes round to the top of the order.
- `remove` takes people out of the order by name. When it's their turn, the
  turn passes to the next, and `advance` doesn't move it again.
- `add` puts people in by `score`, highest first; someone without a score
  goes last.
- `current` names whose turn it is, and `round` sets the round. `current`
  doesn't go with `advance`.
- They apply in this order: remove, add, round, current, advance. Anyone out
  of action, or leaving in the same change, is passed over.
- `turnOrder: null` ends the tracker the order is in. Don't change that
  tracker in `trackers` in the same update.

### game.currentState.update

Checks the change (an error says what's wrong, with error.code) and returns the current state with it. options.show is where what it makes shows (an HP change's row, someone going down): see Show. options.preview returns the current state the change would make (moves walked) and holds nothing.

```ts
update(change: CurrentStateChange, options?: { show?: Show; preview?: boolean }): Promise<CurrentState>
```

**A change** (`CurrentStateChange`):

| Field | Type | What it is |
|---|---|---|
| `arrive?` | `CurrentStateArrival[]` | Who comes into the scene. |
| `leave?` | `string[]` | Who leaves, by name. The player's character never does. |
| `people?` | `{ [name: string]: { details?: { [detail: string]: string \| number \| boolean \| null }; out?: string \| null; side?: CurrentStateSide; hidden?: { how: "unseen" \| "sensed" \| "disguised"; as?: string } \| null; to?: CurrentStateSpot; look?: CurrentStateLook \| null; }; }` | Changes to people already here, by name. |
| `trackers?` | `{ [name: string]: Omit<CurrentStateTracker, "name"> \| null }` | Trackers by name: the whole tracker starts or replaces one, null ends it. |
| `turnOrder?` | `CurrentStateTurnOrderChange \| null` | The turn order (see turnOrder()); null ends the tracker it is in. Not with a change to that tracker in trackers. |
| `time?` | `string` | The time now, in the world's own words. |
| `purpose?` | `string` | What the scene is about now. |

**Someone arriving** (`CurrentStateArrival`):

| Field | Type | What it is |
|---|---|---|
| `name?` | `string` | A name of their own ("Goblin 3"). Someone with a file is in the current state by the file's name: leave it out. |
| `file?` | `FileMeta \| CurrentStateFileRef` | Their own file, when they have one: from game.files(…).get(…), or the file of someone in the current state. |
| `of?` | `FileMeta \| CurrentStateFileRef \| string` | The kind an instance is one of ("Goblin"); not with a file. |
| `what?` | `string` | What they are, in a few words; left out, the kind's name or their own. |
| `area?` | `string` | The part of the place they arrive in. Not with at. |
| `at?` | `CurrentStateSpot` | Where on the map they arrive: a square, an area, beside someone or a point (not toward). Not with area. |
| `side?` | `CurrentStateSide` | Whose side they are on: "ally", "enemy" or "neutral". |
| `details?` | `{ [detail: string]: string \| number \| boolean }` | An extra's or an instance's own state; someone with a file keeps theirs in it. |
| `hidden?` | `{ how: "unseen" \| "sensed" \| "disguised"; as?: string }` | Hidden from the player: "unseen", "sensed" or "disguised" (as what). |

```js
await game.currentState.update({
  arrive: [{ name: "Goblin 1", of: "Goblin", side: "enemy", details: { hp: 7 } }],
  trackers: {
    "The watch arrives": { hidden: true, fields: [{ kind: "clock", value: 1, max: 6, at: { "6": "The guards come" } }] },
  },
});
```

- Names match ignoring case. Give each newcomer a name of their own
  ("Goblin 1"). Someone with a file
  arrives with `file`, by the file's name, with no `of` or `details`.
- `details` are only for someone without a file, and `null` removes one.
  `out: null` is back in action. The player's character never leaves and is
  never hidden.
- A tracker is written whole: copy the one you read and change what moves.
  `null` ends it. Change a turn order with `turnOrder` (above) rather than
  rewriting its tracker.
- Text is short: a tracker's text field, a list item and its note hold at
  most 160 characters, a tracker's or someone's
  name 60, and a label
  40.
  Longer text fails the whole run with `SCHEMA_VALIDATION`, so cut or
  summarise it before you write it.
- `time` sets the game's clock, in the world's own words; in a game that
  keeps no time, it changes nothing.
- A change that names someone not in the current state, a name that is
  taken or a tracker that doesn't fit throws before anything changes.
- Changes land when the run ends, after its file changes save, and only if
  the run succeeds. They place people on the map and play there as the GM's
  own changes do.
- `{ show: "map" }` as the second argument keeps the rows a change makes
  (an HP change, someone going down) off the story, for a card that tells
  them. See [Rolls and effects](.craft/instructions/scripts--rolls-and-effects.md).
- `people: { Name: { to } }` moves someone. `to` is a square (`"C3"`, or
  `{ col, row }` from 0; their top-left square, for someone bigger), an
  area of the place or the story's words (`"the bar"`), `{ beside: "Goblin
  2" }`, `{ toward: "Goblin 2", feet: 30 }` (someone, or an area), or a
  point on the map (`{ x, y }`, each from 0 to 1). They walk there round
  walls and solid ground, as the GM's moves do, ending on open ground with
  one creature to a square, and the map shows the move.
- `arrive: [{ name, at }]` says where someone arrives: a square, an area,
  `{ beside }` (someone already here, or arriving in the same change) or a
  point. Not `toward`. Give `at` or `area`, not both. Someone who arrives
  moves in a later change. Reinforcements up the stairs, the first on the
  stairs and each next one beside the one before, numbered after any
  already here:

```js
const scene = await game.currentState.get();
const taken = new Set(scene.people.map((person) => person.name.toLowerCase()));
const names = [];
for (let n = 1; names.length < 3; n++) {
  if (!taken.has(`bandit ${n}`)) names.push(`Bandit ${n}`);
}
const after = await game.currentState.update({
  arrive: names.map((name, index) => ({
    name,
    of: "Bandit",
    side: "enemy",
    at: index === 0 ? "Stairs Down" : { beside: names[index - 1] },
  })),
});
// after.people has each one's square: Bandit 3 on V18, Bandit 4 on V17…
```

A druid's summoned wolves beside her, on her side, with a detail that
marks them as hers so a later run can send them away:

```js
const wolf = await game.files("Creature").get("Wolf");
await game.currentState.update({
  arrive: ["Wolf 1", "Wolf 2"].map((name, index) => ({
    name,
    of: wolf,
    side: "ally",
    details: { summoner: "Mjorra" },
    at: { beside: index === 0 ? "Mjorra" : "Wolf 1" },
  })),
});
// …and when the spell ends:
const scene = await game.currentState.get();
await game.currentState.update({
  leave: scene.people.filter((p) => p.details.summoner === "Mjorra").map((p) => p.name),
});
```

- In a GM turn, a move the map refuses (walls or solid ground with no way
  through, no open square beside the one they go to) throws `MOVE_BLOCKED`
  with the map's reason, and nothing of the change is held. After a move,
  the current state reads where they ended up, walked.
- `people: { Name: { look: { image, size } } }` changes how their token
  looks: `image` is a picture already in the world (a file's image, as
  `file.image` reads it, or its URL; `null` for their own picture), and
  `size` is `tiny`, `small`, `medium`, `large`, `huge`, `gargantuan` or
  `{ width, height }` in squares: ¼ or ½ for a creature smaller than its
  square (a cat, a rat; it still stands in one square), else whole squares
  up to 10. `tiny` is one square, as the GM sizes a Tiny creature's file.
  `look: null` is their own look again, picture and size. A druid's wild
  shape:

```js
const beast = await game.files("Creature").get("Allosaurus");
await game.currentState.update({
  people: { Mjorra: { look: { image: beast.image, size: "huge" } } },
});
// …and when the shape ends:
await game.currentState.update({ people: { Mjorra: { look: null } } });
```

- `{ preview: true }` as the second argument returns the current state the
  change would make and holds nothing: where each move ends, walked, and
  `MOVE_BLOCKED` for a move the map refuses. A card can offer only the
  moves that work. A run can preview 20
  times.

### game.currentTurn

This turn's number, as the chat shows it on the turn's message; 0 outside a game.

```ts
currentTurn: number
```

Reading it costs nothing. Use it to stamp when something happened
(`lastRested: game.currentTurn`).

## Places

### place.map

The map the place is shown on: its own, or the map of the place it is inside (ownMap false). Null when neither. include: ["shapes"] adds outlines, painted squares and wall corners.

```ts
map(options?: { include?: readonly "shapes"[] }): Promise<GameMap | null>
```

**A map** (`GameMap`):

| Field | Type | What it is |
|---|---|---|
| `place` | `MapFile` | The place whose map this is. |
| `ownMap` | `boolean` | False when the place asked for is shown on this map, another place's; within is the pin or area standing for it. |
| `within` | `{ kind: "pin" \| "area"; id: string } \| null` |  |
| `image` | `MapImage \| null` |  |
| `grid` | `{ kind: "square" \| "hex"; squareSize: MapDistance; measurement: string; columns: number \| null; rows: number \| null; } \| null` |  |
| `size` | `{ width: number; height: number; unit: string } \| null` |  |
| `areas` | `MapArea[]` |  |
| `pins` | `MapPin[]` |  |
| `tokens` | `MapToken[]` |  |
| `overlays` | `MapOverlay[]` |  |
| `terrain` | `MapTerrain[]` |  |
| `walls` | `MapWall[]` |  |
| `at` | `at(spot: MapSpotInput): Promise<MapAt>` | What is at a spot: the ground, whether someone can stand there, the areas, pins and people. |
| `walk` | `walk(from: MapSpotInput, to: MapSpotInput, options?: { size?: number }): Promise<MapWalk>` | How someone walks from one spot to another; options.size is squares across (2 for Large). |

**A spot** (`MapSpot`):

| Field | Type | What it is |
|---|---|---|
| `square` | `string \| null` |  |
| `col` | `number \| null` |  |
| `row` | `number \| null` |  |
| `x` | `number` |  |
| `y` | `number` |  |

**A file it names** (`MapFile`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` | The file's id. |
| `name` | `string` | The file's name. |

**Each area** (`MapArea`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` |  |
| `name` | `string \| null` | Its own name, or the place it outlines. |
| `file` | `MapFile \| null` | The place it outlines, or null. |
| `image` | `MapImage \| null` | The picture inside its outline, or null. |
| `center` | `MapSpot` |  |
| `exit` | `MapExit \| null` |  |
| `color` | `string` |  |
| `locked` | `boolean` | Locked in the map editor: scripts can't change or remove it. |
| `outline?` | `MapSpot[]` | Its corners in order; only with map({ include: ["shapes"] }). |
| `squares?` | `string[] \| null` | The squares inside it as ranges ("B3:F7"), null on a map without squares; only with shapes. |

**Each pin** (`MapPin`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` |  |
| `name` | `string \| null` |  |
| `file` | `MapFile \| null` | The place it marks, or null. |
| `at` | `MapSpot` |  |
| `exit` | `MapExit \| null` |  |
| `color` | `string` |  |
| `icon` | `string \| null` |  |
| `locked` | `boolean` |  |

**Each token** (`MapToken`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` |  |
| `name` | `string \| null` |  |
| `file` | `MapFile \| null` | The character or creature it is, or null. |
| `at` | `MapSpot` |  |
| `size` | `number \| null` | Squares across, for a token that covers grid squares; else null. |
| `color` | `string` |  |
| `locked` | `boolean` |  |

**Each picture over it** (`MapOverlay`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` |  |
| `image` | `MapImage` |  |
| `at` | `MapSpot` | Its top-left corner. |
| `width` | `number` | As fractions of the map's width and height. |
| `height` | `number` |  |
| `opacity` | `number` |  |
| `locked` | `boolean` |  |

**An exit** (`MapExit`):

| Field | Type | What it is |
|---|---|---|
| `kind` | `string` |  |
| `to` | `MapFile \| null` | Where it leads; null for the way out to the place this one is inside. |
| `direction` | `string \| null` |  |
| `main` | `boolean` |  |
| `locked` | `boolean` |  |
| `hidden` | `boolean` |  |
| `oneWay` | `boolean` |  |
| `when` | `string \| null` |  |
| `requires` | `string \| null` |  |
| `label` | `string \| null` |  |
| `distance` | `string \| null` |  |
| `time` | `string \| null` |  |
| `comesOutAt` | `string \| null` | The id of the pin or area it comes out at on the other place's map; null when unset. |

**Each kind of ground** (`MapTerrain`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` |  |
| `name` | `string` |  |
| `kind` | `"impassable" \| "custom"` |  |
| `movement` | `"normal" \| "blocked"` |  |
| `note` | `string \| null` | What the GM should know when someone stands there. |
| `color` | `string \| null` |  |
| `pieces` | `number` |  |
| `locked` | `boolean` |  |
| `squares?` | `string[] \| null` | Where it is painted, as ranges ("B3:F7"), null on a map without squares; only with shapes. |
| `outlines?` | `MapSpot[][]` | Each piece's outline; only with shapes. |

**Each wall** (`MapWall`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` |  |
| `from` | `MapSpot` |  |
| `to` | `MapSpot` |  |
| `locked` | `boolean` |  |
| `points?` | `MapSpot[]` | Every corner it runs through; only with shapes. |

```js
const here = await game.currentLocation();
const map = await here.map(); // its own map, or the one it is shown on
const water = map.terrain.find((ground) => ground.name === "Water");
const there = await map.at("C3"); // { standable, terrain, areas, pins, people }
const walk = await map.walk("A1", "H8"); // { reachable, squares, distance, path, crossed }
const shapes = await here.map({ include: ["shapes"] }); // outlines, painted squares, wall corners
```

- A place's map, its link and parent methods are on the place's file, as
  `currentLocation()`, `get()` and `parent()` hand it over. A field of the
  same name wins, so a world whose places have a `map` field reads it.
- A place with no map of its own, or set to show its parent's, reads the
  map of the place it is inside: `ownMap` is false, `place` is that place,
  and `within` is the pin or area standing for this one. `null` when
  neither has one.
- A spot is named three ways, and a read gives every way that applies: a
  square (`"C3"`), on a map with a square grid and a scale; `{ col, row }`
  from 0; or `{ x, y }` from 0 to 1 across and down the map, which works on
  any map.
- A file a map names (a pin's place, a token's character, where an exit
  leads) is a reference with its `id` and `name`: pass it to `get()` for
  the file.
- Tokens are the builder's, as placed in the map editor. Who stands where
  in play is in the current state (`square` on each person), and `at()` on
  the scene's own map says who stands there.
- Outlines, painted squares and wall corners come only with
  `include: ["shapes"]`, so a large map reads quickly.
- Each `map()` counts as a lookup. `at()` and `walk()` cost none.
- `walk()` goes round walls and ground nobody can stand on, the way the
  GM's moves are walked. `options.size` is squares across (2 for a Large
  creature). `blocked` says why it can't: `"solid"` ground where they'd
  stand, or `"cut_off"` by walls and solid ground.

### map.at

What is at a spot: the ground, whether someone can stand there, the areas, pins and people.

```ts
at(spot: MapSpotInput): Promise<MapAt>
```

**What is there** (`MapAt`):

| Field | Type | What it is |
|---|---|---|
| `spot` | `MapSpot` |  |
| `standable` | `boolean` |  |
| `terrain` | `{ name: string; movement: "normal" \| "blocked"; note: string \| null }[]` | The kinds of ground there. |
| `areas` | `{ id: string; name: string \| null; file: MapFile \| null }[]` |  |
| `pins` | `{ id: string; name: string \| null; file: MapFile \| null }[]` |  |
| `people` | `string[]` | Who of the current state stands there, by name: on the scene's own map only, else empty. |

### map.walk

How someone walks from one spot to another; options.size is squares across (2 for Large).

```ts
walk(from: MapSpotInput, to: MapSpotInput, options?: { size?: number }): Promise<MapWalk>
```

**The walk** (`MapWalk`):

| Field | Type | What it is |
|---|---|---|
| `from` | `MapSpot` |  |
| `to` | `MapSpot` |  |
| `reachable` | `boolean` |  |
| `blocked` | `"solid" \| "cut_off" \| null` | Why not: "solid" ground where they'd stand, or walls and solid ground "cut_off" the way. |
| `path` | `MapSpot[]` |  |
| `squares` | `number \| null` | Squares walked by the grid's rule; null on a map without squares. |
| `straightSquares` | `number \| null` |  |
| `distance` | `MapDistance \| null` | How far in the world; null on a map with no scale. |
| `straightDistance` | `MapDistance \| null` |  |
| `crossed` | `{ terrain: string; squares: number }[]` | The ground walked through on the way, by name. |

### place.updateMap

Checks the change (an error says what's wrong, with error.code and error.field) and returns the map with it; it saves when the run ends. Things locked in the map editor can't be changed. In a game only the game's copy changes.

```ts
updateMap(change: GameMapChange): Promise<GameMap>
```

**A change** (`GameMapChange`):

| Field | Type | What it is |
|---|---|---|
| `image?` | `MapImageInput \| null` | The map's picture: one already in the world. null removes it. |
| `size?` | `{ width?: number; unit?: string } \| null` | The map's real width; null removes the scale. |
| `grid?` | `{ squareSize?: number; unit?: string; measurement?: "euclidean" \| "chebyshev" \| "manhattan" \| "alternating_diagonal" } \| null` | A square grid; null removes it. |
| `terrain?` | `{ [nameOrId: string]: MapTerrainEdit \| null }` | Kinds of ground by name or id ("Impassable" is always there to paint). |
| `walls?` | `{ [id: string]: { from?: MapSpotInput; to?: MapSpotInput; points?: MapSpotInput[] } \| null }` | Walls by id: move one, or null removes it. |
| `areas?` | `{ [nameOrId: string]: MapAreaEdit \| null }` |  |
| `pins?` | `{ [nameOrId: string]: MapPinEdit \| null }` |  |
| `tokens?` | `{ [nameOrId: string]: MapTokenEdit \| null }` |  |
| `overlays?` | `{ [id: string]: MapOverlayEdit \| null }` |  |
| `add?` | `MapAdd[]` |  |

**A pin's edit** (`MapPinEdit`):

| Field | Type | What it is |
|---|---|---|
| `name?` | `string \| null` |  |
| `at?` | `MapSpotInput` |  |
| `file?` | `FileLookup \| null` | The place it marks (a file, its id, slug or name), or null. |
| `exit?` | `MapExitChange \| null` |  |
| `color?` | `string` |  |
| `icon?` | `string \| null` |  |

**An area's edit** (`MapAreaEdit`):

| Field | Type | What it is |
|---|---|---|
| `name?` | `string \| null` |  |
| `squares?` | `MapSpotInput[]` |  |
| `outline?` | `MapSpotInput[]` |  |
| `file?` | `FileLookup \| null` | The place it outlines (a file, its id, slug or name), or null. |
| `exit?` | `MapExitChange \| null` |  |
| `color?` | `string` |  |
| `image?` | `MapImageInput \| null` |  |

**A token's edit** (`MapTokenEdit`):

| Field | Type | What it is |
|---|---|---|
| `name?` | `string \| null` |  |
| `at?` | `MapSpotInput` |  |
| `file?` | `FileLookup \| null` | The character or creature it is: a file, or its id. |
| `size?` | `number` | Squares across: ¼ or ½ for a creature smaller than its square, else whole squares up to 10. |
| `color?` | `string` |  |

**A kind of ground's edit** (`MapTerrainEdit`):

| Field | Type | What it is |
|---|---|---|
| `paint?` | `MapSpotInput[]` | Squares and ranges to paint: ["B3:F7", "H2"]. |
| `erase?` | `MapSpotInput[] \| true` | Squares to erase, or true for all of it. |
| `outline?` | `MapSpotInput[]` | A polygon of corners to add, on any map. |
| `movement?` | `"normal" \| "blocked"` |  |
| `note?` | `string \| null` |  |
| `color?` | `string` |  |
| `name?` | `string` |  |

**A picture's edit** (`MapOverlayEdit`):

| Field | Type | What it is |
|---|---|---|
| `image?` | `MapImageInput` |  |
| `at?` | `MapSpotInput` | Its top-left corner. |
| `width?` | `number` |  |
| `height?` | `number` |  |
| `opacity?` | `number` |  |

**An exit to set** (`MapExitChange`):

| Field | Type | What it is |
|---|---|---|
| `to?` | `FileLookup \| null` | The place it leads to (a file, its id, slug or name); null for the way out. |
| `kind?` | `"door" \| "gate" \| "stairs" \| "ladder" \| "hatch" \| "path" \| "road" \| "dock" \| "portal" \| "bridge" \| "ferry" \| "tunnel" \| "ritual" \| "other"` |  |
| `direction?` | `string \| null` |  |
| `main?` | `boolean` |  |
| `locked?` | `boolean` |  |
| `hidden?` | `boolean` |  |
| `oneWay?` | `boolean` |  |
| `when?` | `string \| null` |  |
| `requires?` | `string \| null` |  |
| `label?` | `string \| null` |  |
| `distance?` | `string \| null` |  |
| `time?` | `string \| null` |  |
| `comesOutAt?` | `string \| null` | A pin or area on the other place's map it comes out at (id or name); needs to. null clears it. |
| `linkBack?` | `boolean` | With comesOutAt: that spot becomes the way back here, one door with two sides. Defaults to true. |

```js
await here.updateMap({
  terrain: { Impassable: { paint: ["C2:D4"] } },
  pins: { "Old Well": { name: "Collapsed Well" } },
  add: [
    { kind: "terrain", name: "Rubble", paint: ["E2:E4"], note: "The ceiling came down here." },
    { kind: "wall", from: "F1", to: "F6" },
    { kind: "pin", name: "Trapdoor", at: "E5", exit: { to: "The Cellar", kind: "hatch", direction: "down", comesOutAt: "Hatch" } },
  ],
});
```

- It changes the place's own map and returns it as it now stands. It saves
  when the run ends, with the run's other changes, or not at all, and
  counts as a write. In a game, only the game's copy of the map changes,
  never the world's.
- Keyed edits change what the map has: `pins`, `areas`, `tokens` and
  `terrain` by name or id, `walls` and `overlays` by id. A name the map
  doesn't have throws `REFERENCE_NOT_FOUND`, and `null` removes one. `add`
  makes new things, each with its `kind`, so a misspelt name is an error
  rather than a second pin.
- A token's `size` is squares across, as the map editor sizes one: ¼ or ½
  for a creature smaller than its square, else whole squares up to 10.
- `"Impassable"` is the ground nobody can stand on, always there to paint;
  any other kind of ground is the map's own, made with `add`.
- Walls run between corners: a square names its top-left corner, and
  `{ col, row }` a grid line crossing (`{ col: 10, row: 0 }` is the top
  right of a 10-square-wide map).
- An area is one piece: give its `squares` or an `outline` of corners.
- Pictures (the map's `image`, an area's, an overlay's) are ones already in
  the world: a URL a map, file or image field holds.
- An exit makes a pin or area a way to another place. Fields left out keep
  what it had. `comesOutAt` names a pin or area on the other place's map,
  and makes that spot the way back here too (`linkBack: false` for a
  one-way landing), saving both maps together.
- A pin or area is a place or a way, not both. Anything locked in the map
  editor can't be changed. At most 50
  things a call. A change that can't be made throws before anything
  changes, with `error.field` saying where.
- A place shown on its parent's map has none of its own to change: change
  the parent's (`(await here.parent()).updateMap(…)`).
- The GM is told what changed, and open maps refresh, once the run saves.

### place.parent

The place this one is directly inside, or null: its own "inside" link; else the nearest place whose map holds it; else the place its parent field (region, district…) names. The same as the GM's "Within:" line.

```ts
parent(options?: { include?: true | readonly string[] }): Promise<PlaceFile | null>
```

```js
const room = await game.currentLocation();
const building = await room.parent();
const district = building && (await building.parent());
```

The place this one is directly inside, read the way the GM reads it: its
own "inside" link; else the nearest place whose map draws and holds it;
else the place its parent field (`region`, `district`, …) names. In a GM's
turn it is the place the GM's "Within:" line names. A link the run made
counts at once. It counts as a lookup.

### place.relations

How it sits among other places, as its links say.

```ts
relations(): Promise<PlaceRelations>
```

**Its relations** (`PlaceRelations`):

| Field | Type | What it is |
|---|---|---|
| `inside` | `PlaceFile \| null` | The place it is inside, by its own link; parent() also reads maps and fields. |
| `contains` | `PlaceFile[]` | Its parts. |
| `connects` | `({ place: PlaceFile } & Required<PlaceWay>)[]` | The ways to other places. |
| `other` | `{ place: PlaceFile; words: string }[]` | Places it relates to in other words ("is the Shadowfell reflection of"). |

**A way** (`PlaceWay`):

| Field | Type | What it is |
|---|---|---|
| `kind` | `"door" \| "gate" \| "stairs" \| "ladder" \| "hatch" \| "path" \| "road" \| "dock" \| "portal" \| "bridge" \| "ferry" \| "tunnel" \| "ritual" \| "other"` |  |
| `direction?` | `string \| null` |  |
| `oneWay?` | `"there" \| "back" \| null` | Only one way: "there" (from this place) or "back" (to it). |
| `locked?` | `boolean` |  |
| `hidden?` | `boolean` |  |
| `when?` | `string \| null` |  |
| `requires?` | `string \| null` |  |
| `label?` | `string \| null` |  |
| `distance?` | `string \| null` |  |
| `time?` | `string \| null` |  |

```js
const { inside, contains, connects } = await here.relations();
const doors = connects.filter((way) => way.kind === "door" && !way.locked);
```

How a place sits among others as its links say, the map editor's Linked
locations, read from both ends: the place it is inside, its parts, the ways
to other places and the places it relates to in other words. Each place is
its file. `parent()` reads maps and fields too; `relations()` reads only
the links. It counts as a lookup.

### place.link

Links it to another place, from both ends; saved when the run ends. inside: this is part of it; contains: it is part of this; connects: a way between them; other: words. A way left out keeps the one there is.

```ts
link(link: PlaceLink): Promise<PlaceRelations>
```

```js
await cellar.link({ inside: kitchens, way: { kind: "stairs", direction: "up" } });
await inn.link({ connects: road, way: { kind: "door", direction: "north" } });
```

Links two places from both ends, saved when the run ends, and answers with
this place's relations. Name the other place one way:

- `inside`: this place is part of it.
- `contains`: it is part of this place.
- `connects`: a way between them. Where each is stays as it is.
- `other`: they relate in `words` ("is the Shadowfell reflection of").

A `way` replaces the way between them; leaving it out keeps the one there
is. A link that would put a place inside itself is refused. It counts as a
write.

### place.unlink

Takes away everything that links it to the other place. Nothing linked, nothing done.

```ts
unlink(other: FileLookup): Promise<PlaceRelations>
```

```js
await here.unlink(oldRoad);
```

Takes away everything that links the two places: one inside the other, the
ways between them and their words. Places that aren't linked are left as
they are. It counts as a write.

## The game's messages

### game.messages

The game's chat as its players saw it, oldest first: in a GM turn, every message since the game's latest compaction, up to the reply being written; none anywhere else (a card's action, a test run). It takes no arguments.

```ts
messages(): Promise<readonly GameMessage[]>
```

**Each message** (`GameMessage`):

| Field | Type | What it is |
|---|---|---|
| `id` | `string` | The message's id, which a replay of the turn keeps. Opaque: compare it, never read its form. |
| `turn` | `number` | The message's number in the game, counting up: every message has its own, so a player's message and the GM's reply to it have two. It numbers messages, not exchanges. |
| `role` | `"player" \| "gm"` | Who wrote it: a player, or the Game Master. |
| `character` | `string \| null` | The name of the character a player message was written as; null for the GM. |
| `text` | `string` | What players saw: the GM's story without its hidden notes, links as their words, shown components left out. |
| `createdAt` | `string` | When it was sent (ISO). |
| `truncated?` | `true` | true when text was cut at 2000 characters. |

```js
// A "Previously on…" card from the game's chat.
const said = (await game.messages()).slice(-8);
return { lines: said.map((message) => `${message.character ?? "GM"}: ${message.text}`) };
```

```js
// In an afterNarrationTrigger script: did the player say the password?
const [latest] = (await game.messages())
  .filter((message) => message.role === "player")
  .slice(-1);
if (latest && /moonlit thistle/i.test(latest.text)) {
  await (await game.files("Location").get("vault-door")).update({ isOpen: true });
}
```

- The text is what players saw: the GM's story without its hidden notes,
  its links as their words and the components it showed left out; a
  player's message as they typed it. Long texts are cut and marked
  `truncated`.
- It reads the messages since the game last folded its older play into
  its memory, the same ones the GM reads. Older turns live in the game's
  memory, not as messages.
- `turn` numbers messages, not exchanges: every message has its own
  number, counting up, so a player's message and the GM's reply to it have
  two (10 and 11, say). To pair them, go by their order.
- `id` is opaque: compare ids, never read meaning into their form, which
  differs between messages the game made in different ways.
- It works in the GM's run: everything before the reply being written,
  the player message that started the turn included. A card's action and
  a test run read none.
- It takes no options and hands over all of them, oldest first. Return
  what you picked, not every message: a long game's chat can be more than
  a run may hand back.

## Music

### game.music.list

The world's tracks with the situation and mood, playing at the location, each one given: game.music.list({ situation: "battle", mood: "ominous" }). With a situation or mood, the best match comes first: a track made for the situation, then one whose main mood it is. Otherwise in the soundtrack's order, or the location's own order for a location. A situation or mood not on the list throws SCHEMA_VALIDATION.

```ts
list(filter?: { situation?: MusicSituation; mood?: MusicMood; location?: PlaceFile | MusicLocation | string; }): Promise<readonly MusicTrack[]>
```

**A track** (`MusicTrack`):

| Field | Type | What it is |
|---|---|---|
| `$id` | `string` | This game's copy of the track: every game has its own, so a world's script names a track by its title. |
| `title` | `string` | Its title, as the Music page shows it. |
| `genre` | `string \| null` | Its genre ("orchestral", "folk"), or null when it has none. |
| `situations` | `readonly MusicSituation[]` | What scenes it fits, the one it was made for first. |
| `moods` | `readonly MusicMood[]` | How it feels, up to 3, the main one first. |
| `durationMs` | `number \| null` | How long it runs, in milliseconds, or null when unknown. |
| `locations` | `readonly MusicLocation[]` | The locations whose music it is: it starts there as the party arrives. |

**Each of its locations** (`MusicLocation`):

| Field | Type | What it is |
|---|---|---|
| `$id` | `string` | The location file's id. |
| `$slug` | `string` | Its slug, as game.files() finds it. |
| `$name` | `string` | Its name. |

```js
// A duel starts: the best heroic battle track, else silence.
const [track] = await game.music.list({ situation: "battle", mood: "heroic" });
if (track) {
  await game.music.play(track);
} else {
  await game.music.stop();
}
```

```js
// The tavern's own music, by its location.
const tracks = await game.music.list({ location: "the-gilded-goose" });
```

- Version 2 scripts only. Every filter is optional; `situation` and
  `mood` match any of a track's tags.
- With a situation or mood, the best match comes first: a track made for
  the situation, then one whose main mood it is. Otherwise tracks come in
  the soundtrack's order, or the location's own order.
- `location` takes a location's file, id, slug or name, or one of a
  track's `locations`.

### game.music.get

A track by its title (case and spacing ignored) or $id, or null. A title two tracks share throws AMBIGUOUS_NAME: pass one's $id.

```ts
get(track: string | MusicTrack): Promise<MusicTrack | null>
```

- Finds a track by its title (case and spacing ignored) or its `$id`. Two
  tracks with the same title throw `AMBIGUOUS_NAME`: pass one's `$id`.

### game.music.playing

What plays now, and who chose it.

```ts
playing(): Promise<MusicPlaying>
```

**What plays** (`MusicPlaying`):

| Field | Type | What it is |
|---|---|---|
| `track` | `MusicTrack \| null` |  |
| `by` | `"gm" \| "script" \| "player" \| "soundtrack"` | "gm": the Game Master's pick; "script": a script's play() or stop(); "player": the player's own pick; "soundtrack": the story's own music, before anyone picked. |

- `by` is `"gm"`, `"script"`, `"player"` (the player picked their own
  track) or `"soundtrack"` (nothing picked yet). `track` is `null` after a
  stop.

### game.music.play

Plays the track for everyone, looping, in place of the Game Master's pick: the GM keeps it while the scene fits and changes it when the scene changes. It plays once the run's changes land, with them or not at all. The last play() or stop() of a run is the one that lands, at most 5 a run. A track the world doesn't have throws MUSIC_NOT_FOUND. Outside a game (a test run) nothing plays.

```ts
play(track: string | MusicTrack): Promise<MusicTrack>
```

- It plays for everyone, looping, as if the GM had picked it: the GM keeps
  it while the scene fits and changes it when the scene changes. A player
  who picked their own track hears this one instead.
- The music changes once the run's changes save, with them or not at all.
  Only the run's last `play()` or `stop()` counts.
- On a card's button everyone hears it at once, and the GM learns of it on
  its next turn. In a test run nothing plays: the change shows as what the
  run would change.

### game.music.stop

Stops the music: silence until the music is picked again.

```ts
stop(): Promise<void>
```

- Silence until the scene changes or the GM picks music again.

## Rolls, effects and reactions

### game.roll

Rolls dice and shows the roll on the map and in the story, with its dice card, where the script made it: game.roll("1d20+5", { by: "Goblin 1", at: "Riven", reason: "Scimitar attack", against: { value: 14, label: "AC 14" } }).

```ts
roll(dice: string, options?: RollOptions): Promise<RollResult>
```

```js
const hit = await game.roll("1d20+4", {
  by: "Goblin 1", at: "Riven", reason: "Scimitar attack",
  against: { value: 15, label: "AC 15" },
  kind: "attack", delivery: "strike",
});
if (hit.success) {
  // the scimitar lands; hit.natural === 20 for a natural 20
}
```

Use it instead of `Math.random()` for any roll players should see. It
answers with the dice and whether the roll met its number: `success`
(true with no number). Its options, the words for how it looks and where
it shows are in [Rolls and effects](.craft/instructions/scripts--rolls-and-effects.md).

### game.askPlayerToRoll

Asks the player to roll for their own character; answers as roll() does: game.askPlayerToRoll("1d20+5", { by: "Riven", reason: "Longsword attack" }). At a shared table by's player rolls, else playerCharacter()'s. In a game the run stops here until they roll, then starts over with the same input and dice; let WAITING_FOR_PLAYER through a catch. Elsewhere the dice are rolled.

```ts
askPlayerToRoll(dice: string, options?: RollOptions): Promise<RollResult>
```

If the script catches errors, let one with
`error.code === "WAITING_FOR_PLAYER"` through. See
[Rolls and effects](.craft/instructions/scripts--rolls-and-effects.md).

### game.askPartyToRoll

Every player's character rolls at once (dice for all, or per member); stops as askPlayerToRoll() does.

```ts
askPartyToRoll(dice: string | ((member: PartyMember) => string | Promise<string>), options?: Omit<RollOptions, "by">): Promise<readonly PartyRollResult[]>
```

```js
const initiative = await game.askPartyToRoll("1d20", { reason: "Initiative" });
```

Every player's character rolls, and it answers with a roll each, with
`by` and `character`. Let `WAITING_FOR_PLAYER` through as you would for
`askPlayerToRoll`. See
[Asking the whole party to roll](.craft/instructions/scripts--rolls-and-effects.md#asking-the-whole-party-to-roll).

### game.effect

Shows something landing on people with no roll: an auto-hit, a hazard, a spell's effect.

```ts
effect(options: EffectOptions): Promise<void>
```

```js
await game.effect({
  by: "Ash Wyrm", at: ["Riven", "Tarlik"], what: "Fire breath",
  delivery: "spray", element: "fire",
});
```

Works in diceless games too. See
[Rolls and effects](.craft/instructions/scripts--rolls-and-effects.md).

### game.react

Shows someone reacting: a bead over their head.

```ts
react(options: ReactOptions): Promise<void>
```

```js
await game.react({ by: "Tarlik", as: "fear" });
```

See [Rolls and effects](.craft/instructions/scripts--rolls-and-effects.md).

## Other scripts and logs

### scripts

The world's other scripts, by name: const loot = await scripts.rollLoot({ tier: 2 }).

### console.log

console output shows in test runs; the Game Master never sees it.

Output shows in test runs, never to the GM or players.

## Errors a game call throws

### FILE_TYPE_NOT_FOUND

game.files() named a file type the world doesn't have.

### AMBIGUOUS_NAME

get() was given a name two or more files share; the error lists their paths, so pass an id.

### SCHEMA_VALIDATION

A create, update, current-state change, roll, effect or reaction doesn't fit: an unknown field, a value of the wrong kind, a look word not on the list, dice it can't read.

The error's message says what didn't fit, and `error.field` names the field.

### READ_ONLY_FIELD

A change tried to set a computed field or a `$` field, which nothing can set.

### READ_ONLY_FILE

A create or update named a markdown file type: scripts read those files but never create or change them.

### REFERENCE_NOT_FOUND

A reference field was given something that matches no file of the types it points to.

### MUSIC_NOT_FOUND

game.music.play() was given a track the world doesn't have; the run's misses list the closest titles.

### CONFLICT

Someone else saved a file this run changed while it ran, so nothing the run changed was saved.

Rare. Running the script again usually works.

### LIMIT_EXCEEDED

The run went past one of its limits (lookups, writes, current-state changes, moments, the server's time).

### NOT_AVAILABLE

This run has no game to call: it can't read or change files.

### NOT_IN_CURRENT_STATE

A current-state change, roll, effect or reaction named someone who isn't in the current state; the error lists who is.

### MOVE_BLOCKED

A current-state change moved someone where the map won't let them go: walls or solid ground with no way through, or no open square beside the one they went to. The message is the map's reason; nothing of the change was held.

A current-state change moved someone where the map won't let them go. The
message is the map's reason (which squares are taken, what is in the
way); `error.field` names the move. Nothing of the change was held, so
the script can offer something else.

### WAITING_FOR_PLAYER

askPlayerToRoll() or askPartyToRoll() stopped the run to wait on the players' rolls: the run goes on, from the start, once they roll. Let it through.

### SERVER_ERROR

The server failed answering the call; nothing about the script caused it.

The message is general on purpose. Try again; if it keeps happening, it isn't
the script.
