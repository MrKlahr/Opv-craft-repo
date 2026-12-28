---
name: Guide - Custom Skills and Flaws That Trigger
$craft:
  referenceId: 01a20fda-a840-7793-bf15-796d777bc1be
  settings:
    contextVisibility: hidden
---

For the owner and Orbit. How to make a Valor Skill or Flaw of your own and be sure it fires in play. The technical list of every hook is in "Craft Library - Custom Skills and Flaws"; this is the short, practical version.

## The one thing to know

A Skill or Flaw is only text until a setting on its file carries it. The game makes it happen in one of three ways:

1. The sheet does it. A number changes by itself (more Health, more Attack). Always works.
2. A script does it. A setting on the file tells a script what to do (stand up at 0 Health). Works every time, once the setting is filled.
3. The GM does it. The rule is only words, so the GM has to remember and apply it. This is the one that gets forgotten.

Aim for 1 or 2. Use 3 only when nothing else fits, and then expect to remind the GM.

A file made inside a game by the GM or by Orbit usually has the words and none of the settings. That is why a new Flaw can sit on the sheet and never fire.

## Step 1: make the file

File type: Valor Skill or Valor Flaw. Fill these:

- Name, and key: the name in lowercase with dashes (rises-angry).
- Effect: the rule in one short paragraph. Say when it fires, what it does and what it costs. The GM reads this text, and the Trigger card shows it.
- Category (Skills only): permanent, active, reaction, situational, overdrive, boost, companion or challenge. It decides which step of the Skill Points card the Skill is on.
- Availability: purchasable if players may buy it. Use gm-approval for something only granted by a race, a Kit or the story.
- Rank progression: Fixed (one rank), Fast (one more rank per 3 levels) or Slow (one more per 5 levels).
- Initial SP and SP per additional rank: what it costs. For a Flaw, what it gives back.

## Step 2: choose how it fires

| What the rule does | Fill this on the file | Who makes it happen |
|---|---|---|
| Changes a number all the time | Stat adjustments: one row per number, with the value at rank 1 and the value per further rank | The sheet |
| Lets them stand up when dropped to 0 Health | At 0 Health: Health they stand with, the condition they stand with, strikes the nearest person, falls again after that turn | The Attack and Player Turn scripts |
| Takes control away from the player | Give the condition Berserk (through At 0 Health, or the GM sets it) | Fight plays the turn |
| A choice, or a Valor loss, when something provokes it | Nothing more on the file: the GM runs the Trigger card | The GM, then the card. Buttons on the card need Claude |
| Answers an event (a knock-out survived, an ally falling) | Write the event in plain words in Effect | The GM runs the Trigger card and applies the gain |
| Grows over time | Stat adjustments with a value per further rank, and raise the Skill's rank on the sheet when it grows | The sheet, once the rank is raised |

Numbers that Stat adjustments can change: max_health, max_stamina, defense, resistance, move, initiative_modifier, strength_attack, agility_attack, mind_attack, spirit_attack, damage_increment, max_valor, starting_valor, and the Active Attributes muscle, dexterity, intuition, aura, resolve. Any other name does nothing.

## Step 3: put it on the character

- On one character: add it to their Skills or Flaws list with a rank.
- On everyone of a race: add it to the Race's racial powers (Skills) or racial flaws. It is free and at rank 1.
- From a Kit or an item: the Kit's innate grants or weakness flaws, or the item's Skill grants.

Always pick the file from the list when linking. A link typed by hand that matches no file is saved as a dead link with no warning.

## Step 4: check that it triggers

Do these before you rely on it in a fight:

1. Open the character sheet. The Flaw must show under its Flaw rules, or the Skill among its Skills. If it is missing, the link is wrong.
2. A number: look at that number on the sheet. It must have changed.
3. At 0 Health: open the Flaw's file and look at the four At 0 Health fields. If Health is empty, it will not fire.
4. Anything else: tell the GM "run Trigger with <character> and <the Skill or Flaw>". A card must appear with its rule. If the GM answers that they have no such Skill or Flaw, it is not on the sheet.

## Two worked examples

Rises Angry (knocked out, stands once in a rage, strikes whoever is nearest, falls again). On the Flaw's file, At 0 Health: Health they stand with 1, condition Berserk, strikes the nearest person yes, falls again after that turn yes. With those four filled, Attack marks them Rising when they drop and they stand at the start of their next turn, once per fight.

Zenkai (stronger after every knock-out survived). Make it a ranked Skill: Rank progression Fast or Slow, Stat adjustments with strength_attack 2 at rank 1 and 2 per further rank. Then the growth is a rank: after a knock-out survived, raise Zenkai's rank by 1 on the sheet and the Attack follows by itself. Write the most ranks it can reach into Effect. Raising the rank is still done by the GM or by you: no script watches for a knock-out survived.

## Made in a game, or in the world

- A Skill or Flaw made inside a game exists only in that game. The settings above work there too: fill them on that game's own file.
- To have it in every new game, tell Claude: it is added to the world, and to the list the Skill Points card offers.
- A new Flaw that should have buttons on the Trigger card, or a rule no setting covers, needs a small script change: tell Claude what it should do.

## For Orbit: filling a game-made file

Read the Skill's or Flaw's Effect text. Decide which row of the table in Step 2 it is. Fill that setting on the file with the numbers the text gives. Change nothing else on the file. Then report which setting you filled and with what, or say that no setting fits and the rule stays with the GM.
