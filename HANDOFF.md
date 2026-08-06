# Start here — putting this site online

This is the complete website for **First Response Tree & Land Services**. It's
finished and ready to go. This page is the whole setup: what to sign up for,
and how to get it on the internet.

**Read this one first.** `README.md` is the day-to-day manual — adding photos,
changing text — for after it's live.

---

## What it costs

| | Price |
|---|---|
| Hosting the website | **Free**, forever, on Netlify's free plan |
| Quote form (up to 100 messages/month) | **Free** |
| A web address like `firstresponsetree.com` | **~$12/year** — optional |

No monthly bill. No web designer on retainer. If you skip the custom web
address, the whole thing costs nothing.

---

## What you need to create

Just one account to start:

### 1. A Netlify account — required

This is the company that will host the site. Free.

- Go to **https://app.netlify.com/signup**
- Sign up with the Google account **firstresponsetreelandservices@gmail.com**
  (click "Sign up with Google" — no new password to remember)

That's genuinely all you need to get the site on the internet.

### 2. A web address — optional, but worth it

The site works right away at a free address like
`first-response-tree.netlify.app`. That's fine, but `firstresponsetree.com`
looks better on a truck door and on a business card.

Buy one at **Cloudflare**, **Porkbun** or **Namecheap** — about $12/year.
Then follow "Getting your own web address" below.

### 3. A GitHub account — optional

Only worth it if you want the easiest possible way to add photos later.
See "The easier way to update" at the bottom. Skip it for now.

---

## Putting it live — about 5 minutes

1. Unzip the website folder somewhere you'll find it again, like your Desktop.
   You should see a folder with `index.html` inside it.
2. Sign in at **https://app.netlify.com**
3. Click **Add new project → Deploy manually**
4. **Drag the whole folder** onto the dashed box on that page. Not the files
   inside it — the folder itself.
5. Wait about 20 seconds.

The site is now live. Netlify shows you the address at the top of the page —
something like `random-words-12345.netlify.app`.

To make that address less silly: **Project configuration → Change site name**,
and put in `first-response-tree`. Now it's
`first-response-tree.netlify.app`.

---

## Turn on quote emails — don't skip this

The "Or send us a photo" form on the site collects name, phone, location, a
description and photos of the tree. **Netlify will not email you until you tell
it to.** Without this step, quote requests pile up in the dashboard where
nobody looks at them.

1. In your Netlify project, click **Forms**
2. **Form notifications → Add notification → Email notification**
3. Email address: **firstresponsetreelandservices@gmail.com**
4. Save

Send yourself a test message through the site to make sure it arrives. Check
the spam folder the first time.

---

## Getting your own web address

Once you've bought the domain:

1. In Netlify: **Domain management → Add a domain**
2. Type in the domain you bought
3. Netlify shows you a few settings to copy into the site where you bought it
4. Wait — usually under an hour, sometimes a few hours

The padlock/HTTPS is set up automatically. Nothing else to do.

---

## Updating photos later

The site shows whatever is in the `photos` and `videos` folders. To add a job
photo:

1. Put the new photo in the `photos` folder on your computer, named
   `job-03.jpg` (then `job-04.jpg`, and so on — see `README.md` for the naming
   and the file formats that work)
2. Go to your Netlify project → **Deploys**
3. Drag the whole website folder onto the page again

That replaces the old version with the new one. Takes about 30 seconds.

**Keep the folder on your computer.** It's the master copy. If you lose it,
you'd have to start over.

### The easier way to update

If you'd rather add photos from your phone without dragging folders around,
make a free **GitHub** account and ask whoever set this up to move the files
there and connect it to Netlify. After that, adding a photo is: open the
`photos` folder in a web browser, upload the picture, done — the site updates
itself in about a minute. Worth doing if you plan to post photos often.

---

## Things worth knowing

- **The site is yours.** Everything is a plain file in that folder. No company
  can lock you out of it, raise the price on you, or hold it hostage. Any web
  developer can pick it up and work on it.
- **Right now it has three real photos on it** — the equipment lineup and two
  shots of the big oak takedown. Everywhere else that a photo or video is
  missing, the site quietly closes the gap instead of showing a broken box, so
  it looks finished either way. Add more whenever you get around to it.
- **The four job videos have placeholder captions** ("Takedown over the shop",
  Groesbeck, etc.). If your clips are of something else, `README.md` explains
  how to change the wording.
- **Your phone numbers, email and service area are already on every page.**
  Check them before you hand the address out — `README.md` says where to
  change them.
