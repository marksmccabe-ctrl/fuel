# fred

Ride fueling from the forecast and your profile: how many bottles, what mix, how many gels, how much sodium, and what to wear.
It also keeps a Journal of rides (planned vs actual) and your Races (results, PRs, age-group percentiles, wins).

fred (lowercase, always) is one static page (`index.html`, all the code in one script), a service worker (`sw.js`) for offline use, a web manifest
and icons, published by GitHub Pages from `main`. There is no build step. The only server of our own is optional: a small
Cloudflare Worker (`worker/fred-api.js`) that holds the Strava connection (see "Strava connection").
The icons are drawn from the page's own fred by `node scripts/icons/make-icons.mjs` (run it only when fred's drawing changes; `--check`
compares); a new file the app needs offline goes in `SHELL` in `sw.js` and into git, which `npm test` checks.
The app was called Bluebird Fuel before; saved data keeps its `bluebird.*` storage keys and backups keep `app: "bluebird-fuel"`,
so old devices and old backup files keep working.

Everything is saved in the browser (localStorage) first. Optionally, with a Firebase project configured, people can sign in with
Google to back up and sync their profile, closet, product library, last plan, Journal and Races across devices.

- With `FIREBASE_CONFIG = null` (the default), no Firebase code loads, there is no sign-in UI, and the app works exactly as it
  always has: nothing leaves the device.
- With a config, the Account row (Profile › Account & data) holds "Back up and sync". Saving a Journal entry or a race (and the race imports and
  the Journal restore) asks for a sign-in first; everything else works signed out. Nothing uploads before sign-in.

## Setup (cloud sync)

Do these in order. The app's domain is set in one place, `APP_DOMAIN` near the top of the script in `index.html`
(currently `fuel.bluebirdmultisport.com`).

1. **Firebase project.** At console.firebase.google.com, add a project. Google Analytics: off (the app has no analytics).
2. **Google sign-in.** Build > Authentication > Get started > Sign-in method > Google > Enable (pick a support email) > Save.
3. **Firestore, US.** Build > Firestore Database > Create database > location **nam5 (United States)** > production mode.
   Then the Rules tab: paste the rules below (also in `firestore.rules`) and Publish.
4. **Web app config.** Project settings > General > Your apps > Web (`</>`) > register an app (no Firebase Hosting needed).
   Copy the `firebaseConfig` object and paste it into `index.html` in place of `null`:

   ```js
   const FIREBASE_CONFIG = { apiKey: "…", authDomain: "fuel.bluebirdmultisport.com", projectId: "…", storageBucket: "…", messagingSenderId: "…", appId: "…" }; // paste the Firebase web app config object here
   ```

   Change `authDomain` from `<project>.firebaseapp.com` to **the same value as `APP_DOMAIN`**. The app warns in the browser
   console if they differ. (The apiKey is an identifier, not a secret; the security rules protect the data. You may restrict it to
   HTTP referrer `https://fuel.bluebirdmultisport.com/*` in Google Cloud > APIs & Services > Credentials.)
5. **Auth helper on our own domain.** Safari blocks the third-party storage Firebase's redirect sign-in needs when the helper lives on
   firebaseapp.com, so the site serves it itself under `/__/auth/`. Run

   ```sh
   sh scripts/fetch-auth-helper.sh <firebase-project-id>
   git add __ && git commit -m "Self-host the Firebase auth helper"
   ```

   It downloads `handler.js`, `experiments.js`, `iframe.js` and the two helper pages, saved as `__/auth/handler/index.html` and
   `__/auth/iframe/index.html` (GitHub Pages serves extensionless files as downloads; a folder's `index.html` is served as a page,
   and `/__/auth/handler?…` gets a 301 to `/__/auth/handler/?…` with the query kept). It writes `__/firebase/init.json`
   (apiKey, authDomain = APP_DOMAIN, projectId). Check: `curl -sI "https://fuel.bluebirdmultisport.com/__/auth/handler/"` shows
   `content-type: text/html`. If init.json can't be fetched, the script prints the one line to write by hand.
   The website gets only the files in `site-files.txt`: a new file under `__/` must be added there too. Never go back to an older
   publish step or put a whole older version of the project on `main`; restore single files, and never older ones of
   `.github`, `package.json`, `site-files.txt` or `tests`. Keep Settings > Pages > Source on **GitHub Actions**. If the site misses a
   file, add it to the list; the tests say if anything else is needed.
