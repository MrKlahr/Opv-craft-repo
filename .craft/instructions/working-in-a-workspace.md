# Working in a workspace

This folder is a clone of one Craft project. The feature docs say what to
make and how to make it well; this doc says how you act on it here: what
each file is, how your edits reach Craft and the app's edits reach you,
what the server checks, and which features are commands rather than
files. Every command takes `--json` for output you can read, and
`craft help <command>` prints its flags (the
[Craft CLI](.craft/instructions/the-craft-cli.md) doc lists them all).

## What is in the workspace

| Path | What it is | Yours to edit? |
|---|---|---|
| `<Folder>/<Name>.<type>.json` (or `.md`, `.js`) | The project's files, in real folders that mirror the project's | Yes |
| `.craft/project.json` | The project's settings, every key in full | Yes, in place |
| `.craft/file-types/<slug>.json` | One file type: schema, layout, designation, image settings, expressions | Yes; pushed only with `--include-types` |
| `.craft/visual-novels/<slug>.vn.json` | A story pulled with `craft vn pull` | Its `title`, `description` and `document` |
| `.craft/index.json` | The ledger: each file's id and the version it was last synced at | No |
| `.craft/workspace.json` | Which project and server this clone came from | No |
| `.craft/base/` | The last synced copy of each file, for diffs and merges | No |
| `.craft/conflicts.json` | Open conflicts; present only while there are some | No |
| `.craft/project.remote.json` | The app's settings, while the settings are in conflict | Read it to merge |
| `.craft/types/world.d.ts` | The scripts' `game` API and every type's fields (worlds with scripts) | No; rewritten on clone, pull and push |
| `.craft/instructions/` | These docs | No; replaced by pull |
| `.claude/skills/craft-*`, `.agents/skills/craft-*` | The same docs as skills for Claude Code and Codex | No; replaced by pull |
| `AGENTS.md`, `CLAUDE.md`, `.mcp.json` | The agent's starting notes and the Craft MCP server, written at clone; pull keeps the notes' topic list and file type table current | Leave them |

Your own notes go anywhere outside `.craft/` and the
`craft-` skill folders. If the creator keeps the workspace in git,
`.craft/` belongs in it: it is the sync state, and a
teammate can push from a clone of the repository. Credentials are never
in the folder.

## Files and their identity

