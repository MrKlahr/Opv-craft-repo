---
name: Script Card Codex — HP Bars That Take Hits
description: "\"\\\"How do I show HP dropping with a hit effect when someone
  takes damage?\\\" A combat script that changes the target's HP field and draws
  a card whose bar plays the hit (trailing damage buffer, impact slash) or a
  heal. Covers what the script returns, drawing the bar, several targets, KO,
  and matching the world's look.\""
$craft:
  referenceId: 01a26737-ca0a-7254-a732-7b8cdbd2d8a5
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — HP Bars That Take Hits

> **"How do I show HP dropping with a hit effect when someone takes damage?"**
> Also asked as: *an attack card*, *a damage animation*, *a healing effect*,
> *a health bar that shakes*.

**The short answer.** The script that deals the damage already knows the HP
before and after. It changes the file, returns both numbers, and the card
draws a bar that plays the change once as it appears. The drawing is in
**Script Card Codex — Combat Bars** (`hitTransitionSvg`).

*See it (Guides + Demos edition):* `Script Card Codex/Scripts/Codex Showcase`,
the **Combat Bars** tab: Take Hit, Heal, Reset.

## 1. The script

```js
async run({ target, damage }, { game }) {
  const foe = await game.files("Character").get(target);            // the world's own type and fields
  if (!foe) throw new Error("No one called " + target + ".");
  const max = foe.maxHp || 1;
  const before = foe.hp ?? max;
  const after = Math.max(0, before - damage);
  await foe.update({ hp: after });
  return {
    name: foe.$name, damage, max,
    beforePct: Math.round((before / max) * 100),
    afterPct: Math.round((after / max) * 100),
    hpText: after + " / " + max,
    down: after === 0,
    seq: Math.floor(Math.random() * 1e9),   // makes this card's bar a new picture, so it always plays
  };
},
```

- **Return percentages** for the bar, and the plain numbers for the words.
- **Return a `seq`**, made in `run()` and passed to the bar. Two cards with
  the same numbers (the goblin takes 4 from full health, twice) would
  otherwise draw the same picture. The browser would show the old, finished
  one, so the second hit wouldn't play. Make it in `run()`, not `card()`,
  which must draw the same card every time it's called.
- **Return words the GM can tell the story from** (`name`, `damage`,
  `down`), since the GM reads the result, not the card.
- A heal is the same with `Math.min(max, before + amount)`: the bar grows.

## 2. The card

```js
card(r) {
  const bar = hitTransitionSvg(r.beforePct, r.afterPct, "jrpg", r.seq);
  return { type: "Stack", props: { direction: "vertical", gap: "sm", className: "w-full" }, children: [
    { type: "Stack", props: { direction: "horizontal", justify: "between", className: "w-full" }, children: [
      { type: "Text", props: { text: r.name, className: "text-sm font-semibold" } },
      { type: "Text", props: { text: "−" + r.damage + " · " + r.hpText, className: "text-xs tabular-nums" } },
    ] },
    { type: "Stack", props: { bgColor: "#171320", bgImage: bar, bgImageFit: "cover",
        className: "w-full h-4 border-y border-amber-300/60 overflow-hidden" } },
    r.down && { type: "Text", props: { text: r.name + " falls!",
        className: "text-sm font-semibold animate-in fade-in zoom-in-95 duration-300 delay-700 fill-mode-backwards" } },
  ] };
},
```

Add the crest and finial caps from **Script Card Codex — Combat Bars**
(section 2) for the framed JRPG look.

## 3. Variations

- **Several targets** (an area attack): return a list of
  `{ name, beforePct, afterPct }` and draw one bar per row. Each bar is about
  2 KB; ten fit easily in 32 KB.
- **Repeated hits on one card** (a duel with an Attack button): keep `prev`
  and `cur` in the result; the action sets `prev: result.cur, cur: newPct, seq: result.seq + 1`
  and the bar replays from where it was. See the showcase's `barHit`.
- **Shields or armor first**: draw two bars (shield above HP) from the same
  function with different palettes; the hit drains the shield bar first.
- **Match the world**: `BAR` holds the fill ramp, buffer and flash colors per
  theme; add the world's own from **Script Card Codex — Genre Palettes**.
