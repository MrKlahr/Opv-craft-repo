---
name: Script Card Codex — A Shop on an Establishment
description: A worked example from a real world (Skybride, the Song of Spheres).
  Its Shop script opens an Establishment file's counter as a card - the stock it
  lists, the till it pays from - against the party's purses and bags, with gp,
  sp and cp, a basket that is paid on Confirm, selling capped by the till, and a
  note that stops the GM counting the trade twice. Covers what to copy from it,
  how each part works, and what to change for another world. Read A Shop With
  Stock and Bag first.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-4c7301a8a44f
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — A Shop on an Establishment

> **"My world's shops are Establishment files. How do I make a shop card that
> really uses them?"** Also asked as: *the shop the party is standing in*,
> *gold, silver and copper*, *a basket I pay for at the end*, *the merchant
> can't afford to buy my sword*, *the GM charged me twice*, *the whole party
> shopping at once*.

**Read Script Card Codex — A Shop With Stock and Bag first.** It has the
skeleton: `run()` reads two sides into plain rows, `card()` draws two grids,
and actions move items and coin. This guide covers what a full shop in a
played world adds on top of that skeleton. The world is Skybride, the Song of
Spheres; its `Scripts/Shop` script is about 65 KB, which is the script limit.
Don't copy it whole. Take the parts the creator's world needs.

**What it does.**

- **Finding the shop:** the GM runs `shop` when the party browses. The script
  finds the Establishment the scene is in.
- **The left side:** the shop's stock at today's price.
- **The right side:** each party member's bag, showing what this trade would
  buy.
- **Buying:** pieces go in a **basket**, and nothing is paid until
  **Confirm**.
- **Selling:** happens at once, but only up to what the shop's till holds.
- **Confirm:** pays, closes the counter and starts the player's turn with a
  line of text. That line tells the GM the coin and goods have already moved.

```
┌ The Gilded Thimble ─────────────── PURSE ◉ 3 gp 4 sp 0 cp ┐
│ ── Shop Inventory ──   │ Buy → │   ── Your Bag ── 5 pieces│
│ [tile][tile][tile]     │   ✦   │   [tile][tile][tile]     │
│ [tile][tile][tile]     │ ← Sell│   [tile][ - ][ - ]       │
├───────────────────────────────────────────────────────────┤
│ [pic] Wool Travelling Cloak       8 sp   [ Buy · 8 sp ]   │
│ Heavy grey wool, oiled against the rain…                  │
├───────────────────────────────────────────────────────────┤
│ Sold Old Boots (2 sp)               [ Pay 8 sp · Confirm ]│
└───────────────────────────────────────────────────────────┘
```

---

## 1. The files it reads

**Establishment** is a community file type creators can install. Skybride's
copy has extra fields added. The fields below are the ones the shop relies
on. Check them against the world's `.craft/types/world.d.ts`, because another
world's copy may name them differently.

| Holder | Field | Shape |
| --- | --- | --- |
| Establishment | `availableInventory`, `availableGearInstruments` | Rows of `{ item, cost, currencyType, quantity }`. `item` is a reference to one of several item types. `cost` is text such as `"8"`, with `currencyType` `"sp"`. `quantity` is **text**: `"3"`, `"x3"`, `"Sold out"`, `"made to order"` |
| Establishment | `trustInventory` | The same rows plus `trustRequired`. These are shown only once the keeper trusts the party enough |
| Establishment | `cashGold`, `cashSilver`, `cashCopper` | **The till**: what the shop can pay for goods it buys |
| Establishment | `transactionLog` | Rows of `{ date, type, title, entry, amount }`. The card adds one row per sale |
| Establishment | `operator`, `category` | The keeper, and the trade (blacksmith, tailor…). The trade decides which of the party's goods the shop will buy |
| Character | `currencyGold`, `currencySilver`, `currencyCopper` | The purse |
| Character | `inventoryCarried`, `inventoryEquipmentCarried` | Rows of `{ item, quantity }`. Each list takes different item types |
| Character | `equip` | Slots holding slugs. A piece being worn can't be sold |

Skybride also has computed fields (`_wareToday`, `_marketRates`). They work
out today's price from the town's market. A world without them uses the
listed `cost`. The script already falls back to `cost` when there's no
computed price:
`t && typeof t.todayCp === "number" ? t.todayCp : listedCp(row.cost, row.currencyType)`.

## 2. Finding the shop from the scene

The GM shouldn't have to name the shop. The `shop` input is optional, and
the script looks for one in this order:

