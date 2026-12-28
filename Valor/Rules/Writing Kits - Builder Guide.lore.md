---
name: Writing Kits - Builder Guide
description: How to author a Kit (Source) file that survives contact with the
  engine — anatomy, trait budgets, the Trait-leak rule, milestones, and
  templates vs. personal Abilities.
image:
  generation:
    status: error
    startedAt: 2026-11-07T14:52:37.474Z
    finishedAt: 2026-11-07T14:52:37.475Z
    error: "Not enough energy to generate this batch of 2 images. Required: 4
      energy, available: 0 energy."
$craft:
  referenceId: 01a1b67f-38f2-73d4-8f4e-33171a49e5ea
  settings:
    contextVisibility: hidden
---

# Writing Kits — Builder Guide

A Kit is one Source: the file that decides what holding a Devil Fruit, a style or a heritage grants, costs, and unlocks. The mechanics of record live in <@01a1b633-329a-79d8-9951-7183a5d0a01c>; this chapter is how to write a Kit that survives contact with the engine — and with the Trait-leak rule, which is the one constraint that shapes everything else.

## Kit anatomy, field by field

- **name, description, notes** — identity. Notes carry canon facts worth keeping (who holds it, what overlap exists — e.g. Rob Lucci holds Rokushiki *and* the Leopard fruit as two separate Sources on one sheet).
- **access** — `innate-on-acquire` for Devil Fruits and body-sources, `trained` for learned styles, `heritage` for bloodline kits, `awakened` only where the Source itself begins with an awakening (Haki).
- **source_type** — `devil-fruit`, `fighting-style`, `body-source`, `haki-source`, `universal`, `equipment-style`, `legacy-statecraft`, `other`.
- **fruit_type** — `Logia`, `Paramecia`, `Zoan`, or empty for everything else. Never change it during a conversion; it drives the recipe branch.
- **innate_skill_grants** — `{rank, skill, specialization}` referencing a real valor-skill slug. Grant **only** the body Skill the fruit actually has (Logia Body for Logia, Rubber Body, Chop-Chop Body, Hardened/Hazard/Surrogate/Darkness Body where the Skill's own description truly matches). Styles and Zoans grant nothing: `[]`.
- **weakness_flaw_grants** — `{flaw, rank}` referencing a real valor-flaw slug. Every Devil Fruit: `sea-cursed` rank 1. Styles: the method's price, usually `lack-of-control` rank 1 (−8 max Stamina). Pick from the catalogue, never invent a slug.
- **weakness_text** — the prose of the price. For a Logia, name the damage type in its `normal` row and say that a landed hit of it leaves the body solid.
- **damage_traits** — one row per damage type the user is immune to, strong against or weak against: `{type, level, haki_bypasses, note}`. Types: all, slash, crush, pierce, fire, water, wind, earth, lightning, ice, poison, other. Levels: immune, strong, weak, normal. A Logia is `all / immune` plus one `normal` and one `weak` row for its counter's damage type (Sand: `water / normal` and `water / weak`). Rubber is `crush / immune` and `lightning / immune` with `haki_bypasses` off for lightning. Chop-Chop is `slash / immune` with `haki_bypasses` off. Use `other` with a note for a counter that is not a damage type (a Rubber Body user's strikes). The sheet turns these rows into `damage_profile`.
- **traits** — the five tier Traits. See budgets below.
- **mastery_milestones** — four entries, tiers 2–5.
- **techniques** — **catalogue template slugs only**. Never list a personal Ability here; a character's own moves live in their personal Ability files.
- **valor_guidance** — the standing rule text: what holding the Source grants free, that Traits flow whole via the `source` link, one Source per Technique, catalogue ≠ repertoire.
- **requirements** — what the Source demands of the holder in fiction.

## Trait budget per tier

