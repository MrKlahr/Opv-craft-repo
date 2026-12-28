# Your game

A game is one playthrough of a world. When you start one, you get your
own copy of the world's files and rules. Play solo or
[invite friends](.craft/instructions/games--managing.md#playing-with-others) to a game on
GM Harness 2. Up to 4 players share the story,
including the host. The host owns the game and pays for its GM turns.
Changes stay in
your game: the world, and other people's games of it, are never touched,
unless the world's owner pushes them back (see
[game sync](.craft/instructions/publishing--game-sync.md)).

You can ask questions about your game at any time, and change your
character between turns. This doc says where each kind of fact is kept,
which source answers a question first, and what a change does.

## Where things live

Craft builds in no gold, inventory, level or spell list. They are
whatever fields the world's character type gives a sheet, so two worlds
can keep them in different places and under different names.

| You want | Where it is kept |
|---|---|
| Gold, inventory, level, XP, spells, features, relationships, portrait | Fields on your character's sheet, as the world's character type defines them |
| Who travels with you | The Party tracker: you and each companion, with the HP and Conditions shown from each one's sheet |
| Where you are, who is here, the time | The current state: the place, the people on the map, the trackers |
| Objectives, clocks, standings, the world's own counts | Trackers |
| The rules the GM plays by | The game's GM Instructions and procedures, and the world's file types (their field descriptions and computed fields) |
| The rules written for players | The world's Player's Handbook |
| What happened | The story itself, the change card under each reply, and, in a long game, its chapters |
| The GM's secrets and plans | The GM's hidden notes |

