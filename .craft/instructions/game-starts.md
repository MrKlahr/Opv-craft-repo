# Game starts

A game start is a saved opening for your world. When someone starts a game,
they pick a game start in the lobby, then one of its characters or make
their own, and play begins from
it: in a chosen place, with the people you put there, and with the first
lines you wrote or a first turn the GM writes from your prompt. A world can
have as many as you like: a tutorial, a start in the middle of a fight, a
slow session zero.

A game start has two parts:

- **The lobby card.** Its name, image and description, which players see
  when they choose. These are the file's only content.
- **The setup.** Where play begins, the characters on offer, the opening
  scene (who is there and where each stands), the opening and the opening
  notes. It is kept with the file, beside its content, and is changed on
  its own.

## How it is used

- **In the lobby.** Players see the world's game starts by their order,
  then by name. Picking one shows its characters, and only those, beside
  the choice to make a character of their own. A game start with no setup
  saved yet is not shown at all. A world with no game starts (or none with
  a setup) offers every character in the world instead, and opens with no
  starting place.
- **When the first character is picked.** The game is pinned to the
  version of the game start picked then, and opens on its starting
  location. Later edits to the game start don't reach a game already
  started. Players who join afterwards don't restart it.
- **The opening.** A scripted opening is saved as the game's first turn
  the moment the character is picked, so the player reads it at once. A
  dynamic opening is sent to the GM as a hidden prompt, and the player
  waits while it writes the first turn. A character with an opening of
  their own gets theirs; everyone else, including a character the player
  makes themselves, gets the main one.
- **The current state, before a word is written.** The play screen
  shows the opening current state as soon as the player enters: the
  starting place's map with everyone the game start puts in the scene,
  standing where it puts them, and the player's character on the
  player's spot. Hidden people and the opening notes stay off the
  player's screen.
- **The game opens on a saved copy.** The opening current state is built
  once, when the player enters or when the GM's first turn starts,
  whichever comes first, and saved with the game. The play screen and
  the GM both start from that copy, so they agree, and a later change to
  the game start or to the place's map doesn't move anyone in a game
  already open.
- **The GM's first reply.** The GM reads the opening notes beside the
  current state on its first reply, as research already done, and only
  looks up what they leave out. The notes stay in its context until the
  game's memory is first compacted.
- **Which version a game sees.** A game reads its game starts from the
  version of the world it was started from (or from the world itself when
  the world had no version yet). Players see your changes in games
  started after you publish a new version (see
  [Publishing](.craft/instructions/publishing.md)).

## Changing a game start

Make the places and characters first: a game start links to real files.
Then make the game start file and write its setup. To see the setup as it
is saved, run `craft meta get "<game start path>"`. When it is right, save it with `craft meta set-game-start <path> --file <json>`, which replaces the whole saved setup.

The setup is not in the working tree. Links name files by path, slug or
name. Push the game start file and every
file it links to first: `craft meta` writes to the server directly and
can't find a file that was never pushed. Copy the printed `gameStart` into
a JSON file, edit it and send it all back: a key you leave out returns to
its default (a missing opening becomes a placeholder "Welcome to the game"
line). `craft meta get` reads the server each time, so it shows edits made
in the app; read it again before you save over them.

Write every file as a link, never a reference id. Speakers are `"gm"` or
a character link. Leave out beat ids and the
opening's plain-text `message`: both are filled in on save. Every link must resolve, or nothing is
saved and the error lists each bad one. Set `"cast": "own"` whenever you
write who is in the scene, and keep what the editor saved: a `position`
(the author placed them on the map), each extra's `id`, a `token` and a
`size`.

Written out in full, the way Orbit and the craft CLI read and write it,
the setup looks like this:

