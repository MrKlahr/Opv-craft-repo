---
name: Valor Variant Rules - Expanded Equipment
$craft:
  referenceId: 01a1ca73-ca1c-7624-8fb9-a290cc4660a9
---

# Valor Variant Rules - Expanded Equipment

> **In use in every game.** These rules come from the Valor Variant Rules (V0.2 early access) and are part of this campaign's rules. They add to the core rules; they change an existing rule only where a section says so. Campaign notes are this campaign's decisions, not official errata.

## Navigation
- How this fits the campaign's equipment rules
- Weapons
- Armor
- Accessories and trinkets
- Damage types
- Equipment skill catalogue
- Combat style modifiers and limit
- Building enemies
- Campaign notes

## How this fits the campaign's equipment rules

- The campaign's existing equipment rules in <@13839b76-75d3-5585-84cd-48046ec1cc6e> stay in force: Minor/Major item budgets, one active enhancement package at a time, Nullify suppression, Ego items.
- The variant's per-slot budgets (weapon TP equal to its level and SP half its level; armor SP equal to its level; accessory half SP; trinket half TP) are **not** adopted. Items keep the existing budgets.
- The variant's armor, weapon and equipment skills become legal entries in an item's skill grants. They are catalogued as Valor Skills in the folder Valor/Skills/Variant Playtest/Equipment.
- **Free first entries:** a special armor may take its first Armor Type skill free, and its first Season 1 Armor Form skill free. A special weapon may take its first Damage Type skill free (Physical weapons a physical type, Energy weapons an element) and its first Season 1 Weapon Form skill free. Free entries do not count against the item's budget.
- **Every weapon carries its free Damage Type in its `damage_type` field** (a cutlass is `slash`), and **every armor its free Armor Type in its `armor_type` field** (a bronze cuirass is `solid`). These two free entries are fields, not skill grants, so they use none of the item's budget. The armor's `armor_type_effect` shows the exact bonus and penalty for the item's level.
- **A special (Minor, Major or Ego) weapon carries its free Season 1 Weapon Form in its `weapon_form` field, and a special armor its free Season 1 Armor Form in its `armor_form` field.** These are fields, not skill grants, so they use none of the item's budget and apply whenever the item is wielded or worn, whichever enhancement source is active. The item's `form_effect` shows the exact effect for its level and for a Heavy (two-handed) weapon.
- **Basic (non-special) gear** carries only these free types. It gets no Form skill.
- **Heavy weapons** are the items marked two-handed. Light weapons are one-handed. With two light weapons you choose which one a Technique uses.
- Combat Style skills (Dual-Weapon Style, Vault, Weapon Reposition and so on) are bought by the character with their own SP, not by the item.

## Weapons

### Weapons
Weapons attack enemies and can be used with Techniques to add properties to them. Any Damage Technique that fits the weapon can be channelled through it and gains the weapon's properties. Weapons are Physical or Energy (this sets their damage), and Heavy (two hands, stronger perks) or Light (one hand).

## Armor

### Armor
Armor protects the wearer and applies all its skills while worn. It is typically strong against one damage type or element and weak to another. A character wears one armor.

*Campaign note: Armor Type bonuses that increase every Season use the Season of the item's level.*

## Accessories and trinkets

### Accessories and trinkets
Accessories (rings, necklaces) provide special skills; trinkets provide special Techniques. Neither has a basic form; all have an Equipment Level, typically equal to or slightly above the character's level. A character wears one accessory and one trinket.

*Campaign note: a trinket's Technique is handled as an item Technique unlock under the existing equipment rules and needs GM approval.*

## Damage types

### Damage types
Besides the elements, there are three physical damage types. If a weapon has several types, use the most favourable one in each situation.

- **Crush:** hammers, maces, heavy blunt weapons.
- **Slash:** katana, sabers, slashing weapons.
- **Pierce:** guns, bows, spears, stabbing weapons.

*Campaign note: Slash, Crush and Pierce line up with the existing body rules: Rubber Body ignores un-Haki'd Crush strikes and round bullets but not Slash or Pierce; Chop-Chop Body ignores Slash.*

## Equipment skill catalogue