Exact values (hit points, money, items, conditions, standings) belong on
a sheet or a tracker. The GM changes them the moment the story does, and
what is written there doesn't fade the way a detail many turns back can
(see [what the GM remembers](.craft/instructions/working-with-ai.md#what-the-gm-remembers)).

## Answering a question about your game

A question about your game is answered from your game first, in this
order:

1. **Your game's records**: your sheet and the others' sheets, the
   current state, the trackers.
2. **The world's own rules**: the game's GM Instructions and procedures,
   the file types' field descriptions and computed fields, and any rule
   files in the world.
3. **What happened**: the story, its chapters, and a search of earlier
   play.
4. **A published system's rules** (D&D 5e, say) only when the world's
   always-on GM instructions name that system, and the answer says it
   came from there.

When the world says nothing, the answer is that no rule covers it, not a
rule borrowed from another game. The GM decides what it doesn't cover
when you try it.

You can't read the Player's Handbook from a game's chat. Answer from the
game's GM Instructions and files, and when the player asks what the
handbook says, ask them to open it from the game screen and point you to
the part that matters. A point starting "Hidden:" is the GM's own note:
don't reveal it unless the player asks for it. Answer as yourself, never
as the GM.

## What can I do?

Anything your character could try: say it to the GM, and the GM decides
how it goes by the world's rules. Beyond that, a world shapes what is on
offer:

- **Its GM Instructions and your picks.** The rules of play, and the
  options you chose for this game (the reply length, and the world's
  own). Where they are: the game in the app, or Orbit in the game's chat: a workspace holds the world, not its games. See
  [GM instructions in a game](.craft/instructions/gm-instructions--in-a-game.md).
- **Its scripts.** A world can give
  the GM scripts and cards (a shop, a loot screen, a level-up) that show
  in play. See [scripts](.craft/instructions/scripts.md).
- **Its sheet.** What your character has and can do is on the sheet:
  abilities, spells, gear.

## Recaps and what happened

A recap is read from the story, newest first. In a long game, older
play is folded into chapters, and a search of earlier play finds one
detail from long ago, in the order it happened. The change card under
each reply shows what the GM changed in your records, so a
lost item or a wrong number can be traced back to the reply that changed
it.

The GM's hidden notes can give away what is coming. The story never
shows them: a reply that has some says so, and they show only when you
click to see them.

## Changing your character

Between turns you can change anything on your character's sheet: a
stat, the gold, an item, a spell, a note. The change is to this game
only.

- **The GM is told.** The GM hears what changed at the
  top of its next turn and plays from the new values. It doesn't
  narrate how they changed unless you do.
- **Change the stored value.** Computed fields (a modifier, a total, a
  carry weight) are worked out from other fields and follow them. To
  change one, change the field it is worked out from.
- **The map and the Party read the sheet.** The HP and conditions shown
  there come from each sheet: change the sheet, not the display.
- **Some changes aren't told.** Going back to an earlier version of a
  file, and making, renaming or deleting files, aren't passed to the GM.
  Mention them in your next message.
- **The current state can't change while the GM is answering.** Wait
  for its reply.

## Levelling up

Craft has no built-in level-up. A world makes one from its own pieces:
a level or XP field, the rules in its GM Instructions or Player's
Handbook, computed fields that follow the level, or a script card that
walks through the choices. So a level-up follows the world's rule:

1. Find the rule: the world's GM instructions, procedures, scripts and
   the sheet's own fields.
2. Change the stored fields it names: the level, XP, hit points, new
   spells or features.
3. Let the computed fields follow.
4. Where the rule leaves a choice open, the choice is yours. Where it
   says nothing, no rule covers it.

A world with no advancement rule has no level-up: that is the world's
creator's to add. For creators, see
[designing progression](.craft/instructions/designing-progression.md).

## Gear, spells and relationships

Gear and spells are entries in your sheet's list fields. Add, remove or
change an entry by its name (the rope, its quantity), not by its place
in the list. An entry can be plain text, or a reference to a file of its
own (an item or a spell with its own sheet). A reference keeps the
file's details in one place; see
[references](.craft/instructions/computed-fields--references.md).

Relationships are whatever the world keeps for them: a field on the
sheet, a tracker of standings, or nothing. Where the world keeps none,
they live in the story.

## Your portrait and pictures

Your character's portrait is the sheet's picture, and a new one is
generated or uploaded like any picture ([images](.craft/instructions/images.md)). When the
world's character type lists expressions, a character can have a face
for each ([expressions](.craft/instructions/images--expressions.md)). Generating a picture
costs energy or credits. The pictures the GM adds in
play come free from Craft's image bank while the switch in the game's
settings is on, as it is by default
([the image bank](.craft/instructions/images--image-bank.md)).

## Your party and companions

The Party tracker holds everyone who travels and acts with your
character: you, always, and the companions who joined. It shows
each member's HP and Conditions, read from their sheets.

- **The GM adds and removes companions** as the story has them join,
  leave or die.
- **You can add one by hand** to the Party, or take one out.
- **A companion is a character file** with a sheet of their own. Change
  their stats there.
- **A party member left behind** isn't on the map, but stays in the
  Party with their HP and Conditions.

What can be changed by hand: [the current state](.craft/instructions/trackers--current-state.md).

## Orbit doesn't play the game

Orbit is beside the game, not in it: it answers questions and changes
your records, but it never sends a turn to the GM, and nothing it writes
becomes part of the story. To act in the story,
say what your character does in the game's chat box. Orbit can't redo a
GM reply either: that is the message's menu
([the message menu](.craft/instructions/games--message-menu.md)).

When the player writes an in-character action, tell them to send it
in the game's chat box. Play out a scene yourself only when they ask you
to, and say it isn't part of the game.

## When something is wrong

When the GM got something wrong, fix the record by hand, or redo the
reply from the message's menu. See [fixing a game](.craft/instructions/fixing-a-game.md).

## Mistakes

- **Answering from a published system** when the world has its own rule,
  or when it names none.
- **Making up a rule the world doesn't have.** Say no rule covers it.
- **Telling a hidden note** the player didn't ask for.
- **Writing a value into the story** instead of the sheet or a tracker.
  The GM keeps a sheet current; a number in a message drifts.
- **Changing a computed field** instead of the field it is worked out
  from.
- **Changing the world to fix one game.** The game is its own copy.

A workspace holds the world, not its games. What players can look up in
a game comes from what you build: a character type with clear fields
and descriptions for gold, gear, level and spells, trackers for what no
one sheet holds, a Player's Handbook chapter on advancement, and
advancement rules the GM can follow.

## Reference

- [Managing your games](.craft/instructions/games--managing.md): Starting a game over, deleting and restoring a game, carrying a character into another game, inviting friends and playing multiplayer rounds, and where its model is picked.
- [The message menu](.craft/instructions/games--message-menu.md): What each item in a game message's ⋯ menu does (Edit, Rewrite, Delete, Delete from here, Inspect turn, Debug with Orbit and the rest), what each one undoes, and who can use it.

Also: [the current state](.craft/instructions/trackers--current-state.md),
[GM instructions in a game](.craft/instructions/gm-instructions--in-a-game.md),
[game sync](.craft/instructions/publishing--game-sync.md).
