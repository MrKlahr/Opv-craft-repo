# Managing your games

Your games are listed in **Your Games**. Each one is a single playthrough
of a world, with its own copy of the world's files. The person who
started it owns it, plays it and pays for its turns. Only the owner can
rename, delete or restore it.

You can't start, delete, restore, rewind or restart a game, copy one,
or change the model its GM runs on. Tell
the creator where to do it, from the sections below, and say what it
will change before they do.

## Starting over

There is no restart button. You have two ways to start over:

- **Start a new game.** Games are started in the app, from the world's page (Start game) or from Start Game at the top right of the workspace (for the owner, in the menu beside Create Version); the CLI can't start one. It takes one of your
  plan's game slots, and it starts from the world's latest version, so
  fixes published since your last game are in it.
- **Go back to the start of this game.** Open the ⋯ menu on the first
  message you sent and pick **Delete from here**. The game goes back to
  its opening: the turns from there on are removed, and the GM's file
  changes from those turns are undone. A file you changed by hand since
  stays as you left it.

Pick a new game for a clean start, or when the world has changed a lot.
Pick Delete from here to keep the game's settings and your own changes.
To go back only a few turns, or redo one reply, use the same menu (see
[the message menu](.craft/instructions/games--message-menu.md)).

## Deleting a game and the trash

- **Deleting.** In Your Games, open the game's ⋯ menu and pick
  **Delete**, or select several games and pick **Move to trash**. There
  is no confirmation: the game moves to the trash, and the notice that
  says so has an **Undo**.
- **The trash.** While a game is in it, a **Trash** button shows beside
  the search box in Your Games. The trash holds deleted games and worlds
  together. **Restore** brings a game back
  as it was.
- **How long.** A game stays in the trash for
  3 days, then it is deleted for good.
  **Permanently delete** and **Empty Trash** do it now, and can't be
  undone.
- **Slots.** A game in the trash still counts toward your plan's games
  until it is deleted for good. To make room now, delete it from the
  trash. See [limits](.craft/instructions/limits.md#projects-and-games-per-plan).
- **Games you never played.** A game you started and did nothing with
  is moved to the trash on its own after
  14 days: no character picked, no
  message, nothing changed or made in it. You get a notification that
  names the game. It waits in the trash like any other deleted game, so
  you can restore it, and a restored game gets another
  14 days. A game with a character picked
  or a single turn played is never removed this way.
- **Deleting a world** doesn't delete its games. They stay playable, but
  can't get the world's updates while it is in the trash, and never again
  once it is deleted for good.

A world's own trash, in its workspace, is a different one: it holds
files, folders and file types, and is never emptied on a timer (see
[the trash](.craft/instructions/files--versions.md#the-trash)).

## Copying a game or a character

A game can't be copied. To carry a character, or anything else the game
made, into another game:

- **If the world is yours,** push the game's changes back to it as a new
  version (see
  [pushing changes back](.craft/instructions/publishing--game-sync.md#pushing-changes-back)).
  Once it is the latest version, new games start from it, and your other
  games get it at their next pull.
- **Otherwise, copy the file:** copy it in the app (right-click, **Copy**, then **Paste into Folder** in the other world), or put a copy without its `$craft` block in the other world's workspace and push it there. You can paste into a
  world you can edit or into another of your games. Copying out of a game
  works when its world is yours or allows cloning.

## Playing with others

Games on GM Harness 2 have room for 4 players,
including the host. You can start alone and invite friends later.

1. **Invite friends.** As host, open **Party** and copy the room link.
   Anyone signed in with the link can take an open seat. Make a new link
   to disable the old one. To reserve a seat for someone, invite them by
   username instead.
2. **Pick a character.** Follow the link and sign in or create an account.
   Join the party and choose an available character. If the world's
   content rating is turned off for your account, the join page offers to
   turn it on. In a new game, ready up in the lobby. The host picks the settings and starts the game.
3. **Make your move.** Everyone can write at once. Select your submitted
   move to take it back and change it before the GM starts answering.
   When everyone with a character has sent a move, the GM answers the
   whole round in one reply. The host can press **Continue** to go ahead
   with the moves already in.
4. **Roll when asked.** Everyone sees the roll, but only the player whose
   character is making it gets the **Roll** button.

The host's plan and balance cover the group's GM turns. Joining a game
doesn't give you access to edit the original world. To build a world
together, see [working with others](.craft/instructions/project.md#working-with-others).

## The GM's model

Where to pick it, and what each choice costs: see
[picking a game's model](.craft/instructions/energy-and-credits.md#picking-a-game-s-model).

## Mistakes

- **Deleting a game to free a slot, then still being blocked.** It is in
  the trash and still counts. Delete it from the trash.
- **Deleting a world and expecting its games to go too.** They stay, and
  keep their slots. Delete them yourself.
- **Picking Delete when you meant Delete from here.** Delete removes one
  message; Delete from here removes it and everything after it.
- **Starting a new game to fix one bad reply.** Rewrite it, or delete
  from that turn, instead (see
  [the message menu](.craft/instructions/games--message-menu.md)).
- **Expecting a world's fixes in a game already under way.** A game keeps
  the version it started from until its owner pulls an update (see
  [game sync](.craft/instructions/publishing--game-sync.md)).
