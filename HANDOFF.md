# Handoff · fred queue · 2026-11-05 (MacBook Pro → Mac Studio)

Written by the session that ran the queue on Mark's MacBook Pro (M1 Pro, 16 GB) from Nov 1 to Nov 5. Work moves to the Mac Studio
because the laptop sleeps (two long runs died with it) and has 16 GB. This file is on the `kit-backup` branch of
`marksmccabe-ctrl/fuel`; read it all, then `RESUME.md` (same branch: the "Mac setup" section and the standing rules) and `DECISIONS.md`.

## 1. Where everything is

| Branch (GitHub) | Holds | State |
|---|---|---|
| `main` | The deployed app: items through 93 plus item 95 (merged Nov 5 as 6a0e3d6, cache v119) item 96 (merged Nov 6 as 6a87e42, cache v120) and item 97 (merged Nov 6 as 2f8c5c9, cache v121) and item 98 (merged Nov 7 as 8c19078, cache v122) and item 99 (merged Nov 21 as 8c66750, cache v123) and item 100 (merged Nov 30 as a2d78ab, cache v124), and the queue commits "Queue items 95-96" and "Queue items 97-106" (QUEUE.md text only) | Deployed main has items ≤ 100 (94 waits for its text) |
| `kit-backup` | The browser test kit (`kit2/`), this file, `RESUME.md`, `DECISIONS.md`, `review/fred-world-findings-2026-11-05.json` | Current |
| `q95-small` | Item 95, built, reviewed (4 rounds, dry), kit step done, logged | Merged into main (6a0e3d6) |
| `q96-sync` | Item 96, built, reviewed (7 rounds, ended at eafa457), main (item 95) merged in (c05e5a5, v120), kit step OK (Nov 6) | Merged into main (6a87e42) |
| `q97-fw-plumbing` | Item 97, built, reviewed (6 rounds, round 6 dry, ended at 3dce12f, v121), kit step OK after a skeptic (Nov 6), logged | Merged into main (2f8c5c9) |
| `q98-wx-fred` | Item 98, built on fred world v5, reviewed (5 rounds), kit step OK after skeptics (Nov 7), logged | Merged into main (8c19078) |
| `q99-rider` | Item 99, built on fred world v7 (09:29), acceptance checks and 7 review rounds; fred world v8 (14:45) inlined at 6a8bb4e (v123); v8 check rounds 1 and 2 done; v8 accepted (Mark: item 99 ships on v8; FROM-APP-CHAT-7 asks the design chat for polish, a v9 a later item takes); q99 green on v8 with ACCEPTED_V8 (DECISIONS.md Item 99 "Bundle v8 accepted": `OK (8608 checks)`, main second `OK (8609)`; all 152 mutants fail); kit step done Nov 21 (runkit `kit: OK: 18 steps passed, 0 item tests skipped (8937 s)`, no app change, one motion audit fix, no exemption); its skeptic found nothing; logged (61bf62d) | Merged into main (8c66750) |
| `q100-front` | Item 100 (Front page: the sky card and the crew), from main 8c66750: first step fred world v9 (built Nov 20, 17:38) inlined with fw-inline.mjs at 11a8d56 (cache still v123; the build step bumps to v124); q97, q98 and q99 take v9 (a v8 page fails their cache sections), q99 OWN.boots #B0343A, ACCEPTED_V8 entries 1-5 dropped by the rule (entry 6 stays); q99 `OK (8650 checks)` with main second (FORMER_V8 keeps the retired cases measured on every screen and skin: v9 check round 1; V8_NEAR keeps every list and item item 99 measured on Safari and 3x on v8, and the thermal jersey's cuff is held to its sleeve: round 2), all 158 mutants FAIL, and the rider screens' audits pass (DECISIONS.md Item 100, Bundle v9); build step done Nov 22 (b7b8f1b, f639375; cache v124): the sky box between the ticket and Settings (item 87's sky and item 98's fred through the card's own code, one line time · place · temperature, the cap without a live forecast, Crunch's fetchWeather asked quietly when Plan opens, throttled; out after Crunch and beside Results on the computer layout), the crew after the footer (five a day by the local date, never both Robs, kept fwMount spots, fw-vm0 offsets, one body size, 8 px room rule, not on the computer layout, left out on the run's graphite: provisional), Settings › fred world Show the crew / Show their names; tests/engine/crew.test.mjs; kit: 14 screens, q100 `OK (114 checks)` with main second, all 40 mut100 mutants FAIL, q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, inventory, contrast and layout on the new screens OK, the whole 390 px layout OK, npm 0 fail (q97, q98, budgets self-tests and layout taught the front page: DECISIONS.md Item 100, Build); build check round 1 done Nov 22 (891b7e0, still v124): all 19 problems real and fixed: the box keeps its own copy of a live forecast (Save, + New ride, a day and back), a late or hung box lookup writes and holds nothing (Crunch waits at most 4 s), the ride changed mid-lookup is asked, offline is the cap, fred's room only beside him (long places whole), an old backup keeps the crew switches; q100 `OK (155 checks)` (the checkers' build FAIL 15), 26 new or changed mut100 mutants all FAIL, q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Build check round 1); build check round 2 done Nov 22 (0137d7a, still v124): all 13 problems real and fixed: the place word by word with each dot held to its word (no empty band beside fred, no row starting with a dot), the crew capped at 76 px a body (tablets, a phone turned), print without fred's height, the box's failed lookup takes nothing in (Crunch looks up as main; the shared forecast shown only under an hour old), weather.gov 8 s at most and a Crunch takes over the box's lookup once it has its forecast (a late answer kept); q100 `OK (249 checks)` (round 1's build FAIL 26), all 80 mut100 mutants FAIL (18 new c2), q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Build check round 2); review round 3 done Nov 22 (c894d7b, still v124): all 9 findings fixed: a saved forecast Crunch fell back on no longer holds the box on the cap once the network is back (it asks after its 10 minutes), the box named "Run forecast" on the run, the line no longer rewritten on every render; q100 held from both sides on the 10 minutes, the 15 s give-up and weather.gov's 8 s, a restored file's own crew switches, the crew kept when the names change, Privacy at every size on the sign-in page; q100 `OK (276 checks)` (the unfixed page FAIL 4), all 95 mut100 mutants FAIL (15 new r3), q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Review round 3); review round 4 done Nov 22 (e7befd9, still v124): all 3 findings fixed: the box goes the moment results show (skySync), so a Crunch in WebKit (iPhone, Safari) lands 13 px under the header as main, not 118 px past the results' top; the crew keeps the home indicator's inset below it, so it shows on a Face ID iPhone used as the installed app (35-39 px clear); q100 now checks the box in metric units and after a Units change; q100 `OK (289 checks)` (the unfixed page FAIL 11), the 7 new rv4 mutants and the 3 on changed text FAIL (102 in all), q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Review round 4); review round 5 done Nov 22 (5f58e13, still v124): both findings fixed: the sky line's weekday and time are their own pieces, so at iPhone Larger Text sizes (40-53 px) on a 320 pt screen the time goes under fred whole, never "8:00 A / M" or a row starting with the dot; q100 now holds the box's lookup when the app comes back to the front and when the signal comes back; q100 `OK (305 checks)` (the unfixed page FAIL 12), the 4 new rv5 mutants, the 3 on changed text and 2 other fit mutants FAIL (106 in all), q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Review round 5); review round 6 done Nov 22 (db59e7a, still v124): all 3 findings fixed: a Crunch waits on the box's lookup while it is still answering (2.5 s a request: 4.5 s, one request of each kind, not 9.4 s with every request twice), and with a saved copy of the ride in hand takes it after 4 s at most when the box's lookup hangs or fails (it made an unbounded lookup of its own); q100 now reads both crew switches as shown after each tap, reload, sync and restore; q100 `OK (312 checks)` (the unfixed page FAIL 2), the 3 new r6 mutants, the 3 on changed text and nobusy FAIL (109 in all), q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Review round 6); review round 7 done Nov 23 (no app change: db59e7a, still v124): its one finding was a test gap: q100 now reads the crew list's accessibility tree (a list "The crew" of the five names, or nothing) after each names change made with the page open (the tap, a sync, the restores), not only at load; q100 `OK (319 checks)`, the new r7 mutant FAIL (110 in all), q97 128, q98 253/49/21, q99 8650, motion, budgets, smoke, contrast, layout 320/390, inventory, npm 0 fail (DECISIONS.md Item 100, Review round 7); kit step done Nov 23 (no app change: db59e7a, v124): the whole kit, KIT_ITEMS unset, `kit: OK: 19 steps passed, 0 item tests skipped (10052 s)` on the first run (contrast 161 screens, layout 150 / 161 at 390, inventory nothing removed, motion 169, budgets 161, q91-q100 all OK, q100 319 checks); the 14 screens checked again on screenshots, two added (plan-sky-rain-320-200, plan-sky-run-320-200: the line at 200% over the box's lower sky, for contrast and motion); no exemption, no audit change (DECISIONS.md Item 100, Kit step); kit step skeptic done Nov 23 (784e9b2, still v124): one finding, real, item 100's: after Save to Journal the box made the page long enough that the pinned Crunch sat on the tab bar under the "Saved to Journal" strip (11 of 56 px showing at 100% text; the layout audit skips a covered target, and the kit step's note had wrongly called it not item 100's): now, while the strip shows on a phone, the pinned Crunch rides above it (--pbsh, the strip's height) at every text size, which ends main's 150%/200% cover too; q100's new saved section holds it (every frame of the strip's first second, a scroll through the page, back on the tab bar after; 16 phone sizes, WebKit, the computer layout), its 4 mutants FAIL (114 in all); the whole kit again `kit: OK: 19 steps passed, 0 item tests skipped (10127 s)` (q100 388 checks); no exemption, no audit rule change (DECISIONS.md Item 100, Kit step, Skeptic 1) | Merged into main (a2d78ab, Nov 30): Mark accepted the v9 boots and gave the crew's consent (docs/LEGAL.md 0392f19, log 3d094e5); the crew on the run's graphite stays left out (provisional) |
| `q101-holidays` | Item 101 (Holidays and the birthday look), stacked on q100-front 784e9b2 (worktree wt-q101; merges after item 100, takes q100-front again if it moves); fred world v9 unchanged (FW.HOLIDAYS has every id); build step done Nov 24-30 (ab36303, 3544779; cache v125): one look at a time by the device's local date now (care holidays > birthday > the rider's race day > KOM Kitty's slot for item 102 > other holidays > the weather look; ties: the shorter span, then FW.HOLIDAYS order; no race look on Memorial Day weekend), the fixed dates, nth weekdays, Easter by the Computus and a five-year table 2026-2031 (Lunar New Year, Diwali US date, Hanukkah from 16:00 the evening before, Eid al-Fitr and al-Adha first days, the Tour's announced dates else the usual pattern), fred in the look on every spot of items 98 and 100 (the sky still the forecast's), the line naming the day (box beside fred, card under him), Settings › fred world Holiday looks / Cultural and religious holidays (stored once tapped, synced key by key, kept by an old backup), print and forced colours keep the line; tests/engine/holidays.test.mjs (13 tests); kit: 17 screens, q101 `OK (190 checks)` with main second, all 63 mut101 mutants FAIL, q100 388, q99 8650, q98 253/49/21, q97 128 (q97 and q98's self-test taught item 101: 184eddb, 856dce5), smoke, inventory, contrast, layout 320/390, motion OK, npm 0 fail; budgets no verdict yet (every FAIL host busy: the Mac in use; every other rule passes); contact sheet of all 19 looks in Dropbox 00_T/handoff/item101-looks/ (DECISIONS.md Item 101, Build, with the table's sources as QUEUE_LOG text); build check round 1 (Nov 30): main merged in (653d920, item 100 on main), c583cf5: the Easter weekend "Happy spring" (no faith greeted), the box's room 3 px shorter (no lone "Happy" at 200%), the card's line under fred's feet (holCardFit), the date read each minute; q101 `OK (252 checks)` (on 3544779 FAIL 31), 77 mutants (14 new, 4 reworked: all FAIL), q100 388 with main 8c66750 second (main with item 100 second: FAIL 1, only its "no box on main" check), q99, q98, q97, motion, smoke OK, npm 0 fail, budgets host busy only, contact sheet rebuilt; Thanksgiving's art (reads as race day without its line) for the design chat; build check round 2 (Nov 30, d257d2e): the card's line 1.6em from the sub-line, the day's name whole, the band (the sub-line moves down under the line, so it stays at fred's feet; under the temperatures where they wrap below them: 127 listed cases of 630), the box's line one piece; q101 `OK (322 checks)` (on c583cf5 FAIL 46), 11 new mutants, q100 taught that main has item 100 (388 OK), q99, q98, q97, motion, smoke, contrast, layout 320/390, inventory OK, budgets OK (a frame verdict: 4 ms), npm 0 fail, contact sheet rebuilt; review round 3 (Dec 1, 51e26c3, kit db6bf37): Copy for troubleshooting leaves the card's day line and fred's art out of its screen text (it gave the birthday, a race today and the care switch), the card's line box hugs its words (no forecast word under it for a tap, a selection or VoiceOver), q101 tightened (the line painted on top at 4.5:1 from pixels, 4 px from the big temperatures, the listed cases under the temperatures with the band, forced colours light and dark on the card); q101 `OK (337 checks)`, 11 new mutants and 11 rerun all FAIL (99 in all), q100, q99, q98, q97, motion, smoke, contrast, layout 320/390, inventory OK, npm 0 fail, budgets host busy only (4 runs; 14 of 17 screens judged at most 2.09 ms a frame; to repeat on an idle Mac); looks unchanged (contact sheet kept); review round 4 (Dec 1, 7ae53c1, kit b65f385): q101 holds the line's place in WebKit (a webkit section: the box whole and no row short at 320/200, 375 and 390 px at 150% and 17 px; the card and the run's under cardRule at 17, 24 and the Mac's 13 px, 48 listed cases under the temperatures; runs labelled by their real root), and the app moves the card's line down to fred's feet where the reading is shorter than him (the Mac's 13 px, 430 px and the computer layout: it sat 2.3 px into his feet); q101 `OK (360 checks)`, 3 new mutants and 14 rerun all FAIL (102 in all), q100, q99, q98, q97, motion, smoke, contrast, layout 320/390, inventory OK, npm 0 fail, budgets host busy only (3 runs; the first judged all 17 screens at most 2.3 ms a frame); contact sheet kept; review round 5 (Dec 1, cbdae43, kit 94d390e): on a page Chrome's or Edge's Translate rewrote (the words in <font>) holCardFit threw on every fit, the card's line fell from fred's feet and fitAll's later fits stopped; `at` now reads every text node, and a fit that throws keeps the last one (logged); q101 also changes the box in place from look to look (midnight, the care switch on Dec 25 2027: the same line, the new day's words) and asks for fred's drawing in the card loops; q101 `OK (366 checks)`, 3 new mutants and 16 rerun all FAIL (105 in all), q100, q99, q98, q97, motion, smoke, contrast, layout 320/390, inventory OK, npm 0 fail, budgets OK on the fourth run (17 screens judged, at most 1.47 ms a frame; three before host busy only); contact sheet kept; review round 6 found nothing (the review ended at cbdae43); kit step (Dec 1, kit ae5dca5): the 17 screens shot again on cbdae43's page, each shows what its name says; one screen added, plan-hol-lunar-new-year-card (the card's line under the big temperatures with the sub-line moved down under it, the band: no screen showed it at any size the audits open); layout's plan-saved KNOWN_ON_MAIN entry out (item 100 on main: layout OK without it on main's page and this one, Crunch 8 px above the strip at every size); `kit: OK: 20 steps passed, 0 item tests skipped (11497 s)` on the first run (contrast 179 screens, layout 166/179, inventory nothing removed, motion 187, budgets 179 OK, q91-q101 OK, q101 366); no app change, no exemption | Built, reviewed, kit step OK (Dec 1); before shipping: someone who celebrates signs off Hanukkah, Diwali, Eid and Lunar New Year, Mark confirms how quiet Memorial Day is; then log and merge |
| `q102-kitty` | Item 102 (KOM Kitty season), stacked on q101-holidays cbdae43 (worktree wt-q102; merges right after item 101, takes q101-holidays again if it moves; must be on main by Jan 1, 2027 or it waits a season); fred world v9 unchanged; build step Dec 1 (647ac88, 99c1af9; cache v126): holKitty fills item 101's slot (FW.komPhase of the local date: chase Jan 2-4, takeover Jan 5 - Mar 6, under Holiday looks), the season in the front-page box only (ride, run, computer layout; the weather card keeps fred), chase: fred worried on his bike with Kitty creeping up behind, takeover: Kitty in fred's place with fred peeking from the bottom edge (still pose: peeking), the line "KOM Kitty season · fred is back Mar 7" (#planSkyK), wrappers inside the drawings (never o.cls), on a care holiday / birthday / race day fred wears that day's look in the box, Valentine's Day never shows; tests/engine/kitty.test.mjs, holidays.test.mjs taught the season; kit: 14 screens (plan-kom-*, desktop-plan-kom-*), q102 (186+ checks), mut102 (56 mutants), q101 and q97 taught item 102; contact sheet in Dropbox 00_T/handoff/item102-kitty/ (DECISIONS.md Item 102, Build); build check round 1 Dec 2 (afd2a54): the season line steps down at 320 px with large text (min(.9375rem, (100vw - 66px) / 8.9)) so on Lunar New Year, the birthday and race day at 320 / 200% Kitty and the peeking fred share the screen; q102 taught the season's own moves (fw-creep, fw-flee, fw-speed, fw-peek, on first sight and on a change), print and forced colours on the run and the computer layout, the drawings' rects (inside the box, at their spots' width), Kitty and fred on the screen together, every Settings row and the saved keys as item 101's page, no second timer; mut102 66 mutants (DECISIONS.md Item 102, Build check round 1); build check round 2 Dec 2 (no app change, afd2a54 still the head): q102 taught the device's date over the planned ride's (#wxDate), the fit on the run's graphite, the still pose after the settle with motion on, item 100's line and the day's line in the season (ink, print, forced colours), the computer layout's season line ink, titles only (item 76), the clear night in both phases with motion on, Kitty nowhere but the box on every tab; mut102 76 mutants, the checkers' ten among them (DECISIONS.md Item 102, Build check round 2); review round 3 Dec 2 (43ef7df, cache v126 kept): the takeover's band counts the peeking fred's drawing (--kfy: the birthday's party hat), a phase change swaps fred at once (a cross-fade only in place), the limit at 320 px / 200% with a place of several words logged for Mark; q102 taught WebKit at the Mac's 13 px text, the long places, the season line's type, the speed lines' ink and place, item 100's line's room, the search words (336 checks); mut102 86 mutants (DECISIONS.md Item 102, Review round 3) | Built, build check rounds 1 and 2 and review round 3 done; waits for item 101's merge, the review's later rounds and the kit step |
| `claude/lucid-thompson-dc7gqa` | The Nov 1 cloud handoff (HANDOFF.md, old kit copy) | Old: superseded by this file |

Folder layout (recreate it on the Studio; the laptop used exactly this):
- `~/code/fuel`: Mark's main checkout (never edit it directly; queue commits go on `main` there).
- `~/code/fuel-work/kit2`: worktree of `kit-backup` (`git -C ~/code/fuel worktree add ~/code/fuel-work/kit2 kit-backup`).
- `~/code/fuel-work/wt-q95`, `wt-q96`: worktrees of `q95-small`, `q96-sync`. Each item later gets `wt-qNN` on branch `qNN-…` from main.
- `~/code/fuel-work/fred/null.html` (main), `fredNN/null.html` (item NN): built with `sh kit2/tools/mknull.sh <checkout> <outdir>`.
- `node_modules` in kit2 and every `wt-qNN` is a symlink to `~/code/fuel/node_modules` (`npm ci` there, then
  `npx playwright install chromium webkit`).
- The kit finds the repo through git (`lib/paths.mjs`), and SCRATCH = the kit's parent folder. On a Mac there's no GNU `timeout`:
  `runkit.sh` falls back to `tools/timeout.pl`; run tests as `perl tools/timeout.pl <s> node …`.
- The review workflows (`tools/review-item.js`, `tools/kit-item.js`) are run with the Workflow tool's `scriptPath`. That only works
  for a folder the session can read: add `~/code/fuel-work` to the session first (`request_directory`). Pass
  `scratch: "<home>/code/fuel-work"` and `repo: "<home>/code/fuel"` in their args (the defaults are the laptop's paths, which are the
  same if the Studio's user is also `markmccabe`). `kit-item.js` also takes `extra` (run notes for its agents).

## 2. Process (Mark's choice, Nov 1: full depth)
Per item: build on its own branch (commit per step, cache bump once per item, CACHE = APP_BUILD) → write the kit item test
`kit2/qNN/qNN.test.mjs` (must fail on main) → review workflow (up to 7 rounds; rounds 4+ stricter; `maxRounds: 7, strictFrom: 4`) →
kit workflow (whole kit via `runkit.sh` plus a skeptic check) → log in `QUEUE_LOG.md` and mark DONE in `QUEUE.md`
("Queue item NN done: log entry") → `git merge --no-ff` into main, `npm test` 0 fail, push main (deploys). Commit trailer, nothing else:
`Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No model names in files or commits.
Laptop timings: a review took 25–60 min, a full kit run ~75 min. Item 94 is Mark's; it has no text yet.

## 3. Item status

### 95 · Two small bugs (+ point 3) · branch `q95-small` · cache v119
- Built: sync off hides Continue with Google (accGo re-showed `#syncCard`); the Bottles sheet's 1 L bottle label is `bbbig-<id>`
  (editor keeps `bkbig-`). **Point 3, added by the app chat, Mark has not confirmed it:** `#jhpMoveBtn` uses `aria-disabled`
  (not `disabled`) so a photo from another device keeps focus in the Header sheet. Found because q91 fails one check on main on the
  Mac; with point 3, q91 passes 324/324.
- Review: 4 rounds, dry; 4 confirmed findings, all kit-test fixes (in kit-backup).
- Kit step: started, did not finish (the laptop's session ended). Its WIP is committed: the inventory `bkbig` entry is now
  `until: 95` (known only while item 95 isn't in the checkout; `runkit.sh` passes `INV_REPO`), and DECISIONS.md "Item 95".
  Finished on the Studio (Nov 5): no app change; q95 got a move section for point 3 (a skeptic found none); every merged item's test
  ran on the page: `kit: OK: 13 steps passed, 1 item tests skipped (4210 s)`, q91 324/324 (DECISIONS.md "Item 95").
- **Next:** run `tools/kit-item.js` for 95 (`item 95, branch q95-small, head 40b3bd7, kitBase 6d09fa0, spec "1799-1820", cache v119`;
  the skeptic reads app changes since 40b3bd7, which includes point 3). Then log, merge. Delete the `bkbig` entry after the merge.
- Done: logged and merged 2026-11-05 (main 6a0e3d6, v119; deployed); the `bkbig` entry is deleted (DECISIONS.md "Item 95").

### 96 · Sync key by key, pull by upload time · branch `q96-sync` · cache v120
- Built: settings sync per top-level key (`SY.meta.sF` stamps, `sD` queue; cloud `users/{uid}.settingsAt` with `_u`; flush writes
  only `settings.<key>` paths; older-build docs detected by `settings.updatedAt !== settingsAt._u` and normalised; the dfc / bike-tomb /
  header guards run on the merged doc). Every record carries `syncedAt` (serverTimestamp); the incremental pull asks `updatedAt > at`
  OR `syncedAt > sat`. `tests/engine/deficit.test.mjs` tripwire lists `sfDocMerge`.
- Kit test `q96/q96.test.mjs` (two devices on `q91/fbmock.mjs`, which now has Timestamp, serverTimestamp, deleteField and dotted
  mergeFields): passes on 96, its fields/late scenarios fail on main.
- Review: round 1 part 1 committed (an older build's queued settings edit survives the upgrade; sign-in uploads merged settings).
  Part 2 is committed as **WIP, untested** (`q96 WIP review round 1 (part 2, untested)`: the `updatedAt` cursor follows rides and
  races again; `sat` follows every kind). The review stopped there.
- Plan on Nov 5 (all but "log, merge" done by Nov 6, next bullet): rerun `q96.test.mjs` and `npm test` on the WIP; then a fresh
  review workflow for 96 (base `7016e8a`; tell it round 1's fixes are in) → merge main (with 95) into q96 → kit workflow → log, merge.
- Nov 6 (Mac Studio): review done (7 rounds, ended at eafa457), main (item 95) merged in (c05e5a5, v120), kit step OK with every
  merged item's test (DECISIONS.md "Item 96").
- Done: logged and merged 2026-11-06 (main 6a87e42, v120). README's Known limits now say settings merge key by key.
- Closed (was the known open point from the fred world review: a settings key that exists only as a DEFAULT_SETTINGS default got
  stamped by any unrelated save and could then overwrite another device's value). Fixed in review round 1 (wt-q96 8d426a2): sfNote
  skips a key the stored copy lacks that still holds its default, and sync boot writes the boot-normalised settings to the stored
  copy unstamped, so an unrelated save stamps only what the user changed. q96's "defaults" section checks it (passed in the kit step:
  "A s unrelated save queues only the race name (no default or boot-filled key gets a stamp)"). Items 97+ may add defaults.

### 97–106 · fred world · queued in QUEUE.md (on main) on Nov 5
- Source: the design chat's handoff in `~/Downloads/handoff/` (HANDOFF.md, fred-world.js/.css bundle, real/, brand guide) and the
  sources in `~/Downloads/fred-world/fred-world/` (build-bundle.py, review.html). **They are not in the repo:** Mark copies both
  folders to the Studio.
- The app chat reviewed it (8 reviewers, 3 skeptics per finding: 132 findings, 121 confirmed; all of them in
  `review/fred-world-findings-2026-11-05.json`, with evidence and corrections). Mark approved the rewrite now in QUEUE.md: the round
  notes ("RULES FOR ALL TEN", "BUNDLE FIXES") and items 97–106, in build order.
- The design chat has to fix its sources first: `~/Downloads/handoff/FROM-APP-CHAT.md` is the paste-ready list (15 fixes, each tied
  to the item that needs it; 97 needs fixes 1–8). Check with Mark that it was sent and the rebuilt bundle arrived before building 97.
- The design chat's v4 (built Nov 6 06:14, `~/Dropbox/00_T/handoff`) has all 15 fixes (an independent verify run).
- Nov 6 (Mac Studio): item 97 built on `q97-fw-plumbing`, reviewed (6 rounds, round 6 dry, ended at 3dce12f, v121), kit step OK
  with every merged item's test, again after a skeptic (new screen desktop-settings-fw: the group on the computer layout)
  (DECISIONS.md "Item 97"). Logged and merged 2026-11-06 (main 2f8c5c9, v121).
- Nov 6-7 (Mac Studio): item 98 built on `q98-wx-fred`, first on the design chat's 17:29 rebuild of v4 (FROM-APP-CHAT-2 points
  1-9), then on v5 (built Nov 6 19:46, FROM-APP-CHAT-3 points 1-10; fred flaps in the rain again). Acceptance checks on 17:29
  (2 rounds, 11 findings), review on v5 (5 rounds, round 5 dry, 10 confirmed), kit step OK with every merged item's test (17
  steps), then four skeptic rounds on the budgets step's frame rule (the 1 ms share withdrawn; a frame judged only next to a
  quiet host reference, read with the screen held still) (DECISIONS.md "Item 98"). Logged and merged 2026-11-07 (main
  8c19078, v122, live).
- Nov 7-17 (Mac Studio, kit only, no app change): the budgets step got fixes 4-7 after skeptic rounds 4-7 (walk() held to the
  rule's limits, inserts judged at 6x with the drawing's build, Reduce Motion and the gate held, fwMount's callers read two ways,
  62 self-test checks), then a narrow last check with no problems (kit f374e35; DECISIONS.md "Item 98", fixes 4-7). Proof on a
  quiet host: OK in 634 s.
- Nov 8-17 (Mac Studio): item 99 (Your rider, and the rider on the Closet card) built on `q99-rider` on the design chat's v7
  (built Nov 8 09:29; FROM-APP-CHAT-4 and -5), with the app guards (riderOutfit ids filtered by `Object.hasOwn(FW.OUTFIT_LOOK, id)`,
  always an array, size a number). Acceptance checks, then 7 review rounds (DECISIONS.md "Item 99"); app at e778443 (v123), every
  q99 check and the kit's other steps pass on v7 (budgets read host busy on a busy Mac: rerun it idle in the kit step).
- Nov 17-20 (Mac Studio, kit only, no app change): fred world v8 (14:45) inlined on `q99-rider` (6a8bb4e, v123); v8 check rounds 1 and
  2 found six cases reading under SHOW on v8, all in the art. Mark decided item 99 ships on v8: `~/Dropbox/00_T/handoff/FROM-APP-CHAT-7.md`
  asks the design chat for polish (boots over leg wear, leg wear above boots and overshoes on darker skin, wool socks under knee warmers
  and above shoe covers at 3x, the thermal jersey's cuff, build checks), a v9 a later item takes. q99 records it as ACCEPTED_V8, each
  case exactly as wide as measured on v8 with a floor on each screen (DECISIONS.md Item 99 "Bundle v8 accepted"); q99 green on v8, all 152
  mutants fail.
- Nov 21 (Mac Studio, kit only): item 99's kit step: the whole kit on q99-rider 6a8bb4e (v123), KIT_ITEMS unset: `kit: OK: 18 steps
  passed, 0 item tests skipped (8937 s)`. The 16 rider screens checked on screenshots on v8, none added; the one failure (motion, main's too:
  dayFitRows' set-and-clear of white-space read as scripted motion) fixed in the audit (DECISIONS.md Item 99, kit step); no exemption.
  The kit step's skeptic found nothing. Logged and merged 2026-11-21 (main 8c66750, v123, live).
- Nov 20: fred world v9 arrived (FW.version '9', built 2026-11-20 17:38 EST; the design chat says FROM-APP-CHAT-7's 1-6 are in).
  Copied to `probe99/v9-1738-copy/`; its CHECKS.md records the checks that need no browser (all pass: 76 build-check cases, the
  bundle test, the v8 bundle failing exactly the 7 new checks, a byte-identical rebuild from the sources, every non-rider drawing
  unchanged) and the ones still to run (pixel numbers at 2x/3x, WebKit, the thermal cuff in all 11 poses, clipping, motion, q97-q99).
- Nov 21 (Mac Studio): item 100's first step on `q100-front` (worktree wt-q100): fred world v9 inlined (11a8d56, v123), checked on its
  own first (probe100/verify-bundle7.json); q97-q99 moved to v9 with nothing loosened, ACCEPTED_V8 1-5 dropped by the rule below, entry 6
  kept; mut99 on fred100/probe100 with five v9 mutants (155). DECISIONS.md Item 100, Bundle v9.
- Nov 22 (Mac Studio): v9 check round 1 (one problem, low): FORMER_V8 measured only the retired entries' v8 widths on Safari and 3x, so
  fair skin's leg wear above boots (v8 inside the band, v9 past it) went unjudged there; it now measures each case in every skin on every
  screen (mut99's v9c1-wkfair: OK 8363 before, FAIL 35 now). Kit only. DECISIONS.md Item 100, v9 check round 1.
- Nov 22 (Mac Studio): v9 check round 2 (two problems, low): wool socks over bare shins above boots read 180 on v9, the band's edge, and
  left Safari and 3x on five skins (V8_NEAR now measures there every list and item item 99's q99 did on v8; v9c2-wksockboots OK 8363 before,
  FAIL 5 now); nothing held the cuff fix (point 5): q99 now holds the thermal jersey's cuff to its sleeve in every pose (v9c2-cuffwide OK
  8605 before, FAIL 2 now). Kit only. DECISIONS.md Item 100, v9 check round 2.
- Nov 30: Mark fixed CI on GitHub (f880fab: the answer-sheet job runs on ubuntu-24.04; ubuntu-latest had become 26.04, where
  Playwright 1.56.1 has no Chromium, so nothing had deployed since Nov 12): answer-sheet, pages-mode and deploy green, the live site
  v123 at 20:58Z. Mark: the crew's consent given for all 19 ("Everyone is good to go"), v9's red boots accepted ("Red boots are
  fine"; FROM-APP-CHAT-8 point 1 dropped). Item 100 logged (docs/LEGAL.md "Crew likenesses" 0392f19, log 3d094e5) and merged (main
  a2d78ab, v124; answer-sheet, pages-mode and deploy green, live v124 at 21:00Z); fred/null.html is main with item 100 (sha
  b066bd39, the same page as fred100's).
- **Next: item 101's build, review and kit step on `q101-holidays`** (stacked on q100-front; merge main into it now that item 100 is
  on main), then 102 (KOM Kitty: on main by Jan 1, or it waits a season), 103-106. Item 94 waits for its text.
  Later: 102 must not pass self-animating wrappers (fw-peek, fw-chase-*) as o.cls; 103 crops FW.scene ([200,560,440,226] on
  phones, wider on html.dk within the 30-loop limit) with a unique p per scene.
- Recommended answers Mark accepted with the rewrite: the sky card is a white box with the app's sky faded in at the top and hides
  after Crunch; characters settle after 6–8 s (no endless loops); a clear night keeps the still moon; KOM Kitty only in the front-page
  box, no icon swap, own tail mark, only if on main by Jan 1; crew consent recorded in docs/LEGAL.md and personal details out of the
  bundle; care holidays signed off by people who celebrate, plus their own switch; rider: full skin-tone range, initials until built.
- Rendering the spec PDFs on a Mac with no poppler: `swiftc -O tools/pdf2png.swift -o <scratch>/pdf2png` then
  `<scratch>/pdf2png <file.pdf> <outprefix>` (PNG + text per page).

## 4. The kit on the Mac (changes since the cloud)
- Paths derived (`lib/paths.mjs`, runkit.sh), `tools/timeout.pl`, workflows take `args.scratch`/`repo`/`extra`, node_modules untracked.
- Baseline on main (Nov 1, laptop): fixed since: q93's plan check now drives a main that already has item 93; layout's KNOWN_ON_MAIN
  has a **darwin-only** entry for `#runCarryN` (31 px wide with the Mac's fallback font; reported to Mark, not fixed in the app);
  q91 fails one focus check on main until item 95 (point 3) merges. A full clean baseline after these fixes was not rerun: run
  `runkit.sh` on main once on the Studio first (it also shows whether the Studio renders like the laptop).

## 5. Open items for Mark
- **GitHub sign-in.** Git on the laptop had no GitHub login, so nothing since Nov 1 was pushed until Mark signs in (a classic token
  with `repo`, used once by `git push` in Terminal; the keychain keeps it). The Studio needs the same once.
- Confirm item 95 point 3 (Header sheet focus).
- Item 94's text.
- From Nov 1: README step 10 says Storage location "US": change it to "No cost location, US-EAST1" next time README is touched;
  confirm `gsutil cors get gs://bluebird-fuel.firebasestorage.app` shows the fuel.bluebirdmultisport.com origin; the two-device photo
  check and the 5-minute iPhone checklist (Journal photo, the ride ticket's wheel, a weigh-in becoming the Profile weight).
- `#runCarryN` is 31 px wide on Macs (Settings › Run carry › How many): fix in the app (a min-width) or confirm it's Mac-only.
- **New, found by the item 95 kit step on the Studio (Nov 5), on main too:** Plan › Save to Journal at 150% and 200% text: the fixed
  "Saved to Journal ✓ · View ›" strip (`#planSaved`, shown 5 s) sits over the sticky Crunch bar and covers most of "Crunch the plan"
  for those 5 s, at every width (430 px 150%: Crunch 710-766, strip 730-783). The layout audit carries it as known on main
  (`calcBtn + planSavedView` on plan-saved); an app fix (for example the strip placed above the Crunch bar) should end it, with that entry removed.
  Item 100's kit step brings that fix (q100-front 784e9b2: while the strip shows on a phone, the pinned Crunch rides above it, at every
  text size; with item 100's sky box the cover had reached 100% text too); the entry goes when item 100 merges. Done: item 100 merged (main
  a2d78ab) and the entry came out in item 101's kit step (kit ae5dca5): Crunch ends 8 px above the strip at every width and text size on
  main's page.
- **New, found by item 100's kit step (on main too, not item 100):** (1) on the computer layout the "Saved to Journal" strip after a
  save is a 32 px sliver at the window's left edge (planSavedShow sizes it to #planRideView, which is hidden then: left 0, width 0);
  (2) with results up at 320 px and 200% text, scrolled back up to the form, the fixed Save bar covers the pinned Crunch (the same
  --pbsh hook could lift Crunch above it). Neither is in a kit screen.
- **Found by item 96's review, on base 7016e8a too (not item 96):** in Playwright WebKit any sync redraw of the Journal list sends the
  page to the top (scrollY 0). q96's noscroll section (a pull never moves the page) runs in Chromium only because of it. Worth a check
  in Safari on an iPhone: scroll down the Journal list, let a sync bring another device's change, see whether the page jumps to the top.
- **New, found by item 98 (on main before it too):** (1) the run theme on the computer layout: the sidebar keeps its light fill
  #F0F0F2 under the run's light labels #F2F2F7 (1.02:1: Journal, Races, News, Not signed in, Settings), and the Plan column's
  "Upcoming · N" heading (#prHead) keeps the ride's ink on the graphite page (1.29:1). The contrast audit carries both as known on
  main on desktop-wx-fred-run; an app fix should end them. (2) A run-side Units change doesn't redraw the run's own results until
  the next Crunch. (3) A forced "100°" runs 5 px past a 320 px card at 200% text (real forecasts fit).
- **The budgets step on a busy Mac:** since item 98's kit step it judges a frame only when its host reference reads quiet. With
  the desktop busy (screen sharing, a busy browser on screen) it ends FAIL with every line "host busy ... frame not judged": no
  verdict on the page; run it again when the Mac is idle. REF_MS (1.8 ms) was measured on this Mac Studio; another machine must
  measure it again.
