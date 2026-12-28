# Files

A file is one record of a world: a character, a place, an item, a rule, a
page of lore. Every file has a type, which says what it holds and how it
looks; a name; and a folder. Files are what the Game Master reads and
changes during play, and what players see on the play screen, so a world
is only as good as its files.

## How it is used

- **A file's type decides its form.** A type with a schema stores JSON
  fields (`hp`, `inventory`, `faction`). A Markdown type stores a page of
  prose. Either way every file has a name, and can have a description and
  a picture. See [the content reference](.craft/instructions/files--content.md).
- **Folders are for you.** They are free-form: any type can live in any
  folder, as deep as you like. The GM sees the folders and how many files
  each holds, so clear folder names help it find things too.
- **A game gets its own copy.** Starting a game copies the world's files
  into it. During play the GM finds, reads, searches and updates the
  game's copies, never the world's. Changes in the world reach a game only
  when the game pulls a new version
  ([game sync](.craft/instructions/publishing--game-sync.md)).
- **The GM looks things up as it needs them.** It doesn't read the whole
  world each turn. It finds a file by name, reads it, or asks a question
  of the world's search index and reads the files the answer cites. A
  visible file costs nothing until a turn needs it.
- **Visibility decides what the GM may find.** A hidden file doesn't exist
  for the GM. Builders' notes and drafts belong there. See
  [visibility](.craft/instructions/files--visibility.md).
- **Files point at each other.** A reference field stores another file
  (a character's race, a shop's stock), and a mention links a file from a
  page of prose. Both survive renames. See
  [links and mentions](.craft/instructions/files--links-and-mentions.md).
- **Every save is a version.** You can go back to any kept version, and a
  deleted file goes to the trash. See [versions](.craft/instructions/files--versions.md).

## Changing files

Where a file lives: `<Folder>/<Name>.<type>.json` in the working tree (`.md` for a Markdown type). Its name inside the content is its
identity: the file's name and its stored `name` are always the same.

- **Create:** add `<Name>.<type>.json` (or `.md`) with a matching `name`, and `craft push`. The content is checked against the type's
  schema, and a refused write names each wrong field and saves nothing.
- **Edit:** edit the file and `craft push`. Change the fields you mean and leave the rest.
- **Rename or move:** `craft mv <from> <to>` for a file, then `craft push` (a new directory becomes a folder); to move a whole folder, `mv` the directory in the shell and push before you edit anything in it, so each unchanged file is matched by its content. The file keeps its identity, its
  history and every link to it.
- **Delete:** delete it (a folder once it is empty) and `craft push`. It goes to the trash, and a folder takes
  everything in it along.
- **Copy to another world:** copy it in the app (right-click, **Copy**, then **Paste into Folder** in the other world), or put a copy without its `$craft` block in the other world's workspace and push it there. The copy is a new file with
  all its fields.

Never rename a file in the shell and edit its content before the next
`craft` command: the push sees a delete and a create, the old file goes
to the trash, and every link to it is left pointing there. A push that
deletes and creates files of one type prints a note saying so: if a pair
is really a rename, restore the old path, `craft mv`, then edit again. When you copy
a file to start a new one, delete the copy's `$craft` block. A platform
import never moves or deletes anything. Files with `"source": "package"`
in `.craft/index.json` belong to a package, and pushes that change them
are refused.

## Doing it well

- **One thing per file.** A character, a place, a faction each get their
  own file, so the GM can find and update each on its own. A file that
  lists twenty shops is hard to search and easy to break.
- **Names are unique within a type.** Two characters can't both be named
  "Mira", even in different folders. Pick the name players will use, and
  add what tells two apart ("Mira of the Docks").
- **Folders by what you'd look for.** `Characters/`, `Places/Harbor/`,
  `Rules/`. Keep the structure shallow enough to scan.
- **Link, don't repeat.** Point at the race file from the character
  instead of copying its traits. One fact in one file stays right when
  it changes.
- **Write for the GM.** Put what the GM needs to run a thing in its file:
  secrets, motives, what happens next. Players see a file's sheet; the GM
  reads every field, and a game's owner can open a file's data (see
  [who sees what](.craft/instructions/files--visibility.md)).
- **Edit the fields you mean.** Change one field rather than rewriting a
  file, so nothing else is lost by accident.
- **Leave nothing behind.** Delete scratch and test files, or hide them.
  The GM can find anything visible and will use it.

## Mistakes

- **Renaming in two places by hand.** Changing the content's `name`
  renames the file, and renaming the file changes its `name`. Do one, not
  both.
- **A made-up id.** Never write a `referenceId`, file id or version id
  into content. Write the other file's slug and Craft stores the id.
- **A computed field written back.** Computed fields are worked out when
  the file is read. Change the fields they come from instead.
- **`null` for no picture.** An image field is left out or `{}` for
  none, never `null`.
- **A mention of a file that doesn't exist.** The save is refused. Create
  the file first, or in the same batch.
- **Two drafts of one thing, both visible.** The GM may read the wrong
  one. Delete or hide the old one.

## Reference

- [File content](.craft/instructions/files--content.md): What a file holds: JSON and Markdown content, the fields every file has, names and slugs, folders and limits.
- [Links and mentions](.craft/instructions/files--links-and-mentions.md): How files point at each other (reference fields, mentions in prose and map links) and why those links survive renames, copies and games.
- [Versions and the trash](.craft/instructions/files--versions.md): How Craft keeps every file's and file type's earlier versions, how long it keeps them, how to restore one, and how the trash works.
- [Visibility](.craft/instructions/files--visibility.md): Which files the Game Master can find and read, how a file and its type set it, and when to hide a file.