6. **DNS.** Where bluebirdmultisport.com's DNS is managed, add a **CNAME** record: `fuel` → `marksmccabe-ctrl.github.io`.
7. **GitHub Pages custom domain.** Repo Settings > Pages > Custom domain: `fuel.bluebirdmultisport.com` > Save (GitHub commits a
   `CNAME` file; that is expected now). When the certificate is ready, tick **Enforce HTTPS**. Do not add a CNAME file before the
   DNS record exists: the live site would redirect to a domain that doesn't answer yet.
8. **Authorized domains.** Firebase > Authentication > Settings > Authorized domains: add `fuel.bluebirdmultisport.com`. Keep
   `marksmccabe-ctrl.github.io` while migrating.
9. Commit the config and push. Then run the manual checklist below.
10. **Storage, for the Journal header photo (item 91).** A rider's own header photo is kept on the device and, signed in, in Firebase
    Storage at `users/{uid}/journal-header.jpg`, so their other devices show it. Until this step is done the photo still works on each
    device and in Back up / Restore; the Header sheet says quietly that it isn't backed up yet. Storage needs the **Blaze**
    (pay-as-you-go) plan: one photo of at most 400 KB per rider stays far inside the free allowance.
    - Build > Storage > Get started > production mode, location **US** (the same region family as Firestore). The bucket is the
      `storageBucket` already in `FIREBASE_CONFIG` (`bluebird-fuel.firebasestorage.app`).
    - The Rules tab: paste `storage.rules` from the repo and Publish (owner only, JPEG only, under 600 KB, and an upload only ever
      replaces the file with a newer photo).
    - CORS, once, so the page may read the photo back (`getBlob`; the app never uses a public download URL). In Google Cloud Shell
      (the `>_` button at console.cloud.google.com, project bluebird-fuel):

      ```sh
      printf '[{"origin":["https://fuel.bluebirdmultisport.com"],"method":["GET"],"maxAgeSeconds":3600}]' > cors.json
      gsutil cors set cors.json gs://bluebird-fuel.firebasestorage.app
      ```

      Add `"http://localhost:8000"` to `origin` if you test locally.
    - Check: on one device, Journal > camera > Choose photo; on a second signed-in device the photo appears within a minute (or on
      its next open). Storage console: one file in `users/<uid>/`. Remove photo deletes it there.

**Moving to the new domain and existing data.** Browser storage belongs to one address. When GitHub starts redirecting
`marksmccabe-ctrl.github.io/fuel` to `fuel.bluebirdmultisport.com`, data saved at the old address is not visible at the new one.
Before step 7, on each device you use: Profile > Backup > **Download a backup** (profile, closet, bikes, products, journal and races in
one file). After the move: Profile > Backup > **Restore a backup** on the new address (or sign in on the new address).

## Security rules

