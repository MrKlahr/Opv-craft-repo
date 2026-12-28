---
name: Script Card Codex — Full or Lite
description: When, how and why to use the budget version of each theming option
  in the Codex - Lite Static themed buttons, the Winter kit's lite flag, the
  loot containers' budget tier and lite frames, combat bars vs. Craft's Meter,
  Lite corners and borders, the shine vs. a pulse, Craft's own components as the
  cheapest look of all. One table of every option with its Full and Lite cost
  and what Lite gives up, the signs a card needs Lite (repeats, near 32 KB or
  200 elements, 4 KB state, 64 KB source, many cards in a story), the mix rule
  (Full on the one thing that matters), and how to switch and measure.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-731cbd9f57f0
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Full or Lite

Most art in the Codex comes in two weights:

- **Full**: animated inside the picture (sheens, glints, twinkles, a
  one-shot timeline), richer shapes and patterns.
- **Lite** (or **Budget**): the same colors and outlines, **still**, with
  simpler shapes. Usually **half to a quarter** the bytes.

They share palettes, so a Full button and a Lite one sit together without
looking mismatched. That's the point: **choose per element, not per card.**

## 1. Every option, both weights

| Option | Full | Lite / Budget | Lite gives up | Switch |
| --- | --- | --- | --- | --- |
| **Themed buttons** (Royal, Neo-HUD, Nebula, Ink & Blossom) | ~1.1–1.3 KB | ~0.5 KB | The sheen, scanline, twinkles, petal; studs | Use the Lite URI (`D`, `M`, `RIM` slots): **Themed Buttons**, section 2 |
| **Winter buttons** (Yule, Frost, Plain) | ~2.1–2.3 KB | ~0.63 KB | Glow pulse, glints, sheen | `winterBtn(kit, on, true)` |
| **Winter icons** | 0.5–0.7 KB | 0.26–0.28 KB | The star's twinkle, the snowflake's turn | `winterIcon(kit, true)` |
| **Winter progress bar** | 2.2–2.9 KB (3.6 at 100%) | ~1 KB | Track and fill patterns, glint trail, the 100% burst, holly round the pip | `winterBar(kit, from, to, true)`; the pip still slides |
| **Winter corners** (in state) | 1.3–1.6 KB | 0.36–0.79 KB | Pine needles, frost lines | `winterCorner(kit, true)` |
| **Running border tile** | 1.1–1.6 KB | 0.35–0.45 KB | Detail in the motif | `winterStrip(kit, true)` |
| **Loot container** | High-end: one SMIL timeline, 5.6–8.9 KB | Budget: two still frames + a 410 B burst, 4–7 KB, moved by Craft classes | The shake, sparks, lid swing and beam inside the art; replaced by `animate-wiggle` then a zoom swap | **Loot That Gives a Real Item**, section 6 |
| **Loot keyframes** | Loops inside `active` | A few hundred bytes less each | The looping glow and ring | `xxxFrame(c, frame, true)` |
| **Combat bar** | `hitTransitionSvg()`, ~1.9 KB, a drain with a slash | Craft's `Meter` with `from`, a one-element prop list of ~100–200 B | The framed look and the slash; keeps the drain, the ghost and the signed change | **Combat Bars** vs. `Meter` in Craft's docs |
| **Shine sweep** on a toast | ~200 B of arbitrary classes, untested in some versions | `animate-pulse` on a soft white Stack, ~60 B | The moving band of light | **Toasts, Motion and Sound** |
| **A framed card** (corners, border, two dividers) | 3–4 KB | Plain divider (~640 B) and a Tailwind border, ~1 KB | The ornament | **Borders, Corners and Dividers** |
| **Genre palettes** | Colors only | Same | Nothing: color is classes and hex values, almost free | **Genre Palettes** |
| **Craft's own `Button`, `Frame`, `FileTiles`** | n/a | The cheapest of all | Your world's look on the chrome | Use them for the secondary parts of a busy card |

