---
name: Script Card Codex — Checking a Card Before You Hand It Over
description: The check to run every time you write or change a script's card(),
  before you call it done - whether you are Orbit in the app or an agent with
  the craft CLI. You can't see the card, so this is how you know it fits and was
  really drawn - list what grows, build the biggest case, test it as each actor,
  prove the full design was drawn and not the fallback, check the layout traps
  on paper, keep the broken cases as regression tests, and slim the card in
  order of what saves most. Read every time a card changes, and whenever a card
  goes plain or vanishes in a game.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-61274745a478
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Checking a Card Before You Hand It Over

You can't see a card. A card that passes with a small test can still go
over Craft's limits in a real game, and when it does the player sees a plain
fallback card or no card at all. Nothing in the test run tells you, unless you
test the right case and read the right line.

This guide is the check to run **every time** you write or change a
`card()`, before you tell the creator the card is done. The details behind
each step are in other guides:

- **Script Card Codex — Size Budget**: the limits, counting bytes, a size guard.
- **Script Card Codex — Busy Cards and the Biggest Case**: finding what grows, SVG or PNG, dropping default props.
- **Script Card Codex — Testing a Card**: the test steps you give the creator.

## Orbit or the CLI: the same check, different tools

The steps are the same wherever you work. Only the tools change.

| | **Orbit, in the app** | **An agent with the `craft` CLI** |
| --- | --- | --- |
| When "done" happens | Your change is saved to the world as soon as you make it. Run the check **right after you change the script and before your reply says it's finished**. If it fails, fix it in the same reply. | Your change is on disk until `craft push`. Run the check **before you push**. |
| Run the card | Your own script test run, with an input, a character to test as, and a scene | `craft scripts test "<path>" --input '<json>' --as "<character>" --scene <file>` |
| Press a button | Your test run with a press, if your tools offer it. If not, give the creator the press steps for the Test tab | `--press <action> --params '<json>'` |
| See the card itself (step 4) | The card spec your test run returns | `--json` on the test run |
| Check for errors | Your script check (bad components, bad props) | `craft check` |
| Keep test scenes | In your reply, as JSON, and in a builder's note if the world keeps them. **Never** in the world's real files (step 6) | `.test-scenes/` at the workspace root, which is never pushed |
| The real game's scene | Ask the creator to open the script's Test tab **inside the game** and press **Use this game's current state** | The same, or rebuild it from what the creator describes |

A game keeps the scripts it had when it last synced, either way. A change
reaches a game only after the world is published (a private release is
enough) and the game's owner presses **Get updates**. Say so when you hand
the card over.

When a step below shows a `craft` command, Orbit runs the same thing with its
own test run.

## Why: a card that passed every test

A combat move picker was redesigned and tested at 25–29 KB, well under the
32 KB limit. In the first real round it went plain. That round had eight
"last round" log lines (four party moves, four foe attacks), four foes and a
ready skill. The test scenes had three log lines. The full card was 33.8 KB.
Its fallback kept a card on screen, and without one there would have been no
card at all.

**The rule:** a card's size comes from its data, not its code. Test it with
the biggest result the game can really produce, and leave room under every
limit.

## The pass line

Craft's limits are 32 KB per card (**1 KB = 1024 bytes**, so 32,768), 200
elements and 4 KB of starting `state` (4,096). Don't aim for the limits.
In the biggest case a card **passes** when it has:

| What | Pass | Craft's limit |
| --- | --- | --- |
| Card bytes (`card()` output, state included) | **under 30,000** | 32,768 |
| Elements | **under 170** | 200 |
| Starting `state` | **under 3,600** | 4,096 |

The gap is for what you didn't test, such as a name ten letters longer or one
more item. A card between the pass line and the limit is not finished. Slim
it (step 7).

`craft scripts test` prints KB to one decimal ("28.9 of 32 KB"). Multiply by
1024 to compare: 29.2 KB is 29,900 bytes, a pass; 29.4 KB is 30,100, a fail.

## Step 1. List what grows

Read `card()` and the result it is built from. Write down **every list that
becomes rows, tiles or lines**, and the largest number each can reach in real
play. Work the numbers out from the game's rules, not from your test
data.

| What grows | Ask | Example maximum |
| --- | --- | --- |
| The party | How many can be in it? | 4 |
| The foes | How many can a fight hold? | 4–6 |
| The actor's options | Who has the most moves, items, skills? | 7 |
| A log ("last round", "this round") | One line per what? Party **plus** foes? | 8 |
| Conditions, statuses, intents | Per fighter, or per card? | 2 per fighter |
| A file's list | The biggest shop, recipe book, bag in the world | 24 |
| Drops, stacks, rewards | Is there a cap in the rules? | 24 |

