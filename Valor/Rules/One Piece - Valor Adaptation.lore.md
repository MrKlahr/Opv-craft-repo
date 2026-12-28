---
name: One Piece - Valor Adaptation
$craft:
  referenceId: 3f53fada-67e7-5620-be93-52707d3a75b1
  settings:
    contextVisibility: searchable
---

# One Piece with Valor V4.2

This campaign uses the May 2023 Valor V4.2 rules. The searchable Valor Rules references reproduce the supplied book's rules with printed-page markers. The rulings document identifies places where that edition disagrees with itself. The decisions below are this campaign's adaptation, not official Valor or One Piece statistics.

## The adventure

Freedom, strange islands, enormous ambitions and an eccentric crew give the voyage its direction. Adults can be ridiculous and formidable. Give danger weight when it matters, then allow relief, celebration, exploration and companionship. A successful rescue or departure earns its benefits. Ordinary transport, shopping and repairs can resolve briefly; they need an extended Challenge only when there is a worthwhile conflict to play.

Canon is a possible causal path. The character's chosen Game gets its own Arc at startup; a prepared Arc is a template, not every Game's active campaign. A World Event requires its causes to hold. Future canon knowledge does not become a character's knowledge. Preserve the player's decisions and dialogue.

## Attributes and growth

Strength, Agility, Mind, Spirit and Guts are the only Base Attributes. Muscle, Dexterity, Intuition, Aura and Resolve are their Active Attributes. Haki is a fictional discipline, not a sixth numerical attribute, and a high Spirit or Guts does not awaken it.

A fresh original character begins at Level 1 with 25 Attribute Points, 20 SP and 12 TP before legal Skills and Flaws. Every Base Attribute is 1-8; at least one reaches 8. Present the actual build and starting location for acceptance before fiction begins. A generated sheet with creation_status=draft is still awaiting that acceptance.

Existing authored characters have campaign-selected starting Levels. The conversion maps the former twelve-level scale to Valor Levels 1,2,3,4,6,8,10,12,14,16,18,20. Allocate within Valor's Attribute budget and cap, buy legal Skills and Techniques, and retain unspent points. This preserves relative starting bands rather than claiming canonical rankings. Old homebrew points have no mechanical effect. Future growth uses Valor XP and SP/TP. Total XP to reach Level L is 50*L*(L-1); points are allocated between scenes before completing a level increase.

## Sources and purchased abilities

A Devil Fruit, species, Haki discipline or fighting school establishes access and the fiction of a method. Its Source catalogue lists possible designs. Owning a Source does not purchase every listed Skill or Technique, but it does grant that Source's Innate, Weakness and unlocked Source Traits, and advances along its Mastery path — see <@01a1b633-329a-79d8-9951-7183a5d0a01c>. Each character owns their purchased Skills, Flaws and Techniques; each learned Technique row holds that character's Core Power. Read those rows and the character's effective Flaws (including any specialization) when calculating costs, targets, roll modifiers and effects. Valor Flaws are active roleplay, tactical and mechanical drivers—never passive SP fodder: they shape NPC reactions and combat decisions, enforce hard action restrictions (such as Honor Code taboos, Berserker rage in Critical Health, Form Restriction and Malevolent Entity control), and present real behavioral choices or Valor/action costs (such as Violent, Hot-Blooded, Reckless Protector, Compulsion, Hubris, Greedy and Fuel Dependency). The shared design's suggested power is a starting suggestion, not a second expenditure pool.

Converted designs use real Valor Cores, Modifiers, Limits and Skills. Passive abilities are paid or innate Skills where applicable; ordinary utility is a Challenge method or narrative permission. A technique named after petrification, domination or a great natural disaster cannot silently bypass all opposed combat resolution. Large-scale effects require established means, scope and time. New summons require complete legal summon builds before appearing as autonomous combatants.

**Damage types, immunities and Haki (how the sheets show them).** Every damaging hit has one of ten damage types: Slash, Crush, Pierce, Fire, Water, Wind, Earth, Lightning, Ice, Poison. A weapon carries its type in `damage_type`; so does every damaging Technique (`weapon` means the type of the weapon used, or Crush with bare hands). Magma and explosions count as Fire, gas as Poison, snow as Ice, sand and stone as Earth.

What a body ignores is data, not prose: each fruit Kit lists rows in `damage_traits` with a type and a level.

| Level | Effect |
| --- | --- |
| immune | 0 damage, and no physical condition from that hit. Haki or Seastone gets through unless the row says otherwise. |
| normal | That type still hits normally, even through an immunity. This is a Logia's counter. |
| strong | Bonus to Defense and Resistance against that type: +6 at levels 1 to 5, +9 at 6 to 10, +12 at 11 to 15, +15 at 16 to 20, +18 at 21 to 25, +21 at 26 to 30. |
| weak | Penalty to Defense and Resistance against that type: -4, -6, -8, -10 at the same levels. |

