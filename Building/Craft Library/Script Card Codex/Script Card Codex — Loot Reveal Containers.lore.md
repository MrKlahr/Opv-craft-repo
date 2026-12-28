---
name: Script Card Codex — Loot Reveal Containers
description: Copy-paste code for the loot-reveal containers (Sci-Fi Tech Pod,
  isometric Mystic Runic Chest, isometric Gift Box), their palettes, the shared
  isometric helpers and FX, and the reward item icons. Each container gives five
  still keyframes and a high-end one-shot SMIL timeline, all colored from named
  palette slots. Read Script Card Codex — Loot That Gives a Real Item first.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-7d46f1b2ca01
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Loot Reveal Containers

The code a script needs to draw the loot-reveal containers. **Script Card
Codex — Loot That Gives a Real Item** explains the card recipes, the two tiers, the palette slots and
the size budgets; this page is only the drawings.

**What to copy into a script:**

1. **Helpers** (section 1) and **Shared FX** (section 2): always.
2. **One section per container** the world uses (3, 4 or 5). Leave the
   others out: each is 4–6 KB of a script's 64 KB.
3. **Reward icons** (section 6) when an item may have no picture.

Each container section gives:

- a palette object of named slots (`POD_PAL`, `CHEST_PAL`, `GIFT_PAL`). Add
  the world's own palette beside them; never edit the drawing to change a color;
- `xxxFrame(c, frame, lite)`: one still keyframe as a `data:` URI, `frame`
  being `"inactive"`, `"active"`, `"pressed"`, `"opening"` or `"open"`;
- `xxxSequence(c, seq)`: the high-end timeline as a `data:` URI. Pass a new
  `seq` each time it should replay.

All three draw in a `0 0 120 120` viewBox with no `width`/`height`, for a
`Stack` with `bgImageFit: "contain"`.

*Live example (Guides + Demos edition only):*
`Script Card Codex/Scripts/Codex Loot Chest`, which is built from exactly
this code.

---

## 1. Helpers

`toUri` turns SVG text into a `data:` URI (every `#`, `<` and `>` escaped).
`isoXY` / `isoPts` place 3D points in 2:1 isometric; `poly` writes a polygon.

```js
const toUri = (svg) => "data:image/svg+xml," + svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");

// 2:1 isometric. x runs down-right, y runs down-left, z runs up; o is where (0,0,0) lands.
const isoXY = (o, x, y, z) => [o[0] + x - y, o[1] + (x + y) / 2 - z];
const isoPts = (o, pts) => pts.map(([x, y, z]) => isoXY(o, x, y, z).map((v) => +v.toFixed(1)).join(",")).join(" ");
const poly = (pts, fill, attrs, kids) =>
  "<polygon points='" + pts + "' fill='" + fill + "'" + (attrs || "") + (kids ? ">" + kids + "</polygon>" : "/>");
```

## 2. Shared FX

Halo, beam, mouth glow, burst ring, sparks, motes, twinkles, the shake, the
budget tier's burst image, and `isoInterior` (the inside of an open box).
Every FX color comes from the palette's `RIM` and `SP` slots.

