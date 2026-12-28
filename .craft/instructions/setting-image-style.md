# Setting a world's image style

Every picture generated in a world is shaped by two pieces of text, set
once, so a prompt only has to say what the picture shows. Each has its
own job, and keeping them to it is what makes a world's pictures look
like one world.

## Two layers

- **The art direction, for the whole world.** One short paragraph on
  how everything looks: the art style, the medium and brushwork, line,
  palette, light and mood. "Hand-drawn anime with soft painterly
  backgrounds, gentle muted colors and a wistful mood." It belongs to the
  project ([art direction](.craft/instructions/project.md#art-direction)).
- **A file type's style, for that type's pictures.** What is particular
  to pictures of that type: the framing, the background, what is in the
  shot. It says nothing about the look, which the art direction already
  gives.

| Type | Its style says | Not |
|---|---|---|
| Characters | "Head-and-shoulders portrait, facing the viewer, plain background" | "anime style" |
| Items | "The object alone, centered, on a solid black background" | "bold flat shapes" |
| Places | "Wide establishing shot of the place, no people in the foreground" | "warm sunset palette" |
| Creatures | "Full body in an action pose, simple background" | "painterly" |
| Abilities | "One bold symbol, centered, as an icon" | "two-tone palette" |

Both go into every picture of the type: the art direction first, then
the type's style. A location's map is the exception: it takes the art
direction alone, framed as a map at its scale, so a Places style about
the cover shot never reaches it. When both describe a look, the model can't follow
both, so some pictures come out in one and some in the other. A type's
style that stays on framing never fights the art direction.

A type can also hold a reference image, a picture whose art style (not
its subject) its pictures copy, and a location type a second one for
its maps ([reference images](.craft/instructions/images--generating.md#reference-images)).
Use one when words don't pin the look down.

## Setting them, in order

1. **The art direction first.** Write it from the creator's words, or
   from the premise: a world based on a book, show or game takes its
   look from that source.
2. **Then each type that gets pictures.** Read its style. Rewrite one
   that describes a look into framing only, clear one that only repeats
   the look, and add framing where the type's pictures need it (an
   icon, a headshot). Types whose files never get pictures can be left
   alone.
3. **Then try a few pictures** before a batch: one of each type that
   matters, so a style that fights shows up on three pictures, not
   thirty.

Changing either later restyles nothing that was already made. Pictures
made before the change keep their old look until they are made again.

## A world from a game system

A world started from a game system often has the system's look written
into every type's style ("Fantasy digital art, lineless, bold flat
shapes… these exact colors"). When the world gets its own art
direction, those styles pull its pictures back to the system's look.
Change the art direction, then rewrite each type's style to framing
only, keeping what it says about the shot and dropping what it says
about the look.

## Where they are

The art direction is `settings.imageStyleInstructions` in
`.craft/project.json`. A type's style is `imageStyleInstructions` in
`.craft/file-types/<slug>.json`, pushed with `craft push
--include-types`.

Each is at most 5,000 characters.

## Mistakes

- **The look in a type's style.** It fights the art direction, and the
  pictures split between the two.
- **Framing in the art direction.** "Portrait, plain background" in the
  art direction puts every place and item in a portrait frame.
- **Types before the art direction.** A type's style written to make up
  for a missing art direction carries a look the art direction will
  later fight.
- **A batch before a test.** Thirty pictures made in a style that splits
  cost thirty pictures to redo.
