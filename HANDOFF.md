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
Buy it on your own account. Then follow "Getting your own web address" below
— there is a file to update as well as the Netlify setting, and shared links
will have no preview photo until you do.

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

The "Or send us a message" form on the site collects name, email, phone,
location and what needs doing. **Netlify will not email you until you tell it
to.** Without this step, quote requests pile up in the dashboard where nobody
looks at them.

(The form does not take photo attachments. It tells people to text a photo to
your number instead — on a phone the number is tappable and opens their
messaging app. Photos and video off a phone are far too big to send reliably
through a web form, and a text reaches you faster anyway.)

1. In your Netlify project, click **Forms**
2. **Form notifications → Add notification → Email notification**
3. Email address: **firstresponsetreelandservices@gmail.com**
4. Save

Send yourself a test message through the site to make sure it arrives. Check
the spam folder the first time.

---

## Getting your own web address

`first-response-tree.netlify.app` works fine. A real address like
`firstresponsetree.com` looks better on a truck door, on a card, and when
somebody reads it out over the phone. About **$12/year**.

### Picking the name

- **`.com` if you can get it.** It is what people type by reflex.
- **Short and sayable.** You will be reading it out over the phone and
  painting it on a truck. `firstresponsetree.com` beats
  `first-response-tree-and-land-services-llc.com`.
- **No hyphens or numbers.** They get lost in speech — nobody hears the dash.
- Check it is free at any registrar's search box before settling on it.

### Buying it

Use **Cloudflare**, **Porkbun** or **Namecheap** — all about $12/year.
Avoid the registrars that advertise $0.99 for the first year and then renew
at $40.

Three things to get right at checkout, all of which bite people later:

- **Buy it on your own account**, with your own email and card. The domain is
  the one piece of this that is genuinely hard to move if it ends up in
  someone else's name.
- **Turn on auto-renew.** A lapsed domain is the single most common way a
  small business loses its website — and someone else can buy it out from
  under you.
- **Turn on WHOIS privacy** (usually free). Without it your name, home
  address and phone go into a public database that spammers scrape.

### Connecting it to Netlify

1. In your Netlify project: **Domain management → Add a domain**
2. Type the domain you bought and follow the prompts
3. Netlify gives you one of two options:
   - **Use Netlify DNS** (easier) — it shows you 4 nameservers to paste into
     the registrar where you bought the domain
   - **Keep your registrar's DNS** — it shows you an A record and a CNAME to
     add there instead
4. Wait. Usually under an hour, occasionally up to a day.
5. Once it goes green, set it as the **primary domain** and switch on
   **Force HTTPS**. That makes the old `.netlify.app` address redirect to the
   real one instead of both being live at once.

The padlock/HTTPS certificate is issued automatically and renews itself.
Nothing to pay for and nothing to remember.

### Then update the files — don't skip this

A few lines in the site have to name the domain in full: the address Google
treats as the official one, and the preview card that shows up when the site
gets shared on Facebook or in a text message. Until you set it, **shared
links will show no photo.**

In the website folder, run:

```
python3 set-domain.py firstresponsetree.com
```

(Use your real domain, obviously. On a Mac, open Terminal, type `cd `, drag
the website folder onto the window, press enter, then paste the command.)

**No terminal? Do it by hand instead.** Open `index.html`, `robots.txt` and
`sitemap.xml` in any text editor and use Find & Replace: find
`YOURDOMAIN.com`, replace with your domain. 13 spots across the three files.

Then re-upload the folder to Netlify. To check it worked, paste your address
into <https://www.opengraph.xyz> — you should see the equipment photo and the
business name.

---

## Updating photos later

The site shows whatever is in the `photos` folder. To add a job photo:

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
- **The job gallery is already filled in** with real photos. Wherever a photo
  is still missing, the site quietly closes the gap instead of showing a
  broken box, so it looks finished either way. Add more whenever you get
  around to it.
- **Your phone numbers, email and service area are already on every page.**
  Check them before you hand the address out — `README.md` says where to
  change them.
