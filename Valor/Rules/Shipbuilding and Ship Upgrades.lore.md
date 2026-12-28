---
name: Shipbuilding and Ship Upgrades
description: "Rules and data model for hull profiles, shipboard facilities,
  refit capacity, salvage materials, and construction projects in One Piece:
  Valor."
image:
  url: https://media.craftrpgs.com/containers/01a18653-744f-767c-afd0-f520f05b535f/images/74ff85be-3eab-496f-91e7-f392ad8f0d14
  generation:
    status: success
    startedAt: 2026-11-03T14:21:47.753Z
    finishedAt: 2026-11-03T14:22:10.857Z
    prompt: "A powerful shipyard scene illustrating vessel construction and
      upgrades: a stately wooden brigantine in three-quarter view, centered and
      filling the frame, its hull half-fitted with fresh planks while sturdy
      scaffolds, ropes, pulleys, and a crane surround it. Shipwrights appear as
      small, purposeful figures hammering in brass fittings and raising a newly
      upgraded mast, adding scale without distracting from the ship. Make the
      vessel feel ready for adventure, with billowing sails, a carved prow, and
      a few vivid red-and-gold details. Warm amber light glows from the shipyard
      as cool sea-blue rim light catches the hull; sparks and fine sawdust
      shimmer in the air. Behind it, aged sea-chart parchment in warm cream and
      tan with faint compass roses, rolling waves, and coiled-rope motifs,
      softly vignetted at the edges. Bold, confident black anime lineart,
      expressive grand pirate-adventure manga shapes, flat cel shading with
      smooth gradients, painterly hand-drawn finish, crisp polished mobile-game
      cover art, no border, no frame, no text, no labels, no watermarks."
$craft:
  referenceId: 01a1a1c6-5ede-7360-a916-68a199b2537e
  settings:
    contextVisibility: hidden
---

# Shipbuilding and Ship Upgrades

This guide covers the **One Piece: Valor** ship progression system. Shipboard facilities, hull profiles, salvage materials, and construction projects extend existing `Ship` and `Ship Compartment` records without replacing them.

---

## 1. Hull Profiles and Refit Capacity

Every vessel maps to one **Ship Hull Profile** (`ship-hull-profile`) according to its `ship_type`:

| Hull Profile | Key | Compatible Ship Types | Base Hull Maximum | Refit Capacity |
| --- | --- | --- | --- | --- |
| <@01a1a1bf-1bca-7e24-a71f-08cef8b263cf> | `small` | Dinghy, Rowboat, Raft, Cutter, Sloop, Caravel | 4 | 3 |
| <@01a1a1bf-1bad-7dc8-b52c-99c9b5e99c2f> | `medium` | Brigantine, Barque, Galleon, Frigate | 6 | 5 |
| <@01a1a1bf-1bdb-7cb0-8b5d-c4ad9ed63470> | `large` | Warship, Man O' War, Airship, Submarine, Ironclad, Snail Ship | 8 | 7 |

* **Base Hull Maximum (`base_hull_maximum`):** Sets the baseline Maximum for the vessel's sea-range Hull & Rigging Meter (unless an explicit `base_hull_override` is set on the Ship). Effective `hull_meter_maximum` adds any active `hull_max_bonus` and is capped at **10**.
* **Refit Capacity (`refit_capacity`):** Separate from crew `capacity`. Each facility installed at **Tier II** or **Tier III** occupies **1** refit capacity (`refit_used`). Upgrading an existing Tier II facility to Tier III replaces Tier II and uses the same capacity slot.
* **Tier I Facilities:** Use **0** refit capacity (`refit_used` ignores Tier I), though they still require physically plausible deck or compartment space.
* **Disabled Facilities:** A disabled Tier II or Tier III installation still occupies its refit capacity until dismantled or replaced.
* **Reserved Capacity (`refit_reserved`):** Any nonterminal project (`funding`, `building`, `paused`, `completing`, `blocked`) with `funding_state` in `prepared` or `paid` that crosses from below Tier II (`from_tier < 2`) to Tier II+ (`to_tier >= 2`) reserves **1** capacity while the ship's installed tier for that facility is still below 2. Unpaid `planned` projects reserve 0 capacity.

---

## 2. Shipboard Facilities and Incremental Tiers

All six facility definitions (`ship-upgrade`) share the same **incremental per-step construction prices**:

| Target Tier | Beri (`cost_beri`) | Ship Materials (`cost_materials`) | Work Days (`work_days`) | Required Component (`component_quantity`) |
| --- | --- | --- | --- | --- |
| **Tier I** | 50,000 | 2 | 1 | 0 (None) |
| **Tier II** | 200,000 | 6 | 3 | 0 (None) |
| **Tier III** | 800,000 | 12 | 7 | 1 (Specific rare part) |

Progression is strictly one tier at a time (`0 -> 1`, `1 -> 2`, `2 -> 3`). Each tier's `effects` array is the complete effect package of that tier, not stacked onto the previous tier's numbers.

### The Six Facilities

1. **<@01a1a1bf-1c77-73a4-aeff-9689fb4ac1d3> (`gun-deck`)**
   * **Deck / Worksite:** `Gun Deck` · Requires dockyard: `true` · Enclosed room: `false` · Role: `Sniper / Gunner`
   * **Tier I:** Basic gun deck (`[]`).
   * **Tier II:** `broadside_bonus` +1 to sea-range broadside checks.
   * **Tier III:** `broadside_bonus` +1, plus the player's choice of one specialization (`heavy` or `disabling`):
     * **Heavy Volley (`heavy_volley`):** Declare before the volley and spend +1 extra ammo (even on a miss). On a hit, inflict +1 additional Hull Meter shift. 1 use per overall battle scene.
     * **Disabling Volley (`disabling_volley`):** Declare before the volley and spend +1 extra ammo (even on a miss). On a hit, shift Distance by 1 toward the declared goal *instead of* the normal Hull shift. 1 use per overall battle scene.
   * **Tier III Component & Specialist:** 1× <@01a1a1bd-d7c3-75bc-b71c-be8be2dfacf3> · A shipwright or gunsmith with established heavy-battery experience.

