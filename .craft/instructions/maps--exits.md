# Map exits

An exit is a pin or area that is a way to another place: the inn's
stairs up to its second floor, a cellar hatch, the town gate, a portal.
The GM follows exits when the party moves, and the party arrives through
the way it went. An exit with no `to` is the way out to the place this
map sits in. A place reached through an exit is not drawn on this map as
well: the inn's second floor is never on the town's map, only up the
inn's stairs.

An exit is never linked to a location. A pin or area linked to one is
that place, shown where it is; an exit is a way. On a town's map the
tavern is a linked pin and no exit. On the tavern's own map the front
door is an exit with no `to` (out to the town), and the staircase an
exit to the second floor. When a door comes out at a linked pin on the
other map (the tavern's pin in the town), the party arrives at that pin,
and it stays a place: it isn't made the way back. For places linked with no spot on any map, see
[linked locations](.craft/instructions/place-relations.md).

To set it, use `exit` on the area or point in the JSON you give `craft map set`; `to` and `by` take workspace paths.

## Both sides of one door

An exit to another place comes out at a spot on that place's map: its
`arriveAt`. When that spot is an exit leading back here, coming out at
this one, the two are one door with two sides, and going back comes out
where the party went in. To pair them, set each side's `arriveAt` to the other side's element id (`craft map get` prints the ids) and `craft map set` both maps.

With no spot set, the game guesses: an exit on the other map that leads
back to where the party came from, else (coming in from outside) that
map's way out, the main one first, else the side facing where they came
from. A one-way landing (a chute, a portal
into a market square) has a spot that doesn't lead back. When the place
an exit leads to has no map, the party arrives at the place itself.

The CLI doesn't pair exits for you: set both sides yourself. `craft meta
get` lists a location's exits with where each leads.

## Exit fields

### kind

What the way is: a door, stairs, a road, a portal.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `kind` | `"door" \| "gate" \| "stairs" \| "ladder" \| "hatch" \| "path" \| "road" \| "dock" \| "portal" \| "other" \| "bridge" \| "ferry" \| "tunnel" \| "ritual"` |  | `"door"` |  |

The map editor offers `door`, `gate`, `stairs`, `ladder`, `hatch`, `path`, `road`, `dock`, `portal`, `other`. The kinds
`bridge`, `ferry`, `tunnel`, `ritual` are for the ways worlds also join places
by. The editor keeps them on an exit but doesn't offer them.

```json
{ "exit": { "kind": "stairs", "to": "<the upstairs location's reference id>", "direction": "up" } }
```

### to

The location it leads to, by reference id. None: out to the place this one is inside.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `to` | `string \| null` |  | `null` |  |

Leave it out, or null, for the way out to the place this map sits in.
Don't point it at the location whose map it is on: the way out is a
`to` left empty.

### direction

Which way it runs from where it starts.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `direction` | `"up" \| "down" \| "in" \| "out" \| "through" \| "north" \| "northeast" \| "east" \| "southeast" \| "south" \| "southwest" \| "west" \| "northwest"` |  |  |  |

Use it when it matters to the words: "up the stairs", "through the
gate". The editor offers up, down, in, out and through. A paired door's
other side reads the opposite way.

### arriveAt

The pin or area on the other location's map where it comes out, by element id.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `arriveAt` | `string \| null` |  |  |  |

The element id of a pin or area on the map of the place `to` names.
Clear it and the game guesses where the party comes in.

### main

The main way in and out, where someone arriving comes in.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `main` | `boolean` |  |  |  |

Mark the way most people use, such as the front door or the town gate.

### locked

Locked or barred.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `locked` | `boolean` |  |  |  |

### hidden

Not obvious to someone looking: a secret door, a hidden hatch.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `hidden` | `boolean` |  |  |  |

Players see no marker for a hidden exit, and the GM treats it as not
obvious to someone looking.

### oneWay

Only from here to there: a chute, a one-way portal.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `oneWay` | `boolean` |  |  |  |

There is no way back through it.

### when

When it is open: "at twilight".

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `when` | `string` |  |  |  |

### requires

What it takes: "an obol".

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `requires` | `string` |  |  |  |

### by

What is or makes the way, by reference id: a place, a character or an item.

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `by` | `string` |  |  |  |

### label

The way's own name, read the same from both ends: "the smugglers' tunnel".

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `label` | `string` |  |  |  |

A name for the way itself. The pin's or area's own label is where it
sits.

### distance

How far it goes, where no map can measure it: "50 mi".

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `distance` | `string` |  |  |  |

### time

How long it takes: "3 days on foot".

| Field | Type | Required | Default | What it is |
|---|---|---|---|---|
| `time` | `string` |  |  |  |