Traits have four numeric knobs: `free_modifier` (one Modifier rank, free), `stamina_reduction` (per use, after Limits, never below the Core's floor), `damage_increments`, `roll_bonus`. Everything else a Trait does is `applies_to` prose the engine ignores — so the numbers must be true for every linked move.

| Tier | Budget | Standard shape |
| --- | --- | --- |
| 1 | free_modifier rank 1 + stamina_reduction 1 | reach or economy true to the power |
| 2 | one free_modifier on hit, or stamina_reduction 1 on **all** Cores | the power starts compounding |
| 3 | **build permission, zero numbers** | "permits designing X; the core is still bought with TP; until bought, this does nothing" |
| 4 | damage_increments 1 — or, for control/support fruits where damage is nonsense, a second free_modifier | |
| 5 | **Mastery**: roll_bonus 1 + one personal advanced form; or **Awakening**: narrative, GM-adjudicated | the peak |

Never write a Trait that grants a flat attribute, immunity, or resource outside these knobs. One free Modifier rank from a Trait does not raise Level, TP or Stamina, and is never double-bought.

## The Trait-leak rule

**A Kit's unlocked Traits apply to EVERY Technique whose `source` names that Kit. The engine ignores a Trait's own conditions** — `applies_to`, Core type, weapon counts are documentation, not filters. Traits from different Sources never stack on one Technique, and each Technique carries exactly one Source.

Consequences for the writer:

1. Write every Trait so its effect is **true for all of the Kit's linked moves**. "Boost Cores built from this Source cost 1 less Stamina" is a full sentence the engine honors exactly; "one specific technique costs less" is not.
2. Leave `source` empty on Techniques that should not carry the Kit's trait set — that is the designed answer, not an oversight. Rokushiki's Tier 1 discount is a Boost-Core trait, so Haru's Rankyaku (a damage Core) is unlinked until Tier 4's Six-Power Flow makes the trait universal. Santoryu's Three Blades (+1 damage increment, Strength-written) is why Zoro's Tatsu Maki and Nitoryu: Taki Nashi stay unlinked.
3. Never double-buy what a Trait grants free.

## Writing milestones

Four entries, tiers 2–5: `{tier, earns, unlocks}`. **Earns is a story achievement, concretely stated in the Source's own fiction** — "Let the beast run whole — fight a full battle in the complete form", not "gain experience". **Unlocks** names the Trait: "<Trait name> (Tier N Trait)", with ": build permission" appended at Tier 3. Downtime training reaches Tier 2 at most; Tiers 3–5 exist only because something happened at the table.

## Templates vs. personal Abilities, and `based_on`

The Kit's `techniques` list holds catalogue templates — proof of what can exist. A character's actual move is a personal Ability in `/Abilities/Personal/<Owner>/` with `catalogue_role: "personal"`, `owner` set, `based_on` naming the catalogue Ability it was adapted from, and `source` set to the one Kit whose Traits it carries. Canon signature moves stay catalogue files with `catalogue_role: "npc-signature"` — Lucci's Shigan belongs to Lucci; the template is what everyone else learns from.

## Checklist

- [ ] `access`, `source_type`, `fruit_type` correct for the branch
- [ ] Innate granted only where a real Skill file matches; `[]` otherwise
- [ ] Weakness granted (`sea-cursed` for every fruit) and explained in `weakness_text`
- [ ] Five Traits, one per tier, each true for all linked moves
- [ ] Tier 3 is a permission, not a free build
- [ ] Four milestones, earns = story, unlocks = trait names
- [ ] `techniques` holds catalogue slugs only
- [ ] `valor_guidance` states the grant, the leak rule, one Source per Technique
- [ ] No `deletes` — empty fields get `[]` or `""`

## Common mistakes

| Mistake | Why it bites | Do instead |
| --- | --- | --- |
| Trait written for one technique | Leak rule applies it to every linked move | Write "built from this Source" effects only |
| Granting Hardened Body to any tough fruit | Innates are free; a wrong grant is permanent free power | Check the Skill file's own description first |
| Tier 3 Trait that does something without purchase | Permission ≠ free Technique | "This Trait permits the design; the core is still bought with TP" |
| Milestone earns = "spend time training" | Tiers 3–5 are story-earned only | Downtime caps at Tier 2; write a defining feat |
| Listing personal moves in `techniques` | Catalogue drifts from play | Templates only; personal moves live on the owner |
| Inventing a Skill/Flaw slug | Grant resolves to nothing | Use existing `/Valor/Skills/` and `/Valor/Flaws/` slugs |