2. **<@01a1a1bf-1c86-7c68-90c2-372b5b340c10> (`hull-reinforcement`)**
   * **Deck / Worksite:** the Ship's own main deck · Requires dockyard: `true` · Enclosed room: `false` · Role: `Shipwright`
   * **Tier I:** Standard structural bracing (`[]`).
   * **Tier II:** `hull_max_bonus` +1 to `hull_meter_maximum` (capped at 10).
   * **Tier III:** `hull_max_bonus` +2 to `hull_meter_maximum` (capped at 10).
   * **Tier III Component & Specialist:** 1× <@01a1a1bd-d7da-7c08-a74b-7d28072848ad> · A shipwright with established keel and structural-reinforcement experience.

3. **<@01a1a1bf-1c73-7074-96f9-7b9edcff531a> (`rigging-and-helm`)**
   * **Deck / Worksite:** `Quarterdeck & Helm` · Requires dockyard: `true` · Enclosed room: `false` · Roles: `Navigator`, `Helmsman`
   * **Tier I:** Standard rigging and helm trim (`[]`).
   * **Tier II:** `speed_bonus` +2 km/h to effective `speed`.
   * **Tier III:** `speed_bonus` +4 km/h to effective `speed`.
   * **Tier III Component & Specialist:** 1× <@01a1a1bd-d810-7818-9b32-7c08686bf254> · A shipwright or rigger with established steering and rigging expertise.

4. **<@01a1a1bf-1cab-7c60-948d-57c1413ca1f1> (`workshop`)**
   * **Deck / Worksite:** `Workshop` · Requires dockyard: `false` · Enclosed room: `true` · Role: `Shipwright`
   * **Tier I:** Basic enclosed shipboard workshop (`[]`).
   * **Tier II:** `damage_control_bonus` +1 to ship Damage Control checks using the workshop.
   * **Tier III:** `damage_control_bonus` +1, plus **Emergency Repair (`emergency_repair`):** declare before a Damage Control action and spend 1 Ship Material (even on failure); on success, restore +1 additional Hull point within the encounter maximum. 1 use per overall battle scene.
   * **Tier III Component & Specialist:** 1× <@01a1a1bd-d7fa-7550-bc2a-2fe5efa41442> · A shipwright able to install and use a professional shipboard workshop.

5. **<@01a1a1bf-1c95-7f54-9d9f-ea138f9a69d9> (`lookout-station`)**
   * **Deck / Worksite:** `Crow's Nest & Rigging` · Requires dockyard: `false` · Enclosed room: `false` · Role: `Lookout`
   * **Tier I:** Basic crow's nest lookout post (`[]`).
   * **Tier II:** `observation_bonus` +1 to Observation checks performed from the functional station.
   * **Tier III:** `observation_bonus` +2 to Observation checks performed from the functional station.
   * **Tier III Component & Specialist:** 1× <@01a1a1bd-d82a-7e0c-b22b-2c4aaaacf069> · A competent shipwright with an optics or rangefinding specialist.

6. **<@01a1a1bf-1c9d-7d04-af29-02cc9f60c0cf> (`infirmary`)**
   * **Deck / Worksite:** `Infirmary` · Requires dockyard: `false` · Enclosed room: `true` · Role: `Doctor`
   * **Tier I:** Basic enclosed shipboard sickbay (`[]`).
   * **Tier II:** `healing_bonus` +1 to appropriate Healing checks performed using the infirmary (does not alter Healing Technique recovery formulas).
   * **Tier III:** `healing_bonus` +2 to appropriate Healing checks performed using the infirmary.
   * **Tier III Component & Specialist:** 1× <@01a1a1bd-d83c-7ec4-a9e8-274e3e5f8724> · A competent shipwright and a doctor able to equip a shipboard infirmary.

---

## 3. Salvage, Projects, and Scene Rules

* **Ship Materials & Salvage:** Tracked in `Ship.ship_materials`. Minor salvage yields **1**, substantial salvage **3**, and major salvage **6** Ship Materials. Every award records a stable event key in `Ship.applied_salvage_keys` so the same haul is never credited twice. Dismantling, selling, and installing a component are mutually exclusive.
* **Construction Projects (`ship-project`):** Owned in `/Shipbuilding/Projects/` and indexed in `Ship.project_refs`. Only one nonterminal project may exist for a given `ship` + `upgrade_key`. Funding writes `prepared` receipts (`funding.beri_before/after`, `materials_before/after`, `component_before/after`) before deducting resources, ensuring idempotent recovery without double-charging.
* **Work Intervals & Completion:** Work logs unique intervals (`work_log.key`) by `lead_worker`. While a project builds, any previously completed tier remains operational. Upon reaching `quote.work_days`, completion updates `Ship.upgrade_state[upgrade_key]` with the new `tier`, `state: "operational"`, `location`, `specialization`, and `last_project_key`.
* **Limited Facility Uses in Battle:** Limited abilities (`heavy_volley`, `disabling_volley`, `emergency_repair`) spend the operator's normal action and record activations in `Ship.upgrade_state[key].uses` under `use_scene`. Transitioning from pursuit/broadside to boarding within the same battle preserves `use_scene` and spent uses; only a genuine new conflict/scene resets them.
