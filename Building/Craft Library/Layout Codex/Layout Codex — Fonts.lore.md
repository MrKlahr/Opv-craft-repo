---
name: Layout Codex — Fonts
description: Read when the user wants different fonts, a font that is not in the
  theme's font menu, or a font that suits a genre ("make it feel gothic"). Lists
  about 130 Google Fonts by genre, each with the exact value to write into the
  project theme, plus ready-made heading and body pairings, and what to tell the
  user if a font does not show.
$craft:
  referenceId: 01a26737-ca06-72a5-a59f-8764aa060a83
  settings:
    contextVisibility: hidden
---

Kept from Craft's Layout Codex package when it left the world. Builder reference, hidden from the GM.

# Fonts

You cannot search the web or open Google Fonts. This guide is the font list
you can rely on instead. Every name below is a Google Fonts family, spelled
the way Craft needs it.

## Where fonts are set

Fonts are set in the project theme, not in a layout:

```json
"theme": {
  "fonts": { "heading": "Cinzel", "body": "EB Garamond" }
}
```

That is `settings.theme.fonts` in the project settings. `heading` styles
titles and headings; `body` styles everything else.

- **The theme's font menu is not the limit.** Both fields take any Google
  Fonts family name. The menu only lists a few.
- **Change only `heading` and `body`.** Leave every other key in `theme`
  (colours, `presetId`, `radius`) exactly as it is.
- **Fonts are project-wide.** A layout cannot give one element its own Google
  font. The only font classes that work in a `className` are in the
  **Compiled Class List** (`font-serif`, `font-mono` and a few others).
  `font-[Cinzel]` does nothing.

## Writing the value

Copy the value from the **Value** column exactly, with its spaces and
capitals, and nothing else:

| Right | Wrong |
| --- | --- |
| `"Cinzel Decorative"` | `"Cinzel decorative"`, `"CinzelDecorative"` |
| `"EB Garamond"` | `"EB Garamond, serif"` (no fallback list) |
| `"Cinzel"` | `"Cinzel Bold"` (no weights or styles) |
| `"IM Fell English SC"` | `"IM Fell English Small Caps"` |

A misspelled name does not cause an error. The app silently falls back to
its default font, and the user just sees "nothing changed".

**Use names from this list.** If the user asks for a font that isn't here,
you can try it, but you cannot check the spelling. Ask the user to copy the
exact family name from fonts.google.com, and say it may not work.

## Tell the user it might not work

Craft does not promise that every Google Font will load. The theme stores
whatever name you give it, but loading the font is up to the app. Fonts
outside the menu have rendered in real projects (Press Start 2P, Pixelify
Sans, IBM Plex Sans and IBM Plex Mono). The others on this list have not
all been tried in Craft.

So every time you change a font, tell the user this, in your own words:

> I've set the heading font to **Cinzel** and the body font to
> **EB Garamond**. Fonts outside the theme's menu usually work, but I can't
> see the result, so please check. If the headings still look the same,
> refresh the page. If they still haven't changed after a refresh, tell me
> and I'll try another font from the same style.

Then:

1. **Say what they should see.** "Titles and headings should now be in tall
   Roman capitals, like a carved inscription."
2. **If it doesn't show after a refresh**, try the next font in the same
   group, or the other pairing for that genre. Change one font at a time, so
   you know which one failed.
3. **If two or three in a row fail**, put back the fonts the project had
   before. Tell the user that fonts outside the menu don't seem to load in
   their project right now, and offer to choose from the menu.
4. **Note the previous fonts before you change them**, so you can put them
   back.

**Check in the builder first.** The game view does not use the project
theme's colours or corner radius (see **Theme and the Play View**). Whether
it uses the theme fonts has not been tested, so if fonts show in the builder
but not in a game, say so honestly instead of guessing.

## Heading fonts and missing characters

Fonts marked **Heading** look good large and get hard to read in long text.
Never set one as `body`.

