# Music

A world's music is its own list of tracks. Each one is tagged with the
scenes it fits. In a game on the current GM, the GM reads those tags and
switches the music as the story moves: a tavern brawl gets fight music, a
quiet camp gets something calm. Any track can play anywhere; a few can be
a location's **music**, which plays when the party arrives there. The GM
can still switch to a track that suits the scene better (a fight breaking
out), and usually goes back to the location's music once it's over.

## Where you manage it

Open **Music** in the world's left rail. It's laid out like a music app:
a sidebar on the left, the page you picked in the middle, and the player
along the bottom.

- **Library.** Every track, as covers or as a list. A world or game holds
  up to 100 tracks; adding stops there (what fits comes in, and you're
  told how many didn't), and you can remove one to make room. Search (press `/`),
  filter by situation, and open a track to set it: when it plays
  (situations), how it feels (moods) and where it starts, each picked
  from its own list, and its title, genre and cover. Changes save as you
  make them, with an Undo. In the list, pick several at once
  to add them to locations, take them off, or remove them. **New**
  composes a song, adds tracks you made before (in the Studio or for
  another world) or opens the song bank. **Add from your Studio** can
  search your tracks by name and filter them by genre, situation and
  mood, several of each at once.
- **Locations.** Optional: a world needs none. Every location with music
  as a card, and **Add location** to give one music. A location's page
  lists its tracks in order: drag to reorder, remove tracks, or add more,
  up to 100. You can also set a location's music while editing its map:
  **Music**, under **This place** in the map settings.
- **Song bank.** Over a thousand ready-made instrumental tracks in 18
  genres, from heroic fantasy to cyberpunk and noir, already tagged. It
  opens on every track, with a row of mixes picked for the scenes your
  world has least music for above them. Filter by situation, by genres
  and moods (several of each at once) or search by scene, listen, and add
  the ones you like.
- **Compose.** Describe a track and make it with "Lyria 4", "Lyria 3.5" or "ElevenLabs Music 2.5",
  as in the Studio: under your words, pick the length, instrumental or
  vocals, and the model (each with its price), then **Compose**. Not sure
  where to start? Pick a starter (a tavern in full swing, a tense
  standoff, a quiet camp…) and change it. The same starters are offered
  when you compose in a game. Everything you've composed is listed below,
  newest first, named and tagged for you; open one to edit it.

Music keeps playing when you leave the Music page: a small player floats
over the world. Drag it to any corner, make it smaller, set the volume,
tap the title to go back to Music, or close it to stop the music. **Pop out** on the
Music page's player floats it there too.

## Tags

Each track carries:

- **Situations**: the scenes it fits, from a fixed list in four groups.
  Calm: explore, journey, everyday, festive, rest. Story: planning,
  intrigue, mystery, wonder, ceremony, contest, sorrow, defeat, triumph.
  Danger: delve, stealth, tension, hardship, dread, disaster, chase.
  Fight: battle, climax. The first is the
  one it fits best. Up to 5.
- **Moods**: how it feels, up to 3, the main one first. Moods come from
  a fixed list of 65 in ten families: joy (cheerful, triumphant,
  rowdy…), calm (peaceful, cozy, dreamy…), love (tender, nostalgic,
  bittersweet…), sorrow (melancholy, tragic, lonely…), awe (wondrous,
  epic, sacred…), mystery (mysterious, scheming, sneaky…), tension
  (suspenseful, ominous, urgent…), dark (eerie, haunting, grim…), force
  (adventurous, martial, defiant…) and style (cool, sultry, groovy…).

Situations matter most: the GM only weighs tracks whose situations fit
the scene, then chooses among them by mood, title and the moment. A track
with no situations is rarely picked.

## How the GM picks music

After each reply, the GM decides whether the scene still fits the music
that's playing. If it doesn't, it picks a new track:

- It picks from **every track** whose situations fit the scene, and plays
  the next closest ones after it. Among those, it chooses by the
  particular moment: how the scene feels (moods), the place, and the
  track's title. A title that says what a track is for ("Splinters in
  the Lists" for a joust) helps it choose.
- **A location's music comes first** while the scene is there: it counts
  for more than another track that fits the scene as well. It starts as
  the party **arrives** at the location, even when the mood carries on;
  after that, a track that still fits keeps playing until the scene
  changes. A track made for the scene still wins over location music that
  isn't (a fight breaking out in a tavern whose music is a drinking song).
- **When nothing fits, the music stays.** If the world has no track
  that suits the scene (no battle music for a fight), the GM keeps what's
  playing rather than switch to something wrong. Tag tracks for the
  scenes your world has, or bring some in from the song bank.
- It knows what kind of place the party is in from the place's summary,
  and when a fight is on (the turn order is running), even on a quiet
  turn.
- **A fight gets fight music.** Once the turn order is running, the GM
  switches from music made for something else (the tense standoff before
  it, the location's music) to a track tagged Battle or Climax, even when
  the fight opens on a threat rather than a blow. It does this once a
  fight, and never over a track the player put on themselves or a script
  played. A moment in the fight that reads as something else entirely,
  like an ally falling, can still change the music.
- Before the GM's first pick, a location's music plays one track after
  another in its order, and anywhere else the world's music.
- A script can play a track or stop the music (`game.music`, see
  Scripts). Its pick counts as the GM's: everyone hears it, it loops, and
  the GM keeps it while the scene fits. After a stop it's quiet until the
  scene changes or the GM picks music again.

Players can still pick a track themselves from the game's audio button.
The GM then judges the scene against the track they picked, and their
pick keeps playing after a reload until the story moves on or the GM
picks music again. With the
music off or the volume at 0, the GM doesn't pick music at all.

## Lobby music

A game start can have its own lobby track, which loops while players
choose a character: open the game start and choose a track under **Lobby
music**; press its cover to hear it there, and again to pause. A start
has one; choosing another replaces it. With none, the
lobby plays the starting location's first track, and with none there
either, it's quiet. Players mute it
or set its volume from the music button under **View Prelude**. It
pauses while the prelude plays and while a character creation flow with
music or sound of its own is open, then comes back.

A workspace doesn't carry a world's music: `craft music` lists,
tags and links its tracks, brings tracks in from the song bank and
removes them, on the server: [music in a workspace](.craft/instructions/music--in-a-workspace.md).
