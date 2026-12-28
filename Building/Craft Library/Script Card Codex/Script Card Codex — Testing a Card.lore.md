---
name: Script Card Codex — Testing a Card
description: How to tell the creator to test a script card, step by step - the
  script editor's Test tab (input, Test as, Scene), which presses are dry runs,
  phone width, and what only a game can show. When a card needs test parameters
  (input fields, a character to test as, people or a place in the scene, test
  values on a sheet), how to say exactly what to fill in, and copy-and-paste
  scene JSON templates for the common cards (shop, loot, attack, party,
  crafting). Also what you can test yourself with craft scripts test. Read every
  time you hand the creator a new or changed card.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-a19f7f1a484c
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Testing a Card

You can't see a card. The creator can. So every card you hand over ends with
**test instructions the creator can follow without guessing**: where to
click, what to type or paste, what they should see, and what to tell you if
they don't.

Craft's own docs on this are **Testing scripts** (`scripts--testing.md`);
this guide turns them into what you say.

## 1. Test it yourself first

Before you hand anything over, run what you can. The full check, with its
pass line and the fallback trap, is **Script Card Codex — Checking a Card
Before You Hand It Over**. In short:

1. **`craft check`**: unknown components, bad prop values, a card's
   written-out parts near a limit. Fix every ✗.
2. **`craft push`** the script once if it's new (`craft scripts test` runs
   the source on disk, but the script must exist on the server).
3. **`craft scripts test "<path>" --input '<json>' --as "<character>" --scene <scene.json>`**:
   the result, what it would change, logs, and the card's size
   ("Card: drawn, 13.7 of 32 KB, 70 of 200 elements"). Test the **largest**
   case.
4. **Each Button**: add `--press <action> --params '<json>'`. It lists every
   change the press would make and saves nothing.
5. **Each edge case**: empty bag, too little gold, already taken, a name
   that isn't there. Reach it through the input, `--as`, or test values in
   the scene, **never by editing the world's files**.

Keep scenes you write in `.test-scenes/` at the workspace root (a dot
folder is never pushed), named after the script: `.test-scenes/Codex Shop.json`.

Then tell the creator what you ran and what came back, in one or two lines,
before the steps below. A card that passed `craft scripts test` can still
look wrong: only the creator's eyes settle that.

## 2. What to tell the creator: the Test tab

Write these steps out in your reply, filled in for **this** card. Don't
just say "test it in the editor".

