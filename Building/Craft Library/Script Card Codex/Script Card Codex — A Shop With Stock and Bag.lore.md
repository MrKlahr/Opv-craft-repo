---
name: Script Card Codex — A Shop With Stock and Bag
description: "\"\\\"How do I make a shop where the merchant's stock is on one
  side and my bag on the other?\\\" A script card with two item grids side by
  side; players drag (or tap) to buy and sell, and one trade action moves the
  item between the merchant's and the player's files and pays the gold, refusing
  when someone can't pay or the bag is full. Covers the files a world needs,
  reading them into the card, the grids, drag and drop, the detail bar, the
  trade action, prices, variations and size.\""
$craft:
  referenceId: 01a26737-ca0a-7254-a732-50943f3298b0
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — A Shop With Stock and Bag

> **"How do I make a shop where the merchant's stock is on one side and my bag
> on the other?"** Also asked as: *a merchant screen*, *buying and selling
> items*, *a trading card*, *a vendor where I drag things into my inventory*.

**The short answer.** One script:

1. **`run()` reads two files**, the merchant and the player, and turns their
   item lists into plain rows the card can draw (name, picture, quantity,
   value).
2. **`card()` draws two grids side by side.** Tiles are draggable; each grid
   is a drop zone for tiles from the other one. Tapping a tile shows its
   details and a Buy or Sell button.
3. **One `trade` action** moves one item from one file's list to the other's
   and moves the gold the other way. It re-reads both files and checks every
   rule, because a press can't be trusted.

*Try it (Guides + Demos edition):* `Script Card Codex/Scripts/Codex Shop`. Run
it from the script editor's **Test** tab, then drag a tile across or tap one
and press **Buy** / **Sell**. The test lists every change it would make
(`Codex Adventurer: gold 60 → 42`, `bag + oakheart-shield`…) and saves
nothing.

---

## 1. What the world needs

| Piece | In the demo | In your world |
| --- | --- | --- |
| Items with a price | `Codex Item` with `value` | Your item type with a price or value field |
| A merchant with stock and gold | `Codex Merchant`: `gold`, `stock` rows of `{ item, quantity }` | An NPC character, a shop location, or an **Establishment** (a community file type) with an inventory list |
| A player with a bag and gold | `Codex Hero`: `gold`, `bagSize`, `bag` rows | Your character type's gold and inventory fields; read the player with `game.playerCharacter()` |

A list can be **rows with a quantity** (one row per kind of item) or **a plain
list of items** (one entry per item). The demo uses rows; for a plain list,
"move one" is removing one entry and adding one. See **Script Card Codex —
Loot That Gives a Real Item**, section 1, for both shapes.

The merchant needs gold only if players can sell to it. Leave it out for a
merchant with bottomless pockets.

## 2. Reading the files into the card

The card can't read files; `run()` reads them and puts plain rows in the
result:

```js
const viewRow = (file, qty) => ({
  key: file.$slug, name: file.$name, category: file.category || "Gear",
  value: file.value || 0, qty, image: (file.image && file.image.url) || null,
});
const viewRows = (rows) => (rows || []).filter((r) => r.item).map((r) => viewRow(r.item, r.quantity || 1));

async run({ merchant }, { game }) {
  const me = await game.playerCharacter({ include: ["bag"] });          // demo: files("Codex Hero").get(name, …)
  if (!me) throw new Error("Join the game to shop.");
  const shop = await game.files("Codex Merchant").get(merchant, { include: ["stock"] });
  return { heroGold: me.gold || 0, merchantGold: shop.gold || 0, bagSize: me.bagSize ?? 8,
           bag: viewRows(me.bag), stock: viewRows(shop.stock), note: "Drag to buy or sell." };
}
```

- **`include`** loads each row's `item` as the file itself, so its name,
  value and picture can be read. One `get` per side, not one per item.
- **`key` is the item's slug.** It's what the card sends back with a press;
  the action looks the item up again from it.
- **`filter((r) => r.item)`** skips rows whose item file was deleted.

## 3. Two grids, drag and drop

The two sides sit in a **horizontal Stack, not a `Grid` with `columns: 2`**.
A Grid's columns never change, so on a phone it squeezes two 4-tile grids
into 310 px. Each side starts 14rem wide and grows (`w-56 grow min-w-0`).
Above about 460 px of card the sides sit side by side; below that the bag
drops under the stock, and each grid gets the full width.

