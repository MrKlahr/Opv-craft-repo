# The Craft CLI

The Craft CLI is a command, `craft`, that keeps a Craft project in
sync with a folder on your computer, the way git keeps code in sync. You
clone a world, edit its files with any editor or coding agent, and push
the changes back. Every push goes through the same checks and the same
version history as an edit in the app, so a push can be undone like any
other change. Because a cloned project is plain files in folders, any
tool that edits files can work on your world.

## How it is used

- **The loop is three commands.** `craft clone` brings a project
  down, `craft status` shows what you changed, and
  `craft push` sends it back. `craft pull` brings down what
  changed in the app since. Everything else is a variation on those.
- **A project becomes a folder.** Each file is a file on disk, named
  `<Name>.<type>.json` (`.md` for a Markdown type, `.js` for a script), in
  real folders that mirror the project's. A Markdown file starts with YAML
  frontmatter (its name, and optionally a description and image); a JSON
  file must match its type's schema. Each file also carries a small
  `$craft` block that holds its identity. Project settings, file types,
  sync records and the guides for coding agents sit in
  `.craft/`. The clone also writes `AGENTS.md` and
  `CLAUDE.md`, so a coding agent opened in the folder knows how to work
  on the project.
- **Some things go straight to the server.** Maps, game start setup,
  playable characters, linked places and transports are not part of a
  file's content. Their commands read and write the project directly, and
  the file they belong to must be pushed first. Images are generated or uploaded
  by command too. Visual novels are separate documents with their own
  commands.
- **What it doesn't sync.** Games, play history and version history stay
  on the server. A clone is always the project's latest state;
  `craft log` reads a file's history from the server.
- **Who can use it.** Any Craft account. It works on projects you own and
  projects you collaborate on. Only the owner can publish a release, and
  the project list shows only projects you own, so a collaborator clones
  by the project's link.
- **You don't have to use it.** Orbit edits a project inside the app. A
  project can also go out and come back as a zip, with nothing to install
  (see [import and export](.craft/instructions/import-and-export.md)). The CLI syncs both
  ways whenever you like and tracks what changed.

You are in a workspace already. Run the commands yourself, add `--json`
when you read the output, and run `craft help <command>` when you need a
flag this doc doesn't show. How to sync, resolve conflicts and what a push
checks is in [the workspace doc](.craft/instructions/working-in-a-workspace.md).

## Installing it

The CLI runs on Node.js 20 or newer.

1. Install Node.js if you don't have it: the LTS installer from
   nodejs.org, with its defaults. `node --version` shows the version you
   have.
2. Open a terminal: Terminal on macOS, PowerShell on Windows.
3. Install the CLI: `npm install -g @craftrpgs/cli`.
4. Check it: `craft --version` prints a version number.

If the install didn't work:

- **"command not found: craft".** The terminal was open before Node was
  installed. Open a new terminal window and try again.
- **"command not found: npm".** Node didn't install. Run the installer
  again.
- **Permission errors.** npm can't write to its folder. On macOS, don't
  use `sudo`; install Node with the official installer and try again.

**Updates.** Craft accepts only the latest version of the CLI, so every
copy speaks the same protocol as the server. When a newer version is out,
every command that talks to Craft stops and names the update: `npm install -g @craftrpgs/cli@latest`.
Run it and repeat the command.

## Signing in

`craft login` opens your browser to sign in to Craft. The CLI keeps
its credentials on your computer, in `~/.config/craft/`, never in a
project folder, and refreshes them by itself. There are no tokens to
copy: the CLI refuses `--token`. `craft logout` forgets the
credentials on this computer.

Signing in needs a browser on the same computer as the CLI. An agent
running in the cloud can't sign in; it can still edit an unzipped
project, which you bring back with a zip import.

Alpha testers can point a folder at Craft's alpha site instead:
`craft env alpha` pins the folder and everything under it, then
sign in there. A project link from the alpha site clones from alpha in
any folder, and `craft env --clear` goes back to production.

## Getting a project

- **Clone one you have.** `craft projects` lists the projects you
  own with their ids. `craft clone <id>` downloads one into a new
  folder named after it. The project's link from the app works in place
  of the id. Add a folder name to clone somewhere else, or `.` for the
  folder you're in, which may already hold a git repository or dotfiles
  but no other files.
- **Start a new one.** `craft create "My World" --system "<system>"`
  starts a project on a published game system: its file types, rules
  content and GM instructions. `craft systems` lists the systems.
  `craft create "My World" --blank` starts an empty project, with
  no file types and no content. With neither flag, a terminal offers the
  featured systems to pick from.