```json
{
  "startingLocation": "Places/Last Chime.location.json",
  "startingCharacters": ["Heroes/Mira.character.json", "Heroes/Brann.character.json"],
  "opening": {
    "kind": "static",
    "beats": [
      { "speaker": "gm", "text": "The last bell cracked at dusk. Rain hammers the shutters." },
      { "speaker": "Heroes/Mira.character.json", "expression": "wary", "text": "Told you the bell would crack." }
    ]
  },
  "characterOpenings": [
    {
      "character": "Heroes/Brann.character.json",
      "opening": { "kind": "static", "beats": [{ "speaker": "gm", "text": "You are last to the chapel, boots soaked through." }] }
    }
  ],
  "currentState": {
    "cast": "own",
    "player": { "area": "Nave" },
    "people": [
      { "character": "People/Sister Vey.character.json", "side": "ally", "area": "Nave" },
      {
        "character": "People/The Bellwright.character.json",
        "side": "enemy",
        "hidden": { "how": "sensed", "as": "footsteps in the bell tower" },
        "note": "Stays in the tower until someone climbs the stair"
      }
    ],
    "extras": [
      { "name": "Bell-ringer's dog", "what": "old grey wolfhound", "is": "creature", "area": "Vestry" }
    ],
    "purpose": "Learn why the bell cracked and who rang it last.",
    "objectives": ["Find out who rang the last bell"],
    "trackers": [{ "key": "time", "on": true, "fields": [{ "kind": "text", "text": "Dusk, the night the bell cracked" }] }]
  },
  "gmNotes": "Sister Vey keeps the chapel and rang the bell at dusk; she hides that she heard someone on the tower stair. The Bellwright cracked the bell to wake the Hush and flees over the roofs if cornered. The chapel: nave, vestry with the bell-rope, a stair to the tower.",
  "displayOrder": 0
}
```

## The opening

There are two kinds:

- **Scripted** (`static`). Your lines, exactly as written, the instant the
  player picks a character. Each line is a beat: GM narration, or a line
  of dialogue from a character with their portrait. A beat can carry an
  expression, a one-word cue (wary, angry) that shows the speaker's
  matching portrait for that line; see
  [expressions](.craft/instructions/images--expressions.md).
- **Dynamic.** A prompt the GM writes the first turn from: "open with a
  tense scene, one sensory detail and a question to the selected
  character". It is fresh every game, but the player waits for it.

