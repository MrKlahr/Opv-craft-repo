---
name: Layout Codex — Compiled Class List
description: Every Tailwind class the Craft app's stylesheet contained on
  2026-10-11, grouped by utility, plus the motion classes (animate, delay,
  duration, entrances, 3D, coloured glows, motion-safe and motion-reduce) read
  again on 2026-11-21. A class not listed here does nothing in a layout
  className. Check here before using one.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-782ae29dd007
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Compiled class list (2026-10-11, motion 2026-11-21)

A layout `className` can only use classes that the Craft web app already ships in
its own stylesheet. Anything else is silently ignored: no error on save, no error
on push, nothing on screen. This list was read from the live app's stylesheet on
**2026-10-11**.

**How to read it.** Each line is a utility and the values that exist for it.
`opacity: 0 5 10 … 100` means `opacity-0`, `opacity-5` and so on exist.
`(bare)` means the utility exists with no value (`grow`, `relative`).
Negative values carry a leading `-` (`-mt-2`). Arbitrary values keep their
brackets (`aspect-[3/4]`) and must be written exactly as listed.

**This list ages.** The app is rebuilt often, and classes come and go with it.
A class on this list is very likely to work. A class off it is very likely dead.
When a design depends on a class, say so to the user and ask them to look at the
result (see *Start Here*).

**Variants are listed separately.** `hover:scale-105` existing does not mean
`scale-105` exists. Look each one up under its own heading.

## Motion classes (read 2026-11-21)

Craft shipped a set of motion classes for script cards after the list below
was read. They are in the same stylesheet sheets use, so they exist in a
layout `className` too. This section was read from the live app's
stylesheet on **2026-11-21** and **replaces the `animate` line below** and
any motion entries there that disagree. Craft's script docs ("Script cards
→ Motion") say which of them always work on a card; on a sheet they are
compiled but have only been checked on cards.

Notes:

- `animate-float` bobs 6 px every 3 s; `animate-spin-slow` turns once every
  3 s; `animate-wiggle` rocks 3° each way once a second.
- `animate-in` / `animate-out` combine with the fade, zoom, slide, spin
  and blur classes, and with `delay-*`, `duration-*`, `repeat-*` and
  `fill-mode-*`.
- On a sheet, only `animate-prelude-float` stops by itself for players who
  asked for reduced motion. Use the `motion-safe:` versions below for the
  rest. On a script card, Craft stills every animation for them.

- **animate**: `animate-[publishCheckPop_0.4s_ease-out]` `animate-[shine_1.6s_linear_infinite]` `animate-bounce` `animate-draft-sheet-block-in` `animate-draft-sheet-shimmer` `animate-float` `animate-in` `animate-none` `animate-out` `animate-ping` `animate-prelude-float` `animate-pulse` `animate-save-flash` `animate-shake` `animate-spin` `animate-spin-slow` `animate-wiggle`
- **delay**: `delay-0` `delay-50` `delay-75` `delay-100` `delay-150` `delay-200` `delay-250` `delay-300` `delay-350` `delay-400` `delay-450` `delay-500` `delay-550` `delay-600` `delay-650` `delay-700` `delay-750` `delay-800` `delay-850` `delay-900` `delay-950` `delay-1000` `delay-1050` `delay-1100` `delay-1150` `delay-1200` `delay-1250` `delay-1300` `delay-1350` `delay-1400` `delay-1450` `delay-1500` `delay-1550` `delay-1600` `delay-1650` `delay-1700` `delay-1750` `delay-1800` `delay-1850` `delay-1900` `delay-1950` `delay-2000` `delay-2050` `delay-2100` `delay-2150` `delay-2200` `delay-2250` `delay-2300` `delay-2350` `delay-2400` `delay-2450` `delay-2500` `delay-2550` `delay-2600` `delay-2650` `delay-2700` `delay-2750` `delay-2800` `delay-2850` `delay-2900` `delay-2950` `delay-3000`
- **duration**: `duration-0` `duration-50` `duration-75` `duration-100` `duration-150` `duration-200` `duration-250` `duration-300` `duration-350` `duration-400` `duration-450` `duration-500` `duration-550` `duration-600` `duration-650` `duration-700` `duration-750` `duration-800` `duration-850` `duration-900` `duration-950` `duration-1000` `duration-1100` `duration-1200` `duration-1300` `duration-1400` `duration-1500` `duration-1600` `duration-1700` `duration-1800` `duration-1900` `duration-2000` `duration-2100` `duration-2200` `duration-2300` `duration-2400` `duration-2500` `duration-2600` `duration-2700` `duration-2800` `duration-2900` `duration-3000` `duration-[2500ms]`
- **ease**: `ease-in` `ease-in-out` `ease-linear` `ease-out`
- **repeat**: `repeat-0` `repeat-1` `repeat-2` `repeat-3` `repeat-infinite`
- **direction**: `direction-alternate` `direction-alternate-reverse` `direction-normal` `direction-reverse`
- **fill-mode**: `fill-mode-backwards` `fill-mode-both` `fill-mode-forwards` `fill-mode-none`
- **fade / zoom / spin / blur (in and out)**: `blur-in` `blur-in-md` `blur-in-sm` `blur-out` `blur-out-md` `blur-out-sm` `fade-in` `fade-in-0` `fade-in-25` `fade-in-50` `fade-in-75` `fade-out` `fade-out-0` `fade-out-25` `fade-out-50` `fade-out-75` `spin-in` `spin-in-45` `spin-in-90` `spin-in-180` `spin-out` `spin-out-45` `spin-out-90` `spin-out-180` `zoom-in` `zoom-in-0` `zoom-in-50` `zoom-in-75` `zoom-in-90` `zoom-in-95` `zoom-in-105` `zoom-in-110` `zoom-in-125` `zoom-in-150` `zoom-in-[0.98]` `zoom-out` `zoom-out-0` `zoom-out-50` `zoom-out-75` `zoom-out-90` `zoom-out-95` `zoom-out-105` `zoom-out-110` `zoom-out-125` `zoom-out-150`
- **slide-in / slide-out**: `slide-in-from-bottom` `slide-in-from-bottom-1` `slide-in-from-bottom-2` `slide-in-from-bottom-4` `slide-in-from-bottom-8` `slide-in-from-bottom-12` `slide-in-from-bottom-16` `slide-in-from-bottom-full` `slide-in-from-left` `slide-in-from-left-1` `slide-in-from-left-2` `slide-in-from-left-4` `slide-in-from-left-8` `slide-in-from-left-12` `slide-in-from-left-16` `slide-in-from-left-full` `slide-in-from-right` `slide-in-from-right-1` `slide-in-from-right-2` `slide-in-from-right-4` `slide-in-from-right-8` `slide-in-from-right-12` `slide-in-from-right-16` `slide-in-from-right-full` `slide-in-from-top` `slide-in-from-top-1` `slide-in-from-top-2` `slide-in-from-top-4` `slide-in-from-top-8` `slide-in-from-top-12` `slide-in-from-top-16` `slide-in-from-top-full` `slide-out-to-bottom` `slide-out-to-bottom-1` `slide-out-to-bottom-2` `slide-out-to-bottom-4` `slide-out-to-bottom-8` `slide-out-to-bottom-12` `slide-out-to-bottom-16` `slide-out-to-bottom-full` `slide-out-to-left` `slide-out-to-left-1` `slide-out-to-left-2` `slide-out-to-left-4` `slide-out-to-left-8` `slide-out-to-left-12` `slide-out-to-left-16` `slide-out-to-left-full` `slide-out-to-right` `slide-out-to-right-1` `slide-out-to-right-2` `slide-out-to-right-4` `slide-out-to-right-8` `slide-out-to-right-12` `slide-out-to-right-16` `slide-out-to-right-full` `slide-out-to-top` `slide-out-to-top-1` `slide-out-to-top-2` `slide-out-to-top-4` `slide-out-to-top-8` `slide-out-to-top-12` `slide-out-to-top-16` `slide-out-to-top-full`
- **perspective**: `perspective-distant` `perspective-dramatic` `perspective-midrange` `perspective-near` `perspective-none` `perspective-normal`
- **3D**: `-rotate-x-0` `-rotate-x-12` `-rotate-x-45` `-rotate-x-90` `-rotate-x-180` `-rotate-y-0` `-rotate-y-12` `-rotate-y-45` `-rotate-y-90` `-rotate-y-180` `backface-hidden` `backface-visible` `rotate-x-0` `rotate-x-12` `rotate-x-45` `rotate-x-90` `rotate-x-180` `rotate-y-0` `rotate-y-12` `rotate-y-45` `rotate-y-90` `rotate-y-180` `transform-3d`
- **coloured shadow / drop-shadow**: `drop-shadow-amber-400` `drop-shadow-amber-500` `drop-shadow-emerald-400` `drop-shadow-emerald-500` `drop-shadow-red-400` `drop-shadow-red-500` `drop-shadow-rose-400` `drop-shadow-rose-500` `drop-shadow-sky-400` `drop-shadow-sky-500` `drop-shadow-violet-400` `drop-shadow-violet-500` `drop-shadow-yellow-400` `drop-shadow-yellow-500` `shadow-amber-400` `shadow-amber-500` `shadow-emerald-400` `shadow-emerald-500` `shadow-red-400` `shadow-red-500` `shadow-rose-400` `shadow-rose-500` `shadow-sky-400` `shadow-sky-500` `shadow-violet-400` `shadow-violet-500` `shadow-yellow-400` `shadow-yellow-500`
- **motion-safe:**: `-spin-in` `-spin-in-45` `-spin-in-90` `-spin-in-180` `-spin-out` `-spin-out-45` `-spin-out-90` `-spin-out-180` `animate-[shine_2.8s_linear_infinite]` `animate-[shine_3.2s_linear_infinite]` `animate-[tip-button-glow_3.6s_ease-in-out_infinite]` `animate-bounce` `animate-float` `animate-in` `animate-none` `animate-out` `animate-ping` `animate-pulse` `animate-spin` `animate-spin-slow` `animate-wiggle` `blur-in` `blur-in-md` `blur-in-sm` `blur-out` `blur-out-md` `blur-out-sm` `duration-300` `fade-in` `fade-in-0` `fade-in-25` `fade-in-50` `fade-in-75` `fade-out` `fade-out-0` `fade-out-25` `fade-out-50` `fade-out-75` `group-hover/frame:[filter:saturate(1.35)_brightness(1.15)]` `group-hover/frame:[transform:rotateX(8deg)_scale(1.02)]` `group-hover/frame:brightness-125` `group-hover/frame:opacity-100` `group-hover/frame:scale-[1.02]` `group-hover/frame:scale-[1.03]` `group-hover/frame:shadow-[0_0_28px_rgba(226,232,240,0.5),0_6px_24px_rgba(0,0,0,0.4)]` `group-hover/frame:shadow-[0_0_34px_rgba(245,196,83,0.55),0_6px_24px_rgba(0,0,0,0.4)]` `group-hover/frame:shadow-[0_0_38px_rgba(217,70,239,0.55),0_6px_24px_rgba(0,0,0,0.4)]` `slide-in-from-bottom` `slide-in-from-bottom-1` `slide-in-from-bottom-2` `slide-in-from-bottom-4` `slide-in-from-bottom-8` `slide-in-from-bottom-12` `slide-in-from-bottom-16` `slide-in-from-bottom-full` `slide-in-from-left` `slide-in-from-left-1` `slide-in-from-left-2` `slide-in-from-left-4` `slide-in-from-left-8` `slide-in-from-left-12` `slide-in-from-left-16` `slide-in-from-left-full` `slide-in-from-right` `slide-in-from-right-1` `slide-in-from-right-2` `slide-in-from-right-4` `slide-in-from-right-8` `slide-in-from-right-12` `slide-in-from-right-16` `slide-in-from-right-full` `slide-in-from-top` `slide-in-from-top-1` `slide-in-from-top-2` `slide-in-from-top-4` `slide-in-from-top-8` `slide-in-from-top-12` `slide-in-from-top-16` `slide-in-from-top-full` `slide-out-to-bottom` `slide-out-to-bottom-1` `slide-out-to-bottom-2` `slide-out-to-bottom-4` `slide-out-to-bottom-8` `slide-out-to-bottom-12` `slide-out-to-bottom-16` `slide-out-to-bottom-full` `slide-out-to-left` `slide-out-to-left-1` `slide-out-to-left-2` `slide-out-to-left-4` `slide-out-to-left-8` `slide-out-to-left-12` `slide-out-to-left-16` `slide-out-to-left-full` `slide-out-to-right` `slide-out-to-right-1` `slide-out-to-right-2` `slide-out-to-right-4` `slide-out-to-right-8` `slide-out-to-right-12` `slide-out-to-right-16` `slide-out-to-right-full` `slide-out-to-top` `slide-out-to-top-1` `slide-out-to-top-2` `slide-out-to-top-4` `slide-out-to-top-8` `slide-out-to-top-12` `slide-out-to-top-16` `slide-out-to-top-full` `spin-in` `spin-in-45` `spin-in-90` `spin-in-180` `spin-out` `spin-out-45` `spin-out-90` `spin-out-180` `zoom-in` `zoom-in-0` `zoom-in-50` `zoom-in-75` `zoom-in-90` `zoom-in-95` `zoom-in-105` `zoom-in-110` `zoom-in-125` `zoom-in-150` `zoom-out` `zoom-out-0` `zoom-out-50` `zoom-out-75` `zoom-out-90` `zoom-out-95` `zoom-out-105` `zoom-out-110` `zoom-out-125` `zoom-out-150`
- **motion-reduce:**: `animate-none` `transition-none`