## Working with a coding agent

A coding agent such as Claude Code or Codex is the fastest way to build
with the CLI. Open the agent in the project folder and describe what you
want: "add five rival factions with leaders and a base each", "give every
location a map". The agent edits the files, checks its work and pushes.

- **It brings its own instructions.** `AGENTS.md` (and `CLAUDE.md` for
  Claude Code) explains the folder and the sync loop. Craft's docs are in
  the folder too, and are installed as skills for Claude Code and Codex,
  so the agent reads the right one when it needs it. `craft pull`
  keeps them current.
- **It can do most of what the app does:** file types and files, GM
  instructions, player options and trackers, game starts and playable
  characters, maps and linked places, images, preludes, the project page,
  visual novels and releases.
- **Any agent that reads `AGENTS.md` works,** from a desktop app or a
  terminal: Claude Code, Codex, opencode, Cursor or Gemini CLI.
- **Image generation is off until you turn it on.** Generating images
  spends your energy, so no script or agent can spend it until you allow
  it: in the app, open Settings, then Integrations, and in the Craft CLI
  card turn on Allow image generation. Generation uses daily energy. To let
  a command spend purchased credits when it passes `--credits`, also turn
  on Allow credit spending. Uploading an image needs neither switch.

## The edit loop

1. `craft status --remote` shows what changed here and in the app.
2. `craft pull` brings down the app's changes. A file changed in
   both places gets the app's copy saved next to it as a `.remote.` file.
   Merge the two, then `craft resolve <path>` to keep yours or
   `craft checkout <path>` to take the app's.
3. Edit the files.
4. `craft check` runs, on your computer, the checks the server runs
   on a push.
5. `craft push -m "what changed"` sends every change as one batch.
   If any file fails, nothing is saved and every error is listed.

File type changes push only with `--include-types`, so a schema change is
never a side effect. To rename or move a file, use
`craft mv <from> <to>`: it keeps the file's identity, so its
history and every reference to it survive.

## Doing it well

- **Pull before you start, push when a piece is done.** Small, frequent
  pushes with a message are easy to read back in the version history and
  rarely conflict.
- **Check before you push.** `craft check` catches what a push
  would reject. `craft project-completeness` reports how complete
  the world is (cover image, maps, game start, GM instructions, images,
  descriptions); its findings are suggestions, so skip the ones your
  world leaves out on purpose.
- **Set the art direction before generating images.** The project's
  image style instructions are added to every generation, so prompts can
  name only the subject.
- **Close the app's editor while you edit the same thing here.** An open
  visual novel editor saves its whole copy and overwrites a push.
- **Ask before anything goes public.** A release is private unless
  `--public` is passed, which also lists the project on Discover.

Never pass `--public` (on a release or a visual novel) or `--credits`
unless the user asked for it in this conversation.

## Mistakes

- **Deleting a file's `$craft` block.** The block is how the CLI knows a
  file renamed in the shell is the same file. Without it the CLI pairs
  renamed files by content, so a file renamed and edited at once looks
  new: the old one is trashed and references to it break. Leave the block
  alone, and move files with `craft mv`.
- **Copying a file and keeping its `$craft` block.** Two files then claim
  one identity. Delete the block from the copy.
- **Editing sync records by hand.** In `.craft/`, edit
  only the project settings, the file types and visual novel files. The
  rest belongs to the CLI.
- **Forgetting `--include-types`.** A plain push leaves file type
  changes waiting, and a push scoped to some paths refuses them: push
  types in their own push.
- **Pushing more than one push can carry.** `--partial` applies what
  passes; it doesn't split a batch that is too big. Push in parts.
- **Setting a map before the file is pushed.** Maps and other app-managed
  data need the file to exist on the server.
- **An outdated CLI.** Errors about `workspace.json` or other sync
  records mean the CLI is older than the project's clone. Update it; don't
  edit the records.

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

## Command reference

Every command below, with its flags, is what `craft help <command>`
prints. Every command also takes `--json` for output a script can read.
Exit codes: 0 for success, 1 when the work failed (conflicts, a rejected
push, the network), 2 for a usage error or a refusal.

## Commands: signing in

### login

Sign in with your browser. Credentials are stored locally on this machine, one login per environment, and refreshed automatically. Signs in to the environment this folder uses — production, unless `craft env alpha` pinned it or you are inside a project cloned from alpha. --remote picks one explicitly.

```text
Usage: craft login [--remote <production|alpha>]
```

### logout

