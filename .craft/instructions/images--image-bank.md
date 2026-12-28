# The image bank

Every new character, creature, item and place the GM adds during a game
needs a picture, and drawing one takes time and money. The Craft image
bank is a library of ready-made art the GM searches first. With the
player's switch on, the default, every picture the GM adds is free.

## The switch

The setting is the player's Use Craft Image Bank (Free) switch, in the game's settings: in the lobby's Images tab, or the Images section of Player Preferences during play. It belongs to the player, and their
choice is kept in their browser.

- **On (the default).** Every picture the GM adds is free: pictures for
  new files, maps for new places, and faces for the people in a scene.
  Craft picks the model, so there is no image model to choose. Pictures
  drawn for the game while it's on may join the bank for other games.
- **Off.** The player picks their own image model and can turn image
  generation off. Every picture is drawn on that model at its usual
  price, paid by the game's owner. These pictures are never added to the
  bank. People in a scene with no file keep a letter instead of a face.

There is nothing in between: either the bank for everything, free, or
the player's own model for everything, paid.

## How a picture is found

When the GM makes something new with the switch on:

1. It searches the bank for a picture that fits: the same kind of
   person, creature, object or place, looking the way the new file
   describes it, in the art style its prompt asks for.
2. A match is used straight away, in a fraction of a second.
3. With no match, a new picture is drawn on the bank's own model, still
   free. It is checked before other games can find it.

Characters, creatures, items and places are searched for. A file of
another kind (a faction, an event) is drawn free on the bank's model
without a search.

## Places come as a set

A new place needs a picture and a map. The bank looks for the two
together, and prefers a picture that comes with a matching map, so
nothing has to be drawn. Maps are matched to the place's size: a tavern
gets a battle map, a town a town map, a region a region map.

## Faces in a scene

Background people the GM brings into a scene, like the shopkeeper or the
guards at the gate, get a face of their own on the map instead of a
letter. If the bank has no one close enough, a face is made for them,
free, and the letter turns into it a few seconds later. Creatures that
are instances of a file the world has (a wolf, when there is a Wolf
file) use that file's picture.

## Keeping a world's look

- **New files and maps** are matched against the art style their prompt
  asks for, which comes from the world's art direction and its types'
  style instructions. A world drawn in anime gets anime, not oil
  paintings ([style instructions](.craft/instructions/images--generating.md#style-instructions)).
- **Faces in a scene** follow the world's art style and genre tags: an
  anime sci-fi world gets anime faces in a sci-fi setting. A world
  without those tags gets Craft's default look, polished fantasy digital art.

A world with clear art direction and accurate tags gets better matches.

## What isn't free

The switch covers the pictures the GM adds during play. Pictures someone
asks for are charged as usual, on their chosen model:

- a scene image a player creates during a game;
- pictures generated in the project, by a person, by Orbit or through
  the CLI, and in [the Studio](.craft/instructions/the-studio.md);
- character expressions and cutouts.

See [energy and credits](.craft/instructions/energy-and-credits.md) for how charges work.

You can't turn the switch on or off: it is the player's, in the
game's settings. When the creator asks why a game's pictures cost energy,
or why people in a scene have letters instead of faces, point them to it.