## Base utilities (no variant)

- **absolute**: `(bare)`
- **animate**: `[shine_1.6s_linear_infinite]` `draft-sheet-block-in` `draft-sheet-shimmer` `in` `ping` `prelude-float` `pulse` `save-flash` `shake` `spin`
- **antialiased**: `(bare)`
- **aspect**: `[1/1.05]` `[1/1.1]` `[2/1]` `[3/1]` `[3/2]` `[3/4]` `[4/3]` `[4/5]` `[5/3]` `[5/4]` `[9/10]` `[9/16]` `[9/32]` `[14/5]` `[16/10]` `[16/9]` `[32/9]` `[1500/400]` `[N]` `square` `video`
- **auto-rows**: `[120px]` `[180px]` `[200px]` `fr` `max` `min`
- **backdrop-blur**: `(bare)` `[1px]` `[2px]` `2xl` `card` `lg` `md` `none` `sm` `xl`
- **basis**: `56` `full`
- **bg**: `[#05070a]` `[#07080b]` `[#091018]/95` `[#0a0f14]` `[#0b0b0f]` `[#0b0d12]` `[#0d0d10]` `[#0d0f13]/55` `[#0d0f13]/60` `[#0d0f13]/95` `[#0d8a6f]` `[#0f1117]` `[#10100f]` `[#111312]` `[#14161c]` `[#151614]` `[#151614]/98` `[#171715]` `[#171918]` `[#191919]/95` `[#1a0b1f]` `[#1a1d24]/95` `[#1b1d23]/92` `[#1c1c1c]` `[#1d1e21]/95` `[#1d242d]` `[#1f222a]` `[#1f222a]/50` `[#202020]/95` `[#202732]` `[#262932]` `[#292a2e]` `[#2b2b2d]/95` `[#2d2d2d]` `[#323236]` `[#5865F2]/10` `[#5865F2]/15` `[#cc785c]` `[#d5c58e]` `[#d5c58e]/15` `[#eee3db]` `[#eee3db]/[0.06]` `[#eee3db]/[0.08]` `[#eee3db]/10` `[#eee3db]/12` `[#eee3db]/15` `[#eee3db]/50` `[#eee3db]/90` `[length:12px_12px]` `[length:200%_100%]` `[length:250%_100%,auto]` `[linear-gradient(110deg,transparent_40%,rgba(238,227,219,0.18)_50%,transparent_60%)]` `[linear-gradient(180deg,transparent_40%,rgba(0,0,0,0.75)_100%)]` `[linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.9)_45%,rgba(0,0,0,0.96)_100%)]` `[radial-gradient(120%_90%_at_50%_0%,rgba(238,227,219,0.08),transparent_60%)]` `[radial-gradient(120%_90%_at_78%_8%,rgba(126,108,214,0.28),transparent_55%),radial-gradient(100%_80%_at_12%_92%,rgba(34,108,102,0.32),transparent_58%),linear-gradient(180deg,#171b26_0%,#10131b_60%,#0b0d12_100%)]` `[radial-gradient(70%_90%_at_30%_80%,rgba(180,120,60,0.45),transparent_70%),linear-gradient(180deg,#1b2232,#0c1018)]` `[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.14),transparent_55%)]` `[radial-gradient(circle_at_30%_20%,rgba(238,227,219,0.12),transparent_60%)]` `[radial-gradient(circle_at_30%_20%,rgba(238,227,219,0.14),transparent_58%)]` `[radial-gradient(circle_at_30%_20%,rgba(238,227,219,0.16),transparent_58%)]` `[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.04),transparent_60%)]` `[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),transparent_55%)]` `[radial-gradient(circle_at_45%_30%,rgba(255,255,255,0.12),transparent_46%),linear-gradient(150deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]` `[radial-gradient(circle_at_45%_30%,rgba(255,255,255,0.16),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]` `[radial-gradient(circle_at_50%_38%,rgba(139,92,246,0.14),transparent_62%)]` `[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.3),transparent_60%)]` `[radial-gradient(circle_at_70%_85%,rgba(0,0,0,0.35),transparent_65%)]` `[radial-gradient(circle_at_72%_82%,rgba(0,0,0,0.32),transparent_60%)]` `[radial-gradient(circle_at_72%_82%,rgba(0,0,0,0.35),transparent_60%)]` `[radial-gradient(circle_at_75%_85%,rgba(0,0,0,0.3),transparent_60%)]` `[radial-gradient(circle,rgba(255,255,255,0.075)_1px,transparent_1px)]` `[rgba(13,15,19,0.6)]` `[rgba(14,16,19,0.75)]` `[rgba(20,22,27,0.92)]` `accent` `accent-foreground` `accent-foreground/20` `accent/[0.04]` `accent/[0.05]` `accent/[0.055]` `accent/[0.06]` `accent/[0.07]` `accent/[0.08]` `accent/[0.09]` `accent/[0.12]` `accent/10` `accent/15` `accent/20` `accent/25` `accent/35` `accent/40` `accent/5` `accent/50` `accent/60` `accent/85` `amber-100/[0.06]` `amber-200` `amber-300` `amber-300/[0.04]` `amber-300/[0.06]` `amber-300/10` `amber-300/15` `amber-400` `amber-400/[0.03]` `amber-400/[0.035]` `amber-400/[0.04]` `amber-400/[0.06]` `amber-400/[0.08]` `amber-400/10` `amber-400/12` `amber-400/15` `amber-400/25` `amber-400/5` `amber-400/60` `amber-400/70` `amber-400/80` `amber-500` `amber-500/[0.05]` `amber-500/[0.06]` `amber-500/[0.07]` `amber-500/[0.08]` `amber-500/10` `amber-500/15` `amber-500/20` `amber-500/25` `amber-500/5` `amber-500/70` `auto` `background` `background/20` `background/25` `background/30` `background/35` `background/40` `background/45` `background/50` `background/55` `background/60` `background/70` `background/80` `background/85` `background/90` `background/95` `black` `black/0` `black/10` `black/15` `black/20` `black/25` `black/30` `black/35` `black/40` `black/45` `black/50` `black/55` `black/60` `black/65` `black/70` `black/75` `black/80` `black/85` `black/90` `black/95` `blend-color` `blue-400` `blue-400/[0.04]` `blue-400/[0.05]` `blue-400/[0.08]` `blue-400/[0.12]` `blue-400/10` `blue-400/15` `blue-500` `blue-500/[0.18]` `blue-500/10` `blue-500/15` `blue-500/20` `border` `border-faded` `border/50` `border/60` `bottom` `bottom-left` `bottom-right` `card` `card/30` `card/35` `card/40` `card/50` `card/80` `card/95` `center` `clip-padding` `clip-text` `contain` `cover` `current` `cyan-400` `cyan-400/[0.04]` `cyan-400/10` `cyan-500/10` `cyan-500/15` `cyan-500/5` `destructive` `destructive/[0.06]` `destructive/[0.08]` `destructive/10` `destructive/15` `destructive/20` `destructive/5` `emerald-300` `emerald-300/10` `emerald-300/15` `emerald-300/40` `emerald-400` `emerald-400/[0.04]` `emerald-400/[0.045]` `emerald-400/[0.05]` `emerald-400/[0.055]` `emerald-400/[0.06]` `emerald-400/[0.07]` `emerald-400/10` `emerald-400/12` `emerald-400/15` `emerald-400/40` `emerald-400/60` `emerald-400/80` `emerald-500` `emerald-500/[0.04]` `emerald-500/[0.07]` `emerald-500/10` `emerald-500/15` `emerald-500/20` `emerald-500/5` `emerald-500/70` `foreground` `foreground/[0.02]` `foreground/[0.025]` `foreground/[0.03]` `foreground/[0.035]` `foreground/[0.04]` `foreground/[0.05]` `foreground/[0.06]` `foreground/[0.07]` `foreground/[0.08]` `foreground/[0.1]` `foreground/[0.12]` `foreground/[0.14]` `foreground/10` `foreground/15` `foreground/20` `foreground/25` `foreground/30` `foreground/45` `foreground/5` `foreground/60` `foreground/65` `foreground/70` `foreground/80` `foreground/90` `form-section-background` `form-section-background/30` `form-section-background/40` `form-section-background/50` `form-section-background/60` `fuchsia-400` `gray-400` `gray-900/90` `green` `green-500` `green-500/10` `green-500/15` `green-500/20` `green/[0.05]` `green/[0.06]` `green/[0.07]` `green/[0.08]` `green/15` `indigo-400` `input/20` `input/30` `input/40` `left` `muted` `muted-foreground` `muted-foreground/10` `muted-foreground/30` `muted-foreground/50` `muted/20` `muted/30` `muted/35` `muted/40` `muted/50` `muted/60` `muted/70` `neutral-800` `neutral-900` `orange-300/10` `orange-500` `pink-500/15` `pink-500/20` `popover` `primary` `primary-foreground/15` `primary-foreground/20` `primary/[0.06]` `primary/[0.07]` `primary/[0.08]` `primary/[0.10]` `primary/[0.12]` `primary/10` `primary/15` `primary/20` `primary/5` `primary/50` `primary/90` `purple-400` `purple-500/15` `purple-500/20` `purple-500/70` `red-300` `red-300/10` `red-400` `red-400/[0.045]` `red-400/[0.06]` `red-400/10` `red-400/12` `red-400/55` `red-500` `red-500/[0.06]` `red-500/[0.07]` `red-500/10` `red-500/15` `red-500/20` `red-500/5` `red-600` `red-950/20` `red-950/90` `right` `rose-400` `rose-400/15` `rose-500` `rose-500/10` `rose-500/15` `rose-500/20` `rose-500/70` `secondary` `secondary/40` `sidebar` `sidebar-border` `sky-300` `sky-300/10` `sky-400` `sky-400/30` `sky-500/[0.05]` `sky-500/10` `sky-500/15` `sky-500/20` `sky-500/70` `slate-500` `slate-700` `surface` `teal-400` `teal-500/15` `teal-500/20` `teal-500/70` `top` `top-left` `top-right` `transparent` `violet-400` `violet-400/[0.08]` `violet-400/10` `violet-500` `violet-500/10` `violet-500/15` `white` `white-translucent` `white/[0.01]` `white/[0.012]` `white/[0.014]` `white/[0.015]` `white/[0.018]` `white/[0.02]` `white/[0.025]` `white/[0.03]` `white/[0.035]` `white/[0.04]` `white/[0.05]` `white/[0.055]` `white/[0.06]` `white/[0.07]` `white/[0.08]` `white/[0.09]` `white/[0.1]` `white/[0.10]` `white/[0.12]` `white/[0.14]` `white/10` `white/12` `white/15` `white/20` `white/25` `white/30` `white/35` `white/4` `white/40` `white/45` `white/5` `white/50` `white/6` `white/60` `white/70` `white/8` `white/80` `white/90` `white/95` `yellow-300` `yellow-400/10` `yellow-400/15` `yellow-500` `zinc-100` `zinc-300` `zinc-700/90` `zinc-800` `zinc-800/90` `zinc-800/95` `zinc-900` `zinc-900/60` `zinc-900/85` `zinc-900/95` `zinc-950` `zinc-950/85`
- **bg-gradient**: `to-b` `to-br` `to-l` `to-r` `to-t`
- **bg-linear**: `to-b` `to-t`
- **block**: `(bare)`
- **blur**: `(bare)` `2xl` `[5px]` `[9px]` `[60px]` `[80px]` `lg`
- **border**: `(bare)` `[#5865F2]/40` `[#eee3db]` `[#eee3db]/25` `[#eee3db]/60` `0` `[1.5px]` `2` `[5px]` `accent` `accent/25` `accent/30` `accent/35` `accent/40` `accent/45` `accent/50` `accent/55` `accent/60` `accent/70` `amber-200/20` `amber-200/25` `amber-300/15` `amber-300/20` `amber-300/25` `amber-300/30` `amber-300/40` `amber-300/50` `amber-300/60` `amber-300/70` `amber-400/15` `amber-400/20` `amber-400/25` `amber-400/30` `amber-400/50` `amber-400/70` `amber-500/20` `amber-500/25` `amber-500/30` `amber-950/40` `background` `background/20` `blue-400/20` `blue-400/50` `blue-400/70` `border` `border-faded` `border-faded/50` `border-faded/70` `border-faded/80` `border/30` `border/40` `border/50` `border/60` `border/70` `border/80` `collapse` `current` `cyan-400/15` `cyan-400/40` `cyan-500/25` `cyan-500/30` `dashed` `destructive` `destructive/20` `destructive/25` `destructive/30` `destructive/40` `destructive/55` `emerald-400` `emerald-400/20` `emerald-400/25` `emerald-400/30` `emerald-400/40` `emerald-500/20` `emerald-500/30` `foreground` `foreground/[0.08]` `foreground/10` `foreground/15` `foreground/20` `foreground/60` `green/15` `green/25` `green/40` `green/50` `input` `muted-foreground/25` `muted-foreground/40` `muted-foreground/50` `none` `orange-300/20` `orange-500/30` `primary` `primary-foreground/25` `primary/10` `primary/15` `primary/20` `primary/25` `primary/30` `primary/40` `primary/45` `primary/50` `primary/60` `red-400/20` `red-400/25` `red-400/30` `red-400/35` `red-400/40` `red-400/45` `red-400/50` `red-500/20` `red-500/30` `red-500/60` `rose-400/30` `rose-500/30` `sidebar-border` `sky-300/20` `sky-300/25` `sky-400` `sky-400/20` `sky-400/30` `sky-400/70` `sky-500/30` `slate-500/40` `solid` `transparent` `violet-400/25` `violet-400/30` `violet-400/50` `white` `white/[0.04]` `white/[0.05]` `white/[0.06]` `white/[0.07]` `white/[0.08]` `white/[0.09]` `white/[0.1]` `white/[0.10]` `white/[0.12]` `white/[0.14]` `white/[0.18]` `white/[0.22]` `white/10` `white/12` `white/15` `white/20` `white/25` `white/30` `white/35` `white/40` `white/45` `white/5` `white/50` `white/6` `white/60` `white/8` `yellow-300/30` `yellow-500/30`
- **border-b**: `(bare)` `0` `[1px]` `2`
- **border-l**: `(bare)` `0` `2` `4` `amber-500/50` `emerald-500/50` `red-500/50` `white/40` `zinc-400/50`
- **border-r**: `(bare)` `0`
- **border-t**: `(bare)` `2` `[6px]` `accent/30` `accent/70` `black/80` `transparent` `white/40`
- **border-x**: `[6px]` `transparent`
- **border-y**: `(bare)`
- **bottom**: `-12` `-[3px]` `-2.5` `-2` `-1.5` `-1` `-0.5` `(bare)` `[calc(100%-0.625rem)]` `[calc(5rem+env(safe-area-inset-bottom))]` `[var(--vn-standee-bottom-m)]` `0` `1` `1.5` `2` `2.5` `3` `4` `[4.5rem]` `5` `7` `8` `16` `full`
- **break**: `all` `words`
- **brightness**: `[0.55]`
- **capitalize**: `(bare)`
- **col-span**: `2` `3` `4` `5` `7` `8` `full`
- **col-start**: `1` `2`
- **collapse**: `(bare)`
- **container**: `(bare)`
- **content**: `start`
- **contents**: `(bare)`
- **cursor**: `col-resize` `crosshair` `default` `grab` `grabbing` `help` `move` `not-allowed` `pointer` `row-resize` `text` `wait` `zoom-in`
- **decoration**: `dotted` `emerald-300/60` `foreground/25` `muted-foreground/30` `muted-foreground/50` `red-300/50` `white/20` `white/25` `white/30`
- **divide-y**: `(bare)`
- **drop-shadow**: `(bare)` `[0_0_14px_rgba(255,255,255,0.3)]` `[0_0_20px_rgba(255,255,255,0.3)]` `[0_0_2px_rgba(0,0,0,0.8)]` `[0_18px_40px_rgba(0,0,0,0.6)]` `[0_18px_60px_rgba(0,0,0,0.6)]` `[0_18px_60px_rgba(0,0,0,0.65)]` `[0_1px_6px_rgba(0,0,0,0.6)]` `[0_20px_55px_rgba(0,0,0,0.65)]` `[0_2px_10px_rgba(0,0,0,0.9)]` `[0_2px_12px_rgba(0,0,0,0.9)]` `[0_2px_14px_rgba(0,0,0,0.9)]` `[0_2px_3px_rgba(0,0,0,0.45)]` `[0_2px_4px_rgba(0,0,0,0.5)]` `[0_2px_8px_rgba(0,0,0,0.45)]` `[0_2px_8px_rgba(0,0,0,0.5)]` `[0_2px_8px_rgba(0,0,0,0.9)]` `[0_8px_18px_rgba(0,0,0,0.18)]` `[0_8px_24px_rgba(0,0,0,0.55)]` `lg` `md` `sm`
- **duration**: `100` `150` `200` `300` `500` `700` `[2500ms]`
- **ease**: `in-out` `linear` `out`
- **fill**: `amber-300` `amber-400` `current` `foreground` `popover` `white` `white/70` `zinc-800` `zinc-900/85`
- **fixed**: `(bare)`
- **flex**: `(bare)` `1` `col` `col-reverse` `none` `nowrap` `row` `row-reverse` `wrap`
- **font**: `[Outfit]` `bold` `bungee` `display` `medium` `mono` `normal` `sans` `semibold` `serif`
- **from**: `[#131a1f]` `[#1a2030]` `[#2b323d]` `[#33415a]` `[#4285f4]` `[#eee3db]/20` `accent/10` `amber-300` `amber-400/80` `amber-500` `amber-500/20` `amber-700` `background` `background/50` `background/55` `background/95` `black/35` `black/40` `black/45` `black/50` `black/55` `black/70` `black/75` `black/80` `black/85` `black/90` `blue-500/20` `cyan-500/20` `emerald-400/12` `gray-500/20` `muted` `muted/50` `neutral-700` `primary/20` `primary/25` `primary/30` `purple-500/20` `sky-400/20` `slate-200` `teal-500/20` `transparent` `violet-400` `white/[0.05]` `white/[0.08]`
- **gap**: `0` `0.5` `1` `1.5` `[2px]` `2` `2.5` `[3px]` `3` `3.5` `4` `5` `6` `7` `9` `10` `[18px]` `[22px]` `[30px]` `px`
- **gap-x**: `1.5` `2` `2.5` `3` `4` `5` `6`
- **gap-y**: `0.5` `1` `1.5` `2` `3` `5`
- **grayscale**: `(bare)` `[0.7]`
- **grid**: `(bare)`
- **grid-cols**: `1` `[1.6rem_minmax(0,1fr)]` `[2fr_5fr]` `[minmax(4.5rem,7rem)_minmax(0,1fr)]` `2` `[2.25rem_1rem_1fr]` `[2.25rem_minmax(0,1fr)]` `3` `[3.25rem_minmax(0,1fr)_auto]` `[auto_minmax(0,1fr)_auto]` `[repeat(auto-fill,minmax(min(100%,340px),1fr))]` `4` `[4.75rem_minmax(0,1fr)_4.75rem]` `[minmax(0,1fr)_auto]` `5` `6` `[7.5rem_minmax(0,1fr)]` `[8rem_minmax(0,1fr)]` `[auto_1fr]` `[minmax(0,1.4fr)_0.9fr_0.9fr_1fr_1fr]` `[repeat(auto-fill,minmax(min(100%,300px),1fr))]` `12` `[32px_minmax(260px,1fr)_150px_180px_180px_84px]` `[44px_1fr]` `[96px_minmax(0,1fr)]` `[auto_auto_auto]` `[minmax(260px,1fr)_120px_170px_180px]`
- **grid-rows**: `[1fr]` `[auto_1fr]` `[auto_minmax(0,_1fr)_auto]` `[auto_minmax(0,1fr)_auto]` `[auto_minmax(0,1fr)]`
- **group**: `(bare)`
- **grow**: `(bare)` `0`
- **h**: `[` `0` `0.5` `1` `1/2` `1.5` `[2px]` `2` `2.5` `3` `[3.25rem]` `3.5` `[4px]` `4` `[5px]` `5` `6` `7` `8` `[9%]` `9` `10` `11` `12` `13` `14` `16` `[18px]` `20` `[22px]` `[22rem]` `24` `[26.5rem]` `28` `32` `[34px]` `[34rem]` `36` `[38%]` `[38px]` `[40vh]` `40` `[44%]` `44` `[45%]` `[45vh]` `48` `[52px]` `[52vh]` `[54%]` `[54px]` `[55%]` `56` `[62%]` `64` `[66px]` `[68%]` `[70svh]` `[72px]` `72` `[80vh]` `[82%]` `[85vh]` `[88px]` `[90vh]` `[100dvh]` `[104px]` `[150px]` `[196px]` `[360px]` `[420px]` `[460px]` `[512px]` `[520px]` `[600px]` `[640px]` `[710px]` `[calc(--spacing(4.75))]` `[calc(100%-1px)]` `[calc(100dvh-85px)]` `[calc(100svh-13rem)]` `[calc(100vh-13rem)]` `[min(28rem,var(--available-height))]` `[min(360px,calc(100vh-8rem))]` `[min(500px,calc(100%-80px))]` `[min(560px,calc(100vh-8rem))]` `[min(760px,calc(100dvh-2rem))]` `[min(84svh,44rem)]` `[min(88dvh,calc(100dvh-2rem))]` `[min(88svh,46rem)]` `[min(88svh,48rem)]` `auto` `dvh` `full` `px` `screen` `svh`
- **hidden**: `(bare)`
- **inline**: `(bare)` `block` `flex`
- **inset**: `[-18%]` `[-10%]` `[-6%]` `-3` `-2` `0` `4` `8`
- **inset-x**: `0` `1` `2` `3`
- **inset-y**: `-2.5` `-1.5` `0` `1`
- **invisible**: `(bare)`
- **isolate**: `(bare)`
- **italic**: `(bare)`
- **items**: `baseline` `center` `end` `start` `stretch`
- **justify-items**: `center`
- **justify-self**: `center` `end` `start`
- **leading**: `[0.95]` `[1.05]` `[1.08]` `[1.1]` `[1.15]` `[1.25]` `[1.35]` `[1.45]` `[1.55]` `[1.6]` `[1.65]` `[1.8]` `[1.85]` `4` `5` `6` `7` `8` `none` `normal` `relaxed` `snug` `tight`
- **left**: `-12` `-10` `-[3px]` `-2` `-1.5` `-1` `(bare)` `0` `0.5` `1` `1/2` `[1.3rem]` `[1.375rem]` `1.5` `[1.6875rem]` `[1.9375rem]` `[calc(var(--flow-safe-left,env(safe-area-inset-left,0px))_+_0.75rem)]` `[var(--vn-img-x-m)]` `[var(--vn-standee-left-m)]` `2` `2.5` `3` `4` `9` `[18px]` `20` `full`
- **line**: `through`
- **line-clamp**: `1` `2` `3` `4`
- **list**: `decimal` `disc` `none`
- **lowercase**: `(bare)`
- **m**: `-1` `0` `auto`
- **max-h**: `(--available-height)` `[4.5rem]` `[6.5rem]` `[20vh]` `20` `[26rem]` `28` `[32rem]` `32` `[38vh]` `[40vh]` `40` `44` `[45vh]` `[48vh]` `48` `[50vh]` `[55vh]` `[56vh]` `56` `[60svh]` `[60vh]` `[64svh]` `64` `[65vh]` `[68vh]` `[70%]` `[70vh]` `72` `[80vh]` `80` `[85dvh]` `[85vh]` `[86vh]` `[88svh]` `[88vh]` `[90svh]` `[90vh]` `96` `[120px]` `[200px]` `[380px]` `[390px]` `[400px]` `[420px]` `[440px]` `[500px]` `[520px]` `[680px]` `[720px]` `[860px]` `[900px]` `[calc(100%-2rem)]` `[calc(100dvh-1.5rem)]` `[calc(100dvh-1rem)]` `[calc(100dvh-2rem)]` `[calc(100vh-2rem)]` `[calc(100vh-5rem)]` `[calc(88vh-5.5rem)]` `[calc(88vh-92px)]` `[inherit]` `[min(17rem,36svh)]` `[min(23rem,calc(100vh-8.5rem))]` `[min(24rem,60vh)]` `[min(26rem,60vh)]` `[min(28rem,var(--available-height))]` `[min(42rem,80vh)]` `[min(480px,50vh)]` `[min(60dvh,26rem)]` `[min(60vh,26rem)]` `[min(760px,calc(100dvh-2rem))]` `[min(760px,calc(100vh-48px))]` `[min(800px,calc(100dvh-2rem))]` `[min(85vh,720px)]` `[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))]` `full` `none` `screen`
- **max-w**: `(--anchor-width)` `(--available-width)` `(--skeleton-width)` `0` `2xl` `3xl` `4xl` `5xl` `[6rem]` `6xl` `7xl` `[8rem]` `[9rem]` `[10rem]` `[11rem]` `[12rem]` `[14rem]` `[15rem]` `[16rem]` `16` `[22rem]` `[27rem]` `[28ch]` `28` `32` `[36vw]` `36` `40` `44` `48` `52` `56` `60` `64` `[70%]` `72` `[80vw]` `[82%]` `[85vw]` `[90%]` `[96%]` `[96rem]` `[110px]` `[160px]` `[172px]` `[180px]` `[200px]` `[220px]` `[240px]` `[280px]` `[340px]` `[360px]` `[390px]` `[400px]` `[560px]` `[600px]` `[640px]` `[700px]` `[720px]` `[760px]` `[800px]` `[820px]` `[900px]` `[940px]` `[1100px]` `[1280px]` `[1340px]` `[1800px]` `[calc(100%-1.5rem)]` `[calc(100%-1rem)]` `[calc(100%-2rem)]` `[calc(100%-4.5rem)]` `[calc(100%-5rem)]` `[calc(100%-8rem)]` `[calc(100vw-1.5rem)]` `[calc(100vw-1rem)]` `[calc(100vw-2rem)]` `[min(18rem,calc(100vw-7rem))]` `[min(320px,calc(100%-1.5rem))]` `[min(32rem,80%)]` `[min(44rem,92vw)]` `[min(52rem,calc(100vw-34rem))]` `[min(calc(100vw-2rem),24rem)]` `[min(calc(100vw-2rem),26rem)]` `[min(calc(100vw-2rem),28rem)]` `full` `lg` `md` `none` `prose` `sm` `xl` `xs`
- **mb**: `-px` `0` `0.5` `1` `1.5` `2` `2.5` `3` `3.5` `4` `5` `6` `7` `8` `10`
- **min-h**: `0` `1.5` `[2lh]` `[2rem]` `[2.5rem]` `[3.5rem]` `[4.5rem]` `[4.75rem]` `[5.75rem]` `7` `[8rem]` `8` `9` `10` `11` `[12rem]` `12` `13` `14` `16` `17` `[20rem]` `20` `[22rem]` `[24rem]` `24` `[28px]` `28` `[30rem]` `32` `36` `[40vh]` `40` `44` `[45vh]` `[50vh]` `[52px]` `[52vh]` `[56px]` `56` `[60px]` `[64px]` `64` `[66px]` `[72px]` `72` `[80px]` `80` `[88px]` `[96px]` `[110px]` `[120px]` `[140px]` `[160px]` `[180px]` `[200px]` `[220px]` `[230px]` `[240px]` `[256px]` `[260px]` `[280px]` `[320px]` `[360px]` `[420px]` `[460px]` `[600px]` `[calc(100svh-3.5rem)]` `[calc(100vh-3.5rem)]` `[min(42vh,360px)]` `full` `screen` `svh`
- **min-w**: `(--anchor-width)` `0` `[1.5rem]` `[max(var(--anchor-width),16rem)]` `1.5` `4` `[4.5rem]` `5` `6` `[7rem]` `7` `8` `[10rem]` `[11rem]` `[calc(var(--anchor-width)+--spacing(7))]` `[max(var(--anchor-width),8rem)]` `[max(var(--anchor-width),9rem)]` `16` `20` `[24rem]` `24` `28` `32` `36` `40` `44` `48` `52` `56` `60` `64` `72` `80` `[100px]` `[200px]` `[220px]` `[240px]` `[720px]` `[860px]`
- **mix-blend**: `screen`
- **ml**: `-20` `-4` `-2` `-1.5` `-1` `0.5` `1` `1.5` `2` `3` `4` `5` `6` `13` `[22px]` `auto` `px`
- **mr**: `-2` `-1` `1` `1.5` `2` `auto`
- **mt**: `-20` `-10` `-7` `-6` `-4` `-2` `-1.5` `-1` `0.5` `1` `1.5` `2` `2.5` `[3px]` `3` `3.5` `4` `5` `6` `7` `8` `10` `12` `14` `auto` `px`
- **mx**: `-8` `-6` `-4` `-3` `-2` `-1.5` `-1` `0` `0.5` `1` `1.5` `2` `2.5` `3` `3.5` `4` `auto`
- **my**: `-2` `-1.5` `-0.5` `0` `0.5` `1` `1.5` `2` `3` `4` `5` `8`
- **no**: `underline`
- **normal**: `case`
- **object**: `bottom` `center` `contain` `cover` `fill` `top`
- **opacity**: `0` `15` `20` `25` `35` `40` `45` `50` `55` `60` `65` `70` `75` `80` `85` `90` `100`
- **order**: `1` `2` `first` `last`
- **origin**: `(--transform-origin)` `bottom` `center` `top-left`
- **outline**: `(bare)` `hidden` `none`
- **overflow**: `auto` `clip` `hidden` `visible`
- **overflow-x**: `auto` `clip` `hidden`
- **overflow-y**: `auto` `hidden`
- **p**: `0` `0.5` `1` `1.5` `2` `2.5` `[3px]` `3` `3.5` `4` `5` `6` `8` `10` `12` `[18px]` `px`
- **pb**: `[calc(env(safe-area-inset-bottom)+1rem)]` `[env(safe-area-inset-bottom)]` `[max(0.5rem,env(safe-area-inset-bottom))]` `[max(1.25rem,env(safe-area-inset-bottom))]` `[max(1.5rem,env(safe-area-inset-bottom))]` `[max(1rem,calc(env(safe-area-inset-bottom,0px)+0.5rem))]` `[max(1rem,env(safe-area-inset-bottom))]` `[max(2rem,env(safe-area-inset-bottom))]` `[max(env(safe-area-inset-bottom),0.75rem)]` `0.5` `1` `1.5` `2` `2.5` `3` `3.5` `4` `5` `6` `7` `8` `9` `10` `12` `14` `16` `[18px]` `20` `24` `28` `48` `safe-3`
- **pl**: `0.5` `1` `1.5` `2` `2.5` `3` `3.5` `[3.75rem]` `4` `5` `6` `7` `8` `9` `10` `11` `12` `16` `[26px]` `[34px]`
- **place-items**: `center`
- **pointer-events**: `auto` `none`
- **pr**: `0` `0.5` `1` `1.5` `2` `2.5` `3` `3.5` `4` `5` `7` `8` `[8.5rem]` `9` `12` `14` `16`
- **pt**: `[calc(env(safe-area-inset-top)+4rem)]` `[env(safe-area-inset-top)]` `[max(1.25rem,env(safe-area-inset-top))]` `[max(env(safe-area-inset-top),0.75rem)]` `0` `0.5` `1` `1.5` `2` `2.5` `[3px]` `3` `3.5` `4` `5` `6` `7` `8` `10` `11` `14` `[15vh]` `16` `20` `24`
- **px**: `0` `0.5` `1` `1.5` `2` `2.5` `3` `3.5` `4` `5` `6` `7` `8`
- **py**: `0` `0.5` `1` `1.5` `[2px]` `2` `2.5` `[3px]` `3` `3.5` `4` `5` `6` `7` `8` `10` `12` `14` `16` `20` `24` `px`
- **relative**: `(bare)`
- **right**: `-12` `-[3px]` `-1.5` `-1` `-0.5` `(bare)` `0` `0.5` `1` `1.5` `2` `2.5` `3` `4` `20` `full`
- **ring**: `(bare)` `[#1d1e21]` `[#eee3db]` `[#eee3db]/20` `[#eee3db]/25` `[#eee3db]/70` `0` `1` `2` `[3px]` `accent` `accent/20` `accent/25` `accent/30` `accent/35` `accent/40` `accent/50` `accent/60` `accent/70` `amber-200/30` `amber-200/50` `amber-300` `amber-300/20` `amber-300/30` `amber-400` `amber-400/10` `amber-400/15` `amber-400/20` `amber-400/25` `amber-400/35` `amber-400/40` `amber-400/80` `amber-500/20` `amber-500/25` `amber-500/30` `background` `black/40` `blue-400/15` `blue-400/25` `blue-400/40` `border` `border/60` `border/70` `destructive/15` `destructive/25` `destructive/30` `destructive/40` `emerald-300/15` `emerald-300/20` `emerald-300/25` `emerald-400/30` `emerald-400/70` `emerald-500` `emerald-500/30` `emerald-500/40` `emerald-500/50` `foreground/[0.05]` `foreground/[0.06]` `foreground/[0.07]` `foreground/[0.08]` `foreground/[0.09]` `foreground/[0.1]` `foreground/[0.10]` `foreground/[0.18]` `foreground/[0.2]` `foreground/10` `foreground/20` `foreground/25` `fuchsia-300/25` `green` `green/25` `green/30` `green/35` `green/45` `indigo-300/20` `inset` `lime-300/25` `offset-background` `primary` `primary/20` `primary/25` `primary/30` `primary/35` `purple-300/20` `red-400/60` `red-500/20` `red-500/25` `red-500/40` `rose-300/25` `sidebar-ring` `sky-300/25` `sky-500/20` `teal-300/25` `violet-300/25` `white/[0.05]` `white/[0.06]` `white/[0.07]` `white/[0.08]` `white/[0.10]` `white/[0.16]` `white/10` `white/15` `white/20` `white/25` `white/30` `white/40` `white/5` `yellow-300/30`
- **rotate**: `-90` `-6` `0` `6` `45` `90` `180`
- **rounded**: `(bare)` `[1px]` `[1.5rem]` `[1.75rem]` `[2px]` `2xl` `[3px]` `3xl` `[4px]` `[5px]` `[7px]` `[8px]` `[9px]` `[10px]` `[12px]` `[14px]` `[16px]` `[18px]` `[20px]` `[calc(var(--radius-sm)-2px)]` `[calc(var(--radius-sm)+2px)]` `[inherit]` `full` `inner` `lg` `md` `none` `outer` `sm` `xl` `xs`
- **rounded-b**: `(bare)` `3xl` `inner` `none`
- **rounded-br**: `md`
- **rounded-l**: `full` `lg` `md`
- **rounded-r**: `full` `lg` `md`
- **rounded-t**: `[calc(var(--radius-outer)-1px)]` `2xl` `3xl` `lg` `md` `sm`
- **row**: `0`
- **row-span**: `2` `4`
- **row-start**: `1`
- **saturate**: `125` `150`
- **scale**: `[0.98]` `[1.01]` `75` `90` `110` `125`
- **select**: `all` `none` `text`
- **self**: `center` `end` `start` `stretch`
- **shadow**: `(bare)` `[-24px_0_48px_rgba(0,0,0,0.45)]` `[0_0_0_1px_hsl(var(--sidebar-border))]` `[0_0_0_1px_rgba(0,0,0,0.4)]` `[0_0_0_1px_rgba(252,211,77,0.25)]` `[0_0_0_2px_rgba(0,0,0,0.65),0_0_12px_rgba(255,255,255,0.55)]` `[0_0_0_2px_rgba(213,197,142,0.12)]` `[0_0_0_4px_rgba(238,227,219,0.14)]` `[0_0_0_5px_#27272a,0_0_0_6px_rgba(255,255,255,0.14),0_24px_80px_rgba(0,0,0,0.5)]` `[0_0_10px_2px_rgba(255,255,255,0.35)]` `[0_0_10px_rgba(40,156,97,0.6)]` `[0_0_12px_rgba(255,255,255,0.1)]` `[0_0_12px_rgba(255,255,255,0.2)]` `[0_0_14px_rgba(226,232,240,0.22),0_6px_24px_rgba(0,0,0,0.4)]` `[0_0_16px_rgba(251,191,36,0.35)]` `[0_0_16px_rgba(251,191,36,0.45)]` `[0_0_18px_-10px_rgba(52,211,153,0.55)]` `[0_0_18px_rgba(0,0,0,0.35)]` `[0_0_18px_rgba(238,227,219,0.18)]` `[0_0_18px_rgba(245,196,83,0.3),0_6px_24px_rgba(0,0,0,0.4)]` `[0_0_20px_rgba(217,70,239,0.28),0_6px_24px_rgba(0,0,0,0.4)]` `[0_0_24px_rgba(255,255,255,0.15)]` `[0_0_28px_rgba(40,156,97,0.45)]` `[0_0_30px_rgba(238,227,219,0.18)]` `[0_0_32px_rgba(251,191,36,0.12)]` `[0_0_32px_rgba(251,191,36,0.16)]` `[0_0_40px_rgba(0,0,0,0.15)]` `[0_0_40px_rgba(251,191,36,0.18)]` `[0_0_54px_rgba(0,0,0,0.34)]` `[0_0_6px_2px_rgba(255,255,255,0.65)]` `[0_0_6px_rgba(226,232,240,0.3)]` `[0_0_6px_rgba(245,196,83,0.35)]` `[0_0_6px]` `[0_0_7px_rgba(217,70,239,0.35)]` `[0_10px_30px_-12px_rgba(0,0,0,0.6)]` `[0_10px_40px_rgba(0,0,0,0.45)]` `[0_12px_32px_rgba(0,0,0,0.35)]` `[0_12px_40px_rgba(255,255,255,0.18)]` `[0_18px_50px_rgba(0,0,0,0.45)]` `[0_18px_50px_rgba(0,0,0,0.5)]` `[0_18px_55px_rgba(0,0,0,0.38)]` `[0_1px_4px_rgba(0,0,0,0.5)]` `[0_24px_80px_rgba(0,0,0,0.5)]` `[0_24px_80px_rgba(0,0,0,0.6)]` `[0_2px_6px_rgba(0,0,0,0.35)]` `[0_30px_80px_rgba(0,0,0,.6)]` `[0_30px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.04)]` `[0_4px_16px_rgba(238,227,219,0.18)]` `[0_4px_16px_rgba(255,255,255,0.12)]` `[0_6px_20px_-6px_rgba(0,0,0,0.55)]` `[0_6px_24px_rgba(0,0,0,0.35)]` `[0_8px_24px_rgba(0,0,0,0.22)]` `[0_8px_24px_rgba(0,0,0,0.24)]` `[0_8px_24px_rgba(0,0,0,0.45)]` `[0_8px_32px_rgba(0,0,0,0.12)]` `[0_8px_32px_rgba(0,0,0,0.22)]` `[0_8px_32px_rgba(0,0,0,0.25)]` `[0_8px_32px_rgba(0,0,0,0.35)]` `[0_8px_32px_rgba(0,0,0,0.4)]` `[0_8px_40px_rgba(0,0,0,0.35)]` `[0_8px_40px_rgba(0,0,0,0.5)]` `[inset_0_0_0_1px_rgba(252,211,77,0.15)]` `[inset_0_0_0_1px_rgba(255,255,255,0.08)]` `[inset_0_0_10px_rgba(217,70,239,0.45)]` `[inset_0_1px_2px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(15,23,42,0.5)]` `[inset_0_1px_2px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(15,23,42,0.35)]` `[inset_0_2px_3px_rgba(255,255,255,0.6),inset_0_-3px_5px_rgba(80,50,0,0.65)]` `2xl` `black/15` `black/20` `black/25` `black/30` `black/35` `black/40` `black/45` `black/50` `destructive/20` `glow` `inner` `lg` `md` `none` `primary/10` `primary/60` `sm` `xl`
- **shrink**: `(bare)` `0`
- **size**: `0` `1` `[1.1em]` `1.5` `2` `2.5` `3` `3.5` `4` `4.5` `5` `6` `6.5` `7` `8` `8.5` `9` `10` `[11px]` `11` `12` `14` `16` `[18px]` `20` `[22px]` `24` `[26px]` `28` `32` `[34px]` `36` `40` `[50px]` `[52px]` `[54px]` `56` `72` `[92px]` `[560px]` `full` `px`
- **space-x**: `-3` `-2` `-1.5` `-1`
- **space-y**: `0` `0.5` `1` `1.5` `2` `2.5` `3` `4` `5` `6` `8`
- **sr**: `only`
- **static**: `(bare)`
- **sticky**: `(bare)`
- **stroke**: `[2.5]` `3`
- **tabular**: `nums`
- **text**: `[#2d2d2d]` `[#2d2d2d]/55` `[#5865F2]` `[#5c616b]` `[#60a5fa]` `[#6f7482]` `[#8b909c]` `[#93c5fd]` `[#9aa0ad]` `[#a5aab5]` `[#AEB7FF]` `[#b8bcc6]` `[#c9ccd4]` `[#d5c58e]` `[#e6edf8]` `[#eee3db]` `[#eee3db]/50` `[#eee3db]/60` `[#eee3db]/80` `[#f0d060]` `[#ff9a9a]` `[0.5625rem]` `[0.6rem]` `[0.62rem]` `[0.625rem]` `[0.65rem]` `[0.7rem]` `[0.95rem]` `2xl` `3xl` `4xl` `5xl` `[7px]` `[8px]` `[9px]` `[9.5px]` `[10px]` `[10.5px]` `[11px]` `[11.5px]` `[12px]` `[12.5px]` `[13px]` `[13.5px]` `[14px]` `[14.5px]` `[15px]` `[16px]` `[17px]` `[18px]` `[22px]` `[27px]` `[28px]` `[34px]` `accent` `accent-foreground` `accent/40` `accent/60` `accent/70` `accent/80` `accent/90` `amber-100` `amber-100/50` `amber-100/70` `amber-100/80` `amber-100/90` `amber-200` `amber-200/40` `amber-200/70` `amber-200/80` `amber-200/90` `amber-300` `amber-300/80` `amber-300/85` `amber-300/90` `amber-400` `amber-400/70` `amber-400/80` `amber-400/90` `amber-50` `amber-50/90` `amber-500` `amber-600` `amber-950` `background` `background/60` `balance` `base` `black` `black/80` `blue-100` `blue-300` `blue-300/70` `blue-400` `blue-400/40` `blue-500` `blue-950` `border` `border/70` `card-foreground` `center` `current` `cyan-100` `cyan-200` `cyan-300` `cyan-300/80` `cyan-300/90` `cyan-400` `destructive` `destructive-foreground` `destructive/50` `destructive/70` `destructive/80` `destructive/90` `emerald-100` `emerald-100/60` `emerald-100/75` `emerald-100/80` `emerald-200` `emerald-200/75` `emerald-200/80` `emerald-300` `emerald-300/80` `emerald-300/90` `emerald-400` `emerald-400/90` `emerald-500` `emerald-500/90` `emerald-950` `end` `foreground` `foreground/15` `foreground/25` `foreground/30` `foreground/35` `foreground/40` `foreground/45` `foreground/50` `foreground/55` `foreground/60` `foreground/65` `foreground/70` `foreground/75` `foreground/78` `foreground/80` `foreground/85` `foreground/90` `green` `green-300` `green-300/90` `green-400` `green-400/70` `green-500` `green-500/80` `inherit` `left` `lg` `muted-foreground` `muted-foreground/20` `muted-foreground/30` `muted-foreground/35` `muted-foreground/40` `muted-foreground/45` `muted-foreground/50` `muted-foreground/55` `muted-foreground/60` `muted-foreground/65` `muted-foreground/70` `muted-foreground/75` `muted-foreground/80` `muted-white` `orange-100/75` `orange-100/90` `orange-100/95` `orange-300` `orange-500` `pink-300` `pink-300/80` `pink-300/90` `pink-400` `popover-foreground` `pretty` `primary` `primary-foreground` `primary-foreground/80` `primary/70` `primary/75` `primary/80` `primary/85` `primary/90` `purple-200` `purple-300` `purple-300/90` `purple-400` `red-100` `red-100/70` `red-100/90` `red-200` `red-200/70` `red-200/80` `red-200/90` `red-300` `red-300/85` `red-400` `red-400/60` `red-400/70` `red-400/80` `red-400/90` `red-500` `red-500/80` `red-700` `right` `rose-100` `rose-200` `rose-300` `rose-300/90` `rose-400` `secondary-foreground` `sidebar-foreground` `sidebar-foreground/70` `sky-100` `sky-100/80` `sky-100/90` `sky-200` `sky-200/90` `sky-300` `sky-300/75` `sky-300/80` `sky-300/90` `sky-400` `sky-400!` `slate-100` `slate-200` `slate-300` `slate-400` `slate-500` `slate-900` `sm` `sm/relaxed` `start` `teal-300` `teal-300/90` `teal-400` `transparent` `violet-100` `violet-200/80` `violet-300` `violet-300/90` `violet-400` `white` `white/20` `white/25` `white/30` `white/35` `white/40` `white/45` `white/50` `white/55` `white/60` `white/65` `white/70` `white/75` `white/80` `white/85` `white/90` `white/95` `xl` `xs` `xs/relaxed` `yellow-200` `yellow-300` `yellow-300/80` `yellow-500` `yellow-500/80` `yellow-500/85` `zinc-100` `zinc-100/90` `zinc-200` `zinc-300` `zinc-400` `zinc-50` `zinc-600` `zinc-900` `zinc-950`
- **to**: `[#0e1218]` `[#0f1519]` `[#1f2832]` `[#3e3454]` `[#9b72cb]` `[#eee3db]/5` `accent/20` `amber-200` `amber-400` `amber-500` `amber-900` `background` `background/10` `background/40` `black/10` `black/30` `blue-500/20` `emerald-500/20` `fuchsia-500` `indigo-500/20` `muted` `muted/15` `neutral-900` `pink-500/20` `primary/[0.04]` `primary/10` `red-500/20` `slate-400` `stone-500/20` `transparent` `white/[0.02]`
- **top**: `-12` `-[3px]` `-2.5` `-2` `-1.5` `-1` `-0.5` `(bare)` `[calc(var(--flow-safe-top,env(safe-area-inset-top,0px))_+_0.75rem)]` `[var(--vn-img-y-m)]` `0` `0.5` `1` `1/2` `1.5` `2` `2.5` `3` `3.5` `4` `7` `8` `11` `14` `16` `24` `[42%]` `[84px]`
- **tracking**: `[0.01em]` `[0.04em]` `[0.06em]` `[.08em]` `[0.08em]` `[.1em]` `[0.1em]` `[0.12em]` `[0.14em]` `[0.15em]` `[0.16em]` `[0.18em]` `[0.2em]` `[0.22em]` `[0.28em]` `[0.3em]` `[0.35em]` `[0.4em]` `normal` `tight` `wide` `wider` `widest`
- **transition**: `(bare)` `[background-color,border-color,box-shadow]` `[border-color,background-color,box-shadow]` `[box-shadow,transform]` `[color,background-color,border-color,opacity]` `[color,background-color,border-color]` `[color,background-color,opacity]` `[color,box-shadow]` `[color,opacity]` `[filter,transform]` `[height]` `[left,right,width]` `[left]` `[margin,opacity]` `[max-height]` `[opacity,background-color]` `[opacity,transform,filter]` `[opacity,transform]` `[opacity,translate]` `[padding-bottom]` `[padding]` `[right]` `[stroke-dashoffset]` `[transform,color]` `[transform,visibility,height]` `[width,background-color,border-color]` `[width,background-color]` `[width,height,padding]` `[width,height]` `[width]` `all` `colors` `opacity` `shadow` `transform`
- **translate-x**: `-1/2` `-full` `-px` `0` `[1px]` `1.5` `2` `[3px]` `3` `[14px]` `full` `px`
- **translate-y**: `-3` `-1` `-1/2` `-full` `[calc(-50%-2px)]` `0` `1/3` `1.5` `2` `[3px]` `3` `4` `full`
- **truncate**: `(bare)`
- **underline**: `(bare)`
- **underline-offset**: `2` `[3px]` `3` `4`
- **uppercase**: `(bare)`
- **via**: `[#111820]` `[#141a26]` `[#2c374a]` `background/15` `background/25` `background/30` `background/70` `background/80` `black/0` `black/10` `black/20` `black/25` `black/30` `black/35` `black/40` `emerald-400/5` `foreground/60` `muted-foreground/10` `primary/10` `transparent` `white/[0.04]` `white/[0.045]` `white/[0.06]` `white/10` `white/55`
- **visible**: `(bare)`
- **w**: `(--anchor-width)` `(--sidebar-width)` `[--radix-dropdown-menu-trigger-width]` `0` `0.5` `1` `1/2` `1/3` `1/4` `1.5` `[2px]` `2` `2/3` `2.5` `[3px]` `3` `3/4` `3/5` `3.5` `4` `4/5` `4/6` `[5px]` `5` `5/6` `[5.25rem]` `6` `7` `[8px]` `8` `[9%]` `9` `10` `11` `11/12` `12` `14` `15` `16` `18` `20` `[22rem]` `[22.5rem]` `[24rem]` `24` `[26rem]` `28` `[31rem]` `32` `[34px]` `36` `38` `40` `[42%]` `[44%]` `[44px]` `44` `[45%]` `48` `52` `56` `[60%]` `60` `[62%]` `64` `[70%]` `[72px]` `72` `[78%]` `[80%]` `80` `[82%]` `[85vw]` `[92%]` `[95vw]` `96` `[100px]` `[160px]` `[188px]` `[200px]` `[240px]` `[260px]` `[280px]` `[300px]` `[304px]` `[330px]` `[360px]` `[380px]` `[390px]` `[440px]` `[480px]` `[512px]` `[560px]` `[calc((100%-4rem)/4.3)]` `[calc(100%-1.5rem)]` `[calc(100%+1.5rem)]` `[calc(100vw-1.5rem)]` `[calc(100vw-1rem)]` `[calc(100vw-2rem)]` `[min(1100px,92vw)]` `[min(18rem,70%)]` `[min(34rem,42vw)]` `[min(42rem,calc(100vw-2rem))]` `[min(460px,calc(100vw-3rem))]` `[min(56rem,calc(100vw-2rem))]` `[min(60vw,340px)]` `[min(70vw,520px)]` `[min(72%,560px)]` `[min(74vw,600px)]` `[min(92vw,1000px)]` `[min(92vw,1024px)]` `[min(92vw,24rem)]` `[min(92vw,36rem)]` `[min(94vw,1100px)]` `[min(94vw,420px)]` `[min(94vw,560px)]` `[min(94vw,720px)]` `[min(94vw,860px)]` `[min(calc(100vw-2rem),54rem)]` `[min(calc(100vw-2rem),62rem)]` `[min(calc(100vw-2rem),68rem)]` `[var(--vn-img-w-m)]` `auto` `dvw` `fit` `full` `max` `px` `screen`
- **whitespace**: `normal` `nowrap` `pre` `pre-line` `pre-wrap`
- **z**: `-10` `[-1]` `0` `[1]` `[2]` `[3]` `10` `[15]` `20` `[25]` `30` `40` `50` `60` `[90]` `[100]` `[200]`

