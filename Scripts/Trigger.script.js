// $craft {"referenceId":"01a20a45-4f9a-73e8-b3cc-ad45615060c7","metadata":{"schemaVersionId":"file-designation-metadata:v14","script":{"version":2}}}
// Trigger: a Flaw or Skill comes into play. The card shows whose it is and what set it off; its rule goes to the GM.
// For the player's character a Flaw with a choice gets buttons, and the card writes the Valor itself.

const lc = (s) => String(s == null ? "" : s).toLowerCase().trim();
const slug = (s) => lc(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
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
// SHARED:BARE_ONCE:BEGIN (edit opv-tests/shared-memo.js, then sync-shared.py) A call with no input answers once a reply: the same answer again says so, the third time it throws (the GM called on until the reply's 15 runs were gone). A repeat never orders its own script again: live, an answer that did was followed by the same empty call 232 of 289 times, any other 36 to 50%. The mark "Bare runs" keeps one hash a script.
async function bareOnce(game, script, input, run) {
  const result = await run();
  // A job's next step may read like the last one, and a finished world update has its own receipt: neither is marked. The mark is
  // one save more, and a run of 30 saves would throw and take its work back.
  if (result.run_again || result.done && result.update_key || Object.values(input || 0).some((v) => v != null)) return result;
  const text = JSON.stringify(result); let sum = 0;
  for (let i = 0; i < text.length; i++) sum = (sum * 31 + text.charCodeAt(i)) | 0;
  const hash = text.length + "." + sum, turn = game.currentTurn, file = await memoFile(game, true), old = file.marks?.["Bare runs"], seen = old?.t === turn ? old.s : {};
  // The first repeat is told to stop, the next one throws: the player sees every throw as "<script> ran into a problem" (27 Dec 2026).
  const again = seen[script] === hash, call = result.next_call, own = !call || RegExp("run" + script, "i").test(call.replace(/\W/g, "")), stop = own ? "Nothing more. Write the story." : "Same answer. " + call;
  if (seen[script] === hash + "!") throw new Error(stop);
  await file.update({ marks: { ...file.marks, "Bare runs": { t: turn, s: { ...seen, [script]: hash + (again ? "!" : "") } } } });
  return again ? { ...result, tell_them: stop, next_call: own ? null : call } : result;
}
// SHARED:BARE_ONCE:END
// SHARED:AI_TRIM:BEGIN (edit opv-tests/shared-ai.js) trimText: one line, cut to n characters with "…".
const trimText = (x, n) => { const t = String(x == null ? "" : x).replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t; };
// SHARED:AI_TRIM:END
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

// Flaws whose rule is a choice or a Valor loss: what each button says and does. {t} is the target named in the run.
const CHOICES = {
  "hot-blooded": [{ label: "Go after {t}", note: "Your next Attack action must target {t}." }, { label: "Hold back: lose 2 Valor", valor: -2 }],
  "honor-code": [{ label: "Keep the code", note: "No Damage or Weaken Technique that breaks it." }, { label: "Defended without striking back", note: "In a fight the 1 Valor is taken by itself." }],
  "reckless-protector": [{ label: "Shield {t}", note: "Use your Move action to stand beside {t}." }, { label: "Stay put: lose 2 Valor", valor: -2 }],
  "hubris": [{ label: "Gloat", note: "Your next Support action is spent posturing." }, { label: "Stay focused: lose 1 Valor", valor: -1 }],
  "compulsion": [{ label: "Give in", note: "No Support action this round." }, { label: "Resist: lose 1 Valor", valor: -1 }],
  "smile-laughter": [{ label: "Laugh it out", note: "No Support action this round." }, { label: "Hold it in: lose 1 Valor", valor: -1 }],
  "greedy": [{ label: "Go for the prize", note: "-1 to Resolve and Composure rolls to resist it." }, { label: "Walk away: lose 1 Valor", valor: -1 }],
  "violent": [{ label: "No Damage Technique this turn: lose 2 Valor", valor: -2 }],
  "vulnerable-vessel": [{ label: "Vessel broken: lose 2 Valor", valor: -2, condition: "Vessel broken", note: "Attack gives -2 to Defense rolls until it is restored." }],
};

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
// SHARED:CARDVIVRE:BEGIN
// The Vivre Card (vivre.png, 288 x 160, a torn scrap that smoulders at one corner): e at the head, whose trait t, what
// set it off x; a stamp st.
const kVivre = (e, t, x, st) => kS({ gap: "none", align: "center", bgImage: KA + "813767fd-8ebf-4128-8ac1-9455deed391e", className: "relative self-center w-72 h-40 shrink-0 px-8 pt-5 text-center" }, [
  kT(e, "#5a3a1a", "max-w-full truncate text-xs tracking-wide uppercase"),
  kT(t, "#2b1a0e", "max-w-full line-clamp-2 text-xl font-serif font-bold italic leading-tight"),
  x ? kT(x, "#5a3a1a", "max-w-full truncate text-xs italic") : null,
  st ? kStamp(st) : null]);
// SHARED:CARDVIVRE:END
export default defineScript({
  description:
    "Shows a Flaw or Skill coming into play: whose it is and what set it off. It returns the rule: play it out in the story. Give character, trait (the Flaw's or Skill's name) and cause. For the player's character a Flaw with a choice gets buttons, and the card writes the Valor loss. For an NPC, do what the result says. For a Skill an event sets off, do what the result says.",
  beforeNarrationTrigger:
    "An event sets off a Flaw (taunt, broken code, fallen ally) or an event Skill (knock-out survived), no other script fits.",
  input: {
    character: { type: "string", optional: true, description: "Whose Flaw or Skill it is: the Character's name." },
    trait: { type: "string", optional: true, description: "The Flaw's or Skill's name as the sheet lists it (\"Hot-Blooded\")." },
    cause: { type: "string", optional: true, description: "What set it off, in a few words (\"Arlong mocks his dream\")." },
    target: { type: "string", optional: true, description: "Who it is about: the taunting enemy, the ally in danger." },
  },
  async run({ character, trait, cause, target }, { game }) {
    // A call with no input is a repeat (turn 0788b071, eight in one reply): told twice, then stopped.
    if (!character && !trait) return bareOnce(game, "trigger", {}, async () => ({ chosen: null, tell_them: "Nothing to show. Write the story now.", next_call: null, run_again: null }));
    if (!character || !trait) throw new Error("Give both character and trait.");
    cause = cause ? trimText(cause, 120) : cause;
    target = target ? trimText(target, 60) : target;
    const c = await need(game, "Character", character, "Trigger", "character");
    const want = slug(trait);
    const fit = (x) => x && (slug(x.key) === want || slug(String(x.name || "").replace(/\s*\(.*\)$/, "")) === want);
    const flaws = c.flaw_view || [], skills = c.passive_view || [];
    let flaw = flaws.find(fit), skill = flaw ? null : skills.find(fit);
    // A racial or lent Skill or Flaw (Zenkai) may be on the sheet without a row in the views: take it from the sheet's own lists and read its rule from its file.
    if (!flaw && !skill) {
      const fl = (c.flaw_files || []).find(fit), sk = fl ? null : (c.skill_files || []).find(fit);
      const row = fl || sk;
      if (row) {
        let f = null;
        try { f = await game.files(fl ? "Valor Flaw" : "Valor Skill").get(row.flaw || row.skill || row.name); } catch (e) { f = null; }
        const made = { key: row.key, name: row.name, effect: (f && (f.effect || f.description)) || "", rank_label: row.rank > 1 ? "rank " + row.rank : null };
        if (fl) flaw = made; else skill = made;
      }
    }
    if (!flaw && !skill) {
      const all = flaws.concat(skills).map((x) => String(x.name || "").replace(/\s*\(.*\)$/, "")).filter(Boolean);
      // One only, and only when every word of the shorter name stands whole in the longer one, as need() does for people.
      const words = (x) => slug(x).split("-").filter((w) => w.length > 2), near = [...new Set(all)].filter((n) => { const a = words(trait), b = words(n), [s, l] = a.length < b.length ? [a, b] : [b, a]; return s.length > 0 && s.every((x) => l.includes(x)); }), best = near.length === 1 ? near[0] : null;
      throw new Error(c.$name + " has no Flaw or Skill called " + trait + "." + (best ? " Run Trigger again with character: " + c.$name + " and trait: " + best + "." : "") + " Flaws: " + (flaws.map((x) => x.name).join(", ") || "none") + ". Skills: " + (skills.map((x) => x.name).join(", ") || "none") + ".");
    }
    const it = flaw || skill;
    const key = slug(String(it.name || "").replace(/\s*\(.*\)$/, ""));
    let file = null;
    try { file = await game.files(flaw ? "Valor Flaw" : "Valor Skill").get(String(it.name || "").replace(/\s*\(.*\)$/, "")); } catch (e) { file = null; }
    const pc = await game.playerCharacter();
    const mine = Boolean(pc && pc.$id === c.$id);
    const t = target || "them";
    const choices = flaw && mine ? (CHOICES[key] || []).map((x) => ({ label: x.label.replace(/\{t\}/g, t), note: (x.note || "").replace(/\{t\}/g, t), valor: x.valor || 0, condition: x.condition || null })) : [];
    const rule = String(it.effect || "").slice(0, 600);
    // Crisis counted twice (turn 92e4adbf): a Skill whose in_play names no "GM's call", or a Kit Skill the sheet or a fight script counts, is not the GM's to apply.
    const counted = Boolean(file?.triggers?.length || (!flaw && file && (file.in_play ? !file.in_play.includes("GM's call") : file.stat_adjustments?.length || ["conqueror-s-pressure", "great-accuracy", "great-evasion", "sulong"].includes(key))));
    return {
      who: c.$name, who_file: c.$id, trait: it.name, trait_file: file ? file.$id : null, kind: flaw ? "Flaw" : "Skill", rank: it.rank_label || null,
      rule, cause: cause || null, target: target || null, choices, chosen: null,
      tell_them: c.$name + "'s " + (flaw ? "Flaw " : "Skill ") + it.name + " comes into play" + (cause ? " (" + cause + ")" : "") + ": " + rule + (choices.length ? " The player chooses on the card." : counted ? " The sheet, the scripts or its button on the player's card count this. Change nothing on the sheet; say it in one line of table talk." : flaw ? " Decide for them by their personality, and write any Valor it costs." + ((CHOICES[key] || []).length === 1 && CHOICES[key][0].condition ? " Write ▼ " + CHOICES[key][0].condition + " on their Fighters row." : "") : " Apply what it gives now and write it on their sheet; say the gain in one line of table talk."),
      next_call: null,
      run_again: null,
    };
  },
  // The card: the owner's Vivre Card (5 Dec 2026): whose trait and what set it off; under it the trait's file and the
  // choices. A choice made stamps the card.
  card(result) {
    if (!result.trait) return null;
    const done = result.chosen;
    return kCard(kVivre(result.kind + " activated" + (result.rank ? " · " + result.rank : ""), result.who + ": " + result.trait, done ? null : result.cause, done ? "Chosen" : null), [
      result.trait_file && { type: "FileTiles", props: { files: [result.trait_file], layout: "row", size: "md" } },
      done && result.cause && kLine("Set off by", result.cause),
      done && kNote("Chosen", done),
      !done && (result.choices || []).length && {
        type: "Actions", props: { align: "stretch" },
        children: result.choices.map((x, i) => ({ type: "Button", props: { label: x.label, variant: "choice", icon: x.valor ? "zap" : "check", description: x.note || undefined, turn: result.trait + ": " + x.label + "." + (x.valor ? " (The card already took the Valor.)" : "") }, on: { press: { action: "choose", params: { pick: i } } } })),
      },
    ].filter(Boolean));
  },
  actions: {
    choose: {
      input: { pick: { type: "integer", minimum: 0 } },
      startsTurn: true,
      async run({ pick }, { game, result }) {
        if (result.chosen) throw new Error("This card is used: " + result.chosen);
        const x = (result.choices || [])[pick];
        if (!x) throw new Error("That choice is not on this card.");
        const me = await game.playerCharacter();
        if (!me || me.$id !== result.who_file) throw new Error("Only " + result.who + " chooses on this card.");
        let wrote = "";
        if (x.valor) {
          const was = me.valor || 0, now = Math.max(-10, was + x.valor);
          await me.update({ valor: now });
          wrote = " Valor " + was + " -> " + now + ".";
        }
        if (x.condition && !(me.conditions || []).includes(x.condition)) { await me.update({ conditions: (me.conditions || []).concat([x.condition]) }); wrote += " Condition " + x.condition + " set: remove it when it ends."; }
        return { ...result, chosen: x.label + "." + (x.note ? " " + x.note : "") + wrote, gm: result.who + " chose: " + x.label + "." + (x.note ? " " + x.note : "") + wrote + " Narrate it and hold them to it." };
      },
    },
  },
});
