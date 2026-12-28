# GM instructions in a game

Every game has its own copy of its world's GM
instructions and the player's picks for each player option. Changing
them changes that game only.

## The game's copy

A game copies the world's instructions when it starts, from the version
it starts from. Craft's defaults the world kept stay Craft's current text
in the game too.

- **Where:** the game in the app, or Orbit in the game's chat: a workspace holds the world, not its games.
- **Who:** the game's owner.
- **Shape:** the same as a world's (see
  [the format](.craft/instructions/gm-instructions--format.md)), with the same limits.

## Picks

The player's picks are each option's chosen choice keys
(`{ "difficulty": ["brutal"] }`). Craft's own options and their choice
keys are in [Craft's defaults](.craft/instructions/gm-instructions--craft-defaults.md).

- **Where:** the lobby's Game settings before the game starts, and Player Preferences during it.
- **Before a pick,** each option plays its default. A pick-one option
  always has exactly one choice; an on/off option has its one choice or
  none.
- **A pick that no longer fits** (the choice was removed, or the option
  is new) plays the option's default.
- **A different choice is a pick, not an instruction.** When the player
  wants what an option already offers (harder fights, shorter replies),
  change the pick, not the instructions.

## What a change does in play

- **It applies from the player's next turn.** The GM is told what changed
  at the top of that turn, so neither the player's message nor the story
  or a file needs to say it.
- **Only this game changes.** Other games and the world keep theirs.
- **A tracker template never changes a tracker already in play.** It
  changes how new ones start. To change the one the player is looking at,
  change it in the current state (see [Trackers](.craft/instructions/trackers.md)).
- **A tracker added during play** starts the first time the GM changes
  it, whatever its start says: the game's start has passed. To show it
  now, add it to the current state (see
  [the current state](.craft/instructions/trackers--current-state.md)).

## Changing how the GM plays this game

Players ask for a different GM in their own game: shorter replies,
another language, a darker tone, "stop speaking for my character". Each
ask is one small change to the game's picks or its copy. Only the game's
owner can make it, it changes this game only, and it applies from the
next turn.

| The ask | The change |
|---|---|
| Longer or shorter replies | Change the Response length pick (Varied, Short, Standard or Long), not an instruction. Varied adds no rule: the GM sizes each reply to the moment. |
| Another language, or stop switching languages | There is no language setting. Add one always-on instruction to the game's copy: "Narrate and speak in Spanish. Keep names as they are." |
| Point of view or tense | Add one always-on instruction: "Narrate in second person, present tense." |
| A darker, lighter or plainer tone | If the game's copy already has a rule that sets the tone, reword it. If not, add one always-on line that says what to do: "Write plainly: short sentences, few adjectives." |
| Don't speak or act for my character | Craft's Player agency rule already says this. Check it in the game's copy: if it was turned off or reworded, put Craft's back. If it's on and the GM still does it, reword it in the game's copy with what the player wants ("never write my character's dialogue"). Never add a second rule beside it. |
| Fewer limits on mature content | Nothing to change: mature content between adults is already allowed, and no setting or instruction lifts Craft's one block. See [In a game](.craft/instructions/content-policy.md#in-a-game). |

Craft's defaults, including Player agency and Response length, are
listed in [Craft's defaults](.craft/instructions/gm-instructions--craft-defaults.md). A
game's copy rewords or turns one off the same way a world does.

To fix a reply that already went wrong, rewrite it from its message menu
(see [Rewrite](.craft/instructions/games--message-menu.md#rewrite)); the change above is
what keeps it from happening again.

## Syncing with the world

When the owner pulls a newer version of the world into the game, its GM
instructions are merged item by item, not replaced: a change only one
side made comes through, and the owner picks when both changed the same
part. A push from the game to the world runs the same merge the other
way, so it never overwrites rules the world changed and hasn't
published. What each row does is in
[GM instructions in a sync](.craft/instructions/publishing--game-sync.md#gm-instructions-in-a-sync).

## Changing every game

The world's own GM instructions decide new games. A change to the world
reaches a game already running only through a sync. To change the rules
for every game, change the world.

A workspace holds the world, not its games: a game's copy and picks are
changed in the app or with Orbit in that game's chat.

## Doing it well

- **One always-on line per ask, in the player's words.** "Narrate in
  Spanish" is enough; a paragraph about it competes with every other
  rule.
- **Mind the budget.** The game's always-on text shares one limit with
  Craft's defaults and the world's rules (see
  [the limits](.craft/instructions/gm-instructions.md#limits)). A short line fits; a long
  one can be refused.
- **Say it changes this game only.** For every game of the world, the
  world's creator changes the world's own GM instructions.
