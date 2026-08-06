# First Response Tree & Land Services — website

Live site: **https://first-response-tree.netlify.app**
(see "Finish putting it live" below if that link isn't working yet)

Plain HTML, CSS and one small JavaScript file. No build step, no framework,
nothing to install. Whatever is sitting in the `photos/` and `videos/` folders
is what shows up on the site.

---

## The short version: how to add photos and videos

1. Get your files into the right **format** (JPG for photos, MP4 for videos).
2. Give them the right **name** (`job-01.jpg`, `video-1.mp4`, etc.).
3. Drop them into the `photos/` or `videos/` folder on GitHub.
4. The site updates itself a minute later.

That's it. There is no code to edit.

---

## Step 1 — Formats

Your files in the Google Drive **Bosley** folder will not work as they are:

| What's in Bosley | Works on a website? | What to do |
|---|---|---|
| `IMG_8223.heic` and other `.heic` | **No** — browsers can't open HEIC | Convert to JPG |
| `.MOV` files (4 of them, 13–66 MB) | **Unreliable** — and far too big | Convert to MP4, shrink |
| `View recent photos.png` (4–5 MB) | Yes, but very slow to load | Shrink to under 1 MB |
| `IMG_5054.PNG` (248 KB) | Yes, fine as-is | Just rename it |

### Turning iPhone photos into JPG

Pick whichever is easiest for you:

- **Stop the problem at the source.** On the iPhone: *Settings → Camera →
  Formats → Most Compatible*. Every photo you take from then on is a JPG.
- **For photos you already have.** Open the photo, tap **Share**, and email it
  to yourself. iPhone converts it to JPG on the way out. Save the one that
  arrives in your inbox.
- **On a computer.** Mac: open the photo in Preview → *File → Export* → choose
  JPEG. Windows: open in Photos → *Save as* → JPG.
- **In a browser.** [cloudconvert.com](https://cloudconvert.com/heic-to-jpg) —
  drop the files in, download JPGs. Free for a handful at a time.

### Turning `.MOV` videos into MP4

Use [cloudconvert.com/mov-to-mp4](https://cloudconvert.com/mov-to-mp4) (free,
nothing to install). Before you hit convert, open the wrench/settings icon and set:

- **Video codec:** H.264
- **Resolution:** 1080p (or 720p — smaller and still looks good on a phone)
- **CRF / quality:** 26

That takes a 60 MB clip down to roughly 8 MB. Aim for **under 15 MB and under
30 seconds** per clip — long clips make people leave before they load.

### Shrinking big photos

Anything over about 1 MB should be shrunk, or the site crawls on cell service.
[squoosh.app](https://squoosh.app) does it in the browser: drag the photo in,
set the size to about 1600px wide, download.

---

## Step 2 — Names

The site looks for these **exact** file names.

### `photos/`

| File name | Where it shows up |
|---|---|
| `hero.jpg` | the big photo across the top of the home page |
| `owner.jpg` | photo of you / the crew, on the About page |
| `fleet.jpg` | the equipment lineup, on the About page |
| `job-01.jpg` | first photo in the gallery |
| `job-02.jpg` | second photo |
| `job-03.jpg` … | keep counting up — as many as you want |

Number the job photos **in order with no gaps**. `job-01`, `job-02`, `job-03`.
If you skip from `job-02` to `job-07`, the site stops looking after `job-02`.

`.jpg`, `.jpeg`, `.png` and `.webp` all work. `.heic` does not.

### `videos/`

| File name | Where it shows up |
|---|---|
| `vertical.mp4` | the tall clip on the home page — plays by itself when someone scrolls to it |
| `video-1.mp4` | "Takedown over the shop" — Groesbeck, Limestone County |
| `video-2.mp4` | "Grapple loading brush" — Franklin, Robertson County |
| `video-3.mp4` | "Pasture knocked back" — Centerville, Leon County |
| `video-4.mp4` | "Stump grinder working" — Mexia, Limestone County |

Portrait/vertical clips fit these slots best. Any slot with no file just reads
"Video coming soon" — the page still looks finished, so add them whenever.

Those four captions are made up as examples. If a clip is actually something
else, search `index.html` for the caption text and change it.

---

## Step 3 — Uploading

1. Go to https://github.com/alexxceja44-dev/First-Response-tree
2. Click the **`photos`** folder (or **`videos`**).
3. **Add file → Upload files**, then drag your renamed files in.
4. Scroll down, click **Commit changes**.

The site rebuilds on its own and the new photos are live in about a minute.

To **remove** a photo, open it in that folder and use the trash-can icon.
To **replace** one, upload a new file with the same name.

---

## What's in here

```
index.html      the whole site — home, our work, service area, about, contact
map.html        the service-area map (shown in a frame on two pages)
thanks.html     what people see after sending the quote form
assets/
  site.js       page switching, photo gallery, video playback, the lightbox
  logo.png      crossed-chainsaws mark
  leaflet.js    the map library
  fonts/        Big Shoulders Display, Oswald, Barlow
photos/         your photos          <- you add files here
videos/         your videos          <- and here
netlify.toml    hosting settings
```

Everything on the site — the phone numbers, the county lists, the service
descriptions — lives in `index.html` as plain text. Search for the words you
want to change and change them.

---

## The quote form

The "Or send us a photo" form is wired to **Netlify Forms**. Someone fills it
in, it lands in your Netlify dashboard, and they get sent to `thanks.html`.
It takes name, phone, address/county, a description, and photo or video
attachments.

**One thing to switch on:** Netlify does not email you by default. Go to
*Netlify → your project → Forms → Form notifications → Add notification →
Email notification*, and put in `firstresponsetreelandservices@gmail.com`.
Otherwise submissions pile up in the dashboard and nobody sees them.

The free plan covers 100 submissions a month.

---

## Finish putting it live

The Netlify project already exists — it just needs to be pointed at this repo.
This is a one-time, two-minute job:

1. Sign in at https://app.netlify.com (use the Google account
   `alexxceja44@gmail.com` — that's the one the project was made under).
2. Open the **first-response-tree** project:
   https://app.netlify.com/projects/first-response-tree
3. **Project configuration → Build & deploy → Link repository**.
4. Choose **GitHub**, authorise it, and pick
   `alexxceja44-dev/First-Response-tree`.
5. Branch: `claude/tree-trimming-website-launch-y8mukm` (or `main` once this is
   merged). Build command: **leave empty**. Publish directory: **`.`**
6. **Deploy.**

From then on, every file you drop into `photos/` or `videos/` on GitHub goes
live automatically.

### A real web address

`first-response-tree.netlify.app` works fine, but something like
`firstresponsetree.com` looks better on a truck door. Buy one (~$12/year at
Namecheap, Cloudflare or Porkbun), then in Netlify go to *Domain management →
Add a domain* and follow the steps. HTTPS is set up for you.

---

## Notes for whoever works on this next

- The site is a single HTML file with five `<section data-page="...">` blocks;
  `assets/site.js` shows one at a time based on the URL hash (`#work`,
  `#about`, …). Deep links and the back button both work.
- Nearly every element carries an inline `style` attribute — that's inherited
  from the design tool this came out of. Any CSS in the `<style>` block that
  needs to override one of those has to use `!important`. The mobile rules do.
- The gallery is discovered at runtime: `site.js` requests `photos/job-01`,
  `job-02`, … until four numbers in a row come back empty. Missing photos are
  removed from the layout rather than left as broken tiles, which is what lets
  the owner add photos without touching any code.
- The map (`map.html`) uses Leaflet with OpenStreetMap tiles. The town and
  county coordinates are a plain array at the bottom of that file.
