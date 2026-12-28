---
name: Script Card Codex — Consolidating Small Scripts
description: A world can hold at most 30 scripts. When a world is near the cap,
  or the creator asks for room for another script, how to find small related
  scripts that can become one (a mode input, one dispatch, shared helpers, one
  card() that draws each mode), when not to merge (different visibility,
  waitsForPlayer, triggers, one rule that must stay one call, over 64 KB or 20
  actions), and how to do it safely - which file to keep so old cards keep
  working, rewriting the description and trigger, updating callers, GM
  instructions and game starts, testing each mode, and deleting the old files.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-6e152fdda169
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Consolidating Small Scripts

**A world can hold at most 30 scripts** (Craft's script docs, "Limits").
Every script counts, whether it draws a card or not. A world with a shop,
a bench, a fight, a rest and their helpers reaches 30 sooner than creators
expect, and then nothing new can be added.

Many of those scripts are small: a 3 KB "open the stash" card, a 2 KB
"roll on the weather table", four 4 KB variants of a reward card. Merged,
they free slots for new features.

## 1. When to suggest it

- **`craft check` or a push refuses a new script** for the limit, or the
  world has **25 or more** scripts and you're about to add one. Say so
  before you write it:
  > Your world has 28 of its 30 scripts. Before I add this one, I could
  > fold a few small related ones together (the three reward cards, say)
  > to free up room. Want me to look?
- The creator asks how to get under the cap.
- You find **near-copies**: scripts that differ only in a name, a table or
  a palette.

Never merge unasked. Show the plan (which scripts, into what, what the
GM will see) and wait for a yes.

## 2. Finding candidates

List the scripts with their sizes and keys:

```
find . -name "*.script.js" -not -path "./.craft/*" -exec wc -c {} + | sort -n
```

Then read each one's `defineScript({ … })` head: `description`,
`visibility`, `waitsForPlayer`, `cardOrder`, `beforeNarrationTrigger`,
`afterNarrationTrigger`, `input`, `actions`. Group them:

| Good to merge | Why |
| --- | --- |
| Variants of one card (a chest, a gift, a pod reward) | Same code, a different look or table: one `variant` input |
| Small cards for one place or system (open stash, open bank, give to companion) | Same files, same helpers |
| Lookup or table scripts the GM calls by hand (weather, rumours, names) | One `table` input picks the table |
| A card and its "preview" or "debug" twin | One `preview: true` flag |
| Tiny helpers other scripts call, each only from one place | Fold them into their one caller as a plain function |

| Don't merge | Why |
| --- | --- |
| Different `visibility` (`"gm"` and `"player"`) | One script has one visibility |
| Different `waitsForPlayer` or `cardOrder` | They are per script, not per mode |
| Two scripts that each have their own `beforeNarrationTrigger` or `afterNarrationTrigger` the GM relies on | One script gets one trigger of 500 characters. Merging two triggers into one makes the GM's choice vaguer |
| Steps of one rule the GM calls in turn | That's one rule: Craft's docs say make it **one** script with an input for the choice, which merging does. But a fight round and a shop aren't one rule; don't merge unrelated systems just for the count |
| Together they'd pass **64 KB** of source, **20 actions**, or a 1,000-character `description` | Those are per script |
| A big card script (a full shop, a bench) and anything else | It already uses most of its 64 KB; merge small ones into each other, not into it |

The best merges are **3–5 small scripts of one kind into one**: they free
2–4 slots and leave a script the GM can still describe in a few lines.

## 3. The shape of a merged script

One `mode` input picks what runs. Each old script becomes one function.
The card draws by mode from the result.

```js
// Shared helpers once, at the top.
const fmtGold = (n) => n + " gp";

// One function per old script. Each returns a result with its mode in it.
const MODES = {
  async stash({ owner }, { game }) {
    // ...the old "Open Stash" run()
    return { mode: "stash", owner, items };
  },
  async bank({ owner }, { game }) {
    // ...the old "Open Bank" run()
    return { mode: "bank", owner, balance };
  },
  async give({ owner, to }, { game }) {
    // ...the old "Give to Companion" run()
    return { mode: "give", owner, to, items };
  },
};

// One card function per old card.
const CARDS = {
  stash: (r) => stashCard(r),
  bank: (r) => bankCard(r),
  give: (r) => giveCard(r),
};

export default defineScript({
  description:
    "Opens the player's storage. mode 'stash': the chest at home, items in and out. " +
    "mode 'bank': coin held at the Guild, deposit and withdraw. " +
    "mode 'give': hand items to a companion named in 'to'.",
  beforeNarrationTrigger: "The player opens their stash, visits the bank, or gives an item to a companion.",
  visibility: "player",
  waitsForPlayer: true,
  input: {
    mode: { type: "string", enum: ["stash", "bank", "give"], description: "Which storage to open" },
    owner: { type: "string", description: "The player character's name" },
    to: { type: "string", optional: true, description: "mode 'give' only: the companion" },
  },
  run(input, ctx) { return MODES[input.mode](input, ctx); },
  card(result) { return CARDS[result.mode](result); },
  actions: {
    // Prefix each old action with its mode so names stay clear: stashMove, bankDeposit, giveItem.
    // Each still checks result.mode before acting.
  },
});
```

Rules:

- **Write `input` out as plain values.** No constants or computed keys in
  it, `enum` included: Craft reads it without running the script.
- **A field only one mode uses** is `optional: true`, and its
  `description` says which mode ("mode 'give' only"). Check it's there in
  that mode's function and throw a clear Error if not.
- **Put `mode` in every result**, and have every action check it
  (`if (result.mode !== "bank") throw new Error("This isn't the bank.")`):
  a press runs against the card it came from.
- **Prefix action names** with the mode. Two old scripts each with a `take`
  action can't both keep it, and the GM reads the action names when it's
  told about presses.
- **Share helpers** (the panel shell, the palette, `el()`, `bytes()`)
  once. This is where the source saving comes from: the kit code each old
  script copied now appears once.
- **The description lists every mode**, one clause each, in the GM's
  words. The GM picks the mode from it.

### Variants: even simpler

Near-copies don't need `MODES` at all. A `variant` input picks the data:

```js
const REWARDS = { chest: { title: "A Runed Chest", art: chestFrame }, gift: { title: "A Gift", art: giftFrame } };
input: { variant: { type: "string", enum: ["chest", "gift"], default: "chest" } },
```

## 4. Doing it safely

1. **Pick the host.** Keep the **most-used** old script's file as the merged
   one (the one with the most cards already in games). A press on a card
   already in the story runs the script **it came from**, as it is now,
   even renamed. So:
   - cards from the **host** keep working, as long as the merged script
     still has their actions under the **same names** and can read their
     old results. Keep the host's own action names unprefixed if renaming
     them would break those cards, or accept that old cards won't work;
   - cards from the **scripts you delete** stop working. Their buttons
     fail. Tell the creator, so they're not surprised in an old game.
2. **Rename the host with `craft mv`** if its name no longer fits
   (`craft mv "Scripts/Open Stash.script.js" "Scripts/Storage.script.js"`),
   **then** edit it. Never rename and edit in one motion: the push would
   see a delete and a create, and the old cards would lose their script.
3. **Find every caller** of each old name and point it at the new one with
   its mode:
   - other scripts: `scripts.openBank({ … })` → `scripts.storage({ mode: "bank", … })`;
   - GM instructions and procedures in `settings.gameOptions`
     (`.craft/project.json`), or the world's `gm_instructions` files on the
     original GM;
   - game starts' `gmNotes` (`craft meta get` each; a debug start names
     scripts);
   - the world's handbook or builder manual, if it names scripts.
   Search the workspace for each old name, in the forms it's written
   (`openBank`, `Open Bank`).