Many decorative and pixel fonts only include plain letters and digits. Em
dashes (—), curly quotes (“ ”), ellipses (…) and accented letters (é) may be
missing. When that happens, the browser swaps in a different font for just
that character, mid-word. If the user's titles use those characters, warn
them, or choose a font marked **Both**.

## Pairings

A decorative heading with a quiet body font is the safe shape. Start here
when the user describes a mood rather than a font.

| Genre or mood | Heading | Body |
| --- | --- | --- |
| High fantasy | `Cinzel` | `EB Garamond` |
| High fantasy, older | `Uncial Antiqua` | `Alegreya` |
| Medieval chronicle | `IM Fell English SC` | `IM Fell DW Pica` |
| Elegant fantasy | `Cormorant Unicase` | `Caudex` |
| Gothic | `UnifrakturMaguntia` | `Cormorant Garamond` |
| Gothic horror | `Grenze Gotisch` | `Spectral` |
| Pulp horror | `Creepster` | `Lora` |
| Sci-fi | `Orbitron` | `Exo 2` |
| Cyberpunk | `Oxanium` | `Chakra Petch` |
| Hard sci-fi, clean | `Michroma` | `Titillium Web` |
| Retro game, 8-bit | `Press Start 2P` | `IBM Plex Sans` |
| Retro game, 16-bit | `Pixelify Sans` | `Inter` |
| Terminal / hacker | `VT323` | `IBM Plex Mono` |
| Noir, 1940s | `Limelight` | `Courier Prime` |
| Art deco, 1920s | `Poiret One` | `Josefin Sans` |
| Investigator's case file | `Special Elite` | `Libre Baskerville` |
| Western | `Rye` | `Zilla Slab` |
| Frontier, rough | `Smokum` | `Arvo` |
| Pirate | `Pirata One` | `Vollkorn` |
| Victorian / steampunk | `Playfair Display` | `Old Standard TT` |
| Victorian poster | `Abril Fatface` | `Libre Baskerville` |
| East Asian setting | `Zen Antique` | `Shippori Mincho` |
| Brush script, East Asian | `Yuji Syuku` | `Sawarabi Mincho` |
| Journal or handwritten notes | `Caveat` | `Patrick Hand` |
| Fairy tale | `Fondamento` | `Alegreya` |
| Cosy or whimsical | `Fraunces` | `Nunito` |
| Cartoon, light-hearted | `Fredoka` | `Quicksand` |
| Modern, minimal | `Space Grotesk` | `Inter` |
| Military / tactical | `Saira Condensed` | `Rajdhani` |

## The list

**Use as:** **Heading** = titles only. **Body** = long text. **Both** = works
either way.

### Fantasy and medieval

| Value | Use as | Feel |
| --- | --- | --- |
| `Cinzel` | Heading | Roman inscription capitals; the classic fantasy title |
| `Cinzel Decorative` | Heading | Cinzel with flourished capitals |
| `Uncial Antiqua` | Heading | Celtic manuscript, rounded |
| `MedievalSharp` | Heading | Hand-cut medieval, a little rough |
| `Almendra` | Heading | Calligraphic, old-world |
| `Almendra SC` | Heading | Almendra in small capitals |
| `IM Fell English` | Both | 1600s printed book, uneven ink |
| `IM Fell English SC` | Heading | The same, in small capitals |
| `IM Fell DW Pica` | Body | Old printed book, readable at length |
| `Metamorphous` | Heading | Ornate, mythic |
| `Eagle Lake` | Heading | Calligraphic, storybook |
| `Macondo` | Heading | Whimsical, magical-realist |
| `Fondamento` | Heading | Pen-written, fairy tale |
| `Marcellus` | Both | Carved Roman, calmer than Cinzel |
| `Marcellus SC` | Heading | Marcellus in small capitals |
| `Cormorant Unicase` | Heading | Elegant mixed capitals |
| `Caudex` | Body | Medieval-flavoured but readable |
| `Alegreya` | Body | Literary, warm, calligraphic roots |
| `Alegreya SC` | Heading | Alegreya in small capitals |

### Gothic and horror

