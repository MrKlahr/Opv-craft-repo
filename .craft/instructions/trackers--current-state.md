# The current state

The current state is the scene a game is in, as the GM keeps it and the
players see it: where the party is, who is on the map and where they
stand, and the trackers, the time among them. You see and change it in
the game, in the app or through Orbit. It shows the party's view only:
nobody the party can't see, nothing the GM hid.

Some of it can be changed by hand between turns, the way a player can on
the game screen. Each change is checked as the game screen checks it,
and the GM is told what changed at the top of the next turn (who moved
and how far, who joined, what a tracker went from and to), so it is never
written into the story or a file as well. Nothing can change while the
GM is answering. To repair a value the GM lost or got wrong, see
[fixing a game](.craft/instructions/fixing-a-game.md).

With the player, call it the map, the trackers or the current state,
never by its path. Never work around a refused change: it says why, and
what to do instead.

A workspace holds the world, not its games, so it has no current state.
What a game opens with is set per game start
([game starts](.craft/instructions/game-starts.md)): who is there, the objectives, and
which trackers are on and at what values.

## place

The place the party is in, by name; empty while they are on the way
somewhere.

Where the party is changes only with a turn. To go somewhere else, the
player says where in their next message to the GM, or picks the place on
the map's travel view and sets out. `place`, `journey` and `map` can't be
changed by hand.

## journey

Where the party is going while they travel: `from`, `to`, and, when
known, `via` (the route) and `takes` (how long). It is there only on the
way. Changed only by a turn, like `place`.

## map

The map the scene is shown on, with its `name` and the names of its
`areas`. Someone's `area` is one of these, or a pin's name. Changed only
by a turn.

## people

Everyone on the scene's map, one entry each:

| Key | What it is |
|---|---|
| `name` | Their name. Someone is matched by it, else by their file. |
| `file` | Their file, for a character or anything else in the world. |
| `kind` | The stat block they are one of ("Goblin 3" is one of the Goblin's). |
| `what` | Someone with no file: what they are in a few words. |
| `is` | Only when you put someone new on: `"person"`, `"creature"` or `"thing"`. |
| `you` | The player's own character. |
| `side` | `"ally"`, `"enemy"` or `"neutral"`; left out, it is the GM's to decide. |
| `area` | The map's area they are in. |
| `square` | The squares they stand on, on a map played in squares: `"I16"`, or `"J9–K10"` for someone big. |
| `out` | Out of action, in the story's words ("unconscious"). |
| `stats` | What the map shows beside them, read from their sheet. |
| `sensed` | Only a vague sign of them shows: the party can't tell who or where. |

What can change by hand:

- **Move someone**: a new `square` on a map played in squares, else a
  new `area`. On a map with squares, their area follows from the square.
- **Resize someone** on a map played in squares: the range of squares
  they cover, up to 6 × 6.
- **Set a side**, or leave it out to leave it to the GM.
- **Put someone on the map**: a `name`, where they stand, and who they
  are: `file` for a character or any file but a place (someone the party
  left elsewhere comes back as they were), `kind` for one more of a
  creature (they are numbered for you, "Goblin 3"), or `what` and `is`
  for someone new (make them a file instead when the player wants to
  keep them). Leave out `you`, `out`, `stats` and `sensed`. At most 12 at
  once.
- **Take someone off**: remove their entry. The GM brings newcomers into
  the story and says how the removed went.

What can't:

- The player's own character can be moved, never taken off, and keeps
  its side.
- Someone only `sensed` is the GM's.
- A name, a file or what someone is: put the other one on instead.
- `stats`: change the stat on that person's sheet.
- `out`: tell the GM in the next message.

A write to `people` with one refused change saves none of it, and says
why.

## trackers

Each tracker as the game screen shows it: its `name`, its `fields` (see
[the field kinds](.craft/instructions/trackers--kinds.md)), `for` (someone it is about),
`hidden`, and `lasts`. The files it names are given by their paths.

What can change by hand:

- **Values**: a number, a clock, a tug of war, a line of text, a list's
  items (add one, mark it `"done"` or `"failed"`, reword it), a turn
  order's scores, whose turn it is and the round, a record's or a link's
  values, taking a record or a link out, and adding someone to records (a
  companion joining the Party): their ref and the fields you know, and it
  starts with every field `each` gives a record.
- **Setup, for this game only**: its name, adding, renaming, reordering
  or removing fields, a number's range, look, tone, ends and thresholds,
  a list's look and columns, and `lasts`. A field matches the one before
  by its label, else by its place, so keep labels unless you mean to
  rename one. A turn order, table or links field added in play starts
  empty.
- **Add a tracker**: one of the world's templates not in play yet, as
  its template's `start` (name, `lasts`, fields) with the values you want
  and `"from"` set to its key, so the GM reads its rules beside it; or one
  of the player's own, with a name, `lasts` and fields, which the GM keeps
  by its name and values alone. When the player wants rules for it, or it
  in every game, make it a template instead.
- **Remove a tracker.**

A tracker is matched to the one before by its name and who it is for; a
tracker renamed is the one at the same place. Leave out `since` and
`changed`: the game stamps them.

What can't:

- Nobody joins a turn order, and no pair joins links, by hand: the GM
  adds them from the story. Their values can change and one can be taken
  out.
- A field's kind, except one kind of list into another (a roster into a
  turn order keeps its people).
- What the GM hid, who a tracker is about, and when its template starts
  or updates it.
- The time's setup (its words are a value that can change), and taking
  out a tracker set to last always (the time can be taken out).
- A second turn order, a name another tracker has, or another tracker
  once 10 are in play.

A change saved before a refused one in the same write stays saved. To
change how a tracker works in every game from now on, change its
template in the world's GM instructions instead
([trackers](.craft/instructions/trackers.md)).

## elsewhere

The stats trackers show of people who aren't in the scene (a party member
who stayed behind), read from their sheets. It only shows them: change a
stat on that person's sheet.

## time

The in-game time is Craft's Time tracker, one line of words among the
`trackers`. Its words can be changed by hand like any value, and it can
be taken out; its setup can't. The GM moves it as the story takes time worth counting.
