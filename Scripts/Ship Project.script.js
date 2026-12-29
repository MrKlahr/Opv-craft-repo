// $craft {"referenceId":"01a1e34b-d0d2-77cc-9e3c-3bdaf584b5f7","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
// Ship projects (Build or upgrade a ship facility): quote to install. One tier at a time, priced by the Ship Upgrade file's
// tier row. Funding is paid in the run that makes the project, so a repeat finds it open and never charges twice.
//
// Ship battles at sea range (Run a ship battle, step 3): start, broadside, repair. broadside: 1 ammo a volley, +1 for a heavy
// or disabling one (once a battle, Tier III Gun Deck); gunner 1d10 + Active Attribute + bonus vs enemy helm or a difficulty;
// a hit shifts the Hull & Rigging Meter 1 + floor(margin / 5) down. No ammo: scrap shot at -3, max 1 shift, once a battle. An
// Ironclad shifts at most 1 unless an exception applies. repair: the same shift up to the Meter's Maximum; Emergency Repair
// (Tier III Workshop) spends 1 Ship Material for +1 on a success. A Meter at 1 steps the ship's condition down once.

const OPEN = ["planned", "funding", "building", "paused", "completing", "blocked"];
const DECK = { "Workshop": "Infirmary & Workshop", "Infirmary": "Infirmary & Workshop", "Main Deck": "Other" };

// SHARED:VESSEL:BEGIN (edit opv-tests/shared-ai.js) The On Ship tracker's Vessel record is read here and in AI_SHIP only (Q24): nothing else names it. Vessel holds one ship, the party's own; on_ship is the one writer. onBoard: the scene's place is a ship's deck or compartment.
const isVessel = (f) => f.kind === "records" && f.label === "Vessel";
// The party's On Ship tracker (the one read of it), and a tracker's Vessel rows.
const onShipOf = (scene) => scene.trackers.find((t) => t.name === "On Ship");
const vesselRows = (tracker) => tracker?.fields?.find(isVessel)?.entries || [];
const onBoard = (scene) => ["ship", "ship-compartment"].includes(scene.place?.file?.fileTypeSlug);
// SHARED:VESSEL:END
// SHARED:AI_SHIP:BEGIN (edit opv-tests/shared-ai.js) The On Ship tracker's Vessel row helpers and the one reader of which ship the crew sails (crewShip, Q24; Sail Plan's on_ship is the one writer of Vessel). Needs VESSEL and memoFile (MEMO).
// Her own row, never the first: the row linked to her first, then a row with no link that carries her name (another ship can
// carry her display name).
const vesselRow = (tracker, ship) => { const rows = vesselRows(tracker); return rows.find((e) => e.ref?.referenceId === ship.$referenceId) || rows.find((e) => !e.ref?.referenceId && [ship.$name, ship.$slug].some((s) => String(s).toLowerCase() === String(e.ref?.name).toLowerCase())); };
// Her row alone in Vessel, its ref, Condition and Log Pose as they were; a row without a name (Script Memory can keep one) gets
// her name and link, and a missing row is made from her file, its Condition ("Unknown" when none; the one home of a new Vessel row).
const oneShip = (fields, ship) => fields.map((f) => { const e = isVessel(f) && (vesselRow({ fields: [f] }, ship) || { fields: [{ kind: "text", label: "Condition", text: ship.condition || "Unknown" }] }); return e ? { ...f, entries: [{ fields: [], ...e, ref: e.ref?.name ? e.ref : { fileTypeSlug: "ship", name: ship.$name, referenceId: ship.$referenceId } }] } : f; });
// The On Ship tracker written back with new fields (its name is the key, not a field), with her alone in Vessel; only where her
// row is there (Sail Plan's on_ship alone puts a ship into Vessel).
const setShip = (game, tracker, fields, ship) => { const { name: _, ...whole } = tracker; return vesselRow(tracker, ship) && game.currentState.update({ trackers: { "On Ship": { ...whole, fields: oneShip(fields, ship) } } }); };
// Her tracker: one whose Vessel rows name her, or name no ship yet.
const shipTracker = (scene, ship) => { const t = onShipOf(scene); return t && (vesselRow(t, ship) || !vesselRows(t).some((e) => e.ref?.name)) ? t : null; };
// Her row's text field label: rowText reads it, onRow writes it (added when missing, to the record's shape too).
const rowText = (t, ship, label) => vesselRow(t, ship)?.fields?.find((x) => x.label === label)?.text;
const onRow = (f, ship, label, text) => {
  const mine = vesselRow({ fields: [f] }, ship), add = (l = [], x) => (l.some((y) => y.label === label) ? l : [...l, x]);
  return { ...f, each: add(f.each, { kind: "text", label, text: "Not set" }), entries: (f.entries || []).map((e) => (e !== mine ? e : { ...e, fields: add(e.fields, { kind: "text", label }).map((x) => (x.label === label ? { ...x, text } : x)) })) };
};
// Her row's Condition showing the word w (Excellent, Good, Fair or Poor): it takes the place of the old word or of "Unknown",
// else it goes first.
const conditionOn = (f, ship, w) => { const t = rowText({ fields: [f] }, ship, "Condition") || "", re = /\b(Excellent|Good|Fair|Poor|Unknown)\b/; return onRow(f, ship, "Condition", re.test(t) ? t.replace(re, w) : (w + " " + t).trim().slice(0, 160)); };
// The ship of the deck or compartment the scene stands on: deckRef her link (null elsewhere), deckShip her name ("", also lost).
const deckRef = async (game, scene) => { const pf = scene.place?.file; return !onBoard(scene) ? null : pf.fileTypeSlug === "ship" ? pf : (await game.files("Ship Compartment").get(pf))?.ship; };
const deckShip = async (game, scene, lost) => {
  const r = await deckRef(game, scene), s = r && (await game.files("Ship").get(r));
  return lost?.[s?.$referenceId] ? "" : s?.$name || "";
};
// The crew's owner (one home; crewShip and Shop): a test of a Ship file. The player's character owns her as captain; the
// Party tracker's Player faction when it is her faction; with no Player faction row, the character's own Faction. A row with no
// Faction file leaves the captain. A post aboard someone else's ship never makes her the crew's. Links match by referenceId.
const idIs = (r, f) => !!r?.referenceId && r.referenceId === (f?.$referenceId || f?.referenceId);
async function crewOwner(game, scene) {
  const r = scene.trackers.find((t) => t.name === "Party")?.fields.find((f) => f.label === "Player faction")?.entries?.[0]?.ref, pc = await game.playerCharacter();
  const pf = r && (await game.files("Faction").get(r.referenceId || r.name));
  // The row (r), its Faction file (pf) and pc go with the test: Shop's new ship writes them.
  return Object.assign((s) => idIs(s.captain, pc) || idIs(s.faction, r ? pf : pc?.primaryFaction), { r, pf, pc });
}
// crewShip: which ship the crew sails, by name; "" when nothing decides. In order: the voyage's saved ship, the deck the party
// stands on (a scene passed with no place skips it, as the crew purse does), the one Ship file Vessel names, the one of them
// the crew owns (crewOwner). Rows that name one file twice are one ship, and a lost ship is skipped. Sail Plan's on_ship keeps
// Vessel to one row; every ship they own is Shop's shipsOnRecord. It throws no refusal of its own: a script another script
// calls (Shop, Loot) always answers, and only Sail asks the player which ship.
const crewShip = async (game, scene) => {
  const m = await memoFile(game), lost = m?.marks?.["Lost ships"] || {};
  const go = m?.jobs?.["Sail voyage"]?.ship || (await deckShip(game, scene, lost));
  const l = vesselRows(onShipOf(scene)).map((e) => (e.ref?.referenceId ? e.ref : e.ref?.name)).filter(Boolean);
  if (go || !l[0]) return go;
  const ships = [...new Map((await game.files("Ship").getMany(l)).map((s) => s && !lost[s.$referenceId] && [s.$referenceId, s]).filter(Boolean)).values()];
  const own = ships[1] ? ships.filter(await crewOwner(game, scene)) : ships;
  return own.length == 1 ? own[0].$name : "";
};
// SHARED:AI_SHIP:END
// SHARED:NO_SHIP:BEGIN (edit opv-tests/shared-ai.js, then sync-shared.py) noShipWords: the one refusal for a ship not found or not named (Sail through Sail Plan, Sail Plan, Ship Project, Shop, Loot).
// by: the script to run again, key its input (ship). asked: the name given. crew: the ships on record (Shop's crew_ship), named before new_ship.
// out: with none, run again with ship left out (Loot pays the character).
function noShipWords(by, asked, crew, out, key) {
  const again = " again with " + (key || "ship"), l = String(crew || "").split("|");
  return (asked ? "No Ship called " + asked + "." : crew ? "No ship is named." : "No ship is named and the crew has no Ship file on record.") + " " + (crew ? "Run " + by + again + ": " + (l[1] ? "the player's pick of " + l.join(" or ") : crew) + "." :
    out ? "Run " + by + again + " left out." : "Run Shop with new_ship: name, ship_type, port and crew true. Then run " + by + again + ": <its name>.");
}
// SHARED:NO_SHIP:END
// SHARED:SHIP_NEW:BEGIN (edit opv-tests/shared-ai.js, then sync-shared.py) Any other ship with no file: Shop's new_ship makes her too. Before the rerun.
const SHIP_NEW = "For a ship new to the story, run Shop with new_ship first.";
// SHARED:SHIP_NEW:END
// SHARED:SHIP_STORES:BEGIN (edit opv-tests/shared-sail-stores.js) The ship's stores have one home (Q24): Food, Water and Ammo live in her file's supplies and her On Ship tracker shows them. addStores is their one writer (Sail Plan, for Sail and Rest and Recover too; Shop; Ship Project). Needs AI_SHIP.
const STORES = { food: "Food", water: "Water", ammo: "Cannon Ammo" };
// Her stores as whole numbers, none below 0.
const suppliesOf = (ship) => { const s = ship?.supplies || {}, out = {}; for (const k in STORES) out[k] = Math.max(0, Math.floor(s[k] || 0)); return out; };
// The tracker's fields with these stores on its counts.
const showStores = (fields, sup) => fields.map((f) => { const key = f.kind === "count" && Object.keys(STORES).find((k) => STORES[k] === f.label && sup[k] != null); return key ? { ...f, value: sup[key] } : f; });
// Adds add ({food, water, ammo}; a minus takes, never below 0) to her stores, saved in one save with more (the caller's other
// changes to her file), and shows them on tracker (setShip: her row alone; no tracker, none). Returns her stores and what was taken.
async function addStores(game, ship, add, tracker, more) {
  const was = suppliesOf(ship), sup = {}, took = {};
  for (const k in was) { sup[k] = Math.max(0, was[k] + Math.floor(add[k] || 0)); took[k] = was[k] - sup[k]; }
  await ship.update({ ...more, supplies: { ...ship.supplies, ...sup } });
  if (tracker) await setShip(game, tracker, showStores(tracker.fields, sup), ship);
  return { ...sup, took };
}
// SHARED:SHIP_STORES:END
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
const shipsOn = async () => (await scripts.shop({ crew_ship: true })).ships;
// A lost ship, or one never set up, takes no work and no battle (Shop's words).
const stopped = async (ship) => { const { stop } = await scripts.shop({ crew_ship: true, ship }); if (stop) throw new Error(stop); };
// The ship: given, else the crew's (crewShip: the voyage's, the deck's, else the one Vessel row with a Ship file, or the one of
// them the crew owns). None found: the one refusal (NO_SHIP), naming the crew's ship, else the way to her file.
async function loadShip(game, i) {
  const scene = await game.currentState.get(), name = i.ship || (await crewShip(game, scene));
  const s = name && await game.files("Ship").get(name, { include: ["project_refs"] });
  if (!s) throw new Error(noShipWords("Ship Project", i.ship || "", await shipsOn()));
  await stopped(s.$name);
  return s;
}