| Value | Use as | Feel |
| --- | --- | --- |
| `UnifrakturMaguntia` | Heading | Blackletter, Gutenberg-era |
| `Grenze Gotisch` | Heading | Modern blackletter, sharp |
| `Pirata One` | Heading | Gothic with a piratical edge |
| `New Rocker` | Heading | Blackletter, heavy-metal |
| `Metal Mania` | Heading | Metal band logo |
| `Creepster` | Heading | Dripping, B-movie horror |
| `Nosifer` | Heading | Bleeding, extreme horror |
| `Butcherman` | Heading | Hacked, slasher |
| `Eater` | Heading | Ragged, zombie |
| `Jolly Lodger` | Heading | Tall, spooky, playful |
| `Cormorant Garamond` | Both | Fine, high-contrast serif; gothic romance |

### Science fiction and cyberpunk

| Value | Use as | Feel |
| --- | --- | --- |
| `Orbitron` | Heading | Geometric, space-age |
| `Audiowide` | Heading | Racing, retro-future |
| `Michroma` | Heading | Wide, clinical, spacecraft |
| `Oxanium` | Heading | Angular, cyberpunk |
| `Aldrich` | Heading | Squared, tech |
| `Electrolize` | Heading | Digital readout |
| `Syncopate` | Heading | Wide capitals, sleek |
| `Major Mono Display` | Heading | Odd monospace capitals, alien |
| `Share Tech` | Heading | Clean tech label |
| `Saira Condensed` | Heading | Narrow, military HUD |
| `Exo 2` | Both | Futuristic but readable |
| `Chakra Petch` | Both | Squared, cyberpunk text |
| `Rajdhani` | Both | Narrow, technical |
| `Saira` | Body | Soft tech sans |
| `Titillium Web` | Body | Clean, engineered |
| `Space Grotesk` | Both | Modern, slightly quirky |

### Pixel and retro games

| Value | Use as | Feel |
| --- | --- | --- |
| `Press Start 2P` | Heading | NES-era 8-bit |
| `Pixelify Sans` | Heading | Softer pixel, 16-bit menu |
| `Silkscreen` | Heading | Tiny pixel capitals |
| `VT323` | Both | Old terminal screen |
| `DotGothic16` | Heading | Japanese pixel game |
| `Handjet` | Heading | Dot-matrix |
| `Micro 5` | Heading | Very small pixel |
| `Jersey 15` | Heading | Chunky pixel, sporty |
| `Workbench` | Heading | Retro computer UI |
| `Sixtyfour` | Heading | Home-computer era |
| `Tiny5` | Heading | Minimal pixel |

### Noir, pulp and the 1920s–40s

| Value | Use as | Feel |
| --- | --- | --- |
| `Limelight` | Heading | Art deco cinema marquee |
| `Poiret One` | Heading | Thin art deco |
| `Federo` | Heading | Deco poster |
| `Bebas Neue` | Heading | Tall poster capitals |
| `Oswald` | Heading | Condensed newspaper headline |
| `Special Elite` | Heading | Worn typewriter |
| `Josefin Sans` | Both | Geometric, vintage |
| `Courier Prime` | Body | Clean typewriter, screenplay |

### Western, pirate and adventure

| Value | Use as | Feel |
| --- | --- | --- |
| `Rye` | Heading | Wanted poster |
| `Smokum` | Heading | Rough frontier wood type |
| `Ewert` | Heading | Ornamental wood type |
| `Sancreek` | Heading | Saloon sign |
| `Holtwood One SC` | Heading | Heavy wood-type capitals |
| `Alfa Slab One` | Heading | Bold slab, poster |
| `Fredericka the Great` | Heading | Chalk-drawn, sketched capitals |
| `Zilla Slab` | Body | Slab serif, sturdy |
| `Arvo` | Body | Geometric slab serif |

### Victorian and steampunk

| Value | Use as | Feel |
| --- | --- | --- |
| `Playfair Display` | Heading | High-contrast, 1800s elegance |
| `Abril Fatface` | Heading | Bold Victorian poster |
| `Rozha One` | Heading | Heavy, dramatic serif |
| `Old Standard TT` | Body | 1800s textbook |
| `Libre Baskerville` | Body | Classic book serif |

