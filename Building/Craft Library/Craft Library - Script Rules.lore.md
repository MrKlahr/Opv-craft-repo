---
name: Craft Library - Script Rules
$craft:
  referenceId: 01a26ab6-baaf-7302-b63f-66b976253cea
  settings:
    contextVisibility: hidden
---

Craft's own rules for scripts, script cards, dice and trackers, from its guides. What we measured, and how this world's scripts work, is in Craft Library - Scripts; card recipes are in Craft Library - Card Recipes.

## What a script may hold
- Limits: 30 scripts a world (a package's demo script takes a slot too, so count with `craft world-check`, not in the folder). Source 64 KB (65,536 characters, counted as string length), a result 64 KB, a card 32 KB and 200 elements, `console.log` 16 KB, memory 16 MB. In a run: 30 create() and update() calls, 20 current-state updates, 100 lookups, 40 rolls, effects and reactions together, 30 people brought in.
- `input` is plain written-out values in every part: `enum: SIZES` (a constant) is refused. Each type takes only its own keys (minLength for strings, minimum for numbers, maxItems for arrays), and a default must pass the field's own checks.
- One `defineScript({...})` a file. No imports, network, timers or eval. A result is plain JSON: undefined becomes null; a Map, a Date or NaN fails the run.
- A script that calls a script which is missing or invalid is invalid too, and the GM skips it. Call by name only, never `scripts[name]`. A called script shares the caller's run: its time and its writes count there, and its card is never drawn.
- `craft check` reads each script alone: two scripts with one name (both invalid) pass it. A push saves a script with problems all the same, and the GM skips it.
- At most ten scripts with an afterNarrationTrigger are asked about after a turn, in name order. Keep to ten.
- Scripts are hidden from the GM, not from people, and a run's input and result reach the players' browsers also with visibility "gm". Put no spoilers in them.

## Runs, reruns and errors
- Math.random() answers anew on every run; game.roll keeps its dice when a run is replayed. Use game.roll for whatever a rerun must repeat.
- game.askPlayerToRoll stops the run and ends the GM's turn, saves nothing made before it, and runs the script again from the top once the player has rolled. Make every random choice after it. A catch must let an error with code WAITING_FOR_PLAYER through, or the player's roll never comes.
- A caught error has error.code, error.file and error.field. CONFLICT: someone else saved a file this run changed, nothing was saved, run again. SERVER_ERROR: not the script's fault, try again. AMBIGUOUS_NAME: two files share the name; the message lists their paths, so pass an id. In a v2 script write try and catch: `.catch(...)` on a game call is refused.
- get() matches an id, slug, name or reference, also a slug that differs only in hyphens, and answers null for a missing file. `include` goes one level deep.
- file.update changes top-level fields: send the whole new list or object. Lore pages can be read, never written (READ_ONLY_FILE); computed fields throw READ_ONLY_FIELD.
- A referenceId starts with a timestamp, so files made in one batch share their first 8 characters. To shorten an id, take its last 8 and check that they are unique.
- game.messages() reads the chat since the last compaction, in a GM run only. It never holds the reply being written, not even in the silent step after it: a script cannot see whether the GM has told something yet. A text over 2,000 characters is cut and marked `truncated`.
- Two scripts that change together are proven as a pair only after the push, because `craft scripts test` runs one script from disk and the scripts it calls as pushed. Before the push, test each half: the called script with the caller's input, the caller with that answer in place of the call. Run the engine tests between the push and the publish: a push alone reaches no player.

## The scene
- A change that names someone not in the scene, a taken name or a tracker that does not fit throws before anything changes. `details` are for someone without a file; null removes one. `out: null` puts someone back in action.
- Turn order changes apply as remove, add, round, current, advance. `current` does not go with `advance`. `turnOrder: null` ends the tracker the order is in.
- `arrive` takes `area` or `at`, never both, and `at` does not take `toward`. Someone who arrives moves in a later change.
- A place.map() call costs a lookup; at() and walk() cost none. Outlines, painted squares and corners come only with include: ["shapes"]. `updateMap` takes 50 things a call and cannot change what is locked in the map editor.
- link() and unlink() count as writes, relations() and parent() as lookups. `way` replaces the way between two places; left out, the way stays.

## Cards and presses
- A press while the GM is answering changes nothing and asks the player to press again. Never build a card whose press must land during the reply. About 20 presses in a row go through, then one a second.
- A press can settle a whole answer itself: what it saves applies at once, a press that throws saves nothing, and the GM is told each press at the start of its next turn. Do every check before a roll.
- startsTurn starts a turn only from the newest card, and only on its first such press. A later press runs the action and starts nothing.
- A press reaches the trigger check only as its turn words (the button's `turn`, else its label). Write a trigger for those words; "when the player presses X" never matches.
- Old cards stay live: the player can scroll back and press. Keep a flag in the result (taken, closed), refuse once it is set, and draw a smaller card. A press runs the script as it is now, so keep prices and recipes in the script, not in the result.
- A press runs after the reply that drew its card. Other replies can lie between, the story may have moved the clock, and no guide says which `game.currentTurn` a press sees (the reply's own number, the next, or 0). Build a card's key from saved identity only: the job's own turn and start, file ids and the step it stands in. A saved field that a later draw rewrites (the helm's clock, set to the scene clock at each helm card) is live state too: use the step's number. At the draw save the newest card's key in a mark, with the draw's turn in front. At the press compare the card's key with that mark and the mark with the saved state; compare nothing with the live turn or clock, and stamp what the press writes with the draw's turn. A key that held the live turn and clock made the sailing card and the World Update card refuse every press in a later reply. A second tap runs on the result the first press returned: let that result say it was pressed. Each refusal says its cause and ends with the step that works, and the test takes that step. Press every card as the draw's turn, the next turn and turn 0, with replies and clock minutes in between (test-sailing-card-turns.js).
- When a press leads to a card that is over a limit, the whole press fails and saves nothing. When a run's first card is over, only the card is lost. Test the largest next card of every action.
- Every player sees the same card. Use `/viewer` or `files: { me: "$viewer" }` for what differs. Of two presses at one moment, the second runs again on the card the first left.
- Picks in the card's own state start over on a reload; what an action saved stays. Seed every pick: one without a value is left out of the action's input. Reset picks with `onSuccess: { set: ... }`, or the next press sends them again.
- `press` can be a list of up to 5 steps; a refusal stops the rest. Put `confirm` on a button that spends.
- A press may call another script through scripts.<name>, and that script may write sheets: a dry run (`craft scripts test --press`) showed its writes as wouldChange. Its writes join the press's own: a thrown error saves none. Keep a shared rule in the called script, not in every card.
- A script tested before its push calls the other scripts as they are pushed. When a called script gains inputs in the same push, the real-engine test of the caller can only pass after the push: test again then, before publish.
- A condition compares paths only. For a worked-out value use `$computed` with `if` and `compare`.
- An action cannot be called setState, pushState, removeState, composeTurn or validateForm.
- A card reads at most 10 files live. A missing or hidden file reads as nothing: give a fallback. A tile's `detail` and `badge` hold 80 characters, a tile button's `label` and `reason` 60; past that the card isn't drawn. List files by $id, not whole.
- Not in a card: Include, SectionSwitch, FileReferenceGrid, PageReferenceGrid, ReferenceValue, TurnTracker, VoiceSelect. Values of two words take an underscore in a card ("tile_x") and a hyphen in a layout ("tile-x").
- Motion takes only the listed numbers (duration-2500, delay-650); others are ignored without a word. One animation an element: put a second on a Stack inside it.

## Dice and trackers
- Write dice with a count and no spaces: `1d20+5`. The GM's roller reads `1d20 + 5` as `1d20`, drops a word (`1d20+DEX`), and refuses `d20`.
- `show: "none"` rolls quietly; `show: "map"` keeps a roll out of the story when the card draws it. Words for delivery, element and the like must stand in world.d.ts, or the roll is refused.
- A tracker template's key is for good: a new key and games under way lose their rules. A template changes only trackers that start after the edit. A world tracker with the key of one of Craft's (fight, time, party, objectives) replaces it.
- A tracker list holds 16 items of 160 characters, records and links 12 each with 4 fields, a scale 21 steps, a clock 2 to 12 segments, a turn order 20 people.