const FACILITIES = ["Gun Deck", "Hull Reinforcement", "Rigging and Helm", "Workshop", "Lookout Station", "Infirmary"];
async function loadUpgrade(game, name) {
  const u = name ? await game.files("Ship Upgrade").get(name) : null;
  if (u) return u;
  const w = String(name || "").toLowerCase().split(/[^a-z]+/).filter((x) => x.length > 2);
  const best = FACILITIES.find((f) => w.some((x) => f.toLowerCase().includes(x.slice(0, 5)))) || FACILITIES[0];
  throw new Error("No ship facility called " + (name || "(none given)") + ". Run Ship Project again with upgrade: " + best + ". Facilities: " + FACILITIES.join(", ") + ".");
}

function openProject(ship, key) {
  return (ship.project_refs || []).filter(Boolean).find((p) => p.upgrade_key === key && OPEN.includes(p.status));
}

// Refusals end in what to tell the player and the next step (GLM study, 4 Dec 2026).
const NO_MORE = "Tell the player this facility can't be raised further, then play the scene. Nothing was changed.";
const AS_IS = "Tell the player in one line how the work stands, then play the scene. Nothing was changed.";
// The ledger: the newest 20 lines, plus older keyed lines (hauls, projects) up to 40 more, so a repeat check still finds them after many shop visits.
const trimLedger = (lines) => { const head = lines.slice(0, 20); const kept = lines.slice(20).filter((l) => l && l.key && l.key !== "shop").slice(0, 40); return head.concat(kept); };
// A project may have a sponsor distinct from the character supplying its component.
async function fundingAccount(game, i, ship, namedPayer) {
  const funds = await scripts.shop({ resolve_purse: true, ship: ship.$id });
  if (funds.refused) throw new Error(funds.refused);
  if (i.sponsor !== undefined) {
    if (!i.sponsor.trim()) throw new Error("Name the sponsoring Faction or Character: run Ship Project again with sponsor: <its name>, or leave sponsor out.");
    const faction = await game.files("Faction").get(i.sponsor);
    const character = await game.files("Character").get(i.sponsor);
    if (faction && character) throw new Error("Two sponsors match " + i.sponsor + ". Run Ship Project again with sponsor: <the intended file's id>.");
    if (!faction && !character) throw new Error("No sponsoring Faction or Character called " + i.sponsor + ". Run Ship Project again with the exact name as sponsor, or leave sponsor out.");
    return faction || character;
  }
  if (funds.faction_id) {
    const purse = await game.files("Faction").get(funds.faction_id);
    if (!purse) throw new Error("The crew purse has changed. Run Ship Project with action: quote and the same ship and upgrade.");
    return purse;
  }
  const pc = await game.playerCharacter();
  if (!namedPayer) return pc && pc.$fileTypeSlug === "character" ? pc : null;
  if (pc && pc.$referenceId === namedPayer.$referenceId) return namedPayer;
  const scene = await game.currentState.get();
  const party = scene.trackers.find((t) => t.name === "Party");
  const members = party && party.fields.find((f) => f.kind === "records" && (!f.label || f.label === "Members"));
  for (const entry of members ? members.entries : []) {
    const member = await game.files("Character").get(entry.ref.file || entry.ref.name);
    if (member && member.$referenceId === namedPayer.$referenceId) return namedPayer;
  }
  throw new Error("To spend " + namedPayer.$name + "'s Beri outside the party, run Ship Project again with sponsor: " + JSON.stringify(namedPayer.$name) + ".");
}

