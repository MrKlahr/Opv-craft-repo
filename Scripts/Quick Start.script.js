// $craft {"referenceId":"01a2430d-4f26-72fa-a2ca-43628eca45f2","metadata":{"schemaVersionId":"file-designation-metadata:v14","script":{"version":2}}}
// Quick Start ("just help me set up a character ready to play"): a new character's whole setup in one go,
// through the scripts that own each step, so the sheet ends up exactly as the step-by-step cards would leave it:
// 1. Skills: Spend Points with picks (its own pick checks and Save, the "build" row);
// 2. where the story starts: Spend Points with start and place (its own choice, the "start" row);
// 3. moves: Build Technique with draft (its own checks and Save), one move a call until the Technique Points are spent.
// 4. above level 1: apply-level with spend and pack (its Recommended package) for the points the level gives.
// The picks are scored from the sheet's own text and tags, so the same sheet always gets the same build. No Flaws are added.
// The Skill list is the visible page "Script Data - Purchasable Skills" (apply-level's data page), never a copy here.

function ptsOf(c) { const p = (c && c.points) || {}; return { attribute: p.attribute || {}, skill: p.skill || {}, technique: p.technique || {}, ultimate: p.ultimate || {} }; }
const lc = (s) => String(s == null ? "" : s).toLowerCase().trim();
const refOf = (x) => (x && (x.referenceId || x.$referenceId || x.slug)) || x;
const seasonOf = (lv) => (lv >= 16 ? 4 : lv >= 11 ? 3 : lv >= 6 ? 2 : 1);
const has = (c, kind) => (c.advancement_history || []).some((h) => h && h.kind === kind);
// Moves of their own: personal Techniques, named "<Character name>: <title>" (the same meaning as Do First and Plan Season).
const ownMoves = (c) => (c.technique_view || []).filter((t) => t && t.grant_source === "learned" && lc(t.name).startsWith(lc(c.$name) + ":")).length;
// A run stops starting new steps past this, and returns run_again (one run has 3 seconds; a sheet is slow to open).
const BUDGET_MS = 1000;

// ---- The fighting style, from the Kits and the weapon ----
// [style, Kit slugs, weapon words]
const STYLES = [
  ["gun", ["marksman"], /\b(gun|pistol|rifle|musket|flintlock|revolver|bow|sling|slingshot|cannon|bazooka|blunderbuss)s?\b/],
  ["blade", ["swordsman"], /\b(sword|katana|blade|sabre|saber|cutlass|knife|knives|dagger|axe|spear|naginata|scythe|rapier|machete|nodachi|wakizashi)s?\b/],
  ["kick", ["black-leg-style"], null],
  ["fist", ["brawler", "fish-man-karate"], /\b(knuckles?|gauntlets?|fists?)\b/],
];
function styleOf(c) {
  const kits = c.kit_files || [], kslugs = (c.sources || []).map((k) => lc(k && k.slug));
  const weapon = (c.item_files || []).find((i) => i && refOf(i.item) === refOf(c.equipped && c.equipped.weapon)) || null;
  const wname = String((weapon && weapon.name) || "");
  const fruit = kits.find((k) => k && (k.keywords || []).includes("devil-fruit")) || null;
  let style = (STYLES.find((s) => s[1].some((k) => kslugs.includes(k))) || STYLES.find((s) => s[2] && s[2].test(lc(wname))) || [null])[0];
  if (!style) style = fruit ? "fruit" : "plain";
  return { style, fruit, logia: Boolean(fruit && (fruit.keywords || []).includes("logia")), weapon: wname, kits: kits.map((k) => k && k.id).filter(Boolean) };
}
// The attack attribute: the best of the style's own, by the sheet's Base Attributes (first listed wins a tie).
const ATTRS = { gun: ["agility", "mind"], blade: ["strength", "agility"], kick: ["agility", "strength"], fist: ["strength", "agility"], fruit: ["spirit", "mind", "strength", "agility"], plain: ["strength", "agility", "mind", "spirit"] };
function attrOf(c, style) { const a = c.attributes || {}; return ATTRS[style].reduce((b, x) => ((a[x] || 0) > (a[b] || 0) ? x : b), ATTRS[style][0]); }

