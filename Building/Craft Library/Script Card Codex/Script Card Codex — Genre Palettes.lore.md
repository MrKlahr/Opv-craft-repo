---
name: Script Card Codex — Genre Palettes
description: Ready genre color palettes for script cards (panel, border, rim and
  accent, danger, and resource-bar ramps) for AAA JRPG, Celestial, East Asian
  Ink & Blossom, Cyberpunk, High and Dark Fantasy, Gothic Horror, Retro 16-Bit,
  Noir and Cozy worlds, and how to turn one into the palette slots the package's
  buttons, bars and loot containers take.
$craft:
  referenceId: 01a26737-ca0a-7254-a732-75d49e13a18c
  settings:
    contextVisibility: hidden
---

Kept from Craft's Script Card Codex package when it left the world. Builder reference, hidden from the GM.

# Script Card Codex — Genre Palettes

A card looks like it belongs when its panel, border and accent come from the
world's own palette, and every piece of art on it (buttons, bars, containers)
uses the same accent. Pick a row, put its colors in the script's `C` object
(**Script Card Codex — Styling and Shells**), and build the art palettes from
it as shown at the bottom.

Fonts are the project's theme, not the card's: a card shows the world's
heading and body fonts already. To change them, see the Layout Codex's
**Fonts** guide (sister package).

## Featured kits (each has matching buttons and bars in this package)

| Genre | Panel | Border class | Rim / accent | Danger | Resource ramp |
| --- | --- | --- | --- | --- | --- |
| **AAA JRPG · Royal Filigree** | `rgba(21,22,32,0.95)` | `border-amber-300/45` | `#e4c27a` | `#ff5c5c` | HP `#0c5e4b` → `#1fc28e` → `#8efcd2` · MP `#14276e` → `#2876e8` → `#7ee8ff` |
| **Celestial · Starry Nebula** | `rgba(17,19,34,0.95)` | `border-indigo-300/45` | `#c5cae9` | `#ff6e88` | `#181442` → `#1e5e7a` → `#5ef2d6` (nebula `#7c4dff`) |
| **East Asian · Ink & Blossom** | `rgba(24,20,18,0.95)` | `border-amber-400/40` | `#d4ad63` | `#d94e4e` | `#11382e` → `#238a6d` → `#7fe0b9` (petals `#f7df99`) |
| **Cyberpunk · Neo-HUD** | `rgba(13,19,31,0.96)` | `border-cyan-400/50` | `#3bf4ff` | `#ff3355` | `#062b3d` → `#0dbad6` → `#78fbff` (glitch `#ff4769`) |

## More genres

| Genre | Panel | Accent | Resource ideas |
| --- | --- | --- | --- |
| **High / Dark Fantasy** | `#171821` | `#d9b24c` gold | Vitae `#b92b1d`→`#ff8c38` · Aether `#1f66c7`→`#6be3ff` · Resolve `#b8761c`→`#ffd166` |
| **Gothic / Eldritch Horror** | `#131318` | `#9e2431` blood | Blood `#63111c`→`#9e2431` · Sanity `#294654`→`#8ab4be` · Dread `#495e1a`→`#98b33b` |
| **Retro 16-Bit** | `#141824` | `#ffe359` | HP `#2db86c`→`#88f5b2` · MP `#2574e8`→`#7ad4ff` · Limit `#f09218`→`#ffe359` |
| **Noir / Art Deco** | `#191614` | `#f2dfb3` brass | Grit `#6e1928`→`#b84a57` · Composure `#1c664c`→`#5eb895` · Luck `#9e7e46`→`#f2dfb3` |
| **Cozy / Botanical** | `#211d1b` | `#d9aa4e` honey | Stamina `#8aa682`→`#cfe0c3` · Heart `#cc7d72`→`#f7c3b8` · Spirit `#d9aa4e`→`#fce49c` |

## From a genre row to art palettes

Every drawing takes slot names (**Script Card Codex — SVG Art in Cards**).
For a Gothic world, say, a loot chest and a Primary button:

```js
const C = { panel: "#131318", head: "#e8c9cf", label: "#b8939a", accent: "#9e2431" };

// A chest: dark wood, iron trim, a blood-red glow.
const GOTHIC_CHEST = { name: "Crypt Coffer", D: "#1a1216", M: "#2b1d23", L: "#3d2a31",
  T: "#9aa3ab", TD: "#4d545a", RIM: C.accent, SP: "#ffd6dc" };

// A Primary button: the Danger Red ramp, rimmed in the accent.
const PRIMARY = ["#5e0c14", "#d92638", "#ff8c52", C.accent, "#ffe0a3"]; // D, M, L, RIM, SP
```

- **`RIM` is always the world's accent**, so every glowing thing on every
  card agrees.
- **Body slots (`D`, `M`, `L`) come from the panel's family**, a few steps
  lighter than the panel so the object stands out from it.
- **Trim (`T`) is a metal or a contrast color**: gold on dark wood, silver on
  warm wood, a strong ribbon on a pale box.
