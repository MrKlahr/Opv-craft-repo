# The Studio

The Studio is your personal media library. Every image, video and music
track you make or upload anywhere in Craft lands there: art for a
character, a scene picture from a game, a map background, a song for a
world. You can also make new media in the Studio itself, without opening a
project, and pull anything in it into your worlds later.

## How it is used

- **One library per person.** The Studio is yours alone. Media lands in the
  library of whoever made or paid for it, so a scene video another player
  makes in your game goes to their Studio, not yours.
- **Everything is saved twice.** Media made inside a project or game is
  stored with that world and copied into your Studio, tagged with the world
  it came from. Removing it from the world keeps the Studio copy, and
  deleting it from the Studio leaves the world's copy alone.
- **Media made by agents counts too.** Pictures Orbit, the GM or the CLI
  make for your files and maps are saved to your Studio like your own.
- **Sorting and finding.** The library shows images, videos and music,
  newest first. You can search prompts and titles, sort by oldest, group by
  day, source or kind, and filter by kind, by "Characters" and "Locations"
  (art made for files of those types), and by the project or game it came
  from. Media made before kinds and sources were tracked may have neither.

`craft image generate`, `craft image expressions`, `craft image cutouts`
and `craft image upload` save into the creator's Studio as well as the
project. `craft vn assets` lists their finished
Studio music for a visual novel. No command lists Studio images or videos.

## What the kinds mean

Each image and video carries a kind: the part of Craft that made it.
Music has no kind. Kinds marked "no" stay on the media but aren't offered
as filters.

| Kind | Stored as | What it is | Media | A filter |
|---|---|---|---|---|
| Studio | `studio` | Made in the Studio itself, not for any project or game. | images, videos | no |
| Uploads | `upload` | Your own file, uploaded in the Studio, an image picker or with the CLI. | images, videos | yes |
| Scenes | `scene` | A scene picture or video made during play. | images, videos | yes |
| Character Expressions | `expression` | A character's expression (the same character in another mood), or an expression's video. | images, videos | yes |
| Character Cutouts | `cutout` | A character's art with its background removed, for placing over a scene. | images | yes |
| File Art | `file_image` | Art made for a file: an image field or page cover, by you, Orbit, the GM or the CLI. | images | yes |
| Project Covers | `cover` | A project's or game's cover. | images | yes |
| GM portraits | `gm_portrait` | The portrait of a world's Game Master. | images | no |
| Maps | `map` | A map's background, or the map of an area inside a place. | images | yes |

## Making media in the Studio

The Studio's generate bar makes three types of media. Each one costs
energy, or credits if you choose to pay with them (see
[Energy and credits](.craft/instructions/energy-and-credits.md)). Every model shows its price
before you generate, so you can try ideas on a cheap model and keep the
best one for finished art.

- **Images.** Describe a picture to make one. Attach images to change what
  the bar does: edit an image from a prompt, combine several images into
  one (at least two, at most 4), or
  remove an image's background to get a transparent PNG.
- **Videos.** Describe a clip to make one, or attach a still image to
  animate it. Models differ in clip length, resolution, aspect ratio and
  price. Open an image and choose to make a video to start from it.
- **Edits to a video.** Open a video and describe a change. A video edit
  bills per second of the clip you edit, so an uploaded clip whose length
  couldn't be read can't be edited.
- **Music.** Describe the genre, mood and instruments, and pick
  "Lyria 4", "Lyria 3.5" or "ElevenLabs Music 2.5", a length, and whether it's instrumental.
  A prompt can be up to
  10,000 characters with Lyria 4, 4,900 with Lyria 3.5 and 4,100 with ElevenLabs Music 2.5, and you can attach up to
  1 image to steer the mood (Lyria
  3.5 reads it). New tracks are named and tagged with the scenes they fit and how they feel.
- **Edits to a music track.** Open a track and describe a change ("make it
  a string quartet", "swap the drums for hand percussion"). Lyria 4 remakes
  it and keeps its length, and the edit is saved as a new track beside the
  original. It can only edit instrumental tracks for now: a track with
  singing, speech or humming is turned down, and so are some instructions
  (word the edit differently). You aren't charged for an edit turned down.
  An edit's details name the track it was made from: click the name to
  open that track.

Open any item to see its prompt, model and source, give it a title, edit
it again, download it or delete it. A music track can also have a genre,
a cover image and the tags the GM plays it by
([Music](.craft/instructions/music.md)).

## Uploading your own

Uploading is free. Uploads are tagged as Uploads.

One person can upload 300 files a day, or
3,000 with a subscription. Everything they
upload anywhere in Craft counts.

| Media | Formats | Largest file |
|---|---|---|
| Images | PNG, JPEG, WebP, GIF | 20 MB |
| Videos | MP4, WebM | 25 MB |

A video's length is measured when it is uploaded, because video edits
bill by it.

## Using Studio media in a world

- **Images.** To put a Studio picture on a character, a location, a map, a
  layout or a visual novel page, have the creator pick it in the app with **Add from Studio** on that image field (or **Studio** under a map's background), then `craft pull`. The picker has the
  same search and filters as the Studio. Studio images also work as
  reference images when you generate a new one.
- **Music.** A world's Music place, and a game's music editor, can bring
  in tracks from your Studio, or make a new one there and then. Tracks made
  there are saved to your Studio too.
- **Videos.** Visual novels and creation flows can use Studio videos.
  Anywhere else, download them.

## Sharing and downloading

- **A share link** shows one item. Anyone with the link can view it, and
  it isn't listed anywhere. Everything else stays private.
- **To take a shared link down**, delete the item. There is no way to make
  it private again.
- **Downloads** are saved under the item's title. Select several items to
  download or delete them together.

## Doing it well

- **Give keepers a title.** Titles are searchable and become the download's
  file name.
- **Use the source filter to reuse a world's art.** Everything a world
  made sits under its name, ready to pick for another world.
- **Delete with care.** Deleting from the Studio can't be undone, and it
  also ends any shared link to the item.

## Mistakes

- **Expecting a delete to clean up a world.** Deleting from the Studio
  leaves the picture on every file that uses it. Change those files too.
- **Looking in your Studio for another player's media.** A scene picture
  or video lands in the Studio of the player who made it.
- **Uploading an unsupported format or a large file.** It is refused.
  Check the formats and sizes above first.