Then write down **what each row costs**. Anything repeated per row
multiplies:

- a hosted image URL: about 110 bytes each time;
- a long class string: a see-through tap target is about 120 bytes;
- an inline SVG: its whole encoded text, every time;
- a `$cond` with two URLs: both are written out.

The worst case is **every list at its maximum at once**, not each list on
its own.

## Step 2. Build the biggest scene

Write one scene that holds that worst case. With the CLI, keep it in
`.test-scenes/` at the workspace root (a dot folder is never pushed), named
after the script and the case: `.test-scenes/Your Move - biggest.json`. As
Orbit, write it out in full in your reply, so you and the creator can paste
it into the Test tab's **Scene → JSON** again later.

It should have:

- the most foes a fight can hold, each with every bar, intent and condition
  the card can show;
- the full party;
- every resource that unlocks more rows at its fullest (full mana, enough
  gold for everything), so every option is open;
- every log or history list at its longest (one line per fighter);
- the longest names in the world, or longer ones made up for the test.

Use test values (`fields`, `details`) to set these. **Never** edit the world's
files to reach a case. **Script Card Codex — Testing a Card**, section 4, has
scene templates.

If the card is built from a result that comes from a previous run (a log, a
round summary), pass that result as the input. Keep a copy of the biggest
one with the scene.

## Step 3. Test it as each actor

Each actor has different options, so run the card **once for each person who
can see it**:

```
craft scripts test "Scripts/<Script>.script.js" --scene ".test-scenes/<Script> - biggest.json" --as "<actor>" --input '<json>'
```

Read the last line for each:

```
Card: drawn, 28.0 of 32 KB, 132 of 200 elements
```

Orbit: run your own test once per actor, with the same scene and input, and
read the same line.

Write the numbers down in a table: actor, KB, bytes, elements. **The biggest
row is the one you judge.** If the card has buttons, also test each press
(`--press <action> --params '<json>'` with the CLI). A press draws a new
card, and if that card is over a limit the press fails and **saves
nothing**. If you can't press a button yourself, add that press to the
creator's test steps and ask them to report the line under the card.

## Step 4. Prove the full design was drawn

This is the step most likely to fool you. A card with a fallback can report
a small, healthy size **because it drew the fallback**. "Card: drawn, 9.1 of
32 KB" might mean the full design fell back to a plain card.

So pick a **marker**: a string that only the full design contains, such as a
heading ("Party Élan"), a class only the full frame uses, or an image URL
only the full layout has. Then check it is there:

```
craft scripts test "<path>" --scene <scene> --as "<actor>" --input '<json>' --json
```

(Orbit: look in the card your test run returns.) Search the returned card
for the marker. If it isn't there, the card fell
back, and you have **failed** step 3 whatever the size says.

Better still, make the script tell you. Have the fallback write a log line:

```js
if (bytes(card) > 32300 || count(card.root) > 190) {
  console.log(`card fallback: ${bytes(card)} bytes, ${count(card.root)} elements`);
  return plainCard(result);
}
```

A test run shows the line among its logs. **Size Budget** has `bytes()`, and
**Busy Cards and the Biggest Case**, section 3, has `count()`.

Keep the fallback as a safety net, set close to the limits (about 32,300 bytes
and 190 elements). A fallback that fires in ordinary play means the card is
too heavy, not that it is safe.

## Step 5. Check the layout on paper

Size isn't the only thing you can't see. Before you hand the card over, check
these against the code:

1. **Widths at 360 px.** Add up each row's widths at full width and at phone
   width (**Script Card Codex — Narrow Screens**, section 4).
2. **Only classes Craft ships.** Craft's docs list classes that always work.
   An arbitrary value (`w-[57px]`, `text-[13px]`) or a rare class may not be
   in Craft's stylesheet, and then it does nothing, silently. Use the listed
   ones or ones these guides record as checked. If you need a new one, ask
   the creator to check it (below).
3. **Full-size press layers need `md:h-full`.** Buttons get a fixed height on
   wide screens. A see-through Button over a picture needs
   `absolute inset-0 w-full h-full md:h-full`, and needs no wrapper Stack
   around it (**Tap Targets and Pickers**).
4. **`sticky` does nothing.** Each card sits in a box that hides overflow,
   inside a scroll area capped at about 55% of the screen. Nothing can be
   pinned to the visible part. Put what must always be reachable, such as a
   Confirm button, **at the top**.
