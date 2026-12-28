---
name: Script Card Codex — Written Text and Cipher Reveals
description: "\"How to make text on a script card fade in as if it is being
  written — ideal for solved ciphers, decoded transmissions, glowing runes, and
  revealed letters. Covers two techniques: (1) a one-shot SMIL SVG feathered
  ink-sweep that wipes text in left-to-right line by line with a glowing nib and
  optional dissolving ciphertext underneath (1 card element, ~2.5–4.5 KB), and
  (2) Craft's listed motion classes for staggered word-by-word or rune-by-rune
  bloom (zero SVG, real selectable text, respects reduced motion). Includes
  copy-pasteable helpers, three presets (Arcane Cipher, Parchment Ink, Terminal
  Cipher), a complete Cipher Solved card pattern, and test steps.\""
$craft:
  referenceId: 01a26737-ca0a-7254-a732-b5da266add80
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Written Text and Cipher Reveals

When a player cracks a cipher, breaks a wax seal, or translates a tablet,
showing the answer all at once feels flat. Making the decoded words **fade in
like they are being written** turns the reveal into a reward.

There are two ways to do it in a script card. Pick the one that fits your
message length and aesthetic, or pair them on the same card.

| Technique | Best for | Card cost | Reduced motion |
| --- | --- | --- | --- |
| **1. SVG Ink-Sweep** (`inkRevealSvg`) | Multi-line messages, parchment letters, **ciphertext dissolving into decoded plaintext** with a glowing nib | **1 element**, ~2.5–4.5 KB | Always ends crisp (`fill='freeze'`); SMIL still plays |
| **2. Native Word Bloom** (motion classes) | Short phrases (up to ~25–30 words) or single decoded keywords/runes; real selectable text that wraps on phones | 1 element per word (~100 B each) | Automatic (Craft stills it) |
| **3. Combined Cipher Card** | A celebratory solved card: SVG ink-sweep for the inscription + staggered native motion classes for the header and reward | ~3–5 KB, ~8 elements | Header/buttons still; SVG ends crisp |

See **Codex Showcase** (`{"demo": "cipher"}`) to preview both techniques and
all three presets in the script editor's **Test** tab.

---

## 1. SVG Ink-Sweep (feathered left-to-right writing)

### How it works

Inside a `data:image/svg+xml` URI rendered on a `Stack` (`bgImageFit: "contain"`):

1. **Feathered mask per line.** Each line of plaintext gets an SVG `<mask>`
   holding a solid white rectangle with a **56 px linear-gradient feather** on
   its right edge. One `<animateTransform type="translate">` slides that mask
   from off-screen left to past the end of the line (`fill="freeze"`). Letters
   fade smoothly from 0% to 100% opacity as the ink wave passes, instead of
   hard-clipping.
2. **Reading-pace timing.** Each line's duration scales with its character
   length (`charsPerSec`), and the next line's `begin` starts `0.12 s` after
   the previous line finishes. Short final lines write at the same pace as full
   lines.
3. **Optional dissolving ciphertext.** Pass `cipher` alongside `plain` and each
   line gets a second inverted mask (white background + sliding black rect with
   a feathered edge) on the exact same clock. As the glowing nib crosses a
   line, the cryptic runes dissolve right ahead of the decoded words.
4. **Glowing nib / cursor.** A radial glow and 4-point star (or vertical scan
   bar for terminal ciphers) rides the leading edge of each line and fades out
   at the end (`keyTimes="0;0.08;0.88;1"`). Pass `lite: true` to omit the nib
   and save ~0.8–1.2 KB.
5. **Replay nonce (`seq`).** Like every one-shot SVG (**SVG Art in Cards**,
   section 3), `<!--seq-->` forces the browser to start the animation from `0 s`
   every time the player solves a new cipher or taps Replay.

### Reference implementation

Copy these helpers into your cipher or lore script and call `inkRevealSvg()`
from `card()`.

