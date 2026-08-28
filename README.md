# First Response Tree & Land Services — website

The day-to-day manual: adding photos, changing the wording, and looking after
the quote form.

**If the site isn't online yet, read `HANDOFF.md` first** — that covers signing
up for hosting and getting it on the internet.

Plain HTML, CSS and one small JavaScript file. No build step, no framework,
nothing to install. Whatever is sitting in the `photos/` folder is what shows
up on the site.

---

## The short version: how to add photos

1. Get your photos into the right **format** — JPG.
2. Give them the right **name** — `job-01.jpg`, `job-02.jpg`, and so on.
3. Put them in the `photos/` folder.
4. Re-upload the site (see "Publishing your changes" at the bottom).

There is no code to edit.

---

## Step 1 — Formats

Photos straight off a phone usually **will not work** on a website until
they're converted:

| What you've probably got | Works on a website? | What to do |
|---|---|---|
| `.heic` photos (iPhone default) | **No** — browsers can't open HEIC | Convert to JPG |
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
photo attachments.

**Netlify does not email you by default.** Turn it on:
*Netlify → your project → Forms → Form notifications → Add notification →
Email notification*, and enter the business email address. Otherwise
submissions pile up where nobody sees them.

The free plan covers 100 submissions a month.

It asks for name, email, phone, address/county, what needs doing, and photos.
Only name and email have to be filled in.

### About the photo attachments

A photo straight off a phone is 3–5 MB, which is slow to send on the signal
you get out on a county road and much bigger than anyone needs to look at a
tree. So the site **shrinks each photo in the sender's browser before it goes
anywhere** — a 5 MB photo lands as roughly 300 KB, with no visible difference
on screen. Nothing is installed and nothing is uploaded twice.

- Up to **4 photos** per message. Past that it keeps the first 4 and says so.
- **Video is not accepted.** Clips off a phone are 20–60 MB and will not go
  through a form. Anyone who picks one gets told to text it to the number
  instead, right there on the page, rather than sending it into a void.
- The little line under the picker shows what is attached and how big it is,
  so the sender can see it worked.

If quote requests ever outgrow the free plan's monthly allowance, the fix is
either Netlify's paid Forms tier or pointing the form at a free service like
Formspree — the form markup would barely change.

---

## If you change the web address

The site names its own address in a few places — the one Google treats as
official, and the preview card that appears when someone shares the link on
Facebook or by text. Run `python3 set-domain.py yourdomain.com` in the
website folder, then re-upload. `HANDOFF.md` covers it in full.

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
set-domain.py   points the site at your web address once you buy one
index.html      the whole site — home, our work, service area, about, contact
map.html        the service-area map (shown in a frame on two pages)
thanks.html     what people see after sending the quote form
assets/
  site.js       page switching, photo gallery, the lightbox
  logo.png      crossed-chainsaws mark
  leaflet.js    the map library
  fonts/        Big Shoulders Display, Oswald, Barlow
photos/         photos go here          <- you add files here
netlify.toml    hosting settings
robots.txt      lets Google index the site
sitemap.xml     lists the pages for Google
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