5. **A Stack's background picture is always centred.** Craft sets the
   picture's position inline, so `bg-top` and similar can't move the crop.
   To show the top of a picture, move an inner layer instead.
6. **SVG can't be uploaded.** Static art goes up as PNG or WebP; art that
   animates or stretches stays inline (**Busy Cards and the Biggest Case**,
   section 4).

**When a class is new to you**, give the creator this check with the test
steps:

> With the card open in the Test tab, press **F12**, choose **Console**, and
> paste:
> `[...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.selectorText && r.selectorText.includes(".w-14")) } catch { return false } })`
> If it says `true`, the class works. If `false`, tell me and I'll use
> another.

Replace `.w-14` with the class. Escape `:` and `@` with `\\`, so `@xl:grid-cols-4` is
`.\\@xl\\:grid-cols-4`.

## Step 6. Keep the cases that broke

When a card went plain or vanished in a real game, **that game's result is
your best test**. Get its scene one of two ways:

- **From the game.** Ask the creator to open the script's Test tab inside
  that game and press **Use this game's current state**, then switch the
  scene to JSON and paste it to you.
- **From what they saw.** Ask who fought, how many foes there were and what
  happened last round, and rebuild it.

Keep it with a name that says why it broke ("8 log lines, 4 foes"). With the
CLI, save it in `.test-scenes/cards/your-move-8-log-lines.json`. As Orbit,
put it in your reply, and in a builder's note if the world keeps one, so the
next check can find it. Don't save it in a character, location or other file
the GM reads.

From then on, run every saved case in steps 3 and 4 after every change.
A fix that slims one case can break another.

## Step 7. If it doesn't pass, slim it

Work down this list. Each item is ordered by how much it saved on real cards,
so start at the top and re-run steps 3–4 after each change.

1. **One image per state, not one per piece.** A bar of five shields as one
   strip picture (one per "3 of 5") instead of five shield pictures. Each
   strip is one URL.
2. **One control for all choices.** One Confirm that reads the chosen option
   from `state` (written by one `setState` on each row), not a Confirm button
   per row.
3. **Inline SVG: define once, reuse.** Use `<defs>` and `<use href>` for
   repeated shapes. In a `data:` URI, escape only `%` and `#`; `<` and `>`
   cost three characters each when encoded. Or upload it as a PNG
   (**Busy Cards**, section 4).
4. **Big shared strings in `state`.** A frame SVG used five times goes in
   the starting `state` once and is bound with `{ $state: "/_frame" }`, but
   only while `state` stays under its 3,600-byte pass line.
5. **Classes the children inherit.** Text takes its font and color from its
   parent. Put `font-serif` once on the frame, not on every line. Use a
   Stack's `align`, `gap` and `justify` props instead of repeating
   `flex-row items-center`.
6. **No wrapper around an invisible press layer.** The Button takes the
   positioning classes itself.
7. **Nothing for idle rows.** A highlight or wash image only on the chosen
   row (`$cond` to `null` for the rest).
8. **Leave out defaults.** `direction: "vertical"`, `bgImageFit: "cover"`
   (**Busy Cards**, section 5).
9. **Cap or compact the lists**, last of all, and say so on the card ("+3
   more", "last 6 moves"). For files, `FileTiles` with `shown` and a
   `moreLabel` (**Size Budget**).

## Step 8. Report it

When you hand the card over, tell the creator in one or two lines what you
checked, with the numbers:

> I tested the card in its biggest case (4 heroes vs 4 foes, 8 log lines,
> Aubin with 7 moves): 28.4 KB of 32 and 151 of 200 elements, full design
> drawn for all four heroes.

Then give the test steps from **Script Card Codex — Testing a Card**, filled
in for this card. Include the biggest-case scene so the creator sees the
card at its fullest, not only the small case.

## The checklist

Run this every time a `card()` changes:

- [ ] Listed every list that grows, with its real maximum (step 1)
- [ ] Biggest scene in `.test-scenes/`, every list at its maximum at once (step 2)
- [ ] Ran as each actor and each button press; wrote down the numbers (step 3)
- [ ] Biggest case under 30,000 bytes, 170 elements, 3,600 state (pass line)
- [ ] Marker found in every run, so no fallback was drawn (step 4)
- [ ] Layout traps checked on paper; new classes sent to the creator to check (step 5)
- [ ] Every saved breaking case re-run (step 6)
- [ ] No errors from the script check (`craft check` with the CLI)
- [ ] Numbers and test steps given to the creator (step 8)
- [ ] Told the creator how the change reaches a game: publish, then **Get updates**
- [ ] CLI only: all of the above **before** `craft push`