```js
const toUri = (svg) => "data:image/svg+xml," +
  svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");
const escXml = (s) => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/'/g, "&apos;");
const f1 = (n) => +n.toFixed(1);

// SVG <text> does not auto-wrap. Break plain text into lines that fit the 420-wide viewBox.
function wrapLines(text, maxChars, maxLines) {
  const out = [];
  for (const para of String(text || "").split(/\r?\n/)) {
    let line = "";
    for (const w of para.trim().split(/\s+/)) {
      if (!w) continue;
      if (!line) line = w;
      else if (line.length + 1 + w.length <= maxChars) line += " " + w;
      else { out.push(line); line = w; }
    }
    if (line) out.push(line);
  }
  return out.slice(0, maxLines || 5);
}

// Color & font presets. Swap any hex color without touching the SVG logic.
const INK_PRESETS = {
  arcane: {
    bg: "#12101d", stroke: "#d4a84f", ink: "#ffe7a8", cipherCol: "#7c6aa8",
    nib: "#ffd166", sp: "#ffffff", font: "Georgia, serif", italic: true,
    size: 17, charW: 9.2, cursor: "star",
  },
  parchment: {
    bg: "#211912", stroke: "#b89052", ink: "#f6e7c8", cipherCol: "#785e40",
    nib: "#f5b855", sp: "#fff8e1", font: "Georgia, serif", italic: true,
    size: 17, charW: 9.2, cursor: "star",
  },
  terminal: {
    bg: "#081217", stroke: "#1fb8d4", ink: "#8ef9ff", cipherCol: "#2d7787",
    nib: "#38f3ff", sp: "#ffffff", font: "'Courier New', monospace", italic: false,
    size: 15, charW: 9.2, cursor: "bar",
  },
};

// plain: decoded text. opts: { preset, cipher, seq, lite, charsPerSec, maxLines }
function inkRevealSvg(plain, opts) {
  const o = opts || {};
  const p = INK_PRESETS[o.preset] || INK_PRESETS.arcane;
  const maxC = p.font.indexOf("Courier") >= 0 ? 38 : 40;
  const lines = wrapLines(plain, maxC, o.maxLines || 5);
  const cLines = o.cipher ? wrapLines(o.cipher, maxC, lines.length) : null;
  const W = 420, padX = 20, padTop = 30, lineH = 27, feather = 56;
  const speed = o.charsPerSec || 24;
  const H = padTop + Math.max(1, lines.length) * lineH + 10;

  let t = o.delay != null ? o.delay : 0.2;
  let defs =
    "<linearGradient id='fe' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#fff' stop-opacity='1'/><stop offset='100%' stop-color='#fff' stop-opacity='0'/></linearGradient>" +
    "<linearGradient id='fc' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#000' stop-opacity='1'/><stop offset='100%' stop-color='#000' stop-opacity='0'/></linearGradient>" +
    "<radialGradient id='ng'><stop offset='0%' stop-color='" + p.sp + "' stop-opacity='1'/><stop offset='40%' stop-color='" + p.nib + "' stop-opacity='.75'/><stop offset='100%' stop-color='" + p.nib + "' stop-opacity='0'/></radialGradient>";
  const st = "font-family='" + p.font + "' font-size='" + p.size + "'" + (p.italic ? " font-style='italic'" : "");
  let body = "";

  lines.forEach((line, i) => {
    const y = padTop + i * lineH, rowY = y - 20, rowH = lineH + 4;
    const estW = Math.min(W - padX * 2, Math.max(48, line.length * p.charW));
    const endX = Math.min(W - padX, padX + estW);
    const sweepEnd = Math.min(W + 4, endX + 32); // +32 px margin prevents clipping wide letters
    const dur = Math.max(0.35, estW / (speed * p.charW));
    const beg = t.toFixed(2) + "s", durS = dur.toFixed(2) + "s";
    const s0 = -(W + feather - padX), s1 = sweepEnd - W;

    defs +=
      "<mask id='m" + i + "'><g transform='translate(" + s0 + " 0)'>" +
      "<rect x='0' y='" + rowY + "' width='" + W + "' height='" + rowH + "' fill='#fff'/>" +
      "<rect x='" + W + "' y='" + rowY + "' width='" + feather + "' height='" + rowH + "' fill='url(#fe)'/>" +
      "<animateTransform attributeName='transform' type='translate' from='" + s0 + " 0' to='" + f1(s1) + " 0' begin='" + beg + "' dur='" + durS + "' fill='freeze'/></g></mask>";

    if (cLines && cLines[i]) {
      defs +=
        "<mask id='c" + i + "'><rect x='0' y='" + rowY + "' width='" + W + "' height='" + rowH + "' fill='#fff'/><g transform='translate(" + s0 + " 0)'>" +
        "<rect x='0' y='" + rowY + "' width='" + W + "' height='" + rowH + "' fill='#000'/>" +
        "<rect x='" + W + "' y='" + rowY + "' width='" + (feather - 8) + "' height='" + rowH + "' fill='url(#fc)'/>" +
        "<animateTransform attributeName='transform' type='translate' from='" + s0 + " 0' to='" + f1(s1) + " 0' begin='" + beg + "' dur='" + durS + "' fill='freeze'/></g></mask>";
      body += "<text x='" + padX + "' y='" + y + "' " + st + " fill='" + p.cipherCol + "' opacity='.72' mask='url(#c" + i + ")'>" + escXml(cLines[i]) + "</text>";
    }
    body += "<text x='" + padX + "' y='" + y + "' " + st + " fill='" + p.ink + "' mask='url(#m" + i + ")'>" + escXml(line) + "</text>";

    if (!o.lite) {
      const cy = y - 5;
      const tip = p.cursor === "bar"
        ? "<rect x='-2' y='" + (cy - 9) + "' width='3.5' height='18' rx='1.5' fill='" + p.sp + "'/><circle cx='0' cy='" + cy + "' r='13' fill='url(#ng)' opacity='.8'/>"
        : "<circle cx='0' cy='" + cy + "' r='12' fill='url(#ng)'/><path d='M0," + (cy - 6) + " L1.4," + (cy - 1.4) + " L6," + cy + " L1.4," + (cy + 1.4) + " L0," + (cy + 6) + " L-1.4," + (cy + 1.4) + " L-6," + cy + " L-1.4," + (cy - 1.4) + " Z' fill='" + p.sp + "'/>";
      body +=
        "<g opacity='0'><g transform='translate(" + padX + " 0)'>" + tip +
        "<animateTransform attributeName='transform' type='translate' from='" + padX + " 0' to='" + f1(endX) + " 0' begin='" + beg + "' dur='" + durS + "' fill='freeze'/></g>" +
        "<animate attributeName='opacity' values='0;1;1;0' keyTimes='0;0.08;0.88;1' begin='" + beg + "' dur='" + durS + "' fill='freeze'/></g>";
    }
    t += dur + 0.12;
  });

  const frame = "<rect x='1' y='1' width='" + (W - 2) + "' height='" + (H - 2) + "' rx='10' fill='" + p.bg + "' stroke='" + p.stroke + "' stroke-opacity='.45' stroke-width='1.2'/>";
  return toUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + W + " " + H + "'><!--" + (o.seq || 0) + "--><defs>" + defs + "</defs>" + frame + body + "</svg>");
}
```