// Works out the next tier's quote and every requirement that fails.
async function makeQuote(game, i, ship, up) {
  const state = (ship.upgrade_state || {})[up.key] || null;
  const from = state ? state.tier || 0 : 0;
  const to = from + 1;
  if (to > 3) throw new Error(ship.$name + "'s " + up.$name + " is already Tier III. " + NO_MORE);
  const row = (up.tiers || []).find((t) => t.tier === to);
  if (!row) throw new Error(up.$name + " has no Tier " + to + " row. " + NO_MORE);
  const open = openProject(ship, up.key);
  if (open) throw new Error(ship.$name + " already has an open " + up.$name + " project (" + open.$name + ", " + open.status + "). Tell the player that work is already under way, then play the scene. Nothing was changed.");

  const problems = [];
  if (from < 2 && to >= 2 && (ship.refit_remaining || 0) < 1) problems.push(ship.$name + " has no refit capacity left for a Tier II facility (" + (ship.refit_remaining || 0) + " free).");

  let worksite = null;
  if (i.worksite) {
    worksite = (await game.files("Location").get(i.worksite)) || (await game.files("Ship Compartment").get(i.worksite)) || (await game.files("Ship").get(i.worksite));
    if (!worksite) problems.push("No Location, Ship Compartment or Ship called " + i.worksite + ".");
  }
  if (up.requires_dockyard && (!worksite || worksite.$fileTypeSlug !== "location")) problems.push(up.$name + " needs a dockyard: name the dockyard Location where the ship is docked as the worksite.");

  let spec = "none";
  if (up.key === "gun-deck" && to === 3) {
    if (i.specialization !== "heavy" && i.specialization !== "disabling") problems.push("A Tier III Gun Deck needs a specialization: heavy or disabling.");
    else spec = i.specialization;
  }

  const namedPayer = i.payer ? await game.files("Character").get(i.payer, { include: ["inventory"] }) : null;
  if (i.payer && !namedPayer) await need(game, "Character", i.payer, "Ship Project", "payer", "Leave payer out to pay from the crew purse.");
  const lead = i.lead_worker ? await need(game, "Character", i.lead_worker, "Ship Project", "lead_worker") : null;

  const account = await fundingAccount(game, i, ship, namedPayer);
  const purse = account && account.$fileTypeSlug === "faction";
  const payerLabel = account ? account.$name + (purse ? " (faction treasury)" : " (personal Beri)") : "unassigned";
  if (!account) problems.push("Name the party member who pays or an explicit sponsor.");
  else {
    const beri = purse ? account.resource_beri || 0 : (account.wealth && account.wealth.amount) || 0;
    if (beri < row.cost_beri) problems.push(payerLabel + " has " + beri + " Beri; this costs " + row.cost_beri + ".");
  }

  let component = null;
  let inventory = [];
  let carrier = namedPayer;
  let compIndex = -1;
  const compQty = row.component_quantity || 0;
  if (compQty > 0) {
    if (!carrier && account && !purse) carrier = await game.files("Character").get(account, { include: ["inventory"] });
    component = row.required_component ? await game.files("Equipment").get(row.required_component) : null;
    if (!component) problems.push("The Tier " + to + " component file is missing.");
    if (!carrier) problems.push("Name the payer who carries the component.");
    if (component && carrier) {
      inventory = carrier.inventory || [];
      compIndex = inventory.findIndex((r) => r.item && r.item.$referenceId === component.$referenceId && (r.quantity || 0) >= compQty);
      if (compIndex < 0) problems.push(carrier.$name + " doesn't carry " + compQty + " " + component.$name + " (a blueprint doesn't count).");
    }
  }
  const mats = ship.ship_materials || 0;
  if (mats < row.cost_materials) problems.push(ship.$name + " has " + mats + " Ship Materials; this needs " + row.cost_materials + ".");

  return { from, to, row, state, worksite, spec, account, payerLabel, purse, lead, component, carrier, inventory, compIndex, compQty, problems };
}

async function findProject(game, i) {
  const ship = await loadShip(game, i);
  const open = (ship.project_refs || []).filter(Boolean).filter((p) => OPEN.includes(p.status));
  if (!i.upgrade && !open.length) throw new Error("The " + ship.$name + " has no open project. Start one with action: quote, upgrade: <" + FACILITIES.join(", ") + ">.");
  // No upgrade named: the ship's one open project.
  const up = !i.upgrade && open.length === 1 && open[0].upgrade ? await loadUpgrade(game, open[0].upgrade) : await loadUpgrade(game, i.upgrade);
  const proj = open.find((p) => p.upgrade_key === up.key);
  if (!proj) throw new Error(ship.$name + " has no open " + up.$name + " project." + (open.length ? " Run Ship Project again with upgrade: " + (open[0].upgrade && open[0].upgrade.$name ? open[0].upgrade.$name : open[0].upgrade_key) + "." : " Start one with action: quote."));
  return { ship, up, proj };
}

const STEP = { Excellent: "Good", Good: "Fair", Fair: "Poor", Poor: "Poor" };
const ATTRS = ["intuition", "dexterity", "muscle"];
// Another attribute named is read as the nearest of the three, and said so.
const AS_ATTR = { aura: "intuition", resolve: "intuition", willpower: "intuition", presence: "intuition", knowledge: "intuition", agility: "dexterity", speed: "dexterity", finesse: "dexterity", strength: "muscle", power: "muscle", might: "muscle", body: "muscle", endurance: "muscle" };
const meterNames = (scene) => { const t = scene.trackers.find((x) => x.name === "Challenge Meter"), f = t && t.fields.find((x) => x.kind === "records" && x.label === "Meters"); return f ? (f.entries || []).map((e) => (e.ref && e.ref.name) || "").filter(Boolean) : []; };

function findMeter(scene, name) {
  const t = scene.trackers.find((x) => x.name === "Challenge Meter");
  if (!t) return null;
  const fi = t.fields.findIndex((f) => f.kind === "records" && f.label === "Meters");
  if (fi < 0) return null;
  const want = String(name || "").toLowerCase();
  const ei = t.fields[fi].entries.findIndex((e) => String((e.ref && e.ref.name) || "").toLowerCase() === want);
  if (ei < 0) return null;
  return { t, fi, ei, entry: t.fields[fi].entries[ei] };
}

function meterNums(entry) {
  const v = entry.fields.find((x) => x.label === "Value");
  const m = entry.fields.find((x) => x.label === "Maximum");
  return { value: v ? v.value || 0 : 0, max: m ? m.value || 10 : 10 };
}

