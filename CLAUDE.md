# One Piece: Valor — Craft workspace

.

This folder is a **checkout** of the Craft project **One Piece: Valor** (`projectId: 01a18653-7440-7a14-9343-ee80eb423c31`) from https://api.craftrpgs.com. Edit the files with any tools — nothing about editing requires the `craft` CLI. Two ways to get changes back into Craft (details under "Syncing changes back"):

- **The `craft` CLI (recommended)** — incremental `status → pull → edit → push` with validation, conflict detection, and extra authoring commands.
- **Platform import (no CLI)** — zip this folder (`.craft/` included) and import it in the Craft app under **Project settings → CDF Import / Export**. Same server-side validation as a push, with a full preview before anything applies.

## What you are building

Craft is a system-agnostic AI RPG platform: creators can build any kind of
TTRPG instead of relying on hard-coded support for a particular ruleset. A
finished project should give players a compelling experience that looks and
feels like a visual novel while preserving the freedom, rules, and
improvisation of a tabletop RPG.

This workspace is the game's shared model. Files hold the world's content and
changing state; file types are reusable blueprints; schemas define what data
means and what may be written; layouts define how that data appears to people.
During play, the Game Master is an AI agent that follows the world's GM
instructions, reads the project context, and reads or updates these files as
the fiction changes. Where those instructions live depends on which GM runs the
world, `settings.gmEngine` in `.craft/project.json`:

- `"v2"` — GM Harness 2 reads the world instructions and player options in
  `settings.gameOptions` and ignores `gm_instructions` files. Read
  `.craft/instructions/gm-instructions.md` before changing them.
- No `gmEngine` key — the original GM (v1) reads the `gm_instructions`
  files and their triggers (`gm-engines.md`). Upgrading it to GM
  Harness 2 is done from here: translate those files into
  `settings.gameOptions` and set `"gmEngine": "v2"` in the same push
  (`gm-engines--moving-to-v2.md` has the steps).

There is no universal built-in quest, economy, or campaign-state system (GM
Harness 2 keeps the story's memory, the scene, turn order, clocks and
objectives itself; the original GM has none of these): when a game needs one,
define its behavior in GM instructions and its durable state in suitable
schemas and files. On GM Harness 2, what the world keeps count of for the
player to watch (Heat, a chase, standing with factions) is a tracker in the
GM's current state, defined in `settings.gameOptions`
(`gm-engines--moving-to-v2.md`, "Trackers"), not a file.

## What is here

