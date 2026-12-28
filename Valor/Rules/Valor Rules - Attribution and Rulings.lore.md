---
name: Valor Rules - Attribution and Rulings
$craft:
  referenceId: 9fac20f7-cba4-560c-8f16-0d45c7c32ef6
  settings:
    contextVisibility: searchable
---

# Valor Rules - Attribution and Rulings

## Navigation

- Attribution, license and extraction method.
- Which rules govern this campaign.
- Explicit interpretation decisions for disagreements within the supplied edition.
- Explicit campaign exceptions to the printed rules (XP banking on level-up).
- One Piece adaptation boundaries and retirement of the previous rules.

## Attribution and license

**Valor: The Heroic Roleplay System** was written by **Liana MacKenzie and Quinn Gordon**, published by **Valorous Games, LLC**, first published2015. This project's source is the user-supplied **Valor V4.2 May2023 DIGITAL** edition. Its copyright page states that the full rule text is available under **Creative Commons Attribution-ShareAlike4.0 International**.

Publisher: https://valorousgames.com

License: https://creativecommons.org/licenses/by-sa/4.0/

The six companion reference files reproduce the rule text of printed pages1–121 for GM lookup. Artwork and the sample campaign are not reproduced. This transcription reorganizes text into searchable chapter files, adds navigation and page markers, omits running headers/footers and converts decorative Season badges into text beside the relevant headings. The original mechanical wording is retained. The source's typographical errors and inconsistent summaries have not been silently rewritten.

These reference-file adaptations and additions to the Valor rule text are provided under the same CC BY-SA4.0 license. Existing One Piece setting material, user-authored world content and hosted images retain their own provenance; the Valor license does not relicense those materials.

## Rule authority

Use the project's Valor sheets and technique builds together with this supplied Valor edition. The rulebook references explain the mechanical rules; character-specific purchased Skills, Flaws, Techniques and stated scene effects determine the applicable exceptions. Read the full entry before applying an unfamiliar effect. A title, fictional power or Source catalogue alone does not grant every associated mechanic.

The former d20, six-attribute, Arc Point and shared-exchange mechanics are retired. Old archived definitions and migration provenance are historical reference, not a second live rules engine. One Piece names and fictional effects are adaptations to Valor's modular construction rules; their conversion choices are not printed rulebook facts.

An explicitly agreed campaign exception should identify what changed and why. Do not improvise a permanent new formula in the middle of resolving a roll. Narrative narration cannot override a stored mechanical result without an explicit correction.

## Adopted interpretation decisions

These are this workspace's decisions for internal disagreements in the supplied edition. They are **not official errata**.

1. **Detailed entries outrank overview summaries.** The full Skill/Core/Modifier/Limit description and its Season badge govern when a summary table has a different price, Season, prerequisite or effect. Printed page references remain available in the full source chapters so discrepancies can be checked.

2. **Fast Skill ranks use the printed formula.** The p34 rule is `ceil(characterLevel/3)`; Slow ranks use the current Season, `ceil(characterLevel/5)`; Fixed Skills have rank1. The p34 small table's Fast-rank3 entry at characterLevel6 conflicts with its formula. This workspace follows the formula:level6 permits Fast rank2.

3. **Stamina Transference is Fixed4SP.** Its p54 entry says Fixed yet lists4/1SP. The p30 overview lists Fixed4SP. Buy rank1 for4SP; there is no invented progression or payable higher rank.

4. **Use detailed Season badges and prices.** Unyielding Determination is Season4 as on p47, despite its placement in a Season2 summary. Extended Range costs6SP as on p44, despite a4SP summary. Favorable Success is Season2 as on p61. Defensive Clash, Deflecting Shield and Prepared use their detailed Season3 gates, despite a mislabeled summary-table group.

5. **XP thresholds follow the stated progression formula.** The next level costs100 times currentLevel. Total XP required to reach levelL is `50*L*(L-1)`, so level1 starts at0 and level20 starts at19,000. A row headed Experience Needed describes advancement from that row's level; it is not the threshold to reach it. The final22,000 figure in the p10 table does not replace the formula. Level20 is the supported default cap; optional beyond-Season4 rules are described separately on p110.

6. **Rounding is upward unless a named rule says otherwise.** The p121 Quick Reference explicitly says “Always round up!” Use `ceil` for fractional rules calculations, including recovery Increments and halved NPC statistics. Exact ties remain ties; rounding does not change integer opposed-roll comparisons.

