// $craft {"referenceId":"01a1eb43-6a96-716b-8a56-cbca7bbdd04c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
// Loot: what the crew gains from a won fight, a boss's hoard, a treasure or a paid job.
// Beri go to the crew purse (the Resources of the Faction that owns the crew's ship), gear to its Stash,
// and a Devil Fruit, rarely, to its Devil Fruits. Each haul has a key and is paid once.
// SHARED:ROUTE:BEGIN — generated from opv-tests/shared-route.js by opv-tests/sync-shared.py; edit there, not here.
// The canon route's pace (the level a crew has when it arrives), by a word of the place's name. First match wins.
const ROUTE = [
  ["shells town", 1], ["shell town", 1], ["orange town", 3], ["syrup", 4], ["baratie", 5], ["arlong", 7], ["conomi", 7], ["cocoyasi", 7],
  ["loguetown", 8], ["reverse mountain", 9], ["twin capes", 9], ["whisky peak", 9], ["cactus island", 9], ["little garden", 10], ["drum", 11],
  ["alabasta", 12], ["alubarna", 12], ["nanohana", 12], ["rainbase", 12], ["jaya", 13], ["mock town", 13], ["skypiea", 14], ["angel island", 14],
  ["upper yard", 14], ["long ring", 15], ["water 7", 15], ["enies lobby", 16], ["thriller bark", 17], ["sabaody", 18], ["amazon lily", 19],
  ["impel down", 19], ["marineford", 19], ["fish-man island", 19], ["raijin island", 20], ["risky red island", 20], ["mystoria island", 20],
  ["punk hazard", 20], ["dressrosa", 20], ["zou", 20], ["whole cake", 20], ["wano", 20], ["egghead", 20], ["elbaf", 20],
];
const routeText = (place) => String(place || "").toLowerCase().replace(/dress[\s-]*rosa/g, "dressrosa").replace(/fish[\s-]*man/g, "fish-man");
const paceOf = (place) => { const s = routeText(place); const hit = ROUTE.find(([k]) => s.includes(k)); return hit ? hit[1] : null; };
// SHARED:ROUTE:END
// SHARED:MEMO:BEGIN (edit opv-tests/shared-memo.js, then sync-shared.py) The visible "Script Memory" file (4 Dec 2026): scripts' own marks (readMark/saveMark) and unfinished batches between run_again steps (readJob/saveJob). Saving null or "" removes the key. Card actions never write it.
const MEMO = "Script Memory";
const memoFile = async (game, make) => (await game.files(MEMO).get(MEMO)) || (make ? await game.files(MEMO).create({ name: MEMO, description: "Scripts' own bookkeeping. Leave it as it is.", marks: {}, jobs: {}, fight: {} }) : null);
// A read gives a copy: Craft's own values are frozen.
const memoRead = async (game, field, key) => { const m = await memoFile(game, false), v = m && m[field] && m[field][key]; return v == null ? null : JSON.parse(JSON.stringify(v)); };
async function memoSave(game, field, key, value) {
  const m = await memoFile(game, true), all = { ...((m && m[field]) || {}) };
  if (value == null || value === "") { if (!(key in all)) return; delete all[key]; } else all[key] = value;
  await m.update({ [field]: all });
}
const readMark = (game, key) => memoRead(game, "marks", key), saveMark = (game, key, value) => memoSave(game, "marks", key, value);
const readJob = (game, name) => memoRead(game, "jobs", name), saveJob = (game, name, job) => memoSave(game, "jobs", name, job);
// SHARED:MEMO:END
// SHARED:DEAD_FLUNKIES:BEGIN
// Out because they left the fight: not beaten, so no win, loot or takedown. Health at 0 or less on the token, or a word for beaten, dead or held, wins
// over a word for leaving ("knocked out while fleeing").
const WAS_BEATEN = /\b(down(?! (?:the|a|to|into|from)\b)|dead|died|dying|killed|slain|knocked|unconscious|out cold|collapsed|incapacitated|defeated|beaten|capt(?:ured|ives?)|arrest\w*|custody|prison\w*|tied|chain\w*|surrender\w*|yield\w*|g[ai]ves? (?:up|in))\b/i;
const WENT_AWAY = /\b(fle(?:d|es|eing)|escap\w+|^gone(?! limp)|leav(?:es|ing)|departed|overboard|turned tail|retreat\w*|withdr\w+|teleport\w*|vanish\w*|disappear\w*|driven off|(?:g[eo]ts?|r[au]n(?:s|ning)?|walk\w*|sw[au]m|slip\w*|sail\w*|fl(?:ew|ies|own)) (?:away|off|for it|into)|left(?= the| with| for| town| on| by| in a|$))\b/i;
const gotAway = (p) => WENT_AWAY.test(p.out || "") && !WAS_BEATEN.test(p.out) && !(parseInt(p.details?.hp ?? p.details?.HP) <= 0);
const CLEARED_FLUNKIES = "Cleared Flunkies";
const flunkyPlace = (scene) => scene.place?.file?.referenceId || scene.place?.name || JSON.stringify(scene.travel || null);
const flunkyFight = (tracker) => tracker?.fields.find(f => f.label === "Fight ID")?.text || "legacy";
async function fallenFlunkies(game, scene, tracker) {
  const saved = await readMark(game, CLEARED_FLUNKIES);
  return saved?.place === flunkyPlace(scene) && saved.fight === flunkyFight(tracker) ? saved.tokens.map(p => ({ ...p, of: { ...p.of, name: p.kindName } })) : [];
}
// SHARED:DEAD_FLUNKIES:END
// The treasure list (4 Dec 2026): read from the visible page Index - Items (build-index.py keeps it current). An item counts
// when it is common to rare, is worth at least MIN_ITEM_VALUE, has no "signature", "unique", "named-blade", "named-weapon"
// or "everyday" (a cheap everyday thing) tag, and its name is not someone's own ("'s") or one copy of a set ("(Left Hand)").
async function treasureList(game) {
  const page = await game.files("Lore").get("Index - Items"), out = [];
  for (const line of String((page && page.content) || "").split("\n")) {
    if (!line.startsWith("- item | ")) continue;
    const c = line.slice(2).split(" | "), name = c[1].replace(/ \[[^\]]*\]$/, ""), tags = c[3].split(" "), price = Number(c[c.length - 1]);
    const rarity = tags.find((t) => RARITY.includes(t));
    if (!rarity || !(price >= MIN_ITEM_VALUE) || tags.some((t) => ["signature", "unique", "named-blade", "named-weapon", "everyday"].includes(t)) || /['’]s\b|\(/.test(name)) continue;
    out.push([name, rarity, price]);
  }
  if (!out.length) throw new Error("The page Index - Items is missing or has no treasure. Restore it, then run Loot again.");
  return out;
}
// When a person's last copy of a piece leaves their inventory, it also leaves their equipped slots.
function unequipGone(person, inv, item) {
  const ids = [item && item.$id, item && item.$referenceId, item && item.referenceId].filter(Boolean);
  const slugs = [item && item.$slug, item && item.slug].filter(Boolean);
  const same = (a) => !!a && !!item && (a === item || [a.$id, a.referenceId].filter(Boolean).some((x) => ids.includes(x)) || [a.$slug, a.slug].filter(Boolean).some((x) => slugs.includes(x)));
  if (inv.some((r) => same(r.item) && (r.quantity || 0) > 0)) return {};
  const eq = { ...(person.equipped || {}) };
  let changed = false;
  for (const k of ["weapon", "offhand", "worn"]) if (eq[k] && same(eq[k])) { eq[k] = null; changed = true; }
  const acc = eq.accessories || [];
  if (acc.some(same)) { eq.accessories = acc.filter((a) => !same(a)); changed = true; }
  return changed ? { equipped: eq } : {};
}
// SHARED:AI_NAME:BEGIN (edit opv-tests/shared-ai.js, then sync-shared.py) asName: "clockwork-island#d1b6c5a7" or "clockwork-island" -> "Clockwork Island"; a name stays.
const asName = (x) => { const s = String(x || "").trim(), h = /#[0-9a-f]{6,}$/i.test(s); if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) return x; return h || /^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/.test(s) ? s.replace(/#[0-9a-f]+$/i, "").split("-").filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") : x; };
// SHARED:AI_NAME:END
// SHARED:AI_NEED:BEGIN (edit opv-tests/shared-ai.js) need: the file, or an error. The corrected call only when one person here fits: every word of the shorter name stands whole in the longer one (turn 6148eac0: "Sable" was answered with the player's own character; "Monkey D. Dragon" is not Luffy). An NPC file of that name comes first.
async function need(game, type, name, script, input, fallback) {
  const f = name ? await game.files(type).get(name) : null;
  if (f) return f;
  const slug = type.toLowerCase().replace(/ /g, "-"), words = (s) => String(s || "").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter((x) => x.length > 2);
  const fits = (n) => { const a = words(name), b = words(n), [s, l] = a.length < b.length ? [a, b] : [b, a]; return s.length > 0 && s.every((x) => l.includes(x)); };
  const here = ((await game.currentState.get()).people || []).filter((p) => p.file && p.file.fileTypeSlug === slug).map((p) => p.name);
  const npc = name && type === "Character" ? await game.files("NPC").get(name) : null;
  const near = npc ? [] : name ? here.filter(fits) : here, best = near.length === 1 ? near[0] : null;
  throw new Error("No " + type + " called " + (name || "(none given)") + "." + (npc ? " " + npc.$name + " has an NPC file and no Character sheet: " + script + " needs a Character sheet." + (fallback ? "" : " Leave " + npc.$name + " out.") : best ? " Run " + script + " again with " + input + ": " + best + "." : "") + (!npc && here.length > (best ? 1 : 0) ? " Here with a sheet: " + here.join(", ") + "." : "") + (fallback ? " " + fallback : npc || best ? "" : " Give " + input + " the exact name of a " + type + " sheet, or leave it out."));
}
// SHARED:AI_NEED:END
// SHARED:NO_SHIP:BEGIN (edit opv-tests/shared-ai.js, then sync-shared.py) noShipWords: the one refusal for a ship not found or not named (Sail through Sail Plan, Sail Plan, Ship Project, Shop, Loot).
// by: the script to run again, key its input (ship). asked: the name given. crew: the ships on record (Shop's crew_ship), named before new_ship.
// out: with none, run again with ship left out (Loot pays the character).
function noShipWords(by, asked, crew, out, key) {
  const again = " again with " + (key || "ship"), l = String(crew || "").split("|");
  return (asked ? "No Ship called " + asked + "." : crew ? "No ship is named." : "No ship is named and the crew has no Ship file on record.") + " " + (crew ? "Run " + by + again + ": " + (l[1] ? "the player's pick of " + l.join(" or ") : crew) + "." :
    out ? "Run " + by + again + " left out." : "Run Shop with new_ship: name, ship_type, port and crew true. Then run " + by + again + ": <its name>.");
}
// SHARED:NO_SHIP:END
const MAX_FOES = 12; // foes looted in one haul; more are named in tell_them
// A haul key over 80 characters is hashed, never cut (two hauls must not share a key).
const haulKey = (k) => { const s = String(k || "").trim(); return s.length <= 80 ? s : s.slice(0, 72) + "#" + ([...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0).toString(36); };
// Shop resolves the party's purse for all three economy scripts.
async function crewPurse(game, ship) {
  const payer = await scripts.shop({ resolve_purse: true, ...(ship ? { ship } : {}) });
  // A ship that is not found: Loot's own words (NO_SHIP), naming the crew's ship; Shop's other refusals as Shop says them.
  if (payer.refused) throw new Error(payer.no_ship != null ? noShipWords("Loot", ship, payer.no_ship, true) : payer.refused);
  if (!payer.faction_id) return null;
  const faction = await game.files("Faction").get(payer.faction_id);
  if (!faction) throw new Error("The crew purse is missing. Restore its faction and retry the haul.");
  return faction;
}
// The ledger: the newest 20 lines, plus older keyed lines (hauls, projects) up to 40 more, so a repeat check still finds them after many shop visits.
const trimLedger = (lines) => { const head = lines.slice(0, 20); const kept = lines.slice(20).filter((l) => l && l.key && l.key !== "shop").slice(0, 40); return head.concat(kept); };
// Writes the purse and a ledger line (newest first).
async function savePurse(game, scene, faction, changes, line) {
  const ledger = trimLedger([line, ...(faction.resource_ledger || [])]);
  await faction.update({ ...changes, resource_ledger: ledger });
}
const RARITY = ["common", "uncommon", "rare"];
// What a port of pace P sells or a treasure there holds: common to P 4, uncommon to P 8, rare from P 9.
const rarityCap = (P) => (P <= 4 ? 0 : P <= 8 ? 1 : 2);
const signature = (name) => /['’]s\b/.test(String(name || ""));
// One of a kind (a signature name, or a "unique" or "named-blade" keyword): never in a random haul.
const unique = (f) => !!f && (signature(f.$name) || (f.keywords || []).some((k) => k === "unique" || k === "named-blade"));
// No haul carries trinkets: an item worth less than this many Beri is never picked, from the treasure list or anyone's gear.
const MIN_ITEM_VALUE = 500;
// Gear a haul may take from a person's inventory or a Stash row: a plain piece of worth, never one of a kind.
const takeable = (r) => !!r && !!r.item && (r.quantity || 0) > 0 && (r.item.value || 0) >= MIN_ITEM_VALUE && RARITY.includes(r.item.rarity) && !unique(r.item) && !(r.item.keywords || []).includes("everyday");
const fmt = (n) => Math.round(n).toLocaleString("en-US");
// Beri per level of a defeated foe, and per pace for a hoard. Legends, civilians and crew carry nothing to take.
const PER_LEVEL = { grunt: 1000, soldier: 2000, officer: 5000, boss: 10000, "saga-boss": 25000 };
// A hoard per level of its owner (the larger of this roll and the owner's own Wealth is taken).
const HOARD = { civilian: 0, grunt: 2000, soldier: 6000, officer: 15000, boss: 40000, "saga-boss": 100000, legend: 150000 };
// Items a hoard holds by its owner's rank: [sure items, chance of one more].
const HOARD_ITEMS = { "saga-boss": [2, 0], legend: [2, 0], boss: [1, 0], officer: [0, 0.5] };
const MONSTER_RANK = { Harmless: "grunt", Minor: "grunt", Moderate: "soldier", Major: "officer", Legendary: "boss", Cosmic: "legend" };
const FRUIT_CHANCE = { boss: 1, "saga-boss": 5 }; // percent; a treasure is 5
const TREASURE = 20000;
// The Devil Fruit pool (canon only): canon fruits free on Day 1 (user dead before 1522, not handed on:
// Nagi Nagi, Toki Toki). A dead user's fruit joins it (source freed), unless canon hands it on (FRUIT_HEIRS).
// Fruits canon characters eat after Day 1 are placed with a keeper instead (the world Secret below, rows DF-1 on);
// when the pool is empty a rolled fruit becomes a rumour of a placed one. The Secret remembers finds, eaters and freed Kits.
const FRUITS = [
  ["Nagi Nagi no Mi (Calm-Calm Fruit)", "paramecia"],
  ["Toki Toki no Mi (Time-Time Fruit)", "paramecia"],
];
const FRUIT_HEIRS = { "Mera Mera no Mi (Flame-Flame Fruit)": "Sabo", "Gura Gura no Mi (Tremor-Tremor Fruit)": "Teach", "Suke Suke no Mi (Clear-Clear Fruit)": "Shiryu" };
const FRUIT_REGISTER = "Devil Fruit discoveries";
const folded = (s) => String(s || "").trim().toLowerCase();
const oldFruitName = (key) => "Unknown Devil Fruit (" + key + ")";
const isFruit = (entry, row) => entry.id ? entry.id === row.id : folded(entry.name) === folded(row.name);
const holdsFruit = (owner, row) => (owner.resource_devil_fruits || []).some((entry) => isFruit(entry, row));
const holderField = (owner) => owner.$fileTypeSlug === "faction" ? "faction" : "character";
const SEA_CURSED_ID = "01a1a1b7-243a-74ac-b9dd-5e5cce0ad565";
const isSeaCursed = (f) => { const x = f && f.flaw; return !!x && (typeof x === "string" ? x === SEA_CURSED_ID || folded(x) === "sea-cursed" : x.referenceId === SEA_CURSED_ID || x.$referenceId === SEA_CURSED_ID || folded(x.slug || x.$slug) === "sea-cursed"); };
const isFruitKit = (k) => !!k && (k.source_type === "devil-fruit" || (k.keywords || []).includes("devil-fruit") || /-no-mi/.test(String(k.$slug || k.slug || "")));
const sameKitRow = (r, k) => !!(r && k && ((r.kit && (r.kit.referenceId || r.kit.$referenceId) === k.$referenceId) || folded(r.kit_name) === folded(k.$name)));
const sceneDay = (sc) => { const m = /\bday\s+(\d+)/i.exec(String((sc && sc.time) || "")); return m ? Number(m[1]) : null; };
const refMatch = (ref, c) => !!(ref && ((ref.referenceId && ref.referenceId === c.$referenceId) || (ref.name && folded(ref.name) === folded(c.$name))));

async function resolveFruitKit(game, pool, rawKey) {
  const raw = String(rawKey || "").trim();
  if (!raw) return { kit: null, ambiguous: false };
  let kit = await game.files("Kit").get(raw);
  if (!kit && /#[0-9a-f]{6,}$/i.test(raw)) kit = await game.files("Kit").get(raw.replace(/#[0-9a-f]+$/i, ""));
  if (kit) return { kit, ambiguous: false };
  const key = folded(raw), names = [...new Set([...pool.finds.map((r) => r.kit_name), ...FRUITS.map(([n]) => n), ...pool.freed.map((r) => r.name)].filter(Boolean))];
  const hit = names.filter((n) => { const fn = folded(n); return fn === key || fn.startsWith(key + " (") || fn.startsWith(key + ","); });
  return hit.length > 1 ? { kit: null, ambiguous: true } : { kit: hit.length === 1 ? await game.files("Kit").get(hit[0]) : null, ambiguous: false };
}

async function holderReachable(game, scene, eater, holder, i) {
  if (holder.$referenceId === eater.$referenceId) return true;
  const ts = (scene && scene.trackers) || [];
  const splits = ts.filter((t) => t.name === "Split Party").flatMap((t) => t.fields || []).flatMap((f) => f.entries || [])
    .filter((e) => !(e.fields || []).some((f) => f.label === "Whereabouts & Task" && /^with the party/i.test(f.text || "")));
  const splitOf = (c) => splits.find((e) => refMatch(e.ref, c));
  const splitPlace = (e) => folded((((e && e.fields) || []).find((f) => f.label === "Whereabouts & Task")?.text || "").split("·")[0]);
  const eSplit = splitOf(eater), partyT = ts.find((t) => t.name === "Party");
  const pEntries = (lbl) => ((partyT && partyT.fields) || []).filter((f) => f.label === lbl).flatMap((f) => f.entries || []);
  const inParty = (c) => pEntries("Members").some((e) => refMatch(e.ref, c));
  const inScene = (c, ally) => ((scene && scene.people) || []).some((p) => p && (!ally || p.isPlayer || p.side === "ally") && ((p.file && p.file.referenceId === c.$referenceId) || folded(p.name) === folded(c.$name)));
  if (holder.$fileTypeSlug === "faction") {
    if (eSplit) return false;
    const crew = await crewPurse(game, i.ship);
    return (crew && crew.$referenceId === holder.$referenceId) || pEntries("Player faction").some((e) => refMatch(e.ref, holder));
  }
  const hSplit = splitOf(holder);
  if (eSplit || hSplit) return !!(eSplit && hSplit && splitPlace(eSplit) && splitPlace(eSplit) === splitPlace(hSplit));
  const pc = await game.playerCharacter();
  const here = (c, ally) => inParty(c) || (pc && pc.$referenceId === c.$referenceId) || inScene(c, ally);
  return here(holder, true) && here(eater, false);
}

function nextFruitId(finds, reserved = new Set()) {
  let number = finds.length + 1;
  let id;
  do {
    id = "DF-" + number++;
  } while (reserved.has(folded(id)) || reserved.has(folded(oldFruitName(id))) ||
    finds.some((r) => r.id === id || folded(r.name) === folded(id) || folded(r.name) === folded(oldFruitName(id))));
  return id;
}

async function readPool(game, scene, owner) {
  const file = await game.files("Secret").get(FRUIT_REGISTER);
  if (file && !file.fruit_finds && !file.freed_fruits) throw new Error("A different Secret already uses the name " + FRUIT_REGISTER + ". Rename it before running Loot.");
  const finds = (file && file.fruit_finds || []).map((r) => ({ ...r }));
  const freed = [...(file && file.freed_fruits || [])];
  // Old personal hauls left only a wealth ledger entry. Bind only verified holders.
  if (owner) for (const row of finds) {
    if (!row.faction && !row.character && confirmsOldHolder(owner, row)) row[holderField(owner)] = owner;
  }
  return { file, finds, freed };
}

async function savePool(game, pool) {
  const data = { fruit_finds: pool.finds, freed_fruits: pool.freed };
  if (pool.file) await pool.file.update(data);
  else await game.files("Secret").create({ name: FRUIT_REGISTER, status: "hidden", ...data });
}

async function pickFruit(game, pool, type) {
  const reserved = pool.finds.filter((r) => r.state !== "released");
  const names = new Set(reserved.map((r) => r.kit_name));
  const ids = new Set(reserved.filter((r) => r.kit).map((r) => r.kit.referenceId || r.kit.$referenceId));
  const available = new Map([...FRUITS, ...pool.freed.map((r) => [r.name, r.type])]);
  for (const name of names) available.delete(name);
  while (available.size) {
    const all = [...available];
    const matching = all.filter(([, t]) => t === type);
    const choices = matching.length ? matching : all;
    const [name, fruitType] = choices[Math.floor(Math.random() * choices.length)];
    const kit = await game.files("Kit").get(name);
    if (!kit) throw new Error("A Devil Fruit Kit in the pool is missing. Restore " + name + " and retry the haul.");
    if (!ids.has(kit.$referenceId)) return { kit, type: fruitType };
    // A Kit renamed since discovery, or assigned by a GM ruling, keeps its identity.
    available.delete(name);
  }
  return null;
}

function confirmsOldHolder(owner, row) {
  return holdsFruit(owner, row) || (owner.wealth && owner.wealth.ledger || []).some((l) =>
    folded(oldFruitName(l.key)) === folded(row.name) && /unknown Devil Fruit/i.test(l.entry || ""));
}

// New finds carry the original holder's reference even if the party changes ships.
async function fruitHolder(game, i, eater, row) {
  if (row.faction || row.character) {
    const holder = row.faction ? await game.files("Faction").get(row.faction) : await game.files("Character").get(row.character);
    if (!holder) throw new Error("The recorded holder of " + row.id + " is missing. Restore that holder before eating it.");
    return holder;
  }
  if (i.owner) {
    const faction = await game.files("Faction").get(i.owner);
    if (faction && confirmsOldHolder(faction, row)) return faction;
    const person = await game.files("Character").get(i.owner);
    if (person && confirmsOldHolder(person, row)) return person;
    throw new Error("The original holdings or personal haul ledger must verify " + i.owner + ". Restore the old inventory entry on its actual holder before eating the fruit.");
  }
  if (confirmsOldHolder(eater, row)) return eater;
  const pc = await game.playerCharacter();
  if (pc && confirmsOldHolder(pc, row)) return pc;
  const faction = await crewPurse(game, i.ship);
  if (faction && confirmsOldHolder(faction, row)) return faction;
  throw new Error("The old fruit has no recorded holder. Give owner as its original faction or the character paid for that haul.");
}

let treasure = null;
async function pickItem(game, cap) {
  treasure = treasure || (await treasureList(game));
  const ok = treasure.filter((p) => RARITY.indexOf(p[1]) <= cap);
  return ok[Math.floor(Math.random() * ok.length)];
}

// eat: the eater learns the fruit's power. Its Kit becomes one of their Sources (with its Weakness); the fruit leaves Resources.
async function eatFruit(game, scene, i) {
  if (!i.who) throw new Error("eat needs who: the person who eats the fruit.");
  const pool = await readPool(game, scene);
  // Wrapped names work for old saves. The original haul key fits even when
  // the old generated display name exceeds the 80-character script input.
  const key = folded(i.key);
  const rows = pool.finds.filter((r) => folded(r.id) === key || folded(r.name) === key || folded(r.name) === folded(oldFruitName(i.key)));
  if (!rows.length) {
    const { kit: mk, ambiguous } = await resolveFruitKit(game, pool, i.key), w = JSON.stringify(i.who);
    if (ambiguous) throw new Error("No saved identity for " + i.key + ": matches more than one Devil Fruit Kit. Find the exact Kit name with find(), then run Loot with source: grant, key: <Kit name>, who: " + w + ".");
    if (mk && isFruitKit(mk)) throw new Error("No saved identity for " + i.key + ". Grant it first if approved: run Loot with source: grant, key: " + JSON.stringify(mk.$name) + ", who: " + w + ", then eat its DF ID.");
    throw new Error("No saved identity for " + i.key + ". Use its DF ID (DF-1), or for a GM-approved or story-found fruit run Loot with source: grant, key: <Kit name or \"random\">, who: " + w + " first.");
  }
  if (rows.length !== 1) throw new Error("More than one old fruit matches that key. Use its exact saved fruit ID.");
  const row = rows[0];
  if (row.state !== "open") throw new Error(row.id + " was already eaten. Tell the player the fruit is gone, then play the scene. Nothing was changed.");
  const eater = (await game.files("Character").get(i.who, { include: ["sources"] })) || (await game.files("Character").get(asName(i.who), { include: ["sources"] }));
  if (!eater) throw new Error("No Character called " + i.who + ".");
  if ((eater.sources || []).some(isFruitKit)) throw new Error(eater.$name + " already has a Devil Fruit. A second fruit kills the eater: narrate that, then play the scene. Nothing was changed.");
  const holder = await fruitHolder(game, i, eater, row);
  if (!confirmsOldHolder(holder, row)) throw new Error(row.id + " is missing from " + holder.$name + "'s Devil Fruits. Restore its inventory entry on the actual holder before eating it.");
  if (!(await holderReachable(game, scene, eater, holder, i))) {
    throw new Error(row.id + " is held by " + holder.$name + ", not " + eater.$name + " or the crew. Nothing was changed. If taken from " + holder.$name + " in play, run Loot with source: take, key: " + JSON.stringify(row.id) + " first. For a different unclaimed fruit, run Loot with source: grant, key: \"random\", who: " + JSON.stringify(eater.$name) + ".");
  }
  const kit = row.kit || row.kit_name ? await game.files("Kit").get(row.kit || row.kit_name) : null;
  if (!kit) throw new Error("No Kit resolves for " + row.id + ". The GM must restore or rule on its identity and set the saved Kit before anyone eats it.");
  row.state = "eaten"; row.eater = eater; row[holderField(holder)] = holder; row.kit = kit; row.kit_name = kit.$name;
  const eaterUp = { sources: [...(eater.sources || []), kit] };
  if ((eater.flaws || []).some(isSeaCursed)) eaterUp.flaws = eater.flaws.filter((f) => !isSeaCursed(f));
  const sameHolder = holder.$referenceId === eater.$referenceId;
  if (sameHolder && holdsFruit(eater, row)) eaterUp.resource_devil_fruits = eater.resource_devil_fruits.filter((f) => !isFruit(f, row));
  await eater.update(eaterUp);
  if (!sameHolder && holdsFruit(holder, row)) await holder.update({ resource_devil_fruits: holder.resource_devil_fruits.filter((f) => !isFruit(f, row)) });
  await savePool(game, pool);
  const after = await game.files("Character").get(eater.$id), rem = after?.points?.skill?.remaining;
  const spNote = typeof rem === "number" && rem < 0 ? " " + eater.$name + " is now " + -rem + " Skill Points over budget (their Devil Fruit's Sea-Cursed Flaw gives 0 SP): run Spend Points with character: " + JSON.stringify(eater.$name) + " to rebalance." : "";
  return { key: i.key, eaten_by: eater.$name, fruit: kit.$name, fruit_type: kit.fruit_type, tell_them: eater.$name + " eats it: the " + kit.$name + " (" + kit.fruit_type + "). " + String(kit.description || "").replace(/^.*?-type\. /, "") + " From now on " + eater.$name + " cannot swim. Build its Techniques with Design a Technique." + spNote };
}
// grant: GM grants an approved starting or story-found Devil Fruit to who (by Kit name or "random", never by placed DF ID).
async function grantFruit(game, scene, i) {
  const rawWho = String(i.who || "").trim();
  let to = rawWho ? await game.files("Character").get(rawWho, { include: ["sources"] }) : null;
  if (!to) {
    const base = rawWho ? await need(game, "Character", asName(rawWho), "Loot", "who") : await game.playerCharacter();
    to = base && ((await game.files("Character").get(base.$id, { include: ["sources"] })) || base);
  }
  if (!to) throw new Error("grant needs who: the Character receiving the Devil Fruit.");
  if ((to.sources || []).some(isFruitKit)) throw new Error(to.$name + " already has a Devil Fruit. A second fruit kills the eater. Nothing was changed.");
  const pool = await readPool(game, scene), day = sceneDay(scene), where = String(i.place || (scene && scene.place && scene.place.name) || "").slice(0, 80);
  const rawKey = String(i.key || "").trim(), key = folded(rawKey), w = JSON.stringify(to.$name);
  const eatNext = (id) => " To eat it, run Loot with source: eat, key: " + JSON.stringify(id) + ", who: " + w + ".";
  const makeEntry = (id, name, type) => ({ id, name, fruit_type: String(type || "paramecia").toLowerCase(), found_day: day, found_at: where });
  const mint = async (kit, type, reveal) => {
    const id = nextFruitId(pool.finds), name = oldFruitName(id), entry = makeEntry(id, name, type);
    pool.finds.push({ id, name, state: "open", kit, kit_name: kit.$name, character: to });
    await to.update({ resource_devil_fruits: [...(to.resource_devil_fruits || []), entry] });
    await savePool(game, pool);
    return { key: id, granted_to: to.$name, ...(reveal ? { fruit: kit.$name } : {}), devil_fruit: entry,
      tell_them: (reveal ? to.$name + " is granted the " + kit.$name + " (" + id + ")." : to.$name + " now holds a strange swirled fruit (" + id + "). Its power stays unknown until eaten.") + eatNext(id) };
  };
  if (key === "random") {
    const t = Math.ceil(Math.random() * 20), secret = await pickFruit(game, pool, t <= 14 ? "paramecia" : t <= 19 ? "zoan" : "logia");
    if (secret) return mint(secret.kit, secret.type, false);
    const open = pool.finds.filter((r) => r.state === "open" && (r.faction || r.character) && ((r.faction || r.character).referenceId || (r.faction || r.character).$referenceId) !== to.$referenceId);
    const c = open[Math.floor(Math.random() * open.length)], k = c && (c.faction ? await game.files("Faction").get(c.faction) : await game.files("Character").get(c.character));
    return { key: "random", granted_to: to.$name, devil_fruit: null, tell_them: "The Devil Fruit pool is exhausted: no unclaimed fruit is left to grant." + (k ? " Clue: " + k.$name + " keeps a Devil Fruit, " + c.name + "." : "") };
  }
  const byId = pool.finds.filter((r) => folded(r.id) === key || folded(r.name) === key || folded(r.name) === folded(oldFruitName(rawKey)));
  if (byId.length) {
    const r = byId[0];
    if (r.state !== "open") throw new Error(r.id + " was already " + (r.state === "eaten" ? "eaten" : "released") + ". Nothing was changed.");
    if (holdsFruit(to, r)) return { key: r.id, granted_to: to.$name, devil_fruit: (to.resource_devil_fruits || []).find((f) => isFruit(f, r)), tell_them: to.$name + " already holds " + r.id + "." + eatNext(r.id) };
    throw new Error(r.id + " is already placed with a keeper. Nothing was changed. Use source: take, key: " + JSON.stringify(r.id) + " if taken in play, or grant with a Kit name or \"random\".");
  }
  const { kit, ambiguous } = await resolveFruitKit(game, pool, rawKey);
  if (ambiguous) throw new Error(i.key + " matches more than one Devil Fruit Kit. Find its exact name with find(), then run Loot with source: grant, key: <Kit name>, who: " + w + ".");
  if (!kit) throw new Error("No Devil Fruit Kit called " + i.key + ". Find its exact name with find(), then run Loot with source: grant, key: <Kit name or \"random\">, who: " + w + ".");
  if (!isFruitKit(kit)) throw new Error(kit.$name + " is not a Devil Fruit Kit. Nothing was changed.");
  const ex = pool.finds.find((r) => r.state !== "released" && sameKitRow(r, kit));
  if (!ex) return mint(kit, kit.fruit_type, true);
  if (ex.state !== "open") throw new Error(kit.$name + " (" + ex.id + ") was already eaten. Nothing was changed.");
  const from = ex.faction ? await game.files("Faction").get(ex.faction) : ex.character ? await game.files("Character").get(ex.character) : null;
  ex.kit = kit; ex.kit_name = kit.$name;
  const same = from && from.$referenceId === to.$referenceId;
  const old = from ? (from.resource_devil_fruits || []).find((f) => isFruit(f, ex)) : null;
  if (!same && from && old) await from.update({ resource_devil_fruits: from.resource_devil_fruits.filter((f) => !isFruit(f, ex)) });
  const entry = makeEntry(ex.id, (old && old.name) || ex.name || oldFruitName(ex.id), (old && old.fruit_type) || kit.fruit_type);
  if (!holdsFruit(to, ex)) await to.update({ resource_devil_fruits: [...(to.resource_devil_fruits || []), entry] });
  if (!same) { delete ex.faction; delete ex.character; ex.character = to; }
  await savePool(game, pool);
  return { key: ex.id, granted_to: to.$name, fruit: kit.$name, devil_fruit: entry,
    tell_them: to.$name + (same ? " already holds the " : " is granted the ") + kit.$name + " (" + ex.id + ")." + eatNext(ex.id) };
}
// take: the crew steals or is given a fruit without eating it. Its entry moves from the keeper's
// Devil Fruits to the crew purse (or, with no crew ship, to who); the register follows it, so a canon eater no longer gets it.
async function takeFruit(game, scene, i) {
  const pool = await readPool(game, scene);
  const row = pool.finds.find((r) => folded(r.id) === folded(i.key) || folded(r.name) === folded(i.key));
  if (!row) throw new Error("No Devil Fruit " + i.key + ". Use the fruit ID in brackets on the keeper's Devil Fruits (DF-1).");
  if (row.state !== "open") throw new Error(row.id + " was already eaten. Tell the player the fruit is gone, then play the scene. Nothing was changed.");
  const faction = await crewPurse(game, i.ship);
  const pc = faction || i.who ? null : await game.playerCharacter();
  const to = faction || await game.files("Character").get(i.who || (pc && pc.$name));
  if (!to) throw new Error("No crew ship and no player's character. Run Loot again with who: <who takes it>.");
  const from = await fruitHolder(game, i, to, row);
  if (from.$referenceId === to.$referenceId) throw new Error(to.$name + " already holds " + row.id + ".");
  const entry = (from.resource_devil_fruits || []).find((f) => isFruit(f, row));
  if (!entry) throw new Error(row.id + " is missing from " + from.$name + "'s Devil Fruits. Restore its entry on the actual holder first.");
  await from.update({ resource_devil_fruits: from.resource_devil_fruits.filter((f) => !isFruit(f, row)) });
  await to.update({ resource_devil_fruits: [...(to.resource_devil_fruits || []), { ...entry, id: row.id }] });
  delete row.faction; delete row.character;
  row[holderField(to)] = to;
  await savePool(game, pool);
  return { key: row.id, taken_from: from.$name, taken_by: to.$name, tell_them: to.$name + " now holds " + (entry.name || row.id) + ", taken from " + from.$name + ". Its power stays unknown until someone eats it: Loot with source eat, key " + row.id + "." };
}
// freed: a Devil Fruit user died. Their fruit returns to the pool, unless canon hands it on.
async function freeFruit(game, scene, i) {
  if (!i.owner) throw new Error("freed needs owner: the Devil Fruit user who died.");
  const c = await game.files("Character").get(i.owner, { include: ["sources"] });
  if (!c) throw new Error("No Character called " + i.owner + ".");
  const kits = (c.sources || []).filter((k) => k && /devil-fruit/.test(String(k.source_type || "")));
  if (!kits.length) return { owner: c.$name, freed: [], tell_them: c.$name + " had no Devil Fruit." };
  const pool = await readPool(game, scene);
  const out = [], heirs = [];
  for (const k of kits) {
    if (FRUIT_HEIRS[k.$name]) { heirs.push("the " + k.$name + " goes on to " + FRUIT_HEIRS[k.$name] + ", as in canon"); continue; }
    const type = String(k.fruit_type || "").toLowerCase();
    if (!pool.freed.some((r) => r.name === k.$name)) pool.freed.push({ name: k.$name, type });
    for (const row of pool.finds) {
      const sameKit = row.kit ? (row.kit.referenceId || row.kit.$referenceId) === k.$referenceId : row.kit_name === k.$name;
      if (row.state === "eaten" && sameKit && (!row.eater || row.eater.referenceId === c.$referenceId)) row.state = "released";
    }
    out.push(k.$name);
  }
  if (out.length) await savePool(game, pool);
  return { owner: c.$name, freed: out, tell_them: (out.length ? "The " + out.join(" and the ") + " returns to the world: some day it grows again in a fruit somewhere. " : "") + (heirs.length ? heirs.join("; ").replace(/^t/, "T") + "." : "") };
}

// SHARED:CARDKIT:BEGIN
// The card kit (v2: the plank did not fit). Edit here, then sync-shared.py.
// Each card is a document on dark wood: a fixed-size picture (drawn as SVG in layout-art/cards, uploaded as PNG) with ink words
// on it. A script carries CARDKIT plus its own document block (CARDPOSTER, CARDCHART), CARDSTAMP when its card stamps and
// CARDNOTE when it writes label rows. Listed classes only. Every card reads complete with no motion: only the stamp moves, once.
const KA = "https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/";
const kT = (t, c, x) => ({ type: "Text", props: { text: t, color: c, className: x } });
const kS = (p, k) => ({ type: "Stack", props: { gap: "sm", ...p }, children: k || [] });
// The card: dark wood with a gold edge, the document, then the card's own parts.
const kCard = (doc, k) => kS({ bgColor: "rgba(31,21,13,0.92)", className: "rounded-2xl border border-amber-400/50 p-3" }, [doc].concat(k));
// The card's own words under its document, in gold and parchment (never a stock coloured box): a gold heading, its text.
const kNote = (t, x) => kS({ gap: "none" }, [kT(t, "#fcd34d", "font-serif font-bold"), x ? kT(x, "#d9c9a3", "text-sm") : null]);
// SHARED:CARDKIT:END
// SHARED:CARDHAUL:BEGIN
// The plunder tally (haul.png, 288 x 160, an open chest inked at its foot): e at the head, what was taken t, the sum b
// large in red ink, a line c under it.
const kHaul = (e, t, b, c) => kS({ gap: "none", bgImage: KA + "c2be266e-f618-4341-ad0d-d2d19894e801", className: "relative self-center w-72 h-40 shrink-0 px-6 pt-5" }, [
  kT(e, "#5a3a1a", "text-xs tracking-widest uppercase"),
  kT(t, "#2b1a0e", "max-w-48 truncate text-lg font-serif font-bold italic"),
  kT(b, "#7a2e0e", "max-w-44 truncate text-2xl font-serif font-bold"),
  c ? kT(c, "#3a2414", "max-w-40 line-clamp-2 text-xs italic") : null]);
// SHARED:CARDHAUL:END
// Fight clears scene instances here so the same records remain available to Loot.
async function clearFlunkies(game, scene) {
  const tracker = scene.trackers.find(t => t.name === "Valor combat");
  const order = tracker?.fields.find(f => f.kind === "order");
  if (!order) return {};
  const { people } = scene;
  const place = flunkyPlace(scene), fight = flunkyFight(tracker);
  const saved = await readMark(game, CLEARED_FLUNKIES);
  const former = saved?.place === place && saved.fight === fight ? saved.tokens : [];
  const rank = new Map(people.map(p => [p.name, p]));
  const base = (name) => name.toLowerCase().replace(/ \d+$/, "");
  const kind = (person) => person?.of?.referenceId || person?.of?.name;
  const groupedWith = (p, q) => q && !p.file && p.side === q.side && kind(p) === kind(q) && base(p.name) === base(q.name);
  const inOrder = (p) => order.entries.some(e => e.name === p.name || groupedWith(p, rank.get(e.name)) || (!rank.has(e.name) && base(p.name) === e.name.toLowerCase()));
  const isStanding = p => !p.out && Number(/^\s*(-?\d+)/.exec(p.details?.hp ?? p.details?.HP)?.[1] ?? 1) > 0;
  const down = people.filter(p => p.out && !p.isPlayer && !p.file && p.of?.fileTypeSlug === "monster" && kind(p) && inOrder(p));
  const rows = tracker.fields.find(f => f.label === "Fighters");
  const count = tracker.fields.find(f => f.label === "Flunkies standing");
  const groups = (rows?.entries || []).filter(e => e.ref && !e.fields.some(f => f.label === "Support")).map(e => e.ref.name);
  const standing = count && groups.length ? people.filter(p => isStanding(p) && groups.some(n =>
    n === p.name || groupedWith(p, rank.get(n)) || base(p.name) === n.toLowerCase())).length : count?.value;
  const refs = new Map(down.map(p => [kind(p), p.of]));
  const kinds = new Map();
  const sheets = refs.size ? await game.files("Monster").getMany([...refs.values()]) : [];
  [...refs.keys()].forEach((id, i) => {
    const sheet = sheets[i];
    if (sheet?.npc_type === "flunky") kinds.set(id, sheet.$name);
  });
  const cleared = down.filter(p => !p.details?.leader && kinds.has(kind(p)));
  const gone = new Set(cleared.map(p => p.name));
  const changed = new Map();
  const used = new Set(order.entries.map(e => e.name));
  for (const e of order.entries) {
    const person = rank.get(e.name);
    if (person && !gone.has(person.name)) continue;
    // The tracker can name the whole group while its tokens have numbered names.
    const member = person || cleared.concat(former).find(p => p.name === e.name || base(p.name) === e.name.toLowerCase());
    if (!member) continue;
    const next = people.find(p => !used.has(p.name) && isStanding(p) && groupedWith(p, member));
    if (next) { changed.set(e.name, next.name); used.add(next.name); }
    // Keep an empty current row's place in initiative until Fight advances past it.
    else if (e.name !== order.current) changed.set(e.name, null);
  }
  if (!cleared.length && !changed.size && count?.value === standing) return { lookups: 1 + refs.size };
  const name = (n) => changed.has(n) ? changed.get(n) : n;
  const { name: _name, ...rest } = tracker;
  const fields = tracker.fields.map(f => {
    if (f === order) return { ...f, current: name(f.current), entries: f.entries.flatMap(e => name(e.name) ? [{ ...e, name: name(e.name) }] : []) };
    if (f === count) return { ...f, value: standing };
    if (f.label !== "Fighters") return f;
    return { ...f, entries: f.entries.flatMap(e => !e.ref ? [e] : name(e.ref.name) ? [{ ...e, ref: { name: name(e.ref.name) } }] : []) };
  });
  if (cleared.length) {
    const tokens = cleared.filter(p => !gotAway(p)).map(({ name, side, of, out, details }) => ({ name, side, of, out, details, kindName: kinds.get(of.referenceId || of.name) }));
    await saveMark(game, CLEARED_FLUNKIES, { place, fight, tokens: [...former, ...tokens] });
  }
  await game.currentState.update({ leave: [...gone], trackers: { "Valor combat": { ...rest, fields } } });
  return { changed: true, updates: 1, lookups: 1 + refs.size + Number(cleared.length > 0), archived: cleared.length > 0 };
}

export default defineScript({
  description:
    "Pays out one haul to the crew purse: a won fight (foes), hoard (owner), treasure or job (beri), once per key. May add gear to the Stash and rarely a Devil Fruit. grant: GM grants a Devil Fruit (Kit name or \"random\") to who. eat: who eats a fruit held by them or the crew. take: crew takes a fruit uneaten. freed: a fruit user died; their fruit returns to the world.",
  beforeNarrationTrigger:
    "A hoard, treasure or pay comes in, or a Devil Fruit is granted, eaten, taken or freed by its user's death.",
  visibility: "player",
  input: {
    source: { type: "string", enum: ["fight", "hoard", "treasure", "job", "eat", "take", "grant", "freed", "combat_cleanup"], description: "Hauls: fight, hoard, treasure, job. Fruit: grant (GM approves), eat (who eats), take (stolen), freed (owner died)." },
    key: { type: "string", description: "Haul: unique short name. Eat/take: DF ID (DF-1). Grant: Kit name, slug, or \"random\"." },
    foes: { type: "array", optional: true, items: { type: "string" }, description: "fight: the defeated foes by Character or Monster name." },
    owner: { type: "string", optional: true, description: "hoard: whose hoard. freed: the user who died. eat: original holder if an old save needs it." },
    beri: { type: "integer", optional: true, minimum: 1, description: "job: the Beri paid, as agreed in play." },
    place: { type: "string", optional: true, description: "The island or port it happens on, by name (Angel Island), not a street or building. Leave out to use the current place." },
    ship: { type: "string", optional: true, description: "The crew's Ship file: the haul goes to its owner's purse. Leave out for the ship the crew sails." },
    who: { type: "string", optional: true, description: "eat/grant: who eats or receives the fruit. Else only with no crew ship: who is paid or takes it." },
  },
  async run(i, { game }) {
    treasure = null; // read once per run
    const scene = await game.currentState.get();
    if (i.source === "combat_cleanup") {
      if (i.key !== "f5x") throw new Error("Run Fight to resolve combat.");
      return clearFlunkies(game, scene);
    }
    if (i.source === "freed") return freeFruit(game, scene, i);
    if (i.source === "grant") return grantFruit(game, scene, i);
    if (i.source === "eat") return eatFruit(game, scene, i);
    if (i.source === "take") return takeFruit(game, scene, i);
    i = { ...i, key: haulKey(i.key), place: asName(i.place) };
    const combat = scene.trackers.find(t => t.name === "Valor combat");
    const combatKey = combat && flunkyFight(combat) !== "legacy" ? haulKey("Loot from " + flunkyFight(combat)) : null;
    const fightHaul = i.source === "fight" && combat && (combatKey ? i.key === combatKey : /^Loot from \d+$/.test(i.key));
    if (i.source === "fight") {
      const paid = await readMark(game, "Fight loot paid");
      const name = n => String(n).toLowerCase().replace(/ \d+$/, "");
      if (paid?.place === flunkyPlace(scene) && (!combatKey || paid.key === combatKey) && (!i.foes?.length || i.foes.some(n => paid.foes.includes(name(n)))))
        throw new Error("This fight's loot was already paid out. Play on from the victory card.");
    }
    const faction = await crewPurse(game, i.ship);
    // Shipless: the haul goes to one character's own wealth and inventory.
    let person = null;
    if (!faction) {
      const pc = i.who ? null : await game.playerCharacter();
      person = await game.files("Character").get(i.who || (pc && pc.$name), { include: ["inventory"] });
      if (!person) { if (i.who) await need(game, "Character", i.who, "Loot", "who"); throw new Error("No crew ship and no player's character. Run Loot again with who: <who is paid>."); }
    }
    const ledgerNow = person ? ((person.wealth || {}).ledger || []) : faction.resource_ledger || [];
    if (ledgerNow.some((l) => String(l.key || "").trim().toLowerCase() === String(i.key).trim().toLowerCase())) throw new Error("The haul " + i.key + " was already paid out: nothing was paid again. Tell the player it is already shared out, then play the scene.");
    const day = (() => { const m = /\bday\s+(\d+)/i.exec(String((scene && scene.time) || "")); return m ? Number(m[1]) : null; })();
    const notes = [];
    let leftOver = "";
    // Pace: the place; for a ship or other place off the route, the island the crew is at
    // (the voyage it is on, or the haul's "Island - ..." key); last, the player's level. The canon clock is a world
    // calendar, not the crew's place.
    // The ship's berth or destination, as the On Ship tracker's Course & Destination says ("Docked at Drum Island").
    const shipT = ((scene && scene.trackers) || []).find((t) => t.name === "On Ship");
    const courseF = shipT && shipT.fields.find((f) => f.kind === "text" && f.label === "Course & Destination");
    const course = courseF ? courseF.text : "";
    const travel = scene && scene.travel;
    const paceFrom = [i.place, scene && scene.place && scene.place.name, travel && travel.from, travel && travel.to, course,
      String(i.key).split(" - ")[0]];
    let P = null;
    for (const where of paceFrom) { P = paceOf(where); if (P != null) { if (where !== paceFrom[0] && where !== paceFrom[1]) notes.push("pace " + P + " from " + where); break; } }
    // A place the route does not know (a street, a building, an off-route island) falls back on the scene's island, then the level.
    if (P == null) { const pc = await game.playerCharacter(); P = (pc && pc.level) || 10; notes.push("place off the route: pace " + P + " from the player's level"); }
    const cap = rarityCap(P);

    let base = 0, fruitChance = 0, items = [], took = [], floor = 0, hoardOwner = null;
    if (i.source === "job") {
      if (!i.beri) throw new Error("Run Loot again with source: job, key: " + JSON.stringify(i.key) + ", beri: <the Beri paid, as agreed in play>.");
    } else if (i.source === "fight") {
      const people = scene.people || [];
      const inScene = (n) => people.find((p) => p.name.toLowerCase() === n.toLowerCase());
      const downed = people.filter((p) => p.out && p.side !== "ally").map((p) => p.name);
      const needsHistory = !i.foes?.length || i.foes.some((n) => !inScene(n));
      const cleared = needsHistory ? await readMark(game, CLEARED_FLUNKIES) : null;
      const active = scene.trackers.find(t => t.name === "Valor combat");
      const tokens = cleared?.place === flunkyPlace(scene) && (!active || cleared.fight === flunkyFight(active)) ? cleared.tokens : [];
      const available = [...new Set([...downed, ...tokens.filter(p => p.side !== "ally" && !inScene(p.name)).map(p => p.name)])];
      if (!i.foes || !i.foes.length) throw new Error("Run Loot again with source: fight, key: " + JSON.stringify(i.key) + ", foes: " + JSON.stringify(available.length ? available.slice(0, MAX_FOES) : ["<the defeated, by name>"]) + ".");
      // A foe named twice is looted once (review 3 Dec 2026); mooks already carry distinct scene names.
      i = { ...i, foes: [...new Map(i.foes.map((n) => [String(n).trim().toLowerCase(), n])).values()] };
      if (i.foes.length > MAX_FOES) { leftOver = " Only the first " + MAX_FOES + " foes were looted; " + i.foes.slice(MAX_FOES).join(", ") + " carried nothing more."; i = { ...i, foes: i.foes.slice(0, MAX_FOES) }; }
      // A mook's scene name ("White Berets 3") leads to its group's file through the scene (23 Nov 2026).
      const archived = new Map(tokens.map(p => [p.name.toLowerCase(), p.of]));
      // A Party member who turned on the player (friendly fire, Script Memory fight.ff) is beaten, not robbed.
      const ff = await memoRead(game, "fight", "ff"), own = new Set(ff && i.key === "Loot from " + ff.id ? (ff.t || []).filter((e) => e.row).flatMap((e) => e.names) : []);
      const keys = i.foes.map((n) => { const p = inScene(n); return p ? (p.of || p.file || n) : (archived.get(n.toLowerCase()) || n); });
      const chars = await game.files("Character").getMany(keys.map((k) => (k && k.fileTypeSlug && k.fileTypeSlug !== "character" ? "-" : k)));
      const missing = keys.filter((_, k) => !chars[k]);
      const mons = missing.length ? await game.files("Monster").getMany(missing) : [];
      let m = 0;
      const drop = [];
      i.foes.forEach((n, k) => {
        const c = chars[k] || mons[m++];
        if (own.has(n)) { notes.push(n + ": your own crew, nothing taken"); return; }
        if (!c) { notes.push(n + ": no file, nothing taken"); return; }
        const rank = c.$fileTypeSlug === "monster" ? MONSTER_RANK[c.threatRank] || "grunt" : c.threat_rank || "soldier";
        const per = PER_LEVEL[rank] || 0;
        if (!per) { notes.push(c.$name + " (" + rank + ") carries nothing to take"); return; }
        base += per * (c.level || 1) * (c.$fileTypeSlug === "monster" ? 0.5 : 1);
        if (c.$fileTypeSlug === "character" && (rank === "boss" || rank === "saga-boss")) drop.push(c);
        if (c.$fileTypeSlug === "character" && rank === "officer" && Math.random() < 0.25) drop.push(c);
      });
      // Gear off the beaten: one plain item each from a boss (and now and then an officer), never a signature piece.
      for (const c of drop.slice(0, 3)) {
        const full = await game.files("Character").get(c.$id, { include: ["inventory"] });
        const inv = (full.inventory || []).map((r) => ({ ...r })); // one snapshot: choose and take from the same rows
        const row = inv.find(takeable);
        if (!row) continue;
        items.push([row.item.$name, row.item.rarity, row.item.value]);
        took.push(full.$name);
        row.quantity -= 1;
        const left = inv.filter((r) => (r.quantity || 0) > 0);
        await full.update({ inventory: left.map((r) => ({ ...r, item: r.item })), ...unequipGone(full, left, row.item) });
      }
    } else if (i.source === "hoard") {
      if (!i.owner) throw new Error("Run Loot again with source: hoard, key: " + JSON.stringify(i.key) + ", owner: <whose hoard, by Character name>.");
      const o = await game.files("Character").get(i.owner, { include: ["inventory"] });
      if (!o) await need(game, "Character", i.owner, "Loot", "owner", "Someone with no Character sheet has no hoard: use source treasure.");
      if (((o.wealth || {}).ledger || []).some((l) => l && l.key === "hoard taken")) throw new Error("Nothing was paid. " + o.$name + "'s hoard was already taken. Tell the player nothing of value is left, then play the scene.");
      const rank = o.threat_rank || "officer";
      const lvl = o.level || 1;
      base = (HOARD[rank] || 0) * lvl;
      const w = o.wealth || {};
      floor = w.amount || 0;
      if (!base && !floor) throw new Error(o.$name + " (" + rank + ") has no hoard to take: no Wealth. Tell the player nothing of value is found, then play the scene. Nothing was changed.");
      fruitChance = FRUIT_CHANCE[rank] || 0;
      const [sure, chance] = HOARD_ITEMS[rank] || [0, 0.25];
      const n = sure + (chance && Math.random() < chance ? 1 : 0);
      // Each item: from the owner's own gear first, then their Faction's Stash, then the treasure list.
      let inv = (o.inventory || []).map((r) => ({ ...r }));
      const tie = (o.factionTies || [])[0];
      let fac = null, stash = null;
      for (let k = 0; k < n; k++) {
        const own = inv.filter(takeable);
        let row = own.length ? own[Math.floor(Math.random() * own.length)] : null;
        if (row) { row.quantity -= 1; items.push([row.item.$name, row.item.rarity, row.item.value]); took.push(o.$name); continue; }
        if (tie && !fac) {
          fac = await game.files("Faction").get(tie, { include: ["resource_stash"] });
          if (fac && faction && fac.$id === faction.$id) fac = null; // never the crew's own purse
          stash = fac ? (fac.resource_stash || []).map((r) => ({ ...r })) : [];
        }
        const pool = (stash || []).filter(takeable);
        row = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
        if (row) { row.quantity -= 1; items.push([row.item.$name, row.item.rarity, row.item.value]); took.push(fac.$name); continue; }
        items.push(await pickItem(game, rarityCap(Math.max(P, lvl))));
      }
      hoardOwner = { o, w, inv, fac, stash };
    } else {
      base = TREASURE * P;
      fruitChance = 5;
      if (Math.random() < 0.5) items.push(await pickItem(game, cap));
    }

    let beri = i.beri || 0, roll = null;
    if (i.source !== "job" && base > 0) {
      roll = await game.roll("2d6", { reason: "Loot: " + i.key, kind: "chance" });
      beri = Math.max(100, Math.round((base * roll.total) / 7 / 100) * 100);
    }
    if (floor > beri) { beri = floor; notes.push("took " + i.owner + "'s Wealth"); }
    if (hoardOwner) {
      const { o, w, inv, fac, stash } = hoardOwner;
      const up = { wealth: { ...w, amount: 0, ledger: [{ key: "hoard taken", beri: -beri, entry: ("Hoard taken by the crew: " + i.key).slice(0, 300) }, ...(w.ledger || [])].slice(0, 20) } };
      if (took.includes(o.$name)) {
        const left = inv.filter((r) => (r.quantity || 0) > 0);
        up.inventory = left.map((r) => ({ ...r, item: r.item }));
        for (const [n] of items) {
          const gone = inv.find((r) => r.item && r.item.$name === n); if (!gone) continue;
          // Each removal builds on the slots the earlier ones already cleared.
          const now = { ...o, ...("equipped" in up ? { equipped: up.equipped } : {}) };
          Object.assign(up, unequipGone(now, left, gone.item));
        }
      }
      await o.update(up);
      if (fac && took.includes(fac.$name)) await fac.update({ resource_stash: stash.filter((r) => (r.quantity || 0) > 0).map((r) => ({ item: r.item, quantity: r.quantity })) });
    }
    let fruit = null;
    if (fruitChance) {
      const f = await game.roll("1d100", { reason: "Devil Fruit in " + i.key + " (" + fruitChance + "% or less)", kind: "chance", against: { value: fruitChance, label: fruitChance + "%", succeedsOn: "or_lower" } });
      if (f.total <= fruitChance) {
        const t = Math.ceil(Math.random() * 20);
        const pool = await readPool(game, scene, faction || person);
        const type = t <= 14 ? "paramecia" : t <= 19 ? "zoan" : "logia";
        const secret = await pickFruit(game, pool, type);
        if (secret) {
          const kit = secret.kit;
          const id = nextFruitId(pool.finds);
          const name = oldFruitName(id);
          pool.finds.push({ id, name, state: "open", kit, kit_name: kit.$name, [holderField(faction || person)]: faction || person });
          fruit = { id, name, fruit_type: secret.type, found_day: day, found_at: String(i.place || (scene && scene.place && scene.place.name) || "").slice(0, 80) };
          await savePool(game, pool);
        } else {
          notes.push("The Devil Fruit pool is exhausted. The haul contains no fruit.");
          // Instead: a clue to a placed fruit someone else still keeps (a log, a letter, a loose tongue).
          const me = (faction || person).$referenceId;
          const open = pool.finds.filter((r) => r.state === "open" && (r.faction || r.character) && ((r.faction || r.character).referenceId || (r.faction || r.character).$referenceId) !== me);
          const row = open[Math.floor(Math.random() * open.length)];
          const keeper = row && (row.faction ? await game.files("Faction").get(row.faction) : await game.files("Character").get(row.character));
          if (keeper) leftOver += " No fruit here, but a clue: " + keeper.$name + " keeps a Devil Fruit, " + row.name + ".";
        }
      }
    }

    // Save: Beri, Stash and Devil Fruits on the Faction, one ledger line.
    const files = items.length ? await game.files("Equipment").getMany(items.map((x) => x[0])) : [];
    if (fightHaul) await saveMark(game, "Fight loot paid", { key: i.key, place: flunkyPlace(scene), foes: [...new Set(i.foes.map(n => String(n).toLowerCase().replace(/ \d+$/, "")))] });
    if (person) {
      const w = person.wealth || { amount: 0, debt: 0, currency: "Beri" };
      const inv = (person.inventory || []).map((r) => ({ ...r }));
      const gained = [];
      files.forEach((f) => {
        if (!f) return;
        gained.push(f.$name);
        const r = inv.find((s) => s.item && (s.item === f || s.item.$id === f.$id || s.item.referenceId === f.$referenceId || s.item.slug === f.$slug));
        if (r) r.quantity = (r.quantity || 0) + 1; else inv.push({ item: f, quantity: 1 });
      });
      const amount = (w.amount || 0) + beri;
      const entry = (i.source + ": +" + fmt(beri) + " Beri" + (gained.length ? ", " + gained.join(", ") : "") + (fruit ? ", " + fruit.name + " (" + fruit.fruit_type + ")" : "")).slice(0, 300);
      const ledger = [{ key: i.key, day: day == null ? undefined : day, beri, entry }, ...(w.ledger || [])].slice(0, 60).map((l) => { const o = { ...l }; if (o.day === undefined || o.day === null) delete o.day; return o; });
      const up = { wealth: { ...w, amount, ledger } };
      if (fruit) up.resource_devil_fruits = [...(person.resource_devil_fruits || []), fruit];
      if (gained.length) up.inventory = inv.map((r) => ({ ...r, item: r.item }));
      await person.update(up);
      return { key: i.key, source: i.source, beri, roll: roll?.total ?? null, purse: amount, owner: person.$name, items: gained, taken_from: took, devil_fruit: fruit, notes,
        tell_them: person.$name + " takes " + fmt(beri) + " Beri" + (gained.length ? " and " + gained.join(", ") : "") + " and now has " + fmt(amount) + " Beri." + (fruit ? " Among it: a strange swirled fruit. It is a Devil Fruit; its power stays unknown until someone eats it." : "") + leftOver };
    }
    const stash = (faction.resource_stash || []).map((r) => ({ ...r })); // copies: a row already held is raised, never changed in place
    const gained = [];
    files.forEach((f) => {
      if (!f) return;
      gained.push(f.$name);
      const r = stash.find((s) => s.item && (s.item === f.$id || s.item.referenceId === f.$referenceId || s.item.slug === f.$slug));
      if (r) r.quantity = (r.quantity || 0) + 1; else stash.push({ item: f, quantity: 1 });
    });
    const purse = (faction.resource_beri || 0) + beri;
    const changes = { resource_beri: purse };
    if (gained.length) changes.resource_stash = stash.map((s) => ({ item: s.item, quantity: s.quantity }));
    if (fruit) changes.resource_devil_fruits = [...(faction.resource_devil_fruits || []), fruit];
    const entry = (i.source + ": +" + fmt(beri) + " Beri" + (gained.length ? ", " + gained.join(", ") : "") + (fruit ? ", a Devil Fruit" : "")).slice(0, 300);
    await savePurse(game, scene, faction, changes, { day, key: i.key, beri, entry });
    return {
      key: i.key,
      source: i.source,
      beri,
      roll: roll?.total ?? null,
      purse,
      items: gained,
      taken_from: took,
      devil_fruit: fruit,
      notes,
      tell_them: "The crew takes " + fmt(beri) + " Beri" + (gained.length ? " and " + gained.join(", ") : "") + ". The crew purse holds " + fmt(purse) + " Beri." + (gained.length ? " Gear goes to the Stash; hand it out with Shop take." : "") + (fruit ? " Among it: a strange swirled fruit. It is a Devil Fruit; its power stays unknown until someone eats it." : "") + leftOver,
    };
  },
  // The card: the plunder tally (5 Dec 2026): the Beri won and the purse; gear and a Devil Fruit under it. A fruit eaten,
  // taken or freed: who, and what happened, on the same page.
  card(r) {
    const fruit = (t, b, n) => kCard(kHaul("Devil Fruit", t, b), [kNote(n, r.tell_them)]);
    if (r.eaten_by) return fruit(r.eaten_by, "eats it", r.fruit || "A new fruit");
    if (r.granted_to) return fruit(r.granted_to, r.devil_fruit ? "granted " + r.key : "no fruit left", r.fruit || (r.devil_fruit ? "Granted, not eaten" : "Devil Fruit pool empty"));
    if (r.taken_by) return fruit(r.taken_by, "takes " + r.key, "Taken, not eaten");
    if (r.freed) return fruit(r.owner, r.freed.length ? "fruit freed" : "no fruit", r.freed.length ? "A fruit returns to the world" : "No fruit freed");
    return kCard(kHaul("Plunder · Loot", r.key, "+" + fmt(r.beri), "Beri · " + (r.owner || "Crew purse") + ": " + fmt(r.purse) + " Beri"), [
      r.items && r.items.length ? kNote(r.owner ? "To " + r.owner : "To the Stash", r.items.join(", ")) : null,
      r.devil_fruit ? kNote("A Devil Fruit!", r.devil_fruit.name) : null,
    ].filter(Boolean));
  },
});
