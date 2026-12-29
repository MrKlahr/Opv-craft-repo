// $craft {"referenceId":"01a1e336-1e58-7684-a6fc-db2ac5127e2a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
// The sheet's point budgets live in one computed object, points.
function ptsOf(c) { const p = (c && c.points) || {}; return { attribute: p.attribute || {}, skill: p.skill || {}, technique: p.technique || {}, ultimate: p.ultimate || {} }; }
// Apply one level-up (campaign procedure "Apply level-up" step
// Attribution and Rulings Exception 1:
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
const MAX_LEVEL = 30; // the level cap
const ATTRS = ["guts", "mind", "spirit", "agility", "strength"];
const LABEL = { guts: "Guts", mind: "Mind", spirit: "Spirit", agility: "Agility", strength: "Strength" };

// ---- buildUp: pasted from opv-tests/build-up.js by sync-buildup.py; edit it there ----
// BEGIN buildUp
// SHARED:SKILL_SP:BEGIN
// spId(r): a stored reference's id, as the sheet formula reads it (referenceId, else slug, else the string).
// spFree(sheet, row): the free ranks the sheet's Kits give the row's Skill with the row's specialization (sheet.innate.skills).
// spCost(file, rank, free): what `rank` bought ranks cost; above a free rank every bought rank is a further rank.
// spCap(file, level): the highest whole rank a level allows: progression Fast (or F) ceil(L/3), Slow (or S) ceil(L/5), else 1 (Fixed, X).
// spSameFlaw(list, a, b): one Flaw, as the sheet's effective_flaws merges rows: the same Flaw and specialization, or one row names
//   none while `list` (the sheet's bought and free Flaws) names at most one specialization of that Flaw.
// spGain(sheet, file, row): the SP a bought Flaw row gives; 0 when the sheet's innate list holds the same Flaw (spSameFlaw).
const spId = (r) => (r == null ? null : typeof r === "string" ? r : r.referenceId || r.slug || null);
const spSame = (a, b, key) => spId(a[key]) === spId(b[key]) && (a.specialization || "") === (b.specialization || "");
const spFree = (sheet, row) => (sheet?.innate?.skills || []).filter((g) => spSame(g, row, "skill")).reduce((n, g) => n + (g.rank || 1), 0);
const spCost = (file, rank, free) => (rank > 0 ? (free ? 0 : file?.initial_cost || 0) + (free ? rank : rank - 1) * (file?.upgrade_cost || 0) : 0);
const spCap = (file, level) => { const p = String(file?.progression || ""); return p === "F" || p === "Fast" ? Math.ceil(level / 3) : p === "S" || p === "Slow" ? Math.ceil(level / 5) : 1; };
const spSameFlaw = (list, a, b) => spId(a.flaw) === spId(b.flaw) && ((a.specialization || "") === (b.specialization || "") || (!(a.specialization && b.specialization) && new Set(list.filter((y) => spId(y.flaw) === spId(a.flaw) && y.specialization).map((y) => y.specialization)).size < 2));
const spGain = (sheet, file, row) => { const inn = sheet?.innate?.flaws || [], list = [row].concat(sheet?.flaws || [], inn); return inn.some((g) => spSameFlaw(list, g, row)) ? 0 : spCost(file, Math.max(1, row.rank || 1), 0); };
// SHARED:SKILL_SP:END
function buildUp(sheet, newLevel, newNpcType, files) {
  const s = JSON.parse(JSON.stringify(sheet));
  const isMonster = s.$type === "monster"; // the caller says which; it is removed before the sheet is returned
  delete s.$type;
  const pick = (table, r) => { if (!r) return null; const t = table || {}; return t[typeof r === "string" ? r : r.referenceId] || t[typeof r === "string" ? r : r.slug] || null; };
  const fileSkill = (r) => pick(files.skill, r);
  const fileTech = (r) => pick(files.technique, r);
  const fileFlaw = (r) => pick(files.flaw, r);
  const L0 = s.level || 1, T0 = s.npc_type || "normal";
  const L = Math.max(1, Math.min(30, newLevel)), T = newNpcType || T0;
  const report = { name: s.name, old_level: L0, new_level: L, old_type: T0, new_type: T, refused: [] };
  s.level = L; s.npc_type = T;

  // A learned row's level: core_power + (file technique_level - file core_power).
  const offset = (row) => { const f = fileTech(row.technique); return f ? (f.technique_level || 0) - (f.core_power || 0) : null; };
  const rowLevel = (row) => { const o = offset(row); return o == null ? null : row.core_power + o; };
  // A Boost needs only the Core Power its granted Skills cost (Boost Core: SP up to 2 x Core Power); more buys nothing.
  const grantSP = (f) => { let sum = 0; for (const g of f.skill_grants || []) { const k = fileSkill(g.skill); if (!k) return null; sum += spCost(k, Math.max(1, g.rank || 1), 0); } return sum; };
  const boostCp = (f) => { const sp = f && f.core === "boost" ? grantSP(f) : null; return sp == null ? null : Math.max(1, Math.ceil(sp / 2)); };
  // Challenge, Skill and permission entries (core none) cost nothing and are never raised.
  const free = (row) => { const f = fileTech(row.technique); return Boolean(f) && (f.core === "none" || (f.mode && f.mode !== "technique")); };
  const cpMax = (row) => { const f = fileTech(row.technique); if (free(row)) return row.core_power; const b = boostCp(f); if (b != null) return b; return Math.min(23, f && typeof f.maximum_core_power === "number" ? f.maximum_core_power : 23); };
  const fitBoosts = () => { for (const row of s.techniques || []) { const b = boostCp(fileTech(row.technique)); if (b != null) row.core_power = b; } };

  fitBoosts();
  if (isMonster) {
    for (const row of s.techniques || []) {
      const o = offset(row); if (o == null) { report.refused.push("no Technique file for a row"); continue; }
      const goal = (row.ultimate_slot || 0) > 0 ? L + 3 : L;
      const cp = Math.min(cpMax(row), goal - o);
      if (cp > row.core_power) row.core_power = cp;
    }
    return { sheet: s, report };
  }

  // ---- budgets (Character type expressions) ----
  const attrBudget = 25 + 3 * (L - 1), cap = L + 7;
  const tpBase = (lv, t) => { // the Character type's technique point formula; a master gets the normal table + 2 + (level - 1)
    const a = Math.min(4, lv - 1), b = Math.max(0, Math.min(5, lv - 5)), c = Math.max(0, Math.min(5, lv - 10)), d = Math.max(0, lv - 15), n = 12 + 4 * a + 5 * b + 6 * c + 7 * d;
    return t === "master" ? n + 2 + (lv - 1) : ["soldier", "swarm", "summon"].includes(t) ? 6 + 2 * a + 3 * b + 3 * c + 4 * d : t === "flunky" ? 3 + a + 2 * Math.max(0, lv - 5) : n;
  };
  const spBase = (lv, t) => t === "master" ? 25 + 7 * (lv - 1) : ["soldier", "flunky", "summon"].includes(t) ? 10 + 3 * (lv - 1) : 20 + 6 * (lv - 1);
  const flawSum = (s.flaws || []).reduce((a, f) => a + spGain(s, fileFlaw(f.flaw) || (s.flaw_files || []).find((x) => spId(x.flaw) === spId(f.flaw)) || {}, f), 0);
  const rm = s.race_mods || {};
  const rm2 = (k) => (rm.race?.[k] || 0) + (rm.subrace?.[k] || 0);
  const raceSP = rm2("skillPointBonus");
  const spBudget = () => spBase(L, T) + Math.min(L + 7, flawSum) + raceSP;
  const spSpent = () => (s.skills || []).reduce((a, k) => a + spCost(fileSkill(k.skill) || {}, k.rank, spFree(s, k)), 0);
  const statFromSkills = (stat, list = s.skills) => (list || []).reduce((a, k) => { const f = fileSkill(k.skill) || {}; return a + (f.stat_adjustments || []).filter((b) => b.stat === stat).reduce((x, b) => x + b.initial + Math.max(0, k.rank - 1) * b.per_rank, 0); }, 0);
  const tpBudget = () => tpBase(L, T) + statFromSkills("technique_points");
  const learned = () => s.techniques || [];
  const tpSpent = () => learned().reduce((a, r) => { const lv = rowLevel(r); if (lv == null || free(r)) return a; return a + (!(r.ultimate_slot > 0) ? lv : Math.max(0, lv - (5 * r.ultimate_slot + 3))); }, 0);

  // ---- 2. attributes: never lower, keep proportions ----
  const A = ["strength", "agility", "mind", "spirit", "guts"];
  const at = { ...(s.attributes || {}) };
  const total = A.reduce((a, k) => a + (at[k] || 0), 0);
  if (total > attrBudget) report.refused.push("attributes over budget (" + total + "/" + attrBudget + "): unchanged");
  else if (total > 0) {
    const share = {}; for (const k of A) share[k] = (at[k] || 0) / total;
    for (const k of A) at[k] = Math.max(at[k] || 0, Math.min(cap, Math.floor(share[k] * attrBudget)));
    let left = attrBudget - A.reduce((a, k) => a + at[k], 0);
    while (left > 0) {
      const open = A.filter((k) => at[k] < cap); if (!open.length) break;
      open.sort((x, y) => (share[y] * attrBudget - at[y]) - (share[x] * attrBudget - at[x]) || A.indexOf(x) - A.indexOf(y));
      at[open[0]]++; left--;
    }
    s.attributes = at;
  }

  // ---- 3. skills: raise existing ones, highest rank first, repeat (a Kit's free rank counts toward the cap) ----
  for (let changed = true; changed;) {
    changed = false;
    const order = (s.skills || []).map((k, i) => ({ k, i })).sort((a, b) => b.k.rank - a.k.rank || a.i - b.i);
    for (const { k } of order) {
      const f = fileSkill(k.skill); if (!f || ["boost-only", "weaken-only"].includes(f.availability)) continue;
      if (k.rank + spFree(s, k) + 1 > spCap(f, L)) continue;
      if ((f.upgrade_cost || 0) <= 0 || spBudget() - spSpent() < f.upgrade_cost) continue;
      k.rank++; changed = true;
    }
  }

  // ---- 4. techniques (learned rows only) ----
  const tpLeft = () => tpBudget() - tpSpent();
  const normal = () => learned().filter((r) => !(r.ultimate_slot > 0) && rowLevel(r) != null && !free(r));
  const canRaise = (r, limit) => { return r.core_power + 1 <= cpMax(r) && rowLevel(r) + 1 <= limit; };
  // a. lowest normal row up to the character's level
  for (;;) {
    const rows = normal().filter((r) => rowLevel(r) < L && canRaise(r, L));
    if (!rows.length || tpLeft() < 1) break;
    rows.sort((x, y) => rowLevel(x) - rowLevel(y) || learned().indexOf(x) - learned().indexOf(y));
    rows[0].core_power++;
  }
  // b. the two highest normal rows, in turn, up to level + 3
  const top2 = normal().map((r, i) => ({ r, i })).sort((a, b) => rowLevel(b.r) - rowLevel(a.r) || a.i - b.i).slice(0, 2).map((x) => x.r);
  for (let progress = true; progress && tpLeft() >= 1;) {
    progress = false;
    for (const r of top2) { if (tpLeft() >= 1 && canRaise(r, L + 3)) { r.core_power++; progress = true; } }
  }
  // c. ultimate rows up to level + 3 (free below 5*slot+3, then 1 TP a level)
  for (const r of learned().filter((r) => r.ultimate_slot > 0 && rowLevel(r) != null)) {
    while (canRaise(r, L + 3)) {
      const cost = rowLevel(r) + 1 > 5 * r.ultimate_slot + 3 ? 1 : 0;
      if (cost > tpLeft()) break;
      r.core_power++;
    }
  }
  if (tpLeft() < 0) report.refused.push("technique points overspent before build-up (" + tpLeft() + ")");
  for (const r of learned()) { const lv = rowLevel(r); if (lv != null && lv > L + 3) report.refused.push("a Technique at " + lv + " is above level + 3"); }

  // ---- 5. current Health and Stamina to the new maximums ----
  const sm = s.stat_mods || {};
  const smDelta = (stat) => statFromSkills(stat) - statFromSkills(stat, sheet.skills || []);
  const a2 = s.attributes || {};
  const maxHp = T === "flunky" ? 15 : Math.ceil((50 + 5 * a2.strength + 10 * a2.guts + 10 * L + (sm.max_health || 0) + smDelta("max_health")) * (T === "master" ? 2 : ["soldier", "summon"].includes(T) ? 0.5 : 1)) + rm2("healthBonus");
  const maxSt = (8 + 2 * a2.spirit + 2 * a2.mind + 4 * L + (sm.max_stamina || 0) + smDelta("max_stamina")) * (T === "master" ? 2 : 1) + rm2("staminaBonus");
  if (typeof sheet.hp === "number") s.hp = maxHp;
  if (typeof sheet.stamina === "number") s.stamina = maxSt;

  // ---- 6. report ----
  report.attributes_left = attrBudget - A.reduce((a, k) => a + ((s.attributes || {})[k] || 0), 0);
  report.skill_left = spBudget() - spSpent();
  report.technique_left = tpLeft();
  report.ultimate_slots_empty = Math.max(0, Math.min(4, Math.floor(L / 5)) - learned().filter((r) => r.ultimate_slot > 0).length);
  report.max_hp = maxHp; report.max_stamina = maxSt;
  return { sheet: s, report };
}
// END buildUp

