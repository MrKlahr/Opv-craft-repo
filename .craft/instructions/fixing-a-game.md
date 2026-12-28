# Fixing a game

Sooner or later the GM drops an item, forgets to move the clock, or
writes a reply you don't want. A game is its own copy of its world, so
you can fix it without touching anything else. Fix the record, not the
story: the GM plays from what the sheets and the current state say, so
once the value is right there, the story follows. Rewind only when the
reply itself went wrong.

## Edit or rewind

- **The story is fine and a value is wrong** (a missing sword, the
  wrong gold, the clock stuck): change the value by hand. Nothing in the
  story needs to go.
- **The reply went wrong** (it ignored what you did, spoke for your
  character, went off in a direction you don't want): use Rewrite on it,
  and add feedback for the GM.
- **Several turns went wrong**: use Delete from here on the first one
  you want gone.

Rewinding is done from a message's ⋯ menu, and nothing can change while
the GM is answering. Each action is described in
[the message menu](.craft/instructions/games--message-menu.md). In short, what each one
undoes:

| Action | What goes | What the GM changed in those messages | Memory chapters |
|---|---|---|---|
| Edit | Nothing. Only the message's words change. | Stays. | Kept. |
| Rewrite | Your action and everything after it; your action is then sent again. | Undone first. | Removed where they reach the deleted turns. |
| Delete | That one message. | Undone. | Kept. |
| Delete from here | That message and everything after it. | Undone. | Removed where they reach the deleted turns. |

"Undone" means files the GM changed go back to their earlier version,
and files it made go to the trash. A file you changed by hand after the
GM's change is left as you left it. The current state is the one the
newest remaining message holds, so a rewind puts the map and the
trackers back to how they stood before the deleted turns.

## Fixes by mistake

| What went wrong | Where the true value lives | What to change |
|---|---|---|
| An item, gold or equipment lost or wrong | The character's sheet (or a tracker, if the world keeps one for it) | Set the field to the right value. |
| A sheet that didn't update | The sheet | Open Inspect turn on the reply to see whether the GM recorded it. Then set the field. A computed field can't be set: change the fields it is worked out from. |
| Time not moving, or wrong | The Time tracker | Change its value in the trackers. |
| A relationship not kept | A tracker the world made for it (a links tracker such as Bonds), or a field on the sheet | Change the link's values or the field. You can't add a pair to a links tracker: the GM links people from the story. |
| A character or place the GM made up or got wrong | Its file | Edit the file to match, or delete it and say so in your next move. |
| The wrong people on the map, or in the wrong spots | The current state | Move them, put them on or take them off on the map; the changes go with your next turn. Where the party is changes only with a turn: tell the GM where you go, or set out from the map. |
| A reply too long, too short or repetitive | The game's Response length pick | Rewrite the reply, then change the pick (Short, Standard, Long, or Varied). |
| A reply in the wrong language, point of view or tone, or one that speaks for your character | The game's GM instructions | Rewrite the reply, then [change how the GM plays this game](.craft/instructions/gm-instructions--in-a-game.md#changing-how-the-gm-plays-this-game). |

Hand edits change this game only. See [trackers](.craft/instructions/trackers.md) and
[the current state](.craft/instructions/trackers--current-state.md) for what can change by
hand.

## What the GM is told

The GM is told what you changed by hand, once, at the
start of the next turn. It is told the new values are already recorded,
so it plays from them and doesn't record or narrate the change again.

- **Told:** a file saved from its editor or a sheet's controls, a file
  Orbit changed, a place's linked locations saved from the map editor,
  a tracker changed in the trackers panel or by Orbit, people put on,
  moved or taken off the map, a press of a script card's action, and a
  change to the game's GM instructions or picks once the game has a
  first move.
- **Not told:** restoring an earlier version of a file, creating,
  renaming or deleting a file, and moving tokens in a place's map
  editor.

For a change it isn't told about, say it out of character in your next
move: "(Out of character: I deleted Old Tam, he was never here.)". A
renamed character still goes by the new name in the current state.

## Asking Orbit to fix it

Orbit is your out-of-character channel in a game. In your own game it
can change the game's files and its GM instructions and picks. It can
also change the current state: the trackers, and who
is on the map and where. It can't change the story, rewind a turn or
move the party: those are yours, from the game screen.

Ask for one fix at a time and say what the value should be ("I should
have 40 gold and the silver dagger"). Orbit checks the game's history
before changing something on the strength of what the GM said.

A workspace holds the world, not its games. Fixes inside a game, and
every rewind, happen in the app or through Orbit in the game's chat.
Once a playtest fix belongs in the world, the owner pushes it from the
game (below) and you `craft pull` it. To find why the GM did something,
`craft turn <requestId>` reads the turn
([debugging a GM turn](.craft/instructions/debugging-a-gm-turn.md)).

## Stopping it coming back

- **A rule for this game.** For a lasting ask (a language, a point of
  view, a tone), add one always-on instruction to the game's GM
  instructions. When one of Craft's defaults already covers it, such as
  Player agency for never speaking for your character, reword that one
  rather than adding a second rule beside it. See
  [changing how the GM plays this game](.craft/instructions/gm-instructions--in-a-game.md#changing-how-the-gm-plays-this-game).
- **The right pick.** Reply length is the Response length option.
  Change the pick; don't write an instruction that argues with it.
- **A tracker** for anything the GM must keep count of that is no one
  sheet's (supplies, a countdown, standing). See [trackers](.craft/instructions/trackers.md).
- **Key fields** for the few fields the story leans on every turn, so
  the GM still has them on later turns without reading
  the sheet again. Long fields like inventories are better left
  unmarked. See [key fields](.craft/instructions/file-types.md#key-fields).
- **A few turns, or a fresh game.** The GM copies its own recent
  replies, so an old habit can carry on for a few turns after a fix.
- **The world, for every game.** A fix in a game stays in that game. The
  world's owner can push the game's file and GM instruction changes back
  to the world; the story and the current state never go. See
  [game sync](.craft/instructions/publishing--game-sync.md#pushing-changes-back).

## Doing it well

- **Fix one thing at a time,** and check it took before the next.
- **Fix the record before you rewrite.** A wrong number is a hand edit,
  not a new reply.
- **Rewind soon.** A bad reply that later turns build on costs more to
  undo.
- **Look before you guess.** Inspect turn shows exactly what the GM was
  sent on a turn and everything it did; to find why it went wrong, see
  [debugging a GM turn](.craft/instructions/debugging-a-gm-turn.md).
- **Report a fault that keeps happening** with Report bug in the
  reply's menu.

## Mistakes

- **Editing the reply's words to fix a number.** Edit changes the words,
  never a sheet or tracker.
- **Fixing it in the story** ("I check my bag and the sword is there")
  instead of on the sheet.
- **Deleting or restoring a file without saying so.** The GM isn't told.
- **Deleting from too far back** in a long game. Every turn after it
  goes, and the memory chapters that reach it are removed.
- **Changing a tracker template to fix a tracker in play.** A template
  only changes how new trackers start; change the tracker itself.
- **Expecting a push to carry a tracker fix.** A push carries files and
  GM instructions, never the current state.
