---
name: Sources and Mastery - Player Guide
description: How Sources work at the table — the four parts, the tier ladder,
  Haki awakenings and a worked Stamina example. Companion to the Sources and
  Mastery rules of record.
image:
  generation:
    status: error
    startedAt: 2026-11-07T14:52:37.474Z
    finishedAt: 2026-11-07T14:52:37.474Z
    error: "Not enough energy to generate this batch of 2 images. Required: 4
      energy, available: 0 energy."
$craft:
  referenceId: 01a1b67f-38f0-7158-9968-8a1954fb509c
  settings:
    contextVisibility: hidden
---

# Sources and Mastery — Player Guide

Everything your character can do beyond an ordinary swing traces back to a **Source**: a Devil Fruit, a fighting style, a body heritage, a Haki discipline. This guide is how Sources work for you at the table; the mechanics of record live in <@01a1b633-329a-79d8-9951-7183a5d0a01c>.

## What a Source is

A Source is one of: a Devil Fruit, a fighting style (Rokushiki, Santoryu, Black Leg), a body-source (Fish-Man Body, Giant Body), a heritage (Will of D, Mink Tribe), or a Haki discipline. You hold Sources on your sheet in `sources`, and each held Source gets a `source_mastery` row recording your current tier.

Holding a Source is not owning a move list. The Kit's `techniques` list is a **catalogue of designs** — proof the moves can exist, not a repertoire you can use for free. You build your actual Techniques from those designs with Technique Points, one at a time, through Design a Technique.

## The four parts

Every Source has four parts. Two are on your sheet free the moment you hold it; two unlock over time.

**1. Innate — free, always on.** A passive Skill the Source grants the instant you have it, never bought with SP. A Logia grants Logia Body with your element as its specialization; the Gomu Gomu no Mi grants Rubber Body. If you ever *paid* SP for something a Source now grants as its Innate, that SP is refunded when the rebuild touches your sheet.

**2. Weakness — free, always on.** The Source's price, granted as a Flaw — never bought, never refunded, never optional. Every Devil Fruit includes **Sea-Cursed**: you cannot swim, and standing water or Seastone suppresses your fruit and applies −2 to your rolls. Styles pay in Stamina instead — Rokushiki's Lack of Control caps maximum Stamina at −8.

**3. Traits — unlocked by tier.** Five Traits sit on the Kit, one per tier. A Trait unlocks when your Mastery tier reaches it and then **flows whole into every Technique whose `source` names that Kit**: a free Modifier rank, a Stamina discount, a damage increment, a roll bonus, or a build permission. Traits never apply partially, and Traits from different Sources never stack on one Technique.

**4. Mastery — the tier ladder.** Your `source_mastery` row holds the tier, when you reached it, and the milestone that earned it.

## Tiers and what each means

| Tier | Meaning | What comes online |
| --- | --- | --- |
| 0 | Held but untested | Nothing |
| 1 | Acquired | Innate + Weakness free on the sheet; Tier 1 Trait unlocked |
| 2 | Trained or first milestone | Tier 2 Trait |
| 3 | Earned | Tier 3 Trait — usually a **build permission** for the Source's signature escalation |
| 4 | Earned | Tier 4 Trait — usually +1 Damage Increment |
| 5 | Peak | **Awakening** (Devil Fruits: the power bleeds into the world around you) or **Mastery** (styles, Haki: +1 on damage rolls and permission to design one personal advanced form) |

A Tier 3 build permission permits the design; the Technique itself is still bought with TP like any other. Until you buy it, the permission does nothing.

## Milestones vs. downtime training

There are two ways up the ladder, and only one of them reaches the top.

- **Downtime training** raises a Source to **Tier 2, at most**, and only through a played-out training scene. Weeks of drills can make you competent; they cannot make you awakened.
- **Milestones** take you to Tiers 3–5. The story has to earn it: a defining victory, a survived crisis, a rival matched. When the GM offers Advance Source Mastery, your tier rises and the new Trait is announced — then you get to build a Technique around it.
- **A canon event can be the milestone.** When Luffy's fight with Rob Lucci happens, his Gomu Gomu mastery rises to Tier 3 and Gear Second opens; Gear Fourth and Gear Fifth open the same way. The moves an event teaches someone who sails with you wait on their level-up card, under *From the story*: learn them or leave them.

Each Kit's `mastery_milestones` say exactly what each tier earns. "Move in a way the ground can't account for" is a Geppou-shaped promise; you claim it by doing it in play, not by paying for it.

## One Source per Technique

Each Technique you build names exactly **one** Source, and that Source's unlocked Traits apply to it. This is stricter than it sounds, and it is deliberate: the engine applies every unlocked Trait of the linked Kit to every Technique linked to it, and it does not read a Trait's fine print. So a move either carries a Kit's whole trait set or none of it. Zoro's Tatsu Maki deliberately carries no `source` — Santoryu's Traits are written for Strength-based three-sword work, and those Traits would land wrong on an Agility technique. Link the Source only on moves meant to carry it.

## How Haki awakens

Anyone can learn Haki, but **Tier 1 cannot be bought**. It arrives in a story moment: extreme danger, protecting someone with everything you have, or facing an opponent who is already using it. When the moment lands, the Kit is added at Tier 1 and the GM announces what you sense or harden. After awakening, the normal rules take over — downtime to Tier 2, milestones beyond. A high Spirit or Guts alone never awakens Haki, and no one awakens two disciplines in the same moment.

## Worked example: Haru's Soru, from build to Stamina number

Haru holds the Rokushiki Kit at Mastery Tier 1. His father taught him Soru, Kami-e and Tekkai on the Shell Town seawall — the Kit's Innate is nothing (Rokushiki grants no body Skill), and its Weakness is Lack of Control, −8 maximum Stamina, already priced into his sheet.

He builds Soru through Design a Technique:

1. **One Source:** Rokushiki. Its Tier 1 Trait, **Six Powers**, is unlocked — Boost Cores built from Rokushiki cost 1 less Stamina.
2. **Core and Attribute:** a Boost Core on Agility. Personal Core Power 2, no Modifiers, so the Technique Level is 2 — within his level + 3 cap. It costs 2 TP (1 per Level).
3. **Base Stamina:** a Level 2 Boost Core's printed Stamina is 3.
4. **Traits apply:** Six Powers shaves 1 off — **Haru pays 2 Stamina per activation**, and his sheet's technique view shows it: traits_text "Six Powers", Stamina 2.
5. **The granted Skill:** Soru's Boost also grants Swift Step rank 1. Activating that Skill separately pays its own Stamina cost.

Compare his other moves: Kami-e and Tekkai (Boosts, Level 6) pay 10 Stamina where an unlinked Level 6 Boost pays 11 — the same Six Powers discount. His Rankyaku shows **no** trait: Rokushiki's Stamina trait is written for Boost Cores, so its credit is deferred until Mastery Tier 4, when Six-Power Flow covers every Core. Nothing on his sheet is unexplained; nothing leaks.