```js
const scene = await game.currentState.get();
let ref = input.shop ?? null;
if (!ref && scene.place && scene.place.file && scene.place.file.fileTypeSlug === "establishment") ref = scene.place.file;
if (!ref) {
  const here = await game.currentLocation();
  if (here && here.$fileTypeSlug === "establishment") ref = here;
}
if (!ref) throw new Error("The scene is not in a shop: pass shop, by name.");
const shop = await game.files("establishment").get(ref, { include: ["operator"] });
```

The error message tells the GM what to do next. **The whole party can
shop.** `partyFiles()` reads the Party tracker's members, falling back to the
players in the scene, plus `game.playerCharacter()`. Each member gets a
purse row and a bag pane.

## 3. Reading the stock within 3 seconds

A shop can list 40 or more wares, each a reference to a different item type.
Reading those one `get` at a time is slow. Three habits keep `run()` fast:

- **Read in batches.** Group the slugs by type, then call
  `game.files(type).getMany(slugs)` once per type and cache the results
  (`prefetchFiles`). The code falls back to single `get` calls only when a
  batch fails.
- **Set a budget.** The constants `SHELF_LOOKUPS = 40`, `BAG_LOOKUPS = 40` and
  `MAX_WARES = 48` cap the work. Whatever is left off is counted and named in
  the GM note: *"12 more wares are not on the card: run shop again with kind
  or words…"*.
- **Narrow before reading.** The GM can pass `kind` (clothing, arms,
  provisions…) or `words` ("winter cloak"). Matching wares come first. Only
  those are searched for in the back room (other item files this trade would
  plausibly carry, priced from the file).

**Each ware gets a key of list plus row number**: `"i-3"` is row 3 of
`availableInventory`, and the trust list uses `"t-"`. The action finds the
row from its key. It then checks the row still holds the same item, in case
someone edited the shop in between:

```js
if (!back && (!row || !sameRef(row.item, ware))) throw new Error("The keeper has rearranged the shelves: ask for the stock again.");
```

A reference can come back as a slug, as `{ slug }`, as `{ referenceId }` or
as a file. `sameRef()` accepts any of them. Rows written by hand and rows
written by scripts don't always match, so use a helper like it whenever the
code compares items in a list.

## 4. Gold, silver and copper

**Do the arithmetic in the smallest coin.** In Skybride, 1 gp = 20 sp =
240 cp:

```js
const purseCp = (f) => (f.currencyGold ?? 0) * 240 + (f.currencySilver ?? 0) * 12 + (f.currencyCopper ?? 0);
function coin(cp) {           // 1810 → "7 gp 10 sp 10 cp"
  const g = Math.floor(cp / 240), s = Math.floor((cp % 240) / 12), c = cp % 12;
  return [g && g + " gp", s && s + " sp", c && c + " cp"].filter(Boolean).join(" ") || "nothing";
}
```

**Make change like a person would.** `takeCoin(g, s, c, cp)` pays from copper
first, then silver, then breaks a gold coin and hands back the change. A
purse of 3 gp paying 8 sp breaks one gold coin and ends as 2 gp 12 sp. Being
paid is simpler: add each coin as it comes.

**Prices written as text.** `listedCp(cost, currencyType)` reads `"8"` with
`"sp"`, or `"8 sp"` in one field, and returns `null` for anything it can't
read. A `null` price shows **Ask the keeper**, and the tile can't be dragged.

For a world with one coin, keep `coin()` and drop the rest.

## 5. Stock written as words

`quantity` is free text, because creators write it by hand. `stockOf()` sorts
it into four kinds:

| Text | Kind | On the card |
| --- | --- | --- |
| empty | `open` | No limit |
| `"3"`, `"x3"` | `count` | ×3 badge, goes down as it sells |
| `"Sold out"`, `"none"` | `out` | Dimmed, **Sold out** |
| `"made to order"`, `"commission"`, `"fitting"` | `order` | Dimmed, **To order**. The GM handles it in talk |

When stock is written back, the creator's own wording is kept:
`stockAfter("x3", 2)` gives `"x2"`, and 0 gives `"Sold out"`.

## 6. A basket, paid on Confirm

Buying and selling work differently, on purpose:

| Press | Writes files? | What happens |
| --- | --- | --- |
| **Buy** (drag to bag, or Buy button) | **No** | `holdWare` puts the piece in the bag pane, tagged *in your basket*, and takes 1 off the shelf count, **in the result only**. It refuses if the basket would cost more than the purse holds |
| **Buy** on a basket piece, or drag it back | No | `putBack` moves the piece back onto the shelf |
| **Sell** | **Yes, at once** | Coin into the purse, the piece out of the bag, onto the shop's shelf, out of the till |
| **Confirm** | **Yes, once** | `settle` → `buyBag` pays the confirming player's whole basket, then closes the counter |