Sign out — forget the credentials stored on this machine for the environment this folder uses, or the one --remote names.

```text
Usage: craft logout [--remote <production|alpha>]
```

### env

With no argument: show which environment commands in this folder use, and why. With one: write a one-line .craft-env file in the CURRENT folder that pins it (and everything beneath it) to that environment. --clear removes this folder's .craft-env.

```text
Usage: craft env [production|alpha] [--clear]

Environments: production (www.craftrpgs.com — the default) and alpha
(alpha.craftrpgs.com, for alpha testers). Pasted project URLs pick their own
environment, and a cloned project always syncs with the environment it was
cloned from.

Getting started on alpha:
  craft env alpha
  craft login
  craft clone https://alpha.craftrpgs.com/projects/<id>
```

On production you never need it. It only pins a folder to the alpha site.

## Commands: getting a project

### projects

List every project your account owns (name, id, last update, file count) — newest activity first. Clone one with `craft clone <projectId>`.

```text
Usage: craft projects
```

### systems

Browse published game systems — projects that ship file types, rules content, and GM instructions for other projects to build on. The featured row is curated; everything else is the community catalog, newest publish first.

```text
Usage: craft systems [query] [--tag <tag>]... [--community] [--limit <n>] [--json]

[query] matches name, system label, description, and author. --tag keeps
only systems carrying every given tag (repeatable). --community lists the
community catalog alone. Long listings page with --cursor <cursor>, printed
at the end of each page (--json carries it as communityNextCursor).

Start a project from a system: craft create "My World" --system <id|name>.
```

### create

Create a new project on the server and clone it into [dir] (defaults to a new folder named after the project; "." uses the current directory — pre-existing dotfiles like .git/ are fine).

```text
Usage: craft create <name> [dir] [--system <id|name> | --blank] [--description "..."]
       craft create .           (create here, named after the current directory)

New projects usually build on a published game system — a project shipping
file types, rules content, and GM instructions to start from:

  --system <id|name>  clone that system as your starting point
                      (browse them with `craft systems`)
  --blank             start with an empty project — no file types, no
                      content; author your own with `craft type new` and
                      push them with --include-types (--empty is an older
                      alias)

With neither, an interactive run offers the featured systems as a picker;
scripts and agents must pass --system or --blank explicitly.

Examples:
  craft create "My World" --system "Ashes RPG"  # build on a system
  craft create "My World" --blank               # creates ./my-world/
  craft create "My World" my-dir --blank        # creates ./my-dir/
  craft create "My World" . --blank             # into the current directory
  craft create . --blank                        # here, named after the dir
```

### clone

Download a project as a local workspace. Accepts a project id or a pasted project URL; a URL clones from the environment it came from (an alpha.craftrpgs.com link clones from alpha). [dir] defaults to a new folder named after the project; pass "." (or any path) to choose the destination. The target may already hold entries the workspace ignores (.git/, .gitignore, other dotfiles), but nothing the snapshot would mix with or overwrite.

```text
Usage: craft clone <projectIdOrUrl> [dir]

Examples:
  craft clone <id>              # into ./<project-name>/
  craft clone <id> my-dir       # into ./my-dir/
  craft clone <id> .            # into the current directory
```

A project you collaborate on isn't in `craft projects`: clone it by
its link.

## Commands: the edit loop

### status

Show how the working tree differs from the last sync. --remote also fetches the remote index and reports drift/conflicts (needs auth). --json prints changed entries only; add --full for every tracked file plus the ledger.

```text
Usage: craft status [--remote] [--full]

In --json output, "remoteChecked" reports whether THIS invocation queried
the remote index (true only with --remote) — it is not "does this workspace
have a remote", so a false value never means the remote is gone, only that
it was not consulted. "hasRemote" is a deprecated alias with the same value.
```

### diff

Show content changes against the last synced base (all files, or one path).

```text
Usage: craft diff [path]
```

### pull

Apply remote changes to the working tree. Conflicting files get a .remote.* sidecar next to them — resolve with `craft resolve` (keep yours) or `craft checkout` (take remote). Also refreshes file types and the server-provided agent instructions.

```text
Usage: craft pull
```

### push

