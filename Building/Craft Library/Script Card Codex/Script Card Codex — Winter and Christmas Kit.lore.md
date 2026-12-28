---
name: Script Card Codex — Winter and Christmas Kit
description: '"Two ready-made seasonal looks for script cards, plus a plain
  recolor: Yule Folk (crimson, forest green and gold, with holly, pine and
  stars) and Winter Frost (midnight navy, ice blue and silver, with snowflakes).
  Each has a framed card (corners, running border, divider), buttons with
  inactive, active, pressed and looping states, and a progress bar whose pip
  slides along it and bursts at 100%. Every piece has a Lite budget version, and
  each kit has muted, bright and candy moods. Covers what each piece is, sizes
  Full and Lite, how to use the kit for a holiday event, rules for making a new
  mood, and the complete code."'
$craft:
  referenceId: 01a26737-ca0a-7254-a732-b1ac27ba48a6
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Winter and Christmas Kit

> **"We're running a Christmas event. Can the cards look festive?"** Also
> asked as: *a winter theme*, *holly and snowflakes*, *an advent or event
> progress bar*, *a gift card*, *snowy buttons*.

*See it (Guides + Demos edition):* `Script Card Codex/Scripts/Codex
Showcase`, **Winter** tab. **Progress +20%** slides the pip, **Reset** sends
it back, **Next Kit** cycles Yule Folk → Winter Frost → Plain, **Next Mood**
cycles normal → muted → bright → candy, and **Lite** switches to the budget
versions and shows the card's size. Every
piece's code is in section 7, so the Guides Only edition has it too.

| Kit | Colors | Motifs | Pip |
| --- | --- | --- | --- |
| **Yule Folk** | Crimson, forest green, gold | Holly and berries, pine, gold stars; a fair-isle diamond fill | A gold star between two holly leaves |
| **Winter Frost** | Midnight navy, ice blue, silver | Snowflakes, chevron arrows, glints | A glowing snowflake |
| **Plain** | Stone and parchment gold, on Frost's button and bar shapes | Tapered line and dot | A ringed dot |

The buttons and bars use the same ideas as **Script Card Codex — Themed
Buttons** and **Script Card Codex — Combat Bars**; these are seasonal skins
of them. The frame pieces are explained in **Script Card Codex — Borders,
Corners and Dividers**.

## 1. The pieces

| Function | Returns | Draw it on |
| --- | --- | --- |
| `winterCorner(kit, lite)` | The top-left corner (48×48) | Four `absolute w-10 h-10` Stacks, rotated, the picture kept once in state |
| `winterStrip(kit, lite)` | A running-border tile (96×24, Lite 64×24) | `w-full h-6` Stack, `bgImageFit: "tile_x"` (Yule, Frost) |
| `plainDivider(color)` | A tapered line and dot | `w-full h-3` Stack, `"cover"` |
| `winterBtn(kit, on, lite)` | A button plaque: `on` true = active, false = inactive | `relative h-10 px-4 w-40 grow min-w-0` Stack, `"cover"` |
| `winterIcon(kit, lite)` | The 16×16 icon beside a label: a twinkling star, a turning snowflake, or a diamond | `Image`, `w-4 h-4` |
| `winterBar(kit, from, to, lite)` | A progress bar that slides from `from`% to `to`%, with its pip | `w-full h-7` Stack, `"cover"` |

- **`kit`** is `"yule"`, `"frost"` or `"plain"`, or a kit object from
  `winterMood(kit, mood)` (section 6). The `WINTER` object holds each kit's
  color slots and the card's text colors. Its `shape` key picks the
  drawings.
- **`lite`** set to `true` draws the budget version (section 2).

## 2. Sizes: Full and Lite

Bytes of each picture as it sits in the card. A card may be 32,768 bytes,
and its starting state 4,096.

| Piece | Yule Folk (Full → Lite) | Winter Frost | Plain |
| --- | --- | --- | --- |
| Active button | 2,266 → 634 | 2,113 → 634 | 2,113 → 634 |
| Inactive button (one version) | 612 | 587 | 587 |
| Icon | 514 → 260 | 700 → 282 | 220 |
| Progress bar, moving | 2,920 → 985 | 2,506 → 1,007 | 2,173 → 935 |
| Progress bar at 100% (burst) | 3,565 → 989 | 3,151 → 1,011 | 2,818 → 939 |
| Corner (once, in state) | 1,628 → 791 | 1,346 → 359 | 300 |
| Running border tile | 1,106 → 454 | 1,602 → 352 | (uses the divider, 642) |

**The whole Showcase Winter card**: Yule 15.0 → 9.6 KB, Frost 15.0 →
9.1 KB, Plain 11.7 → 9.1 KB, each with 32 elements. Pressing **Lite** in the
Showcase shows the card's size live.

**What Lite leaves out:**

- buttons: the glow pulse, the glints and the sheen;
- icons: the star's twinkle and the snowflake's turn;
- bars: the track and fill patterns, the trail of glints, and the 100% burst;
- corners: the pine needles and frost lines;
- the holly leaves around the bar's pip.

**What Lite keeps:** every color, every shape's outline, and the pip sliding
to its new value.

**When Lite is worth it.** One framed card with two buttons and a bar is
15 KB Full, which is fine. The budget matters when pieces repeat:

