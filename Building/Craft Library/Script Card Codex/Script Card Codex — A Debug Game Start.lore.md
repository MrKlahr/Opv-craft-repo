---
name: Script Card Codex — A Debug Game Start
description: When and how to offer the creator a "debug" game start - a
  bare-bones start that opens on a numbered menu (1 shop, 2 fight, 3 rest…) and
  has the GM run the chosen script card at once, with almost no story, so card
  interactions can be tested in a real game (map moments, startsTurn,
  waitsForPlayer, real saves). Covers what to ask, the files it needs, the full
  setup JSON to save with craft meta set-game-start, GM notes that keep the GM
  brief, two worked examples from played worlds, and cleanup.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-49df30e46d62
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — A Debug Game Start

The Test tab covers most of a card (**Script Card Codex — Testing a
Card**). Some things only happen **in a game**: rolls and effects on the
map, the GM choosing to run the script, `startsTurn`, `waitsForPlayer`,
presses that really save. Playing up to the right moment in a story every
time is slow.

A **debug game start** fixes that: a game start that opens on a numbered
menu, in the right place with the right people, whose GM notes tell the GM
to skip the story and run the picked script straight away.

## 1. When to offer one

Offer it, in one line, **the first time** a card needs testing in a game,
or when the creator says testing is slow:

> Want me to add a **debug game start**? It opens on a short menu (1. Shop,
> 2. Fight, 3. …), and the GM runs that card right away with no story, so
> you can test it in a real game in a few seconds. It sits last in your
> list of game starts, and we can delete it before players see the world.

Offer it especially when the card:

- plays moments on the map (`game.roll`, `game.effect`, `game.react`);
- has `startsTurn: true` or `waitsForPlayer: true`;
- is run by the GM from a trigger the creator wants to see fire;
- is one step of a loop (a fight round, a shop then a rest) worth repeating.

Don't build one unasked. If the world already has one, add the new card to
its menu instead of making a second.

## 2. What to ask first

Only what you can't read from the workspace:

1. **Which cards** go on the menu. Default: the ones you're working on.
   Keep it to 2–4 options.
2. **Who to play as.** Default: a character the world already has, with
   enough gold, items and HP to use every option.
3. **Where.** Default: the place the cards belong to (the shop's town,
   the workshop).

## 3. What it's made of

| Part | What to put in it |
| --- | --- |
| **The file** | `Game Starts/Debug — <Place>.game-start.json`: `name` and a one-line `description` that starts "For testing only." |
| `startingLocation` | The place the menu's scripts expect (the shop's location, the workshop) |
| `startingCharacters` | One character, ready for every option |
| `opening` | `static`, one GM beat: the numbered menu, nothing else |
| `currentState` | `"cast": "own"`; the player's `area`; every extra or person a script needs to find (the foe to fight, the merchant); a `purpose` that says "Debug start"; trackers a script reads (time, a clock) |
| `gmNotes` | The rules for the GM: **no story**, which script each number runs and with what input, any setup to skip, show the menu again after |
| `openingInstructions` | Empty: the opening is scripted |
| `displayOrder` | Last in the list (a high number), so players don't start on it by mistake |

The GM notes do the work. Write them as orders, one line per option:

- open with **"DEBUG START, not a story."** and "keep replies to a line or
  two";
