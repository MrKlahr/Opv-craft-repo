---
name: Valor Variant Rules - Weather
$craft:
  referenceId: 01a1ca70-5fca-7928-aabf-307d7bbe573c
---

# Valor Variant Rules - Weather

> **In use in every game.** These rules come from the Valor Variant Rules (V0.2 early access) and are part of this campaign's rules. They add to the core rules; they change an existing rule only where a section says so. Campaign notes are this campaign's decisions, not official errata.

## Navigation
- How weather works
- Weather effects
- Weather Core
- Weather modifiers
- Campaign notes
- Attribution

## How weather works

Weather is a battlefield-wide effect that can deal damage, impede movement or change the battlefield. It can be limited to part of the battlefield if the scenario suits. Each weather effect has stats; Duration is always the number of turns it lasts before dissipating.

*Campaign note: For natural weather (a Grand Line storm, a Sky Island squall), the GM declares every stat when the scene starts, the way a Challenge meter is declared, and does not change them mid-scene without a cause in the story.*

## Weather effects

Weather affects allies and enemies alike.

### Rain
Rain makes all surfaces Wet.

- **Stat:** Duration.

### Wind
Wind blows across the field in one direction. Moving out of a space against the Wind costs 2 Move instead of 1; this stacks with Rough Terrain. Range and Line Techniques used against the Wind need 2 Range or Line for each 1 space. Moving with the Wind, every other space costs no Movement and Rough Terrain's reduction is negated. Ranged and Line attacks with the Wind gain 1 additional space for each 1 space.

- **Stat:** Duration.

### Lightning Storm
Each bolt deals 30 + 10 per Intensity damage, mitigated by Resistance and any Lightning elemental resistance; there is no limit on Intensity. Frequency (1–3) is the number of rounds between strikes; the first strike comes at the start of the round once that many turns have passed, then every that many rounds. Abundance (1–10): at the start of a striking round, every character rolls d10; a roll equal to or less than Abundance is hit (Abundance 10 hits everyone).

- **Stats:** Intensity, Frequency, Abundance, Duration.

*Campaign note: Rubber Body takes 0 damage from bolts. A lightning Logia user is unharmed.*

### Tornado
The tornado moves across the battlefield in one direction chosen by the GM, damaging and throwing anything in its path. Size has no upper limit; each point is a level of Blast Radius (Size 1 is one space; Size 2 is that space plus every adjacent space; Size 3 adds another ring). Intensity deals 50 + 10 per Intensity damage, mitigated by Defense and any Wind elemental resistance; there is no limit on Intensity. Speed is the number of spaces moved per turn; tornadoes move at the start of the round and damage everything they pass through. Power: when the tornado moves over a character, that character is repositioned away from its centre a number of spaces equal to Power.

- **Stats:** Size, Intensity, Speed, Power, Duration.

*Campaign note: On a ship, a character pushed past the rail goes overboard; resolve the fall and the sea with the existing rules (Sea-Cursed applies to Devil Fruit users in the water).*

### Blizzard
A Blizzard makes all terrain Icy and gives -1 to all Attack rolls.

### Hailstorm
All characters inside the Hailstorm take -1 to Defense rolls. Every character in the storm takes 5 + 1 per Intensity damage each round, NOT mitigated by Defense or Resistance; there is no limit on Intensity.

- **Stats:** Intensity, Duration.

### Hurricane
Leaving any space inside a Hurricane costs 1 additional Move; this stacks with Zone of Control, Rough Terrain and other movement penalties. All Attack rolls are at -1, and Ranged and Line attacks take a further -1. The winds blow in one direction and push everyone. The Hurricane makes everything in the area Wet. Every character takes 5 + 1 per Intensity damage each round, NOT mitigated by Defense or Resistance; there is no limit on Intensity. Hurricanes also damage structures, dealing their full damage or 1 Durability; under Durability rules they deal 1 additional Durability starting at Intensity 10 and 1 more for every 10 damage after that. Power: every character in the Hurricane is moved in the wind direction a number of spaces equal to Power. A structure that reaches 0 health or Durability is also moved, and characters it strikes take 3 × Intensity damage.

- **Stats:** Intensity, Power, Duration.

*Campaign note: This campaign does not use 3D movement, so the Hurricane has no Volume stat and causes no flooding. Structure damage uses the existing Breaking structures / Durability rules.*

*Campaign note: On a ship, a character pushed past the rail goes overboard; resolve the fall and the sea with the existing rules (Sea-Cursed applies to Devil Fruit users in the water).*

## Weather Core