4. **Test every mode** with `craft scripts test` (one `--input` per mode,
   and `--press` on each action), then have the creator try each in the
   Test tab (**Script Card Codex — Testing a Card**).
5. **Delete the old scripts** in the same push (remove the files, then
   `craft push`). A platform import never deletes: without the CLI, tell
   the creator which scripts to delete in the app.
6. **`craft check`**: it flags a script that calls one that no longer
   exists. It reads scripts one at a time, so also grep for the old names.
7. **Publish and Get updates** before testing in a game: a game keeps the
   scripts it had.

Tell the creator the count after: "29 → 26 scripts; three slots free."

## 5. Size after merging

A merged script must still fit **64 KB of source** and draw each mode's
card under **32 KB and 200 elements**. Measure the largest mode with
`craft scripts test`. If the source is close to 64 KB:

- the shared kit is the saving, so copy only the helpers some mode uses;
- use the **Lite** art in modes where it isn't the centrepiece (**Script
  Card Codex — Full or Lite**): it's smaller in the source as well as the
  card;
- or merge fewer: two merged scripts of 30 KB each are better than one of
  63 KB that the next change pushes over.

## 6. The Codex's own demos

The **Guides + Demos** edition adds three scripts (`Codex Loot Chest`,
`Codex Shop`, `Codex Showcase`). In a world near the cap, the first slots
to free are those: switch to the **Guides Only** edition, or delete the
demo scripts once the creator has built their own versions. The guides
hold every pattern.