## `hover:` variant

- **bg**: `[#303035]` `[#eee3db]/10` `[#f5efe9]` `[var(--accent-light)]` `accent/[0.06]` `accent/[0.14]` `accent/10` `accent/15` `accent/20` `accent/25` `accent/30` `accent/35` `accent/40` `accent/50` `accent/85` `accent/90` `amber-300` `amber-300/[0.1]` `amber-300/10` `amber-400` `amber-400/[0.13]` `amber-400/10` `amber-400/15` `amber-400/25` `amber-500/15` `amber-500/20` `amber-500/25` `amber-500/30` `background` `background/50` `background/70` `background/80` `black` `black/10` `black/20` `black/60` `black/65` `black/70` `black/75` `black/80` `black/85` `blue-400/[0.12]` `blue-400/20` `blue-500/[0.08]` `blue-500/10` `blue-500/25` `blue-600` `card/45` `card/50` `card/55` `card/80` `destructive` `destructive/10` `destructive/15` `destructive/20` `destructive/25` `destructive/90` `emerald-400/[0.13]` `emerald-400/10` `emerald-500/[0.12]` `emerald-500/15` `emerald-500/25` `emerald-500/40` `foreground` `foreground/[0.03]` `foreground/[0.04]` `foreground/[0.05]` `foreground/[0.06]` `foreground/[0.08]` `foreground/[0.1]` `foreground/[0.10]` `foreground/[0.12]` `foreground/[0.14]` `foreground/10` `foreground/15` `foreground/20` `foreground/5` `foreground/90` `input/30` `input/40` `input/50` `input/60` `muted` `muted/30` `muted/40` `muted/50` `muted/60` `muted/80` `neutral-600` `primary/[0.07]` `primary/[0.10]` `primary/[0.16]` `primary/[0.18]` `primary/15` `primary/20` `primary/80` `primary/90` `red-500` `red-500/10` `red-500/15` `red-500/20` `red-500/30` `red-500/90` `red/10` `rose-400/25` `secondary/40` `secondary/50` `secondary/60` `secondary/80` `sidebar-accent` `sky-300` `slate-100` `transparent` `violet-400/[0.12]` `white` `white-translucent` `white/[0.02]` `white/[0.025]` `white/[0.03]` `white/[0.035]` `white/[0.04]` `white/[0.045]` `white/[0.05]` `white/[0.06]` `white/[0.07]` `white/[0.08]` `white/[0.09]` `white/[0.1]` `white/[0.10]` `white/[0.12]` `white/[0.14]` `white/10` `white/15` `white/20` `white/3` `white/35` `white/5` `white/6` `white/90` `zinc-700`
- **border**: `[#eee3db]/45` `[#eee3db]/50` `accent/40` `accent/45` `accent/55` `accent/60` `amber-300/50` `amber-300/70` `blue-400/40` `border` `foreground/30` `foreground/40` `foreground/45` `primary` `primary/25` `primary/30` `primary/40` `primary/50` `red-500/40` `ring` `white` `white/[0.08]` `white/[0.12]` `white/[0.14]` `white/[0.16]` `white/[0.18]` `white/15` `white/16` `white/20` `white/25` `white/30` `white/35` `white/40` `white/50`
- **cursor**: `pointer`
- **decoration**: `accent/60` `foreground/50` `white/40` `white/70`
- **opacity**: `80` `90` `100`
- **ring**: `0` `1` `2` `accent/20` `accent/30` `accent/60` `foreground/[0.12]` `foreground/40` `green/45` `offset-1` `offset-background` `primary` `primary/20` `primary/50` `ring/30` `white/[0.18]` `white/[0.20]` `white/30` `white/40` `white/50`
- **scale**: `[1.01]` `[1.02]` `105` `110` `125`
- **shadow**: `[0_0_0_1px_hsl(var(--sidebar-accent))]` `black/20` `lg`
- **text**: `[#2d2d2d]` `[#eee3db]` `accent` `accent/80` `amber-100` `amber-200` `amber-300` `black` `blue-300` `destructive` `destructive-foreground` `emerald-200` `emerald-300` `foreground` `foreground/60` `foreground/70` `foreground/75` `foreground/80` `foreground/85` `foreground/90` `green-500` `muted-foreground` `muted-foreground/50` `primary` `primary/80` `red` `red-100` `red-200` `red-300` `red-400` `red-50` `red-500` `rose-200` `rose-300` `sidebar-accent-foreground` `sky-300` `slate-200` `white` `white/50` `white/55` `white/60` `white/70` `white/75` `white/80` `white/85` `white/90` `zinc-200`
- **translate-y**: `-1` `-0.5`
- **underline**: `(bare)`

