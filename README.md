# Advanced Business English Communication — FREE 90-Day Website by JOBAYER

A premium, **completely free** learning website by **Jobayer Hossain**.
Nobody has to buy anything: all **90 lessons** (Day 1–90) with transcripts
and **90 British English audio clips** are open on the site for everyone.

Built with HTML5, CSS3 and Vanilla JavaScript. Works on GitHub Pages and
directly in a browser — no PHP/MySQL needed for learning.

## What's inside
- `index.html` — home, new professional book cover, free audio player
- `lessons.html` — all 90 free lessons, grouped by 9 phases, with search,
  phase filter, progress bar and "continue where you left off"
- `lesson.html?day=N` — full class for every day: goal (Bengali), key phrases
  with Bengali meaning, vocabulary, dialogue, mirroring drill, exercise with
  answers, British audio player (play/pause/seek/speed) + MP3 download,
  mark-complete (progress saved on the learner's device), prev/next day
- `about.html` · `programme.html` · `learning-methods.html` · `preview.html`
- `pricing.html` — now **"Free for Everyone"** (no prices, no payment)
- `faq.html` · `contact.html` (WhatsApp +880 1407-324525) ·
  `privacy-policy.html` · `terms.html`
- `book-cover.png` — new cover (big bold title, 90-Day Programme, JOBAYER HOSSAIN)
- `jobayer-logo.png` — JOBAYER "J" four-corner logo (also in header/footer/favicon)
- `assets/audio/day-01.mp3 … day-90.mp3` — British English clip for every day
  (key phrases + dialogue, low-bitrate mono so downloads stay light)
- `assets/js/lessons-data.js` — all 90 lessons' data (edit text here)
- `assets/js/config.js` — site settings (see below)

## Publish on GitHub Pages (free)
1. Create a GitHub account and a new **public** repository,
   e.g. `advanced-business-english`.
2. Upload **all files inside this folder** (keep `index.html` at the top
   level — do not upload the ZIP itself). The audio folder is the biggest
   part; GitHub accepts it (each MP3 is well under 1 MB).
3. In the repository go to **Settings → Pages**.
4. Under *Build and deployment*, choose **Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
5. Wait 1–2 minutes. Your site is live at
   `https://YOUR-USERNAME.github.io/advanced-business-english/`
6. To update later: upload/replace the changed files in the repository,
   commit, and GitHub Pages redeploys automatically.

All paths are relative, so the site also works from a repository subfolder
and by opening `index.html` directly in a browser.

## Settings you can edit (no coding)
Open `assets/js/config.js`:
- `whatsappNumber` — currently `8801407324525`
- **Book PDF free download:** upload the PDF somewhere public (e.g. a
  GitHub Release in your repo), paste its URL into `freeDownloadUrl` and
  set `freeDownloadEnabled: true`. The "Download Book PDF" button on the
  Free for Everyone page then works. Until then it shows "coming soon" —
  the 90 lessons and audio are free either way.
- Replace `YOUR-GITHUB-USERNAME` in canonical links, `sitemap.xml` and
  `robots.txt` with your real GitHub username after publishing.

## Audio: add or replace a clip
Each day's clip is `assets/audio/day-NN.mp3` (e.g. `day-25.mp3`).
To replace one, just overwrite that file with your new MP3 — same name,
no code change. Keep files mono/low-bitrate (24–32 kbps) for fast loading.

## Languages
English (default) + Bengali UI are implemented; the selector remembers the
choice. Other languages are listed as "coming soon" until real translations
exist (`data/translations/`). Lesson content itself is English with Bengali
meaning beside it.

## Honest notes
- Progress ("mark complete") is saved in each learner's own browser
  (localStorage) — there are no accounts, so progress does not sync
  between devices.
- GitHub Pages is static hosting: perfect for this free learning site.
  A future PHP/MySQL stage (admin panel etc.) is only needed if you later
  want accounts or content management — see `backend/README.md`. It is
  **not** needed for people to learn for free.
