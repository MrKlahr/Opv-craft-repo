---
name: Capability Prose Archive
description: Verbatim prose from the 26 Capability files, preserved before the
  capability type is retired in Phase 8. Six were folded into core Source Kits;
  the rest are Phase 10 recipe seeds.
image:
  url: https://media.craftrpgs.com/containers/01a1adee-9961-7140-b8f3-a969b4a75bef/images/e5f9c230-6705-4a43-9d45-abad1be0aed3
  generation:
    status: success
    startedAt: 2026-11-07T14:04:00.964Z
    finishedAt: 2026-11-07T14:04:24.245Z
    prompt: A single colossal, weathered archive tome centered and filling most of
      the frame, its thick cream parchment pages fanned open to reveal neatly
      arranged, unreadable ink strokes, tiny hand-drawn emblems, and illustrated
      fragments of haki, martial techniques, strange fruit, and a mink
      silhouette—an entire trove of adventurer capabilities preserved between
      its covers. A braided rope clasp and brass compass charm bind the spine; a
      small saturated crimson ribbon marks a page. Soft golden-blue aura
      radiates behind the book as if its accumulated knowledge has awakened.
      Aged sea-chart parchment background with faint compass roses, rolling
      waves, and coiled-rope motifs, softly vignetted edges. Bold, confident
      black anime lineart, expressive grand pirate-adventure manga shapes, flat
      cel-shaded painting with smooth gradients, warm nautical palette, crisp
      high-detail mobile-game icon finish, clean centered composition, no
      border, no frame, no text, no labels, no watermarks.
$craft:
  referenceId: 01a1b652-bbea-7eec-a0a6-c67dedf29130
  settings:
    contextVisibility: hidden
---

# Capability Prose Archive

Preserved verbatim from `/Rpg-layer/Capabilities/*.capability.json` (26 files) so that retiring the capability type loses nothing. Each entry lists its category and where its prose now lives or should land.

**Fold targets used in the core Sources:** `description` / `fruit_type` / `requirements` / trait `effect` text on Kit files.

## Folded — core Source Kits (6)

| Capability | Folded into | How |
|---|---|---|
| Armament Haki | Armament Haki kit | T1–T5 traits + milestones cover reinforcement, contact, emission/internal-destruction growth |
| Observation Haki | Observation Haki kit | T1–T3 traits cover predictive reads beyond Perception and future-sight growth |
| Conqueror's Haki | Conqueror's Haki kit | T1–T3 traits ("infusion" = Coating); growth-gating in `requirements` |
| Rokushiki | Rokushiki kit | T1–T5 traits; "deeper combinations" = T4 Six-Power Flow |
| Devil Fruit User | Gomu Gomu no Mi kit | `requirements`: improvise within the exact fruit; named techniques are reliable applications, not the limit |
| Paramecia | Gomu Gomu no Mi kit | `requirements`: effects follow the exact fruit fiction, no generic elemental rule |
| Mink Body | Mink Tribe (Electro & Sulong) kit | `description` final sentence |

## Haki (category: haki)

### Armament Haki
- description/narrative: Can harden body or weapons with Haki where training supports it.
- combat_use: Enables Haki reinforcement, contact with otherwise difficult bodies, and advanced Armament growth.
- growth_use: Unlocks Armament techniques and advanced emission/internal-destruction paths.

### Observation Haki
- description/narrative: Can sense presence, intent, danger, and other Haki phenomena according to mastery.
- combat_use: Enables predictive reads, awareness, and reactions beyond ordinary Perception when fiction supports it.
- growth_use: Unlocks stronger sensory techniques and future-sight style growth.

### Conqueror's Haki
- description/narrative: Possesses the rare disposition to project overwhelming will.
- combat_use: Enables Conqueror effects and, at extreme mastery, advanced infusion techniques.
- growth_use: Unlocks Conqueror-specific growth only for characters who truly possess it.

## Power-source — fruit classes (6) — Phase 10 recipe seed

### Devil Fruit User
- description/narrative: The character has eaten or otherwise possesses a Devil Fruit power.
- combat_use: Allows plausible improvisation within the exact Fruit source; named techniques are reliable applications, not the limit of the power.
- growth_use: Unlocks Fruit technique growth tied to the actual source, training, and use.