### Placing it on the card

Use a `Stack` with `bgImageFit: "contain"` and a height class that matches the
number of wrapped lines:

| Lines | Height class |
| --- | --- |
| 1–2 | `h-20` or `h-24` |
| 3 | `h-32` |
| 4 | `h-40` |
| 5 | `h-48` |

```js
{
  type: "Stack",
  props: {
    bgImage: inkRevealSvg(result.decoded, {
      preset: "arcane",
      cipher: result.ciphertext, // omit for pure ink-writing with no ciphertext underneath
      seq: result.seq,
    }),
    bgImageFit: "contain",
    className: "w-full h-32",
  },
}
```

### Good to know before you ship

- **System fonts only.** A `data:image/svg+xml` image cannot load external web
  fonts. Stick to `Georgia, serif` (italic for manuscript/arcane calligraphy)
  or `'Courier New', monospace` (for spy/sci-fi ciphers).
- **Keep messages concise.** Three to five lines (~150–200 characters) is the
  sweet spot: fast enough to feel snappy (~3–5 s total) and small enough to
  stay around **2.5–4.5 KB**. For a long letter, reveal the key opening or
  decoded secret in the SVG and show the rest as plain `Text` below with
  `delay-2000 fill-mode-backwards`.
- **Always pass `seq`.** Bump `seq` in the action that solves the cipher (and
  start `seq` at `1` or a random integer in `run()`).

