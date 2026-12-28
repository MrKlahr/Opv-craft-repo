---
name: Script Card Codex — Combat Bars
description: '"One-shot hit and heal bars for combat script cards: a single SMIL
  SVG that drops the bar to its new value with a trailing damage buffer and an
  impact slash (or grows it back on a heal), the full hitTransitionSvg() code
  with JRPG and Cyberpunk palettes, how to lay out the bar with its crest and
  finial caps, and the cap templates."'
$craft:
  referenceId: 01a26737-ca0a-7254-a732-67d34ce5a727
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Combat Bars

A health, shield or mana bar on a combat card that **plays the hit**: the bar
drops to its new value, the lost chunk lingers in a bright buffer then drains,
and an impact slash flashes at the new edge. A heal grows the bar back with its
own flash. A card knows both numbers (before and after), so the whole effect is
one SVG that plays once when the card shows.

## 1. How it works

**Use when:** A combat script card (`Fight.script.js`, etc.) already knows
`beforePct` and `afterPct` and should play an impact animation the moment the
card renders.

> **Sheets vs. Script Cards:** Character sheets only see the current field
> value, so they cannot trigger a one-shot impact flash on arbitrary edits
> unless a script records `prevHp`. Combat script cards have both `before` and
> `after` in hand, making one-shot SMIL transitions effortless.

### How the one-shot SVG works (`~1.9 KB`)
1. **Immediate new fill** (`width = afterPct * 3.2`) on a hit, or animated
   `width` expansion (`begin="0.12s" dur="0.55s" fill="freeze"`) on a heal.
2. **Trailing damage buffer** (`x = afterW`, `width = beforeW - afterW`) painted
   in bright amber-white (JRPG) or neon crimson-pink (Cyberpunk). It holds for
   `0.28s` so the player's eye reads the chunk lost, then collapses smoothly
   (`dur="0.55s" fill="freeze"`).
3. **Impact slash & radial flash** anchored at `x = afterW`, flashing once
   (`dur="0.65s" fill="freeze"`).
4. **Idle sheen** (`begin="0.8s" repeatCount="indefinite"`) clipped to the
   final fill width so the bar stays subtly alive after the hit settles.

### Reference implementation

Copy this into the combat script and call it from `card()` with the values the
run already has. It returns a `data:` URI for a `Stack` with
`bgImageFit: "cover"` (no `width`/`height` on the `<svg>`, so it never crops).

