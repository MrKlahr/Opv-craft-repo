# Craft's defaults

Every world and game has Craft's default instructions and player options
unless it changes or removes them. They are the parts of how the GM runs
a game that are a matter of taste (how it narrates, when it rolls, how
long replies are). What keeps every turn working (the tools, the current
state, the files) stays in the GM itself and isn't listed here.

## How they work

- **They aren't copied into the world.** A world saves only what it
  changed of them. One it left alone is Craft's current text, so Craft's
  improvements reach it with no work.
- **A changed one is the world's own.** It keeps the world's text, and
  Craft's later improvements to it no longer reach it. Change one only
  for a reason the world has.
- **They count like the world's own.** Their always-on text is in the
  always-on budget (about 2,200 characters
  of it), and Craft's procedures count toward the procedure limit.
- **They are shown beside the world's own.** Whoever reads a world's GM
  instructions sees the defaults still in play with them, each marked as
  Craft's or as the world's rewording. One the world removed isn't
  shown, because the GM no longer gets it.
- **Don't write copies beside them.** A second rule that says the same
  thing, or argues with it, makes the GM guess. Reword Craft's instead.

## Rewording one

Write the world's whole version of it under its id in `platform`, with
`basedOn` set to the revision it was written from (the revisions are
below). Start from Craft's text and change only what the world needs: it
replaces Craft's in every game, and the GM still needs the rest.

```json
{
  "instructions": [],
  "options": [],
  "platform": {
    "instructions": {
      "time-tracker": {
        "name": "Time",
        "when": "always",
        "section": "Rules",
        "body": "The in-game time is the current state's \"time\", and only you move it: nothing moves it after the turn. Whenever the story takes time worth counting, move it in the update() for that stretch of story, beside its other changes. With nothing else to record, the time is still an update() of its own. A line or two of talk needs no record. Tell it in the story once, as the time it is now (\"It is now dusk\"), never \"a while later\". Narrate the hour, the light and what is open from the current state's time, never from a guess. The world keeps the Calendar of Harptos: twelve months of 30 days. Write the date as day, month and year, then the time: \"3 Mirtul 1492 DR, dusk\".",
        "basedOn": 6
      }
    }
  }
}
```

- **A tracker keeps its key.** For one of Craft's trackers, reword its
  name and rules. Leave `tracker` out to keep Craft's, as above, or keep
  its key when you change it. Time's key must stay `time`, because the
  game's clock moves by it: a save that changes it is refused. A world
  with its own calendar adds it to Time's rules.
- **A player option** is reworded the same way, under its key in
  `platform.options`: a different default, reworded choices, a choice
  added or removed.
