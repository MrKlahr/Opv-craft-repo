---
name: Orbit Prompt - Kits in a running game
$craft:
  referenceId: 01a255a4-3ebe-757f-8dcf-5eb052dd435f
  settings:
    contextVisibility: hidden
---

This game was started before Kits became a gate. Bring its characters in line. Work only in this game's own files. Change nothing except the two fields named below. Show me the full list of changes first and wait for my yes before you save anything.

The rule now: a Character builds and buys only what one of their Kits opens. Every Character has a personal Kit, stored on the sheet in the field own_kit, and Kit points in the field kit_points. Moves and Skills a character already has stay as they are; this job makes them legal on paper, so the character can keep building in the same direction.

Do this for the player's character and for every Character on the Party tracker.

Step 1. Find what the character already uses that needs a Kit:
- kind "core": a Technique of theirs with the core healing, barrier, summoning, transformation, weather or mimic.
- kind "element": a Technique of theirs with the damage type fire, water, wind, earth, lightning, ice or poison.
- kind "dual": a Technique of theirs with two damage types. The key is "dual".
- kind "modifier": a Technique of theirs with one of these modifiers: phasing-attack, darkness-zone, light-zone, indirect-attack, chain-attack, line-variation, damage-shift, terrain-repair, violent-barrier, quick-summon, transform-ally, intimidating-transformation.
- kind "limit": a Technique of theirs with one of these limits: ammunition-limit, valor-consumption-limit, reload-limit, health-limit, sequence-limit, airborne-limit, drop-limit, team-limit.
- kind "skill": one of these Skills on their sheet: Fly, Phasing, Teleportation, Portal, Increased Size, Flunky Domination, Violent Aura, Extended Range, Shadow Meld, Seal, Clone, Regeneration, Passive Healing, Health Transference, Effect Capture, Transposition, X-Ray Vision, Expanded Reach. The key is the Skill file's slug, for example fly or passive-healing.

Step 2. Drop from that list everything one of their Kits already opens. Read each Kit under Sources and Sources & Mastery on the sheet: its fields unlocks_cores, unlocks_damage_types, dual_damage_types, unlocks_modifiers, unlocks_limits and innate_skill_grants, and the Techniques in the Kit's own list. Also drop a limit when the character carries a weapon or an Ego: a carried weapon opens every one of those limits. Also drop what one of their Skills or carried items lists in the same unlocks fields.

Step 3. For each thing left, add one row to own_kit on that sheet: kind, key, why "Held before the Kit gate.", day left empty. Keep rows that are already there. Never add the same kind and key twice.

Step 4. Set kit_points only where the sheet has none written: 3, plus 3 for every season this game has closed (count the Arc files of this game whose status is closed or finished; if you cannot tell, use 3 and say so).

Step 5. Report in a short table: character, rows added (kind and key), Kit points set. Say plainly which characters needed nothing, and anything you were unsure about.

Do not create, delete, rename or move any file. Do not touch Techniques, Skills, Kits, trackers, scripts or settings.
