---
name: One Piece - Sources and Mastery
description: The four-part Source layer (Innate, Weakness, Traits, Mastery) that
  sits on top of Valor's Core + Modifier + Limit technique construction in this
  campaign.
image:
  url: https://media.craftrpgs.com/containers/01a1adee-9961-7140-b8f3-a969b4a75bef/images/320787a0-b28a-4d1e-b1f0-ef9cdb4542c7
  generation:
    status: success
    startedAt: 2026-11-07T13:29:42.230Z
    finishedAt: 2026-11-07T13:30:02.325Z
    prompt: "A polished tabletop-RPG cover illustration: a mysterious Devil Fruit
      floats at the heart of an ornate, open sea-chart, its bold spiral ridges
      suggesting hidden powers and hard-won mastery. Around it, a restrained
      ring of symbolic objects—a coiled rope, a small crossed training blade,
      and a dark cresting wave—evokes diverse sources of strength and the price
      each demands. Centered, iconic composition with the fruit large and
      unmistakable; confident black manga linework, expressive shapes, crisp cel
      shading, and warm cream-and-tan parchment textures. A vivid
      violet-and-gold glow rims the fruit, casting soft light across faint
      compass roses and hand-drawn waves, while the chart’s edges fall into a
      gentle dark vignette. Adventurous, mysterious, and full of promise; clean
      mobile-game cover art, no text, no labels, no watermarks."
$craft:
  referenceId: 01a1b633-329a-79d8-9951-7183a5d0a01c
  settings:
    contextVisibility: hidden
---

# One Piece - Sources and Mastery

This document is this campaign's adaptation, not official Valor. It works together with <@ae36f9ad-47b4-501f-8281-64d2300dd8a2> and <@3f53fada-67e7-5620-be93-52707d3a75b1>, and it amends the Sources and purchased abilities section of that adaptation. Valor's construction rules are unchanged: every Technique is still a Core + Modifiers + Limits, Level = Core Power + Modifier levels, capped at character level + 3.

## What a Source is

A **Source** is a Kit: a Devil Fruit, a Haki discipline, a fighting style, a body-source, or a heritage. A Source establishes access to its fiction and grants four things, defined below: an **Innate**, a **Weakness**, **Source Traits** and a **Mastery path**.

A Source's catalogue (`techniques` on the Kit) lists designs its owners may build. It is a menu of starting points, not a repertoire. Learning and building Techniques follows *Design a Technique* in the game's GM Instructions.

## 1. Innate

The always-on part of a Source, held the moment the Source is held. It costs **no SP** and needs no purchase.

- Innates are stored on the Kit as `innate_skill_grants` ({skill, rank, specialization}) and appear on the character sheet as computed `innate_grants`, marked "(innate)".
- Innate Skill ranks count normally for effects that read Skill ranks, and do not count against SP spent or the Flaw cap.
- If a character previously **paid** SP for what is now an Innate of a Source they hold, that SP is **refunded** when the rebuild touches their sheet.
- Examples: a Devil Fruit's body (Rubber Body, Logia Body, Chop-Chop Body). Fighting styles and Haki disciplines have **no Innate** — they are trained, not grown.

## 2. Weakness

The price of the Innate. A Weakness is a **free Flaw grant** stored as `weakness_flaw_grants` ({flaw, rank, specialization}), with `weakness_text` describing it plainly.

- Weakness grants give **no SP** — they are the cost, not income, and are exempt from the first-level Flaw SP cap for that reason.
- Weaknesses are always on and cannot be bought off by SP; they can only be shed by losing the Source (for a fruit: eating another, per fiction) or an explicit campaign exception.
- Devil Fruit Weaknesses always include the Sea-Cursed rule from the adaptation (no swimming; -2 to all rolls in knee-deep water or touching Seastone, which also disables fruit powers and body immunities).
- Styles and Haki carry lighter Weaknesses tied to their method (e.g. weapon dependency, Stamina hunger).

## 3. Source Traits

**Traits are what make a Gomu punch different from an ordinary punch.** A Trait is a signature effect that applies **automatically and free** to Techniques the character builds **from that Source**. They are stored on the Kit as `traits`, each with:

