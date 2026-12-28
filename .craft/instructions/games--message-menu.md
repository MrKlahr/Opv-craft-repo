# The message menu

Every message in a game, yours and the GM's, has a ⋯ menu. It is how you
change the story itself: fix a reply's words, get a new reply to a turn,
or go back to an earlier point and play on from there. The menu's top
line shows the message's turn number, and its foot shows what that turn
cost.

These actions exist only in the game screen in the app. A game's
messages aren't in a workspace, and no command changes them. What
Inspect turn shows, `craft turn <requestId>` prints.

## Who can use it

The host can use Edit, Rewrite, Delete and Delete from here. Guests can
edit or delete their own message only while it's the newest message in
the game. These actions are hidden while the GM is
answering, so nothing changes under a reply that is still being written.
Wait for the reply to finish, then open the menu again.

At a table, a delete reaches everyone's screen at once: on the other
players' screens each deleted message fades and drifts away, saying who
deleted it.

## Edit

Changes the words of a message in place. The GM doesn't answer again.

- **Your own turn:** you change what you wrote. A dice roll can't be
  edited.
- **A GM reply:** you change the reply's passages of
  story. What happened between them (moments on the map, dice, changes to
  records, trackers, new files) is locked, and the GM's hidden notes are
  kept. So an edit fixes the text and nothing else: a record the reply
  got wrong stays wrong until you change the record itself.
- A reply with no story text, such as a picture of the scene, has no Edit.

To get a different reply to a changed action, use Rewrite instead.

## Rewrite

Plays a turn again. On a GM reply it starts from your action that
produced the reply; on your own turn it starts from that turn. It opens
"Rewrite from here", with your action ready to change and an optional
"Feedback for the GM" to steer the new reply ("shorter", "don't speak
for my character", "the guard was already gone").

On GM Harness 2, the dialog also has a Model: the text model that writes
the rewrite. It starts on your game's model. Change it to rewrite with
another model, such as a stronger one when your usual model gets a turn
wrong. The model you rewrite with is kept on this device for your next
rewrite, in any game, until you pick another. Your game's own turns stay
on the model set in Player Preferences. The list is the same as there:
the same models are locked on the owner's plan, and a slow or expensive
model asks you to confirm.

When you confirm:

1. Your action and every message after it are deleted, as with Delete
   from here. What the GM changed in those messages is undone, so the
   new turn starts from how things were.
2. Your action is sent again, with your feedback. What you changed on
   the map with it (moves, people added or taken off), and a journey you
   set out on from the map, go again too.

On a turn that was a dice roll, Rewrite sends the same roll again as it
landed: the same dice and total, with the words you said with it. Only
the feedback and the model can change. Rewrite isn't offered on the
game's opening or on a picture of the scene. A rewrite is a new turn,
charged like any other; the turns it replaced cost what they cost.

### Rewrite the round

At a table with other players, one GM reply answers every move of the
round ([playing with others](.craft/instructions/games--managing.md#playing-with-others)).
Rewrite on any of those moves, or on the reply, opens "Rewrite the
round" instead, and sends the whole round again:

- **Every move, in order,** under the character its player sits as.
  You can change any player's words, not only your own. A roll goes
  again as it landed, and a pass as a pass.
- **A player who left the table:** their move is greyed out and isn't
  sent.
- **Feedback for the GM** and the **Model**, as for one move.

When you confirm, the round and everything after it are deleted and
undone, as above. Then each move is sent again as its player's, and the
GM answers them together in one reply, which every player sees. A move
in a round can be up to 4,000 characters:
Rewrite stays off until a longer one is cut. A round of one move opens
"Rewrite from here".

## Delete

Deletes one message, after a confirmation. What the GM changed in that
message is undone: files it changed go back to the version before, and
files it created go to the trash. The confirmation says how many changes
will be undone. The message itself is gone for good.

Deleting one message in the middle of the story leaves the messages
after it, and the GM's memory, as they are. To go back to a point, use
Delete from here.

## Delete from here

Deletes the message and everything after it, after a confirmation. This
is how you rewind a game to an earlier point.

- **Files:** the GM's changes in every deleted message are undone, as for
  Delete. A file that changed again since (by hand or by Orbit) keeps
  its newer version. See
  [versions in a game](.craft/instructions/files--versions.md#versions-in-a-game).
- **The current state:** the game plays on from the current state of the
  newest message left. A hand edit to a tracker is saved on the newest
  message, so deleting that message takes the edit with it.
- **The GM's memory:** every chapter of the GM's memory that reaches the
  deleted turns is deleted too. The game falls back to the chapters
  before them, and the turns left that those chapters had summed up are
  read in full again
  ([what the GM remembers](.craft/instructions/working-with-ai.md#what-the-gm-remembers)).
- The messages are gone for good, and the turns' cost isn't given back.

Delete from here on your first turn takes the game back to its opening.

## Inspect turn

Opens the turn behind a GM reply in the side panel, with exactly what
the GM was sent that turn and everything it did:

- **System prompt:** everything the GM is told on every turn, from
  Craft's own instructions to the world's GM instructions, options and
  trackers.
- **Initial Message Array:** the messages the turn opened with, one line
  each: the scene, earlier play, the rules for the move and the move
  itself. Click a line to read it whole.
- **This turn:** everything the GM did, step by step: its thinking, each
  tool it called and what came back, and its reply.

Search all of it from the box at the top, or narrow it by who wrote a
message (System, User, Assistant, Tool), by kind (Text, Thinking, Tool
calls, Tool results) or by tool. The arrows, or Enter, step from match to
match. On your own turn it opens the reply that answered it. It shows once
the reply has finished, and it holds the GM's hidden notes and the
world's secrets, so it can give the plot away. Use it to tell "the GM
recorded it, but the sheet shows something else" from "the GM never
recorded it". [Debugging a GM turn](.craft/instructions/debugging-a-gm-turn.md) covers
reading it to find why the GM did something.

## Debug with Orbit

Asks what was wrong with a GM turn, then opens a new Orbit chat about
it. Orbit reads the same record Inspect turn shows, explains what caused
the turn to go the way it did, and quotes the instruction or step behind
it. It shows once the reply has finished.

## Copy

Copies the message's text as the story shows it. A picture of the scene
has nothing to copy.

## Visual novel from here, Visual novel up to here

Start a visual novel of this game that begins, or ends, at this message
([visual novels](.craft/instructions/visual-novels.md)).

## Give Feedback, Report bug

Open a form to the Craft team with a screenshot of the page and the
turn's ids attached. Give Feedback is on GM replies; Report bug is on
every message. Neither changes the game.

## Copy request ID

Copies the id of the GM request behind the message, on every message.
Paste it into Orbit, or into a coding agent working on your world with
the Craft CLI, with your question ("Why did the GM skip the journey?"):
either one reads the turn's record by that id. Give it to support when
you report a problem with a turn.