Why a basket: players change their minds, and `put back` costs nothing when
nothing has been saved yet. One write at the end also makes the transaction
log read *"3 × Arrow"* instead of three entries.

**`buyBag` checks everything again** before it writes. It checks that each
row is still the same item, the price hasn't changed, there's enough stock,
the trust level is high enough and the purse holds the total. The basket
lives in the card's result, and the files may have changed since. All the
bag rows go in one `me.update`, and all the shop's changes (stock, till,
log) go in one `shop.update`.

```js
settle: {
  startsTurn: true,
  async run(_input, { game, result }) {
    // … pay this player's basket with buyBag, then:
    return { ...r, closed: true, turnText: buildTurnText(log), alreadyPaid: log.length ? settledText(log) : null };
  },
},
```

`startsTurn: true` makes Confirm end the shopping and give the turn to the
GM. The Confirm Button's `turn` prop is the line the player says, built from
the log: *"I settle up with the keeper: bought Wool Cloak, 3 × Arrow; sold
Old Boots."* With nothing traded, the line is *"I leave the counter."*

**More than one player.** Each basket row records its `owner`. Confirm pays
only the pressing player's basket. Each player sees only their own bag pane:
the pane carries `visible: { $state: "/viewer", eq: p.id }` when the party
has more than one purse.

## 7. Selling, capped by the till

The shop's till decides what it can afford. The card enforces this twice:

```js
// The Shop Inventory pane: refuses the drop before anything is sent.
drop: { kind: "good", accepts: { $state: "/drag/data/cp", lte: result.till ?? 0 },
        reason: "The till lacks the coin for that piece." },
on: { drop: { action: "sell", params: { key: { $state: "/drag/data/key" } } } },
```

```js
// The sell action: the real check, against the file.
const till = tillCp(shop);
if (till < good.cp) throw new Error("The till holds only " + coin(till) + ".");
```

Each tile's drag data carries its price (`data: { key, cp }`), so `accepts`
can compare it with the till without asking the server.

When `run()` reads the bags, it marks pieces the shop won't buy and gives
the reason. The tile is dimmed and the reason appears in the details band:

- *"Currently equipped: take it off first"*: a piece counts as free only
  when the bag holds more of it than `equip` uses.
- *"Not a ware this counter buys"*: `tradeOf(shop)` reads the shop's
  `category` (a tailor buys clothing, a smith buys arms).
- *"Rare: an appraiser or auction house"*: rare pieces are left to talk.
- *"The till holds only 4 sp"*.

A piece the shop buys goes onto its shelf: the stock row's count goes up, or
a new row is added at the full price. The sale also adds an entry to
`transactionLog`. The sell price is `worth × rate`, where `rate` defaults to
0.5. The GM can pass a rate from 0.3 to 0.7 after a haggle.

## 8. Telling the GM what already happened

**This is the part most shop cards miss.** The card has already moved the
coin and the items. If the GM then reads *"I buy the cloak"* and charges
again, the player pays twice. Skybride covers it three ways:

1. **`result.note`** tells the GM how to treat the card while it's open:
   *"The card is the counter… Voice the keeper; never restate the list."* The
   note then lists what was left off and why.
2. **`alreadyPaid`** is set after every sale and on Confirm (`settledText`):
   *"ALREADY SETTLED BY THIS CARD: … narrate the hand-over only: record no
   coin change and add or remove no item for them."*
3. **The Confirm line** (`turn`) is in the player's own voice, so the story
   continues from it.

The same wording works in any world's shop. Change only the names.

## 9. The card

The patterns here can be reused in any card.

- **Tiles read from the result by path.** A tile's name and picture are
  `{ $state: "/result/wares/3/name" }`, not copied text. The details band
  finds the picked ware itself, without a second copy of its data:

  ```js
  const listRef = { $cond: hasWare, $then: { $state: "/result/wares" }, $else: { $state: "/result/goods" } };
  const selObj = { $computed: "find", args: { list: listRef, field: "key", value: { $state: "/selected/key" } } };
  const selProp = (f) => ({ $computed: "get", args: { value: selObj, path: f } });
  // sTxt(selProp("name")), sTxt(selProp("price")), bgImage: selProp("image") …
  ```

  Picking a tile is one `setState` of `{ side, key, ok }`. That doesn't need
  a server trip.
