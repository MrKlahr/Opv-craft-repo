---
name: Script Cards — Start Here
description: Read this first, before designing, styling or reviewing the card a
  script draws (its card() function), or before telling a user a card effect is
  impossible. When the user asks you to read the Script Cards guides, it says
  how to reply (with a menu). Explains what Craft's script docs leave out, how
  to work on a card you cannot see, how to test one, and which Script Cards
  guide covers what.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-382811bd05ac
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Script Cards — Start Here

A script with `visibility: "player"` can draw a **card** in the story with
its `card(result, input)` function: a shop, a crafting bench, a level-up, a
"you made it" moment. Craft's own script docs ("Script cards") describe
what a card is made of, its limits, its buttons and actions, its own state,
live values from files, drag and drop, and the motion classes that always
work. **Read those first: they come with the workspace and are kept up to
date.** These guides add what those docs leave out: how to make a card look
like the rest of the world, how to keep a big card within its limits, the
hand-built patterns for a card in the world's own art, and how to make an
accomplishment feel like one.

Everything here was built and checked in the app, on real cards, while
designing a crafting game's bench, toasts and survey cards. Where Craft has
since shipped its own way to do something (Slot and drag and drop for
filling slots, choice Buttons, coloured glows), the guides say so and
point to it first.

## When the user asks you to read these guides

If the user asks you to read the Script Cards guides **without naming a
task**, read this guide and skim the rest. Then reply with a menu like this
one, in your own words, and wait for them to choose. Keep each item to one
plain line; the user may not know Tailwind or json-render terms.

> I've read the Script Cards guides. Here's what I can now do with the cards
> your scripts show players. Pick one, or describe what you want:
>
> **Make a card look like your world**
> 1. Give a card your sheets' look: the same colours, fonts, borders and
>    background art, so it reads as part of the same game.
> 2. Pick the right shell for each card: a framed panel for cards players
>    work in, a light plain card for read-only lists, a centred "toast" for
>    accomplishments.
> 3. Make a long card shorter, so it fits on the screen without scrolling.
>
> **Make a card easier to use**
> 4. Make pictures the buttons: tap an item, an ingredient or a rune itself,
>    with a gold glow and a ✦ on what's selected.
> 5. Add slots players fill by dragging (or tapping) an item into them, or
>    slots that open a list to choose from, right inside the card.
> 6. Line up options side by side so they're easy to compare.
>
> **Make a moment feel good**
> 7. Turn a result into a centred toast with a glowing picture: a crafted
>    item, a repair, a new discovery.
> 8. Add a little motion: a result that reveals itself piece by piece, a
>    breathing glow, a light sweeping across a new item, a selected rune that
>    gently floats, a card that flips over.
>
> **Fixing and checking**
> 9. Review a card and suggest improvements.
> 10. Fix a card that doesn't show, shows the plain default card, or got too
>     big.
>
> Which script's card should we work on?

**Skip the menu** when the user already asked for something specific. Do
the task instead, following the guide it needs.

## The rule that matters most

**Undocumented is not impossible.** Craft's script docs list the card
components, the layout components a card can use, and a set of classes that
always work. They also say a card only gets the classes Craft ships, so
anything else "may or may not" work. These guides record classes and
patterns outside that list that were checked in the app (an arbitrary glow,
the shine sweep). When neither the docs nor these guides cover an effect,
the honest answer is "untested", and the next step is to try it.

**Props and values are different.** Component names, prop names and enum
values must be exactly as Craft's docs give them: a prop that isn't listed
doesn't exist, and a value that isn't listed is refused. `craft check`
reports those with their lines.

## You cannot see the card

You cannot run the script or look at its card. The user can. Before you tell
a user something can't be done, say this first, in your own words:

> I can't see how a card renders, and Craft's documentation doesn't cover
> everything a card can do, so I can't rule this out just because it isn't
> documented. I can try it, and you can tell me what you see.

