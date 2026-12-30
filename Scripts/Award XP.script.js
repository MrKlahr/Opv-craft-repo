// $craft {"referenceId":"01a1e336-1307-794c-a046-e6a2bac1687b","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
// Award XP to the whole Party (campaign procedure "Award XP and advance";
// Valor Rules - GM Guide p103: Flunky 5, Soldier 20, Swarm 35, Elite 50, Master 200 XP x enemy level;
// Challenge XP x the receiver's level: minor 5, easy 15, moderate 20, hard 25).
//
// The pace (8 Dec 2026): about one level an island. A season of eight episodes with its fights pays a little over one level.
// A fight pays by the foes beaten (11 Dec 2026): everyone who fought gets the same share of what the foes were worth (rate x
// the foe's level), whatever their own level, so a lower level catches up. One fight pays a sheet at most FIGHT_CAP x its level
// (one level's worth: the next level needs 100 x level). Challenges, episodes and seasons are paid by the receiver's own level.
const XP_PER_LEVEL = { flunky: 2, soldier: 10, swarm: 15, normal: 25, elite: 25, master: 100, summon: 25 };
const FIGHT_CAP = 100;
// A defeat pays a quarter of the share, rounded up, at most 5% of each fighter's next level.
const DEFEAT_CAP = 5;
const CHALLENGE_XP = { minor: 5, easy: 15, moderate: 20, hard: 25 };
// Closing a story unit (campaign rule "Run the Arc and the Adventures"), x party level.
// A closed season (arc) pays 25 a level, like one episode with a fight, to each by their own level (8 Dec 2026, turn b1ff7c29:
// 100 a level of the party's best was a whole level on top of the season's episodes, and three and a half levels for a level 3 crewmate).
// A timeskip pays the same as a season for each half year of training (its own value, so it is never taken for a season).
const UNIT_XP = { incident: 5, "minor-adventure": 10, "major-adventure": 20, arc: 25, timeskip: 25 };
const ARC_EXTRA_CONDITION_XP = 5;
// A dream milestone (Character.dream_milestones): 50 XP x the dreamer's level, once (transaction key "dream:<who>:<key>").
const DREAM_XP = 50;

// Who is away: a Split Party row, unless its Whereabouts & Task starts "With the party" (the reading of splitNames in
// opv-tests/shared-where.js). A fight is shared by those who fought: a Party member with such a row gets no share of it,
// unless they stand in the scene as an ally who fought. Their names go to away, and the result says them.
const splitNames = scene => new Set((scene.trackers?.find(t => t.name === "Split Party")?.fields || [])
  .flatMap(f => f.entries || []).filter(e => !e.fields?.some(f => f.label === "Whereabouts & Task" && /^with the party/i.test(f.text || "")))
  .map(e => String(e.ref?.name || "").toLowerCase()));
function partyNames(scene, combat, away) {
  const names = [], apart = combat ? splitNames(scene) : new Set(), left = [];
  for (const p of scene.people) {
    if (p.isPlayer && !names.includes(p.name)) names.push(p.name);
  }
  const partyTracker = scene.trackers.find((t) => t.name === "Party");
  if (partyTracker) {
    for (const field of partyTracker.fields) {
      if (field.kind === "records" && field.label !== "Player faction") {
        for (const entry of field.entries || []) {
          const n = entry.ref && entry.ref.name;
          if (!n || names.includes(n)) continue;
          if (apart.has(n.toLowerCase())) left.push(n); else names.push(n);
        }
      }
    }
  }
  // Keep the player and Party defaults. Only participating allies join the fight award.
  const fighters = combat && scene.trackers.find(t => t.name === "Valor combat")?.fields.find(f => f.kind === "order")?.entries;
  for (const p of scene.people) {
    if (fighters?.length && !fighters.some(e => e.name === p.name)) continue;
    const t = p.file && (p.file.fileTypeSlug || p.file.$fileTypeSlug);
    if (p.side === "ally" && !p.of && (!t || t === "character") && p.file && !names.includes(p.name)) names.push(p.name);
  }
  away.push(...new Set(left.filter((n) => !names.includes(n))));
  return names;
}