### Weather Core
- **Action:** Attack
- **Stamina Cost:** 1 + 1 per Technique Level
- **Target:** Any space and all adjacent spaces within 5 spaces of the user.
- **Effect:** Creates a Hurricane, Tornado, Hailstorm or Lightning Storm, chosen when the Technique is created. Intensity equals Core Power; all other stats equal 1. Effects that apply throughout the duration apply immediately. Effects that apply at the start of a round begin at the start of the next round, which counts as the first turn of duration. The Technique can be bound to Strength, Agility, Mind or Spirit; that attribute decides how modifiers interact with it.
- **Value:** Intensity = Core Power.

*Campaign note: Weather Techniques suit a weather-science weapon (a Clima-Tact) or a weather Devil Fruit. A Technique this large still uses opposed attacks and its legal targets; it cannot flatten an island.*

## Weather modifiers
All Weather modifiers below are Season 1st.

*Campaign note: The Technique sheet has the Weather Core (core `weather`, Stamina 1 + Technique Level) and these modifiers in its Variant modifiers list (keys `blizzard`, `enlarged-tornado`, `extended-area`, `extended-duration`, `fast-tornado`, `increased-power`, `rain`, `wind`), with their attribute prices and first-rank/later-rank costs, in its suggested Technique Level and Stamina.*

### Blizzard
- **Applicable to:** Damage Core, Weaken Core
- **Level:** +4
- **Season:** 1st
- **Effect:** Causes a Blizzard in the targeted area.

### Enlarged Tornado
- **Applicable to:** Weather Core
- **Level:** +2/+2
- **Season:** 1st
- **Effect:** Your Tornado also targets everyone within 1 additional space of the normal area.
- **Level Up:** The area grows by a further space.
- **Special:** Spirit Techniques pay +1/+2.

### Extended Area
- **Applicable to:** Weather Core
- **Level:** +2/+2
- **Season:** 1st
- **Effect:** Targets everyone within 1 additional space of the normal area.
- **Level Up:** A further space.
- **Special:** Spirit or Mind Techniques pay +1/+1.

### Extended Duration
- **Applicable to:** Damage Core, Weaken Core, Weather Core
- **Level:** +2/+2
- **Season:** 1st
- **Effect:** All weather on this Technique lasts 1 more turn.
- **Level Up:** 1 more turn.
- **Special:** Mind Techniques pay +1/+2.

### Fast Tornado
- **Applicable to:** Weather Core
- **Level:** +1/+1
- **Season:** 1st
- **Effect:** Tornado Speed +1.
- **Level Up:** +1 more.
- **Special:** Spirit or Mind Techniques pay +1/+1.

### Increased Power
- **Applicable to:** Weather Core
- **Level:** +1/+1
- **Season:** 1st
- **Effect:** Tornado or Hurricane Power +1.
- **Level Up:** +1 more.

### Rain
- **Applicable to:** Damage Core, Weaken Core
- **Level:** +1
- **Season:** 1st
- **Effect:** Causes Rain in the targeted area.

### Wind
- **Applicable to:** Damage Core, Weaken Core
- **Level:** +3
- **Season:** 1st
- **Effect:** Causes Wind in the targeted area; you choose the direction when the Technique is used.

## Campaign notes
- For natural weather (a Grand Line storm, a Sky Island squall), the GM declares every stat when the scene starts, the way a Challenge meter is declared, and does not change them mid-scene without a cause in the story.
- Rubber Body takes 0 damage from lightning storm bolts. A lightning Logia user is unharmed.
- On a ship, a character pushed past the rail by a Hurricane or Tornado goes overboard; resolve the fall and the sea with the existing rules (Sea-Cursed applies to Devil Fruit users in the water).
- The Hurricane has no Volume stat and causes no flooding; structure damage uses the existing Breaking structures / Durability rules.
- Weather Techniques suit a weather-science weapon (a Clima-Tact) or a weather Devil Fruit. A Technique this large still uses opposed attacks and its legal targets; it cannot flatten an island.
- The Torrential Downpour weather effect and the Increased Volume modifier are not used, because both need 3D movement.
- The Technique sheet has the Weather Core (core `weather`, Stamina 1 + Technique Level) and these modifiers in its Variant modifiers list (keys `blizzard`, `enlarged-tornado`, `extended-area`, `extended-duration`, `fast-tornado`, `increased-power`, `rain`, `wind`), with their attribute prices and first-rank/later-rank costs, in its suggested Technique Level and Stamina.

## Attribution

Source: Valor Variant Rules, V0.2 early access, Valorous Games LLC (Liana MacKenzie and Quinn Gordon), supplied by the campaign owner. Reorganized and lightly corrected for this campaign. Core Valor rules text: Valor V4.2 (May 2023), Creative Commons Attribution-ShareAlike 4.0 — see <@9fac20f7-cba4-560c-8f16-0d45c7c32ef6>. One Piece setting material keeps its own ownership.