async function filesFor(game, sheet) {
  const ids = (list, key) => (list || []).map((r) => r[key] && (r[key].referenceId || r[key].slug)).filter(Boolean);
  const tIds = ids(sheet.techniques, "technique");
  const ts = tIds.length ? await game.files("Technique").getMany(tIds) : [];
  const files = { technique: {}, skill: {}, flaw: {} };
  ts.forEach((f, i) => { if (f) files.technique[tIds[i]] = f; });
  const granted = ts.flatMap((f) => (f && f.core === "boost" ? ids(f.skill_grants, "skill") : []));
  const sIds = [...new Set(ids(sheet.skills, "skill").concat(granted))];
  const ss = sIds.length ? await game.files("Valor Skill").getMany(sIds) : [];
  ss.forEach((f, i) => { if (f) files.skill[sIds[i]] = f; });
  return files;
}

// The final check (Apply level-up, step 5):
function checkBuild(c) {
 const problems = [];
 if (ptsOf(c).attribute.spent > ptsOf(c).attribute.budget) problems.push("Attributes: " + ptsOf(c).attribute.spent + " spent against a budget of " + ptsOf(c).attribute.budget + ".");
 for (const [attr, value] of Object.entries(c.attributes || {})) if (value > ptsOf(c).attribute.cap) problems.push("Attribute " + attr + " is " + value + ", over the cap of " + ptsOf(c).attribute.cap + ".");
 if (ptsOf(c).skill.spent > ptsOf(c).skill.budget) problems.push("Skill Points: " + ptsOf(c).skill.spent + " spent against a budget of " + ptsOf(c).skill.budget + ".");
 if (ptsOf(c).technique.spent > ptsOf(c).technique.budget) problems.push("Technique Points: " + ptsOf(c).technique.spent + " spent against a budget of " + ptsOf(c).technique.budget + ".");
 return {
  character: c.$name,
  level: c.level,
  ok: problems.length === 0,
  problems: problems.length ? problems : null,
  totals: {
   attributes: ptsOf(c).attribute.spent + "/" + ptsOf(c).attribute.budget,
   skill_points: ptsOf(c).skill.spent + "/" + ptsOf(c).skill.budget,
   technique_points: ptsOf(c).technique.spent + "/" + ptsOf(c).technique.budget,
  },
 };
}