Saved verbatim in `firestore.rules`:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      match /{sub=**} { allow read, write: if request.auth != null && request.auth.uid == uid; }
    }
  }
}
```

Data model: `users/{uid}` = `{profile, settings, settingsAt, library, lastPlan, createdAt, schemaVersion}` (settings / library /
lastPlan each carry an `updatedAt`; item 96: `settingsAt` = `{<settings key>: ms, _u}`, when each settings key last changed, and `_u` =
the `settings.updatedAt` of the last key-by-key write); `users/{uid}/journal/{id}` and `users/{uid}/races/{id}` = one record each, with
`updatedAt` (ms), `syncedAt` (item 96: the server time it reached the cloud, a Firestore timestamp) and `schemaVersion`. A delete is
written as `{id, deleted: true, updatedAt, syncedAt}` so it reaches other devices. The Journal's chapters (`users/{uid}/chapters/{id}`),
notes (`users/{uid}/notes/{id}`) and weigh-ins (item 92: `users/{uid}/weights/{id}` = `{id, date, time, lb, when, note, createdAt,
updatedAt}`) sync the same way. Records an older build uploaded have no `syncedAt`. The pull asks for `updatedAt >` its cursor or
`syncedAt >` its upload-time cursor (the first less 10 minutes for device clocks; the second, server time, less 10 minutes for uploads
still being written, until a pull 10 minutes after that cursor moved has run, then only newer uploads): single-field range queries, which
Firestore's automatic indexes cover, so no index needs setting up. A planned deficit lives in the settings (`settings.volume.deficits`, `settings.volume.weighDays`); a settings copy
without a `deficits` key (an older build's) never erases them. Weigh-ins and deficits are never sent to any AI and never read by the
plan: `tests/engine/deficit.test.mjs` proves every ride plans the same with and without them.

Journal entries: **Save to Journal** (the bar under the Plan results) stores `status: 'planned'` with `date`, `start` (HH:MM), `durMin`
(planned), the usual `gel` / `pw` / `plan` keys and `snap` (the plan as shown: bottles with recipes, gels with times, per-hour carbs /
sodium / fluid, caffeine, weather, clothing, stops; `snap.nutrition` is null for a Clothing-only plan). The check-in adds `exec`
(`bottles` in quarter steps, `gels`, `durMin`, `durSrc: 'strava' | 'import'` when the ride time came from there), `extra` (extra
food: `{name, carbs, sodium, n}`), `fb`, `verdict`, `wore`, `notes`, `name`, and sets `status: 'done'` + `checkedInAt`. Entries from
before have no status and read as `done` (normalized in memory, never bulk re-saved). Strava's distance, name and id are never stored.

## Owner's manual checklist

1. TEST Google account first
2. log a race
3. sign out
4. sign in on device B
5. race appears
6. edit on B
7. A updates on next open
8. delete test account
9. Firestore console shows no data
10. Strava (when switched on): connect, see "Syncing Strava…" and the "Strava: … activities" line, Disconnect, and check the
    Firestore console shows no `strava` documents
11. Journal header photo (once Storage is set up): choose a photo on A, see it on B; Remove photo; the Storage console shows no file
    in `users/<uid>/`; Delete my account leaves nothing in Storage

## How sync behaves

- **Local first.** localStorage is the source of truth; the network never blocks a save. Signed in, every save also queues a cloud
  write (`bluebird.syncqueue.v1`): journal entries and races at once, settings / library / last plan 1.5 s after the last change.
  The queue survives reloads and replays on load, when the connection comes back and when the app returns to the front, where it
  also pulls what other devices changed.
- **Conflicts.** Newest `updatedAt` wins per record (per race, per journal entry, per note, chapter and weigh-in) and per library /
  last-plan document, never field by field. Settings merge key by key (item 96): a device uploads only the settings keys it changed,
  each key's newer stamp (`settingsAt`) wins, and the cloud wins a tie. A settings copy an older build wrote whole (no `settingsAt`, or
  `settingsAt._u` other than `settings.updatedAt`) counts whole at its `updatedAt`, as before, and the next device on this build writes
  the stamps back (a device reads the account's settings before it uploads its own and merges them first when they changed). The deficit, deleted-bike and header-photo guards still apply on top, and the first-visit flags carry no stamp (true
  on either side stays true). The first sign-in on a device merges both sides and never drops a record that exists on only one side.
  A record saved offline and uploaded late is found by its upload time (`syncedAt`), not only by its `updatedAt`.
- **Signing in as someone else** on a device that holds another account's data asks before merging or replacing.
- **Signed out:** everything works; saving to the Journal or Races (and the race imports, the Journal restore) asks for a sign-in
  and finishes the save right after it, also after the iPhone redirect. Cancel keeps the form and stores nothing.
- **Sign out** keeps the data on the device. **Delete my account** (Profile) deletes the cloud copy, then the sign-in, and erases
  the device only if you tick the box.
- The service worker caches the Firebase SDK from www.gstatic.com (stale-while-revalidate) so sign-in state and sync work offline
  after the first load; it never touches Firestore, Storage or Google sign-in requests, or the `/__/` auth helper.
- **The Journal header photo** (item 91) is made on the device (turned the right way up, at most 1600 px, a plain JPEG of at most
  400 KB with no location or other metadata), kept in IndexedDB (`fred-journal`) and, signed in, in Storage
  (`users/{uid}/journal-header.jpg`, read with `getBlob`). `settings.journalHeader` = `{style, x, y, zoom, updatedAt, photoAt, goneAt}`
  syncs with the settings; `photoAt` tells another device whether its copy is the current one, and the newer photo always wins (an
  older one is never uploaded over a newer one, and a Remove made offline removes only the photo that device saw). Remove photo
  deletes it here and in Storage; Delete my account deletes it from Storage before Firestore; signing in to another account or
  erasing the device clears this device's copy. It is in Download a backup (re-encoded on restore) and is never sent to any AI.

## Strava connection

Optional. Google sign-in stays the login; Strava is an extra account a signed-in person can connect so fred can count their
training hours. This build connects, and syncs activity summaries. (No Volume screen yet.)

- **Off by default.** With `FRED_API_URL = null` in `index.html` there is no Strava anywhere: no card, no calls, no storage.
- **How it fits together.** The app (`index.html`) talks to one small Cloudflare Worker, `fred-api` (`worker/fred-api.js`). The
  Worker keeps each person's Strava keys in Cloudflare KV (`STRAVA_TOKENS`) and never sends them to the browser. Every call from the
  app carries the person's Firebase sign-in token, which the Worker checks with Google before doing anything. The Worker only
  answers `https://fuel.bluebirdmultisport.com`.