## `group-hover:` variant

- **bg**: `accent` `black/10` `black/25` `black/40` `muted-foreground/30` `muted-foreground/50` `primary-foreground` `primary/[0.10]` `primary/20` `white/[0.055]`
- **block**: `(bare)`
- **blur**: `sm`
- **border**: `accent/50` `black/15` `white/20` `white/25`
- **hidden**: `(bare)`
- **inline**: `(bare)`
- **max-w**: `32`
- **opacity**: `0` `35` `50` `100`
- **ring**: `2` `accent/20` `black/15` `white/25`
- **rotate**: `-6` `[-6deg]` `[-2deg]` `[2deg]` `[6deg]`
- **scale**: `[1.02]` `[1.03]` `[1.04]` `75` `105` `110`
- **text**: `accent` `foreground` `foreground/70` `foreground/80` `foreground/90` `foreground/95` `muted-foreground` `primary` `primary-foreground` `primary-foreground/70` `white/60` `yellow-500`
- **translate-x**: `-1.5` `-0.5` `0` `0.5` `1.5`
- **translate-y**: `-3` `-0.5`

## `focus:` variant

- **bg**: `accent` `white/[0.04]` `white/[0.06]` `white/[0.07]` `white/[0.1]` `white/10`
- **border**: `accent/40` `accent/50` `accent/60` `accent/70` `blue-400/70` `ring` `white/25` `white/30`
- **opacity**: `100`
- **outline**: `none`
- **ring**: `1` `2` `4` `accent` `accent/15` `accent/20` `destructive` `destructive/15` `ring` `ring/30` `ring/60` `white/20` `white/50`
- **text**: `accent` `accent-foreground` `destructive` `foreground` `red-300` `white`