// ---- New Skills on the card:
const CAT_W = { permanent: 3, situational: 2, active: 2, reaction: 2, "combat-style": 2, stance: 1.5, overdrive: 1.5, challenge: 1, boost: 0.5, companion: 0.3, community: 0.3 };
const seasonOf = (lv) => (lv >= 16 ? 4 : lv >= 11 ? 3 : lv >= 6 ? 2 : 1);
const mainOf = (a) => ["strength", "agility", "mind", "spirit"].reduce((b, k) => ((a || {})[k] || 0) > ((a || {})[b] || 0) ? k : b, "strength");
const whoOf = (c) => [c.epithet, c.description, c.personality, (c.keywords || []).join(" "), (c.equipped || {}).weapon && ((c.equipped || {}).weapon.name || (c.equipped || {}).weapon.slug)].filter((x) => typeof x === "string").join(" ").slice(0, 900);
const catsOf = (c, P) => { const n = {}; for (const slug of ownedOf(c)) { const p = P.find((x) => x[0] === slug); if (p) n[p[4]] = (n[p[4]] || 0) + 1; } return n; };
// Owned: the bought rows and what a held Kit gives free (a Kit's Skill is never sold again).
const ownedOf = (c) => (c.skills || []).concat((c.innate && c.innate.skills) || []).map((k) => (k.skill && (k.skill.slug || k.skill)) || "").filter(Boolean);
// Proficiency takes a challenge group, one row a group, as on Spend Points: the sheet's challenge_rolls groups with no
// Proficiency or Non-proficient row yet, counted as the sheet formula counts them.
const freeGroups = (c) => { const sp = (c.skill_files || []).filter((x) => x && x.key === "proficiency").concat((c.flaw_files || []).filter((x) => x && x.key === "non-proficient")).map((x) => String(x.specialization || "").trim().toLowerCase());
 return (c.challenge_rolls || []).map((r) => r && r.name).filter((g) => g && !sp.some((x) => x === g.toLowerCase() || x.startsWith(g.toLowerCase() + " "))); };
// What blocks a new Skill: owned ones, and Proficiency once every group has a row.
const blockedOf = (c) => ownedOf(c).filter((x) => x !== "proficiency").concat(freeGroups(c).length ? [] : ["proficiency"]);
// Who the character is (their own words) against what a Skill
const THEMES = [
 [/sword|blade|katana|fencer|samurai/, /weapon|blade|sword|parry|counter|disarm/],
 [/sniper|marksm|slingshot|\bguns?\b|archer|rifle|pistol/, /ranged|aim|precis|sniper|accura|long range|shot|cover/],
 [/kick|\blegs?\b|cook|martial|fist|brawl|punch|boxer/, /unarmed|kick|strike|combo|martial|grapple|counter/],
 [/navigat|weather|thief|steal|cunning|clever|\blies\b|trick|schem/, /evasi|dodge|feint|trick|decoy|steal|analysis|weakness|distract/],
 [/doctor|medic|\bheal|physician/, /heal|medic|first aid|recover|stabili/],
 [/captain|leader|inspir|princess|royal|command/, /inspir|rally|ally|allies|command|lead/],
 [/rubber|giant|strong|brute|power|tank|tough/, /damage|tough|unstoppable|heavy|health|endur/],
 [/coward|scared|flee|swift|fast|speed|nimble|agile/, /speed|move|escape|swift|evasi|dodge|nimble/],
 [/spy|assassin|ninja|stealth|shadow|agent/, /stealth|hide|hidden|ambush|unseen|silent/],
];
// A role Skill (requires roles or Kits, page columns 9 and 10) opens to any of those crew roles or Kits.
const fitOf = (c) => ({ roles: c.crew_role || [], kits: (c.sources || []).concat((c.source_mastery || []).map((m) => m.source)).map((x) => (x && (x.referenceId || x.slug)) || x).concat((c.own_kit || []).filter((k) => k && k.kind === "skill").map((k) => "own:" + k.key)) });
const lackOf = (p, f) => (p[9] || (p[10] || []).length) && !p[9].split(",").some((x) => f.roles.includes(x)) && !p[10].some((k) => f.kits.includes(k[0])) && !f.kits.includes("own:" + p[0])
 ? "Needs " + p[9].split(",").filter(Boolean).map((x) => "the " + x + " role").concat(p[10].map((k) => "the " + k[1] + " Kit")).join(" or ") + "." : null;