async function setMeter(game, found, value) {
  const { t, fi, ei, entry } = found;
  const fields = t.fields.slice();
  const entries = fields[fi].entries.slice();
  entries[ei] = { ...entry, fields: entry.fields.map((x) => (x.label === "Value" ? { ...x, value } : x)) };
  fields[fi] = { ...fields[fi], entries };
  await game.currentState.update({ trackers: { "Challenge Meter": { ...t, fields } } });
}

// The On Ship tracker's Vessel shows the hull's condition word: keep it in step on that ship's own row (conditionOn), when
// she is listed. Every row stays: the ship hit may be another listed there.
async function onShipCondition(game, scene, ship, cond) {
  const t = onShipOf(scene);
  if (!vesselRow(t, ship)) return;
  const { name: _n, ...rest } = t;
  await game.currentState.update({ trackers: { "On Ship": { ...rest, fields: t.fields.map((f) => (isVessel(f) ? conditionOn(f, ship, cond) : f)) } } });
}

// Checks and spends a once-per-battle facility use, resetting it for a new battle.
function takeUse(ship, key, use, battle) {
  const st = (ship.upgrade_state || {})[key];
  if (!st || st.state !== "operational" || (st.tier || 0) < 3) throw new Error(ship.$name + " has no working Tier III " + (key === "gun-deck" ? "Gun Deck" : "Workshop") + ".");
  const uses = { heavy_volley: 0, disabling_volley: 0, emergency_repair: 0, ...(st.uses || {}) };
  if (st.use_scene !== battle) { uses.heavy_volley = 0; uses.disabling_volley = 0; uses.emergency_repair = 0; }
  if ((uses[use] || 0) >= 1) throw new Error(ship.$name + " has already used " + use.replace("_", " ") + " this battle.");
  uses[use] = (uses[use] || 0) + 1;
  return { ...ship.upgrade_state, [key]: { ...st, uses, use_scene: battle } };
}

// ---- Starting a ship battle (was the Start Ship Battle script; merged 24 Nov 2026 to free a script slot) ----
function hullStart(max, cond) {
  if (cond === "Fair") return { value: Math.max(1, max - 2), handling: -1 };
  if (cond === "Poor") return { value: Math.ceil(max / 2), handling: -2 };
  return { value: max, handling: 0 };
}