## `active:` variant

- **bg**: `accent/50` `amber-400/25` `destructive/15` `foreground/[0.08]` `foreground/20` `sidebar-accent` `white/10`
- **cursor**: `grabbing`
- **scale**: `[0.985]` `[0.99]` `95`
- **text**: `destructive` `foreground` `sidebar-accent-foreground` `white/80`

## `*:` variant

- **bg**: `auto` `bottom` `bottom-left` `bottom-right` `center` `contain` `cover` `left` `right` `top` `top-left` `top-right`
- **rounded**: `2xl` `3xl` `full` `lg` `md` `none` `sm` `xl` `xs`
- **w**: `full`

## `**:` variant

- **bg**: `auto` `bottom` `bottom-left` `bottom-right` `center` `contain` `cover` `left` `right` `top` `top-left` `top-right`
- **rounded**: `2xl` `3xl` `full` `lg` `md` `none` `sm` `xl` `xs`

## `sm:` variant

- **aspect**: `[4/3]` `[16/10]` `[16/5]` `auto` `square`
- **basis**: `0`
- **bg**: `form-section-background/40` `transparent`
- **bg-gradient**: `to-r`
- **block**: `(bare)`
- **border**: `(bare)` `0` `border` `border-faded` `border/50`
- **border-b**: `0`
- **border-l**: `(bare)`
- **border-r**: `(bare)`
- **border-t**: `(bare)` `0`
- **bottom**: `auto`
- **col-span**: `2` `4`
- **col-start**: `2`
- **contents**: `(bare)`
- **flex**: `(bare)` `1` `col` `none` `row` `wrap`
- **font**: `medium`
- **from**: `transparent`
- **gap**: `1` `1.5` `2` `2.5` `3` `4` `5` `7` `8` `[18px]` `[22px]`
- **gap-x**: `3` `4` `6`
- **gap-y**: `1` `2`
- **grid**: `(bare)`
- **grid-cols**: `[minmax(0,0.85fr)_minmax(0,1.15fr)]` `[minmax(0,1.4fr)_0.9fr_0.9fr_1fr_1fr]` `[minmax(0,11rem)_minmax(0,1fr)_auto]` `[minmax(0,1fr)_17.5rem]` `[minmax(0,1fr)_auto]` `[minmax(0,5fr)_minmax(0,6fr)]` `[minmax(0,6fr)_minmax(0,5fr)]` `2` `3` `4` `5` `12` `[112px_minmax(0,1fr)]` `[180px_minmax(0,1fr)_auto]` `[180px_minmax(0,1fr)]`
- **h**: `6` `7` `16` `52` `56` `64` `72` `[180px]` `[560px]` `[710px]` `full`
- **hidden**: `(bare)`
- **inline**: `(bare)` `block` `flex`
- **inset-x**: `auto`
- **inset-y**: `0`
- **items**: `center` `end` `start` `stretch`
- **leading**: `[1.55]` `8`
- **left**: `1/2`
- **line-clamp**: `3` `4`
- **max-h**: `[7.25rem]` `[42vh]` `[88vh]` `[92vh]` `[480px]` `none`
- **max-w**: `2xl` `3xl` `5xl` `[92vw]` `[420px]` `full` `lg` `md` `xl`
- **mb**: `3` `8`
- **min-h**: `0` `[28rem]` `56` `[440px]` `[560px]`
- **min-w**: `[4.75rem]` `[12rem]`
- **mr**: `1.5`
- **mt**: `-24` `-12` `0` `auto`
- **mx**: `-10` `0` `auto`
- **my**: `0`
- **opacity**: `0`
- **overflow**: `visible`
- **p**: `0` `3` `3.5` `4` `5` `6` `8` `10`
- **pb**: `4` `6` `12` `14`
- **pl**: `0` `4`
- **pr**: `0` `2` `3` `12`
- **pt**: `0` `1` `2` `4` `6` `10`
- **px**: `0` `2` `3` `4` `5` `6` `8` `10` `12`
- **py**: `2` `2.5` `3` `4` `5` `8` `12` `16`
- **right**: `0`
- **rounded**: `2xl` `md` `none` `outer` `xl`
- **row-span**: `2`
- **row-start**: `1`
- **self**: `center` `end`
- **shadow**: `none`
- **shrink**: `0`
- **size**: `4` `4.5` `8` `9` `10` `14` `20` `24` `32` `[72px]` `[150px]`
- **space-y**: `2`
- **static**: `(bare)`
- **text**: `2xl` `3xl` `4xl` `5xl` `[13px]` `[17px]` `base` `center` `foreground` `left` `lg` `right` `sm` `xl` `xs` `xs/relaxed`
- **to**: `black/25`
- **top**: `1/2`
- **tracking**: `[0.18em]`
- **translate-x**: `-1/2` `0` `full`
- **translate-y**: `-1/2` `0`
- **truncate**: `(bare)`
- **w**: `6` `14` `28` `52` `56` `64` `80` `[180px]` `[340px]` `[440px]` `auto` `fit` `full`

