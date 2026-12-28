---
name: Build Guide - Skills, Techniques and Flaws Explained
description: A beginner's guide to building a Valor character in this campaign —
  what Skills, Flaws, Techniques, Sources and Boosts are, how the points work,
  and why the same Skill can show up in two places.
image:
  url: https://media.craftrpgs.com/containers/01a1adee-9961-7140-b8f3-a969b4a75bef/images/c4f3ab37-3406-4276-bc53-d790938afaa6
  generation:
    status: success
    startedAt: 2026-11-07T15:54:49.031Z
    finishedAt: 2026-11-07T15:55:13.787Z
    prompt: "A single centered build-guide emblem: an adventurer’s open character
      ledger, its parchment pages showing three bold illustrated symbols—an
      armored shield for permanent skills, a cracked mask for flaws, and a
      bright coiling martial strike for active techniques—linked by delicate
      hand-drawn arrows and scattered glowing point tokens. A small determined
      anime hero studies the ledger, one hand on the shield and the other poised
      to unleash a technique, making the distinctions instantly readable without
      writing. Bold expressive pirate-adventure manga lineart, thick confident
      black outlines, exaggerated characterful shapes, polished flat cel shading
      with smooth gradients. Warm cream-and-tan aged sea-chart parchment
      background with faint compass roses, rolling waves, and coiled-rope
      motifs, softly vignetted edges; rich nautical palette with crimson and
      turquoise accents, golden aura and rim light. Crisp mobile-game cover
      illustration, painterly hand-drawn finish, no text, no labels, no
      watermarks."
$craft:
  referenceId: 01a1b6b8-1a45-7b68-819d-779e0a6fec90
  settings:
    contextVisibility: hidden
---

# Build Guide — Skills, Techniques and Flaws, Explained

Never played Valor? Start here. This guide covers what each part of your character sheet is, what you spend points on, and how the parts fit together. Haru is the example throughout.

---

## 1. The big picture: three kinds of "stuff"

Your character has three kinds of ability. Most confusion comes from mixing them up.

| | **Skills** | **Flaws** | **Techniques** |
|---|---|---|---|
| What it is | A permanent talent or trait | A permanent weakness | A special move you actively use in a fight |
| Example | *Iron Defense*: you're tough, +4 Defense | *Feeble*: you're physically weak | *Tekkai*: you lock your body like iron |
| Paid with | **Skill Points (SP)** | Flaws **give** you extra SP | **Technique Points (TP)** |
| Costs in a fight | Usually nothing, it's always on | Nothing, it's always on | **Stamina** every time you use it |
| Where they live | `/Valor/Skills/` | `/Valor/Flaws/` | `/Rpg-layer/Abilities/` and `/Valor/Techniques/` |

**Short version:** Skills are what you *are*. Techniques are what you *do*. Flaws are the price you pay for more Skills.

---

## 2. Your two point budgets

You get two separate pots of points, and you can't swap between them.

**Skill Points (SP): buy Skills**
- 20 SP at level 1, plus 6 more every level (38 at level 4).
- Each Skill lists its **initial cost** (to buy rank 1) and its **upgrade cost** (for each rank after that). Fast Skills can gain a rank every three levels and Slow Skills every five, starting at rank 1. Fixed Skills stay at rank 1.
- Example: *Iron Defense* costs 4 SP for rank 1 (+4 Defense). Each extra rank costs 2 SP and adds +2 Defense.
- Taking a **Flaw** *adds* SP to your pot. *Unthreatening* and *Feeble* are how Haru got some of his.

**Technique Points (TP): build Techniques**
- A standard character starts with 12 TP. Add 4 per level through level 5, 5 per level from 6 to 10, 6 per level from 11 to 15, and 7 per level from 16 onward.
- **A regular Technique costs 1 TP per Technique Level.** At levels 5, 10, 15, and 20 you unlock an Ultimate slot. The Technique in that slot is free through Technique Level 8, 13, 18, or 23, respectively. Each additional level costs 1 TP and follows your current level cap. Challenge methods such as Memory Cut use the Challenge rules and cost no TP.
- No Technique can be higher than **your level + 3**. At level 4, Haru's cap is level 7.
- You can spend TP later to raise an existing Technique by 1 level at a time.

---

## 3. How a Technique is built

Every Technique has the same parts, like LEGO:

### a) The Core: what kind of move is it?
| Core | What it does |
|---|---|
| **Damage** | Hurts someone |
| **Healing** | Restores Health |
| **Boost** | Temporarily gives someone **Skills** (more on this below) |
| **Weaken** | Temporarily gives an enemy a penalty |
| **Barrier** | Makes a wall or obstacle |
| **Summoning / Transformation / Mimic** | Creates an ally, changes your form, or copies something |
| **Ultimate** | A once-per-fight super move. You get one at levels 5, 10, 15 and 20 |

### b) The Attribute: what powers it?
Strength, Agility, Mind, Spirit or Guts. This decides what you roll, and for damage moves, which of your attack scores gets added.

### c) Core Power: how strong is the core?
The bigger the number, the stronger the effect.
- **Damage:** damage = 15 + 5 × Core Power + your attack score.
- **Boost:** every 1 Core Power lets you grant **2 SP worth of Skills**.

### d) Modifiers: extras that make it fancier (optional)
Range, area of effect, hitting several targets, moving before striking, and so on. The builder shows how each Modifier affects the Technique’s level and TP cost.

### e) Limits: drawbacks that make it cheaper to use (optional)
"Only works on yourself", "can't use it two turns in a row", "costs Valor" and so on. **Limits don't change the TP price; they lower the Stamina cost** each time you use the move.

