# SumSmart — Image & Video Asset Guide

A complete checklist of every image and video the site needs, with recommended sizes, what each one should show, and where to source it. Work through this list, drop the finished files into the right folder, and we'll wire them in.

---

## How sizes work here

The hero images use a "837×650" style placeholder, and the approach circles use "180×180". Those numbers are the *display* size. For a crisp result on modern (Retina) screens, **export at roughly 2× those dimensions** and let the browser scale down. All photos should be **JPG** (smaller file size for photos); icons/logos stay **SVG/PNG**.

Target file size per photo: **under ~300 KB** (use an optimizer like squoosh.app or tinypng.com after exporting).

---

## PRIORITY 1 — Hero banner photos (3 images)

These are the big images in the rotating hero at the top of the homepage. They set the entire first impression, so they matter most.

| # | Filename to use | Display size | Export at | What it should show |
|---|-----------------|--------------|-----------|---------------------|
| 1 | `banner-img1.jpg` | 837 × 650 | ~1674 × 1300 | A welcoming accountant/advisor meeting a client across a desk — warm, professional, real people. |
| 2 | `banner-img2.jpg` | 837 × 650 | ~1674 × 1300 | A clean modern office / workspace, or a close-up of someone reviewing financial documents & a laptop. |
| 3 | `banner-img3.jpg` | 837 × 650 | ~1674 × 1300 | A confident small-business owner or a friendly team — conveys trust and approachability. |

**Best source option (in priority order):**
1. **Real photos of the SumSmart office / team** — by far the most authentic and trust-building. Even good phone photos work if well-lit.
2. **Free stock** (commercial-use, no attribution): Pexels and Unsplash. Search terms below.

**Stock search terms:** `accountant client meeting`, `financial advisor office`, `tax accounting professional`, `small business owner finance`, `bookkeeping desk laptop`.

> Tip: pick 3 photos that feel like they belong together (similar lighting/tone) so the rotating hero looks cohesive.

---

## PRIORITY 2 — "The SumSmart Approach" card photos (4 images)

These sit inside the 4 circles in the Approach section (currently grey "180×180" placeholders). They're small and circular, so pick images with a clear, centered subject.

| # | Filename to use | Display size | Export at | What it should show |
|---|-----------------|--------------|-----------|---------------------|
| 1 | `approach-img1.png` | 180 × 180 (circle) | ~360 × 360 | **Personalized Guidance** — one-on-one consultation, advisor listening to a client. |
| 2 | `approach-img2.png` | 180 × 180 (circle) | ~360 × 360 | **Accuracy & Compliance** — documents, a calculator, or focused paperwork review. |
| 3 | `approach-img3.png` | 180 × 180 (circle) | ~360 × 360 | **Clear Communication** — two people talking, explaining something on a screen. |
| 4 | `approach-img4.png` | 180 × 180 (circle) | ~360 × 360 | **Year-Round Partnership** — a handshake, or an ongoing friendly working relationship. |

**Source:** same as hero — real photos preferred, otherwise Pexels/Unsplash. Because they're shown as circles, choose photos where the main subject is centered and not cut off at the edges. Square crops work best.

> Note: these are saved as `.png` in the template. JPG is fine too — we just keep the filename the code expects, or tell Claude Code the new filename.

---

## PRIORITY 3 — Hero demo VIDEO (the play-button popup)

Right now the hero has a "play" button that opens a **Zenfy/Pulse Advertising promo video** (YouTube ID `r4KpWiK08vM`). We have two options:

### Option A — Use a real SumSmart video (best)
You're right about the approach:
1. Record a short intro/explainer video (even 30–60 seconds: who SumSmart is, what you offer, why clients trust you). A simple talking-head or a montage of the office works.
2. **Upload it to YouTube** (can be "Unlisted" if you don't want it public on your channel — it'll still play on the site).
3. Copy the video ID from the URL. Example: `https://www.youtube.com/watch?v=ABC123xyz` → the ID is `ABC123xyz`.
4. Send me that ID and we'll swap it in (one-line change in `Home1Banner.jsx`).

### Option B — Hide the video button for now (if no video yet)
If a real video isn't ready, the cleanest move is to **remove/hide the play button** entirely rather than show a stranger's promo video. We can re-enable it the moment you have a real one. Just say the word.

> Recommendation: if you can make even a short, simple video this week, do Option A — video dramatically increases trust and time-on-page for a finance firm. If not, Option B now, Option A later.

There is **also** a "837×650" placeholder photo *behind* the video button in the hero — that's covered by Priority 1 (it's part of the hero imagery / the banner image slot).

---

## NOT NEEDED (already fine — don't touch)

- **About feature icons** (Integrity / Clarity / Trust / Empowerment) — clean SVG icons, work as-is.
- **Google logo** in the rating widgets — real, correct.
- **Footer decorative background** behind the "SumSmart" wordmark — neutral dotted shape, fine to keep.

---

## TO BE REMOVED (fake — will delete, no replacement needed)

- **8 fake partner logos** on the /about page (Volo Digital, ZurMarke, Pathpoint, Digiart…) — these get removed when we fix the About page text, not replaced.
- **Google Maps embed** on /contact pointing to Egens Lab in Dhaka — we'll repoint this to the real SumSmart address (517 Rideau St, Ottawa) — that's a code/link fix, not an image.

---

## Where to put the finished files

Keep the **same filenames** the template already uses (listed above) and place them in:

```
~/Code/SumSmart/nextjs-files/zenfy/public/assets/img/home1/
```

(Confirm the exact `public/...` path with Claude Code before dropping files in — the inventory shows paths like `assets/img/home1/banner-img1.jpg`.)

If you'd rather use different filenames, that's fine — just tell me the new names and we'll point the code at them.

---

## Quick summary of what to gather

- [ ] 3 hero photos (`banner-img1/2/3.jpg`) — most important
- [ ] 4 approach circle photos (`approach-img1–4.png`) — centered subjects
- [ ] 1 demo video on YouTube → send the video ID (or tell me to hide the button for now)

Everything else is either already done or will be handled in code.
