---
name: Script Card Codex — Start Here
description: Read this first, before building, styling or reviewing the card a
  script draws (its card() function), or before telling a creator a card effect
  is impossible. Lists the questions creators ask (a chest that gives a real
  item, a shop with stock and bag, HP bars that take hits, genre buttons, drag
  and drop, animation, Full or Lite art, testing, a debug game start, the
  30-script limit…) and which guide answers each, says how to reply when asked
  to read these guides, how to work on a card you cannot see, how the creator
  tests a card, and what the demo scripts show.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-92e0e9c79b35
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Start Here

A script with `visibility: "player"` can draw a **card** in the story: a
shop, a loot chest, an attack, a crafting bench, a "you made it" moment. Its
buttons run the script's actions, which change the game's files straight
away. This package is about those cards: how to make them **do the real
thing** (an actual item goes into an actual inventory), **look like the
world** and **feel good** (animation, reveals, feedback).

Craft's own script docs ("Script cards") describe what a card is made of,
its limits, buttons, actions, state, drag and drop and motion classes.
**Read those first: they come with the workspace and stay up to date.**
These guides add the recipes, the art and the patterns those docs leave out.

The **Layout Codex** is the sister package for file layouts (character
sheets, item pages). This one is for script cards only.

## The questions, and where the answers are

Find the creator's question (or the nearest one), read that guide, then the
guides it points to.

### Make the game do something

| The creator asks… | Read |
| --- | --- |
| "How do I make a chest open and give the player an actual item?" · a loot box, a reward with a Take button, a gift | **Script Card Codex — Loot That Gives a Real Item** |
| "How do I make a shop with the merchant's stock on one side and my bag on the other?" · buying and selling, a vendor | **Script Card Codex — A Shop With Stock and Bag** |
| "My shops are Establishment files: make the shop card use them" · gp/sp/cp, a basket paid on Confirm, the merchant's till, party shopping, the GM charging twice | **Script Card Codex — A Shop on an Establishment** (a full shop from a played world) |
| "How do I let players move items between their bag and a chest or stash?" · storage, a bank, giving to a companion | **Script Card Codex — Moving Items Between Bag and Stash** |
| "How do I show HP dropping with a hit effect?" · an attack card, a heal | **Script Card Codex — HP Bars That Take Hits** |
| "How do players pick things on a card?" · slots to fill, choosing one of three, tapping a picture | **Script Card Codex — Tap Targets and Pickers** |
| "Can players drag things on a card?" · ingredients into a recipe, gems into a setting, a hand of cards, sorting | **Script Card Codex — Animations and Drag and Drop** (Part 2) |

### Make it look like the world

| The creator asks… | Read |
| --- | --- |
| "Make my cards match my world" · colors, borders, panel art | **Script Card Codex — Styling and Shells**, then **Script Card Codex — Genre Palettes** |
| "I want attack / skill buttons in my genre's style" | **Script Card Codex — Themed Buttons** |
| "Give my card a border" · corners, a divider, a framed card | **Script Card Codex — Borders, Corners and Dividers** |
| "We're running a Christmas / winter event" · holly, snowflakes, festive buttons, an event progress bar | **Script Card Codex — Winter and Christmas Kit** |
| "A progress bar with a marker that slides along it" | **Script Card Codex — Winter and Christmas Kit** (section 3), recolored to the world's palette |
| "Recolor this art" · "change the chest to green" | **Script Card Codex — SVG Art in Cards** (section 4, color slots) |
| "Can I draw my own container / icon / frame?" | **Script Card Codex — SVG Art in Cards**, then **Script Card Codex — Loot That Gives a Real Item** (section 11) |
| "Should I use the animated or the Lite version?" · a busy card, many buttons, a bar per party member | **Script Card Codex — Full or Lite** |

### Make it feel good

| The creator asks… | Read |
| --- | --- |
| "Celebrate when the player crafts / finds / finishes something" · a toast | **Script Card Codex — Toasts, Motion and Sound** |
| "Make text fade in like it's being written" · a solved cipher, decoding runes, glowing ink, a revealed letter | **Script Card Codex — Written Text and Cipher Reveals** |
| "Add animation" · reveal in turn, glow, float, flip, sparkle | **Script Card Codex — Toasts, Motion and Sound**, and **Script Card Codex — SVG Art in Cards** (section 3) for animation inside a picture |
| "What animations can a script do?" · on the card, on the map, spells and arrows, an NPC's "!" | **Script Card Codex — Animations and Drag and Drop** (Part 1) |
| "Can a card play sound?" | **Script Card Codex — Toasts, Motion and Sound** |