- **The live purse.** The card asks for the viewer's own file with
  `files: { me: "$viewer" }`, and the header shows
  `{ $template: "${/files/me/currencyGold} gp ${/files/me/currencySilver} sp ${/files/me/currencyCopper} cp" }`.
  It updates after every sale with no extra code, and each player sees their
  own purse.
- **Rail buttons.** Between the panes are **Buy →** and **← Sell**. Each one
  lights and pulses only when the picked tile can go that way
  (`$cond: { $and: [hasWare, { $state: "/selected/ok", eq: 1 }] }`).
  Otherwise it's disabled.
- **Arrival effects.** The action returns `fx: { side, key }`. The tile it
  names gets a small SVG laid over it: a bag rising for a buy (`buyFx`),
  coins bursting for a sale (`sellFx`).
- **A glowing Confirm.** When something is waiting to be paid, Confirm gets
  an animated border SVG (`liquid`, dashes running around a path with
  `pathLength='100'`) and a soft amber shadow. With nothing to pay, it's a
  plain outline reading **Leave the counter**.
- **Closed.** After Confirm the result has `closed: true`. The card is drawn
  dimmed (`opacity-50 saturate-50`), and every press is disabled. The
  actions also refuse on `result.closed`, in case an old copy of the card
  is pressed.

**Before copying its layout classes**, check them against **Script Card
Codex — Narrow Screens**. The counter is a `grid grid-cols-[1fr_auto_1fr]`,
with tile grids of `grid-cols-3 @xl:grid-cols-4` inside an unnamed
`@container`. Neither `@xl:` container variant nor that base `grid-cols`
value is on the Layout Codex's Compiled Class List. So on some builds the
counter may not split into three columns, and the tiles may stay at 3. For
a new card, use the wrapping panes from Narrow Screens instead.

Its art is the SVG approach from **Script Card Codex — SVG Art in Cards**:
small data URIs with SMIL animation and `%23` for colors. The corners, rule,
star and wood grain are Studio pictures.

## 10. Staying under the card limits

A shop's size depends on its stock, so the card can't know ahead of time
whether it fits. Skybride's `card()` draws the card, measures it, and draws
it again with fewer tiles until it fits:

```js
card(result) {
  const countEls = (n) => (n ? 1 + (n.children || []).reduce((a, c) => a + countEls(c), 0) : 0);
  let maxW = Math.min((result.wares ?? []).length, 15), maxG = Math.min(/* longest bag */, 12);
  let spec = drawCounterCard(result, maxW, maxG);
  while ((countEls(spec.root) > 198 || JSON.stringify(spec).length > 32500) && (maxW > 1 || maxG > 1)) {
    if (maxW >= maxG && maxW > 1) maxW--; else if (maxG > 1) maxG--; else maxW--;
    spec = drawCounterCard(result, maxW, maxG);
  }
  return spec;
},
```

Tiles that didn't fit are counted on the card (*"+4 more: ask the keeper"*)
and in the GM note. Copy this loop into any card that draws one element per
row of data. See **Script Card Codex — Size Budget** for where the bytes go.

## 11. Bringing it to another world

Start from the demo shop (**A Shop With Stock and Bag**) and add Skybride's
parts as the world needs them:

| The world has… | Add |
| --- | --- |
| Establishment files (or any shop file with a stock list) | Section 2 (find the shop), section 3 (row keys, `sameRef`, batched reads) |
| Several coins | Section 4: `purseCp`, `coin`, `takeCoin`, `listedCp`, with the world's own rates |
| Stock written by hand | Section 5: `stockOf`, `stockAfter` |
| A merchant with limited money | Section 7: the till check in `accepts` and in the action |
| Equipment players wear | The `equip` check before selling |
| A party | `partyFiles`, a purse per member, bag panes shown by `/viewer`, baskets by `owner` |
| A GM that narrates trades | Section 8, always |
| Big shops | Section 3's budgets and section 10's shrink loop |

Change the type slugs (`establishment`, `characters`), the field names, and
the `BAG` map that says which bag list takes which item type. Leave out what
the world doesn't have: Skybride's trust stock, market rates and back room
are its own systems.

**Size.** The whole Skybride script is about 65 KB. That's at the script
limit, and most of it is Skybride's own systems: the back room, trust, market
rates and the shopping-words parser. A world needs a third of it or less. If
the creator's version starts getting near 64 KB, move the art into a
separate image (a Studio picture URL) first, then the rules.
