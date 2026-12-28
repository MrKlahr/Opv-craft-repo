---
name: Script Data - Technique Options
$craft:
  referenceId: 01a243ce-5347-71ce-a837-44f63655f490
  settings:
    contextVisibility: searchable
---

Data for the Build Technique script (kept visible: a hidden page is invisible to scripts too). Not rules text. Built by a tool (opv-tests/build-technique-pool.py); do not edit by hand. Each line: an option's key and what it does, as the card shows it.

```json
{
 "cores": {
  "damage": "Hurts a foe. The bread and butter of every fighter.",
  "weaken": "Hangs Flaws on a foe for 3 rounds: slower, softer, clumsier. You can still attack the same turn.",
  "boost": "Lends Skills to you or an ally for 3 rounds: hit harder, stand firmer, move faster.",
  "healing": "Gives Health back to you or an ally beside you.",
  "barrier": "Raises a wall or field within 5 spaces that blocks movement and attacks.",
  "ultimate-damage": "Your finisher. Far more damage, 2 free levels of Modifiers, once a fight. Needs a free Ultimate slot (one per 5 levels).",
  "transformation": "Your other form: a Gear, a beast shape, a rage. It heals you, adds 1 to every roll and lends Skills for the whole scene. Once a scene, and nobody can strip it. Needs a free Ultimate slot (one per 5 levels).",
  "summoning": "Calls a creature to fight beside you. It acts when you spend your Support action on it. The GM builds the creature: half your Health, Skill Points, Technique Points and Attack.",
  "mimic": "Copies a Technique you saw used this scene, from up to 20 spaces. You pay what the copied move costs.",
  "weather": "Calls a storm on a spot within 5 spaces and everything beside it. It hits friend and foe and lasts for turns."
 },
 "modifiers": {
  "ranged-technique": "Reaches 3 spaces. Each rank adds 3 more.",
  "line-attack": "Hits everyone on a line 3 spaces long, allies too. Each rank adds 3.",
  "blast-radius": "Hits everyone within 1 space of the target, allies too. Each rank adds 1.",
  "multiple-targets": "One more target. Each rank adds one.",
  "whirlwind-attack": "Hits everyone beside you, allies too. With Ranged: everyone within its distance.",
  "rush-attack": "You move through the foes and hit everyone you pass.",
  "chain-attack": "Leaps from the first target to another. Each rank adds a leap.",
  "smart-area-of-effect": "GM's call: your Line, Blast or Whirlwind spares the allies you choose. Mind can take it from the start.",
  "line-variation": "GM's call: your Line turns a corner once. Each rank adds a turn.",
  "indirect-attack": "Mind only. GM's call: reaches 20 spaces, past cover and Barriers.",
  "knock-down": "A hit knocks the target Prone.",
  "immobilizing-strike": "A hit stops the target moving until they break free.",
  "launching-attack": "A hit throws the target into the air: the next hit on them is stronger.",
  "reposition": "GM's call: moves the target 2 spaces your way of choice. Into a wall: extra damage. Each rank adds 1 space.",
  "throw": "GM's call: thrown into someone else, both are hit.",
  "ramming-attack": "GM's call: you charge and carry the foe along with your Move.",
  "dash": "GM's call: step 1 space before or after the strike. Each rank adds 1.",
  "accurate-strike": "+2 to the attack roll.",
  "drop-attack": "GM's call: knocks a flying target out of the air for extra damage.",
  "destruction": "GM's call: breaks walls, doors and ships: 2 more Durability. Each rank adds 2.",
  "phasing-attack": "Passes through Barriers and ignores cover.",
  "damage-shift": "Hits Resistance when it would hit Defense, or the other way.",
  "muscular-strike": "Rolled and defended with Muscle whatever its attribute.",
  "dexterous-strike": "Rolled and defended with Dexterity whatever its attribute.",
  "intuitive-strike": "Rolled and defended with Intuition whatever its attribute.",
  "aura-strike": "Rolled and defended with Aura whatever its attribute.",
  "terrain-disruption": "GM's call: the ground it hits becomes rough for the rest of the fight.",
  "darkness-zone": "GM's call: the spaces it hits go dark for the rest of the fight.",
  "light-zone": "GM's call: dark spaces it hits are lit again.",
  "terrain-repair": "GM's call: rough ground it hits becomes normal again.",
  "high-barrier": "GM's call: the Barrier also stops flyers.",
  "selective-barrier": "You and your allies pass and attack through it freely.",
  "violent-barrier": "GM's call: forcing a way through costs a Damage Increment.",
  "quick-summon": "GM's call: summoning takes your Attack action, not your whole turn.",
  "transform-ally": "GM's call: it can be used on an ally within 5 spaces instead of you.",
  "intimidating-transformation": "GM's call: on use and each turn after, foes within 1 space must resist or be Shaken. Each rank adds 1 space.",
  "unerring-attack": "If it misses every target, it is not used up: try again on a later turn."
 },
 "variant_modifiers": {
  "extended-area": "GM's call: the storm covers 1 more space all round. Each rank adds 1. Cheaper for Spirit and Mind.",
  "extended-duration": "GM's call: its weather lasts 1 more turn a rank. Cheaper for Mind.",
  "increased-power": "GM's call: a Tornado or Hurricane pushes 1 space further a rank.",
  "fast-tornado": "GM's call: the Tornado travels 1 space further a rank.",
  "enlarged-tornado": "GM's call: the Tornado is 1 space wider a rank. Cheaper for Spirit.",
  "rain": "GM's call: the spaces it hits are Wet: lightning spreads, fire fails.",
  "wind": "GM's call: a wind blows over the spaces it hits, in the direction you choose.",
  "blizzard": "GM's call: the spaces it hits turn Icy and everyone there takes -1 to attack rolls.",
  "drenching": "The spaces it hits are Wet for 3 rounds.",
  "electrifying": "The spaces it hits are Electrified for 3 rounds.",
  "frost-over": "The spaces it hits are Icy for 3 rounds.",
  "ignite": "The spaces it hits are Aflame for 3 rounds.",
  "grappling-attack": "A hit grabs the target: Held (Immobilized beside you) until they break free with a Move action.",
  "cleansing": "It also ends one condition (Prone, Immobilized, Shaken...) or Weaken on the one it heals. Each rank ends one more.",
  "volatile-coating": "The spaces it hits are Flammable for 3 rounds; those hit are Combustible."
 },
 "specials": {
  "piercing-strike": "Ignores Defense and Resistance entirely.",
  "drain": "You heal what your best hit dealt.",
  "sapping-strike": "A third of the damage again on each of the target's next 3 turns.",
  "persistent-effect": "It goes off again at the start of your next 2 turns, on everyone in its area.",
  "debilitating-strike": "A hit also hangs the Flaws you choose (up to Core Power in SP) on the target for 3 rounds, before the damage. Damage moves only."
 },
 "limits": {
  "ammunition-limit": "3 uses a scene at rank 1, 2 at rank 2, 1 at rank 3.",
  "cooldown-limit": "After using it, wait 1 turn per rank before using it again.",
  "slow-limit": "It takes your whole turn: no Move, no Support.",
  "falling-limit": "You end up Prone after using it.",
  "immobile-limit": "You may not move before using it.",
  "movement-limit": "You must have moved 1 space per rank this turn first.",
  "initiative-limit": "You act 1 place later per rank next round.",
  "valor-limit": "Usable only with Valor equal to its rank. The Valor is not spent.",
  "valor-consumption-limit": "Spends 1 Valor per rank each use.",
  "vitality-limit": "Unusable at Critical Health.",
  "injury-limit": "Usable only after you have lost a fifth of your Health.",
  "mercy-limit": "Never drops a target below 1 Health.",
  "temporary-limit": "Lasts one turn less.",
  "self-limit": "Works on you alone.",
  "ally-limit": "Never works on you.",
  "landbound-limit": "From the ground it cannot reach flyers.",
  "minimum-range-limit": "Useless on anyone within 1 space per rank.",
  "push-limit": "Its Reposition only pushes away.",
  "pull-limit": "Its Reposition only pulls closer.",
  "time-limit": "It ends after 4 of your turns at rank 1, one turn sooner per rank.",
  "upkeep-limit": "Costs 1 Stamina per rank at the start of each of your turns; it ends when you can't pay.",
  "unstable-summon-limit": "GM's call: each command: roll d10; on its rank or less the creature refuses.",
  "reload-limit": "After a use, spend a Support action reloading it before the next.",
  "weapon-requirement-limit": "Usable only with the chosen weapon equipped.",
  "form-limit": "Usable only in the chosen form.",
  "health-limit": "Each use costs a tenth of max Health a rank (at least 1); Defense and Resistance don't reduce it.",
  "sequence-limit": "Needs the chosen opener used earlier this fight, and again after each use.",
  "set-up-limit": "Usable only from round 2, 1 round later a rank.",
  "airborne-limit": "Usable only while Flying.",
  "drop-limit": "Usable only while Flying; after it you land.",
  "team-limit": "Usable only when an ally stands beside the target.",
  "revert-limit": "After it, the form its Transformed Only names ends.",
  "charge-time-limit": "Its first use only charges it (your Attack action); it fires on your next turn.",
  "grant-flaw-limit": "Whoever gets its Skills also gets the Flaws chosen here, for as long. 1 Stamina off a Flaw SP.",
  "ultimate-health-limit": "Each use costs 1 Health Increment.",
  "ultimate-valor-limit": "Spends 1 Valor a rank each use; the Valor must be there.",
  "dark-surrender-limit": "After it, your Malevolent Entity takes over.",
  "final-limit": "+5 to its attack rolls; after it your Health and Valor drop to 0."
 }
}
```