### Fix a card

| The creator says… | Read |
| --- | --- |
| "The script ran too long" (the 3-second limit) | **Script Card Codex — Loot That Gives a Real Item**, section 10: a stalled file read, not the card. Read fewer files, in parallel |
| "The card shows nothing" · "it shows the plain default card" · "it got too big" | **Script Card Codex — Size Budget** |
| "The card is too tall" · "it's cut off" · "too much empty space" | **Script Card Codex — Compact Cards** |
| "It looks wrong on my phone" · "the two sides don't line up" · "the grid is squashed" | **Script Card Codex — Narrow Screens**. Read it **before** drawing any card with columns or side-by-side panes: you can't see the card, so work out its widths on paper |
| "The buttons have their edges cut off" | **Script Card Codex — SVG Art in Cards** (section 2) |
| "The animation only plays once" | **Script Card Codex — SVG Art in Cards** (section 3, replaying) |
| "The animation only plays sometimes" · "Chat Only players see no cut-in" · "the reveal just appears finished" | **Script Card Codex — When the Animation Doesn't Play** |
| "The card got too big" · "it fails when the shop has more items" | **Script Card Codex — Full or Lite**, then **Script Card Codex — Size Budget** |
| "It works in testing but goes plain in a big fight" · "a bigger party breaks it" · "SVG or PNG?" | **Script Card Codex — Busy Cards and the Biggest Case** |

### Test it and keep the world tidy

| The creator asks… | Read |
| --- | --- |
| *(you, Orbit or CLI, every time a card changes, before calling it done)* · "it went plain in a real game" | **Script Card Codex — Checking a Card Before You Hand It Over** |
| "How do I test this card?" · "what do I put in the test?" · "it needs a scene" | **Script Card Codex — Testing a Card** (every time you hand over a card) |
| "Testing in a game takes forever" · a card that plays on the map, starts a turn or waits for the player | **Script Card Codex — A Debug Game Start** |
| "I've hit the 30-script limit" · "I need room for another script" | **Script Card Codex — Consolidating Small Scripts** |

### All the guides

| Folder | Guides |
| --- | --- |
| **Questions** | Loot That Gives a Real Item · A Shop With Stock and Bag · A Shop on an Establishment · Moving Items Between Bag and Stash · HP Bars That Take Hits |
| **Foundations** | Styling and Shells · Size Budget · Busy Cards and the Biggest Case · Tap Targets and Pickers · Toasts, Motion and Sound · When the Animation Doesn't Play · Compact Cards · Narrow Screens |
| **Art** | SVG Art in Cards · Genre Palettes · Themed Buttons · Combat Bars · Loot Reveal Containers · Borders, Corners and Dividers · Winter and Christmas Kit · Written Text and Cipher Reveals |
| **Workflow** | Checking a Card Before You Hand It Over · Testing a Card · A Debug Game Start · Animations and Drag and Drop · Full or Lite · Consolidating Small Scripts |

## When the creator asks you to read these guides

If the creator asks you to read the Script Card Codex **without naming a
task**, read this guide and skim the Questions guides. Then reply with a menu
like this one, in your own words, and wait. Keep each line plain: the creator
may not know Tailwind or json-render terms.

> I've read the Script Card Codex. Here's what I can build on the cards your
> scripts show players. Pick one, or describe what you want:
>
> **Make the game do something**
> 1. A chest, gift or supply pod that opens and gives a real item from your
>    world, with a Take button that puts it in the player's inventory.
> 2. A shop: the merchant's stock on one side, your bag on the other; drag to
>    buy and sell, with gold that really changes hands.
> 3. A stash or chest players move items in and out of.
> 4. An attack card whose health bar drops with a hit effect.
>
> **Make it look like your world**
> 5. Give your cards your world's colors, borders and art.
> 6. Buttons in your genre's style (royal, sci-fi, celestial, ink and blossom).
> 7. A framed card with corner ornaments and dividers, or a Christmas or
>    winter look for a seasonal event.
>
> **Make it feel good**
> 8. A celebration card when something is crafted or discovered.
> 9. Motion: reveals, glows, a floating reward, a card that flips.
>
> **Fix**
> 10. Review a card, or fix one that doesn't show, is too big, or looks
>     wrong on a phone.
>
> **Test and tidy**
> 11. A debug game start that opens on a short menu, so you can test your
>     cards in a real game in seconds.
> 12. Fold small scripts together to make room under the 30-script limit.
>
> Which would you like to start with?