```js
// Slots every palette has: RIM (glow) and SP (hottest sparkle).

const SVG_OPEN = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'>";
const FRAMES = ["inactive", "active", "pressed", "opening", "open"];
const EASE = " calcMode='spline' keyTimes='0;1' keySplines='0.2 0.8 0.2 1'";
const SHAKE = "<animateTransform attributeName='transform' type='translate' values='0 0;-2.5 0;2.5 0;-2 0;1.5 0;0 0' dur='0.35s' fill='freeze'/>";

const fxDefs = (c) =>
  "<defs><radialGradient id='h'><stop stop-color='" + c.RIM + "' stop-opacity='.45'/><stop offset='1' stop-color='" + c.RIM + "' stop-opacity='0'/></radialGradient>" +
  "<linearGradient id='b' x1='0' y1='1' x2='0' y2='0'><stop stop-color='" + c.RIM + "' stop-opacity='.75'/><stop offset='1' stop-color='" + c.RIM + "' stop-opacity='0'/></linearGradient>" +
  "<radialGradient id='m'><stop stop-color='" + c.SP + "' stop-opacity='.95'/><stop offset='.35' stop-color='" + c.RIM + "' stop-opacity='.8'/><stop offset='1' stop-color='" + c.RIM + "' stop-opacity='0'/></radialGradient></defs>";
const fxHalo = (anim) => "<ellipse cx='60' cy='64' rx='54' ry='50' fill='url(#h)'>" + (anim || "") + "</ellipse>";
const fxHaloLoop = "<animate attributeName='opacity' values='.6;1;.6' dur='2s' repeatCount='indefinite'/>";
const fxHaloOn = "<animate attributeName='opacity' values='.5;1;.7' keyTimes='0;.4;1' begin='0.3s' dur='1s' fill='freeze'/><animate attributeName='opacity' values='.7;1;.7' begin='1.3s' dur='2s' repeatCount='indefinite'/>";
const fxBeam = (pts, op, anim) => poly(pts, "url(#b)", " opacity='" + op + "'", anim);
const fxBeamOn = (begin) =>
  "<animate attributeName='opacity' from='0' to='.85' begin='" + begin + "s' dur='0.5s' fill='freeze'/><animate attributeName='opacity' values='.85;.55;.85' begin='1.2s' dur='1.6s' repeatCount='indefinite'/>";
const fxGlow = (c, cx, cy, rx, op, anim) =>
  "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + rx / 2 + "' fill='url(#m)' opacity='" + op + "'>" + (anim || "") + "</ellipse>";
const fxGlowOn = (begin) => "<animate attributeName='opacity' from='0' to='.9' begin='" + begin + "s' dur='0.3s' fill='freeze'/>";
const fxBurstRing = (c, cy) =>
  "<circle cx='60' cy='" + cy + "' r='6' fill='none' stroke='" + c.SP + "' stroke-width='2' opacity='0'><animate attributeName='r' from='6' to='58' begin='0.3s' dur='0.7s' fill='freeze'/><animate attributeName='opacity' values='0;1;0' keyTimes='0;.1;1' begin='0.3s' dur='0.7s' fill='freeze'/></circle>";
const fxOpenRing = (c, cy) => "<circle cx='60' cy='" + cy + "' r='36' fill='none' stroke='" + c.SP + "' stroke-width='1.5' opacity='.45'/>";
const fxMote = (c, cx, dur, begin) =>
  "<circle cx='" + cx + "' cy='70' r='1.3' fill='" + c.SP + "' opacity='0'><animate attributeName='cy' from='70' to='10' begin='" + begin + "s' dur='" + dur + "s' repeatCount='indefinite'/>" +
  "<animate attributeName='opacity' values='0;1;0' begin='" + begin + "s' dur='" + dur + "s' repeatCount='indefinite'/></circle>";
const fxMotes = (c) => fxMote(c, 52, 2, 1.2) + fxMote(c, 68, 2.6, 1.6) + fxMote(c, 60, 2.2, 2);
const fxTwinkle = (c, cx, cy, dur) =>
  "<circle cx='" + cx + "' cy='" + cy + "' r='1.4' fill='" + c.SP + "'><animate attributeName='opacity' values='.1;1;.1' dur='" + dur + "s' repeatCount='indefinite'/></circle>";
const fxSparks = (c) =>
  "<path d='M22 50L11 46M21 70L10 74M98 50L109 46M99 70L110 74M60 14V5' stroke='" + c.SP + "' stroke-width='1.6' stroke-linecap='round'/>" +
  "<path d='M28 36L20 30M92 36L100 30' stroke='" + c.RIM + "' stroke-width='1.4' stroke-linecap='round'/>";
const fxFlash = (inner) => "<g opacity='0'>" + inner + "<animate attributeName='opacity' values='0;1;0' dur='0.45s' fill='freeze'/></g>";
// Budget burst: one ring that flashes as the closed frame swaps to the open one.
const fxBudgetBurst = (c, seq, cy) => toUri(SVG_OPEN + "<!--" + seq + "-->" +
  "<circle cx='60' cy='" + cy + "' r='6' fill='none' stroke='" + c.SP + "' stroke-width='2' opacity='0'><animate attributeName='r' from='6' to='56' begin='0.4s' dur='0.6s' fill='freeze'/>" +
  "<animate attributeName='opacity' values='0;1;0' keyTimes='0;.1;1' begin='0.4s' dur='0.6s' fill='freeze'/></circle></svg>");

// Open-top interior of an isometric box (floor, two far walls, then a shadow over the
// opening). Draw it BEFORE the box's front faces, which hide what falls outside the rim.
const isoInterior = (o, X, Y, H, depth, c) => {
  const f = H - depth;
  return poly(isoPts(o, [[0, 0, f], [X, 0, f], [X, Y, f], [0, Y, f]]), c.D) +
    poly(isoPts(o, [[0, 0, H], [X, 0, H], [X, 0, f], [0, 0, f]]), c.M) +
    poly(isoPts(o, [[0, 0, H], [0, Y, H], [0, Y, f], [0, 0, f]]), c.D) +
    poly(isoPts(o, [[0, 0, H], [X, 0, H], [X, Y, H], [0, Y, H]]), "#000", " opacity='.35'");
};
```