Then work the way the Layout Codex's **Start Here** guide describes: change
one thing at a time, say exactly what the user should see and where, wait
for them to look, and treat their description as the truth.

What you **can** check without seeing it:

- **`craft check`** reports a card's unknown components and bad prop values
  with their lines, and warns when a card's written-out parts come near a
  limit.
- **`craft scripts test <path> --input '<json>'`** runs the script as a dry
  run, from your source on disk against the world's files on the server,
  and says whether the card was drawn and how close it came to its limits
  ("Card: drawn, 13.7 of 32 KB, 70 of 200 elements"), or why it wasn't.
  Add `--as <character>` for who is playing, and `--press <action>
  --params '<json>'` to press a Button and see what the action returns or
  the words it refuses with. The script must have been pushed once.

Run both before you hand a card over. They prove the card draws and its
buttons work; only the user can say how it looks.

## How the user tests a card

Tell the user these steps, in their words, the first time you change a card:

1. **The script editor's test run.** Open the script in the app, choose the
   **Test** tab under the code, fill in the input and run it. The card shows
   as players will see it, with its size against the limits. Its buttons
   work too, as the character picked to test as, but **presses there are
   dry runs**: nothing is saved, so a test is safe to repeat.
2. **When a card shows the plain default card or nothing**, the test run
   says why: an unknown component, a bad prop value, or too big.
3. **In a game.** A game keeps the scripts it had when it last synced. A
   change reaches an existing game only after the project is published (a
   private release is enough) and the game's owner presses **Get updates**.
   To try a change in one game before publishing, the user can open the
   game's own workspace copy of the script and paste the new version there.
4. **Phones and the side panel.** Ask the user to look at the card on a
   narrow screen too: cards are often read in the game's story column,
   which is narrower than the editor.

## Which guide to read

| Task | Guide |
| --- | --- |
| Colours, fonts, borders, background art; sheet styling in a card; the three shells (panel, plain, toast); which components to use | **Script Cards — Styling and Shells** |
| The 32 KB and 200-element limits; measuring with `craft scripts test`; what costs most; a size guard that drops extras | **Script Cards — Size Budget** |
| Slot and drag and drop; choice Buttons; tappable pictures; selected glow and ✦; tapping again to undo; slots with an inline picker; why Dialog and Drawer don't work | **Script Cards — Tap Targets and Pickers** |
| Toasts for accomplishments; Craft's motion classes; reveals in turn; animate-pulse, animate-float, shine and twinkle; animated pictures; sound | **Script Cards — Toasts, Motion and Sound** |
| A card too tall for the screen; header bands; smaller slots; short result and EXP strips; cutting prose | **Script Cards — Compact Cards** |
| Which Tailwind classes exist at all | The Layout Codex's **Compiled Class List** (cards use the same stylesheet as sheets) |

## The worked example

**Layout Codex/Script Cards/Script Card Showcase** is a script that draws
four cards from the Layout Codex's own specimen gems. Run it from its
**Test** tab (or with `craft scripts test`) with `card` set to:

- `bench`: a crafting bench in a framed panel. Two **slots** open an inline
  **picker**; the specimens below are **tap targets** that glow, float and
  get a ✦ when picked, and a second tap takes them off; **Set the stone**
  asks first, then turns the card into a toast. This is the hand-built way,
  for a card in the world's own art.
- `drag`: the same job with Craft's own pieces: two `Slot`s filled by
  dragging (or tapping) specimens from a row of tiles, an accent slot that
  refuses Common stones, and a confirm that checks the picks.
- `toast`: the accomplishment card alone: the stone's picture on a pulsing
  gold halo with a light sweeping across it, and ✦ pips for its quality.
- `plain`: a light read-only survey, straight on the story's page with no
  panel.

Each pattern in it is commented with the words the guides use, so searching
the file for "tap target", "picker", "size guard" or "toast" finds the code.
It changes no files. Don't edit it to experiment; copy what you need into
the user's own script.