function skillOffers(P, owned, spLeft, season, main, who, cats, fit) {
 const has = new Set(owned);
 const physical = main === "strength" || main === "agility";
 const me = String(who || "").toLowerCase();
 const mine = THEMES.filter(([w]) => w.test(me));
 return P.filter((p) => !has.has(p[0]) && p[5] <= season && p[3] > 0 && p[3] <= spLeft && (!p[8] || p[8].split(",").every((r) => has.has(r))) && !lackOf(p, fit))
  .map((p) => {
   let score = (CAT_W[p[4]] || 1) + p[3] / 10 + Math.min(2, ((cats || {})[p[4]] || 0) * 0.5);
   const text = (p[2] + " " + p[6]).toLowerCase();
   for (const [, sk] of mine) if (sk.test(text)) score += 2.5;
   if (p[7].includes(main + "_attack")) score += 2;
   else if (/_attack/.test(p[7])) score -= 3;
   if (p[0] === (physical ? "physical-attacker" : "energy-attacker")) score += 2;
   if (p[0] === (physical ? "energy-attacker" : "physical-attacker")) score -= 3;
   return { slug: p[0], name: p[2], cost: p[3], about: p[6], score };
  }).sort((x, y) => y.score - x.score || x.name.localeCompare(y.name));
}
// Pairs a character cannot hold together (Spend Points' EXCLUSIVE): the card greys the second; buy refuses it.
const EXCLUSIVE = [["s.revenge", "f.despair"], ["s.unyielding-determination", "s.bounce-back"]];
const heldOf = (c) => ownedOf(c).map((x) => "s." + x).concat((c.skill_files || []).map((x) => "s." + (x && x.key)), (c.flaw_files || []).map((x) => "f." + (x && x.key)));
const pairOff = (slug, held) => { const me = "s." + slug, pr = EXCLUSIVE.find((x) => x.includes(me)), o = pr && pr[1 - pr.indexOf(me)]; return o && held.includes(o) ? "Not with " + o.slice(2).split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") + "." : null; };
// The recommended buy:
function recommendSkills(offers, spLeft) {
 const out = [];
 let left = spLeft;
 for (const o of offers) { if (out.length >= 3) break; if (o.slug !== "proficiency" && o.cost <= left && !o.off && !pairOff(o.slug, out.map((x) => "s." + x.slug))) { out.push(o); left -= o.cost; } }
 return out;
}

// The purchasable Skills a level-up card can offer live on the visible Lore page "Script Data - Purchasable Skills"
// (built by opv-tests/build-skill-pool.py): [slug, referenceId, name, initial_cost, category, season, what it does in play (in_play), stats it adjusts, Skills it needs, crew roles, Kits].
// A game that does not have the page yet offers no new Skills; the rest of the card works.
async function pool(game) {
 try {
  const page = await game.files("Lore").get("Script Data - Purchasable Skills");
  const m = /```json\s*([\s\S]*?)```/.exec(String((page && page.content) || ""));
  return m ? JSON.parse(m[1]) : [];
 } catch (e) { return []; }
}
// What the card offers as new Skills, worked out where the page can be read and carried in the result.
async function offersOf(game, c, P) {
 P = P || await pool(game);
 const sp = (ptsOf(c).skill.budget || 0) - (ptsOf(c).skill.spent || 0);
 const fit = fitOf(c), own = blockedOf(c);
 const held = heldOf(c);
 return { groups: freeGroups(c), offers: skillOffers(P, own, sp, seasonOf(c.level), mainOf(c.attributes), whoOf(c), catsOf(c, P), fit).slice(0, 12).map((o) => ({ slug: o.slug, name: o.name, cost: o.cost, about: o.about, off: pairOff(o.slug, held) })),
  locked: P.filter((p) => !own.includes(p[0]) && p[5] <= seasonOf(c.level) && lackOf(p, fit)).map((p) => p[2] + ": " + lackOf(p, fit).replace("Needs", "needs")) };
}

const shut = (result) => { if (result.done) throw new Error("This card is closed."); };
// A press carries its card's count (n); one arriving after the card moved on changes nothing and hands back its result.
const late = (result, n) => typeof n === "number" && n !== (result.n || 0);
// A card shows the points left when made (attribute, Skill, Technique; one with no Technique points is not judged by them).
const stale = (result, c) => { const k = result.card, p = ptsOf(c), off = (was, now) => typeof now === "number" && was !== now; return Boolean(k) && (k.left !== p.attribute.remaining || off(k.sp, p.skill.remaining) || (typeof k.tp === "number" && off(k.tp, p.technique.remaining))); };
// A refusal for lack of points names the budget that ran short and the next step.
const short = (sp, tp) => "Not enough " + [sp < 0 ? "Skill" : null, tp < 0 ? "Technique" : null].filter(Boolean).join(" and ") + " points. Nothing was raised: pick fewer.";
// The three budgets in words, for the GM, from the sheet as it is now.
const budgetsOf = (c) => { const p = ptsOf(c), left = (x) => (x.budget - x.spent) + " remaining (" + x.spent + "/" + x.budget + ")"; return { attributes: p.attribute.spent + "/" + p.attribute.budget + " (cap " + p.attribute.cap + " per attribute)", skill_points: left(p.skill), technique_points: left(p.technique) }; };
// Every number the card and the GM take from the sheet, read anew: budgets in words, maximums, and on the card the points
// left, the cap, the attributes, Max Health and Max Stamina now (where they stood before stays). Each saving press and a
// press on a card out of date put these in its result, so no number is left from an earlier draw; one the sheet lacks keeps the card's.
const sheetOf = (result, c) => {
 const p = ptsOf(c), k = result.card || {}, num = (now, was) => (typeof now === "number" ? now : was), top = (pair, now) => [pair[0], num(now, pair[1])];
 return { budgets: budgetsOf(c), maximums: { hp: c.max_hp, stamina: c.max_stamina },
  card: { ...k, ...(k.hp ? { hp: top(k.hp, c.max_hp), stamina: top(k.stamina, c.max_stamina) } : {}), attrs: { ...c.attributes }, left: num(p.attribute.remaining, k.left), cap: num(p.attribute.cap, k.cap), sp: num(p.skill.remaining, k.sp), tp: num(p.technique.remaining, k.tp) } };
};
const fresh = async (game, result, c) => ({ ...result, ...sheetOf(result, c), notice: "This card was out of date. It now shows " + c.$name + "'s points as they are: pick again.",
 upgrades: await upgradesOf(game, c), newskills: await offersOf(game, c) });

// Rank-ups the player picks. max: steps the level and points allow now; at: the level that opens the next.
async function upgradesOf(game, c) {
 const L = c.level || 1, sp = ptsOf(c).skill.remaining || 0, tp = ptsOf(c).technique.remaining || 0;
 const idOf = (k) => (k.skill.slug || k.skill.referenceId) + "|" + (k.specialization || ""), lv = (n) => (n <= MAX_LEVEL ? n : null);
 // Bought rows, then a purchasable Skill only a Kit gives (ref: what a raise writes), as Spend Points raises it.
 const own = (c.skills || []).filter((k) => k && k.skill), ids = new Set(own.map(idOf));
 for (const k of (c.innate && c.innate.skills) || []) if (k && k.skill && !ids.has(idOf(k))) ids.add(idOf(k)) && own.push({ ...k, ref: k.skill });
 const files = own.length ? await game.files("Valor Skill").getMany(own.map((k) => k.skill)) : [];
 const skills = own.map((k, i) => {
  const f = files[i];
  if (!f || !(f.upgrade_cost > 0) || ["boost-only", "weaken-only"].includes(f.availability) || (k.ref && f.availability !== "purchasable")) return null;
  // The rank is the whole rank: a Kit's free rank counts toward the cap (spFree, spCap); a step costs as SKILL_SP.
  const per = f.progression === "Fast" ? 3 : f.progression === "Slow" ? 5 : 0, cap = spCap(f, L), b = k.ref ? 0 : k.rank || 1, free = spFree(c, k), rank = b + free, cost = spCost(f, b + 1, free) - spCost(f, b, free);
  const off = rank + 1 > cap ? "Rank " + cap + " is the limit now." : cost > sp ? "Needs " + cost + " SP." : null;
  return { id: idOf(k), name: f.name + (k.specialization ? " (" + k.specialization + ")" : ""), rank, cost, off, ref: k.ref,
   max: off ? 0 : Math.min(cap - rank, Math.floor(sp / cost)), at: per && rank + 1 > cap ? lv(per * rank + 1) : null };
 }).filter(Boolean);
 const techs = (c.technique_view || []).filter((t) => t.grant_source === "learned" && !(t.ultimate_slot > 0) && !["boost", "none", "transformation"].includes(t.core) && typeof t.level === "number")
  .map((t) => { const off = t.core_power >= 23 ? "Core Power 23 is the most." : t.level + 1 > L + 3 ? "Level " + (L + 3) + " is the limit now." : tp < 1 ? "Needs 1 TP." : null;
   return { id: t.key, name: t.name, cp: t.core_power, off, max: off ? 0 : Math.min(23 - t.core_power, L + 3 - t.level, tp), at: t.core_power < 23 && t.level + 1 > L + 3 ? lv(t.level - 2) : null }; });
 return { skills, techs };
}

// ---- The card in steps: Attributes, Raise what you have, New Skills. One step a screen.
const STEP = { a: "Attributes", r: "Raise what you have", n: "New Skills" };
const BRASS = "#d9b86a", INK = "#f1e6cf", GREY = "#9aa0ad";
// What each step can still spend.
const openOf = (r) => { const k = r.card, u = r.upgrades || {}; return { a: k.left > 0, r: !r.packaged && (u.skills || []).concat(u.techs || []).some((x) => x.max > 0), n: k.sp > 0 && ((r.newskills || {}).offers || []).some((o) => o.cost <= k.sp) }; };
// The card's steps: a step with nothing to spend and no receipt of its own is left out.
const stepsOf = (r) => { const o = openOf(r); return Object.keys(STEP).filter((s) => o[s] || ((s === "a" ? r.spent : s === "r" ? !r.packaged && r.ranked : r.bought) || []).length); };
// The step shown: the one the result names (step), else the first with something to spend.
const atOf = (r) => { const s = stepsOf(r), o = openOf(r); return s.includes(r.step) ? r.step : s.find((x) => o[x]) || s[0]; };
// After a spend: the card stays on its step while that step has more to spend, else it goes on to the next step that has.
const adv = (r) => { const s = stepsOf(r), o = openOf(r), at = atOf(r); return { ...r, n: (r.n || 0) + 1, step: (o[at] ? at : s.slice(s.indexOf(at) + 1).find((x) => o[x])) || at || "n" }; };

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
// SHARED:CARDRANK:BEGIN
// The letter of rank (rank.png, 288 x 176, a gold-edged letter with a wax seal): the name n, the words e under it, the
// level v inside the laurel, a line c under that; a stamp st.
const kRank = (n, e, v, c, st) => kS({ gap: "none", align: "center", bgImage: KA + "96977389-5303-4b8c-8e87-df84e2e8f5d4", className: "relative self-center w-72 h-44 shrink-0 px-8 pt-6 text-center" }, [
  kT(n, "#2b1a0e", "max-w-full truncate text-base font-serif font-bold italic leading-5"),
  kT(e, "#5a3a1a", "text-xs tracking-widest uppercase"),
  kT(v, "#7a2e0e", "mt-4 text-3xl font-serif font-bold leading-none"),
  c ? kT(c, "#3a2414", "mt-6 max-w-full truncate text-xs italic") : null,
  st ? kStamp(st) : null]);
// SHARED:CARDRANK:END
// What the card shows: the sheet after the change, and what it gained (a level-up), or nothing gained (spend).
async function cardOf(game, c, after, { oldMaxHp, oldMaxSt, ultimate_reminder, fresh }) {
  const newLevel = after.level;
  return {
   id: after.$id,
   ...(fresh ? { fresh: true } : {}),
   character: c.$name,
   tell_them: [fresh ? c.$name + " starts at level " + newLevel + ": the card spends the points that level gives." : c.$name + " is now level " + newLevel + " (" + after.experience + " XP banked).", ultimate_reminder,
    "Pause the story while this card is open: write one line that it is ready, nothing else.", "Narrate again when the player says go on."].filter(Boolean).join(" "),
   next_call: null,
   run_again: null,
   // Max Health and Max Stamina are the sheet's, as in `maximums`, read after the save for the draw and every press. Should
   // that read not be worked out anew in the same run, the card shows the last read: never less, never a rise the sheet won't get.
   card: { hp: [oldMaxHp, after.max_hp], stamina: [oldMaxSt, after.max_stamina], attrs: { ...after.attributes }, left: ptsOf(after).attribute.remaining, cap: ptsOf(after).attribute.cap, sp: ptsOf(after).skill.remaining, tp: ptsOf(after).technique.remaining },
   spent: [],
   packaged: null,
   bought: [],
   ranked: [],
   upgrades: await upgradesOf(game, after),
   newskills: await offersOf(game, after),
   level: after.level,
   banked_xp: after.experience,
   next_threshold: after.xp_next_level,
   budgets: budgetsOf(after),
   maximums: { hp: after.max_hp, stamina: after.max_stamina },
   ultimate_reminder,
  };
}
// The Recommended package: buildUp spends the attribute points, raises the Skills and Techniques the sheet has.
async function packageOf(game, result) {
    const c = await game.files("Character").get(result.id);
    if (!c) throw new Error(result.character + " is gone.");
    if (stale(result, c)) return fresh(game, result, c);
    const plain = { $type: "character", name: c.$name, level: c.level, npc_type: c.npc_type, attributes: c.attributes, skills: c.skills, techniques: c.techniques,
     flaws: c.flaws, race_mods: c.race_mods, stat_mods: c.stat_mods, flaw_files: c.flaw_files, innate: c.innate };
    const before = JSON.parse(JSON.stringify(plain));
    const { sheet: built, report } = buildUp(JSON.parse(JSON.stringify(plain)), c.level, c.npc_type, await filesFor(game, plain));
    if (report.refused.length) throw new Error(report.refused[0]);
    await c.update({ attributes: built.attributes, skills: built.skills, techniques: built.techniques });
    const raisedA = ATTRS.filter((a) => (built.attributes[a] || 0) > (before.attributes[a] || 0)).map((a) => LABEL[a] + " " + built.attributes[a]);
    const raisedS = (built.skills || []).filter((x, i) => before.skills[i] && x.rank > before.skills[i].rank).length;
    const raisedT = (built.techniques || []).filter((x, i) => before.techniques[i] && x.core_power > before.techniques[i].core_power).length;
    const summary = [raisedA.length ? raisedA.join(", ") : null, raisedS ? raisedS + " Skill ranks up" : null, raisedT ? raisedT + " Techniques stronger" : null].filter(Boolean).join(" · ") || "Nothing left to raise";
    return { ...result, notice: null, packaged: summary + ". Left: " + report.skill_left + " SP, " + report.technique_left + " TP.", card: { ...result.card, attrs: { ...built.attributes }, left: report.attributes_left, sp: report.skill_left, tp: report.technique_left } };
}
// A fresh character who starts above level 1 has Health and Stamina at the maximums the spent points give.
const fill = async (game, result) => { const c = result.fresh && (await game.files("Character").get(result.id)); if (c && (c.hp !== c.max_hp || c.stamina !== c.max_stamina)) await c.update({ hp: c.max_hp, stamina: c.max_stamina }); };
export default defineScript({
 visibility: "player",
 description:
  "Applies every level the XP pays for: banks surplus XP, raises the level, adds Health and Stamina, writes the history rows. Its card spends everything: attribute points, a Recommended package and new Skills. It runs by itself after your reply for the player's character: run it yourself only for a companion. Write no level-up options in chat. With check true it only checks the build against budgets.",
 beforeNarrationTrigger:
   "The player agreed to level up a companion whose XP reached the next level: run it with the companion's name.",
 afterNarrationTrigger:
  "The player agreed this turn to level up and their character's XP reached the next level: run it for that character.",
 input: {
  character: { type: "string", optional: true, description: "The character's name or slug. Default: the player's character." },
  day: { type: "integer", optional: true, minimum: 0, description: "Campaign day for the history row; default reads it from the current time." },
  check: { type: "boolean", optional: true, description: "true: only check spent points against budgets and caps; changes nothing." },
  spend: { type: "boolean", optional: true, description: "true: open the card for a new character who starts above level 1. No level is gained." },
  pack: { type: "boolean", optional: true, description: "Quick Start only, with spend: applies the Recommended package with no card." },
 },
 async run({ character, day, check, spend, pack }, { game }) {
  const c = character ? await need(game, "Character", character, "apply-level", "character", "Level-ups are for Character sheets only.") : await game.playerCharacter();
  if (!c) throw new Error("No player character has joined yet. Run apply-level with character: <their name>.");
  character = c.$id;
  if (check) return checkBuild(c);
  // A new character who starts above level 1: the level's points are on the sheet already (its formulas read level);
  // this door opens the same card for them, once (the history row "start-level"), with Health and Stamina filled.
  if (spend) {
   const hist = c.advancement_history || [], p = ptsOf(c);
   if (hist.some((h) => h && h.transaction_key === "start-level")) throw new Error(c.$name + " has spent their starting points already. Run Do First. Nothing was changed.");
   if (!((p.attribute.remaining || 0) > 0 || (p.skill.remaining || 0) > 0 || (p.technique.remaining || 0) > 0)) throw new Error(c.$name + " has no points to spend. Run Do First. Nothing was changed.");
   const scene = await game.currentState.get(), m = /\bday\s+(\d+)/i.exec(String(scene.time || ""));
   await c.update({ hp: c.max_hp, stamina: c.max_stamina, advancement_history: hist.concat([{ day: day ?? (m ? Number(m[1]) : 0), kind: "start-level", label: "Starts at level " + c.level, transaction_key: "start-level" }]) });
   const after = await game.files("Character").get(character);
   if (!pack) return cardOf(game, c, after, { oldMaxHp: after.max_hp, oldMaxSt: after.max_stamina, ultimate_reminder: null, fresh: true });
   // Quick Start's door: no card is drawn, so none of the card's own lookups are spent.
   const done = await packageOf(game, { id: after.$id, character: c.$name, fresh: true, card: { left: ptsOf(after).attribute.remaining, sp: ptsOf(after).skill.remaining } });
   await fill(game, done);
   return { ...done, card: null, tell_them: c.$name + ", level " + c.level + ": " + done.packaged, done: done.packaged };
  }
  if (c.level >= MAX_LEVEL) throw new Error(c.$name + " is at level " + MAX_LEVEL + ", the cap: no more levels. Tell the player in one line, then play the scene. Nothing was changed.");
  if (!(c.xp_next_level > 0)) throw new Error(c.$name + " has no next level threshold. Tell the player no level-up is waiting, then play the scene. Nothing was changed.");
  if (c.experience < c.xp_next_level) {
   throw new Error("No level-up yet: " + c.$name + " has " + (c.experience || 0) + " of the " + c.xp_next_level + " XP that level " + (c.level + 1) + " needs. Tell the player in one line that XP comes only from play, then play the scene. Nothing was changed.");
  }

  // Every level the XP pays for, in one run and on one card (two
  let newLevel = c.level, xpLeft = c.experience;
  while (newLevel < MAX_LEVEL && xpLeft >= 100 * newLevel) { xpLeft -= 100 * newLevel; newLevel++; }
  if (newLevel === c.level) newLevel = c.level + 1;
  const gained = newLevel - c.level;
  const key = "level-" + newLevel;
  const history = c.advancement_history || [];
  if (history.some((h) => h.transaction_key === key)) {
   throw new Error(c.$name + " already has a level " + newLevel + " history row: that level is applied. Tell the player the level is already theirs, then play the scene. Nothing was changed.");
  }

  let resolvedDay = day;
  if (resolvedDay === undefined || resolvedDay === null) {
   const scene = await game.currentState.get();
   const m = /\bday\s+(\d+)/i.exec(String(scene.time || ""));
   resolvedDay = m ? Number(m[1]) : 0;
  }

  const banked = gained > 1 ? xpLeft : c.experience - c.xp_next_level;
  // Read the maximums before the update:
  const oldMaxHp = c.max_hp, oldMaxSt = c.max_stamina;
  const mult = c.npc_type === "master" ? 2 : ["soldier", "summon"].includes(c.npc_type) ? 0.5 : 1;
  const label = "Level " + c.level + " -> " + newLevel + " (banked " + banked + " XP)";
  await c.update({
   level: newLevel,
   experience: banked,
   hp: Math.min(c.hp + Math.ceil(10 * mult) * gained, c.max_hp + Math.ceil(10 * mult) * gained),
   stamina: Math.min(c.stamina + 4 * gained, c.max_stamina + 4 * gained),
   advancement_history: history.concat(Array.from({ length: gained }, (_, i) => ({ day: resolvedDay, kind: "level", label: i === gained - 1 ? label : "Level " + (c.level + i) + " -> " + (c.level + i + 1), transaction_key: "level-" + (c.level + i + 1) }))),
  });

  const after = await game.files("Character").get(character);
  // Ultimate slots: min(4, floor(level / 5)) on the sheet, so a new slot opens at 5, 10, 15 and 20 only.
  const ults = [5, 10, 15, 20].filter((l) => l <= newLevel && l > newLevel - gained);
  const ultimate_reminder = ults.length ? "Level " + ults.join(" and ") + " grants one Ultimate Technique at the maximum possible Technique level." : null;
  return cardOf(game, c, after, { oldMaxHp, oldMaxSt, ultimate_reminder });
 },
 // The card: a letter of rank as it opens (the name, "reaches level", the level in its laurel) and when Done stamps it; after the
 // first press a one-line head. Under it the three budgets, the receipts of the presses (one line each), and one step at a time
 // (STEP): its rows, the one primary button (the step's own spend, else Next, else Done), then Back, Next and Done.
 // The card explains nothing: names, costs, what is left and buttons. Only a thing being bought (a new Skill, a Proficiency
 // group) has a description, its one line. A row that cannot be raised is one grey line: its cause, or the level that opens it.
 card(result) {
  const k = result.card;
  if (!k) return null;
  const who = result.character, letter = (c, st) => kRank(who, result.fresh ? "starts at level" : "reaches level", String(result.level), c, st);
  if (result.done) return kCard(letter(null, result.fresh ? "Ready" : "Promoted"), [kNote("Done", result.done)]);
  const steps = stepsOf(result), at = atOf(result), i = steps.indexOf(at), next = steps[i + 1], open = openOf(result), u = result.upgrades || {}, n = result.n || 0;
  const btn = (props, press) => ({ type: "Button", props, on: { press } });
  const row = (c) => ({ type: "Actions", props: { align: "stretch" }, children: c.filter(Boolean) });
  const line = (t) => kT(t, INK, "text-sm"), dim = (...t) => kT(t.filter(Boolean).join(" · "), GREY, "text-sm");
  // A heading: brass capitals over a hairline (a step), or grey capitals (a part of a step), with a grey note at its end.
  const head = (t, x, part) => kS({ direction: "horizontal", justify: "between", align: "center", className: part ? "" : "border-b border-amber-400/50 pb-1" }, [kT(t, part ? GREY : BRASS, "text-xs font-bold tracking-widest uppercase"), x ? kT(x, GREY, "text-xs") : null]);
  const cell = (l, v, x) => kS({ gap: "none", align: "center", className: "flex-1 text-center" + (x ? " border-l border-amber-400/50" : "") }, [kT(l, GREY, "text-xs"), kT(String(v), INK, "text-xl font-serif font-bold")]);
  const st = (path) => ({ $state: path }), sum = (values) => ({ $computed: "sum", args: { values } }), cmp = (a, op, b) => ({ $computed: "compare", args: { a, op, b } });
  const picks = {}, up = { s: (u.skills || []).map(() => 0), t: (u.techs || []).map(() => 0) };
  for (const a of ATTRS) picks[a] = 0;
  const raised = result.spent.concat(result.packaged ? [] : result.ranked || []), bought = result.bought || [];
  const kids = [
   result.step ? null : { type: "Changes", props: { items: [
    { label: "Max Health", from: k.hp[0], to: k.hp[1], icon: "heart" },
    { label: "Max Stamina", from: k.stamina[0], to: k.stamina[1], icon: "zap" },
   ] } },
   kS({ direction: "horizontal", gap: "none" }, [cell("Attribute points", k.left), cell("Skill points", k.sp, 1), cell("Technique points", k.tp, 1)]),
   result.notice ? line(result.notice) : null,
   result.packaged ? line("Package applied: " + result.packaged) : null,
   raised.length ? line("Raised " + raised.join(", ")) : null,
   bought.length ? line("Learned " + bought.join(", ")) : null,
   result.ultimate_reminder ? kT("Ultimate Technique unlocked", BRASS, "font-serif font-bold") : null,
   i < 1 && !result.packaged && (k.left > 0 || k.sp > 0 || k.tp > 0) ? row([btn({ label: "Recommended package", variant: "choice", icon: "sparkles" },
    { action: "package", confirm: { title: "Apply the recommended package to " + who + "?", message: "Attributes keep their proportions; existing Skills and Techniques are raised. New Skills and Techniques stay with the GM." } })]) : null,
   at ? head(STEP[at], steps.length > 1 ? "Step " + (i + 1) + " of " + steps.length : null) : null,
  ];
  // The step's own spend: its picks stay in the card's state until this one press, which asks once.
  let spend = null;
  if (at === "a" && open.a) {
   const total = sum(ATTRS.map((a) => st("/picks/" + a))), params = { n };
   for (const a of ATTRS) params[a] = st("/picks/" + a);
   kids.push(...ATTRS.map((a) => ({ type: "Stepper", props: { label: LABEL[a] + " " + k.attrs[a], value: st("/picks/" + a), min: 0, max: Math.max(0, Math.min(k.left, k.cap - k.attrs[a])) } })));
   spend = btn({ label: "Raise attributes", variant: "default", icon: "plus", disabled: { $computed: "or", args: { none: cmp(total, "lt", 1), over: cmp(total, "gt", k.left) } }, reason: "Spend 1 to " + k.left + " points (cap " + k.cap + ")" },
    { action: "raise", params, confirm: { title: "Raise " + who + "'s attributes?", message: "Points can't be taken back." }, onSuccess: { set: { "/picks": picks } } });
  }
  if (at === "r") {
   const sk = u.skills || [], te = u.techs || [], sp = (j) => "/up/s/" + j, tq = (j) => "/up/t/" + j, on = (path) => ({ $cond: { $state: path, eq: 1 }, $then: true, $else: false });
   // Raisable rows first, then a grey line for each that cannot (the level that opens it, or its cause). A row keeps its place j.
   const first = (rows, draw) => rows.map((x, j) => [x.max > 0 ? 0 : 1, j, draw(x, j)]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
   // A Skill rank is a row to tap (picked or not); a Technique takes any number of steps of Core Power.
   if (sk.length) kids.push(head("Skill ranks", null, 1), ...first(sk, (x, j) => x.max > 0
    ? row([btn({ label: x.name + ": rank " + x.rank + " → " + (x.rank + 1), meta: x.cost + " SP", variant: "choice", icon: "plus", selected: on(sp(j)) }, { action: "setState", params: { statePath: sp(j), value: { $cond: { $state: sp(j), eq: 1 }, $then: 0, $else: 1 } } })])
    : x.at ? dim(x.name, "rank " + (x.rank + 1) + " at level " + x.at) : dim(x.name, "rank " + x.rank, x.off)));
   if (te.length) kids.push(head("Technique power", "1 TP each", 1), ...first(te, (x, j) => x.max > 0
    ? { type: "Stepper", props: { label: x.name + " · Core Power " + x.cp, value: st(tq(j)), min: 0, max: x.max } }
    : x.at ? dim(x.name, "Core Power " + (x.cp + 1) + " at level " + x.at) : dim(x.name, "Core Power " + x.cp, x.off)));
   // Extras and Limits are changed on the move's own build card.
   if (te.length) kids.push({ type: "Collapsible", props: { title: "Rework a Technique", defaultOpen: false }, children: [row(te.map((x) => btn({ label: "Rework " + x.name, variant: "choice", icon: "wand" }, { action: "rework", params: { name: x.name } })))] });
   if (open.r) spend = btn({ label: "Raise Skills and Techniques", variant: "default", icon: "plus", reason: "Pick 1 or more, within " + k.sp + " SP and " + k.tp + " TP",
    disabled: { $computed: "or", args: { none: cmp(sum(sk.map((x, j) => st(sp(j))).concat(te.map((x, j) => st(tq(j))), [0])), "lt", 1), sp: cmp(sum(sk.map((x, j) => ({ $math: "multiply", a: x.cost, b: st(sp(j)) })).concat([0])), "gt", k.sp), tp: cmp(sum(te.map((x, j) => st(tq(j))).concat([0])), "gt", k.tp) } } },
    { action: "up", params: { s: st("/up/s"), t: st("/up/t"), n }, confirm: { title: "Raise " + who + "'s Skills and Techniques?", message: "Points can't be taken back." }, onSuccess: { set: { "/up": up } } });
  }
  // New Skills: a name, its one line and a cost each, so the player sees what they buy. The first 4 show, 4 more in a fold;
  // the full list, and the Flaws, are on the Spend Points card.
  const ns = result.newskills || {}, offers = k.sp > 0 ? (ns.offers || []).filter((o) => o.cost <= k.sp) : [], prof = offers.find((o) => o.slug === "proficiency");
  // Proficiency asks "in what": its row opens one row a free challenge group (pick), while it can be paid for.
  const pick = at === "n" && ns.pick && prof && (ns.groups || []).length > 0;
  if (at === "n" && offers.length) {
   const rec = recommendSkills(offers, k.sp), shown = pick ? [] : offers.slice(0, 8), back = "Skill points can't be taken back.";
   const buy = (list, label) => ({ action: "buy", params: { slugs: list.map((o) => o.slug), n }, confirm: { title: label + "?", message: list.filter((o) => o.about && !shown.includes(o)).map((o) => o.name + ": " + o.about + " ").join("") + back } });
   const one = (o) => btn({ label: o.name, variant: "choice", icon: "book", description: o.about, meta: o.cost + " SP", disabled: Boolean(o.off), reason: o.off || undefined }, o.slug === "proficiency" ? { action: "group", params: { open: true } } : buy([o], "Learn " + o.name));
   if (rec.length) kids.push(row([btn({ label: "Recommended: " + rec.map((o) => o.name).join(", "), variant: "choice", icon: "sparkles", meta: rec.reduce((a, o) => a + o.cost, 0) + " SP" }, buy(rec, "Learn " + rec.map((o) => o.name).join(", ")))]));
   if (pick) kids.push(head("Proficiency in what?", null, 1), row(ns.groups.map((g) => btn({ label: "Add Proficiency in " + g, variant: "choice", icon: "book", description: "+2 to " + g + " checks.", meta: prof.cost + " SP" },
    { action: "buy", params: { slugs: ["proficiency"], group: g, n }, confirm: { title: "Learn Proficiency in " + g + "?", message: back } }))));
   else kids.push(row(shown.slice(0, 4).map(one)), shown.length > 4 ? { type: "Collapsible", props: { title: (shown.length - 4) + " more Skills", defaultOpen: false }, children: [row(shown.slice(4).map(one))] } : null);
  }
  if (!next) kids.push(row([btn({ label: "See all Skills and Flaws", variant: "secondary", icon: "book", turn: "Show me all Skills and Flaws." }, { action: "all_skills", params: {} })]));
  // The foot. Done closes the card from every step: points left stay banked, the GM goes on with the story.
  const done = (variant) => btn({ label: "Done", variant, icon: "check", turn: "I'm done with the level-up." }, { action: "done", params: {} });
  const go = (to, label, variant, icon) => btn({ label, variant, icon }, to ? { action: "go", params: { to } } : { action: "group", params: { open: false } });
  const nav = [pick ? go(null, "Back", "outline") : i > 0 ? go(steps[i - 1], "Back", "outline") : null, spend && next ? go(next, "Next", "secondary", "arrow") : null, spend || next ? done("secondary") : null];
  kids.push(row([spend || (next ? go(next, "Next: " + STEP[next], "default", "arrow") : done("default"))]), nav.some(Boolean) ? row(nav) : null);
  return { root: kCard(result.step ? kT(who + " · level " + result.level, INK, "text-lg font-serif font-bold") : letter("Banked " + result.banked_xp + " / " + result.next_threshold + " XP"), kids.filter(Boolean)), state: { picks, up } }; // no undefined, null or false child reaches Craft
 },
 actions: {
  buy: {
   input: { slugs: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 4, description: "The Skills to learn, by slug." }, group: { type: "string", optional: true, description: "Proficiency's challenge group." }, n: { type: "integer", optional: true } },
   async run({ slugs, group, n }, { game, result }) {
    shut(result);
    if (late(result, n)) return result;
    const c = await game.files("Character").get(result.id);
    if (!c) throw new Error(result.character + " is gone.");
    if (stale(result, c)) return fresh(game, result, c);
    const owned = blockedOf(c), P = await pool(game);
    if (slugs.includes("proficiency") && !freeGroups(c).includes(group)) throw new Error("Pick a challenge group for Proficiency" + (group ? ": " + group + " has a row already." : ".") + " Nothing was learned.");
    let left = (ptsOf(c).skill.budget || 0) - (ptsOf(c).skill.spent || 0);
    const add = [];
    for (const slug of slugs) {
     const o = skillOffers(P, owned.concat(add.map((p) => p[0])), left, seasonOf(c.level), mainOf(c.attributes), "", {}, fitOf(c)).find((x) => x.slug === slug);
     if (!o) throw new Error((P.find((p) => p[0] === slug) || [, , slug])[2] + " can't be learned now (owned, too costly, a later Season, a missing Skill or crew role).");
     const no = pairOff(slug, heldOf(c).concat(add.map((p) => "s." + p[0])));
     if (no) throw new Error(o.name + " can't be learned: " + no + " Nothing was learned.");
     add.push(P.find((p) => p[0] === slug));
     left -= o.cost;
    }
    await c.update({ skills: (c.skills || []).concat(add.map((p) => ({ rank: 1, skill: { slug: p[0], referenceId: p[1], fileTypeSlug: "valor-skill" }, ...(p[0] === "proficiency" ? { specialization: group } : {}) }))) });
    const after = await game.files("Character").get(result.id);
    const sp = after && typeof ptsOf(after).skill.spent === "number" ? (ptsOf(after).skill.budget || 0) - ptsOf(after).skill.spent : left;
    const now = after ? sheetOf(result, after) : {};
    return { ...result, n: (result.n || 0) + 1, step: "n", notice: null, bought: (result.bought || []).concat(add.map((p) => p[2] + (p[0] === "proficiency" ? " in " + group : ""))), ...now, card: { ...(now.card || result.card), sp },
     upgrades: after ? await upgradesOf(game, after) : result.upgrades, newskills: after ? await offersOf(game, after, P) : result.newskills };
   },
  },
  // Proficiency's group pick opens and closes.
  group: {
   input: { open: { type: "boolean" } },
   async run({ open }, { result }) { shut(result); return { ...result, step: "n", newskills: { ...result.newskills, pick: open } }; },
  },
  // Back and Next: the step the card shows.
  go: {
   input: { to: { type: "string" } },
   async run({ to }, { result }) { shut(result); return { ...result, notice: null, step: Object.keys(STEP).includes(to) ? to : result.step || "n" }; },
  },
  package: {
   input: {},
   async run(_, { game, result }) {
    shut(result);
    if (result.packaged) throw new Error("The package is already applied.");
    const spent = await packageOf(game, result);
    await fill(game, spent);
    const after = await game.files("Character").get(result.id), r = after ? { ...spent, ...sheetOf(spent, after) } : spent;
    return r.packaged ? adv(r) : r;
   },
  },
  done: {
   input: {},
   startsTurn: true,
   async run(_, { game, result }) {
    shut(result);
    const c = await game.files("Character").get(result.id), p = c ? ptsOf(c) : null, k = result.card;
    const left = (p ? p.attribute.remaining : k.left) + " attribute, " + (p ? p.skill.remaining : k.sp) + " Skill and " + (p ? p.technique.remaining : k.tp) + " Technique points";
    return { ...result, ...(c ? sheetOf(result, c) : {}), done: "Points left stay banked: " + left + ".", gm: result.character + (result.fresh ? " has spent their starting points. " + left + " stay banked for later. Confirm in one line, then run Do First." : " is done with the level-up. " + left + " stay banked for later. Confirm in one line, then go on with the story from where it paused.") };
   },
  },
  all_skills: {
   input: {},
   startsTurn: true,
   async run(_, { result }) {
    shut(result);
    return { ...result, gm: "Run Spend Points with character " + result.character + ": its card lists every Skill and Flaw. Say in one line that the card is ready. Write no story." };
   },
  },
  rework: {
   input: { name: { type: "string" } },
   startsTurn: true,
   async run({ name }, { result }) {
    shut(result);
    return { ...result, gm: "Run Build Technique with character " + result.character + " and change \"" + name + "\": its card changes the move's Extras and Limits. Write no story." };
   },
  },
  // Raise what you have: the picked Skill ranks and Technique power, in one save.
  up: {
   input: { s: { type: "array", optional: true, description: "Ranks to add, one number a Skill row of the card." }, t: { type: "array", optional: true, description: "Core Power to add, one number a Technique row of the card." }, n: { type: "integer", optional: true } },
   async run({ s, t, n }, { game, result }) {
    shut(result);
    if (late(result, n)) return result;
    const c = await game.files("Character").get(result.id);
    if (!c) throw new Error(result.character + " is gone.");
    if (stale(result, c)) return fresh(game, result, c);
    const all = await upgradesOf(game, c), old = result.upgrades || {}, p = ptsOf(c);
    // A pick is a row of the card, by its place, and how many steps. The row is found again on the sheet by its id.
    const picked = (rows, now, by) => (rows || []).map((x, j) => ({ x, u: now.find((y) => y.id === x.id), by: Math.max(0, Math.floor(Number((by || [])[j]) || 0)) })).filter((q) => q.by > 0);
    const S = picked(old.skills, all.skills, s), T = picked(old.techs, all.techs, t);
    if (!S.length && !T.length) throw new Error("Pick at least 1 rank or 1 Core Power.");
    for (const q of S.concat(T)) {
     if (!q.u) throw new Error(q.x.name + " can't be raised.");
     if (q.by > q.u.max) throw new Error(q.u.off || q.u.name + " can go up " + q.u.max + " now.");
    }
    const spLeft = (p.skill.remaining || 0) - S.reduce((a, q) => a + q.by * q.u.cost, 0), tpLeft = (p.technique.remaining || 0) - T.reduce((a, q) => a + q.by, 0);
    if (spLeft < 0 || tpLeft < 0) throw new Error(short(spLeft, tpLeft));
    const was = { skills: c.skills || [], techniques: c.techniques || [] }, now = { skills: was.skills, techniques: was.techniques };
    for (const q of S) {
     const hit = (k) => k && k.skill && (k.skill.slug || k.skill.referenceId) + "|" + (k.specialization || "") === q.u.id;
     if (q.u.ref && !now.skills.some(hit)) { now.skills = now.skills.concat([{ skill: q.u.ref, rank: q.by, specialization: q.u.id.slice(q.u.id.indexOf("|") + 1) }]); continue; }
     if (!now.skills.some(hit)) throw new Error("Not on their sheet.");
     now.skills = now.skills.map((r) => (hit(r) ? { ...r, rank: (r.rank || 1) + q.by } : r));
    }
    for (const q of T) {
     const tf = (c.technique_files || []).find((f) => f && f.T && f.T.key === q.u.id && f.q && f.q.grant_source === "learned"), ref = tf && tf.q.technique;
     const hit = (r) => r && r.technique && ref && (r.technique.referenceId && ref.referenceId ? r.technique.referenceId === ref.referenceId : (r.technique.slug || r.technique) === (ref.slug || ref));
     if (!now.techniques.some(hit)) throw new Error("Not on their sheet.");
     now.techniques = now.techniques.map((r) => (hit(r) ? { ...r, core_power: (r.core_power || 1) + q.by } : r));
    }
    await c.update(now);
    const after = await game.files("Character").get(result.id);
    // The sheet has the last word: short after the save, the press is refused (a throw saves nothing).
    if (ptsOf(after).skill.remaining < 0 || ptsOf(after).technique.remaining < 0) throw new Error(short(ptsOf(after).skill.remaining, ptsOf(after).technique.remaining));
    return adv({ ...result, notice: null, ranked: (result.ranked || []).concat(S.map((q) => q.u.name + " " + (q.u.rank + q.by)), T.map((q) => q.u.name + " Core Power " + (q.u.cp + q.by))),
     ...sheetOf(result, after), upgrades: await upgradesOf(game, after) });
   },
  },
  raise: {
   input: {
    guts: { type: "integer", minimum: 0, maximum: 27, optional: true },
    mind: { type: "integer", minimum: 0, maximum: 27, optional: true },
    spirit: { type: "integer", minimum: 0, maximum: 27, optional: true },
    agility: { type: "integer", minimum: 0, maximum: 27, optional: true },
    strength: { type: "integer", minimum: 0, maximum: 27, optional: true },
    n: { type: "integer", optional: true },
   },
   async run(picks, { game, result }) {
    shut(result);
    if (late(result, picks.n)) return result;
    const c = await game.files("Character").get(result.id);
    if (!c) throw new Error(result.character + " is gone.");
    if (stale(result, c)) return fresh(game, result, c);
    const add = {};
    let sum = 0;
    for (const a of ATTRS) { add[a] = picks[a] || 0; sum += add[a]; }
    if (sum < 1) throw new Error("Pick at least 1 point.");
    if (sum > ptsOf(c).attribute.remaining) throw new Error(c.$name + " has " + ptsOf(c).attribute.remaining + " attribute points left.");
    const attrs = { ...c.attributes };
    const raised = [];
    for (const a of ATTRS) {
     if (!add[a]) continue;
     const to = (attrs[a] || 0) + add[a];
     if (to > ptsOf(c).attribute.cap) throw new Error(LABEL[a] + " can go up to " + ptsOf(c).attribute.cap + ".");
     attrs[a] = to;
     raised.push(LABEL[a] + " " + to);
    }
    await c.update({ attributes: attrs });
    await fill(game, result);
    const after = await game.files("Character").get(result.id);
    return adv({ ...result, notice: null, spent: result.spent.concat(raised), ...sheetOf(result, after) });
   },
  },
 },
});