### Paramecia
- description/narrative: The character uses a Paramecia-class Devil Fruit.
- combat_use: Paramecia effects follow the exact Fruit fiction rather than a generic elemental rule.
- growth_use: May unlock deeper Fruit applications or awakening when earned.

### Logia — **mechanically the most important prose in this archive**
- description/narrative: The character uses a Logia-class Devil Fruit with an elemental/material body.
- combat_use (the intangibility rule, keep verbatim): Grants Logia Body intangibility: attacks lacking Armament Haki, Seastone, Yami Yami no Mi contact, or the specific fruit's natural elemental weakness pass harmlessly through the user for 0 damage and cannot inflict conventional physical conditions. Disabled while affected by Sea-Cursed (standing/submerged water or Seastone).
- growth_use: May unlock broader transformation, environment control, and advanced mastery.

### Zoan
- description/narrative: The character uses a Zoan-class Devil Fruit.
- combat_use: Enables species transformations and body capabilities established by the exact Fruit.
- growth_use: May unlock hybrid forms, refined transformations, and awakened Zoan growth.

### Ancient Zoan
- description/narrative: The Zoan source is an ancient species.
- combat_use: Supports the specific ancient body and transformations of the source.
- growth_use: Can support unusually powerful physical transformation paths.

### Mythical Zoan
- description/narrative: The Zoan source is a mythical creature.
- combat_use: Supports the creature body plus the exact supernatural permissions established by the source.
- growth_use: Can unlock transformations and supernatural applications unique to the mythic source.

## Combat styles (5) — no kit exists yet except Rokushiki; Phase 10 candidates

### Rokushiki (folded)
- description/narrative: Trained in one or more Rokushiki disciplines.
- combat_use: Enables learned Rokushiki techniques according to the source/style and known abilities.
- growth_use: Unlocks deeper Rokushiki techniques and combinations.

### Swordsman
- description/narrative: Trained to fight with blades as a real style rather than merely holding one.
- combat_use: Supports Swordsmanship checks, blade techniques, parries, and style-specific combat choices.
- growth_use: Unlocks blade techniques and style evolution.

### Brawler
- description/narrative: Trained in unarmed or improvised close combat.
- combat_use: Supports Brawling checks, grapples, strikes, and close-control techniques.
- growth_use: Unlocks unarmed techniques and body-driven combat growth.

### Fish-Man Karate
- description/narrative: Trained in Fish-Man Karate or a closely related school.
- combat_use: Enables water/impact manipulation and martial applications established by the style.
- growth_use: Unlocks advanced Fish-Man Karate techniques through practice and teaching.

### Marksman
- description/narrative: Trained to solve problems through precision at range.
- combat_use: Supports deliberate ranged shots, called shots, firing under pressure, and ranged technique growth.
- growth_use: Unlocks precision, trick-shot, range, and observation-linked techniques.

## Equipment-use (4) — Phase 10 candidates

### Blade User
- description/narrative: Can competently use bladed weapons even without a named sword school.
- combat_use: Allows ordinary blade use; Swordsman represents deeper style mastery.
- growth_use: Can grow toward weapon techniques or Swordsman if training/history supports it.

### Firearm User
- description/narrative: Trained to use firearms reliably under pressure.
- combat_use: Supports firearm attacks, maintenance, and weapon-specific techniques.
- growth_use: Unlocks firearm and marksman growth.

### Dial User
- description/narrative: Understands and can intentionally operate Skypiean Dials.
- combat_use: Allows deliberate Dial use instead of treating the device as generic equipment.
- growth_use: Can unlock Dial combinations, engineering, and specialized techniques.

### Seastone Use
- description/narrative: Can deliberately handle/use seastone equipment where possession and training allow.
- combat_use: Enables seastone-specific restraints or interactions; it does not create seastone from nowhere.
- growth_use: Can unlock specialized anti-Devil-Fruit equipment techniques.

## Bodies (6) — character-body permissions; fold targets are body-source kits

### Mink Body (folded into Mink Tribe kit)
- description/narrative: Has a Mink body and its established species traits.
- combat_use: Supports Mink physical traits and, where established, Electro/Sulong-related interactions.
- growth_use: Can unlock species techniques when history and conditions justify them.