## `md:` variant

- **block**: `(bare)`
- **border-b**: `0`
- **border-l**: `(bare)`
- **border-r**: `(bare)`
- **border-t**: `0`
- **bottom**: `4` `6` `24`
- **contents**: `(bare)`
- **flex**: `(bare)` `1` `col` `none` `row`
- **gap**: `0.5` `1` `1.5` `2` `3` `4` `7` `8` `12`
- **grid**: `(bare)`
- **grid-cols**: `2` `3` `4` `[14rem_minmax(0,1fr)]` `[15rem_minmax(0,1fr)]` `[18rem_minmax(0,1fr)]` `[minmax(0,1fr)_16.5rem]` `[minmax(0,1fr)_17.5rem]` `[minmax(0,1fr)_260px]` `[minmax(0,1fr)_30rem]` `[minmax(0,1fr)_minmax(0,1fr)]` `[minmax(17rem,20rem)_minmax(0,1fr)]`
- **h**: `4` `7` `9` `10` `11` `14` `[34px]` `80` `full`
- **hidden**: `(bare)`
- **inline**: `(bare)` `flex`
- **items**: `stretch`
- **leading**: `8`
- **left**: `1/2` `4` `auto`
- **max-h**: `[22rem]`
- **max-w**: `none`
- **min-h**: `0` `[300px]`
- **mt**: `1.5` `3`
- **mx**: `-6` `0` `0.5`
- **opacity**: `0`
- **overflow**: `hidden`
- **overflow-x**: `visible`
- **overflow-y**: `auto`
- **p**: `0` `3` `5` `6` `8`
- **pb**: `3` `5` `6` `10` `12` `14`
- **pl**: `8` `9` `10`
- **pr**: `8`
- **pt**: `0` `2` `4` `6` `14` `28`
- **px**: `0` `1.5` `2` `2.5` `3` `3.5` `4` `5` `6` `8` `12` `20`
- **py**: `1` `2` `4` `5` `7`
- **right**: `-10`
- **rounded**: `xl`
- **shrink**: `(bare)`
- **size**: `3` `3.5` `4` `6` `7` `9` `10` `11` `14` `[200px]`
- **sticky**: `(bare)`
- **text**: `5xl` `[13px]` `base` `current` `left` `lg` `pretty` `sm` `sm/relaxed` `xs` `xs/relaxed`
- **top**: `4` `8` `16`
- **translate-x**: `-1/2`
- **truncate**: `(bare)`
- **w**: `10` `36` `56` `[58%]` `auto` `full` `px`