The sheet's `damage_profile` joins the character's own rows, the rows of their Sources and race, and the worn armor's lines into the text the GM follows. Only the largest bonus and the largest penalty count on one hit. The sheet's `attack_profile` shows the weapon's type and form, whether it is Seastone, and whether the fighter's hits count as Armament Haki: Tier 1 covers bare-handed hits, Tier 2 and up covers weapon hits too, and a fighter who holds the Armament Haki Source with no mastery row counts as Tier 2. A Technique with `haki` switched on is always Haki.

Preserve setting constraints and Devil Fruit body rules:
- **Sea-Cursed:** A Devil Fruit user cannot swim and suffers `-2` to all rolls while in knee-deep standing water or touching Seastone, which also disables their Devil Fruit powers and body immunities while contact lasts.
- **Logia Body (`logia-body`):** Attacks without Armament Haki, Seastone, Yami Yami no Mi contact or the element's counter deal **0 damage** and cause no physical condition (such as Grappled or Immobilized). The counter is a damage type: the `normal` row in `damage_traits`, named in the sheet's `damage_profile`. A landed counter hit meets the weak penalty and leaves the Logia user Solid until their next turn starts. While Solid, attacks of every type deal damage and cause conditions. The fight scripts write and end Solid.
- **Darkness Body (`darkness-body`):** Marshall D. Teach's Yami Yami no Mi cannot become intangible to pass through attacks and takes `+1` attacker Damage Increment from hits, but while touching or grappling a Devil Fruit user (or pulling them in with Kurouzu), completely nullifies their Devil Fruit powers and body immunities.
- **Paramecia & Mythical Body Passives:**
  - **Rubber Body (`rubber-body`):** Takes **0 damage** from lightning/electricity and **0 damage** from un-Haki'd blunt physical strikes, punches, kicks, clubs, cannonballs, round bullets, and falling/crushing impacts (internal shockwaves like Rokuogan or Impact/Reject Dials deal half damage); slashing/piercing blades, spikes, fire/heat, ice, and poison deal normal damage. Grants `+1` space reach on Strength melee Techniques and grabs.
  - **Chop-Chop Body (`chop-chop-body`):** Takes **0 damage** from all slashing, cutting, and cleaving attacks—even if imbued with Armament Haki—as the body splits cleanly around the blade and reassembles. Blunt attacks, bullets, explosions, and energy damage normally.
  - **Hardened Body (`hardened-body`), Hazard Body (`hazard-body`), and Surrogate Body (`surrogate-body`):** Apply the 0-damage deflection against conventional un-Haki'd strikes, contact damage/shackle feedback against unarmed melee attackers, or surrogate/regeneration rules specified on the character's sheet.

## Space, equipment and combat

Techniques and movement use Valor spaces. For this campaign, one tactical space represents approximately two metres when a map needs a conversion; this is a campaign scale choice. A painted map does not override the Technique's legal target geometry. Physical distance outside combat remains ordinary fiction. Keep the actual participant's location, scene and map consistent.

Weapons, clothing and tools support a method or an Equipment Limit. They do not supply a separate damage die, attack bonus or Armor Class. Extraordinary gear uses the printed optional Equipment rules or an explicitly costed build. Owning two swords does not grant a second Attack Action.

Initiative is 1d10 + Dexterity plus applicable bonuses. A normal turn has one Attack, Move and Support Action, with printed substitutions; a Slow Action uses the whole turn. Ordinary Defend, movement, passing, Delay and Charging are shared combat rules, not purchased abilities. Defend uses an Attack Action for +1 to Defense rolls or a Slow Action for +2 until the next turn. Charging uses a Slow Action to gain 2 Valor or recover one Stamina Increment. No universal reaction exists: use one only when a Skill or Technique grants it. Defense and Resistance absorb damage after a successful opposed attack; they are not target numbers to hit. Keep narration lively while honouring the actual actions and ranges.

## State, recovery and temporary effects

Current Health, Stamina, Valor, conditions and scene expenditure belong to the individual Character. Reusable Monster records are templates; create separate encounter participants and apply their complete NPC category. Never injure every soldier by damaging the template.

Use a genuine scene boundary for recovery and resets, not each chat reply, doorway or reload. Recover the correct Health/Stamina Increments once, apply paid recovery Skills, and reset scene-limited uses once. During combat, award round-end Valor once to eligible participants. Track ammunition, cooldowns and Limit conditions on the individual, never on a shared Technique definition.

A new Boost replaces the previous Boost; a new Weaken replaces the previous Weaken. Store the actual granted Skill/Flaw ranks and expiry, or an explicitly net statistical adjustment, never both for the same bonus. Added Skill ranks use the printed rank progression; two rank-1 Tough grants are not two independent +30 Health bonuses. Track the temporary Health/Stamina gained through Tough/Tireless and remove only the proper temporary benefit when it ends. Transformations follow their own overlap rules. Permanent build-point budgets cannot be increased by a temporary effect.