| Skill | Group | Cost |
|---|---|---|
| Solid Armor | Armor Type (Fixed) | 6 |
| Linked Armor | Armor Type (Fixed) | 6 |
| Padded Armor | Armor Type (Fixed) | 6 |
| Flame Armor | Armor Type (Fixed) | 6 |
| Storm Armor | Armor Type (Fixed) | 6 |
| Wave Armor | Armor Type (Fixed) | 6 |
| Stone Armor | Armor Type (Fixed) | 6 |
| Absorbing | Armor Form | 6 |
| Barricade | Armor Form | 4 |
| Blocking | Armor Form | 6 |
| Hardened Shell | Armor Form | 6 |
| Heavy Defense | Armor Form | 6 |
| Heavy Guard | Armor Form | 6 |
| Heavy Resistance | Armor Form | 6 |
| Slippery | Armor Form | 4 |
| Steady | Armor Form | 5 |
| Automatic Effect | Equipment (any item) | special cost |
| Cleansing Item | Equipment (any item) | 5 |
| Slashing Weapon | Weapon Damage Type (Fixed) | 4 |
| Crushing Weapon | Weapon Damage Type (Fixed) | 4 |
| Piercing Weapon | Weapon Damage Type (Fixed) | 4 |
| Flame Weapon | Weapon Damage Type (Fixed) | 4 |
| Storm Weapon | Weapon Damage Type (Fixed) | 4 |
| Wave Weapon | Weapon Damage Type (Fixed) | 4 |
| Stone Weapon | Weapon Damage Type (Fixed) | 4 |
| Armor Piercing | Weapon Form | 6 |
| Burst | Weapon Form | 6 |
| Disrupting | Weapon Form | 4/2 |
| Heavy Blow | Weapon Form | 6 |
| Impact Weapon | Weapon Form | 5/3 |
| Long Arm | Weapon Form | 6 |
| Phasing Weapon | Weapon Form | 6 |
| Ranged Weapon | Weapon Form | 4/2 |
| Rending Strike | Weapon Form | 6 |
| Shared Pain | Weapon Form | 6 |
| Wounding Weapon | Weapon Form | 6/4 |
| Dual-Weapon Style | Combat Style | 6 |
| Ranged Weapon Recovery | Combat Style | 4 |
| Vault | Combat Style | 4/2 |
| Vaulting Reposition | Combat Style | 4/2 |
| Weapon Reposition | Combat Style | 4/2 |

Full entries live in the Valor Skill files.

## Combat style modifiers and limit

### Blast Weapon (modifier)
- **Applicable to:** Techniques with Line Attack or Blast Radius
- **Level:** +1
- **Season:** 2nd
- **Effect:** If the Technique targets a space where you have a weapon set, you may push the weapon to the end of the line or the outside of the blast. An enemy it passes through takes a Damage Increment.

### Weapon Toss (modifier)
- **Applicable to:** Strength or Agility Damage Core with Ranged Attack or Line Attack
- **Level:** +1
- **Season:** 1st
- **Effect:** After the Technique resolves, your weapon is **set** in the ground where it landed. It can share a space with a character and stays until you retrieve it with a Support Action. With Line Attack it lands at the end of the line.
- **Special:** With Blast Radius it lands at any point in the blast you choose; with both Blast Radius and Line Attack it must land on the last point of the line.

### Sole Weapon (limit)
- **Applicable to:** Damage Core with Weapon Toss
- **Effect:** You must have at least one Technique with the Weapon Requirement limit. While your weapon is set, you cannot use any Technique with Weapon Toss or the Weapon Requirement limit.
- **Cost Reduction:** 2

## Building enemies

### Building enemies
When these equipment rules are used, enemies should have roughly the skill and Technique points the party gets from its equipment, adjusted by type: Elites equal, Masters 1.5 times, Soldiers half, Flunkies a quarter.

## Campaign notes
- *Campaign note: Slash, Crush and Pierce line up with the existing body rules: Rubber Body ignores un-Haki'd Crush strikes and round bullets but not Slash or Pierce; Chop-Chop Body ignores Slash.*
- *Campaign note: Armor Type bonuses that increase every Season use the Season of the item's level. The item's `armor_type_effect` field shows the result.*
- *Campaign note: Lightning, Ice and Poison are added as damage types, for ten in all. No armor type is strong or weak against them. Techniques carry a damage type too; see One Piece - Valor Adaptation for immunities, counters and Haki.*
- *Campaign note: a weapon or tool made with Seastone has `seastone` switched on; its hits get through Devil Fruit immunities.*
- *Campaign note: form effects that scale by Season use the Season of the item's level, like Armor Types.*
- *Campaign note: Ranged Weapon's "Balanced style" is not a term in this campaign and has no effect; the form gives +2 range to Techniques with Ranged Attack.*
- *Campaign note: Rending Strike's "roll 2 less" means a critical hit needs a margin of 8 instead of 10.*
- *Campaign note: Heavy Defense, Heavy Guard and Heavy Resistance are legal armor forms, but no item carries one yet, because the character sheet does not add their Defense, Resistance and Move changes by itself.*
- *Campaign note: a Nullified item keeps its damage type and armor type but loses its form until the suppression ends.*
- *Campaign note: a second damage type, a second (elemental) Armor Type, and further Form skills are bought as skill grants from the item's budget and need GM approval.*
- *Campaign note: a trinket's Technique is handled as an item Technique unlock under the existing equipment rules and needs GM approval.*
- *The variant's money and pricing guidance is not used; the campaign's existing wealth handling stays.*
- *The Technique sheet lists Blast Weapon and Weapon Toss in its Variant modifiers list (keys `blast-weapon`, `weapon-toss`) in its suggested Technique Level, and Sole Weapon in its Variant limits list (`sole-weapon-limit`); enter Sole Weapon's Cost Reduction of 2 in its `stamina_reduction`.*

## Attribution

Source: Valor Variant Rules, V0.2 early access, Valorous Games LLC (Liana MacKenzie and Quinn Gordon), supplied by the campaign owner. Reorganized and lightly corrected for this campaign. Core Valor rules text: Valor V4.2 (May 2023), Creative Commons Attribution-ShareAlike 4.0 — see <@9fac20f7-cba4-560c-8f16-0d45c7c32ef6>. One Piece setting material keeps its own ownership.
