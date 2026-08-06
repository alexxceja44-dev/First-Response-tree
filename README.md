# First Response Tree & Land Services — website

The day-to-day manual: adding photos and videos, changing the wording, and
looking after the quote form.

**If the site isn't online yet, read `HANDOFF.md` first** — that covers signing
up for hosting and getting it on the internet.

Plain HTML, CSS and one small JavaScript file. No build step, no framework,
nothing to install. Whatever is sitting in the `photos/` and `videos/` folders
is what shows up on the site.

---

## The short version: how to add photos and videos

1. Get your files into the right **format** — JPG for photos, MP4 for videos.
2. Give them the right **name** — `job-01.jpg`, `video-1.mp4`, and so on.
3. Put them in the `photos/` or `videos/` folder.
4. Re-upload the site (see "Publishing your changes" at the bottom).

There is no code to edit.

---

## Step 1 — Formats

Photos and videos straight off a phone usually **will not work** on a website
until they're converted:

| What you've probably got | Works on a website? | What to do |
|---|---|---|
| `.heic` photos (iPhone default) | **No** — browsers can't open HEIC | Convert to JPG |
| `.MOV` videos (iPhone default) | **Unreliable**, and usually far too big | Convert to MP4, shrink |
| Screenshots, 4–5 MB `.png` | Yes, but very slow to load | Shrink to under 1 MB |
| `.jpg` under 1 MB | Yes, perfect | Just rename it |

### Turning iPhone photos into JPG

Whichever is easiest:

- **Stop the problem at the source.** On the iPhone: *Settings → Camera →
  Formats → Most Compatible*. Every photo taken from then on is a JPG.
- **For photos you already have.** Open the photo, tap **Share**, email it to
  yourself. The iPhone converts it to JPG on the way out — save the one that
  arrives in your inbox.
- **On a computer.** Mac: open in Preview → *File → Export* → JPEG.
  Windows: open in Photos → *Save as* → JPG.
- **In a browser.** [cloudconvert.com](https://cloudconvert.com/heic-to-jpg) —
  drop the files in, download JPGs. Free for a handful at a time.

### Turning `.MOV` videos into MP4

Use [cloudconvert.com/mov-to-mp4](https://cloudconvert.com/mov-to-mp4) — free,
nothing to install. Before hitting convert, open the wrench/settings icon:

- **Video codec:** H.264
- **Resolution:** 1080p, or 720p to make it smaller — still looks good on a phone
- **CRF / quality:** 26

That takes a 60 MB clip down to roughly 8 MB. Aim for **under 15 MB and under
30 seconds** per clip. Long clips make people give up before they load.

### Shrinking big photos

Anything over about 1 MB should be shrunk, or the site crawls on cell service.
[squoosh.app](https://squoosh.app) does it in the browser: drag the photo in,
set the width to about 1600px, download.

---

## Step 2 — Names

The site looks for these **exact** file names.

### `photos/`

| File name | Where it shows up |
|---|---|
| `hero.jpg` | the big photo across the top of the home page |
| `owner.jpg` | photo of the owner / crew, on the About page |
| `fleet.jpg` | the equipment lineup, on the About page |
| `job-01.jpg` | first photo in the gallery |
| `job-02.jpg` | second photo |
| `job-03.jpg` … | keep counting up — as many as you want |

Number the job photos **in order with no gaps**: `job-01`, `job-02`, `job-03`.
If you skip from `job-02` to `job-07`, the site stops looking after `job-02`.

`.jpg`, `.jpeg`, `.png` and `.webp` all work. `.heic` does not.

### `videos/`

| File name | Where it shows up |
|---|---|
| `vertical.mp4` | the tall clip on the home page — plays by itself when someone scrolls to it |
| `video-1.mp4` | captioned "Takedown over the shop" — Groesbeck, Limestone County |
| `video-2.mp4` | captioned "Grapple loading brush" — Franklin, Robertson County |
| `video-3.mp4` | captioned "Pasture knocked back" — Centerville, Leon County |
| `video-4.mp4` | captioned "Stump grinder working" — Mexia, Limestone County |

Portrait/vertical clips fit these slots best. Any slot with no file just reads
"Video coming soon", so the page still looks finished — add them whenever.

Those four captions are examples, not real jobs. To change one, open
`index.html` in any text editor, search for the caption text, and type over it.

---

## Changing the wording

Everything on the site — phone numbers, counties, service descriptions, the
About text — is plain text inside `index.html`. Open it in any text editor
(TextEdit, Notepad, VS Code), use Find to search for the words you want to
change, type over them, and save.

**Before handing the web address out, check these:**

- Both phone numbers: `(979) 906-8627` and `(936) 348-1553`
- The email: `firstresponsetreelandservices@gmail.com`
- The counties listed: Limestone, Leon, Falls, Robertson, Brazos

Phone numbers appear in a few places each (the header, the hero, the footer,
the tap-to-call bar), so use Find twice and make sure you've caught them all.
They're written two ways — `19799068627` in the tap-to-call links and
`(979)-906-8627` in the visible text — so search for both.

---

## The quote form

The "Or send us a photo" panel is wired to **Netlify Forms**. Someone fills it
in, the message lands in the Netlify dashboard, and they get sent to a
thank-you page. It collects name, phone, address/county, a description, and
photo or video attachments.

**Netlify does not email you by default.** Turn it on:
*Netlify → your project → Forms → Form notifications → Add notification →
Email notification*, and enter the business email address. Otherwise
submissions pile up where nobody sees them.

The free plan covers 100 submissions a month.

---

## Publishing your changes

**If the site was put up by dragging the folder onto Netlify:** go to your
Netlify project → **Deploys**, and drag the whole website folder onto the page
again. About 30 seconds.

**If the site is connected to GitHub:** open the `photos` folder on GitHub,
**Add file → Upload files**, drag the new photos in, and **Commit changes**.
The site updates itself in about a minute.

Either way, **keep the folder on your computer** — it's the master copy.

---

## What's in here

```
HANDOFF.md      how to get the site online (read that first)
README.md       this file
index.html      the whole site — home, our work, service area, about, contact
map.html        the service-area map (shown in a frame on two pages)
thanks.html     what people see after sending the quote form
assets/
  site.js       page switching, photo gallery, video playback, the lightbox
  logo.png      crossed-chainsaws mark
  leaflet.js    the map library
  fonts/        Big Shoulders Display, Oswald, Barlow
photos/         photos go here          <- you add files here
videos/         videos go here          <- and here
netlify.toml    hosting settings
robots.txt      lets Google index the site
```

---

## Notes for whoever works on this next

- Single HTML file with five `<section data-page="...">` blocks;
  `assets/site.js` shows one at a time based on the URL hash (`#work`,
  `#about`, …). Deep links and the back button both work.
- Nearly every element carries an inline `style` attribute — inherited from the
  design tool this came out of. Any CSS in the `<style>` block that overrides
  one of those needs `!important`. The mobile rules do.
- The gallery is discovered at runtime: `site.js` requests `photos/job-01`,
  `job-02`, … until four numbers in a row come back empty. Missing photos are
  removed from the layout rather than left as broken tiles — that's what lets
  the owner add photos without touching any code.
- The map (`map.html`) uses Leaflet with OpenStreetMap tiles. Town and county
  coordinates are a plain array at the bottom of that file.
- There is no build step. Edit a file, re-upload the folder, done.