- **Connecting.** Profile › Strava › **Connect with Strava** → Strava asks → Strava sends the browser to
  `/strava/callback/` → that page hands the one-time code and Strava's scope to the Worker → the Worker trades the code, then
  checks the scope (from Strava's redirect and its token answer; commas or `%2C`, decoded and trimmed) → "Connected. Back to fred".
  `activity:read_all` sees every activity; `activity:read` alone connects too, without private activities, and says so (with
  "Include private activities"). With neither, the page explains why fred needs it, shows what Strava sent, and offers Try again.
  Every Try again asks Strava with `approval_prompt=force`, so the boxes show again.
- **Syncing.** The first time, fred reads every activity, newest first, 200 at a time ("Syncing Strava… 1,240 activities"). If
  Strava's limit is reached it pauses and carries on by itself later, from where it stopped. After that, each time the app opens
  (if the last sync is over 30 minutes old) it fetches what's new. **Sync now** does it at once; **More › Full resync** reads
  everything again.
- **Where it's kept.** A short summary per activity (name, sport, date, time, distance, climbing, heart-rate and power averages)
  on the device (IndexedDB) and in the person's Firestore: `users/{uid}/strava/{year}` (`2024`, and `2024-2` if a year grows past
  ~900 KB) plus `users/{uid}/strava/_meta`. The existing rules already make these owner-only.

### Volume tab