// Sheets are slow to open: pay CHUNK people at a time while the run has time left (a run gets 3 seconds).
const CHUNK = 2, BUDGET_MS = 1700, MAX_PAID = 24; // a run saves at most 30 files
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
function campaignDay(time) {
  const number = time && typeof time === "object" ? time.day : null;
  if (Number.isInteger(number)) return number;
  const m = /\bday\s+(\d+)/i.exec(String(time || ""));
  return m ? Number(m[1]) : 0;
}
function defaultAwardKey(label, scene, day) {
  const loc = scene.place;
  const place = (loc && ((loc.file && (loc.file.referenceId || loc.file.slug)) || loc.name)) || "here";
  const raw = String(place).toLowerCase() + "|" + label.trim().toLowerCase();
  let hash = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) hash = Math.imul(hash ^ raw.charCodeAt(i), 0x01000193);
  return "award-" + day + "-" + (hash >>> 0).toString(36);
}
// An ID key is never cut: a long one is shortened to its start plus a hash, the same every time.
function keyOf(k) {
  const s = String(k || "").trim();
  if (s.length <= 60) return s;
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return s.slice(0, 50).trimEnd() + "-" + (h >>> 0).toString(36);
}
// Ego growth (5 Dec 2026, root fix): a won fight grows each Ego a paid winner holds equipped (ego_growth milestones) when a
// named foe of the Ego's level or higher was beaten: Transform with grow, which allows one growth a day. The win is the
// milestone, and Award XP is what every win runs (Fight runs it itself), so the GM never has to notice it. Story milestones
// outside a fight stay with the GM (Transform with grow).
const NAMED_FOE = ["normal", "elite", "master"];
const BOSS_RANK = ["boss", "saga-boss", "legend"];
function posterRank(foe, type, level, xp) {
  return [Number(type === "master" || BOSS_RANK.includes(foe.threat_rank)), level, xp];
}
function higherRank(a, b) {
  const firstDifference = a.findIndex((value, i) => value !== b[i]);
  return firstDifference >= 0 && a[firstDifference] > b[firstDifference];
}
async function growEgos(game, sheets, top, day, started) {
  const out = [], seen = new Set();
  if (!top || !top.level) return out;
  for (const c of sheets) {
    const eq = c.equipped || {};
    for (const r of [eq.weapon, eq.offhand, eq.worn, ...(Array.isArray(eq.accessories) ? eq.accessories : [])]) {
      if (!r || (r.fileTypeSlug || r.$fileTypeSlug) !== "ego") continue;
      const id = r.slug || r.$slug || r.$name || r.name;
      if (!id || seen.has(id)) continue;
      seen.add(id);
      if (out.length >= 3 || Date.now() - started > 2200) return out;
      const e = await game.files("Ego").get(id);
      if (!e || e.ego_growth !== "milestones" || (e.item_level || 1) > top.level) continue;
      try {
        const g = await scripts.transform({ character: e.$name, grow: true, milestone: trimText("Won with " + c.$name + " against " + top.name + " (level " + top.level + ")", 120), day: "Day " + day });
        out.push({ text: trimText(g.tell_them, 160), name: g.ego, levels: g.level, foe: top.name });
      } catch (err) { if (err && err.code) throw err; }
    }
  }
  return out;
}
// A season pays once, whoever asks: World Update (through Plan Season) or the GM, with whatever key. Its key is made here
// from its Arc's id, and the mark Season remembers the payment (paid), since the list of awards keeps only the last 16.
// null: no season on record, or its file is gone. dropped: it pays nothing. over: it may be paid.
async function seasonDue(game) {
  const marks = ((await memoFile(game, false)) || {}).marks || {}, fin = marks["Season finale"], own = marks.Season || fin;
  if (!own || !own.arc) return null;
  const key = "arc:" + own.arc, paid = Boolean(own.paid || (fin && fin.arc === own.arc && fin.closed));
  if (paid) return { key, paid };
  const arcs = game.files("Arc"), a = (await arcs.get({ referenceId: own.arc, fileTypeSlug: "arc" })) || (own.name ? await arcs.get(own.name) : null), eps = (a && a.episodes) || [];
  return a && { key, name: a.$name, dropped: a.status === "abandoned", over: a.status === "resolved" || (eps.length > 0 && eps.every((e) => e.status === "played")) };
}
async function saveAward(game, recent, facts, label, remaining, fight) {
  await saveJob(game, "Awards", { completed: recent.slice(0, 16),
    pending: remaining.length ? facts : null,
    ...(remaining.length && fight ? { fight } : {}),
    label: remaining.length ? label : null, remaining });
}