// ---- Skills ----
// What a sheet says about its owner, as words a Skill's own text can match: [sheet words, Skill text words, weight].
const MAIN = {
  strength: [/strength and agility attack|\bmuscle\b|strength/, 4], agility: [/strength and agility attack|dexterity|\bmove\b/, 4],
  mind: [/mind and spirit attack|intuition|stamina/, 4], spirit: [/mind and spirit attack|\baura\b|stamina/, 4], guts: [/resolve|max health|defense/, 4],
};
const STYLE_WORDS = { gun: [/ranged|reach/, 4], blade: [/melee|reach one space|polearm/, 1], kick: [/move|dexterity/, 2], fist: [/melee|beside you|health/, 2], fruit: [/stamina|mind and spirit/, 2], plain: [/health|defense/, 1] };
const PERSONA = [
  [/\b(brave|bold|fearless|cocky|confident|daring)/, /start every fight with \+1 valor|valor/, 2],
  [/\b(loyal|protect|kind|gentle|caring|guardian)/, /ally|crew mate|cover/, 2],
  [/\b(cunning|sly|trick|sneak|liar|clever|sarcastic|schem)/, /surprised|feint|hide|sneak|size-up|intuition roll/, 2],
  [/\b(calm|watch|observ|quiet|patient|cautious|suspicious)/, /ambush|see a foe|intuition|darkness/, 2],
  [/\b(hot-?head|reckless|angry|fierce|wild|rage|temper)/, /\+1 to hit|critical health|attacks?\b/, 2],
  [/\b(leader|captain|inspir|cheerful|friendly)/, /give 1 valor|an ally|crew/, 2],
  [/\b(tough|stubborn|endur|grit|iron)/, /max health|defense|resolve/, 2],
];
// Skills that change who someone is: only when the sheet's own words say so.
const CONCEPT = { "increased-size": /\b(huge|giant|big|tall|large|massive)\b/, "improved-swimming": /\b(swim|fish-?man|merfolk|diver)/, darksight: /\b(dark|night|blind)/ };
// A kind of Skill counts for so much on its own: always-on strengths first, a Companion only with a pet in the concept.
const KIND = { permanent: 3, active: 2, reaction: 2, overdrive: 2, boost: 2, situational: 1, challenge: 0, companion: -9 };

async function skillPage(game) {
  const page = await game.files("Lore").get("Script Data - Purchasable Skills");
  const m = /```json\s*([\s\S]*?)```/.exec(String((page && page.content) || ""));
  if (!m) throw new Error("The page Script Data - Purchasable Skills cannot be read. Tell the world's author.");
  return JSON.parse(m[1]);
}
// The picks: the best-scoring set of Skills whose cost is exactly the points left (or as near under as the costs allow).
function choose(c, rows, st) {
  const lv = c.level || 1, left = ptsOf(c).skill.remaining || 0, main = attrOf(c, "plain"), attack = attrOf(c, st.style), a = c.attributes || {};
  const best = ["strength", "agility", "mind", "spirit", "guts"].reduce((b, x) => ((a[x] || 0) > (a[b] || 0) ? x : b), "strength");
  const text = lc([c.personality, c.description, c.background, (c.traits || []).join(" "), c.dream].join(" "));
  // A Skill a held Kit gives free is owned: Spend Points raises it only above the free rank.
  const owned = new Set((c.skills || []).concat((c.innate && c.innate.skills) || []).map((k) => refOf(k.skill)));
  const roles = c.crew_role || [], pet = /\b(pet|companion|animal|bird|dog|beast|mount)\b/.test(text);
  const items = [];
  for (const r of rows) {
    const [slug, id, name, cost, kind, season, inPlay, stats, needs, rl, kits] = r;
    if (slug === "proficiency" || season > seasonOf(lv) || owned.has(id) || owned.has(slug) || needs) continue;
    const gate = (rl || "") || (kits || []).length;
    const opened = String(rl || "").split(",").some((x) => x && roles.includes(x)) || (kits || []).some((k) => st.kits.includes(k[0]));
    if (gate && !opened) continue;
    const words = lc(name + " " + inPlay + " " + (stats || "").replace(/_/g, " "));
    if (CONCEPT[slug] && !CONCEPT[slug].test(text)) continue;
    let score = (KIND[kind] || 0) + (opened ? 6 : 0) + (kind === "companion" && pet ? 10 : 0);
    // The Skill that raises the attack the moves use, or the toughness of a Guts build, comes first.
    const raises = String(stats || "").split(",");
    if (raises.includes(attack + "_attack")) score += 10;
    if (best === "guts" && (raises.includes("max_health") || raises.includes("defense"))) score += 6;
    if (MAIN[best][0].test(words)) score += MAIN[best][1];
    if (best !== main && MAIN[main][0].test(words)) score += 2;
    if (STYLE_WORDS[st.style][0].test(words)) score += STYLE_WORDS[st.style][1];
    for (const p of PERSONA) if (p[0].test(text) && p[1].test(words)) score += p[2];
    if (score > 0) items.push({ kind: "skills", slug, name, cost, score });
  }
  // Proficiency fills what is left, one challenge group at a time, best groups first (2 points each).
  const groups = (c.challenge_rolls || []).filter((g) => g && g.name).slice().sort((x, y) => (y.best_modifier || 0) - (x.best_modifier || 0));
  const prof = rows.find((r) => r[0] === "proficiency");
  const hasGroup = (g) => (c.skills || []).concat((c.innate && c.innate.skills) || []).some((k) => refOf(k.skill) === (prof && prof[1]) && lc(k.specialization).startsWith(lc(g)));
  groups.filter((g) => !hasGroup(g.name)).slice(0, 4).forEach((g, i) => prof && items.push({ kind: "skills", slug: "proficiency:" + g.name, name: "Proficiency: " + g.name, cost: prof[3], score: 1 + (i < 2 ? 1 : 0) }));
  // Knapsack on cost: the most points spent first, then the highest score; a tie keeps the earlier set.
  const dp = [{ score: 0, set: [] }];
  for (const it of items) for (let cst = left; cst >= it.cost; cst--) {
    const prev = dp[cst - it.cost];
    if (prev && (!dp[cst] || prev.score + it.score > dp[cst].score)) dp[cst] = { score: prev.score + it.score, set: prev.set.concat([it]) };
  }
  for (let cst = left; cst >= 0; cst--) if (dp[cst]) return { left, spent: cst, picks: dp[cst].set };
  return { left, spent: 0, picks: [] };
}

