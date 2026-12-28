# Energy and credits

Most of what Craft does runs on AI models, and those cost money to run.
Craft meters that use in two currencies. **Energy** comes with a
subscription: a fresh allowance every day. **Credits** are bought (or
earned) and never expire. Core models, a set of capable, affordable text
models, are free up to a daily amount on every plan and unlimited on Plus
and above. Creators earn credits back when other people play their worlds.

You can't see the balance, the plan or the usage history. When
the creator asks how much is left, send them to the Usage page in the
app's Settings. Quote prices from the tables below, never from memory,
and say that turn prices are typical ranges, not quotes.

## How it is used

- **Energy** refills every day at midnight Pacific time. Each plan gets a
  daily amount (see Plans below). Energy you don't use goes into a
  rollover bank, which holds up to a share of one day's energy. A charge
  takes today's energy first, then the bank.
- **Credits** are bought in packs, received as tips, paid out as creator
  earnings, or given by Craft as a promotion. They never expire and can be
  spent on anything energy can, plus dice skins and profile cosmetics.
- **You pick which one pays.** The model picker, in a game and in Orbit's
  chat box, has an Energy / Credits switch, and the studio and image
  dialogs have one too. It is one setting, remembered in your browser, and
  it covers text turns, pictures and narration. It goes back to energy at
  midnight Pacific, when energy refills, so credits aren't spent by mistake
  on a fresh day.
- **Nothing switches for you.** If the side you picked can't cover a turn,
  the turn is refused with what it needs; switch sides or buy credits.
  When the turn is already running, it finishes even if it costs a little
  more than was left. When the balance covers only part of a batch of
  pictures, which ones start first:
  [images](.craft/instructions/images.md#when-a-picture-doesn-t-appear).
- **Core models** (GPT-6 Luna, Muse Ember 1.1, DeepSeek V4.1 Flash 1017, GLM 5.3 Flash, MiMo V2.6 Flash and Qwen4 35B) cost nothing on Plus and
  above. On Free and Starter a daily number of Core turns is free, and
  after that they cost energy or credits like any model. The daily number
  isn't published and can change. Free Core turns are used first,
  whichever side the switch is on.
- **The free plan has no daily energy.** A free account plays on its free
  Core turns and on credits. Without credits it can use only Core models
  and the free image model.
- **A game's owner pays** for the game's turns, the GM's pictures and
  narration, on the owner's plan and balance, including rounds with
  friends. A paid character portrait bills the person who asked for it.
- **Orbit bills the person using it**, for its replies, its subagents and
  any pictures it makes.

Your own tokens don't touch Craft energy. What does: image generation
through the CLI, which is off until the creator turns on image generation
on the Craft CLI card in the app's Settings, under Integrations. It spends
energy by default; `--credits` spends credits, only when the creator has
also turned on credit spending on that card and has told you to. The free
image model is not free through the CLI, and a free account has no
energy, so it can generate only with credits. `craft image expressions`
and `craft image cutouts` print an estimated cost before they run; nothing
is generated without `--yes`. If a command fails for balance, stop and
tell the creator; don't retry or switch to `--credits` on your own.

## What a game costs

- **Turns.** Each GM reply is charged on the game's text model. The
  charge covers everything the GM does in that turn: looking things up,
  rolling, updating records and trackers, and making new files, even when
  part of that work runs on another model. Work the GM finishes after the
  reply can show as a second line in your usage. When a Core turn is free,
  all of it is free. Bigger worlds and longer games send more to the
  model, so turns cost more.
- **Memory.** The GM's summaries of the story so far, which let it keep a
  long game in mind, cost nothing.
- **Pictures.** With the image bank on (the default), every picture the
  GM adds is free. With it off, each picture is charged on the game's
  image model, except the free image model, which is free in play. A
  scene picture you ask for is always charged.
- **Character portraits.** Each person gets 3
  free character portraits a day (the count resets at midnight UTC). A
  portrait past that, or on a model you pick, is charged.
- **Reading aloud.** Narration is charged by the number of characters
  read. The narration setting shows the price.

## Plans

| Plan | Price a month | Daily energy | Rollover bank holds up to | Core models |
|---|---|---|---|---|
| Free | $0 | None | None | Limited usage of Core models |
| Starter | $19.99 | 100 | 20 (20% of a day) | Increased usage of Core models |
| Plus | $39.99 | 200 | 60 (30% of a day) | Unlimited Core model usage |
| Pro | $59.99 | 300 | 120 (40% of a day) | Unlimited Core model usage |
| Max | $99.99 | 500 | 250 (50% of a day) | Unlimited Core model usage |
| Ultra | $199.99 | 1,000 | 500 (50% of a day) | Unlimited Core model usage |

Plans also set project and game slots; see [Limits](.craft/instructions/limits.md).

## Credit packs

| Pack | Price | Credits you get |
|---|---|---|
| 1,000 Credits | $9.99 | 1,000 |
| 2,000 Credits | $19.99 | 2,050 (50 bonus) |
| 5,000 Credits | $49.99 | 5,150 (150 bonus) |
| 10,000 Credits | $99.99 | 10,400 (400 bonus) |
| 20,000 Credits | $199.99 | 21,500 (1,500 bonus) |

## Picking a game's model

The game's text model is the model the GM runs on. It sets what each
turn costs, how well the GM writes and follows the rules, and how long
it takes to reply.

- **Where.** Before play, press the **Game settings** button in the
  lobby and open the **Text Model** tab. During a game, open **Player
  Preferences** (the sliders button beside the turn input, or the game's
  menu) and go to **Text model**.
- **Per game, in this browser.** Your pick is remembered for that game in
  the browser you made it in. A new game, or the same game on another
  device, starts on the world's recommended model (tagged
  **Recommended**) when the world has one, which the creator sets under
  **Recommended AI Model** in the world's **Settings › Game Master**.
  Without one, it starts on the model you last picked in this browser,
  or Craft's default.
  **Use world defaults** in the lobby's settings goes back to the
  recommended model. A change applies from the next turn you send.