// SHARED:AI_TRIM:BEGIN (edit opv-tests/shared-ai.js) trimText: one line, cut to n characters with "…".
const trimText = (x, n) => { const t = String(x == null ? "" : x).replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t; };
// SHARED:AI_TRIM:END
// SHARED:PARTY_LEVEL:BEGIN (edit opv-tests/shared-party.js, then sync-shared.py) partyLevel: the highest level of the player's character and the Party tracker's members; opened = sheets already open (not opened again).
async function partyLevel(game, scene, opened) {
  const names = [], have = (opened || []).filter(Boolean);
  for (const p of scene.people || []) if (p.isPlayer && !names.includes(p.name)) names.push(p.name);
  const t = (scene.trackers || []).find((x) => x.name === "Party");
  for (const f of (t && t.fields) || []) if (f.kind === "records" && f.label !== "Player faction") for (const e of f.entries || []) { const n = e.ref && e.ref.name; if (n && !names.includes(n)) names.push(n); }
  const known = (n) => have.find((c) => [c.$name, c.$slug].some((x) => String(x || "").toLowerCase() === String(n).toLowerCase()));
  const pc = names.length ? null : await game.playerCharacter();
  const todo = names.filter((n) => !known(n)).slice(0, 8);
  const more = todo.length ? await game.files("Character").getMany(todo) : [];
  const levels = names.map(known).concat(more, [pc]).filter(Boolean).map((c) => c.level || 0);
  return Math.max(0, ...levels);
}
// SHARED:PARTY_LEVEL:END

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
// SHARED:CARDSTAMP:BEGIN
// A red ink stamp across the document's foot, tilted, slammed on. Only the scripts whose card stamps carry this block.
const kStamp = (t) => kT(t, "#9b1c1c", "absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards");
// SHARED:CARDSTAMP:END
// SHARED:CARDNOTE:BEGIN
// A label and its value on one row, in the kit's parchment (where a stock Facts box stood).
const kLine = (l, v) => kS({ direction: "horizontal", gap: "sm", className: "flex-nowrap" }, [kT(l, "#a8956b", "w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"), kT(v, "#f1e6cf", "flex-1 min-w-0 text-sm")]);
// SHARED:CARDNOTE:END
// SHARED:CARDLOG:BEGIN
// The ship's log (log.png, 288 x 176, a ruled page in a ring-bound book): e small at the head, the entry t (two lines at
// most), who it went to w, the sum b large in red ink; a stamp st on the empty lines at the foot.
const kLog = (e, t, w, b, st) => kS({ gap: "none", bgImage: KA + "461f81c6-ed9d-44bf-a2ec-554adc02846a", className: "relative self-center w-72 h-44 shrink-0 pl-12 pr-12 pt-3" }, [
  kT(e, "#5a3a1a", "truncate text-xs tracking-widest uppercase"),
  kT(t, "#2b1a0e", "line-clamp-2 text-base font-serif font-bold italic leading-5"),
  kT(w, "#3a2414", "truncate text-xs italic"),
  kT(b, "#7a2e0e", "text-2xl font-serif font-bold"),
  st ? kStamp(st) : null]);