Built on the Strava sync: hours, miles or sessions per season and per month, a goal (More / Same / Less vs last season), and an
off-season view after the last race on the Races calendar. fred is a reference, not a coach: it shows what's true and what published
guidance says (grey "Friel: …" tags; fred's own math is tagged "fred: …") and never tells anyone what to do.

- Everything is computed on the device from the local Strava copy and recomputed after each sync; no derived number is stored.
- The person's choices (goal per season, counted sports, season start, off-season) live in `settings.volume` and sync with the
  settings. The Science page card "Training volume and the off-season" lists the sources and how fred calculates.
- The off-season can start now or on a date ("Start on a date…"): the schedule (`settings.volume.sched`) shows as "Off-season
  starts {date}" with Change and Cancel, and turns into the off-season (starting on that date) the first time Volume renders on or
  after it.
- The tab only appears with a Strava connection (`FRED_API_URL` set). Imported training files (Volume › More › Import training
  history) fill it too, and those are ordinary user data (part of "Download a backup").

### Planned weeks from TrainingPeaks

Under the season card, Volume shows six boxes: Last week (vs the 6-week average), This week planned (with a bar for what is done so
far), Next week planned, Last month (vs the month before), Avg / week over the last 6 weeks, and This week vs your normal (planned ÷
the 6-week average; reference only). The planned weeks come from the person's TrainingPeaks calendar feed:

- **Connecting.** The "Connect your plan" box (or Settings › Account & data › TrainingPeaks plan) asks for the calendar link from
  TrainingPeaks (Settings › Account › Calendar), `webcal://` or `https://`. The Worker accepts only `trainingpeaks.com` links,
  checks the link once, and keeps it in KV (`tp:{uid}`) like a secret: the app only ever sees a masked form.
- **Fetching.** `GET /tp/plan` returns the feed. The Worker fetches it at most every 2 hours (cached in KV as `tpc:{uid}`), and on
  Refresh (not more than once a minute). If TrainingPeaks is down it returns the last feed with an error flag.
- **Reading.** The app parses the .ics on the device (folded lines, `\n \, \;` escapes, `Workout type:`, `Planned Time:`,
  `Actual Time:`; Custom, Day Off and notes skipped; `OPTIONAL:` titles; durations read from the title when there is no planned
  time; "A OR B" becomes a range). Done so far uses fred's own hours (Strava and imports), and the feed's actual time only for days
  fred has nothing.
- **Privacy.** The plan is shown only to its owner, never sent to an AI model or any other service, kept out of "Download a backup"
  and out of Firestore. This device keeps the last feed (`bluebird.tpplan.v1`) for the signed-in account only. Remove
  (`POST /tp/remove`) deletes the link and the cached feed on the server and here; Delete my account does the same.
- **Plan tab.** When tomorrow has a planned ride, Plan shows "Tomorrow's planned ride: {title} · {duration}"; a tap fills the
  ride duration.

### Aero estimate (CdA)

Log a race › Bike › "Aero estimate (CdA)" works out CdA from the race averages and a few answers (weights, tires, road); the
weather lookup adds air pressure and altitude. With Strava connected and a matching ride (same day, starting near the bike start,
distance within 20%, a power meter), the button "Use ride data from Strava for a tighter estimate" calls `GET /strava/streams`,
works through the ride's steady stretches on the device, and keeps only `{cda, lo, hi, n}` with the race (`aero.ride`). That
result is cleared on Disconnect and on Delete my account, and left out of "Download a backup". The Science page card explains
the maths.

### Strava rules (fred follows these)

- Strava data is shown only to the signed-in owner.
- It is never sent to any AI model or service.
- Disconnecting deletes fred's copy (on the device and in the cloud). Deleting the fred account disconnects Strava too.
- It is not part of "Download a backup".
- Strava's official "Connect with Strava" button and "Powered by Strava" logo are used as provided, wherever Strava numbers appear.

### Setting it up (no terminal needed)

You need: the Strava app's **Client Secret** (strava.com › Settings › My API Application, click "show"), and about 20 minutes.
Never paste the Client Secret anywhere except step 5 below. It must never go into GitHub.

1. **Make a free Cloudflare account** at dash.cloudflare.com and log in.
2. **Make the key box.** In the left menu open **Storage & Databases › KV** (older dashboards: **Workers & Pages › KV**).
   Click **Create** (or "Create a namespace"), type the name `STRAVA_TOKENS`, and click **Add** / **Create**.
3. **Make the Worker.** Left menu: **Workers & Pages › Create › Create Worker** (pick "Start with Hello World!" if asked). Name it
   `fred-api` and click **Deploy**. Cloudflare shows its address, something like `https://fred-api.yourname.workers.dev`.
   Write it down.
4. **Put fred's code in it.** On the Worker's page click **Edit code**. Select everything in the editor and delete it. In another
   tab open this repository on GitHub, open `worker/fred-api.js`, click the **Copy raw file** button (two squares), go back and paste.
   Click **Deploy**.
5. **Settings.** Worker page › **Settings › Variables and Secrets › Add**. Add these four, one at a time:

   | Type   | Name                   | Value                                   |
   |--------|------------------------|-----------------------------------------|
   | Text   | `STRAVA_CLIENT_ID`     | `282871`                                |
   | Text   | `FIREBASE_PROJECT_ID`  | `bluebird-fuel`                         |
   | Text   | `ALLOWED_ORIGIN`       | `https://fuel.bluebirdmultisport.com`   |
   | Secret | `STRAVA_CLIENT_SECRET` | *(the Client Secret from Strava)*       |

   Click **Deploy** when it asks.
6. **Connect the key box.** Worker page › **Settings › Bindings › Add › KV namespace**. Variable name `STRAVA_TOKENS`, namespace
   `STRAVA_TOKENS`. Click **Add binding** / **Deploy**.
7. **Check it's alive.** Open your Worker address in a browser. It should say `Forbidden`. That's right: it only talks to fred.
8. **Strava's settings.** strava.com › Settings › My API Application: "Authorization Callback Domain" must be
   `fuel.bluebirdmultisport.com`.
9. **Strava's artwork.** From Strava's brand page (developers.strava.com › Guidelines) download the **Connect with Strava** button
   (orange, SVG) and the **Powered by Strava** logo (horizontal, SVG). On GitHub open the `assets/strava` folder › **Add file ›
   Upload files**, and name them exactly `connect-with-strava.svg` and `powered-by-strava.svg`. (Until they are there, fred shows
   the same words as plain text.)
10. **Switch it on.** On GitHub open `index.html`, click the pencil (Edit), search for `const FRED_API_URL = null;` and change it
    to your address from step 3, in quotes:
    `const FRED_API_URL = 'https://fred-api.yourname.workers.dev';`
    Click **Commit changes**. After a minute or two, reload fred: Profile › Strava › Connect with Strava.

To switch Strava off again, put `null` back in step 10. The Worker can stay; nothing calls it.

Strava allows fred **10 connected athletes**. When all 10 are used, a new person sees "fred's Strava connection is full right
now". Strava also limits reads (200 every 15 minutes, 2,000 a day, for everyone together); the Worker watches that and fred
pauses and resumes by itself.

### Updating the Worker

When `worker/fred-api.js` changes (for example, the aero estimate added `/strava/streams`), the copy in Cloudflare has to be
replaced by hand: Cloudflare dashboard › **Workers & Pages › fred-api › Edit code**, select everything and delete it, paste the
whole new `worker/fred-api.js` from GitHub (open the file, **Raw**, select all, copy), then **Deploy**. The settings and the key box
stay as they are; nobody has to reconnect Strava.

**Check which code Cloudflare is running.** Open `https://fred-api.marks-mccabe.workers.dev/version` in a browser. It answers
`{"version":"abc1234","builtAt":"…"}`: the git short hash of the commit that last changed the Worker's code. fred's `index.html`
carries the same value as `FRED_WORKER_VERSION`, and fred shows the comparison in small grey text in Profile › Strava and at
the bottom of the Strava return page ("fred server abc1234 · up to date", or "an older copy … paste worker/fred-api.js into
Cloudflare again"). Whenever the Worker's code changes, a follow-up commit stamps the new hash in both files; a Worker test checks
they match.

**Reading the Worker's log.** Each Strava connection attempt writes one line (never a token, code or state): the scope in Strava's
redirect, the scope in Strava's token answer (or `(missing)`), the token answer's field names, and the decision (`all`, `public`,
`none`). To see it: Cloudflare dashboard › **Workers & Pages** › **fred-api** › the **Logs** tab. The first time, turn logs on
(on the Logs tab, or **Settings › Observability › Workers Logs › Enable**). For a live view, use the Logs tab's live / real-time
option and start it, then connect Strava on the phone; the line appears within a few seconds (it starts `{"at":"strava/exchange"`).

For developers: `worker/wrangler.toml` deploys the same Worker with the wrangler command line (`wrangler secret put
STRAVA_CLIENT_SECRET`, and set the KV namespace id). Worker tests: `node worker/fred-api.test.mjs`.

## News tab

The News tab (Racing · Commentary · Other) reads one file, `data/news.json`. Scheduled GitHub Actions jobs build it from the sources
in `data/sources.json`. Design: `docs/design/fred-news-tab-spec_2026-10-01_v1.pdf`.

- **In the app.** News › Racing (this weekend, last weekend, standings, pros you follow), race pages, pro cards, Commentary (recaps,
  previews, podcasts) and Other (gear, cycling & running, training, industry; filtered by My sports). Followed pros and My sports are
  saved with the account's settings. "Report a problem" at the bottom of News opens an email naming what is on screen (the address is
  `NEWS_REPORT_TO` in `index.html`). Images load only from fred itself (and the Google account photo): a `Content-Security-Policy` sets
  `img-src`.
- **Facts and links only.** No article text, transcripts, photos or copied results tables are stored or shown. Headlines are the
  source's own titles, linked. fred's own words (In short, story lines) are one sentence each, credited and linked.
- **Jobs** (`.github/workflows/news-*.yml`, US Eastern; each lists summer and winter UTC times and runs only the right one):
  - news-daily: 6:00 and 18:00. Feeds → new items, matched to races and pros by name, In short.
  - news-weekend: Thursday 6:00. Pro races in the next 10 days, start times, previews.
  - news-results: Sunday 21:00 and Monday 6:00. Results, standings, story lines.
  - news-pros: the 1st of each month. Each pro's links, kept only when confirmed.
  - Each job builds, checks the file against `data/news.schema.json`, and commits it only when valid and changed
    ("[skip ci]", then it asks Pages to publish). When a job fails, the previous file stays and an issue is opened with the error.
  - Run a job by hand: GitHub → fuel → Actions → news-daily (or another) → Run workflow.
- **Results confidence.** A podium place or a time is shown only from an official source (the World Triathlon API, an official press
  release) or when two independent reports agree. Otherwise the race shows "Results coming" with links.
- **Polite fetching.** User-Agent `fred-news (+https://fuel.bluebirdmultisport.com)`, robots.txt respected, one request per feed per
  run, cached. IRONMAN, T100 and PTO pages are never read; fred links to them.
- **Sources.** Switch a source off with `"enabled": false` in `data/sources.json`, or add one; no code changes. Its `feeds` are tried in
  order, then the site's own feed link (podcasts: Apple's directory). Official race facts for IRONMAN, 70.3 and T100 (no API) can be
  typed into `data/calendar.json`.
