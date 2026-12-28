---
name: Script Data - Fight Card Texts
$craft:
  referenceId: 01a247cb-3d0d-7218-bd48-076bb87e0164
  settings:
    contextVisibility: searchable
---

Data for the Player Turn script (scripts cannot read hidden pages). Not rules text. Edit opv-tests/fight-card-texts.json and rebuild with opv-tests/build-fight-card-texts.py. Each line pairs a key with its action or effect description.

```json
{
 "Unbreakable": "heal 1 Health increment",
 "Exceed Limitations": "Stamina back to full",
 "Burst of Speed": "a free extra Move",
 "Sudden Action": "a free extra Support action",
 "Indomitable": "your Weakens and conditions end until your next turn",
 "Desperate Action": "take a second turn now with Attack, Move and Support back, then skip your next turn",
 "Charging": "+2 Valor; a Slow action, so your Attack, Move and Support are spent",
 "called-shot": "Aim: your next ranged Technique this turn gets +2 to hit at 5+ spaces",
 "intimidate": "opposed Aura or Resolve: the foe is Shaken",
 "provoke": "opposed Resolve: the foe must attack you or lose 1 Valor",
 "size-up": "opposed Intuition: their Health, Stamina, attributes and Flaws",
 "flunky-domination": "a Flunky takes one action you choose",
 "duel": "single combat: both +2 Valor",
 "inspire": "a crew mate with less Valor gains 1",
 "conquerors-pressure": "3 Valor: Flunkies and the much weaker fall, the rest resist or are Shaken",
 "cover": "Guard until your next turn: a hit that lands on an ally beside you lands on you",
 "foe-prone": "is Prone: -1 to their Defense rolls",
 "foe-immobilized": "is Immobilized: they cannot move away",
 "foe-launched": "is Launched: a hit deals +1 damage increment",
 "foe-shaken": "is Shaken: -1 to their rolls",
 "self-prone": "You are Prone: -1 to your Defense rolls and half Move.",
 "self-immobilized": "You are Immobilized: your Move action ends it.",
 "self-shaken": "You are Shaken: -1 to your rolls. Your Support action ends it.",
 "mod-knock-down": "knocks the target Prone",
 "mod-immobilizing-strike": "Immobilizes the target",
 "mod-grappling-attack": "grabs the target (Held)",
 "mod-launching-attack": "Launches the target (+1 damage increment on the next hit)",
 "mod-ranged-technique": "ranged",
 "flight": "flying: only a ranged, line or blast move reaches them",
 "slow": "Slow: it takes your whole turn (Attack, Move and Support unspent).",
 "defend": "+1 to your Defense rolls until your next turn",
 "swap": "they resist with Intuition or Aura, and a loss wastes it",
 "escape": "Escaping takes your whole turn: Attack, Move and Support unspent.",
 "transform": "Transformation: heals, +1 to every Active Attribute, its Skills; once per scene",
 "nearby": "A foe is next to you: attacking now is usually better.",
 "clash": "If it hits, their attack is cancelled.",
 "counter": "Strikes first when a foe attacks you.",
 "unknown": "numbers unknown (no sheet read)",
 "flank": " beside them: your attack on them gets +",
 "outnumbered": " foes are beside you: each of their attacks on you gets +",
 "team": "Team: needs an ally beside them",
 "coverMove": "dash beside them (Mobile Cover)",
 "cleanse": "; Cleansing ends a condition or Weaken",
 "barrier": ": an attack from beyond must break it",
 "shield": "Nobody within 5 spaces can be shielded now.",
 "counterFar": " comes at you (out of your reach now).",
 "drop": "Strikes first, and if it drops them their attack never lands (",
 "waitTurn": " used Desperate Action last round and skips this turn. Run Fight.",
 "overdrive": ": spent and applied, already written. Narrate it in one line. ",
 "again": "They take a second turn now: their card opens again by itself."
}
```
