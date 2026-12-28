---
name: Script Card Codex — When the Animation Doesn't Play
description: Why a card's entrance motion (a cut-in, a reveal in turn) plays for
  some players and never for others. Craft draws a card either live, in the
  story reader, or still, in read-back (always with Chat Only, and for every
  turn the player has moved past), and a still card's animate-in classes jump to
  their end. Covers how to tell which one a card got, what still moves, and how
  to design a still frame that tells the story on its own. Read before building
  a card whose meaning depends on motion, or when a creator says "the animation
  only plays sometimes".
$craft:
  referenceId: 01a26737-ca0a-7254-a732-afd1b0893ced
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — When the Animation Doesn't Play

A combat card in a played world had a strike cut-in: the attacker's art slid
in on a diagonal, held, then faded to show the dice and the damage. The
creator saw it "only sometimes". It looked random. It wasn't: it depended on
**how the player reads the story**, and it was traced to Craft's own client
code and confirmed in play (November 2026). This guide is what was found.

## 1. Two ways Craft draws a card

| | Live | Still (read-back) |
| --- | --- | --- |
| Where | The story reader, the page the player is on | The story log: every earlier turn, and **every** turn with Chat Only on |
| Motion classes (`animate-in`, `animate-out`, `delay-*`) | Play once the card is in view | **Jump straight to their end** |
| What the player sees | The cut-in, then the result | The result only |

The still version is what Craft's docs mean by "when a card is read back it
shows as it ends up". In the page it shows as an attribute on the card's
wrapper, `data-still`, and one rule:

```css
[data-script-card][data-still] [class*="animate-"] { animation-duration: 0s; animation-delay: 0s; }
```

Anything whose class contains `animate-` finishes at once.

## 2. When a card is drawn still

| The player… | The card |
| --- | --- |
| Has **Chat Only** on (Player Preferences → Display) | **Always still.** Chat Only shows every turn in the story log, so no card ever animates |
| Reads in the story view and the turn's page comes up | Live: it plays |
| Pages back to that page | Live again: it plays again |
| Scrolled up into the log while the GM was writing | Live: a new reply brings the reader back to its pages |
| Has gone past the turn ("Your turn"), or opened the story log | Still |
| Reloads the game, or scrolls back days later | Still |

Measured on one card, five strikes: Chat Only 0 of 2 played, the story view
3 of 3 (plus a page revisited and a reply that arrived while scrolled up,
both played). The request ids of the turns told nothing; the reading mode
told everything.

So "it only plays sometimes" usually means **the creator, or a tester,
switches between Chat Only and the story view**, or looks at a card after
moving past it.

## 3. Even live, the card waits to be seen

In the story reader a card first mounts **still and hidden**. Craft waits
until it is fully visible (its page has faded in), then draws it again live,
and only then does its motion start. That took about 0.3 s on a new reply
and up to about 2 s on a revisited page.

Two consequences:

- **Don't time motion against the turn.** `delay-1800` counts from when the
  card becomes visible, not from when the reply arrived.
- **The first thing to appear is your end state, briefly.** Some earlier
  card designs added a hold before the result fades in because the result
  seemed to arrive "after" the animation. Keep that hold if you have it: it
  covers this gap.

## 4. What still moves in a still card

| Motion | In a still card |
| --- | --- |
| Classes with `animate-` in the name (entrances, exits, `animate-pulse`, `animate-float`…) | Frozen at the end |
| `transition` on a class bound to the card's state | Not targeted by the rule: a press that changes state still eases |
| SMIL inside an SVG picture (`<animate>`, `<animateTransform>`) | Not targeted by the rule: the picture runs its own clock. Untested in Chat Only; check before relying on it |
| `first-steps-rise`, `first-steps-pop` | Not targeted (no `animate-` in the name), and they do play. They are Craft's own onboarding classes, not on its list, and a `delay-*` class can't delay them, so a timed hold is impossible with them. One world used `first-steps-rise` for a **Replay** button; it works, but it may change without notice |

The safe conclusion: **an entrance is a bonus, not the message.**

## 5. Design the still frame first

Players who read in Chat Only see the still frame of every card, forever.
Players who ask for less motion see it too. Build that frame so it tells the
story on its own, then add motion on top for the players who get it.

The combat card's fix, as an example:

- **Kept** the animated cut-in, unchanged, for the story view.
- **Gave the still result its own drama:** each fighter's picture as a wide
  banner across the top, cut on the same diagonal as the cut-in and faded
  into the card, the attack's name between them. The small diamond
  portraits it replaced were dropped. Chat Only players now see the clash
  at a glance, and it's a graceful fallback if the animation fails to fire
  for any other reason.
- **Offered a Replay button** that switches a card-state slot to show the
  cut-in again, for players who want to see it.

Checklist:

- Would the card make sense as a screenshot of its last frame? If not, the
  meaning is in the motion: move it into the layout.
- Is the attacker, the target and the outcome readable without the cut-in?
- Does a hidden-until-delayed part (`fill-mode-backwards`) end visible?
  It must: a still card shows the end.
- Does anything sit on top of the result at the end (a banner that never
  leaves, an overlay that never fades)? In a still card it stays there.

## 6. Diagnosing it

When a creator reports "it only plays sometimes":

1. Ask which reading mode they use, and whether Chat Only is on.
2. Have them test in the story view with Chat Only off. If it plays there,
   the card is fine; the still frame is what to improve.
3. If you can look at the page (a browser you can drive, or their
   DevTools): find the card's `[data-script-card]` element. With
   `data-still` it was drawn still; without, live. In a still card the
   moving element's computed `animation-duration` is `0s`.
4. Then fix the still frame (section 5) rather than fighting the freeze.
   No class a script can write turns a still card back into a live one.

See also **Script Card Codex — Toasts, Motion and Sound** (the classes and
motion manners) and **Script Card Codex — Animations and Drag and Drop**
(Part 1, every kind of animation a script has).