### East Asian

These fonts cover Japanese or Chinese text as well as Latin, so they are
larger downloads and can take a moment to appear.

| Value | Use as | Feel |
| --- | --- | --- |
| `Zen Antique` | Heading | Antique Japanese print |
| `Yuji Syuku` | Heading | Brush calligraphy |
| `Kaisei Decol` | Heading | Soft decorative serif |
| `Shippori Mincho` | Both | Refined Japanese serif |
| `Sawarabi Mincho` | Body | Plain Japanese serif |
| `Zen Kaku Gothic New` | Body | Clean Japanese sans |

### Handwritten, journal and storybook

| Value | Use as | Feel |
| --- | --- | --- |
| `Caveat` | Heading | Quick handwriting |
| `Kalam` | Both | Neat handwriting |
| `Patrick Hand` | Body | Readable handwriting |
| `Homemade Apple` | Heading | Loose cursive |
| `Cedarville Cursive` | Heading | Light, personal cursive |
| `La Belle Aurore` | Heading | Old letter, cursive |
| `Dancing Script` | Heading | Lively script |
| `Great Vibes` | Heading | Formal wedding script |
| `Amatic SC` | Heading | Tall, hand-drawn capitals |

### Cosy and playful

| Value | Use as | Feel |
| --- | --- | --- |
| `Fraunces` | Both | Soft, old-style, friendly |
| `Fredoka` | Heading | Rounded, cartoon |
| `Baloo 2` | Heading | Chunky, friendly |
| `Sniglet` | Heading | Bubbly |
| `Comfortaa` | Both | Rounded geometric |
| `Quicksand` | Body | Light, rounded |
| `Nunito` | Body | Rounded, warm |

### Serif body fonts

For long text: handbooks, lore, anything meant to read like a printed
rulebook.

| Value | Use as | Feel |
| --- | --- | --- |
| `EB Garamond` | Body | Classic book Garamond |
| `Crimson Pro` | Body | Literary, compact |
| `Lora` | Body | Warm, contemporary |
| `Spectral` | Body | Elegant, screen-friendly |
| `Bitter` | Body | Slab, sturdy |
| `Vollkorn` | Body | Dark, robust |
| `Cardo` | Body | Scholarly, classical |
| `Sorts Mill Goudy` | Body | Old-style, bookish |
| `Gentium Book Plus` | Body | Wide language support |
| `Newsreader` | Body | Editorial, newspaper |
| `PT Serif` | Body | Plain, dependable |
| `Merriweather` | Body | Sturdy, very readable on screen |

### Sans body fonts

Neutral fonts that carry long text without competing with a decorative
heading.

| Value | Use as | Feel |
| --- | --- | --- |
| `Inter` | Body | Neutral, modern interface |
| `IBM Plex Sans` | Body | Technical, crisp |
| `Work Sans` | Body | Friendly, open |
| `Barlow` | Body | Slightly condensed |
| `Karla` | Body | Quirky grotesque |
| `Rubik` | Body | Soft, rounded corners |
| `Source Sans 3` | Body | Clean, very legible |
| `Public Sans` | Body | Plain, official |
| `Archivo` | Body | Sturdy grotesque |
| `Manrope` | Body | Modern geometric |
| `Nunito Sans` | Body | Rounded, gentle |
| `Alegreya Sans` | Body | Humanist, pairs with Alegreya |

### Monospace

Reads as terminal, ledger or machine output. Good for a technical or
in-world computer setting; tiring as body text in a narrative one.

| Value | Use as | Feel |
| --- | --- | --- |
| `IBM Plex Mono` | Both | Technical, clean |
| `JetBrains Mono` | Both | Modern code |
| `Space Mono` | Both | Retro-future |
| `Fira Code` | Both | Programmer |
| `Cousine` | Body | Plain mono |
| `Share Tech Mono` | Both | Sci-fi readout |
| `Overpass Mono` | Both | Signage mono |