| Card | Full | Lite |
| --- | --- | --- |
| Six active buttons (a choice menu) | ~13.6 KB | ~3.8 KB |
| A bar for each of six party members | ~17.5 KB | ~6 KB |
| The corner in state, next to other state | 1.6 KB of 4 KB | 0.4–0.8 KB |

**Mix them.** Use Full for the one button that matters (the event's main
action) and Lite for the rest. Use Full for the event's bar and Lite for a
list of per-player bars. The two weights share colors, so they match.

## 3. Buttons: the four states

The mockup's states map onto a card like this:

| State | How |
| --- | --- |
| **Inactive** | `winterBtn(kit, false)`: Yule is a green plaque with a gold running stitch, Frost a dark navy plaque. The see-through Button gets `disabled: true`, and the Stack gets `opacity-80` |
| **Active / hover** | `winterBtn(kit, true)`: the crimson (or ice-blue) plaque with its gold (or silver) frame. The tap Button's `hover:bg-white/10` lightens it under a mouse |
| **Pressed** | `active:scale-95` on the button's Stack. It shrinks while the finger or mouse is down, because `:active` reaches the Stack from the tap Button inside it |
| **Loop** (glow pulse, sparkle wave, shimmer) | All three play at once in the active plaque: the rim brightens and fades (2.4 s), three glints light one after another, and a sheen sweeps across (3.6 s) |

The icon and label are separate elements, not part of the plaque, so the
plaque can stretch without squashing the star:

```js
const wBtn = (label, on) =>
  el("Stack", {
    direction: "horizontal", align: "center", justify: "center", gap: "xs",
    bgImage: winterBtn(kit, on, lite), bgImageFit: "cover",
    className: "relative h-10 px-4 w-40 grow min-w-0 overflow-hidden transition-transform" + (on ? " active:scale-95" : " opacity-80"),
  }, [
    el("Image", { src: winterIcon(kit, lite), alt: "", size: "sm", className: "w-4 h-4 shrink-0 rounded-none pointer-events-none" }),
    txt(label, on ? k.text : k.offText, "text-xs font-semibold uppercase tracking-widest pointer-events-none whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"),
    el("Button", { label: NO_LABEL, className: TAP_CLS, ...(on ? {} : { disabled: true }) }, null, press(action)),
  ]);
```

`w-40 grow` lets two buttons share a row on a wide card. On a phone, a long
label such as "Merry & Bright" would overflow a half-width button, so the
second button wraps under the first. `NO_LABEL` and `TAP_CLS` are in
**Script Card Codex — Themed Buttons**.

## 4. The progress bar with a pip

`winterBar(kit, from, to)` draws the whole bar: the track and its pattern,
the fill, a highlight and the pip. It plays once: the fill and pip slide from
`from`% to `to`% in 0.9 s, with a short trail of glints behind the pip. At
100%, a ring pulses and a starburst turns behind the pip, forever.

- **The pip stays round at any width.** The SVG has no `viewBox`, so its
  coordinates are the Stack's real pixels and percentages of its width. The
  pip is a 1 × 1 nested `<svg>` at `x='35%'`, drawn around its own (0, 0).
  The trick is explained in **Script Card Codex — Borders, Corners and
  Dividers**, section 3.
- **The track runs from 6% to 94% of the Stack**, so the pip has room at 0%
  and 100%. Below about 250 px of bar, the pip's edge touches the end at
  0%. Keep the bar `w-full`.
- **`h-7` (28 px) is required.** The track is 10 px tall at y = 9, the pip is
  centered at y = 14, and the 100% burst reaches 15 px out. A shorter Stack
  cuts it.
- **Replaying.** The card redraws after every press. Keep `prev`, `cur` and
  `seq` in the result: an action sets `prev: result.cur, cur: next,
  seq: result.seq + 1`, and the bar plays from where it was. For a press
  that shouldn't move the bar, set `prev` to `cur`.
- **Always pass `seq`.** Without it, a slide that happened before (0% →
  20% again after a reset) makes the same picture. The browser reuses the
  old, finished one, and the pip jumps instead of sliding. That's the
  "sometimes it slides, sometimes it doesn't" bug. Start `seq` in `run()`
  at `Math.floor(Math.random() * 1e9)`, so separate cards never match
  either. **Script Card Codex — SVG Art in Cards**, section 3, explains why.

```js
el("Stack", { bgImage: winterBar(kit, s.prev, s.cur, lite, s.seq), bgImageFit: "cover", className: "w-full h-7" })
```

## 5. Using it for a holiday event

- **Event progress** (gifts delivered, candles lit, days of an advent
  calendar): a counter on a file or a tracker. A script reads it and returns
  `prev`/`cur` percentages. The card draws `winterBar` and says "Complete!"
  at 100%.
- **A gift that gives a real item:** **Script Card Codex — Loot That Gives a
  Real Item**. Its gift box has a Christmas palette (green with a red
  ribbon). Put it in a Yule frame: the corners, a running border under the
  title, and a **Take** button drawn with `winterBtn("yule", true)`.
- **A seasonal shop:** **Script Card Codex — A Shop With Stock and Bag**, in
  a Frost frame, with the buttons swapped for `winterBtn("frost", …)`.
- **The event ends.** Swap `kit` back to the world's own look in one place.
  Keep the kit name in one constant at the top of the script, not in each
  card.

## 6. Moods and recoloring

Each kit is one object of color slots in `WINTER`. The **Plain** kit is
Frost's colors with every slot replaced (`{ ...WINTER.frost, D: …, M: … }`),
which shows that a recolor is a few lines. Shapes never change; only the
slots do:

