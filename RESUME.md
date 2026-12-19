# fred queue — how to resume (kit-backup branch)

This orphan branch backs up the test kit (kit2) and the working notes, because the container that held the old kit was replaced on
2026-10-25 and everything outside the repo was lost. Mark approved (2026-10-29) pushing work branches and this kit as backups.

## Where things are
- main: items 85–90 merged (cache v115). QUEUE.md / QUEUE_LOG.md are the record.
- Work branches are pushed to origin as they progress: q91-photo, q92-deficit, q93-wheel (each from main; later items merge main in
  before their review).
- This branch: lib/open.mjs (page opener: Reduce Motion by default, Test athletes A/B/C seeded from the repo's tests/fixtures, no
  network), tools/mknull.sh (builds null.html = Firebase off, sw.js beside it), tools/review-item.js (the adversarial review workflow),
  smoke/, and one folder per audit or item test.

## Mac setup (Mark's MacBook Pro: M1 Pro, 10 cores, 16 GB; from 2026-11-01)
Folders: the repo is `~/code/fuel` (Mark's checkout: never edit it directly); everything else is in `~/code/fuel-work` (the kit's
parent folder, `SCRATCH` in lib/paths.mjs): this kit at `kit2/`, item worktrees `wt-qNN/`, built pages `fred/` (main) and `fredNN/`.
1. `git -C ~/code/fuel worktree add ~/code/fuel-work/kit2 kit-backup`.
2. `cd ~/code/fuel && npm ci && npx playwright install chromium webkit` (on a Mac, install browsers normally; the shim below is cloud only).
3. `ln -sfn ~/code/fuel/node_modules ~/code/fuel-work/kit2/node_modules` (and the same into each `wt-qNN/`). node_modules is ignored.
4. Pages: `sh tools/mknull.sh ~/code/fuel ~/code/fuel-work/fred` (main), `sh tools/mknull.sh ~/code/fuel-work/wt-qNN ~/code/fuel-work/fredNN`.
Paths are no longer hard-coded: lib/paths.mjs finds the repo (FRED_REPO, else the main worktree of the git repo the kit is a worktree
of) and SCRATCH (the kit's parent); runkit.sh does the same; tools/review-item.js and tools/kit-item.js take `args.scratch` (default
`~/code/fuel-work` on Mark's Mac). macOS has no GNU `timeout`: runkit.sh falls back to tools/timeout.pl (same exit 124), and test
commands use `perl tools/timeout.pl <s> node ...`. 10 cores: two reviews or a review and a kit run can share the machine.

## Container setup after a swap (the cloud container only)
1. `git -C /home/user/fuel fetch origin && git -C /home/user/fuel worktree add <scratchpad>/kit2 kit-backup`.
2. `ln -sfn $(npm root -g) <kit2>/node_modules` (ESM tests import playwright from there).
3. `cd /home/user/fuel && npm ci`.
4. Playwright 1.56.1 (repo) wants chromium_headless_shell-1194 but /opt/pw-browsers has 1243: make
   `/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell` a symlink to
   `/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` and touch INSTALLATION_COMPLETE
   and DEPENDENCIES_VALIDATED in that folder. Then `npm test` gives 1752 pass, 0 fail.
5. Never run `playwright install`.

## Standing rules (from Mark, all still in force)
- Single index.html, no build step. Keep element ids and saved data; Firebase sync stays.
- Bump the sw.js cache once per item; APP_BUILD = sw.js CACHE. 91 → v116, 92 → v117, 93 → v118.
- Contrast and larger-text checks must pass. Commit per step; one branch per item.
- Log each item: append its entry to QUEUE_LOG.md, mark it DONE in QUEUE.md with one Done line (replace Mark's), commit
  "Queue item NN done: log entry". Merge: `git merge --no-ff BRANCH`, check, `npm test` 0 fail, push main. (No more mirror
  push to claude/lucid-thompson-dc7gqa: it served the old cloud session; stopped 2026-11-05 on the Mac Studio. That branch stays at
  140050f, main before item 95.)
- Commit trailer (and no model names anywhere else):
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  (the cloud session added a Claude-Session line; sessions on the Mac have none)
- One-line JS: no mid-line // comments (use /* */). No apostrophes inside single-quoted JS strings in tests.
- Item 91: the photo is never sent to any AI; canvas re-encode strips metadata. Item 92: weigh-ins never sent to any AI; ride fueling
  never changes because of a deficit (no plan / Crunch / Adjust code reads deficits). fred has no push notifications.
- Mark chose full depth: up to 7 adversarial review rounds per item, then the kit, then merge. 4-CPU machine: one review or kit at a
  time, plus at most one builder.
- Decisions already made for 91–93 (from the lost plans): see DECISIONS.md.

## Kit
- `sh tools/runkit.sh <page> [checkout]` (checkout default /home/user/fuel; build the page from that checkout with tools/mknull.sh)
  runs, one at a time: `answer` (npm test in the checkout), `smoke`, `contrast`, `layout-320/375/390/430` (one process per width:
  all four in one process take 32 minutes, more than the 1500 s step limit), `inventory` (snap the page, diff baseline-main.json with
  inventory/allow.json, which is empty on main), `motion`, then each `qNN/qNN.test.mjs` alphabetically, only when item NN is in the
  checkout's history (a `qNN: ...`, `qNN WIP` or `Merge item NN` commit). Before an item is merged, main prints `qNN: skipped, ...`.
  Env: `KIT_ITEMS="91 93"` / `all` / `none` overrides the item choice. Leave it unset for an item's proof run, so the tests of every
  item merged before it run on its page too (item 95's first kit run had KIT_ITEMS=95 and left q91, the only test of its point 3,
  out). q93 gets `KIT_MAIN` (default <scratchpad>/fred/null.html) as its main page. `QNN_REPO` defaults to the checkout.
  `KIT_TIMEOUT` defaults to 1500 s per step; budgets has its own, `KIT_TIMEOUT_BUDGETS` (default 7200 s: its walk of 225 screens takes
  about 1800 s on a quiet Mac and up to 3200 on a busy one, and its reading again, below, starts nothing later than 6600 s).
- budgets on a Mac busy now and then (item 105's kit step, Dec 15): the walk reads every screen once, as before; the screens and
  self-tests it leaves `host busy: frame not judged`, and only those, are read again in the same process (readAgain in
  budgets.test.mjs), in up to 8 passes, each reading started only once the host reference itself reads at most 1.8 ms (a pass waits up
  to 20 minutes for that, longer than Time Machine's hourly backup; nothing starts later than 110 minutes in). No limit, window, try
  or rule changed: a frame is judged only between two quiet references, a later reading runs every rule on the screen and its failures
  count, a judged screen is not read again, and any other failure (frame, insert, nodes, running, background, errors ...) is never
  read again nor taken away. One self-test rule did change: the five self-tests that need a quiet host, not judged but with the
  reference quiet alone right after, used to fail at once ("the screen pushed it up"); now they count as host busy and run again in
  the passes (never judged: still FAIL). One still busy at the end keeps its host busy FAIL. The report holds the passes' records to
  the walk's (a dropped or false record is a FAIL line of its own) and the OK line says how many were read again (`; 0 screens read
  again` on a quiet Mac). In the log, `-- pass N of at most 8` and `  again <screen> (pass N): judged ...` lines follow the walk.
  Budgets still wants the Mac mostly quiet for the walk (a busy walk leaves more to read again), but no longer 50 quiet minutes in a
  row. An insert is judged whatever the host reference reads beside it, as before, and never read away: journal-world-sun (main's
  World) reads 37-44 ms at 6x most times, but 52.3 once (Dec 11, the reference 1.21/1.36 by its frame) and 50.5 once (Dec 15,
  2.1/3.22), each the run's one `insert` FAIL, and 50.3 once alone (Dec 11). First whole run with the passes (fred105/null.html, Dec
  15, Spotify's renderer at 100-140% CPU and a Time Machine backup in the middle): 70 of 225 screens left busy, all 70 judged in pass
  2 with no failure, 5623 s; `FAIL 1`, that 50.5 ms insert in the walk (41.3 when the screen was read again). Mutants of this part:
  kit105/budmut/mut.py (not in the repo).
- For main, use a main checkout: /home/user/fuel is on claude/lucid-thompson-dc7gqa (main + 91–93 unreviewed, v118), and its
  local `main` branch is stale (item 89). Setup: `git clone -q --no-checkout /home/user/fuel <scratchpad>/wt-main && git -C
  <scratchpad>/wt-main checkout -q --detach $(git -C /home/user/fuel rev-parse origin/main) && ln -sfn /home/user/fuel/node_modules
  <scratchpad>/wt-main/node_modules`.
- Time on main (2026-10-29, cache v115): 2919 s, about 49 minutes. answer 16 s, smoke 6 s, contrast 3 min, layout 4 x 8 min,
  inventory 3 min, motion 10.5 min. Item tests add about 4 (q91), 3 (q92) and a few (q93) minutes each when they run.
- Output: the first line names the page (and its APP_BUILD), the checkout head and the log folder
  (`kit2/logs/runkit-<date-time>-<pid>/<step>.log`, gitignored). Next comes one line per step, `name: <final line> (<n> s)`, and then
  `kit: OK: ...` or `kit: FAIL n of m steps`. Exit status 0 means every step passed. A step passes only when it exits 0 and its last
  line starts with `OK:`. To read it, `grep -E 'FAIL|Error'` the output. `FAIL n` means checks failed: see the `  FAIL ...` lines in
  that step's log (budgets' `host busy ... frame not judged` lines mean the machine was busy every time that screen's frame was read, the passes after the walk too, with the screen held still: no verdict on its frame, neither OK nor FAIL; run budgets again when the machine is quieter). `FAIL (exit n) ...Error...` means the step crashed. `FAIL timeout` means it ran over the step limit. A line with
  nothing after `name:` or one that is missing means the run was cut off: open the log folder.
- Proof on main (page fred/null.html, checkout wt-main at 0abc05b): answer 1752 pass, 0 fail. smoke 14 checks. contrast 80 screens,
  186 checks. layout OK at every width. inventory nothing removed. motion 88 screens, 54 checks. q91–q93 skipped. `kit: OK: 9 steps
  passed, 3 item tests skipped (2919 s)`.
- Item screens: a screen an item brings carries `needs: '<selector>'` in lib/screens.mjs; run() skips it on a page without that element
  and prints `<name>: skipped (needs <selector>)`, so the audits still run on main and on branches that have not merged the item. Each
  audit's screen count is the screens it audited (layout's from run()'s results; its line adds `, N skipped (needs <selector>)` when
  any were skipped, e.g. `2 screens ... 6 skipped (needs #jhCam)` on main for the Journal ones). Item 91
  added six (needs '#jhCam'; the photo is chosen through the file input with q91/photos/bright.jpg): journal-header,
  journal-header-photo, journal-header-move, journal-home-photo, journal-home-photo-stripes, journal-compact-bar-photo. Remove photo
  asks with the browser's confirm(), so it has no screen. Proof on q91-photo (9d36e59, v116): `kit: OK: 10 steps passed, 2 item tests
  skipped (3539 s)`; contrast 86 screens, motion 94, inventory nothing removed (the 4 item 91 Privacy texts allowed), q91 324 checks.
  Again after the layout count fix (b6e785b): `kit: OK: 10 steps passed, 2 item tests skipped (3590 s)`; layout 83 screens (249
  opened) at 320/375/430 and 86 (258) at 390, nothing skipped there. On main's page the Journal screens give `2 screens ... 6 skipped
  (needs #jhCam)`.
- Item 92 added fifteen (needs '#jneTiles [data-jne=weigh]', the + New entry Weigh-in tile; seeds 'weights' = weigh-ins every Mon and
  Thu May 4 to Oct 26, a finished deficit Aug 31-Sep 27 and a current one from Oct 5, week 4 of 8 on the kit's Thu Oct 29, a reminder
  day with no weigh-in; 'weights-done' = without the current one): journal-weigh-in, journal-weigh-in-date (the day line tapped: Date
  and Clock time), journal-weigh-in-edit (Delete row), journal-home-weight, journal-list-weight, journal-list-all-weight (the "−x
  total" pill), journal-list-all-deficit (Deficit started, Deficit ended), journal-weigh-in-metric, volume-deficit (lime card, Weigh
  in), volume-deficit-metric, volume-view-deficit, volume-weeks-deficit (band, weight line), deficit-sheet-new, deficit-sheet-current
  (End deficit), settings-profile-weigh-in. journal-new-entry already shows the 8 tiles. A settings object two seeds both give (volume:
  goals + deficits) merges one level down. journal-weigh-in-date came after a skeptic found the kit had left it out: there the global
  input[type=date|time]::-webkit-datetime-edit{line-height:21px} cut the bottom of the 24/32 px day and time at 150%/200% (layout clip,
  4 new at 320 and 390); the app fix (1d22f01) gives #wghSheet's fields line-height:normal there (not inherit: the field's own line is
  21px), and q92's 320/200% section checks that line too. Proof on q92-deficit (1d22f01, v117, main with item 91 merged in),
  `KIT_ITEMS=92`: `kit: OK: 10 steps passed, 2 item tests skipped (4064 s)`; contrast 101 screens, layout 98 (294 opened) at
  320/375/430 and 101 (303) at 390, inventory nothing removed, motion 109, q92 285 checks. With KIT_ITEMS set, a skipped item's line
  said "not in this checkout" (q91 there) until 2026-11-05; it now says "skipped, not chosen (KIT_ITEMS=...), but item NN is in this
  checkout", and the kit line counts those. Once, `node motion.test.mjs <page> '<item 92 screens>'` sat idle (no CPU)
  in its Reduce Motion pass for 20 minutes and was stopped; the later runs (those screens again, each pass alone and together, then the
  whole kit) passed; MO_DEBUG=1 names the screen if it comes back.
- Item 93 added five (needs '#tkBig[aria-haspopup]', the ticket's big number as the How long button; plan-how-time and
  plan-how-distance already open How long from #tkBig when #howBtn is gone): plan-ticket-distance (How long › Distance › Done: "40 mi ·
  17 mph" over "about 2 h 21 m"), plan-how-run (a run's Distance pane: miles in tenths, Pace in "/mi"), plan-how-metric (km, km/h),
  plan-how-time-stacked (390 px, 200%) and plan-how-distance-stacked (320 px, 200%): each pair stacked, each wheel in its own box with
  its own band, the sheet scrolled to its end so both bands show. A screen can now carry its own text size (`scale: 2`) for a state that
  only larger text shows: contrast, motion and inventory see it at that size; layout, which sets 100/150/200% itself, audits it at that
  size only, at each width. The wheels stack at 150% (the Distance pair) and 200% (both pairs) at every width, and at 125% at 320 px.
  Inventory: allow.json lets the 17 How long losses pass, each with its reason (#howBtn and #howL; the four listbox wheels, now
  spinbuttons with the same ids; their aria-hidden option rows; #distMi, #distMph and #distTime, which main showed despite hidden; the
  texts "# h # m", "# mi", "avg speed", "minutes" and "ride time about # h # m"). Proof on q93-wheel (e2b21c6, v118, main with items 91
  and 92 merged in), `KIT_MAIN=<scratchpad>/fredm/null.html KIT_ITEMS='91 92 93'`: `kit: OK: 12 steps passed, 0 item tests skipped
  (4731 s)`; answer 1763 pass, contrast 106 screens, layout 103 (305 opened) at 320/375/430 and 106 (314) at 390, inventory nothing
  removed, motion 114, q91 324 checks, q92 285, q93 209. No app change was needed. On main's page (fredm) the five print
  `skipped (needs #tkBig[aria-haspopup])`.
- Item 95 brings no screens (settings-bottles and journal-header show its two fixes). Proof on q95-small (b750e93, v119, main 7016e8a
  with items 91-93 merged), KIT_ITEMS unset, `KIT_MAIN=kit95/fredmain/null.html` (main 7016e8a, v118), Mac Studio: `kit: OK: 13
  steps passed, 1 item tests skipped (4210 s)`; contrast 106 screens, layout 103 (305 opened) at 320/375/430 and 106 (314) at 390,
  inventory nothing removed (the bkbig entry off: item 95 is in the checkout), motion 114, q91 324, q92 285, q93 209, q95 46 checks.
- Item 96 brings no screens (sync logic only: its diff from main adds no ids or markup) and no exemptions. Proof on q96-sync (c05e5a5,
  v120, main 6a0e3d6 with item 95 merged in), KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main 6a0e3d6, v119), Mac Studio:
  `kit: OK: 14 steps passed, 0 item tests skipped (5116 s)`; answer 1763 pass, contrast 106 screens, layout 103 (305 opened) at
  320/375/430 and 106 (314) at 390, inventory nothing removed, motion 114, q91 324 (its sync focus check passes with item 95 in),
  q92 285, q93 209, q95 43 (its 3 not-vacuous checks skip: main has item 95 now), q96 101 (903 s). No app or kit change was needed.
- Item 97 brings three screens (needs '#prowBtn-worldmotion'): settings-fw and settings-fw-run (review round 2), Settings scrolled
  to the fred world group (Animate the world) on the Cycling and Running sides (they look alike: the run's graphite is on Plan only),
  and desktop-settings-fw (kit step, after a skeptic: the same group on the computer layout, 1280 x 800, opened from the sidebar's
  #sbAcct; at 150%/200% text that window is not the computer layout, so it opens from the header's button there). No screen shows
  fred world art until item 98. Proof on q97-fw-plumbing (3dce12f, v121, main 6a87e42 + item 97), KIT_ITEMS unset, KIT_MAIN default
  (fred/null.html = main 6a87e42, v120), Mac Studio: `kit: OK: 16 steps passed, 0 item tests skipped (5585 s)`; answer 1763 pass,
  contrast 109 screens, layout 105 (311 opened) at 320/375/430 and 109 (323) at 390, inventory nothing removed, motion 117, budgets
  109 screens (all zeros) + self-tests, q91 324, q92 285, q93 209, q95 43, q96 101, q97 128. No app change and no new exemption in
  the kit step. On main's page the three print `skipped (needs #prowBtn-worldmotion)`. Merged Nov 6 (main 2f8c5c9, v121): fred/null.html is now
  main with item 97, so the three screens run on main from here on.
- Item 98 brings 20 screens (needs 'css:.rwx-fred': a stylesheet rule names his layer, since fred is drawn only after a Crunch;
  run() reads `needs: 'css:<text>'` that way): plan-wx-fred-<sky> and run-wx-fred-<sky> for item 87's eight skies (?sky=, through
  open()'s new opts.query / a screen's query) and night (the ride at 8 pm: the made-up forecast is dark from 7 pm, so no sky and
  fred's still night vest), on the ride's #rWeather and the run's #runWx (graphite), and desktop-wx-fred (1440 x 900, rain: at
  1280 the results column gives the box 276 px, under fred's 339 px cut); the kit step added desktop-wx-fred-run (1280 x 800, fog:
  the run's box is 360 px there and fred shows; the first screen of the run on the computer layout, where main has two contrast
  failures of its own, KNOWN_ON_MAIN for that screen: the sidebar's labels and #prHead). New test q98/q98.test.mjs. q97's 'main' section skips on
  a main page that has item 97, and its 'still' section allows item 98's fred (LATER) only inside wxFred's body. q98 whole takes
  about 14.5 min on the Mac Studio: under a 10 min step, run it in three parts with Q98_ONLY (cache,looks,size,room,desk,enter,media,
  once,main; keep,settle,pause,still,self; remake,self2: 6.5, 4.9 and 3.0 min since the v5 review round 4; the once section has two
  devices on the q91 Firebase stand-in). motion's fw-l-in and fw-speed selectors follow the page's bundle build (main's 06:14: fw-l-in ungated; before v5, 19:46: '.fw-speed i').
  q98/reach98.mjs <page> prints fred's painted reach through his whole move in every weather look (q98 size uses its sampler).
  budgets: the frame rule is QUEUE.md's, the whole screen at most 4 ms at 6x (the 1 ms share for fred world the build added was
  withdrawn in the kit step's first fix); a screen over 4 ms is measured again with fred replayed, up to 3 windows, the lowest kept
  (frameLow). The skies read 0.4-1.5 ms alone on a quiet host but 3.6-4.3 with the desktop busy (screen sharing with a busy browser
  on screen; another browser test does the same), so since the second fix a screen's frame is judged only next to a quiet host:
  the kit's own reference page (budgets/hostref.html) is read just before and just after its windows and must be at most 1.8 ms a
  frame at 6x (quiet 1.1-1.7, busy 2.3-3.5); over it, read again 20 s later, up to 3 reads, then "host busy ... frame not judged"
  (the step fails with no verdict on that screen's frame, neither OK nor FAIL: run budgets again when the machine is quiet). The
  reference reads higher with anything drawing next to it, the screen under test too (it pushed a screen over 4 ms into "host
  busy"), so since the third fix the screen is held still while the reference is read (its timeline's playback rate 0, CDP
  Animation.setPlaybackRate) and its drawings are replayed before every window; a window kept must have the screen moving and 30
  frames, else a 'frame' failure (not measured). The OK line gives the reference's range. The flag for the app chat stands: item
  87's sky alone takes 3.6-4.3 of the 4 ms at 6x on a busy desktop. Third fix, budgets alone (about 8.5 min), at kit ab42642: OK
  (36 checks, the reference 1.19-1.72, costliest 1.78 ms, 510 s); with the desktop busy (screen sharing, a busy browser on
  screen) FAIL 20, all "host busy", the screens held still through the reads (the reference 3.16-4.45 next to them).
  Fourth fix (self-tests only, 38 checks): a 'frame' failure is followed to the step's last line (the walk's frame block is
  walkFrame, which the two-scene self-test runs with a list of its own and passes through report(): FAIL 1, no ok for the frame
  rule, no OK title; a made-up walk with two frame failures: FAIL 2), and frameHost's made-up windows read differently by read (the
  read judged is the one returned), with a host busy on the first read only on the real path, judged on the second read's windows.
  Proof at kit 329b3aa (about 9 min): OK (38 checks, the reference 1.22-1.67, costliest 1.58 ms, 547 s).
  Fifth fix (45 checks): the limits are QUEUE.md's (RULE_TEXT, main's budgets line word for word; BUDGET held to its numbers, the last
  line written from them, every CPU slowdown the kit gives logged and held to the rule's 6x); the report holds the walk's state
  against its failures (a number over its limit, FW running where the frame was not measured, a screen or self-test the host stayed
  busy for, fwMount spots never read at 6x, each with no failure, is a FAIL line of its own, "· the walk ·"); the walk's work on one
  screen is walker(), self-tested with probes under tiny limits; walkFrame self-tested on one bird (2 running); busy then quiet judged
  at a 7 ms budget (one frame failure on the second read's reading). Proof at kit d7c87f9 (about 10 min, once other agents' browser
  tests had finished: wait for them): OK (45 checks, the reference 1.17-1.75, costliest 1.39 ms, 596 s). Not self-tested then: walk()'s
  own two calls (walker with the walk's state and lists, and report()), but a list dropped there is backed by the walk's state, so the
  walk still fails on what it found (see DECISIONS, fix 5); self-tested since the sixth fix.
  Sixth fix (55 checks): a screen must open with Reduce Motion off and fred world's gate open (rule 'motion'; the walk's header comes
  from run()'s own option); a frame window must be read at the rule's 6x (frameCost returns the slowdown the page had, from RATES;
  another is a 'frame' failure, "not measured at 6x"); an insert is the drawing's build and the call (in the hooked copy FW's drawing
  functions are wrapped, and each app function that calls fwMount, wxFred on item 98's page, is timed from its start, so its work
  before the call is charged to it: a 60 ms build in wxFred now fails); the page opened again for the inserts must have had 6x from
  its start ('insert' failure "not opened at 6x"); the re-open is keyed on each call's spot and fwMount key, so each weather look is
  read at 6x (18 screens opened again on item 98's page, 2 before); a page with fred world's tag (any attributes), window.FW or
  fwMount but not all three fails. walk() itself is self-tested (plan-before, probes put in by an init script, a slow build among
  them), so its own calls (run()'s options, walker, report()) are covered; the walker self-test it replaces passed walker a re-open of
  its own. REF_MS is held to the record it was chosen on (a restatement). Proof at kit 5ff576a's budgets (about 14.5 min, once item 99's
  mutant run had finished: wait for other agents' browser tests): OK (55 checks, the reference 1.17-1.75, costliest 2.4 ms, slowest
  insert 8.1 ms at 6x, 870 s, 7 screens read again after busy readings as other tests started). Every round-6 mutant and fix 5's
  earlier ones fail a self-test (DECISIONS, fix 6).
  Seventh fix, the last (62 checks on a quiet host): walk() has no defaults. main names its state, its screens, BUDGET and the real wait,
  and the walk records them. After the walk, main holds it to what it asked (heldWalk: the rule's limits, the real 20 s waits, every
  screen walked or skipped for its needs), and the last line is written from the limits the walk judged by. The insert judged is the
  page opened again: the walk self-test's build is a fixed amount of CPU work, under 50 ms at 1x and over it at 6x. That page must be
  opened as the walk opens a screen (Reduce Motion off, the gate open), or its calls are refused ('insert', "not opened as the walk opens
  a screen"). fwMount's callers are read the app's way and by each column-0 function's braces (the main script read as JS), and the two
  must agree; the made-up caller is written as wxFred is. A screen whose gate stays shut fails 'motion' (self-tested with an init script
  that keeps html.fw-anim off). main's decision on fred world's parts is self-tested by running the step on made-up pages. Proof at kit
  a602834's budgets (about 10.5 min, run once the mutant lists and other agents' tests had finished): OK (62 checks, the reference
  1.12-1.41, costliest 1.65 ms, slowest insert 9.2 ms at 6x, 634 s; 129 screens walked and 16 skipped for their needs of 145).
  Every round-7 mutant and the earlier ones fail a self-test or one of main's checks (DECISIONS, fix 7).
  A narrow last check at f374e35 found no problems (round 7's and round 6's mutants rebuilt, each failing a check of its own): the
  budgets step's skeptic rounds are closed. Run budgets only on an idle Mac; host busy lines are the gate working.
  Proof on q98-wx-fred (38abbd6, v122), KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main 2f8c5c9, v121), Mac Studio:
  `kit: OK: 17 steps passed, 0 item tests skipped (7150 s)`; answer 1763 pass, contrast 129 screens (4 known
  on main), layout 123 (365 opened) at 320/375/430 and 129 (383) at 390, inventory nothing removed, motion 137, budgets 129 (31 with
  fred world art, 26 checks), q91 324, q92 285, q93 209, q95 43, q96 101, q97 127, q98 322 (865 s whole, under the 1500 s step). No
  app change and no inventory exemption in the kit step. On main's page the 20 print `skipped (needs css:.rwx-fred)`.
- Item 99 brings 16 screens (needs '#prowBtn-rider': settings-rider, -built, -look, -gear, -kit, settings-running-search-rider,
  desktop-settings-rider, plan-avatar-rider, desktop-avatar-rider; needs '#rRider': plan-closet-rider-hot, -mild, -cold, -freezing,
  -wet, -full, desktop-closet-rider), added in its build and review round 2, each checked again on a screenshot on the v8 page in the
  kit step; a screen can carry its own forecast (`wx: {lo, hi, rain}`) and the 'closet-full' seed. New test q99/q99.test.mjs (about
  15 min whole since ACCEPTED_V8; q99/mut99.mjs, 152 mutants). The kit step's one failure was motion's, main's too: dayFitRows (r1008)
  sets and clears an inline white-space in one statement on every fitAll, which the observer counted as scripted motion (the
  intermittent dayFitRows case item 98 met); the motion audit now judges an inline style by what each batch of records leaves, with a
  self-test probe (__moPa) that a set-and-clear in one task is not caught (DECISIONS "Item 99", kit step). Proof on q99-rider (6a8bb4e,
  v123), KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main 8c19078, v122), Mac Studio: `kit: OK: 18 steps passed, 0 item tests
  skipped (8937 s)`; answer 1777 pass, contrast 145 screens, layout 136 (404 opened) at 320/375/430 and 145 (431) at 390, inventory
  nothing removed, motion 153 (56 checks), budgets 145 (46 with fred world art), q91 324, q92 285, q93 209, q95 43, q96 101, q97 126,
  q98 321, q99 8609. No app change and no exemption in the kit step. On main's page the 16 print `skipped (needs ...)`. Merged Nov 21
  (main 8c66750, v123): fred/null.html is now main with item 99 (sha a3ea1d76), so the 16 screens run on main from here on.
- Item 100 brings 16 screens (needs '#planSky': plan-sky-sun, -rain, -snow, -night, -none, -noplace, -offline, -run, desktop-plan-sky,
  desktop-plan-sky-results, and from the kit step plan-sky-rain-320-200 and plan-sky-run-320-200, the line at 200% over the box's lower
  sky; needs '#planCrew': plan-crew, plan-crew-names, plan-crew-names-320-200, plan-crew-names-430-150). A screen may carry its own
  route (tried before the kit's). New test q100/q100.test.mjs (about 9 min; q100/mut100.mjs, 114 mutants). The kit step's skeptic found
  the layout audit blind to a covered tap target (it skips a target none of whose sample points a hit test reaches): after Save to
  Journal the box made the page long enough that the pinned Crunch sat under the "Saved to Journal" strip at 100% text. App fix
  784e9b2 (the pinned Crunch rides above the strip while it shows); q100's saved section holds it. Proof on q100-front (784e9b2, v124),
  KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main 8c66750, v123), Mac Studio: `kit: OK: 19 steps passed, 0 item tests skipped
  (10127 s)`; answer 1782 pass, contrast 161 screens, layout 150 (438 opened) at 320/375/430 and 161 (471) at 390, inventory nothing
  removed, motion 169 (56 checks), budgets 161 (all with fred world art: the box and crew sit in #view-plan on every screen), q91 324,
  q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388. No exemption in the kit step; the plan-saved KNOWN_ON_MAIN
  entry (main's cover at 150%/200%) is not seen on item 100's page and goes when item 100 merges. On main's page the 16 print
  `skipped (needs ...)`. Merged Nov 30 (main a2d78ab, v124): fred/null.html is now main with item 100 (sha b066bd39), so the 16 screens
  run on main from here on; the plan-saved KNOWN_ON_MAIN entry came out in item 101's kit step (ae5dca5: layout OK without it on
  plan-saved at every width and text size on main's page a2d78ab and item 101's; Crunch 8 px above the strip). CI runs on ubuntu-24.04
  (f880fab) until Playwright moves to 1.61 or later.
- Item 101 brings 18 screens (needs '#prowBtn-holidaylooks', each with its own fixed clock): plan-hol-diwali, -birthday, -halloween,
  -winter and -race-day-run (the run), each with its -card after Crunch; plan-hol-winter-none, -memorial-day, -lunar-new-year-night,
  -hanukkah-320-200, -eid-run-320-200, desktop-plan-hol and desktop-plan-hol-results (the build, d18f2e6), and from the kit step
  plan-hol-lunar-new-year-card (the card's line under the big temperatures with the sub-line moved down under it, the band). New test
  q101/q101.test.mjs (about 12 min; q101/mut101.mjs, 105 mutants). Proof on q101-holidays (cbdae43, v125), KIT_ITEMS unset, KIT_MAIN
  default (fred/null.html = main a2d78ab, v124), Mac Studio: `kit: OK: 20 steps passed, 0 item tests skipped (11497 s)`; answer 1795
  pass, contrast 179 screens, layout 166 (482 opened) at 320/375/430 and 179 (521) at 390, inventory nothing removed, motion 187 (56
  checks), budgets 179 (OK on the first run, the Mac quiet), q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650,
  q100 388, q101 366. No app change and no exemption in the kit step; the plan-saved KNOWN_ON_MAIN entry out. On main's page the 18
  printed `skipped (needs #prowBtn-holidaylooks)` until item 101 merged on Dec 3 (main f3d8c1e, v125): fred/null.html is now main
  with item 101 (sha1 20b4dbd0, rebuilt Dec 4; the old page kept as fred/null-a2d78ab-v124.html), so the 18 run on main from here on,
  and q101's main section needs all of item 101 when main has it (DECISIONS.md Item 101, Merge).
- Item 102 brings 15 screens (needs 'css:#planSky .pvs-k', the season line's rule; each with its own fixed clock, Reduce Motion on as
  every kit screen, so each is the still pose): plan-kom-chase (Jan 3 2027) and -takeover (Feb 2 2027), -takeover-lunar-new-year,
  -takeover-birthday, -chase-birthday, -takeover-valentines and -takeover-valentines-card (the card after Crunch in the weather look),
  -chase-run and -takeover-run (graphite), -chase-320-200, -takeover-320-200, -chase-still (Animate the world off), desktop-plan-kom-chase
  and -takeover (the build, 0762c1a), and from the kit step plan-kom-takeover-lunar-new-year-place-320-200 (review round 3's decided
  limit: "Rancho Santa Margarita, CA" set through Where, item 100's line five rows beside Kitty, the box past the Crunch bar). New test
  q102/q102.test.mjs (about 11 min since kit step fix 2; q102/mut102.mjs, 91 mutants). The kit step's skeptic found round 3's Kitty row rule right in its aim
  (the spot's box contradicted item 100's decided room, 4.5 px inside his spot) but blind to paint that is no svg shape's fill (the
  mutant kinkpaint passed): q102 now also reads what his spot paints (kpaintOf, pixels). On 43ef7df the kit step's last run, `kit: FAIL 1
  of 21 steps (12756 s)`, failed budgets with `FAIL 88`: 87 host busy lines and 1 real insert failure. plan-hol-lunar-new-year-night read
  52.5 ms at 6x; on this page that is Kitty's takeover, and fred's insert held Kitty's first mount. [Corrected Dec 3: this entry first
  called it host busy only.] A second skeptic found that, and that the quiet 40.5-42 ms met the build step's "about 40" trigger. Kit
  step fix (app 2e8a018, v126 kept; kit 7330e79): Kitty's first drawing waits for Permanent Marker (document.fonts.load, loaded or failed)
  and goes in after the box's render; fred's insert now 21-26 ms at 6x, Kitty's first 7-13. q102 gained section first (Kitty's first
  drawing outside wxFred with the font settled; a phase change later at once), and mut102 gained komcold, komstart and komeach (each
  FAIL). Proof on q102-kitty 2e8a018, KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main a2d78ab, v124), Mac Studio:
  `kit: FAIL 2 of 21 steps (0 item tests skipped, 12699 s)`. Budgets failed on 1 host busy line (no insert or frame failure; slowest insert
  30.2 ms). q96 failed 1 check: refocus, one sync pull inside its window, item 96's timing (the season's code does not run on today's
  date). Both steps rerun alone on 2e8a018: q96 `OK (101 checks)`; budgets `OK: fred world budgets: 194 screens ... (62 checks)` (1519 s;
  slowest insert 27.3 ms at 6x, item 99's desktop-avatar-rider; the season's screens 22.2-24.7). answer 1801 pass, contrast 194 screens,
  layout OK at 320/375/390/430, inventory nothing removed, motion 202 (56 checks), q91 324, q92 285, q93 209, q95 43, q97 128, q98 321,
  q99 8650, q100 388, q101 428, q102 340. No exemption in the kit step. On item 101's and main's pages the 15 print `skipped (needs
  css:#planSky .pvs-k)`. Run budgets on a quiet Mac: an `insert` FAIL line is a real failure even when host busy lines sit beside it.
  Kit step fix 2 (kit 84c4109, no app change): a second skeptic saw q102 fit fail an OK page once in three runs. kpaintOf (what Kitty's
  spot paints, pixels) took a change in the box for his paint. The cause is the Mac's network: headless Chromium goes offline for about
  0.6 s every few minutes (a blank page too), and item 100's box drops its forecast while offline (4 px shorter, no sky). kpaintOf now
  takes three shots a read (shown, hidden, shown) and uses a read only when nothing moved, no online or offline event came and the shown
  shots agree; a column stands only once two reads agree (six reads at most, none confirmed fails as not read). Its self-test is q102
  section kpaint (7 checks; the old measure FAIL 7). On 2e8a018 with that kit, q102 alone (runkit's step command) gave `OK (347 checks)`
  3 of 3 (642-645 s), and kinkpaint and kinkshift `FAIL 4`. A "kpaint note" line in q102's log is a case read more than twice, with why.
  The clean run (kit 7bb42cc, Dec 3-4): every step OK on 2e8a018, budgets alone once Spotify was quiet (194 screens, 62 checks). Merged
  Dec 4 (main b55b7a5, v126): fred/null.html is now main with item 102 (sha1 1f7e5aa7, the same index.html as fred102's 2e8a018; the
  pages before it kept as fred/null-f3d8c1e-v125.html and fred/null-a2d78ab-v124.html), so the 15 run on main from here on, and q102's
  main section needs all of item 102 when main has it (DECISIONS.md Item 102, Merge).
- Item 103 brings 16 screens (needs '#jWorld', the World's spot; settings.journalHeader {style:'world'}, the sky from one forecast seeded
  in the device's cache by wx103, the screen's ?sky= picking it): journal-world-sun, -heat, -clouds, -fog, -rain, -snow, -night (a clear
  night ride at 16:00), -day (none saved), -run, -320-200 (the title under the camera and +, the band 130 px with its left fade), -winter
  (Dec 24, the day's line), -motion-off, -sheet (the four looks, the World chosen), -compact-bar (scrolled to 250: the bar whole, the
  World's foot under it and moving; the end of the scroll runs nothing of the World, so it has no screen) and desktop-journal-world (the
  build and its rounds), and from the kit step journal-world-winter-320-200 (Dec 24 at 320 x 568 / 200%: the band at its 100 px floor,
  the title and "Happy holidays" under the buttons). New test q103/q103.test.mjs (about 14.5 min; q103/mut103.mjs, 101 mutants). Kit
  step fix (case b, the audit): q102's diffs end at b55b7a5 (main with item 102 merged) whenever it is an ancestor of the checkout's
  HEAD, else HEAD, so on q103-world and main from now on they read item 102's own lines without Q102_HEAD (HEAD's item 103 timers failed
  its timer check 1). Proof on q103-world (83185d7, v127, fred103 sha1 2ce44d48), KIT_ITEMS unset, KIT_MAIN default (fred/null.html =
  main b55b7a5, v126), kit 7d08cd0, Mac Studio: `kit: OK: 22 steps passed, 0 item tests skipped (13970 s)` on the first run; answer
  1811 pass, contrast 210 screens, layout 194 (556 opened) at 320/375/430 and 210 (604) at 390, inventory nothing removed, motion 218
  (56 checks), budgets 210 (the Mac quiet: costliest frame 2.96 ms, slowest insert 41.1 ms at 6x, 1551 s), q91 324, q92 285, q93 209,
  q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347, q103 256. No app change and no exemption in the kit step.
  On main's page the 16 print `skipped (needs #jWorld)`. Step times: motion 1180 s and layout-390 1013 s of KIT_TIMEOUT's 1500 (DECISIONS.md
  Item 103, Kit step). Merged Dec 5 (main 2fb6e2e, v127): fred/null.html is now main with item 103 (sha1 2ce44d48, byte for byte
  fred103's 83185d7 page; the pages before it kept as fred/null-b55b7a5-v126.html, fred/null-f3d8c1e-v125.html and
  fred/null-a2d78ab-v124.html), so the 16 run on main from here on, and q103's main section needs all of item 103 when main has it (the
  page before the merge, Q103_PREV, default fred/null-b55b7a5-v126.html, still none). q103's sync section takes its older build from
  Q103_PREV once main has item 103 (DECISIONS.md Item 103, Merge).
- Item 104 brings 10 screens (needs 'css:.rw-ban', the race-site banner's rule; over the races seed, the race's site mark fresh from Jan
  1 unless noted, each in its still pose under the kit's Reduce Motion): race-win-pr (kitr7, "PR 5:03:30"), -place (kitr6, "#3 of 30
  AG 1:11:10"), -still (kitr7 played already), -run (the run's side: the detail has no graphite, the same site), -320-200, -motion-off,
  -crew-off (the rider and fred), -rider (signed in, RIDER99, after a Crunch) and desktop-race-win (the 760 px dialog, four crew) (the
  build and its rounds; race-win-reduce-motion dropped in build check round 1), and from the kit step race-win-long (kitr9 added to the
  seed: "PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40", three lines at 390 px, five at 320 px / 200%). A race opened
  from a race to come's detail (Open that race) lands on race-win-pr's detail, so it has no screen; q104 once checks that path. main's
  race-detail screen shows the still site too. New test q104/q104.test.mjs (about 7.5 min; q104/mut104.mjs, 101 mutants). mut103 runs
  only on item 103's page (its nopark patch reads fwViews as item 103 left it; nothing runs it on a later page). Proof on q104-race
  (7a94e4c, v128, fred104 sha1 f7f4613b), KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main 2fb6e2e, v127), kit cd6d929, Mac
  Studio: run 1 `kit: FAIL 1 of 23 steps (0 item tests skipped, 15146 s)`, every step OK but budgets (`FAIL 112`, all host busy:
  Spotify's renderer at 100-150% CPU), then budgets alone once the Mac was quiet `OK ... (62 checks)` (220 screens, host reference
  1.06-1.73 ms, costliest frame 3.28 ms, slowest insert 45.6 ms at 6x on item 103's journal-world-320-200); answer 1820 pass, contrast
  220 screens, layout 203 (581 opened) at 320/375/430 and 220 (632) at 390, inventory nothing removed, motion 228 (56 checks), q91 324,
  q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347, q103 262, q104 242. No app change and no
  exemption in the kit step. On main's page the 10 print `skipped (needs css:.rw-ban)`. Step times: motion 1214 s and layout-390 1055 s
  of KIT_TIMEOUT's 1500 (DECISIONS.md Item 104, Kit step). Merged Dec 9 (main 26db949, v128): fred/null.html is now main with item 104
  (sha1 f7f4613b, byte for byte fred104's 7a94e4c page; the pages before it kept as fred/null-2fb6e2e-v127.html,
  fred/null-b55b7a5-v126.html, fred/null-f3d8c1e-v125.html and fred/null-a2d78ab-v124.html), so the 10 run on main from here on, and
  q104's main section needs the rest of item 104 when main has any part of it: the build's decisions 1-13 and 19 of the 22 choices
  for Mark each have a case or more on main's own page, not every case (six skeptics' fixes, Dec 9-15: the first added a place 1-3,
  the computer layout's four crew, the crew switched off, and Reduce Motion and Animate the world off spending the mark; the second
  the rest, among them parking, the two once-marks, the crew's medals and a glum friend, print and forced colours, the run's side,
  the 320/200% fold, the importers and restore, the shortcuts, the backup and the troubleshooting copy; the third made the backup
  and the copy by value (the same before and after a play and beside another device's, no start or spent time in them whole or as
  ms), the crew on the holiday dates, and friend 4's straight face grinning at a Sep 26 win; the fourth gave that other device a
  start of its own (Feb 1, not Jan 1) and read back each time the comparison set aside by shape (ISO, ms, the date string), but
  the start's day in such a shape still passed [skeptic 5]; the fifth (Dec 10) sets aside only the backup's and the copy's own
  times, by place, each the time it was made, so the start in any spelling that tells Jan 1 from Feb 1 (its day in any shape)
  shows, and a spent time whole, to the ms or to the second, but not inside those places [skeptic 6]; the sixth (Dec 15) holds each
  of those places, whole, to the page's own spelling of a moment while the text was made, so they show there too; main 38 checks,
  q104 whole on main's page 278 in 546 s at the fourth).
  Not on main: choice 16 and choice 15's sync (a signed-in device pair: q104 devices), choices 21 and 22 (nothing of item 104's to
  see), the cheer's frown, brows and flat tyre (Marc's alone, never at a win); not seen in the backup or the copy: a spent time
  coarser than the second (10 s, a minute or more) where the text's own time stood before the play; a start as its year, day of
  the month or time of day alone; which moment, between the page's clock read before and after, a text's own time names; the
  backup's file name (not read). The page before the merge, Q104_PREV, default fred/null-2fb6e2e-v127.html, still none. q104's
  cache and trigger sections match Q104_PREV, not main, once main has item 104 (DECISIONS.md Item 104, Merge).
- Item 105 brings 5 screens (needs 'css:.sc-btn', the Share image button's rule; over the races seed, kitr6 and kitr7 played already
  on this device, so each site is still): race-share-pr (kitr7), race-share-place (kitr6), race-share-run (the run's side: the detail
  has no graphite, the same picture), race-share-320-200 and desktop-race-share (the 760 px dialog), each the button under the whole
  race site (the build; none added in the kit step: the button has no busy look, the failed make shows main's toast, the card is never
  put in the page). New test q105/q105.test.mjs (about 5 min; q105/mut105.mjs, 94 mutants). mut104 and the older sets run only on
  their own item's page (their MUT_SRC default); on item 105's page one of mut104's 101 patches (cache, APP_BUILD v128) no longer
  finds its text, and nothing in the kit runs them there. Kit step change: budgets reads its busy screens again by itself and has a
  7200 s limit (d819649; above). Proof on q105-share (c54ee59, v129, fred105 sha1 64d6d471), KIT_ITEMS unset, KIT_MAIN default
  (fred/null.html = main 26db949, v128), kit b22efd5, Mac Studio, the fourth whole run (Dec 15-16, logs runkit-20261215-212022-87443):
  `kit: OK: 24 steps passed, 0 item tests skipped (15713 s)`; answer 1829 pass, contrast 225 screens, layout 207 (591 opened) at
  320/375/430 and 225 (645) at 390, inventory nothing removed, motion 233 (56 checks), budgets 225 (69 checks, 7 screens read again in
  1 pass; host reference 1-1.78 ms, costliest frame 3.69 ms, slowest insert 47.7 ms at 6x on item 103's journal-world-fog, 2047 s),
  q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347, q103 262, q104 278, q105 94.
  The three runs before it had every step OK but budgets (a timeout at 2700 s, `FAIL 25` and `FAIL 117`, all host busy: the last sat
  next to Spotify's renderer, Spotlight's indexer and a backup for its whole 110 minutes, which the passes cannot help). No app change
  and no exemption in the kit step. On main's page the 5 print `skipped (needs css:.sc-btn)`. Step times: motion 1260 s and layout-390
  1079 s of KIT_TIMEOUT's 1500. journal-world-sun's insert (main's World) went over 50 ms in 2 of 9 whole walks [the log's
  fact-check: 2 of the 9 walks that read it, two of the nine cut off later by the 2700 s limit]: a kit run can fail on it whatever
  the item (DECISIONS.md Item 105, Kit step). Merged Dec 16 (main 832de64, v129): fred/null.html is now main with item 105 (sha1
  64d6d471, byte for byte fred105's c54ee59 page; the page before it kept as fred/null-26db949-v128.html, beside the older ones),
  so the 5 run on main from here on. q105's main section holds main with item 105 to a few cases: the build, one Share button on a
  PR's detail (kitr7) and none on a race with no win (kitr1), a tap sharing one 1080 px PNG alone with the race's name on it, or
  downloading it, and nothing saved; its header names what it does not sample on main. The page before the merge, Q105_PREV,
  default fred/null-26db949-v128.html, still none. Since a skeptic (Dec 16) a see-through button is not seen, and a Share button is
  counted by its id, its data-rd=share or its words, on main and in the button section. q105's cache, button, budgets and copy
  sections match Q105_PREV, not main, once main has item 105 (DECISIONS.md Item 105, Merge).
- Item 106 brings no screen (nothing on one changed). New test q106/q106.test.mjs (about 35 s; q106/mut106.mjs): the icon files, read
  from the checkout (Q106_SITE another folder), fred in them against the page's own FW.bird(), the maskable circle, the favicons' word,
  make-icons.mjs twice and --check (on a Mac), package.json's "test" line naming every engine test, item 106's own files on disk, and the page given with
  the sw.js beside it, against the checkout's last commit (so commit first, then mknull.sh), the 13 files it changes and no other, the site over http in Chromium and WebKit with its service worker and the v129 to v130
  update, three screens against 832de64's page (built from git). q105's offline section serves every file SHELL names from its checkout
  (give it Q105_REPO when the page is another branch's; runkit does). Proof on q106-icon (5a6758b, v130, fred106 sha1 a09b99e0),
  KIT_ITEMS unset, KIT_MAIN default (fred/null.html = main 832de64, v129), kit 29aff96, Mac Studio, the first whole run (Dec 16, logs
  runkit-20261216-073655-31459): `kit: OK: 25 steps passed, 0 item tests skipped (17127 s)`; answer 1834 pass, contrast 225 screens,
  layout 207 (591 opened) at 320/375/430 and 225 (645) at 390, inventory nothing removed, motion 233 (56 checks), budgets 225 (73
  checks; 81 screens and 4 self-tests read again in 1 pass, Spotify busy through most of the walk; costliest frame 1.99 ms, slowest insert 39.3
  ms at 6x on journal-world-sun, 3414 s), q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428,
  q102 347, q103 262, q104 278, q105 100, q106 79. No app or kit change and no exemption in the kit step (DECISIONS.md Item 106, Kit step).
  Merged Dec 18 (main 5ebba49, v130): fred/null.html and its sw.js are now main with item 106 (sha1 a09b99e0, byte for byte fred106's; the
  page before it kept as fred/null-832de64-v129.html, which has no sw.js of its own: the one in fred/ is main's). q106 is 80 checks on it:
  its main section holds main's four links, and in the sw.js beside main's own null.html CACHE and SHELL; its header names what it does not
  read on main. mut106 has 92 mutants. cloudPage (lib/screens.mjs) now writes kitcloud.html again whenever it is not the copy of the page
  asked for, so a kept page's signed-in screen is its own (DECISIONS.md Item 106, Merge).
- Reloads: on about 1 reload in 8-15, Chromium gives a file:// page a blank, throwaway localStorage (the next load sees the real
  store again; an http origin never does this). lib/open.mjs seeds once per open() with a token in localStorage and marks such a load
  `window.__kitFresh`; use `reload(p)` from lib/open.mjs in tests, which loads again when that happens. Measured with
  `node tools/reseed-probe.mjs <page> lib/open.mjs 150`: 0 lost in 600 reloads after the fix (before: 6-8 in 90). q91-q93 keep their
  own reload helpers (they put kept keys back) and pass with the new opener.
