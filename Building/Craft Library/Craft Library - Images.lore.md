---
name: Craft Library - Images
$craft:
  referenceId: 01a26952-10a0-7349-84e7-90ba0e2a4518
  settings:
    contextVisibility: hidden
---

Craft rules for picture fields, generating, uploading and expressions. Which tool this world uses for which picture is in Craft Library - Files and Pushing.

- No picture is the field left out or `{}`, never null. Every URL in it must be on Craft's media host: another site or a `data:` URL is refused, and an invented Craft URL saves but shows nothing. After setting a picture, open its URL.
- A picture still marked as generating after 10 minutes counts as dead, and the slot shows empty. Start it again.
- Generating from the CLI works only after the owner turns on Allow image generation (Settings, Integrations, Craft CLI card); spending credits needs Allow credit spending too. Stop on `rate_limited` or `insufficient_balance`.
- Generating limits: 200 pictures per rolling 24 hours across all projects, and as many again for expressions and cutouts; 3 reference pictures each; a prompt of 5,000 characters.
- `craft image upload` stores a still WebP of at most 4096 px a side. An animated file becomes a video with a still. Pixel measures taken on the original file can be off after the upload: measure the hosted picture.
- Art direction and a type's `imageStyleInstructions` are cut at 5,000 characters each. `craft image generate --for <path>` uses the file's type style instead of the project's; without `--for` the project's applies; `--no-style` sends the prompt alone. Changing a style changes no picture already made.
- A location type's style also styles its maps. A look for maps only belongs in the map background reference picture, which is set in the app.
- Expressions: only character types have them, at most 16 a type, each name once. `craft image expressions <path>` on a pushed file prints a plan and the cost; `--yes` starts it, `--missing-only` fills gaps; then `craft pull`. After a new main portrait the old expressions show the old face: make them again.
- A turn sends the GM only the names of the expressions, never their description or instruction. An expression with its own moment therefore needs that moment in a text the GM reads: `signature` (the 14th state) is each character's own trademark look, and the first sentence of their speech_manner names when ("Every line to a woman he greets, serves or flirts with is written **Sanji** (signature): hearts in his eyes."). First, because Do First repeats only the first 200 characters. Without a picture for it the usual one shows. A new one needs that sentence and a variation named signature, nothing else.