### Putting it together
> **A regular Technique’s level is its Core Power plus the level cost of its Modifiers.** Some Ultimate Cores price their Modifiers differently. The builder shows the level and the TP due.
> **Stamina cost** = set by the Core and the level, minus any Limits and Source discounts. Your sheet works this out for you.

---

## 4. The thing that confused you: Boosts grant Skills

**A Boost Technique doesn't have its own special effect. It temporarily hands out Skills, the same Skills you can buy permanently with SP.**

That's why *Iron Defense* shows up in two places:

1. **As a Skill you bought.** Haru paid 4 SP for *Iron Defense* rank 1. It's **always on**: +4 Defense, all the time, for free.
2. **As something Tekkai grants.** Haru's *Tekkai* is a Boost. When he uses it (Support action + Stamina), he gets *Iron Defense* rank 1, *Resistant* rank 1 and *Unmovable* rank 1 **for 3 rounds**.

### Do they stack?
**Yes.** The ranks a Boost grants are added on top of the ranks you already own, and the total can go above your normal maximum.

So for Haru:

| Situation | Iron Defense rank | Bonus Defense |
|---|---|---|
| Normal | 1 (owned) | **+4** |
| Tekkai active | 1 owned + 1 granted = **2** | **+6** |

He's tough all the time, and for 3 rounds of Tekkai he's *really* tough, plus resistant to energy attacks and nearly impossible to push around.

### Why do it this way?
- **Buying a Skill** costs SP once and is always on, but it's a modest bonus.
- **A Boost** costs Stamina each use and only lasts a few rounds, but it can give a *bigger* bundle of Skills. You save it for the moment you need it.

The two work together. Tekkai is Haru's "brace for the big hit" button on top of his everyday toughness.

### Two Boost rules to remember
- **Only one Boost at a time on a person.** Using a new Boost on someone replaces the old one. Kami-e then Tekkai means Kami-e ends.
- **How much a Boost can grant comes from its Core Power.** Tekkai is Core Power 6, so it can hand out 12 SP worth of Skills: Iron Defense (4) + Resistant (4) + Unmovable (4) = 12.

---

## 5. Sources: where your powers come from

In this One Piece campaign, every Technique traces back to a **Source**: a Devil Fruit, a fighting style (Rokushiki, Santoryu, Black Leg), Haki, or a heritage. Haru's Source is **Rokushiki**.

A Source gives you:
- **Innate**: a free Skill (e.g. the Gum-Gum Fruit gives Luffy *Rubber Body*). Rokushiki gives none.
- **Weakness**: a free Flaw you can't refuse (every Devil Fruit gives *Sea-Cursed*; Rokushiki costs −8 maximum Stamina).
- **Traits**: bonuses that unlock as your **Mastery tier** goes up. Haru's Tier 1 trait, *Six Powers*, makes his Rokushiki Boosts cost 1 less Stamina.
- **A catalogue of moves**: the list of techniques in `/Rpg-layer/Abilities/` (Soru, Tekkai, Shigan…). Use these as designs. Learning a Combat Technique spends TP. Challenge methods follow their own entries.

You climb Mastery tiers through training (up to Tier 2) and big story moments (Tiers 3–5). Details: <@01a1b67f-38f0-7158-9968-8a1954fb509c>.

---

## 6. Catalogue moves vs. your personal moves

You'll see two versions of the same move:
- **Tekkai (Iron Body)** in `/Rpg-layer/Abilities/` is the *catalogue template*: a suggested build at Core Power 4.
- **Haru: Tekkai** in `/Rpg-layer/Abilities/Personal/Haru/` is *Haru's actual move*, built at Core Power 6 with Unmovable added.

**Your personal version is the one that counts in play.** The template is just a starting point you can copy and tweak.

Some catalogue entries are labelled as a "Skill" rather than a Technique (e.g. *Tunnel Burrow* = the *Phasing* Skill). Those are just a One Piece name for a normal Skill. You buy them with SP like any other Skill.

---

## 7. Levelling up: your checklist

Each time you level up you get:
- **+3 Attribute points**, and every attribute's maximum goes up by 1
- **+6 SP**: buy new Skills or rank up existing ones
- **+4 to +7 TP**, based on your level. Spend these between scenes or save them for later. The gain by level is listed in section 2.
- At **levels 5, 10, 15, and 20**: one **Ultimate slot** with a free Technique up to that slot’s level allowance.

Good questions to ask yourself:
1. **What keeps going wrong in fights?** Getting hit → Defense or dodge Skills. Running out of Stamina → *Tireless*, or Limits on your moves. Missing → accuracy Skills.
2. **Is a move I use a lot getting weak?** Spend TP to raise its Core Power.
3. **Do I want a new trick?** Build a new Technique from your Source's catalogue.
4. **Am I always on?** Skills. **Do I need a burst?** Boost Technique.

---

## 8. Mini glossary

- **Rank**: how many times you've bought a Skill. Higher rank = stronger.
- **Core Power**: the "strength dial" of a Technique.
- **Technique Level**: Core Power plus the level cost of Modifiers. The builder shows what you pay after any Ultimate slot allowance.
- **Stamina**: energy spent each time you use a Technique. Paid even if you miss.
- **Valor**: your fighting-spirit meter. +1 every round. Spend 3 on a dramatic Overdrive (like *Exceed Limitations* to refill Stamina).
- **Support / Attack / Move**: your three actions each turn. Boosts usually use Support, so you can still attack in the same turn.
- **Defense / Resistance**: subtracted from physical / energy damage you take.

Still stuck? Every Skill, Flaw and Technique file has an **💬 In plain words** box at the top explaining that one entry.