## 3. Sci-Fi Tech Pod

A hexagonal pod whose four side panels fan out on a lit base. Slots: `D`, `M`,
`L`, `RIM`, `SP`.

```js
// Slots: D/M/L body dark→light · RIM glow · SP sparkle.

const POD_PAL = {
  cyan: { name: "Neon Cyan", D: "#1b252b", M: "#2f3f47", L: "#5d717a", RIM: "#3bf4ff", SP: "#e6fcff" },
  violet: { name: "Void Violet", D: "#1f1830", M: "#372a52", L: "#665887", RIM: "#c77dff", SP: "#f6e8ff" },
  amber: { name: "Salvage Amber", D: "#29201a", M: "#47382a", L: "#7d6748", RIM: "#ffb347", SP: "#fff1d6" },
};
// Each side panel opens by rotating about its bottom corner: [angle, pivotX, pivotY].
const POD_OPEN = [[-42, 30, 84], [-20, 44, 92], [20, 76, 92], [42, 90, 84]];
const POD_BEAM = "48,92 72,92 66,10 54,10";

const podBase = (c) =>
  "<ellipse cx='60' cy='92' rx='24' ry='6' fill='" + c.D + "' stroke='" + c.RIM + "'/>" +
  "<ellipse cx='60' cy='91' rx='14' ry='3.2' fill='" + c.RIM + "' opacity='.85'/>";
const podLid = (c, lit, y, op, anim) =>
  "<g transform='translate(0 " + y + ")' opacity='" + op + "'>" +
  "<polygon points='30,30 44,21 76,21 90,30 76,38 44,38' fill='" + c.L + "' stroke='" + c.D + "'/>" +
  "<polygon points='42,30 50,25 70,25 78,30 70,35 50,35' fill='" + c.D + "' stroke='" + c.RIM + "' stroke-opacity='" + lit + "'/>" + (anim || "") + "</g>";
const podRing = (c, anim) =>
  "<ellipse cx='60' cy='70' rx='47' ry='11' fill='none' stroke='" + c.RIM + "' stroke-width='1.5' stroke-dasharray='6 5' opacity='.8'>" + (anim || "") + "</ellipse>";

// The 4 body panels. k = 0 closed … 1 fully open; anim(i, angle, px, py) adds SMIL to panel i.
function podPanels(c, lit, k, anim) {
  const strip = (x) => "<rect x='" + x + "' y='48' width='3' height='34' fill='" + c.RIM + "' opacity='" + lit + "'/>";
  const slit = (x) => "<path d='M" + x + " 48V74' stroke='" + c.RIM + "' stroke-width='2' opacity='" + lit + "'/>";
  const seam = (x0, x1) => "<path d='M" + x0 + " 64H" + x1 + "' stroke='" + c.D + "'/>";
  const panels = [
    ["30,30 44,38 44,92 30,84", c.D, slit(37)],
    ["44,38 60,38 60,96 44,92", c.M, strip(57) + seam(44, 60)],
    ["60,38 76,38 76,92 60,96", c.M, "<polygon points='60,38 76,38 76,92 60,96' fill='#000' opacity='.18'/>" + strip(60) + seam(60, 76)],
    ["76,38 90,30 90,84 76,92", c.D, slit(83)],
  ];
  return panels.map(([pts, fill, extra], i) => {
    const [a, px, py] = POD_OPEN[i];
    return "<g transform='rotate(" + +(a * k).toFixed(1) + " " + px + " " + py + ")'>" +
      "<polygon points='" + pts + "' fill='" + fill + "' stroke='" + c.L + "' stroke-width='.8'/>" + extra +
      (anim ? anim(i, a, px, py) : "") + "</g>";
  }).join("");
}

function podFrame(c, frame, lite) {
  const lit = frame === "inactive" ? 0.3 : 1;
  const k = frame === "open" ? 1 : frame === "opening" ? 0.55 : 0;
  return toUri(SVG_OPEN + fxDefs(c) +
    (frame !== "inactive" ? fxHalo(!lite && frame === "active" ? fxHaloLoop : "") : "") +
    (k ? podBase(c) : "") +
    podPanels(c, lit, k) +
    (k ? fxBeam(POD_BEAM, 0.85 * k) : "") +
    (k < 1 ? podLid(c, lit, -30 * k, 1 - k) : "") +
    (frame === "active" && !lite ? podRing(c, "<animate attributeName='stroke-dashoffset' from='0' to='-22' dur='1.2s' repeatCount='indefinite'/>") : "") +
    (frame === "pressed" ? fxSparks(c) : "") +
    (frame === "opening" ? fxOpenRing(c, 62) : "") +
    "</svg>");
}

// 0–0.35s shake + sparks · 0.3s burst · 0.35–1.0s panels fan out, lid lifts away · 0.5s beam.
function podSequence(c, seq) {
  const panelAnim = (i, a, px, py) =>
    "<animateTransform attributeName='transform' type='rotate' from='0 " + px + " " + py + "' to='" + a + " " + px + " " + py + "' begin='0.35s' dur='0.65s' fill='freeze'" + EASE + "/>";
  return toUri(SVG_OPEN + "<!--" + seq + "-->" + fxDefs(c) + fxHalo(fxHaloOn) +
    podBase(c) + fxBeam(POD_BEAM, 0, fxBeamOn(0.5)) +
    "<g>" + podPanels(c, 1, 0, panelAnim) +
    podLid(c, 1, 0, 1, "<animateTransform attributeName='transform' type='translate' from='0 0' to='0 -30' begin='0.35s' dur='0.5s' fill='freeze'/><animate attributeName='opacity' from='1' to='0' begin='0.35s' dur='0.5s' fill='freeze'/>") +
    SHAKE + "</g>" +
    podRing(c, "<animate attributeName='opacity' from='.8' to='0' begin='0.3s' dur='0.4s' fill='freeze'/>") +
    fxFlash(fxSparks(c)) + fxBurstRing(c, 62) + fxMotes(c) + "</svg>");
}
```