- say what to ignore that would otherwise get in the way (a character's
  file says they're elsewhere, a lodging charge, a law that fines brawling);
- for each number: **the script's exact name and its input**, and "as the
  last thing in the reply" for a card with `waitsForPlayer`;
- for a fight: who the foe is, how the fight starts (start the Combat
  tracker, run the round script), and how it ends;
- close with "after any of these finishes, offer the choices again in one
  line".

## 4. The setup JSON

Push the game start file and anything it links to **first**, then write
the setup to `.test-scenes/debug-start.json` (or any dot folder) and save
it with:

```
craft meta set-game-start "Game Starts/Debug — <Place>.game-start.json" --file .test-scenes/debug-start.json
```

`set-game-start` **replaces the whole setup**: a key you leave out goes
back to its default. Read the live one first with `craft meta get` when the
start already exists. Links are paths (or slugs or names), never
reference ids; every link must resolve or nothing saves.

Template, filled in for a shop, a fight and a rest:

```json
{
  "startingLocation": "Locations/<Town>.location.json",
  "startingCharacters": ["Characters/<Tester>.character.json"],
  "opening": {
    "kind": "static",
    "beats": [
      { "speaker": "gm", "text": "Debug start.\n\n1. **Shop** at <Shop>\n2. **Fight** the <Foe>\n3. **Long rest**" }
    ]
  },
  "characterOpenings": [],
  "currentState": {
    "cast": "own",
    "player": { "area": "<Area>" },
    "people": [],
    "extras": [
      { "name": "<Foe>", "is": "creature", "of": "Creatures/<Foe>.creature.json", "side": "enemy", "area": "<Area>", "note": "Debug target. Fights only when the player picks 2." }
    ],
    "purpose": "Debug start: test the shop, a fight or a rest straight away.",
    "objectives": [],
    "trackers": []
  },
  "gmNotes": "DEBUG START, not a story. The player is testing scripts and cards; keep narration to a line or two and get straight to the script. The player answers with 1, 2 or 3 (or the words).\n1 or shop: run <shopScript> with shop \"<Shop>\" as the last thing in the reply.\n2 or fight: the <Foe> is the foe. Start the Combat tracker, then run <roundScript> as the last thing in the reply. When the foe is down, end the tracker and say so in one line.\n3 or rest: run <restScript> for the player. Skip any lodging cost.\nAfter any of these finishes, offer the three choices again in one line.",
  "openingInstructions": "",
  "displayOrder": 99
}
```

Check the names against the world before saving: script names as their
files name them, the foe's stat block path, the place's areas. Then
`craft meta get` it back to confirm.

On GM Harness 2 (`settings.gmEngine: "v2"`), the world's
`settings.gameOptions` still applies in a debug game. If a procedure there
(a fight's opening, travel) would fire first and slow things down, say in
the GM notes to skip it for this start.

## 5. Two from played worlds

**Alchemia Exsilium, "Debug Bench"**: one alchemist at home in his tower.
Menu: *1. Craft: open the bench. 2. Gather: go upstream. 3. Fight the
toad.* The scene has one extra, a Shadecap Toad in the courtyard, noted
"Debug target. Fights only when the player picks option 3", and a time
tracker. The GM notes say to ignore that his file puts him abroad; that no
apprentices are present; option 1 runs `openBench` with the maker's name
and no recipe as the last thing in the reply; option 2 runs `advanceTime`,
moves the place, then runs `openGathering`; option 3 starts the Combat
tracker and runs `yourMove` with `newRound: true`, and `spoils` once the
toad is down; then offer the three choices again.

**Skybride, "Debug — Delia"**: four ready characters in one town. Menu:
*1. Begin combat (one Delian Cutpurse, or choose two). 2. Shop. 3. Long
Rest.* The GM notes: replies mechanical and brief, no story, travel or
hooks; the chosen character is the only party member; combat uses the
world's normal combat procedure with the Cutpurse stat block (two separate
copies if asked) and **no law or faction consequences**; Shop opens the
normal Shop card at The Wandering Forge with its real stock and the
player's purse; Long Rest runs the normal procedure at the Gilded Griffin
and **skips the room booking and its charge**.

What both get right: one place, everything the scripts need already
there, a menu of three, GM notes that name each script, and the story's
usual frictions switched off.

## 6. Telling the creator how to use it

> 1. I've added **Debug — <Place>**. Publish the world (a private release
>    is enough) so new games get it and the latest scripts.
> 2. Start a new game from it as **<Tester>**.
> 3. Answer **1**, **2** or **3**. The GM should run that card right away.
> 4. After a script change: publish again, then in the game press **Get
>    updates**, and pick the number again. No need for a new game.
> 5. If the GM tells a story instead of running the card, copy its reply's
>    request id to me (**Copy request ID**) and I'll see why.

## 7. Before players see the world

A debug start is a tool, not content. When testing is done:

- **Delete it** (`craft push` after removing the file, or delete it in the
  app; a platform import never deletes), **or**
- keep it, last in the list, its description starting "For testing only",
  if the creator expects to keep testing after release.

Ask which they want. Never publish publicly with a debug start the
creator didn't choose to keep.