7. **Ordinary ties and extended-meter ties have different outcomes.** For ordinary opposed actions, the initiating aggressor wins a tie (p10). For an extended Challenge scene's opposed meter roll, use the specific p108 instruction:neither side gains ground on a tie, so the meter does not move. On a non-tied success or failure, shift1 plus another1 for every5 points of margin, respecting the meter's bounds. Announce whether an action is an ordinary check or an extended-meter action before the roll.

8. **Declare meter functions at scene setup.** Printed p18 presents several meter bonus/penalty patterns and does not require one universal scale. Define each meter's start, min, max, beneficial direction, modifier bands and endpoint result when introducing the scene. Use that declared function consistently. Meters range from1 to a declared maximum no higher than10; do not substitute an undeclared progress clock with different endpoints.

9. **NPC TP rounding applies to each level's gain.** The NPC rules halve or quarter starting TP and TP gains, with upward rounding. Apply the factor separately to the initial allotment and each level's gain. At level20 the resulting totals before Skill bonuses are Soldier/Swarm64TP, Flunky37TP, ordinary PC/Elite118TP and Master139TP. SP and other NPC traits follow their own specific category rules; Swarms do not inherit the Soldier's half-SP rule.

10. **Master Attack uses the ordinary level-inclusive base.** The p9 ordinary Attack formula is2*(BaseAttribute+Level). The p102 Master shorthand says3 times BaseAttribute instead of2, omitting the level term. For this workspace interpret the change as replacing the ordinary multiplier:Master Attack is3*(BaseAttribute+Level), before purchased effects. This is an explicit consistency ruling, not a quotation of a complete p102 formula.

11. **Special-only entries are not unrestricted purchases.** The six Boost-only Skills on p65 are granted by Boost/Transformation; the three Weaken-only Flaws on p38 are inflicted by Weaken. They cannot be taken as ordinary permanent character purchases merely because they appear in a catalogue. Telepathy and Mind Reading on p66 are examples of custom-Skill design, requiring GM approval rather than automatically expanding everyone's options.

## Technique interpretation decisions

The following decisions complete the adopted-rulings list for contradictions or incomplete sentences in the supplied Technique chapter. They are campaign interpretations, not official errata. Read <@ae36f9ad-47b4-501f-8281-64d2300dd8a2> for the preserved source text.

12. **Ammunition Limit uses3 Stamina reduction per rank.** The summary on p72 lists4 per rank, while both the detailed p88 entry and the worked p78 example use3. Follow the detailed entry and worked example. Its maximum rank is3, corresponding to3,2 or1 uses per scene. It cannot provide extra uses of an Ultimate.

13. **High Barrier costs one modifier level.** The p71 summary lists+2; the detailed p86 entry lists+1. Use+1. Its actual barrier behavior and applicability still follow the full entry.

14. **Healing uses the displayed Value formula.** Printed p80 has conflicting prose and formula. This project selects `9 + 3*CorePower + ceil(chosenBaseAttribute/2)`, with the chosen Base Attribute restricted to Mind, Spirit or Guts. Pay the Technique's cost and respect its minimum2Stamina after Limits. The prose's full-Attribute contribution is not an additional bonus.

15. **Injury Limit requires missing Health Increments equal to its rank.** The p72 summary and the p91 detailed wording point in opposite directions when higher ranks change the threshold. Adopt the meaningful restriction:rank1 requires at least one missing Health Increment;rank2 requires two, and so on, through the printed maximum rank5. Cost reduction is2Stamina per rank. Do not automatically assign it to converted moves merely to make them cheaper.

16. **Health Limit has no invented official rank cap.** Printed p90 ends its cap sentence without a number. Its clear effect remains5Health spent and2Stamina reduction per rank. Rank1 is intelligible from the entry; higher ranks require an explicit agreed build and cannot be justified by a fabricated cap. Record any campaign cap separately before approving such a build.

17. **Intimidating Transformation starts at range1.** Use the detailed p95 entry's1-space initial range, increasing by1 for each additional rank, rather than the summary p70's initial range2. Apply the rest of the detailed entry normally.

18. **Throw requires Reposition.** The p71 summary permits Reposition or Ramming Attack, but the detailed p88 entry names Reposition. Use Reposition as the prerequisite for this project. Ramming Attack alone does not satisfy it.

19. **Time Limit requires an explicit expiry, with no automatic rank5 conversion.** Printed p93's numerical0-turn statement at rank5 conflicts with its parenthetical end-of-following-turn wording. For ranks1–4 use the detailed sequence:end at the end of the user's turn4,3,2 or1 turns after activation respectively, reducing the cost by5Stamina per rank. Do not auto-assign rank5. A proposed rank5 build remains unapproved until the GM and player explicitly record its expiry; neither contradictory reading is silently substituted.