// SHARED:CARDLOG:END
export default defineScript({
  description:
    "Pays XP to the Party and every ally with a sheet in the scene, and says who can level up. Combat XP for defeated enemies is shared by those there: a Party member away on Split Party gets none. A foe Fight paid that day is left out. Challenge and unit XP (a played episode, a timeskip) go by own level. Give a stable transaction_key per win; while run_again is set, run it again with only that key.",
  beforeNarrationTrigger:
    "The party wins outside Fight and Ship Project (both pay their own), resolves a Challenge scene or reaches a story goal.",
  input: {
    label: { type: "string", optional: true, description: "What the XP is for, e.g. 'Defeated the Alabasta smugglers'. Cut to 80 characters." },
    enemies: {
      type: "array",
      items: { type: "string" },
      optional: true,
      description: "Each defeated, routed or overcome enemy, by name or slug (one entry each, up to 25).",
    },
    challenge: {
      type: "string",
      enum: ["minor", "easy", "moderate", "hard"],
      optional: true,
      description: "Challenge or goal, x own level: minor 5 (small obstacle), easy 15 (1 Meter), moderate 20 (2-3), hard 25 (4+, boss).",
    },
    unit: {
      type: "string",
      enum: ["incident", "minor-adventure", "major-adventure", "arc", "timeskip"],
      optional: true,
      description: "A played episode (incident, minor-adventure), a season you resolved by hand (arc) or a timeskip.",
    },
    extra_conditions: { type: "integer", optional: true, minimum: 0, maximum: 10, description: "Arc only: resolution conditions met beyond the first (+5 XP x level each)." },
    clean: { type: "boolean", optional: true, description: "Unit XP +25%: the goal was met cleanly or cleverly." },
    roleplay: { type: "boolean", optional: true, description: "Unit XP +25%: strong roleplay or a bond moment." },
    skipped: { type: "boolean", optional: true, description: "Unit XP -25%: the unit was mostly skipped past." },
    minimum_xp: {
      type: "integer",
      optional: true,
      minimum: 0,
      maximum: 100,
      description: "Minimum XP per character for a significant fight (15-25). Leave out for a trivial skirmish.",
    },
    who: {
      type: "array",
      items: { type: "string" },
      optional: true,
      description: "Who to pay. Default: the Party and every ally with a sheet in the scene; with enemies, not those away on Split Party.",
    },
    party_level: { type: "integer", optional: true, minimum: 1, maximum: 30, description: "Leave out: the highest level of the Party is read from their sheets." },
    day: { type: "integer", optional: true, minimum: 0, description: "Leave out: the day is read from the Time tracker." },
    party_size: { type: "integer", optional: true, minimum: 1, description: "Leave out: how many share the combat XP (default everyone paid)." },
    dream_step: { type: "string", optional: true, description: "A dream milestone key of the one character in who. Pays 50 XP x their level once and marks it done." },
    transaction_key: { type: "string", optional: true, description: "ID of the actual win. Reuse it after the first call or on retry. A different qualifying win gets a new ID." },
  },
  async run({ label, enemies, challenge, unit, extra_conditions, clean, roleplay, skipped, minimum_xp, who, party_level, party_size, day, transaction_key, dream_step }, { game }) {
    const started = Date.now();
    const scene = await game.currentState.get();
    if (label) label = trimText(label, 80);
    if (transaction_key) transaction_key = keyOf(transaction_key);
    let dreamer = null, dreamMs = null;
    if (dream_step) {
      if (!who || who.length !== 1) throw new Error("A dream milestone pays one character. Run Award XP again with who: [\"<the dreamer>\"] and dream_step: \"" + dream_step + "\".");
      dreamer = await game.files("Character").get(who[0]);
      if (!dreamer) throw new Error("No Character called " + who[0] + ". Run Award XP again with who: [\"<the dreamer's exact name>\"] and dream_step: \"" + dream_step + "\".");
      const list = dreamer.dream_milestones || [];
      dreamMs = list.find((m) => String(m.key).toLowerCase() === String(dream_step).toLowerCase()) || null;
      if (!dreamMs) throw new Error(dreamer.$name + " has no dream milestone " + dream_step + "." + (list.length ? " Run Award XP again with who: [\"" + dreamer.$name + "\"] and dream_step: \"" + list[0].key + "\". Keys: " + list.map((m) => m.key).join(", ") + "." : " They have no dream milestones."));
      // One key per milestone, whatever the caller passes: a hash of the full name and key, so long keys never collide.
      let h = 2166136261;
      for (const ch of dreamer.$referenceId + "|" + dreamMs.key) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
      transaction_key = "dream:" + String(dreamer.$name).slice(0, 30) + ":" + h.toString(36);
      if (dreamMs.done) return { duplicate: true, transaction_key, already_paid: dreamer.$name + " already reached: " + dreamMs.step, tell_them: dreamer.$name + " was already paid for this dream step. Nothing changed.", next_call: null, run_again: null };
      label = label || trimText("Dream: " + dreamMs.step, 80);
    }
    const due = unit === "arc" && !dream_step ? await seasonDue(game) : null;
    if (due) transaction_key = due.key;
    const state = (await readJob(game, "Awards")) || { completed: [], pending: null };
    const recent = state.completed;
    const saved = state.pending;
    // One fight pays its XP once (7 Dec 2026, FEAT-47; turn 423ff87c: the GM paid a won fight by hand while Fight's close
    // was still waiting, and the resumed close paid again). Fight's close pays under "<Fight ID>-close". An award counts
    // as that fight's own when it has that key, or when it is paid for foes or as a fight (enemies, incident, minimum_xp)
    // while the won fight's close waits in Script Memory (fight.now.close). Its receipt carries the Fight ID (note), and
    // a second award for the same fight is answered as already paid. Awards made in the middle of a fight are not the
    // fight's own: they keep their own key.
    // After the close: the fight's receipt also keeps its day and its foes' names (day, foes). An award that is not a
    // fight's own leaves out a named foe a fight of the same day paid: a Character, or a Monster file of a named kind
    // (single, below). That fight's troops are left out with it, unless the award also names a named foe no fight of the
    // day paid: then it is another fight, and its troops are a new gang.
    // With nothing else to pay it is answered as already paid. Fight's own award is never checked, so a rematch in Fight
    // pays. A lost fight keeps no names.
    const trackedFight = scene.trackers.find(t => t.name === "Valor combat")?.fields.find(f => f.label === "Fight ID")?.text;
    const close = dream_step ? null : (await memoRead(game, "fight", "now"))?.close;
    const fightId = close?.id || trackedFight;
    const waiting = (close?.lost || close?.enemies?.length) &&
      ((enemies?.length && (close.lost || !challenge)) || (!challenge && (unit === "incident" || (!unit && minimum_xp))));
    // An empty call (turn 098824c8: sent eleven times) finishes the open award, else pays the oldest episode still owed: the call Plan
    // Season kept. An episode paid by hand without its key gets that key, so it is never owed again.
    const empty = [label, enemies, challenge, unit, extra_conditions, clean, roleplay, skipped, minimum_xp, who, party_level, party_size, day, transaction_key, dream_step].every((x) => x == null || x === false);
    const byHand = !transaction_key && unit && /^episode (\d+)\b/i.exec(label || "");
    if (empty && saved) transaction_key = saved[0];
    else if (byHand || (empty && !close)) {
      const marks = ((await memoFile(game, false)) || {}).marks || {}, owed = marks["Episode settlement"], me = scene.people.find((p) => p.isPlayer);
      if (owed?.calls && owed.arc === marks.Season?.arc) {
        const sheet = empty && me?.file && await game.files("Character").get(me.file), paid = [...recent.map((a) => a.text), ...((sheet && sheet.advancement_history) || []).map((h) => h.transaction_key)];
        const call = Object.entries(owed.calls).sort((x, y) => x[0] - y[0]).filter(([n]) => empty || n === byHand[1]).map(([, c]) => /^Run Award XP with unit (\S+), label (.+) and transaction_key (\S+)\.$/.exec(c)).find((m) => m && (!empty || !paid.includes(keyOf(m[3]))));
        if (call) { transaction_key = keyOf(call[3]); if (empty) [, unit, label] = call; }
      }
    }
    const sameFight = fightId && (transaction_key === keyOf(fightId + "-close") || waiting) ? String(fightId).slice(0, 40) : null;
    // Fight saves the lost close before calling us. Only Fight can settle it. A stray manual
    // award must not give full XP or take the receipt before the crew gets its share.
    if (sameFight && close?.lost && (!close.saw || close.bonds || !close.label || !close.enemies || !close.who?.length || transaction_key !== keyOf(fightId + "-close"))) {
      return { next_call: "Run Fight.", tell_them: "The crew lost. Run Fight to finish the award." };
    }
    const explicit = Boolean(transaction_key);
    day = day ?? campaignDay(scene.time);
    const requested = transaction_key || (label && defaultAwardKey(label, scene, day));
    const key = saved && sameFight && sameFight === state.fight ? saved[0] : requested;
    if (!key) throw new Error("Name the award. Run Award XP again with label: \"<what was won>\" and enemies, challenge or unit." + (saved ? " Or finish the open award: Run Award XP again with transaction_key: \"" + saved[0] + "\"." : ""));
    if (due && !(saved && saved[0] === key)) {
      if (due.dropped) return { transaction_key: key, tell_them: "This season was dropped: it pays no season XP. Its wins and episodes were paid as they came.", next_call: null, run_again: null };
      if (!due.paid && !due.over) throw new Error(due.name + " is still being played: nothing is paid now. Run World Update with season true after its last episode: that pays the season. For a timeskip, run Award XP with unit: \"timeskip\".");
    }
    if ((due && due.paid) || recent.some((item) => item.text === key || (sameFight && item.note === sameFight))) return { duplicate: true, transaction_key: key, already_paid: "This award was already completed.", tell_them: "This award was already paid. Nothing changed.", next_call: null, run_again: null };
    if (saved && saved[0] !== key) throw new Error("Another award is still being paid. Run Award XP again with transaction_key: \"" + saved[0] + "\". Then run this one.");
    const awardFight = saved ? state.fight : sameFight;
    let names;
    let perPerson;
    let challengeXP;
    let unitXP;
    let ownRate = 0; // the story XP for one level: each is paid by their own level
    let arc = false; // a closed season or a timeskip: 3 Kit points each
    let foes = { f: [], min: 0, n: [] }; // the beaten foes as [rate, level], the least a fight pays each, and their names
    let preloaded = null;
    let combatTotal = 0;
    let top = null; // the strongest named foe beaten: an Ego of its level or lower grows
    let featured = null;
    const enemyLines = [];
    const said = [];
    if (saved) {
      [ , day, party_level, party_size, perPerson, challengeXP, unitXP, combatTotal, top, featured, ownRate = 0, arc = false, foes = { f: [], min: 0 }] = saved;
      label = state.label;
      // A resumed award may correct its recipients: who replaces the names still to pay (anyone paid is never paid twice).
      names = !foes.lost && who && who.length ? [...new Set(who)] : state.remaining;
    } else {
      if (sameFight && close?.lost) {
        foes.lost = true;
        label = close.label;
        enemies = close.enemies;
        who = close.who;
        unit = challenge = party_size = null;
      }
      if (!label) throw new Error("A new award needs its label. Run Award XP again with label: \"<what was won>\" and the same enemies, challenge or unit.");
      const away = [];
      // A Party member who turned on the player (friendly fire, Script Memory fight.ff) is a foe in this fight: no share.
      const ff = enemies?.length && await memoRead(game, "fight", "ff"), turned = (ff && ff.id === fightId && ff.t) || [];
      names = [...new Set(who && who.length ? who : partyNames(scene, enemies?.length, away))].filter((n) => !turned.some((e) => (e.names.includes(n) || e.row === n.toLowerCase()) && scene.people.some((p) => e.names.includes(p.name) && p.side === "enemy")));
      if (away.length) said.push("Not here, so no share: " + away.join(", ") + ".");
      if (!names.length) throw new Error("Nobody to pay: no Party tracker and no names. Run Award XP again with who: [\"<each name>\"].");
      party_size = party_size || names.length;
      if (!party_level) {
        preloaded = [...(await game.files("Character").getMany(names.slice(0, CHUNK)))];
        party_level = (await partyLevel(game, scene, preloaded)) || 1;
      }
      if (enemies && enemies.length > 25) { said.push("Only the first 25 enemies count; " + (enemies.length - 25) + " more were left out."); enemies = enemies.slice(0, 25); }
      if (enemies && enemies.length) {
        const monsters = await game.files("Monster").getMany(enemies);
        const missing = [];
        monsters.forEach((m, i) => {
          if (!m) missing.push(enemies[i]);
        });
        const charHits = missing.length ? await game.files("Character").getMany(missing) : [];
        const charactersByInput = new Map(missing.map((name, k) => [name, charHits[k]]));
        const unknown = missing.filter((n) => !charactersByInput.get(n));
        if (unknown.length && !foes.lost) {
          const rest = enemies.filter((n) => !unknown.includes(n));
          throw new Error("No Monster or Character named " + unknown.join(", ") + ". Nothing was paid. Run Award XP again with enemies: " + JSON.stringify(rest) + (rest.length ? "" : " left out") + " and minimum_xp: 20 for a significant fight against them.");
        }
        // A named foe is a Character, or a Monster file of a named kind (NAMED_FOE) that is not a generic one: the rest are troops.
        const single = (m) => NAMED_FOE.includes(String(m.npc_type || "normal")) && !(m.keywords || []).includes("generic");
        const named = enemies.map((n, i) => (monsters[i] ? (single(monsters[i]) ? monsters[i].$name : null) : charactersByInput.get(n)?.$name)).filter(Boolean);
        const paidToday = sameFight ? [] : recent.filter((r) => r.foes && r.day === day && named.some((n) => r.foes.includes(n))).flatMap((r) => r.foes);
        const newFight = named.some((n) => !paidToday.includes(n));
        const before = [];
        for (let i = 0; i < enemies.length; i++) {
          let foe = monsters[i];
          let where = "Monster";
          if (!foe) {
            foe = charactersByInput.get(enemies[i]) || null;
            where = "Character";
          }
          if (!foe && foes.lost) continue; // An unresolved troop adds no value and cannot block recovery.
          if (paidToday.includes(foe.$name) && (where === "Character" || single(foe) || !newFight)) { if (!before.includes(foe.$name)) before.push(foe.$name); continue; }
          const type = String(foe.npc_type || "normal");
          const rate = XP_PER_LEVEL[type] || XP_PER_LEVEL.normal;
          if (!XP_PER_LEVEL[type]) said.push(foe.$name + " has npc_type " + type + ": paid as normal.");
          const level = foe.level || 1;
          const xp = rate * level;
          const candidate = { name: foe.$name, level, rank: posterRank(foe, type, level, xp) };
          if (!featured || higherRank(candidate.rank, featured.rank)) featured = candidate;
          if (NAMED_FOE.includes(type) && (!top || level > top.level || level === top.level && higherRank(candidate.rank, top.rank))) top = candidate;
          combatTotal += xp;
          foes.f.push([rate, level]);
          if (!foes.lost && !foes.n.includes(foe.$name)) foes.n.push(foe.$name);
          enemyLines.push(foe.$name + " (" + type + " level " + (foe.level || 1) + ", " + where + "): " + xp + " XP");
        }
        if (before.length) {
          const line = before.join(", ") + (before.length > 1 ? " were" : " was") + " already paid for with the fight on Day " + day + ".";
          if (!foes.f.length && !challenge && !unit && !dream_step) return { duplicate: true, transaction_key: key, already_paid: line, tell_them: line + " Play the scene.", next_call: null, run_again: null };
          said.push(line);
          if (!foes.f.length) minimum_xp = 0; // the least a fight pays belongs to the fight that was paid
        }
      }

      challengeXP = challenge ? CHALLENGE_XP[challenge] * party_level : 0;
      perPerson = Math.max(Math.ceil(combatTotal / party_size), minimum_xp ?? 0);
      if (foes.lost) {
        perPerson = Math.max(1, Math.ceil(combatTotal / party_size / 4));
        top = featured = null; // No victory poster or Ego growth.
      } else foes.min = minimum_xp ?? 0;
      unitXP = 0;
      if (unit) {
        let base = UNIT_XP[unit] * party_level;
        if (unit === "arc" && extra_conditions) base += ARC_EXTRA_CONDITION_XP * party_level * extra_conditions;
        const factor = 1 + (clean ? 0.25 : 0) + (roleplay ? 0.25 : 0) - (skipped ? 0.25 : 0);
        unitXP = Math.ceil(base * factor);
        ownRate = (base * factor) / party_level;
        arc = unit === "arc" || unit === "timeskip";
      }
    }
    if (dreamMs && !saved) unitXP += DREAM_XP * (dreamer.level || 1);
    const awardEach = perPerson + challengeXP + unitXP;
    // What one sheet gets: the fight's equal share, at most one level's worth; the other parts by that sheet's own level.
    const combatOf = (c) => Math.min(perPerson, (foes.lost ? DEFEAT_CAP : FIGHT_CAP) * (c.level || 1));
    const challengeOf = (c) => (challengeXP ? Math.ceil((challengeXP / party_level) * (c.level || 1)) : 0);
    const arcShown = ownRate ? Math.ceil(ownRate * party_level) : 0;
    const storyOf = (c) => (ownRate ? Math.ceil(ownRate * (c.level || 1)) + (unitXP - arcShown) : unitXP);
    if (awardEach <= 0) throw new Error("Nothing to award. Run Award XP again with label: \"" + label + "\" and enemies, challenge (minor, easy, moderate or hard), unit or minimum_xp.");

    const paidAll = [], paidSheets = [];
    const shownAll = [];
    const readyAll = [];
    const already = [];
    // The amount and recipient list are fixed once, before the first payment.
    // Pay CHUNK people at a time while time is left; every recipient of a chunk must exist before anyone in it is paid.
    let at = 0, slowest = 0;
    while (at < names.length) {
      const t0 = Date.now();
      const batch = names.slice(at, at + CHUNK);
      const sheets = at === 0 && preloaded ? preloaded : await game.files("Character").getMany(batch);
      const unknown = batch.filter((n, k) => !sheets[k]);
      if (unknown.length && at > 0) break; // save the people already paid before retrying this batch
      if (unknown.length && !foes.lost) {
        if (saved) await saveAward(game, recent, [key, day, party_level, party_size, perPerson, challengeXP, unitXP, combatTotal, top, featured, ownRate, arc, foes], label, names, awardFight);
        const fixed = names.filter((n) => !unknown.includes(n));
        throw new Error("No Character called " + unknown.join(", ") + ". Nobody in this step was paid. Run Award XP again with transaction_key: \"" + key + "\" and who: " + JSON.stringify(fixed) + (saved ? "" : " and the same label and XP inputs") + ", with any misspelt name corrected.");
      }
      for (let k = 0; k < batch.length; k++) {
        const c = sheets[k];
        if (!c) { said.push("No Character file for " + batch[k] + ". They received no XP."); continue; }
        const history = c.advancement_history || [];
        // A sheet the fight's own key already paid is paid: a hand award counted as that fight's own never pays it again.
        if (history.some((h) => h.transaction_key === key || (awardFight && h.transaction_key === keyOf(awardFight + "-close")) ||
          (!explicit && h.kind === "xp" && h.label === label && h.day === day && /:turn\d+$/.test(h.transaction_key || "")))) {
          already.push(c.$name);
          continue;
        }
        const from = c.experience || 0;
        const story = storyOf(c), fought = combatOf(c), tried = challengeOf(c), each = fought + tried + story;
        const newExp = from + each;
        const steps = dreamMs && dreamer && c.$referenceId === dreamer.$referenceId ? (c.dream_milestones || []).map((m) => (m.key === dreamMs.key ? { ...m, done: true, day } : m)) : null;
        await c.update({
          experience: newExp,
          advancement_history: history.concat([{ day, kind: "xp", label, xp: each, transaction_key: key }]),
          ...(steps ? { dream_milestones: steps } : {}),
          // A closed season gives 3 Kit points for the character's own Kit (Upgrade Kit). A sheet with none written yet starts at 3.
          ...(arc ? { kit_points: (typeof c.kit_points === "number" ? c.kit_points : 3) + 3 } : {}),
        });
        paidSheets.push(c);
        paidAll.push(c.$name + ": " + newExp + "/" + c.xp_next_level + " XP (level " + c.level + ")");
        shownAll.push({ name: c.$name, from, to: newExp, next: c.xp_next_level, level: c.level, combat: fought, challenge: tried, story });
        if (c.xp_next_level > 0 && newExp >= c.xp_next_level) readyAll.push(c.$name + " " + newExp + "/" + c.xp_next_level + " XP (level " + c.level + " -> " + (c.level + 1) + ")");
      }
      at += batch.length;
      slowest = Math.max(slowest, Date.now() - t0);
      if (Date.now() - started + slowest > BUDGET_MS || at >= MAX_PAID) break;
    }
    const paid = paidAll.length ? paidAll.join("; ") : null;
    const shown = shownAll[0] || null;
    const ready = readyAll.length ? readyAll.join("; ") : null;
    const left = names.slice(at);

    // The fight this award was paid in, so Rest and Recover's breather knows the fight was paid (2 Dec 2026).
    const completed = left.length ? recent : [{ text: key, state: "done", ...(awardFight ? { note: awardFight, ...(foes.n?.length ? { day, foes: foes.n } : {}) } : {}) }, ...recent];
    await saveAward(game, completed, [key, day, party_level, party_size, perPerson, challengeXP, unitXP, combatTotal, top, featured, ownRate, arc, foes], label, left, awardFight);
    if (!left.length && key.startsWith("arc:")) { const m = await readMark(game, "Season"); if (m && "arc:" + m.arc === key) await saveMark(game, "Season", { ...m, paid: true }); }
    const grown = await growEgos(game, paidSheets, top, day, started);
    const tell = [];
    if (shownAll.length) tell.push(label + ": by each one's own level" + (arc ? ", and 3 Kit points each (Upgrade Kit opens their card)" : "") + ". " + shownAll.map((x) => x.name + " +" + (x.to - x.from) + ": " + x.to + (x.next > 0 ? "/" + x.next : "") + " XP").join(", ") + ".");
    if (already.length) tell.push(already.join(", ") + " already had this award.");
    tell.push(...said, ...grown.map(g => g.text));
    if (left.length) tell.push(left.length + " still to pay: " + left.join(", ") + ".");
    else tell.push(readyAll.length ? readyAll.map((x) => x.split(" ")[0]).join(", ") + " can level up: offer Apply level-up after the scene." : "Nobody can level up yet.");
    return {
      tell_them: tell.join(" "),
      next_call: null,
      run_again: left.length ? "Run Award XP again with transaction_key: \"" + key + "\"." : null,
      transaction_key: key,
      shown_all: shownAll.length > 1 ? shownAll : null,
      label,
      award_each: awardEach,
      combat: combatTotal ? { total: combatTotal, per_person: perPerson, enemies: enemyLines, featured: featured?.name } : null,
      challenge: challengeXP ? "Challenge XP by each one's own level" : null,
      unit: unitXP ? "story XP by each one's own level" : null,
      paid,
      already_paid: already.length ? already : null,
      ready_for_level_up: ready,
      ego_growth: grown.length ? grown.map(g => g.text) : null,
      ego_milestones: grown.length ? grown : null,
      shown,
    };
  },
  // The card: everyone paid in this run, as an entry in the ship's log (5 Dec 2026). A level-up waiting stamps the page.
  card(result) {
    if (!result || !result.label || (!result.shown && !result.already_paid)) return null;
    const s = result.shown, all = result.shown_all, paid = result.already_paid && [].concat(result.already_paid);
    const parts = s ? [["Combat", s.combat], ["Challenge", s.challenge], ["Story", s.story]].filter((p) => p[1] > 0) : [];
    return kCard(kLog("Ship's log · Experience", result.label, s ? (all ? "each: " + all.map((x) => x.name).join(", ") : s.name) : paid.join(", "), s ? "+" + (s.to - s.from) + " XP" : "Already paid", result.ready_for_level_up ? "Level up" : null), [
      all && kS({ gap: "xs" }, all.map((x) => kLine(x.name, x.to + (x.next > 0 ? " / " + x.next : "") + " XP"))),
      s && !all && s.next > 0 && { type: "Meter", props: { label: "Level " + s.level + " → " + (s.level + 1), value: Math.min(s.to, s.next), from: Math.min(s.from, s.next), max: s.next, icon: "star", tone: "critical", caption: s.to + " / " + s.next + " XP" } },
      parts.length > 1 && kS({ gap: "xs" }, parts.map((p) => kLine(p[0], p[1] + " XP"))),
      result.ready_for_level_up && kNote("Ready to level up"),
      s && paid && kNote("Already paid", paid.join(", ")),
    ].filter(Boolean));
  },
});
