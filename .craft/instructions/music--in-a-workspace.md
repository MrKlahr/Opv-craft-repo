# Music in a workspace

A world's music isn't in the workspace: no file holds its tracks, so a
push can't change them. `craft music` reads and changes them on the
server, as the world's Music place does, so a change is live at once and
needs no push or pull. Tracks have handles (`night-watch#a1b2c3d4`),
which `craft music list` prints; a title works when it's unique.
Places are the workspace paths of location and game start files
(`Places/Old Town.location.json`), pushed first. How tags are chosen and
how the GM uses them: [music](.craft/instructions/music.md).

## See what's there

`craft music list` prints every track with its tags, the places it
plays at, the game starts it is lobby music for, and each place's
playlist in play order. Narrow it with `--place <path>` (that place's
tracks, in order), `--situation`, `--mood`, `--untagged` or
`--words "<text>"`; `--limit` and `--offset` page through a long list. A
track from the song bank names its bank track; a track the world composed
shows the words it was made from.

## Tag tracks

`craft music update <track>` changes one track: `--title`,
`--genre`, `--situations <a,b>` and `--moods <a,b>`. `none` clears one;
`--situations none` marks a track untagged. `--file <edits.json>`
changes up to 60 tracks at once, from an array of edits, each with only
the keys that change: `[{ "id": "night-watch#a1b2c3d4", "situations":
["tension", "stealth"], "moods": ["suspenseful"] }]` (`null` clears).

- Tag a track for what it sounds like and the scenes it fits (its title,
  genre and prompt), not for the place it plays at.
- Usually one to three situations, the best fit first, up to five. Send
  the whole list each time.
- Up to three moods, how the track feels, the main one first, from the
  list below. Send the whole list each time.
- A situation or mood outside the lists, or one too many, refuses the
  whole command, and nothing is saved.
- A track with no situations is rarely picked.

The moods, by family:

- Joy: joyful, cheerful, playful, whimsical, comedic, hopeful, uplifting, triumphant, festive, rowdy
- Calm: peaceful, relaxed, cozy, idyllic, dreamy, contemplative
- Love: tender, romantic, nostalgic, bittersweet
- Sorrow: melancholy, sorrowful, tragic, lonely, somber
- Awe: wondrous, majestic, epic, heroic, enchanted, ethereal, sacred, ceremonial
- Mystery: mysterious, curious, scheming, sneaky, surreal, hypnotic
- Tension: suspenseful, anxious, ominous, urgent, frantic, desperate
- Dark: eerie, creepy, terrifying, haunting, sinister, menacing, grim, bleak
- Force: energetic, adventurous, determined, martial, aggressive, furious, defiant
- Style: cool, sultry, elegant, groovy, mechanical

## Play tracks at places

- `craft music link <track>... --place <path>...` plays every track
  at every place. A new link plays after the place's own tracks; one
  already there stays where it is. A place keeps at most
  100 tracks, and the answer names any place
  that filled up first.
- `craft music unlink` takes them off; the answer names places left
  with no music.
- `craft music set <place> <track>...` gives one place exactly these
  tracks, the first playing first. `--clear` empties it. Use it to
  reorder a playlist.
- A game start has one lobby track, looped while players choose a
  character. Link or set one track for it (or import one with the start
  as `--place`), and it replaces the one the start had; more than one
  track for a start is refused. Music plays only at places (location
  files) and game starts: anything else is refused.

Every answer shows the playlists it changed.

## Bring tracks in from the song bank

`craft music bank` searches Craft's song bank, over a thousand
tagged instrumental tracks, by `--genre` (a key like `heroic-fantasy`, or
its name: pick the one closest to the world's setting; without one the
answer lists them all), `--situation`, `--mood` and `--words`, 20 a page.
A track the world already has says what it's called here.

`craft music import <bank-track>...` brings tracks in with the
bank's tags, and `--place <path>` (repeatable) links them there in the
same command. A track the world has is skipped. A world holds at most
100 tracks: what fits comes in, and the answer says
how many didn't, so remove some to bring more in. Elsewhere, a bank
handle stands for the world's copy of that track, and one the world
doesn't have is refused until it is imported.

A world needs music for its common scenes before its rare ones: travel,
a town, a fight, a tense moment, rest. Bring in a few tracks for each
from the world's genre, then link the right ones to its key places.

## Remove tracks

`craft music remove <track>...` deletes tracks from the world for
good, up to 100 at once, with their links to places.
Without `--yes` it only says what would go and which places would be left
with no music; the same command with `--yes` removes them. Name each
track by its handle as `craft music list` prints it: one whose name
spells another track than its id is refused. Nothing brings
a removed track back, so remove only the tracks the creator asked you to.

## What it doesn't do

Composing a track costs credits: point the creator to **Compose** in the
world's Music place. A game's music, like the rest of a game, isn't in
the workspace: change it in the app.