## 2. Why Lite matters

The limits are per card, per state and per script (**Size Budget**):

- **32 KB and 200 elements per card.** Art is written out **every time it's
  used**. One Full button is nothing; six in a choice menu are ~13.6 KB
  (Winter, Full) against ~3.8 KB (Lite). A bar for each of six party
  members: ~17.5 KB against ~6 KB.
- **4 KB of starting state.** Corners stored once in state take 1.6 KB of
  it Full, 0.4–0.8 KB Lite, beside the card's real picks.
- **64 KB of script source.** Lite drawing functions are shorter too.
  A script that only uses Lite can leave the Full code out entirely.
- **A card over a limit shows nothing of yours**, and a press whose next
  card would be over a limit **fails and saves nothing**. A shop that fits
  with 10 items can fail with 14. Lite buys headroom for the world's data.
- **Many cards in one story.** Every card the story has shown stays on the
  page. Craft stills its own loops on a card read back later, but a loop
  inside an SVG is the picture's own and may keep playing (untested). A
  long session of fights with Full bars and buttons can be a lot of motion
  on a phone. Lite pieces are still.
- **Reduced motion.** Craft stills its own classes for players who ask for
  less motion; **SMIL inside an SVG doesn't stop.** Lite has none.
- **Attention.** When everything shimmers, nothing stands out. A Full
  button among Lite ones reads as *the* action.

## 3. When to use which

**Use Full** when:

- it's **the moment**: the chest after a boss, the event's main button, the
  level-up toast, a one-off reward;
- it appears **once** on the card;
- the card has room (measure: under ~20 KB with it).

**Use Lite** when:

- the piece **repeats**: a row of choices, a list of party bars, tiles,
  a menu;
- it's **secondary**: Cancel, Back, Sell, inactive states;
- the card's size **grows with the world's data** (a shop, a stash, a
  picker): what fits today may not with next month's stock;
- the card is shown **often** (every fight round, every Buy): the high-end
  loot timeline is for rare moments, the budget tier for repeats;
- `craft scripts test` says the card is past **~24 KB or ~150 elements**
  at its fullest;
- the script's source is near **64 KB**.

**The mix rule:** Full on the one thing the player should look at, Lite on
everything around it. The event bar Full and the per-player bars Lite. The
Attack button Full, Defend and Flee Lite.

## 4. How to switch

1. **Make `lite` a constant or an input**, never a scattered literal:
   ```js
   const LITE = { primary: false, rest: true };
   themedBtn("Attack", btnUri(PAL.primary, LITE.primary), …);
   themedBtn("Flee", btnUri(PAL.secondary, LITE.rest), …);
   ```
   For a card that grows with data, decide by count:
   `const lite = result.items.length > 8;`
2. **For the Size Budget's size guard**, Lite is a better first step than
   dropping parts: when the card is over, redraw it with `lite = true`
   before giving up any optional element.
3. **Copy only what you use.** If every button is Lite, leave the Full
   templates out of the script.
4. **Measure both** with `craft scripts test`, at the fullest data, and
   tell the creator the numbers: "Full: 22 KB; Lite: 9 KB of 32."

## 5. What to tell the creator

They choose the look; you explain the trade in one or two lines and
recommend. For example:

> Your shop shows each of the merchant's wares as a themed button. With the
> animated buttons the card is about 26 KB, close to the 32 KB limit, so a
> merchant with a few more items would stop showing the card. I'd use the
> still (Lite) version for the item buttons and keep the animated one for
> **Confirm purchase**: it drops to about 12 KB and they share colors, so it
> still looks like one set. Want me to do that?

When they want to compare, the Guides + Demos edition's **Codex Showcase**
has a **Lite** toggle on its Buttons and Winter tabs that shows the card's
size live. In the Guides Only edition, give them two test inputs, one per
weight.