```js
const toUri = (svg) => "data:image/svg+xml," +
  svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");

// Palette per theme: fill ramp, buffer colors (hit / heal), flash colors, empty track.
const BAR = {
  jrpg: {
    track: "#171320",
    stops: [["0%", "#0e4d52"], ["55%", "#1fc28e"], ["100%", "#8efcd2"]],
    hitBuf: ["#ff8c42", "#fff5cc"], healBuf: ["#fff7b8", "#a8ffe6"],
    hitFlash: "#ffe08a", healFlash: "#b5ffea",
  },
  cyber: {
    track: "#0a101a",
    stops: [["0%", "#0c2b59"], ["55%", "#12b8e0"], ["100%", "#7cfaff"]],
    hitBuf: ["#ff2e63", "#ffb3c6"], healBuf: ["#80ffdb", "#ffffff"],
    hitFlash: "#ffffff", healFlash: "#a8fff0",
  },
};

// seq: a number that changes on every press, so a repeated hit (100% → 78% twice) still plays.
function hitTransitionSvg(beforePct, afterPct, theme, seq) {
  const p = BAR[theme] || BAR.jrpg;
  const b = Math.max(0, Math.min(100, beforePct));
  const a = Math.max(0, Math.min(100, afterPct));
  const bw = (b * 3.2).toFixed(1), aw = (a * 3.2).toFixed(1);   // 320-wide viewBox
  const isHeal = a > b;
  const diff = (Math.abs(b - a) * 3.2).toFixed(1);
  const buf = isHeal ? p.healBuf : p.hitBuf;
  const flash = isHeal ? p.healFlash : p.hitFlash;
  const stops = p.stops.map(([o, c]) => "<stop offset='" + o + "' stop-color='" + c + "'/>").join("");

  // 1) New fill: instant on a hit, grows on a heal.
  const fill = isHeal
    ? "<rect width='" + bw + "' height='16' fill='url(#hg)'><animate attributeName='width' from='" + bw + "' to='" + aw + "' begin='0.12s' dur='0.55s' fill='freeze' calcMode='spline' keySplines='0.2 0.8 0.2 1'/></rect>"
    : "<rect width='" + aw + "' height='16' fill='url(#hg)'/>";
  // 2) Trailing buffer: the chunk lost (or gained) holds, then collapses.
  const buffer = b === a ? "" : isHeal
    ? "<rect x='" + bw + "' width='0' height='16' fill='url(#bg)' opacity='.85'><animate attributeName='width' values='0;" + diff + ";0' keyTimes='0;0.35;1' dur='0.75s' fill='freeze'/><animate attributeName='x' values='" + bw + ";" + bw + ";" + aw + "' keyTimes='0;0.35;1' dur='0.75s' fill='freeze'/></rect>"
    : "<rect x='" + aw + "' width='" + diff + "' height='16' fill='url(#bg)'><animate attributeName='width' from='" + diff + "' to='0' begin='0.28s' dur='0.55s' fill='freeze' calcMode='spline' keySplines='0.4 0 0.2 1'/></rect>";
  // 3) Impact slash + radial flash at the new edge, once.
  const ix = Number(aw);
  const slash = b === a ? "" :
    "<g opacity='0'><polygon points='" + (ix - 18) + ",16 " + (ix + 2) + ",0 " + (ix + 10) + ",0 " + (ix - 10) + ",16' fill='" + flash + "'/><circle cx='" + ix + "' cy='8' r='11' fill='url(#rg)'/><animate attributeName='opacity' values='0;1;0.85;0' keyTimes='0;0.08;0.35;1' dur='0.65s' fill='freeze'/></g>";
  // 4) Idle sheen clipped to the final fill.
  const sheen = "<rect x='-70' width='70' height='16' fill='url(#sh)' clip-path='url(#cp)'><animate attributeName='x' values='-70;340;340' keyTimes='0;.5;1' begin='0.8s' dur='4s' repeatCount='indefinite'/></rect>";

  return toUri(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 16' preserveAspectRatio='none'><!--" + (seq || 0) + "--><defs>" +
    "<linearGradient id='hg' x1='0' y1='0' x2='1' y2='0'>" + stops + "</linearGradient>" +
    "<linearGradient id='bg' x1='0' y1='0' x2='1' y2='0'><stop stop-color='" + buf[0] + "'/><stop offset='1' stop-color='" + buf[1] + "'/></linearGradient>" +
    "<radialGradient id='rg'><stop stop-color='#fff' stop-opacity='1'/><stop offset='.5' stop-color='" + flash + "' stop-opacity='.65'/><stop offset='1' stop-color='" + flash + "' stop-opacity='0'/></radialGradient>" +
    "<linearGradient id='sh'><stop offset='0' stop-color='#fff' stop-opacity='0'/><stop offset='.5' stop-color='#fff' stop-opacity='.45'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></linearGradient>" +
    "<clipPath id='cp'><rect width='" + aw + "' height='16'/></clipPath></defs>" +
    "<rect width='320' height='16' fill='" + p.track + "'/>" +
    buffer + fill + sheen +
    "<rect width='" + aw + "' height='1.4' fill='#fff' fill-opacity='.5'/>" +
    slash + "</svg>"
  );
}

// In card(): a crest Image, the bar Stack, and a finial Image in one no-wrap row.
// { type: "Stack", props: { bgColor: BAR.jrpg.track, bgImage: hitTransitionSvg(result.prev, result.cur, "jrpg", result.seq),
//   bgImageFit: "cover", className: "flex-1 min-w-0 h-4 border-y border-amber-300/60 overflow-hidden" } }
```

- **Each render plays once.** The card redraws after every action. Store
  `prev`, `cur` and `seq` in the result. On each hit, move `cur` into `prev`
  and add 1 to `seq`.
- **Always pass `seq`.** Without it, the same hit from the same health
  (Reset, then Take Hit again) makes the same picture. The browser then
  reuses the old one, already finished, and the bar jumps instead of
  dropping. **Script Card Codex — SVG Art in Cards**, section 3, explains
  why.