// ---- Moves ----
// Each move: a Damage move in the style; the second hits a crowd. [name, look, Modifier]
const KIT = {
  gun: [["{W} Shot", "A quick aimed shot from the {w}.", ["ranged-technique"]], ["Scatter Shot", "Rapid shots from the {w} spray across a crowd.", ["ranged-technique", "multiple-targets"]], ["Piercing Line", "A shot from the {w} that punches through everyone in a line.", ["line-attack"]]],
  blade: [["{W} Slash", "A fast, hard cut with the {w}.", []], ["Whirling {W}", "A full spin of the {w} that cuts everyone close.", ["whirlwind-attack"]], ["Flying {W} Cut", "A cut of the {w} that sends its edge flying at a far foe.", ["ranged-technique"]]],
  kick: [["Hammer Kick", "A heavy kick driven down from the hip.", []], ["Whirl Kick", "A spinning kick that sweeps everyone close.", ["whirlwind-attack"]], ["Air Kick", "A kick so fast its blast hits a far foe.", ["ranged-technique"]]],
  fist: [["Hammer Fist", "A heavy punch thrown with the whole body.", []], ["Brawler's Spin", "Swinging fists that hit everyone close.", ["whirlwind-attack"]], ["Shockwave Punch", "A punch whose shock hits a far foe.", ["ranged-technique"]]],
  fruit: [["{F} Strike", "The power of the {f} driven into one foe.", []], ["{F} Wave", "The power of the {f} let loose in a line.", ["line-attack"]], ["{F} Burst", "The power of the {f} bursts around a foe.", ["blast-radius"]]],
  plain: [["Hard Strike", "A hard, well-aimed blow.", []], ["Sweeping Blow", "A wide swing that hits everyone close.", ["whirlwind-attack"]], ["Thrown Strike", "Whatever is at hand, thrown hard at a far foe.", ["ranged-technique"]]],
};
// Modifier levels as Build Technique counts them for these (Whirlwind: 1 for Strength or Agility, else 2).
const modLevels = (k, attr) => (k === "blast-radius" ? 2 : k === "whirlwind-attack" && !["strength", "agility"].includes(attr) ? 2 : 1);
function moveOf(c, st, n) {
  const list = KIT[st.style], row = list[Math.min(n, list.length - 1)], cap = (c.level || 1) + 3, tp = ptsOf(c).technique.remaining || 0;
  const attr = attrOf(c, st.style), mods = row[2].filter((k) => modLevels(k, attr) < Math.min(cap, tp)).slice();
  const level = Math.min(cap, tp), cp = Math.min(23, level - mods.reduce((x, k) => x + modLevels(k, attr), 0)); // 23: the most Core Power a Technique holds
  // No name left for one more move: the Technique Points left go to apply-level's package (it raises the moves built).
  if (cp < 1 || n > list.length + 3) return null;
  const word = String(st.weapon || "").split(/\s+/).filter(Boolean).pop() || (st.style === "gun" ? "Pistol" : "Blade");
  const fname = st.fruit ? String(st.fruit.name).replace(/\s*\(.*$/, "") : "fruit";
  const fill = (x) => x.replace("{W}", word[0].toUpperCase() + word.slice(1)).replace("{w}", lc(st.weapon || word)).replace("{F}", fname.replace(/\s+no mi.*$/i, "")).replace("{f}", fname);
  let name = fill(row[0]);
  if (n >= list.length) name += " " + ["II", "III", "IV", "V"][Math.min(n - list.length, 3)];
  return { name, look: fill(row[1]), draft: { core: "damage", attribute: attr, cp, mods } };
}

async function setUp(game, character) {
  const t0 = Date.now(), done = [];
  const sheet = async () => {
    const raw = String(character || "").trim(), c = raw ? await game.files("Character").get(raw) : await game.playerCharacter();
    if (!c) throw new Error(raw ? "No Character called " + raw + "." : "No player character has joined yet. Run Quick Start again once the player's character is in the game.");
    return c;
  };
  let c = await sheet();
  const who = c.$name, st = styleOf(c);
  // Above level 1 a step reads many more files (Skills, moves): one step a run keeps each run under its 100 lookups.
  let steps = 0;
  const late = () => Date.now() - t0 > BUDGET_MS || ((c.level || 1) > 1 && steps > 0);
  // 1. Skills and Flaws.
  if (!has(c, "build")) {
    const pick = choose(c, await skillPage(game), st);
    const r = await scripts.spendPoints({ character: who, picks: pick.picks.map((x) => ({ kind: x.kind, slug: x.slug })) });
    done.push("Skills: " + (pick.picks.map((x) => x.name).join(", ") || "none") + " (" + pick.spent + " of " + pick.left + " points).");
    if (!/ 0 Skill Points left/.test(String(r.saved || ""))) done.push(String(r.saved || ""));
    c = await sheet(); steps++;
  }
  // 2. Where the story starts.
  let where = c.creation_start_location && c.creation_start_location.slug ? c.creation_start_location : null;
  if (!has(c, "start")) {
    if (late()) return again(who, done);
    // The start card's own recommended place (its side, group, level and birthplace decide it there).
    const p = (await scripts.spendPoints({ character: who, start: true, place: "rec" })).where.rec;
    where = { slug: p[1], name: p[0] }; done.push("Starts in " + p[0] + ".");
    c = await sheet(); steps++;
  }
  // 3. Moves, one Build Technique call each, until the Technique Points are spent.
  for (let i = 0; i < 4 && (ptsOf(c).technique.remaining || 0) > 0; i++) {
    if (late()) return again(who, done);
    const mv = moveOf(c, st, ownMoves(c));
    if (!mv) break;
    const r = await scripts.buildTechnique({ character: who, name: mv.name, look: mv.look, draft: mv.draft });
    done.push(String(r.saved || mv.name).split(":")[0] + " (" + mv.look + ")");
    c = await sheet(); steps++;
  }
  // 4. A start above level 1: the points the level gives beyond the creation answers, spent by apply-level's Recommended package.
  if ((c.level || 1) > 1 && !has(c, "start-level") && (ptsOf(c).attribute.remaining || 0) + (ptsOf(c).skill.remaining || 0) + (ptsOf(c).technique.remaining || 0) > 0) {
    if (late()) return again(who, done);
    const r = await scripts.applyLevel({ character: who, spend: true, pack: true });
    done.push("Level " + c.level + ": " + r.done);
  }
  const place = where ? where.name || String(where.slug || "").split("-").filter(Boolean).map((x) => x[0].toUpperCase() + x.slice(1)).join(" ") : null;
  const summary = who + " is set up. " + done.join(" ") + " They can change any of it later on the normal cards: Spend Points for Skills, Build Technique for moves.";
  return { done: true, character: who, place, tell_them: "Tell the player in table talk: " + summary + (place ? " Move the scene to " + place + " with update(), then run Do First." : " Then run Do First."), next_call: "Run Do First.", run_again: null };
}
const again = (who, done) => ({ done: false, character: who, tell_them: "Quick Start for " + who + " is part done: " + done.join(" ") + " Run Quick Start again now.", next_call: "Run Quick Start.", run_again: true });

export default defineScript({
  description:
    "Sets up a new character ready to play in one go: spends their Skill Points on Skills that fit the sheet, picks where the story starts, and builds their first moves. Run it when the player asks for a quick setup instead of the step-by-step cards. Its result names the place to move the scene to.",
  beforeNarrationTrigger: "The player wants their new character set up quickly, ready to play.",
  visibility: "gm",
  input: {
    character: { type: "string", optional: true, description: "Whose setup: the Character's name. Leave out for the player's character." },
  },
  async run({ character }, { game }) {
    return setUp(game, character);
  },
});