async function startBattle(i, game) {
    const scene = await game.currentState.get();
    if (scene.trackers.some((t) => t.name === "Challenge Meter")) throw new Error("A Challenge Meter is already running; end it before starting a ship battle.");
    const running = await game.currentState.turnOrder();
    if (running) throw new Error("A fight's turn order (" + running.tracker + ") is running. End the fight first (Rest and Recover), then run Ship Project with action: start.");
    if (i.distance_start > i.distance_max) throw new Error("Distance can't start above its Maximum.");
    const names = [i.party_ship, ...i.enemy_ships];
    if (names.length > 11) throw new Error("At most 11 ships fit beside the Distance Meter.");
    const ships = await game.files("Ship").getMany(names);
    // The party's ship by the one refusal (NO_SHIP); an enemy with no file is made by Shop's new_ship first.
    const k = ships.findIndex((s) => !s);
    if (!k) throw new Error(noShipWords("Ship Project", names[0], await shipsOn(), false, "party_ship"));
    await stopped(names[0]);
    if (k > 0) throw new Error("No Ship called " + names[k] + ". " + SHIP_NEW + " Then run Ship Project again with enemy_ships naming her Ship file.");

    const meters = [{
      ref: { name: "Distance" },
      fields: [
        { kind: "count", label: "Value", value: i.distance_start, min: 1, max: i.distance_max, display: "number" },
        { kind: "count", label: "Maximum", value: i.distance_max, min: 2, max: 10, display: "number" },
        { kind: "text", label: "Goal and endpoints", text: ("1 = " + i.low_end + "; " + i.distance_max + " = " + i.high_end).slice(0, 160) },
        { kind: "text", label: "Difficulty and modifiers", text: "Helm vs enemy helm; faster ship +1 per 2 km/h, max +2" },
      ],
    }];
    const report = [];
    for (const s of ships) {
      const max = s.hull_meter_maximum || 4;
      const h = hullStart(max, s.condition);
      meters.push({
        ref: { name: s.$name },
        fields: [
          { kind: "count", label: "Value", value: h.value, min: 1, max, display: "number" },
          { kind: "count", label: "Maximum", value: max, min: 2, max: 10, display: "number" },
          { kind: "text", label: "Goal and endpoints", text: "Hull & Rigging: at 1 the ship is crippled and its condition drops a step" },
          { kind: "text", label: "Difficulty and modifiers", text: (s.condition || "Good") + (h.handling ? ", handling " + h.handling : "") + (s.ship_type === "Ironclad" ? ", Ironclad" : "") },
        ],
      });
      report.push(s.$name + ": Hull " + h.value + "/" + max + ", speed " + (s.speed || 0) + " km/h, ammo " + suppliesOf(s).ammo + (h.handling ? ", handling " + h.handling : ""));
    }

    const party = ships[0];
    const fastestFoe = Math.max(...ships.slice(1).map((s) => s.speed || 0));
    const diff = (party.speed || 0) - fastestFoe;
    const helm = Math.min(2, Math.floor(Math.abs(diff) / 2));
    const helmNote = helm ? (diff > 0 ? party.$name : "the enemy") + "'s helm +" + helm + " (speed)" : "no speed edge";

    const order = [];
    for (const n of i.crew_turns || []) {
      const f = (await game.files("Character").get(n)) || (await game.files("Monster").get(n));
      if (!f) throw new Error("No Character or Monster called " + n + ". Run Ship Project again with crew_turns naming only people with a file (" + (scene.people || []).filter((p) => p.file).map((p) => p.name).join(", ") + ").");
      const r = await game.roll("1d10+" + (f.initiative || 0), { reason: f.$name + " initiative" });
      order.push({ name: f.$name, score: r.total });
    }
    order.sort((a, b) => b.score - a.score);

    await game.currentState.update({
      trackers: {
        "Challenge Meter": {
          lasts: "game",
          fields: [
            { kind: "records", label: "Meters", entries: meters },
            { kind: "order", label: "Participants", show: ["valor"], entries: order, round: 1, ...(order.length ? { current: order[0].name } : {}) },
          ],
        },
      },
    });
    return {
      meters: ["Distance " + i.distance_start + "/" + i.distance_max + " (1 = " + i.low_end + ", " + i.distance_max + " = " + i.high_end + ")", ...report],
      helm: helmNote,
      turn_order: order.map((o) => o.name + " " + o.score),
      tell_them: "Battle stations! " + report.join("; ") + ". " + helmNote + ".",
    };
}
// The battle's end (5 Dec 2026, root fix): the broadside that leaves the last enemy ship crippled (Hull & Rigging 1) wins
// the battle in the same run: Ship Project ends the Challenge Meter and pays one Award XP for the crews aboard the beaten
// ships (a Challenge when they carry no named crew). The GM never has to notice the end. Boarding goes to Fight instead.
async function winBattle(game, scene, battle) {
  const t = scene.trackers.find((x) => x.name === "Challenge Meter"), f = t && t.fields.find((x) => x.kind === "records" && x.label === "Meters");
  const hulls = ((f && f.entries) || []).filter((e) => e.ref && e.ref.name && e.ref.name !== "Distance");
  const foes = hulls.slice(1);
  if (!foes.length || foes.some((e) => meterNums(e).value > 1)) return null;
  const ships = await game.files("Ship").getMany(foes.map((e) => e.ref.name));
  const crew = [];
  for (const sh of ships) for (const row of (sh && sh.aboard) || []) { const n = row && row.character && (row.character.$name || row.character.name || row.character.slug); if (n && crew.length < 25) crew.push(n); }
  const names = foes.map((e) => e.ref.name).join(", ");
  await game.currentState.update({ trackers: { "Challenge Meter": null } });
  const label = ("Won the sea battle against " + names).slice(0, 80);
  const award = crew.length ? { label, enemies: crew, minimum_xp: 20 } : { label, challenge: foes.length > 1 ? "hard" : "moderate" };
  let paid;
  try { paid = await scripts.awardXP({ ...award, transaction_key: "sea:" + String(battle || label).slice(0, 50) }); } catch (e) { if (e && e.code) throw e; paid = { tell_them: "No XP paid: " + e.message }; }
  return { names, paid };
}
async function shipBattle(i, game) {
  const scene = await game.currentState.get();
  if (i.action === "start") {
    const party_ship = i.party_ship || (await crewShip(game, scene));
    if (!party_ship || !(i.enemy_ships || []).length) throw new Error("Run Ship Project again with action: start, " + (party_ship ? "" : "party_ship: <the party's Ship>, ") + "enemy_ships: [<the opposing Ship files>], crew_turns: [<everyone taking turns>].");
    return startBattle({ distance_start: 4, distance_max: 6, low_end: "Grappled / boarded", high_end: "Clean escape", ...i, party_ship }, game);
  }
  if (!i.ship) i = { ...i, ship: await crewShip(game, scene) };
  const meters = meterNames(scene);
  const ask = { ship: "<the acting Ship>", crew: "<the gunner or repairer>", attribute: "<intuition, dexterity or muscle>", battle: "<the battle's name, the same for the whole conflict>", meter: "<" + (meters.join(", ") || "a Hull & Rigging Meter") + ">" };
  const lack = ["ship", "crew", "attribute", "battle", "meter"].filter((k) => !i[k]);
  if (lack.length) throw new Error("Run Ship Project again with action: " + i.action + ", " + lack.map((k) => k + ": " + ask[k]).join(", ") + ".");
  const ship = await game.files("Ship").get(i.ship);
  if (!ship) throw new Error(noShipWords("Ship Project", i.ship, await shipsOn()));
  await stopped(ship.$name);
  const crew = await need(game, "Character", i.crew, "Ship Project", "crew");
  const attrNote = !ATTRS.includes(i.attribute) && AS_ATTR[String(i.attribute).toLowerCase()] ? " (" + i.attribute + " read as " + AS_ATTR[String(i.attribute).toLowerCase()] + ")" : "";
  if (attrNote) i = { ...i, attribute: AS_ATTR[String(i.attribute).toLowerCase()] };
  if (!ATTRS.includes(i.attribute)) throw new Error("Run Ship Project again with attribute: intuition, dexterity or muscle (" + i.attribute + " is none of them).");
  const meter = findMeter(scene, i.meter);
  if (!meter) throw new Error("No Meter called " + i.meter + " in the Challenge Meter tracker. Run Ship Project again with meter: " + (meters.length ? meters.join(" or ") : "<a Meter, after action: start>") + ".");
  const bonuses = ship.facility_bonuses || {};
  const aa = (crew.active_attributes || {})[i.attribute] || 0;
  const sign = (n) => (n >= 0 ? "+" + n : String(n));
  const shipChanges = {};
  const notes = [];

  if (i.action === "repair") {
    if (i.attribute === "dexterity") throw new Error("Damage Control uses Intuition or Muscle. Run Ship Project again with attribute: intuition or muscle.");
    if (typeof i.difficulty !== "number") throw new Error("Run Ship Project again with difficulty: <the repair's difficulty>.");
    if (i.emergency_repair) {
      if ((ship.ship_materials || 0) < 1) throw new Error(ship.$name + " has no Ship Materials for Emergency Repair.");
      shipChanges.upgrade_state = takeUse(ship, "workshop", "emergency_repair", i.battle);
      shipChanges.ship_materials = (ship.ship_materials || 0) - 1;
      notes.push("Emergency Repair: 1 Ship Material spent");
    }
    const bonus = bonuses.damage_control || 0;
    const mod = aa + bonus + (i.modifier || 0);
    const r = await game.roll("1d10" + sign(mod), { reason: crew.$name + ": damage control", against: { value: i.difficulty, label: "Difficulty " + i.difficulty } });
    const margin = r.total - i.difficulty;
    const { value, max } = meterNums(meter.entry);
    let next = value;
    if (margin >= 0) {
      next = Math.min(max, value + 1 + Math.floor(margin / 5) + (i.emergency_repair ? 1 : 0));
      await setMeter(game, meter, next);
    }
    if (Object.keys(shipChanges).length) await ship.update(shipChanges);
    return {
      roll: r.total + " vs " + i.difficulty + (bonus ? " (Workshop +" + bonus + ")" : ""),
      meter: i.meter + " " + value + " -> " + next + "/" + max,
      notes,
      tell_them: (margin >= 0 ? crew.$name + " patches the " + ship.$name + ": Hull " + value + " -> " + next + "." : crew.$name + "'s repairs don't hold.") + (attrNote ? " Rolled with " + i.attribute + attrNote + "." : ""),
    };
  }

  // broadside
  const volley = i.volley || "normal";
  const ammo = suppliesOf(ship).ammo;
  const gun = (ship.upgrade_state || {})["gun-deck"];
  const gunWorks = gun && gun.state === "operational";
  let scrap = false;
  let spend = 0;
  if (volley !== "normal") {
    if (!gunWorks || gun.specialization !== volley) throw new Error(ship.$name + "'s Gun Deck has no " + volley + " volley.");
    if (ammo < 2) throw new Error("A " + volley + " volley needs 2 ammo; " + ship.$name + " has " + ammo + ".");
    shipChanges.upgrade_state = takeUse(ship, "gun-deck", volley + "_volley", i.battle);
    spend = 2;
  } else if (ammo < 1) {
    // Scrap shot: one volley per battle (Ship stores and shortages). The Ship's notes remember the battle.
    const mark = "[scrap shot: " + String(i.battle || "").trim().replace(/\s+/g, " ").toLowerCase() + "]";
    const lines = String(ship.notes || "").split("\n");
    if (lines.some((l) => l.trim() === mark)) throw new Error(ship.$name + " has no ammo and already fired its one scrap shot this battle.");
    const kept = lines.filter((l) => !/^\[scrap shot: /.test(l.trim())).concat(lines.filter((l) => /^\[scrap shot: /.test(l.trim())).slice(-2), [mark]);
    shipChanges.notes = kept.join("\n");
    scrap = true;
    notes.push("No ammo: scrap shot at -3, at most 1 Hull shift");
  } else spend = 1;

  const bonus = gunWorks ? bonuses.broadside || 0 : 0;
  const mod = aa + bonus + (i.modifier || 0) + (scrap ? -3 : 0);
  let against;
  let helmName = null;
  if (i.helm) {
    const h = await need(game, "Character", i.helm, "Ship Project", "helm", "No Character sheet: leave helm out and give difficulty.");
    helmName = h.$name;
    const hr = await game.roll("1d10" + sign((h.active_attributes || {}).dexterity || 0), { reason: h.$name + ": evasive helm" });
    against = hr.total;
  } else if (typeof i.difficulty === "number") against = i.difficulty;
  else throw new Error("Run Ship Project again with helm: <the enemy helmsman> or difficulty: <the range difficulty>.");
  const r = await game.roll("1d10" + sign(mod), { reason: crew.$name + ": broadside", against: { value: against, label: helmName ? helmName + " " + against : "Difficulty " + against } });
  const margin = r.total - against;
  const hit = margin >= 0;

  // The target ship: as named, or the ship the Hull Meter is named after (so an Ironclad is never missed).
  const targetName = i.target_ship || (meter.entry && meter.entry.ref && meter.entry.ref.name) || null;
  const target = targetName ? await game.files("Ship").get(targetName) : null;
  if (i.target_ship && !target) throw new Error("No Ship called " + i.target_ship + ". " + SHIP_NEW + " Then run Ship Project again with target_ship: <the enemy Ship file's name>, or leave it out.");
  let result = "miss";
  let condition = null;
  if (hit) {
    if (volley === "disabling") {
      const dm = findMeter(scene, i.distance_meter || "Distance");
      if (!dm || !i.distance_direction) throw new Error("A disabling volley needs the Distance Meter and the direction toward your goal. Run Ship Project again with distance_meter: Distance, distance_direction: <up or down>.");
      const d = meterNums(dm.entry);
      const nd = Math.max(1, Math.min(d.max, d.value + (i.distance_direction === "up" ? 1 : -1)));
      await setMeter(game, dm, nd);
      result = (i.distance_meter || "Distance") + " " + d.value + " -> " + nd;
    } else {
      let shift = 1 + Math.floor(margin / 5) + (volley === "heavy" ? 1 : 0);
      if (scrap) shift = 1;
      if (target && target.ship_type === "Ironclad" && !i.ironclad_exception && volley !== "heavy" && shift > 1) { shift = 1; notes.push("Ironclad: 1 shift"); }
      const { value, max } = meterNums(meter.entry);
      const next = Math.max(1, value - shift);
      await setMeter(game, meter, next);
      result = i.meter + " " + value + " -> " + next + "/" + max;
      if (next === 1 && value > 1 && target) {
        condition = target.$name + " " + (target.condition || "Good") + " -> " + STEP[target.condition || "Good"] + ((target.condition || "") === "Poor" ? " (already Poor: crippled, taking water)" : "");
        const stepped = STEP[target.condition || "Good"];
        await target.update({ condition: stepped });
        await onShipCondition(game, scene, target, stepped);
      }
    }
  }
  // The ammo spent goes through the stores' one writer, in one save with her other changes. The On Ship tracker shows it only
  // when she is the crew's ship (crewShip): another ship's volley never shows there or takes her place in Vessel.
  const now = await game.currentState.get(), mine = spend && (await crewShip(game, now)) === ship.$name;
  if (spend) await addStores(game, ship, { ammo: -spend }, mine ? shipTracker(now, ship) : null, shipChanges);
  else if (Object.keys(shipChanges).length) await ship.update(shipChanges);
  const won = hit && condition ? await winBattle(game, await game.currentState.get(), i.battle) : null;
  const wonText = won ? " The " + won.names + (won.names.includes(",") ? " are" : " is") + " crippled: the sea battle is won. Ship Project ended the Challenge Meter and paid the XP (" + (won.paid.tell_them || "") + "). Run Award XP no more for this battle." : "";
  return {
    battle_over: won ? true : null,
    xp: won ? won.paid.tell_them || null : null,
    run_again: null,
    next_call: won && won.paid.run_again ? won.paid.run_again : null,
    roll: r.total + " vs " + against + (bonus ? " (Gun Deck +" + bonus + ")" : "") + (hit ? " hit" : " miss"),
    result,
    ammo: spend ? ammo + " -> " + (ammo - spend) : "none spent (scrap shot)",
    condition,
    notes,
    tell_them: crew.$name + "'s " + (volley === "normal" ? "broadside" : volley + " volley") + (hit ? " hits: " + result + "." : " misses.") + (condition ? " " + condition + "." : "") + (attrNote ? " Rolled with " + i.attribute + attrNote + "." : "") + wonText,
  };
}

export default defineScript({
  description:
    "Ship facility projects and ship battles. quote: the cost, nothing changed; fund (after the player confirms): pays and makes the project; log_work; install; pause, resume, cancel. Battle: start (once: Distance and Hull & Rigging Meters, initiative); broadside (spends ammo, gunner vs enemy helm or a difficulty, moves the target's Hull Meter); repair. A Hull Meter at 1 steps condition down.",
  beforeNarrationTrigger:
    "A ship facility is priced, paid for, worked on or finished.",
  input: {
    action: { type: "string", enum: ["quote", "fund", "log_work", "install", "pause", "resume", "cancel", "start", "broadside", "repair"], description: "Project: quote to cancel, in the order Build or upgrade a ship facility gives. Battle: start, broadside, repair." },
    ship: { type: "string", optional: true, description: "Leave out for the ship the crew sails. broadside, repair: the acting ship." },
    upgrade: { type: "string", optional: true, description: "Gun Deck, Hull Reinforcement, Rigging and Helm, Workshop, Lookout Station or Infirmary. Omit if one project is open." },
    payer: { type: "string", optional: true, description: "quote/fund: party member paying personally or character carrying the component. Personal payment defaults to the player." },
    sponsor: { type: "string", optional: true, description: "quote/fund: the Faction or Character explicitly sponsoring this project. Use the same sponsor for funding." },
    lead_worker: { type: "string", optional: true, description: "quote/fund: the Character leading the work." },
    worksite: { type: "string", optional: true, description: "quote/fund: the dockyard Location, or the Ship or Ship Compartment where the work happens." },
    specialization: { type: "string", optional: true, enum: ["heavy", "disabling"], description: "Tier III Gun Deck only." },
    confirmed: { type: "boolean", optional: true, description: "fund: true only when the player has accepted the quote." },
    fund_key: { type: "string", optional: true, description: "fund: the fund_key the accepted quote returned." },
    days: { type: "number", optional: true, minimum: 0.01, description: "log_work: work days done in this stretch." },
    worker: { type: "string", optional: true, description: "log_work: who worked (default the lead worker)." },
    start_time: { type: "string", optional: true, description: "log_work: when the stretch began, as the Time tracker says it." },
    end_time: { type: "string", optional: true, description: "log_work: when it ended (default the time now)." },
    compartment: { type: "string", optional: true, description: "install: an existing Ship Compartment of this ship to put the facility in." },
    reason: { type: "string", optional: true, description: "pause/cancel: why, in a few words." },
    party_ship: { type: "string", optional: true, description: "start: the party's Ship file. Leave out for the ship the crew sails." },
    enemy_ships: { type: "array", optional: true, items: { type: "string" }, description: "start: the opposing Ship files." },
    crew_turns: { type: "array", optional: true, items: { type: "string" }, description: "start: everyone who takes Challenge turns (both sides), by name." },
    distance_start: { type: "integer", optional: true, default: 4, minimum: 1, maximum: 10, description: "start: where the Distance Meter begins." },
    distance_max: { type: "integer", optional: true, default: 6, minimum: 2, maximum: 10, description: "start: the Distance Meter's Maximum." },
    low_end: { type: "string", optional: true, default: "Grappled / boarded", description: "start: what Distance 1 means." },
    high_end: { type: "string", optional: true, default: "Clean escape", description: "start: what Distance at its Maximum means." },
    crew: { type: "string", optional: true, description: "broadside, repair: the gunner or repairer (Character name)." },
    attribute: { type: "string", optional: true, description: "broadside: intuition, dexterity or muscle; repair: intuition or muscle; as the method fits. Others read as the nearest." },
    battle: { type: "string", optional: true, description: "broadside, repair: the overall battle's identity (same through chase and boarding), e.g. 'Day 12 Baroque Works chase'." },
    meter: { type: "string", optional: true, description: "broadside: the target's Hull & Rigging Meter record name. repair: your own ship's." },
    target_ship: { type: "string", optional: true, description: "broadside: the enemy Ship's name (for Ironclad and condition)." },
    helm: { type: "string", optional: true, description: "broadside: the enemy helmsman's Character name; their 1d10 + Dexterity opposes." },
    difficulty: { type: "integer", optional: true, description: "broadside with no helm, or repair: the set difficulty." },
    volley: { type: "string", optional: true, enum: ["normal", "heavy", "disabling"], default: "normal", description: "heavy or disabling: the once-per-battle volley of a Tier III Gun Deck with that specialization." },
    distance_meter: { type: "string", optional: true, description: "disabling volley: the Distance Meter record name." },
    distance_direction: { type: "string", optional: true, enum: ["up", "down"], description: "disabling volley: which way the Distance Meter moves toward your goal." },
    ironclad_exception: { type: "boolean", optional: true, description: "true when heavy ordnance, a Season 2+ Technique or an exploited weak spot beats Ironclad." },
    emergency_repair: { type: "boolean", optional: true, description: "repair: declare Emergency Repair (Tier III Workshop, 1 Ship Material)." },
    modifier: { type: "integer", optional: true, description: "Other modifiers (a helm line-up +1, Proficiency, assist)." },
  },
  async run(i, { game }) {
    if (["start", "broadside", "repair"].includes(i.action)) return shipBattle(i, game);
    if (i.action === "quote" || i.action === "fund") {
      const ship = await loadShip(game, i);
      const up = await loadUpgrade(game, i.upgrade);
      const q = await makeQuote(game, i, ship, up);
      const tierName = ["", "I", "II", "III"][q.to];
      const summary = up.$name + " Tier " + tierName + " on the " + ship.$name + ": " + q.row.cost_beri + " Beri, " + q.row.cost_materials + " Ship Materials" + (q.component ? ", " + q.compQty + " " + q.component.$name + (q.carrier ? " from " + q.carrier.$name : "") : "") + ", " + q.row.work_days + " work day(s). Payer: " + q.payerLabel + ". Needs: " + String(q.row.specialist_requirement || "a competent worker").replace(/\.$/, "") + ".";
      const key = ship.$slug + "-" + up.key + "-t" + q.to + "-" + ((ship.project_refs || []).length + 1);
      // The project keeps its historical operation key. Confirmation also identifies the account and quoted costs.
      const fundKey = q.account && [ship.$referenceId, up.$referenceId, q.to, (ship.project_refs || []).length,
        q.account.$fileTypeSlug, q.account.$referenceId, q.row.cost_beri, q.row.cost_materials, q.row.work_days, q.spec,
        q.component ? q.component.$referenceId : "", q.compQty, q.compQty && q.carrier ? q.carrier.$referenceId : ""].join("|");
      if (i.action === "quote") {
        return {
          quote: summary,
          payer: q.payerLabel,
          fund_key: q.problems.length ? null : fundKey,
          from_tier: q.from,
          to_tier: q.to,
          specialization: q.spec,
          problems: q.problems.length ? q.problems : null,
          tell_them: summary + " Once paid, the money is committed: no refund, though work can pause." + (q.problems.length ? " Not possible yet: " + q.problems.join(" ") + " Tell the player in one line what is missing, then play the scene." : " Ask the player to confirm before funding."),
        };
      }
      if (!i.confirmed) throw new Error("The player hasn't confirmed the quote yet. Present the quote and ask; after their yes, run Ship Project again with action: fund, confirmed: true, fund_key: <the quote's fund_key>.");
      if (!i.fund_key || i.fund_key !== fundKey) throw new Error(i.fund_key ? "This quote is out of date. Run Ship Project with action: quote and the same ship, upgrade and payer, and ask the player again." : "Run Ship Project again with fund_key: " + (q.problems.length ? "<the accepted quote's fund_key>" : fundKey) + ".");
      if (!q.lead) throw new Error("Run Ship Project again with lead_worker: <the Character leading the work>.");
      if (q.problems.length) throw new Error(q.problems.join(" ") + " Tell the player in one line what is missing, then play the scene. Money comes only from play. Nothing was changed.");

      const wealth = q.purse ? { amount: q.account.resource_beri || 0 } : q.account.wealth || { amount: 0, debt: 0, currency: "Beri" };
      const beriAfter = wealth.amount - q.row.cost_beri;
      const matsBefore = ship.ship_materials || 0;
      const matsAfter = matsBefore - q.row.cost_materials;
      const funding = { beri_before: wealth.amount, beri_after: beriAfter, materials_before: matsBefore, materials_after: matsAfter };
      const quote = { beri: q.row.cost_beri, materials: q.row.cost_materials, work_days: q.row.work_days, component_quantity: q.compQty, specialist_requirement: q.row.specialist_requirement || "" };

      if (q.compIndex >= 0) {
        const compRow = q.inventory[q.compIndex];
        let compKey = compRow.key;
        if (!compKey) compKey = q.component.$slug + "-" + key;
        const inventory = q.inventory.map((r, index) => index === q.compIndex ? { ...r, key: compKey, quantity: r.quantity - q.compQty } : r);
        await q.carrier.update({ inventory });
        quote.component = q.component;
        quote.component_inventory_key = compKey;
        funding.component_before = compRow.quantity || 0;
        funding.component_after = (compRow.quantity || 0) - q.compQty;
      }

      const proj = await game.files("Ship Project").create({
        name: ship.$name + " - " + up.$name + " - Tier " + q.to + " - " + key,
        project_key: key,
        description: "Paid by " + q.payerLabel + "." + (q.compQty ? " Component supplied by " + q.carrier.$name + "." : ""),
        ship,
        upgrade: up,
        upgrade_key: up.key,
        from_tier: q.from,
        to_tier: q.to,
        ...(!q.purse ? { payer: q.account } : q.compQty ? { payer: q.carrier } : {}),
        lead_worker: q.lead,
        worksite: q.worksite || ship,
        specialization: q.spec,
        status: "building",
        funding_state: "paid",
        quote,
        funding,
        work_log: [],
      }, { folder: "/Rpg-layer/Shipbuilding/Projects" });
      if (!q.purse) await q.account.update({ wealth: { ...wealth, amount: beriAfter } });
      else await q.account.update({ resource_beri: beriAfter, resource_ledger: trimLedger([{ day: ((m) => (m ? Number(m[1]) : null))(/\bday\s+(\d+)/i.exec(String((await game.currentState.get()).time || ""))), key: key, beri: -q.row.cost_beri, entry: (up.$name + " Tier " + q.to + " on the " + ship.$name).slice(0, 300) }, ...(q.account.resource_ledger || [])]) });
      await ship.update({ ship_materials: matsAfter, project_refs: [...(ship.project_refs || []).filter(Boolean), proj] });
      return {
        project: proj.$name,
        paid: q.row.cost_beri + " Beri (" + q.payerLabel + " has " + beriAfter + " left), " + q.row.cost_materials + " Ship Materials (" + matsAfter + " left)" + (q.component ? ", " + q.compQty + " " + q.component.$name + (q.carrier ? " from " + q.carrier.$name : "") : ""),
        tell_them: "Work begins on the " + ship.$name + "'s " + up.$name + " (Tier " + q.to + "): " + q.row.work_days + " work day(s) to go.",
      };
    }

    const { ship, up, proj } = await findProject(game, i);

    if (i.action === "pause") {
      if (proj.status !== "building") throw new Error(proj.$name + " is " + proj.status + ", not building. " + AS_IS);
      await proj.update({ status: "paused", block_reason: i.reason || null });
      return { tell_them: "Work on the " + up.$name + " pauses; the work done and the money paid are kept." };
    }
    if (i.action === "resume") {
      if (proj.status !== "paused") throw new Error(proj.$name + " is " + proj.status + ", not paused. " + AS_IS);
      await proj.update({ status: "building", block_reason: null });
      return { tell_them: "Work on the " + up.$name + " resumes: " + proj.work_days_remaining + " day(s) left." };
    }
    if (i.action === "cancel") {
      await proj.update({ status: "cancelled", block_reason: i.reason || null });
      return { tell_them: "The " + up.$name + " project is cancelled." + (proj.funding_state === "paid" ? " What was paid is not refunded." : "") };
    }

    if (i.action === "log_work") {
      if (proj.status !== "building") throw new Error(proj.$name + " is " + proj.status + "; only a building project takes work. " + AS_IS);
      if (!i.days) throw new Error("Run Ship Project again with action: log_work, days: <work days done in this stretch>.");
      const worker = i.worker ? await game.files("Character").get(i.worker) : proj.lead_worker ? await game.files("Character").get(proj.lead_worker) : null;
      if (!worker) throw new Error(i.worker ? "No Character called " + i.worker + ". Run Ship Project again with worker: <who did the work>." : "Run Ship Project again with worker: <who did the work>.");
      const scene = await game.currentState.get();
      const end = i.end_time || scene.time || "";
      const start = i.start_time || end;
      if (!start) throw new Error("Run Ship Project again with start_time: <when the work began> and end_time: <when it ended>, as the Time tracker says them.");
      const key = (start + "|" + worker.$slug).toLowerCase();
      const log = proj.work_log || [];
      if (log.some((w) => String(w.key).toLowerCase() === key)) throw new Error("That stretch of work (" + start + ", " + worker.$name + ") is already logged. Tell the player that work is counted, then play the scene. Nothing was changed.");
      for (const other of (ship.project_refs || []).filter(Boolean)) {
        if (other === proj || !OPEN.includes(other.status)) continue;
        if ((other.work_log || []).some((w) => String(w.key).toLowerCase() === key)) throw new Error(worker.$name + " already worked on " + other.$name + " in that stretch. Tell the player that work is counted, then play the scene. Nothing was changed.");
      }
      await proj.update({ work_log: [...log, { key, start_time: start, end_time: end || start, duration_days: i.days, worker }] });
      const done = (proj.work_days_completed || 0) >= ((proj.quote && proj.quote.work_days) || 0);
      if (done) await proj.update({ status: "completing" });
      return {
        progress: proj.work_days_completed + " of " + proj.quote.work_days + " day(s)",
        tell_them: done ? "The " + up.$name + " work is finished: run install." : "Work logged: " + proj.work_days_remaining + " day(s) left on the " + up.$name + ".",
      };
    }

    // install
    const all = ship.upgrade_state || {};
    const cur = all[up.key] || null;
    let location = null;
    let made = null;
    if (i.compartment) {
      location = await game.files("Ship Compartment").get(i.compartment);
      if (!location) throw new Error("No Ship Compartment called " + i.compartment + ".");
    } else if (proj.location) {
      location = await game.files("Ship Compartment").get(proj.location);
    } else if (cur && cur.location) {
      location = await game.files("Ship Compartment").get(cur.location);
    }
    for (const stored of [proj.location, cur && cur.location]) {
      if (!stored) continue;
      const st = await game.files("Ship Compartment").get(stored);
      if (!st) throw new Error("A compartment stored for this project can't be found. Nothing was changed.");
      const stOwn = st.ship ? await game.files("Ship").get(st.ship) : null;
      if (!stOwn || stOwn.$id !== ship.$id) throw new Error("The stored compartment " + st.$name + " is not part of the " + ship.$name + ". Nothing was changed.");
    }
    if (location) {
      const own = location.ship ? (await game.files("Ship").get(location.ship)) : null;
      if (!own || own.$id !== ship.$id) throw new Error(location.$name + " is not a compartment of the " + ship.$name + ". Give one of its own compartments, or leave compartment out. Nothing was changed.");
    }
    if (proj.status !== "completing") {
      if (proj.status === "building" && (proj.work_days_remaining || 0) <= 0) await proj.update({ status: "completing" });
      else throw new Error(proj.$name + " is " + proj.status + " with " + (proj.work_days_remaining || 0) + " work day(s) left. Tell the player how many work days are left, then play the scene. Nothing was changed.");
    }
    if (cur && cur.last_project_key === proj.project_key && cur.tier === proj.to_tier) {
      await proj.update({ status: "completed" });
      return { tell_them: "The " + up.$name + " was already installed; the project is marked complete." };
    }
    const curTier = cur ? cur.tier || 0 : 0;
    if (curTier !== proj.from_tier) {
      await proj.update({ status: "blocked", block_reason: "Installed tier is " + curTier + ", expected " + proj.from_tier + "." });
      return { blocked: true, tell_them: "The " + up.$name + " can't be installed: the ship's facility is Tier " + curTier + ", not " + proj.from_tier + ". The project is blocked. Tell the player in one line, then play the scene." };
    }

    if (!location && up.requires_enclosed_room) {
      const deck = DECK[up.suggested_deck_type] || up.suggested_deck_type || "Other";
      location = await game.files("Ship Compartment").create({
        name: ship.$name + " - " + up.$name,
        ship,
        deck_type: deck,
        description: "The " + ship.$name + "'s " + up.$name.toLowerCase() + ", built by the crew.",
      }, { folder: "/Rpg-layer/Ship Compartments" });
      made = location.$name;
    }
    const locs = (ship.ship_locations || []).slice();
    const sameLoc = (l) => !!l && (typeof l === "object" ? (l.referenceId === location.$referenceId || l.referenceId === location.$id || l.slug === location.$slug) : (l === location.$slug || l === location.$id || l === location.$referenceId));
    if (location && !locs.some(sameLoc)) locs.push(location);

    const entry = { ...(cur || {}), definition: up, tier: proj.to_tier, state: "operational", specialization: proj.specialization || "none", last_project_key: proj.project_key };
    if (location) entry.location = location;
    await ship.update({ upgrade_state: { ...all, [up.key]: entry }, ship_locations: locs });
    await proj.update({ status: "completed", location: location || null });
    return {
      installed: up.$name + " Tier " + proj.to_tier + (proj.specialization && proj.specialization !== "none" ? " (" + proj.specialization + ")" : ""),
      new_compartment: made,
      tell_them: "The " + ship.$name + "'s " + up.$name + " is now Tier " + proj.to_tier + " and working." + (made ? " A new space aboard: " + made + "." : ""),
    };
  },
});