```js
row({ gap: "md", align: "start", className: "w-full" }, [
  grid("stock", "For Sale", s.stock, s.merchantGold + " g"),
  grid("bag", s.heroName, s.bag, s.bag.length + "/" + s.bagSize + " · " + s.heroGold + " g"),
]);
// each side: stack({ className: "w-56 grow min-w-0" }, [heading row, drop zone])
// heading row: flex-nowrap; title "min-w-0 truncate"; gold "shrink-0 whitespace-nowrap"
```

**The headings never wrap.** If one side's heading wraps to two lines and
the other's doesn't, the two grids start at different heights. Keep each
heading on one line. Put the long part (the hero's name) where it can be
truncated, and the short part (`3/8 · 60 g`) where it stays whole. The width
arithmetic and the other narrow-screen tools are in **Script Card Codex —
Narrow Screens**.

Inside each side is a `Grid` (4 columns, 8 tiles, empty slots dimmed) in a
`relative` drop zone. Fixed columns are right here, because tiles can
shrink: about 61 px each side by side, and 70 px when stacked on a phone.
Each icon has `max-w-full max-h-full`, so it shrinks with its tile. The tile
pattern is the one from Craft-style inventories: a quantity badge only, no
title over the picture, and a details bar below.

```js
// A tile: draggable, tappable, with the item's picture or its category icon.
els[tile].drag = { kind: "ware", data: { side, key: it.key } };
// Its see-through Button picks it: the card's own state, no server trip.
press("setState", { statePath: "/pick", value: { side, key: it.key, headline: it.name, price: "Buy for 8 gold" } })

// A grid's wrapper: takes tiles from the OTHER side and runs the trade.
els[zone].drop = { kind: "ware", accepts: { $state: "/drag/data/side", neq: side }, reason: "Drop here to buy it." };
els[zone].on = { drop: { action: "trade", params: { side: { $state: "/drag/data/side" }, key: { $state: "/drag/data/key" } } } };

// A glowing drop-zone picture over the grid, shown only while dragging from the other side.
els[overlay].visible = { $and: [{ $state: "/drag/kind", eq: "ware" }, { $state: "/drag/data/side", neq: side }] };
```

- **The selected tile** swaps its frame picture with a condition on the
  card's state: `bgImage: { $cond: isSel, $then: { $state: "/art/selected" }, $else: { $state: "/art/slot" } }`.
  The two frame pictures sit in the card's starting `state` (`art`), so each
  is written once, not once per tile.
- **The tile that just arrived** pops in: the action returns
  `arrived: { side, key }` and the card adds `animate-in zoom-in-50 duration-300`
  to that tile.
- Drag and drop in general (slots, several kinds, a hand of cards, why a
  drop does nothing): **Script Card Codex — Animations and Drag and Drop**,
  Part 2. `Slot` and tap-to-pick: **Script Card Codex — Tap Targets and
  Pickers**. The frame and drop-zone art, recolorable:
  `THEMES` in the demo script; rules in **Script Card Codex — SVG Art in
  Cards**.

## 4. The details bar and the Buy / Sell button

Below the grids, a bar bound to the card's state shows the picked item:
name and rarity, quantity, a short description, and its price
(`/pick/headline`, `/pick/qty`, `/pick/detail`, `/pick/price`).

One action serves both buttons; each shows only for its side:

```js
const tradePicked = press("trade", { side: { $state: "/pick/side" }, key: { $state: "/pick/key" } });
const buy = el("Button", { label: "Buy", variant: "default", icon: "coins" }, null, tradePicked);
els[buy].visible = { $state: "/pick/side", eq: "stock" };
const sell = el("Button", { label: "Sell", variant: "secondary", icon: "coins" }, null, tradePicked);
els[sell].visible = { $state: "/pick/side", eq: "bag" };
```

Players can buy by dragging **or** by tapping and pressing Buy: both send the
same `trade`.

## 5. The trade action

```js
trade: {
  input: { side: { type: "string", enum: ["stock", "bag"] }, key: { type: "string" } },
  async run({ side, key }, { game, result }) {
    const me = await game.playerCharacter({ include: ["bag"] });
    const shop = await game.files("Codex Merchant").get(result.merchantName, { include: ["stock"] });
    const item = await game.files("Codex Item").get(key);
    if (!me || !shop || !item) throw new Error("That trade isn't possible any more.");
    let bag, stock, note;
    if (side === "stock") {                                     // buying
      if (!(shop.stock || []).some((r) => r.item === item)) throw new Error(shop.$name + " has no " + item.$name + " left.");
      const price = buyPrice(item.value);
      if ((me.gold || 0) < price) throw new Error("You need " + price + " gold for " + item.$name + ".");
      [stock, bag] = moveOne(shop.stock, me.bag, item, me.bagSize ?? 8, "Your bag is full.");
      await me.update({ gold: me.gold - price, bag });
      await shop.update({ gold: (shop.gold || 0) + price, stock });
      note = "Bought " + item.$name + " for " + price + " gold.";
    } else {                                                    // selling
      if (!(me.bag || []).some((r) => r.item === item)) throw new Error("You don't have " + item.$name + ".");
      const price = sellPrice(item.value);
      if ((shop.gold || 0) < price) throw new Error(shop.$name + " can't afford " + item.$name + ".");
      [bag, stock] = moveOne(me.bag, shop.stock, item, null, "");
      await me.update({ gold: (me.gold || 0) + price, bag });
      await shop.update({ gold: shop.gold - price, stock });
      note = "Sold " + item.$name + " for " + price + " gold.";
    }
    return { ...result, heroGold: me.gold, merchantGold: shop.gold, bag: viewRows(bag), stock: viewRows(stock),
             note, arrived: { side: side === "stock" ? "bag" : "stock", key } };
  },
},
```

`moveOne(from, to, item, cap, fullMessage)` takes one of the item off one list
(its row's quantity goes down, the row goes at zero) and puts it on the other
(quantity up, or a new row), refusing when the destination already has `cap`
rows. It is in the demo script, ten lines.

- **Never trust the press.** The card's rows are a snapshot; the files may
  have changed (another player bought the last one). Re-read both files and
  check stock, gold and room every time.
- **Throw to refuse.** The card shakes the button and shows the message, and
  nothing is saved.
- **Both files save together.** A run's changes all save when it ends, or
  none do: the gold can't move without the item.
- **Return the new rows** from the lists you just wrote (they hold files, so
  `viewRows` works on them), so the card redraws without another read.

## 6. Prices and rules

Keep the rules in constants at the top of the script, so a change reaches
every game:

```js
const buyPrice = (value) => Math.max(1, Math.round(value || 0));
const sellPrice = (value) => Math.max(1, Math.floor((value || 0) / 2));
```

Common changes:

- **A markup or a discount**: multiply in `buyPrice` (`value * 1.2`), or read a
  `priceMultiplier` field from the merchant.
- **Haggling or reputation**: read it from the player (`me.charisma`,
  `me.reputation`) in the action, never from the press.
- **Bottomless stock**: skip removing the row when buying.
- **No buying back**: drop the bag side's drop zone and the Sell button.
- **A different currency**: rename `gold` to the world's field; for several
  coins (gp, sp, cp), convert to the smallest unit, subtract, convert back.

## 7. Variations

- **A full shop from a played world**: Establishment files, gp/sp/cp with
  change, a basket paid on Confirm, the merchant's till, the whole party at
  the counter, and the note that stops the GM charging twice: **Script Card
  Codex — A Shop on an Establishment**.
- **A stash or a chest** (no gold, just moving things): **Script Card Codex —
  Moving Items Between Bag and Stash**.
- **More than 8 items a side**: raise the tile count to 12 (3 rows), or add a
  category filter in the card's state and draw only matching rows.
- **Buy several at once**: put a `Stepper` bound to `/pick/count` in the
  details bar and send `count` with the press; check stock and gold for
  `count` in the action.
- **Equipped items can't be sold**: filter them out of the bag side in
  `run()`, or refuse them in the action.

## 8. Size

The demo shop is about **21.9 KB and 69 elements** of the 32 KB / 200 limits,
with 1.4 KB of starting state (limit 4 KB). Most of it is the 16 tiles: each
is 4 elements (frame, picture, qty, tap Button) plus its category icon
(0.5–0.9 KB as an inline SVG; an item with its own picture costs only its
URL). See **Script Card Codex — Size Budget**.
