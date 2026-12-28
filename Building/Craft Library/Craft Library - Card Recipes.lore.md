---
name: Craft Library - Card Recipes
$craft:
  referenceId: 01a24372-5c83-71f8-a789-661568da976b
  settings:
    contextVisibility: hidden
---

What the 4 demo scripts of the Script Card Codex and Layout Codex teach. The packages are removed; their guides live on as hidden pages in Building/Craft Library/Layout Codex and Building/Craft Library/Script Card Codex. The demo scripts' full sources, the demo files and the package file types are kept in the codespace at /workspaces/codespaces-blank/briefs/craft-packages/ (demo-scripts/, file-types/). Read the guide pages for the why; read this page for the code. Our own card rules (sizes, icons, card order) stay in "Craft Library - Scripts".

## Where the guides' "see the demo" now points

| Guide says | The code now lives in (backup file → function) |
|---|---|
| HP Bars That Take Hits, Combat Bars: Codex Showcase, Combat tab | Codex Showcase → `hitTransitionSvg()`, `combatCard()`, actions `barHit` / `barHeal` |
| Themed Buttons, Full or Lite: Codex Showcase, Buttons tab | Codex Showcase → `BTN`, `buttonsCard()` (`themedBtn`) |
| Borders, Corners and Dividers, Winter and Christmas Kit: Showcase, Winter tab | Codex Showcase → `winterCorner()`, `winterStrip()`, `plainDivider()`, `winterBar()`, `winterCard()` |
| Written Text and Cipher Reveals: Codex Showcase `{"demo":"cipher"}` | Codex Showcase → `inkRevealSvg()`, `cipherCard()` |
| Loot That Gives a Real Item, Loot Reveal Containers: Codex Loot Chest | Codex Loot Chest → `lootCard()`, `lootStart()`, action `lootTake`; containers `podFrame/podSequence`, `chestFrame/chestSequence`, `giftFrame/giftSequence` |
| A Shop With Stock and Bag; Testing a Card (`.test-scenes/Codex Shop.json`) | Codex Shop → `shopCard()`, `moveOne()`, action `trade` |
| Layout Codex Script Cards guides (tap target, picker, size guard, toast, plain, drag): Script Card Showcase | Script Card Showcase → `card()` modes `bench`, `drag`, `toast` (mode `done`), `plain`; `finish()` is the size guard |
| Consolidating Small Scripts: "the first slots to free are the demos" | Saved here; once the app removes them, 27 → 23 scripts. |
| Layout guides naming "the Showcase" (`sc-root`, `tile-disc` ...) | Not these scripts: that is the Layout Codex demo file "Codex Showcase" (layout-demo) and "Interactive Showcase". They left with the package; copies are in briefs/craft-packages in the codespace. |

## The builder every demo uses

A flat element map, one helper per element type. Copy this once into a kit block, never into every function.

```js
function builder() {
  const els = {}; let n = 0;
  const el = (type, props, children, on) => { const k = "e" + n++;
    const kids = (children || []).filter(Boolean);   // drops null/false children
    els[k] = { type, props: props || {}, ...(kids.length ? { children: kids } : {}), ...(on ? { on } : {}) };
    return k; };
  const press = (action, params) => ({ press: { action, ...(params ? { params } : {}) } });
  const txt = (text, color, cls) => el("Text", { text: String(text), color, className: cls });
  const stack = (p, kids) => el("Stack", { direction: "vertical", gap: "none", ...p }, kids);
  const row = (p, kids) => stack({ direction: "horizontal", gap: "sm", align: "center", ...p }, kids);
  return { els, el, press, txt, stack, row };
}
// card(result) { const b = builder(); ...; return { root, elements: b.els, state }; }
```

- Size as Craft counts it (UTF-8 bytes): `const bytes = (v) => encodeURIComponent(JSON.stringify(v)).replace(/%[0-9A-F]{2}/g, "x").length;`
- SVG as a picture: `const toUri = (svg) => "data:image/svg+xml," + svg.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E");` A raw `#` gives an empty picture. Cards only: a layout refuses data: URIs.

## Replaying an animation: the seq nonce

The browser reuses a picture whose text it has seen, clock and all. Put a counter in a comment so each press makes new text: `"<svg ...><!--" + seq + "-->"`. Every action that should replay bumps it:

```js
const put = (result, key, patch) => ({ ...result, [key]: { ...result[key], ...patch, seq: ((result[key] || {}).seq || 0) + 1 } });
// barHit: run(_, { result }) { const c = result.combat; return put(result, "combat", { prev: c.cur, cur: Math.max(5, c.cur - 22) }); }
```

Keep `prev` and `cur` in the result: the card draws the move from prev to cur once.

## HP bar that takes a hit (`hitTransitionSvg(beforePct, afterPct, theme, seq)`, about 1.9 KB)

One SVG, `viewBox='0 0 320 16' preserveAspectRatio='none'`, set as `bgImage` (cover) of a `flex-1 h-4 overflow-hidden` Stack between a crest Image and a finial Image. Layers, bottom to top:
- track rect; the fill (gradient) drawn at the after width;
- on a hit, a buffer rect from after to before that drains: `<animate attributeName='width' from='{diff}' to='0' begin='0.28s' dur='0.55s' fill='freeze' calcMode='spline' keySplines='0.4 0 0.2 1'/>`;
- on a heal, the fill grows from before to after (`begin='0.12s' dur='0.55s'`), with a bright buffer that runs ahead;
- a slash at the new edge: a slanted polygon plus a radial flash in a `<g opacity='0'>` with `values='0;1;0.85;0' dur='0.65s' fill='freeze'`;
- a sheen that loops across the fill (clipPath to the after width, `repeatCount='indefinite'`).
`fill='freeze'` keeps the last frame. The still frame (Chat Only, read back) is the after state, so it reads right with no motion. Lite version: Craft's `Meter` with `from` (100 to 200 bytes); use it for every bar that repeats (Player Turn).

## Progress bar with a pip (`winterBar`)

No viewBox, so every x is a percent of the box and the pip never stretches. The track sits in `<svg x='6%' width='88%'>` so the pip has room at 0 and 100. The pip rides in a 1×1 nested svg moved with the same animation as the fill: `<svg x='{to}%' y='14' width='1' height='1' overflow='visible'><animate attributeName='x' from='{from}%' to='{to}%' dur='.9s' fill='freeze' .../>{pip}</svg>`. Draw on a `w-full h-7` Stack, `bgImageFit: "cover"`. At 100%, a ring pulses behind the pip forever.

## Loot reveal (`lootCard`, action `lootTake`)

- Stage: a `relative w-44 h-40 self-center transition-transform duration-150 active:scale-95` Stack of `absolute inset-0` layers (`bgImageFit: "contain"`). Closed: one layer with `animate-float` and a see-through Button over everything that presses `lootOpen`.
- Open, Full: one SMIL timeline SVG (lid opens, beams, halo, motes) keyed by seq.
- Open, Lite (budget): two still frames and class motion: closed frame `animate-wiggle` inside `animate-out fade-out zoom-out-95 duration-200 delay-400 fill-mode-forwards`; open frame `animate-in fade-in zoom-in-75 duration-500 delay-400 fill-mode-backwards`; one burst-ring SVG between.
- The item rises: `absolute inset-0 pointer-events-none animate-in fade-in zoom-in-50 slide-in-from-bottom-12 duration-700 fill-mode-backwards delay-500`, wrapping an `animate-float` Stack with the item's picture (or a category icon).
- Then the name, the rarity line and a Take Button, revealed later (`delay-1000`). `fill-mode-backwards` hides each part until its delay.
- Take does the real change, re-reading the file: find the row with the item's slug; +1 quantity, or a new row `{ item: slug, quantity: 1 }`, refused with `throw new Error(name + "'s bag is full.")`. Return `taken: true` and a note; the card shows "✓ note" instead of the button. Read files in parallel (`Promise.all`) to stay inside 3 seconds.

## Shop with stock and bag (`shopCard`, `moveOne`, action `trade`)