## 4. Mystic Runic Chest (isometric)

A strapped chest with runes and a lock plate. Its lid swings back on the
hinge along the body's back top edge: each lid face's `points` animate through
a few angles, and the face set swaps at 45° when the underside turns toward the
viewer. Slots: `D`, `M`, `L`, `T`, `TD`, `RIM`, `SP`.

```js
// Slots: D/M/L wood dark→light · T/TD metal trim and its shadow · RIM rune glow · SP sparkle.

const CHEST_PAL = {
  arcane: { name: "Arcane Violet", D: "#211838", M: "#33275a", L: "#45367a", T: "#d9b24c", TD: "#7d5f1c", RIM: "#c77dff", SP: "#f6e8ff" },
  royal: { name: "Royal Sapphire", D: "#131d33", M: "#1f3054", L: "#2a416e", T: "#d9b24c", TD: "#7d5f1c", RIM: "#6fd3ff", SP: "#e8f9ff" },
  verdant: { name: "Verdant Oak", D: "#2a1c12", M: "#4a3220", L: "#634530", T: "#b8c2c9", TD: "#5c666e", RIM: "#5effa8", SP: "#eafff3" },
};
// Body is X long, Y deep, H tall. The lid hinges on the body's back top edge (y = 0, z = H).
const CH = { X: 46, Y: 28, H: 22, O: [51, 80] };
// Lid cross-section (y, height above the hinge): back, back bevel, top, front bevel, front.
const CH_PROF = [[0, 0], [0, 5], [4, 11], [24, 11], [28, 5], [28, 0]];
const CH_BEAM = "42,76 78,76 72,6 48,6";
const chIso = (pts) => isoPts(CH.O, pts);
const chEdge = (c) => " stroke='" + c.TD + "' stroke-width='.6' stroke-linejoin='round'";
const chL = (x0, x1, z0, z1) => [[x0, CH.Y, z0], [x1, CH.Y, z0], [x1, CH.Y, z1], [x0, CH.Y, z1]]; // front-left face
const chR = (y0, y1, z0, z1) => [[CH.X, y0, z0], [CH.X, y1, z0], [CH.X, y1, z1], [CH.X, y0, z1]]; // front-right face

function chestBody(c, lit) {
  const { X, Y, H } = CH;
  const rune = (pts) => "<polyline points='" + chIso(pts) + "' fill='none' stroke='" + c.RIM + "' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round' opacity='" + lit + "'/>";
  const [kx, ky] = isoXY(CH.O, 23, Y, 13.5);
  // One <g> carries the edge stroke for every face (saves ~1 KB per frame over per-face strokes).
  return "<g" + chEdge(c) + ">" + poly(chIso(chL(0, X, 0, H)), c.M) + poly(chIso(chR(0, Y, 0, H)), c.D) +
    rune([[13, Y, 15], [15.5, Y, 11], [13, Y, 7]]) + rune([[17, Y, 16], [17, Y, 6]]) +
    rune([[33, Y, 15], [30.5, Y, 11], [33, Y, 7]]) + rune([[29, Y, 16], [29, Y, 6]]) +
    [chL(0, X, 0, 3), chL(0, X, 19, H), chL(6, 10, 0, H), chL(36, 40, 0, H), chR(0, Y, 0, 3), chR(0, Y, 19, H), chR(12, 16, 0, H), chL(20, 26, 7, 17)]
      .map((p) => poly(chIso(p), c.T)).join("") +
    "<circle cx='" + kx + "' cy='" + ky + "' r='1.6' fill='" + c.D + "'/></g>";
}

// Lid points, swung back by t degrees about the hinge.
const chLidPts = (shape, t) => {
  const r = (t * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r);
  return chIso(shape.map(([x, y, h]) => [x, y * cs - h * sn, CH.H + y * sn + h * cs]));
};
const chStrip = (i, j, x0, x1) => {
  const [y0, h0] = CH_PROF[i], [y1, h1] = CH_PROF[j];
  return [[x0, y0, h0], [x1, y0, h0], [x1, y1, h1], [x0, y1, h1]];
};
const CH_CAP = CH_PROF.map(([y, h]) => [CH.X, y, h]);
// Faces in painter's order. Closed (t < 45): outer faces. Open (t ≥ 45): the underside faces you.
const chLidClosed = (c) => [
  [chStrip(1, 2, 0, CH.X), c.L], [chStrip(2, 3, 0, CH.X), c.L], [chStrip(3, 4, 0, CH.X), c.M], [chStrip(4, 5, 0, CH.X), c.T],
  [chStrip(2, 3, 6, 10), c.T], [chStrip(3, 4, 6, 10), c.T], [chStrip(2, 3, 36, 40), c.T], [chStrip(3, 4, 36, 40), c.T],
  [CH_CAP, c.D],
];
const chLidOpen = (c) => [
  [chStrip(2, 3, 0, CH.X), c.L], [chStrip(5, 0, 0, CH.X), c.L, "", c.T],
  [[[4, 3, 0], [42, 3, 0], [42, 25, 0], [4, 25, 0]], c.M, " opacity='.7'"], [CH_CAP, c.D, "", c.T],
];
// thetas: one angle for a still frame, several to morph through (each face's points animate).
// A part may name its own edge color (the open lid's rim catches the light in trim color).
const chLid = (c, parts, thetas, begin, dur) => "<g" + chEdge(c) + ">" + parts.map(([shape, fill, attrs, edge]) =>
  poly(chLidPts(shape, thetas[0]), fill, (attrs || "") + (edge ? " stroke='" + edge + "' stroke-width='1'" : ""), thetas.length > 1
    ? "<animate attributeName='points' values='" + thetas.map((t) => chLidPts(shape, t)).join(";") + "' begin='" + begin + "s' dur='" + dur + "s' fill='freeze'/>"
    : "")).join("") + "</g>";
const chMouth = (c, op, anim) => fxGlow(c, 60, 76.5, 24, op, anim);

function chestFrame(c, frame, lite) {
  const lit = frame === "inactive" ? 0.25 : 1;
  const t = frame === "open" ? 105 : frame === "opening" ? 60 : 0;
  return toUri(SVG_OPEN + fxDefs(c) +
    (frame !== "inactive" ? fxHalo(!lite && frame === "active" ? fxHaloLoop : "") : "") +
    (t
      ? chLid(c, chLidOpen(c), [t]) + isoInterior(CH.O, CH.X, CH.Y, CH.H, 14, c) + chMouth(c, 0.9 * t / 105) +
        fxBeam(CH_BEAM, 0.85 * t / 105) + chestBody(c, lit)
      : chestBody(c, lit) + chLid(c, chLidClosed(c), [0])) +
    (frame === "active" && !lite ? fxTwinkle(c, 22, 40, 1.8) + fxTwinkle(c, 100, 34, 2.3) + fxTwinkle(c, 106, 80, 2.1) : "") +
    (frame === "pressed" ? fxSparks(c) : "") +
    (frame === "opening" ? fxOpenRing(c, 70) : "") +
    "</svg>");
}

// 0–0.35s shake + sparks · 0.35–0.6s lid swings to 45° · 0.6–0.95s on to 105°, underside
// now facing you · 0.6s mouth glows · 0.7s beam · then idle loops.
function chestSequence(c, seq) {
  return toUri(SVG_OPEN + "<!--" + seq + "-->" + fxDefs(c) + fxHalo(fxHaloOn) +
    "<g visibility='hidden'>" + chLid(c, chLidOpen(c), [45, 75, 105], 0.6, 0.35) + "<set attributeName='visibility' to='visible' begin='0.6s'/></g>" +
    isoInterior(CH.O, CH.X, CH.Y, CH.H, 14, c) + chMouth(c, 0, fxGlowOn(0.6)) + fxBeam(CH_BEAM, 0, fxBeamOn(0.7)) +
    "<g>" + chestBody(c, 1) +
    "<g>" + chLid(c, chLidClosed(c), [0, 22, 45], 0.35, 0.25) + "<set attributeName='visibility' to='hidden' begin='0.6s'/></g>" +
    SHAKE + "</g>" +
    fxFlash(fxSparks(c)) + fxBurstRing(c, 70) + fxMotes(c) + "</svg>");
}
```