### Fish-Man Body
- description/narrative: Has a Fish-Man body and its established biological advantages.
- combat_use: Supports underwater action and species-specific physical permissions.
- growth_use: Can support species techniques and body development.

### Merfolk Body
- description/narrative: Has a merfolk body and its established aquatic traits.
- combat_use: Supports aquatic movement and species-specific physical permissions.
- growth_use: Can support species-specific growth where appropriate.

### Cyborg Body
- description/narrative: Has meaningful mechanical augmentation.
- combat_use: Allows established built-in mechanisms and repairs/upgrades to matter in play.
- growth_use: Can grow through engineering, upgrades, new integrated equipment, or techniques.

### Giant Body
- description/narrative: Has giant-scale physiology.
- combat_use: Scale changes reach, leverage, carrying, terrain interaction, and what ordinary opponents can physically contest.
- growth_use: Can unlock giant-style techniques and scale-based growth.

### Lunarian Body
- description/narrative: Has established Lunarian physiology.
- combat_use: Enables only the body properties actually established for that character.
- growth_use: Can unlock body-specific mastery where justified.

## Movement (2) — fold targets are source kits that grant the movement

### Aquatic
- description/narrative: Can operate underwater far beyond an ordinary human baseline.
- combat_use: Supports underwater movement, survival, and combat when the body/source allows it.
- growth_use: May unlock aquatic mobility and environmental techniques.

### Flight
- description/narrative: Can genuinely remain airborne under the stated source/conditions.
- combat_use: Changes vertical positioning, travel, pursuit, hazards, and access.
- growth_use: Can unlock aerial control and movement techniques.

## Phase 10 decisions (Sources & Mastery rebuild)

**New Kits written (10):** Swordsman, Brawler, Fish-Man Karate, Marksman (fighting styles); Fish-Man Body, Merfolk Body, Cyborg Body, Giant Body, Lunarian Body (body sources); Dial User (equipment style). All four parts (Innate, Weakness, Traits T1–T5, Mastery milestones T2–T5) per the Rokushiki pattern, under the Trait-leak rule.

**Folded, not kits:** Blade User → Swordsman (its floor); Firearm User → Marksman (its floor); Mink Body → Mink Tribe kit (already folded in Phase 8).

**Notes only — no kit:** the six fruit classes (Devil Fruit User, Paramecia, Logia, Zoan, Ancient Zoan, Mythical Zoan): each specific fruit is already its own Kit and these classes guide writing per-fruit kits; the Logia intangibility rule lives verbatim in the GM instruction "Devil Fruits, Haki and Seastone" and in every Logia kit's Logia Body innate. Seastone Use: niche anti-Devil-Fruit handling, stays prose. Aquatic and Flight: permissions that ride on the body/source kits granting them (Fish-Man/Merfolk bodies, Zoan forms, fruit powers), never standalone Sources.

The three Haki capabilities (Armament, Observation, Conqueror's) were folded into their core Haki Kits in Phase 8 and remain there.

## Phase 10 follow-up decisions (agreed with the player, 2026)

- **Body Kits vs Race files — split the grant.** Race files carry one mechanical racial Skill each (Fishman→Water-Born, Merfolk→Song of the Deep, Giant→Earth-Shaker, Lunarian→Living Flame, Cyborgs→none). Body Kits carry the complementary Innates so nothing is granted twice: Fish-Man Body = Improved Swimming; Merfolk Body = Water-Born + Improved Swimming; Giant Body = Increased Size; Cyborg Body = Hardened Body; Lunarian Body = Regeneration. Deliberate deviation: Lunarian flight stays the T3 Back-Wing Flight permission by that kit's own design, not a Free Flight Innate.
- **Generic vs personal style Kits — both, cross-linked.** Swordsman and Marksman stand alone as trained Sources anyone can learn; Tashigi — Meito Swordsmanship and Usopp — Trick Shots remain signature specializations on top, each noting its generic floor kit in `notes`.
- **NPC attachment — all canonical holders.** Every canonically qualifying character carries the kit slug in `sources`; NPC Mastery stays unmodeled until the NPC matters in play. No Ability `source` links were added — those happen only through *Design a Technique*.
- **valor_guidance on all ten Kits** now carries the Sources-and-Mastery wording: "…except its Innate, Weakness and unlocked Traits, per Sources and Mastery."