- **The owner's plan decides.** The game's owner pays for its turns, so
  the owner's plan and balance set the prices and locks. On a free
  account with the switch on Energy, only Core models can be picked, and
  a turn on any other model is refused. Switch to Credits to use the
  others.
- **Reading the list.** Each model shows its price per turn, in energy or
  credits as the switch is set, and an Intelligence rating. Filters narrow
  the list to Core, Low cost or Vision models, and older models are
  folded away under legacy models. A model tagged **Slow** is smart but
  can be very slow to reply; one tagged **Expensive** costs many times
  more than most, and a single turn can drain a day's energy or credits.
  Picking either asks you to confirm.
- **Why a turn is slow.** The model matters most: a Slow model takes
  longer on every turn. Bigger worlds and longer games also give the model
  more to read each turn.
- **Pictures.** When the owner's account can't use the picked image model,
  the GM's pictures use the free image model for that turn instead of
  failing. See [Images](.craft/instructions/images.md#when-a-picture-doesn-t-appear).

You can't see or change the model a game runs on; send the creator to
the settings above. When they ask which model to use, or say the GM is
slow, ask whether speed, writing quality or cost matters most, and point
them to the Intelligence rating, the price per turn and the Slow tag.
Judge a model by its group and tags in the table under
[text model prices](#text-model-prices) and
[how strong a model is](#how-strong-a-model-is), never from memory. Say
plainly when a model is one of the smaller ones: a Core model is weaker
than a frontier model, whatever its rating, and that is fine to say.

## Text model prices

A turn's cost depends on how much the model reads and writes. These are
typical ranges for one turn, from a small turn to a large one, in energy
or credits (they cost the same). The model picker shows the same range
beside each model. Core turns cost nothing while they are free on your
plan.

Intelligence is the same rating as in the picker, from 1 to 5. It comes
from benchmark scores, scaled so the strongest model Craft offers is a 5
and the weakest a 1.

| Model | Id | Intelligence | Energy or credits a turn | Notes |
|---|---|---|---|---|
| Qwen4 35B | `qwen4-35b-a3b` | 2.5 of 5 | 0.2–1.4 | Core |
| GPT-6 Luna | `gpt-6-luna` | 3.5 of 5 | 0.4–2.6 | Core |
| Muse Ember 1.1 | `muse-ember-1.1` | 3 of 5 | 0.4–6.1 | Core, Free until Dec 15 |
| MiMo V2.6 Flash | `mimo-v2.6-flash` | 3 of 5 | 0.4–2.4 | Core |
| DeepSeek V4.1 Flash 1017 | `deepseek-v4.1-flash` | 4 of 5 | 0.5–3.3 | Core |
| GLM 5.3 Flash | `glm-5.3-flash` | 4 of 5 | 0.6–4.6 | Core |
| Hy4 Flash | `hy4-flash` | 2.5 of 5 | 0.2–1.5 |  |
| Claude Haiku 5.5 | `haiku-5.5` | 4.5 of 5 | 0.4–2.6 |  |
| DeepSeek V4 Flash 0731 | `deepseek-v4-flash-0731` | 3.5 of 5 | 0.7–5.4 | Legacy |
| Gemma 4 31B | `gemma-4-31b` | 1.5 of 5 | 0.9–13 |  |
| Gemini 3.5 Flash Lite | `gemini-3.5-flash-lite` | 2.5 of 5 | 1.3–8.8 |  |
| MiMo V2.6 Pro | `mimo-v2.6-pro` | 4.5 of 5 | 1.3–7.1 |  |
| Minimax M4 | `minimax-m4` | 4.5 of 5 | 2.8–18 |  |
| Gemini 3.8 Flash | `gemini-3.8-flash` | 4 of 5 | 2.8–19 | 50% off, Expensive |
| GPT-6.1 Terra | `gpt-6.1-terra` | 5 of 5 | 3.6–22 | Expensive |
| Muse Spark 1.3 | `muse-spark-1.3-standard` | 3.5 of 5 | 4.5–32 |  |
| GLM 5.3 | `glm-5.3` | 4.5 of 5 | 5.2–41 | Expensive |
| DeepSeek V4 Pro 0813 | `deepseek-v4-pro-0813` | 3.5 of 5 | 5.4–52 | Expensive |
| Gemini Helium | `gemini-helium` | 5 of 5 | 5.5–33 | Expensive |
| Claude Sonnet 5.6 | `sonnet-5.6` | 5 of 5 | 7.3–45 | Expensive |
| GPT-6.1 Sol | `gpt-6.1-sol` | 4.5 of 5 | 7.3–45 | Expensive, Legacy |
| GPT-6.2 Sol | `gpt-6.2-sol` | 5 of 5 | 7.3–45 | Expensive |
| Claude Sonnet 5 | `sonnet-5` | 4 of 5 | 7.5–51 | Expensive, Legacy |
| Claude Sonnet 5.5 | `sonnet-5.5` | 4 of 5 | 7.5–51 | Expensive, Legacy |
| Kimi K3.1 Pro | `kimi-k3.1-pro` | 4.5 of 5 | 7.5–51 | Expensive |
| Grok 4.6 | `grok-4.6` | 4.5 of 5 | 7.7–68 | Expensive, Legacy |
| Grok 4.7 | `grok-4.7` | 4.5 of 5 | 7.7–68 | Expensive |
| Gemini 4 Neon | `gemini-4-neon` | 5 of 5 | 11–67 | Expensive |
| Claude Opus 5.5 | `opus-5.5` | 5 of 5 | 15–89 | Expensive, Legacy |
| Claude Opus 5.6 | `opus-5.6` | 5 of 5 | 15–89 | Expensive |
| Muse Wonder | `muse-wonder` | 4.5 of 5 | 15–89 | Expensive |
| Claude Opus 5 | `opus-5` | 5 of 5 | 19–129 | Expensive, Legacy |
| GPT-6.2 Astra | `gpt-6.2-astra` | 5 of 5 | 29–179 | Expensive, Legacy |
| GPT-6.3 Astra | `gpt-6.3-astra` | 5 of 5 | 29–179 | Expensive |

## How strong a model is

Models fall into two broad groups:

- **Smaller models:** the Core models and the others not tagged
  Expensive. They are fast and cheap, and they run a game well when its
  rules are few and plain.
- **Frontier models:** the strongest models available, tagged Expensive
  and rated at the top: Gemini 4 Neon, Gemini Helium, GLM 5.3, Claude Sonnet 5.6, Claude Opus 5.6, Kimi K3.1 Pro, Muse Wonder, GPT-6.2 Sol, GPT-6.3 Astra, GPT-6.1 Terra and Grok 4.7. They cost many
  times more a turn.

The Intelligence rating comes from benchmarks, which flatter some
smaller models: a Core model can rate 4 or 4.5. Use it to compare models
within a group. Across groups, a smaller model is weaker than a frontier
one whatever its rating, and the gap shows first where a world asks the
most:

- many long instructions, or instructions that overlap or disagree;
- strict rules about how to write: length, voice, what never to say;
- exact bookkeeping across several steps in one turn.

A frontier model follows those better, and costs more and is often
slower. Clearer instructions help every model, but they don't make a
weaker model as good as a stronger one.

## Image and media prices

Image prices are per picture. The free image model
(Sana) is free when the GM or Orbit makes a
picture and in instant file generation from the new-file dialog;
elsewhere it costs its price.

| Image model | Energy or credits a picture | Notes |
|---|---|---|
| Sana | 0.2 | Free when the GM or Orbit makes it, and in instant file generation |
| Z Image Turbo | 1 |  |
| GPT Image 2 | 2 | Scenes: +1 for each reference past the first 2 |
| GPT Image 2.5 Flare | 2 | Scenes: +1 for each reference past the first 2 |
| GPT Image 2.5 Sunburst | 2 | Scenes: +1 for each reference past the first 2 |
| GPT Image 2.6 Flare | 2 | Scenes: +1 for each reference past the first 2 |
| GPT Image 2.6 Sunburst | 2 | Scenes: +1 for each reference past the first 2 |
| Krea 2 Turbo | 3 |  |
| Muse Image 2 | 3 |  |
| Grok Imagine | 6 |  |
| Nano Banana 2 Lite | 6 |  |
| Seedream v5.5 | 9 | +3 for each reference or source image it is given |
| Nano Banana 2.1 | 14 |  |

| What | Energy or credits |
|---|---|
| Reading aloud (narration) | 2 per 1,000 characters |
| A character expression (a still picture) | 4 |
| Cutting an expression out of its background | +1 each |
| A short looping video expression | 50 |
| Music: Lyria 4 | 20 a track |
| Music: Lyria 3.5 | 20 a track |
| Music: ElevenLabs Music 2.5 | 100 for 1 min, 200 for 2 min, 300 for 3 min |

Video is priced per second of video and changes with offers. The video
picker shows the price before you generate.

## Creator earnings

Publish a world or a system, and you earn credits when other people play
it. There's nothing to sign up for.

- **Worlds** earn 1.5% of each paid GM turn in a game
  started from them.
- **Systems** earn 0.5% of each paid GM turn in a
  game of a world built on them, when someone else made that world.
- **A paid turn** is one paid with bought or earned credits, or by a
  subscriber, in energy or as a free Core turn (Craft pays the creator's
  share of those). Turns on a free account's daily Core turns, promotional
  credits, your own plays and Orbit don't count.
- **Earnings go to the project's owner.** To share them with
  collaborators, send them tips.
- **Payouts** are counted as people play and paid every Friday at midnight Pacific Standard Time (08:00 UTC).
  They land in your credits, with a notification. The Creator Earnings
  page in Settings shows the next payout, each month's earnings, which
  projects they came from, and past payouts.

## Tips

You can tip any creator credits from their profile. A tip is 10 to
100,000 whole credits (quick picks:
50, 100, 500 and 1,000), with an optional message of up to
280 characters. You can hide your name. All of a
tip goes to the creator. Tips can't be paid with promotional credits, and
you can't tip yourself.

## Seeing what you spent

The Usage page in Settings shows your energy (today's, the rollover bank)
and credits, then every charge: when, what it was for, the model, the
amount and which currency paid. The Billing page is where you subscribe,
change plan and buy credits.

## Doing it well

- **Pick the model for the game.** A Core model is right for most play.
  Save the expensive models for complex rules or when the writing matters
  most.
- **Keep the image bank on.** It makes the GM's pictures free and fast.
- **Keep always-on GM instructions lean.** They are sent with every turn,
  so long ones cost more on every turn and dilute the rest. See
  [GM instructions](.craft/instructions/gm-instructions.md).
- **Start a new Orbit chat for a new task.** A long chat sends its whole
  history with every reply.
- **Spend credits on purpose.** Leave the switch on energy unless you mean
  to use credits.

## Mistakes

- **Expecting energy on the free plan.** The free plan has no daily
  energy; it has free Core turns and whatever credits you buy.
- **Thinking the rollover bank is unlimited.** It holds up to the amount
  in the plan table, and days you don't play only fill it to that.
- **Expecting earnings from your own plays.** Plays on your own world,
  and Orbit work in it, earn nothing.
- **Expecting payouts in money.** Earnings are paid in credits.