At Health 0 or below, or Valor -10, the character is Incapacitated. Death occurs at negative maximum Health under the core rules. There is no separate death-save minigame. Dramatic descriptions of injury add no new permanent mechanical penalties unless a defined rule establishes them.

## Signature moments and scale (One Piece combat rulings)

These four rulings are explicit campaign adaptations, adopted Day 17 of the East Blue Voyage. They give named Techniques identity and One Piece scale without new rolls or slower turns. They apply from scenes after their adoption; they are never applied retroactively to a fight already under way. A Technique's Flourish is written on its Technique file, not improvised.

### Flourish clause
A personal or rebuilt Technique may declare ONE Flourish at design time, recorded in its file — no TP cost, and never additional damage. Legal Flourishes: knock the target back 1–2 spaces; disarm one held item to the deck nearby; knock the target Prone; shear or breach one object (a rope, rail, lock, mast-line or thin wall) in the attack's path. When a hit lands with margin 10 or more, apply the Flourish on top of the usual effects (including the margin-10 bonus Attack score). A Flourish is never a free Weaken and never stacks as one — the paid debuff Techniques keep their niche.

### Barrage Overdrive
A Standard Overdrive (3 Valor, Free Action on the user's turn): alongside one owned Attack Technique, split it into 2 or 3 separate opposed strikes. Declare the number of strikes and the damage division BEFORE rolling; the Technique's fixed damage (including the Attack score) is divided as declared among the strikes; each strike is opposed separately and subtracts Defense or Resistance separately; damage assigned to a missed strike is lost. Pay the Technique's Stamina once. It follows Free Action rules (once per turn) and the 3 Valor is spent even if every strike misses. Valor-holding NPCs use it by the ordinary NPC Valor judgment rules.

### Slayer clause
Against inanimate matter and structures — rails, masts, hulls, walls, doors, chains, anything that is not a living fighter — with declared Durability, the Technique term doubles: damage is 15 + 10 × Core Power + Attack (same Attack score, nothing else changes). Normal Damage still removes 1 Durability and Ultimate Damage 2. The Level-based Technique Level cap governs fighting people; carving scenery is the genre's privilege.

### Weak Point clause
The GM may declare a Weak Point on a Monster or great beast — an old wound, an exposed joint, an open mouth, a bridle or rigging — only when it is observable in play, never retroactively. An attack aimed at the Weak Point (declared before the roll; the GM confirms it is exposed and reachable) adds +2 × Core Power damage and, on a hit, deals one additional Health Increment to that beast. Cutting rigging, bridles or harnesses uses the Slayer clause and the Breaking structures rules; unseating or toppling a great beast through its rigging is a legitimate takedown path.

### Design notes
Flourish is free precisely because it pays only on a 10+ margin: it widens the top end, never the average. Barrage is priced in Valor, so a flurry spends drama currency — at roughly 1 Valor income per round it is a once-or-twice-per-fight moment. None of these bypass opposed resolution: Barrage strikes are still defended, a Weak Point does not auto-hit, and a Flourish grants no debuff ranks.

## Rules references and attribution

Use <@4c42422f-d4ad-559f-a766-05de9b6138a0> for the turn and opposed resolution, <@ae36f9ad-47b4-501f-8281-64d2300dd8a2> for legal builds, <@c19484ec-a9f4-552c-b4bb-831a4e1ed0ea> for exact feature effects, and <@9fac20f7-cba4-560c-8f16-0d45c7c32ef6> for source and edition decisions.

**Valor Variant Rules (in use).** Every game uses these five rule files from the Valor Variant Rules (V0.2): <@01a1ca70-6129-7730-aa5d-5ecbd51c859a> (Held, On Fire, Sealed and other statuses; Aflame, Wet, Icy and other terrain), <@01a1ca70-5fca-7928-aabf-307d7bbe573c> (storms, wind, the Weather Core), <@01a1ca70-7652-7538-9faa-2de9f9c2b29f> (Shield, Move and Creation Cores, Marks, grapples, new limits), <@01a1ca73-ca1c-7624-8fb9-a290cc4660a9> (damage types, armor types and item skills inside the existing equipment budgets) and <@01a1ca73-f235-74c0-8e55-c6eb5358251b> (skill upgrades and Language skills; its Challenge Points and Scaling Starting Valor stay switched off). Every weapon has a damage type and every armor an armor type, written on the item. Their Skills are in the Valor Skills folder under Variant Playtest. They never override a rule in this document.

Valor rules text: Liana MacKenzie and Quinn Gordon, Valorous Games, LLC, copyright 2015, May 2023 V4.2 edition. Rules adaptations and explanations are shared under Creative Commons Attribution-ShareAlike 4.0: https://creativecommons.org/licenses/by-sa/4.0/. Publisher: https://valorousgames.com. One Piece setting material and hosted artwork retain their respective ownership.