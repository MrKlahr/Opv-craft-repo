---
name: Script Card Codex — Toasts, Motion and Sound
description: How to build a centred "toast" card for an accomplishment (a
  crafted item, a repair, a discovery) with a glowing picture on a pulsing halo,
  a shine sweep, twinkling stars and ✦ pips; the motion classes Craft lists for
  cards (entrances, exits, staggered reveals, loops like animate-float and
  animate-wiggle, hover and press, 3D flips, glows) and the arbitrary shine
  animation; animated pictures (uploads now keep their motion as video); and
  what sound a script can and can't make. Read before adding motion or sound to
  a card.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-a8e189307089
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Toasts, Motion and Sound

*Adapted from the Layout Codex's Script Cards guides (the Layout Codex is this package's sister package for file layouts). Keep the two in step.*

## The toast: making an accomplishment feel like one

A result card that lists what happened in rows reads like a receipt. When
something was **made, repaired, found for the first time or learned**, draw
it as a toast instead: centred, short, the thing itself large and glowing.

From the top:

1. **A starred eyebrow**: `"✦  Crafted  ✦"`, uppercase, wide tracking, in
   the heading colour.
2. **The picture on a halo.** A `relative` Stack holds two things: a soft
   gold blur behind, and the picture box in front.
   ```js
   el("Stack", { align: "center", justify: "center", className: "relative my-2" }, [
     // the halo: a blurred gold disc a little larger than the picture, breathing
     el("Stack", { bgColor: "rgba(251,191,36,0.38)", className: "absolute inset-0 rounded-full blur-2xl scale-125 pointer-events-none animate-pulse" }),
     // the picture: gold edge and an outer glow
     el("Stack", { bgColor: C.disc, bgImage: item.image, className: "relative w-40 aspect-square overflow-hidden rounded-2xl border border-amber-300/70 shadow-[0_0_26px_2px_rgba(233,196,120,0.28)]" }),
   ]);
   ```
   With no picture, use a large round medallion with the world's line icon
   in it (a `rounded-full` box with a smaller icon box centred inside).
3. **The name, large**: `text-3xl font-serif italic leading-tight text-center`.
4. **One short line** under it: what it came from, or who made it.
5. **Its numbers as pips**, centred: `QUALITY ✦✦✦✧✧`, filled stars in the
   heading colour, empty ones in the label colour at `opacity-40`. Pips read
   faster than "3 / 5" and look like a reward.
6. **A rule** with a small ornament in the middle, then anything else:
   what's next, the experience earned (keep it to one line; see
   **Script Card Codex — Compact Cards**).

Put the toast in the same panel shell as the world's other cards, with
`text-center` and `align: "center"` on its Stacks. Use it for real
accomplishments only. If every card is a toast, none of them feels special.

The toast replaces the work card in place: the action that finishes the work
returns a result with a `done` flag, and `card()` draws the toast when it sees
it. Players watch the bench turn into the thing they made.

## Motion that works in a card

Craft's script docs now have a **Motion** section: a list of classes that
**always** work on any card component's `className`. Read it there for the
full list; in short:

| Kind | Classes | Use it for |
| --- | --- | --- |
| Comes in once | `animate-in` with `fade-in`, `zoom-in-50`…`zoom-in-150`, `slide-in-from-bottom-2` (and `top`, `left`, `right`), `spin-in-90`, `blur-in` | The toast's picture arriving |
| Leaves once | `animate-out` with `fade-out`, `zoom-out-95`, `slide-out-to-right-full`, `blur-out`, plus `fill-mode-forwards` | A banner that cuts in and goes |
| Timing | `delay-0`…`delay-3000` (steps of 50) with `fill-mode-backwards`; `duration-0`…`duration-3000`; `ease-*`; `repeat-1`…`repeat-3`, `repeat-infinite` | A reveal in turn |
| Loops | `animate-pulse`, `animate-ping`, `animate-bounce`, `animate-spin`, `animate-spin-slow`, `animate-wiggle`, `animate-float` | A breathing halo, a floating pick |
| Pointer | `transition` with `hover:`, `active:`, `focus-visible:`, `group-hover:`, `group-active:` before scale, rotate, translate, brightness, shadow, opacity | Buttons and tiles that answer a touch |
| 3D | `perspective-near`…`perspective-distant`, `transform-3d`, `backface-hidden`, `rotate-x-*`, `rotate-y-*` | A card flip |
| Glows | `drop-shadow-sm`…`drop-shadow-2xl`, `blur-*`, `saturate-*`, `hue-rotate-*`, `grayscale`, `sepia`; `shadow-` and `drop-shadow-` in amber, yellow, violet, sky, emerald, rose or red at 400 or 500 | Rarity, a lit rune |

Write a listed step, never an arbitrary one: `duration-2500` works,
`duration-[2500ms]` may not. Tailwind can't build a class while the game
runs.

What these guides found in the app, on top of that list:

| Class | What it does on a card | Use it for |
| --- | --- | --- |
| `animate-pulse` | Fades to half opacity and back, every 2 s | The toast's halo: it "breathes" |
| `animate-float` | Bobs gently up and down | A selected rune or picked item while the player works. Older guides wrote `animate-prelude-float`; use the listed name |
| `animate-ping` | Grows and fades out, once a second | One twinkling star (below) |
| The shine (below) | A band of light sweeps across, every 3.2 s | A crafted item on its toast. Arbitrary classes, checked in the app but not on Craft's list |

### A reveal in turn

Craft's docs give the pattern for a toast that builds itself: give its
parts the same entrance with rising delays, and they appear one after
another. For the toast above:

```js
const IN = "animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards";
txt("✦  Stone set  ✦", C.head, "uppercase tracking-[0.3em] text-xs " + IN);           // at once
// the halo and picture:  className: "... animate-in fade-in zoom-in-90 duration-500"
txt(name, C.head, "text-3xl font-serif italic " + IN + " delay-300");                  // then the name
row({ className: IN + " delay-600" }, [pips("Quality", q)]);                          // then the pips
```

Without `fill-mode-backwards` a part shows, then jumps back to its start
when its delay ends. A card's motion starts when the player can see it, and
a card read back later shows as it ends up. This is from Craft's docs and
untested on a toast; try it on one card first. For text that fades in like
it's being written (a solved cipher or revealed inscription), see
**Script Card Codex — Written Text and Cipher Reveals**.

### The shine sweep

A light band that crosses the picture, like light catching a new blade. It
is a see-through Stack laid over the picture, with a gradient that slides:

```js
const SHINE_CLS = "absolute inset-0 rounded-2xl pointer-events-none bg-[linear-gradient(110deg,transparent_40%,rgba(255,255,255,0.45)_50%,transparent_60%)] bg-[length:200%_100%] motion-safe:animate-[shine_3.2s_linear_infinite]";
el("Stack", { bgImage: item.image, className: "relative w-40 aspect-square overflow-hidden rounded-2xl ..." }, [
  el("Stack", { className: SHINE_CLS }),
]);
```

- The picture box needs `relative overflow-hidden` so the band stays inside
  its corners; give the shine the same rounding.
- `motion-safe:` stops the sweep for players who asked their device for
  reduced motion.
- This class string is long (about 200 bytes): one shine per card.
- It uses arbitrary values, which Craft's docs don't promise in cards. It
  ran in the app when it was checked. If it doesn't move on the user's
  version, the picture still looks right without it; a listed fallback is
  `animate-pulse` on a soft white Stack over the picture.

### Twinkle

There is no twinkle class. A good stand-in for "new!" (a material entered in
the world's catalogue for the first time): two or three small `✦` Text
elements placed `absolute` around the picture, one with `animate-ping`, the
others with `animate-pulse` at different sizes, all `pointer-events-none`.
Because they start at different moments and sizes, together they read as a
twinkle.

### Motion manners

- **One moving thing per card**, two at most (the halo breathes, the item
  shines). A card in the story sits under the next message; motion that
  never stops pulls the eye away from what players read next.
- **Nothing that flashes** more than three times a second.
- The still frame must look finished: some players see no motion at all.
  Every player in Chat Only, and anyone reading an earlier turn, gets the
  still frame of every card (**Script Card Codex — When the Animation
  Doesn't Play**).
  Craft stills its listed classes for players who ask for less motion, with
  nothing to write. For an arbitrary animation (the shine), keep the
  `motion-safe:` prefix.
- Motion on a work card (a floating rune) should mean something: "this is
  picked". Don't float things for decoration.

### Animated pictures

This changed. Craft now **keeps the motion** of an uploaded animated GIF,
PNG or WebP: it stores it as a looping, muted video beside a still, in the
picture's `animation` (`posterUrl`, `mp4Url`, `webmUrl`), and its `url`
stays the still. A picture with `animation` "plays its video instead, where
it can", in Craft's words.

What that means on a card is **untested**:

- A `bgImage` or an `Image` `src` is a URL, and the URL is the still. Passing
  `image.url` from `run()` shows the still, as before.
- `FileTiles` draws a file's own picture. Whether a tile plays the file's
  animation is not documented; try it with one animated file.
- An animated SVG can now reach the game as motion: render its frames to an
  animated WebP or GIF and upload it (see "Drawn art: SVG source, PNG
  upload" in **Images and Frames**). Inline SVG is still refused.

Until one of these is checked in the app, use the classes above for motion
on a card, and keep the still frame finished.

## Sound

**A card can't play a sound.** There is no sound prop on any card component,
and a card runs no code of its own.

A script **can** give a moment on the map its sound: `game.roll()`,
`game.effect()` and `game.react()` take an `element` (such as `"fire"`,
`"cold"`, `"sonic"`, or `"physical"` for a plain weapon) that sets the
moment's colours **and its sound**. You choose from Craft's elements, not
your own audio file. So a crafting script could play a short effect on the
maker at the moment of success, with a fitting element. It needs the maker
to be in the current scene, so it plays in a game but not in the script
editor's test run. This route is **untested** for crafting moments: try it
on one script, and look and listen in a game before adding it to others.
The user's Craft docs on rolls and effects say which elements exist.