## `lg:` variant

- **absolute**: `(bare)`
- **aspect**: `auto`
- **bg**: `background`
- **block**: `(bare)`
- **border-b**: `0`
- **border-l**: `(bare)`
- **border-r**: `(bare)`
- **border-t**: `0`
- **col-span**: `2` `4` `5` `6` `7`
- **duration**: `300`
- **ease**: `[cubic-bezier(0.16,1,0.3,1)]`
- **flex**: `(bare)` `1` `col` `row`
- **gap**: `6` `8`
- **grid**: `(bare)`
- **grid-cols**: `[1fr_320px]` `[1fr_auto_1fr]` `[1.5fr_1fr_1fr]` `[minmax(0,_1.2fr)_minmax(0,_1fr)]` `[minmax(0,1fr)_18rem]` `[minmax(0,1fr)_24rem]` `[minmax(0,1fr)_340px]` `[minmax(0,1fr)_360px]` `2` `3` `4` `5` `12` `[18rem_minmax(0,1fr)]` `[272px_minmax(0,1fr)_340px]` `[340px_minmax(0,1fr)]` `[360px_minmax(0,1fr)]`
- **h**: `64` `72` `[600px]` `[620px]` `[calc(100vh-2rem)]` `auto` `full`
- **hidden**: `(bare)`
- **inset**: `0` `4` `auto`
- **left**: `1/2`
- **max-h**: `[calc(100vh-2rem)]` `none` `screen`
- **max-w**: `(--game-main-max-width)` `[1600px]` `[1720px]` `[min(60vw,28rem)]` `none`
- **min-h**: `0` `[36rem]` `[620px]` `screen`
- **mt**: `auto`
- **mx**: `-16`
- **order**: `1` `2`
- **overflow**: `hidden`
- **overflow-y**: `auto`
- **p**: `5`
- **pb**: `24`
- **pr**: `14`
- **pt**: `12`
- **px**: `8` `16`
- **py**: `4` `5` `6` `20`
- **relative**: `(bare)`
- **rounded**: `2xl`
- **sticky**: `(bare)`
- **text**: `2xl` `[6rem]` `[36px]` `lg`
- **top**: `1/2` `8`
- **transition**: `none` `transform`
- **translate-x**: `-1/2` `0`
- **translate-y**: `-1/2`
- **visible**: `(bare)`
- **w**: `[calc(100vw-2rem)]` `[min(60vw,28rem)]` `56` `auto` `full`
- **z**: `auto`

## `xl:` variant

- **block**: `(bare)`
- **border-b**: `0`
- **border-r**: `(bare)`
- **flex**: `row`
- **grid-cols**: `1` `3` `4` `5`
- **h**: `full`
- **hidden**: `(bare)`
- **inline**: `(bare)`
- **min-h**: `0` `full`
- **text**: `xl`
- **w**: `[390px]`

## `@md:` variant

- **flex**: `row`

## `@lg:` variant

- **block**: `(bare)`
- **flex**: `1`
- **mr**: `0`

## `last:` variant

- **border-b**: `0`
- **mb**: `0`
- **mt**: `0`
- **pb**: `0` `0.5`
- **rounded-r**: `[8px]` `full`

## `first:` variant

- **border-l**: `(bare)` `0`
- **border-t**: `0`
- **mt**: `0`
- **pl**: `0`
- **pt**: `0` `0.5`
- **rounded-l**: `[8px]` `full`