| Slot | Yule Folk | Winter Frost | Used for |
| --- | --- | --- | --- |
| `D` `M` `L` | `#5c0f16` `#a8202c` `#d6434a` | `#1d4573` `#3f78ad` `#8cc4ea` | Active plaque and bar fill, dark → light |
| `GD` `G` | `#123d24` `#1f5c35` | `#08142a` `#0f2140` | Inactive plaque, bar track |
| `goldD` `gold` `goldL` | `#9c6f22` `#e8b84a` `#fff0b3` | `#4f7fae` `#9fd3f2` `#ffffff` | Frames, stars, snowflakes, glints |
| `leaf` `leafL` `berry` | `#1f6b3a` `#4fa368` `#d42a34` | (unused) | Holly and pine |
| `panel` `border` `head` `label` `text` `offText` | the card around it | | Card background and text |

### Ready moods: muted, bright, candy

`WINTER_MOODS` holds three ready moods for each kit, as overrides of its
slots. `winterMood(kit, mood)` merges one in and returns a kit object that
every function accepts:

```js
const k = winterMood("yule", "candy");               // or "muted", "bright"; "" = the kit as drawn
winterBtn(k, true); winterBar(k, prev, cur); winterCorner(k);   // card text: k.text, k.head, k.panel…
```

| Mood | Yule Folk becomes | Winter Frost becomes | Plain becomes |
| --- | --- | --- | --- |
| **muted** | Dusty rose, sage and antique gold: a faded tapestry | Slate and fog: an overcast morning | Warm stone and pewter |
| **bright** | Vivid red, emerald and sunshine gold | Electric blue and cyan: an ice rink under lights | Bright gold on near-black |
| **candy** | Candy-cane red and pink with mint green | Pastel lilac, pink and white: sugar frost | Rose gold and blush |

*See them:* the Showcase's **Next Mood** button cycles normal → muted →
bright → candy for whichever kit is showing.

### Making your own mood (for the assistant)

You can't see the result, so change colors by rules, not by eye. Then tell
the creator which mood you made and ask them to look at the Showcase or
their card.

1. **Keep the ladders in order.** `D` darker than `M` darker than `L`, and
   `goldD` darker than `gold` darker than `goldL`. The drawings rely on the
   order: shadows use `D`, frames `goldD`, glints `goldL`.