20. **Drain restores Health only.** The p84 introduction mentions Health or Stamina, but its detailed Effect specifies Health. Use the detailed Health restoration. Stamina restoration from Drain would require a separately identified campaign modification.

21. **Persistent Effect's reduced-damage formula applies only to Damage cores.** Persistent Effect can also apply to Boost and Weaken according to its entry. For a Damage core it follows the Special Attack damage formula; for a non-damaging Boost or Weaken it alters the ongoing effect, and does not create damage merely because the Modifier is discussed among Special Attack Modifiers.

22. **Sources grant their Innate, Weakness and Traits.** The Sources and Mastery layer (<@01a1b633-329a-79d8-9951-7183a5d0a01c>) is an explicit campaign exception to the principle that a Source purchases nothing: holding a Kit grants its Innate Skill grants and Weakness Flaw grants free of SP, applies its unlocked Source Traits free to Techniques built from that Source, and advances Mastery by recorded milestones. One Source per Technique; Traits never stack across Sources. This decision records the campaign exception the GM Instructions require.

## Campaign exceptions

These are explicit agreed campaign modifications to the printed Valor rules. They are homebrew decisions of this workspace, not official errata or interpretation rulings, and each identifies what changed and why.

### Exception 1 — XP banking on level-up

**What changed:** The printed p10 leveling rule is silent on what happens to experience beyond a level threshold; earlier play treated the surplus as lost, resetting experience to 0 when a level was gained. This campaign banks it instead: **surplus XP carries over toward the next level.**

- XP thresholds still follow adopted ruling 5: the next level costs 100 × the current level (the sheet's `xp_next_level`).
- On gaining a level, experience is reduced by the old level's threshold and the remainder is kept as banked XP toward the new threshold. Example: 700 XP against a 600 threshold levels the character up and banks 100 XP toward the next level's 700 threshold (600 more to go).
- A single award that crosses more than one threshold banks through each level in turn.
- No other leveling benefit changes; this only stops the surplus from being discarded.

### Exception 2 — Position in a fight

Printed Valor gives a bonus for Cover and nothing for where fighters stand around each other. This campaign adds three fixed modifiers so that movement decides something, and raises Cover to +2. The Attack script applies them from the map; nobody adds them by hand.

- **Flanked.** An attack gets +1 when one ally of the attacker stands beside the target, and +2 when two or more do. Beside means inside the Zone of Control (about 3 m).
- **Pressed.** A ranged Technique aimed at someone who is not beside the attacker gets -1 while a foe stands beside the attacker. Shooting the foe who is beside you costs nothing.
- **High ground.** A ranged attack from clearly above its target gets +1.
- **Cover.** A target in cover gets +2 to Defense rolls, from a wall or solid ground on the map or a ▲ Cover row (printed Valor gives +1; owner's ruling, 4 Dec 2026).

Everything else the script applies is printed Valor: reach and Zone of Control, Darkness, Prone, Shaken, Launched, Defend, Flying, and the Skills and Flaws a Boost or Weaken grants.

## One Piece adaptation

One Piece supplies the setting, identity, chronology, dreams, powers and tone. Valor supplies d10 resolution, Attribute and point budgets, attack/defense calculations, action timing, Techniques, recovery and scene resources. A Devil Fruit, Haki discipline, Rokushiki style or named weapon needs a declared purchased mechanical representation for any mechanical benefit. Preserve the fiction and choose fitting Valor components; don't copy the retired d20 bonus or damage dice into the new rules.

Fictional impossibilities still matter. A Devil Fruit user's inability to swim cannot be canceled by buying a generic swimming Skill without an explicit setting exception. Conversely, mundane logistics need not be expanded into punishing scenes merely because they can be rolled. Valor's p1 premise explicitly supports heroic capability and flexible narrative interpretation.

Keep named people, factions, relationships and locations continuous. Assigning a new Valor level or technique build is a conversion decision, not a claim about a character's canonical numerical statistics. Imported project updates do not establish that an existing running Game has adopted the new rules or had its saved state migrated.

## Full source chapters

- <@4c42422f-d4ad-559f-a766-05de9b6138a0> — printedpp1–16.
- <@bb9f6e46-8cde-5c26-8d25-39abf93399cd> — printedpp17–21.
- <@3cd99da6-ca29-524f-94f9-58a2374eb4bb> — printedpp22–24.
- <@c19484ec-a9f4-552c-b4bb-831a4e1ed0ea> — printedpp25–67.
- <@ae36f9ad-47b4-501f-8281-64d2300dd8a2> — printedpp68–96.
- <@b5744643-3e77-5f44-ad42-55da30458f02> — printedpp97–121.