**Skip the menu** when the creator already asked for something. Do it,
following the guide it needs.

## The rule that matters most

**Undocumented is not impossible.** Craft's script docs list the card
components, the layout components a card can use, and classes that always
work; anything else "may or may not". These guides record patterns and
classes outside that list that were checked in the app. When neither covers
an effect, the honest answer is "untested", and the next step is to try it.

**Props and values are different.** Component names, prop names and enum
values must be exactly as Craft's docs give them. `craft check` reports a
wrong one with its line.

## You cannot see the card

You can't look at a card. The creator can. Before saying something can't be
done, say this first, in your own words:

> I can't see how a card renders, and Craft's documentation doesn't cover
> everything a card can do, so I can't rule this out just because it isn't
> documented. I can try it, and you can tell me what you see.

Then change one thing at a time, say exactly what the creator should see and
where, and treat their description as the truth.

What you **can** check, step by step, is in **Script Card Codex — Checking
a Card Before You Hand It Over**. Run it every time a card changes. In short:

- **Widths, on paper.** Add up each row's widths at full width and at phone
  width before sending a card (**Script Card Codex — Narrow Screens**,
  section 4). Most "misaligned" and "squashed" reports can be prevented
  this way.

- **`craft check`** reports unknown components and bad prop values with their
  lines, and warns when a card's written-out parts come near a limit.
- **`craft scripts test <path> --input '<json>'`** runs the script as a dry
  run and says whether the card was drawn and how close it came to its
  limits ("Card: drawn, 21.6 of 32 KB, 69 of 200 elements"). Add
  `--press <action> --params '<json>'` to press a Button: it lists every
  change the action would make ("Codex Adventurer: gold 60 → 42") and saves
  nothing. The script must have been pushed once.
- **SVG art** can be previewed: write the URIs into a local HTML page and open
  it in a browser (**Script Card Codex — SVG Art in Cards**, section 5).

## How the creator tests a card

**Every time you hand over a new or changed card, end with test steps
filled in for that card**: the input to set, who to test as, any scene
JSON to paste, and what they should see. **Script Card Codex — Testing a
Card** has the wording, when a card needs test parameters, and scene
templates to copy. When it needs a game, offer a debug game start
(**Script Card Codex — A Debug Game Start**). In short:

1. **The script editor's test run.** Open the script, choose the **Test** tab,
   fill in the input and run it. The card shows as players will see it. Its
   buttons work too, as the character picked to test as, but **presses there
   are dry runs**: nothing is saved, so it's safe to repeat.
2. **When a card shows the plain default card or nothing**, the test says why.
3. **In a game.** A game keeps the scripts it had when it last synced. A change
   reaches an existing game after the project is published (a private release
   is enough) and the game's owner presses **Get updates**.
4. **Phones.** Ask them to look at a phone width too: in the Test tab, press
   F12 and then Ctrl+Shift+M, and type 360 (**Script Card Codex — Narrow
   Screens**, section 7). Tell them what should change at that width.

## The demos (Guides + Demos edition)

The package comes in two editions with the same guides: **Guides Only** (no
scripts, safe for worlds near Craft's 30-script limit) and **Guides + Demos**
(three scripts). If the world has no `Codex Shop` script, it's Guides Only:
every pattern is in the guides, so build it into the world's own script.

| Script | Shows | Changes files? |
| --- | --- | --- |
| `Script Card Codex/Scripts/Codex Loot Chest` | A pod, chest or gift opens; an item rises; **Take** adds it to the hero's bag | Yes: the hero's bag |
| `Script Card Codex/Scripts/Codex Shop` | Stock and bag side by side; drag or tap to buy and sell | Yes: both sides' gold and items |
| `Script Card Codex/Scripts/Codex Showcase` | Tabs: **Buttons** (4 genres, Full vs. Lite), **Combat Bars** (hit, heal), **Winter** (Yule Folk, Winter Frost and Plain frames, buttons, a progress bar with a pip) and **Cipher / Ink** (feathered SVG ink-sweep with dissolving ciphertext and native word-bloom motion classes) | No |

They work on a small demo world in `Script Card Codex/Demo World`: a
**Codex Adventurer** (`Codex Hero`: gold, bag), a **Codex Quartermaster**
(`Codex Merchant`: gold, stock) and eight **Codex Items**. Its own types keep
it from touching the creator's characters and items.

**Don't edit the demos to build the creator's card.** Copy what's needed into
the world's own script, then point it at the world's own types: the player
from `game.playerCharacter()`, the world's item type, its inventory and gold
fields. Each Questions guide says exactly what to change.