2. **Keep inactive darker than active.** `GD` and `G` (the inactive plaque
   and the bar's track) stay clearly darker than `M`, or players can't tell
   a pressable button from a disabled one.
3. **Keep text readable.** `text` sits on `M` and `offText` on `G`. Keep
   their lightness at least 40 points apart (HSL). The labels have a dark
   drop shadow, which helps but doesn't replace contrast.
4. **Move every slot together.** Shift the whole kit, not one color: the
   ramp, the gold ramp, holly and berries, and the card's `panel`, `head`,
   `label`, `text` and `offText`.

How each mood moves the colors (HSL: hue, saturation, lightness):

| Mood | Saturation | Lightness | Gold | Panel |
| --- | --- | --- | --- | --- |
| **Muted** | Down to 20–40% | Pull `D` up and `L` down toward the middle (`D` 20–30%, `L` 50–60%) | Antique: desaturated, a step darker | Neutral or warm gray, dark |
| **Bright** | Up to 85–100% | `M` 45–55%, `L` 60–70%; keep `D` at 25–35% so frames still show | Saturated yellow or cyan | Near black, so the colors pop |
| **Candy** | 50–80% | Pastels: `L` and `gold` 75–92%, `goldL` white; `M` no lighter than 65% so white text reads | Pale pink, mint or white | **Stays dark** (lightness 15–25%): pastels glow on dark and wash out on light |

**Keep the hue, change the mood.** A muted Yule is still red and green. To
change the colors themselves (a teal-and-violet "northern lights" Frost, a
gold-and-burgundy Yule), keep the same rules and swap the hues. The ready
ramps in **Script Card Codex — SVG Art in Cards**, section 4, are good
starting points.

```js
// A new mood is one object of overrides. Add it to WINTER_MOODS, or merge it directly:
const northernLights = { ...WINTER.frost,
  D: "#0f4a4a", M: "#1f9e8c", L: "#7cf2c8", GD: "#071a22", G: "#0d2a36",
  goldD: "#6a4fb8", gold: "#b79cff", goldL: "#f0e6ff",
  panel: "rgba(6,18,26,0.96)", head: "#c8fff0", label: "#9fd8cc", text: "#f2fffb", offText: "#b8e0d8" };
```

## 7. The code

Copy this into the world's script. It needs `toUri` from **Script Card
Codex — SVG Art in Cards**:
`const toUri = (svg) => "data:image/svg+xml," + svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");`.
Remove the kits the world won't use. Each function only reads its own
kit's slots.

```js
// ===================== Demo 3: Winter kits (Yule Folk, Winter Frost) + plain frame pieces =====================
// Every function returns a data: URI. `kit` is "yule", "frost", "plain", or a kit object from winterMood().
// `lite` = true draws the budget version: no loops, no patterns, simpler shapes.

const SVG_NS = "<svg xmlns='http://www.w3.org/2000/svg'";
const f1 = (n) => +n.toFixed(1);
// Polygon points for a star with `n` points around (cx, cy).
function starPts(cx, cy, R, r, n) {
  const out = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2, d = i % 2 ? r : R;
    out.push(f1(cx + d * Math.cos(a)) + "," + f1(cy + d * Math.sin(a)));
  }
  return out.join(" ");
}
// One holly leaf, stem at (0,0), pointing along +x, 18 long.
const HOLLY = "0,0 3,-3 5,-2 8,-5 10,-3 13,-5 15,-2 18,0 15,2 13,5 10,3 8,5 5,2 3,3";
const leaf = (x, y, deg, s, k) =>
  "<g transform='translate(" + x + " " + y + ") rotate(" + deg + ") scale(" + s + ")'><polygon points='" + HOLLY + "' fill='" + k.leaf + "'/><path d='M1 0H16' stroke='" + k.leafL + "' stroke-width='.8'/></g>";
const berries = (x, y, k) =>
  "<g fill='" + k.berry + "'><circle cx='" + x + "' cy='" + y + "' r='2.4'/><circle cx='" + (x + 4) + "' cy='" + (y + 1.5) + "' r='2.1'/><circle cx='" + (x + 1) + "' cy='" + (y + 4) + "' r='2'/></g>" +
  "<circle cx='" + (x - .7) + "' cy='" + (y - .7) + "' r='.7' fill='#fff' fill-opacity='.6'/>";
// A six-armed snowflake, centre (0,0), radius R, as a <g> of <use>s of one arm.
const flake = (R, color, w) =>
  "<g stroke='" + color + "' stroke-width='" + w + "' stroke-linecap='round' fill='none'><path id='a' d='M0 0V-" + R + "M0 -" + f1(R * .5) + "l-" + f1(R * .24) + " -" + f1(R * .24) + "M0 -" + f1(R * .5) + "l" + f1(R * .24) + " -" + f1(R * .24) + "M0 -" + f1(R * .78) + "l-" + f1(R * .16) + " -" + f1(R * .16) + "M0 -" + f1(R * .78) + "l" + f1(R * .16) + " -" + f1(R * .16) + "'/>" +
  [60, 120, 180, 240, 300].map((d) => "<use href='#a' transform='rotate(" + d + ")'/>").join("") + "</g>";
// Budget snowflake: three crossed lines.
const flakeLite = (R, color, w) => {
  const x = f1(R * .866), y = f1(R / 2);
  return "<path d='M0 -" + R + "V" + R + "M-" + x + " -" + y + "L" + x + " " + y + "M-" + x + " " + y + "L" + x + " -" + y + "' stroke='" + color + "' stroke-width='" + w + "' stroke-linecap='round'/>";
};
const sparkle = (x, y, s, color) =>
  "<path d='M" + x + " " + (y - s) + "Q" + x + " " + y + " " + (x + s) + " " + y + "Q" + x + " " + y + " " + x + " " + (y + s) + "Q" + x + " " + y + " " + (x - s) + " " + y + "Q" + x + " " + y + " " + x + " " + (y - s) + "Z' fill='" + color + "'/>";

// Color slots per kit. `shape` picks the drawings; every other key is a color.
const WINTER = {
  yule: {
    shape: "yule", title: "Yule Folk · crimson, forest & gold", panel: "rgba(26,14,14,0.96)", border: "border-amber-300/45",
    head: "#f3d27a", label: "#d9c3a0", text: "#fff3d6", offText: "#e9d9a8",
    D: "#5c0f16", M: "#a8202c", L: "#d6434a", GD: "#123d24", G: "#1f5c35", goldD: "#9c6f22", gold: "#e8b84a", goldL: "#fff0b3",
    leaf: "#1f6b3a", leafL: "#4fa368", berry: "#d42a34",
    label1: "Merry & Bright", label2: "Wrap Gifts",
  },
  frost: {
    shape: "frost", title: "Winter Frost · navy, ice & silver", panel: "rgba(9,18,36,0.96)", border: "border-sky-200/40",
    head: "#cfe9fb", label: "#9fb8d1", text: "#f2faff", offText: "#b9cce0",
    D: "#1d4573", M: "#3f78ad", L: "#8cc4ea", GD: "#08142a", G: "#0f2140", goldD: "#4f7fae", gold: "#9fd3f2", goldL: "#ffffff",
    leaf: "#c7d3e0", leafL: "#ffffff", berry: "#9fd3f2",
    label1: "Celebrate", label2: "Snowfall",
  },
};
// The plain kit recolors Frost's colors and draws its own simple shapes.
WINTER.plain = {
  ...WINTER.frost, shape: "plain", title: "Plain · tapered line and dot", panel: "rgba(22,22,26,0.96)", border: "border-stone-300/35",
  head: "#ece4d4", label: "#b8b0a2", text: "#fbf7ef", offText: "#cfc7b8",
  D: "#3a3631", M: "#6b645a", L: "#b3a990", GD: "#161514", G: "#24221f", goldD: "#8a7f66", gold: "#d8c9a3", goldL: "#fffaf0",
  label1: "Continue", label2: "Later",
};
// Moods: slot overrides on top of a kit. winterMood("yule", "candy") is a kit object every function accepts.
const WINTER_MOODS = {
  yule: {
    muted: { panel: "rgba(28,22,22,0.96)", head: "#e3d3b0", label: "#bcae9a", text: "#f6ecdc", offText: "#d8cbb4",
      D: "#4a2226", M: "#7d3c40", L: "#a8676a", GD: "#1f2e26", G: "#34493c", goldD: "#7d6640", gold: "#bfa673", goldL: "#ede0c2",
      leaf: "#3f5e48", leafL: "#7d9a84", berry: "#a8484e" },
    bright: { panel: "rgba(30,8,10,0.96)", head: "#ffd84a", label: "#f5d6a8", text: "#fffbe8", offText: "#fff0b8",
      D: "#8a0a14", M: "#e01b2b", L: "#ff5a5f", GD: "#0a5a2a", G: "#12a04a", goldD: "#c48a00", gold: "#ffc928", goldL: "#fff6c2",
      leaf: "#13a347", leafL: "#6ff09a", berry: "#ff2a3a" },
    candy: { panel: "rgba(46,18,30,0.96)", head: "#ffd6e0", label: "#f3b8c8", text: "#ffffff", offText: "#e8fff6",
      D: "#b5172f", M: "#ef3b55", L: "#ff8fa3", GD: "#2f8f73", G: "#5cc7a6", goldD: "#e8a0b4", gold: "#fff4f6", goldL: "#ffffff",
      leaf: "#3fbf8f", leafL: "#b8f5dd", berry: "#ff4d6d" },
  },
  frost: {
    muted: { panel: "rgba(16,20,26,0.96)", head: "#d6dee6", label: "#9aa7b3", text: "#f1f4f7", offText: "#b6c0c9",
      D: "#2c3a4a", M: "#52677d", L: "#8fa3b5", GD: "#10161f", G: "#1c2530", goldD: "#5f7080", gold: "#a9b7c4", goldL: "#e4eaf0" },
    bright: { panel: "rgba(4,10,30,0.97)", head: "#b8f6ff", label: "#8fd8ff", text: "#ffffff", offText: "#c8ecff",
      D: "#0a4fb0", M: "#1f8fff", L: "#6fe3ff", GD: "#040c24", G: "#0a1c48", goldD: "#2fa8ff", gold: "#7ff0ff", goldL: "#ffffff" },
    candy: { panel: "rgba(36,28,66,0.96)", head: "#ffe0f6", label: "#d8c8f2", text: "#ffffff", offText: "#e6dcff",
      D: "#6a5bc4", M: "#9a8ce8", L: "#f2b8e6", GD: "#2a2350", G: "#3b3170", goldD: "#c59be8", gold: "#ffd1f0", goldL: "#ffffff" },
  },
};
WINTER_MOODS.plain = {
  muted: { panel: "rgba(22,22,22,0.96)", head: "#e2ddd4", label: "#a7a197", text: "#f5f2ec", offText: "#c4beb4",
    D: "#3a3836", M: "#5c5955", L: "#8c8780", GD: "#151413", G: "#211f1d", goldD: "#6e6a62", gold: "#a8a297", goldL: "#e8e4dc" },
  bright: { panel: "rgba(24,18,8,0.97)", head: "#ffe08a", label: "#e6cf9a", text: "#fffaf0", offText: "#f0dca8",
    D: "#5a3c08", M: "#b07a12", L: "#f0c040", GD: "#1a1408", G: "#2a200c", goldD: "#c99a2e", gold: "#ffd65c", goldL: "#fff6d6" },
  candy: { panel: "rgba(40,26,36,0.96)", head: "#ffe3ef", label: "#e2bccd", text: "#ffffff", offText: "#f2d6e2",
    D: "#8a4a6a", M: "#c97a9e", L: "#f5c0d4", GD: "#2e1f2a", G: "#45303e", goldD: "#d49ab4", gold: "#ffd9e8", goldL: "#ffffff" },
};
const winterMood = (kit, mood) => ({ ...WINTER[kit], ...((WINTER_MOODS[kit] || {})[mood] || {}) });
const kitOf = (kit) => (typeof kit === "string" ? WINTER[kit] || WINTER.yule : kit);

// ---- Buttons: plaque art only (stretched with cover), the icon and label are separate elements ----
function winterBtn(kit, on, lite) {
  const k = kitOf(kit), yule = k.shape === "yule";
  const shape = "<rect x='2' y='2' width='216' height='36' rx='" + (yule ? 7 : 9) + "'";
  const ns = " vector-effect='non-scaling-stroke'";
  const inner = (op, dash) => "<rect x='6' y='6' width='208' height='28' rx='4' fill='none' stroke='" + k.gold + "' stroke-opacity='" + op + "' stroke-width='.9'" + (dash ? " stroke-dasharray='2 2.5'" : "") + ns + "/>";
  if (!on) {
    // Inactive: Yule is a green plaque with a gold running stitch; Frost a dark navy plaque.
    return toUri(SVG_NS + " viewBox='0 0 220 40' preserveAspectRatio='none'><defs><linearGradient id='g' x2='0' y2='1'><stop stop-color='" + k.G + "'/><stop offset='1' stop-color='" + k.GD + "'/></linearGradient></defs>" +
      shape + " fill='url(#g)' stroke='" + k.goldD + "' stroke-width='1.2'" + ns + "/>" + inner(.55, yule) + "</svg>");
  }
  const grad = "<linearGradient id='g' x2='0' y2='1'><stop stop-color='" + k.L + "'/><stop offset='.45' stop-color='" + k.M + "'/><stop offset='1' stop-color='" + k.D + "'/></linearGradient>";
  if (lite) {
    return toUri(SVG_NS + " viewBox='0 0 220 40' preserveAspectRatio='none'><defs>" + grad + "</defs>" +
      shape + " fill='url(#g)' stroke='" + k.goldD + "' stroke-width='1.2'" + ns + "/>" + inner(.85) + "</svg>");
  }
  const pulse = "<animate attributeName='stroke-opacity' values='.15;.9;.15' dur='2.4s' repeatCount='indefinite'/>";
  const tw = (x, y, s, d, b) => "<g opacity='0'>" + sparkle(x, y, s, k.goldL) + "<animate attributeName='opacity' values='0;1;0' dur='" + d + "s' begin='" + b + "s' repeatCount='indefinite'/></g>";
  return toUri(SVG_NS + " viewBox='0 0 220 40' preserveAspectRatio='none'><defs>" + grad +
    "<linearGradient id='s'><stop stop-color='#fff' stop-opacity='0'/><stop offset='.5' stop-color='#fff' stop-opacity='.32'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></linearGradient>" +
    "<clipPath id='c'>" + shape + "/></clipPath></defs>" +
    shape + " fill='url(#g)' stroke='" + k.goldD + "' stroke-width='1.2'" + ns + "/>" +
    // Glow pulse: the outer rim brightens and fades.
    shape + " fill='none' stroke='" + k.goldL + "' stroke-width='2.2'" + ns + ">" + pulse + "</rect>" + inner(.85) +
    (yule ? "<path d='M10 12V10H13M210 12V10H207M10 28V30H13M210 28V30H207' fill='none' stroke='" + k.goldL + "' stroke-width='1.1'" + ns + "/>" : "") +
    // Shimmer: a sheen sweeps across.
    "<rect x='-60' width='60' height='40' fill='url(#s)' clip-path='url(#c)'><animate attributeName='x' values='-60;240;240' keyTimes='0;.4;1' dur='3.6s' repeatCount='indefinite'/></rect>" +
    // Sparkle wave: three glints, one after another.
    "<g clip-path='url(#c)'>" + tw(44, 9, 2.6, 2.4, 0) + tw(116, 31, 2.2, 2.4, .8) + tw(190, 10, 2.8, 2.4, 1.6) + "</g></svg>");
}
// Icon beside the label: a twinkling gold star (Yule), a slowly turning snowflake (Frost) or a diamond (Plain).
function winterIcon(kit, lite) {
  const k = kitOf(kit);
  if (k.shape === "plain") return toUri(SVG_NS + " width='16' height='16' viewBox='0 0 16 16'><path d='M8 2L12 8L8 14L4 8Z' fill='" + k.gold + "'/><circle cx='8' cy='8' r='1.6' fill='" + k.goldL + "'/></svg>");
  if (k.shape === "yule") {
    return toUri(SVG_NS + " width='16' height='16' viewBox='0 0 16 16'><g transform='translate(8 8)'><polygon points='" + starPts(0, 0, 7.5, 1.6, 4) + "' fill='" + k.gold + "'/>" +
      (lite ? "" : "<polygon points='" + starPts(0, 0, 4.2, 1.2, 4) + "' transform='rotate(45)' fill='" + k.goldL + "'/><animateTransform attributeName='transform' type='scale' additive='sum' values='1;.8;1' dur='1.8s' repeatCount='indefinite'/>") + "</g></svg>");
  }
  return toUri(SVG_NS + " width='16' height='16' viewBox='0 0 16 16'><g transform='translate(8 8)'>" +
    (lite ? flakeLite(6.5, k.goldL, 1.3) : flake(7, k.goldL, 1.1) + "<animateTransform attributeName='transform' type='rotate' additive='sum' from='0' to='60' dur='6s' repeatCount='indefinite'/>") + "</g></svg>");
}

// ---- Progress bar with a pip. No viewBox: every x is a % of the box, so the pip never stretches ----
// Draw it on a Stack with className "w-full h-7" and bgImageFit "cover". Plays from `from`% to `to`%.
// `seq` must change on every press: the browser reuses a picture whose text it has seen before, clock
// and all, so two identical bars (0% → 20% twice) would not slide the second time. See SVG Art in Cards.
function winterBar(kit, from, to, lite, seq) {
  const k = kitOf(kit), yule = k.shape === "yule", plain = k.shape === "plain";
  const head = SVG_NS + "><!--" + (seq || 0) + "-->";
  const a = Math.max(0, Math.min(100, from)), b = Math.max(0, Math.min(100, to));
  const grow = (attr) => "<animate attributeName='" + attr + "' from='" + a + "%' to='" + b + "%' dur='.9s' fill='freeze' calcMode='spline' keyTimes='0;1' keySplines='.2 .8 .2 1'/>";
  const fillGrad = yule
    ? "<linearGradient id='f' x2='0' y2='1'><stop stop-color='" + k.L + "'/><stop offset='1' stop-color='" + k.D + "'/></linearGradient>"
    : "<linearGradient id='f'><stop stop-color='" + k.D + "'/><stop offset='.7' stop-color='" + k.L + "'/><stop offset='1' stop-color='" + k.goldL + "'/></linearGradient>";
  const track = "<rect y='9' width='100%' height='10' rx='5' fill='" + k.GD + "' stroke='" + k.goldD + "' stroke-width='1'/>";
  const fill = "<rect y='9' width='" + b + "%' height='10' rx='5' fill='url(#f)'>" + grow("width") + "</rect>";
  if (lite) {
    const pip = yule ? "<polygon points='" + starPts(0, 0, 9, 4, 5) + "' fill='" + k.gold + "' stroke='" + k.goldD + "' stroke-width='.8'/>"
      : plain ? "<circle r='6.5' fill='" + k.goldD + "' stroke='" + k.goldL + "' stroke-width='1.4'/>"
      : "<circle r='7' fill='" + k.D + "'/>" + flakeLite(8, k.goldL, 1.6);
    return toUri(head + "<defs>" + fillGrad + "</defs><svg x='6%' width='88%' height='100%' overflow='visible'>" + track + fill +
      "<svg x='" + b + "%' y='14' width='1' height='1' overflow='visible'>" + grow("x") + pip + "</svg></svg></svg>");
  }
  const done = b >= 100;
  const trackPat = yule
    ? "<pattern id='t' width='26' height='10' y='9' patternUnits='userSpaceOnUse'>" + sparkle(13, 5, 2.4, k.gold) + "</pattern>"
    : "<pattern id='t' width='22' height='10' y='9' patternUnits='userSpaceOnUse'><circle cx='11' cy='5' r='1.1' fill='" + k.gold + "' fill-opacity='.7'/></pattern>";
  const fillPat = yule
    ? "<pattern id='q' width='8' height='10' y='9' patternUnits='userSpaceOnUse'><path d='M4 2L6 5L4 8L2 5Z' fill='" + k.goldL + "' fill-opacity='.45'/></pattern>"
    : "";
  const pip = yule
    ? leaf(-3, 0, 200, .8, k) + leaf(3, 0, -20, .8, k) +
      "<polygon points='" + starPts(0, 0, 9, 4, 5) + "' fill='" + k.gold + "' stroke='" + k.goldD + "' stroke-width='.8'/><polygon points='" + starPts(0, -1, 4.5, 2, 5) + "' fill='" + k.goldL + "' fill-opacity='.7'/>"
    : plain
      ? "<circle r='11' fill='url(#h)'/><circle r='6.5' fill='" + k.goldD + "' stroke='" + k.goldL + "' stroke-width='1.4'/><circle r='2.4' fill='" + k.goldL + "'/>"
      : "<circle r='12' fill='url(#h)'/>" + flake(9, k.goldL, 1.4) + "<circle r='1.8' fill='" + k.goldL + "'/>";
  // Completed: a glow ring pulses behind the pip, forever.
  const ring = done ? "<circle r='10' fill='none' stroke='" + k.goldL + "' stroke-width='2'><animate attributeName='r' values='9;17' dur='1.4s' repeatCount='indefinite'/><animate attributeName='stroke-opacity' values='.9;0' dur='1.4s' repeatCount='indefinite'/></circle>" +
    "<polygon points='" + starPts(0, 0, 15, 9, 12) + "' fill='" + k.gold + "' fill-opacity='.45'><animateTransform attributeName='transform' type='rotate' from='0' to='30' dur='3s' repeatCount='indefinite'/></polygon>" : "";
  // A short trail of glints behind the pip while it moves.
  const trail = "<g opacity='0'>" + sparkle(-15, -3, 2, k.goldL) + sparkle(-24, 3, 1.6, k.goldL) + "<animate attributeName='opacity' values='0;1;0' dur='1.1s' fill='freeze'/></g>";
  return toUri(head + "<defs>" + trackPat + fillPat + fillGrad +
    "<radialGradient id='h'><stop stop-color='" + k.goldL + "' stop-opacity='.55'/><stop offset='1' stop-color='" + k.goldL + "' stop-opacity='0'/></radialGradient></defs>" +
    // The track runs from 6% to 94% so the pip has room at 0% and 100%.
    "<svg x='6%' width='88%' height='100%' overflow='visible'>" + track +
    "<rect y='9' width='100%' height='10' rx='5' fill='url(#t)'/>" +
    (yule ? "" : "<rect y='6' width='" + b + "%' height='16' rx='8' fill='" + k.L + "' fill-opacity='.18'>" + grow("width") + "</rect>") + fill +
    (yule ? "<rect y='9' width='" + b + "%' height='10' rx='5' fill='url(#q)'>" + grow("width") + "</rect>" : "") +
    "<rect x='3' y='10.5' width='" + b + "%' height='1.6' rx='.8' fill='#fff' fill-opacity='.35'>" + grow("width") + "</rect>" +
    "<svg x='" + b + "%' y='14' width='1' height='1' overflow='visible'>" + grow("x") + ring + (a !== b ? trail : "") + pip + "</svg>" +
    "</svg></svg>");
}

// ---- Frame pieces: corners (fixed size, rotated per corner) and dividers ----
function winterCorner(kit, lite) {
  const k = kitOf(kit);
  if (k.shape === "yule") {
    if (lite) return toUri(SVG_NS + " width='48' height='48' viewBox='0 0 48 48'>" + leaf(8, 9, 12, 1.1, k) + leaf(9, 8, 78, 1.1, k) + berries(8, 7, k) + "</svg>");
    const needles = (horiz) => {
      let d = "";
      for (let i = 14; i <= 42; i += 4) d += horiz ? "M" + i + " 5l3 -2.5M" + i + " 5l3 2.5" : "M5 " + i + "l-2.5 3M5 " + i + "l2.5 3";
      return "<path d='" + d + "' stroke='" + k.leaf + "' stroke-width='1.2' stroke-linecap='round'/>";
    };
    return toUri(SVG_NS + " width='48' height='48' viewBox='0 0 48 48'><path d='M8 5H46M5 8V46' stroke='" + k.goldD + "' stroke-width='1' stroke-opacity='.8'/>" +
      needles(true) + needles(false) + leaf(8, 9, 12, 1, k) + leaf(9, 8, 78, 1, k) + leaf(9, 9, 45, .8, k) + berries(8, 7, k) + "</svg>");
  }
  if (k.shape === "frost") {
    if (lite) return toUri(SVG_NS + " width='48' height='48' viewBox='0 0 48 48'><path d='M22 5.5H46M5.5 22V46' stroke='" + k.gold + "' stroke-opacity='.7'/><g transform='translate(11 11)'>" + flakeLite(8.5, k.goldL, 1.4) + "</g></svg>");
    return toUri(SVG_NS + " width='48' height='48' viewBox='0 0 48 48'><defs><linearGradient id='x'><stop stop-color='" + k.gold + "'/><stop offset='1' stop-color='" + k.gold + "' stop-opacity='0'/></linearGradient><linearGradient id='y' x2='0' y2='1'><stop stop-color='" + k.gold + "'/><stop offset='1' stop-color='" + k.gold + "' stop-opacity='0'/></linearGradient></defs>" +
      "<rect x='22' y='5' width='26' height='1.2' fill='url(#x)'/><rect x='24' y='9' width='16' height='.8' fill='url(#x)'/><rect x='5' y='22' width='1.2' height='26' fill='url(#y)'/><rect x='9' y='24' width='.8' height='16' fill='url(#y)'/>" +
      "<g transform='translate(11 11)'>" + flake(9, k.goldL, 1.2) + "</g>" + sparkle(42, 14, 2.6, k.goldL) + sparkle(14, 42, 2.2, k.goldL) + "</svg>");
  }
  // Plain: two tapered lines from the corner and a dot (already budget-sized).
  return toUri(SVG_NS + " width='48' height='48' viewBox='0 0 48 48'><g fill='" + k.gold + "'><polygon points='5,3.2 47,5 5,6.8'/><polygon points='3.2,5 5,47 6.8,5'/><circle cx='5' cy='5' r='3.2'/><circle cx='12' cy='12' r='1.4'/></g></svg>");
}
// A repeating border strip: bgImageFit "tile_x" on a Stack with className "w-full h-6". Keeps its width/height.
// The plain kit has no strip: use plainDivider(k.gold) on a "w-full h-3" Stack instead.
function winterStrip(kit, lite) {
  const k = kitOf(kit);
  if (k.shape === "yule") {
    if (lite) return toUri(SVG_NS + " width='64' height='24' viewBox='0 0 64 24'>" + berries(14, 9, k) + "<polygon points='" + starPts(48, 12, 5, 2.1, 5) + "' fill='" + k.gold + "'/></svg>");
    const tree = "<polygon points='58,3 64,10 61,10 66,16 62,16 67,21 49,21 54,16 50,16 55,10 52,10' fill='" + k.leaf + "'/><rect x='57' y='21' width='2' height='2' fill='" + k.goldD + "'/>";
    return toUri(SVG_NS + " width='96' height='24' viewBox='0 0 96 24'>" + leaf(20, 12, 200, .95, k) + leaf(22, 12, -20, .95, k) + berries(19, 9, k) +
      tree + "<polygon points='" + starPts(84, 12, 5.5, 2.3, 5) + "' fill='" + k.gold + "'/></svg>");
  }
  if (lite) return toUri(SVG_NS + " width='64' height='24' viewBox='0 0 64 24'><path d='M6 12H22M42 12H58' stroke='" + k.gold + "' stroke-opacity='.6'/><g transform='translate(32 12)'>" + flakeLite(7, k.goldL, 1.3) + "</g></svg>");
  const chev = (x, dir) => "<path d='M" + x + " 7l" + 5 * dir + " 5l" + -5 * dir + " 5' fill='none' stroke='" + k.gold + "' stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round'/>";
  return toUri(SVG_NS + " width='96' height='24' viewBox='0 0 96 24'><path d='M14 12H34M62 12H82' stroke='" + k.gold + "' stroke-width='1' stroke-opacity='.6'/>" +
    chev(16, 1) + chev(22, 1) + chev(28, 1) + chev(80, -1) + chev(74, -1) + chev(68, -1) +
    "<g transform='translate(48 12)'>" + flake(8.5, k.goldL, 1.2) + "</g>" + sparkle(4, 12, 2.6, k.goldL) + sparkle(92, 12, 2.6, k.goldL) + "</svg>");
}
// A divider that fits any width: a tapered lens and a dot. No viewBox, so the dot stays round.
// bgImageFit "cover" on a Stack with className "w-full h-3".
function plainDivider(color) {
  return toUri(SVG_NS + "><defs><linearGradient id='g'><stop stop-color='" + color + "' stop-opacity='0'/><stop offset='.5' stop-color='" + color + "'/><stop offset='1' stop-color='" + color + "' stop-opacity='0'/></linearGradient></defs>" +
    "<ellipse cx='50%' cy='50%' rx='48%' ry='1.1' fill='url(#g)'/>" +
    "<svg x='50%' y='50%' width='1' height='1' overflow='visible'><circle r='5' fill='none' stroke='" + color + "' stroke-width='.8'/><circle r='2.6' fill='" + color + "'/><circle cx='-10' r='1.3' fill='" + color + "'/><circle cx='10' r='1.3' fill='" + color + "'/></svg></svg>");
}
```

The card that puts it together is `winterCard()` in the Showcase script.