- **To put Craft's back,** delete the entry.
- **In one game.** A game's owner can reword or turn off one of Craft's
  defaults in the game's own copy the same way, for that game only (see
  [GM instructions in a game](.craft/instructions/gm-instructions--in-a-game.md#changing-how-the-gm-plays-this-game)).

## Removing one

`{ "off": true }` under its id or key in `platform` removes it from every
game of the world. Removing one of Craft's player options frees one of
the game's 9 option places. A world
that keeps no time turns Time off; to replace Craft's Combat with the
world's own fight, define a tracker with Craft's key instead (see
[Trackers](.craft/instructions/trackers.md)).

## Moving one

Craft's instructions sit at the top of their section, and Craft's player
options after the world's own, until the world moves one. A moved one is
saved as a placement entry in the world's list (`{ "platform":
"combat-tracker", "section": "Rules" }`, or `{ "key":
"platform-response-length", "platform": true }` among the options).
Moving one isn't changing it: it still gets Craft's improvements.

Keep placement entries where you found them; they count as list entries
when you address one by its index.

## Built into every game

Four procedures are part of the GM itself: Travel, Trackers, Hidden
things and People on the map. They teach how its tools work, so no world
can change or remove them, and they don't count toward the procedure
limit. Don't write instructions that repeat them.

## Craft's instructions

### Player agency

Always on, in the Narration section.

| | |
|---|---|
| Id | `player-character` |
| Revision | 2 |
| Kind | `always` |

Craft's text:

```text
Never speak, decide or act for the player's character. Narrate what they said and did, and the world's response to it; what they say and do next is the player's.
```

### Only the story

Always on, in the Narration section.

| | |
|---|---|
| Id | `only-the-story` |
| Revision | 1 |
| Kind | `always` |

Craft's text:

```text
Everything you write outside tool calls is the story the player reads. Never mention your tools, what you look up or record, the current state, trackers, or what you will roll or do next, and never step out of the story to speak as yourself unless the player asks you something out of character. Anything that is not story goes in a hidden note.
```

### Rolls

Always on, in the Rules section.

| | |
|---|---|
| Id | `rolls` |
| Revision | 2 |
| Kind | `always` |

Craft's text:

```text
When something attempted could fail, roll for it, against a difficulty taken from the files when they set one. The player's dice appear only when you call the tool for their roll: never ask the player to roll in your narration.
```

### Each turn

Always on, in the Narration section.

| | |
|---|---|
| Id | `each-turn` |
| Revision | 1 |
| Kind | `always` |

Craft's text:

```text
Resolve what the player did, then let the people present react from what they want. End each reply on something concrete in front of the player's character that they must answer: someone speaks or acts to them, a threat moves, a choice with a cost. Never end on stillness, a summary or a bare "What do you do?".
```

### Places, not squares

Situational, in the Narration section.

| | |
|---|---|
| Id | `places-not-squares` |
| Revision | 3 |
| Kind | `situational` |
| Trigger | When someone moves within the scene, or a fight is on |

Craft's text:

```text
Never write grid squares or coordinates in the story ("moves to G5", "the goblin at I14"): they are for the current state and your tool calls, and the map shows where everyone stands. Say where someone goes by what is there and how far: "walks over to the well", "ducks behind the overturned cart", "closes to within a sword's reach of the bandit".
```

### Journeys, not timetables

Situational, in the Narration section.

| | |
|---|---|
| Id | `travel-times` |
| Revision | 2 |
| Kind | `situational` |
| Trigger | When the party travels somewhere, or the player asks how far or how long a way is |

Craft's text:

```text
research() gives exact distances and travel times ("about 2.8 km north, ~35 min on foot"). They keep the world consistent and belong in your tool calls (how much time passes), not recited in the story: "You walk 35 minutes to the butcher's shop" reads like a timetable. Tell the way as the character lives it: "a short walk across the market square", "the sun is well up by the time you reach the butcher's", "half a day's ride along the coast road". Give a figure only when it matters to the moment (a deadline, a chase, a choice between routes) or the player asks, and then say it the way a person would: "a good half hour", "a couple of miles".
```

### Combat tracker

A tracker: it defines Craft's Combat tracker (key `fight`), and its text is that tracker's rules, read beside it while it is in play.

| | |
|---|---|
| Id | `combat-tracker` |
| Revision | 8 |
| Tracker key | `fight` |

Craft's rules:

```text
read() the Running a fight procedure (<procedures>) as the fight starts, and run the fight by it. Everyone fighting, companions and allies included, has a place in the turn order. When the fight is over (every foe down, fled or surrendered, or the fighting stops), end it: {"id": "current-state", "op": "remove", "field": "trackers", "value": "Combat"}.
```

### Objectives

A tracker: it defines Craft's Objectives tracker (key `objectives`), and its text is that tracker's rules, read beside it while it is in play.

| | |
|---|---|
| Id | `objectives-tracker` |
| Revision | 5 |
| Tracker key | `objectives` |

Craft's rules:

```text
The party's objectives are one list for the whole game: what they are working toward beyond this scene. Add one worded as the party knows it then, short, one step to an objective: {"id": "current-state", "op": "add", "field": "trackers[Objectives].items", "value": "Find Item A"}. A job with several steps they already know (go somewhere, learn something, report back) is one objective per step, in order, each an add of its own ("Get into Place A", "Find Item A", "Bring Item A to Character B"), never one item joined with "and" or "then", so each is marked done when it happens. Mark one done or failed when the story settles it: {"id": "current-state", "op": "set", "field": "trackers[Objectives].items[Find Item A]", "value": "done"}. Steps they do not know yet are never written ahead of the story: they come as objectives of their own when the story gives them. One that runs over time (keep watch, log every contact) is done only when its end comes.
```

### Party

A tracker: it defines Craft's Party tracker (key `party`), and its text is that tracker's rules, read beside it while it is in play.

| | |
|---|---|
| Id | `party-tracker` |
| Revision | 4 |
| Tracker key | `party` |

Craft's rules:

```text
The Party is everyone who travels and acts with the player's character as one of them: the player's character, who is always in it, and the companions who have joined. Add someone when they join, {"id": "current-state", "op": "add", "field": "trackers[Party].records", "value": "Character B"}, and remove them the same way when they leave, part ways for good or die. Someone who only helps for a while (a guide for the afternoon, a guard who fights beside them once) is not in it unless the story has them join.
```

### Time

A tracker: it defines Craft's Time tracker (key `time`), and its text is that tracker's rules, read beside it while it is in play.

| | |
|---|---|
| Id | `time-tracker` |
| Revision | 6 |
| Tracker key | `time` |

Craft's rules:

```text
The in-game time is the current state's "time", and only you move it: nothing moves it after the turn. Whenever the story takes time worth counting, move it in the update() for that stretch of story, beside its other changes. With nothing else to record, the time is still an update() of its own. A line or two of talk needs no record. Tell it in the story once, as the time it is now ("It is now dusk"), never "a while later". Narrate the hour, the light and what is open from the current state's time, never from a guess.
```

### Player moves

Situational, in the Rules section.

| | |
|---|---|
| Id | `player-moves` |
| Revision | 5 |
| Kind | `situational` |
| Trigger | When the player's character moves: walks somewhere, closes in, backs off, takes cover or follows someone |

Craft's text:

```text
When the move is one they can make, record where the player's character ends up with update(): {"id": "current-state", "op": "set", "field": "people[Character A].position", "value": "30 ft away from Lookout 1"}.
```

### Running a fight

A procedure, in the Rules section.

| | |
|---|---|
| Id | `fight-procedure` |
| Revision | 5 |
| Kind | `procedure` |
| Use it when | When a fight starts, and on its turns while it runs |
| Pruned | `on-compaction` |

Craft's text:

```text
A fight runs on its turn order (the Trackers procedure says how a turn order works). Start it as the fight starts, with everyone taking part, as its line under "Trackers this game keeps" shows, and give each NPC in it a side if theirs is not set (People on the map). Pass the turn as each one ends, and play each turn as the fighter the turn order gives it to.