- **Keys (secrets).** Without them News shows headlines and links only.
  - `ANTHROPIC_API_KEY`: In short, story lines, results read from reports. console.anthropic.com → API keys → Create key →
    GitHub → fuel → Settings → Secrets and variables → Actions → New repository secret `ANTHROPIC_API_KEY`.
    Model `claude-haiku-4-5-20251001`, temperature 0; every answer is checked in code before it is used.
  - `WT_API_KEY`: WTCS results, splits, start times and standings. Register at developers.triathlon.org → copy the API key →
    GitHub → fuel → Settings → Secrets and variables → Actions → New repository secret `WT_API_KEY`. Without it WTCS races show
    links only.
- **Limits.** 8 weeks of races and results, 60 days of items, at most 300 pros, about 400 KB.
- **Tests.** `node --test 'tests/news/*.test.mjs'` and `node scripts/news/validate.mjs` (also run by the news-ci workflow).
  `tests/fixtures/news.fixture.json` holds the mockup's sample data (made-up names and results) for the app's own tests.

## Known limits

- **The product library and the last plan are one document each.** A device with an older copy that saves one of them can
  overwrite a newer edit made elsewhere if it hadn't pulled that edit yet. Accepted for now. Settings merge key by key (item 96): only
  the same settings key changed on two devices, or a settings copy an older build wrote whole, still comes down to "newest wins".