- `key`, `name`, `tier` (1–5) — unlocked when the character's Mastery in that Source reaches the tier.
- `effect` — the plain-language effect.
- Numeric hooks, when applicable: `free_modifier` (a Modifier key applied at no Technique Level and no TP), `stamina_reduction` (per use, applied after Limits; never below a Core's printed floor), `damage_increments`, `roll_bonus`.

Application rules:

- **One Source per Technique.** Each Technique names a single `source`. Its Traits come only from that Source. Traits from different Sources never stack on the same Technique.
- **Trait-leak rule.** The engine applies a Kit's Traits to every Technique whose `source` names that Kit — it ignores a Trait's own conditions (applies_to, weapon counts, Core type, attribute). Only Techniques meant to carry a Kit's Traits carry its `source`; everything else leaves `source` empty (set an empty value — deleting the field does nothing). Never double-buy a Modifier a Trait already grants free.
- A Trait's `applies_to` is design documentation for what the Trait was written for; the engine applies Traits to every linked Technique regardless — see the Trait-leak rule above.
- Free Modifiers from Traits do **not** raise Technique Level, TP cost or Stamina cost; they behave like the Barrier Core's free Line/Blast choice. If the same Modifier is also bought normally, do not double-apply — the Trait makes one rank of it free.
- Trait bonuses are part of the build shown at design time; the GM sees them in the sheet's computed Techniques list (`traits` column). No Trait may be granted mid-roll; they are design-time facts.
- Trait strength budget per tier (a design guide, not a formula): **T1** ≈ 1 free Modifier rank or a small rider; **T2** ≈ 2 ranks or a modest rider; **T3** ≈ a distinct combat option or Transformation-tier unlock; **T4** ≈ a capstone rider; **T5** ≈ Awakening/Mastery — a new mode of fighting.

## 4. Mastery path

Mastery is stored on the character as `source_mastery`: {source, tier 0–5, unlocked day, milestone note}.

- **Tier 0** = Source held but untested. **Tier 1** is set when the Source is acquired (fruits and styles start at T1; Haki at its awakening).
- Tiers rise by **story milestones** recorded on the Kit (`mastery_milestones`: what earns the tier, what it unlocks). Typical pattern: T2 = a defining victory or hard-won insight with the power; T3 = a crisis survived or a rival matched; T4 = a defining act worthy of the world's notice; **T5 = Awakening** (fruits: the power bleeding into the world around the user) or **Mastery** (styles, Haki: the discipline's peak).
- **Downtime training** may raise a Source to **Tier 2 at most**, and only through a played-out training scene. Tiers 3–5 are milestones only — no grind reaches them.
- The GM awards a tier via the *Advance Source Mastery* procedure: check the milestone, raise the tier, announce the unlocked Trait, and offer a Technique designed around it.
- NPC Mastery matches their canon strength at conversion; there is no obligation to model it until an NPC matters in play.

## Haki

Haki disciplines are Sources with `access: awakened`. **Anyone can learn Haki**, but Tier 1 requires a story awakening — a moment of extreme danger, protecting someone, or facing an opponent who uses Haki. After awakening, a Haki Source follows the normal rules above, including training to T2. Observation's T2/T3, Armament's Emission/Internal Destruction and Conqueror's coating are tier unlocks, not purchases.

## Worked example

Luffy holds Gomu Gomu no Mi at Mastery T1. Its T1 Trait *Elastic Reach* (`free_modifier: ranged-technique` at rank 1 for Strength damage cores) applies free to a newly built Gum-Gum Pistol — a Damage Core CP 3, normally Zone-of-Control only, now reaches 3 spaces at no extra Level or TP, at Level 3 (cap 6), Stamina 5. At T3, *Gear Second* unlocks as a Transformation-tier option and the *Design a Technique* procedure offers a build around it. None of this was bought with TP; the TP bought the Pistol's Core Power.

## Interaction with the rest of the rules

- **Sea-Cursed, Logia body rules, Haki-as-fiction** are unchanged from <@3f53fada-67e7-5620-be93-52707d3a75b1>; Sources and Mastery layer on top of them and never override setting constraints.
- **Flaws** granted as Weaknesses follow their printed effects (e.g. a Form Restriction Weakness genuinely restricts).
- **Boosts, Transformations and Weakens** behave per printed rules; Traits do not add new stacks, they shape the owner's own builds.
- The old blanket line — "a Source grants no free Skill, Technique, attribute, immunity, or shared resource" — is **replaced** by: *"…except its Innate, Weakness and unlocked Traits, per Sources and Mastery."*