## 5. Gift Box (isometric)

A cube with ribbons on both sides and across the lid, and a bow. The lid pops
up, spins and flies off while fading, with confetti. Luxury, Sage and Christmas
are the same drawing with different palettes. Slots: `D`, `M`, `L`, `T`, `TD`,
`RIM`, `SP`, `PAT` (`null` for a plain box).

```js
// Slots: D/M/L box right face, left face, lid top · T/TD ribbon and its shadow · RIM glow ·
// SP sparkle · PAT optional pattern dot color (null = plain box).

const GIFT_PAL = {
  luxury: { name: "Luxury Gold", D: "#cdb9a5", M: "#efe1d3", L: "#f8efe6", T: "#cfa548", TD: "#8a6a24", RIM: "#ffcf73", SP: "#fff7e0", PAT: null },
  sage: { name: "Sage Ribbon", D: "#cdb9a5", M: "#efe1d3", L: "#f8efe6", T: "#3f7d5a", TD: "#24503a", RIM: "#ffd98a", SP: "#fff7e0", PAT: null },
  christmas: { name: "Christmas", D: "#1d5232", M: "#2b7444", L: "#3a8f56", T: "#d32f2f", TD: "#861c1c", RIM: "#ffd26e", SP: "#fff4c8", PAT: "#e8fff0" },
};
// A cube S on a side, H tall; the lid overhangs by 2 and sits from z 23 to 31.
const GF = { S: 34, H: 26, O: [60, 66] };
const GIFT_BEAM = "42,57 78,57 72,2 48,2";
const gfIso = (pts) => isoPts(GF.O, pts);
const gfDots = (c) => {
  const S = GF.S;
  return "<g fill='" + c.PAT + "' opacity='.5'>" +
    [[6, S, 8], [9, S, 20], [27, S, 6], [28, S, 19], [S, 6, 10], [S, 26, 20], [S, 28, 6]]
      .map(([x, y, z]) => { const [px, py] = isoXY(GF.O, x, y, z); return "<circle cx='" + px + "' cy='" + py + "' r='1.3'/>"; }).join("") + "</g>";
};

function giftBody(c) {
  const { S, H } = GF;
  return poly(gfIso([[0, S, 0], [S, S, 0], [S, S, H], [0, S, H]]), c.M) +
    poly(gfIso([[S, 0, 0], [S, S, 0], [S, S, H], [S, 0, H]]), c.D) +
    (c.PAT ? gfDots(c) : "") +
    poly(gfIso([[14, S, 0], [20, S, 0], [20, S, H], [14, S, H]]), c.T) +
    poly(gfIso([[S, 14, 0], [S, 20, 0], [S, 20, H], [S, 14, H]]), c.TD);
}
function giftLid(c) {
  const a = -2, b = 36, z0 = 23, z1 = 31;
  return poly(gfIso([[a, b, z0], [b, b, z0], [b, b, z1], [a, b, z1]]), c.M) +
    poly(gfIso([[b, a, z0], [b, b, z0], [b, b, z1], [b, a, z1]]), c.D) +
    poly(gfIso([[a, a, z1], [b, a, z1], [b, b, z1], [a, b, z1]]), c.L) +
    poly(gfIso([[14, b, z0], [20, b, z0], [20, b, z1], [14, b, z1]]), c.T) +
    poly(gfIso([[b, 14, z0], [b, 20, z0], [b, 20, z1], [b, 14, z1]]), c.TD) +
    poly(gfIso([[a, 14, z1], [b, 14, z1], [b, 20, z1], [a, 20, z1]]), c.T) +
    poly(gfIso([[14, a, z1], [20, a, z1], [20, b, z1], [14, b, z1]]), c.T) +
    "<path d='M60 52l-7 7M60 52l7 7' stroke='" + c.T + "' stroke-width='3' stroke-linecap='round'/>" +
    "<ellipse cx='51' cy='46' rx='9' ry='5' transform='rotate(-25 51 46)' fill='" + c.T + "' stroke='" + c.TD + "'/>" +
    "<ellipse cx='69' cy='46' rx='9' ry='5' transform='rotate(25 69 46)' fill='" + c.T + "' stroke='" + c.TD + "'/>" +
    "<circle cx='60' cy='51' r='3.5' fill='" + c.TD + "'/>";
}
const gfMouth = (c, op, anim) => fxGlow(c, 60, 57, 20, op, anim);
// Confetti: [dx, dy, color slot] flying out of the mouth.
const GIFT_CONFETTI = [[-34, -30, "T"], [-40, 4, "RIM"], [-22, -44, "SP"], [6, -48, "T"], [30, -40, "RIM"], [42, -12, "SP"], [38, 14, "T"], [-30, 22, "SP"]];
const giftConfetti = (c, animated) => GIFT_CONFETTI.map(([dx, dy, slot], i) => animated
  ? "<rect x='59' y='55' width='3.2' height='1.8' fill='" + c[slot] + "' opacity='0'><animateTransform attributeName='transform' type='translate' from='0 0' to='" + dx + " " + dy + "' begin='0.3s' dur='0.9s' fill='freeze'" + EASE + "/>" +
    "<animate attributeName='opacity' values='0;1;1;0' keyTimes='0;.1;.7;1' begin='0.3s' dur='0.9s' fill='freeze'/></rect>"
  : "<rect x='" + (59 + dx * 0.6) + "' y='" + (55 + dy * 0.6) + "' width='3.2' height='1.8' transform='rotate(" + i * 40 + " " + (59 + dx * 0.6) + " " + (55 + dy * 0.6) + ")' fill='" + c[slot] + "'/>").join("");

function giftFrame(c, frame, lite) {
  const k = frame === "open" ? 1 : frame === "opening" ? 0.55 : 0;
  return toUri(SVG_OPEN + fxDefs(c) +
    (frame !== "inactive" ? fxHalo(!lite && frame === "active" ? fxHaloLoop : "") : "") +
    (k ? isoInterior(GF.O, GF.S, GF.S, GF.H, 12, c) + gfMouth(c, 0.9 * k) + fxBeam(GIFT_BEAM, 0.85 * k) : "") +
    giftBody(c) +
    (frame === "open" ? "" : frame === "opening"
      ? "<g transform='translate(6 -24) rotate(-12 60 47)'>" + giftLid(c) + "</g>"
      : giftLid(c)) +
    (frame === "active" && !lite ? fxTwinkle(c, 24, 34, 1.8) + fxTwinkle(c, 100, 28, 2.3) + fxTwinkle(c, 18, 74, 2.1) : "") +
    (frame === "pressed" || frame === "opening" ? giftConfetti(c, false) : "") +
    "</svg>");
}

// 0–0.35s shake · 0.3s confetti + burst · 0.35–1.05s lid pops up, spins and flies off,
// fading out · 0.45s mouth glows · 0.5s beam · then idle loops.
function giftSequence(c, seq) {
  return toUri(SVG_OPEN + "<!--" + seq + "-->" + fxDefs(c) + fxHalo(fxHaloOn) +
    isoInterior(GF.O, GF.S, GF.S, GF.H, 12, c) + gfMouth(c, 0, fxGlowOn(0.45)) + fxBeam(GIFT_BEAM, 0, fxBeamOn(0.5)) +
    "<g>" + giftBody(c) +
    "<g><animateTransform attributeName='transform' type='translate' values='0 0;6 -28;30 -80' keyTimes='0;.4;1' begin='0.35s' dur='0.7s' fill='freeze'/>" +
    "<animate attributeName='opacity' values='1;1;0' keyTimes='0;.5;1' begin='0.35s' dur='0.7s' fill='freeze'/>" +
    "<g><animateTransform attributeName='transform' type='rotate' from='0 60 47' to='-35 60 47' begin='0.35s' dur='0.7s' fill='freeze'/>" + giftLid(c) + "</g></g>" +
    SHAKE + "</g>" +
    fxBurstRing(c, 56) + giftConfetti(c, true) + fxMotes(c) + "</svg>");
}
```