Scripted openings are the better default: they are instant, and you
decide exactly what happens. A character can have a scripted opening of
their own, played in place of the main one when the player picks them.
Write it when the character arrives differently ("you are last to the
chapel").

## The opening current state

The current state is what the GM and the play screen both read: who
is in the scene, where they stand, what the scene is for, and the world's
trackers. The opening current state is the one the game opens on, and
the game start holds all of it. When a game begins, the player sees it
exactly as you set it and the GM starts from it: nobody is added or
moved. The only thing the game fills in is the player's character, who
stands on the player's spot, whoever the player picks.

- **Who is there.** Everyone the scene opens with besides the player's
  character. People are characters with a file. Extras are people and
  things with no file of their own: two bandits in the yard, a guard
  dog, a crate. An extra can be a copy of a file, such as a monster's
  stat block, so four wolves are four extras of one file. Anyone who
  speaks a line of a scripted opening has to be in the scene too: they
  aren't added for you.
- **Where each one stands.** An exact spot on the starting location's
  map, or the name of one of its areas, where they are placed once as
  the game starts. With neither, they stand by the player. The player's
  spot is set the same way.
- **How each one starts.** On a side (ally, neutral, enemy), hidden from
  the party (unseen, sensed or disguised) or seen, and with a note only
  the GM reads. On a map with a grid, also how many squares across their
  token covers (`size`: ¼, ½, 1, 2, 3 or 4; a Large creature is 2). Left
  out, they keep their token's size on the place's map, else the size
  their file gives.
- **What the scene is for.** Its purpose, and where it could go next.
- **Objectives.** What the party works toward from the first turn, as they
  know it. The GM adds more as the story gives them and marks each one
  done or failed.
- **Trackers.** How the world's [trackers](.craft/instructions/trackers.md) start in this
  game: one on from the start, one the world starts every game with left
  off, or one starting at other values (Supplies at 2 after a shipwreck, a
  Heat clock a third full). The time is a tracker too: write the time the
  game opens at in the world's own words, or leave it for the GM to say.
  A tracker that otherwise starts later, such as a fight's turn order,
  can be turned on to open the game mid-fight.
  A tracker lives in two places: its template and rules in the GM
  Instructions, its opening values here. Tell the creator both.
  A tracker you leave out starts the way the world says.

Two kinds of tracker can't be set here: one kept for each person starts
with that person, and the objectives have their own list. A tracker that
is in every game from the first turn, the time among them, can be given
values but never turned off.

When you choose a starting location, the people with a
[token](.craft/instructions/maps--tokens.md) on its map are brought into the scene where
their tokens stand. From then on the scene is the game start's own:
moving a token on the place's map later doesn't change it.

A game start saved before game starts held their own scene still works
the old way until it is next saved in the app's editor: the characters
with a token on the starting location's map, and the characters who
speak in its scripted opening, join the scene as the game starts, and
its people list only adds others or sets how they start. Saving it in
the editor turns it into a scene of its own, with everyone where the
editor showed them.

## The opening notes

Before its first reply, the GM usually looks up the people and the place
the story opens on, and the player waits while it does. The opening notes
give it those answers up front, so it can start narrating straight away.

Give the GM everything the opening needs. The more the notes cover, the
fewer lookups it makes and the sooner the game starts. Good notes cover:

- who the people at the start are, what they want and how they talk;
- what the place holds: its rooms, what is for sale and at what price;
- what is going on that the party doesn't know yet.

A game start fixes a moment: check the playable characters' notes and the
world's files for events after it, and fix them or say so rather than
writing around them.

Write facts, not direction. The player never sees them. Take travel
times, prices and numbers from the files, read again now, not from
memory, and give each character on offer an opening that fits their
file. The notes hold what is true at this start, not the world's rules:
the GM instructions reach every turn.

## Doing it well

- **Pickable characters are only the ones players play.** When players
  make their own (a new student), leave the start's characters empty: the
  lobby always offers making one, of any character type: a world whose
  other people (village folk, teachers) are characters too lets players
  pick those types as well. People in the opening scene who aren't
  player picks go only in the scene's people.
- **Don't speak for the player.** The opening gives no lines, actions or
  third-person mentions to characters players can pick; when a start
  centres on one of them, use that character's own opening.
- **Script the opening.** A scripted opening starts the game the instant
  the character is picked. Keep a dynamic one for when freshness matters
  more than speed: have the GM weave a rumor, a clue and a stranger from
  your world into the first scene, give each character an entrance, or
  open on a roll so the player sees your rules at work.
- **Write in the world's voice.** The opening is the first thing a player
  reads. "Welcome to the game" is the mark of an unfinished start.
- **Start in the scene.** Put everyone the opening talks about in the
  opening current state, with a file or as an extra, and stand each one
  where the story has them, so the map, the GM and your lines agree from
  the first page.
- **Fill the opening notes.** Every fact the first reply needs that they
  hold is a lookup the player doesn't wait for.
- **Give each start a purpose and a first objective.** The GM steers by
  them from the first turn.
- **Finish at least one start.** A world is ready to play when one game
  start has a starting location, characters on offer and an opening, all
  linking to real files.
- **Offer finished characters.** The characters on offer should be
  complete records, not stubs: the player reads their card before
  choosing.
- **Put rules elsewhere.** A rule for every game belongs in the
  [GM instructions](.craft/instructions/gm-instructions.md); background the GM can look up
  belongs in ordinary files. A game start holds only what is true at this
  start.

## Mistakes

- **The opening in the description.** The description is the lobby card.
  An opening written there shows in the lobby and never plays.
- **A game start file with no setup.** It is not shown in the lobby until
  a setup is saved.
- **A link to the wrong kind of file.** A starting location must be a
  location and each character a file of a type with the character
  designation (any such type, not only one named Character); anything else is
  dropped from the lobby.
- **No starting location.** The game opens in no place, with no map. The app's editor won't save a game start without a name and a
  starting location, but a setup written as JSON can leave it out.
- **Expecting an edit to reach a running game.** A game keeps the version
  of the game start it began from. New games see your change once you publish
  a new version.
- **A token added to the map later, expected in the scene.** Once a game
  start holds its own scene, a token you add to the place's map isn't in
  it. Add the person to the scene as well.
- **A speaker who isn't in the scene.** Someone who speaks a line of the
  scripted opening isn't added for you.
- **The same person or tracker twice.** Each character can be in the
  opening current state once, each tracker set once, and each character
  given one opening of their own; a save that repeats one is refused.

- **Saving the file's content and calling the setup done.** The content
  is only the lobby card; the setup is saved on its own.
- **A reference id where a link goes.** Write links. Leave out beat ids
  and the opening's plain-text `message`: both are filled in on save.

## Reference

Every field of a game start's setup, with its type and limits. Links name
files by path, slug or name.

## Game start fields

### startingLocation

Where play begins: a link to a location file. The game opens on its map, if it has one.

**Type:** `link to a location file | null`

### startingCharacters

The characters a player can pick in the lobby for this start, as links to character files, in the order shown. Empty: players make their own, from every character type the world has.

**Type:** `(link to a character file)[]`. **Default:** `[]`

### opening

How the first turn opens: scripted lines (static) or a prompt the GM writes from (dynamic). It plays for every character without an opening of their own. The beats' text together is at most 10,000 characters.

| Field | Type | Required | Limits | What it is |
|---|---|---|---|---|
| `kind` | `"static"` | yes |  | A scripted opening: your lines, played the moment the player picks a character. |
| `beats` | `beat[]` |  | at most 50 | The scripted lines, in order. Each is one beat. |
| `beats[].speaker` | `"gm" \| link to a character file` | yes |  | Who says the line: "gm" for narration, or a link to a character file for a line of dialogue with that character's portrait. |
| `beats[].text` | `string` | yes | not empty, at most 10,000 characters | The line, exactly as the player reads it. |
| `beats[].expression` | `string` |  | at most 80 characters | A one-word delivery cue from the speaker's expression states (wary, angry). It shows the matching portrait for this line; a cue with no matching portrait shows the usual one. |
| `kind` | `"dynamic"` | yes |  | An opening the GM writes from your prompt when the game begins. |
| `prompt` | `string` | yes | not empty, at most 10,000 characters | What the GM's first turn should do. |

```json
{ "kind": "dynamic", "prompt": "Open on the party arriving at Last Chime at dusk. One sensory detail, then ask the selected character what they do." }
```

See also: `characterOpenings`, [expressions](.craft/instructions/images--expressions.md).

### characterOpenings

Openings for particular characters, played in place of `opening` when the player picks that character.

**Type:** `character opening[]`. **Limits:** at most 100. **Default:** `[]`

| Field | Type | Required | Limits | What it is |
|---|---|---|---|---|
| `character` | `link to a character file` | yes |  | The character this opening is for, as a link to their file. |
| `opening` | `opening` | yes |  | The opening that plays when the player picks that character, in the same shape as `opening`. |

Write overrides as scripted openings: the editor shows only scripted ones.

```json
[{ "character": "Heroes/Brann.character.json", "opening": { "kind": "static", "beats": [{ "speaker": "gm", "text": "You are last to the chapel." }] } }]
```

### currentState

The opening current state: who is in the scene and how, what it is for, the first objectives and how the trackers start. The GM opens on it.

| Field | Type | Required | Limits | Default | What it is |
|---|---|---|---|---|---|
| `cast` | `"map" \| "own"` |  |  | `"map"` | Who the game opens with. "own": exactly the people and extras listed here and the player's character, and nobody else. "map": a start saved before game starts held their own cast; the characters with a token on the starting location's map and the speakers of its scripted opening are added as the game starts. |
| `people` | `person[]` |  | at most 30 | `[]` | People with a file who are in the scene as the game opens. While cast is "map", the characters with a token on the starting location's map are there too, and naming one here sets how they start. |
| `extras` | `extra[]` |  | at most 30 | `[]` | People and things in the scene with no file of their own: two bandits, a dog, a crate. |
| `player` | `{ position?, area? }` |  |  |  | Where the player's character stands as the game opens, whoever the player picks. |
| `purpose` | `string` |  | at most 300 characters | `""` | What the opening scene is for and where it could go next. The GM keeps it in the current state as play moves on. |
| `objectives` | `string[]` |  | at most 16, each at most 160 characters | `[]` | What the party works toward from the first turn, as they know it. They start in the world's Objectives list, each one open. |
| `trackers` | `tracker[]` |  | at most 30 | `[]` | How the world's trackers start in this game, one entry per tracker key. A tracker left out starts the way the world says. |

### gmNotes

The opening notes: facts the GM reads on its first reply instead of looking them up, so the story starts sooner. The player never sees them.

**Type:** `string`. **Limits:** at most 40,000 characters. **Default:** `""`

### openingInstructions

Deprecated (GM Harness V1): a checklist the GM followed on the first turn, saved into the game as a pinned GM instruction file. The GM no longer reads it: use the opening current state and the opening notes.

**Type:** `string`. **Limits:** at most 10,000 characters. **Default:** `""`

### displayOrder

Where this start sits among the world's game starts in the lobby, lowest first. Starts with the same number go by name.

**Type:** `integer`. **Default:** `0`

## Opening current state fields

### cast

Who the game opens with. "own": exactly the people and extras listed here and the player's character, and nobody else. "map": a start saved before game starts held their own cast; the characters with a token on the starting location's map and the speakers of its scripted opening are added as the game starts.

**Type:** `"map" | "own"`. **Default:** `"map"`

### people

People with a file who are in the scene as the game opens. While cast is "map", the characters with a token on the starting location's map are there too, and naming one here sets how they start.

**Type:** `person[]`. **Limits:** at most 30. **Default:** `[]`

| Field | Type | Required | Limits | What it is |
|---|---|---|---|---|
| `character` | `link to a character file` | yes |  | The person, as a link to their character file. |
| `position` | `{ x, y }` |  |  | Their exact spot on the starting location's map, 0 to 1 across and down as its tokens are placed: the game opens with them there. |
| `area` | `string` |  | at most 60 characters | Where they stand when they have no position: the name of an area on the starting location's map, where they are placed once as the game starts. With neither, they stand by the player. |
| `side` | `"ally" \| "enemy" \| "neutral"` |  |  | Whose side they are on as the game opens. |
| `hidden` | `{ how, as? }` |  |  | Kept from the party as the game opens. Left out, they are seen. |
| `note` | `string` |  | at most 160 characters | A note only the GM reads, never shown to the player ("asleep; wakes at a loud noise"). |
| `token` | `string` |  | at most 80 characters | The token on the starting location's map they were brought in from, set by the editor. Keep it when you save: it stops a second copy appearing when the party comes back to the place. |
| `size` | `number` |  |  | How many squares across their token covers on a gridded map: one of 0.25, 0.5, 1, 2, 3, 4 (a Large creature is 2). Left out, they keep their token's size on the starting location's map, else their file's size. |
| `hidden.how` | `"unseen" \| "sensed" \| "disguised"` | yes |  | How they are hidden: unseen, only sensed, or disguised as someone else. |
| `hidden.as` | `string` |  | at most 160 characters | What the party senses (footsteps in the tower), or who a disguised person seems to be. |

A person can be named once. A bare link in place of the object
(`"People/Sister Vey.character.json"`) adds them with nothing else set.
The character the player picks always stands on the player's spot, even
when they are also listed here.

### extras

People and things in the scene with no file of their own: two bandits, a dog, a crate.

**Type:** `extra[]`. **Limits:** at most 30. **Default:** `[]`

| Field | Type | Required | Limits | What it is |
|---|---|---|---|---|
| `name` | `string` | yes | not empty, at most 80 characters | What the scene calls it: "Bandit", "Guard dog", "Crate". |
| `what` | `string` |  | at most 160 characters | A few words of what it is ("wiry man in a dark jacket"). |
| `is` | `"person" \| "creature" \| "thing"` |  |  | Whether it is a person, a creature or a thing. |
| `of` | `link to a character file` |  |  | The file it is a copy of, such as a monster's stat block. One file can be copied many times: one extra per copy. |
| `position` | `{ x, y }` |  |  | Their exact spot on the starting location's map, 0 to 1 across and down as its tokens are placed: the game opens with them there. |
| `area` | `string` |  | at most 60 characters | Where they stand when they have no position: the name of an area on the starting location's map, where they are placed once as the game starts. With neither, they stand by the player. |
| `side` | `"ally" \| "enemy" \| "neutral"` |  |  | Whose side they are on as the game opens. |
| `hidden` | `{ how, as? }` |  |  | Kept from the party as the game opens. Left out, they are seen. |
| `note` | `string` |  | at most 160 characters | A note only the GM reads, never shown to the player ("asleep; wakes at a loud noise"). |
| `token` | `string` |  | at most 80 characters | The token on the starting location's map they were brought in from, set by the editor. Keep it when you save: it stops a second copy appearing when the party comes back to the place. |
| `size` | `number` |  |  | How many squares across their token covers on a gridded map: one of 0.25, 0.5, 1, 2, 3, 4 (a Large creature is 2). Left out, they keep their token's size on the starting location's map, else their file's size. |
| `hidden.how` | `"unseen" \| "sensed" \| "disguised"` | yes |  | How they are hidden: unseen, only sensed, or disguised as someone else. |
| `hidden.as` | `string` |  | at most 160 characters | What the party senses (footsteps in the tower), or who a disguised person seems to be. |

Each extra is one person or thing: list four wolves as four extras, each
`of` the same stat block. Leave `id` out of a new extra and one is made
on save; keep each saved extra's `id`.

```json
[
  { "name": "Bandit", "what": "wiry man in a dark jacket", "is": "person", "side": "enemy", "area": "Yard" },
  { "name": "Wolf", "is": "creature", "of": "Bestiary/Wolf.monster.json", "side": "enemy", "area": "Treeline" }
]
```

### player

Where the player's character stands as the game opens, whoever the player picks.

| Field | Type | Required | Limits | What it is |
|---|---|---|---|---|
| `position` | `{ x, y }` |  |  | The player's spot on the starting location's map, 0 to 1 across and down. |
| `area` | `string` |  | at most 60 characters | Where the player stands when there is no position: the name of an area on the starting location's map. |

Leave it out and the game picks a spot for the player's character as
the game starts. The editor saves the spot you drag the Player token to.

### purpose

What the opening scene is for and where it could go next. The GM keeps it in the current state as play moves on.

**Type:** `string`. **Limits:** at most 300 characters. **Default:** `""`

### objectives

What the party works toward from the first turn, as they know it. They start in the world's Objectives list, each one open.

**Type:** `string[]`. **Limits:** at most 16, each at most 160 characters. **Default:** `[]`

### trackers

How the world's trackers start in this game, one entry per tracker key. A tracker left out starts the way the world says.

**Type:** `tracker[]`. **Limits:** at most 30. **Default:** `[]`

| Field | Type | Required | Limits | What it is |
|---|---|---|---|---|
| `key` | `string` | yes | not empty, at most 60 characters | The tracker's key, as the world's tracker definition gives it. The time is "time". |
| `on` | `boolean` | yes |  | true puts the tracker in the current state from the first turn. false keeps one the world starts every game with out of this one. |
| `fields` | `tracker field[]` |  | at most 8 | The values it starts with, in the order and kinds of the definition's fields. Left out, it starts with the definition's own. |

`fields` follow the definition's own fields by place and kind, so a
tracker changed later keeps the values that still fit. A tracker the GM
otherwise starts when something happens (a fight's turn order) can be
turned on to open mid-fight. Per-person trackers and the Objectives list
can't be set here, and one that is always in the current state can't be
turned off.

```json
[
  { "key": "time", "on": true, "fields": [{ "kind": "text", "text": "Dusk" }] },
  { "key": "supplies", "on": true, "fields": [{ "kind": "count", "value": 2 }] },
  { "key": "heat", "on": false }
]
```

See also: [trackers](.craft/instructions/trackers.md).
