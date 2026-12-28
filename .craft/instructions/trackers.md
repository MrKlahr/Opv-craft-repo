# Trackers

A tracker is a card the GM keeps in a game's current state for the
players to watch change: the time, the party's objectives, a fight's turn
order, a clock filling toward trouble, standing with each faction. It
holds what the story depends on that is no value in any one file. A world
says which trackers it has with tracker templates; the GM starts them,
keeps them in step with the story, and the play screen draws them.

## How it is used

- **A template says how a tracker starts.** It is an instruction in the
  world's GM instructions with a tracker attached: what the tracker keeps
  and starts at, when it goes into the current state, what updates it,
  and when it ends. The instruction's text is the tracker's rules.
- **The GM keeps it.** Every turn the GM's prompt has one line per
  template: its name, when it starts and what updates it. While a tracker
  is in the current state its rules sit beside it, and after each reply a
  check asks whether its trigger came and reminds the GM when it was
  missed. The GM never writes how anything looks; the play screen draws
  each kind of field its own way.
- **A tracker in play is the game's own.** It is copied from its template
  when it starts, and never again. Editing a template changes only
  trackers that start after the edit. To change one already in a game,
  change it in that game.
- **Players can change it by hand.** Values, its setup for that game,
  adding one of the world's templates or a tracker of their own, removing
  one. The GM is told what changed at the top of the next turn and plays
  from the new values.
- **Scripts can keep one.** A [script](.craft/instructions/scripts.md) can start, replace or
  end a tracker in the current state, so a fight's turn order can be moved by a Start
  Combat and an End Turn script instead of by the GM.
- **The players see each change.** A tracker the GM changed shows on the
  change card under that reply.
- **A game start can set how each one opens**: which are on and what they
  start at. See [game starts](.craft/instructions/game-starts.md).
- **At most 10 trackers are in a game at once**,
  not counting the time. A full game starts no other tracker until one
  ends, and a world with more that start with the game opens with the
  first 10 only.

## Craft's trackers

Every world has these unless it turns them off. Each is an instruction
like a world's own, so a world can reword its rules, rename it or turn it
off. A changed one stops getting Craft's updates until the world goes
back to Craft's version.

| Tracker | Key | Instruction id | Keeps | Starts | Lasts |
|---|---|---|---|---|---|
| Combat | `fight` | `combat-tracker` | a turn order, showing HP and Conditions | when a fight begins | until the party leaves the place |
| Objectives | `objectives` | `objectives-tracker` | a list | the first time the GM changes it | the whole game |
| Party | `party` | `party-tracker` | a record per person, showing HP and Conditions | at the game's start | the whole game |
| Time | `time` | `time-tracker` | a line of words | at the game's start | the whole game |

- **Time** is in every game from the first turn, and the GM never ends
  it. The world rewords its rules (a calendar of its own) or turns it
  off, and keeps its key `time`: the game moves the clock by that key.