- Two zones side by side, each `w-56 grow min-w-0` in a horizontal Stack (wraps under 460 px; never `Grid columns: 2`, which does not drop to one column). Each zone holds a `Grid columns: 4` of 8 tiles; empty slots are dimmed frames.
- A tile: slot art as `bgImage`, the item picture, a `×qty` badge (`absolute bottom-1 right-1.5`), and a see-through Button that writes the pick into card state: `press("setState", { statePath: "/pick", value: {...} })`. The tile is draggable: `els[k].drag = { kind: "ware", data: { side, key } }`.
- Selected look with no server call: `bgImage: { $cond: { $and: [{ $state: "/pick/side", eq: side }, { $state: "/pick/key", eq: key }] }, $then: { $state: "/art/selected" }, $else: { $state: "/art/slot" } }`. The two frames sit once in card state (`state.art`), not in every tile.
- Drop zone: `els[zone].drop = { kind: "ware", accepts: { $state: "/drag/data/side", neq: side }, reason: "Drop here to buy it." }` and `els[zone].on = { drop: { action: "trade", params: { side: { $state: "/drag/data/side" }, key: { $state: "/drag/data/key" } } } }`. A glow overlay shows only while dragging from the other side: `visible: { $and: [{ $state: "/drag/kind", eq: "ware" }, { $state: "/drag/data/side", neq: side }] }`.
- One action, two buttons: Buy and Sell both press `trade` with the picked side and key; each is `visible` only for its side.
- The action trusts nothing from the press: it re-reads both files, checks stock, price, gold and bag room, then moves one with:

```js
function moveOne(fromRows, toRows, item, cap, fullMsg) {
  const from = fromRows || [], to = toRows || [], q = (r) => r.quantity || 1;
  const src = from.find((r) => r.item === item), dst = to.find((r) => r.item === item);
  if (!dst && cap != null && to.length >= cap) throw new Error(fullMsg);
  const nextFrom = from.flatMap((r) => r !== src ? [{ item: r.item, quantity: q(r) }] : q(r) > 1 ? [{ item: r.item, quantity: q(r) - 1 }] : []);
  const nextTo = dst ? to.map((r) => ({ item: r.item, quantity: r === dst ? q(r) + 1 : q(r) })) : [...to.map((r) => ({ item: r.item, quantity: q(r) })), { item, quantity: 1 }];
  return [nextFrom, nextTo];
}
```

The tile that just arrived gets `animate-in zoom-in-50 duration-300` (result `arrived: { side, key }`). For us: the purse is the Faction's resource_beri, so a shop card writes the Faction, not the character.

## Themed buttons

A plaque picture on a `relative` Stack, the label as Text, and a see-through Button over it:

```js
const TAP_CLS = "absolute inset-0 md:h-full border-transparent bg-transparent hover:bg-white/10";
const NO_LABEL = "​"; // zero-width: an empty label is refused, a visible one shows on hover
el("Stack", { direction: "horizontal", align: "center", justify: "center", gap: "none", bgImage: plaqueUri, bgImageFit: "cover",
  className: "relative h-10 px-4 flex-1 min-w-0 overflow-hidden active:scale-95 transition-transform" }, [
  txt(label, color, "text-xs font-semibold uppercase tracking-widest pointer-events-none whitespace-nowrap"),
  el("Button", { label: NO_LABEL, className: TAP_CLS }, null, press("act", { label })),
]);
```

`md:h-full` beats the small Button's own desktop height, so the whole plaque is tappable. Full plaque: gradients plus a SMIL shine (about 1.2 KB); Lite: two-stop gradient, still (about 0.5 KB). For us the plaque is an uploaded PNG (about 110 bytes per use), not inline SVG. A disabled plaque: `disabled: true` on the Button and `opacity-80` on the Stack.

## Frames: corners, strips, dividers

- Corners: one 48×48 picture kept once in card state and placed four times, rotated: positions `top-1 left-1`, `top-1 right-1 rotate-90`, `bottom-1 right-1 rotate-180`, `bottom-1 left-1 -rotate-90`; each `el("Stack", { bgImage: { $state: "/art/corner" }, bgImageFit: "contain", className: "absolute w-10 h-10 pointer-events-none z-10 " + pos })`; return `state: { art: { corner: uri } }`. The panel must be `relative`.
- Running border: a fixed-size tile on a `w-full h-6` Stack with `bgImageFit: "tile_x"` (snake_case).
- Divider for any width: no viewBox, an ellipse `cx='50%' rx='48%'` with a fading gradient, and a centre ornament in a 1×1 nested svg at `x='50%' y='50%'`, on a `w-full h-3` Stack with cover.

## Written-text reveal (`inkRevealSvg`)