- **Device clocks decide "newest".** A device whose clock is far off can win or lose a conflict it shouldn't. Pulls allow for
  10 minutes of skew and do a full pull once a day.
- **Slow networks.** A cloud write or read gives up after 25 seconds; queued writes are retried every 30 seconds while the app is
  open, and on the next open / reconnect otherwise. Nothing is lost; it just waits.
- **Deleted records leave a small marker** (`deleted: true`) in the cloud so other devices learn about the delete. They are removed
  with the account.
- **A save waiting for sign-in lives on that device only.** If an iPhone sign-in is cancelled, the entry waits there (a banner offers
  sign-in or Discard) until you finish or discard it.
- **Delete my account interrupted.** If the connection drops mid-delete, the device stays signed in with sync paused; tap Delete
  again to finish. If Google's confirmation is cancelled, the backup is already gone, the device signs out, and signing in and
  deleting again removes the account itself.
- **Per-address storage.** Data saved in the browser belongs to one web address (see "Moving to the new domain").
- **Strava on an iPhone Home Screen app.** Strava's page opens in a separate browser; when it says "Connected", go back to the
  fred app and it picks up the connection by itself.

## Changing the domain

1. Change `APP_DOMAIN` in `index.html` (the only place the domain is written in code).
2. Set `FIREBASE_CONFIG.authDomain` to the same value.
3. Re-run `sh scripts/fetch-auth-helper.sh <firebase-project-id>` (it writes the new authDomain into `__/firebase/init.json`) and
   commit `__`.
4. Firebase > Authentication > Settings > Authorized domains: add the new domain (keep the old one while people move).
5. DNS CNAME for the new name → `marksmccabe-ctrl.github.io`, then GitHub Pages > Custom domain + Enforce HTTPS.
6. Mind per-address storage: signed-in people get their data back by signing in on the new address; others should export first.
7. Strava (if switched on): change `REDIRECT_URI` in `worker/fred-api.js` and the Worker's `ALLOWED_ORIGIN`, paste the Worker code
   again, and change "Authorization Callback Domain" in Strava's API settings.