Send local changes as one transactional batch (all-or-nothing by default; --partial applies what it can, per-op — it does NOT split a batch over the server's 500-ops-per-push cap; when you hit that cap, push in smaller chunks yourself). Locally edited file types never push implicitly — they ride as a note until you push them with --include-types. --force <path> makes your version win a conflicted file. --dry-run shows the op list without pushing (and composes with pathspecs).

```text
Usage: craft push [path ...] [-m <message>] [--dry-run] [--partial] [--include-types] [--force <path>]

Pathspecs scope the push. Each [path] is a workspace-relative file path or
directory prefix — "Handbook" and "Handbook/" both mean everything under
/Handbook. When given, only content file ops (create/update/delete/move)
whose path matches are pushed; folder creates/deletes under a matched path
ride along. Project settings changes are left pending (the push says so
when settings drift exists), and --include-types is refused: type changes
have no path — push types in a separate, unscoped push. A pathspec that
matches no pending change is an error (typo protection) before anything is
sent. Conflicts and package-managed edits outside the scope don't block a
scoped push; scan errors and ambiguous renames anywhere still do. The
batch stays atomic for what IS included, and only pushed files advance in
the ledger. With --json, scoped pushes carry a "scope" field.
```

The server keeps every overwritten version, so `--force` never loses
data. See [file versions](.craft/instructions/files--versions.md).

### resolve

Mark a conflicted file resolved with YOUR version winning; deletes the .remote.* sidecar. Push afterwards.

```text
Usage: craft resolve <path>
```

### checkout

Resolve a conflicted file by taking the REMOTE version (overwrites your local copy, deletes the sidecar).

```text
Usage: craft checkout <path>
```

### mv

Rename/move a file while keeping its identity (history, references). The move is recorded in the ledger and pushed as a move op on the next `craft push`; editing the file's content before pushing is fine.

```text
Usage: craft mv <from> <to>
```

### log

Show a tracked file's version history from the server, newest first: version id, timestamp, and the push message (or "(edited in the app)" for in-app edits). Marks the current server version and the version your working copy is based on. --limit defaults to 20, max 100.

```text
Usage: craft log <path> [--limit <n>]
```

## Commands: checking your work

### check

Validate the workspace — a deterministic, LOCAL-ONLY lint (no network) running the same checks the server runs when a push or CDF import lands, so invalid work fails here instead of as a push rejection later. One line per check with pass ✓ / warn △ / fail ✗: file parsing, file type schemas (JSON-Schema shape, expressions, reference targets, layouts, creation flows), every JSON file against its type schema (the push-time validation), project settings, the root-map pointer, duplicate referenceIds, plus warnings push tolerates (stored computed-field values, dangling reference slugs, sync-metadata issues, GM instructions the app's GM Instructions editor would refuse to save).

```text
Usage: craft check [--json]

Exit codes: 0 = no failures (warnings allowed) · 1 = one or more failures ·
2 = usage error. Run it after schema or content edits and fix every
failure — the server rejects them at push. For the worldbuilding quality
bar (images, descriptions, cross-links), run `craft project-completeness`.
```

It also warns when GM instructions break a limit the app's editor
enforces: a push accepts them, but the app won't save an edit to them
until they're fixed. See [GM instructions](.craft/instructions/gm-instructions.md).

### project-completeness

Report the project's completeness against the worldbuilding quality bar — a deterministic, LOCAL-ONLY checklist (no network): art direction, cover image, root map, cross-links, page copy, game start, GM instructions (settings.gameOptions), image coverage, descriptions, scratch files, and unpushed changes.

```text
Usage: craft project-completeness [--json]

Everything here is a RECOMMENDATION, not a requirement: a project may omit
images, maps, or a game start on purpose. Fix warnings or consciously
accept them per the project's intent (tell the user which you accepted).
The exit code is always 0 (2 for usage errors) — hard validation is
`craft check`. Server-side per-file metadata (context visibility, GM
trigger configs, playable flags) is not visible locally — spot-check those
with `craft meta get <path>`.
```

### world-check

Check the world the way the app's assistant does before an audit — a deterministic, LOCAL-ONLY report (no network) in two parts: what the world still carries that Craft has replaced (the GM engine, old formulas, values a schema dropped, old instruction files, map scales, game starts), and what makes the GM's context heavier or less reliable than it needs to be (GM instruction size and shape, triggers, key fields, sheet size, empty descriptions, exits, tokens, maps linked to no other place, whether a game start is complete). Each finding names the doc in .craft/instructions/ that fixes it; --json prints the report as data, with its "samples" (the files worth opening, picked by code) and its "parts".

```text
Usage: craft world-check [--json | --part <name>]

--part <name> prints one part of the world's GM instructions or scripts in
full, as Markdown, with each player option on its default pick:
always-on (the always-on text as the GM's prompt holds it, then every
player option with every choice), situational, procedures, trackers,
scripts (names, descriptions and inputs, not code). A part longer than
45,000 characters is split into numbered parts (situational-1,
situational-2, ...); its plain name then prints the list of them.

Findings are advice: the exit code is always 0 (2 for usage errors). What
code can't judge (wording, whether rules agree) is listed under "Not
checked" — read those parts yourself.
```

### gm-defaults

Show Craft's default GM instructions and player options the GM still gets in this world. LOCAL-ONLY (no network), and it changes nothing.

```text
Usage: craft gm-defaults [--json]

.craft/project.json holds only what the world changed of Craft's defaults
(settings.gameOptions), so reading that file shows none of the rest. Run
this before writing or reviewing GM instructions, so a new rule doesn't
repeat or argue with a default. Each one is marked as Craft's text or as
reworded by this world; one the world removed is not listed. To change or
remove one, write it by its id under settings.gameOptions.platform (see
.craft/instructions/gm-instructions--craft-defaults.md), never as a copy
among the world's own.

--json prints the same as data.
```

## Commands: file types

### type

Scaffold a new file type at .craft/file-types/<slug>.json. Edit its schema, create files as <Anything>.<slug>.json, then push everything together with `craft push --include-types`. Valid designations: "character", "location", "gm_instructions", "game_start" — most types need none.

```text
Usage: craft type new <Name> [--markdown] [--designation <token>]
```

See [file types](.craft/instructions/file-types.md) for schemas.

## Commands: scripts

### scripts

Every script records the script API version it is written for, in its `// $craft` first line. `craft scripts` lists each script's version (↑ marks one on an older version; it keeps running as written).

```text
Usage: craft scripts [--json]
       craft scripts upgrade [path] [--dry-run] [--json]
       craft scripts test <path> [--input <json|file>] [--scene <json|file>] [--as <character>] [--press <action> [--params <json|file>]] [--json]

`craft scripts upgrade` moves scripts to the latest version on disk: a
script path, every script under a folder, or all of them. It rewrites what
it can prove from the source (renamed options, keys and values) and
records the new version in the header line, keeping your
formatting. What it can't rewrite (options built in a variable or spread
in) is listed by line: change those by hand, run `craft check`, then
`craft push` sends the new source and version together. --dry-run lists
the changes and writes nothing.

`craft scripts test <path>` runs one script as a dry run, as the script
editor's Test tab does: its source on disk (saved or not), against this
world's files as the server has them. Nothing is saved. The script must be
pushed once (a new one: push it first).

  --input <json|file>   run()'s input, as a JSON object ({"target": "Goblin 1"})
  --scene <json|file>   the current state the run reads: place, time,
                        purpose, people (by name, slug or workspace path,
                        with side, details, test values in `fields`, a
                        square on a mock `grid`) and trackers. Without one,
                        no one is there but the --as character, and a roll
                        that names anyone else fails.
  --as <character>      who game.playerCharacter() is: a character's path,
                        name or slug. Always in the scene, as the player.
  --press <action>      then press that button of the run's card, as a
                        player would; it reads the scene as the run left it
  --params <json|file>  the pressed action's input
  --json                the server's whole answer, with the scene after the run

Keep scenes as JSON files in a folder whose name starts with a dot
(`.test-scenes/fight.json`): it is never pushed. The scene's format:
.craft/instructions/scripts--testing.md.
```

## Commands: images and voices

### image

generate: create an image remotely and print the image object to paste into a file's "image" field. Spends the account's energy (or purchased credits with --credits). --ref accepts either a local image file (uploaded first) or a tracked workspace file whose stored image becomes a source image (max 3).

```text
Usage: craft image generate --prompt "..." [--for <path>] [--ref <path-or-image>]... [--model <id>] [--size <id>] [--no-style] [--credits]
       craft image expressions <path> [--only <name>]... [--with-cutouts] [--missing-only] [--credits] [--yes]
       craft image cutouts <path> (--portrait | --expressions) [--only <name>]... [--missing-only] [--credits] [--yes]
       craft image upload <localFile>

Stored image style instructions are composed into the prompt automatically,
so write subject-only prompts: --for <path> applies the named file's type
imageStyleInstructions (the file need not exist remotely yet), otherwise the
project's settings.imageStyleInstructions apply. --no-style sends the prompt
verbatim. The project's defaultImageModel is used when --model is omitted.

expressions/cutouts: generate and persist character visual-novel assets on a
tracked remote file. Without --yes these commands show a no-charge plan and
estimated cost. --missing-only preserves completed assets; --only is
repeatable. Run `craft pull` afterward to update the local workspace.
```

See [generating images](.craft/instructions/images--generating.md) and
[expressions](.craft/instructions/images--expressions.md). Generation spends energy, or
credits with `--credits` (see [energy and credits](.craft/instructions/energy-and-credits.md)).

### voices

List the server's current text-to-speech voices with the ids stored in character JSON files and project GM settings. Run this inside a workspace.

```text
Usage: craft voices [--language <code>] [--gender <female|male>] [--age <young|middle-aged|old>] [--json]

Set a character's optional `voice` field to an id from this list. Set the
Game Master at `settings.gm.voiceId` in `.craft/project.json`. Filters
may be combined; --language uses the catalog code (for example en, fr, or
multilingual).
```

Set a character's `voice` and the GM's voice (`settings.gm.voiceId`) to
an id from this list. See [project settings](.craft/instructions/project--settings.md).

## Commands: music

### music

The world's music, which no workspace file holds, so these commands read and change the server directly — the same actions as the Music page and Orbit's music tool. Tracks are named by the handles `list` prints (night-watch#a1b2c3d4; a title works when it's unique), song bank tracks by the handles `bank` prints. Places are workspace paths of location or game start files ("Places/Old Town.location.json"), pushed first.

```text
Usage: craft music list [--place <path>] [--situation <s>] [--mood <m>] [--untagged] [--words "<text>"] [--limit <n>] [--offset <n>]
       craft music update <track> [--title "..."] [--genre "..."] [--situations <a,b>] [--moods <a,b>]
       craft music update --file <edits.json>
       craft music link <track>... --place <path>...
       craft music unlink <track>... --place <path>...
       craft music set <place-path> <track>...
       craft music set <place-path> --clear
       craft music bank [--genre <key>] [--situation <s>] [--mood <m>] [--words "<text>"] [--limit <n>] [--offset <n>]
       craft music import <bank-track>... [--place <path>]...
       craft music remove <track>... [--yes]

- list: the tracks with their tags and places, and every place's playlist
  in play order. --place, --situation, --mood, --untagged and --words narrow it.
- update: --situations (up to 5, best fit first) and --moods (up to 3, the
  main one first) replace the whole list; "none" clears. --file takes many
  edits: [{ "id", "title"?, "genre"?, "situations"?, "moods"? }].
- link / unlink: every track at (or off) every --place. A place keeps at
  most 100 tracks; a game start has one lobby track, which a link replaces.
- set: a place's tracks exactly, in play order (--clear empties them).
- bank: search Craft's song bank by --genre (a key like heroic-fantasy, or
  its name), --situation, --mood and --words.
- import: bank tracks into the world with their tags; --place links them.
  A world holds at most 100 tracks.
- remove: deletes tracks for good, with their links to places. Without --yes
  it only says what would go.
```

Changes are live at once: a world's music isn't in the workspace, so
there is nothing to push or pull. `remove` deletes for good, and only
with `--yes`. See [music](.craft/instructions/music.md), which links each command's doc.

## Commands: maps and places

### map

Maps are app-managed metadata on location files — they never appear in the working tree, so these commands read/write the server directly (the target file must be pushed). `set` replaces the WHOLE map: get first, edit, set.

```text
Usage: craft map get <location-path> [--json]
       craft map set <location-path> --file <map.json>

Authoring format = the stored MapData shape with conveniences:
- areas/points may use "link": "<workspace path | slug.type | referenceId>"
  instead of fileReferenceId; the CLI resolves it from the ledger.
- element "id"s are minted when omitted; point style defaults are applied.
- required: "aspectRatio" matching the background image (4:3 for a default
  landscape-4-3 generation). background/scale/grid default to null.
- an area/point may carry "exit": a way to another location, e.g.
  {"kind":"stairs","to":"Places/The Inn Upstairs.location.json","direction":"up"}.
  "to" takes a workspace path (or slug.type / referenceId); leave it out for
  the way out to the parent map. `get` prints links and exit "to"s as paths.

The background image URL must be Craft-hosted — generate one with
`craft image generate` (or upload with `craft image upload`) and paste
its url. Set the project's root map by putting the location file's
referenceId (from .craft/index.json) into settings.rootMapFileReferenceId
in .craft/project.json and pushing.
```

See [maps](.craft/instructions/maps.md) for the format, [terrain and walls](.craft/instructions/maps--terrain-and-walls.md)
for where people can't stand, and [exits](.craft/instructions/maps--exits.md) for ways
between places.

### meta

Designation metadata is app-managed and lives outside the working tree; these commands write the server directly (the target file must be pushed).

```text
Usage: craft meta get <path> [--json]
       craft meta set-game-start <game-start-path> --file <json>
       craft meta set-gm-trigger <gm-instruction-path> (--file <json> | --clear)
       craft meta set-playable <character-path> <true|false>
       craft meta set-transport <location-path> (--file <json> | --clear)
       craft meta link <location-path> <other-location-path> --file <json>
       craft meta unlink <location-path> <other-location-path>

set-game-start JSON: { "startingLocation": "<path|slug.location|null>",
  "startingCharacters": ["<path|slug.character>", ...],
  "opening": {"kind":"static","message":"..."} or {"kind":"dynamic","prompt":"..."},
  "openingInstructions": "...", "displayOrder": 0,
  "currentState": { "people": [{ "character": "<path|slug.character>", "side": "ally|enemy|neutral",
      "area": "...", "hidden": {"how":"unseen|sensed|disguised","as":"..."}, "note": "..." }],
    "purpose": "...", "objectives": ["..."],
    "trackers": [{ "key": "time", "on": true, "fields": [{ "kind": "text", "text": "Dusk" }] },
      { "key": "<tracker key>", "on": true, "fields": [{ "kind": "count", "value": 2 }] }] },
  "gmNotes": "..." }
  (currentState and gmNotes: the current state the game opens
  with and the facts it reads on its first turn instead of looking them up; the
  time it opens at is the Time tracker's, key "time")

set-gm-trigger JSON (triggered GM rules; name ≤120 / body ≤500 chars):
  {"triggerKind":"narrative","triggerPhases":["post_player_message"]}
  or {"triggerKind":"tool","toolEvents":["update"],"fileTypeSlugs":["character"]}

set-transport JSON (a location that carries people; its deck plan is its map):
  {"kind":"ship","travels":"water","speed":{"value":6,"unit":"knots"},"capacity":40}
  kind: ship|boat|airship|wagon|caravan|carriage|train|car|bus|plane|mount|other

link JSON — how <location> relates to <other>, the shape `meta get` prints
under linkedLocations (it replaces whatever lay between the two):
  {"relation":"part_of","way":{"kind":"stairs","direction":"up"}}
  relation: same_place (both parts of "in": "<path>") | contains (other is part
  of location) | part_of (location is part of other) | separate (needs "way") |
  other (needs "words": "is the Shadowfell reflection of", "wordsFirst":
  "location"|"other"). way: {kind, direction from location, oneWay:
  "there"|"back", locked, hidden, when, requires, label, distance, time}.
  A location is inside at most one place and never inside itself; linking can
  move a place in or out of another. unlink removes everything between them.
```

See [game starts](.craft/instructions/game-starts.md) for `set-game-start` and
[linked locations](.craft/instructions/place-relations.md) for `link`, `unlink` and
`set-transport`. The GM's triggers live in the
[GM instructions](.craft/instructions/gm-instructions--triggers.md).

## Commands: visual novels

### vn

A visual novel is a paged story readers click through: a backdrop, a text box, the speaker's cutout standing on the stage. Each story is ONE JSON document, edited whole:

```text
Usage: craft vn list [--mine | --project <id>] [--json]
       craft vn create ["Title"] [--project <id> | --personal] [--out <file>] [--json]
       craft vn pull <id | file> [--out <file>] [--force] [--json]
       craft vn check <file> [--json]
       craft vn push <file> [--dry-run] [--force] [--json]
       craft vn publish <id | file> [--unlisted | --public | --private] [--json]
       craft vn assets <id | file>

  create   Start a story (inside a workspace: in its project, unless
           --personal) and pull it straight into a file.
  pull     Write a story to <slug>.vn.json — in .craft/visual-novels/
           inside a workspace, else the current directory. Refuses to
           overwrite edits that were never pushed (--force does).
  check    Validate the file locally: the schema, unknown fields, and
           references (cast ids, expression ids, chapter/music pages).
  push     Check, then save the file as the story's draft. Refuses when
           the story changed on the server since the pull (--force
           overwrites it); rewrites the file with what was stored.
  publish  Freeze the draft as the version readers get. --unlisted shares
           it by link, --public also lists it on Discover (ask the user
           first), --private takes it down.
  assets   Print the cast and backdrops of the story's project (or game)
           and your studio's music, as entries ready for document.assets.
  list     The stories in this workspace's project (--mine: all of yours).

Edit only "title", "description" and "document"; leave "$craft" alone.
Close the story in the app's editor while the CLI edits it — the editor
saves its whole copy and would overwrite a push (push refuses if it did).
```

See [visual novels](.craft/instructions/visual-novels.md) for the story format.

## Commands: reading a GM turn

### turn

Show what one GM turn sent to the model, exactly as recorded when the turn ended: the system prompt (Craft's instructions, the world's GM instructions and options, the trackers) and the message array (the context the turn opened with, then every thinking step, tool call, tool result and the reply). Use it to find out why the GM did something, or which instruction made a turn go wrong. Get the request id from a GM message's menu in the app ("Copy request ID"); a UUID a user pastes with no explanation is most likely one. Only turns of games you play.

```text
Usage: craft turn <requestId> [--search <text>] [--prompt [--offset <n>]] [--messages <from>[-<to>]] [--part <message>:<part> [--offset <n>]] [--json]

With no flag it prints an overview: the game and the world it was started
from, the GM's model and harness, its model calls, time and token usage,
then the prompt's headings with their character offsets, and every message
on one line with its index.
  --search <text>     every place the text appears (case-insensitive), in
                      the prompt (under which heading) and in each message
  --prompt            the system prompt from --offset (default 0), 20k
                      characters at a time
  --messages <a-b>    messages a to b (or one index) in full; a part longer
                      than 8,000 characters is cut, saying where to read on
  --part <m>:<p>      part p of message m from --offset (default 0), 20k
                      characters at a time: the rest of a cut part, or
                      where a search hit ("part 0 @12345") points
  --json              the whole record as JSON

Examples:
  craft turn 866ed0cc-36fe-48f8-85a3-58928ede9739
  craft turn 866ed0cc-36fe-48f8-85a3-58928ede9739 --search "turn order"
  craft turn 866ed0cc-36fe-48f8-85a3-58928ede9739 --messages 64-70
```

See [debugging a GM turn](.craft/instructions/debugging-a-gm-turn.md) for reading a turn
and finding why the GM did something. A UUID pasted with no explanation
is most likely a turn's request id.

## Commands: releases and imports

### publish

Snapshot the project's current SERVER state as a numbered, immutable release (the project-level version checkpoint; pushes only version individual files). Unpushed local changes are NOT included — push first. Private by default. --public ALSO makes the project publicly visible on the discover page — agents: only pass it with the user's explicit approval.

```text
Usage: craft publish [-m <notes>] [--name "..."] [--public]
```

See [releases](.craft/instructions/publishing--releases.md).

### releases

List the project's releases, newest first, marking the latest.

```text
Usage: craft releases
```

### import

Apply a Workspace CDF zip onto a project you own. The zip is another checkout of this project — typically someone's clone of their own fork, edited locally and zipped up (including .craft/). Files match by referenceId, the identity that survives project cloning, so:

```text
Usage: craft import <workspace-cdf.zip | file.json | file.md> [--dry-run] [--overwrite] [--include-types] [--include-settings] [--exclude <referenceId>] [--exclude-setting <key>] [-m <message>] [--project <id>]

- their edits update your copies of the same files,
- files they created are created here keeping their referenceId (mentions
  and reference fields keep working),
- files that changed on BOTH sides since the fork are conflicts: listed and
  left untouched unless --overwrite (their version wins; yours stays in
  version history).

Imports never delete or move your files, and never modify package-managed
content. File type changes from the zip apply only with --include-types
(missing types are created, drifted types updated — the server revalidates
existing files against schema changes). Project settings changes from the
zip's .craft/project.json apply only with --include-settings; without it,
differing settings are listed but left untouched. Every field of
project.json is diffed and applied individually: name, description, tags,
and settings.* — theme, image, projectIcon, attribution, gameSystemName,
headlineLabel, headline, body, authorsNotes, gallery, galleryLayout,
isClonable, hideHeroTitle, imageStyleInstructions, autoImageGeneration,
defaultImageModel, gmToolSettings, rootMapFileReferenceId, preludeFlow, gm,
playerHandbook, builderManual.

--dry-run shows the full plan without writing. --exclude <referenceId>
skips individual rows from the plan (repeatable, or comma-separated; get the
ids from a --dry-run --json plan). --exclude-setting <key> vetoes a single
settings change, named exactly as the plan's rows are keyed (e.g.
settings.preludeFlow, settings.playerHandbook). Runs inside the target
project's workspace, or anywhere with --project <projectId>. The apply is
one atomic batch: on any per-file failure (409) nothing is written and every
failure is listed. Exits 1 while conflicts or failures remain.
```

See [import and export](.craft/instructions/import-and-export.md).