- **Combat** is the fight's turn order. A world's own fight replaces it
  under the same key `fight`, never beside it: two would both answer "a
  fight begins". Whether to keep, reword or replace it:
  [designing a game system](.craft/instructions/designing-a-game-system.md#combat).
- **Party** always holds the player's character, and shows each
  member's HP and Conditions from their sheets. See
  [your party and companions](.craft/instructions/games.md#your-party-and-companions).

## Making a tracker

A world's trackers are in `settings.gameOptions` in `.craft/project.json`. A template is
an instruction with `"when": "always"`, the tracker's name as its
`name`, its rules as its `body`, and a `tracker`:

```json
{
  "name": "Rations",
  "when": "always",
  "body": "The crew starts each voyage with 10 days of rations and eats 1 a day at sea. At 3 the crew grumbles; at 0 they mutiny.",
  "tracker": {
    "key": "rations",
    "start": {
      "name": "Rations",
      "lasts": "always",
      "fields": [
        {
          "kind": "clock",
          "value": 10,
          "min": 0,
          "max": 10,
          "tone": "good",
          "at": {"0":"The crew mutinies"}
        }
      ]
    },
    "starts": "game-start",
    "when": "a day passes at sea"
  }
}
```

The `tracker` holds:

| Key | Type | Required | What it is |
|---|---|---|---|
| `key` | `string` | yes | The template's id, which a tracker made from it points back at, so it is kept when the instruction is renamed. |
| `start` | `{ name, fields, for?, hidden?, lasts? }` | yes | The tracker as it starts: its name, its fields with their starting values, whether it lasts the game. |
| `starts` | `"game-start" \| "first-change" \| "when-started"` | yes | When a defined tracker goes into the current state: at the game's start (the Objectives list, a world's Supplies), the first time the GM changes it by name, or when the GM starts it (a fight's turn order, when a fight begins). |
| `when` | `string` |  | What updates it, in a few words, as the end of "Update it when …" ("the crew draws attention"): the GM's prompt line and the check after each reply read it. |
| `updates` | `"on-trigger" \| "every-turn"` |  | How it updates: unset or "on-trigger" when its `when` happens; "every-turn" in every reply, with no `when`. |
| `trigger` | `string` |  | What starts a "when-started" tracker, as the end of "Starts when …" ("a fight breaks out"). |
| `watch` | `{ question, yes?, no?, remind? }` |  | The check after each reply ("Update tracker on trigger"): what it looks for, with what a yes and a no mean; a yes reminds the GM to change the tracker. |
| `perPerson` | `boolean` |  | One for each person it is about (death saves for whoever falls): the GM says whose. |
| `personTypes` | `string[]` |  | With `perPerson`, the kinds of file that get one each (file type slugs: character), so the GM's prompt says whose; unset is anyone. |

`start` is the tracker as it starts, with these keys (its fields are
described in [the field kinds](.craft/instructions/trackers--kinds.md)):

| Key | Type | Required | What it is |
|---|---|---|---|
| `name` | `string` | yes | The tracker's name, as the GM and the player call it. |
| `fields` | `field[]` | yes | What it keeps: one to eight fields, each one of the field kinds. |
| `for` | `string` |  | Someone in the current state it is about ("Sara" for Sara's death saves): shown with them. |
| `hidden` | `boolean` |  | The GM's alone: never sent to the play screen. |
| `lasts` | `"here" \| "game" \| "always"` |  | How long it stays in the current state: unset or "here" until the party leaves the place, "game" until the GM ends it, "always" never. |

- **`starts`**: `"game-start"` puts it in the current state when a game
  begins; `"first-change"` the first time the GM changes it (clues found,
  factions met along the way); `"when-started"` when its moment comes (a
  chase, a ritual), which `trigger` names.
- **`lasts`**: left out, it ends when the party leaves the place (a fight,
  a chase); `"game"` keeps it until the GM ends it; `"always"` keeps it
  all game, and needs `"starts": "game-start"`.
- **`updates`**: left out, the GM updates it when its `when` happens.
  `"every-turn"` is for something that changes in every reply (the day's
  news, market prices): it has no `when`.
- **`watch`** is the check after each reply. Leave it out: it is made
  from `when` and `trigger`.
- **`key`** never changes once games exist: trackers in play point back at
  it. A world tracker with the key of one of Craft's replaces it.
- In a player option's choice, a template is used only in games that pick
  that choice, and with a world tracker's key it replaces that tracker in
  those games.

A world's own template goes in `instructions` (or a choice's
`instructions`, under `options`). One of Craft's is changed under
`platform.instructions` by its instruction id from the table above: the
whole instruction with `basedOn` (the revision you started from), or
`{ "off": true }` to turn it off. Read the game options before you
change them, and keep every key you aren't changing.

`craft check` warns of a template the app's tracker form would refuse.
A push takes it anyway, but the creator can't save any GM Instructions
edit in the app until it's fixed, so fix every warning before you push.

## Changing a tracker in play

A game's trackers are in the game itself, in the app or through Orbit: a workspace holds the world, not its games. A change there is
to that game only, and its template stays as it was. To change a value,
change it in the game, in the app or through Orbit. To rename it or change its fields for this
game, use Change setup on its card in the game. What can and can't change by hand is in
[the current state](.craft/instructions/trackers--current-state.md). For the GM losing
count of something, see [fixing a game](.craft/instructions/fixing-a-game.md).

## Doing it well

- **Its `when` names every trigger the rule states**, not only the main
  one ("each day ends; +2 in a storm or a Choir ritual").
- **A tracker, never a file or a rule.** Something the story counts that
  is no one sheet's (Heat, supplies, standing) is a tracker. A rule like
  "track Heat from 0 to 6" puts nothing on screen. The GM can edit a
  game's files too, but a tracker is on screen every turn and the GM is
  told to keep it current, where a field on a file is easy to forget.
- **Point at sheets, don't copy them.** A column that shows HP reads it
  live from each person's sheet (`show`). A copied value needs a second
  change every time and drifts. The same goes for progress a file already
  keeps (a case's clues found): show it from the file rather than keeping
  a second list by hand.
- **Write triggers as moments you could point to.** "The crew draws
  attention", "someone flees or gives chase". Never "every turn" as a
  trigger: nothing in the story happens that way. Use `"every-turn"`
  instead.
- **The creator's rules, in plain words.** Say how much it moves, what
  each value or threshold brings, and when it ends, as the creator gave
  it: "Rations −1 for each day at sea. At 0 the crew mutinies." Where they
  didn't say how much it moves, leave it to the GM or ask; never make up
  triggers or amounts. Put what happens at a value in `at` too, so the GM
  is told when it is reached.
- **Pick how long it lasts.** A fight or a chase ends with the place. A
  goal list, a reputation or a season lasts the game. A game-start tracker
  left with no `lasts` is gone for good after the first place.
- **Start lists empty.** Objectives, clues and the people in a roster come
  from the story; a template lists only what is true at every game's
  start.
- **A tracker only a script moves needs no rules for the GM.** Its rules
  say which scripts keep it ("Kept by the startCombat and endTurn
  scripts; never change it by hand"), and its `when` says the same ("the
  startCombat or endTurn script runs"). When a script starts or changes
  it, say so in the script's `beforeNarrationTrigger`: the GM runs a script whose
  `beforeNarrationTrigger` fits rather than making the change itself.
- **Hide what the party shouldn't see.** A hidden tracker, field, item or
  record is the GM's until it is revealed: unfound clues, a mystery's
  answer, a villain's plan.

## Mistakes

- **Changing the template to fix a game.** Templates change only trackers
  that start later. Change the one in the game.
- **No `when`.** A tracker updated on a trigger needs one; an
  `"every-turn"` tracker must not have one.
- **A `"when-started"` tracker with no `trigger`.** The GM is never told
  when to start it.
- **`"lasts": "always"` with another `starts`.** An always-on tracker is in
  the game from its start.
- **Several fields without labels.** With more than one field, each needs
  its own label, and no two the same.
- **A number that starts outside its range**, or with its lowest above its
  highest.
- **A clock outside 2 to 12 segments, or a tug of war
  with its low end above its high end.**
- **Something it starts with that has no name.** Every item, entry and
  each end of a pair needs one.
- **A second Combat or Time.** Change Craft's (same key) instead.
- **Renaming the key.** Games under way lose their tracker's rules.
- **`lasts` outside `start`.** It belongs inside `start`; written beside
  it, it is dropped.

## Reference

- [The current state](.craft/instructions/trackers--current-state.md): What a game's current state holds (where the party is, who is on the map, the trackers, the time) and what can be changed by hand between turns.
- [Tracker field kinds](.craft/instructions/trackers--kinds.md): Every kind of field a tracker can hold (numbers, clocks, lists, turn orders, records, links), with its keys, limits and an example.