---

## 2. Native Motion Classes — Staggered Word or Rune Bloom

When you want **real Craft text** (wraps naturally on narrow phones, selectable,
and automatically stilled for players who ask for reduced motion) and the
decoded message is short, use Craft's listed motion classes:

- `animate-in fade-in blur-in slide-in-from-left-1 duration-300 fill-mode-backwards`
- Rising `delay-*` in **50 ms steps**, capped at `delay-3000` (the highest
  listed step Craft ships — never write `delay-[350ms]`).

```js
// Spreads up to ~25-30 words across ~2.6 seconds using only listed delay-* steps.
function wordBloomRow(text, color, fontCls) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  const step = Math.min(150, Math.max(50, Math.floor(2600 / Math.max(1, words.length) / 50) * 50));
  return {
    type: "Stack",
    props: { direction: "horizontal", gap: "xs", wrap: true, className: "w-full" },
    children: words.map((w, i) => ({
      type: "Text",
      props: {
        text: w,
        color,
        className:
          (fontCls || "font-serif italic text-base") +
          " animate-in fade-in blur-in slide-in-from-left-1 duration-300 fill-mode-backwards delay-" +
          Math.min(3000, i * step),
      },
    })),
  };
}
```

### Short keyword / rune tiles variant

For a single solved passphrase (e.g., `"SOLARIS"`, 6–12 characters), split into
individual glowing tiles instead of words:

```js
// Each character blooms into a gold-rimmed tile, 100 ms apart.
const letters = Array.from(result.keyword).map((ch, i) => ({
  type: "Stack",
  props: {
    align: "center",
    justify: "center",
    bgColor: "rgba(251,191,36,0.14)",
    className:
      "w-8 h-9 rounded-lg border border-amber-300/60 shadow-amber-400 " +
      "animate-in fade-in zoom-in-75 blur-in duration-300 fill-mode-backwards delay-" +
      Math.min(3000, i * 100),
  },
  children: [{ type: "Text", props: { text: ch, color: "#ffe7a8", className: "font-serif text-base font-semibold" } }],
}));
```

### Swapping ciphertext out with a cut-in

If you stay 100% native (no SVG), wrap the old ciphertext in an `absolute
inset-0` Stack that leaves (`animate-out fade-out blur-out duration-500
delay-300 fill-mode-forwards`) while `wordBloomRow()` enters underneath
starting at `delay-450`. See **Script Card Codex — Animations and Drag and
Drop** (Part 1, A) for the cut-in rule.

---

## 3. Wiring it into a Cipher Script

When the player submits the right answer in your cipher action:

1. Return `{ ...result, solved: true, seq: (result.seq || 0) + 1 }` (along with
   any real game change — unlocking a clue, adding an item, etc.).
2. In `card(result)`, draw the **locked** view while `!result.solved` (the
   ciphertext + your answer buttons/slots) and swap in place to the **solved**
   view when `result.solved` is true:
   - **Eyebrow** (`✦ Cipher Broken ✦`) with `animate-in fade-in slide-in-from-bottom-2 duration-300 fill-mode-backwards`
   - **Ink-Sweep SVG** (`inkRevealSvg(result.decoded, { preset: "arcane", cipher: result.ciphertext, seq: result.seq })`)
   - **Reward / next step** below with `animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards delay-2000` so it lands right as the last line finishes writing.

---

## 4. Testing your reveal

1. Open **Codex Showcase** in the script editor's **Test** tab, set input
   `{"demo": "cipher"}`, and run it.
2. Try **Replay Reveal**, **Next Preset** (Arcane Cipher, Parchment Ink,
   Terminal Cipher), **Try Word Bloom**, and **Lock Again → Solve Cipher**.
3. Check a phone width (**F12 → Ctrl+Shift+M → 360**): the SVG box scales
   cleanly with `bgImageFit: "contain"`, and the Word Bloom row wraps without
   horizontal overflow.
4. Run `craft scripts test "<your-script>" --input '<json>'` to confirm the
   solved card stays comfortably under **32 KB** and **200 elements**.