## 6. Reward icons

Used when the reward's item file has no picture, picked by its `category`.

```js
// Shared by every container: an icon per Equipment category, used when the item's file
// has no picture. (Fixed colors: the item is the item, whatever box it came out of.)

const ITEM_ICONS = {
  Weapon: toUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M50 8h6v6L26 44l-6-6Z' fill='#e3edf5' stroke='#8fa6b8' stroke-width='1.2' stroke-linejoin='round'/><path d='M52 10L23 39' stroke='#fff' stroke-opacity='.7' stroke-width='1.2'/><path d='M14 34l16 16-3 3-16-16Z' fill='#e0b94f' stroke='#8a6a24'/><path d='M19 42l3 3-8 8-3-3Z' fill='#5a3a22' stroke='#2e1d10'/><circle cx='10' cy='54' r='3.5' fill='#e0b94f' stroke='#8a6a24'/><circle cx='22' cy='42' r='2' fill='#6fd3ff'/></svg>"),
  Armor: toUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 6L52 13V30C52 44 43 53 32 58C21 53 12 44 12 30V13Z' fill='#3a5a8c' stroke='#e0b94f' stroke-width='2.5'/><path d='M32 12V52M18 26H46' stroke='#e0b94f' stroke-width='2'/></svg>"),
  Consumable: toUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M27 6h10v4l-1 1v9l9 13a11 11 0 0 1-9 18H28a11 11 0 0 1-9-18l9-13v-9l-1-1Z' fill='#d93250' stroke='#f7d9a8' stroke-width='1.6'/><path d='M22 38h20a8 8 0 0 1-6 9H28a8 8 0 0 1-6-9Z' fill='#ff8ca3' opacity='.6'/></svg>"),
  Treasure: toUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><polygon points='32,8 52,24 32,56 12,24' fill='#28c796' stroke='#b3ffe6' stroke-width='1.6'/><polygon points='32,8 42,24 32,40 22,24' fill='#8efcd2' opacity='.55'/></svg>"),
};
ITEM_ICONS.Gear = ITEM_ICONS.Treasure;
const FALLBACK_ITEM = { name: "Runed Shortsword", category: "Weapon", value: 25, image: null };
```