- A file's `$craft` block (a top-level JSON key, a frontmatter key, or a
  script's first-line comment) holds its reference id and, when set, the
  file's own settings (such as whether the GM sees it: see
  [visibility](.craft/instructions/files--visibility.md)) and its designation metadata (a
  map, a game start's setup). Never change the reference id, and delete
  the whole block from a copy you make to start a new file. Change a map,
  a game start or a place's relations with their commands (below), not in
  the block.
- Move or rename a file with `craft mv <from> <to>`. A shell move
  plus an edit to the moved file looks like a delete and a new file: the
  old one goes to the trash and every link to it breaks.
- Files an installed package manages are marked `"source": "package"` in
  `.craft/index.json`. They are read-only here: change them
  in the app.
- A new file needs only a valid name and an extension from the project's
  types. `craft status` gives it a reference id, and the push
  creates it. A new folder pushes as a folder.

The rules for content are in [files](.craft/instructions/files--content.md).

## The loop

1. `craft status --remote` shows what changed here and in the app,
   and lists open conflicts.
2. `craft pull` brings down the app's changes: files, file types,
   settings and these docs. Files changed only in the app are updated in
   place. A file changed in both places opens a conflict (below). When a
   type's schema changed, the pull names it: check your files of that
   type.
3. Edit the files.
4. `craft check` runs the server's checks on your computer, with no
   network.
5. `craft push -m "what changed"` sends every change as one batch.

**Exit codes.** Every command exits 0 when it worked, 1 when it failed
(a conflict, a rejected push, the network) and 2 when it refused (bad
arguments, a push it stopped before sending). Go by the code, not the
wording.

**How a push goes.** The CLI first checks the batch itself and fetches
the server's list of versions. Anything it can catch it refuses before
sending ("Push refused", exit 2). The server then checks every change
and, by default, saves all or nothing ("Push rejected", exit 1), listing
every failure at once. After a successful push you don't need to pull.
Some files are rewritten in place and reported as `normalized by server`
(references and mentions in their stored form): that is expected.

**Flags that change a push:**

- `--include-types` sends file type changes. A plain push leaves them
  waiting.
- A path or folder after the command pushes only those files. Settings
  and type changes wait, and a scoped push can't carry types.
- `--dry-run` shows the plan and sends nothing.
- `--partial` saves the changes that pass and reports the rest. It
  doesn't split a batch that is too big.
- `--force <path>` saves your copy over a newer one in the app. The
  server keeps the version it overwrote, but use it only when the creator
  wants their local copy to win.

## Conflicts

A pull never writes into a file you changed. When a file changed here
and in the app, the app's copy is saved beside yours, the conflict is
recorded, and the pull exits 1. A push refuses while a conflict is open.

| Kind | What happened |
|---|---|
| `edit_edit` | Changed here and in the app. The app's copy is saved beside yours as `<Name>.<type>.remote.<ext>`. |
| `edit_delete` | Changed here, deleted in the app. An empty `.remote.deleted` marker sits beside the file: resolve keeps yours, checkout deletes it. |
| `delete_edit` | Deleted here, changed in the app. Resolve keeps the delete, and the next push deletes their version too; checkout brings the app's copy back. |
| `add_add` | A new file here and a new file in the app at the same path. Resolve pushes your content as a change to the app's file; checkout takes theirs. |
| `move_move` | Moved here and in the app to different places. There is no sidecar: resolve keeps your place (the next push moves it), checkout takes the app's. |
| `settings` | The project settings changed here and in the app. The app's copy is `.craft/project.remote.json`. |

To settle one:

1. Read your file, the `.remote.` file beside it and, when it helps, the
   last synced copy in `.craft/base/`.
2. Make your file what it should be. Merge both sides' changes; don't
   just pick one unless that is what the creator wants.
3. `craft resolve <path>` keeps your file as it now is, removes the
   sidecar, and lets the next push through. `craft checkout <path>`
   takes the app's side instead.
4. Push.

## What the CLI refuses before sending

| Refusal | What it means |
|---|---|
| `scan_errors` | A file can't be read: bad JSON or YAML, an unknown type extension, or a reference id two files share. It blocks the whole push, even `--partial`. |
| `ambiguous_renames` | A missing file could be any of several new ones. Move it with `craft mv` instead. |
| `stale_files` | The app has newer versions of files you changed, or a conflict is still open. Pull, merge, push again (or `--force <path>`). |
| `stale_file_types` | With `--include-types`, a type you changed was also changed in the app since your last sync. Pull (your type edits are kept), then push again. |
| `package_managed_edits` | You edited files that belong to a package. |
| `new_file_types` | New files use a type made here, which a plain push doesn't send. Add `--include-types`. |
| `creates_of_new_types` | New files of a type made here need `--include-types`, to push the type with them. |
| `invalid_project_settings` | `.craft/project.json` doesn't match its format. |
| `invalid_flow_manifest` | The prelude or a creation flow is not a valid flow: a missing start step, an edge to nowhere, a repeated id. |
| `invalid_push_paths` | A path can't be sent as it is written. |
| `too_many_ops` | More changes than one push can carry. Push in parts. |
| `pathspec_unmatched` | A path you named matches nothing in the workspace. |
| `nothing_to_push` | The working tree matches the last sync. |

A push also refuses while a conflict from an earlier pull is open
(`open_conflicts`), unless you pass `--force` for that path, and a push
of named paths can't take `--include-types`.

## What the server turns down

| Code | What it means |
|---|---|
| `version_conflict` | Someone saved the file since your last pull. Pull, merge, push again. |
| `validation_failed` | A change fails a check: its type's schema (the error lists each field), a mention that matches no file, or an image not stored by Craft. Fix what it names and push again. |
| `path_taken` | A file or folder already sits at that path. Pick another name. |
| `reference_id_taken` | Another file in the project already has that reference id. Pull; if this file is a copy, delete its `$craft` block. |
| `not_found` | The file, folder or type no longer exists on the server. Pull to catch up. |
| `package_managed` | The file belongs to an installed package and is read-only through sync. Change it in the app. |
| `file_type_changed` | The file's type changed in the app since your last pull. Pull to refresh the schemas, check the files, push again. |
| `types_not_included` | The batch changes a file type without `--include-types`. |
| `folder_not_empty` | A folder you deleted still holds files in the app. Pull to see them, then delete or move them too. |
| `settings_hash_mismatch` | The project settings changed in the app since your last pull. Pull, merge `project.json`, push again. |
| `schema_hash_mismatch` | The file type changed in the app since your last pull. Pull, redo the change, push again. |
| `files_fail_new_schema` | Files of the type fail the new schema. The error lists them: fix the files first, or loosen the schema. |
| `duplicate_slug` | A new type's slug already exists in the project. Pull to adopt it, or name yours differently. |

A schema change is checked against every existing file of the type. A
push that changes a type and its files together is checked as one.

## What a push lets through

A push saves these, at most with a warning, so check for them yourself:

- **Values under computed fields** are dropped without a word.
- **A reference slug that matches no file** is saved as a draft, unlinked
  until a file with that slug exists. A mention in Markdown that matches
  nothing is refused.
- **Frontmatter keys other than `name`, `description` and `image`** are
  dropped (with a warning).
- **The GM instructions** (`settings.gameOptions`) are
  checked for shape only. The app's editor
  checks more, and refuses any later edit there until they pass.
- **A script with problems** is saved, and the GM skips it until it's
  fixed.
- **A flow's step `data`** isn't checked: a wrong value saves, then shows
  wrong.
- **Layout problems already in the stored layout** are kept; only new
  unknown components or values are refused.

`craft check` warns about these, fails on a broken script, and
doesn't check a flow step's `data` either.

## Checking before you push

`craft check` runs these checks on the working tree:

| Check | Result | What it covers |
|---|---|---|
| `file-parsing` | Fails | Every file can be read: valid JSON, YAML frontmatter and a known type extension. A push refuses the whole batch while one can't. |
| `file-types` | Fails | Each type's schema, expressions, reference targets, layout structure and creation flow, as the server checks a type change. |
| `content-schema` | Fails | Every JSON file against its type's schema, as a push checks it. |
| `scripts` | Fails | Each script parses and defines itself correctly. A push saves a broken script, but the GM skips it. |
| `script-card-limits` | Warns | A card whose written-out parts alone, before any data, come near 32 KB or 200 elements, or past them. A card over a limit shows players the default card, and fails a button press. |
| `script-card-classes` | Warns | A card `className` with a class a card can't count on: an arbitrary value such as `delay-[650ms]`, or a motion class Craft doesn't ship such as `delay-12000`. Either most likely does nothing. The warning says where to ask for a class your card needs. |
| `script-versions` | Warns | Scripts on an older script API version, which `craft scripts upgrade` moves, and any on a newer version than the CLI knows. |
| `project-settings` | Fails | `.craft/project.json` and its prelude flow match their format. |
| `root-map` | Fails | A root map, when set, points at a file that exists. |
| `reference-ids` | Fails | No two files claim the same reference id (a copy that kept its `$craft` block). |
| `layout-catalog` | Warns | Unknown components and prop values in layouts. A push refuses the ones the stored layout didn't already have. |
| `layout-size` | Warns | Layouts over 1 MB or with images embedded as `data:` URLs, which a push refuses when they are new. |
| `computed-field-values` | Warns | Values written under computed fields, which a push drops. |
| `dangling-references` | Warns | Reference slugs that match no file, which save unlinked. |
| `sync-metadata` | Warns | Unknown or malformed `$craft` fields, and frontmatter keys the server never stores. |
| `game-options` | Warns | The GM instructions (`settings.gameOptions`) as the app's editor checks them, and a world with none of its own. |

A failure means the push would be refused, or the thing would not work
(a script the GM can't run); it exits 1. A warning means the push will
pass but the result probably isn't what you meant. Fix both, or tell the
creator why you left a warning.

`craft project-completeness` is a different report: how far the
whole world is from fully playable (cover, maps, game start, GM
instructions, images, descriptions). Run it after building a whole
world, not after a small edit. Its findings are suggestions.

## What isn't a file

Some parts of a world are not edited as files. Most of these commands
read and write the server directly, so the file they belong to must be
pushed first. Read the current value before you set one: it may have
changed in the app. A map, game start or relation set this way needs no
pull after (the CLI updates its sync state), but image expressions and
cutouts change the file in the app: pull after them. Image generate and
upload only print an image object to paste into a file, and a new file
type is written here and pushed with `--include-types`.

| What | Command | Read first |
|---|---|---|
| A location's map, its pins, areas and exits | `craft map get`, `craft map set` | [Maps](.craft/instructions/maps.md) |
| A game start's setup and playable characters | `craft meta get`, `craft meta set-game-start` | [Game starts](.craft/instructions/game-starts.md) |
| How places relate off the map, and transports | `craft meta link`, `craft meta unlink`, `craft meta set-transport` | [Linked locations](.craft/instructions/place-relations.md) |
| Pictures, expressions and cutouts | `craft image generate`, `craft image upload`, `craft image expressions`, `craft image cutouts` | [Generating images](.craft/instructions/images--generating.md) |
| Voices for characters and the GM | `craft voices` | [Project settings](.craft/instructions/project--settings.md) |
| The world's music: tracks, their tags, where each plays, the song bank | `craft music` | [Music in a workspace](.craft/instructions/music--in-a-workspace.md) |
| Visual novels | `craft vn` | [Visual novels](.craft/instructions/visual-novels.md) |
| Releases | `craft publish`, `craft releases` | [Releases](.craft/instructions/publishing--releases.md) |
| A file's history | `craft log <path>` | [Versions](.craft/instructions/files--versions.md) |
| A new file type | `craft type new` | [File types](.craft/instructions/file-types.md) |
| A zip or a single file from elsewhere | `craft import` | [Import and export](.craft/instructions/import-and-export.md) |
| A GM turn's record, by its request id (a pasted UUID is most likely one) | `craft turn <requestId>` | [Debugging a GM turn](.craft/instructions/debugging-a-gm-turn.md) |

A workspace holds the world, not its games. A game's current state, its
GM instructions and its picks are changed in the app or by Orbit in that
game's chat, as are installed packages' files and the instructions for
Orbit.

## Working alongside the app

- Pull before you start and push when a piece is done. Orbit's and the
  creator's edits in the app arrive with the next pull.
- The app's visual novel editor saves its whole copy and overwrites a
  push: ask the creator to close the story there while you work on it.
- A release is made from what is on the server, not your working tree:
  push first. Never pass `--public` (a release or a visual novel) or
  `--credits` unless the creator asked for it in this conversation.

## Building a whole world

When the creator asks you to build a world rather than change one, read
[building a world](.craft/instructions/building-a-world.md) first. Set the art direction
(`settings.imageStyleInstructions` in `.craft/project.json`)
before generating images: it is added to every prompt. Scope the work to
what the creator asked: a lore bible with no game layer is finished
without maps or a game start. Run `craft project-completeness` at
the end and tell the creator which findings you left on purpose. For one
change across many files, see [bulk work](.craft/instructions/bulk-work.md).

## Without the CLI

If the CLI is missing or can't sign in (signing in needs a browser on
this computer), keep editing: every file here is plain text. The creator
can then zip the whole folder, `.craft/` included, and
import it into the project in the app, with the same checks as a push and
a preview first. An import never deletes or moves anything (rename a file
by its `name` field), and it can't do what the commands above do: tell the creator exactly which of those
steps are left. See [import and export](.craft/instructions/import-and-export.md).

## When the CLI fails

- An error about `.craft/workspace.json` or another sync
  file (`unrecognized_keys`, `invalid_shape`) means the CLI is older than
  the clone. Update it
  (`npm install -g @craftrpgs/cli@latest`); never edit the sync files to suit it.
- A command that says a newer CLI is out stops until it is updated.
- Report a CLI problem once, then carry on with the work. Don't spend the
  session diagnosing it.

## Limits

| Limit | Value |
|---|---|
| Changes in one push | 500 |
| Size of one push | 25 MB |
| Images generated, per account per 24 hours | 200 |
| Reference images per generation | 3 |
| Size of an uploaded image | 10 MB |
| Images uploaded, per account per 24 hours | 50 (1,000 with a subscription) |
| Versions one history lookup shows | 20 by default, up to 100 |
