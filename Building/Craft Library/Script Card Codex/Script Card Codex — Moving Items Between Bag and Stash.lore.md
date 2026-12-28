---
name: Script Card Codex — Moving Items Between Bag and Stash
description: "'\"How do I let players move items between their bag and a chest,
  a stash or a companion?\" The shop card without money - two item grids side by
  side, drag or tap to move one item across, and one move action that updates
  both files. Covers what changes from the shop, the move action, carry limits
  on both sides, and taking everything at once.'"
$craft:
  referenceId: 01a26737-ca0a-7254-a732-86dcb1f5235e
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Moving Items Between Bag and Stash

> **"How do I let players move items between their bag and a chest, a stash
> or a companion?"** Also asked as: *a storage chest*, *a bank*, *giving items
> to a party member*, *looting a body item by item*.

**The short answer.** It is **Script Card Codex — A Shop With Stock and Bag**
without the gold. Build that card, then:

1. Point the left grid at the other holder: a chest location, a stash file, a
   companion character, a defeated enemy.
2. Replace `trade` with a `move` action that only moves the item.
3. Drop the price line from the details bar and label the button **Move**,
   **Store** or **Take**.

## The move action

```js
move: {
  input: { side: { type: "string", enum: ["stash", "bag"] }, key: { type: "string" } },
  async run({ side, key }, { game, result }) {
    const me = await game.playerCharacter({ include: ["bag"] });
    const stash = await game.files("Location").get(result.stashName, { include: ["contents"] });
    const item = await game.files("Item").get(key);
    if (!me || !stash || !item) throw new Error("That isn't there any more.");
    let bag, contents;
    if (side === "stash") {           // stash → bag
      if (!(stash.contents || []).some((r) => r.item === item)) throw new Error("The " + stash.$name + " has no " + item.$name + ".");
      [contents, bag] = moveOne(stash.contents, me.bag, item, me.bagSize ?? 8, "Your bag is full.");
    } else {                          // bag → stash
      if (!(me.bag || []).some((r) => r.item === item)) throw new Error("You don't have " + item.$name + ".");
      [bag, contents] = moveOne(me.bag, stash.contents, item, stash.capacity ?? null, "The " + stash.$name + " is full.");
    }
    await me.update({ bag });
    await stash.update({ contents });
    return { ...result, bag: viewRows(bag), stash: viewRows(contents),
             note: "Moved " + item.$name + (side === "stash" ? " to your bag." : " into the " + stash.$name + "."),
             arrived: { side: side === "stash" ? "bag" : "stash", key } };
  },
},
```

`moveOne`, `viewRows` and the grids are exactly the shop's. Change the type
names (`"Location"`, `"Item"`) and field names (`contents`, `bag`) to the
world's own; `.craft/types/world.d.ts` lists them.

## Things to decide

- **Limits on both sides.** A bag has a size, a chest may too
  (`stash.capacity`), a companion may have a carry weight: check whichever the
  world tracks, in the action, and throw with the reason.
- **Take everything.** Add a **Take all** button whose action moves every row
  the bag has room for, then reports what didn't fit ("Took 4 items; no room
  for the Aether Gem").
- **Shared stashes.** A party chest is one file; two players moving at once is
  safe, because each action re-reads the files and a run that loses the race
  saves nothing.
- **Looting an enemy.** The left side is the enemy's file; when it's empty,
  the card can say so and offer no grid at all.