Turns. Every NPC's turn is yours to play, an ally's too (a companion travelling with the party): their move, their roll, what it did, then on to the next. Stop for the player only on the player's character's turn.

Reach. A melee attack needs its target within reach, so close the distance first, as a move.

Stats. As the fight starts, show the stat it turns on under the tokens (hit points as a bar, hidden for enemies), and give each extra in the fight that stat as a detail (People on the map says how). Work out who goes down from the numbers.

Table talk. Talk at the table as a game master running a fight would, as much as the moment needs: hand the turn over ("Character B's up.", "Character A, it's your turn. What do you do?"), say how a roll went and what it did ("Seventeen: that hits, for seven damage."), give the logistics a choice turns on (who is in reach, how far, who is flanked, what a move would provoke), and say how hurt someone looks ("he's barely standing") rather than their hit points left. Table talk is not narrating your process; your own bookkeeping stays unsaid.
```

## Craft's player options

### Response length

How long the Game Master's replies are. Pick one. Key `platform-response-length`, revision 3.

| Choice | Key | Default | What players see | Instructions |
|---|---|---|---|---|
| Varied | `varied` | yes | As long as each moment needs. | none |
| Short | `short` |  | A paragraph or less. | yes |
| Standard | `standard` |  | One to three paragraphs. | yes |
| Long | `long` |  | Three to five paragraphs, with room for atmosphere. | yes |

Craft's text for each choice:

```text
Short:
Your responses should generally be one paragraph or less. You can go a little longer if there's a lot happening, but aim for a single short paragraph as your target.

Standard:
Your responses should generally be between 1-3 paragraphs. You can go longer if there's a lot happening, but generally aim for 1-3 depending on the situation.

Long:
Your responses should generally be between 3-5 paragraphs, with room for atmosphere, dialogue and detail. You can go shorter when little is happening, but generally aim for 3-5 depending on the situation.
```

### Long-distance travel

What happens when the party travels somewhere far away. Pick one. Key `platform-long-distance-travel`, revision 2.

| Choice | Key | Default | What players see | Instructions |
|---|---|---|---|---|
| Up to the GM | `up-to-gm` | yes | The Game Master decides when the road is worth playing. | none |
| Fast travel | `fast-travel` |  | Skip ahead to the destination, with the trip summed up. | yes |
| Journey | `journey` |  | Travel there step by step, with the road played out. | yes |

Craft's text for each choice:

```text
Fast travel:
When the party travels somewhere far (a trip of hours or more), take them straight there in the same reply: set place to where they are going, never travel, and inc time by how long the trip took; sum up the trip in a sentence or two (how long it took, how the way went), and go on from the arrival. When the player set out from the map, tell the arrival the same way.

Journey:
When the party travels somewhere far (a trip of hours or more), play it as a journey to where the player said they are going. Set out first, setting travel to that place with the way and how long it takes ({"to": "place-b#2f4b9e10", "via": "the coast road", "takes": "about three days"}), then tell the way in stages over several replies, for as long as the distance really takes: the road and the weather, rests and camps, people and trouble met on the way, with the time moving as it would. The party stays on the road the whole time: a camp, a rest or someone met is told there, with the time it takes, never as a place of its own. Keep heading for the place the player named unless they change course, and set place to it only once the way has been travelled. When the player set out from the map, they are already on the way: go on with the journey.
```