Each line is SVG `<text>` under a mask whose white rect (with a feathered gradient edge) slides right with `animateTransform` `fill='freeze'`; lines start one after another (`begin` adds each line's duration plus 0.12 s). A glowing nib rides the edge. Optional cipher text under its own inverse mask fades out as the ink passes. Escape text for XML (`& < > '`); wrap at about 40 characters, at most 5 lines. The still frame is the full text.

## Shells, picker, size guard (Script Card Showcase)

- On a 390 px phone, a Button inside a Grid ignores `col-span-4` on the button. The wrapper still takes one cell and a long label wraps. Give wide buttons their own row with fewer columns, as Player Turn does for Z and Clear square between the two five-column grids.
- Panel shell (cards the player works in): `stack({ gap: "sm", bgColor: C.panel, className: "relative overflow-hidden rounded-2xl border border-amber-300/40 px-4 py-4 min-w-0" }, kids)`.
- Plain shell (read-only): no box; a header row (✦, an uppercase eyebrow `tracking-widest text-xs`, a serif title `truncate`) and a rule made of `flex-1 h-px` lines around a ✦.
- Toast shell (an accomplishment): centred; a starred eyebrow "✦ Stone set ✦"; the picture on a halo `el("Stack", { bgColor: "rgba(251,191,36,0.38)", className: "absolute inset-0 rounded-full blur-2xl scale-125 pointer-events-none animate-pulse" })`; the name `text-3xl font-serif italic`; pips `"✦".repeat(v)` plus `"✧".repeat(5 - v)` at `opacity-40`. A Legendary gets one star with `animate-ping` and one with `animate-pulse`.
- Inline picker (Dialog and Drawer are refused in cards): each slot is a framed picture with a see-through Button that sets card state `/open` to the slot key; a picker panel `visible: { $state: "/open", neq: "" }` holds one FileTiles list per slot (`visible: { $state: "/open", eq: key }`), rows with `button: { label: "Use", press: {...} }` or `badge: "In use"`, and a Done button that sets `/open` to "". List at most 6 rows and always include the one in use.
- Tap-to-toggle grid: a picked item gets a lit edge, `animate-float` and a ✦ (`absolute top-1 right-1.5 pointer-events-none`); tapping it again takes it off (every pick needs a way back); at the cap, unpicked items lose their Button and go `opacity-60`.
- A confirm before a real change: `press: { action, confirm: { title: "Set the X?", message: "..." } }`. A disabled button can say why: `disabled: !ready, reason: "Fill both slots"`.
- Size guard: keep a list of optional element keys (tips, flavour); before returning, drop them in order until the card is under 31,500 bytes and 190 elements:

```js
const finish = (root) => { for (const k of optional) {
    if (bytes({ root, elements: els, state }) <= LIMIT && Object.keys(els).length <= MAX_ELEMENTS) break;
    for (const e of Object.values(els)) if (e.children) e.children = e.children.filter((c) => c !== k);
    delete els[k]; }
  return state ? { root, elements: els, state } : { root, elements: els }; };
```

## Drag and drop with Craft's own Slot (Script Card Showcase, mode drag)

```js
{ type: "Slot", props: { label: "Setting", hint: "Drop a stone", icon: "gem", shape: "round",
    title: { $state: "/picks/setting/$name" }, image: { $state: "/picks/setting/$image" } },
  drop: { kind: "stone", accepts: { $state: "/drag/data/rarity", neq: "Common" }, reason: "${/drag/data/$name} is too plain" },
  on: { drop: { action: "setState", params: { statePath: "/picks/setting", value: { $state: "/drag/data" } } } } }
// source: { type: "FileTiles", props: { size: "xs", face: "image", layout: "row", files: S.map((s) => ({ file: s.id, drag: { kind: "stone", data: { rarity: s.rarity } } })) } }
```

The picks live in card state until a Button sends them (`params: { setting: { $state: "/picks/setting/$id" } }`). A `$state` param with no value is left out of the input, so the action checks every pick again. A tap must work too; dragging on a phone is untested.

## Motion and state rules the demos follow

- Motion only with Craft's listed classes: `animate-in`/`animate-out` with fade/zoom/slide, `delay-*`, `duration-*`, `fill-mode-backwards`/`forwards`, `animate-pulse`, `animate-float`, `animate-ping`, `animate-wiggle`, `animate-shake-sm/md/lg`, and `active:scale-95` for a pressed feel. One moving thing per card. Design the still frame first: Chat Only players and cards read back see no motion.
- The demos' arbitrary classes (`tracking-[0.2em]`, `shadow-[0_0_16px_…]`, `drop-shadow-[…]`, `bg-[linear-gradient…]`, `motion-safe:animate-[shine…]`) are flagged by craft check as "most likely does nothing". Use listed classes (`tracking-widest`, `shadow-lg`) in our cards.
- Rules and prices live in the script, not in the result: a fix then reaches cards already drawn. The result holds only what was chosen (indexes, slugs, prev/cur, seq).
- Big repeated strings (frames, corner art) go once into card `state` and are read with `{ $state: "/art/..." }`.
- A live size readout while building: put a Text key in the tree, then after building set `b.els[key].props.text = "Card JSON size: " + bytes({ root, elements: b.els, state }) + " B"`.
(from the demo scripts.)
- Testing a card on the real engine: `craft scripts test <path> --as <char> --scene <file> --input <json> --json` returns the card under `card` and its size under `cardSize` (bytes, elements); with `--press`, the pressed card is under `press.card` and `press.cardSize`. One press per test: for a second press (a place after a sea), use a run input that makes the same choice. Its sizes match the mock's checkCard within about 100 bytes. Prove the full design was drawn by searching the card for a marker: ⚓ for the kit's frame, ✦ for its toast, or the plank band's URL.
- Before you use a class on a card, look it up in "Layout Codex — Compiled Class List" (Building/Craft Library/Layout Codex): `border-amber-400/40` and `mx-10` are not there (`border-amber-400/50` and `mx-4` are), even though the Character sheet writes `border-amber-400/40`. craft check's script-card-classes test only flags arbitrary and unlisted motion classes, not every class that is missing.
- Steps on a card: Craft's Steps component fits five labels, and a Text line of six labels wraps at 360 px. The kit shows steps as symbols that fit a phone: poster pips (● ● ◉ ○ ○ ○), chart course stops (●····◉ SEA ····◦····◦), scroll seals (一 to 六, the current one filled). The Outcome line under it names the step. Next and Save stay at the foot.
- A document header on a card: a Stack with a fixed size (`w-72 h-56`, 288 x 224 px, fits a 360 px phone) and an uploaded PNG drawn at twice that size as its bgImage. Because the box and the picture have the same shape, cover crops nothing and torn edges stay. The words are Text elements laid on it (absolute ones use listed insets such as `bottom-7`, `pr-12`; `right-10` and `pl-24` are not on the list). A wide box would crop the picture's sides.
- One document per card ("each with their own individuality"): the kit holds one block per document and no two cards share one. Skills poster, starting chart, Technique scroll (pilot); Award XP ship's log (CARDLOG), apply-level letter of rank (CARDRANK), Shop receipt (CARDBILL), Loot plunder tally (CARDHAUL), Challenge Shift wager slip (CARDWAGER), Trigger Vivre Card (CARDVIVRE); Player Turn challenge letter (CARDDUEL), Fight arena bill (CARDBOUT), Transform Devil Fruit encyclopedia page (CARDFRUIT, the form's picture in its plate), World Update News Coo front page (CARDNEWS), the victory card's poster cut down (CARDCLAIM, in Fight Boost). A new card gets a new document: add its drawing to layout-art/cards/docs2.py and its block to shared-card-kit.js.
- No stock coloured boxes on a document card: write `kNote(title, text)` (gold heading, parchment text) where an Outcome stood and `kLine(label, value)` where Facts stood (kNote is in CARDKIT, kLine in the block CARDNOTE: mark CARDNOTE only in a script that writes label rows). Buttons, Meter, Changes, Stepper, FileTiles and Tags stay; give a Meter a palette tone ("critical" gold, "fumble" red). test-cards.js fails a document card that carries a Frame, Outcome or Hero.
- Check a card's classes with `python3 layout-art/cards/tools/check-classes.py <clone> <files>`: it reads the Compiled Class List the way it is grouped ("- **pt**: `0` `1` ..."), which a plain search misses. Not listed, so they do nothing: `justify-between` (use the Stack prop `justify: "between"`), `pt-12` (use `pt-11` or `pt-14`), `px-10`, `bottom-6`. test-cards.js runs the same check on every document card.
- The kit's blocks (shared-card-kit.js): CARDKIT (kT, kS, kCard, kNote) in every card script; CARDSTAMP (kStamp, placed with the listed `bottom-7 right-4`) only where the card stamps; CARDNOTE (kLine) only where it writes label rows; then one document block. A document calls `kStamp(text)` directly and must be `relative`. A script without a stamp saves about 270 bytes. The old unlisted classes are gone (`bottom-6` to `bottom-7`, kScroll `px-10` to `px-8`) and so is the `kSt` box that worked round them.
- A stamp covers the bottom-right corner of its document: about 140 px wide, from 64 to 24 px above the bottom edge. Keep that corner free of words, make the document taller (`h-44`, `h-56`) when a long title could reach it, or write the verdict in red ink and use no stamp (Loot, Challenge Shift). Words that must survive the stamp go under the document (Trigger's "Set off by" line once Chosen is stamped).
- Fit words to a document with listed classes only: fix the box (`w-72 h-40`), pad the words into the free part of the drawing (`pl-16`, `pt-11`), and clamp what can be long (`truncate`, `line-clamp-2`, `max-w-44`). The full text is still in the tree, so plain read-back loses nothing. Values that come formatted from the script (Shop's paid and received are strings such as "1,200") are printed as they are.
- No browser runs in the codespace, so a card cannot be screenshotted. `sh layout-art/cards/tools/render-preview.sh <card.json> <out.png> "<caption>"` draws an honest mock from the card tree (the real document picture, the real words, stand-in fonts and buttons) and says so on the image. `node layout-art/cards/tools/dump-cards.js <clone> <dir>` writes the trees from the mock world. librsvg ignores `textLength`, so the mock measures text with PIL.
- Sizes of the document cards on the real engine (craft scripts test, 5 Dec 2026): Award XP 1,723 to 2,302 B, 14 to 19 elements; apply-level in steps: 9 to 64 elements and 1,386 to 11,370 B a screen over all Character sheets (mock); on the engine a level-7 swordsman's screens are 32, 50 and 34 elements and 4.8, 8.1 and 6.0 KB; Shop 2,403 B, 20; Loot 893 to 1,156 B, 6 to 9; Challenge Shift 2,000 B, 16; Trigger 2,293 to 2,496 B, 12 to 16. A document header costs about 5 elements and 900 bytes; the limits are 32,000 B and 200 elements.
- A test scene's tracker records need `"fields": []` on every entry, or the run stops with "expected array, received undefined". The crew-purse scene for Shop, Loot and checks is `.test-scenes/cards/crew-purse.json`.
- A non-built script carries its kit blocks with their comments: CARDKIT and one document add about 1,700 bytes of source, CARDSTAMP about 450, CARDNOTE about 400. Transform went from 60,603 to 62,337 of 64,000 bytes with CARDKIT and CARDFRUIT.

- Sizes of the Group B document cards (5 Dec 2026). On the real engine with craft scripts test: World Update 1,252 B, 9 elements (no guests), 2,340 B, 19 (three guests), 2,502 B, 19 after Update (stamped Extra); Transform 3,505 B, 20 (Chopper, 8 buttons); Fight 937 B, 6 (two NPC turns). As probes (the mock's card tree drawn by the engine): Player Turn 11,430 B, 61 elements, 12,053 B, 68 with a near miss, openings and Chosen; Fight with a Determination offer 1,525 B, 10; the victory card 2,132 B, 16 for a crew of 2 and 5,310 B, 47 for 10.
- A probe card with buttons needs the buttons' actions declared: the engine refuses a tree whose Button presses an action the probe script lacks ("runs determination: a card runs setState ... or an action the script declares in actions"), and an action input needs a real type ("string", "number", "array"...; "any" is refused). Copy the real script's `actions` inputs into the probe with `run(_, { result }) { return result; }`. Put the borrowed file back before any test runs: run-all reads the clone's Scripts folder, so a probe left in place fails other groups.
- A stamp on a box that is not a document (the lost-fight heading of the victory card): give the box a fixed height that leaves the stamp its own band. kStamp sits 28 to 68 px above the bottom edge, so a heading plus one small line (56 px) needs `h-32`; `min-h-20` let the stamp land on the heading once `bottom-7` took effect.