- **Crest and finial caps** for the row ends are in section 3 below.
- **A bar with a pip that slides along it** (a progress marker that stays
  round at any width) is in **Script Card Codex — Winter and Christmas
  Kit**, section 3. It's drawn without a `viewBox`, so it uses percentages
  instead of the 320-wide coordinates here.

## 2. The bar's row on the card

```js
row({ gap: "none", className: "w-full flex-nowrap items-center my-1" }, [
  el("Image", { src: crest, alt: "", size: "sm", className: "w-6 h-6 shrink-0 -mr-1 z-10 rounded-none" }),
  el("Stack", { bgColor: BAR.jrpg.track, bgImage: hitTransitionSvg(result.prev, result.cur, "jrpg", result.seq),
    bgImageFit: "cover", className: "flex-1 min-w-0 h-4 border-y border-amber-300/60 overflow-hidden" }),
  el("Image", { src: finial, alt: "", size: "sm", className: "w-3.5 h-4 shrink-0 -ml-px rounded-none" }),
])
```

Store `prev`, `cur` and `seq` in the result. An action that deals damage sets
`prev: result.cur, cur: newValue, seq: result.seq + 1`, so the next card plays
the drop from where the last one ended, even when the same drop came before.
A script run that draws a new card starts `seq` at `Math.floor(Math.random() * 1e9)`.

## 3. Crest and finial caps

Caps sit at each end of the bar's row: an `Image` (`size: "sm"`) with the cap
as its `src`, `shrink-0`, and `-mr-1` / `-ml-px` so they tuck against the bar.
They keep their `width`/`height` (they're drawn at a fixed size, not
stretched). Slots: `RIM` frame color, `TRACK` the empty bar's color.

**Diamond Gem Crest (`26×26`)** — slots: `GEM_L`, `GEM_D`, `RIM`. Add `<animate attributeName='opacity' values='1;.35;1' dur='.75s' repeatCount='indefinite'/>` inside the inner gem `<path>` for Critical pulse:

```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cdefs%3E%3ClinearGradient id='gm' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='GEM_L'/%3E%3Cstop offset='1' stop-color='GEM_D'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M13 1L25 13L13 25L1 13Z' fill='%23181420' stroke='RIM' stroke-width='1.5'/%3E%3Cpath d='M13 5L21 13L13 21L5 13Z' fill='url(%23gm)'/%3E%3Cpath d='M13 5L17 13L13 11L9 13Z' fill='%23fff' fill-opacity='.45'/%3E%3C/svg%3E
```

**Pointed Right Finial (`14×16`)** — slots: `RIM`, `TRACK` (matches `h-4` rail height pixel-for-pixel):

```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='16' viewBox='0 0 14 16'%3E%3Cpath d='M0 .75H4.5L12.8 8L4.5 15.25H0' fill='TRACK' stroke='RIM' stroke-width='1.5'/%3E%3Cpath d='M1 3.5H4L9.2 8L4 12.5H1' fill='none' stroke='RIM' stroke-opacity='.4' stroke-width='.7'/%3E%3C/svg%3E
```

**Cyber Chamfered Crest (`26×22`) & Finial (`14×16`)** — slots: `ACCENT`, `TRACK`:

```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='22' viewBox='0 0 26 22'%3E%3Cpath d='M6 1H25V21H1V6Z' fill='TRACK' stroke='ACCENT' stroke-width='1.4'/%3E%3Cpath d='M8 5H21V17H5V8Z' fill='ACCENT' fill-opacity='.2'/%3E%3Cpath d='M9 11H19M14 6V16' stroke='ACCENT' stroke-width='1.6'/%3E%3C/svg%3E
```

```text
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='16' viewBox='0 0 14 16'%3E%3Cpath d='M0 .75H13V10.5L7.5 15.25H0' fill='TRACK' stroke='ACCENT' stroke-width='1.5'/%3E%3Cpath d='M2 4H9.5V9.2L6.5 12H2' fill='ACCENT' fill-opacity='.28'/%3E%3C/svg%3E
```

*Live example (Guides + Demos edition only):* `Script Card Codex/Scripts/Codex Showcase` — the **Combat Bars** tab:
Take Hit, Heal, Reset and a theme switch.