> **To try it:**
> 1. Open the script **`<Script Name>`** in your world and choose the **Test** tab.
> 2. **Input:** set `<field>` to `<value>` (and `<field>` to `<value>`).
>    *(or: "leave the input as it is")*
> 3. **Test as:** pick **`<character>`**. *(Whoever you pick is "the
>    player": their gold and bag are the ones the card uses.)*
> 4. **Scene:** *(only if the card needs one; see section 3)* press **Scene**,
>    switch to **JSON**, and paste this: ```…```
> 5. Run the test. You should see: `<what the card looks like, top to bottom>`.
> 6. Press **`<Button>`**. You should see: `<what changes>`. Presses here
>    are **dry runs**: nothing is saved, so press as often as you like.
> 7. Tell me what you see, or send a screenshot, especially if anything is
>    cut off, misaligned or missing.

Always say:

- **Presses in the Test tab save nothing.** The card behaves as in play, as
  the character picked under Test as, but the world's files don't change.
  The run lists what *would* change.
- **When the card shows nothing, or Craft's plain default card**, the test
  says why under the card (over a limit, a bad value). Ask them to copy that
  line to you.
- **The Test tab is the only place to press a card's buttons outside a
  game.** `craft scripts test --press` checks the action's logic, but not
  how the card looks after it.

### Phone width

For any card with columns, side-by-side panes or a grid, add:

> To see it as a phone does: with the Test tab open press **F12**, then
> **Ctrl+Shift+M**, and type **360** as the width. At that width you should
> see `<what changes: panes stack, the grid goes to 3 across…>`.

(**Script Card Codex — Narrow Screens**, section 7.)

## 3. When a card needs test parameters

Decide which of these the card needs before you write the steps, and
include **only** those. A card that needs none gets "leave the input as it
is and run it".

| The card… | It needs | Tell the creator |
| --- | --- | --- |
| Has required input fields (an item name, a tier, a mode) | **Input** | The exact value for each field, spelled as the world spells it |
| Uses `game.playerCharacter()` (gold, bag, HP) | **Test as** | Which character, and why ("Test as Mira: she has 40 gp, enough for one sword") |
| Reads who is there (`game.currentState.get()`, party, enemies), or rolls `by` / `at` anyone but the player | **Scene → people** | The JSON below; without it the scene holds only the player, and naming anyone else throws `NOT_IN_CURRENT_STATE` |
| Reads the place (`game.currentLocation()`, a merchant at a shop) | **Scene → place** | The JSON below, with the place's name |
| Reads trackers (turn order, a clock) | **Scene → trackers** | The JSON below |
| Measures distance or uses squares | **Scene → grid** | The JSON below, with each person's `square` |
| Needs a sheet in a state it isn't in (low HP, no gold, a full bag) | **Scene → `fields`** on that person | Test values: read instead of the file's own, nothing saved |
| Reads an earlier run's result (a card redrawn after presses) | **Input**, or a scripted sequence of presses | Which buttons to press, in order |

Rules for what you hand over:

- **Give JSON the creator can paste as is.** Real names from the world,
  copied exactly. Check each against `.craft/types/world.d.ts` or the
  files on disk; a name that matches no file (or several) stops the run
  and lists the problem.
- **Files by name.** A person with a file is named by `file`; an extra
  with no file of its own takes `name` and `of` (the kind it is) or
  `what`.
- **The character picked under Test as is always in the scene**, as the
  player. Don't list them in `people` unless you're giving them test
  values; then list them with `fields`.
- **Say what each part is for**, in one line under the JSON ("the HP 4 is
  so the heal has something to fill").
- **One scene per case.** For an edge case, give a second, shorter JSON
  ("Now paste this one: the same, but Mira has 3 gp").
- **The editor remembers.** Their browser keeps each script's scene and
  input, so a second test only needs what changes.

## 4. Scene templates

Copy, replace the `<…>` with the world's own names, and delete what the
card doesn't read. Every part is optional.

**A shop or a merchant at a place** (the card reads the place, the
merchant and the buyer's purse):

```json
{
  "place": { "file": "<Shop location>" },
  "people": [
    { "file": "<Merchant>", "side": "neutral" },
    { "file": "<Player character>", "fields": { "gold": 40 } }
  ]
}
```

**A loot chest or a reward** (usually no scene; only a full bag to test the
"no room" case):

```json
{
  "people": [
    { "file": "<Player character>", "fields": { "inventory": [] } }
  ]
}
```

**An attack or a heal** (someone to hit, and the player hurt so a heal
shows):

```json
{
  "people": [
    { "file": "<Player character>", "side": "ally", "fields": { "hp": 6 } },
    { "name": "<Goblin 1>", "of": "<Goblin stat block>", "side": "enemy", "details": { "HP": 7 } }
  ]
}
```

**A fight with turn order and a map** (initiative, ranges, area attacks):

```json
{
  "grid": { "columns": 10, "rows": 8 },
  "people": [
    { "file": "<Player character>", "side": "ally", "square": "C4" },
    { "name": "<Goblin 1>", "of": "<Goblin stat block>", "side": "enemy", "square": "E4" },
    { "name": "<Goblin 2>", "of": "<Goblin stat block>", "side": "enemy", "square": "F6" }
  ],
  "trackers": [
    { "name": "Combat", "fields": [{ "kind": "order", "entries": [{ "name": "<Player character>", "score": 15 }, { "name": "<Goblin 1>", "score": 11 }, { "name": "<Goblin 2>", "score": 8 }], "current": "<Player character>", "round": 1 }] }
  ]
}
```

**A party card** (several companions, one hurt):

```json
{
  "people": [
    { "file": "<Companion 1>", "side": "ally" },
    { "file": "<Companion 2>", "side": "ally", "fields": { "hp": 3 } }
  ]
}
```

**A crafting bench** (materials in the bag; the bench at a place):

```json
{
  "place": { "file": "<Workshop>" },
  "people": [
    { "file": "<Player character>", "fields": { "inventory": [{ "item": "<Material A>", "quantity": 3 }, { "item": "<Material B>", "quantity": 1 }] } }
  ]
}
```

The field names inside `fields` (`gold`, `hp`, `inventory`, the shape of an
inventory row) are **the world's own**: read them from the character type
in `.craft/file-types/` and write them exactly. The ones above are
placeholders.

## 5. What only a game shows

Tell the creator to test in a game (a **debug game start** is the fast way:
**Script Card Codex — A Debug Game Start**) when the card depends on:

- **Moments on the map**: `game.roll()`, `game.effect()`, `game.react()`.
  A test run lists them as lines; nothing plays.
- **The GM running it**: its `beforeNarrationTrigger`, or an
  `afterNarrationTrigger` at the end of a turn.
- **`startsTurn: true`**: the GM's next turn starting from a press.
- **`waitsForPlayer: true`**: the GM stopping at the card.
- **Real saving**: presses that change the game's files for real.
- **A player rolling their own dice**: the test rolls for them.

And say how a change reaches a game:

> A game keeps the scripts it had when it last synced. After I push,
> **publish** the world (a private release is enough), then in your test
> game press **Get updates**. A brand-new game started after the release
> has it already.

## 6. Reading what they tell you

- **Treat the creator's description as the truth**, even when the
  test run said the card was fine.
- **Change one thing at a time**, and say what should look different
  afterwards, so their next report tells you whether it worked.
- **"It shows the default card"** or **"nothing shows"**: ask for the line
  under the card in the Test tab; then **Script Card Codex — Size Budget**.
- **"The animation only played once"**: expected for one-shot SVG; see
  **Script Card Codex — SVG Art in Cards** (section 3, replaying).
- **"It worked in the Test tab but not in my game"**: the game hasn't
  got the new version yet (publish, then Get updates), or the scene in
  the game is different from the test scene (ask who is there).