- **Working tree** — the files you edit. Named `Name.<file-type>.<md|json|js>` and laid out in real folders that mirror the project.
  - `.md` files are markdown with YAML frontmatter (`name`, optional `description`/`image`) followed by the body.
  - `.json` files are JSON objects that must satisfy the schema in `.craft/file-types/<type>.json`.
  - `.js` files are scripts the Game Master can run: the whole file is the JavaScript source, named by its file name. `craft check` reports script errors. A script reads and changes the world's files through `run(input, { game })`; `.craft/types/world.d.ts` declares `game` and every file type's fields, so read it before writing one.
  - Each file carries a small `$craft` block (top-level JSON key / frontmatter key / a script's first-line `// $craft {...}` comment) holding its `referenceId` and per-file settings. Leave it alone; when you copy a file to make a new one, delete the copy's `$craft` block.
- **`.craft/`** — editable project configuration plus machine-owned sync state.
  - `workspace.json` — what this checkout is and where it came from.
  - `index.json` — THE LEDGER: sync bookkeeping — the base version/hash each file was last synced at (identity itself travels in each file's `$craft` block).
  - `project.json` — EDITABLE project settings (name, description, art direction via `settings.imageStyleInstructions`, the Game Master's name and voice, GM v2's rules in `settings.gameOptions`, …). Edit and `craft push` like any file — see `.craft/instructions/project.md`. `settings.gmEngine` (which GM runs the world) moves one way: `"v2"` on a v1 world switches it on push, and a push never moves a v2 world back.
  - `file-types/<slug>.json` — EDITABLE type definitions: each type's JSON Schema + layout, plus its own image generation settings (`imageStyleInstructions`, `showCoverImage`). Pushes with `--include-types`.
  - `base/<fileId>.json` — cache of each file's synced content, used for offline diffs and conflict merges.
  - `types/world.d.ts` — generated TypeScript declarations for scripts (the `game` API and every file type's fields), rewritten on clone, pull and push. Don't edit it.
  - `visual-novels/<slug>.vn.json` — present once you pull a visual novel with `craft vn`: one story per file, EDITABLE (its `title`, `description` and `document`) and sent back with `craft vn push`, not `craft push` — see `.craft/instructions/visual-novels.md`.

## Editing rules

- A file's `name` (frontmatter or JSON `"name"`) is its identity in Craft. If you rename the file, keep the base filename in sync — or move it with `craft mv <from> <to>`, which records the move in the ledger (durable: you can keep editing the file before pushing). (After `craft mv`, the content `name` still holds the old value until `craft push` rewrites it — expected; don't hand-edit it in between.) The MCP `write_file` path basename is also authoritative when editing remotely. **When syncing with `craft push`, never shell-rename a file AND edit its content in the same motion** — rename recovery pairs by content hash, so a changed file becomes delete+create on push: the original is trashed, a new identity is minted, and inbound references silently dangle. `craft mv` first, then edit. (Via platform import this hazard does not exist: matched files keep their identity from the embedded `$craft` block, and imports never move files — rename a record by editing its content `name`.)
- Only use the file type extensions listed below — Craft rejects unknown types.
- Files with `"source": "package"` in `.craft/index.json` are managed by an installed package and are **read-only** through sync; edit them in the Craft app, not here.
- Under `.craft/`, edit only `project.json`, `file-types/*.json` and
  `visual-novels/*.vn.json` as described by their instruction topics
  (in a story file, leave its `$craft` block alone). Never hand-edit `workspace.json`,
  `index.json`, `base/`, the instruction files, or other machine-owned sync
  state unless a `craft` command explicitly tells you to.
- If two files would collide on disk, the export suffixes one with ` (fileId)`. Prefer the original name in the Craft app until sync is fully id-addressed.

## Syncing changes back

Use the CLI loop when the `craft` CLI is installed and authenticated;
otherwise finish the editing work and use platform import. A missing or
broken CLI never blocks the editing itself — everything editable here is
a plain file.

### The sync loop (CLI — recommended)

Authenticate once, then `status → pull → edit → push`. Exit codes:
`0` ok · `1` operational failure (conflicts, push rejected, network) ·
`2` usage/refusal (bad args, plan refused). Two push failure wordings, both
failures: "Push refused" = the CLI's local preflight stopped it (exit 2,
nothing sent); "Push rejected" = the server turned the batch down (exit 1).
Scripts should key off the exit code, not the wording.

1. `craft status --remote` — see what changed locally and remotely (add `--json` for machine-readable output). Open conflicts from a prior pull are listed here; resolve them before pushing.
2. `craft pull` — fast-forward files changed in the app and refresh schemas. If a file changed both here and in the app, pull writes a `Name.<type>.remote.<md|json|js>` sidecar next to it and records the conflict.
3. **Edit** the working files. Validate JSON against `.craft/file-types/<type>.json`.
4. Resolve any conflicts: make the working file what you want, then `craft resolve <path>` (keep local; deletes the sidecar and advances the base), or `craft checkout <path>` to take the remote version.
5. `craft push -m "what changed"` — validates every file against its schema and sends one atomic batch. A lost race (someone pushed the same file first) is normally caught by the CLI's own preflight as a `stale_files` refusal; a true server `409` can still happen in a tight race. Either way the remedy is the same: `craft pull`, re-merge, push again. Use `craft push --json` for scripting (refusals and failures include remediation `hint` fields).

Schema changes are never pushed by an ordinary `push`; that needs `craft push --include-types`.

### Platform import (no CLI)

Finish your edits, then have the user land them through the app:

1. Leave `.craft/` machine state exactly as it was; just make sure your
   edited files are saved.
2. Zip the whole workspace folder, `.craft/` included.
3. The user drags the zip into **Project settings → CDF Import / Export**
   in the Craft app. They get a dry-run preview of every file and setting
   change, with per-row veto, before anything applies. (To create a NEW
   project from the zip instead, use the app's /import page.)

Import validates exactly like a push, but its semantics differ:

- **Imports never delete.** Removing a file locally does not remove it in
  Craft — deletions need `craft push` or the app.
- **Imports never move matched files.** On-disk renames/moves of existing
  files do not propagate; content lands at each file's current in-app
  path. Rename a record by changing the `name` field inside its content.
- New files need no identity block: the import mints a stable id from the
  path. When you copy an existing file to start a new one, DELETE the
  copy's `$craft` block — two files claiming the same id are both
  rejected.
- Cross-references between new files: use slug forms
  (`<@new-guy.character>` in markdown, slug reference objects in JSON) —
  they resolve within the same import batch.
- Schema (`.craft/file-types/`) and `.craft/project.json` edits ride
  along: the app imports types and settings by default, each veto-able in
  the preview.

### If a `craft` command is failing

- `unrecognized_keys` / `invalid_shape` errors on `.craft/workspace.json`
  or other sync state mean the installed CLI is OLDER than this export.
  Fix: `npm install -g @craftrpgs/cli@latest`. Never hand-edit
  machine-owned `.craft/` state to satisfy an old CLI.
- `craft login` needs the user at a browser. If login can't happen in
  this session, keep working and sync via platform import.
- Either way, report the CLI problem to the user once, then continue the
  actual work — do not spend the session diagnosing the CLI.

### What still needs the CLI or the app

Plain file edits + platform import cover content files, folders, schemas,
layouts, and project settings. The rest needs the `craft` CLI — or the
user doing it in the Craft app:

- Deleting files or folders (imports never delete).
- Generating or uploading images (`craft image generate` /
  `craft image upload`).
- Maps (`craft map set`), playability metadata (`craft meta`), the
  voice catalog (`craft voices`).
- Visual novels (`craft vn`): a story is one document outside the
  project's files, so neither `craft push` nor platform import carries it.
- The local validation and completeness audits (`craft check` /
  `craft project-completeness`) and publishing releases (`craft publish`).
  Without them, the platform import's dry-run preview is the validation
  gate.

Without the CLI, finish the content work, then tell the user exactly
which of these steps remain and where to do them — never improvise
around them.

## Worldbuilding quality bar

When the task is CREATING content (not just editing/syncing), read
`.craft/instructions/building-a-world.md` first. The short version: real
descriptions (not one flavorless line), GM-facing secrets/hooks, files that
cross-reference each other, coherent numbers, a game start that opens
inside the real world, images on the key records (see
`images--generating.md` for the energy rules), and no scratch/test files
left behind. Store the world's art direction in
`settings.imageStyleInstructions` (`.craft/project.json`) BEFORE
generating images — it is composed into every generation automatically, so
prompts stay subject-only. Maps are authored with `craft map set` on
location files (`maps.md`) — a finished world has a root map
with a background image and linked pins. Playability metadata (game start
config, playable flags, GM v1's instruction triggers) is set with
`craft meta` (`game-starts.md`); GM Harness 2's rules are
`settings.gameOptions` (`gm-engines--moving-to-v2.md`).

The bar above describes a COMPLETE playable world — the default target,
not a mandate. The user's stated intent scopes it: a text-only setting
bible or a lore wiki with no game layer is finished when it matches what
the user asked for. Never add images, maps, or playability metadata
nobody asked for just to satisfy the checklist.

Run `craft check` after schema or content edits — it validates the
workspace locally with the same checks the server runs at push; ✗
failures mean the push would be rejected: always fix them. Run
`craft project-completeness` when you built or finished a whole world —
it reports the ENTIRE project against this bar locally (no network);
after a small edit, skip it and verify just the files you touched. Its
warnings measure completeness against a fully playable world: fix them,
or consciously accept the ones that describe what this project
deliberately omits — and tell the user which you accepted and why.

## Releases

- `craft publish -m "notes"` — snapshot the project's **server** state as a numbered release (private checkpoint by default). Unpushed local edits are not included — `craft push` first if you meant to.
- `craft publish --public` also makes the project visible on Discover. **Ask the user before passing `--public`** — never make a project public without explicit consent.
- `craft releases` — list existing releases.

Without the CLI, the user can publish from the app once changes are imported.

## Debugging a GM turn

A UUID pasted with little or no explanation (like
`866ed0cc-36fe-48f8-85a3-58928ede9739`) is most likely a GM turn's
request id, from a reply's "Copy request ID". Run
`craft turn <requestId>` before asking what it is: it shows the system
prompt and every message the GM was sent that turn, to find why it did
something. `.craft/instructions/debugging-a-gm-turn.md` covers reading it.

## Detailed instructions (read before non-trivial work)

Deep, task-specific instructions live in `.craft/instructions/` (also
installed as skills under `.claude/skills/craft-*/` for Claude Code and
`.agents/skills/craft-*/` for Codex). Read the
relevant topic BEFORE creating file types, designing layouts, writing
reference or computed fields, or making non-trivial file edits:

- `.craft/instructions/working-in-a-workspace.md` — Before your first pull or push in this workspace, before you edit anything under .craft/, when a push is refused or rejected or a pull opens a conflict, or when a feature needs a command rather than a file edit (maps, game starts, linked places, images, music, visual novels, releases).
- `.craft/instructions/computed-fields.md` — Before you add or edit a reference field, a reference filter or an `expression` in a type's schema, or when you write references into data files or wonder why a computed value is missing from them.
- `.craft/instructions/dice.md` — Before you write a dice expression into a GM instruction, a script or a file, change whether players roll their own dice, or set up a world's core roll, roll-under rules or dice pools.
- `.craft/instructions/file-types.md` — Before you create a type or edit the schema of anything in .craft/file-types/, or when the creator asks how a type's fields should be designed.
- `.craft/instructions/files.md` — Before you create, edit, rename, move or delete content files or folders in the workspace, or change a file's GM visibility.
- `.craft/instructions/flows.md` — Before you write or edit settings.preludeFlow in .craft/project.json or a type's creationFlow in .craft/file-types/<slug>.json, or when the creator asks about the prelude or guided character creation.
- `.craft/instructions/game-starts.md` — Before you create or change a game start file or its setup (starting location, characters, opening, opening current state, opening notes), or when the creator asks how their world's games begin.
- `.craft/instructions/games.md` — The creator asks what players can look up or change in a game of their world (their gold, gear, level, party, the rules), so you build the fields, trackers and handbook chapters those answers come from.
- `.craft/instructions/gm-engines.md` — Before you change settings.gmEngine in .craft/project.json, when the world has .gm-instructions.md files, or when the creator asks about upgrading from the original GM.
- `.craft/instructions/gm-instructions.md` — Before you write, change or review settings.gameOptions in .craft/project.json (instructions, procedures, player options), or when the creator asks how the GM should run their world.
- `.craft/instructions/handbooks.md` — Before you write or edit a chapter in settings.playerHandbook or settings.builderManual in .craft/project.json, or when the creator asks for a rulebook or a guide for builders.
- `.craft/instructions/images.md` — Before you generate, upload or paste an image into a workspace file, set a file type's style instructions or reference image, or generate character expressions or cutouts with craft image.
- `.craft/instructions/layouts.md` — Before you create, edit or audit the layout field of a file type, or when the creator asks how a type's files should look.
- `.craft/instructions/maps.md` — Before you read or write a location's map with craft map get/set, set the project's root map, or when the creator asks how maps, scale, grids, tokens, terrain, walls or exits work.
- `.craft/instructions/music.md` — The creator asks about a world's music (tagging tracks, the song bank, a location's or game start's music, removing tracks, or how the GM chooses music).
- `.craft/instructions/place-relations.md` — Before you link or unlink two locations, set a location's transport, or decide between a map exit and a linked location.
- `.craft/instructions/project.md` — Before you edit .craft/project.json (name, description, tags, art direction, the Game Master, the project page and gallery, First Steps), when the creator asks to change something about the whole project rather than one file, or when they ask what an editor of someone else's project can do.
- `.craft/instructions/prose-rules.md` — When the creator asks about prose rules, or asks for a long list of exact writing rules (banned words, punctuation, sentence habits) in a world's GM instructions.
- `.craft/instructions/publishing.md` — The creator asks to publish, checkpoint, share or make the project public, asks about releases, Discover, content ratings, game sync or packages; read it before you run craft publish, and always before passing --public.
- `.craft/instructions/scripts.md` — Before you create, edit or test a <Name>.script.js file, or when the creator wants a rule, table, calculation, shop or bookkeeping step to run exactly as written, or asks whether something belongs in a script or a procedure.
- `.craft/instructions/trackers.md` — Before you write or change a `tracker` in `settings.gameOptions` (a world's own tracker, or Craft's Time, Objectives, Party or Combat), or when the creator wants the GM to keep count of something that is no one sheet's.
- `.craft/instructions/visual-novels.md` — Before you create, pull, edit, check, push or publish a visual novel with craft vn, or when the creator asks how to turn a game or a world into a visual novel.
- `.craft/instructions/audit-method.md` — You are running any audit of a workspace (instructions, maps or file types) and need the shared method.
- `.craft/instructions/building-a-world.md` — Before you create or expand a world or a playable game (more than editing a few files), and before you call a world finished. For designing the rules themselves, see designing-a-game-system.
- `.craft/instructions/building-maps.md` — The creator asks you to make or change a location's map, its picture, exits, areas or tokens, or to add a place to a world that has maps.
- `.craft/instructions/bulk-work.md` — Before you change many files at once (about 5 or more - a field across a type, a rename pass, a fill-in pass) or create many files in one go, so you plan it, hand out the batches or script it, and push it in safe batches, or when the creator asks you to review or check the whole world for contradictions, continuity errors, duplicate names or rules that disagree.
- `.craft/instructions/debugging-a-gm-turn.md` — The user pastes a UUID with little or no explanation (most likely a GM turn's request id, from a reply's "Copy request ID"), or asks why the GM did or said something in a game or playtest. craft turn <requestId> shows the system prompt and every message the GM was sent that turn.
- `.craft/instructions/designing-a-game-system.md` — Before you design or rework a world's rules system or one part of it (the core roll, skills, combat, damage and conditions, resources, classes or abilities).
- `.craft/instructions/designing-progression.md` — Before you design or change how characters advance (XP, levels, level-ups, unlocks) in file types, scripts or settings.gameOptions, or when the creator asks how leveling should work in their world.
- `.craft/instructions/feature-audit.md` — The creator asks which Craft features the world uses or is missing, what it should adopt, or whether an older world is up to date with current Craft.
- `.craft/instructions/file-type-audit.md` — The creator asks you to audit or review a world's character type or other file types, or why the GM gets sheet numbers wrong.
- `.craft/instructions/fixing-a-game.md` — The creator playtested a game, the GM got something wrong, and they want it repaired or want the fix to reach the world.
- `.craft/instructions/hacks-and-workarounds.md` — You find a feature in the workspace used for something it isn't meant for, such as map areas used for lighting or always-on instructions used for bookkeeping.
- `.craft/instructions/improving-file-types.md` — Before you fix what a file type audit found or refactor schemas in .craft/file-types/, or when a schema there has numbered fields, hand-entered totals, per-class branches, display strings built by expressions or "Could not migrate" fields.
- `.craft/instructions/instruction-audit.md` — The creator asks you to audit or review a world's GM instructions, procedures, trackers or scripts, or why the GM ignores its rules.
- `.craft/instructions/map-audit.md` — The creator asks you to audit or review a world's maps, exits, linked locations or travel, or why the GM gets lost between places.
- `.craft/instructions/putting-characters-on-maps.md` — The creator asks you to add tokens to maps or to put characters, NPCs or monsters on the maps of the places they belong.
- `.craft/instructions/refactoring-gm-instructions.md` — You are about to fix what an instruction audit found, the creator asks you to clean up, reorganize or shorten settings.gameOptions, or craft check warns that the GM instructions are over a limit.
- `.craft/instructions/setting-image-style.md` — Before you set or change a world's art direction or a file type's imageStyleInstructions, or when the creator says pictures come out in mixed styles.
- `.craft/instructions/starting-a-world.md` — The creator asks you to start building a world in a project that is new - only Craft's starter files, or only what its game system came with. Not for a world that already has its own content.
- `.craft/instructions/turn-audit.md` — The creator asks why the GM got a turn wrong and gives its request id.
- `.craft/instructions/working-with-ai.md` — The creator asks why the GM forgets or ignores something, what it sees, reads or remembers in a game, or how to organize a world so the GM finds things; or before you decide where new content belongs (an instruction, a procedure, a script, a file, a key field).
- `.craft/instructions/about-craft.md` — The creator asks what Craft is or how projects, games, the GM and Orbit fit together, or you don't know which doc covers the part of the world you are about to change.
- `.craft/instructions/content-policy.md` — The creator asks what content is allowed, what rating their world will get, why a publish or visibility change was refused as moderated, or how to change a rating.
- `.craft/instructions/energy-and-credits.md` — Before you spend the creator's energy or credits on image generation, or when the creator asks about energy, credits, plans, prices, tips or creator earnings.
- `.craft/instructions/glossary.md` — The creator uses a Craft word you need to pin down before acting (designation, procedure, tracker, current state, version, package, game sync…), or asks what one means.
- `.craft/instructions/import-and-export.md` — Before you build a zip for the creator to import, run craft import, convert outside material into files for a new world, or answer how exports, imports or a Friends & Fables move work.
- `.craft/instructions/limits.md` — A push or command is refused for a limit, the creator asks how many of something a world can hold, or you plan a bulk change that adds many files, folders or types.
- `.craft/instructions/orbit.md` — The creator asks about Orbit, the assistant in the app, whether a job is better done there than in this workspace, or why Orbit forgot something or stopped early.
- `.craft/instructions/the-craft-cli.md` — The creator asks how to install, update or sign in to the CLI or set it up with a coding agent, or you need a command's exact flags, a CLI limit, or what a command does before you run it.
- `.craft/instructions/the-studio.md` — The creator asks about the Studio, where images made or uploaded with the CLI end up, or how to use their Studio art or music in the workspace.

These files are machine-managed and refreshed by `craft pull` — do not edit
them (edits get overwritten). Keep personal or project-specific agent notes
somewhere else, outside `.craft/`, `.claude/skills/craft-*/`, and
`.agents/skills/craft-*/`.

## Auth

Credentials are never stored in this folder.

- **`craft login`** — sign in with your browser; the CLI stores its own credentials (in `~/.config/craft/`) and refreshes them automatically.
- **MCP OAuth**: `.mcp.json` wires the `craft` MCP server; connect with `claude` / Codex and authenticate via `/mcp` when prompted.

## MCP (remote-only workflows)

`.mcp.json` points at https://api.craftrpgs.com/mcp. When you have this local checkout, prefer the `craft` CLI loop above. The per-file MCP tools (`read_file`, `write_file`, `move_path`, `delete_path`) still exist for editing the project **without** a local checkout — they act directly on the remote using the same VFS paths as these files. Pass `expectedVersionId` on writes when you care about concurrent app edits.

## File types

| Extension | Name | Content |
| --- | --- | --- |
| `.adventure.json` | Adventure | json |
| `.arc.json` | Arc | json |
| `.campaign.json` | Campaign | json |
| `.character.json` | Character | json |
| `.ego.json` | Ego | json |
| `.equipment.json` | Equipment | json |
| `.faction.json` | Faction | json |
| `.form.json` | Form | json |
| `.game-start.json` | Game Start | json |
| `.kit.json` | Kit | json |
| `.location.json` | Location | json |
| `.lore.md` | Lore | markdown |
| `.monster.json` | Monster | json |
| `.npc.json` | NPC | json |
| `.race.json` | Race | json |
| `.script.js` | Script | javascript |
| `.script-memory.json` | Script Memory | json |
| `.secret.json` | Secret | json |
| `.ship.json` | Ship | json |
| `.ship-compartment.json` | Ship Compartment | json |
| `.ship-hull-profile.json` | Ship Hull Profile | json |
| `.ship-project.json` | Ship Project | json |
| `.ship-upgrade.json` | Ship Upgrade | json |
| `.system-spec.md` | System Spec | markdown |
| `.technique.json` | Technique | json |
| `.valor-flaw.json` | Valor Flaw | json |
| `.valor-skill.json` | Valor Skill | json |
| `.world-clock.json` | World Clock | json |
| `.world-event.json` | World Event | json |

`.script.js` files are scripts the Game Master can run: the whole file is the JavaScript source (the name comes from the file name). A first line `// $craft {...}` is sync's identity header — leave it as it is. `craft check` reports script errors.
