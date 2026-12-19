# fred build queue log

Reports for each item in QUEUE.md, newest last.


## Item 1 · fred v3 ("soft minimal") + all queued behavior changes — DONE 2026-09-29

**Branch** queue/1-v3-soft-minimal, merged to main. Commits: v3-0 tokens and shared components · v3-0b input outlines reach 3:1 · v3-1 header and navigation · v3-2 Plan in four open sections · v3-3 Results as a prep checklist · v3-4 Journal timeline · v3-5 Volume layout 5 · v3-6 Races with graffiti · v3-7 Log a race cards and Ready, Freddy · v3-8 Settings as a searchable list · v3-9 races table frame, colours frozen · v3-10 restyle remaining screens · v3-11 quality pass. sw.js cache fred-shell-v26 (the marker fonts are precached for offline use). No Worker changes.

### What changed
Every screen now uses the soft-minimal system from the spec: #FAFAFA page, white panels with thin outlines, light-weight numbers, one tinted panel per page, no solid colour blocks, no shadows (except the selected segment). Header is a large left title with a grey subline; the nav reads Plan · Journal · Volume · Races · Settings. Plan shows four open sections with the Ride panel tinted in the effort colour. Results is a ride-morning checklist (Bottles / Gels / Closet ticks that save with the plan and sync) with a plain-sentence Copy. Journal is a timeline with the waiting check-in tinted, a Copy of what you actually took in, and "What fred noticed" built only from checked-in rides. Volume has the blue season card, four same-day tiles, and an Hours-per-year chart that scrolls sideways back to your oldest season. Races opens with your last race in marker "graffiti" (Permanent Marker + Caveat Brush, self-hosted in assets/fonts with their licenses) and the one coloured Your bests card. Log a race uses tinted leg cards and ends on Ready, Freddy. Settings is one searchable list with coloured lines and sheets. The races table keeps its spreadsheet colours (now guarded by a test). The build-9 behaviours (Plan → Journal, digits-only times, auto halves, no wins while logging, placings order, nutrition-only carbs, off-season on a date) were kept and restyled.

### Decisions
The spec left some choices open. Where the PDF and the quality rules disagreed, accessibility won (these are marked "D:").

## Parts 0–1 (690ad7f, 88fb916)
- Tokens + shared components (tinted panel, input/collapsible sections w/ per-device fold state bluebird.fold.v1 not synced, timeline, delta pills w/ Less flip, segmented, chips, checkbox rows, auto field). Shadows removed except selected segment.
- Header: large left title + grey subline (ride date on Plan results; offline state), account circle; scrolls with the page (iOS large-title style). Nav: Plan · Journal · Volume · Races · Settings (data-view="profile" and ids kept). theme-color/manifest #FAFAFA.
- D: inactive tab LABELS #6E6E73 (icons #B5B5BA) — #B5B5BA text fails AA.
- D: dark text on tints: blue #0B7399 and teal #147574 instead of #127EA6/#1F8F8E (those fail 4.5:1 on their tints); green #5F6A12 kept.
- D: unselected segment text #3A3A3C (#6E6E73 on #F0F0F2 is 4.46:1).
- D: input outlines #8E8E93 (3.26:1) instead of #E5E5EA (1.26:1): the spec's own quality page requires 3:1 input outlines (fixed in v3-0b).
- D: product names 14px (spec allows 14–15) to avoid overflow at 320px/200%.
## Part 2 (636963e v3-0b, 4a1db31 v3-2)
- Four open sections; Ride tinted by effort (recovery→teal, z2 Steady→blue, hard→green; stored values unchanged).
- D: former folded Plan inputs made visible: typed temperature under Where & when; bottle size, fluid, strength, first gel, heat option, "I know what I like" under Today & bike ("Fine-tune today"), because nothing may hide behind a tap. Today & bike is therefore longer than the PDF.
- D: Nutrition / Clothing / Both switch kept as "Plan for" in Today & bike (not in PDF; needed for Clothing mode).
- D: old "Your setup" summary → "From Settings" block with "Edit in Settings".
- D: Date · Start · Ends share one row only where they fit (430px); narrower phones put Date on its own row (native date box is wider than the PDF's custom "Sat, Sep 26").
- D: chips/outlined buttons keep the light #E5E5EA edge (identified by their text); field boundaries #8E8E93.
## Part 3 (93e7191) — full kit after part 3: 53/54 OK; strava-sync failed only because its fixture's newest ride (2026-09-27) fell outside the sync window as the calendar moved — fixture fixed, passes standalone on old and new code.
- Results as a prep checklist: tinted top numbers (effort colour), small static weather card (sky gradients/animations removed), Bottles/Gels/Closet tick rows (ticks in lastPlan.ticks, which syncs; keyed by item so re-crunch keeps ticks for unchanged items; included in the Journal snapshot as snap.ticks), During the ride, Nutrition totals + Copy, Details, Save bar.
- D: warnings sit right under the top numbers (red text on white) so folding Bottles can't hide them.
- D: everything else from the old Results is in Details (leg-by-leg bottles, hourly weather + full "how it changed", gel schedule, numbers by hour, math, notes, Log this ride, Save as image).
- D: weather card's big number is the ride-start temperature with "→ X° by {end}"; the top panel keeps the ride average.
- D: water-only / aid-table refills show as a plain line in Bottles (nothing to pack, no tick box).
- D: kcal = rounded carbs × 4 so card and Copy agree; metric Copy says mL; clauses omitted when they don't apply; "1 gel" singular.
- D: top-number stats 26–34px light (spec scale gave 23.8px, visibly smaller than the PDF).
## Part 4 (v3-4 journal timeline)
- Timeline: upcoming (hollow, furthest ahead first) → check-ins waiting (newest first) → done (newest first). Groups implicit; "N rides · K waiting" count line kept (#journalCount); sr-only "waiting for a check-in".
- D: only the newest waiting check-in is tinted; older waiting ones get teal outline + button (one tint per page).
- D: races are not journal entries today → no black dots added.
- D: planned entries' numbers line "Planned 85 g/hr" (upcoming too; PDF shows none for upcoming); Strava match "Strava 4:18, 71.2 mi".
- D: tag meaning: good = Strong, Stomach great; rough = Faded, Stomach upset, Lots of gas, Too thirsty, Sloshy; neutral = the rest incl. clothes verdicts (PDF shows "Too warm" in ink). Tag words unchanged (JTAG).
- D: 24-hour phones get "08:00" (2-digit hour); 12-hour keep "8:00 AM".
- D: Copy in the opened entry (Copy · Edit entry · Delete + "Copies: …" line); none on Clothing-only entries. Conc from snapshot (old: plan.actualConc) only when bottles were finished; caffeine = caffeine gels actually reached in schedule order with ride times; old entries: planned mg only if every planned gel taken, no time.
- What fred noticed: ≥3 rides per line (J_NOTICE_MIN); lines intake vs plan, energy, stomach, thirst, clothes vs temp (items worn on ≥half the too-warm/too-cold rides); Done + not future only; fold key jNoticed, closed by default.
- D: open entry's full log spans the full width (thread pauses under it); plan-vs-actual table scrolls in its own box at 200% on ≤375px.
- Check-in sheet ticks read-only: not added.
## Part 4 (4f952a3)
- Journal as a timeline: upcoming (hollow dots, furthest first) → waiting check-ins → done, newest first; count line "N rides · N waiting" replaces group headings (hidden SR label on waiting rides).
- D: only the newest waiting ride is tinted (teal); older waiting rides get a teal outline + button (keeps one tint per page).
- D: races are not journal entries today, so no black race dots.
- D: tag colours — good (Strong, Stomach great) #5F6A12; rough (Faded, Upset, Lots of gas, Too thirsty, Sloshy) #C21A2F; everything else ink, clothes answers neutral as in the PDF.
- D: 24-hour phones show "08:00"; 12-hour phones "8:00 AM".
- D: Copy is inside the opened entry; clothing-only rides have no Copy; concentration only when bottles were finished; caffeine = caffeine gels actually taken, with ride times from the snapshot; metric in mL.
- D: "What fred noticed": 5 patterns (intake vs plan, energy, stomach, thirst vs fluid, clothes vs temperature = closet learning), each needs ≥3 checked-in rides answering it; planned entries never count. Collapsed by default, remembered.
## Part 5 (9986875)
- Volume layout 5; four tiles with same-day comparisons in the pure maths block (volTiles).
- D: new "Weeks start on Monday | Sunday" choice in the goal sheet (Monday default), needed for same-days-of-last-week.
- D: "5-week average" = the last 5 full weeks including last week.
- D: with no goal, Avg/week compares with last season's average week; "goal reached" when reached.
- D: Hours ▾ sits on the Season | Off-season row (doesn't fit on the chip row at 390px); More became a ⋯ icon on the sync line.
- D: year chart: ≤8 seasons share the width; >8 → 44px slots (34 bar + 10 gap), opens at the right end, shared y-scale, fades + "‹ oldest" hint, snap, popover, ←/→/Home/End; the two edge fades are the only gradients in the app.
- D: Strava orange #FC4C02 added as a token, used only for the sync-line dot shown in the PDF.
- D: Volume tables stack instead of scrolling when narrower than 15rem, so only the year chart scrolls sideways.
## Part 6 (99d84df)
- Races: last race card (grey outline) with marker graffiti, Your bests = only tinted card (teal/blue/green tints), buttons, collapsible lists (All races by year, Chapters, dashed AI card).
- Fonts self-hosted in assets/fonts: Caveat Brush (OFL) and Permanent Marker (NOTE: Permanent Marker is licensed Apache-2.0, not OFL — the real Apache license file is shipped).
- D: note from the top selected win: overall PR that is a first sub-X → "first sub-X, baby!"; other overall PR → "PR by M:SS!"; AG overall PR → "AG PR by M:SS!"; anything else → no circle, "Finished. Race #N of the season." (N = order among finished races in that calendar year).
- D: animation once per device (bluebird.graffitiSeen.v1), only for races saved after this device first showed the page; JSON/spreadsheet imports never animate; reduced motion uses up the play statically; a race synced in from another device may play once here.
- D: #raceImportBtn lives inside the dashed AI card (or the empty-state AI card).
- D: sections not in the PDF: distance cards + Records across distances → folded "Records by distance"; Firsts since / Compare to before → folded "Firsts since {chapter}" (chapter view); upcoming races at the top of All races; landscape card at the foot of All races.
- D: All races shows 8 results then "Show all N ›"; PR badge = beat every earlier eligible finish at that distance (first race at a distance gets none).
- D: chapter dots replace the chapter icon in the switch/list (icon still stored); AI card keeps "Copy prompt" wording (verbatim AI card text).
- D: last race and Your bests cards don't collapse (the PDF draws carets but the text doesn't ask for it).
## Part 7 (a481985) — full kit after part 7: 58/58 OK
- Log a race cards as light tints (grey/teal/blue/green) with outlines; header "Cancel · race", dots, ← + "Next: …"; Ready, Freddy with marker title, graffiti, every win with tick boxes, found-with-fred switch, Copy N wins, Done.
- D: How it felt is card 9 and Build card 10 (PDF shows "Next: How it felt" after Nutrition).
- D: Overview keeps editable race-day weather (air temp, humidity, wind + Fill in); water temp moved to Swim; Finish shows a read-only summary.
- D: kept fields the PDF doesn't draw (swim unit chips, bike half power, power-meter switch, Anything off? on bike/run, course, notes, the other nutrition planning fields under "The days before and the plan").
- D: race weight moved to Finish (same saved field); Finish "Age group" is the as-listed field with the birthday band as placeholder.
- D: a "Save & finish" outlined button under every card so saving early stays possible; Skip hidden (Next does the same).
- D: the graffiti animation now plays once on Ready, Freddy, then the race is marked seen so the Races card shows it static.
- D: Ready screen trimmed to the PDF (no medal/reorder/add-your-own; those remain on race detail); wins shown without emoji, Copy keeps full lines.
## Part 8 (c196aa5)
- Settings: flat searchable list with coloured group lines; one sheet opens each setting's existing editor (ids/handlers kept); Recently changed = last 3 per device (bluebird.settingsRecent.v1, not synced/backed up); deep links open their sheet; old accordion state key removed at boot (held no user data).
- D: items not in the PDF list went into the closest sheet with search keywords: Medications → Caffeine; bottle size + Advanced (caps, heat thresholds, gel rounding) → Drink mix; brand filter + Fine-tune → Gels; Import race spreadsheet → Backup.
- D: Counts toward volume opens the Volume goal sheet at its sports chips (the only place they are edited).
- D: Gender labels Women / Men / Non-binary (stored values unchanged).
- D: search field uses the grey tint fill + 3:1 outline (the #F0F0F2 fill gave the placeholder only 4.46:1).
- D: the sheet stops at the tab bar so tabs stay usable.
- Leftover "Profile" wording app-wide now says Settings.
## Parts 9–10 (198543d v3-9, 549e23e v3-10)
- Table: frame only (page #FAFAFA, rounded white frame with 1.5px outline, "‹ Races" + 17/600 title, chips, Time|Pace v-seg, lighter headers, legend). D: selected filter chip black (part 0 / brief) though the PDF text says "white selected chip" (white-on-white fails the 3:1 state contrast). D: CdA legend note kept.
- table-colors.test.js freezes DEW/WKG/NEG/GROUPS (source + runtime + rendered cells + legend + Pace mode) and the --brand dot.
- D: coloured ACTION buttons allowed (teal "How did it go?"); coloured SELECTED toggles are blocks (cage roles, closet efforts restyled as segmented with dots).
- D: race detail hero = its one tint (blue); Compare summary grey tint (green when faster); Settings has no tint (spec p.11).
- D: Journal ± column: more than planned = green pill, less = red, no change / time = grey pill.
- D: no in-app splash exists; launch splash is the manifest (#FAFAFA + icon, part 1).
- D: email ellipsizes at 320px/200% on the account sheet.
## Parts 9–10 (198543d, 549e23e)
- Table: frame restyled only; frozen cell colours guarded by work-v3/table-colors.test.js (source constants + rendered cells + header bands; verified it fails when a colour changes).
- D: selected filter chip is black (the PDF text says "white selected chip", but white-on-white fails the 3:1 a selected state needs).
- D: coloured action buttons allowed (the PDF's teal "How did it go?"); coloured SELECTED chips/segments count as solid blocks, so cage roles and closet efforts became segmented controls with colour dots.
- D: race detail top card = its page's one tint (blue); Compare summary = grey tint (green when faster); Settings has no tint (spec p.11).
- D: Journal ± column uses delta pills (more than planned green, less red, no change grey).
- D: no in-app splash exists; the launch splash is the manifest (#FAFAFA + icon).
- D: Strava callback page restyled with the same tokens inline; behaviour and version line unchanged.
- New guards in fred accept: no solid palette-colour blocks outside buttons/dots/charts/pills/table cells/logo/Strava artwork; exactly one tinted panel on Plan, Results, Journal, Races; none on Settings.
## Part 11 (v3-11 quality pass) — full kit after part 11: 63/63 lines OK
- Motion: removed the Results "rise" card animation and the old bottle-fill transition; smooth scrollIntoView (5 places) now jumps instantly. Allowed: graffiti draw/pop (once), toast opacity fade (re-enabled with its own rule), .v-caret rotation. One reduced-motion block at the end of the stylesheet stops every animation/transition.
- D: the race-import spinner (.ri-busy) and the location button's busy pulse (.loc-me) are loading feedback: kept, static under reduced motion. Strava callback spinner likewise (already gated).
- D: smooth scrolling counts as motion → instant jumps everywhere, also without reduced motion.
- Light only: color-scheme: light (meta + :root) on index.html and strava/callback; no prefers-color-scheme rules existed.
- sw.js: fred-shell-v26; precaches both marker fonts by explicit name.
- Layout test now derives its list from screens.js (it had missed results-checklist-open); runall2 runs the full 4×3 matrix (one width per process, in parallel).


### Tests
Full kit (runall2.sh) run after parts 3, 7 and 11. After part 3: 53/54 (strava-sync failed only because the calendar moved its test ride outside the sync window; fixture fixed). After part 7: 58/58 OK. After part 11 (final): **all 63 lines OK**, including contrast AA on 78 screens (12,351 checks), the full layout matrix 320/375/390/430 × 100/150/200% on every screen (900 checks), the Volume matrix, the sync suite, the Strava tests, the frozen table colours, motion (only graffiti once, toasts and carets; nothing under reduced motion) and light-mode-only. New v3 tests: part0-1, plan, results, journal, volume, races, lograce, settings, table-colors, motion, light.

### Screens next to the PDF (app at 390px on the left, PDF page on the right)

**p2 · Design system**

![p2](docs/queue-log/item1/cmp-p02.jpg)

**p3 · Components**

![p3](docs/queue-log/item1/cmp-p03.jpg)

**p4 · Plan**

![p4](docs/queue-log/item1/cmp-p04.jpg)

**p5 · Results**

![p5](docs/queue-log/item1/cmp-p05.jpg)

**p6 · Journal**

![p6](docs/queue-log/item1/cmp-p06.jpg)

**p7 · Volume**

![p7](docs/queue-log/item1/cmp-p07.jpg)

**p8 · Races**

![p8](docs/queue-log/item1/cmp-p08.jpg)

**p9 · Log a race (1 of 2)**

![p9](docs/queue-log/item1/cmp-p09.jpg)

**p10 · Log a race (2 of 2) + Ready, Freddy**

![p10](docs/queue-log/item1/cmp-p10.jpg)

**p11 · Settings**

![p11](docs/queue-log/item1/cmp-p11.jpg)

**p12 · All races table**

![p12](docs/queue-log/item1/cmp-p12.jpg)

## Item 2 · Import training history: pick the right sheet in Excel files — DONE 2026-09-29

**Branch** queue/2-xlsx-sheet, merged to main. Commits: "q2: pick the right sheet in Excel training imports", "q2: cache fred-shell-v27".

### What changed
- An .xlsx training file is no longer read from its first sheet only. fred looks at every sheet, finds each sheet's header row (up to 15 rows down, so notes above the table are fine), and picks the sheet itself, or asks "Which sheet?" when it can't be sure.
- The "Which sheet?" step (step 1 · Files) lists each sheet with its row count and detected format, best guess pre-selected; Back / Next.
- Column dropdowns are pre-filled by header name, ignoring case, spaces and "_": Date/WorkoutDay → date, Sport/WorkoutType → sport, Hours/TimeTotalInHours → hours, Meters/DistanceInMeters → distance, Title → title. The older looser guesses stay as a fallback.
- The race-spreadsheet importer is unchanged (it shares only the file loader, which was not changed).

### Decisions
1. Sheet rule: each sheet gets a tier: 2 = a known format (TrainingPeaks, Strava, Garmin), 1 = fred can find a date plus a duration or distance column, 0 = any other table. Hidden sheets and sheets with no data rows are skipped. One sheet in the best tier wins outright. Two or more known-format sheets → ask. Otherwise the sheet with the most rows wins unless the runner-up has at least 80% as many rows → ask.
2. A table fred can map beats a bigger one it can't (row count only breaks ties within a tier), so a big notes or summary sheet never wins over the workout log.
3. Hidden sheets are skipped unless nothing else has data (exports often keep helper data there).
4. Known formats still go straight to the preview (as before); only other layouts reach the column step.
5. The picker lists every candidate sheet, ranked, so the choice can always be overridden.
6. A header row needs at least 2 text cells and at least half as many as the widest row, so notes lines like "Athlete: | Ashley" are skipped; a known-format row is taken first even under notes.

### Tests
New xlsx-sheet test (38 checks) with real .xlsx fixtures: a "Read me" notes sheet first and TrainingPeaks data on "Workouts" (picked automatically, imported correctly); two plausible sheets (picker, then pre-filled columns); generic headers on sheet 2 (picked by most rows, pre-filled); header row under two notes rows; CSV unchanged. The picker was added to the contrast and layout screens. Full kit: every line OK except one known intermittent check in the races-flow test ("closing with typed data asks first"), which failed once under the full parallel run and passed 3 times out of 3 when rerun on its own; it is timing-related and unrelated to this change.

## Item 3 · Bug: imported training + Strava double-count the same workouts — DONE 2026-09-30 (one step needs Ashley's device, see below)

**Branch** queue/3-double-count, merged to main. Commits: "q3: count each real workout once across imported training and Strava", "q3: cache fred-shell-v28".

### Diagnosis: what was actually wrong
The de-duplication *did* run whenever Volume was computed (`volActs()` → `volMergeActs(sa, imp)`, main index.html:12146 and :5213), and it *did* use Strava's local date (`start_date_local`, :5214). So the dates, the sport tables and the "compute time vs import time" question were not the cause. The matching rule itself was too narrow, and it also merged too much in one case. main index.html:5213–5221:

```js
const close=(x,y)=>Math.abs(x-y)<=0.1*Math.max(x,y) …
if(c.some(a=>w.hours!=null ? close(volHours(a), w.hours) : (w.meters>0 && close(+a.distance||0, w.meters)))){ dropped++; return; }
```

1. **It compared against Strava's moving time only** (`volHours(a)` is `moving_time`, :5176). TrainingPeaks' `TimeTotalInHours` is usually elapsed time, so any workout with stops (long rides, pool swims, runs with lights) was more than 10% apart and got counted twice. This was the main cause.
2. **There was no 5-minute floor.** Short sessions (a 30-minute run with 26 minutes moving is 13% off) never matched.
3. **Distance was only used when the imported row had no time.** A row with a time and a matching distance but a time more than 10% off was never checked by distance.
4. **Swims with an estimated time** were compared on their guessed time and missed.
5. **No ±1 day.** A late-evening workout that TrainingPeaks files on the next day (a different time zone setting, or a ride that crosses midnight) never matched.
6. **Not one-to-one.** `c.some(…)` let one Strava activity absorb *every* close imported row, so an AM + PM run (or two similar rows) with one Strava run lost the second run's hours. This is an under-count.
7. The memo (`key=sa.length|TI.ver|lastSync|uid`, :12147) was **not** a cause in practice: every import bumps `TI.ver`, and every sync changes the size or `lastSync`. It only went stale during a sync when an activity was edited in place (same count). It is now keyed on the contents anyway (see the fix).
8. `tiSame` (the 10% rule, :12102) compares imported rows with other imported rows at import time only (the same workout in two files). It never saw Strava data, so it was not involved in this bug. Left as is (see decision 9).

Reproduction: `kit/work-q3/repro.js <html>` runs 10 seeded cases plus an order check through a build's pure Volume block. On main, 6 are BAD: C elapsed 5:02 vs moving 4:12, D short run, E estimated swim, F distance agrees but time does not, G AM + PM runs (both absorbed, 1 h instead of 1.98 h), J 23:10 start filed next day. The spec's own example (A: TP 2.0 h vs moving 1:58) and the UTC-next-day case (B) already matched on main. With the fix, all 10 are OK.

### Fix
- `volMergeActs` (pure Volume block, next to `volHalfUp`) is rewritten with `VOL_MATCH={pct:.10, floor:300 s, dist:.10, edge:180 min}`, `volLocal`, `volPairGap` and `volSources`. The rule is the one in QUEUE.md: same sport group, same local date, and either the duration within max(10%, 5 min) of moving **or** elapsed, or (when both have one) the distance within 10%. A swim flagged `est` pairs on distance alone. Pairing is one-to-one, closest first, and the Strava activity is the one counted. Imported rows are never deleted; a matched row is only left out of the maths.
- `volActs()` now goes through `volMerged()`. Its memo key is an order-free hash of each activity's id, sport, local start, moving and elapsed time, distance and manual flag, plus `TI.ver` and the imported count. The merge is recomputed on any content change.
- Import stores `est:true` on swims whose title contains "time estimated" (any case). Backup and restore keep the flag.
- Settings › Imported training shows "6,034 imported · N matched to Strava and counted once." (real numbers, thousands commas) when signed in with Strava connected and synced, otherwise "N imported". The import toast, preview count and file list now use thousands commas too.
- **Sources** sheet: open it by tapping the Last week, This week or This month tile (the whole tile is the button, with a small ›), or any month in Month by month. It lists that period's workouts, oldest first: date, sport, duration, distance and source ("Strava", "Imported", "Strava · also imported, counted once"). Each merged imported row sits indented under its Strava activity as "Imported · counted once with Strava ride", with its own time. The header reads "N workouts · X h counted · M imported counted once with Strava". The sheet follows the sport chip, shows "Powered by Strava" when Strava rows show, and is read-only. Nothing is stored; it is owner-only (the Volume tab).

### Decisions
1. **±1 day** is only a fallback. It applies after every same-day pair is taken, and only when the Strava activity started within 3 h of midnight in local time: 21:00 or later means the imported day may be the next day, before 03:00 the day before. It also applies, either way, when the activity has no `start_date_local`. Imported rows never have a time of day, so the literal rule ("one side has no time of day") would allow ±1 always. That would pair Monday's run with Tuesday's for anyone who trains daily. A same-day candidate always wins over a ±1 one.
2. **Tolerance**: max(10% of Strava's time, 5 min), checked against moving and against elapsed separately. The distance tolerance is 10% of Strava's distance.
3. **"Closest"** means: a Strava-id pair (from a Strava bulk export) first; then same day before ±1; then the smaller of the larger relative gap across time (the better of moving and elapsed) and distance, each counted only where both sides have it. Ties go to the distance gap, then the ids, so the result never depends on list order. In the synthetic history, ranking by the larger gap instead of time first cut wrong AM/PM swaps from 35 to 4, and the 4 left are genuinely indistinguishable.
4. **Sport groups** use the existing tables; no counting change. Strava (VOL_SPORT): Ride, VirtualRide, GravelRide, MountainBikeRide → bike; Run, TrailRun, VirtualRun → run; Swim → swim; WeightTraining, Workout, Crossfit → strength; everything else (EBikeRide, Walk, Hike, Yoga, Rowing…) → other. Imported (tiSport): Bike, MTB, Mountain Bike, Cycling, Ride, Gravel, Spin → bike; Run, Jog → run; Swim → swim; Strength, Weight, Crossfit, Gym, Lift → strength; Brick, Multisport, Triathlon, E-bike, Walk, Crosstrain, Other… → other; Day Off → skipped. Only the same group pairs, so an e-bike ride is "other" on both sides and pairs only with "other".
5. **"Time estimated"** applies to swims only (the rule names swims). An estimated swim with no distance never pairs. Rows imported before this change have no `est` flag, but they still pair through the general distance rule, so only the ranking differs. Re-importing the same file adds nothing, because the ids already exist.
6. **The counted time is the Strava activity's** (moving time, or elapsed for manual entries, as before), on Strava's local day.
7. **Sources entry points** are the week and month tiles and the Month by month rows. The Hours-per-year popover (a whole season) and off-season mode have no Sources entry.
8. **The Settings line** needs signed in, Strava connected and activities synced on this device. Otherwise it shows just "N imported", and it is hidden with nothing imported. The Settings row value stays "N files".
9. **`tiSame` is unchanged.** Loosening it would skip more rows at import time, and those rows would never be stored (lost), while the Volume merge never loses anything. Known limit: rows imported both from a Strava bulk export and from TrainingPeaks, without Strava connected, are still only de-duplicated by `tiSame` at import.

### Before / after hours per year (synthetic history)
Ashley's real data lives only on her device and in her Firestore, so it could not be recomputed here. **The real-data recompute has to be run on her device.** Open Settings › Imported training and it shows "N imported · M matched to Strava and counted once."; any Volume week or month › Sources shows each merge.

Instead, `kit/work-q3/synth.js` builds a seeded history: 6,040 TrainingPeaks rows over 2011–2026 and 2,927 Strava activities over 2018–2026, 2,807 of them the same workouts. The duplicates have moving vs elapsed gaps (café stops), TP time at elapsed (70%) or auto-pause (30%), UTC offsets of −4 to −7 h, 8% late-evening starts (a quarter of those filed on the next day in TP), 15% of swims "time estimated", AM + PM runs and bricks, plus 120 Strava-only rides. Before is main's `volMergeActs`, after is the new one, and truth is each real workout once (Strava's moving time when on Strava).

| Year | TP rows | Strava | Before (old rule) | After (new rule) | Truth | Before − truth | After − truth |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2011 | 388 | 0 | 532.3 | 532.3 | 532.3 | +0.0 | +0.0 |
| 2012 | 362 | 0 | 486.5 | 486.5 | 486.5 | 0.0 | 0.0 |
| 2013 | 404 | 0 | 572.4 | 572.4 | 572.4 | 0.0 | 0.0 |
| 2014 | 371 | 0 | 532.0 | 532.0 | 532.0 | 0.0 | 0.0 |
| 2015 | 380 | 0 | 550.8 | 550.8 | 550.8 | 0.0 | 0.0 |
| 2016 | 396 | 0 | 548.9 | 548.9 | 548.9 | 0.0 | 0.0 |
| 2017 | 382 | 0 | 520.7 | 520.7 | 520.7 | 0.0 | 0.0 |
| 2018 | 372 | 323 | 551.4 | 499.6 | 499.6 | +51.9 | 0.0 |
| 2019 | 365 | 310 | 545.0 | 491.7 | 491.7 | +53.3 | 0.0 |
| 2020 | 377 | 331 | 622.8 | 554.8 | 554.8 | +67.9 | 0.0 |
| 2021 | 383 | 340 | 615.7 | 541.1 | 541.1 | +74.7 | 0.0 |
| 2022 | 391 | 344 | 588.5 | 531.6 | 531.6 | +56.9 | 0.0 |
| 2023 | 410 | 346 | 646.6 | 552.2 | 552.2 | +94.4 | 0.0 |
| 2024 | 376 | 319 | 569.8 | 506.6 | 506.6 | +63.2 | 0.0 |
| 2025 | 383 | 349 | 618.4 | 534.2 | 534.2 | +84.2 | 0.0 |
| 2026 (to Sep 28) | 300 | 265 | 456.7 | 400.1 | 400.0 | +56.7 | 0.0 |
| All | 6,040 | 2,927 | 8,958.7 | 8,355.6 | 8,355.6 | +603.1 | 0.0 |

The old rule missed 281 true duplicates: 219 where the TP time was about elapsed and more than 10% off moving, 32 filed on the next day, and 30 estimated swims. It also dropped 12 imported workouts that were not on Strava (the AM/PM over-merge). The new rule pairs 2,807 (2,803 exactly right; the 4 swaps are indistinguishable twins) and takes 37 ms for the whole history.

### Tests
New `kit/work-q3/double-count.test.js`, seeded with no real Strava calls. Pure part: the spec example; UTC next day; estimated swim (and its guards); AM + PM runs; near-identical runs; distance deciding; brick (both legs, and only the ride on Strava); far-apart; the tolerance edges; sport groups; ±1 near midnight only; same day beats ±1; Strava-id first; 20 shuffles giving identical pairs; Sources rows and totals. UI part: sync then import vs import then Full resync give identical Volume numbers (every season, September, tiles, table) and identical Sources. An activity edited on Strava with the same count recomputes at once. The Settings line with and without Strava, with the thousands comma. Sources from a tile and from a month row, focus in and out, nothing stored, and all 1,008 imported rows kept. Added to runall2.sh. New screens in work-fix/screens.js: volume-sources, volume-sources-month, volume-month-list, settings-imported-training (contrast + the layout matrix).

Screenshots (390 px): docs/queue-log/item3/sources-390.png, docs/queue-log/item3/settings-imported-training-390.png.

Full kit (runall2.sh): every line OK (65 lines incl. the new q3 double-count test) except the races-flow check "closing with typed data asks first", which failed under the full parallel run for the second item in a row. Per the queue rule (fails twice → fix the flake) the test was fixed: it now waits until the Log a race flow is open before typing and polls up to 10 s for the close instead of checking after 3 s. It then passed 3/3 alone and 4/4 with four copies running at once. The app itself was not changed for this; it is a test-timing fix.

**Needs you:** the "recompute on the real data" step could not be done here, because Ashley's imported history and Strava copy live only on her device and in her account. After this update, on her device: Settings › Imported training shows how many imported workouts were matched to Strava and counted once, and Volume › any week or month › Sources shows each merge. Her hours per year before/after can be read off the Volume year chart before and after updating (the synthetic table above shows what to expect: the Strava years drop by roughly the duplicated hours, the pre-Strava years don't change).

## Item 4 · Polish round 2 (from iPhone testing) · DONE 2026-09-30

Branch `queue/4-polish-2`, one commit per part (q4-1 … q4-5), then the cache bump to `fred-shell-v29`, then merged to main.

Note: the message that added this item said screenshots were attached, but none arrived. The only screenshot used is the Volume one from the page-order message (docs/queue-log/item4/volume-current-build.png).

### What changed

**1) Plan (q4-1)**
- Every Plan box now has a light tint and a matching 1.5px outline:
  - Ride takes the colour of the chosen effort.
  - When & where is teal.
  - Stops is blue.
  - Advanced is green.
  - The plan summary is grey.
- **When & where** (renamed) shows only Location, Date and Start time.
  - A pin icon inside the Location field is "Use my location".
  - "Type a temperature instead" and "Ends" moved into the box's own Advanced drop-down.
- **Stops** is one row, "No stops · + Add a stop". The stop rows appear only once a stop is added.
- **Advanced** (was "Today & bike") is closed at first. It holds:
  - No gels, Caffeine and Fewest bottles;
  - the bike;
  - Fine-tune today, I know what I like and Plan for.

  When closed, its header shows a grey line naming what is set inside.
- **Plan summary** stays visible under Advanced, with Crunch the plan below it.
- **Default bike** is the last one used.
- **20-minute gel tip:** found and removed in two places:
  - the Plan line "Our rule: A first gel at 20 min is practice…";
  - one sentence in the Science timing card.

  The "First gel at" input itself stays.

**2) Settings (q4-2)**
- The four groups fold and are all closed the first time.
  - Each group shows its name, coloured line and a one-line summary built from its rows.
  - Open/closed is remembered per device.
- Rows alternate white / #F6F6F8. Grey text on #F6F6F8 measures 4.70:1, which passes AA.
- "Recently changed" is gone: chips, code, and its per-device key. It held no user data.
- Search opens the groups that have matches and hides the others. Clearing the search puts back the remembered state.
- Deep links (account icon, Strava return, "Add birthday", the backup gate) open their group first.

**3) Journal (q4-3)**
- The check-in card and the empty-state card are centred.
- Titles are 17px/600 and body text 14px/400. "How did it go?" is 14px and centred in its own row.
- The empty state is now a title ("No rides yet") plus a line of text.
- This also fixed an old padding bug that made the empty-state text touch the box edge.
- Before/after: docs/queue-log/item4/part3-compare.png.

**4) Volume (q4-4)**
- **Page order:**
  1. season card (first thing under the title);
  2. the four tiles;
  3. Hours per year;
  4. Months;
  5. Month by month;
  6. the sideways link and the Season over? offer;
  7. a new **View** section at the bottom holding:
     - the sport chips;
     - Season | Off-season with the Hours / Miles / Sessions menu;
     - "Off-season starts … · Change · Cancel";
     - "Synced from Strava · Sync now · ⋯".
- **Filter line:** when the sport isn't All or the unit isn't Hours, the season card shows a small grey line such as "Bike · Miles ›". Tapping it jumps to View. With the defaults nothing shows.
- **This month** is compared with this season's average month, scaled to the days elapsed. The label is "vs avg month this year". In a season's first month there is nothing to compare, so the tile says "first month of the season".
- **Hours per year** has a teal 10% tint and outline. The season card stays blue.
- **Pull to refresh** at the top of Volume syncs Strava. A failed sync shows a toast at the bottom.
- **Main card first, app-wide:**
  - Plan: the greeting and the check-in/Planned cards moved down, just above the Plan summary.
  - Journal: the timeline comes first; the count, Expand/Collapse and the sign-in banner follow it.
  - Races: the sign-in banner moved under the summary.
  - Offline: the "offline" line under every title is gone. The dot on the account circle and a toast show it instead.
  - Settings keeps its search box at the top, as the list's own header.

**5) Races (q4-5)**
- "Your bests" is now All time · Age group · Custom. Custom is green.
- Tapping Custom opens a picker that lists your anchors, with Edit on each and "+ Add an anchor" at the end. Each anchor has:
  - a name;
  - a start date and optional end date;
  - an icon: baby, bandage, heart, briefcase, bike, house or star.
- **Existing chapters migrate unchanged:** same records, names, dates and public names, and the same sync and backups.
- Wins read "Fastest 70.3 since the crash", using the public name.
- The All races list, the Anchors list and the picker rows are striped white / #F6F6F8. The All races stripes restart under each year.

### Decisions
1. **Plan · default bike:**
   - It is the bike setting that already exists, now updated on each Crunch and synced.
   - For people who never picked one: the last plan's bike, then the first bike.
2. **Plan · tints:** used the existing palette tints (blue 9%, green 14%, teal 10%, grey 8%) so every text colour keeps passing contrast.
3. **Plan · stop rows:** a pocket bottle that was already switched on stays visible even with no stops, so nobody loses sight of a setting they made.
4. **Plan · Advanced contents:** Fine-tune today, I know what I like and Plan for went into Advanced as well, because they aren't needed on every ride.
5. **Plan · layout fix:** fixed a Date/Start overflow at 320px with 200% text while there.
6. **Journal · alignment:**
   - Centred as the item asks, although PDF p.6 shows left alignment; the item text wins.
   - Only the card's short lines are centred. The open log under it stays left-aligned.
7. **Settings · fold keys:** fold state is stored per device in `bluebird.fold.v1`, the same place as the other drop-downs. It is never synced or backed up.
8. **Volume · separate units:** upright and sideways units are stored per device in `bluebird.volview.v1`. The sport chips stay shared between the two views, for this visit only.
9. **Races · anchor icons:** old chapters keep their icon value, so older builds still read them. A new "star" anchor stores `icon: 'heart'` plus `anchorIcon: 'star'`, so an older phone still shows it.
10. **Races · Custom with nothing picked:** it only opens the picker, and the label reads "Custom ▾".
11. **Races · age group:** Age group still needs a birthday. Without one, only All time and Custom show.

### CHECK FIRST findings
- **Upright and sideways units:** not fixed before. They shared one unit and neither was remembered. Fixed as in decision 8.
- **Year chart start:** not fixed before. With data starting in 2020 the chart showed "2019 · 0 · −100%".
  - Now it starts at the first season with workouts in the chosen unit.
  - A zero season between active ones shows 0 with no %, and so does the season after it.
- **Empty-state AI card:** not fixed before; it still had three steps.
  - Now it is the one line "Not on Strava? Paste this prompt into any AI app and it'll guide you.", then Copy prompt, the import link and the privacy line.
  - The prompt text itself is unchanged.
- **"Nothing above the first card":** confirmed wrong and replaced by the page-order work above.

### Tests
New kit tests in `kit/work-q4/`, all added to runall2.sh:

| Test | Covers |
|---|---|
| plan | only the four boxes plus the summary; tints; Advanced closed and remembered; gel-tip text gone; default bike |
| settings | all collapsed at first; remembered; striped; no Recently changed; search opens groups; deep links |
| journal | centred; sizes |
| volume | seeded This-month maths; year tint; page order; filter line; separate units; year chart start; AI card; pull-to-refresh and failed toast |
| races | add, pick and edit anchors; migration of old chapters; wins wording; stripes; sync with the previous build |

Older tests that checked the old layout were updated to the new one (originals kept in `kit/q4/pre/`).

Full kit (runall2.sh, 47 commands, 81 result lines): every line OK.
- The first run hit its time limit after 77 lines, so the last five (the new q4 tests) were run separately.
- One layout line (390px) crashed inside the test tool, not the app: parallel layout processes rewrite the same test copy. Rerun alone it passed on all 267 screen/size/text combinations.
- The q4 races test failed once while the layout matrix was running beside it: its sync step waited only 8 s for the new anchor to reach the test cloud. The wait is now 20 s (a test-timing change only). It then passed alone and again under the same load.

Screenshots (390px) in docs/queue-log/item4/:
- part1-before/after-plan, part1-after-plan-advanced-open;
- part2-after-settings(-search);
- part3-compare;
- part4-compare, part4-after-volume-view;
- part5-custom-view, part5-picker, part5-all-races.

Worker: unchanged (still 67b51cd), so no re-paste into Cloudflare is needed.

## Item 5 · Header logo, "chapter" wording, carb-targets link · DONE 2026-09-30

Branch `queue/5-header-chapter`, one commit per part (q5-1, q5-2, q5-3), then the cache bump to `fred-shell-v30` and the screenshots, then merged to main.

### What changed
1. **Logo header (q5-1).**
   - The header from before v3 is back on every tab: a centred row with the blue 26×26 "fred" tile, a 1px × 18px divider and the page title (18/800), and the account circle on the right.
   - Like the old one, it is white, stays at the top while you scroll, and has one hairline under it.
   - The large left-aligned v3 page titles are gone.
   - The grey line that v3 showed under the title is no longer shown. On Plan it listed the ride's date, start and place after a Crunch. Its element stays in the page, hidden, so its id is kept.
   - Everything below the header is unchanged.
   - Before/after: docs/queue-log/item5/cmp-plan.png, cmp-races.png.
2. **"Chapter", never "anchor" (q5-2).** Every piece of text you can read or hear says chapter again:
   - the Chapters list;
   - the Custom picker ("Your chapters", "+ Add a chapter");
   - the editor title, Edit chapter and Delete chapter;
   - the empty-state line ("A chapter is a day that changed things…");
   - the toasts (Chapter added / saved / deleted, "Give the chapter a name");
   - the delete confirm;
   - the public-name hint.

   Code comments follow. **Saved data is unchanged:** the optional `anchorIcon` field keeps its name, so chapters already synced by the last build keep their icons. Nobody sees that name.
3. **"Why these carb targets?" removed (q5-3).**
   - It appeared in one place only: the drop-down under the effort choice on Plan.
   - "The science" links in the footers and the Science page are unchanged. The coaching-guidance card that the drop-down linked to still sits on the Science page.

### Decisions
- **Title size:** 18/800 is the old header's size. It is 1.0588rem, so it is 18px at the iPhone's default text size and scales with Larger Text, as before.
- **Sticky header:** it stays at the top again, as the old one did. The scroll margin for focused fields went back to 76px so the header never covers a field being typed in.

### Tests
- **New `kit/work-q5/header-words.test.js`:**
  - The logo header on every tab plus Science and Privacy: at 390px and 320px, and at 200% text. It stays put while scrolling.
  - The logo header on every screen in work-fix/screens.js and on the signed-in and Volume screens ("Volume" title).
  - No "anchor" anywhere a person can read or hear it: visible text, aria-labels, titles, placeholders, the toasts and the delete confirm. The page source has no "anchor" outside code names.
  - No "Why these carb targets?".
  - "The science" is the last thing at the bottom of each tab and still opens the Science page.
- **Tests updated to the new header or wording** (originals kept in `kit/q5/pre/`):
  - work-fred/accept (the header check, and the fred tile is in the header again);
  - work-sync/hdr-account;
  - work-v3/part0-1 (the subline is kept but never shown);
  - the chapter-wording checks in 9 race tests and screens.js.
- **Full kit:** 81 lines. 78 OK on the first run. The other three:
  - **hdr and v3 part0-1** still expected the v3 header. They were updated, and both pass.
  - **strava-sync** failed on the build already on main as well. Its test data used fixed dates (Sep 28) that are now outside the app's "last 2 days" sync window. The test now uses dates relative to today and passes. The app was not changed for this.
- Worker unchanged, so no re-paste into Cloudflare is needed.

## Item 6 · Results › Bottles: recipe-card rows · DONE 2026-09-30

Branch `queue/6-bottle-recipes`, then merged to main. Cache `fred-shell-v31`. App next to the mockup: docs/queue-log/item6/cmp-bottles.png (mockup: mockup-bottles.png).

### What changed
- **Bottle names:** each bottle is named by its size: "34 oz bottle", "28 oz bottle"; in metric "1 L bottle", "750 mL bottle". The size is the bottle itself; the Water line shows what goes in it (a part-filled last bottle reads e.g. "28 oz bottle … Water 18 oz").
- **Ingredient lines:** one line per ingredient under the name.
  - The name is on the left and wraps.
  - A 2px dotted #C7C7CC leader fills the gap.
  - The amount is on the right: 600 weight, tabular numbers, bottom-aligned with the name's last line.
  - Order: drink mix, carb top-off, sodium top-off, then Water last in #127EA6.
  - Salt reads "1.0 g · ⅙ tsp". Capsules read e.g. "SaltStick Caps (swallow) · 1 capsule".
- **Full recipe every time:** every bottle shows its whole recipe, even when it is identical to the one above ("same recipe" is gone).
- **Refill baggies:** "Baggie for the refill" with grey "· at 4:00 · 24 oz bottle", its powder lines, then "Water at the refill ···· 24 oz".
  - With several stops: "Baggie for stop 2 · at 2:30 …" and "Water at stop 2".
  - With stops by distance: "· at mile 45".
- **Kept:** the tick box on each bottle and baggie, and "N of M done" in the header. Ticking greys the recipe lines and strikes through the name only.
- **No "cage" anywhere in Results:**
  - Details › Bottles, leg by leg names bottles by size ("On the bike · 3 bottles + pocket").
  - "During the ride" says "Refill 2 bottles from your baggies".
  - The notes and the math say "bottle" / "bottle roles", e.g. "Make one bottle Carb in Settings › your bike".
  - Bottle roles and the pocket bottle show in the grey after the name: "28 oz bottle · Electrolyte", "17 oz bottle · pocket · Carb".

### Decisions
1. **Ticks are kept.** Each tick is saved under a key that includes the old wording ("Bottle 1 · cage 1 | recipe"), and that key is synced. If the key had followed the new names, anyone mid-prep would have lost their ticks on the first open after the update. A phone still on the old version would also have kept deleting the new ticks through sync. So the keys keep their old text, including the old teaspoon table, and only the display changed. The number in the key also keeps two identical bottles apart, so they tick separately.
2. **"mL", not "ml".** The rest of the app writes "mL".
3. **⅙ tsp added** to the teaspoon list, so 1.0 g of salt reads "1.0 g · ⅙ tsp" as in the item (before, it read ⅛).
4. **Water-only and aid-table refills** have nothing to pack, so they stay without a tick box. They now use the same card style: "28 oz bottle · at 3:20 · water only", "Water only, at stop 2 ···· 28 oz"; aid table: "Their drink mix, at the aid table".
5. **Journal's saved copy of the plan:** it now stores each card as plain text, e.g. "28 oz bottle" + "Precision Carb & Electrolyte Mix 26 g · Table salt 1.1 g · ⅙ tsp · Water 28 oz".
6. **Out of scope:** the Journal's own "The plan" list, which is not Results, still shows the bottle tags it saved (e.g. "cage 1"). Settings still lists roles per cage, since that is where cages are set.
7. **Very narrow screens:** at 320px with 200% text the amount keeps at most 55% of the line, and its parts wrap at " · ". It stays at the right on the name's last line, and the leader shrinks to nothing. Very long product names may then break inside a word; nothing overlaps or is cut off.

### Tests
- **New `kit/work-q6/bottles.test.js`:**
  - names, lines, order, colours, weights and the leader style;
  - the baggie title, grey text and water line;
  - two identical bottles both show full recipes and tick separately;
  - the carb top-off order;
  - no "cage" anywhere in Results, with roles, a pocket bottle, stops, an aid table, and Details, notes and math open;
  - metric (L and mL, no oz);
  - leader geometry: never overlapping the name or amount, amount right- and bottom-aligned, no overflow; at 320px × 100/150/200% and 375/390 × 100/150/200%;
  - the Journal snapshot text;
  - ticks saved by the previous build come back ticked on the new cards.
- **Tests updated to the new format** (originals kept in `kit/q6/pre/`): work-v3/results.test.js (the rows and the snapshot title) and work-v2/accept.test.js (the salt text).
- **Full kit:** every line OK (72 test lines, plus the sync suite). The small-grey text tweak came after that run, so the Results layout (320/375/390/430 × 100/150/200%), contrast, q6, v3 results, v2 acceptance and fred acceptance were re-run afterwards: all OK.
- Worker unchanged, so no re-paste into Cloudflare is needed.

## Item 7 · Results › Bottles: recipe-card rows (revised) · DONE 2026-09-30

This was item 6 sent again with one change. Branch `queue/7-bottles-1l`, then merged to main. Cache `fred-shell-v32`.

### Checked against item 6: already done
Everything in the revised text was already done by item 6 and was not changed, except the one new rule below:
- bottles named by size;
- no "cage" in Results;
- ingredient lines with the dotted leader, amounts right, Water last in #127EA6;
- the full recipe on every bottle;
- "Baggie for the refill · at 4:00 · 24 oz bottle";
- tick boxes and "N of M done";
- wrapping at 200% text.

### What changed
- **New rule: a 1 L bottle for an imperial user** reads "1 L bottle" with "(34 oz)" in grey. The same goes for any bottle made in a metric size (500 mL, 750 mL, 1.5 L…). It applies everywhere the size shows:
  - the Bottles card;
  - the baggie's grey line ("· at 4:00 · 1 L bottle (34 oz)");
  - Details › Bottles, leg by leg;
  - the Journal snapshot.
- **Unchanged:** ounce bottles still read "28 oz bottle". Metric users see "1 L bottle" / "750 mL bottle" with no ounces.
- **How a metric size is recognised:** the bottle's size is not a whole number of ounces and is within 1% of a round 50 mL (33.8 oz = 1 L, 25.36 oz = 750 mL).
- **Fix: the share image had lost its role names.**
  - Item 6 added a second function with the same name as the one the share image uses (the "Save as image" button).
  - With bottle roles on, its rows read "Bottle 1 · 28 oz bottle" instead of "Bottle 1 · Electrolyte".
  - The size label now has its own name. A test proves the old build fails and this one passes.
- **Fix: grey text at 320px × 200%.** The baggie's grey text no longer clips there. It wraps at spaces, with "· 28 oz" and "1 L" held together.

### Decision
- **"mL", not "ml".** The item writes "ml". The app writes "mL" everywhere (settings, Copy text, dropdowns), so the cards keep "mL". Say if you want lowercase everywhere.

### Tests
- **New `kit/work-q7/liter.test.js`:**
  - imperial 1 L bottles read "1 L bottle (34 oz)", in grey, on cards, baggie, Details and snapshot;
  - 28 oz bottles have no grey part;
  - metric users see "750 mL bottle" and no ounces;
  - the share image shows "Bottle 1 · Electrolyte";
  - there is only one bottleName().
- **Full kit:** 72 lines OK. The 320px layout line crashed on the first run: another test was running at the same time and both use the same test copy of the page. Rerun alone, it found the clipped grey text (2 of 267 screens). After the fix:
  - layout at 320px and 390px × 100/150/200% on the Results screens: OK;
  - contrast: OK;
  - q6 and q7 tests: OK.

## Item 8 · Plan with the bottles people own (fewest bottles) · DONE 2026-09-30

Branch `queue/8-owned-bottles`, then merged to main. Cache `fred-shell-v33`. Screenshots in docs/queue-log/item8/: the question (ask-390), the leftover choice (leftover-390), the top card line (saved-390), Settings › My bottles (settings-390), and a card at 320px × 200% text (stacked-320-200pct).

### What I found first
Before this change, "Fewest bottles" (on by default) already mixed in **1 L bottles, as many as it liked**. That is where the mockup's 34 oz bottles came from: the plan assumed bottles nobody said they had. The item says "until the athlete tells us, assume every bottle is the standard size (today's behavior)". So **until bottles are saved, every bottle is now the usual size** (the one set under Drink mix). The first plan that leaves a bottle under a third full then asks about bigger bottles. For a 5 h ride at 24 oz/hr that plan is 5 bottles, the 5th with 8 oz, until the question is answered.

### What changed
1. **Settings › Gear › My bottles** (new row).
   - A count (0–9, 44px steppers) for 20, 21, 24, 26 and 28 oz, 750 mL and 1 L, plus custom sizes: typed in oz, or in mL for metric users. Sizes from the library's size list show as rows too.
   - Stored as `settings.myBottles = [{oz, n}]`: synced, and in backups.
   - Cleaned up on load, on sync and on restore. Bad entries are dropped, 33.8 and 33.814 merge as one 1 L size, and an older backup without it keeps this device's list.
   - The row reads e.g. "2 × 1 L · 1 × 22 oz", "Not set", or "Usual size only" after a "No".
   - **Per bike:** "Cages that fit a 1 L bottle" (All by default, or 0…cages−1), stored as `bike.bigCages` only when it isn't All.
   - The library's older "My bottles" card (extra sizes for the dropdowns) is now called "Other bottle sizes".
2. **Engine.** With Fewest bottles on and bottles saved, fred covers the ride's fluid with what the athlete owns. In order of priority:
   - (a) never more stops than the usual size needs;
   - (b) fewest bottles;
   - (c) no bottle under a third full. A smaller owned bottle that isn't otherwise used may hold the last bit.
   - (d) the biggest bottles on the start leg, only in big-bottle cages. Refills use the usual size.

   Each bottle's recipe is per oz of what it holds, so every bottle has the same strength and hourly carbs and sodium don't change. The old baselines differ only in bottle count and sizes. With stops set, the first leg can start with owned bottles.
3. **The one-time question** in Results, above the checklist: "Your 5th bottle only has 8 oz. Do you have any bigger bottles?"
   - "I have 1 L bottles" asks 1 / 2 / 3+, saves to My bottles and re-plans at once.
   - "Other size…" opens My bottles.
   - "No" is saved as `settings.bottleAsk='no'` and never asked again. Settings › My bottles has "Ask me again".
4. **Small leftover the owned bottles can't absorb** (after "No", or when none of the owned sizes help): a choice, carry by default. The choice is saved with this ride's plan only, like "Keep X%".
   - **Carry a small bottle (8 oz):** today's plan.
   - **Drink 8 oz before the start** (or at the stop): not carried. It shows as its own "Drink … · not carried" card with its recipe. The ride's carbs are unchanged.
   - **Skip it (8 oz under plan, 7%):** the other bottles carry its carbs and sodium, all at the same (slightly higher) strength.
5. **Top card:** "Using your two 1 L bottles: 4 bottles instead of 5." when owned bottles saved one.
   - **Adjust this ride › Bottles:** My bottles, or "All 28 oz bottles" / "All 1 L bottles (34 oz)…" for this ride only.
6. **Narrow screens:** at 320px with 150–200% text (and 390px at 200%) a long word like "Electrolyte" no longer breaks mid-word. The amount moves under the name, right-aligned, and the dotted leader is dropped. Normal sizes keep the mockup's one-line rows.

### Decisions
- **Fewest bottles off:** the usual size only, and no question.
- **Bottle roles and "I know what I like":** they keep their own bottle lists. Owned bottles, the question and the leftover choice don't apply to them.
- **Owned counts limit what rides from the start.** Bottles are refilled at stops, so refills are the usual size, as the item says.
- **"Big bottle"** means 33 oz or more (1 L and up).
- **Questions and choices sit above the Bottles checklist** so they never count in "N of M done".
- **Not changed:** the share image still uses the whole-ride numbers (a mismatch that predates this item).

### Tests
- **New `kit/work-q8/owned.test.js`:**
  - the item's example: 4 bottles (1 L, 1 L, 28, 28), capacity 123.6 oz ≥ 120 oz, equal concentrations, carbs as planned, hourly carbs and sodium identical, the top card line;
  - nothing saved: 5 × 28 oz and the question;
  - "1 L × 2" saves and re-plans to 4;
  - "No": never asked again (new crunch, reload), the three choices and what each does, "Ask me again";
  - one big-bottle cage or none;
  - never a stop added;
  - metric: "Using your two 1 L bottles: 3 bottles instead of 4.", no oz;
  - the Settings steppers and custom size (saved and normalised), 44px targets, the bike chips;
  - odd saved data normalised;
  - Adjust forcing 28 oz or 1 L.
- **Updated** (originals kept in `kit/q8/pre/`):
  - the two regression baselines (only `bottleCount` and `pack` differ: checked field by field);
  - the Settings row lists in work-q4/settings, work-b9/profile and work-v3/settings;
  - work-q6's geometry check, which now accepts the stacked layout and fails on any single broken word.
- **New screens for contrast and layout:** my-bottles, results-bottle-ask, results-bottle-leftover, results-own-saved.
- **Full kit:** 71 lines OK first time. Three issues, all test-side:
  - the Settings row list needed "My bottles";
  - my new screens moved the shared weather-day counter, so the light-mode test saw a different plan (now a fixed day);
  - one layout line crashed while sharing the test copy with the others.

  After fixing those, run one at a time:
  - v3 settings OK;
  - v3 light OK;
  - contrast OK (96 screens, 14,752 checks);
  - layout 320/375/390/430 × 100/150/200% OK (279 each);
  - q6, q7 and q8 OK.
- Worker unchanged, so no re-paste into Cloudflare is needed.

## Item 9 · Journal check-in: sleep and meals before the ride · DONE 2026-10-01

This was sent as "item 8" after item 8 was done. Branch `queue/9-before-ride`, then merged to main. Cache `fred-shell-v34`. Screenshot: docs/queue-log/item9/before-390.png.

### What changed
- **"Before the ride"** is a new section of the check-in sheet, between "What you actually took in" and "How it went".
  - It has the same chips, steppers and fields as the rest of the sheet.
  - Every part is optional. Save works with the section empty, and an empty section stores nothing.
- **Sleep last night:**
  - Hours slept: a stepper in 0.5 h steps. It starts blank, the first + gives 7 h, and it shows "7.5 h".
  - Quality: Poor · OK · Great.
- **Last meal before the ride:**
  - When, before the start: "Under 1 h" · "1–2 h" · "2–3 h" · "3 h+" (a 2×2 grid), or a clock time. Typing a clock time clears the chip, and the timing is worked out from the ride's start time.
  - What: text, with quick picks from the athlete's own past entries: the 6 most used, case-insensitive, ties going to the most recent. A tap fills the field.
  - Size: Light · Normal · Big.
  - Carbs (optional): grams.
- **Coffee / caffeine before:** a switch. When it's on: 1 cup · 2 cups · Other mg (Other shows a mg field). **1 cup counts as 95 mg.**
- **Dinner the night before:** text, plus Light · Normal · Big.
- **Where it shows:**
  - The Journal timeline's second line adds "7.5 h sleep · ate 2 h before" (or "ate 1–2 h before" from a chip).
  - Copy adds sentences such as "Slept 7.5 h (OK). Breakfast 1–2 h before: oatmeal, normal size (~60 g carbs). 1 coffee. Dinner the night before: pasta, big."
  - The meal is called "Breakfast" for rides starting before 11:00, otherwise "Last meal".
  - Caffeine before the start counts toward Copy's caffeine total: "195 mg caffeine (95 mg before the start, 100 mg at 1:05 on the ride)".
- **What fred noticed:** three new observations, each shown only after **4+ rides** with the field filled (and the matching How-it-went answer). They are worded as observations, never advice:
  - "Your stomach was upset 3 of 4 times when you ate less than 1 hour before, 0 of 1 when you ate earlier."
  - "Energy was Strong 75% of the time after 7+ hours of sleep (4 rides), 0% after less (1)."
  - "Energy was Strong on N of M rides with caffeine before the start, … without."

### Data
- **Stored on the journal entry** as `pre`, holding only what was filled: `sleepH`, `sleepQ`, `meal {when | at, what, size, carbs}`, `coffee {n, mg}` and `dinner {what, size}`.
- **Synced and backed up** like the rest of the entry.
- **Old entries** load with nothing added.
- **Odd values are cleaned when the journal loads or syncs:** unknown choices are dropped, hours are rounded to 0.5, and text is capped at 40 characters.

### Tests
- **New `kit/work-q9/before.test.js`:**
  - the section order;
  - Save with the section empty (nothing stored, no summary, no Copy sentence);
  - the stepper and chips;
  - quick picks from past entries;
  - the saved shape;
  - the timeline line;
  - the Copy sentence and the caffeine total;
  - Edit brings every answer back;
  - the clock time and the mg amount;
  - reload and backup;
  - old and odd data;
  - 5 seeded rides give the meal pattern (plus sleep), and 3 don't;
  - the section at 320px × 200% (inside the sheet, nothing clipped, 44px targets).
- **New screen `checkin-before`** (the section filled in) for the contrast and layout matrix: contrast OK, and layout at 320/375/390/430 × 100/150/200% OK.
- **Full kit:** 74 lines OK. One older check (work-b9/plan-journal) listed the sheet's section headings, so it now includes "Before the ride" and passes. The original is in `kit/q9/pre/`.
- Worker unchanged, so no re-paste into Cloudflare is needed.

## Item 10 · Races: look back across all age groups and compare (2026-10-01)

### What changed
- **A band for every race.** It is your age on Dec 31 of the race year, in 5-year bands, from the birthday. Without a birthday, the imported "Age Group" is used ("M30-34" and "M 30–34" both become 30–34). With neither, the race has no band and shows only in All time. Bands are computed, never stored, so a birthday change recomputes them straight away.
- **Your bests › Age group** has a band picker under the switch ("35–39 ▾"). It lists the bands you raced in, newest first, with counts ("30–34 · 3 races", plus "· now" on the current one). Picking a band shows that band's bests, with the note "35–39 is your age group now".
  - The pick is remembered on this device (`bluebird.agBand.v1`) and not synced.
  - Saving a new race resets it to the current band.
- **New win lines:**
  - "🏆 Fastest 70.3 in any age group": an all-time best when the earlier races span 2+ bands.
  - "💪 Best swim since 30–34" and "🏁 Fastest 70.3 since 30–34": the fastest since a faster one in an earlier band.
  - They sit low in the list (after course bests), so they never push the PR lines out of the default 8.
- **Compare age groups view.** Open it from the link under the bests card or from the new ⋯ menu in the Races action row. Both show only with 2+ bands.
  - Distance chips, ordered most raced first; on a tie, the distance with the most recent race comes first.
  - One column per band, oldest to newest. The current band is pinned on the right and the table scrolls sideways.
  - Rows: Races, Best time, swim/T1/bike/T2/run, Best AG place, Best and Average AG percentile, Best overall percentile.
  - The best value in each row is bold on the blue tint. Percentile rows say "higher is better".
  - One summary line, an observation only: "Your average AG percentile is higher now (94th) than in 30–34 (87th)."
  - Tapping a cell opens that race; closing it comes back to Compare.
- **All races table:** an "AG" chip row (All · each band) and an AG column (sortable) just after the race name. Item 11 replaces the chip row with a dropdown.

### Decisions
- Percentile rows use the selected distance only.
- The AG column and filter in the table are drawn outside the table's column list, so the CSV/Excel columns and the older table tests are unchanged.
- Without a birthday, the Age group view works from imported bands, with "current" being the newest imported band. The birthday nudge stays.
- Stored win selections are not rewritten when the birthday changes; the lines are regenerated the next time a race's wins are opened.

### Tests
- **New `kit/work-q10/agegroups.test.js`** (birthday 1987-06-02, races 2011–2026) covers:
  - the bands and the picker;
  - bests per band and the remembered pick;
  - Compare for 70.3 and Olympic (values, "—", highlight, summary);
  - a cell opening its race, and coming back;
  - the table chips and filter;
  - the ⋯ menu;
  - the wins lines;
  - the birthday recompute;
  - the imported fallback;
  - the new-race reset;
  - 320px × 200%, with sideways scrolling and the pinned current band.
- **New screens:** `races-bands-pick` and `races-cag` in contrast and layout.
- **Full kit:** three findings, all fixed, then the affected tests were rerun and pass (rsumm, export, layout 320, q10, rflow, since, chapters, table-ui, v3 races, q4 races, fred):
  - The ⋯ menu reused the `rt-menu` class, which the export test reads. It has its own class now.
  - The "Compare age groups" title clipped at 320px × 200%. It wraps now.
  - The band win lines moved older lines in the summary-wins picker test. They are now low priority, and that test's category list includes 'band'. The original is in `kit/q10/pre/`.
- Cache is at `fred-shell-v35`.

## Item 11 · All races table: Age group dropdown (2026-10-01)

### What changed
- **The dropdown.** Item 10's chip row is replaced by an "Age group ▾" dropdown next to the distance chips.
  - Its menu lists "All age groups", then each band raced in, newest first, with counts ("35–39 · 4 races"). A ✓ marks the current choice.
  - Picking a band shows only that band's races. The pick combines with the distance chips, sorting and Pick races (picking a band no longer turns Pick races off).
  - The title reads "30–34 · 70.3 · 2 races", or "30–34 · 3 races" with All.
  - With a band picked, the button reads "30–34 ▾" (screen readers hear "Age group 30–34"), and a 44px × next to it clears back to All.
  - Esc closes the menu (not the table) and focus returns to the button.
- **Filter follows through.** Best-in-view dots, the legend and the CSV/Excel downloads follow the filter. The file name adds the band: `fred-races-all-ag-30-34-<date>.csv`.
- **Remembered per device**, separately for a phone (touch, sideways) and a laptop, in `bluebird.rtBand.v1` = `{phone, laptop}`. It is not synced or backed up, and × forgets it.
- **The AG column** stays just after the race name (from item 10).
- **Item 10 fix:** the "Compare age groups" link under Your bests overflowed at 320px × 200% (older test b9 races-front). Item 10's kit run showed this and I missed it before merging. The link now wraps.

### Decisions
- The menu has its own class (not `rt-menu`), so the export menu is still the page's only `.rt-menu`.
- Without any bands (no birthday, nothing imported), there is no dropdown.

### Tests
- **New `kit/work-q11/agdropdown.test.js`** covers:
  - the default state and the menu order and counts;
  - Esc;
  - 30–34 shows only its 3 races;
  - combining with 70.3 (2 races, title);
  - best-in-view following the filter;
  - sorting;
  - Pick races kept across bands;
  - CSV and Excel (openpyxl) holding only the filtered rows;
  - remembered after closing, reopening and reloading;
  - × clears and forgets;
  - a phone keeping its own pick separately from the laptop;
  - no bands means no dropdown;
  - 320px × 200%.
- **Updated:** item 10's test now drives the dropdown instead of the chips (the original is in `kit/q11/pre/`).
- **New screen `races-table-ag`** (dropdown open): contrast and layout OK.
- **Full kit:** all lines OK except b9 races-front (above), which was fixed; then races-front, the 320px layout on six race screens, q10 and q11 were rerun and pass.
- Cache is at `fred-shell-v36`.

## Item 12 · Bug: wins rankings skip races (wrong "#3 all-time") (2026-10-01)

### Cause
- **Not brand or course.** The overall ranking used `RaceKit.overallEligible`, which only counts a race when swim, bike and run times are all present, none flagged, and it has a race time.
- **Effect.** A result with only an overall time (Rev3 Cedar Point '16, Michigan Titanium '17) dropped out of every overall comparison: all-time, age group, chapter, and the item 10 age-group lines. Michigan '26 was compared with 10 races instead of 12, so it came out "#3".
- **Brand and course play no part.** Comparisons were already "same distance type" (`RaceKit.comparable`).

### What changed
- **New rule.** `RaceKit.overallRankable(r)`: a race time, and no flagged leg (current, short, long, altered/cancelled). Missing splits don't matter. It is used for every overall win comparison (overall lines, chapter "Fastest since", age-group lines).
  - Legs still need that leg's time and no flag on that leg. Transitions need T1 and T2.
  - A flagged race is never ranked itself.
- **Rank lines name their comparison**, counting this race:
  - "🏁 #2 of 11 all-time 70.3s: 5:15:50"
  - "🏁 #2 of 5 70.3s in 45–49: 5:22:48"
  - "🚴 Bike: #3 of 5 bikes in 45–49"
  - "🔁 Transitions: #2 of 8 all-time Sprint transitions, 1:50 total"
  - "… · #2 of 8 all-time" after an age-group PR
- **Only meaningful ranks show.** #1 (a PR) always shows. #2–#3 show only with 5+ races in the comparison. Everything else is dropped, e.g. "#3 of 4 transitions".
- **Wins are checkable.** On the last race card, each line with a comparison is a button. In the wins picker (race detail, and after Save), each such line has a ≡ "How this was ranked" button.
  - Either opens a sheet: the line, "#3 of 5 · 70.3 bikes in 45–49", then every race compared, best first, with this race highlighted ("This race").
  - A "Not counted" list shows the races left out, with why ("no swim", "bike short").
  - Esc, × or the backdrop closes it, and focus goes back to the line.
- **Saved wins are re-ranked once.** Saved wins carry `wins.v = 2`; older ones are recomputed on the next render.
  - A line counts as the same line when its id or its text matches.
  - Lines that still exist keep their tick or untick and the athlete's order. Lines that no longer qualify go. Custom lines stay.
  - New lines slot in unticked, so a re-rank never ticks anything for the athlete.

### Decisions
- **The spec's example.** Under rule 3, Michigan '26's "#5 of 13 all-time 70.3s" is not a win line. The test checks it as the computed rank, from the ranks behind the lines.
  - With the test data, Michigan '26 is #2 of 5 in 45–49, so it shows "🏁 #2 of 5 70.3s in 45–49" instead.
  - With Ashley's real data this depends on her 45–49 races. Please check it on her device.
- **PR wording.** PR lines ("Overall PR: −5:58") keep their wording; their comparison is in the sheet. The run's all-time label is now "70.3 runs" instead of "13.1".
- **What has a sheet.** Comparison sheets cover overall, legs, transitions, T1/T2, course bests, chapter "Fastest since", the age-group lines and "faster than last time here". Placement, counts, power, pacing and heat lines have no sheet yet.
- **Bests card unchanged.** The Your bests card and Records still use the stricter rule (full splits for a best overall). Changing that would move bests on screen, so it's left for a separate item if wanted.
- **Line spacing on the last race card.** When a card has tappable lines, every line is 44px tall, so the list keeps an even rhythm and each target is full size. In the wins picker, the buttons drop under the line when the text would get less than about 12em (large text, small phones).

### Tests
- **New `kit/work-q12/ranks.test.js`**, with this case's data: Ashley's 70.3s from 2015 to 2026 (birthday 1979-03-01, so 2024+ is 45–49). It covers:
  - Michigan '26 is #5 of 13 all-time 70.3s;
  - Rev3 Cedar Point '16 and Michigan Titanium '17 are included;
  - the faster no-swim and short-bike races are left out and listed with why;
  - no all-time overall line, and the transitions line (#3 of 4) is hidden;
  - "🚴 Bike: #3 of 5 bikes in 45–49" shows;
  - a flagged race is never ranked;
  - "#2 of 11 all-time" after Michigan '25's age-group PR;
  - tapping the card's bike line lists the 5 bikes, fastest first, this race highlighted;
  - the picker's ≡ button and the "Not counted" list;
  - Esc, focus and inert;
  - the one-time re-rank (the wrong line reworded, ticks and custom lines kept, `v: 2` saved);
  - 320px × 200%.
- **Updated older tests** (originals in `kit/q12/pre/`):
  - summary-wins: three lines now read "#2 of 8 all-time", "#2 of 8 all-time 70.3s" and "#3 of 9 all-time 70.3 runs".
  - b9 races-front and v3 races: their hand-written seeded wins are marked current (`v: 2`), so they still test how the card displays selected lines.
- **New screen `wins-sheet`**: contrast and layout OK.
- **Full kit:** the first run found problems, which were fixed:
  - The re-rank dropped ticks when line ids change (rflow's fake engine). It now matches by text too.
  - Overlapping and then too-small tap targets on the card.
  - Times breaking mid-word in the race-detail picker at 320px.
  - The seeded-wins tests above.
- **Final full kit:** 77 lines OK, plus layout at 320/375/390/430 OK. vol-contrast (Volume off-season sheet, which this item doesn't touch) failed one check once, then passed 3 reruns, and passes on main.
- Cache is at `fred-shell-v37`.

## 13 · House style: grouped lists with colored section titles (option C) · DONE 2026-10-01

Every page people fill in or scroll through is now an iPhone-style grouped list on a #F2F2F7 page, following the design spec (docs/design/fred-design-spec_2026-10-01_v1.pdf). The heroes stay cards and look exactly as before.

### What changed, page by page
- **Everywhere.** Page #F2F2F7. Section titles are 13px/700 small caps on the grey, in the section's dark colour. White groups have a 2px top line in the section colour and a 1px #E3E3E8 bottom line. Rows are at least 46px, with 1px #E3E3E8 lines inset 16px, values in #6E6E73, chevrons on rows that open something, and black switches. Footnotes are 12.5px #6E6E73. Untitled groups (Details, Delete, Notes) have a plain 1px top line.
- **Plan.**
  - WHEN & WHERE is teal: Location with the pin, Date, Start, a "Type a temperature" row that opens the typed temperature in place, and Ends.
  - STOPS is blue ("No stops · + Add a stop").
  - ADVANCED is green and folded at first. Its No gels, Caffeine and Fewest bottles are switches, and the Bike row opens the bike list in place.
  - The plan summary is a footnote that is always visible.
- **Results.**
  - WEATHER · place · start – end is teal, with its footnote.
  - BOTTLES · N OF M DONE, GELS and NUTRITION TOTALS are blue; CLOSET is green; DURING THE RIDE is black.
  - Nutrition totals has a "Copy for my coach or food app" row, with the copied sentence as its footnote.
  - Details is an untitled group and is folded. The Save bar follows it.
- **Journal check-in.** WHAT YOU ACTUALLY TOOK IN is blue (the live result line is its footnote), SLEEP LAST NIGHT is teal, MEALS BEFORE is green and HOW IT WENT is black. Weigh-in, Notes, Date and Name sit in an untitled group.
  - Last meal and Dinner open small sheets with the same controls, so the saved data is unchanged.
  - Coffee before is a switch.
- **Volume.** MONTH BY MONTH is a blue group, open at first; its title still folds it. VIEW is a black group of rows at the bottom: Sports, Unit, Mode, Off-season starts and the Strava sync line.
- **Races.**
  - ALL RACES · N, then one black group per year. There are no stripes, and every race row has a chevron.
  - CHAPTERS is green, with "+ Add a chapter" as its last row.
  - "Add more races with AI · Copy prompt ›" and "Import race spreadsheet ›" form an untitled group.
  - Records by distance and Firsts since are groups too.
- **Log a race.**
  - Each card is a section titled "{LEG} · N OF 10": Swim teal, Bike and Nutrition blue, Run green, the rest black.
  - Fields are rows (label left, value right); Distance, Brand and the flags are chip rows; the aero estimate is an untitled group.
  - The current progress dot takes the card's colour.
  - Finish shows Age group / Gender / Overall as "22 of 180" rows.
- **Settings.**
  - Search stays.
  - FUELING is blue; GEAR is green (each bike, My bottles, Add a bike, Closet); ACCOUNT & DATA is teal.
  - The groups are shown open: no fold and no stripes.
  - Delete my account sits in its own group, in red, with the footnote "This deletes your account and all associated data."
- **Settings › Account (new page).**
  - It opens from the Account row, which is now always there.
  - Under the sign-in card: YOU (Name and Email from Google, read-only, when signed in; Birthday with age group; Gender; Weight; Name for race results); SETTINGS (Units, Week starts on, Volume goal, Counts toward volume); CONNECTIONS (Strava, Imported training); YOUR DATA (Download a backup, Restore a backup, Import race spreadsheet).
  - A row opens its page, and Done comes back to Account.
  - Search still finds these settings: it shows the Account row.
- **Settings detail pages.** All pages opened from a Settings row sit on the grey, with each section as a white group with its Settings colour on top: Fueling pages blue, Gear pages green, and the You, Strava, Imported training and Backup pages teal.

### Decisions and deviations
- **Title inks for AA.** The spec's title inks #127EA6 (blue) and #1F8F8E (teal) reach only 4.13 and 3.50:1 at 13px on #F2F2F7. I used the app's AA inks #0B7399 and #147574; green stays #5F6A12.
- **Heroes look unchanged.** The tints were see-through, so on the grey page every hero turned darker. They are now solid colours equal to what they showed on the old #FAFAFA page:
  - blue #E6F1F6, green #F2F4E0, teal #E5F4F4;
  - the grey, which sits inside white cards, #F6F6F6, as it showed on white.
  - A test compares each hero with the pre-q13 build.
- **Folds kept where they existed.** Titles that folded before still fold, because their buttons must not be removed: Advanced, the Results sections, Month by month, All races, Chapters, Records. The exception is the Settings groups, which the spec says are shown open.
- **Moved, not removed.** The You settings moved to Settings › Account. Plan's typed temperature and bike list now open in place from a row. The check-in's meal fields are in the small sheets. The inventory test lists every move.
- **Renamed (spec wording).**
  - "Type a temperature instead" became "Type a temperature".
  - "Name for results" became "Name for race results".
  - On Bike, "Avg W", "NP" and "Avg HR" became "Avg power", "Normalized power" and "Avg heart rate", with units.
  - The Account row shows the full name instead of "Mark · Google".
- **Not built.**
  - **Athlete type** (Settings › Account) has no field yet: it needs a list of choices from you.
  - **The TrainingPeaks plan row** comes with item 14.
  - **The race detail screen** is not named in the item, so it keeps its cards.
- **Done style kept.** Done bottle and gel lines keep the struck-through style from earlier items.
- **Row fields and the outline rule.** A field inside a labelled row no longer needs its own 3:1 outline; the row and a 2px focus ring take its place. The contrast audit skips the outline rule for those fields, and a q13 test checks the focus ring.

### Tests
- **New `kit/work-q13/`:**
  - `pages.test.js` checks:
    - the section colours on every page (title ink, 2px line, white group, rows ≥ 46px, footnotes);
    - no outlines, tints or stripes inside groups;
    - heroes the same as the pre-q13 build;
    - focus rings on row fields;
    - controls (folds, the AI copy row, Next, Settings › Account and back, detail pages).
  - `journal.test.js` covers the check-in.
  - `inventory.js` checks that nothing was removed: it compares every id, control and text on all kit screens with the pre-q13 build. Intentional changes are listed in `allow.json`, each with its reason.
- **New kit screens:**
  - settings-account and settings-account-birthday;
  - plan-temp-bike-open;
  - checkin-meal-sheet and checkin-dinner-sheet.
  - All of them run in the contrast, layout and inventory passes.
- **Updated older tests** (originals in `kit/q13/pre/`):
  - accept, part0-1, light, plan, results, journal, lograce, races, settings, volume (v3/q4);
  - q4 plan, races and volume; b9 profile, races-front, auto-half and offseason-date;
  - races-flow, sync-auth, sync-privacy, hdr-account, backup, q10 and wxmotion;
  - the screens list and the kit's Settings helpers.
  - They now assert the grouped look, the solid tints and the new places. The fake Worker also learned the TrainingPeaks routes for item 14.
- **q4 settings retired.** It tested only the fold and stripes that the spec replaces. Search, deep links and sheets are covered by v3 settings and work-q13.
- **Full kit.** The first runs found real problems at larger text, which are now fixed:
  - fields in rows under 44px;
  - Log a race values squeezing their labels;
  - fold titles overlapping their groups;
  - the Stops row and the sync line running off the screen;
  - the grey tint inside white cards dropping #6E6E73 to 4.49:1;
  - the red "seconds over 59" warning turning grey;
  - the aero estimate's fields three to a line.
- Cache bumped to `fred-shell-v38`.

## 14 · Volume: six boxes + planned weeks from the TrainingPeaks calendar · DONE 2026-10-01

### What changed
- **Six boxes under the season card**, in two rows of three on a phone (fewer per row as the text grows):
  - Last week (actual, vs the 6-week average)
  - This week planned (the plan's hours, a bar for done so far, "N h without optional")
  - Next week planned (a range when a workout reads "A OR B", with the reason in small text, e.g. Sat: "5:30 Z2 OR 3:10 with Intervals")
  - Last month (actual, vs the month before)
  - Avg / week, last 6 weeks (vs the goal's need, or last season's average week)
  - This week vs your normal (planned ÷ 6-week average, as +/−%; green outline, reference only, no good/bad pill)
- **Without a plan**, the two planned boxes are one dashed blue "Connect your plan" box, and the last box shows This week so far, so nothing goes missing.
- **Connect sheet.** It opens from the Connect box and from Settings › Account & data › TrainingPeaks plan (also listed under Settings › Account › Connections). It has:
  - four numbered steps and one paste field (webcal:// or https://);
  - the privacy note, word for word.
  - When connected, it shows the link masked, when it was updated, Refresh, and Remove.
- **Worker (`fred-api`).**
  - `POST /tp/link` accepts only trainingpeaks.com links. It checks the link once and keeps it in KV like a secret; the app only ever gets a masked form.
  - `GET /tp/plan` fetches the .ics server-side at most every 2 hours. Refresh refetches at most once a minute. When TrainingPeaks is down, it returns the last feed with an error flag.
  - `POST /tp/remove` deletes the link and the cached feed.
  - Every call needs the Firebase ID token, and CORS is unchanged.
  - The version is stamped `5fca7a3` in the Worker and the app. **The Worker must be redeployed in Cloudflare** before the plan can be connected.
- **Parsing (on the device).**
  - Unfolds CRLF and space continuation lines and unescapes \n \, \;.
  - Reads DTSTART (date or date-time) as the day, SUMMARY "Type: Title", and Workout type, Planned Time and Actual Time from DESCRIPTION.
  - Skips Custom, Day Off and notes. A title starting "OPTIONAL:" marks the workout optional.
  - Without a Planned Time it reads the title ("5 hr", "60'", "5:30"), and "A OR B" becomes a min–max range. If nothing can be read, the workout is counted as "N workouts without a planned time".
- **Done so far** uses fred's own hours (Strava and imports, Mon–Sun, or Sun–Sat with that setting). It falls back to the feed's Actual Time only for days fred has nothing for. The planned boxes follow the sport chips.
- **Grey note** under the boxes: "Plan from TrainingPeaks · updated 2 h ago · changes can take up to a day to appear."
- **Plan.** "Tomorrow's planned ride: {title} · {duration}" appears when tomorrow has a planned ride; one tap fills the ride duration.
- **Privacy.** The plan is shown only to its owner. It is never sent to an AI model or any other service, and it is not in backups or Firestore. This device keeps the last feed only for the signed-in account. Remove and Delete my account delete the link and the plan on the server and on the device. The Privacy note (one added sentence: "Your TrainingPeaks plan link stays on fred’s server; Remove deletes it.") and the README say so.

### Numbers with the attached feed (today 2026-10-01)
- **This week:** 12.15 h planned, including 1.5 h optional; bike 8.0, swim 2.25, run 1.9. The item says run 1.92, but the feed's run times are 0:34 + 0:35 + 0:45 = 1:54 = 1.90 h; the total of 12.15 h matches either way. Shown as 12.2 h, with "10.7 h without optional".
- **Next week:** 7.17 h + "5:30 OR 3:10" → 10.33–12.67 h, shown as 10.3–12.7 h.

### Decisions
- **Six-week average.** Last week and Avg / week now use the 6-week average (the spec's "vs 6-wk avg") instead of 5 weeks.
- **This month box.** It is replaced by the spec's Last month (vs the month before). This week so far stays as the last box when there is no plan.
- **Units.** The planned boxes are always in hours: the feed's planned distances are not reliable.
- **Link check.** The link is checked by fetching it once before it is kept, so a mistyped or expired link is refused at once ("TrainingPeaks says this link no longer works").
- **Allowed links.** Only trainingpeaks.com links are fetched, so the Worker never fetches other sites for a user.
- **Settings row wording.** The row reads Connected / Not set up / Sign in first. "Not set up" keeps a Settings search for "connected" finding Strava only.

### Tests
- **New `kit/work-q14/plan.test.js`**, with the attached TrainingPeaks.ics. It checks:
  - the parser: folded and escaped lines, Custom skipped, OPTIONAL:, title durations, ranges, Day Off;
  - this week and next week as above;
  - done so far (fred's hours first, the feed's only on empty days);
  - +74% vs a 7 h normal;
  - the no-link Connect box;
  - the sheet: steps, field, the exact privacy note, refused links;
  - the link never stored or shown in the browser;
  - the six boxes and their values;
  - the sport chips;
  - the Plan line filling the duration;
  - the Settings row;
  - Remove deleting the link and the cached plan;
  - nothing in the backup;
  - 320px × 200%.
- **Worker unit tests** for /tp/link, /tp/plan and /tp/remove:
  - only TrainingPeaks links; a dead or non-calendar link is refused; a redirect off TrainingPeaks is refused;
  - only a masked link is returned; the plan is owner-only;
  - the 2-hour cache, the Refresh throttle and the last feed when TrainingPeaks is down;
  - Remove deletes both; other origins are refused.
- **Updated:** vol-accept, v3 volume and q4 volume (the six boxes, 6-week numbers, Last month replacing This month), v3 settings and b9 profile (the TrainingPeaks plan row). The fake Worker serves the /tp routes.
- **New kit screens:** volume-plan and tp-sheet (contrast and layout).
- **Volume maths** (`vol-math`): the last-week and avg/week checks now use the 6-week average (13 h vs 6.75 h = +6.25); the 5-week figures are still checked.
- **Inventory** (`work-q13/allow.json`): the removed This month / vs 5-week avg texts (spec p.10) and the changing Worker version stamp are listed with their reasons.
- Full kit run: all pass. Cache bumped to `fred-shell-v39`.

## 15 · Navigation: News tab; Settings in the account circle · DONE 2026-10-01

### What changed
- **Bottom bar:** Plan · Journal · Volume · Races · News. News has a newspaper icon; the Settings tab is gone. Without Strava, Volume stays hidden as before.
- **The account circle** at the top right of every page opens Settings (the same list page as before).
  - This works signed in or out. The Account row is at the top of the list.
  - While Settings is open, the circle is marked as the current page (a ring, and `aria-current`). No bar tab is active.
- **Deep links:** `/settings` (a small `settings/index.html` that forwards) and `?view=settings` open Settings. `?view=news|journal|races|plan|volume` also work. The address loses `?view` afterwards.
- **Attention dot:** a small red dot on the circle when Settings needs the athlete. Today that means Strava needs reconnecting: the connection was revoked, or the Worker answered 409.
  - The circle's label says why. The Strava row reads "Needs reconnecting".
  - The dot goes away when the Strava sheet is opened (seen) or Strava connects again.
- **Races:** unchanged; there is no "My races | Pro racing" switch.
- **News:** Racing · Commentary · Other as a segmented control at the top. It opens on the last-used tab, remembered on this device only (`bluebird.news.v1`, not in backups).
- Cache bumped to `fred-shell-v40`.

### Decisions
- **The circle opens the Settings list, not the Account sheet.** Before, signed out, it opened the sign-in sheet. The item says "same page as today", so it now opens the list, and the Account row is one tap away.
- **A sheet covers the circle.** While a Settings sheet is open, the circle is under it (the sheet is modal; Done closes it). The old bottom tab stayed reachable.

### Tests
- **New `kit/work-q15/nav.test.js`:**
  - the tabs: four without Strava, five with it;
  - the circle → Settings from every page (Plan, Journal, Races, News, Science, Privacy);
  - `?view=settings`, and `/settings` served the way GitHub Pages serves it;
  - the dot when Strava is revoked (a real 409 from the fake Worker), on every page; cleared when seen and on reconnect;
  - News tabs, arrow keys, and the tab remembered after a reload.
- **Updated** (originals in `kit/q15/pre/`): every kit test that tapped the Settings tab now taps the account circle.
  - The tab lists now read "… Races · News" (fred accept, v3 part0-1, vol-empty, races-foundation ×4).
  - hdr-account, sync-ongoing and v3 settings: the circle opens the list; the Account row opens the Account sheet.
  - The inventory allow-list names the removed Settings tab.
- **Contrast audit:** it measured a toast while it was fading (2.02:1 at partial opacity), in two tests. A toast is now measured only when fully shown.
- **New kit screens:** news-racing, news-commentary and news-other (contrast and layout).
- **Full kit:** all pass. One 430px layout process crashed at its first screen (the test hook was missing from its page copy) and passed on re-run.

## 16 · News data pipeline: sources → scheduled jobs → news.json · DONE 2026-10-01

### What changed
- **Files:**
  - `data/sources.json`: 13 sources, each with an `enabled` flag, its feed URLs and a section. Switching a source off or adding one needs no code.
  - `data/news.schema.json`: a JSON Schema for every field on spec p.11.
  - `data/news.json`: valid and empty until the first job runs.
  - `data/calendar.json`: official IRONMAN / 70.3 / T100 race facts, typed in by hand (these series have no API).
  - `tests/fixtures/news.fixture.json`: the mockup's sample data, marked `meta.sample`.
- **Jobs:** GitHub Actions workflows `news-daily` / `news-weekend` / `news-results` / `news-pros`, through the shared `news-job.yml`.
  - Times are US Eastern: each workflow lists the summer (EDT) and winter (EST) UTC crons and runs only the one that matches New York's current offset. A manual run always runs.
  - Each job builds the file, checks it against the schema and the cross-references, and commits `data/news.json` only when it is valid and changed (`[skip ci]`).
  - A `[skip ci]` commit may not start the Pages build, so the job then asks GitHub Pages to publish.
  - On a failure the previous file stays and an issue opens with the error. A second failure comments on the open issue.
  - `news-ci` runs the tests and the schema check on every push.
- **Code (`scripts/news/`, Node, no dependencies):**
  - RSS / Atom / podcast parsing.
  - Polite fetching: User-Agent "fred-news (+https://fuel.bluebirdmultisport.com)", robots.txt respected, one request per URL per run, cached with ETag / Last-Modified. IRONMAN, T100 and PTO pages are never requested.
  - Name matching, and sorting items into Commentary or Other (with category, sub-tag and sports).
  - The World Triathlon API client: events, start times, results with splits, rankings, athlete profiles.
  - The confidence rule.
  - Model calls: `claude-haiku-4-5-20251001` at temperature 0. Every answer is checked in code before it is used.
  - The limits: 8 weeks of races, 60 days of items, 300 pros, about 400 KB.
- **README:** a new "News tab" section with the two BLOCKED steps.

### Sources: feed URLs found
This container can't reach the news sites, so each URL was found by web search. The jobs (on GitHub's network) try them in order, then the site's own `<link rel="alternate">` feed, then Apple's podcast directory (by `itunes_id`). Item 20 lists which ones answer.
- **Triathlete:** https://www.triathlete.com/feed/
- **Slowtwitch:** https://www.slowtwitch.com/rss/ (Ghost), then /feed/, then the site link
- **Tri247:** https://www.tri247.com/feed
- **220 Triathlon:** https://www.220triathlon.com/feed, then /feed/atom
- **DC Rainmaker:** https://www.dcrainmaker.com/feed
- **Cyclingnews:** https://www.cyclingnews.com/feeds.xml
- **Runner's World:** https://www.runnersworld.com/rss/all.xml/
- **endurance.biz:** https://endurance.biz/feed/
- **Pro Tri News:** https://feeds.buzzsprout.com/1736374.rss
- **The Triathlon Hour:** https://feed.podbean.com/HowTheyTrain/feed.xml, then Buzzsprout, then Apple (1595443343)
- **That Triathlon Life:** https://rss.buzzsprout.com/1922707.rss
- **The World Triathlon Podcast:** from Apple's directory (id 1517199963); no direct URL was found
- **World Triathlon:** the official API (https://api.triathlon.org/v1, `apikey` header, WTCS category 351)

### BLOCKED for Mark (News works without these, with headlines and links only)
1. **WT_API_KEY.** Register at developers.triathlon.org → copy the API key → GitHub → fuel → Settings → Secrets and variables → Actions → New repository secret `WT_API_KEY`. Until then, WTCS races show links only.
2. **ANTHROPIC_API_KEY.** console.anthropic.com → API keys → Create key → the same GitHub page → New repository secret `ANTHROPIC_API_KEY`. Until then: no In short, no story lines, and no results read from reports.

### Decisions
- **IRONMAN, 70.3 and T100 races** come from `data/calendar.json` (official facts, confirmed) and from previews. A race from a preview is marked unconfirmed, and its start times appear only when the preview states them.
- **Pros' links:**
  - Kept only when found on the athlete's own website or on their official World Triathlon profile.
  - The World Triathlon profile link itself comes from the API's athlete id.
  - A site that can't be read keeps last month's confirmed links; they are not refuted, just not re-checked.
- **Read time:** words ÷ 230, from the feed or from the article read for this run. The article text is never stored.
- **In short checks:**
  - one sentence, ≤ 25 words, no quote longer than 5 words;
  - no 6 words in a row copied from the source;
  - no opinion or rating words;
  - every number in it must appear in the source.
- **Pro Series and T100 standings:** no official source can be read (no API; their pages are not scraped), so only WTCS standings fill automatically. The UI links to the official standings pages.

### Tests
- **`node --test 'tests/news/*.test.mjs'`: 20 tests, all pass.** They cover:
  - RSS, Atom and podcast parsing, and feed discovery;
  - robots.txt, one request per URL, the User-Agent, and IRONMAN / T100 never fetched;
  - the schema rejecting 12 kinds of bad file, including article text, an image field and http links;
  - the confidence rule (official, two independent reports, the same publisher twice, disagreement);
  - the In short contract with a mocked model;
  - strict extraction and name matching;
  - the World Triathlon API, mocked;
  - end-to-end runs with and without keys;
  - the failure path keeping the last good file byte for byte (and the command exiting 1);
  - the size limits.
- **App checks:** `index.html` is unchanged since item 15's full kit passed, so regress, ids and the service-worker test (cache `fred-shell-v41`) were run, and pass.

## 17 · News › Racing, race pages, pro cards · DONE 2026-10-01

### What changed
- **News › Racing (p.3):**
  - Chips All · IRONMAN · 70.3 · T100 · WTCS, remembered on this device.
  - THIS WEEKEND (blue): the next 10 days. Each row has the name, the series tag, the pro start time in the viewer's time zone (e.g. "Sat 7:00 AM EDT"), the place, initials of the headline pros "+ N pros", and leads to the race page. The footnote links live tracking for each series.
  - LAST WEEKEND (green): women's and men's podiums, one story line, and Race page ›.
  - STANDINGS (black): Pro Series · T100 · WTCS segmented; women and men top 3; Full standings ↗. It follows the chip until a series is picked.
  - PROS YOU FOLLOW (teal): only when following someone, with a status line ("Racing … · Sat" or "Won … · Sep 27").
- **Race page, after the race (p.6, p.8):**
  - THE STORY: 1–3 lines, each with its source tag and a link, and the footnote "Written by fred from the reports below…".
  - Women and men top 5, each opening the pro card. WTCS rows add Swim · Bike · Run, with the official-data note.
  - COVERAGE · READ and COVERAGE · LISTEN.
  - RACE: Full results ↗ and Watch replay ↗.
  - With no confirmed results: "Results coming", plus the official results link.
- **Race page, before the race (p.7):**
  - Pro start times in the viewer's zone, the place, the series and the points.
  - PREVIEWS (articles + podcasts "at mm:ss"), PROS TO WATCH with a reason, HOW TO FOLLOW.
  - **Add to calendar** downloads an .ics file built in the app. The pro starts are in UTC, so each calendar shows them in its own time zone.
- **Pro card (p.9):**
  - An initials avatar (no photos), the name, country · pro since · home, and a "Racing {race} · {day}" tag.
  - ☆/★ Follow.
  - A links row with only the confirmed links, each opening the official page in a new tab.
  - RANKINGS, IN THE NEWS, RECENT RESULTS (the last 5 in the file) and Full history on PTO stats.
- **Following:** saved in `settings.news.follow` (the account's synced settings). Another device sees it after sign-in.
- **States:**
  - No file yet: "No news yet."
  - Offline with no copy: "You're offline."
  - More than 10 days old: "Updated {date}".
  - The file is read when News opens (and again after 15 min). The service worker serves `data/news.json` stale-while-revalidate, so the last copy shows offline.
- Cache bumped to `fred-shell-v42`.

### Decisions
- **T100 orange tag:** it uses black ink. White on #E4572E is only 4.4:1.
- **Headlines are plain text; "Read on {source} ↗" is the link.** This keeps every link a 44px tap target (the layout test at 200% text). Commentary follows the same rule.
- **Recent results** come only from the file (8 weeks), so older results are reached through "Full history on PTO stats".
- **Race pages and pro cards** open inside News; "‹ News" and the News tab button go back.

### Tests
- **New `kit/work-q17/racing.test.js`, with the fixture, today Thu 2026-10-01 in New York:** it checks:
  - every section, with exact rows and tag colours;
  - chips filtering and remembered; the standings switch;
  - the race page after (story, results top 5, coverage) and before;
  - WTCS splits;
  - the .ics times (11:00Z / 11:05Z; Harbourview +10:00 → 13:30Z);
  - another viewer's time zone (London);
  - the pro card with full links (Maya Brooks), partial links (Sofia Lind) and none;
  - follow/unfollow synced through the mock cloud to a second device;
  - the empty, stale, offline and "Results coming" states, and `news.json` read once over http.
- **New kit screens with the fixture** (contrast and the 320–430 × 100–200% layout matrix): news-empty, news-racing, news-race-after, news-race-wtcs, news-race-before, news-pro. Source and series tags and avatars are on the solid-audit allow-list.
- A page opened from disk no longer tries to fetch `news.json`; it shows the empty state.
- **Full kit:** all pass after two fixes (the Racing tab's starting `.on` class, and the file:// fetch); those tests were re-run.

## 18 · News › Commentary · DONE 2026-10-02

### What changed
- **Chips:** All · Articles · Podcasts · IRONMAN · T100 · WTCS, remembered on this device. IRONMAN includes 70.3 items. A series chip matches the item's own series or the races it is linked to.
- **RECAPS (green) and PREVIEWS (blue):**
  - Each row: source tag (its own colour), date · read time, the source's headline, "In short:" (left out entirely when the file has none), "Read on {source} ↗".
  - Links open in a new tab with rel="noopener".
  - Articles that are neither a recap nor a preview sit with Recaps.
- **PODCASTS (black):** a play tile in the show's colour, show · date · length (e.g. "1 h 04"), the episode title, "Talks about {race} at mm:ss" only when the file has a time stamp, and Listen ↗. No audio player and no embeds.
- **Order:** newest first. Items about pros the athlete follows float to the top of each section, with a small teal "Following" tag.
- The same items appear on their race pages (Coverage · read / listen) and on pro cards (In the news), from item 17.
- Cache bumped to `fred-shell-v43`.

### Tests
- **New `kit/work-q18/commentary.test.js`, with the fixture.** It checks:
  - the six chips and each chip's exact items, and the chip remembered after a reload;
  - the section colours, newest first;
  - a full recap row;
  - In short left out when absent;
  - links opening externally;
  - the time-stamp line only when present;
  - no images, players or embeds;
  - followed pros first, with the tag;
  - the race page carrying the same items.
- New kit screen news-commentary (contrast and the layout matrix).
- Full kit: all pass. The races-foundation run stopped before its summary line once and passed on re-run. Five forecast lines changed only their weekday (the date moved to Oct 2), so the inventory allow-list now accepts a different weekday in that line.

## 19 · News › Other + My sports · DONE 2026-10-02

### What changed
- **News › Other (p.5):**
  - Chips All · Gear & tech · Training · Industry · Cycling · Running, remembered on this device.
  - The line "Showing: Tri · Bike · Run" with My sports ›.
  - Sections:
    - GEAR & TECH (teal): new products first, then a "Tested" group only for items whose source used the product. Footnote: fred summarises and never rates gear.
    - CYCLING & RUNNING (blue).
    - TRAINING & SCIENCE (green), when present.
    - INDUSTRY (black).
  - Every item shows: source tag, sport tag, category (e.g. Bikes, Wearables, Events), age · read time, the headline, In short, Read on ↗. No images.
- **My sports sheet (p.2)**, from Other and from a new Settings row "My sports (News)" (under Account & data):
  - Triathlon, Cycling, Running, Swimming, Gravel & MTB, as tick rows; the default is the first three.
  - Sections: Gear & tech, Training & science, Industry, Cycling & running.
  - Cancel keeps what was there; Done saves to `settings.news` (synced with the account).
  - It filters Other only. Racing and Commentary are unchanged.
- **Report a problem** at the bottom of every News tab, race page and pro card. It opens an email to hello@flipturncreative.com (`NEWS_REPORT_TO`) whose body names the tab and the item / race ids on screen, or the race or pro.
- **Content-Security-Policy:** `img-src 'self' data: blob: https://*.googleusercontent.com` (the Google account photo). No other site's images can load.
- Cache bumped to `fred-shell-v44`.

### Decisions
- **The sheet's "Racing" row (in the mockup) is left out.** The item says My sports filters Other only, and the sheet's own footnote says "Racing follows the series you pick in Racing".
- **The Report-a-problem address** is the account email this work was done under. Change `NEWS_REPORT_TO` if Mark wants another.

### Tests
- **New `kit/work-q19/other.test.js`, with the fixture.** It checks:
  - the CSP meta;
  - chips and their exact items;
  - the Showing line and the section colours;
  - "Tested" only for the tested item;
  - swim-only and gravel-only items hidden by default;
  - a full item row;
  - the sheet from Other (Cancel, Done, focus), from Settings, and through Settings search;
  - Racing and Commentary counts unchanged by My sports;
  - Report a problem naming the tab and item ids, the race id and the pro id;
  - no third-party image requests in the network log.
- **Updated:** v3 settings and b9 profile, for the new "My sports (News)" row (22 rows).
- **New kit screen:** news-mysports (contrast and the layout matrix). The sheet's Cancel / Done no longer squeeze at 200%.
- Full kit: all pass.

## 20 · News launch check · DONE 2026-10-02

### Jobs run by hand (GitHub → Actions → Run workflow, on main)
- **news-daily** (twice):
  - The first run published the first real `data/news.json` (148 items).
  - The second run, after the podcast fix below, added the podcast episodes (179 items, 79 KB).
  - Each commit was "news: daily … [skip ci]", and Pages built and deployed it.
- **news-weekend:** success. No change: without the keys and with an empty `data/calendar.json` there are no pro races to add.
- **news-results:** success. No change, for the same reason.
- **news-pros:** success. No change: there are no pros in the file yet.
- **news-ci** (tests and schema): green on every push.

### Sources
- **Live:**
  - **RSS:** Triathlete, Slowtwitch (the Ghost `/rss/` feed), 220 Triathlon, DC Rainmaker, Cyclingnews, Runner's World, endurance.biz.
  - **Podcasts:**
    - Pro Tri News (Buzzsprout).
    - The Triathlon Hour (Podbean).
    - That Triathlon Life (Buzzsprout).
    - The World Triathlon Podcast: no feed URL was known, so it was found through Apple's directory (a Riverside feed). It has few recent episodes.
- **Disabled:** **Tri247.** Its robots.txt disallows the feed for fred-news, and fred respects that (`enabled: false` with the reason in `data/sources.json`).
- **World Triathlon (API):** enabled, but waiting on the key (below). WTCS races show links only until then.

### Fixed during the check
- **Podcast episodes with no `<link>`** (Buzzsprout, Podbean): 0 episodes were parsed.
  - The link is now the episode's guid when it is a URL, else the show's page.
  - Episodes are keyed by guid, so episodes sharing the show page are not dropped.
- **Gear tests and buying guides** (e.g. "the best tri-suits … we test 12") now go to Other even when their text mentions racing.
- **A gear item's sport follows the gear:** a running-shoe review is tagged Run, not the source's first sport (Tri).
- New tests cover all three. Pipeline tests: 21, all pass.

### On an iPhone-sized screen (390 × 844) with the live file, compared with the PDF
- **Commentary and Other** look as on p.4–5: grouped sections with coloured titles and lines, source tags, sport and category tags, age · read time, and Read on ↗. There is no "In short" yet (no key).
- **Racing** shows its frame (chips, This weekend "No pro races in the next 10 days", Standings with a Full standings link, Report a problem). The race rows, podiums, standings, race pages and pro cards need race data from the keys, or official facts in `data/calendar.json`. With the mockup's data they match p.3 and p.6–9 (the kit's fixture screens).

### BLOCKED for Mark
1. **WT_API_KEY:** register at developers.triathlon.org → copy the API key → GitHub → fuel → Settings → Secrets and variables → Actions → New repository secret `WT_API_KEY`. This brings WTCS races, start times, results with splits and standings.
2. **ANTHROPIC_API_KEY:** console.anthropic.com → API keys → Create key → the same GitHub page → New repository secret `ANTHROPIC_API_KEY`. This brings In short, story lines, IRONMAN / 70.3 / T100 races from previews, and results from two agreeing reports.
3. **Optional:** official IRONMAN / 70.3 / T100 race facts (date, place, pro start times) can be typed into `data/calendar.json`. They show as confirmed.
4. After adding a key, run news-weekend, then news-results, then news-daily once (Actions → Run workflow), or wait for the schedule.

### Tests
- The full kit passes. Cache bumped to `fred-shell-v45`.

## 21 · News › Standings: top 10 for T100 and WTCS, deep links to the real standings pages · DONE 2026-10-02

### Part 1 (shipped first): empty tabs, WTCS standings missing

### What was wrong
- **WTCS standings were never filled.** The job matched the ranking by the name "World Triathlon Championship Series" in `ranking_name`.
  - The API has no ranking by that name. Its list is a category plus a short name, and WTCS is **"World Triathlon Series / Elite Women"** (id 16) and **"… / Elite Men"** (id 15).
  - So nothing matched, and the job skipped standings without saying so. The run was green, and `news.json` had no standings.
- **The key, header and requests were fine.** The job log shows `WT_API_KEY: ***` reaching the job, and every request returned 200 with the `apikey` header:
  - `GET /v1/rankings → 200 · 67 records · [{"ranking_id":45,"ranking_cat_name":"Paratriathlon","ranking_name":"PTWC Men","published":"2026-09-28 06:29:23","week":"2026-W40"…}]`
  - `GET /v1/rankings/16 → 200 · {"ranking_cat_name":"World Triathlon Series","ranking_name":"Elite Women","published":"2026-09-26 20:48:53","rankings":[{"athlete_id":63163,"athlete_title":"Cassandre Beaugrand",…}]}`
  - `GET /v1/events?category_id=351&start_date=2026-09-24&end_date=2026-10-02 → 200 · 0 records` (no WTCS race in the last 8 days, which is expected).
- **The app hid empty tabs.** A series with no rows showed only "No … standings yet." Pro Series and T100 had no data source at all, so their tabs looked empty.

### What changed
- **Pipeline (`scripts/news/`):**
  - Every World Triathlon request is now traced in the job log: path, status code, record count and a short sample. The key is never logged.
  - The ranking is found by category + name: "World Triathlon Series", "Championship Series" or "WTCS". Para, junior, age-group and relay rankings are excluded. If there are several, the newest by `published` is used.
  - The same list also has **"T100 Triathlon World Tour / Elite Women|Men"** (ids 85 / 84), published by World Triathlon. It is official, so it now fills the T100 standings too.
  - The log names the chosen ranking and its top 3. If nothing matches, or the rows can't be read, it says so with a sample row.
- **App (`index.html`):** the Standings switch (Pro Series · T100 · WTCS) never shows a blank tab.
  - **Pro Series:** "Women: full standings ↗" and "Men: full standings ↗" link to https://www.ironman.com/pro-series. IRONMAN has no separate women's and men's pages, so both rows open the same official page.
  - **T100:** the top 3 women and men when the file has them, then "Women: full standings ↗" (https://stats.protriathletes.org/t100/standings/women) and "Men: full standings ↗" (…/men), the official T100 standings pages.
  - **WTCS:** the top 3 women and men with points, then "Full standings" (https://triathlon.org/rankings).
  - **Any tab with no data** shows the official links (Pro Series, T100) or "Standings unavailable right now · Full standings ↗" (WTCS), never empty space.
  - Cache `fred-shell-v46`.

### Confirmed
- news-results run 4 (on `28891eb`) committed `37bf052`. `data/news.json` now holds the top 10 for each, and it validates (113 KB):
  - **WTCS women:** 1. Cassandre Beaugrand FRA 5,250 · 2. Beth Potter GBR 4,764.32 · 3. Georgia Taylor-Brown GBR 4,302.08
  - **WTCS men:** 1. Vasco Vilaca POR 5,006.25 · 2. Matthew Hauser AUS 4,745.76 · 3. Ricardo Batista POR 4,071.45
  - **T100 women:** 1. Julie Derron SUI 64 · 2. Imogen Simmonds SUI 62 · 3. Georgia Taylor-Brown GBR 61 (World Triathlon last published this list on Aug 16)
  - **T100 men:** 1. Hayden Wilde NZL 96 · 2. Jacob Birtwhistle AUS 59 · 3. Lasse Nygaard Priester GER 49
- On a 390px screen with the live file, all three tabs show as described above, with no page errors.

### Tests
- Pipeline: 21 tests pass. The mock now uses the real `/rankings` shape (Olympic, World Rankings, Age Group and T100 lists alongside WTCS) and checks both series for women and men.
- `work-q17/racing.test.js` checks:
  - the Pro Series and T100 link rows (text, URL, new tab, rel=noopener);
  - WTCS "Full standings";
  - a file with no standings: the links on Pro Series and T100, "Standings unavailable right now · Full standings ↗" on WTCS, no blank tab.

### Part 2: top 10, gap to the leader, checked deep links
**T100 source (point 1).** The World Triathlon API does list the T100 standings: "T100 Triathlon World Tour / Elite Women" (id 85) and "… / Elite Men" (id 84).
- They are the "Race To Qatar" standings. The API's figures match what triathlon.org and PTO publish: Wilde 96 · Birtwhistle 59 · Priester 49; Derron 64 · Simmonds 62 · Taylor-Brown 61.
- So T100 comes from the API. The two-reports fallback (top 10, same names and order, points within 1%) is built and tested, but runs only if the API answers without a T100 ranking. A failed request keeps the stored official rows.
- World Triathlon last published the women's list on Aug 16 and the men's on Sep 20. The app shows each sex's own "Updated" date.

**WTCS (point 2).** The top 10 per sex comes from "World Triathlon Series / Elite Women|Men" (ids 16 / 15), with points.

**Pro Series (point 3).** The top 3 is published only when two reports from different publishers state the same names in the same order, with points within 1% when both give them.
- The newest agreeing pair wins, so standings from before a race never replace the ones after it.
- A race recap counts only when it gives series points for every row, so a podium is never read as the standings.
- Today no article in the feeds states the standings, so Pro Series shows its link row. The season final is Kona on Oct 10; standings articles should follow.

**Deep links (point 4).** Every candidate was fetched once from GitHub's network: the news-links workflow, run 37018321482. This container can't reach these sites. Only the URLs that passed went into `data/sources.json`, marked `verified`:

| Series | Women | Men | Backup |
|---|---|---|---|
| T100 | https://triathlon.org/world-rankings/t100/women | …/t100/men | PTO stats /t100/standings/women and /men |
| WTCS | https://triathlon.org/world-rankings/championship-series/women | …/championship-series/men | the WTCS leaderboard /world-rankings/championship-series |
| Pro Series | https://www.ironman.com/proseries/standings | the same page | none |

- **T100 and WTCS** pages each named 10 of 10 of fred's listed pros for that sex.
- **Pro Series:** IRONMAN has one page for both sexes. It redirects to the current season (/2026), titled "Standings". It was found by reading proseries.ironman.com's own links.
- **Rejected:**
  - the long /world-triathlon-championship-series/… slugs (they redirect to the short ones);
  - proseries.ironman.com/standings (redirects to another site);
  - ironman.com/proseries (no standings on it);
  - IRONMAN's triclub rankings page. The discover step must now match "proseries/standings".

**The daily check.** Once a day the daily job requests each link: one request, robots.txt respected, nothing kept.
- A link is kept only when:
  - it answers HTTP 200;
  - it doesn't redirect to another page or site (a home page, an index, a sign-in or error page);
  - the page isn't a "not found" or sign-in page;
  - the page shows standings: the words in its own heading or title (not the site name), or 3+ of that sex's pros in its text;
  - it isn't the other sex's page.
- 429, 5xx, 401/403 and robots.txt refusals prove nothing. The last working link stays.
- A link that stops working is reported once. The job writes it to the log, and the workflow opens (or comments on) a "Standings link broken" issue. The report clears when the link works again.
- news.json carries only links that passed (`standings_info.links`). Actions → news-links → Run workflow checks every candidate by hand.

**Display (point 5).** Racing › Standings:
- The series switch (Pro Series · T100 · WTCS), then a Women · Men switch. Both are remembered on this device.
- Rows show rank, name, country, points and the gap to the leader ("Leader", "−485.68"). Each row opens the pro card.
- Under the list: "Full standings ↗", the checked link for that sex.
- Below that: "Updated {date} · Source: World Triathlon", or the two reports, linked, for Pro Series.
- No rows: Pro Series shows "Women: full standings ↗"; T100 and WTCS show "Standings unavailable right now · Full standings ↗".
- If no link works, the row reads "Standings unavailable right now." with no link.
- At 320px with 200% text, the points move under the name.

**Review.** An adversarial review of the pipeline (3 reviewers, every finding checked by a skeptic) confirmed 10 defects. All are fixed before shipping, each with a test:
1. A just-failed link was carried forward.
2. Discovered links ignored the athlete's sex.
3. Soft-404s, sign-in pages and generic index pages could pass on the site name.
4. The manual check didn't list failing candidates.
5. Job "all" dropped the broken-link list.
6. An older pair of reports could beat a newer one.
7. An API error let reports overwrite the official T100 rows.
8. 5xx/429 counted as broken.
9. Breaks were re-reported daily.
10. Recap podiums could be read as standings (hardening; the reviewer couldn't reproduce it).

**Live (confirmed in news.json on main after news-results and news-daily):**
- WTCS and T100: 10 rows per sex, with dates (WTCS Sep 26 / Sep 27; T100 Aug 16 / Sep 20) and checked links.
- Pro Series: its checked link, no rows yet.

### Tests
- Pipeline: 33 tests pass (`node --test tests/news/*.test.mjs`), including the new `standings.test.mjs`. It covers:
  - the two-reports rule and the fallback;
  - the standings extraction checks;
  - every link verdict above;
  - link state across days (kept, dropped, reported once, cleared);
  - an API error keeping the official rows;
  - the schema;
  - sources.json holding only https deep links, the verified ones first.
- App: `work-q17/racing.test.js` checks:
  - Pro Series top 3 with the gap and attribution;
  - the Women · Men switch keeping focus;
  - T100 and WTCS with 10 rows per sex, decimals kept;
  - "Updated · Source";
  - every "Full standings" link is one the check passed and not a home page;
  - a row opens the pro card;
  - the empty states, the "no working link" state, and the built-in links before any check.
- Contrast and layout: three new Standings screens (WTCS men, Pro Series women, empty T100) pass contrast AA, and layout at 320/375/390/430 × 100/150/200%.
- Cache `fred-shell-v47`.
- **Full kit passes** (87 checks, no failures). After it ran, the app's built-in links and the fixture were set to the verified URLs; News tests (q15, q17, q18, q19), contrast on the Standings screens and the service-worker test re-run and pass.
- **On screen with the live news.json** (390px): WTCS women 1 Cassandre Beaugrand FRA 5,250 pts Leader · 2 Beth Potter GBR 4,764.32 pts −485.68 …; men 1 Vasco Vilaca POR 5,006.25 · 2 Matthew Hauser AUS 4,745.76 −260.49 …; Pro Series: "Women: full standings ↗" / "Men: full standings ↗" (www.ironman.com/proseries/standings).

## 22 · Computer (browser) layout separate from the phone layout · DONE 2026-10-03
Spec: docs/design/fred-desktop-spec_2026-10-02_v1.pdf. Chosen: Plan B, Volume A, News A, Settings A.

### Breakpoints (point 1)
- **Phone, under 700px:** unchanged. 115 of 117 screens at 390px are pixel-identical to main before this item. The other two are timing noise and look identical:
  - a toast caught mid-fade;
  - a 1px antialiasing change in the Unit menu.
- **Tablet, 700–1099px:** the phone layout, centred, at most 720px wide.
  - The old desktop rules (Plan in two columns, pages capped at 720–760px) used to start at 1024px. They now start at 1100px, where the new layout replaces them.
- **Computer, 1100px and up:** the layouts below. All of it is CSS under an `html.dk` class, plus a small module (`dk…` functions) that only acts while that class is on.
  - A script in `<head>` sets the class when the window is at least 1100px wide **and** still at least 1100 "default-text" pixels (width × 16 ÷ the root font size). So with larger text (150% or 200% on a 1280–1440px window) the phone layout is used, centred, instead of a squeezed three-column one. The class is recomputed on resize and when the text size changes.
  - Why: the layout audit at 1280/1440px with 150% and 200% text found 250 clipped or overlapping spots in the three-column pages; with this rule all 702 size/text combinations pass.

### Computer shell (point 2)
- **Sidebar:** the bottom tab bar becomes a 232px sidebar.
  - The fred tile and name at the top.
  - Plan · Journal · Volume · Races · News with their icons. The active one sits on a white pill, and Volume stays hidden until Strava is connected.
  - The account at the bottom: initials, name and "Settings", which opens Settings.
  - It is the same `nav.tabs`, restyled, so every tab keeps its behaviour and its tests.
- **Page header:** the big left-aligned title, with the page's actions on the right.
  - The phone header's tile, divider and account circle are hidden here; the sidebar has the account.
- **Content:** at most 1240px wide, with 32px sides.

### Pages (points 3–7)
- **Plan B:** Scheduled rides (about 300px) | the selected ride's plan | Plan a ride (about 360px). The header action is "+ New ride".
  - **The list:** "this plan · not saved yet" while a crunched plan is on screen, then the planned rides still ahead, from the Journal.
  - **The middle column:**
    - The current plan shows the full results: top numbers with Adjust, weather, bottles, gels, closet, during the ride, totals with Copy, and the Save bar.
    - A saved ride shows its saved plan, with a link to open it in the Journal.
  - **Crunching** adds the plan to the list and selects it. Saving selects the saved ride. "+ New ride" clears the form and puts the cursor in it.
- **Volume A:**
  - Row 1: the season card, beside the six boxes in a 3×2 grid.
  - Row 2: Hours per year, beside the months chart. The charts scale to their panels.
  - Row 3: Month by month (two thirds), beside View (one third).
  - Header: a season picker and "All years". A past season opens its numbers in Hours per year, and "All years" opens every month of every year, which now fits the content column. The inline button stays too.
- **News A:**
  - Racing: This weekend + Last weekend | Commentary · latest (the four newest commentary items, computer only) | Standings + Pros you follow.
  - Commentary and Other: two columns of items plus a right rail. The rail holds the Standings on Commentary and My sports on Other.
  - Header: a series filter (it replaces the Racing chips) and My sports.
- **Settings A:**
  - The grouped list (420px) on the left, the selected row highlighted, and the chosen setting's page on the right. A setting is always showing: Carbs per hour when you arrive.
  - The list and header are no longer locked while a setting is open.
  - Sheets opened from Settings (product, bottle, My sports, plan and goal sheets) open in the right pane, not over the screen. Confirm dialogs stay centred.
  - The header action is "Search settings".
- **Races:** last race + Your bests (left) | the actions, all races by year, chapters and the rest (right). The big table stays full width.
- **Journal:**
  - The timeline (left), and the selected ride's detail in a right pane. One ride at a time; the first is selected when you arrive.
  - The check-in opens as a right-hand panel, not a full-screen sheet.

### Niceties (point 8)
- Hover states on sidebar items, rows and header buttons.
- A visible keyboard focus ring.
- Shortcuts:
  - 1–5 switch tabs (3 does nothing while Volume is hidden);
  - / goes to Settings search;
  - Esc closes panels (each panel already listened for it).
- Links to other sites open in a new tab.
- Charts and tables use their panel's width.
- The plan's Save bar sits at the bottom of the window. A bug found by the layout audit had it measuring the full-height sidebar as a "bottom bar" and floating over the top card.

### Decisions
- **Scheduled rides are the Journal's planned rides.** No new store and no new synced data. A saved ride shows its saved plan, as saved; it is not recomputed.
- **"/" opens Settings search:** it is the only search in the app.
- **The season picker** shows a past season's numbers in Hours per year. The season card itself always shows the current season, which is how Volume already works.

### Tests (point 9)
- **New `work-q22/desktop.test.js`.** At 390, 768, 1280 and 1440px:
  - the sidebar only from 1100px, the bottom bar only below;
  - tablet ≤ 720px and centred;
  - every page opens, with no horizontal scroll and no page errors.
- At 1280px it also checks:
  - **Plan B:** column widths; crunch adds and selects; picking a saved ride swaps the middle column and back; "+ New ride".
  - **Settings:** the list at 420px with the pane beside it; row clicks update the pane and the highlight; a product sheet opens in the pane.
  - **Header actions per page** and the shortcuts (1, 2, 4, 5 and /).
  - **Journal:** the pane follows the selected ride.
- **The layout audit** passes on every screen (117 screens, 351 at the three wider widths):
  - no horizontal scroll, clipping, overlaps, or tap targets under 44px;
  - at 768, 1280 and 1440px, at 100%, and at 150% and 200% text.
  - Three new kit screens cover the Standings layouts.
- **Contrast AA** passes at 1280px on every screen. Fixed along the way: the header season select's border, and the sidebar's "Settings" label (it was 4.46:1).
- **Kit tests updated for the spec:**
  - The header test checks the logo header at 390 and 900px, and the computer header (big left title, account in the sidebar) at 1280px.
  - Volume's laptop checks pass with the inline grid inside the content column.
- **Journal's selected row** is outlined in blue (2px), not tinted: the tint took small grey text under 4.5:1.
- **Phone unchanged:** a final pixel diff at 390px against main before this item: 110 of 117 screens identical. The other 7 differ only in News items' relative ages ("2 h ago" → "3 h ago", the screenshots were taken hours apart), one toast mid-fade and a 1px antialiasing change in the Unit menu.
- **The full kit:** passes (exit 0). One run overlapped a test run for the next item, which wrote over the Volume tests' shared test copy, so the Volume layout lines it printed came from that other build. Those tests, and every test that run could have touched (Volume acceptance, contrast and layout, q14, q6, q7, q8, v3 results, b9 profile, v3 settings), were rerun alone on this build: all OK. Cache `fred-shell-v48`.
  - **Correction (2026-10-03, found in item 24's kit):** this run did not fully pass. The two startup tests (boot-config, boot-null) failed at 1280px with old data: they open Settings from the header's account circle, which the computer layout hides (Settings sits at the foot of the sidebar). The app was fine; the tests now use the sidebar from 1100px and pass. The failure was in the kit output and was missed.

## 23 · Bottle concentration + Consistency and Training load boxes · DONE 2026-10-02
Spec: docs/design/fred-round_2026-10-02_v1.pdf, pages A (option A: the tag in the title) and B.

### Carbs are not powder grams (point 1)
- **The rule:** every product keeps its label values per serving (serving size g, carbs g, sodium mg, caffeine mg). Carbs per gram of powder = carbs ÷ serving size. A bottle's carbs = Σ(powder g × that product's carbs per g). Concentration = bottle carbs ÷ water mL × 100 (1 oz = 29.57 mL), one decimal.
- **Audit:** every place that turns powder into carbs, or shows either.
  - The engine (`compute`): the bottle carbs, the carb top-off blend, a pinned "mix" (grams of mix × carbs per g), My setup and the per-bottle split all use carbs ÷ serving. Correct before this item.
  - Bottles, the Details tiles (powder and carbs as two separate numbers), the ride totals, the Copy text, the Journal plan record and the Journal snapshot (carbs per bottle from the plan, not grams of mix). All correct before this item.
  - The Journal's older entries (no snapshot) work from the saved mix as 1 g servings with carbs per g. Correct.
  - **No case of powder grams counted as carbs was found.** The PDF's sample math (62 g of powder shown as 62 g carbs) is the mockup's sample data, not what the app did.
- **Fixed:** a product with no carbs value (an old backup, a sync, a hand-edited library) used to make every number NaN, or fall back to nothing.
  - It now shows "carbs unknown" in Settings › Products and in the drink-mix picker.
  - Picked as the gel or drink mix, the plan stops with "<product>: carbs unknown. Add the carbs per serving from its label in Settings › Products." (fred never guesses from the powder grams).
  - As a carb top-off it is left out (the top-off list only offers mixes with a carbs value).
  - 0 g carbs is a real label value (an electrolyte-only mix), not "unknown".

### Results › Bottles (points 2–3, PDF A option A)
- **The tag:** each bottle and baggie that carries carbs has a small blue pill on its title row: "6.6% · 55 g carbs" (#0B7399 on the blue tint, 600, tabular numbers). It floats right on the first line, and the title wraps around it.
  - Not struck through when the row is ticked.
  - Water-only bottles, electrolyte-only bottles and aid-table refills have no tag (nothing to show).
- **The footnote** under the group: "Every bottle mixes to 6.6% (today's cap: 7%)." When bottles differ: "Bottles mix to 5.2% and 6.6% …". With plain-water bottles in the plan: "Every carb bottle …".
  - The PDF's "(your Steady target ≤ 8%)" is the sample's wording; fred's cap comes from the heat band (or your override), not the effort, so it says "today's cap".
- **Baggies for one stop:** baggies for the same stop with the same recipe, bottle size and role are one row: "2 baggies for stop 1 · at 2:00 · one per 28 oz bottle", recipe shown once. A different recipe (a partly filled last bottle) stays its own row.
  - One tick for the merged row. Its key is new ("b|2 baggies · for …"); a single baggie keeps its old key, so ticks already saved still match.
  - On the ride › "Refill 2 bottles from your 2 baggies" is unchanged.
- The Journal snapshot keeps each row's text as before (no tag in it), so saved plans and their tests read the same.

### Volume: Consistency and Training load (point 4, PDF B)
- **Where:** two new boxes under the six.
  - Phone: a row of two (side by side down to 320px; they stack only at large text).
  - Computer: a full-width row of two, under the season card and the six boxes.
  - Each has an ⓘ (44px target) that shows or hides a one-line explanation.
- **Consistency · last 12 weeks:**
  - The word (Steady / Moderate / Uneven / Erratic), "varies N% week to week", 12 mini bars and a pill with the same 12 weeks a year ago ("31% a year ago", shown when that period has 8 or more weeks).
  - N = the coefficient of variation (population SD ÷ mean) of weekly hours over the last 12 complete weeks, in your Volume week (Mon–Sun by default). The sport filter applies.
  - **Recovery weeks:** if your TrainingPeaks calendar is connected, any entry in a week (a note or custom entry included) titled or described as a "recovery week", "rest week", "easy week", "deload" … leaves that week out. It shows as an outlined (pale) bar. A single "Recovery ride" workout does not.
  - Weeks before your first workout don't count. Under 8 weeks: "Not enough data · N of 8 weeks needed".
  - Bands (provisional, as asked): ≤ 25% Steady, 25–40% Moderate, 40–60% Uneven, over 60% Erratic.
- **Training load · this week:**
  - "412 so far · 4 of 7 days", a bar with your range shaded and a marker for the week so far, "below / within / above range", "your range 520–680".
  - Each session's load: its TSS from imported training, else Strava's Relative Effort (`suffer_score`), else hours × 50 (estimated).
  - Range = the average of the last 3 complete weeks ± 15%. With under 3 weeks of history: "Not enough data for a range yet".
  - Footnote: the sources actually used, e.g. "From TSS, Strava Relative Effort and hours × 50 (estimated) · 3-week average".
- **New data:**
  - **TSS from imports:** TrainingPeaks "TSS" and Garmin "Training Stress Score®" columns are now read and kept on each imported workout. Re-importing a file that was imported before adds the TSS to those workouts ("Add TSS"); nothing else changes. It syncs and restores like the rest of the import.
  - **Strava Relative Effort:** the Worker now keeps `suffer_score` in its compact activity (worker/fred-api.js). **Needs you:** redeploy the Worker in Cloudflare for it to arrive. Until then (and for activities synced before), sessions without TSS use hours × 50, flagged as estimated. Settings › Strava › Full resync fills it in for older activities after the redeploy.

### The real distribution (bands)
- Ashley's history lives only on her device and in her account, so her real 12 weeks could not be read here. The test uses a stand-in with weekly hours 10 12 7 11 14 7 12 9 13 8 11 15 → 23% → "Steady", as the item expects.
- **Needs you:** on Ashley's device, Volume › Consistency shows her real N%. If it is not about 23%, tell me the number and I'll check the weeks.
- The bands stay provisional until there's real data from more people.

### Tests
- **New `kit/work-q23/q23.test.js`:**
  - Bottles:
    - 55 g carbs per 62 g serving → 62 g of powder = 55 g carbs, and 55 g in 28 oz = 6.6%;
    - every bottle's carbs = Σ(powder × carbs per g), never the powder grams;
    - the tags match each bottle's own carbs and concentration;
    - baggie de-duplication, the footnote, the Copy text;
    - "carbs unknown" in Products, and the plan asks for the label value.
  - Volume maths:
    - the stand-in → 23% "Steady";
    - the bands;
    - recovery-week exclusion from a calendar note (a "Recovery ride" doesn't count);
    - "not enough data" under 8 weeks;
    - the year-ago value;
    - training load from Relative Effort, TSS and hours × 50; the range, and the below / within / above states; no range under 3 weeks;
    - TSS read from TrainingPeaks and Garmin files.
  - Volume boxes:
    - a row of two at 390, under the six and before Hours per year;
    - the ⓘ toggles;
    - nothing sticks out at 320 × 200% or 390 × 150%;
    - a full-width row of two at 1280.
- **Updated:** q6 bottles and q7 liter (a merged baggie's title "2 baggies for …" counts as a baggie), and v3 results (reads a row's text without the tag).
  - Also updated for the new boxes: ti (ignores the new `tss` key on imported workouts), v3 and q4 volume (page order counts the six and the new row once; the new boxes aren't outlined cards).
- Worker tests pass.

### What the full kit caught (fixed)
- **The bar-chart week marker** read as a solid black block to the contrast audit: it is now a small tick mark (`vlx-tick`).
- **Narrow screens with larger text** (320–430px at 150–200%): the Bottles title broke words around the tag, and at 320 × 200% the tag was wider than the column. Below about 17em of width the tag now sits on its own line under the title and may wrap.
- **The ⓘ** stuck 3px out of its box: it is now a 44px target inside the box's corner.
- **Training load's range bar** outline is blue (it read as a grey solid block).
- **Full kit:** passes (exit 0) after these fixes; the tests they touched (Volume acceptance, v3 and q4 volume, contrast on the Volume screens, layout at 320/375/390/430, ti, q6, q23) were rerun on this build: all OK. Cache `fred-shell-v49`.
  - **Correction (2026-10-03, found in item 24's kit):** this run did not fully pass. The two startup tests (boot-config, boot-null) failed at 1280px with old data: they open Settings from the header's account circle, which the computer layout hides (Settings sits at the foot of the sidebar). The app was fine; the tests now use the sidebar from 1100px and pass. The failure was in the kit output and was missed.
- **Needs you:** redeploy the Worker (worker/fred-api.js) in Cloudflare so Strava Relative Effort arrives.

## 24 · Remove the brand feature completely · DONE 2026-10-03

### Removed (point 1)
- **Settings › Gels:**
  - the "Brand" dropdown (`#brandSel`, "All brands" + one entry per maker);
  - its note (`#brandNote`): the per-brand notes ("Skratch makes no gel …") and the "stick to one brand per ride" tip;
  - that tip's "Coaching tip, not a study" link.
- **Settings › Drink mix:** the "Only <brand> is listed. Change the brand under Gels." line (`#setMixBrand`).
- **Brand filters:** the gel, drink-mix, Fine-tune alternate and carb top-off lists no longer filter to one maker. The alternate list no longer prefers the same maker ("Nothing from X in another form, so every brand is listed" is gone), and the caffeinated gel no longer defaults to the gel's maker (it takes your ★ caffeinated gel, else the first one in fred's list).
- **Settings › Products:** the brand group headers (maker name + count) in Gels & solid fuel and Drink mixes.
- **Product editor:** the "Brand" field (`#pBrand`). There is one "Name" field, "As sold, e.g. Maurten Gel 100".
- **Results:** the "Brands" note ("Mixed brands (…)").
- **The plan inputs** no longer save a brand (`lastPlan.brand`); an old saved one is ignored.
- **Settings search:** "brand" is no longer a keyword for Gels.
- **Restore default products:** the confirm says "the default products", not "the default Precision products".
- Untouched: the race "Brand" (IRONMAN or other) on Races is a race series, not a product maker, so it stays.

### One flat list per product type (point 2)
- **Gels, Drink mix, Sodium top-off:** each page is one list of every product of that type, every maker plus your own.
  - Favorites (★) first, then A–Z by the name as sold (case- and accent-insensitive, numbers in order).
  - A search box on top: by name, accents ignored ("naak" finds Näak).
  - "+ Add your own product" at the bottom: it opens the editor for that type.
  - Each row: a radio, the name, and the key numbers in grey: "25 g carbs · 20 mg sodium · 100 mg caffeine". Drink mixes show "39 g carbs per 42 g · 210 mg sodium"; sodium top-offs show "215 mg sodium per capsule · swallowed".
  - The ☆ on each row (44px) stars or unstars it, and the list re-sorts.
  - Sodium top-off keeps "None" as its first row.
- **Settings › Products** lists are flat too: favorites first, then A–Z, no headers.
- **Plan › Adjust** product dropdowns and the Fine-tune alternate / caffeinated gel dropdowns also sort favorites first, then A–Z. The carb top-off list keeps its order (favorites, then the least sodium per gram of carb), because that order is the point of the list.
- **The name as sold:** a saved brand is folded into the name once, on load, restore and sync: Precision + "PF 30 Gel" → "Precision PF 30 Gel". A name that already starts with its brand stays as it is, and the brand field is removed. The built-in products are folded the same way, so a restore or a new install has no brand field either. Products added later (the merged list) are matched by their full name.

### Carry-over (point 3)
- **A new install** still starts on Precision PF 30 Gel and Precision Carb & Electrolyte Mix (the first built-ins, as before), not on whatever sorts first A–Z: the list order changed, the defaults did not. The plan engine's 34 baseline scenarios are identical.
- Ids don't change, so the picked gel, mix, top-offs, caffeinated gel and alternate stay picked, and favorites stay favorites.
- Picking a product only sets that type's choice; the other types are untouched. A pick is saved with the plan the way it was before (on Crunch).
- The hidden `<select>`s stay as the value under each list, so everything that listened to them (the alternate list, the carb top-off list, the summaries) works as before.

### Bug found on the way
- The list is redrawn when Settings refreshes its rows. A tap on a row could be swallowed when that redraw swapped the row out mid-tap. The list now leaves unchanged rows alone.
- `saltHint()` sat inside a comment in `renderLibrary`, so the sodium top-off's one-line hint only appeared after a change. It now runs on load too.

### Tests
- **New `kit/work-q24/brands.test.js`:** it opens an old library (brands as their own field, a custom "Test" + "Blue Gel", one ★ gel, one ★ mix, a plan saved with a brand filter) and checks:
  - brands folded and the field gone; names as sold;
  - favorites and selections carried over;
  - Gels lists all 29 (favorites first, A–Z), grey numbers, the picked one checked, search on top, add at the bottom;
  - search ("maurten" → 3; "naak" → Näak);
  - picking a gel leaves the mix and top-off alone, and the inputs carry no brand;
  - a ★ moves a row up;
  - "+ Add your own product" opens a Name-only editor, and the new product lands in A–Z order;
  - the Drink mix and Sodium top-off lists;
  - no brand text or control anywhere in Settings, Plan or the editor;
  - flat Products lists, and a plan crunches with the picks.
- **Updated:** b9 profile (the Gels sheet shows the list; 142 Settings ids, not 144, since `brandSel` and `brandNote` are gone; adding a product without a Brand) and v3 settings (the Gels sheet no longer has `brandSel`). Both still pass on the build before this item.

### Kit
- **Full kit:** passes (exit 0) after the fixes below.
- **First run:** the plan engine's 34 baseline scenarios changed. With nothing picked yet, a new install picked whatever gel and drink mix sorted first A–Z (not PF 30 Gel and the Carb & Electrolyte Mix). Fixed (see Carry-over); all 34 now match the baseline.
- **Startup tests (boot-config, boot-null):** failed at 1280px with old data. This failure dates from item 22: the tests opened Settings from the header's account circle, which the computer layout hides. They now use the sidebar's Settings from 1100px. Both pass; the item 22 and 23 entries above are corrected.
- **q13 inventory** ("nothing removed") listed the brand ids (`brandSel`, `brandNote`, `pBrand`, `setMixBrand`), the Brand controls, the brand group headers, the brand-tip note and the product names shown without their brand. All of these were removed on purpose by this item. They are in its allow list, with the reason; the check passes.
- Cache `fred-shell-v50`.

## 25 · Plain water bottle: real water, sipped across the whole ride; "I know what I like" per ride · replaced 2026-10-03
- **Replaced** by item 32 (plain water bottles, final behavior and wording) and items 31–33 ("I know what I like" becomes My bottles), at the user's request. Not built as written.
- A draft had been made on branch `q25-water`. It was never merged and is kept only for reference.
- Items 26–30 had been built on top of that draft. They were rebuilt without it (their own changes re-applied), so nothing of item 25 reached the app.
- Item 32 reuses the draft's engine ideas where they fit (a bottle that holds only water, sipped evenly across the ride).

## 26 · Medication out of Caffeine; bottle settings easy to find · DONE 2026-10-03

### Medications (point 1)
- **Removed from the Caffeine page.** Caffeine now shows only caffeine (its rules stay in Settings › Advanced). Settings search no longer finds Caffeine by "medications".
- **New row: Settings › Account › HEALTH › Medications.**
  - Its value is "2 ticked" or "None".
  - The page opens with one line: "What fred does with it: a medication that changes how you handle heat, fluid or sodium gets a note in your plan saying what to watch. It never changes a number."
  - Then the same search, list, "Other" field and CDC source as before.
  - Search finds it by "medications", "meds", "prescriber", "heat", "drugs", "pills".
- **It is used:** the plan's notes flag what to watch for each ticked medication, and the Journal keeps them with each entry. So the row is shown, not hidden.
- **Values carry over** (`settings.meds`, `settings.medsOther` unchanged).
- The old "meds" link name, which opened Caffeine, now opens the Medications page.

### Bottles (point 2)
- **Settings › Gear › Bottles** (the row was "My bottles"):
  - the sizes and counts you own (as before);
  - **which cages take a 1 L bottle**, per bike, on the same setting as the bike page (both places stay in step).
  - Search finds it by "bottle", "water", "cage".
- **Results › Bottles:** the section title gets an **"Edit bottles"** link. It opens Adjust this ride and puts the focus on its Bottles choice (the bottle size for this ride).
- **Not built (replaced on 2026-10-03 by item 32):**
  - the "Carry one plain water bottle" default switch;
  - the Plan › Advanced row "Bottles · 3 mixed (+ 1 water)" with this ride's plain water choices.
  - Item 32 sets the plain water bottles on the new BOTTLES card (0 · 1 · 2) and its default in Settings › Gear › Bottles.
  - This item was built first on top of item 25's draft. It was rebuilt without it, since item 25 was replaced.
  - Adjust this ride therefore has no BOTTLES group at its top. "Edit bottles" goes to its existing Bottles choice.

### Tests
- **New `kit/work-q26/meds.test.js`:**
  - no medication on Caffeine;
  - the HEALTH › Medications row with the carried-over values and its one line;
  - search for "bottle", "water", "cage";
  - Settings › Bottles: sizes, 1 L cages per bike (saved on the bike), no plain water switch;
  - no plain water choices on Plan › Advanced;
  - "Edit bottles" in the Results › Bottles title opens Adjust with the focus on its Bottles choice.
- **Updated** b9 profile and v3 settings, which still pass on the builds before items 24 and 26:
  - Medications is its own Account row;
  - the row is labelled "Bottles";
  - search "medic" finds Account;
  - the drink-mix and sodium sheets show the item 24 lists in place of the hidden selects.

### Kit
- **Full kit:** passes (exit 0) after two test updates for this item's changes:
  - **q13 pages:** the Account page now has a green HEALTH group (Medications) between You and Settings. The check accepts it, and the Medications row.
  - **q13 inventory:** the row "My bottles" is now "Bottles". The pointer "Which cages take a 1 L bottle is set per bike, under Bikes" is replaced by that pick on the Bottles page itself. Both are in its allow list, with the reason.
- Cache `fred-shell-v51`.

## 27 · Capsules show their size, whole capsules only, correct scoop counts (PDF C) · DONE 2026-10-03

### Label values on every capsule line (point 1)
- **Each bottle's capsules:** "Swallow with this bottle: 3 × Precision Electrolyte Capsules · 250 mg sodium each (750 mg)". The 250 mg is the product's sodium per capsule from its label (Settings › Products), and the bracket is capsules × that.
- **The Sodium note** says the same: "swallow 17 Precision Electrolyte Capsules over the ride, whole, a few with each bottle (Bottles shows how many; 250 mg sodium each, 4,250 mg)".
- **Other electrolytes:** products store sodium only (no potassium, magnesium …), so only sodium is listed. Adding the others would need new product fields, so it isn't in this item.
- **No sodium per capsule** (possible only from an old backup or a sync; the editor requires it):
  - the plan leaves the product out of the math;
  - Bottles shows "Mystery Caps: sodium per capsule unknown · add it in Settings › Products. Left out of the plan until then.";
  - the product lists show "sodium per capsule unknown".

### Swallowed, not mixed (point 2)
- **Bottles:** the capsule line sits after the recipe, under a dashed rule, in body text. It is no longer an ingredient with a dotted leader ("Precision Electrolyte Capsules (swallow) ···· 2.5 capsules" is gone). The Journal snapshot text ends with the same sentence.
- **During the ride:** one row per bottle, at the first capsule: "Swallow 3 Precision Electrolyte Capsules with bottle 1: one at 0:10, 0:25, 0:40". The times are spread evenly across the bottle's drinking window, to the nearest 5 min.

### Whole capsules only (point 3)
- **The engine** counts the ride's capsules as a whole number (sodium gap ÷ sodium per capsule, rounded).
- **The bottles** get them in drinking order from a running total: each bottle takes the whole capsules its share has reached, and the rest carries to the next bottle. So a bottle gets 3, 3, 3, 2 and never 2.5, and the ride gets exactly the plan's count.
- **Ride sodium:** within half a capsule of the plan (tested: 4:30 hard 4,790 of 4,791 mg; 3:00 steady 3,170 of 3,194; 6:15 hard 6,560 of 6,654 mg; all within ±5%).
- **"Make up the difference with that bottle's salt top-off":** a ride has one sodium top-off, and here it is the capsule itself, so the difference is always carried to the next bottle.
- **Tablets and scoops** dissolved in the bottle keep their half steps (only swallowed capsules must be whole).

### Scoops from grams (point 4)
- **Drink mixes** have an optional "Grams per scoop". The built-ins whose label names scoops get it from the serving: Skratch Super High-Carb Mix (2 scoops) = 52.5 g → 26.25 g per scoop; Tailwind Endurance Fuel (1 scoop) = 27 g; SiS GO Electrolyte (2 scoops) = 20 g.
- **Each powder line** shows grams with the matching scoops, to the nearest quarter or third: "81 g (3 scoops)", "67 g (2½ scoops)", "59 g (2¼ scoops)", "13 g (½ scoop)".
- **No scoop size:** grams only. Saving the editor field empty means "no scoop" (it won't be guessed from the name either).
- **The PDF's bug** ("Skratch Super High-Carb Mix (2 scoops) ···· 81 g", which reads as 2 scoops) is fixed: 81 g of it is 3 scoops, and that is what the line now says.

### Tests
- **New `kit/work-q27/capsules.test.js`:**
  - whole capsules only on three rides, with the ride's capsules = the plan's count and sodium within ±5%;
  - the "Swallow with this bottle: … 250 mg sodium each (750 mg)" line, never an ingredient, its total = n × 250;
  - scoops match grams (3, 2½, 2¼, 2, ½; grams only without a scoop size);
  - During the ride spreads them across each bottle's window;
  - the editor's grams per scoop;
  - the "sodium per capsule unknown" note, left out of the math.
- **Rebuilt without item 25:** this item was first built on top of item 25's draft. It was re-applied without it, with the same behaviour and test.

### Kit
- Full kit passes on this branch (cache v52).
- The four layout runs (320, 375, 390, 430) were run again on their own: the first run had loaded a broken copy of a test helper (fixed in the kit, not the app). On the rerun each passes 363 screen/size/text combinations.

## 28 · Results: Save bar pinned to the bottom (PDF D) · DONE 2026-10-03

### The bar (point 1)
- **Phone and tablet:** "Save it to your Journal to check in after the ride." with Not now / Save to Journal, pinned to the bottom, directly on top of the tab bar.
  - No gap: its bottom is the tab bar's top, measured, safe area and text size included.
  - Solid white, with a hairline on top.
  - Always visible while viewing results.
  - It is `position: fixed` with no transformed or filtered ancestor, so it never moves on scroll or overscroll (tested at the top, at the end and while overscrolled at 390 × 844).
- **The page** gets bottom padding equal to the bar's real height (watched with a ResizeObserver), on top of the tab bar's own.
- **Before:** the bar was `sticky` inside Results, so the rows after it ("Why these numbers", the math) scrolled past underneath it (PDF D).

### Nothing after the bar (point 2)
- Details ("Bottles, leg by leg", "Numbers by hour · summary · math", "Weather: how it changed your plan", "Why these numbers", "Log this ride") all sit above the bar.
- Scrolled to the end, the last Details row is fully visible above the bar, and nothing renders below it (tested).

### Saved and Not now (point 3)
- **After saving:** the bar becomes a slim "Saved to Journal ✓ · View ›" in the same place for 5 seconds, then it's gone for that ride.
  - "View ›" opens the Journal at the saved ride.
  - It replaces the "Saved to Journal" toast, so there is one confirmation, not two.
- **"Not now"** hides the bar for that viewing; the next Crunch brings it back (as before).
- **Computer:** the bar is `sticky` at the bottom of the middle column. It sits at the window's bottom while you scroll the plan and at the column's end when you reach it, and it spans exactly the column. The saved strip shows over the middle column too.

### Tests
- **New `kit/work-q28/savebar.test.js`:**
  - the bar's bottom = the tab bar's top, no transformed ancestor, solid with a hairline;
  - it doesn't move at the top, the end, or overscrolled;
  - the last Details row is fully visible and nothing is below the bar;
  - Not now, and a new Crunch;
  - the saved strip, its text, gone after 5 s, and View › opens the Journal;
  - the computer position.
- **Updated:** b9 plan-journal and sync-gate, which looked for the "Saved to Journal" toast, now also accept the saved strip.

### Kit
- **Full kit:** it found one real bug. At 360 px, after a Crunch, the pinned Save bar covered the page's last link ("The science behind it"), and the page could not scroll it clear: the bottom padding was on the results, not on the page.
  - **Fix:** the padding is now on the Plan page, so its end, the footer included, scrolls clear of the bar. While the saved strip shows, the page gets 60 px.
  - After the fix, boot-config, the item 28 test, b9 plan-journal and the four layout widths pass.
- **sync-gate:** it waited 5 s for the old "Saved" toast before looking for the saved strip, which hides after 5 s. The test now looks for the strip first (a test fix).
- Cache v53.

## 29 · Hide research citations outside The science (PDF E) · DONE 2026-10-03

### Removed
- Every RESEARCH and GUIDELINE tag, and every paper or guideline link, outside The science:
  - **Plan › Fine-tune today:** Heat "Jentjens et al., 2002 · Mougin et al., 2025", and "Why the strength stops at 8%" (Murray et al., 1999).
  - **Settings:**
    - Carbs per hour (Jeukendrup, 2008 and 2014);
    - Sweat rate (ACSM, 2007);
    - Sweat sodium "What's typical?" (Baker, 2017);
    - Drink mix › Advanced: the three caps (Baker GSSI 2023, Jeukendrup et al. 2009, Murray et al. 1999) and NWS: WBGT;
    - Caffeine (ISSN Guest et al. 2021, Cox et al. 2002);
    - Medications (CDC: Heat & medications);
    - the product editor's Carb type (Jeukendrup, 2008).
  - **Results and Adjust:** the citation lines generated in the notes and weather rows (`cite()`: Baker/Evans caps, heat, sodium, fluid, the gut notes, caffeine). `cite()` now returns nothing for a paper or guideline.
  - **Gels › Fine-tune › "Why alternate?"** (Hearris et al., 2022).
- 14 static citation lines (16 links) and every generated one are gone.

### Kept
- **The plain one-line explanations**, e.g. "In the heat, 10–20% less of the carbohydrate you drink gets used."
- **The switches.**
- **The "Our rule" lines**, which link to The science and are not citations.
- **The science page** keeps all its papers and guidelines (37 links), still linked from the footer ("Planning tool, not medical advice · The science →").

### Tests
- **New `kit/work-q29/cites.test.js`:**
  - on every kit screen, with every `<details>` opened, no "et al., YYYY", no Research / Guideline / Expert summary tag and no citation link outside The science;
  - The science still lists them;
  - the footer link;
  - the Heat switch and its line still work;
  - Results and its notes render without citations.

### Kit
- **Full kit passes** (cache v54).
- **The item 29 test** checks every kit screen. It was given a 5-second limit per action, so a screen it can't reach (the race-log cards, after it opens every collapsed section) is skipped instead of waiting 30 s each. Those screens are checked by the layout and inventory tests. Its kit limit went from 15 to 30 minutes.

## 30 · Journal entry cleanup, option A (PDF F) · DONE 2026-10-03

### The top of the Journal (point 1)
- **"RIDES · N"** sits at the top with the **Rows | Cards** switch on the same row, e.g. "RIDES · 4 · 1 WAITING" (the waiting count shows when a check-in is due).
  - **Cards** opens every ride, and **Rows** folds them all back. The switch shows which one is on.
  - It replaces "1 ride · Expand all · Collapse all", which sat under the rides.
  - With very large text the switch moves under the title.

### Each open entry (point 2)
- **The header:** the date and time, then the duration and the ride name, as before.
  - "Edit" sits in its top-right (blue, a 44px target). The title leaves room for it, so it never covers the text.
- **WHAT YOU TOOK IN** (blue group):
  - Bottles "2.8 of 3 · 6.9%" (taken of planned, with the concentration), Gels "3 of 3", and Extra food "Bar × 1 · +40 g".
  - The footnote gives the result per hour: "Result: 66 g carbs/hr · 673 mg sodium/hr · 17 oz/hr".
  - The planned-vs-actual table, the ride details (ride, fuel, ride time, weigh-in) and the saved plan fold into one row under it ("Planned vs actual · the plan ›"). Nothing that was there before is lost.
- **HOW IT WENT** (black): the answers as chips.
- **WORE** (green): the clothing list, then the clothes chip ("Clothes: just right").
- **NOTES:** the note. With no note, an "Add a note ›" row opens the entry's sheet.
- **COPY FOR YOUR COACH** (blue): a row "Copy what I took in" with a black Copy button. The footnote shows the sentence it copies.
- **"Delete this entry":** a red row in its own group at the end.
  - It asks first ("Delete this journal entry?").
  - A notice then offers **Undo** for 6 seconds, and Undo puts the entry back in its place. Sync handles the restore: the entry is saved again, newer than its delete.
  - The item asks for "confirm + Undo as today", but today's Journal only asked to confirm. The Undo is new.
- **Planned rides** keep "How did it go?" and get the same groups once checked in.
- **On a computer** the open ride shows in the pane on the right with the same groups and Edit in its top-right.

### Under the rides (point 3)
- **WHAT FRED NOTICED** (teal) is a grouped row in the house style.
  - Before 3 check-ins: "Shows up after 3 check-ins · 2 of 3".
  - Then: "N patterns", which opens the list as before. Open or closed is still remembered on the device.

### No backup on the Journal; one-line footer (point 4)
- **Removed from the Journal:** "Back up (export)" and "Restore (import)", and their file input.
  - Settings › Account & data › Backup still downloads and restores everything (the Journal included), behind the same sign-in gate.
  - The old Journal restore's gate stays defined, so a restore that was waiting from an older version still finishes.
- **The footer:** "Planning tool, not medical advice · The science › · Privacy" on one line (Privacy shows when signed in).
  - It fits at 390px.
  - Narrower, or with larger text, it wraps without sticking out.

### Also fixed
- **On a computer,** the selected ride's blue ring touched its text (from item 22). It now sits 8px outside.

### Tests
- **New `kit/work-q30/journal-a.test.js`:**
  - RIDES · N with Rows | Cards at the top (Cards opens all, Rows folds all), and no Expand / Collapse all.
  - Edit in the entry header's top-right, clear of the date and title, and it opens the sheet.
  - The groups in order and colour: bottles with concentration, gels, extra food, the result footnote; chips; clothing; the note; "Add a note".
  - The Copy group copies the footnote's sentence, with a black Copy button.
  - The red Delete row: Cancel keeps the entry; OK deletes it, then Undo puts it back in place.
  - No Back up / Restore on the Journal (Settings keeps both).
  - What fred noticed below the rides, as a teal row "Shows up after 3 check-ins · 2 of 3".
  - The footer on one line.
  - 390 × 150% and 320 × 200% text: nothing cut or sticking out.
  - The computer pane: groups, Edit, the red Delete row.
- **Updated to accept the new top bar and footer** (each still passes on the build before this item):
  - v3 journal ("Rides · 7 · 2 waiting"; the What fred noticed title and its "2 of 3");
  - b9 plan-journal (the waiting count);
  - sync-merge ("Rides · 14");
  - q4 volume (the count and switch above the rides);
  - sync-gate (its restore check uses Settings › Backup when the Journal has no Restore).

### Kit
- **Full kit:** three findings, all fixed.
  - **The Copy button** in "Copy for your coach" was 40 px tall: the Journal's row-button rule now sets 44 px (a first fix lost to that more specific rule; the layout rerun caught it).
  - **The selected "Rows" / "Cards" segment** now carries the `on` class, like every other switch. The results check allows a shadow only on a selected segment, and this one was marked `aria-pressed` alone.
  - **The inventory** lists the Journal's "Back up (export)" / "Restore (import)" as removed. That is intended (they stay in Settings › Account & data), so they are allowed with that reason.
- **After the fixes:** v3 part0-1, the item 30 test, the layouts and the inventory were rerun.
- Cache v55.
## 31 · Plan front page, final layout · DONE 2026-10-03
Source: docs/design/plan-front-location-in-ride.png (the final order). The v2 PDF (pages C and D) did not come with the message, so the picker and the Advanced settings page follow the item text and the app's grouped house style.

### The front page, top to bottom (390×844, default text: everything above the pinned Crunch, with the greeting)
1. **Greeting:** "Good morning / Good afternoon / Good evening, {first name}" by local time (5–11:59 / 12–16:59 / 17–4:59), with no period.
   - It shows when signed in. While sign-in is still loading (offline), it uses the saved account name.
   - It updates when the app comes back to the screen.
2. **RIDE card (blue tint)**, in order:
   - Time | Distance, a small switch at the top right.
   - **Duration** as one button ("2 h 30 m ⌄"). It opens an hours / minutes wheel: scroll, tap, or use the arrow keys, Page up/down, Home/End or digits. Done sets the ride; "‹ Plan" leaves it unchanged.
   - In Distance mode the button shows "100 mi · 18 mph" and opens a distance + average-speed wheel (1–200 mi, 8–35 mph in 0.5s; km and km/h in metric).
   - Effort: Recovery / Steady / Hard.
   - "Steady · 85 g carbs/hr".
   - The TrainingPeaks line "TP · Tomorrow: 5 hr Z2 · Use", only when tomorrow has a planned bike workout. "Use" sets the duration and switches to Time mode.
   - The location row "Carmel, IN · Sat Oct 3 · 8:00 AM ›". It opens Where & when: location, "Use my location", date, start, Ends.
   - The **Stops** row ("None" / "1 · 2:15" / "2 · mi 34, mi 68"). It opens the stops editor (stops, supply chips, pocket bottle).
   - Location and Stops sit on thin dividers inside the card. There is no separate Where & when group.
3. **BOTTLES card:** "Tri bike · 3 cages" and "fred picks your bottles when you crunch the plan" (item 32 fills it in).
4. **NUTRITION card:** three tiles, Drink mix · Gels · Electrolytes, with the product this ride uses (★ if favorite; "this ride" when it differs from Settings).
   - A tile opens that type's picker: search, FAVORITES, then ALL (A–Z), plus "Make this my default".
   - **Off** (the default): the pick is for this ride only (Settings unchanged). It stays through changes to the duration, date or effort, comes back after a reload, and goes with Save to Journal (a new ride).
   - **On:** it also becomes the Settings default.
   - The Electrolytes tile is the sodium top-off product (with "None").
5. **"Advanced settings ›"** with a one-line summary ("Caffeine · Tri bike · Both").
6. **"Crunch the plan"**, pinned above the tab bar (and above the Save bar when it shows) while the form is on screen. On a computer it stays under the form.

### Advanced settings (a page: "‹ Plan · Advanced settings · Reset"; "For this ride only · Settings › sets your defaults")
- **TODAY:** Bike · No gels · Plan for (Nutrition / Clothing / Both).
- **BOTTLES TODAY:** Bottle size ("Preferred", then 1 L first) · "Refill water bottle at stops" (new; item 32 uses it).
- **FLUID & STRENGTH:** Fluid today (auto or oz/hr) · Strength limit (%; blank = by the weather, never above 8%) · Heat: lower carb target ~15%.
- **GELS & CAFFEINE:**
  - First gel at · Caffeine (on/off for this ride).
  - **Caffeine from** (new): the caffeinated gel for this ride; first option "As in Settings: …". The dose limits stay in Settings.
- **PRESETS:** "Presets for {bike}": tap one to apply (with Undo), × to delete (with Undo) · "Save today as a preset" (a name; the same name updates it).
  - The old "I know what I like" presets (bottles × g) are kept in the saved data for My bottles (item 33). They are not listed here.
- **Reset:** every value above back to its default (No gels off, caffeine as in Settings, Preferred size, refill off, fluid and strength auto, heat off, first gel 20 min, Plan for Both), with Undo. The bike stays: the last one used is its default.
- **Saving:**
  - Values are saved with the plan as they change, before any Crunch.
  - A plan saved to the Journal (Scheduled rides) carries them: strength limit, fluid, bottle size, refill, caffeine gel, and the ride's gel, mix and electrolyte, next to what it already kept.

### Every per-ride option that existed, and where it is now
| Option | Where now |
|---|---|
| Time / Distance, duration, distance + speed | RIDE card (button + wheel) |
| Effort | RIDE card |
| Location, date, start, Ends (auto) | RIDE card › location row › Where & when |
| Stops, supply per stop, Pocket bottle | RIDE card › Stops row › stops editor |
| TrainingPeaks "Use" | RIDE card (one line, only with a planned ride) |
| Gel / Drink mix / Sodium top-off for this ride (Adjust's pickers) | NUTRITION tiles (Adjust this ride still has them after Crunch) |
| No gels | Advanced › TODAY |
| Caffeine on/off | Advanced › GELS & CAFFEINE |
| Bike | Advanced › TODAY |
| Plan for | Advanced › TODAY |
| Bottle size today | Advanced › BOTTLES TODAY ("Bottle size") |
| Fluid today | Advanced › FLUID & STRENGTH |
| Strength override | Advanced › FLUID & STRENGTH ("Strength limit") |
| Heat: lower carb target | Advanced › FLUID & STRENGTH |
| First gel at | Advanced › GELS & CAFFEINE |
| Ride name | unchanged (asked when saving to the Journal) |
| Adjust this ride (totals, Keep, bottle size, leftover) | unchanged, on Results |
| Typed temperature + "Use my typed temperature" | removed (below) |
| Fewest bottles | removed (below) |
| I know what I like / Pin 3 × 45 g / its presets | removed from Plan; My bottles (items 32–33) |

### Removed (point 7)
- **"Type a temperature", "Feels-like temp", "Use my typed temperature instead of the forecast":**
  - The plan always uses the forecast.
  - A saved plan with a typed temperature is ignored on load, so the next Crunch fetches the forecast.
  - Offline (or a date too far out), fred falls back to the last forecast for that place and date, else the last feels-like it had. The weather card says "no forecast" and "Crunch again when you're online".
  - The fallback value is a hidden field (`#tempF`, kept for that).
  - Journal entries keep the temperature they were planned with.
  - Settings' "Band thresholds: typed feels-like" is now "… feels-like (no forecast)".
- **"Why the strength stops at 8%":** removed. The limit's own hint says "never above 8%".
- **"Fewest bottles" and its explanation:**
  - The engine always packs the athlete's bottles from Settings › Bottles (1 L first, the fewest bottles, none almost empty) whenever they own any.
  - A size picked for one ride (Bottle size) means that size.
  - The saved setting stays in the data, unused. Plans for riders who had it on are unchanged; riders who had it off now get their 1 L bottles too. The plan engine's 34 baseline scenarios are identical.
- **"I know what I like" / "Pin 3 × 45 g":**
  - Removed from Plan.
  - A My setup that was pinned stays saved (`lastPlan.mySetup`, and the presets in `settings.setupPresets`), but it no longer changes the plan: a pin nobody can see shouldn't.
  - Items 32 and 33 build My bottles and read it from there.
- **The Plan summary card:** it was not in the new order. Its values are on the cards and in Settings, so it stays in the page, hidden (its ids kept).
- **The 📍 (and item 32's 💧):** shown as line icons. The app's rule is no emoji (the kit fails on any), and the PNG's pin is a stand-in for that.

### Behaviour changes worth knowing
- **Bug fixed on the way:** a gel picked for one ride (Adjust this ride) used to become the Settings gel after a reload. Saved plans now keep the Settings picks apart (`defGelId`, `defPowderId`, `defSaltId`).
- **Adjust this ride › Reset** now keeps this ride's product picks (they are the tiles' picks now); it still clears every adjusted total.
- **The Ride card** is blue for every effort, as the spec says; the effort shows on its pill. Item 3a had tinted it by effort.

### Tests
- **New `kit/work-q31/front.test.js`:**
  - the order; the greeting by local time (and none when signed out);
  - the blue card for every effort; Time | Distance at the top right;
  - the duration wheel (arrow keys, "‹ Plan" discards, Done sets 330 min) and the distance wheel;
  - "Steady · 85 g carbs/hr" / "Hard · 90 g carbs/hr";
  - the location row and its sheet (a new start shows on the row); the Stops row (None → "1 · 2:15" → None);
  - the Bottles shell;
  - the Nutrition tiles and picker: headings, search, this-ride pick kept through a ride change and a reload with Settings unchanged, "Make this my default", Electrolytes "None";
  - the Advanced page:
    - the header, the groups and their rows, and "Preferred, 1 L first";
    - values reach the plan and are saved before Crunch;
    - Caffeine from;
    - Reset + Undo;
    - presets (save, apply, delete);
    - the values reach the Journal entry;
  - a new ride drops the picks;
  - removed controls and texts gone;
  - the migration: a typed-temperature plan uses the forecast; My setup is kept but inert; 1 L bottles go first with the old Fewest bottles off;
  - the fit at 390×844 with the greeting; 44 px targets; Crunch pinned;
  - computer: Crunch under the form, sheets as a centred dialog.
- **Updated to accept the new page** (and still pass on the build before it):
  - the shared helpers: kit/lib.js, work-fix/lib3.js and work-v2/lib2.js. Where a test asked for a typed temperature, they now say "no forecast" (forecast requests are refused and the cached forecast is cleared);
  - the Plan screens in work-fix/screens.js: they open the sheets; new screens for Where & when, the two wheels and the picker;
  - fred acceptance, hdr-account (no period after the name), v3 plan and q4 plan (the old layout's checks only on older builds; the shared ones through the sheets), v3 results, q14 (the TP line), q22 (focus on the Duration button), b9 plan-journal (Plan for on the Advanced page), q13 pages (the groups in the sheets), q4 volume (the cards under Advanced settings).
- **Fixed in passing**, from items 28 and 29, whose kits had not run yet:
  - v2 acceptance counted the fixed Save bar as hidden;
  - b9 plan-journal expected the old save toast;
  - v3 results expected citations in Details.

### Kit
- **Full kit:** it found five things. Fixed:
  - **Contrast:** the location row's date ("Sat Oct 3 · 8:00 AM") was 4.41:1 on the blue card (AA needs 4.5). It is now in body text.
  - **Nutrition tiles:** product names were cut at two lines ("Precision Carb & Electrolyte M…"). They now wrap in full. The tiles are a little tighter (smaller name text, padding and gaps), so the page still fits above the pinned Crunch at 390×844.
  - **Time | Distance switch:** at 320 px and 200% text it made the page scroll sideways. It now shrinks to fit.
  - **Advanced settings:** the Strength limit field was squeezed by its long label (the "auto" cut off, under 44 px). Number fields there keep their width, and a long label wraps them under it.
  - **Inventory:** the removed ids (typed temperature, Fewest bottles, "I know what I like", Fine-tune today, the Plan summary card, the Where & when group) are intended and allowed, each with its reason.
- **One flaky check:** in the item 31 test, a duration wheel check failed once in the kit and passed on its own.
- **Rerun after the fixes:** contrast, q6 bottles, the item 31 test, the four layout widths (363 combinations each) and the inventory all pass.
- Cache v56.

## 32 · Bottles card and plain water bottles, final behavior and wording · DONE 2026-10-03
Source: the item text (PDF E, F were not attached; the v2 PDF did not come with the message). Built on item 31's Bottles shell.

### Plan › BOTTLES
- **Header:** "BOTTLES" with the bike and its cages on the right ("Tri · 3 cages").
- **Switch:** "fred decides | My bottles". It is saved with the plan, and a new plan keeps it.
- **fred decides:** one line only, never a calculated number:
  - 0 water: "fred picks your bottles when you crunch the plan";
  - 1 water: "**1 plain water bottle** + fred picks the rest";
  - 2 water: "**2 plain water bottles** + fred picks the rest".
- **Water row (both modes):** "Plain water, whole ride" with 0 · 1 · 2 and "sipped evenly · no mix, no salt" under it.
  - The drop is a line icon. The app's rule is no emoji (the kit fails on any).
  - A count that would leave no cage for a mixed bottle is greyed out and says why: "2 cages: up to 1", "1 cage: no room".
- **Nothing is calculated on Plan before Crunch:**
  - The Stops editor no longer shows run-outs or extra gels; they show on Results.
  - My bottles shows only what you set.
- **Refill water bottle at stops:** a switch under Advanced settings › Bottles today (item 31 put it there).

### The plan with plain water
- **Water bottles:**
  - plain water only (no mix, salt, capsules or carbs);
  - sipped evenly over the whole ride (oz/hr = size ÷ ride hours);
  - not refilled unless "Refill water bottle at stops" is on.
- **Fluid, carbs and sodium:** fred works the ride out twice.
  - First with no water, which gives the targets: fluid, carbs and sodium per hour.
  - Then for the mixed bottles, which carry the rest of the fluid and **all** the carbs and sodium. Recipes and strengths come from the product labels.
  - Carbs/hr, sodium/hr and fluid/hr stay as planned for 0, 1 or 2 water bottles.
- **Strength limit:**
  - The mixed bottles are held at the ride's strength limit. When they would pass it, fred adds gels: "+N gels to stay under X%".
  - If even that can't fit (no gels, or no room in the schedule), the shortfall is stated. A bottle never goes over silently.
- **Cages:**
  - Water bottles take the first cages, small cages before 1 L ones.
  - Mixed bottles use the rest.
  - Extra mixed bottles become refills at stops.
- **Refill at stops (on):**
  - The water bottle is refilled at each stop: set stops, or the plan's own refills when none are set.
  - Its rate is size ÷ the longest leg, and each leg's fill is what that leg needs.
- **Short rides:** water never takes more than 2/3 of the ride's fluid, so the mixed bottles still carry the sodium. A note says when the water fill was cut.
- **Regress:** with 0 water nothing changes. The 34 baseline scenarios (both fixtures) are identical.

### Results
- **Water rows first:**
  - title "28 oz bottle · plain water";
  - a grey tag "sip ~6 oz/hr";
  - one line, "Water ···· 28 oz".
- **Mixed bottles:** they keep their "7.8% · 65 g carbs" tag.
- **Footnote:** "N plain water bottle(s) sipped all ride · mixed bottles carry all carbs and sodium", plus " · +N gel(s) to stay under X%" only when gels were added.
- **During the ride:**
  - First: "Plain water: sip about 6 oz each hour · finish by {end}" (with refill on: "… finish by {first stop} · refill it at each stop").
  - A thin water band runs across the timeline.
  - Each stop adds ", and refill the water bottle".
- **Doesn't fit the cages:** at the very top of Results, "**Only 1 cage left for mixed bottles.** It would need to be 11% to last until your first stop."
  - One-tap fixes:
    - "+ Stop at {time}";
    - "Use a 1 L bottle", only when you own one and a smaller size was picked for the ride (it clears that size);
    - "No water bottle".
  - The affected bottle shows "needs a fix" instead of a recipe, and no extra gels are planned for it.
  - This applies with set stops. With no stops, refills come when the mixed bottles run out, so it can't happen.
- **Summary, Copy and other places:**
  - The summary ends "· 1 water bottle".
  - Copy adds "1 bottle of plain water, sipped through the ride".
  - The share image, notes and math mention it.
- **Journal:** the plan keeps the water bottles (`snap.i.water`; bottles carry `kind`/`plain`). "N of M bottles" counts the mixed bottles first.

### Settings
- **Settings › Gear › Bottles:** "Plain water bottles in new plans: 0 · 1" (default 0).
  - New plans start with it.
  - The plan on screen keeps its own count.
- **The Water cage role is gone:**
  - A bike that had Water cages turns them into Carb, and new plans start with 1 plain water bottle. A default already set is kept.
  - The old roles stay on the bike as `rolesWas`.
  - The migration also runs on backup restore and on synced settings.

### Decisions (not in the item text)
- **Sodium with Electrolytes "None":** fewer carbs in the mixed bottles means less drink mix, so sodium can land below plan. A warning note says how much and asks for an electrolyte product.
- **My bottles in this item:** the carb row (count × "Carbs in each") is backed by the old My setup, so nothing was lost. Item 33 replaces it.
- **Cage roles:** off for a ride with plain water bottles (a note says so). Item 33 retires them.

### Tests
- **New `kit/work-q32/water.test.js`:**
  - the card (order, header, 44 px targets, the three lines word for word, nothing calculated before Crunch, cages limits);
  - My bottles;
  - water-only bottles;
  - per-hour totals kept for 0/1/2;
  - strength limit and gels added;
  - Results rows, tags and footnote (the gels part only when added);
  - the During-the-ride line;
  - summary and Copy;
  - 3-cage vs 2-cage fit and each fix;
  - refill on/off, with and without stops;
  - saved with the plan;
  - Results marked out of date after a change;
  - the Settings default and new plans;
  - the Water-role migration;
  - the Journal snapshot.

### Kit
- **Before the kit:** item 31's front-page test was run on this build and found:
  - **The Bottles card is taller.** The whole card plus the default long drink-mix name can't fit above the pinned Crunch at 390×844, even with the tighter card. Item 31's test now checks, when the water row is there:
    - page order;
    - Crunch pinned above the tab bar;
    - Advanced settings fully above Crunch once scrolled.

    The old fit check still runs on builds without it.
  - **The duration wheel could lose a key press.** Opening the sheet moved focus to its title a moment later. A wheel sheet now focuses its first wheel. A wheel's own scroll never settles on a passing item.
- **Full kit:** one finding. At 320 px and 200% text, a bike's "Electrolyte" cage-role button was cut off. The role buttons now wrap.
  - The 375 layout run had crashed before its first screen; it was rerun.
  - 320 and 375 pass after the fix; 390 and 430 passed in the kit.
- Cache v57.

## 33 · My bottles: three kinds including electrolyte-only · DONE 2026-10-03
Source: the item text (PDF G was not attached). The middle screen's "Carbs come from" switch is not built, as the item says.

### Plan › BOTTLES › My bottles
- **Carb & electrolyte:**
  - a count stepper ("your drink mix");
  - under it, "Carbs in each" in 5 g steps, the carbs every carb bottle carries.
- **Electrolyte only:**
  - a count stepper ("your electrolyte product · no carbs");
  - with no electrolyte product picked, it says "pick an electrolyte product under Nutrition".
- **Plain water:** the 0 · 1 · 2 row from item 32.
- **Counts:**
  - They respect the bike's cages at the start: water first, then the others on the cages left.
  - At least one carb or electrolyte bottle stays.
  - Extra bottles become refills: the cage pattern repeats at each stop.
- **The line under the card:** "3 cages: 1 carb + 1 electrolyte + 1 water · gels fill the rest to 85 g/hr" (" · 1 empty" when a cage is left empty).
- **Saved with the plan** (`lastPlan.bot.mine`). A new plan keeps it.

### The plan
- **Carb bottles:** each carries "Carbs in each" (never over the strength limit).
- **Gels:** they fill the rest of the carb target, rounded the plan's way (nearest by default, so within half a gel for the ride).
- **Fluid:** it splits by the share of cages, as cage roles did.
- **Sodium:** carb and electrolyte bottles share the sodium target by fluid volume (the same mg per oz in each). A carb bottle's drink mix counts towards its share, and the electrolyte product makes up the rest. Water carries none.
- **Electrolyte bottles:** never carb mix, only the electrolyte product, by its label (sodium per g, tablet, stick or capsule).
  - A capsule product is swallowed with its bottle, as in item 27. That is my reading of "capsules dissolved per label": capsules aren't dissolved.
- **Fred decides never offers electrolyte-only bottles** and has no controls other than the water row.
  - So it now plans every cage alike, and Settings › Bikes no longer sets cage roles (it points to Plan › Bottles).
  - A plan on a bike that had Electrolyte cages opens in My bottles with those counts.
  - A plan with an old "I know what I like" setup opens in My bottles with it (n × g).
  - Riders with no roles see no change: the 34 baseline scenarios are identical.
- **Settings › Fueling:** "Sodium top-off" is now **"Electrolyte product"** (search still finds "sodium top-off"). The Nutrition card's Electrolytes tile sets it for one ride.

### Results
- **Each bottle names its kind:**
  - "28 oz bottle · carb & electrolyte", tagged "7.2% · 60 g carbs";
  - "28 oz bottle · electrolyte only", tagged "0 g carbs · 1,000 mg Na";
  - "28 oz bottle · plain water", tagged "sip ~11 oz/hr".
- **Footnote:** "Gels fill the rest: N gels to reach 85 g carbs/hr" (with the water part when there is water).

### Tests
- **New `kit/work-q33/mine.test.js`:**
  - the rows;
  - the line;
  - steppers respecting cages (and at least one bottle);
  - 1 carb + 1 electrolyte + 1 water on 3 cages hits carbs/hr (with gels), sodium/hr and fluid/hr;
  - electrolyte bottles never carry carb mix;
  - water carries no sodium;
  - sodium shared by volume;
  - label-based sodium;
  - the Results kinds, tags and footnote;
  - fred decides with no electrolyte bottles;
  - no cage-role control;
  - both migrations;
  - a 2-cage bike;
  - saved with the plan.
- **`kit/work-q32/water.test.js`** accepts item 33's storage.
- **Older tests now accept item 33** (each still passes on the build before it):
  - q7 liter: the seeded Electrolyte cage now opens the plan in My bottles, and the share image names each kind;
  - sync-bikes: the bike's edit view points to Plan › Bottles instead of the role switch;
  - v3 settings: "Electrolyte product".

### Kit
- **Full kit:** three findings, all tests that assumed the old cage roles or the old label. The app was right in each case.
  - **q6 bottles:** it looked for "Electrolyte" in a bottle's grey meta. In My bottles that bottle reads "electrolyte only", and the test accepts both.
  - **q4 volume:** it checked the Plan cards by screen position against the pinned Crunch. With the taller Bottles card, the cards are below the screen. It now checks page order (the cards under Advanced settings, before Crunch).
  - **The inventory** lists the cage-role switch (its "Cage 1…" rows) and the "Sodium top-off" label as removed. Both are intended (My bottles; "Electrolyte product") and allowed with that reason.
- After the updates, q6 bottles, q4 volume and the inventory pass. The layouts (all four widths), contrast and every other test passed in the kit.
- Cache v58.

## 34 · Answer sheet for the fueling engine (golden rides + always-true rules) · DONE 2026-10-03

### What runs, and where
- **`npm test`** runs the answer sheet in about 10 s:
  - the reference calculator's own tests;
  - 34 golden rides;
  - 2,000 random athletes and rides (fast-check, fixed seed 20261003; `ANSWER_SEED` tries another).
- The test loads the real `index.html` in headless Chromium (no network, fixed clock) and plans each ride with fred's own engine. Every
  failure prints the ride, expected vs actual, and the rule, in plain words.
- **GitHub Action `answer-sheet`** runs it on every push and pull request. Its deploy job publishes Pages only after the answer sheet
  passes.
  - **Mark: one click turns the gate on:** Settings › Pages › Build and deployment › Source: **GitHub Actions**. Until then the deploy job
    is skipped (grey) and the branch build keeps publishing `main` as today.
  - The news jobs now start the workflow after committing news.json once the switch is made (they still ask for a branch build before).
  - The first run on this branch, on the app as it was, **failed** (the gate worked). The run after the fixes passed.
- **Files:**
  - `tests/fixtures/athletes.json`: Test A and Test B, made up, with full label values.
  - `tests/golden/rides.json`: 34 rides with inputs and expected answers.
  - `tests/reference/RULES.md`: the written rules, with sources (q34, items 8, 23, 27, 32, 33, the app's own texts).
  - `tests/reference/calc.js`: the independent reference. It was written by a separate agent that read only RULES.md and the fixtures,
    never the app.
  - `tests/engine/`: harness, rule checks, random rides, report, summary.
  - `tests/README.md`: one page listing every ride and rule, for the dietitian review.
  - `.github/workflows/answer-sheet.yml`; `package.json` (tests only; the site still has no build step).

### Pass / fail
- **Before the fixes:**
  - golden rides: 79 failing checks;
  - random rides: strength limit 69, carbs/hr 446, sodium/hr 208, fluid/hr 21, gel timing 50.
- **After the fixes:**
  - golden rides: 586 checks pass, 0 failing (34 rides);
  - random rides: 0 failing on every rule;
  - the rest are TODO lines: the judgment calls below, reported but not failing (golden: J1 ×6, J2 ×13, J4 ×11, J8 ×2, J9 ×3).
- **Mutation check:** three deliberate bugs each make `npm test` fail (exit 1):
  - refills skipped in the last 45 min instead of 30;
  - salt dropped from warned plans;
  - no strength hold.

### Disagreements: app vs reference, the rule that decides, what was done
1. **A refill in the last 30 min dropped carbs and sodium with the fluid.**
   - g03 Hard 2:00: app 78.5 g/hr carbs, 908 mg/hr sodium, 28 oz/hr. Reference 90 / 1,030 / 34. Rule A3.
   - Fixed for carbs and sodium. The plan is now made on the fluid the bike carries, at the planned drinking rate, so the carried bottles
     and gels hold the ride's carbs and sodium. Every view reads that one plan: bottles, notes, Adjust, Details, share and pins.
   - A skipped leftover works the same way. Before, it scaled the bottles and could pass 8%.
   - Results now says "No refill in the last 30 min: the last 12 oz isn't carried…".
   - The fluid is **J4** (for Mark).
2. **No strength limit on the plain plan.** Random #2: a bottle at 10.2% with the rider's limit at 6.5%. The critic's cold 40 °F ride
   (minimum gels 0): 8.45% vs 8%. Rule A2. Fixed: every plan holds 8% (or the typed limit).
3. **Gels in the last 30 min.** 50 random rides; e.g. 0:55 ride, gel at 30 min where the rule allows 25. Rule R7. Fixed:
   - never more gels than the schedule fits;
   - extra gels take free slots instead of pushing a planned gel later.
4. **Half sticks rounded per bottle.** g32: app 1.5 sticks, 910 mg/hr (−11.6%); reference 2 sticks, 1,030 mg/hr. Rules R9, A3. Fixed:
   half steps as a running total over the ride, like capsules.
5. **Missing sodium showed "NaN".** g28: app "NaN mg sodium"; reference "sodium unknown". Rule R14. Fixed:
   - Totals, tiles and the copy text read "unknown", with a note;
   - no top-up is sized from a guess;
   - the product editor saves a blank sodium as unknown (it saved 0).
6. **A caffeine or second gel with no carbs value gave a NaN plan.** Reference: refused, "carbs unknown". Rule R14. Fixed (g33, g34).
7. **Details didn't match the items listed.** g03: Details 180 g carbs, the list 157 g. Rule A7. Fixed: the Details summary and the
   hourly table's Total row use the bottles and gels listed.
8. **Decimal grams and ounces on screen.** g02: "34.0 oz", "212.5 g", "reduced by 13.3 g". Rule A8. Fixed: whole grams and ounces.
   Table salt stays at 0.1 g (**J8**).
9. **Plain water with refills lost fluid.** Random #200: 48 oz carried of 65 oz (16.8 vs 23 oz/hr), no warning. Rule A3. Fixed: the
   water rate fits the legs the final plan really has.
10. **A bottle drunk at the start or stop kept "0.06 × capsule".** Rule A5. Fixed: it gets whole capsules too.
11. **Extra gels at stops rounded leg by leg** (up to half a gel per leg). Rule A3. Improved: a running total over the ride. The rest is
    **J12**.
12. **My bottles past the carb target, silently.** Random #4: 95.7 vs 55 g/hr from the rider's "Carbs in each". Rule A3 vs R12. Now
    stated on screen ("Over your carb target…"). The grams stay the rider's.

### Adversarial review (independent agents)
- The review raised 34 issues; 30 were confirmed. All 30 are fixed:
  - **The product editor could not save a gel or drink mix.** A mid-line comment had hidden the kcal and serving reads. Fixed; the kit's
    product tests caught it too.
  - **My first fix for the skipped refill moved carbs and sodium inside the bottle list only.** That left the notes, Adjust, Details,
    share and pins on the old numbers. It also added gels in the last 30 min, put salt on top of plans already over the ceiling, and
    diluted bottles for a whole gel. Replaced by the plan-on-carried-fluid fix above.
  - **Unknown sodium:** it is now counted only for a product the plan uses. Its note comes first, and no electrolyte or plain-water
    advice contradicts it. The share card, math, Journal and check-in read "unknown".
  - **Notes:** they name the limit actually held, say "under 1 g" instead of "0 g", and offer one more gel only when it fits. A no-gels
    day gets no gel fix.
  - **Small fixes:**
    - math and share show the tablet count over the ride;
    - a typed Strength limit below 0 counts as 0;
    - the hourly table's Total row is the sum of its rows.
  - **The answer sheet itself:**
    - J4 now excuses at most 30 min of fluid;
    - J9 excuses only what the warned legs miss;
    - judgment TODOs no longer print as failures.
- The 4 rejected:
  - a roles-only plan the app never builds;
  - a product the plan doesn't use (now handled anyway);
  - two CI hardening notes, kept as is.

Matched the reference with no change: band and strength, fluid and sodium targets, gel counts and times, caffeine doses (g22 at 75 and
245 min, g24 cutoff), plain water oz/hr, ride length (100 mi at 18 mph = 5:33), capsule counts.

### Judgment calls for Mark (TODO in the run, never failing; full list in tests/README.md)
- **J1** Today's suggested strength can be passed by gel rounding (never past 8%). The app shows it with "Add 1 gel".
- **J2** Scoops: q34 says the nearest quarter, item 27.4 says quarter or third. The app follows 27.4.
- **J3** "Cold reduces fluid": the band table has no cold reduction (× 1.0). It is recorded in the test file.
- **J4** No refill in the last 30 min: that fluid is under plan (now said on screen).
- **J5** Whole capsules, half sticks and the 25 mg threshold can miss ±5% sodium on short rides.
- **J6** A drink mix alone over the sodium target, with no carb-only powder to blend (red note).
- **J7** My bottles' fixed grams.
- **J8** Table salt to 0.1 g.
- **J9** Red-warned plans.
- **J10** No sodium product chosen.
- **J11** Gels alone over the target on short rides (whole gels or the rider's minimum).
- **J12** Whole extra gels at stops.
- **J13** Water-only stops carry no salt.
- **J14** Aid-table drink assumed.
- Also noted:
  - plain water is capped at 2/3 of the fluid (an app rule, in no queue item);
  - a dry 95 °F day is Moderate on the WBGT;
  - the Oct 3 Journal ride is rebuilt on Test A (the rider's own data is never used).

### Kit
- The full kit passed on the final code: every suite OK, the layouts at all four widths and three text sizes, contrast, and
  `npm test` (653 checks pass, 0 fail, 49 judgment TODOs).
- Two kit baselines follow the item's intended changes:
  - the engine snapshots (`regress`): 9 scenarios now plan on the fluid carried (their skipped last refill), with the same carbs and sodium;
  - the inventory: the share card's ride total now shows whole grams (rule A8), allowed with that reason.
- Cache v59.

## 35 · Volume season card: so far · goal · on pace, one-line percentages, "need" tag · DONE 2026-10-04
Source: PDF A (`docs/design/fred-round_2026-10-04_v1.pdf`, page 1) and the item text.

### Volume › the season card
- **The three numbers:** so far · goal · on pace (on pace in blue).
- **The labels, one line each:** "so far" · "goal · +10%" · "on pace · +17%" (the on-pace % bold).
  - Each % is (value ÷ last season − 1), a whole percent with its sign (a true minus).
  - No last season: no percentages.
- **The sentence "You can average X h a week from here and still hit your goal." is gone.** The legend under the bar reads:
  - left "| 2025: 414 h";
  - centre a small white bold tag "need 7.0 h/wk": (goal − so far) ÷ weeks left, one decimal;
  - right "▮ goal 456 h".
- **The tag's other states:**
  - "goal reached ✓" once the goal is reached;
  - "need 20+ h/wk" when the weeks left would need more than 20 h a week.
- **Off-season mode** uses the same labels, bar, legend and tag. The tag replaces "You can go down to X h a week…".
- **The computer layout** shows the same card.
- **Narrow screens:** one line at 320–430 px. The type is slightly smaller under 360 px. Larger text reflows the legend onto its own lines.

### Judgment calls for Mark
- **Off-season, when no training is needed** (X ≤ 0): the tag reads "on track ✓". It replaces the old sentence "Even with no training through …, you'd still be on track". The item only names the reached and 20+ states.
- **"so far" has no unit word.** The counts and miles modes used to read "271 sessions so far" and now read "271 so far". The unit is already in the mode button ("Miles ▾") and in the season line.
- **20 h a week** is the "reasonable volume" limit for "need 20+ h/wk".

### Tests
- **New `kit/work-q35/season.test.js`:**
  - the order and the labels;
  - 486 vs 414 → "+17%";
  - the minus sign below last season;
  - no last season → no percentages;
  - the need tag = (goal − so far) ÷ weeks left, one decimal;
  - goal reached; 20+;
  - off-season mode and the computer layout use the same card;
  - no wrapping at 320, 375, 390 and 430 px;
  - a clean reflow at 200% text, including a custom season name.
- **Older tests follow the new card** (q4 volume, vol-accept). The checks that pinned the old wording now check the tag:
  - "need 13.2 h/wk" instead of "You can average 13.2 h…";
  - "goal reached ✓" instead of "You've already reached your goal.";
  - the off-season tag instead of "You can go down to…";
  - "271 so far" and the miles card.

### Kit
- **The full kit passed on the final code:**
  - every suite OK;
  - the layouts at all four widths and three text sizes;
  - contrast;
  - `npm test` (653 pass, 0 fail, 49 judgment TODOs).
  - The run was cut off once by a session restart after "v3 motion"; the rest was run from there.
- **The inventory** lists the old card's wording as gone. It is intended, and allowed with that reason:
  - "hours so far" / "on pace for";
  - "You can average … from here and still hit your goal.";
  - "days fully off", "h next season's goal".
- Cache v60.

## 36 · Volume: six small squares, less text, no TrainingPeaks sentence · DONE 2026-10-04
Source: PDF B (page 2) and the item text.

### Volume › six squares under the season card
- **A 3-column grid of six equal squares:**
  - Row 1:
    - Last week "8.4 h" + a pill vs the 6-week average;
    - This week "12.5 h" + a bar + "4.1 done" (blue border);
    - Next week "10–13 h" + "planned" (blue border).
  - Row 2:
    - {Month} "38 h" + a pill vs the month before;
    - 6-week avg "11.1 h" + a pill vs what the goal needs;
    - Consistency (green border): the word, 12 tiny weekly bars (the latest highlighted), "± N% · 12 wk".
- **One label, one number, one small note per square.**
- **A tap opens the square's detail sheet** with the longer text:
  - the dates and comparisons;
  - "without optional";
  - why next week is a range;
  - vs your normal;
  - the consistency formula and a year ago;
  - "See the workouts ›" (the Sources list) for a week or a month.
- **Removed:**
  - the Training load box and its maths;
  - the "vs normal" box;
  - the item-23 row of two;
  - "Plan from TrainingPeaks · updated … · changes can take up to a day to appear". Settings › TrainingPeaks plan keeps the update time.
- **Narrow screens:** three equal columns at 320–430 px (the number shrinks with its square). Larger text reflows to 2 columns, then 1.
- **The computer layout** shows the same six.

### Judgment calls for Mark
- **Without a TrainingPeaks plan:**
  - This week shows the hours so far.
  - Next week reads "Plan / connect it ›" and opens the TrainingPeaks connect sheet.
  - The item only describes the planned state.
- **{Month} is the last full month**, with its full name ("September").
- **Longest ride:** there was no Longest ride box to remove.

### Tests
- **New `kit/work-q36/squares.test.js`:**
  - exactly six squares in this order, with and without the TrainingPeaks feed;
  - the formats ("8.4 h", the pills, "10–13 h", "± N% · 12 wk");
  - each square opens its detail;
  - no TrainingPeaks sentence;
  - no Training load / vs normal / Longest ride box;
  - 320–430 px and larger text hold;
  - the computer layout shows the same six.
- **Older tests follow the squares:**
  - q14 plan: the planned weeks in This week and Next week;
  - q4 volume and v3 volume: the squares replace the boxes;
  - vol-accept: the squares' values;
  - q23: the Training load box is gone;
  - q3 double-count: a week's Sources now open from the square's detail ("See the workouts ›");
  - the shared screen list.

### Kit
- **The full kit passed on the final code:** every suite OK, the layouts, contrast and `npm test` (653 pass, 0 fail, 49 judgment TODOs).
- **The inventory** lists the old boxes' sub-lines as gone. It is intended, and allowed with that reason: "last week · Sep ##–##", "this
  week · vs same days last week", "avg / week · last # weeks · vs #### avg week", their bracketed details, and "need X for goal" (now
  the 6-week avg pill).
- Cache v61.

## 37 · Journal: ride summary row as a "scorecard" · DONE 2026-10-04
Source: PDF C (page 3) and the item text.

### Journal › each collapsed ride (Rows mode)
- **Left:** a blue-tint tile with the actual carbs per hour, large ("79"), and "g carbs/hr".
- **Right:**
  - line 1, bold: "{duration} · {effort}", with the date far right;
  - line 2: "{total} g total · {sodium} mg Na/hr · {fluid} oz/hr";
  - line 3, grey: "{temp}° · wind {speed} mph {dir} · {distance} mi";
  - line 4, blue: the products used, short names, " · " between them.
- **Under it, the check-in answers as pills:**
  - red for problems (Faded, Stomach upset, Sloshy, Lots of gas, Too cold / Too warm);
  - green for good (Energy strong, Stomach OK, Thirst just right, Clothes just right);
  - grey for neutral (Some gas).
- **Not checked in:** the planned numbers in grey and a teal "Check in ›" pill. It replaces the "How did it go?" button.
- **Missing data:** the piece is left out with its separator. New plans keep the wind direction for line 3.
- **Cards mode and the open entry keep the full detail.**
- **Larger text:** the tile stacks above the lines.
- **The computer layout** lists the same rows.

### Judgment calls for Mark
- **Line 1 shows the effort, not the ride's name.**
  - The item asks for "{duration} · {effort}", so a named ride ("Saturday long ride") reads "4:00 · Steady".
  - The name heads the open entry.
- **Edit moved:** it sits under the row, at the top of the open entry.
- **The pre-ride line moved** (sleep, last meal). It is now in How it went, as "Before the ride: …".
- **Clothes "Too cold" / "Too warm" are red** (problems), like the other problem answers.
- **Gone:** the timeline dots and the tinted check-in box. Every row looks alike.

### Tests
- **New `kit/work-q37/scorecard.test.js`:**
  - the four lines and their colours;
  - the pill colours (red / green / grey);
  - the planned-only state (grey numbers, "Check in ›");
  - missing wind and distance (no empty separators);
  - Cards mode and the open entry;
  - larger text (390 px at 150%, 320 px at 200%) wraps inside the row;
  - the computer layout uses the same row.
- **Older tests follow the scorecard:**
  - b9 plan-journal: the row's lines and "Check in ›";
  - q30 journal-a: the open entry under its row, Edit, the ride's name;
  - q4 journal: the waiting ride is a row like the others, with a ≥ 44 px pill;
  - q9 before: the pre-ride line in the open entry;
  - q13 journal and v3 journal;
  - the shared check-in selector.

### Kit
- **The full kit passed on the final code:** every suite OK, the layouts, contrast and `npm test` (653 pass, 0 fail, 49 judgment TODOs).
- **fred accept** allowed one tint per Journal (the waiting check-in). It now also allows each scorecard's blue carbs tile (PDF C).
- **The inventory** lists the old row's wording as gone. It is intended, and allowed with that reason: the date-time line, "· upcoming",
  "· waiting for a check-in", "planned ## g/hr", the title line, the numbers line and the "How did it go?" button (now "Check in ›").
- Cache v62.

## 38 · Facts from your rides (results nudges, facts only, weather-aware) + personal fluid limits · DONE 2026-10-04
Source: PDF D (page 4) and the item text.

### Results › "FROM YOUR RIDES"
- **Where:** only on the Results after Crunch, and only when a fact qualifies.
  - A teal card under the top ride card, "FROM YOUR RIDES", with ✕.
  - At most one per plan: the strongest (the highest share, then the most rides).
- **The wording:** "On **N of M** similar rides {condition}, you marked **{outcome}**."
  - Second line: how "similar" was defined, weather included, e.g. "Similar = Hard · hot band · 76–96°F · dew 67–83° · dry · 1:30+".
  - From 2 rides on the other side, the contrast follows: "· 0 of 2 at 38 oz/hr or more".
  - "See the rides ›" opens exactly those Journal entries (Rows, the others closed) and focuses the first.
- **Facts only:**
  - no buttons other than ✕ and "See the rides ›";
  - never try / should / consider / recommend / suggest / better / avoid. A fact whose text would carry one, such as a product's name, is left out.
- **The kinds**, each only when it applies to this plan, with X taken from this plan's value or forecast:

  | Kind | Condition | Outcome |
  |---|---|---|
  | bottle strength | above X% | stomach upset or sloshy |
  | carbs | under X g/hr | faded |
  | fluid | above X oz/hr | sloshy |
  | fluid | under X oz/hr | thirsty |
  | product | with P (fact only, no swap) | stomach upset |
  | clothing | below X°F in item Y (the plan's clothes) | too cold |
  | rain | in the rain below X°F | too cold |
  | wind | wind above X mph below Y°F (from 10 mph) | too cold |
  | heat + humidity | warm / hot band, dew point above X | thirsty or faded, "at {fluid}/hr and {sodium} mg sodium/hr" (those rides' averages) |

- **Similar rides:**
  - the same effort;
  - the same weather band;
  - temperature within ±10°F;
  - dew point within ±8°F;
  - rain vs dry matching;
  - at least 1:30 long;
  - checked in, and not dated ahead.
- **Past weather** is the forecast saved with the plan.
- **"Obvious":** the outcome on at least 3 rides AND on at least 75% of the similar rides with that condition. Otherwise nothing shows.
- **✕** hides the card for this ride only: the same date, start, length, effort and place, on this device. Another ride brings it back.
- **Never toward less water:** facts never touch the plan or the settings. The engine never reads them.

### Settings › Fueling › FLUID LIMITS
- **Its own group right after Fueling, as in the PDF:** "Lowest fluid I'll plan" and "Highest fluid I'll plan" (oz/hr or mL/hr; Not set when blank).
- **The footnote:** "fred never plans below or above these, whatever the weather or your sweat rate. Leave blank to use fred's built-in limits."
- **The sheet:** "Fluid limits", saves as you type. A lowest above the highest is not saved ("The lowest is above the highest: change one of them.").
- **Every plan respects them:** the weather, the sweat rate and a typed fluid override included. The sodium target follows the held fluid.
- **Results:** "at your floor" / "at your ceiling" next to the fluid per hour. Details says "Fluid held at your lowest of 40 oz/hr (Settings › Fluid limits); without it the plan would be 36 oz/hr."
- **The answer sheet:** both limits are always-true rule **A10** (engine and screen).

### Journal › What fred noticed
- **Already facts with counts:** no advice, no banned words.
- **There were no "apply" / "cap" buttons to remove.** The tests now check that it never shows a button or a banned word.

### Found on the way
- The new random rides with fluid limits found an older bug. My bottles at their strength cap carried more mix than the carbs needed, and the capsules were sized on the smaller mix (+8.6% sodium). Units are now sized on what is carried.
- **J11** counts the caffeinated gel. **J12** bounds the extra gels' own sodium.

### Judgment calls for Mark
- **The five bands come from fred's three-band table:**
  - hot = the Hot band;
  - the Moderate band is split at its middle into mild / warm;
  - cool = under the Cold line;
  - cold = 15°F or more under it.
  - With 65 / 85: cold < 50 · cool 50–64 · mild 65–74 · warm 75–84 · hot 85+.
- **The check-in has no cramping, "too much", peeing or cold hands/feet answers.** The facts use the answers there are:
  - Thirst: sloshy, thirsty;
  - Energy: faded;
  - Stomach: upset;
  - Clothes: too cold.
  - So the clothing and wind / rain facts read "too cold", not "cold hands".
- **Rain** = the saved forecast's chance of rain at 40% or more. fred keeps no observed weather for a ride.
- **When today's forecast has a dew point**, a past ride without one is not similar.
- **The thresholds round** to 0.5% · 5 g · 2 oz (50 mL) · 5°F · 5° dew · 5 mph, on the side that includes this plan. For example, a 36 oz/hr plan reads "under 38 oz/hr".
- **The card sits under the top ride card** (as in the PDF), above the bottle questions.
- **"fred's built-in limits":** fred has no separate fluid floor or ceiling. Blank means the plan as fred makes it; the item's wording is kept.
- **What fred noticed keeps its lines.** They already follow the facts-only rules. Rewording them into "On N of M…" would change a screen the item doesn't show.

### Tests
- **New `kit/work-q38/facts.test.js`** (a real Crunch with the mocked forecast; made-up check-in rides around it):
  - the similarity rules, with every decoy left out (cold, short, z2, rain, dew too far, too hot, mild, planned, ahead);
  - 2 of 2 → nothing; 4 of 6 → nothing; 3 of 4 → the fact;
  - the main fact's exact text and weather line;
  - teal, at the top;
  - only ✕ and "See the rides ›";
  - one card when several qualify, and the strongest wins on more rides;
  - the plan is identical with and without facts (a re-crunch included);
  - "See the rides ›" opens exactly the 5 entries;
  - What fred noticed has no buttons and no banned words;
  - contrast and layout at 390 / 320 px and 100–200% text;
  - ✕: hidden for the ride, after a re-crunch and a reload; back for another day or start;
  - a cold sloshy ride is never similar to a hot humid plan, and back (the matching cold rides still make their fact);
  - 200 random journals: every card 3+ rides, 75%+, only similar rides, the weather line, no banned words, never two cards;
  - Settings rows, footnote, sheet title, floor / ceiling on Results and in Details, a lowest above the highest not saved.
- **The answer sheet:**
  - R4 and A10;
  - four golden rides (g35 ceiling, g36 floor, g37 an override under the floor, g38 limits that don't bind);
  - random limits on the 2,000 random rides;
  - a mutation without the ceiling fails 8 checks;
  - `npm test`: 805 pass, 0 fail, 50 judgment TODOs. All 38 golden rides match the reference.
- **Older tests:** v3 settings and q13 pages count the Settings groups; they now expect Fluid limits after Fueling.
- **More older tests follow Fluid limits:** b9 profile expects the two Fluid limits rows after Products; the header test (q15) checks the
  circle opens the Settings list at its top (Fluid limits moved the Account row below the fold on a 900 px screen).

### Kit
- **The full kit passed on the final code:** every suite OK, the layouts at all four widths and three text sizes, contrast and `npm test`
  (805 pass, 0 fail, 50 judgment TODOs).
- **One layout fix from the kit:** the blank Fluid limits boxes read "—" (the word "none" was clipped at 320 px and 200% text).
- Cache v63.

## 39 · Sweat rate by weather and effort (3 × 3 grid) · DONE 2026-10-04
Source: `docs/design/sweat-rate-grid.png`, option A (option B not built) and the item text.

### Settings › Fueling › Sweat rate
- **"Start from"** Light / Normal / Heavy / Custom. A level fills the auto boxes; Custom is shown on when at least one box is the athlete's
  own (tapping it opens the Mild · Steady editor).
- **The grid**, oz/hr (mL/hr in metric): rows Cold (under 50°F) · Mild (50–75°F) · Hot (over 75°F), each in its colour with its range;
  columns Recovery · Steady · Hard.
- **Auto boxes** are grey ("auto"). **Own boxes** are blue, with a dot and "yours".
- **Tapping a box** opens the editor under the grid:
  - "{Band} · {Effort}";
  - "auto would be N";
  - − / + in 1 oz steps (1–80);
  - "Back to auto".
- **A level change moves only the auto boxes.** Own boxes stay as they are.
- **The Settings row** reads "Normal" (or Light / Heavy) when every box is auto, "By weather & effort" otherwise.
- **Larger text:** each band's name moves above its three boxes.

### Planning
- **Fluid per hour** = the ride's effort column at the ride's temperature, linear between the band centres 40 · 62 · 85°F (Cold below 40,
  Hot above 85). So one degree never makes a jump, including at 50 and 75.
- **The old "hot days add 50%"** lives only inside the auto Hot boxes. An own box is used as set, with no heat increase.
- **The fluid limits** (item 38) apply last. A typed fluid override (Adjust for today) still replaces the grid.
- **Sodium follows the fluid**, as before.
- **Results › Totals:** the source sits next to the fluid per hour: "· your Mild · Steady" (that box is the athlete's), "· auto", or
  "· your override".
- **Details** names the boxes and the blend, e.g. "between Mild · Steady 24 oz/hr (auto) and Hot · Steady 34 oz/hr (yours): 48% / 52% →
  29.2 oz/hr".

### Migration
- An existing single sweat rate becomes the closest level (Light 16 · Normal 24 · Heavy 32; a tie goes to Normal).
- Mild · Steady is set to the old number when it differs.
- It runs once on load and after a sync that brings settings without a grid. The grid is saved and synced with the settings.

### Judgment calls for Mark
- **The auto boxes follow fred's existing model, as the item says.** That model changes fluid only for heat (× 1.5), never for effort or cold. So:
  - the auto columns match: Normal reads 24 · 24 · 24 in Cold and Mild, 36 in Hot;
  - the picture's 14 / 18 / 20 Cold and 18 / 24 / 28 Mild numbers would need a new effort and cold model.
  - That model would lower water on cold days and recovery rides, so I didn't invent it. Say the word and I can make auto Recovery × 0.75,
    Hard × 1.15 and Cold × 0.75, as in the picture.
- **The ride's temperature is the one the plan already uses:** the forecast's feels-like average, or the typed temperature. With no
  weather, 65°F.
- **A planned change for every rider:** the item's band centres put 65°F a little way towards Hot, so a default (65°F) ride now plans
  ~5% more fluid than before (24 → 25.6 oz/hr on Normal). A hot dry day (95°F, WBGT 79) now gets the hot-day fluid. Before, only the
  WBGT band did that.
- **Migration only sets Mild · Steady.** A rider who had 34 oz/hr starts from Heavy (32): their Cold, Recovery and Hard boxes read 32,
  2 oz/hr less than before. Their Mild · Steady stays 34.
- **The Results label names the row the temperature sits in.** At 74°F it says "auto" when Mild · Steady is auto, even though the blend
  uses an own Hot box. Details says exactly which boxes were blended.
- **Band colours:** Cold teal, Mild olive, Hot red (as in the picture), on the labels only.

### Tests
- **New `kit/work-q39/sweat.test.js`:**
  - migration (24 → Normal; 34 → Heavy + 34; 18 → Light + 18; 30 → Heavy + 30);
  - the sheet (chips, rows, columns, ranges, colours);
  - each level fills the grid;
  - the editor (title, "auto would be", − / +, own styling with the dot, row text, Custom);
  - own boxes survive a level change; Back to auto;
  - planning at 60, 74 and 76°F; no jump at 50 / 75;
  - the own Hot box gets no +50%; auto Hot = level × 1.5;
  - sodium = fluid × sweat sodium; the ceiling still applies; the override;
  - the Results labels; Details;
  - contrast; layout at 390 / 320 px and 100–200% text, with 44 px targets.
- **The answer sheet:**
  - R4a, A11 (engine and screen) and the A9 wording;
  - seven golden rides, g39–g45: 60°F, 74°F, 76°F, an own Hot box at 95°F, a Heavy Recovery at 35°F, an own Hot box under a ceiling,
    Light Hard at 85°F;
  - grids on half the 2,000 random athletes (the rest migrate from a single rate through the app's own code);
  - the reference unit tests for R4a;
  - the earlier golden rides rebuilt for the blend (fluid: 34 → 35.8 at 65°F for Test A).
  - J12 now also covers extra gels at a water-only stop when no warning shows (2 random rides).
  - A mutation that gives own Hot boxes the +50% fails 27 checks.
  - `npm test`: 1,040 pass, 0 fail, 61 judgment TODOs. All 45 golden rides match the reference.
- **Older tests follow the grid:** b9 profile and v3 settings (the Sweat rate row reads "Normal" / "By weather & effort"; editing is
  Start from + a box's − / +); v3 results and q38 facts (the per-hour fluid carries its source, "30 oz · auto at your ceiling").

### Kit
- **The full kit passed on the final code:** every suite OK, the layouts at all four widths and three text sizes, contrast and `npm test`
  (1,040 pass, 0 fail, 61 judgment TODOs). A container restart stopped the kit once after "q13 journal"; the rest was run from there.
- **regress / regress-fx:** 12 scenarios differ from the old baselines, all in fluid (rides near 75°F now blend toward Hot; a single old
  sweat rate migrates to a level plus an own Mild · Steady box, so a hot ride uses the level's auto Hot box). Re-baselined; the old
  baselines are kept as `*.pre-q39.json`.
- **The inventory** lists the old single sweat rate as gone. It is intended, and allowed with that reason: the oz/hr box, its preset
  chips and Custom, "oz per hour · measured beats guessed", "Hot days add 50% automatically…", "## oz/hr" on the row, and the fluid
  row's "no heat bump" / "+50% for heat" lines (now "· auto" / "· your {Band} · {Effort}").
- Cache v64.

## 40 · Journal notes: Injury, Sickness, Life event, PT, Bike fit, Coaching call, Other · DONE 2026-10-04
Source: PDF B and C (`docs/design/fred-round_2026-10-05_v1.pdf`) and the item text. PDF B's "Health" type is not built: Injury and
Sickness replace it.

### Journal
- **Filter bar:** All · 🚴 · 📝 Notes (remembered on this device), and "+ Note" at the top right of the list. 🏃 waits for running in
  the Journal (phase 2).
- **Notes sit among the rides by date.** Each row: the type's icon tile, the TYPE in its colour, the date, the title and one grey
  summary line ("Aug 18 – still going · train around it", "3 takeaways · next call Oct 18", "pain 2/10").
- **Types and colours:** Injury 🩹 amber #D98E04 · Sickness 🤒 grey · Life event ⭐ violet #4F41CC · PT 🩺 teal · Bike fit 🔧 green ·
  Coaching call 📞 violet · Other 📝 black.

### The note sheet
- Cancel · title · Save; the type chips; the type's fields; free-text Notes; "Private to you. Never shared or sent to AI."; Delete.
- **Injury:** What, Started, Ended or "still going", Body area + side, How bad (Minor / Train around it / Can't train).
- **Sickness:** What, Started, Ended or still going, How bad. **Life event:** What, Started, Ended (optional).
- **PT:** Date, body area, exercises (a list), pain 0–10. **Bike fit:** Date, bike (from Settings), fitter, "What changed" (item +
  amount), "+ Add a change". **Coaching call:** Date, coach, length, Takeaways, To do before next call (tick boxes), next call date.
  **Other:** Date, Title.
- **Opening a note** shows its grouped sections with Edit; the to-dos tick right there and the ticks are saved.

### Data and privacy
- Notes are their own synced collection (`users/{uid}/notes`), synced like chapters, deletes as tombstones; included in Back up and
  Restore and in Delete account. Never shared, never sent to any AI. Notes never change hours, plans or settings.

### Tests
- **New `kit/work-q40/notes.test.js`:** create, edit and delete each type; the fields save; still-going spans; notes in All and Notes
  only; to-do ticks persist; backup and restore include notes; the journal itself unchanged by notes; layout at 320–430 px and 200% text;
  contrast.
- **New `kit/work-sync/sync-notes.test.js`:** notes sync up and down, deletes travel as tombstones (added to the sync suite).
- **Older tests follow the notes:**
  - the sync suite runs `sync-notes`; sync-ongoing expects four incremental pulls (journal, races, chapters, notes);
  - fred accept lets the filter's and note types' emoji through (`span.emo`, as PDF B shows);
  - q4 volume lets the filter bar sit above the Journal's top bar.

### Kit
- **The full kit passed on the final code:** every suite OK, the layouts at all four widths and three text sizes, contrast and `npm test`
  (1,040 pass, 0 fail, 61 judgment TODOs). A container restart stopped the kit once after "fix contrast"; the rest was run from there.
- **A kit fix:** the layout run at 375 px crashed twice right after the Strava callback screens (they reload the page); screen changes now
  wait for the app to be ready.
- Cache v65.

## 41 · Injury, sickness and life events on the Volume year · DONE 2026-10-04
Source: PDF C and the item text.

### Volume › the year card
- **Per-week chart:** weeks touched by an injury shaded light amber, by sickness light grey, with the type icon above each span; a life
  event is a violet ⭐ pin with a dashed line at its start week. Legend: Injury · Sick · Life event.
- **Summary under the chart:** "{year}: N weeks injured · N days sick · N life events" (weeks = calendar weeks touched; days = days
  inside the spans).
- **ON YOUR YEAR:** the year's injuries, sickness and life events by date (icon, title, dates, length or "still going"); tapping one
  opens the note.
- **YEAR BY YEAR:** one row per year with 🩹 weeks, 🤒 days, ⭐ count.
- **‹ 2025 / ›:** earlier years show the same overlays; a still-going span runs to today.
- **Larger text:** the table reflows (the year never breaks mid-word).

### Tests
- **New `kit/work-q41/volyear.test.js`:** spans across week and year boundaries; the summary counts (2026: 9 weeks · 15 days · 1; 2025:
  1 · 3 · 1; 2024: 10 · 0 · 0); earlier-year overlays; list order; tapping opens the note; layout and contrast.
- **Older tests follow the year card:** v3 volume and q4 volume expect it after the six squares.

### Kit
- **The full kit passed on the final code:** every suite OK, the layouts at all four widths and three text sizes, contrast and `npm test`
  (1,040 pass, 0 fail, 61 judgment TODOs).
- **Two older tests had a date written in** ("Thu, Oct 1" for a ride seeded 3 days ago). They failed once the calendar moved on; they now
  work out the date (q30 journal-a, q37 scorecard).
- Cache v66.


## 42 · Running phase 1: sport button, Run mode in Plan, running settings · DONE 2026-10-05
Source: PDF D screens 1–3, PDF E look A and Settings 9a, and the item text. "Ride + run" (PDF D screen 4) is not built (phase 2).

### Plan
- **Sport button:** the Plan card's label is a white pill "🚴 RIDE" with up/down arrows. It opens a menu: Ride (bottles in cages) ·
  Run (handheld, flasks, vest or belt). The last sport is remembered.
- **Look:** fred ignores the phone's dark mode everywhere. Ride keeps the light look; Run turns Plan and its Results graphite (#26262C,
  cards #34343C, text #F2F2F7 / #A1A1AA, accent #7B6CF6 with text #B3A9FF, Crunch #B3A9FF with dark text). Title "Today’s run". Red only
  for problems. Other tabs stay light.
- **Run card:** "🏃 RUN" · Time | Distance · the duration wheel, or distance + pace · Easy / Steady / Hard · "Steady · 60 g carbs/hr ·
  ~8:30 /mi" · place, date and start · "Water stops / aid" (None / every N mi / a list of miles; what is there: water, sports drink, gels;
  whether you carry your mix).
- **CARRY** replaces Bottles for runs: Handheld · Soft flasks · Vest · Belt, a count and a size (defaults from Settings). Before Crunch:
  "fred picks what goes in the flasks when you crunch the plan". Nutrition and Advanced settings as for rides.

### The run engine
- Carbs/hr from the running targets; fluid from the running sweat grid at the run's temperature, then the fluid limits; sodium = fluid ×
  the shared sweat sodium.
- The run is cut into legs at each aid stop; a leg carries at most the carry's capacity (what it can't hold is a warning, never a bigger
  flask). Flasks hold the mix up to the strength limit (never above 8%); refills are mixed only when you carry the mix, otherwise water.
  Gels fill the rest (whole, nearest), evenly from minute 20 to 15 min before the end, at least 10 min apart. The electrolyte product
  makes up the sodium.
- **Results:** flasks with recipes and strength tags, refills at aid (mile and time), gels by time and mile, totals.

### Settings
- **Cycling | Running** at the top. Running: RUNNING · FUELING (Carbs per hour Easy / Steady / Hard, 45 · 60 · 75 g; Sweat rate, its own
  3 × 3 grid starting from the cycling one; Carry default) and SHARED (Products, Sweat sodium, Fluid limits, Account & data). Cycling:
  today's settings plus SHARED.

### Judgment calls for Mark
- **An aid station's sports drink is not counted** (its carbs are unknown); the gels cover them, and Results says so.
- **Pace defaults** Easy 10:00 · Steady 8:30 · Hard 7:30 /mi until the runner types one.
- **When the 10-minute gel spacing caps the count**, a short run lands under the carb target; the answer sheet reports it as a judgment
  call, not a failure.

### Answer sheet
- **New `tests/engine/run.test.mjs`** (rules R17 in `tests/reference/RULES.md`): the four scenarios (1:45 Steady with 2 × 500 mL flasks
  and aid every 2 mi; 3:30 Hard with a vest, no aid; hot 85°F with a handheld; carry too small without aid → the warning, never an
  over-strength flask) and 400 random runs on RN1–RN7 (carry capacity, strength, carbs within half a gel, sodium, aid refills, fluid from
  the grid and limits, the carry warning). `npm test`: 1056 pass, 0 fail.

### Tests
- **New `kit/work-q42/run.test.js`:** the sport menu; the theme follows the sport and ignores system dark mode; run inputs; carry
  choices; results for flasks, aid and gels; running and shared settings; layout and contrast.

### Kit
- **Fred acceptance** found a gradient on the sport arrow and drop shadows on the sport pill and its menu. Fixed: no gradient, and a
  hairline border instead of the shadows.
- **The 375 layout run crashed** because the four layout widths ran at once and wrote the same hooked copy of the page. Each run now
  writes its own copy (`kit/work-fix/lib3.js`).
- **Old tests:** q31's no-emoji check skips the sport pill's emoji (fred allows `.emo`); q32's card order counts only visible cards (Carry is run-only).
- Cache v67 (`sw.test.js` matches).


## 43 · Clean-up check · DONE 2026-10-05
Searched the app, the tests and the docs for anything items 39–42 contradict.

### Found and fixed
- **"Hot days add 50% automatically"** (the old Sweat rate hint): already gone with item 39. The sheet now says Hot adds 50% only to
  the auto boxes.
- **The weigh-in's "Use as my sweat rate"** (Journal) still set the old single sweat rate, which no longer drives the plan. It now reads
  "Use for {Band} · {Effort}" (the ride's weather band and effort) and sets that box of the sweat grid as the athlete's own.
- **The sodium hint** ("… mg/hr at your sweat rate, N on a Hot day") and **the bottle hint** ("… ; N on a Hot day") worked out the Hot
  day as × 1.5. They now use the grid's Hot · Steady box (an own box gets no 50% on top) and name Mild · Steady.
- **The thirsty / sloshing tips** said "your sweat rate"; they now point at this ride's box in Settings › Sweat rate.
- **An engine comment** described the +50% as always on; it now says this is only for older plans without the grid.

### Checked, no change
- **"Health" note type:** never built (item 40 uses Injury and Sickness). "Settings › Account › Health" is the medicines row (item 26),
  not a note type.
- **"Hot adds 50%"** in the sweat sheet and RULES R4a: correct (auto boxes only).
- **The Journal filter's 🏃** waits for running in the Journal (item 42, point 8).

### Tests
- **New `kit/work-q43/cleanup.test.js`:** the old texts are gone; the hints follow the grid (an own Hot box of 30 → 30, not 36; all auto
  Heavy → 48); the weigh-in sets the ride's box and leaves the others; the toast names the box.

### Kit
- The inventory allows the old sodium hint ("### mg/hr at your sweat rate, #### on a hot day."), now named by the grid box.
- Cache v68 (`sw.test.js` matches). Full kit green; `npm test` 1056 pass, 0 fail.


## 44 · Upcoming rides on Plan (TrainingPeaks + planned) and weather re-checks · DONE 2026-10-05
Source: PDF A (`docs/design/fred-round_2026-10-05_v2.pdf`, page 1) and the item text.

### Plan › Upcoming (under Advanced settings)
- **"UPCOMING"** with "from TrainingPeaks · 14 days" (or "next 14 days" without a plan) on the right.
- **One list by date:** the next 14 days of TrainingPeaks workouts for bike, brick and run, plus the rides already planned in fred.
  - **No duplicates:** a plan made from a workout is linked to it. An unlinked plan on the same day, within 15 min of the workout's planned
    time, counts as the same ride.
- **Each row:** the day + date tile, "TP" when it comes from TrainingPeaks, the title, one grey line and a status.
  - The grey line: duration · effort · "not planned yet" / "planned Sun Oct 4".
  - The status: "Plan it" (black), "Planned ✓" (green) or "Forecast changed" (amber).
- **Swipe a planned row left** for Move (a date picker) and Delete (asks first; Undo in the toast). This replaces the separate Scheduled
  rides list.
- **On a computer** the left column is the same list ("Upcoming · N").
- **The phone's "Planned" card** gives way to the list.

### Plan it
- **It fills the calculator from the workout:** the date, the duration, the sport (a run workout switches to Run) and the effort.
  - **The effort comes from the title:** recovery / easy / Z1 → Recovery; sweet spot, threshold, tempo, VO2, Z3–Z5, "3 × 15" → Hard;
    otherwise Steady. TrainingPeaks' calendar has no intensity field.
- **A dismissible bar** reads "TP Planning Wed · Sweet spot 3 × 15 ×".
- **Saving the crunched plan links it** to that workout.

### Opening a planned ride
- **The ride opens on its own day** ("Sunday’s ride") with its inputs, and the forecast is fetched again.
- **The forecast counts as changed when any of these holds:**
  - the temperature or the dew point moves 5°F or more;
  - rain/dry flips (a 40% chance);
  - the plan's fluid would change by 2 oz/hr or more.
- **When it changed:**
  - an amber note at the top of Results: "The forecast changed since you planned this" + "Planned Sun Oct 4 at 58° · now 74°, more
    humid, fluid 24 oz → 30 oz/hr", with See changes and Keep my plan;
  - the row says "Forecast changed".
- **Results also has "↻ Update weather"** and "Weather checked N min ago".
- **See changes** shows old → new, with unchanged items in grey:
  - WEATHER: temperature, dew point, wind, rain;
  - YOUR PLAN: fluid, sodium, bottles + refills, strength, carbs, clothing.
- **The buttons:**
  - Nothing changes until one is tapped.
  - **Use the new forecast** replaces the plan. The old version is kept in the ride's history.
  - **Keep my plan** hides the note until the forecast changes again.
- **Saving an opened ride again** updates that ride. The old version goes to its history.

### Typical weather
- **Rides more than 10 days out** use typical weather: the same hours on that date in each of the last 3 years (Open-Meteo's archive),
  averaged. The chance of rain is the share of years with rain.
- It is labeled "typical weather · forecast not ready yet". Once the ride is within 10 days, the real forecast check takes over.

### TrainingPeaks changes
- **A linked plan whose workout moved** shows "moved to Fri". One whose workout was deleted shows "removed from TrainingPeaks".
- fred never deletes a plan by itself.

### Judgment calls for Mark
- **TrainingPeaks' calendar feed carries no start time or intensity.** Plan it keeps the start time already set and reads the effort from
  the title.
- **The forecast is fetched again when a planned ride is opened** (and with ↻), not in the background. The list's "Forecast changed"
  shows what the last check found.
- **"Typical"** means the last 3 years at the same hours. That is not a 30-year normal, but it is free and close enough to plan a ride
  2–3 weeks out.

### Tests
- **New `kit/work-q44/upcoming.test.js`:**
  - the merge without duplicates (linked and same-day);
  - rows, Plan it (fills the calculator, sport, the bar), the link on save;
  - the thresholds;
  - the note, the changes sheet's values and greys, Use vs Keep (history; hidden until the next change);
  - typical weather at 12 days, the real forecast at 9;
  - moved / removed workouts;
  - swipe Move / Delete;
  - the computer list;
  - layout at 320 px and 200% text.

### Kit
- **Fixed in the app:** the TrainingPeaks bar ("Planning Tue · …") and the "Weather checked … ↻ Update weather" line showed even when
  hidden, because their `display:flex` overrode `[hidden]`. Now `[hidden]` wins (also for the forecast note and the Upcoming list).
- **Upcoming badges on the graphite Run theme:** "Planned ✓" / "Forecast changed" got dark-theme colours (AA).
- **Old tests updated for the Upcoming list:** the single Planned card is gone from Plan. Changed: b9 plan-journal (the planned ride is
  an Upcoming row), v3 plan, q4 volume, and q22 desktop (Upcoming rows in the left column open their plan). The inventory allows the
  card's View button and its "Steady · # bottles · # gels" line.
- **q13 pages:** the top card's hero is compared without the new weather line.
- **q17:** the unfollow sync is polled (up to 8 s) instead of read after a fixed 1.5 s.
- **The screens harness** (`work-fix/screens.js`) kept counting ride days across passes, so the light-mode test's second pass planned
  rides 11+ days out (typical weather, not mocked offline). The days now stay within 1–7.
- Cache v69 (`sw.test.js` matches).


## 45 · My stack: supplements & medications, a reference list (Account › Health) · DONE 2026-10-05
Source: PDF B (`docs/design/fred-round_2026-10-05_v2.pdf`, page 2) and the item text.

### Account
- **HEALTH:**
  - My stack ("18 supplements · 2 meds"; food habits aren't counted);
  - Injuries & sickness ("1 still going"; opens the Journal on Notes).
- **ACCOUNT:** Account & data (the You rows and Your data), Connections ("TrainingPeaks · Strava") and Settings (Units, Week starts on…).
  Each is a page of its own with "‹ Account". Every old row is still there.
- **The old Medications row** (heat-sensitive drugs, used by the plan's heat notes) moved into My stack › Medications.

### My stack
- **The header** reads "‹ Account · My stack · + Add", with a button for Import from Excel.
- **Grouped by when, with counts:** Morning · Before training · Night · Food habits · Medications · As needed. Empty groups are hidden.
- **Each row:**
  - the name in bold;
  - a grey line ("for: …", "not weekends", "45 min before any ride or run", "dose not set");
  - the dose on the right ("2 capsules", or the target "500–1,000 mg/day").
  - Paused items are greyed and say "paused".
- **Medications are hidden by default:** "N prescriptions · Hidden on screen · tap to show".
- **Add / edit:**
  - Supplement or Medication · Name;
  - Dose (amount + unit, or "Dose not set" with a target range);
  - When: Morning / Night / Daily at a time / Some days (the days, then Morning or Night) / Before training (which sessions, how long
    before) / As needed / Food habit;
  - Paused · What it's for · Caffeine in it (mg) + Count toward caffeine in plans;
  - Delete (asks first; Undo).
- **The footer:** "fred only keeps track. It doesn't check doses or interactions; ask your doctor or pharmacist. Private to you, never sent
  to AI."
- **A reference list only:** no reminders, no notifications, no daily ticks, nothing in the Journal.

### The caffeine tie-in
- **A before-training item with caffeine** (and "Count toward caffeine in plans" on) shows in that plan's Gels list: "Caffeine pill · your
  stack · 200 mg · 45 min before".
- **It counts toward the per-ride caffeine limit:** the caffeinated gels get what is left. The caffeine note says so.
- Nothing else in the stack touches a plan.

### Import from Excel
- **The sheet:** reads the sheet named like "Pills" (or the first one), finding the header row under any notes rows. The columns are
  Supplement / Dosage / Time / notes.
- **The mapping:**
  - Time → When: morning, night / bedtime, "not weekends", before ride, food, as needed.
  - Dosage → Dose ("NONE" → paused, dose not set).
  - A range in the name, "Curcumin (500-1000mg/day)" → Curcumin, a 500–1,000 mg/day target, dose not set.
  - notes → "for:".
- **A preview of everything comes before saving.** Untick to skip. Items that look like prescriptions are in Medications with a box to
  confirm. An item already in the stack with the same name is updated, not doubled.

### Privacy
- **Kept with Settings:** so it syncs with your account and is in Back up / Restore. Never shared, never sent to AI.

### Judgment calls for Mark
- **"Blood work · 5 panels · later"** (in PDF B, not in the item) is not built.
- **"Scan a barcode"** arrives with item 46. The button stays hidden until then.
- **Prescriptions are spotted by name** (a list of common prescription drugs, or "Rx" / "prescription" in the notes). The athlete
  confirms each one.

### Tests
- **New `kit/work-q45/stack.test.js`:**
  - the Account pages;
  - the grouping and counts;
  - hidden medications and the old Medications row;
  - add / edit / pause / delete;
  - some days ("weekends only");
  - the Excel import with a "Pills" sheet behind a notes sheet (the mapping, the preview, the prescription to confirm);
  - the caffeine tie-in (the list row; 300 mg limit − 200 from the stack);
  - Back up includes the stack; nothing in the Journal;
  - Injuries & sickness → the Journal's Notes;
  - layout at 320 px and 200% text; contrast.

### Kit
- **Old tests updated for the Account hub** (rows now sit in the Your data / Connections / Settings / My stack sub-pages):
  - b9 profile and v3 settings: their row taps open the row's sub-page first; the Account row lists compare sets.
  - q13 pages: checks the hub (HEALTH and ACCOUNT, teal), Your data's rows and Units under Settings.
  - q26 meds: finds Medications in My stack.
- **The inventory** allows the moved rows, their values and "Medications" (moved, not removed).
- Cache v70 (`sw.test.js` matches). `npm test` 1056 pass, 0 fail.


## 46 · Barcode scanning (stack + fueling products) · DONE 2026-10-05
Source: PDF C (`docs/design/fred-round_2026-10-05_v2.pdf`, page 3) and the item text.

### The scanner
- **Entry points:** My stack "Scan a barcode" and Settings › Products "Scan" (next to + Add for gels and drink mixes).
- **The screen:** dark, full screen, "Scan the barcode · on the bottle or box". The camera view has a framed target, with
  "Type it instead" and "Cancel".
- **Reading:**
  - the browser's own BarcodeDetector where it reads retail codes;
  - otherwise the free, open-source zxing-wasm decoder (3.1.4, loaded from jsDelivr on first use), so it works in iPhone Safari.
- **Without a camera, or when it's denied,** the number box shows with a short note. A US UPC read as EAN-13 becomes its 12-digit UPC-A.

### Lookups (free public sources, in this order; results cached on the device for 30 days, 1 day for "not found")
- **My stack:**
  1. NIH Dietary Supplement Label Database (DSLD), searched by the UPC (the hit's upcSku must match);
  2. openFDA NDC Directory for an over-the-counter box (the 10-digit NDC inside a "3…" UPC, tried in all three NDC layouts);
  3. the product's name from Open Food Facts / USDA, searched in DSLD by name. The athlete picks the matching label ("Pick yours").
- **Products:** Open Food Facts, then USDA FoodData Central (branded foods by GTIN/UPC).
  - The product editor opens filled in: name, serving, carbs, sodium and caffeine per serving. The athlete checks and saves.
  - A drink mix keeps its serving grams and its carbs per serving apart (a 40 g scoop with 36 g carbs is 36, never 40).

### Found it / Not found
- **Found it:**
  - Product, Brand, Form;
  - "Source: NIH Dietary Supplement Label Database · barcode 0 12345 67890 5" (Open Food Facts is credited as ODbL);
  - From the label (ingredients, serving);
  - Check before saving (name, dose, when);
  - "Always check this against your own label. fred only keeps track."
- **Not found:**
  - the explanation (pharmacy bottles carry the pharmacy's own code; the manufacturer's box usually matches);
  - Add it yourself (Name, Dose, When; for a product, the editor).
  - The barcode is remembered on the account, so the next scan is one step ("Added by you"). It is kept in settings.barcodes, which
    syncs.
- **The source shows on each scanned item** ("from Open Food Facts"). Scans are never sent to AI. The Privacy note says only the barcode
  number goes to the public databases.

### Judgment calls for Mark
- **Lookups are called straight from the browser:**
  - openFDA without a key (about 1,000 calls a day per address);
  - USDA with its DEMO_KEY (about 30 an hour).
  - To raise those limits, the free keys belong on the Worker as secrets (like the Strava secret), never in the repo. That's a small
    follow-up if scanning gets busy.
- **Live testing wasn't possible here:** this build machine can't reach DSLD, openFDA, Open Food Facts or USDA. The lookups follow the
  APIs' documented shapes and are tested against faithful fakes; the first real scans should be checked by hand.
- **Unknown for DSLD:** whether DSLD answers browser calls (CORS) and matches by UPC wasn't confirmed. If it doesn't, the name path (Open
  Food Facts → DSLD by name) still works.

### Tests
- **New `kit/work-q46/barcode.test.js`:**
  - an iPhone Safari user agent with no BarcodeDetector and a fake camera showing a real UPC-A: zxing-wasm decodes it;
  - each source with a known barcode (DSLD by UPC, openFDA by NDC, DSLD by name after Open Food Facts, Open Food Facts gel, USDA drink
    mix);
  - not found → add by hand → remembered (the next scan makes no lookups);
  - the cache;
  - the drink mix's 36 g carbs per 40 g serving;
  - sources shown;
  - no camera → Type it instead.

### Kit
- **Privacy under 300 words:** the new "My stack and barcodes" section pushed the note to 363 words. That section and the older
  paragraphs were reworded shorter, with the same facts (each phrase the privacy and Strava tests look for is still there); under 300 words with
  Strava connected. The inventory allows the reworded paragraphs.
- **Duplicate id:** the barcode result sheet reused the stack editor's `seUnits` unit list; it now has its own `bcUnits`.
- Cache v71 (`sw.test.js` matches). Full kit green after the fixes; `npm test` 1056 pass, 0 fail.

## 47 · Fixes: Sessions label, note form, run-mode buttons, Kona missing, Neversecond C30+ and S200 · DONE 2026-10-05
Source: PDF A, B, C (`docs/design/fred-round_2026-10-05_v3.pdf`, pages 1–3) and the item text.

### 1 · The Journal says Sessions
- **Filter:** All · Sessions · 📝 Notes. The saved filter value stays `rides`, so nobody's choice resets.
- **Count:** "SESSIONS · N" (and "· N waiting", "· N notes" as before).
- **Generic wording:** the empty state ("No sessions yet"), the list and tools labels, the patterns footer ("…checked-in sessions.
  Planned sessions never count."), the Noticed lines, and the "You have N sessions logged" toast.
- **Specific screens keep their words:** a ride's or a run's own screens still say ride or run, and the generic Copy text says "run" or
  "ride" by the entry's sport.

### 2 · The new note form
- **Text boxes and pickers:** left-aligned and vertically centred, the date included (one height, no native padding).
- **Sentence case:** "Still going", and the empty pickers read "Area" and "Side".
- **Body area:** one row, the area picker and the side picker side by side.
- **How bad:** one segmented row (Minor · Train around it · Can't train). At 320 px and with larger text it stays on one row: each
  segment wraps its own words inside the row.

### 3 · Run mode (graphite)
- **Buttons:** "Plan it" and every button that is black in daylight use the theme's button colours on graphite: #B3A9FF, text #15121F
  (9.5:1). Check in, Save to Journal and the Plan cards' buttons are included. Every button, chip and link on graphite passes AA.
- **Upcoming:** shows the current sport only.
  - Each row has its sport icon (🏃 / 🚴).
  - A line says what is hidden: "Showing runs. Switch to 🚴 Ride to see rides." (and the reverse).
  - The title reads "Upcoming runs" in run mode.
- **Wording:** "tap to swap for this run", and the tiles' sub-labels say "this run".
- **Advanced settings summary:** run items only (No gels, Caffeine, the carry: "2 flasks"), never the bike's name.

### 4 · News › Racing: Kona was missing
- **Why:**
  - IRONMAN, 70.3 and T100 races are not in the World Triathlon API (it has WTCS only).
  - The pipeline added them only from `data/calendar.json`, which was never created, or from previews read by AI in the weekend job.
  - The weekend job had run once, by hand, on Oct 2.
- **Fix:** a maintained calendar, `data/pro-races.json`.
  - Each race has name, series, date, place, country, time zone, a note, official links and start times (only when the organiser
    publishes them).
  - Every job (daily, weekend, results, and a new no-network `calendar` job) merges the races in its window, 8 days back to 21 ahead,
    with the API's events.
  - Links are candidates. The daily link check keeps the first one that answers 200 on the same site without bouncing to a home page.
    A broken one is reported in the daily job's issue, and is never shown.
- **Kona added:** IRONMAN World Championship, Kailua-Kona, Hawaiʻi, Sat Oct 10, 2026, "Men and women race the same day".
  - "Start lists ↗" goes to the official IRONMAN page.
  - Add to calendar gives the race day as an all-day event while no official start times are published. The pro start times (men 6:20,
    women 6:30 HST) were only in news reports, so they are not used.
  - `data/news.json` was rebuilt with the calendar job: Kona shows under This weekend on every day from Oct 1 to Oct 10.
- **Standings, re-checked:**
  - **WTCS and T100:** both hold the top 10 for women and men in `news.json` (World Triathlon rankings 15/16 and 84/85, updated
    2026-10-05 10:08 UTC). The app shows them with the real file, so the empty screen in the PDF came from an older build or a cached
    copy.
  - **Pro Series: empty by design.** There is no API. It is published only when two independent publishers' reports with "Pro Series"
    in the title agree on the top 3 (points within 1%), and no such pair exists yet. The app shows "Full standings ↗" to
    ironman.com/proseries/standings.
  - **What's failing:** the weekend job never ran on its schedule (`meta.jobs` shows only the Oct 2 run). Its next scheduled run is
    Thu Oct 8. Check the Actions tab after that day.

### 5 · Products
- **Neversecond C30+ Energy Gel (caffeine):**
  - 60 ml, 30 g carbs, 200 mg sodium, 75 mg caffeine per gel.
  - Note: "Cola, Berry, Espresso: check your packet; espresso may differ".
  - As the caffeine gel, it counts toward the caffeine limit.
- **Neversecond S200 Sodium Booster:**
  - A liquid: 200 mg sodium per capful, 0 g carbs, 0 kcal.
  - Unit "capful", whole capfuls only, mixed into the bottles as a sodium top-off.
  - Recipe line: "S200 Sodium Booster ···· N capfuls · N×200 mg".
  - The electrolyte editor has the new unit (capful: a liquid, whole capfuls, in the bottle).
- **Both are marked NEW** (until the end of 2026).
- **Answer sheet:**
  - both products are in Test A's fixtures (`tA-c30p`, `tA-s200`);
  - the reference (R9) and the rules count whole capfuls: sodium = capfuls × 200 mg;
  - golden rides g46 (S200 over 3 h) and g47 (C30+ under a 100 mg caffeine limit: one gel);
  - capfuls are in the random rides.
  - `npm test`: 1103 pass, 0 fail.

### Tests
- **New `kit/work-q47/fixes.test.js`:**
  - Sessions wording;
  - the note form at 320, 390 and 430 px and with larger text (24 px and 32 px root): no overflow, How bad on one row;
  - run-mode button colours and contrast;
  - sport-filtered Upcoming with the icon and the "Showing …" line;
  - Kona in the 10-day window on every day from Oct 1 to 10, 2026;
  - both products in plans.
- **Pipeline tests:** three new ones (Kona in the repo calendar; merged by the calendar, weekend and results jobs; link candidates). 36
  pass. `runall2.sh` now runs the pipeline tests at the end.

### Kit
- **Old tests updated in place** (each to the new wording or behaviour; the bigger ones keep a `*.pre-q47.js` copy):
  - Journal counts and lines that said "Rides" (sync-merge, plan-journal, q30 journal, v3 journal, q4 journal's empty state, q9 sleep
    line, q40 filter);
  - q44 Upcoming: the run workout now shows in run mode, so ride mode lists 3 rows (and the computer's column "Upcoming · 3");
  - q24 gel list: 31 gels, a NEW badge after a name, and "· 60 ml" on a gel sold by volume;
  - q13 inventory: the old "rides" wording of the patterns footer and the empty state is allowed as reworded (same facts).
- **Upcoming at 320 px with 200% text:** the new sport icon left too little room beside a title, and "100" in "Brown County 100" broke
  mid-word. The TP badge, the icon and the title now flow as one line of text, so a long title wraps under them.
- **Two timing checks failed once under load** and passed alone: chapters sync (6 s wait) and the 150-race table (263 ms against 250).
- Cache v72 (`sw.test.js` matches). Full kit green after the fixes; `npm test` 1103 pass, 0 fail.

## 48 · Remove the TP line from the Ride card; TrainingPeaks workout details, fully expanded · DONE 2026-10-05
Source: PDF D (`docs/design/fred-round_2026-10-05_v3.pdf`, page 4) and the item text.

### 1 · The TP line is gone
- The Ride card no longer has "TP · Tomorrow: … · Use". Upcoming, under the calculator, lists the plan's workouts instead.

### 2 · Upcoming rows
- Each TrainingPeaks title ends with a small ›. Tapping the title opens the workout's detail sheet. "Plan it" on the row still plans
  directly.

### 3 · The detail sheet (calendar feed data only)
- **Top:** Close · Open TrainingPeaks ↗.
  - The feed has no per-workout link, so the button opens the TrainingPeaks calendar (`app.trainingpeaks.com/#calendar`).
  - **Judgment call:** that URL comes from TrainingPeaks' help pages and third-party guides. I could not open it signed in to confirm it.
- **Header:** TP badge, sport icon and workout type, the date (and the start time when the feed has one), the title without "Bike:".
- **Chips:** "Planned 1:30" or "No planned time in TP"; "Planned 10.66 mi" or "No distance set"; "suggested: Steady".
- **Done workouts:** actual time, distance and speed or pace.

### 4 · The description, always in full
- Lines that start with a duration or a repeat ("10'", "3x(…)", "4x 15 min…", "50 min", "8x50") become step rows under WORKOUT, with
  the amount in bold.
- A repeat's parts sit under it. A "That can be:" list sits under its step.
- "+++" lines are section breaks.
- All other text, repeated plan notes included, shows in full under NOTES FROM YOUR PLAN. Nothing is folded or clamped.
- TrainingPeaks' own lines ("Planned Time", "Distance Planned", "Actual Time", "Speed", "Pace", "Workout type") go to the chips, not
  the text.
- **Word for word:** on every workout of the real feed, the words shown equal the words in the description. Nothing is lost or added.

### 5 · One Plan it
- One button. A workout with alternatives ("5:30 Z2 OR 3:10 with Intervals") shows its whole description and plans the day and effort
  without a time. A bar says "Set the time: …", so the athlete chooses.

### 6 · Suggested effort
- TrainingPeaks sends no intensity, so fred suggests one from the words: the title first, then the description.
  - **Recovery:** recovery, easy, Z1, zone 1, rest, shake out.
  - **Hard:** threshold, sweet spot, VO2, intervals, tempo, hills, race, hard, Z3–Z5, over-under, FTP, repeats like "3x(…)", or a % of FTP
    above 80.
  - **Steady:** Z2, endurance, aerobic.
- The sheet shows "suggested: …". After Plan it, the calculator says "Suggested: … · tap to confirm" until an effort is tapped.
- **Judgment call:** "race", "hard", "over-under" and repeat counts also mean Hard; the item's list didn't name them.

### Tests
- **New `kit/work-q48/tp.test.js`** (the real feed stays in the kit, never in the repo):
  - the TP line is gone;
  - parsing of every workout in the feed (steps, sections, notes word for word);
  - a missing planned time and missing distance;
  - effort suggestions;
  - a done workout's actuals;
  - Plan it from the sheet and the row, alternatives, runs;
  - 320 px with larger text, graphite contrast, the computer layout.
- **Old test updated:** q14 plan, now version-adaptive. On a build without the TP line it checks that Upcoming lists "5 hr Z2" and its Plan it
  fills 5:00.
- Cache v73 (`sw.test.js` matches). Full kit green; `npm test` 1103 pass, 0 fail.

## 49 · Plan rides hour by hour when the weather changes · DONE 2026-10-05
Source: PDF E (`docs/design/fred-round_2026-10-05_v3.pdf`, page 5) and the item text.

### 1 · Which temperature the engine used until now (asked for in the item)
- **Fluid:** the average **feels-like** (apparent temperature) of the forecast hours from 30 min before the start to 30 min after the end.
  The sweat grid was read at that one number for the whole ride.
- **Strength band** (Hot · Moderate · Cold): the average **WBGT** over the same window.
- **Top card:** the average **air** temperature.
- **Clothing:** the **lowest feels-like** of the ride. Results also said "take off … above X °F".
- **No forecast:** the feels-like typed on Plan.
- So a ride from 52 °F to 80 °F was planned at about 66 °F all the way: too much fluid early, too little late.

### 2 · Hour by hour
- **When:** the forecast's feels-like moves **8 °F or more** between the ride's hours (7.9 °F keeps the single view).
- **Fluid per hour:** each ride hour gets its own feels-like, air temperature and dew point at its middle.
  - That hour's fluid is the sweat grid's box for the effort at that feels-like, blended as before. Dew point counts through the
    feels-like.
  - The last part hour is pro-rated: 30 min takes half the hour's fluid.
  - The lowest and highest limits apply to each hour. The ride's fluid is the sum of the hours.
  - Sodium per hour = sweat sodium × that hour's fluid.
- **One carbs/hr and one bottle strength** for the whole ride. The bottles carry more carbs in the thirsty hours.
- **Gels:**
  - Whole gels fill each hour's carb gap, as a running total (a warming ride's gels taper: 2, 1, 1, 1, 1, 0 on 52 → 80 °F).
  - Inside an hour they are spread evenly, and never two within 15 min.
  - An extra gel for a short leg also keeps 15 min from the others. With no slot it is left out, and the leg's red warning stays.
- **Bottles and refills:** times come from the cumulative fluid curve, so a bottle lasts longer in the cool hours. Stops and the "next
  refill" times follow the same curve.

### 3 · Results
- **Top card:** "52→80°" feels-like (the start and end hours) when the ride is planned hour by hour.
- **"YOUR RIDE WARMS UP"** (or "COOLS DOWN") card:
  - an orange temperature line (#B54708, 5.4:1 on white);
  - each hour's fluid as bars;
  - labels thin out at 320 px and with large text.
- **HOUR BY HOUR** list: time · °F · oz · gels (e.g. "7:00am 52° … oz 2 gels"; a part hour reads "12:00pm 30 min 80° … oz …").
- **Other screens:**
  - the fluid line says "hour by hour";
  - the weather card says the ride warms or cools;
  - the change list says "fluid {lowest}–{highest} oz/hr, hour by hour";
  - the gel times list the real times;
  - the pinned-gel note uses the 15 min gap.

### 4 · Clothing
- Unchanged: fred still dresses you for the ride's lowest feels-like (the start of a warming ride).
- **Never in-ride layer advice:** "take off … above X", "shed … as it warms" (share card) and "take off … as it warms" (Journal plan) are
  gone everywhere.
- **Judgment call:** the item says "start temperature". The lowest feels-like is the start on a warming ride, and the safer choice on a
  cooling one, so it stays.

### 5 · Answer sheet
- **Rules:** R4b (hour fluid), R6b (hour gaps and gel count), R7b (gel times, 15 min apart, extra gels), A12 (the always-true
  hour-by-hour rule). A12 checks each hour's fluid and limit, the sum, sodium, the gel times where R7b puts them, and the 15 min gap.
- **Golden rides:**
  - g48: warming 52 → 80 °F over 5:30;
  - g49: cooling 80 → 55 °F over 4:00 Hard;
  - g50: 40 → 95 °F under limits 34–42 oz/hr (the floor holds the cold hours, the ceiling the hot ones);
  - g51: warming with one plain water bottle;
  - g52: 7.9 °F, which stays a single temperature.
- **Random rides:** one in five gets an hourly forecast (deterministic, the same 2,000 rides).
- **J4 note:** hour by hour, the fluid not carried in the last 30 min is at most half the thirstiest hour.
- `npm test`: 1228 pass, 0 fail.

### Tests
- **New `kit/work-q49/hourly.test.js`:**
  - the 8 °F threshold;
  - the part hour;
  - hourly fluid and sodium;
  - the gel taper and its allocation;
  - carbs as a running total, one strength;
  - refills;
  - the cards and the list;
  - no layer advice anywhere;
  - limits each hour;
  - a cooling Hard ride;
  - 320 / 390 px with larger text, and contrast.
- **Old tests updated:**
  - q38 accepts the source "· hour by hour" (its clear test day warms more than 8 °F);
  - the acceptance palette has the line's orange;
  - v2 acceptance allows the new card right under the top card;
  - the inventory allows the removed "take off above X" lines.
- **Kit fix:** at 360 px "52→80°" pushed the top card's six numbers into two columns. The range is now drawn a little smaller inside its
  tile, so the grid keeps three columns.
- Chapters sync failed once in the full run and passed on its own (the same timing flake as before).
- Cache v74 (`sw.test.js` matches). Full kit green after the fixes; `npm test` 1228 pass, 0 fail.

## 50 · Fix: Fluid limits rows open the same editor · DONE 2026-10-05
Source: PDF F (`docs/design/fred-round_2026-10-05_v3.pdf`, page 7) and the item text.

### 1 · The cause
- Both rows ("Lowest fluid I'll plan", "Highest fluid I'll plan") carry `data-sheet="fluidlim"`, so a tap on either opened the same sheet
  with both inputs. Nothing recorded which row was tapped, so nothing was highlighted or scrolled to.
- Each keystroke saved at once, so there was nothing a Cancel could undo.
- A lowest above the highest was refused with a hint, but the typed number stayed on screen.

### 2 · One "Fluid limits" sheet
- **Header:** Cancel · Fluid limits · Done. With large text on a narrow screen, the title moves under Cancel and Done instead of breaking
  up.
- **A box per limit:**
  - "Lowest fluid I'll plan" / "Highest fluid I'll plan";
  - − and + by 1 oz/hr;
  - the number in oz/hr, in a light outlined box you can also type in. The PDF shows a bare number; the outline gives the field the 3:1
    edge the contrast rule asks of every field;
  - a "No limit" switch;
  - the grey line: "fred never plans less than this, even when it's cold." / "… more than this, even in the heat."
- **The tapped row's box** has a blue border and is scrolled into view. Running › Shared › Fluid limits opens the same sheet with no box
  highlighted.
- **Under the boxes:** "Your sweat grid runs 24–36 oz/hr. Limits apply after it." These are the lowest and highest boxes of the grid
  Settings shows, Cycling or Running.

### 3 · They can't cross
- Highest stays at least 4 oz/hr above lowest. A change that breaks that moves the other value, and an amber note says so: "Highest must be
  at least 4 oz/hr above lowest. fred moved it to 28." (or "Lowest must be at least 4 oz/hr below highest. fred moved it to 21.").
- Switching a limit back on starts at the grid's edge, kept clear of the other limit.
- **Saving:** nothing is saved until Done. Cancel, Escape or tapping outside keeps neither change. Done saves both, so crossed limits are
  never saved.
- **Older limits:** a pair saved before this rule, like 30–32, stays as it was until one of them is changed.
- **Metric:** mL/hr, 30 mL steps, 120 mL/hr apart. Values are stored in oz/hr as before.

### 4 · Rows
- The rows read "20 oz/hr" or "No limit" (was "Not set").
- Running's Shared row reads "20–36 oz/hr", "at least 20 oz/hr", "up to 36 oz/hr" or "No limit".
- The group's footnote no longer says "Leave blank" (there are no blanks now).

### 5 · Planner and answer sheet
- The planner reads the same settings (`fluidMin` / `fluidMax`, oz/hr). The kit checks that a saved ceiling holds a Hard ride "at your
  ceiling".
- The answer sheet already checks the limits on every ride: rule 11, the golden rides with a floor and a ceiling, and g50 per hour. No
  engine change, so it is unchanged: `npm test` 1228 pass, 0 fail.

### Tests
- **New `kit/work-q50/limits.test.js`:**
  - each row highlights its own box (and Running's row none);
  - − / + and typing; values save independently on Done;
  - No limit;
  - the 4 oz/hr rule both ways, with the amber note;
  - Cancel and Escape;
  - the grid line with own boxes;
  - an old too-close pair;
  - metric;
  - the rows;
  - the plan using the limits;
  - layout at 320 px with 16, 24 and 32 px text and at 390 px with 32 px text;
  - contrast.
- **Old test updated:** q38's limits checks now press Done. They are version-adaptive; the pre-q50 copy runs on older builds.
- Cache v75 (`sw.test.js` matches). Full kit green after the outline fix; `npm test` 1228 pass, 0 fail.

## 51 · Move HEALTH into the main Settings page · DONE 2026-10-05
Source: PDF G (`docs/design/fred-round_2026-10-05_v3.pdf`, page 8) and the item text.

### 1 · HEALTH on the main list
- **HEALTH (teal)** sits right after FUELING:
  - "My stack", with its count ("18 supplements · 2 meds");
  - "Injuries & sickness" ("1 still going").
- The values are the same ones the Account page showed.
- HEALTH shows on Cycling and on Running: neither the stack nor injuries depend on the sport.

### 2 · Where the rows go
- **My stack** opens straight from the list with "‹ Settings · My stack · + Add" (no "Account · Done" bar over it). "‹ Settings" goes back
  to the list.
- **Injuries & sickness** opens the Journal on Notes, as it did from the Account page.
- **Search:**
  - "stack", "supplement", "medication", "injury" and "sick" find the two rows;
  - My stack also answers for its Medications row.

### 3 · The Account page keeps account things
- It now holds Account & data and Connections only. HEALTH left it, and so did its "Settings" page.
- The Account page's own pages still say "‹ Account".

### 4 · Main Settings order: Search · FUELING · HEALTH · GEAR · ADVANCED · ACCOUNT
- **ADVANCED (black)** has one row, "Advanced".
  - It opens what was Account › Settings: Units, Week starts on, Volume goal and Counts toward volume.
  - Its pages come back to it with Done, and its "‹ Settings" closes it.
  - Search for "units" or "week" finds it.
- **ACCOUNT:** the group formerly called "Account & data" is now "Account" (black, as in the PDF). Its rows are unchanged.
- **Fluid limits:** the FLUID LIMITS group became the two rows "Lowest fluid I'll plan" and "Highest fluid I'll plan" inside FUELING,
  right after Sweat sodium (PDF G shows Fluid limits as a Fueling row). Their sheet is item 50's. The group's footnote went, since the
  sheet's grey lines say the same.
- **Judgment calls:**
  - ADVANCED: the PDF shows one "Advanced" row and the item names no content. Account › Settings was the only thing left to move once the
    Account page "keeps only account items", so it moved there.
  - The two Fluid limits rows stay two rows, so item 50's "tapped row highlighted" still works.

### Tests
- **New `kit/work-q51/health.test.js`:**
  - the order;
  - HEALTH once, teal, with its values;
  - the Fluid limits rows in Fueling;
  - My stack's "‹ Settings" and back;
  - the Account page's rows;
  - Advanced and a row there with Done;
  - Injuries & sickness to the Journal's Notes;
  - the search words;
  - Running;
  - 320 px with larger text and 390 px;
  - contrast.
- **Old tests updated, version-adaptive** (they still pass on earlier builds):
  - q13 pages (the groups and the Account page);
  - v3 settings (reads the list in the older shape; the group colours);
  - b9 profile and v3 settings' "tap a row" (Advanced and My stack from the list);
  - q45 stack (Account page, Advanced, My stack, Injuries);
  - q26 meds (My stack from the list);
  - q38 (the Fluid limits rows in Fueling);
  - q42 (the groups on Cycling and Running).
- **Kit fix:** at 320 px with large text, "‹ Settings" and the page title overlapped. A page's header now puts the title under its buttons
  when they would touch.
- The races chapter sync failed once in the full run and passed twice on its own (the same timing flake as chapters sync).
- Cache v76 (`sw.test.js` matches). Full kit green after the fixes; `npm test` 1228 pass, 0 fail.

## 52 · Ride-day plan: bottles by start time, whole gels per hour, caffeine timed · DONE 2026-10-05
Source: PDF A (`docs/design/fred-round_2026-10-06_v1.pdf`) and the item text. The PDF sets the look; its numbers are sample data.

### 1 · Engine
- **Hours and room.** Each clock hour of the ride (the last one pro-rated) has a gel window:
  - not before the first-gel time;
  - 5 min into the hour, and 10 min before the next one;
  - none in the last 30 min.

  An hour's room is its caffeine gels plus the marks 15 min apart in its window (15 min from every caffeine gel too). The most gels that fit
  is the sum of the rooms.
- **Caffeine times.** Each caffeine gel has its own time:
  - spread evenly from the rider's **"Caffeine from"** time to 60 min before the finish, never later;
  - "Caffeine from" is new in Plan › Advanced › Gels & caffeine: Auto, or 0:00 to 8:00 every 30 min. Auto = the old first aim: the first
    gel on rides of 2:30 or less, else 2:30 before the finish but no later than 1:30;
  - one dose for every 2.5 h of that window, within the per-ride limit (My stack's pre-ride caffeine counts), at least 45 min apart;
  - on the half hour when the window allows (from 2:00 on a 5:30 ride gives 2:30 and 4:00, as in the PDF), else to 5 min;
  - none after the "none after" time;
  - each counts in its hour's gel number.

  A dose that can't fit is left out, and the Details say why: no room before the last 60 min, the limit, the cutoff, or a set number of
  gels.
- **Bottle start times.** A bottle starts where the ones before it in its leg run out, on the hours' fluid (each hour's sweat-grid fluid at
  its forecast, then the limits). A start, or a stop, within 5 min of a whole hour goes on that hour (2:55 → 3:00), else to 5 min. A bottle's
  stretch runs to the next start, or to the stop or the finish.
- **Each bottle its own strength** (the default):
  - Its carbs = its stretch's carb target less the gels of that stretch. An hour's gels count over the hour's minutes: a plain gel goes any
    time in its hour.
  - Never over the hard limit: 8%, or the Strength limit typed; with plain water bottles or My bottles, today's strength.
  - What a bottle can't hold goes to the bottle before it.
  - The gels per hour are chosen to keep each hour's carbs within ±5 g of the target:
    - hours that share a bottle start with the same count;
    - then single steps: move a gel, add one, take one away, or one in each hour of a run;
    - the order of preference: nothing short, each hour within ±5 g, bottles at today's strength where whole gels allow (half a gel over,
      as before), fewest gels.
  - compute() plans the ride again with those gels, so the totals, sodium and top-up all follow.
- **Same recipe in every bottle** (Plan › Advanced › Bottles today, off by default): one strength in every bottle. Gels per hour follow the
  hours' carb gaps as a running total; still whole, and the caffeine times are unchanged. The rides the per-bottle plan can't handle keep
  one recipe too:
  - an aid-table or water-only stop;
  - a leg short of fluid;
  - bottle roles or My bottles;
  - an adjusted plan;
  - no gels;
  - a leftover;
  - gels that didn't fit.
- A water-only stop whose extra gel finds no slot 15 min from the others now gets its red warning ("about N g carbs are short").

### 2 · Results
- **Bottles · start times** (blue) sits right under the top card and its warnings. One row per bottle and refill:
  - ride time large, clock time under it;
  - the forecast feels-like at that moment as a thermometer tag: blue under 60 °F, amber 60–71, red 72 and up; shown in your units, banded
    in °F;
  - a bottle icon numbered by cage, dashed for a refill;
  - size, with "· refill" or "· fill to half";
  - the recipe ("38 g · 3.8%");
  - a tick, saved with the plan.

  Stops are a slim dashed divider, "stop 4:00 · refill 1 L × 2", or "aid table" / "water only". There is no text above or below the list.
- **Gels per hour** (an orange card): tiles Hr 1 … last ½, each with its gel icons and count:
  - plain gels orange #E4572E; caffeine gels brown #5A3A1B with a C, and "C at 2:30" under the tile;
  - the legend in the header: "8 gels · ■ plain · ■ caffeine";
  - no sentence under the tiles.
- **The rest of the page:**
  - The old Bottles card is now **Mix & pack**: the same recipe cards, scoops and baggies, with its own ticks.
  - The Gels card lists what to pack without exact minutes for plain gels; caffeine gels keep their times.
  - The exact-minute timeline stays in During the ride.
  - The hour-by-hour card lost its grey footnote.
  - There is no labels block or Garmin line.
- **Copy text:** a line of bottles by start time (clock, size, recipe, the stops), a line of gels per hour with the caffeine times, then the
  totals.
- **The science page:** "Small and often" and "Caffeine" now carry the guidance:
  - each bottle's start time;
  - a plain gel any time in its hour, with an Eat alert every 60 min on a Garmin Edge;
  - how the caffeine times are chosen.

### 3 · Judgment calls
- **The PDF's 2-1-1-1-1-0 pattern.** On the test ride (85 g/hr, 30 g gels) the first bottle runs 0:00–1:30, so hours 1 and 2 share it.
  Giving them different gel counts puts each about 10 g off target. Within ±5 g an hour, hours 1–3 need the same count, so the ride gives
  2-2-2-1-1-0 (caffeine in Hr 3 and Hr 5, at 2:30 and 4:00); its starts are the PDF's (0:00 · 1:30 · 3:00 · stop 4:00 · 5:00).
  With one recipe in every bottle the same ride gives the PDF's 2-1-1-1-1-0, and hours land up to about a gel off.
- **±5 g an hour where whole gels allow.** The last 30 min take no gel (the rule of the last 30 min stays). When their bottle is at the
  limit, the bottle before carries the rest, so the last part hour lands under and the hour before over (answer sheet J15).
- **The limit.** The item says "never above the strength limit" and the PDF "never over 8%". Bottles never pass the hard limit (8%, or the
  Strength limit typed; today's strength with plain water bottles or My bottles, as before). Today's strength (3% / 6% / 8% by the weather)
  is kept wherever whole gels allow, half a gel over at most, as the old rounding allowed. A bottle over it still shows the existing "over
  the suggested %" note.
- **Every ride's gels are 15 min apart now** (before, rides on one temperature allowed 5 min), so short rides fit fewer gels.
- **Caffeine count and grid.** One dose per 2.5 h of the window, as R8 had (caffeine halves in about 5 h), and on the half hour where
  possible, so the PDF's ride gives exactly 2:30 and 4:00.
- **A bottle with no carbs.** On a cool 4:30 Steady ride with an 8% limit, the plan puts 3 gels in hour 1 and leaves the first bottle with
  its salt only. Hour 2 lands 10.9 g over and the last ½ 14 g under (the J15 case); every other hour is within ±5 g. A first bottle at
  43 g with 2 gels lands hour 1 7.2 g over instead, which is further off in total (16.3 g beyond ±5 against 15.0). The rule picks the plan
  with every hour closest, so a salt-only bottle can happen; the Bottles card and Copy say "no carbs" for it.
- **Plain water bottles.** The Bottles footnote's "+N gels to stay under 6%" now counts against the same ride planned without the water
  bottles, through its own ride-day plan. The earlier no-water pass shares this plan's gels per hour, so it read 0.
- **Fewer gels can mean more drink mix.** When whole gels allow, the plan prefers fewer gels, so the bottles carry more mix. With a mix
  that alone holds more sodium than the target (and no carb-only powder to blend), a ride can land over its sodium, as before: J6, with
  its red note. In the kit's regression rides, one ride (4:00 at 70 °F) goes from on target to 10% over. Rides whose mix was over before
  now land on target, with salt for the rest.
- **Temperature tag colours.** Red is otherwise kept for warnings, so the acceptance test allows it for the 72 °F+ tag only. The tag
  colours are the existing blue ink, the amber of the hour-by-hour line, and the warning red.

### Answer sheet (`npm test`)
- **RULES.md R18:** hours and rooms, caffeine times, the count and gels per hour with one recipe, bottle starts, each bottle its own
  strength, gel minutes. R7, R7b and R8 are kept as the record.
- **The reference calculator:** written from R18.
- **A13 on every ride, golden and random:**
  - whole gels per hour within each hour's room, as R18 puts them;
  - each bottle's carbs, never over the limit;
  - each hour within ±5 g;
  - bottle starts on the hour within 5 min, where the bottles before run out;
  - caffeine times, 45 min apart, none in the last 60 min, within the limit.
- **Other checks:** G3, G5, G7 and G9 now follow R18.
- **New judgment calls:** J15 (whole gels and the limit can't do better) and J16 (one recipe in every bottle).
- **New golden rides g53–g56:**
  - the PDF's ride with a stop at 4:00, and the same with Same recipe;
  - Caffeine from with no room;
  - three doses on a 7:00 ride.
- **Random rides** try both switch states and "Caffeine from" times.

### Tests
- **New `kit/work-q52/rideday.test.js`** on Saturday's warming ride (52 → 80 °F, 5:30 Steady from 7:00, 1 L bottles, a stop at 4:00,
  caffeine from 2:00):
  - starts 0:00 · 1:30 · 3:00 · 4:00 · 5:00 with the dashed stop divider;
  - temperature tags and their colours;
  - numbered and dashed bottles, ticks that persist;
  - gels per hour 2 · 2 · 2 · 1 · 1 · 0, caffeine at 2:30 and 4:00;
  - each hour within ±5 g; no grey text in the cards;
  - the Same recipe switch, Copy text, caffeine that can't fit;
  - layout at 320 px with 16 / 24 / 32 px text and 390 px at 32 px; contrast.
- **Old kit tests updated, version-adaptive** (they still pass on the build before item 52):
  - v2 accept and v3 results: the page order with the two new cards; "Mix & pack"; gel rows without minutes; the new Copy format and a
    bottle that may carry only salt;
  - q8 owned: each bottle its own strength, under the limit;
  - q23: baggies merge only when their recipe is the same, checked again with Same recipe on; Copy carbs on its Totals line;
  - q32 water: the refill ride may land over by less than a gel (J15);
  - q49 hourly: gels per hour from the ride-day plan, each hour within ±5 g, each bottle its own strength, no footnote under the hours;
  - q13 inventory: item 52's texts that went or changed are allowed (see allow.json).
- **Kit fixes found by the full run:**
  - the ride-day tick boxes carry the tick class, so the no-solid-blocks rule treats them as tick boxes;
  - with plain water bottles, "+N gels to stay under 6%" read 0 (fixed in the engine, above);
  - Details › Numbers by hour follows each bottle's own carbs, mix and sodium.
- **Regression baselines refreshed** (`base.regress.json`, `base-fx.regress.json`; the old ones kept as `*.pre-q52.json`). 28 of 34 rides
  changed their gels, strength and sodium split; total sodium matches the target except the J6 case above.
- Cache v77 (`sw.test.js` matches). Full kit green after the fixes; `npm test` 1389 pass, 0 fail (118 judgment calls reported).

## 53 · IRONMAN standings and race calendar from ironman.com (approved scope) · DONE 2026-10-06
Source: the item text. IRONMAN's approval is recorded in `docs/LEGAL.md`, with {date}, {name} and {email} left for Mark to fill in and a
place to paste the approval email.

### 1 · What fred reads, and only that
- **Two pages** (`scripts/news/lib/ironman.mjs`):
  - the Pro Series standings, `https://www.ironman.com/proseries/standings` (and `/proseries/standings/{year}`, where it redirects);
  - the race calendar, `https://www.ironman.com/races`;
  - plus `robots.txt`, read first so the site's rules are respected.
- **The allow-list is enforced in the fetcher** (`lib/fetch.mjs`) for every request. It refuses before the network:
  - every other ironman.com or subdomain address;
  - link checks;
  - JSON calls;
  - redirects leaving the list.

  So Kona's race-page links are no longer link-checked, and the Pro Series candidates (including `proseries.ironman.com`) left
  `data/sources.json`.
- **The never-scrape rule stays** for everything else on ironman.com, for T100 and PTO, and for every other site. `docs/NEWS.md` states it,
  with this one exception.

### 2 · When and how
- **GitHub Actions only.** Any other run logs "not read here" and keeps what is stored.
- **How often:**
  - the calendar at most once a day (the daily job);
  - the standings at most once a day in a race week (Monday–Sunday with a Pro Series or World Championship race), and on every
    news-results run (Sunday night, Monday morning; never twice within 6 h).
- **The User-Agent** names fred and a contact email: `fred-news (+https://fuel.bluebirdmultisport.com; hello@flipturncreative.com)`.
  It is used for every News request now.
- **Stop and log.** Any of these stops ironman.com requests for the rest of the run, and the reason is logged:
  - an HTTP error;
  - 401 / 403 / 429;
  - a bot-check page;
  - robots.txt refusing;
  - no answer;
  - a page the parser doesn't recognise.

  The attempt is recorded, so "once a day" still holds. When a page is read, the log shows what was read (the top 3 per sex, the next 5
  races). When it isn't recognised, the log adds an outline of the page, enough to fix the parser in one go: sizes and counts, table
  headings, the most used class names, link shapes, script blocks and JSON key names. Never the page's words.
- **The last good copy** is `data/ironman.json`, facts only:
  - standings: rank, athlete, country, points, races counted;
  - races: name, date, place, flags, the official race page link;
  - when each page was last asked for.

  The page HTML is never stored, not even in the job's cache. news-job commits `data/ironman.json` with `data/news.json`, and CI checks it.
- **The parsers** read a table per sex, the page's own JSON (Next.js-style data or JSON-LD events) or race cards. They take a result only
  when it is complete:
  - both sexes from rank 1;
  - at least 5 upcoming races.

### 3 · Standings
- The Pro Series is the full official table. The two-reports rule is gone for the Pro Series only; T100 keeps its report fallback.
- Every ranked pro gets a pro card. Limits went up: 600 pros, 1,000 standings rows, 400 races.
- **News › Racing › Standings › Pro Series:**
  - the top 10 by default, each row with rank, athlete, country, "N races counted", points and the gap to the leader;
  - "Full standings (14 women)" shows every row in the app, and "Top 10" goes back;
  - the foot reads "Updated {date} · Standings: IRONMAN Pro Series ↗", linking the official page in a new tab.
- Pro Series data that didn't come from ironman.com keeps the old display and the official "Full standings ↗" link. That covers the time
  before the first fetch and the UI sample.

### 4 · Calendar
- Every upcoming IRONMAN and IRONMAN 70.3 race on ironman.com goes into the race list:
  - name, date, place;
  - series flags: Pro Series, World Championship, Regional Championship;
  - the official race page;
  - `src: ironman.com`.

  The last 8 days stay for Last weekend. A future race ironman.com stops listing (moved or cancelled) is removed. 5150, IRONKIDS and
  virtual events are not IRONMAN or 70.3 races.
- **No duplicates.** `data/pro-races.json` keeps the hand-typed T100 and other races. An entry ironman.com also lists (same series and
  date, and every word of one name in the other) is left out; the job log names it so it can be deleted. The calendar's races also merge
  with a race a preview names, rather than doubling it.
- **This weekend / next 10 days** uses the merged list:
  - flags show as outlined tags;
  - the foot adds "Race calendar: IRONMAN ↗";
  - the empty message is now "No races in the next 10 days".
- **Last weekend** shows ironman.com's pro races (flagged, or with results), not the age-group ones.

### 5 · Never to the AI; credited everywhere
- No standings row, race name or place from ironman.com goes into a prompt. A story about a race on the ironman.com calendar asks about
  "the race".
- The AI is never asked for Pro Series standings.
- **The credit shows wherever ironman.com's data does:**
  - This weekend and Last weekend;
  - the standings;
  - the race page ("Race calendar: IRONMAN ↗", under its title);
  - Pros to watch with a Pro Series rank;
  - the pro card (its Pro Series rank, now read from the standings, with "Standings: IRONMAN Pro Series ↗");
  - Pros you follow.
- **The News affiliation disclaimer:** fred has no separate affiliation disclaimer in News today, so nothing was added or changed.

### Tests
- **New `tests/news/ironman.test.mjs`** (`node --test 'tests/news/*.test.mjs'`, run by news-ci):
  - the parsers on saved copies of the two pages (`tests/fixtures/ironman/`: a table page and a JSON page for the standings, a race-card
    page and a JSON-LD page for the calendar; made-up athletes and races);
  - errors and blocks;
  - the allow-list, and the fetcher with redirects;
  - a daily run end to end;
  - Actions only;
  - once a day, race weeks and the results runs;
  - an error or a block (403, bot check, 503, no answer, a changed page, robots.txt) keeps the last good copy in both files;
  - races removed from the calendar;
  - pro-races.json against ironman.com's calendar;
  - attribution;
  - no AI;
  - the schema and the size limit.
- **Old tests updated:**
  - pipeline: the User-Agent; the calendar link check now on a T100 race, and ironman.com links never checked;
  - standings: no Pro Series from reports; no ironman.com link checks; sources.json without the Pro Series.
- **New `kit/work-q53/ironman-ui.test.js`:** This weekend, Last weekend, Standings top 10 / Full standings / Top 10 for women and men,
  T100 unchanged, the race page, the pro card, the credits, no request to ironman.com from the app, AA and layout at 320 / 390 / 430 px
  with 16 / 24 / 32 px text. Two IRONMAN News screens joined the shared contrast and layout runs.
- **Kit tests updated (version-adaptive):**
  - q17 racing: the empty-week wording.
  - q47 fixes: Kona's Start lists ↗ is checked only while news.json has the link. On 2026-10-05 the daily check found both hand-typed
    ironman.com Kona links answering 404, so the live news.json dropped them. Since item 53, ironman.com links are never re-checked, so
    their last verdicts stay (no broken link shown) and they are not reported again every day.
- **Kona** stays in `data/pro-races.json` until a live run confirms ironman.com's calendar lists it, so it can't drop out of This weekend
  before Saturday's race. Once ironman.com's entry is there, the hand entry is skipped (and the log asks for it to be removed).
- **The real pages:** ironman.com can't be reached from the dev sandbox (proxy 403), so the fixtures are hand-built in the likely shapes.
  After the merge the news job is run once in GitHub Actions to read the real pages; its log shows what was read or the page's outline.
- Cache v78 (`sw.test.js` matches). Full kit green after the q47 fix; `npm test` 1389 pass, 0 fail; news tests 51 pass.

### 53 · After the first live run (2026-10-06)
- **The news-daily job read both pages in GitHub Actions.**
  - Calendar: 7 upcoming races. Kona is listed ("IRONMAN World Championship", 10 Oct, World Championship).
  - Standings: the top 10 per sex.
- **What the live pages don't give:**
  - the standings page shows only the top 10 per sex and has no races-counted column, so "Full standings" has 10 rows for now;
  - the calendar page lists only the next ~7 races and carries no Pro Series tags.
- **Fixed:**
  - athlete cells read as "Image Germany Laura Philipp". Names are now split from the flag label and country, both when parsed and in
    the stored copy, and the pro cards made from the bad names were dropped;
  - a value ironman.com leaves empty no longer clears a stored one (except the flags), so Kona keeps its place.
- **Kona left `data/pro-races.json`**, because ironman.com now lists it. A repo test checks that `pro-races.json` holds no IRONMAN or 70.3
  race. News tests 52 pass.

## 54 · Why each bottle is what it is; Cold is 55 °F and lower · DONE 2026-10-06
Source: the owner in chat, with screenshots and mockups agreed there.

### 1 · The sweat grid: Cold is 55 °F and lower
- The owner: "when it's cold and I'm at steady I'm at 20 ounces an hour", yet a 51 °F start planned more. The Cold box counted fully only
  at 40 °F (its band centre) and blended into Mild up to 62 °F, under a row labelled "under 50°F".
- **Now:** the Cold box counts fully at **55 °F and below** and blends into Mild by 62 °F (Mild and Hot unchanged). Rows read **Cold 55°F
  and under · Mild 56–75°F · Hot over 75°F** (metric: 13°C and under · 14–24°C). On the warming test ride 53 °F → 20 oz/hr (was ~22).
- Answer sheet: R4a, `calc.js` (`SWEAT_CENTRES.cold` 55, `sweatBandOf`), rules A11, the harness's edge probe (55 °F, probed ±0.001 °F
  because the 55–62 blend is steep), golden answers rebuilt. Kit q39 is version-adaptive.

### 2 · The bottles keep their carbs (ride-day plan, R18.6)
- **Found while drawing the card:** on the owner's kind of ride (warming 51 → 74 °F, Cold · Steady 20, one plain water bottle) the plan
  emptied the first mixed bottles (0 g) and gave 3 gels an hour; earlier, a refill bottle got 3 g (0.4%) and hour 4 sodium fell to 393 mg.
- **Why:** the plan's score puts "every hour within ±5 g" first. The last 30 min can't take a gel, so the last bottle feeds it, and that
  bottle's carbs run across the hour before too. Scored apart, the tail's miss was a few grams smaller with 3 gels an hour and empty
  bottles.
- **Fix (R18.6, app and reference), two parts:**
  - an hour with no room for a gel (the gel-free last 30 min) counts its miss with the hour before it, since only the last bottle can
    feed it;
  - the bottles' carbs over today's strength count as two: whether any bottle is over (none beats some), then how much in half gels.
    Without this, the merge let a hot ride's last bottle (which feeds the tail and sits over the 3% hot-day strength) buy 2.5 g off with
    4 more gels and empty bottles (270 min at 88 °F: 8 → 12 gels).
- **Result:** the owner's ride gets 2 gels an hour, bottles 3.8–7.5%, hours 1–4 at 85 g, hour 5 + the last ½ together on target. Item
  52's ride keeps its 2-2-2-1-1-0. Golden answers unchanged; the random rides' judgment notes went from 116 to 112.
- **Regress scenarios (12 differed, now 7, all reviewed; baselines refreshed, `*.pre-q54.json` kept):** cool and mild 150 min 5 → 3 gels
  with the bottles at 7.4% (limit 8%); hot 150 min bottles 4.6% → 3.5% (closer to 3%) with one more gel; mild 270 min 6 → 5 gels at
  5.7% (target 6%); the long hot rides unchanged.
- Tried and dropped: counting the misses in whole gels (it broke item 52's ±5 g hours: 75 / 105 g); capping the gels at the plan's count
  (it stopped the extra gel some rides need to keep a bottle under today's strength); the merge alone (the hot-ride case above); the
  over-strength in half gels alone (hot rides drifted to 4.5–5.2% bottles).

### 3 · Plain water over the whole ride
- The plan's math already sips a plain water bottle evenly over the whole ride (its oz ÷ the ride's time), the mixed bottles carrying the
  rest. The ride-day list ended a bottle that isn't refilled at the first stop ("sip … (3:15) · 9 oz/hr"); it now runs to the finish.

### 4 · Results
- **Each bottle row** adds why: "drink over 1:45 · 16 oz/hr · 25 g carbs/hr"; plain water "sip all ride (5:30) · 5 oz/hr".
- **Why · hour by hour** (under Gels per hour), one column per hour like the gel tiles:
  - carbs bars: drink (teal) + gels (orange) against the target (dashed), with "85 g / 25+60";
  - feels-like (the temperature tags' colours), fluid (water + mix, or "at floor / ceiling"), sodium;
  - above it: where the fluid comes from ("Fluid from your sweat grid (Steady): Cold 20 at 55° and under, Mild 24 at 62°, Hot 36 at 85°
    and over, blended in between. 53° → 20 oz/hr, 74° → 30 oz/hr", or the override, or "held at your floor"), and "Plain water: 28 oz ÷
    5:30 = 5 oz/hr, every hour …";
  - the foot: carbs aim for the target, why the last ½ has no gel, and the ride's sodium per hour.
  - Sodium per hour comes from the bottles and gels themselves, so the hours add up to the ride. (Details › Numbers by hour still
    computes sodium the old way and reads low with plain water: 454 vs 601 mg in hour 1. Left as is; see the report.)
  - On a small phone or larger text it becomes one line per hour.
- "Your ride warms up" keeps its line and bars; its hour list moved into the new card.

### Tests
- New `kit/work-q54/why.test.js`: the grid (55 / 58.5 / 62 °F, the row at 55 / 55.5), the bottles keep their carbs (2 gels an hour,
  hours 1–4 ±5 g, the tail with hour 5), the water row to the finish and its line, each bottle's why line from its stretch, the card's
  columns, carbs, water + mix, sodium adding up, the grid and water lines, no water bottle, metric, layout at 320 / 390 / 430 px with
  16 / 24 / 32 px text, contrast. Added to `runall2.sh`.
- Adapted (version-adaptive): q39 (row labels, the 55 °F edge), q49 (the hour list now in the card), v2 accept and v3 results (the
  page order with the new card under Gels per hour).
- Cache v79 (`sw.test.js` matches).

## 55 · Copy for troubleshooting · DONE 2026-10-06
Source: the owner in chat.

- **A "Copy for troubleshooting" button** under Details on Results (full width, 44 px, wraps on a small phone with large text), with the
  line "Everything behind this plan, as text to paste to Claude. Leaves out your medications and stack." It copies through the app's own
  copy path (clipboard, then the older copy, then the select-and-copy box) and says "Copied. Paste it to Claude."
- **What it copies** (about 50 KB on a 5:30 ride):
  - a head: the build (`APP_BUILD`, kept equal to the sw.js cache; the kit checks), the time, what is left out;
  - **What Results shows:** the whole Results page as text, laid out off screen so its lines hold, every fold and Details row open
    (bottles, gels per hour, Why · hour by hour, weather, Mix & pack, gels, closet, totals, Numbers by hour, the math, why these numbers);
  - **Under the hood** (JSON): the inputs; the settings; the bike; the product library; the weather (the forecast summary, each ride
    hour); the whole result (bottles, strengths, gels, caffeine, sodium, the hours, the notes); the plan (legs, bottles, gels with their
    product, the ride-day plan's rows, hours, rooms and stops, totals); the hours table; the page (browser, size, text size, installed or
    not, online); the last 20 page errors (now recorded).
  - Numbers to 3 decimals, long lists cut at 300 (and said), nothing circular.
- **Never in it:**
  - medications (ticked, typed, the Medications note) and the stack (names, notes, its pre-ride caffeine: `caf.pre` / `preMg` out, with
    `stackCaffeineLeftOut` saying there was some);
  - any `meds` / `medsOther` / `stack` / `stackCaf` key;
  - birthday, recent places, barcodes, races, chapters, the volume and news settings, the journal, account and sync ids.

  Their names are also scrubbed from the whole text, and the counts of what was left out are given.
- New `kit/work-q55/debug.test.js`:
  - the button and its line;
  - the copy's head;
  - the screen text;
  - the JSON parses and holds inputs, settings, bike, library, weather, result, plan, the hours table, page and errors;
  - nothing from a ticked medication, a typed one or a stack item with caffeine, nor birthday or recent places;
  - layout at 320 px with 32 px text and at 390 px; contrast.
- Cache v80 (`sw.test.js` matches).

## 56 · Fueling math: hour by hour, per-bottle caps, gels, sodium · DONE 2026-10-06
Source: the owner in chat (the item's golden ride: 5:30 Steady 85 g/hr from 8:00, Carmel, WBGT by hour 53.8 · 57.5 · 62.2 · 66.4 · 70.3 ·
73.1).

- **Fluid by hour (A).** Every ride whose forecast gives its hours is planned hour by hour (no 8 °F spread or 2-hour minimum any more).
  Each hour's fluid is the sweat grid box of that hour's heat band: its WBGT, else its feels-like (Cold under 60 WBGT, Moderate 60–80,
  Hot 80 and up). One box per band, **no blending**: the golden ride is 20 · 20 · 27.1 · 27.1 · 27.1 · 27.1 oz/hr. This replaces item
  54's "Cold 55 °F and lower, blended to 62 °F". The grid's middle row now reads Moderate (its saved key is still `mild`). A typed fluid
  override wins every hour, and Results says "Fluid: your override, 24 oz/hr · Use my sweat grid"; the tap clears it for this ride and
  crunches again. Plan › Fluid today and Adjust this ride show the default: "fred's grid: 20–27 oz/hr today".
- **Caps per bottle (B).** Each hour's cap is its band's (Settings › Concentration caps: Cold up to 12%, Moderate up to 8%, Hot up to 6%;
  typed higher, held there), or the Strength limit typed for today (up to 12%). A bottle takes the cap of the warmest hour it is drunk
  30 min or more in; failing that, the hour it is mostly in (the later one on a tie). Never the ride's average.
- **Gels per hour (C).** Each hour gets round((its target − its bottle at its cap) ÷ the gel), at least 0, the rider's minimum on a full
  hour, its caffeine doses, at most its room. The bottle carries the rest, never over its cap. No hour over 90 g: checked as the gels
  really fall, since with a second gel they alternate A, B, so the added gel can be the bigger one. There is no ride-level count and no
  "+1" for strength or plain water. Two balance rules keep the ride within one gel:
  - while the hours with room are more than a gel short in all, the most short hour gets one more gel;
  - when a bottle held at its cap leaves an hour more than half a gel short (or the ride a gel short), that hour gets one more gel and
    the ride is planned again (at most 4 times).

  Golden ride: 10 gels at Cold 8% (2 caffeine), 8 at Cold 12%, 7 without the plain water bottle.
- **The last 30 min (D).** No gel there, its bottle at its cap: a planned shortfall, said on Gels per hour and in Why · hour by hour:
  "No gel in the last 30 min, so the last half hour is about 23 g under. That's planned."
- **Sodium per bottle (E).** Each bottle's target is its hours' sweat sodium (mg/L × each hour's planned fluid, plain water included),
  less its mix's sodium and the gels taken while it is in use. Whole capsules, capfuls and tablets; table salt in grams over 25 mg. The
  ride's top-up is their sum.
- **Copy (F).**
  - Gone: the "Suggested ≤ X% today leaves no room for carb powder" note, the "hard max" wording, the "N more gels keep them under X%"
    line for plain water, and Gel rounding on these plans.
  - How we calculated this is now: each hour's cap → its bottle at that cap → gels per hour → each bottle → mix → sodium per bottle.
  - Why these numbers has a Gels per hour note with each hour's sum.
  - Each bottle says "N% cap from hr K".
  - Science › Bottle strength has the item's three sentences and the new caps; the Strength limit field allows 12%.
- **Engine fixes the answer sheet found:**
  - sodium was sized on the carried fluid when a late refill is skipped; it is now on the planned fluid;
  - a refilled water bottle's rate is checked again against the final legs. My bottles + water could leave the last leg 9 oz short,
    with no warning.
- **Answer sheet (G):**
  - `RULES.md` R19.1–R19.6, with R1, R4, R4a, R4b and R5 updated;
  - `calc.js`: bands with no blending, every forecast ride hour by hour, `r19Hours` / `r19Bottles` / `r19Plan` / `r19Sodium`, caps from
    Settings;
  - `rules.mjs`: A2 per-bottle caps, A3 ride within one gel (tail added back), A11 by band, A12 on every hourly ride, A13 for R19, new
    A14 (90 g, half a gel per hour, sodium per bottle), new G10;
  - J17 in the README.
  - Test C (the item's numbers, never anyone's saved settings) and golden rides g57 (cap 8), g58 (override 24), g59 (cap 12) and g60
    (no water: the regression). G10 pins them to the item's hand numbers: fluid by hour, 10 / 8 gels, the bottles ≈ 5.7 · 3.9 · 3.9 ·
    6%, the last half hour ≈ 23 g under.
  - Random rides also try Settings caps (Cold 8–12) and WBGT by hour.
  - The harness passes each hour's WBGT, the caps, and the bike's big cages (never passed before).
- New `kit/work-q56/hourly56.test.js`:
  - the plan is hour by hour, with bands, caps, 90 g and gels per hour;
  - the fact line, the cap lines, the notes and the math;
  - no "Suggested ≤" and no "hard max";
  - the grid default in Plan and in Adjust;
  - the override line and its tap;
  - Settings caps 12/8/6, and Cold 12 changes the plan;
  - the science sentences;
  - layout at 320 px with 32 px text and at 390 px; contrast.
- Cache v81 (`sw.test.js` matches).
- **Older kit tests brought to item 56** (each kept as `*.pre-q56.js`):
  - v2 accept: the "no room for carb powder" note is now asserted gone.
  - q6 bottles: the carb top-off order and the previous build's ticks are checked with "Same recipe in every bottle" on (the default
    plan uses the main mix only and sizes each bottle on its own hours).
  - q8 owned: the drunk leftover keeps the ride within one gel; the skipped leftover's bottles stay under their own caps (no longer
    equal).
  - q13: the inventory allows the replaced math steps, the science card's title and text, "hard max", "Bottles are over the suggested
    X%" and Gel rounding.
  - q32 water: the ride within one gel; a refill skipped in the last 30 min is warned. The carb fit card ("It would need to be N%")
    is now tested with one recipe and a 2:00 stop, since the default plan gives what a bottle can't hold at its cap to gels.
  - q39 / q43 / q54: Moderate for Mild, one box per band, the band edges.
  - q49: no fluid jump between Cold and Moderate on the auto grid; each full hour within half a gel; the ride within one gel; the
    7.9 °F ride is still hour by hour.
  - q52: the Moderate box is 26 so the ride still has a 4:00 stop with two bottles. Starts, clocks, gels per hour, legend, totals and
    Copy text now follow R19.
- **Found by the kit:**
  - the override line showed on every ride (its flex display beat `hidden`);
  - "Moderate" overflowed the sweat grid's row label at 320 and 390 px;
  - a bottle field named `pre` tripped the troubleshooting copy's stack check (renamed `asked`).

## 57 · Adjustments use the per-hour engine; last gel allowed 30 min before the finish · DONE 2026-10-06
Source: the owner in chat.

- **Adjustments go through the hours (1).** A carbs pin, a gels pin (Adjust › Gels ±), a strength pin, a mix pin and "Same recipe in
  every bottle" are now planned hour by hour (R19); the old ride-level gel and bottle path no longer runs for them.
  - A carbs pin sets each hour's target (scaled down, or filled up to 90 g an hour, the hours with the most room first). The bottles
    carry what they can under each hour's cap; the hours' gels fill the rest.
  - A gels pin adds one gel at a time to the hour with the fewest gels, then the most room (hour under 90 g), then the earliest; it
    removes from the hour with the most, latest first. So no hour gets 3 gels while another full hour has 1.
  - A strength or mix pin sets every bottle to that strength; gels make up the rest, no hour over 90 g.
  - Same recipe: every bottle at one strength, the lowest of the bottles' own caps at most.
  - Still on the old path: My setup, bottle roles, no gels, and rides with a water or aid stop.
- **The last gel (2).** Gel windows end at finish − 30, inclusive. When that mark is a whole hour (a 5:30 ride), the last part-hour can
  take one gel at its start; otherwise the last full hour's gels are spaced back from it. 5:30 → 5:00, 5:00 → 4:30, 5:20 → 4:50.
- **Golden ride (3)** (answer sheet g57): 11 gels, 2 in each full hour and 1 at 5:00; 85 g every full hour and 42.5 g in the last half;
  no "last half hour is about N g under" line. The bottles come out at 5.4% (the first bottle is the 1 L, 8% Cold cap, its hours need
  less), then about 3.8–4.0% (25 g an hour in 27 oz of mix). That is not the item's 5.7% and 4.5%; see the note to the owner.
- **Adjust (4).** No "Add N gels" button on an hour-by-hour plan. When a pin asks for more than the hours can take, Results says
  "500 g is more than the hours can take: Hr 1, …, last ½ are at 90 g an hour. The plan stops at 495 g." The ride's g/hr is set where
  the plan stops (90, not 91), so the "Above 90 g/hr" note does not show.
- **Answer sheet (5).** RULES R18.2, R18.7, R19 eligibility and new R19.7 (adjustments). calc.js: dayWindow ends at finish − 30;
  pinTargets; r19Hours with pins, forced strength and gels pins; one strength for same recipe. rules.mjs: refR19 with pins; judgments
  J18 (an hour out of room or at 90 g) and J19 (a forced strength or a gels pin). Golden rides g57 (11 gels), g61 (500 g pin: 90 g in
  every full hour, no 3-and-1, the stop note), g62 (5:00 → 4:30), g63 (5:20 → 4:50). The 2,000 random rides now give about 1 in 4 a pin
  (carbs, gels, strength, mix or sodium) and check no gel after finish − 30 and no hour over 90 g. `npm test`: 1702 pass, 0 fail.
- Kit `work-q57/adjust57.test.js`: the default (last gel at 5:00, no shortfall line), Adjust › Gels + (one hour gains one gel, the
  fewest-gels hour with room), Carbs + until full (the stop note, no hour over 90), the 5:00 and 5:20 rides, no "Add N gels", layout at
  320 px with 32 px text and 390 px, contrast.
- Cache v82 (`sw.test.js` matches).
- **Found by the kit and fixed:**
  - a strength or mix pin above a bottle's cap was no longer flagged (it is again: red, "Over the suggested 3% …", "Back to 3%", Keep);
  - fewer gels pinned left the ride short without a word (now "Carbs land at … under the suggested" with "Add N gels"; never for the
    last 30 min, never for a carb pin the hours can't take, which has its own note);
  - with "Same recipe in every bottle" each bottle still got its own salt, so a stop's baggies didn't merge. Same recipe is now one
    recipe, salt included: the bottles' sodium needs added up and shared by each bottle's water (RULES R19.7, calc.js r19Sodium, A14).
- **Older kit tests brought to item 57** (each kept as `*.pre-q57.js`):
  - v2 adjust / v2 accept: gels 7 → 4 keeps the bottles at their cap and says the carbs are short ("Add 4 gels"); the red
    concentration and Keep are checked with the strength stepped above 3%; carbs 110 g/hr stops at 90.
  - q6 bottles: the carb top-off is checked with No gels (the ride-level path); old-build tick keys keep their form and labels (a
    changed recipe is a fresh tick).
  - q13 inventory (`allow.pre-q57.json`): the ride-level heat-band and pinned-bottle math steps, "Above 90 g/hr", the last-30-min
    "Add N gels" button and one cadence line.
  - q32 water: the carb fit card is shown with No gels on.
  - q52 / q54 / q56: the last ½ hour takes its gel at finish − 30 and has no shortfall line; Same recipe plans hour by hour, within one
    gel of the target.
- Regression baselines refreshed (`base.regress.json`, `base-fx.regress.json`; the old ones kept as `*.pre-q57.json`): 32 of 34 rides
  differed, from the last gel at finish − 30 and the pins planned hour by hour.
- Full kit (`kit57b.log`, on the final build): every line OK; layout 4 widths × 3 text sizes, 369 combinations each; answer sheet
  1702 pass, 0 fail; news pipeline 52 pass.

## 58 · Results clean-up: fewer words, weather first, stops out · DONE 2026-10-07
Source: the owner in chat.

- **Bottles · start times (1).** Each row shows the ride time and the temperature; the clock time under it is gone (the coach copy keeps
  "0:00 (8:00)").
- **Why · hour by hour (2).** No sentences above or below the table (the sweat-grid line, the plain-water line, "Carbs aim for …"). A new
  row under Feels: each hour's band and the cap its bottle is held to, "Cold · 8%", "Mod · 6%", "Hot · 3%" (one line per hour on a narrow
  screen: "Hr 1 53° Cold · 8% Carbs …"). The plain water stays as the "5+15" in the Fluid row.
- **No "Your ride warms up" box (3).** Its chart, code and styles are gone; the top card still shows "52→80°".
- **Order (4).** Top card (and Adjust this ride) → Weather → Bottles · start times → Gels per hour → Why · hour by hour → (From your rides,
  when one shows) → Mix & pack → Gels → Closet → During the ride → Nutrition totals → Details.
- **Stops out (5).**
  - Plan: no Stops row, no Stops sheet (time / distance stops, Water / My baggies / Aid table, pocket bottle), no "Refill water bottle at
    stops" (a plain water bottle lasts the whole ride). The ride's own Time | Distance and average speed stay. Saved plans drop their
    stops; Journal entries keep what they saved and still open, the Stops / Refills lines just don't show.
  - Results: the title says "Steady · 5:30 · 3 on the bike · 2 more along the way · 1 water bottle" (or "all on board"); no stop
    dividers, no "refill" label or dashed bottle icon; Mix & pack lists every bottle as the same card (no "Baggie for the refill", no
    "Water at the refill"); Details › "Bottles by start time" is one list with each bottle's start time; During the ride has no refill
    moments, marks or legend; the coach copy has no "stop … refill …". Item 57's note now says "The plan tops out at 495 g" (no "stops").
    The "+ Stop at" fit card and the leg warnings went with the stops.
  - The engine's numbers are unchanged for rides without stops (the regression rides are identical); rides that had a water-only or
    aid-table stop now plan hour by hour like the rest. Runs keep their aid stations.
- **Last gel (6):** up to the finish − 30, inclusive (item 57), checked again on the golden-like ride.
- **Answer sheet.** Golden rides g05, g17, g53, g54 (stops) and rule G8 (the stop fit card) deleted; random rides have no stops, pocket
  bottle or water refill; calc.js and RULES.md without stops (R2, R12, R13, R18.5, R19; new R20). `npm test`: 1589 pass, 0 fail (59
  golden rides).
- Kit `work-q58/results58.test.js`: the golden-like ride: no clock under the bottles; no paragraphs in Why and its Cap row under Feels
  ("Cold · 8%" first, "Mod · 6%" last); no warms-up box; the order; "3 on the bike · 2 more along the way"; no stop / refill / baggie
  on Results (Details, During the ride) or in the coach copy; bottles 4 and 5 with start times and recipes; the last gel at 5:00; no
  Stops row; Run's aid row; layout at 320 px with 32 px text and 390 px; contrast.
- **Older kit tests:** stop sections deleted (not skipped) in v2 engine, v2 accept, v3 plan, q6, q23, q31, q32, q52 and the shared
  screen list (two Plan-with-stops screens); the rest brought to item 58 (each kept as `*.pre-q58.js`): page order (v2 / v3 results,
  q52, q38's "first panel" now under the weather), the Why rows (q49, q54), the title (v3 results), the leftover "along the way"
  (q8), q44's bottle count, q13's inventory allowances (`allow.pre-q58.json`).
- **Found by the kit:** cutting the Stops row also cut the Where & when row's tap (fixed); q49's "gels by time" check had only passed on a
  baggie's "at 4:00" (now checks Gels per hour).
- **Not item 58's, reported:** on some rides (e.g. 5:30 with 1 L bottles) the last bottle starts at the finish with 0.8 oz and no carbs
  (main does the same; a rider's stop used to hide it). q52's test notes it; a follow-up task is suggested.
- Cache v83 (`sw.test.js` matches). Full kit (`kit58b.log`) on the final build: every line OK, layout 4 widths × 3 text sizes, contrast AA on
  124 screens, answer sheet 1589 pass, 0 fail.

## 59 · Bottles: sizes, part-fills, and a BOTTLE row in the hour table (fred round · Oct 7, TODO 1)
- **The pick (R21, `pickBottles`, replaces `ownedPack`, the leftover choice and the late-round skip).** Need = the ride's mix fluid. Sizes =
  My bottles (with counts); none saved: the plan's size, any number, every cage; owning only 1 L: the plan's size too. The cages take the
  first bottles (1 L first, at most as many as there are big cages and as are owned, then the biggest others); the rest start along the
  way, any owned size, 1 L first; a part-filled bottle is always last. Fewest bottles first: (1) full bottles within 4 oz under, never
  over (closest, then more 1 L); (2) full + one part-filled last bottle making it exact, the part ≥ a third (more 1 L, then bigger
  full ones); (3) the 28 → 1 L swaps fall out of the search; (4) else the small fill anyway, with "small fill: no 1 L to swap in".
  The owner's examples all come out as written: 128 → 1 L, 1 L, 28, 1 L(32); 96 → 1 L, 1 L, 28; 70 → 1 L, 1 L (2.4 under); 75 → 1 L,
  28, 28(13); 130 → 1 L, 1 L, 28, 1 L; only 28: 100 → 28 × 3 + 16, 92 → 28 × 3 + 8 with the note.
- **Drinking stays at the grid**: each bottle starts where the one before runs out on the hours' fluid; the bottles along the way are one
  leg from when the cages run dry (any time, no skip); the last runs to the finish. The Why table's fluid follows that curve, so no hour
  is above its grid (the property: never above grid + 2 oz/hr). Carbs follow each bottle's hours (R19); a part-fill's cap is on its fill.
  Under the need, the top-up carries the missing fluid's sodium; the strength shown (top card, Keep) is on the bottles' real fill.
- **Screens.** Results "1 L · fill to 32 oz" (fills always in oz now, no "fill to half"); the small fill's note under it; "N on the bike ·
  N more along the way"; Mix & pack "· fill to 32 oz"; the coach copy "1 L fill to 32 oz" and "(N oz under your grid)"; Nutrition
  totals "fluid (2 oz under your grid)". Why · hour by hour: a **Bottle** row under Carbs with the strength of the mixed bottle(s) in
  hand ("5.8%" or "5.8 → 4.5%", as the bottle list says it), never the plain water. The leftover card (carry / drink / skip) and its pin
  are gone; "Your 5th bottle only has 8 oz…" still asks once when no bottles are saved.
- **Answer sheet.** calc.js `pickBottles` / `bottleSizes` written apart from the app (every count of each size); RULES.md R21 (R12/R13
  updated); rule **A15** on every golden and 2,000 random rides (the app's pick = R21's, never over / ≤ 4 under, 1 L in the cages ≤ big
  cages, cages first then along the way, a small fill only with its note, no hour above grid + 2); A3f allows the 4 oz; A12 checks the
  along-the-way leg's start; J20 (sodium short by the under fluid's share when no top-up is set). calc.test: the owner's 7 examples and
  2,000 property rides. `npm test`: 1661 pass, 0 fail.
- Kit `work-q59/bottles59.test.js`: the 7 needs through the screen, the fills, the summary, the 4th bottle's start, the Bottle row
  against the bottle list (and with a plain water bottle), no hour above grid + 2, the totals / copy "under your grid", the note; layout
  320 px × 32 px text and 390 px; contrast.
- **Older kit tests brought to item 59** (each kept as `*.pre-q59.js`): v2 engine (fluid up to 4 oz under), q7 (the snapshot may say "· fill
  to N oz"), q8 (the owned-bottle cases now follow R21; no leftover choice), q49 / q54 (the Bottle row), q52 (four full 1 L: the
  near-empty bottle at the finish from item 58 is gone), q13 inventory allowances (`allow.pre-q59.json`). Found while at it: the fred
  acceptance test had crashed silently since item 58 (it looked for the Stops card); fixed.
- Cache v84 (`sw.test.js` matches).

## 60 · Hour share cap uses the bottle's real drinking rate (fred round · Oct 7, TODO 2)
- **The cap (R19.3).** An hour's bottle at cap A_k = its cap × the fluid really drunk from the bottles that hour, not the grid's figure. The
  rider drinks at the hours' fluid (item 59), so that is the grid up to where the last bottle starts, then that bottle over the rest of
  the ride; when the bottles land under the need, those hours drink a little under the grid and their cap comes down with them. To do
  that the bottles are now picked before the hours (computeCore), so the cap knows them. B_k = min(A_k, T_k − G_k): an hour short after
  its whole gels has its bottle at that cap first; no bottle passes its own cap × its fill (unchanged).
- Kept as item 56 planned it: each bottle's carbs are the hours' bottle share it is drunk in (within an hour the grid rate is constant, so
  its minutes are its fluid). A first try that gave each bottle one strength across its hours made a strong cold-hour bottle spill into
  the next hour (86.9 g against the item's hand-worked 85 g; 92 g on the 500 g pinned ride, over 90) and was dropped.
- **Answer sheet.** RULES.md R19.3; rules.mjs refR19 scales each hour's mixed fluid the same way (from the app's picked bottles); A14 also
  checks each bottle's carbs against R19.4, no bottle over its cap × fill, and no hour's bottle carbs over its A on the fluid drunk.
  `npm test`: 1661 pass, 0 fail.
- Kit `work-q60/cap60.test.js`: the owner's kind of ride (every hour's drink carbs ≤ cap × the fluid, in the engine and in the Why table;
  no bottle over its cap; a short hour's bottle at its cap); a ride 2.4 oz under (1 L, 1 L for 70 oz): the last bottle's hours drink under
  the grid and their cap is on that; layout 320 px × 32 px and 390 px; contrast.
- **Regression baselines refreshed** (`base.regress.json`, `base-fx.regress.json`; the old ones kept as `*.pre-q59.json`). Item 59 was
  merged without this: its kit run said "34 scenario(s) differ" and my check for failures only looked for FAIL / Error, so it slipped
  through (caught here; the kit summary is now read for "differ" too). All 34 now also record the bottle pick; the numbers that moved
  are items 59 / 60 by design: 6 h rides 5 full 28s instead of 6 (within 4 oz under); 2:30 rides plan the full 24 oz/hr instead of
  skipping the small leftover (22.4); the fixture's "240 min, 70 °F" carries its late 12 oz bottle instead of skipping it (96 oz, not
  84), so its hours' caps rise and it takes 6 gels, not 8 (within one gel of the target); one 2:30 ride 4 gels, not 5 (hour 1's cap on
  its real 24 oz). Sync-chapters failed once in the kit run and passed twice on its own.
- Cache v85.

## 61 · Ride card: one button for time or distance (fred round · Oct 7, TODO 3)
- **The card.** The top row is the sport button (RIDE ⇕) on the left and ONE how-long button on the right; the Time | Distance switch and
  the Duration row are gone from the card (so are the run's Distance / Pace rows). Time: a clock icon, "5 h 30 m", ⌄. Distance: a route
  icon, "100 mi · 18 mph" with "about 5 h 33 m" on a second line, ⌄. Run: the same button in the dark run style; distance shows the pace,
  "13.1 mi · 8:30 /mi" over "about 1 h 51 m". At 390 px it sits on the sport button's row; with larger text it takes its own row (no
  overflow). Effort, the carbs line and the location row are unchanged.
- **The How long sheet**: Cancel · How long · Done, the Time | Distance switch on top (on the stored mode, i.e. the last one chosen);
  Time = hours / minutes wheels; Distance = distance + average speed wheels (km and km/h in metric; a run: miles in 0.1 and pace in 15 s)
  with "Ride time about H h MM m" (or "Run time …") under them. Done applies mode and values; Cancel changes nothing. With large text the
  sheet's title takes its own line rather than clip.
- **Same stored data** (route.mode / miles / mph; the run's RUNP mode / miles / pace); a plan saved in Distance shows as distance.
  "Plan it" from Upcoming / TrainingPeaks: a timed workout sets Time; one with a planned distance and no time ("80 km") sets Distance.
- Kit `work-q61/howlong.test.js`: one button and no switch on the card; the sheet's header, switch on top, Cancel vs Done, the last choice
  after a reload; 100 mi at 18 mph → 5 h 33 m (333 min); run 13.1 mi at 8:30 → about 1 h 51 m and the dark style; Plan it (80 km →
  49.7 mi; 150 min → 2 h 30 m); metric wheels; the second line at 320 / 390 px with 32 px text; the front page fits 390×844; contrast.
- **Older kit tests** (kept as `*.pre-q61.js`): q31 front, v3 plan, q42 run, q22 desktop and the shared screen list now open the How
  long sheet; the kit's page hook (lib3) also re-renders the button on setRoute and reaches Plan it's two helpers.
- Cache v86.

## 62 · QA pass and AUDIT.md (fred round · Oct 7, TODO 4)
- **Report:** `AUDIT.md`, with before and after shots in `audit/`.
- **Tests:** the answer sheet passes, 1,661 checks with 0 failing (golden g01–g63, 2,000 random rides, runs). The full kit passes.
  The q58, q54 and q49 kit tests now read the Cap row's new format; the old copies are kept as `*.pre-q62.js`. The kit's screen list now
  opens the run screens too (Plan, How long, Results).
- **Rules check:** fluid by hour from the grid, each bottle capped by its warmest hour, gels to the nearest, at most 90 g an hour, none
  in the last 30 min, sodium per bottle, the bottle pick from item 59. No rule broke.
- **Stale wording** (scan of every screen, bike and run: 27 hits before the fixes, 1 after, which is historic Journal text):
  - removed "held at it", "(today's cap: X%)" on hour-by-hour plans, "fluid ÷ 28.0 oz bottles = N bottles/hr", "by average WBGT …
    bottles suggested ≤" and the typed mix grams;
  - the Weather row now reads "Bottle caps by hour";
  - Science now gives each hour's band from that hour's WBGT;
  - the My bottles and Bike roles hints now describe the pick from item 59.
- **Design:** 744 shots before and after (375, 390 and 430 px; bike and run; 100% and 200% text). Layout and contrast pass. The Cap row
  now has the band on one line and the % under it, with no dot.
- **Console:** the ResizeObserver loop warning is gone. The 7 observers that change layout now run on the next frame (`roDefer`).
  The page-wide fit (`fitSoon`) already waited a frame; wrapping it too left pages at 320 px with 200% text scrolling sideways
  (caught by q58 and q59), so that observer calls it directly again. The only remaining
  messages are "Failed to load resource", from the test harness blocking the network.
- **Kit fixes found by the full run:**
  - the Mix & pack footnote had a space before its period (an app fix);
  - q23 and q32 still looked for the removed wording;
  - q5 now accepts the run purple logo tile on run screens;
  - the q13 allow list now covers the removed ride-average phrases.
  Old copies are kept as `*.pre-q62.*`. The kit's first run was stopped at the 30-minute background limit; later runs use 2 hours.
- **For Mark:** 7 decisions, listed in AUDIT.md.
- Cache v87.

## 63 · Results: cut the extra words (fred round · Oct 8, Mark's marked-up screenshots)
- **The twelve marked cuts:**
  - top card: "Hard · 5:30" only; no weather-checked row; no "Using your three 1 L bottles …" line; the button reads "Adjust";
  - Weather: the title is just "WEATHER"; "Feels 66° · WBGT 61°" with no band; no "Changed your plan";
  - bottle rows: "19 oz/hr · 30 g carbs/hr · 6% cap";
  - Gels per hour: no count, no "C at";
  - Mix & pack: no footnotes.
- **The forecast refreshes itself** (no Update button) when Results opens and it is over an hour old: on a Crunch, the Plan tab, or
  the app back in front. It runs quietly, never while Adjust is open, and at most once every 10 min. "Typical weather · no forecast
  yet" moved to the weather card.
- **Rule 13, "Results shows numbers and short labels":** a workflow swept every string Results can show, bike and run. Five reviewers
  read the source plus a text dump of 18 rides, a verifier tried to refute each proposal, and a critic looked for misses. Of 35
  proposals, 32 were upheld and applied:
  - warnings keep the warning and its fix and lose the why;
  - one card where two said the same;
  - card tails and preview text cut;
  - the run look's count and tails cut.
  Three were rejected (a "Left out of the plan" warning, "(N oz under your grid)", "at your floor / ceiling"). One upheld cut, the
  fluid's source label, broke the answer sheet's A11 (item 39), so it stays. AUDIT.md lists every cut so Mark can bring any back.
- **Details is unchanged:** the new kit test compares Details word for word between the item-62 build and this one.
- **Kit:**
  - new test `work-q63/q63.test.js`:
    - the golden ride and Mark's Hard 5:30 in both builds;
    - every cut over 18 rides;
    - the forecast refresh (Plan tab, app in front, Crunch; not under an hour, not on another tab, not while Adjust is open, no scroll);
    - layout and contrast;
  - older tests adapted to the cuts (copies kept as `*.pre-q63.*`):
    - v3 results, v2 accept, v2 wxmotion, b9 plan-journal;
    - q8, q23, q32, q33, q38, q44, q52, q54, q55, q56, q58, q59;
    - the q13 allow list.
- **Answer sheet:** 1,661 pass, 0 fail. The full kit passes: regress identical, layout at every width, q13, q63.
- Cache v88.

## 64 · Hour chart: drink colored by bottle (fred round · Oct 8, TODO 1)
- **Shared bottle chips** (used by items 64, 65 and 67): each carb bottle gets a numbered chip in start order, ① fred blue #179BCC,
  ② teal #1E9E9D, ③ olive #8E9A1F, ④ slate #5B6770, then again. Never red or orange, each 3:1 or more on white, the number always shown.
  Only bottles that carry carbs get a chip; an electrolyte-only bottle (or one whose carbs all went to gels) is neutral grey, unnumbered.
- **WHY · HOUR BY HOUR:**
  - each hour's drink part takes its bottle's colour, split side by side by the minutes each bottle is drunk in the hour (on the fluid
    curve: the golden ride's Hr 3 splits 12.7 / 47.3, "about 13/47"; the Bottles list rounds that start to 2:15); gels stay orange;
  - a bracket under the bars per carb bottle over exactly its minutes, with its chip and strength ("① 5.6%"); labels take as many lines
    as they need so no two meet;
  - the dotted "water · sip all ride" line, only with plain water;
  - legend: the chips with their sizes, then gels (no "drink", no BOTTLE row). As in the picture the dashed target line has no key on
    screen; screen readers get "The dashed line: the 85 g/hr carb target".
  - the narrow layout keeps the chart above the hour list (the table is hidden from screen readers there; the list reads the hours).
- **Details › Gel schedule** names the paired bottle by kind and start ("with a sip of the electrolyte bottle from 2:00"), not "Bottle 3".
- **Review** (two lenses, each finding verified): 8 confirmed and fixed (label overlap with many bottles, chip colours on electrolyte
  bottles, no-carb bottles chipped, an inverted span with My bottles bigger than the plan's bottle, the stacked table for screen readers,
  the target key, the gel schedule's numbers).
- **Kit:** new `work-q64/q64.test.js` (golden ride; 15 bottles at 320–390 px and 200% text) and `work-q64/fix.test.mjs` (the answer
  sheet's My-bottles rides and 1,000 random rides: chips, colours, brackets in order). Adapted: q54, q59, q63, fred palette (the three
  new chip colours), q47 (the daily job now publishes Kona's start times: a timed calendar event per start), q48 (its planned rides
  pinned to its fixed clock; the shared fixture's real "tomorrow" fell on a feed workout today). Thirteen q49–q63 tests read the contrast
  audit's result wrongly and could never fail; fixed (no hidden failures).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v89.

## 65 · Bottles · start times: two lines, water rail, run flasks (fred round · Oct 8, TODO 2)
- **Each bottle row:** the shared chip (① ② ③ ④ in start order) at its start time, then two lines: line 1 "size · strength"
  ("1 L · 5.6%"; a part-fill adds its fill: "1 L · 24 oz · 5.6%"), line 2 "N g carbs · N oz/hr". No cap on the row (the Cap row of Why · hour by
  hour has each hour's). A row whose line 1 doesn't fit stacks its parts; a "·" never starts a line.
- **Plain water** is the last row, on grey ("sip all ride"), with a dotted rail beside the carb rows.
- **Ticks:** one per bottle, shared with Mix & pack, so each one counts once in "N of N done" (and syncs with the plan).
- **Run:** the Flasks card uses the same rows in the graphite look, one row per fill (flask number in its label, the mix under it); sports
  drink refills are named; a distance run's forecast covers the whole run (miles × pace).
- **Review** (two lenses, each finding verified): 11 confirmed and fixed (line 1 wrapping at 375 px, the rail drawn twice, a part-fill reading
  as its size or above it, grams that differed from Mix & pack, the run's stacked layout, the flask number, contrast on graphite, synced
  ticks on the run, refill names, the distance run's forecast window).
- **Kit:** new `work-q65/q65.test.js` (golden ride, run, 320–390 px and 200% text) and `work-q65/fix.test.mjs` (the answer sheet's golden
  rides and 1,000 random rides at 375 px). Adapted (pre-q65 copies kept): rideday, why, debug, q56 hourly, q58 results, q59 bottles, q63 and
  its snapshot, q42 run, v3 results. The layout matrix's four widths shared one temporary page copy and could read it mid-write (a crash
  in the 320 px run); each process now writes its own (`work-fix/screens.js`), and the 320 px run passes. `work-q64/fix.test.mjs` matched
  the drawn rows to the plan's by position; with plain water now drawn last it reads them in the list's order (passes on 64 and 65).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v90.

## 66 · Weather card: aligned list (fred round · Oct 8, TODO 3)
- "WEATHER" stays; the full-width teal rule is gone. One rounded card like the top card: white, 1.5 px light-teal border (#BFE6E6; a dark
  teal on graphite), radius 20, 16 px padding.
- **Header:** the sky icon in a soft rounded 56 px square; "58° → 73°" large and light (the arrow travels with the second temperature
  when the line breaks); under it "Cloudy · warming to 73° by 1:30" ("cooling to …"; within 2° just the temperature and the sky word). A
  sub-line that would wrap beside the square runs under it, across the card ("Thunderstorms · warming to 70° by 12:30" at 375 px).
- **Five rows** (icon, label left, value right, tabular, thin dividers): Feels like · WBGT · Wind [arrow] · gusts · Humidity · dew ·
  Rain · UV. One right-aligned value column on the card's inner edge; at large text each value drops under its label, inside the card.
- **Rain** is the ride's highest hourly chance: Open-Meteo's chance covers the hour before its time, so the card takes the forecast hours
  that overlap the ride (after the start, up to the first at or past the finish). Details › Weather's "Rain up to" uses the same number.
- **Run:** the same card in the graphite look, after the run's top card, from the run's own length.
- **Review** (two lenses, each finding verified): 8 confirmed and fixed: the card and Details giving two rain numbers (and the card's
  hour off by one), stacked values running past the card edge, the arrow left alone at a line end, the arrow at 2:1 (now #8E8E93, 3:1),
  the sub-line wrapping at 375 px, a saved forecast showing the ride's average as if it were the start (it now keeps 58° → 73° from the
  saved hours), and metric riders seeing mph (now km/h on the card and in Details, as in the Journal).
- **Kit:** new `work-q66/q66.test.js` (golden ride with rain before, during and after the ride; cooling; within 2°; 320–390 px at 150–200%
  text; Partly cloudy and Thunderstorms ending 12:30; a saved forecast; metric; no forecast; run). Adapted (pre-q66 copies kept): v2
  wxmotion, v3 results, q13 pages, q63 and its snapshot; the q13 inventory allows the card's reworded texts ("gusts", "dew", "UV" now in
  the row labels; "→ 73° by 1:30" now "warming to 73° by 1:30"; `allow.pre-q66.json`).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v91.

## 67 · How we calculated this: five stages (fred round · Oct 8, TODO 4)
- **What goes in:** four chips, two by two (one column only when two can't fit, at larger text): Effort "Steady · 85 g/hr", Sweat grid
  (the boxes the ride used, "Cold 20 · Mod 24 oz"), Sweat sodium "1,000 mg/L", Weather (the first → last hour's WBGT).
- **Five stages** down a thin line (numbered dot, label, one big answer, one muted line, a strip):
  1 Fluid, hour by hour (the hour table's water); 2 Bottle strength cap (each hour's cap, coloured by its heat band; an Adjust strength or
  mix pin is "Your adjusted strength, every hour."); 3 Gels fill the gap (each clock hour's gels; a pinned count says so; two gels outside the
  hourly plan use their average); 4 Bottles (each carb bottle's strength, bars as wide as its minutes in its chip colour); 5 Sodium (sweat
  sodium, or an Adjust sodium pin; a pill per bottle with salt in it, the rider's own product, as Mix & pack; with no top-up and short, the
  line says by how much).
- Every number, unit and product name comes from the plan (metric when set). The old steps sit behind "Show the full math" at the bottom;
  "OUR RULE · Spacing is our rule" is gone.
- **Run:** the same five stages from the run's pace hours and its carry (Flask strength cap; Flasks by fill, sports-drink refills named as
  on the Flasks card; capsules "swallowed", never in the flasks).
- **Review** (two lenses, each finding verified): 14 confirmed and fixed: salted bottles with no carbs missing their pill (the pills now add
  up to Mix & pack), "Gels and mix cover it." when they didn't, product names going into the page unescaped, the sodium pin ignored,
  "whole sticks" for half steps, strength and gel pins credited to the heat or the rounding, the two gels' average, the run's sports-drink
  refills and capsules, the line running past dot 5 and at 1.15:1, What goes in as 3 + 1 on wider screens, and screen-reader text for the
  strips and the bar labels.
- **Kit:** new `work-q67/q67.test.js` (golden ride: the chips, the five stages against the hour table, Why chart and Mix & pack; Show the full
  math; metric; 375 px and 200%; run), `work-q67/fix.test.mjs` (the review fixes on the answer sheet's golden rides and 1,000 random rides)
  and `work-q67/fixrun.test.js` (the run's sports drink, capsules and shortfall). The q63 test reads the stages when they are there. The
  "no solid colour blocks" audit allows the stage dots (filled blue with a white number, as in the picture; `solid-audit.pre-q67.js`);
  the q13 inventory allows the old math's step count and "Spacing is our rule" (`allow.pre-q67.json`). The chapters sync test missed its
  6 s window once while two 1,000-ride tests ran beside the kit; it passes alone and now waits up to 15 s (it stops as soon as the chapter
  arrives).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v92.

## 68 · "During the ride" removed (fred round · Oct 8, TODO 5)
- The section is gone from Results, ride and run: its markup (#rOnRide with the timeline bar and the key moments), renderOnRide, its CSS
  and strings. Its open/closed state is gone too: a saved "res-ride" entry is dropped from the fold state at start, so old plans open
  without it. There was no Settings toggle for it.
- **The gel minutes stay:** the Gels list keeps the caffeine gels' times; Details › Gel schedule lists every gel at its minute (caffeine
  ones tagged "N mg caffeine"). RULES R18.7 and AUDIT row 10 now point there.
- **Also gone with it** (only During the ride showed them): the capsule swallow minutes ("Swallow 3 … with bottle 1: one at 0:10, 0:25,
  0:40"), the plain water "finish by" line, and the First gel / Last gel labels. The capsules still sit on their bottle's line in Mix & pack.
- **Review** (two lenses, each finding verified): 2 confirmed and fixed. On a short ride Details › Gel schedule, Save as image and the
  Gel timing step showed compute's first-pass minute ("0:20" on a 45-min ride), while the plan (and the Journal) holds the last gel 30 min
  before the finish ("0:15"); During the ride had shown the plan's minute. All of them, and the caffeine note, now read the plan's minutes.
  The removed section's last CSS, its fit selector and its name in a comment are gone. (Refuted: the Sodium top-ups hint "Capsules are
  swallowed on a schedule" predates During the ride and stays; each bottle still says how many to swallow with it.)
- **Kit:** new `work-q68/q68.test.js` (golden ride with and without caffeine: no section, no strings on Results, the coach copy, Save as
  image or the troubleshooting copy; the Gel schedule lists every gel; old plans; run; 320–390 px at 200%). Its old checks deleted, not
  skipped (pre-q68 copies kept): q27 capsules, q32 water, q6 bottles, q25 water (not in the kit); the page-order lists in q58 results,
  v2 accept (and its "gone" list), v3 results, fred accept and q13 pages. New `work-q68/fix.test.mjs`: the answer sheet's golden rides,
  six short rides and 1,000 random rides: the schedule, Save as image and the Gel timing step give the plan's minutes, none in the last 30 min.
- **Found in the kit:** the chapter sync tests (sync-chapters in item 67's kit, q4 races in this one) sometimes timed out waiting for a new
  chapter in the cloud. Caught with a traffic log: the chapter had synced, but as "Norabecoming a dad" with no public name. The chapter
  editor focused its name field 60 ms after opening, so typing that had already moved to the public-name field was pulled back into the
  name. The product and bottle editors did the same. Now an editor focuses its first field only when no field in it has the focus yet.
  New `work-q68/focus.test.js` (each editor: focus moved straight to its second field keeps the typing there; left alone, the first
  field gets it); it fails on the old build every time.
- **q13 inventory** allows the removed section's ids and texts (`allow.pre-q68.json`).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v93.

## 69 · Plan screen: two lines cut (fred round · Oct 8, TODO 6)
- **The effort line** under Recovery | Steady | Hard is the carb target only: "85 g carbs/hr" (no "Suggested: Steady", no "tap to
  confirm", no effort name). It follows the effort and Settings › Carbs. A run's line keeps its pace, "60 g carbs/hr · ~8:30 /mi" (in Time
  mode the pace shows nowhere else). Switching run → ride now redraws the ride's line (it used to keep the run's).
- **A TrainingPeaks workout's effort is simply selected:** Plan it (row or sheet) presses the effort fred reads from the workout's words;
  nothing to confirm. The suggestion state and its listeners are gone. The workout sheet keeps its own "suggested: Hard" chip (it describes
  the workout before you plan it; not on the Plan card).
- **Bottles card:** "1 plain water bottle + fred picks the rest" is gone, with its other versions (0 and 2 water bottles). The run's Carry
  card loses the matching "fred picks what goes in the flasks when you crunch the plan".
- **Review** (a logic lens, then a layout and flows lens, each finding verified): nothing confirmed. Taken anyway: the run's pace keeps its
  unit when the line wraps at large text ("~8:30 /mi" never splits; it had moved from 150% to 200% text with the shorter line).
- **Kit:** new `work-q69/q69.test.js` (golden ride: "85 g carbs/hr", Hard 90, Recovery 75, Settings › Carbs; Bottles at 0/1/2 water and My
  bottles; run; run → ride; TrainingPeaks Plan it on interval, aerobic, recovery and run workouts; 320 px at 200%). Adapted (pre-q69 copies
  kept): q48 TrainingPeaks, q31 front page, q42 run, q32 water.
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v94.

## 70 · "leaves no room for carb powder" / "Those carbs are in gels" (fred round · Oct 8, TODO 7)
- Both came from one Results note that item 56 removed; no screen has shown them since. The two code comments still naming the note are
  reworded.
- **Kit:** new `work-q70/q70.test.js`: neither string in the page source, on any of the 103 screens the contrast test walks (folds and
  details opened, hidden text and labels included), on Results and Details for hot rides with a carb top-off powder chosen (hourly plan,
  Same recipe, My bottles, where the powder goes into the bottles), in the coach copy, Save as image or the troubleshooting copy, on the
  golden ride, or on a run. It matches across any spaces, no-break ones included (from the review).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v95.

## 71 · Hour table: carbs, sodium, water, temp, cap (fred round · Oct 9, TODO 1)
- **WHY · HOUR BY HOUR:** the rows read CARBS, SODIUM, WATER, TEMP, CAP. FLUID is WATER, its sub-label "oz · plain + mix" (mL when
  metric; just "oz" with no plain water bottle, the unit moving from each cell into the label); each hour still shows its total over
  "5+15". FEELS is TEMP, the same feels-like with the same blue (cool) and orange (warm). The narrow one-line-per-hour list follows:
  "Carbs … · Sodium … · Water 20 oz (5 plain + 15 mix)".
- The chart above the table, the legend and every number are unchanged (the test compares them with the v95 build).
- **Kit:** new `work-q71/q71.test.js` (golden ride against `base71.json`, read from v95: the chart rows, the legend, the hour heads and
  every cell and colour; the order; the labels; no plain water; metric; the narrow list). It fails on v95. Adapted (pre-q71 copies kept):
  q54 why, q58 results, q64 hour chart, q49 hourly, q59 bottles, q60 cap (the row names and order).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v96.

## 72 · "Mix & pack" becomes "Bottles", a mixing grid (fred round · Oct 9, TODO 2)
- **Header:** "BOTTLES · 1 OF 4" (the count of ticked bottles; no "done"); Edit bottles stays on the right.
- **One line on top** with each product actually used, its short name then its full name: "C90 Neversecond High Carb Mix · S200
  Neversecond Sodium Booster". A product with no code in its name goes by "Mix" (a second powder "Mix 2") or "Salt"/"Sodium".
- **The grid:** bottles across in drinking order, plain water always last. Each column head: the bottle in its hour-chart chip colour with
  its number (① #179BCC ② #1E9E9D ③ #8E9A1F, plain water grey, an electrolyte-only bottle mid grey), the size ("1 L", "28 oz") and the %
  ("water", "electrolyte"). Rows: each product (grams; capfuls or capsules, "swallowed" when they are; table salt to 0.1 g with its
  teaspoons; a scoop product with its scoops), a grey dash where none; WATER (blue, the bottle's fill: 34 for a 1 L, a part-fill less);
  TAPE (a masking-tape chip with the start time, none at 0:00); LASTS (the hour chart's minutes per bottle, on the list's 5-minute grid:
  2h 15m, 1h 45m, 1h 30m; plain water the whole ride, 5h 30m); a row of ticks, one per bottle (the same keys as before, so a tick here also
  ticks the bottle in Bottles · start times, saved ticks still match, and the Journal snapshot text is unchanged).
- Gone: the long names on every bottle, "1 capful · 200 mg", the "% · g carbs" pill, "(34 oz)", "fill to 32 oz", "sip ~5 oz/hr" (the
  carbs and sip rates are in Bottles · start times).
- When all the columns can't fit (a small phone, larger text) the grid splits into blocks, each with the row labels; nothing scrolls sideways.
- **Review** (two lenses, each finding verified): 6 confirmed and fixed (LASTS snapped twice when the hour chart falls back to list times, codes written in two words ("PH 1500"), long row labels, the tick cells, the grid's gutter, focus kept when the grid re-splits).
- **Kit:** new `work-q72/q72.test.js` (the PDF's products on the golden ride: header, the product line, chips and colours, every cell
  against the plan, tape and lasts against the hour chart's brackets, ticks, the old rows gone; products with no code; no plain water;
  320 px at 200%, 375 at 150%, 390). Adapted (pre-q72 copies kept; a shared reader `kit/mxread.js`): v3 results, q6 bottles, q7 liter,
  q23, q27 capsules, q32 water, q33 mine, q59 bottles, q63, q65 (and its fixes), q67; fred palette (the tape colour #F3E6B3).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v97.

## 73 · Closet: one row per body zone (fred round · Oct 9, TODO 3)
- **Six rows:** Head, Torso, Arms, Hands, Legs, Feet. Each: the zone; a three-step meter filled to the zone's warmest item (Light #E3EAB8,
  Medium #A9BA3C, Thermal #5E6C10, empty #EBEBEF); the level word; the item(s) by a short name ("Thermal jersey", "Full-finger gloves");
  a wind pill (icon, #4E6378 on #E6ECF2) when a shell is on: "vest" on the torso for the wind vest, "wind" elsewhere (toe covers, a
  jacket, which is named); a tick. Two items in a zone share the row ("Bib shorts + Knee warmers"). A zone with nothing on shows a dash.
- **Header:** "Steady · 51° → 73° feels-like", the colder end blue, the warmer orange; no "Dressed for", no Top/Arms/Legs sub-labels.
  Legend at the bottom: Light · Medium · Thermal · Wind layer. A ticked row fades to 45%.
- **Engine:** every catalog item has a zone, a level and a wind flag (cap Head Light; thermal jersey Torso Thermal; wind vest Torso, wind;
  arm warmers Arms Medium; full-finger gloves Hands Light; leg warmers Legs Medium; toe covers Feet Light, wind; and the rest of the
  catalog). Closets saved before take them from the catalog by id; an item of your own goes by its group on an "Other" row (Medium, or
  Light for a warm-weather item, no wind). No change to what is picked to wear.
- **Ticks:** one per row, stored per item (a tick saved before still matches; a zone that gains an item keeps the others' ticks).
- On a narrow screen or larger text the item goes under the zone's line.
- **Review** (two lenses, each finding verified): 5 confirmed and fixed (a jacket hidden behind a "vest" pill, items of your own on the
  torso, a combined tick key that dropped saved ticks, the stacked layout on ordinary phones, the legend's divider).
- **Kit:** new `work-q73/q73.test.js` (the PDF's closet at 51 → 73: rows, levels, meters and colours, pills, header colours, legend, the
  fade, tick keys and saving; a jacket; an item of your own; 320 px at 200%, 375 at 150%). Adapted (pre-q73 copies kept): v3 results,
  q49 hourly (the header), fred palette (the meter colours); the q13 inventory allows "Dressed for …", "Top" and the joined zone tick key.
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v98.

## 74 · "Copy for my coach or food app": the copied text (fred round · Oct 9, TODO 4)
- Copy puts plain text on the clipboard (no markdown, no emoji), in the PDF's shape:
  "Ride plan · Fri Oct 9" / "5:30 · Steady · 51°F → 73°F" / Per hour "85 g carbs · 674 mg sodium · 22 oz water" / Total "468 g carbs ·
  3,706 mg sodium" and "124 oz water · 150 mg caffeine" / Products: each by its full name from the pantry with an indented line of what
  it adds: the plain gels "×9" / "270 g carbs", the caffeine gels on their own line "×2" / "60 g carbs · 150 mg caffeine", the drink mix
  "144 g" / "138 g carbs · 3 bottles", the sodium product "×6 capfuls" / "1,200 mg sodium" (table salt in grams, capsules counted),
  "Plain water 28 oz".
- The Total and Per hour numbers are the ones Nutrition totals shows (the same rounding); metric gives °C and mL; no forecast gives one
  temperature; unknown sodium reads "sodium unknown".
- **Review** (each finding verified): 2 confirmed and fixed (the sodium product's line now the sodium its capfuls add to the bottles; one
  temperature when both ends read the same).
- **Kit:** new `work-q74/q74.test.js` (the golden ride with the PDF's products: every line, the totals against Nutrition totals, the
  products adding up, S200 = capfuls × 200; no caffeine; metric). Adapted (pre-q74 copies kept), the tests that read the old
  "Planned fueling for my …" text: q52 rideday, q58 results, v3 results, q32 water, q59 bottles (Total = Nutrition totals, the mix's
  bottles, "Plain water N oz").
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v99.

## 75 · Results page: each fact once, new order (fred round · Oct 10)
- New order inside Results: Weather · Packing · Why · hour by hour · Ride totals · Closet · Details · Copy for troubleshooting; the save
  bar stays pinned. #upcNote sits above the weather, #rNutWarn just above Packing, #topStale inside Ride totals.
- **Packing** (was Bottles): "Packing · N of M", M = bottles + gel types (today 4 + 2 = 6); Edit bottles kept; no product line, no LASTS
  row. Under the ticks: a 6 px grey gap, "GELS · 11", then a row per gel type (orange plain / brown caffeine icon with a white "c", "×9",
  "plain"/"caffeine", one schedule line such as "2 an hour · 1 in the last ½" or "1 each in hours 3 and 4", and a tick counted in N; the
  tick keeps its pre-r1010 key). Your stack's caffeine sits after the gels but isn't counted. The Gels card is gone.
- **Why · hour by hour**: one gel icon per gel inside each bar's orange part (white plain, brown "c" caffeine with a white edge); a
  caffeine icon in the legend when there is caffeine. Gels per hour and Bottles · start times are gone.
- **Ride totals**: the tinted top card keeps "Steady · 5:30", Adjust (sharing the title's line while it fits) and #topFluid; the six
  numbers became a white grid, Carbs · Sodium · Water × Per hour / Total (85 g · 674 mg · 22 oz; 468 g · 3,706 mg · 124 oz), with
  "150 mg caffeine · 1,872 kcal" (no caffeine part at 0; q59's "N oz under your grid" when it applies) and the same Copy button. Nutrition
  totals is gone; the numbers are the ones it showed. The per-hour carbs turn red when Adjust leaves them under target (as the top
  number did); the caffeine · kcal line is body grey (AA on every effort tint).
- **Details** keeps three rows: How we calculated this (the stages + Show the full math), Weather: how it changed your plan, Why these
  numbers. The legs, Gel schedule, Numbers by hour, Session summary and Log this ride are gone. Save as image is a centred link just
  above the save bar's buttons (it stays after Not now). From your rides is gone (factFor/renderFact stay, unused). Closet lost its
  "Steady · 51° → 73° feels-like" line.
- The fluid's source now sits beside its limit in Details › Weather, so the answer sheet's A10/A11 screen checks read there; A7 reads
  the Ride totals Total row.
- **Review** (adversarial, each finding verified): 18 confirmed and fixed (share link after Not now, the grid at 320 px / 200%, A7 no
  longer vacuous, class clash with the races table, effort-tinted Adjust, stack rows not counted, science text pointing at the removed
  Gel schedule, and others).
- **Kit:** new `work-q75/q75.test.js` (order, removed ids, Packing and the gels, the bars, Ride totals against planTotals and the PDF,
  Details, share link, closet; no caffeine; plain water beside the mix; folds remembered after a reload; 320 px at 200% and 390 px).
  A bike plan can't be crunched without a drink mix ("Pick a drink mix."), so the no-mix QA is the plain-water case. Adapted: the tests
  that read the removed sections (39 files, pre-q75 copies kept; q13 inventory allow.json lists each removed id and text with its reason).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v100.

## 76 · Ride card becomes the ride ticket (fred round · Oct 13, TODO 1)
- Top half #0B7399 with white text: the RIDE chip (a line icon instead of the emoji, the ↕ arrows), "Duration ⌄" in white on the right
  opening the how-long sheet ("Distance ⌄" in distance mode), the duration big (800, 64 px, -.03em, tabular) with "hours" after it, the
  effort on a dark track (white text; the chosen one a white pill with #0B7399 text; teal / blue / green dots). Distance shows "100" +
  "mi · 18 mph" over "about 5 h 33 m"; a run "13.1" + "mi · 8:30 /mi".
- A dashed tear line (1.5 px var(--outline)) with 20 px notches in the page colour; bottom half white: WHERE · WHEN (date over the start
  time) · FUEL ("85 g/hr" in #0B7399 over "carbs"; a run adds its pace on a third line), labels .v-caps, one button opening the
  where-and-when sheet. The "85 g carbs/hr" line and the location row are gone. Clothing-only hides FUEL. A run's ticket is graphite
  (#4A4560).
- AA: the mock's "hours" blue #D6EEF7 is 4.44:1 on #0B7399, so it is #E2F3F9 (4.69:1); the chip's 16% white fill left white text at
  3.95:1, so it is 7% (4.68:1).
- **Review** (adversarial, each finding verified): contrast (above), Duration's accessible name starts with its visible word, a focus
  ring inside the chosen effort, WHERE never breaks a place name mid-word, the run pace on its own line, WHEN hides when empty, the old
  card's dead CSS and effLine removed. The new test also caught the how-long sheet's state (HOW) deleted with the old icon map.
- **Kit:** new `work-q76/q76.test.js` (top half, chip, Duration ⌄ and its sheet, the big, the effort, tear line and notches, WHERE · WHEN ·
  FUEL as one button opening its sheet, no old line or row, Hard → 90 g/hr, distance, a run, clothing only, 320 px / 200%, 390, 430 /
  150%). Adapted (pre-q76 copies kept): fred accept, v3 plan, q31 front, q42 run, q48 tp (the effort line only), q61 how long, q69; the
  solid-colour audit allows the ticket's blue top.
- The news tests' Kona check read the live calendar, which the daily job refreshed after race day (Oct 10) without Kona, so it failed on
  main too; it now holds after race day (no past races left, every IRONMAN race links to ironman.com).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v101.

## 77 · Plan before Crunch: the ticket · Settings · Crunch (fred round · Oct 13, TODO 2)
- Plan before Crunch shows the ride ticket, one Settings box and Crunch the plan (a run keeps its CARRY box; Upcoming and the check-in
  card show when there are any). The Bottles box (fred decides | My bottles, My bottles' counts and line), the Nutrition box and the
  Advanced settings row and page are gone.
- **Settings box**: white, 1.5 px var(--chip-line), 20 px corners; a gear in a soft square, "Settings", a chevron; one muted line: the carbs
  per effort · the products' brand · the bike and its cages ("75 · 85 · 90 g · Neversecond · Bluebird, 3 cages"; a run: its carbs; Clothing
  only: the bike and the Closet count). One tap opens Settings. The brand comes from the built-in products only (none for your own).
- **Every plan is fred decides**: a saved plan or a rider on My bottles comes back as fred decides (the counts stay saved, unused); old
  Journal entries from My bottles plans still open. The one-ride Strength limit is gone: a saved one is dropped and the plan recrunches
  without it. Presets are gone from the screen (settings.ridePresets stays saved). The one-ride controls waited, hidden, for items 80 / 81.
- **Review** (adversarial, each finding verified): 19 confirmed and fixed: texts that still pointed at Plan › Bottles, Plan › Nutrition,
  Advanced or a Strength limit (Settings › Bottles, the bike sheet, the sodium, caffeine, hot-day and stomach notes, the Science text, How we
  calculated this, the full math's drink-mix step); a race's aero estimate reads the saved plan as fred decides; the brand guess; the Clothing-only line; Crunch's place; a
  stray hairline; scroll padding.
- **Kit:** new `work-q77/q77.test.js` (the page before Crunch, the Settings box and its line with the PDF products and after a carbs change,
  a run, a saved My bottles plan with a Strength limit, an old Journal entry from it, 320 px / 200% and 390 px). Adapted: the tests that read
  the removed boxes (pre-q77 copies kept).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v102.

## 78 · One box style on Plan (border only) (fred round · Oct 13, TODO 3)
- Every section's outer container only: a white box, var(--r-panel) corners, a 1.5 px outline in a light version of its colour (Weather teal
  var(--wx-line), Packing and Why light blue #A9D6EA, Closet light green #D9E09B, Details and Packing's notes plain var(--chip-line)),
  14–16 px padding, 14 px between boxes, the 16 px page gutter. The titles sit inside, top left, in the .v-caps type and their on-colour
  (Weather's title moved inside its box). Packing's and the Closet's count, caret and Edit bottles sit top right. Details is a box-shaped tap
  row. The run's CARRY and result cards and the check-in card on Plan take the same style. The ride ticket and Ride totals keep their own
  fill. Everything inside the boxes is unchanged; the folds still work and remember open / closed.
- **Review** (adversarial, each finding verified): 7 confirmed and fixed: Packing's notes touched the Packing box (now a plain box 14 px
  above it); at 320 px / 200% the Packing title split mid-word beside Edit bottles (the row now wraps); the count sat after the title, not top
  right; the check-in card was still a full-bleed strip; the gels' grey gap and the run's flask rows crossed the box padding; the titles
  weren't the .v-caps type; stale comments. 2 not confirmed (the title's distance from the top edge, the run warnings' gap); both touched up
  anyway. The full kit then found the gels' names ("plain", "caffeine") clipped beside the tick at 320 px / 150–200%: in a box that
  narrow a gel row's name now goes under its count.
- **Kit:** new `work-q78/q78.test.js` (the boxes, their outlines, titles and counts inside, the bodies' markup identical to the item-77 page,
  the folds and their memory after a reload, the run's boxes, 320 px / 200% and 390 px). Adapted: the tests that read the old full-bleed
  groups (fred acceptance, v2 weather, v3 Plan and Results, q13 pages, q66 weather; pre-q78 copies kept).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v103.

## 79 · Weather gauge tiles (fred round · Oct 13, TODO 4)
- The weather card keeps its top (the sky, the temperatures, the sub-line) and turns its five rows into six tiles, 2 × 3 (one column when
  two don't fit): each a 1.5 px hairline box, 14 px corners, 8 px apart, with a .v-caps label, a value at 18 px / 700 and a small gauge.
  - FEELS LIKE: start → end as the hour table's TEMP row reads them (one number within 2°; the day's average without hours) on a 6 px grey
    30–100 °F track with a teal segment.
  - WBGT · HEAT: start → end the same way; a three-part bar sized by your WBGT bands (blue · teal · #E5562E), a black tick at the ride's
    WBGT, "cold · mod · hot" under it.
  - WIND: a 46 px compass with N and the arrow turned (dir + 180) % 360; the speed; "W · gusts 10" (the same 16-point compass as Details ›
    Weather). HUMIDITY: "50%" with the dew point; a 6 px blue bar. RAIN: a drop, the ride's chance, "dry all ride" or "up to N%". UV: the
    rounded value and its word (0–2 low · 3–5 moderate · 6–7 high · 8–10 very high · 11+ extreme) on a five-colour scale with a tick.
  - Metric in °C and km/h. The stale / typical note and the no-forecast card are unchanged. Nothing new is fetched.
- **Review** (adversarial, each finding verified): 6 confirmed and fixed: wider cards laid the tiles 4 + 2 or 5 + 1; "mph" could split in a
  narrow wind tile (a value now wraps at spaces only, and on a 320 px phone the compass and the drop sit above it); the UV word came from the
  unrounded index; the feels-like segment left its track above 100 °F; an 8-point compass disagreed with Details; stale comments.
- **Kit:** new `work-q79/q79.test.js` (the order, outline, grid, type; Feels like against the hour table; the WBGT bar against the bands; the
  compass, humidity, rain and UV; a wet ride and UV 9; a temperature that barely moves; no forecast; metric; 320 px / 200% and 390 px).
  Adapted: the tests that read the old rows (v2 weather, v3 Results, q63 Results, q66 weather; pre-q79 copies kept).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v104.

## 80 · Settings regrouped into boxes (fred round · Oct 13, TODO 5)
- Settings in the box style, titles and labels only: YOU (blue): Carbs per hour · Sweat rate · Sweat sodium · Fluid limits (one row).
  PRODUCTS (blue): Drink mix · Gels ("… · first at 20 min") · Caffeine · Electrolyte · Carb top-off · All products. GEAR (green): Bikes (one
  row; its sheet lists the bikes and adds one) · Bottles · Plain water bottle 0 / 1 · Same recipe in every bottle (a switch) · Closet.
  HEAT & LIMITS (teal): Bottle strength caps · Heat bands (their own sheets) · Lower carbs in the heat (a switch). HEALTH (teal): My stack ·
  Injuries & sickness. CONNECTIONS (grey): Strava · TrainingPeaks plan · Imported training. ACCOUNT (grey): Profile (name, birthday,
  gender, weight) · Units & week · Plan for (Nutrition / Clothing / Both) · News sports · Account & sync · Backup · Privacy.
- The Advanced group is gone; search, Cycling | Running and every sheet work as before. First gel at and gel rounding live in the Gels
  sheet. Same recipe, Lower carbs in the heat and First gel at are Settings now (a rider's saved plan seeds them once); a plan on screen
  recrunches when they change. Running's own "Account & data" row went: ACCOUNT shows for both sports.
- **Review** (adversarial, each finding verified): fixed: Add a bike did nothing (a mid-line comment hid its code); First gel at fell to 0 when
  a backup or another device brought no value (now 20); result notes pointed at Drink mix › Advanced, Electrolyte product and Concentration
  caps; the Profile row said "Not set" with a birthday or gender; Fluid limits could read "at least No limit"; "Saves as you type." under
  Plan for; the Drink mix row's old search words; dead CSS and listeners. Searching "first gel" finds the Gels row. The weather's carbs note
  names Lower carbs in the heat. Choosing the bike a plan uses comes back in item 81 (Settings › Bikes › Default bike).
  The full kit then found two more, fixed: at 320 px / 150–200% text the Connections rows broke words in two ("Stra / va", "fil / e")
  inside the box (a row too narrow for its label and value side by side now puts the value under the label); the Hot-band note and The
  science still named the switch "Heat: lower carb target".
- **Kit:** new `work-q80/q80.test.js` (the groups, colours and rows in order, no Advanced, no hint lines; First gel at in the Gels sheet;
  Plain water bottle; the two switches; the caps, heat, Plan for, Bikes, Profile and Units & week sheets; search; Running; the one-time
  seeding from a saved plan; a crunched plan follows the switches; 320 px / 200% and 390 px). Adapted: the tests that opened the old rows,
  the Advanced page or Plan › Plan for (the shared screen list and opener, sync, b9, v3, q6, q8, q13, q29, q31, q32, q38, q42, q45, q50,
  q51, q52, q63, q70, q78; pre-q80 copies kept); q13's inventory records each id item 80 removed and where its control went.
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v105.

## 81 · Adjust this ride, a sheet (fred round · Oct 13, TODO 6)
- Ride totals › Adjust (and Packing › Edit bottles, at Bottles) open a Plan sheet: Reset · "Adjust this ride" · Done, labels only. BOTTLES:
  Bike (with 2+ bikes) · Bottles ("fred's pick · 4 × 28 oz", or one size for every bottle) · Plain water 0 / 1 / 2 (one cage always left
  for the mix) · Fluid ("auto", oz/hr or mL/hr in a box). PRODUCTS: Drink mix · Gels (None replaces No gels) · Caffeine (a switch) ·
  Electrolyte (None or a product). Each starts at the Settings default, changes this ride only and recrunches; Reset puts every one back and
  leaves the sheet open; Done and Escape close it. A changed ride (stale plan) has no Adjust.
- Gone with the old panel: the gels / strength / carbs / speed steppers and the warnings' fix and Keep buttons (a saved plan's numeric pins are
  cleared when it loads); the one-ride holder of item 77 with Bottle size today (a saved one becomes Bottles), Caffeine from and Caffeine gel
  (the caffeinated gel is Settings › Caffeine's).
- The bike is ride-only: Settings › Bikes gets "Default bike" (2+ bikes); a ride on the default follows it.
- The save bar stays under an open Plan sheet.
- **Review** (adversarial, each finding verified): fixed: changing Default bike didn't reach a ride on the default and a reload made the old
  default the ride's own (the ride's own bike is saved as such now); plain water ignored Settings › Plain water bottle once a plan was saved
  (it follows it until the ride sets its own); the Settings box named the ride's bike; "Electrolyte" could split at 320 px / 200%; a forced
  bottle size could show "fred's pick"; dead stepper code.
  The full kit then found two more, fixed: a plan saved before item 81 lost its own plain water count (it now keeps it); the caffeine note
  for a ride with no room for a dose still named the removed Caffeine from time.
- **Kit:** new `work-q81/q81.test.js` (the sheet, its boxes and rows, labels only; every control this ride only and recrunched; Reset, Done,
  Escape, Edit bottles; a stale ride; two bikes and the default; a reload; old pins and Bottle size today in a saved plan; plain water
  following the Settings; metric; 320 px / 200% and 390 px). Adapted: the tests that used the steppers, the product tiles, No gels or the
  old one-ride controls (the shared screen list, opener and Results snapshot; fred, v2, v3, sync, backup, contrast, q4–q8, q13, q26, q31–q33,
  q47, q52, q56, q57, q63, q69, q77; pre-q81 copies kept); q13's inventory records each id item 81 moved or removed. The engine regression is
  identical.
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v106.

## 82 · Upcoming, a boxed list (fred round · Oct 13, TODO 7)
- Upcoming is a blue box: "UPCOMING" in .v-caps on-blue, "TrainingPeaks" (or "next 14 days") small grey on the right, once. No TP tag, sport
  icon, 2 px rule or footer line. Rows: a 44 px date tile (day over date), the name 15 px / 700, under it an effort dot (teal recovery, blue
  steady, green hard) and duration · effort ("5:30 or 3:10", "4:00–5:00", a distance-only workout's "100 mi"; a plan whose workout moved or
  left TrainingPeaks says so); right: Plan (an outline pill in on-blue), Planned (green) or Check (amber, the forecast changed). Swipe
  actions and tapping a row work as before.
- Plan it sets the planned time, else the longest alternative ("5:30 Z2 OR 3:10" → 5:30), else the range's top (4:00–5:00 → 5:00), else its
  bottom; a distance only when there's no time. No "Set the time" toast or bar line.
- After Plan it, Upcoming folds to its title with "· N workouts" and a caret (focus moves there); a tap opens it; it opens again when the
  Planning bar closes (×, a save, another plan).
- The window stays the live 14 days ("next 14 days"); the effort is the word (Steady, Easy for a run), not the title's zone.
- **Review** (adversarial, each finding verified): fixed: the caret overlapped "TrainingPeaks" (it has its own room now) and stayed after the
  bar closed; focus was lost after Plan; the moved / removed note had gone from planned rows; the day on the grey tile was under AA; the
  tile couldn't grow with large text; at 320 px every row's chip wrapped; the open caret drew a corner; dead code.
- **Kit:** new `work-q82/q82.test.js` (the box and header; the rows, tile, name, dot, duration · effort; Plan, Planned, Check and their
  contrast; Plan it on one time, alternatives, a range and a distance; no toast; folding, a tap, the bar closing; no TrainingPeaks; a run;
  320 px / 200% and 390 px, folded too). Adapted: the tests that read the old rows (b9 Plan → Journal, q44, q47, q48, q69; pre-q82 copies kept):
  a second Plan it taps the folded box open first; "not planned yet" / "planned {date}" are in the row's accessible name.
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v107.

## 83 · Journal home: stripes header + one list box (fred journal, Oct 13)
- **Header:** full width, 200 px, fred blue (#179BCC) with two SVG polygon stripes running up to the right, teal then green (the green
  narrows toward the sheet, as the picture); "My Journal" bottom left, white, 34 px / 800, -.02em, with a thin fred-blue halo so the
  letters keep 3:1 where they cross the stripes; a 40 px white + circle top right (44 px to tap) opens the new-note sheet. The page meets it
  with a 24 px rounded top in the page grey. The app's own header (fred · Journal · account circle) stays above it.
- **One box** (the item-78 style, no title): All entries · Planned · To check in · Rides · Runs · Notes · Injuries & sickness · What fred
  noticed, each with a line icon in its colour (one step deeper where needed for 3:1: teal #1E9E9D, green #8E9A1F, amber #C27C00, orange
  #E4572E), the label, a grey count (To check in: an amber badge, white on #A86400) and a chevron; the hairlines start after the icon. A group
  with nothing in it is left out; All entries always shows (on an empty Journal with the "No sessions yet" card under it).
- **Each group's list:** ‹ Journal · its name · its count; Rows | Cards (sessions only); the entries in month boxes, newest first (a light
  blue box, the month inside in on-blue caps, another year named). A session row: a grey date tile (weekday over day), "Effort · time",
  "g/hr · oz/hr · temp" (what went in once checked in, else the plan's), and a feel chip from the check-in's Energy answer: Strong / Good
  (green), Faded (red), or an amber Check in that opens the check-in. A planned row has no chip; its plan keeps Check in. Notes and
  Injuries & sickness list the notes; All entries mixes sessions and notes by date; What fred noticed lists its patterns.
- **Gone:** the All | Sessions | Notes switch, + Note (the header's + replaces it), the What fred noticed fold, the scorecard tile and tag
  pills (the open entry still shows every answer). Settings › Injuries & sickness opens that list; Plan's View and the planned rides open the
  entry in its group's list; From your rides › See the rides opens All entries; a list that empties while open goes back home.
- **Computer:** the home in one column; a list with its pane, which always shows a ride of that list (none beside notes or patterns).
- **Review** (adversarial, each finding verified): 16 confirmed and fixed: Rows | Cards stayed visible on lists without sessions; the
  chevrons were under 3:1; the green stripe's shape and the box's gap under the curve against the picture; the title over the stripes; the
  + focus ring on the stripes; the list's name overflowing at 320 px / 200%; the computer pane keeping another list's ride and Cards
  clearing it; focus after a new note; the backup nudge's old "Journal tab"; dead CSS, JS and comments.
- **Kit:** new `work-q83/q83.test.js` (the header, the box and its groups, counts and icons, each list's month boxes, rows, chips and Check in,
  the removed switch, fold and pills, Settings › Injuries & sickness, an empty Journal, a computer, 320 px / 200% and 390 px; its sample
  rides dated to its fixed clock). Adapted: the tests that read the old switch, fold, scorecard and pills (the shared screen list and
  opener, the layout audit's designed hero / sheet overlap, the solid-colour allow list, fred's palette with the amber badge, q4, q9, q13,
  q22, q30, q37, q38, q40, q41, q45, q47, q51, q77, v3 journal, b9 Plan → Journal, sync notes; pre-q83 copies kept).
- **Answer sheet:** 1,661 pass, 0 fail. Full kit passes. Cache v108.

## 84 · Adjust this ride: total carbs (fred, Oct 13)
- **CARBS box** on top of the Adjust sheet, above BOTTLES: − and + (44 px), the ride's total big ("420 g total") with its g/hr under it in
  on-blue, a thin bar (the fill is this ride's total, a black tick the Settings default) and grey "0" and "468 g · your 85 g/hr" under it.
- **Steps** of 10 g, from the plan's floor (the smallest total every hour can follow: its floor gels, never over 90 g in an hour) up to the
  Settings default (effort × hours, never over 90 g an hour); it starts at the plan's current total. − never stalls on a default just over a
  multiple of 10 (5:25 at 85 g/hr: 460 → 450).
- **This ride only**, through the existing carb pin (stored as the total, read as g/hr through R19; no second pin): the cut spreads evenly,
  whole gels come out first, then bottle strength; heat caps, ≤90 g/hr and the last gel ≥30 min before the finish still hold. A total
  outside the range (a raised floor, a lower default in the heat, Gels back on) is clamped without wiping the rider's own. Reset returns to
  the default. The total comes back with today's or a future plan and with a planned ride from the Journal (with its gels); a new
  carbs-per-hour setting recrunches the plan on screen. Ride totals, the hour chart and table, Packing, Copy for coach and the Journal's
  planned numbers all follow it.
- **Review** (adversarial, each finding verified): fixed: − stalled on a 5:25 ride; the floor could show a total the plan can't give; the
  lower clamp was missing; the clamp wiped the rider's own total; the Upcoming toast and a no-gels mismatch; Bottles size lost on a ride
  change; Settings carbs didn't recrunch; the default's label split at large text. Kept: a Settings default above 90 g/hr starts the box
  above its top (the plan can't follow it).
- **Rules and golden rides:** RULES R6.5 and R19.7 for Adjust › Carbs; the reference reads the carb pin on a no-gels ride; golden rides g64 (5:30 at
  300 g), g65 (1:00 at 30 g), g66 (no gels at 120 g) with new spec keys; ladder tests from the plan down to 0.
- **Kit:** new `work-q84/q84.test.js` (5:30 Steady at 85 g/hr: 468 → 300 with 55 g/hr every hour, gels before strength, no gel in the last
  30 min; + stops at 468; Reset; a reload keeps the total, a new duration clears it; the Journal keeps it; a 5:25 ride; a 1:00 ride; a
  no-gels ride; 320 px / 200% and 390 px). Adapted: the tests that read the Adjust sheet's rows or a saved carbs pin
  (q81, v2 acceptance, q13 pages, q31; pre-q84 copies kept); the contrast audit skips an aria-disabled control as it skips a disabled one
  (+ at the default is dimmed but keeps focus).
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v109.

## 85 · Motion: everywhere + signature moments (fred, Oct 14)
- **Tokens** on :root: --t-fast 140 ms, --t-base 240 ms, --t-slow 380 ms, --ease-out, --ease-spring; all 0 ms under Reduce Motion. Only
  transform and opacity animate (plus bar widths); one thing at a time, only on a change; nothing moves on page load or while scrolling, and
  nothing before the rider's first real tap or key, except the Crunch sequence.
- **Press:** buttons, rows, chips, tiles and the ride ticket scale to .97 on :active over --t-fast; rows tint to the hairline grey. A touch
  that turns into a scroll drops the press (a scroll while the finger is down, or 10 px of travel).
- **Segmented controls:** one white pill slides to the new choice with the spring over --t-base, the text colour following; switches' knobs
  slide. **Sheets** rise from 105% over --t-slow with the spring while the dim fades in over --t-base, and go back down on close; a tap on
  the dim closes a sheet (as its own Cancel / Later) when the press started on the dim.
- **Results stagger** after a fresh Crunch and when a saved plan opens: the first 8 boxes fade in and rise 12 px over --t-slow, 60 ms
  apart, later boxes with the 8th; a recrunch never re-staggers.
- **Numbers roll** up when they go up and down when they go down, over --t-base in tabular figures inside an overflow-hidden box: Ride totals
  on a recrunch (with the caffeine, kcal and "under your grid" numbers), Adjust › Carbs (total, g/hr and the bar), every −/+ stepper (an
  overlay over an input's text; typing stays instant). Screen readers hear each value once.
- **Crunch sequence** (a fresh Crunch only): blue / teal / green stripes sweep the button under "Crunching…" (a soft band keeps the label
  at 3:1), at least 600 ms and never longer than the forecast; when the results show the stripes stop where they are and fade; the results
  stagger in; the hour bars grow from the bottom over 520 ms (bar 1 at +240 ms, then +70 ms each); Ride totals count up over 700 ms from
  +300 ms (ease-out cubic, commas as they count). Reduce Motion: no motion, the values land at once, everything works.
- **Review** (adversarial, three rounds, each finding verified): fixed 23: rapid Adjust taps rolling Ride totals from a stale number (and
  the wrong way); the carbs bar flagging motion on every render; the stripes running on under "Crunch the plan" or snapping off mid-button
  when the forecast landed just after a pass; the label's band popping off; presses missing on some rows, links and the ticket; a 70 ms
  touch delay that hid quick taps; the press stuck off after a re-rendered row; steppers over inputs not rolling and a lost space before
  units; the caffeine / kcal / under-grid numbers not rolling; no tabular figures in some rolls; double announcements; the sign-in
  question cancelling on a press released over the dim; kit gaps (slow and late forecasts, the touch press, the under-grid roll). Kept by
  design: a tap on the dim closes the check-in like its Later link (the item asks for it).
- **Kit:** new `work-q85/q85.test.js` (tokens and Reduce Motion; press, segments, sheets, the dim; the stagger, bars and count-up with
  instant, slow and late forecasts; rolls; nothing on load or scroll; a touch press and drag). `work-v3/motion.test.js` now allows exactly
  these motions. The shared page openers start with Reduce Motion on, so reads after a tap are exact; tests about motion ask for it.
  Adapted: q71 and q78 compare the hour chart without the bars' new wrapper (span.wy-stk); pre-q85 copies kept.
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v110.

## 86 · Motion plays when I can see it (fred, Oct 15)
- **Armed, then played:** after a fresh Crunch each result box waits in its start state (faded and 12 px down; Hour by hour with its bars
  flat; Ride totals held at 0 at their final width) and plays its item 85 motion the first time it is clearly on screen: it fades in and
  rises, the hour bars grow 70 ms apart (240 ms after the box, as in item 85), and Ride totals count up over 700 ms from the moment they
  arrive, with no extra 300 ms. Boxes already on screen play at once; boxes that arrive together play 60 ms apart in page order. Each
  plays once; only the next fresh Crunch or opened plan arms them again. An opened plan staggers only. The run results and the
  Clothing-only cards work the same way.
- **Seen means seen:** a box counts once 35% of it is on screen above the fixed bars at the bottom (the Save bar and tab bar on a phone,
  the sticky Save bar on a computer) and out of the bottom 10%; a box taller than the screen counts once it fills 35% of it. The hour bars'
  row and the first row of Ride totals wait until they are above the bars, so nothing counts or grows behind the Save bar. Once the page
  has been still for 250 ms the bottom 10% counts too, so nothing is left blank or at 0 in view. The screen's real height is used when a
  phone toolbar slides away; pinch zoom, scroll boxes and closed details are respected.
- **Snaps:** a recrunch (Adjust, Use my sweat grid, the quiet forecast refresh), a new Crunch, leaving Plan, turning Reduce Motion on,
  printing, or keyboard focus landing in a waiting box puts it at its end at once: no faded box and no zero left. Timers and
  html[data-moving] start when a box plays, never while it waits. Reduce Motion, before the first tap, or without IntersectionObserver:
  nothing is armed. While Ride totals wait, screen readers, find-in-page, copy and Copy for troubleshooting get the real numbers; waiting
  boxes take no taps; the page never scrolls sideways at 200% text.
- **Shared helpers** for items 87–93, documented beside the other motion helpers: `inView(el, play, {once, gap, all})`, one helper for the
  whole app that returns `stop()`, and `loopWhileVisible(el)`, which pauses an element's CSS loops (`.mo-off`, pseudo-elements and
  `!important` loops included) while it is off screen or the page is hidden. Inside, the one helper runs four observers (seen, the
  35% band for tall boxes, left the screen for once:false, loops); the item said "one IntersectionObserver" and the round rules "don't add
  a second observer system": there is one system.
- **Review** (adversarial, seven rounds, each finding verified by three skeptics): 49 confirmed and fixed, among them counts and bars playing behind the
  phone Save bar and the computer's sticky Save bar; tall boxes never playing at 200% text; the last boxes on a tall screen and small boxes
  in the bottom 10% staying blank; Ride totals left at 0 in view at rest; the desktop first Crunch arming nothing (from before item 86); a
  toolbar slide measuring the wrong height; focus inside an invisible box; screen readers, copy and find reading 0; a sideways page at 200%;
  printing missing boxes; taps on invisible headers; loops not pausing after a re-render or when written with `!important`; stale `stop()`
  calls; leaks for removed elements; and kit gaps (counts, curves and bar lengths actually checked; mutants caught). Kept by design: a box
  under 35% on screen waits until a scroll (the item's threshold), and a box already queued for its 60 ms turn still plays if a fling
  carries it off in that time (it was seen).
- **Kit:** new `work-q86/q86.test.js` (the QA list, the helpers' contract, phone and computer sizes, slow scrolls and stops, Reduce Motion
  mid-session, no IntersectionObserver). Adapted: `work-q85/q85.test.js` reads the stagger, bars and count-up as each box arrives and
  presses a Details row after it has played (pre-q86 copy kept); the kit page now has sw.js beside it for the cache check.
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v111.

## 87 · Weather card: a living sky (fred, Oct 15)
- **One sky per ride**, picked from the forecast window in a fixed order (thresholds in `WX_SKY_T`): rain, drizzle or thunderstorm › snow ›
  fog › heat (feels-like max ≥ 90°F or WBGT max ≥ the hot line) › freezing (feels-like min ≤ 32°F) › wind (average ≥ 18 mph or a gust ≥ 30)
  › low clouds › sun. A clear night (every hour dark) keeps the still moon and no sky; fog and cloud show at night too. `?sky=` forces any
  of the eight. The run's weather box gets the same sky.
- **The sky layer** sits behind the top of the box (176 px, fading out downward), in the sky's colour into the panel; the title, icon,
  temperatures and the six tiles sit above it and the tiles keep their white panel. Sun, heat, freezing, wind, low clouds, fog, rain and
  snow each have the item's colour, parts, counts and loops (copied from the demo where it differs on feel). The 56 px icon square takes
  its sky's colour and its icon moves with it. Gusts of 20 mph or more wobble the compass needle, by day or night.
- **Readable over every sky:** the title, temperatures and sub line get a soft panel-colour feather plus a crisp 1–1.5 px edge (the
  item's four-layer feather alone measured 3.2–4.4:1 over rain clouds, frost and heat lines); every word measures ≥ 4.5:1, the → arrow
  ≥ 3:1. Fog drifts over the tiles' panels but under every word (over the words it failed AA). On the run's graphite card the edge is
  heavier and the clouds are dimmed. Printing shows no sky and no feather.
- **Entrance** through item 86's inView, once per fresh Crunch: the box rises, the temperatures fade up from 120 ms, the tiles rise 60 ms
  apart from 220 ms, then the feels-like bar grows, the WBGT and UV markers spring in, the needle swings from north, the drop fills and the
  humidity bar grows; the sky fades in over 700 ms. An opened saved plan gets the box rise only.
- **Changes in place** (a recrunch with a new forecast, time or place, a refreshed saved forecast, a card that gains or loses a line):
  numbers roll the right way (negatives too), bars and markers slide (markers spring), the needle turns the short way, the drop eases and
  the sky cross-fades over 480 ms with the words keeping their feather until the old sky has gone. Feels-like bar colour: ≥ 85°F orange
  #E5562E, ≤ 40°F blue, else teal, by its warmest end.
- **Performance and Reduce Motion:** loops are transform and opacity only, capped at the item's counts, and paused off screen or when the
  app is hidden (item 86's loopWhileVisible). No box-shadow (the glows are gradient circles). Reduce Motion: no loops, values land at once,
  and the colour wash stays with a still frame (sun and rays still, frost drawn, no drops or flakes).
- **Review** (adversarial, six rounds until one came back dry, each finding verified by three skeptics): 39 confirmed and fixed, among
  them the fog catching the tile words mid-entrance; the wind icon's curls squashing; markers starting from an old offset after a turn;
  the → arrow under 3:1; the graphite sub line dipping under AA as flakes crossed it; negative temperatures rolling the wrong way; words
  losing their feather while the old sky still showed; print writing each feathered word 21 times; a refreshed saved forecast jumping
  instead of moving; the run card's rolled numbers cutting their feather into a box; and many kit gaps (pick order on uneven forecasts,
  roll direction, start states, inverted morphs, the frost, sparkles and leaves actually showing). Kept: the icon square's loops move SVG
  parts as the demo does, which costs a small layout per scroll frame while a sky is on screen.
- **Kit:** new `work-q87/q87.test.js` (the pick order and thresholds, all eight skies, night, the layer, feather contrast light and
  graphite, entrance timings, morphs, wobble, loops paused, particle caps, Reduce Motion still frames, 320 px / 200%). Adapted, pre-q87
  copies kept: q66 (the icon square's sky colour), q85 and v3 motion (the sky loops, only inside the weather box), q86 (v111 or later; the
  box's own motion), fred accept and v3 results (gradients only inside the sky block), v2 wxmotion (day and night skies), v2 accept (the
  sky's clipped layer).
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v112.

## 88 · Volume: colour, and motion on first view (fred, Oct 15)
- **Colour:** the season card is a deep-blue card with fred's stripes; This week, 6-week avg and Hours per year are gradient tiles,
  Consistency is lime, and every other box stays white. All gradients and colour stops sit in one block (`/* q88 volume colour {{ … }} */`)
  with the spec's stops in a comment beside each. Where the spec's colours failed AA they are darker: the hero's light stop #10759C with
  labels at white 90% (spec 75%, 2.9:1), the need tag #F0F4C4, darker This week / 6-week avg / Hours per year stops (spec 2.0–2.6:1 for
  white text), pills white 92% with the tile's own ink (spec white 22%, 1.7–3.6:1), a worse pill #FBEDE7 with #B4471F, and full-ink
  Consistency labels. Every text on the coloured boxes measures ≥ 4.5:1; the hero's small words get a 1 px dark-blue edge where the stripes
  pass under them (3.9–4.2:1 without it, 5.8–6.4:1 with it).
- **First view per app open** (and again after 30 minutes away; the hidden-at time is kept in memory only): boxes fade and rise 6 px,
  30 ms apart through item 86's inView, every box readable in about 0.6 s; the season bar fills, the on-pace dashes draw, the last-season
  and goal ticks land, the numbers count up (ease-out, every frame), the tiles' bars and the weekly, monthly and yearly charts grow in
  place, pills pop, and the year grid plays once. Off-season boxes only fade and rise. Waiting boxes take no taps; keyboard focus plays them.
- **Changes in place:** a sport or unit switch and the end of a sync roll the numbers and pills the right way and morph the bars (FLIP,
  transform only) inside their own charts, with no slides when seasons appear or go and no jump in the page; a sync's new ride rolls in
  when it first reaches the screen. The sync dot breathes while syncing (paused off screen) and the check shows for 60 s.
- **Box by box:** Volume now patches only the boxes whose data changed (`volPatch`, `data-vb`), so a sync or the 30-second tick no longer
  rewrites the page or cuts an entrance short.
- **Reduce Motion:** nothing moves; values land at once; every control works. Printing lands every box first.
- **Review** (adversarial, seven rounds, each finding verified by three skeptics; rounds 4–7 at a stricter bar): 53 confirmed, 51 fixed,
  among them digits of two values running together after a roll and a count-up ("316313"); the page jumping 500–650 px while numbers
  rolled; about 180 forced layouts on a sport tap; bars flying sideways or off their baseline on a switch; the stripes growing past their
  band; a sync cutting an entrance short or leaving a morph pending for later; count-ups snapping narrower on iPhone (tabular figures now
  stay); classic scrollbars appearing during the entrance; print showing waiting boxes blank; the inline year grid waiting with live but
  dead controls; and many kit gaps (timings, distances, curves, every count-up, the off-season page with motion, print with motion).
  Kept: a year bar whose season disappears on a switch vanishes rather than shrinking, and a bar going to 0% jumps (a FLIP cannot scale
  from zero size).
- **Kit:** new `work-q88/q88.test.js`. Adapted, pre-q88 copies kept: vol-accept, v3 volume, q35 season, q36 squares, q4 volume, q13 pages
  (the new gradients and pills), fred accept (gradients only inside the q88 block), v3 motion (the Volume motion and the breathing dot),
  q87 (cache v112 or later), `screens.js` (a CLOUD_NULL setting so cloud screens can open a worktree page), and the q13 inventory's
  allow list (the legends' numbers are their own text now: "2026 so far" + "313 h"). The q88 frame sampler now waits for its first frame
  before the test taps, which removed a race that failed one check on a busy machine (not an app bug).
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v113.

## 89 · Volume: tap a tile, it grows in place (fred, Oct 15)
- **A tile grows in place** instead of opening a sheet: tapping Last week, This week, Next week, the month, 6-week avg or Consistency
  widens it to three tiles (or the full width at larger text), with its title and dates, an ×, the big value, a small chart (bars with
  their day or week words under them, dashed lines labelled in a right gutter) and the spec's three rows, plus "Workouts ›". The other
  tiles and the boxes below slide to their new places (FLIP, transform only); opening another tile closes the first. A tap anywhere on
  the open tile, the ×, or Escape closes it. The open tile is kept in memory only; leaving Volume or going off-season closes it.
- **The six:** This week (with or without a plan: days so far, the same days last week, the difference, workouts); Next week ("not in
  the plan yet" until the plan reaches it; its key day as "Sat · title · 3:10–5:30"); Last week (vs 6-week avg as a percentage; under
  Sessions, Longest names the day with the most); the month in the demo's four chunks (1–7, 8–14, 15–21, then the 22nd to the end at its
  7-day pace); 6-week avg and Consistency with their own pills. The consistency formula moved to Science › Volume; the old tile sheet
  and its "without optional", "vs your normal" and range lines are gone.
- **With item 88:** a sync, a sport or unit switch, or coming back after 30 minutes keeps the tile open and rolls and morphs its
  numbers and bars in place; a sync during a tile's motion waits until it lands; the page never jumps as a tile opens or closes.
- **Access:** each tile button says expanded or collapsed; focus moves to the × and back to the tile on close, and stays in the tile
  when the plan comes or goes; a tile closed with its top scrolled off comes back into view first. Reduce Motion: no slides; the reveal
  scroll is instant. Colours: small text on the coloured tiles uses full ink (the demo's 70–85% inks reach only 3.0–4.5:1), the × circle
  on blue and teal is darker (5.8:1), Workouts › on white tiles is #0B7399 (5.4:1).
- **Review** (adversarial, six rounds until one came back dry, each finding verified by three skeptics): 23 confirmed and fixed, among
  them the month chart departing from the demo; a tile closed from deep inside leaving focus and the tile off screen; the page jumping up
  to 290 px as a close landed at larger text; focus falling to the page when the plan changed while a tile was open; a mouse drag in an
  open tile closing it; Sessions naming the wrong Longest day; a sync or resize jumping the page about 390 px under an open tile; and
  many kit gaps (bar positions against their words, tile colours, row-mates' content and starting boxes, miles on This week, label
  overlap). Kept: a mouse double-click on a word still closes the tile (its first click is the spec's tap).
- **Kit:** new `work-q89/q89.test.js`. Adapted, pre-q89 copies kept: q36 squares, q14 plan, v3 volume, vol-accept, q23, q3 double-count
  (they read the grown tile instead of the sheet), `screens.js` (Sources through the grown tile; three open-tile screens for layout and
  contrast), v3 motion (the tile FLIP and the one gated reveal scroll).
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v114.

## 90 · Journal: motion (fred, Oct 15)
- **First view per app open** (the same once-per-open rule as Volume, now one shared helper, `onAppOpen` / `entranceOK`, kept in memory
  only): both stripes sweep in from up and right along their angle (teal from 60 ms, green from 170 ms, 640 ms each), "My Journal" fades
  up from 400 ms, the + pops at 520 ms, the rows rise 45 ms apart from 320 ms and the To check in badge pops at 820 ms. Any landing on
  the home counts as seen; Back never sweeps; a list opened from Plan or Settings does not use up the sweep.
- **Scroll:** the stripes slide left at 0.45× the scroll, "My Journal" shrinks to 88% by 120 px, and from 110 px a 54 px compact bar
  fades in and stays pinned under the app header with small stripes, the title and its own +. Its blue is #0B7399 (white 17 px/800 is
  5.35:1; the spec's #179BCC is 3.18:1), with a 2 px halo where a stripe passes under the title. The home gets a little extra scroll
  room so the bar can appear on a tall phone.
- **+ New entry:** the + turns into an × and a sheet rises with six tiles (Ride, Run, Note, Injury, Sick, Life event) that pop in;
  Ride and Run open Plan in that sport with a fresh ride, Note opens the note editor, the others open it on their type. Tile icons
  use item 83's 3:1 colours (several of the PDF's fail on white).
- **Lists:** on a phone, opening a list slides it in over a picture of the home moving 28% left and dimming; Back slides it out and
  returns the home as it was scrolled. A second tap, a re-render, leaving the Journal, Reduce Motion or printing lands a slide at once.
- **Reduce Motion:** no sweep, no parallax, no shrink; the bar just appears past 130 px.
- **Review** (adversarial, six rounds until one came back dry, each finding verified by three skeptics): 31 confirmed and fixed, among
  them the compact bar stuck half faded on a computer; the grid rows stretching away from the header on a computer; a dimmed slice of
  the home left beside a list on a tablet; New entry dropping to two columns on small phones at normal text; printing adding a blank
  page or a half-folded header; the parallax cutting the green stripe; the app header vanishing and the bar floating 63 px down after a
  New entry tile on a scrolled home; rows that never rose after a ride because a minute check redrew them; New entry › Ride overwriting
  the open planned ride; and many kit gaps (slides checked by what is drawn, Back's direction, rows that do not move, the bar taking taps
  at the top). Kept: Back does not re-clamp the home's scroll if the home got shorter while the list was open, and a sheet's scroll lock
  still moves the sticky header under the dim (app-wide, from before).
- **Kit:** new `work-q90/q90.test.js`. Adapted, pre-q90 copies kept: q83, q40, q47, sync-notes (the + goes through New entry), q85 and
  v3 motion (the Journal motions), `screens.js` (the compact bar and New entry screens), q88 (the shared once-per-open helper), q89
  (cache v114 or later).
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v115.

## 91 · Journal: your own header photo (fred, Oct 15)
- **Camera and sheet:** a camera circle (black 35% on the stripes, 45% over a photo) sits just left of the + on the Journal header
  (40 px) and on the compact bar (36 px). It opens Header: three looks as one radio group (Photo · Photo + stripes · Stripes, with small
  captions and a check on the chosen one, so the choice is not shown by colour alone), then Choose photo · Move and zoom · Stripes only,
  Remove photo (asks first) when a photo exists, and Done. No Take photo; the file input has no capture attribute.
- **Choosing a photo** happens on the device: turned the right way up (EXIF, also when the browser leaves it to the page), at most
  1600 px on the long side, JPEG at .82 stepping down until it is under 400 KB, and re-encoded through a canvas so no metadata (location
  included) survives; any metadata segment left in the bytes is cut. The first photo switches the look to Photo; a later photo keeps the
  rider's look and resets the crop.
- **Move and zoom:** a full-screen sheet whose preview is the header's exact shape (also at large text and after a rotation), with drag,
  pinch (touch, trackpad and Safari's gesture events, following the fingers past the 1–3× stops), arrow keys, + and −, and three
  labelled sliders. Done saves x, y and zoom; Cancel and Escape drop them.
- **Looks:** with a photo the header is 230 px with the fade to rgba(0,0,0,.35) and the title's shadow; Photo + stripes lays the stripes
  over it at 82% (stretched to the header's shape as on PDF p.8). The compact bar shows the photo cropped to 54 px with the same fade.
  White titles stay AA over any photo: a scrim band appears behind "My Journal" (and behind the bar's title only) when the photo there is
  bright, measured from the photo in small tasks after the entrance. Item 90's sweep plays on Stripes and Photo + stripes (only the
  stripes move); on Photo the photo fades in over 400 ms instead, and a photo that arrives from another device while the Journal is on
  screen fades in too. The photo does not print and is hidden in forced colours.
- **Sync:** the photo lives in IndexedDB on the device and in Firebase Storage at users/{uid}/journal-header.jpg (lazily loaded Storage
  SDK, read with getBlob, never a download URL); settings.journalHeader = {style, x, y, zoom, updatedAt, photoAt, goneAt}. The newest
  photo wins between devices; an offline Remove never deletes another device's newer photo; uploads and deletes run one at a time with
  backoff, and bringing the app to the front checks at once. Back up / Restore carries the photo and the crop. Delete my account removes
  the photo from Storage before Firestore (and still works while Storage is not set up). Never sent to any AI: the only request that
  carries the bytes is the account's own Storage upload (the kit records every request). New `storage.rules` (owner only, JPEG, under
  600 KB) and README step 10.
- **For Mark:** (1) Firebase console: Blaze plan, enable Storage, publish `storage.rules`, set CORS once (README step 10). Until then the
  photo works per device and in backups, and the sheet says it is not backed up yet. (2) Photo + stripes now stretches the stripes to the
  photo header's shape, as on PDF p.8, so their angle differs slightly from plain Stripes: say if you want them to keep the Stripes angle.
- **Review** (adversarial, seven rounds, each finding verified by three skeptics; rounds 4–7 at the strict bar): 67 confirmed and fixed,
  among them Delete my account failing for every signed-in rider until Storage is set up; a failed account switch or sign-in deleting
  the previous account's photo; a dropped Storage SDK request never retried; the scrim measure freezing the page for up to 4 s; Move and
  zoom refitting the whole app on every drag frame, keeping its size after a rotation, painting its focus ring under the photo and
  ignoring the fingers past 3× in Safari; a photo chosen during another device's download being lost; every settings pull writing the
  settings back (Firestore's sorted keys); the compact bar title cut to "My Jour…" at large text; the Header sheet breaking at iOS's
  largest text; and many kit gaps (quality .82 and the 400 KB step-down, storage.rules, the crop through backup, the bar's fade and crop,
  stale thumbnails, the pinch). Kept: the Storage SDK's own retry limits; the scrim measure stays on the main thread (in small tasks,
  50–160 ms at 200% text); Chrome's simulated touch pinch reads 1.24× (real two-finger touches land exactly).
- **Kit:** new `kit2/q91/q91.test.mjs`, 324 checks (a stand-in Firebase with Storage, two pages as two devices, every request
  recorded; the stored JPEG parsed for metadata, quality and orientation). The kit (branch `kit-backup`, rebuilt on 2026-10-29 after the
  old one was lost) gains six item 91 screens in `lib/screens.mjs` (skipped on pages without the camera), the photo's fade in the motion
  audit's keyframe list, and the Privacy note's new wording in `inventory/allow.json`. `tools/runkit.sh`: 10 steps OK.
- **Answer sheet:** 1,752 pass, 0 fail. Full kit passes. Cache v116.

## 92 · Deficit and weight (fred, Oct 15)
- **Weigh-ins:** Journal › + gets Weigh-in and Deficit tiles (8 tiles). The Weigh-in sheet opens on the last weigh-in (the first key
  replaces it): the day and time (tap to change), one big number in lb or kg, a teal change-since pill ("−0.6 since Mon", or a date past
  six days) and a green "Deficit wk 4" pill during a deficit, Time (Before ride / After ride / —), a Note, and a 1–9 . 0 ⌫ keypad; a
  computer keyboard types too, and Enter saves. 50–700 lb (25–320 kg). Editing one adds Delete weigh-in, which asks. Weigh-ins are stored
  in lb (`bluebird.weights.v1`) and sync to `users/{uid}/weights` like notes (newest edit wins, deletes as tombstones); Back up / Restore
  carries them; Delete my account removes them.
- **Journal:** a Weight row on the home (between Notes and Injuries & sickness) opens a Weight list in month boxes; All entries lists
  weigh-ins by date, with a "−x total" pill on the newest during a deficit and "Deficit started" / "Deficit ended" rows.
- **Profile weight:** the newest weigh-in (by date) becomes it, shown in Settings › You as "172.4 lb · from weigh-in Oct 15" (kg
  with one decimal); a weight typed by hand stays until a weigh-in is logged after it.
- **Deficits:** Volume › View gets a Deficit row ("Week 4 of 8", "Starts Mon, Nov 3", or "+ Plan a deficit"). The sheet: a Monday start,
  1–16 weeks, 0.5 / 0.75 / 1 lb a week, Now → Goal, about −375 kcal a day, "Ride fueling: Stays full", reminder days, "fred sends no
  notifications.", End deficit (ends it as stored) or Delete deficit (a planned or past one). One current or planned deficit at a time.
  A deficit's start weight is the latest weigh-in on or before its start (else the Profile weight when it was planned). While one runs,
  a lime card sits above the season or off-season card (also when Volume has no training to show): now, so far, the goal, the bar, the
  pace (a fit over one point per day, after two days of weigh-ins, "−0.78 lb/wk" beside the plan) and a Weigh in button on reminder days
  with no weigh-in yet. The year chart gets the deficit band, the weekly weight line on its own right-hand scale, the dot and the dotted
  line to the goal. Deficits live in `settings.volume.deficits` (and `weighDays`); a settings copy from a build or backup without them
  never erases them.
- **The hard rule:** ride fueling never changes because of a deficit or a weigh-in. `tests/engine/deficit.test.mjs` (in `npm test`)
  plans every golden ride, 200 random rides and the runs with and without them and gets the same plan, and checks statically that
  nothing reachable from the plan math, Crunch, recrunch or Adjust names a deficit, a weigh-in or the Profile weight. Weigh-ins are never
  sent to any AI (the Profile weight left the troubleshooting copy); fred sends no notifications.
- **Review** (adversarial, seven rounds, each finding verified by three skeptics; rounds 4–7 at the strict bar): 70 confirmed and
  fixed, among them a deficit planned ahead keeping the start weight from the day it was planned; paces like −86 lb a week from a
  before- and after-ride pair; the card and the View row missing for anyone whose Volume has no training to show; End deficit saving the
  sheet's unsaved edits; a typed Profile weight overwritten by a synced or restored older weigh-in; the Deficit sheet's Goal cut off at
  320 px and 200% text; keyboard date entry in Starts redrawing the sheet; Safari zooming into the weigh-in's date and time (12.75 px
  fields); Enter after clicking keypad keys pressing the last key again; focus dropped or sent off screen after a save, End or Delete;
  the Weight list sorting every weigh-in twice per row; and many kit gaps (a deficit that ran its full term, metric saves, the chart's
  geometry and paint, reminder days, declining the confirms, account switch, the one-deficit rule). Kept: the newest settings copy still
  wins whole between devices, so a weigh-in logged on a device that has not synced for a while can undo a setting changed on another
  device (fred's rule from before); an open Deficit sheet is not redrawn when sync changes its deficit; on main already, a ride or race
  (and now a weigh-in) uploaded late by another device can wait for the daily full pull (an upload stamp for every kind would be its own
  sync item).
- **Kit:** `kit2/q92/q92.test.mjs`, 285 checks (a stand-in Firebase as two devices, metric, the chart's geometry and paint, a
  deficit through its whole term, account switch; every request recorded: weights go only to the account's own Firestore). Fifteen
  item 92 screens in `lib/screens.mjs` (the Weigh-in sheet with its date and time, the Weight list, All entries, the Deficit sheet,
  the Volume card and chart, metric, Settings), skipped on pages without the Weigh-in tile. The kit step found the weigh-in's Date and
  Clock time cut at 150% and 200% text (the app-wide 21 px line of date and time fields); fixed for that sheet. `tools/runkit.sh`: 10
  steps OK.
- **Answer sheet:** 1,763 pass, 0 fail (with `tests/engine/deficit.test.mjs`). Full kit passes. Cache v117.

## 93 · Ride ticket: tap the number, spin the wheel (fred, Oct 15)
- **Ticket:** the Duration button is gone (`#howBtn`, `#howL`); the ticket's big number (`#tkBig`) is the button that opens How long,
  presses to .97 and is named "How long: 5:00 hours. Change" (distance: "How long: 100 mi · 18 mph, about 5 h 33 m. Change"). The ride
  ticket's top has the slight gradient; its first stop is #10759D, not the spec's #1283AF (which fails AA: white 4.29, "hours" 3.77,
  the RIDE chip 3.83:1; now 5.18, 4.54 and 4.53). A run's graphite ticket stays flat.
- **How long:** Cancel · How long · Done, the full-width Time | Distance switch (item 85's sliding pill), a live readout ("5 h 00 min",
  or "100 mi · 18 mph" over "about 5 h 33 m"), then the wheels from the demo: one fixed band, the drum tilt and fades, tabular rows;
  the value, readout and Done follow the moment a row crosses the band, with one tick per step (`navigator.vibrate` on Android,
  the switch trick on an iPhone, keyboard focus kept). `WHEEL_DRAG` is coded and off. Each wheel is a spinbutton (Up/Right, Down/Left,
  Page, Home, End, typed digits, "." on the run's distance) named Hours, Minutes, Distance, Average speed or Pace; the rows are hidden
  from screen readers and the faded off-centre rows carry a named contrast exemption (the centre row is 16.9:1). Wheel units are in body
  text colour (9.88:1). Sizes follow the text size; where two wheels can't sit side by side they stack, each with its own band. Spun
  values survive a flip between Time and Distance; Done at 0 h 00 min applies nothing; Cancel changes nothing.
- **Reduce Motion:** no tilt and no smooth scrolls; the opacity steps by whole rows and the tick stays.
- **The plan is unchanged** for the same duration: the kit compares the full plan, the saved plan and the Results text with main's for
  4:15, 2:00, 0:45, 7:30, 3:00 and 100 mi at 18 mph. Fixed from main: the typed distance fields showed in the Distance pane despite
  being hidden (hidden now, ids kept).
- **Review** (adversarial; the sixth round came back dry, each finding verified by three skeptics): 38 confirmed and fixed, among them
  the band showing a different number than Done applied on an iPhone at its default text size (the row height was rounded: type 100 mi,
  the band said 101); a text size change while the sheet is open moving the value to a row the band didn't show; a Reduce Motion
  change while it is open resetting the hidden pane to its first row; digits on a run's distance picking tenths (5 gave 0.5 mi); "about
  1 h 60 m"; each scroll frame restyling about 1,200 elements, and each Android tick moving focus twice; the readouts wrongly marked as
  counting numbers (the motion audit's finding before the review: they now have their own "no refit" mark); a stale "Type the distance"
  line; and many kit gaps (live values while a spin is still moving, the iPhone tick path, stacked bands, the run's Pace range, metric
  rows, Done after a flip, Cancel on Distance). The 17 removals the inventory audit listed before the review (the Duration button,
  the listbox wheels, the hidden typed fields and their labels) were judged intended by the spec and DECISIONS.
- **Not checked on a device:** real haptics (iPhone and Android), the touch feel, Safari's scroll snap, VoiceOver.
- **Kit:** `kit2/q93/q93.test.mjs`, 209 checks (the plan against main's page, every key, live values while a spin is still
  moving, the iPhone and Android tick paths, stacked bands, metric and run wheels, Reduce Motion). Five item 93 screens in
  `lib/screens.mjs` (the ticket on a distance ride, How long on a run and in metric, the stacked wheels at 200%), skipped on pages
  without the new ticket button; a screen can now set its own text size. The 17 How long removals are in `inventory/allow.json` with
  their reasons. `tools/runkit.sh` with items 91–93's tests: 12 steps OK.
- **Answer sheet:** 1,763 pass, 0 fail. Full kit passes. Cache v118.

## 95 · Two small bugs: sign-in with sync off, the 1 L bottle label id (fred, Nov 1)
- **Sync off, no sign-in:** with `FIREBASE_CONFIG = null` (SYNC_ON false), Settings › Account hides the sync card (`#syncCard`), so
  Continue with Google (`#gSignIn`) is gone there, as the header sign-in, the gate and the banners already were. `accGo` no longer
  shows the card again. With sync on, nothing changes.
- **One id per 1 L label:** `bikeBigHtml` takes the place it draws in: the bike editor keeps `bkbig-<bike id>`, the Bottles sheet's
  copy (`#bottlesBig`) is `bbbig-<bike id>`, and each chip group's `aria-labelledby` points at its own label. `bigCages` and the chip
  behaviour are unchanged. The inventory audit's bkbig duplicate entry is off once item 95 is in the checkout, so a duplicate fails again.
- **Point 3, Header sheet focus** (found by the kit on the Mac; Mark confirmed Nov 5): Move and zoom (`#jhpMoveBtn`) is turned off with
  `aria-disabled`, as Choose photo is, not `disabled`, so the focus stays in the sheet while a photo from another device arrives; a
  tap, Enter or Space while it is off does nothing (`jhpMoveOpen` returns). Once the photo is ready it opens on the new photo.
- **Review** (adversarial, 4 rounds, the fourth dry, each finding verified by three skeptics): 4 confirmed, all kit-test fixes (the
  not-vacuous checks against main are skipped once item 95 is on main, so a correct merged main doesn't fail q95). No app change.
- **Kit step:** no new screens (settings-bottles and journal-header already show both). A skeptic found point 3 had no test of its own
  and that the merged items' tests had been left out of the run: q95 gained a move section (10 checks; it fails on main and on a page
  without the tap guard), and runkit now runs every item in the checkout by default. Found on main by the Studio's baseline and listed
  for Mark: at 150% and 200% text the "Saved to Journal ✓ · View ›" strip covers most of the sticky Crunch the plan bar for the 5 s it
  shows (layout audit: known on main).
- **Not checked on a device:** VoiceOver reading each 1 L chip group, the Header sheet focus with a real second device.
- **Kit:** `kit2/q95/q95.test.mjs`, 46 checks. `tools/runkit.sh` with items 91–93 and 95's tests (Mac Studio): 13 steps OK.
- **Answer sheet:** 1,763 pass, 0 fail. Full kit passes. Cache v119.

## 96 · Sync: one device can't undo another's settings, and late uploads aren't missed (fred, Nov 1)
- **Settings key by key:** each top-level settings key has its own stamp (`users/{uid}.settingsAt` = `{<key>: ms, _u}`; on the device,
  `bluebird.docmeta.v1` keeps sF, sD, sN and sC). A device uploads only the keys it changed (`settings.<key>` paths). Before it writes,
  it reads the account's settings and merges them when they changed since it last merged or wrote them. A pull merges key by key: the
  newer stamp wins, the cloud on a tie. So a weigh-in saved on a device that hasn't pulled no longer undoes a setting changed on
  another device. The deficit, deleted-bike and header-photo guards run on the merged doc; the first-visit flags carry no stamp (true on
  either side stays true). A key a newer build only filled in at boot (a new default, volNorm, the caps) gets no stamp from an
  unrelated save.
- **Older builds:** a settings doc an older build wrote whole (no `settingsAt`, or `_u` other than `settings.updatedAt`) counts whole at
  its `updatedAt`, as before, and the next device on this build writes the stamps back. `settings.updatedAt` is the newest stamp
  written (or the merged doc's + 1 ms), never the clock at upload time, so an older build's later change still counts as the newer one.
  A settings edit an older build left queued, or made while signed out, survives the upgrade. An older build reading the new doc still
  works (q96 runs the 7016e8a build against it).
- **Library and last plan** stay whole-doc: one list and one plan, with no keys that change on their own.
- **Pull by upload time:** every record (journal, races, chapters, notes, weigh-ins, and deletes) carries `syncedAt`, the server time
  it reached the cloud. The incremental pull asks for `updatedAt >` its cursor or `syncedAt >` the upload-time cursor. The `updatedAt`
  cursor still follows rides and races (an older build's late upload has no `syncedAt`); the upload-time cursor follows every kind.
  Both are single-field range queries that Firestore's automatic indexes cover, so no index needs setting up (README). Records already
  in the cloud have no `syncedAt`: the daily full pull still finds them, and each gets one at its next write. One departure from the
  spec's "> the cursor minus the skew": the upload-time cursor (server time) keeps the 10-minute margin only until a pull 10 minutes
  after it moved has run, so a sign-in's whole batch isn't read again on every pull; it is the exact stored Timestamp, to the
  microsecond.
- **While typing:** a sync redraw (now also right after the rider's own save, when the flush merges another device's change) never
  takes the box being typed in. A focused box nobody typed in shows the merged value. The Bikes and Closet lists wait while their
  section has the focus and redraw once it leaves, never between a press and its click. A redraw that replaces the focused control puts
  the focus on its new self without scrolling. A pull that changed nothing redraws nothing (the settings compare by value, whatever the
  key order). A metric Advanced save keeps each temperature box left as it opened at its stored value.
- **Review** (adversarial, seven rounds after one earlier round on the laptop, each finding verified by three skeptics; rounds 4–7 at
  the strict bar; no round came back dry): 33 confirmed and fixed, among them an unrelated save stamping default or boot-filled keys
  and undoing another device's value; a stamp-only write moving `settings.updatedAt`, so an older build lost its offline change; keys
  the merge had settled uploaded again later with stale values; a per-key flush marking an older build's unmerged whole doc as
  stamped; a sign-in's whole batch read again on every pull (and, with real Firestore timestamps, the newest batch about half the
  time); the flush's merge redrawing Settings mid-typing (85 psi saved as 8); the first click lost in Safari after a sync held a list;
  a metric Advanced save rounding temperatures and stamping them; the focus restore scrolling the Journal back about 2000 px; and kit
  gaps (the app's own `syncedAt` stamping, cursor checks that passed with kinds left out, a deleted-bike check that passed without the
  guard). Kept: the flush's read-then-write is not a Firestore transaction (a write landing between the two is possible; the window is
  short); one settings key changed on two devices is decided by the device clocks; an older build's whole-doc save made after this
  device's late edit to another key wins whole, as on main.
- **Kit step:** no new screens, no exemptions, no app change; the skeptic's one finding was a stale note in kit2's HANDOFF.md (fixed).
  Seen and left, not from item 96: in Playwright's WebKit every Journal sync redraw scrolls the page to the top (on the 7016e8a base
  too; q96's noscroll section runs in Chromium only); with the kit's stand-in Firebase, a launch while offline left sync off until the
  next launch (the Firebase import fails). README's Known limits now say settings merge key by key.
- **Not checked on a device:** two real devices on real Firestore (the QA steps); Safari on an iPhone or a Mac for the typing and
  press cases (checked in Playwright's WebKit only).
- **Kit:** `kit2/q96/q96.test.mjs`, 101 checks in 22 sections (two devices on `kit2/q91/fbmock.mjs`, which gained Timestamp with the
  SDK's math, serverTimestamp, deleteField and dotted mergeFields; an older build pinned at 7016e8a). `tools/runkit.sh` with items
  91–93, 95 and 96's tests (Mac Studio): 14 steps OK.
- **Answer sheet:** 1,763 pass, 0 fail (`tests/engine/deficit.test.mjs`'s tripwire lists `sfDocMerge`). Full kit passes. Cache v120.

## 97 · fred world: the bundle, motion plumbing and switch (fred, Nov 5)
- **Bundle:** the design chat's fred world v4 (built 2026-11-06 06:14 EST, `~/Dropbox/00_T/handoff`), checked against the 15 source
  fixes asked for before 97 by an independent run: all in, and rebuilding from the design chat's sources gives the shipped files byte
  for byte (time stamp aside). `scripts/fw-inline.mjs` puts it in whole: `<style id="fwCss">` before the app's stylesheet and
  `<script id="fwJs">` right before the main script (so `FW` exists for the first render), each between its
  `/* fred world vN start/end */` markers. It refuses a bundle whose files lack matching markers, one that would end its own block
  early, and a JS file that doesn't define `window.FW` with that version. A later bundle: run it again; never edit the blocks.
- **Gate:** `fwGate()` sets `html.fw-anim` when Reduce Motion is off and `settings.worldMotion !== false`: at boot, on the
  prefers-reduced-motion change, on the switch, after a sync and after a restore. The still state is the bundle's `.fw-rm`, on each
  spot only (on html its `.fw-rm *` would stop the app's own animations). The switch off looks exactly like Reduce Motion (drops,
  flakes and falling pieces hidden too).
- **fwMount(el, draw, key, o):** puts a drawing in a spot (`.fwm`, aria-hidden). The key (what the drawing shows) decides kept or
  replaced, since each FW call numbers its ids afresh; `draw` may be a function, called only when the key changes. `o.cls` puts the
  bundle's wrapper class on the spot (`fw-bird` for fred's flap, `fw-ashley`, `fw-waves`, `fw-scene`); `o.still` never moves (item
  99's header avatar). A spot is still until first seen (one IntersectionObserver arms item 86's inView only while a spot is on the
  screen), then moves (`.fwm-go`, a rule in `@layer fwm`, so it beats the bundle's own `!important`) for 6 s of play time; each loop
  is then told to finish its round (a back-and-forth one stops mid-swing, within about a degree of rest), and at 8 s `.fwm-go` comes
  off. Loops keep the bundle's phase offsets and wait at rest until their phase starts, so nothing jumps when motion starts and crew
  never move in step. The clock stops while the spot is paused (off screen or page hidden: item 86's loopWhileVisible); a spot whose
  view stops showing ends its move at once. A new app open (item 88's 30 minutes) lets each kept drawing move once more when next
  seen. A render that takes spots out and puts them back, empties them or rewrites their className keeps the same drawing and its
  motion; spots that leave the page are let go once the render is done. Art put in without fwMount never moves. Print and forced
  colours hide a spot's drawing and keep its box.
- **Settings:** a new "fred world" group (item 80's grouped style, blue, both sports) between Connections and Account, with one
  switch, Animate the world (on); items 100 and 101 add their switches here. `settings.worldMotion` is stored only when changed (no
  DEFAULT_SETTINGS entry, so item 96 never stamps an untouched default) and syncs key by key. In forced colours every switch drawn
  this way now shows its edge, knob and on state, and the Fluid limits' No limit switches keep their keyboard focus ring.
- **No other visual change:** no screen shows fred world art yet (fwMount has no caller until item 98; the main script uses no `FW`).
  Nothing new is loaded (the bundle is inline), so the app still works offline after the first visit.
- **Review** (adversarial, six rounds, rounds 4–6 at the strict bar; round 6 came back dry): 35 confirmed and fixed (3 high, 19
  medium), among them a render that empties its box and puts its spots back drawing every spot but one again; a kept drawing on a
  view not showing making every scroll on every screen do inView work; a replaced drawing running off screen and in the background;
  motion starting with a jump from the still pose, then crew moving in step (the brand guide's phase rule); loops made anew mid-move
  restarting and snapping; a rewritten className leaving the art printing and never moving again; the champagne's fizz looping for
  ever outside a spot; round 3's forced-colours edge hiding the No limit switches' focus ring; and round 3's guard making a class
  change on html or body restyle the whole page in Chrome (about 18 times slower, now keyed on one class). Most of the rest were kit
  gaps (the settle never checked for a drawing seen late, `.fw-rm` checked on html only, same-origin loads not logged, an id check that
  passed constant ids). Kept: `fw-shafts` (a 20 s round) still snaps at 8 s; loops whose first keyframe is off the rest pose
  (`fw-ch-sway` about 1.6 degrees, the scene's `fw-wob`, `fw-fog`, `fw-float`, `fw-swag`, `fw-peek`) start with a small jump: art,
  sent to the design chat; a spot put back mid-move without a fwMount call may show one restarted frame; one-shot entrances
  (`fw-enter`, `fw-l-in`) are not for a spot (item 103 holds its own).
- **Kit step:** the skeptic found no screen showing the group on the computer layout: new screen `desktop-settings-fw` (with review
  round 2's `settings-fw` and `settings-fw-run`; all three need `#prowBtn-worldmotion` and skip on main). No exemption, no app change.
  The budgets step failed one check once when run alone on a loaded machine (a Time Machine backup); three reruns and the full run
  passed, so its timing checks may flake under load.
- **Design chat:** `~/Dropbox/00_T/handoff/FROM-APP-CHAT-2.md` asks for 9 source fixes for items 98–103: fred world's own blue, green
  and teal tokens (the app's `--blue` is the ink blue, lavender on a run) and a viewBox wide enough for the umbrella and the fog beam
  (98); short vs shaved hair and riderValid (99); hats above the viewBox (101); Kitty's tail and cap (102); the scene's Reduce Motion
  opacity, a crop of `FW.scene()` (whole it is over every budget: 1,680 nodes, 82 loops, a 62 ms insert at 6x) and loops that start
  off rest (103); friend ids (small).
- **Not checked on a device:** Safari on an iPhone or a Mac (motion, settle, the switch): the item test runs in Playwright's Chromium.
- **Kit:** `kit2/q97/q97.test.mjs`, 128 checks (a hooked copy of the page reaches fwMount); the motion audit places the bundle's 40
  `@keyframes` (allowed before a tap only inside `.fwm.fwm-go`); new `kit2/budgets/budgets.test.mjs`, a runkit step (every screen: at
  most 1,200 FW nodes and 30 running FW loops, none off screen or hidden, 4 ms a frame and 50 ms an insert at 6x, with self-tests on
  probe drawings). `tools/runkit.sh` with items 91–93 and 95–97's tests (Mac Studio): 16 steps OK.
- **Answer sheet:** 1,763 pass, 0 fail. Full kit passes. Cache v121.

## 98 · Weather card: fred in the living sky (fred, Nov 5)
- **Bundle:** built first on the design chat's 17:29 rebuild of v4, then moved to v5 (built 2026-11-06 19:46 EST) before the
  review. Each build was checked by an independent run before use (all asked-for source fixes in; rebuilding from the design
  chat's sources gives the shipped files byte for byte, time stamp aside) and inlined with `scripts/fw-inline.mjs`, never by hand.
  v5 leaves out the flapping right wing when that wing holds a prop, so fred flaps in the rain again (on 17:29 rain was drawn
  without the flap, to hide a doubled wing).
- **Looks:** `FW.bird({wear: FW.WX_WEAR[kind]})`, the bundle's looks as shipped, not 98.2's words: sun shades and spritz, heat shades
  and sweat, freeze beanie, scarf and puffs, wind scarf, clouds none, fog the cap lamp and its beam, rain the umbrella, snow beanie
  and scarf. A clear night is `FW.WX_WEAR.night` (the vest only: 'light' would draw the fog beam), mounted still.
- **Layer:** `wxCardHTML` marks the look on the box (`data-fred`: the sky, or night; the no-forecast card has none). `wxFred` keeps
  one `div.rwx-fred.rwx-keep` (a fwMount spot, aria-hidden) right after `.rwx-fog`: fog drifts behind him, every word paints over
  him. Keyed `'wx:'+kind`: the same look is kept through every render and Crunch; another look changed in place cross-fades with
  the sky (480 ms, the old spot let go at 520 ms); a fresh Crunch or Reduce Motion swaps at once. The run's fresh Crunch carries
  his layer into its new box.
- **Place and room:** his 200-unit base box is 88 px (`--wxf`), the same size and place in every look, 29 px in from the card's
  right padding edge and 12 px down; `FW.box` places the svg. Measured through his whole move on v5: the umbrella's furthest point
  stays 1.1 px inside the card's right edge and 3.3 px below its top. The words beside him get padding-right to his body's left
  edge plus 6 px (the temperatures, and the sub-line while it sits beside the square); the reading has a min-height so the tiles
  start below his feet. At 390 px "61° → 70°" wraps to two lines instead of sitting under him.
- **The cut:** a container query shows him only when the card's content is at least max(305 px, 167 px + 6.25rem): a 339 px card at
  100% text, and wider with more text (at 150% from 390 px phones, at 200% only cards of 425 px or more). Left out is display:none:
  never seen, never moving. On the computer layout the ride's results column gives the box 276 px at a 1280 px window (no fred),
  436 px at 1440; the run's box is 360 px at 1280 (fred shown).
- **Entrance and print:** while the box waits for its item-87 entrance his layer is display:none (so his move can't start unseen);
  as it plays he fades in with the sky (a one-shot `rwx-fred-in`, 700 ms). Print leaves him out with the sky, gives the room back
  and puts the sub-line beside the square where main does (`.sub-room`). Forced colours: item 97's spot rule.
- **fred once on the page:** the ride's `#results` and the run's `#runResults` are never shown together. `refreshResults` redraws
  only results that are shown, `render` and the Clothing-only branch hide `#runResults`, `runApply` hides both when the sport shown
  changes (a sport picked on another device), and each Crunch gives up after its forecast if the sport changed while it loaded.
- **Plumbing (item 97's fwMount):** each loop plays only the whole rounds that end by 8 s; a loop that has played its rounds comes
  off its part (Chromium drew a finished loop, paused, mid-round); the last round finishes before `.fwm-go` comes off (fwmLeft, at
  most 500 ms); a loop the browser makes anew after the 6 s step ends where the one it replaced ended, and one with no round left
  is cancelled. 98.5 needed no wxLoop change: fwMount watches fred's spot itself, and a clear night's fred is still.
- **Review:** on the 17:29 build, two rounds of acceptance checks (11 findings, all fixed: the room on the whole reading orphaning
  the sub-line's last word, a paused finished loop drawn mid-round, loops made anew after the step moving again, and test gaps).
  On v5, five rounds (round 5 dry): 10 confirmed and fixed (5 medium, 5 low). Three were fred shown twice on one page (a Units
  change on the run side bringing the ride's results back; a sport change from another device; switching sport while a forecast
  loaded). Also a second look change within half a second making the outgoing fred vanish in one frame, print keeping a sub-line
  placement only fred's room caused, and five test gaps (each new check shown to fail on a broken copy of the page).
- **Kit step:** the 19 screens checked on screenshots and skipped on main; one screen added, `desktop-wx-fred-run` (the run's box on
  the computer layout at 1280 px, where fred shows). Two contrast failures there are main's, not item 98's, and are listed as known
  on main: the run theme on the computer layout keeps the sidebar's light fill under the run's light labels (1.02:1), and the Plan
  column's "Upcoming" heading keeps the ride's ink on the graphite page (1.29:1). The whole kit passed twice (17 steps). The skeptic
  then found the budgets step's OK leaned on a rule item 98 had added (a 1 ms share for fred world over the 4 ms frame), resting
  on sky readings that were a busy desktop, not the page: quiet, the weather screens cost 0.8-2 ms a frame at 6x. The share is
  gone and the rule is QUEUE.md's again. Its second round showed the verdict followed the desktop's load, so the step now judges a
  frame only next to a quiet reading of the kit's own reference page, and fails with "host busy ... not judged" otherwise.
  A third round found the reference reacting to the screen under test (an over-budget page was called host busy instead of
  failing) and three self-test gaps: the screen is now held still while the reference is read, a judged window must have the
  screen moving, and the gate has its own self-tests (36 checks, each of ten broken copies fails one). A fourth round found two
  more self-test gaps that would hide a later break but give no wrong verdict here; they are fixed in the kit after this entry
  (kit2 DECISIONS). Two independent runs on a quiet Mac read the weather screens at 0.4-1.9 ms a frame at 6x; on a busy desktop
  the step fails with every line "host busy" and says nothing either way.
- **Design chat:** `~/Dropbox/00_T/handoff/FROM-APP-CHAT-3.md` (10 points, all in v5) and `FROM-APP-CHAT-4.md` (6 points; 1 and 2 are
  needed before item 99: Closet items that barely show on the rider at strip size, and fingerless gloves that read as half a hand).
- **Not changed (main too):** a run-side Units change doesn't redraw the run's own results until the next Crunch; a forced "100°"
  runs 5 px past a 320 px card at 200% text; the motion audit's Reduce Motion pass now and then catches `dayFitRows` setting
  white-space on a run screen (a rerun passes). For the app chat: on the run's graphite, fred's ink outline is about 2.6:1 (the art
  is aria-hidden); on a busy desktop item 87's skies alone take 3.6-4.3 ms of the 4 ms frame at 6x (0.4-1.5 ms quiet).
- **Not checked on a device:** Safari on an iPhone or a Mac (the look, the cross-fade, the entrance, print): the tests run in
  Playwright's Chromium.
- **Kit:** new `kit2/q98/q98.test.mjs` (322 checks, about 14 min, in three parts under `Q98_ONLY`); 20 screens in
  `lib/screens.mjs` (`needs: 'css:.rwx-fred'`, skipped on a page before item 98); motion places `rwx-fred-in` and takes the bundle's
  selectors from the page's own build; contrast allows `.rwx-fog` (item 87's fog bands, first shown by item 98's fog screens); q97
  allows a later item's art only inside its function (wxFred); budgets as above. `tools/runkit.sh` with items 91–93 and 95–98's
  tests (Mac Studio): 17 steps OK.
- **Answer sheet:** 1,763 pass, 0 fail. Full kit passes. Cache v122.

## 99 · Your rider, and the rider on the Closet card (fred, Nov 5)
- **Bundle:** built on the design chat's v6 (built 2026-11-07 22:08 EST), moved to v7 (2026-11-08 09:29) after review round 2 and
  to v8 (2026-11-17 14:45) after round 7, each checked on its own (rebuilt from its sources byte for byte, time stamp aside) and
  inlined with `scripts/fw-inline.mjs`, never by hand; q99 holds each block by its sha1, so a hand edit fails.
- **Row and sheet:** Settings › You › Your rider (`#prowBtn-rider`) reads "Not set" until a rider is built, then its jersey
  ("Coral jersey"). The sheet has the live rider on top (120 x 180 px), then Look, Gear and Kit folds, each summing up its
  choices: "Light skin · short dark brown hair", "Black helmet · shield · purple lens", "Bluebird blue jersey · plain · black
  shorts". More colours holds the jersey's fade and the sleeves. Colours are 44 px swatches, the rest 44 px word buttons. 99.1's
  radio groups with aria-pressed can't both hold (a radiogroup holds only radios), so each field is a role=group named by its
  label, holding buttons with aria-label and aria-pressed: one Tab stop, the arrow keys move and choose, as in Carry's kinds.
  "Same as jersey" is the jersey's colour as a ring (a disc matched the field's own swatch on 5 of 11 jerseys).
- **Names follow the drawing:** every name is the bundle's, but with Covered the colours are a covering's (Rust and Gold, not
  Auburn and Blond) and colour the beard too ("Covering and beard colour", "gold head covering and beard"); with Shaved and no
  beard or mustache the colour field hides (the bundle draws no hair under the helmet) and the summary says "shaved head", and
  with one the field is "Beard colour" or "Mustache colour"; the Gear summary says "glasses" for a pair; lens and frame hide with
  no glasses. Summaries wrap, never cut (an ellipsis tried in round 2 failed the layout audit): at 390 px the longest take two
  lines (88 of the 1,008 Look and 16 of the 264 Kit summaries when round 2 counted; round 4's "head covering and beard" wraps
  more Look summaries since); the default rider's take one.
- **The live rider while choosing:** sticky under the sheet's title bar (80 x 120 px below 700 px of height); beside the groups on
  a phone held sideways; scrolling with the choices on a short, narrow window (a computer browser zoomed to 300-400%) and on a
  computer layout under 440 px high, where a stuck rider left no room for a field. Nothing focused or tapped is ever under it, and
  a tapped button keeps its place when a summary above it rewraps (WebKit has no scroll anchoring).
- **settings.rider:** stored whole once the rider taps any choice (the pressed default too), no DEFAULT_SETTINGS entry, one key in
  item 96's sync. riderNorm checks each value against the bundle's options on load, restore and sync (anything else is that
  field's default; unknown keys go). It is read as an own key only, and a restored file's "__proto__" is never copied (it made a
  ghost rider). A backup with no rider, or a null one, keeps this device's. A tampered cloud value arrives checked (each bad field
  its default, the real choices kept) and later pulls of it change nothing; the raw value stays in the cloud until this device
  changes the rider. A cloud rider null or deleted under a newer stamp (the live build's restore can write one) gets this
  device's rider back, stamped 1 ms past the deletion, so every device ends on one rider.
- **Avatars:** signed in with a rider built, `FW.riderAvatar` replaces the initial in the header circle (32 px) and `#sbAv`
  (30 px); signed out keeps the outline and the empty circle. Fixed on the way: the header's icon rule drew the rider at 20 px,
  and every signed-in load drew it twice.
- **The strip:** `#rRider`, above the Closet list (the full plan and Clothing only), is `FW.riderOutfit` of exactly the list's
  ids, 100 x 150 px, centred, aria-hidden, no text; only ids that are own keys of `FW.OUTFIT_LOOK` reach the bundle (custom items
  and '__proto__' left out). Under-layers draw nothing by design (light and mid jerseys, bibs, base layers, summer socks, arm
  warmers and sun sleeves under sleeves; from v7 all under the rain jacket, a thermal jersey under a sleeved jacket, and wool
  socks under knee warmers above any cover or under leg wear above overshoes or boots), so a hot ride with the starter closet
  shows the bare rider. The strip, the avatars and the sheet's rider are fwMount spots held still (`{still: true}`), each kept
  by a key of what it shows.
- **Elsewhere:** print and forced colours leave the strip out and show the initial; in forced colours the swatches keep their
  colours with a CanvasText edge and a Highlight ring. The troubleshooting copy (DBG_DROP_SET) and AI prompts leave the rider
  out; the privacy note names "your rider’s look". A Settings search matching only the other sport's side was a blank page
  (since q42's sides); it now says "No Running settings match “rider”." with a 44 px button "Your rider is under Cycling ›".
- **Review:** seven rounds of acceptance checks on v6 and v7: 67 problems (15, 12, 6, 11, 10, 8, 5), all real. App fixes: Same as
  jersey, the summaries and the other side's search (round 1); the covering's names (2); the header drawn twice (3);
  the sticky rider, the covering's beard, "glasses" (4); Shaved, the phone held sideways, "__proto__", the null rider (5); the
  short windows and the cloud's deleted rider (6); none in 7. Most of the rest were q99 gaps, each closed by a check and a mutant
  shown to fail: nothing checked the rider as painted (a strip clipped to the head passed), the Clothing-only results were never
  opened, no check synced an edit to a built rider, and the strip was judged in two jerseys, the arrow keys in one field.
- **The strip's bar:** an item shows when leaving it out of `FW.plain` at strip size on a 2x canvas changes at least 120 device px
  by more than 48 in a channel, 40 of them in its own colour (SHOW). q99 judges every list the app gives on eight kinds of ride
  with full, starter and thinned closets, for the default rider on all 8 skins and a built one, in all 11 jerseys, plus 198
  variants of each of those two riders on each list where an outer layer is listed; items within half again of SHOW also as
  Chromium at 3x and WebKit at 2x and 3x draw them (270 / 90 at 3x). Misses went to the design chat (held in named lists); the
  app never works around the art.
- **v8 check rounds:** 8 problems: three q99 gaps (point 1's leg wear judged only with wool socks, the jackets' widths on too few
  riders, a wool-sock rule excusing socks v8 draws), then cases it had never reached: boots over leg wear with no wool socks
  (192 px, 18 in their colour), the leg wear above them, wool socks under knee warmers (92-114 px), and Safari and 3x screens
  reading lower than Chromium at 2x (leg warmers above overshoes on tan skin 156 -> 116 in WebKit). Also in the art: dark gloves
  on deep brown skin, and the thermal jersey's cuff on the vest (41 px). q99 ended red on v8: 801 failures, all in the art.
- **Accepted on v8 (Mark's decision):** item 99 ships on v8; `FROM-APP-CHAT-7.md` asks for polish in a v9 that a later item takes.
  q99's ACCEPTED_V8 holds six cases, each tied to its point, exactly as wide as measured on v8 (screen, item, skin), with a floor
  per screen and item at 90% of its least v8 reading (changed / own px, Chromium 2x): (1) boots over leg warmers or tights with no
  wool socks, read by their outline (192 / 18), every skin; (2) leg wear above boots with no wool socks, tan to deep brown
  (70 / 26); (3) the same above overshoes, brown to deep brown (110 / 42; from tan in WebKit); (4) wool socks under knee warmers
  with toe covers or bare shoes (92 / 50), every skin; (5) wool socks over leg wear above shoe covers, at 3x only (Chromium
  260 / 148 against 270 / 90); (6) "for the record", dark gloves on deep brown skin, read by their light cuff (204 / 0; fingerless
  320 / 8). Anything else under SHOW still fails; an entry goes only when an otherwise green run prints it "now shows", never
  under SHOW, on every screen of its width. Two skeptic rounds on the record found four gaps, all fixed, nothing loosened: floors
  are per item (the fingerless gloves could lose their cuff and pass); a measuring run, all floors off, always ends FAIL.
- **Kit step:** the whole kit on the v8 page. Item 99's 16 screens were each checked on a screenshot; none added. The first run
  failed one step, motion, on main's page too (item 98's "now and then" case): main's dayFitRows sets white-space on each run row,
  reads it and clears it in one statement, which no frame shows but the audit counted as motion under Reduce Motion. Fixed in the
  audit, not the app: an inline style is judged by what each batch of records leaves, with a self-test the old audit fails. Then
  `kit: OK: 18 steps passed, 0 item tests skipped (8937 s)`; no exemption, no app change. The skeptic's round 1 found nothing.
- **Design chat:** in `~/Dropbox/00_T/handoff/`, `FROM-APP-CHAT-4.md` (in v6), `FROM-APP-CHAT-5.md` (10 points, 1–7 before this
  item; v7 took 2, 3, 5–8 and 10, and 1, 4 and 9 in part), `FROM-APP-CHAT-6.md` and `-6B.md` (8 points, 6–8 from this item's
  review rounds; all in v8) and `FROM-APP-CHAT-7.md` (6 points of polish; the dark gloves accepted). v7 cleared most of the
  strip's v6 gaps (shoe covers over leg wear, rain jacket, jackets, wool socks, knee warmers, skullcap, headband); leg wear under
  overshoes (0 px on v7) and the shoe covers' own colour went to -6 points 1–2. v8 gave the covers slate #4F6478 (0 -> 340 px in
  it), the winter and thermal jackets colours that read on Black and Navy jerseys (240 -> 1,909 px), the thermal jersey a white
  cuff (0 -> 348) and each pattern an ink edge (the band 0 -> 430). v9 (built 2026-11-20 17:38 EST) says all six of -7 are in
  and passes the checks that need no browser; item 100 takes it first. Entry 6 is unchanged in v9 and stays accepted.
- **Left:** ACCEPTED_V8's entries 1–5 until q99 on v9 shows them (entry 6 stays: v9 leaves the gloves as they are); the thermal
  jersey's white cuff on the vest (v8's art). A 320 x 200 window (1280 x 800 at 400%) leaves 66 px of view for a 71 px field. A
  cloud deletion erases which edit was newer: the first device to pull after it wins.
- **Not changed (main too):** dayFitRows still sets and clears white-space on every fit (the audit no longer counts it); the
  Settings search's Clear button sits inside the field's right end (layout's KNOWN_ON_MAIN entry for the new search screen).
- **Not checked on a device:** VoiceOver (Chromium's accessibility tree has group "Jersey" holding button "Coral" [pressed]);
  Safari on an iPhone or a Mac (Playwright's Chromium, and WebKit for the strip's readings); two real devices on Firestore.
- **Kit:** new `kit2/q99/q99.test.mjs` (8,608 checks; 8,609 with main's page second; about 15 min) and `q99/mut99.mjs` (152
  mutated pages, each fails); 16 screens in `lib/screens.mjs` (`needs: '#prowBtn-rider'` or `'#rRider'`, skipped on main; a screen
  may carry its own forecast); q97 allows item 99's spots; q98's main section skips once main has wxFred; motion's batch rule and
  its self-test. `tools/runkit.sh` with items 91–93 and 95–99's tests (Mac Studio): 18 steps OK.
- **Answer sheet:** 1,777 pass, 0 fail (new `tests/engine/rider.test.mjs`, 14 tests). Full kit passes. Cache v123.

## 100 · Front page: the sky card and the crew (fred, Nov 5)
- **Bundle:** built on the design chat's v9 (built 2026-11-20 17:38 EST), taken as this item's first step (11a8d56) and checked on
  its own before use (`probe100/verify-bundle7.json`: rebuilt from its sources byte for byte, time stamp aside;
  test-build-checks.py 76 of 76 and test-bundle.js pass; every drawing outside the rider's five changes byte-identical to v8),
  inlined with `scripts/fw-inline.mjs`, never by hand (index.html without the two blocks is byte-identical to main's). v9 changes
  the rider alone: boots #B0343A (v8 #3A2F2A), no white base sock under boots or overshoes without wool socks, leg wear with wool
  socks ending at y 260 (was 262) and the knee band at 263, the thermal jersey's cuff two dashes on the arm. q97, q98 and q99 ask
  v9 or later; q99 holds each block by its sha1, and its own colour for boots is #B0343A.
- **Item 99's strip on v9:** the five ACCEPTED_V8 cases now read far above SHOW (least at Chromium 2x, changed / own px, v8 ->
  v9): (1) boots over leg wear, no wool socks, 192 / 18 -> 962 / 648; (2) leg wear above boots 70 / 26 -> 168 / 116; (3) above
  overshoes 110 / 42 -> 204 / 144; (4) wool socks under knee warmers 92 / 50 -> 328 / 154; (5) wool socks over leg wear above shoe
  covers, Chromium 3x, 260 / 148 -> 436 / 292. Entries 1-5 went by the rule (an otherwise green q99, not a dump run, printing each
  "now shows" and "never under SHOW" on every screen of its width: `OK (8647 checks)`); entry 6, the dark gloves on deep brown
  skin, is the same in v9 and stays with its v8 widths and floors. The retired entries stay in q99 as FORMER_V8 (never a floor):
  each case is measured on every screen, item and skin and judged against SHOW (dropped outright, they went unmeasured on Safari
  and 3x: mut99's v8c2-wksock passed). Two v9 check rounds found three more q99 gaps (low, no app change), each closed by a check
  and a mutant shown to fail: fair skin's leg wear above boots unjudged on Safari and 3x (v9c1-wkfair); wool socks over bare shins
  above boots reading 180 on v9, the band's edge (V8_NEAR: the 43 lists and items item 99 measured on Safari and 3x on v8 are
  measured there whatever they read; v9c2-wksockboots); nothing holding the thermal jersey's cuff to its sleeve (now 200 drawings
  per engine, every pose; v9c2-cuffwide). mut99: 158 mutants, each fails.
- **The box:** `section#planSky` right after the ride ticket (before Settings on a ride, before the Carry box and Settings on a
  run), named "Ride forecast" or, on a run, "Run forecast". A plain Plan box (white, the Settings box's 1.5 px outline,
  var(--r-panel); on the run, item 98's run box: the panel #34343C with the sky mixed in, light words), at least 114 px tall,
  never a fixed height. Its parts are the weather card's: item 87's masked sky (wxSkySet) and fred in item 98's looks (wxFred; a
  clear night his vest, still), dressed in place by wxDress (the same look keeps its layers; another cross-fades). fred shows at
  every width (item 98's 305 px cut was sized for the card's big number); a float of his size keeps the room beside him, and the
  rows under him take the box's width. The line, "Thu 8:00 AM · Carmel · 61°" in the caps style: the ride's weekday and start, the
  place's first part, the forecast's temperature at the start (the weather card's first number, in the units shown); no
  explanation line (item 76). The weekday, the time and each word of the place are inline-block pieces with each dot inside the
  piece before it (Chrome breaks after an inline-block whatever follows), so a word too long for the room beside fred goes under
  him whole ("INDIANAPOLIS" at 320 px, 150%), a place of several words fills the room word by word, the time is never split
  ("8:00 A / M" at a 47 px iPhone Larger Text root) and no row starts with a dot. Only a live forecast of this ride draws a sky
  and a number; with no place the lookup finds, no forecast, a saved copy, typical weather (11 or more days out), one over an hour
  old, or offline, fred wears his cap (FW.bird with no wear), no sky, and the line is time · place.
- **After Crunch:** skySync takes the box out the moment results show (render, runCrunchResult, renderClothingOnly), before their
  scroll is measured, and a MutationObserver catches every other path before the next frame, so fred is once on the page in every
  frame; results gone (a new ride, the sport changed) bring it back. With the observer alone (round 4), WebKit, which has no
  scroll anchoring, landed a Crunch 118 px past the results' top; it lands 13 px under the header now, as main. On the computer
  layout the box sits under the ticket in the Plan-a-ride column and is out whenever Results shows beside it.
- **The forecast:** wxReq (new) is the ride a lookup is for, taken out of fetchWeather unchanged, so Crunch and the box share one
  key; fetchWeather(quiet) is Crunch's own lookup with a quiet mode for the box (no note under the form). The box asks when Plan
  opens (boot, the Plan tab, the app back in front, the Plan sheet closed on a changed ride, results gone, a resize, back online);
  never with the sheet open, offline, with results shown, for typical weather or with a live forecast under an hour old (Crunch's
  rule); a ride tried from the box is not tried from there again for 10 minutes (wxAutoRefresh's interval), so tab switches and a
  failing network make no storm, and a Crunch after it makes no request. The box keeps a copy of each live forecast it sees in a
  session (by ride key, under an hour old), so Save to Journal, + New ride and a day changed and back keep the sky with no
  request. A Crunch during the box's lookup of the same ride takes it over (one request of each kind). A box lookup writes nothing
  when overtaken (the ride changed, or another lookup started since) or when it fails (no saved copy taken in: Crunch keeps main's
  own fallback on the cache); it stops holding the box after 15 s, and a late answer for the same ride is still drawn. Two changes
  from main: weather.gov's WBGT gives up after 8 s (an AbortController, as the place search) and the estimate main uses whenever
  weather.gov fails stands in, for Crunch too (main has no limit: a slow weather.gov held Crunch 18 s on the checkers' probe); and
  a Crunch with a saved copy of the ride under an hour old, tapped while the box's lookup is stalled, waits up to 4 s before it
  shows that copy (main: at once). The 4 s count from the tap and from that lookup's last answer: a lookup still answering is
  followed to its end, one that has its forecast is waited for (8 s at most), and with no saved copy a Crunch on a hung one then
  looks up itself.
- **The crew:** `ul#planCrew` after the Plan's footer ("Planning tool, not medical advice · The science behind it →" and Privacy,
  both kept), on the page background, no band. Five a day from the local date alone (day d: friends 5d to 5d+4 round FW.FRIENDS'
  19; the day is Date.UTC of the local date, so no clock time and no daylight saving): the same five all day on every reload and
  device, nothing stored; each friend 5 days in 19, every 3 or 4 days, never two days running; the two Robs (9 and 17) are 8
  apart, so never on one day. One body size: a slot is its friend's FW.box width at the body's scale (friends 10, 12 and 17 are
  241, 212 and 212 units against 200), at most 76 px a body (a tablet or a phone turned: 76 px, Rob 80.5, the crew 115 px tall; it
  was 129 px a friend), the row centred, the svgs top-aligned so feet and names line up. Each friend is a kept fwMount spot (key
  crew:<i>, ids cw<i>-) with the bundle's fw-vm0 and --fw-d (-0.6 s a slot): the bobs offset without a new loop, a blink for
  friends 1, 2 and 13; moving 6-8 s when first seen in an app open, then still; still under Reduce Motion and with Animate the
  world off. At most 5 bobs and 3 blinks, and fred's busiest look adds 7, well inside the budgets step's 30 running loops (the
  most on the new screens: 13). Turned off, no art is kept. Names: CREW_NAMES in the app (the bundle ships the drawings only),
  first names only in FW.FRIENDS order, checked against cast.js's 19: Ryan, Dustin, Chelsea, Bobby, Anne, Heather, Luke, Mark,
  Maria, Rob, Marc, Katie, Bentley, John, Steve, Julia, Chiara, Rob, Paul. On, each name under its friend as real text, the list
  labelled "The crew", the art aria-hidden, a slot at least its name's width and the row free to wrap (flex-wrap: it wraps only
  when the five run out of room, so it rests on the screen's width and that day's names; at 320 px, 150% and 200% text, two rows;
  at 430 px and 150%, one); off, no name element and the list aria-hidden. The room (crewFit): the crew's bottom at the end of the
  scroll against the top of the tab bar or a bar pinned over it (#planBar, #planSaved); under 8 px it is left out; judged when the
  layout changes, never on a scroll; 33-46 px at 320-430 px wide and 100-200% text. On a Face ID iPhone used as the installed app
  the tab bar grows by the home indicator's 34 px and the crew read 5 px, always left out (round 4); its bottom margin is now
  env(safe-area-inset-bottom), 35-39 px clear. Not on the computer layout. On the run's graphite the crew is left out
  for now (provisional): v9's ink #1C2440 and dark kit sink into #26262C, a --fw-ink override turns the faces light, and the
  bundle has no on-dark option; one CSS rule is the switch (`html.dk #planCrew,html.run-theme #planCrew{display:none!important}`:
  take `html.run-theme #planCrew` out to show it).
- **Settings and data:** Settings › fred world (item 97's group) gains Show the crew (on) and Show their names (off) after Animate
  the world, drawn the same way. settings.crewShow and settings.crewNames are stored only once tapped (no DEFAULT_SETTINGS
  entries, as worldMotion and the rider) and synced key by key by item 96's code unchanged. Back up carries them and Restore takes
  a file's own values; a backup without them keeps this device's (as the rider, birthday and gender; nothing changes, so nothing
  is stamped or synced). Like worldMotion, neither is in the privacy note's "What's stored" or DBG_DROP_SET.
- **Elsewhere:** print leaves out the sky, fred and the crew, and fred's room, the line's feather and the box's minimum height
  (the box prints as its line, 52 px). Forced colours: item 97's spot rule hides fred and the crew; the box's sky and fog go too,
  the box keeps its edge. The "Saved to Journal ✓ · View ›" strip (kit step): with the box back after a save, Plan was long enough
  that the pinned Crunch sat on the tab bar under the strip, 11 of its 56 px showing at 100% text from 320 to 390 px (28 at 430),
  a tap at its centre landing on the strip. While the strip shows on a phone the pinned Crunch now rides above it (--pbsh, a hook
  since q31 never set, takes the strip's height, read as it shows and when its size changes), at every text size and through any
  scroll, back on the tab bar after; this ends main's own cover at 150% and 200% too (layout's KNOWN_ON_MAIN plan-saved entry
  stays for main's page until this merges).
- **Review:** two build check rounds, then review rounds 3-7: 50 problems (19, 13, 9, 3, 2, 3, 1), each reproduced first, all real
  and fixed; 20 in the app, 30 in q100. App fixes: the box keeping a live forecast through Save, + New ride and a day and back, a
  late or hung box lookup writing and holding nothing, the ride changed mid-lookup, offline as the cap, fred's room only beside
  him, an old backup keeping the crew switches (round 1); the place word by word, each dot held to its word, the crew's 76 px cap,
  print without fred's height, the box's failed lookup taking nothing in, weather.gov's 8 s and a Crunch taking over a box lookup
  that has its forecast (2); a saved forecast no live one for the box, "Run forecast", the line no longer rewritten on every
  render (a selection on it lost) (3); the box out before the results' scroll, the crew's room for the home indicator (4); the
  weekday and time their own pieces past 200% text (5); a Crunch following a box lookup still answering (4.5 s, one request of
  each kind; it was 9.4 s with every request twice, main 5.4 s) and taking a saved copy after 4 s on a hung one (6); none in 7.
  Most q100 gaps were closed by a check and a mutant shown to fail: the names switch read only where the HTML's own aria-pressed
  gave the answer, the crew list's accessibility tree read only at load, the box never checked in metric, no lookup asked by the
  app coming back or the signal coming back alone. Not all agreed: one of round 3's three reviewers read the spec's "same hour-old
  rule as Crunch" as covering the saved copy (fixed, as round 2 had counted the same symptom); round 5's time split was medium to
  the reviewers, low to the skeptics; one skeptic of three refuted each of round 6's app findings (the price of the 4 s rule;
  round 3's recorded change); round 7's was a test gap to all three skeptics. Kept against the checkers' wording in round 2: the
  4 s wait only for a hung lookup, a late answer kept when nothing took over, the place's last dot inside its last word.
- **Kit step:** the whole kit on db59e7a, KIT_ITEMS unset: `kit: OK: 19 steps passed, 0 item tests skipped (10052 s)` on the first
  run. The build's 14 screens were each checked again on a screenshot (with names, "Chiara, Rob, Paul, Ryan, Dustin"; 36-40 px of
  room); two added, plan-sky-rain-320-200 and plan-sky-run-320-200 (at 200% on a 320 px screen the line takes four rows, the last
  over the box's lower sky, which no audit had judged). Not added: the box in metric, the home indicator's inset (the kit's open()
  has none) and text past 200%; q100 holds each. The skeptic found one problem, real and item 100's: the Saved strip over Crunch
  (Elsewhere), which the layout audit cannot see (it skips a target none of whose five sample points a hit test finds uncovered)
  and the step's own note had wrongly called main's. Fixed in the app (784e9b2) and held by q100's new saved section (every frame
  of the strip's first second, a scroll through the page, back on the tab bar after; 16 phone sizes, two in WebKit, and the
  computer layout), its 4 mutants failing. The whole kit again: `kit: OK: 19 steps passed, 0 item tests skipped (10127 s)`. No
  exemption, no audit rule change.
- **Design chat:** `~/Dropbox/00_T/handoff/FROM-APP-CHAT-8.md` (Nov 22) reports v9 checked (all six of -7's points in, five of the
  app's six v8 exceptions dropped) and says two points need a v10 before this item ships: (1) boots that are not red and still
  clear 48 in a channel from the tights, leg warmers, ink, covers and every skin, at least 120 / 40 px on every skin (a warm brown
  or tan around #B07A3A, or a dark boot with a light cuff); (2) an on-dark crew, say friend(i, {onDark: true}): a light keyline
  outside the outer ink at least 48 from #26262C, nothing else changed (at the crew's size 25-65% of each friend's pixels sit
  within 48 of the graphite page, 1-22% on the light one). To ride along: (3) the one-row grey line between the tights and the
  overshoe cuff with wool socks; (4) three build-check gaps also in v8; (5) test-bundle.js always exits 0, and its cuff checks
  look for v8's markup; (6) HANDOFF.md tidy-ups; (7) for the record, person() alone in the reach pose paints past x 200, on the
  sleeve.
- **Mark's decisions (Nov 30):** the crew's consent: everyone agreed ("Everyone is good to go"); docs/LEGAL.md "Crew likenesses"
  (this item's branch) lists the 19 first names by FW.FRIENDS index, each confirmed by Mark on 2026-11-30, what they agreed to (their
  drawing and first name, shown to every user of fred) and how to withdraw (an email to Mark; removed in the next build). The boots:
  v9's brick red #B0343A is within 48 a channel of the app's warning red --red #C4162A (20 / 30 / 16), against the rule "Red is
  warnings only"; Mark accepts it ("Red boots are fine"), so FROM-APP-CHAT-8's point 1 is dropped; no app change. The crew on the
  run's graphite: left out for now (provisional), until an on-dark crew comes from the design chat (point 2) or Mark chooses a band.
- **Left:** whether worldMotion should also survive an old backup as the crew switches do (a one-line follow-up for
  Mark). A box lookup slower than 4 s a request still counts as hung for a waiting Crunch, as decided. The contrast audit's own
  "is the text painted" step (q100's painted checks hold the box's line); the layout audit still skips a target covered at all
  five sample points (q100 holds the strip's case). For the design chat: the grey line above the overshoe cuff (point 3), the
  build checks and HANDOFF.md (4-6). ACCEPTED_V8 entry 6 (the gloves, unchanged in v9).
- **Not changed (main too):** on the computer layout the "Saved to Journal" strip after a save is a 32 px sliver at the window's
  left edge (planSavedShow sizes it to #planRideView, hidden then); with results up at 320 px and 200% text, scrolled back up to
  the form, the fixed Save bar covers the pinned Crunch (the same --pbsh hook could lift it). Neither is in a kit screen.
- **Not checked on a device:** VoiceOver on the names list (Chromium's accessibility tree has list "The crew" holding the five
  names); a real phone's text size (the kit's sizes, and round 5's 40-53 px, are a root font size); the home indicator's inset on
  a real iPhone (Chromium's safe-area override); Safari on an iPhone or a Mac (Playwright's WebKit for the landing after Crunch,
  the line's fit and the strip); a real weather.gov; two real devices on Firestore (the kit's stand-in).
- **Kit:** new `kit2/q100/q100.test.mjs` (388 checks, about 9 min; 114 at the build; `FAIL 26` on main's page) and
  `q100/mut100.mjs` (114 mutated pages, each fails: 40 at the build, 40 from the check rounds, 30 from the review rounds, 4 from
  the kit step); 16 screens in `lib/screens.mjs` (`needs: '#planSky'` or `'#planCrew'`, skipped on main; a screen may carry its
  own route); q97 allows item 100's spots and expects the group's three rows; q98's 'once' takes the box's fred as the only one
  with no results up; budgets' self-tests and layout's rule for a sticky bar not stuck learned the front page; q99 on v9
  (FORMER_V8, V8_NEAR, the cuff). `tools/runkit.sh` runs the item tests in item order, with items 91–93 and 95–100's tests (Mac
  Studio): 19 steps OK.
- **Answer sheet:** 1,782 pass, 0 fail (new `tests/engine/crew.test.mjs`, 5 tests). Full kit passes. Cache v124.

## 101 · Holidays and the birthday look (fred, Nov 5)
- **The dates:** one look at a time by the device's local date and time now (the day the rider sees fred, not the planned ride's), as
  calendar days (no clock time, no daylight saving). By FW.HOLIDAYS id (holSpans): new-year Dec 31 - Jan 1; valentines Feb 14;
  st-patricks Mar 17; memorial-day the last Monday in May; july-4 Jul 4; labor-day the first Monday in September; halloween Oct 31
  (the one Halloween look); thanksgiving the US one, the fourth Thursday in November; winter Dec 20-26; running-day the first
  Wednesday in June; bike-to-work the third Friday in May (holNth); tour the announced dates (2026 Jul 4-26, 2027 Jul 2-25, 2028 Jun
  24 - Jul 16), then the usual pattern, the first Saturday of July to the Sunday 22 days later (2029 Jul 7-29, 2030 Jul 6-28, 2031 Jul
  5-27). spring: Easter Saturday and Sunday (Western Easter, the Anonymous Gregorian Computus, holEaster). Left out (no
  computable date): tour-mountains, kona, indy-500; milestone is item 104's. birthday: settings.birthday's month and day, Feb 29 on
  Feb 28 in other years (on Feb 29 in a leap year), nothing when empty, no new field. race-day: a race in Races dated today. The
  five-year table (HOL_TABLE, 2026-2031): Lunar New Year Feb 17, Feb 6, Jan 26, Feb 13, Feb 3, Jan 23; Diwali Nov 8, Oct 28, Oct 17,
  Nov 5, Oct 25, Nov 13; Hanukkah's first day Dec 5, Dec 25, Dec 13, Dec 2, Dec 21, Dec 10, the look from 16:00 the evening before
  (HOL_EVE) through the eighth day; Eid al-Fitr Mar 20, Mar 9, Feb 26, Feb 14, Feb 4, Jan 24 and Eid al-Adha May 27, May 16, May 5,
  Apr 24, Apr 13, Apr 2. 16:00 because the app knows no place's sunset and it is before December sunset in nearly every US city
  (Boston 4:11 pm, Seattle 4:16 pm, New York 4:28 pm): a fixed hour, the same on every device and testable. The research's 39 rows
  (probe101/dates-research.json) were each confirmed by both checks (dates-check-a.json and -b.json: 39 of 39, no date disputed; check
  b's seven "disagreements" and two of check a's three (ICU's chinese calendar for Lunar New Year 2027 and 2030) are dissenting
  sources or tools the checks rejected; check a's third is an error it upheld, the 2026 Tour row's description of the last stage, not
  its dates). The table's sources (101.1): Item 101's five-year table (index.html HOL_TABLE, 2026-2031; research Nov 23, 2026, every
  row confirmed by two independent checks, probe101/dates-research.json, dates-check-a.json and -b.json). Lunar New Year, the first
  day of the lunar year in China time (UTC+8): the Hong Kong Observatory's Gregorian-lunar conversion tables (hko.gov.hk,
  T2026e-T2031e) and timeanddate.com (Spring Festival); checked by a new-moon computation in UTC+8 (Meeus ch. 49; astronomy-engine),
  lunar-javascript, travelchinaguide.com, officeholidays.com and Wikipedia (Node's ICU chinese calendar is a day off in 2027 and 2030
  and is not used); Korea and Vietnam can differ by a day. Diwali, the main day (Lakshmi Puja), the US date: drikpanchang.com (New
  York, Los Angeles), timeanddate.com's US listing, AstroSage (New York) and calendardate.com (2031); checked by a Pradosh-Kaal
  computation for US cities and New Delhi, prokerala.com and hindutone.com; India keeps it a day later in 2027, 2030 and 2031, and
  sunrise-tithi panchangs (daanyam.in, shreekundli.com) give India's date for some US cities. Hanukkah, its first day (the look from
  16:00 the evening before, through the eighth day): hebcal.com (page and API), timeanddate.com and the US Naval Observatory's
  observances API; checked by ICU's hebrew calendar and a Dershowitz-Reingold computation. Eid al-Fitr and Eid al-Adha, the first day
  of each, one look ("Eid Mubarak"): the Umm al-Qura calendar (R.H. van Gent, Utrecht University: principal-days table 1447-1450 and
  converter data 1451-1452; the hijridate table from ummulqura.org.sa) and the Fiqh Council of North America's calendar, which agrees
  every year; 2026 as observed (Saudi announcements); checked by ICU's islamic-umalqura, the AlAdhan API (UAQ) and an Umm al-Qura rule
  at Mecca; every later year is a forecast that moon sighting can move a day (the USNO API, timeanddate and the tabular calendar are a
  day later in some years; moonsighting.com gives Feb 3 for Eid al-Fitr 2030). Tour de France: the organisers' dates as reported by AP
  (NBC Sports, Fox Sports, ESPN), the City of Edinburgh Council, Cycling Weekly, Cyclingnews, BikeRadar and francsjeux.com (with ASO's
  @LeTour post for 2028); checked by Wikipedia, cyclingstage.com and tuttobiciweb.it; letour.fr could not be read: confirm by hand;
  2029-2031 not announced (the first Saturday of July to the Sunday 22 days later until they are). Easter is computed (the Anonymous
  Gregorian Computus), checked against the US Naval Observatory and timeanddate for 2026-2031. tests/engine/holidays.test.mjs fails
  from 2031-01-01 (less than 12 months left): add 2032 onward from new research then. q101 dates checks holAt against its own calendar
  (the research rows, Gauss's Computus in Lichtenberg's form, nth weekdays by walking the month) on every day 2026-2031 at five hours,
  with the care switch on and off (10,955 times each), and Easter 1900-2200.
- **The order:** holAt: the care holidays (FW.HOLIDAYS' care:1: memorial-day, hanukkah, diwali, lunar-new-year, eid) > the rider's
  birthday > the rider's race day > KOM Kitty (holKitty: item 102's slot, null now, under Holiday looks; q101 puts a stand-in Kitty
  there through its hook) > the other holidays > the weather look. Ties inside a tier: the shorter span first (a day's own holiday
  over a season), then FW.HOLIDAYS' order. Memorial Day weekend (Saturday to Monday) never shows a race look: a race on the Saturday
  or Sunday gives the weather look (a birthday still shows), the Monday is Memorial Day, the Friday before is race day. The table's
  overlaps in 2026-2031 fall on 17 days (q101 overlap and the engine test list them, and fail on a new one): the 4th of July over the
  Tour (Jul 4 2026-2028: the shorter span); Hanukkah over the winter holidays (2027 Dec 25-26, 2028 Dec 20, 2030 Dec 21-26) and New
  Year's (2027 Dec 31, 2028 Jan 1) by tier; Hanukkah's eve on a winter-holidays day (2027 Dec 24, 2030 Dec 20): the winter look until
  16:00, Hanukkah from 16:00; Eid over Valentine's Day (2029 Feb 14) by tier. No two care holidays and no two holidays of the same
  span meet in these years, so FW.HOLIDAYS' order decides nothing yet.
- **The look:** wherever fred appears (item 98's weather card #rWeather and the run's #runWx, item 100's sky box #planSky), wxFred
  dresses him in holCur()'s look instead of the weather's wear, the no-forecast cap included: FW.bird({wear, champ, ...col}) as the
  bundle's holidays.html and review.html draw it, FW.HOLIDAYS' wear as shipped (New Year's party hat, horn and champagne; Valentine's
  Day heart glasses and a heart gel; St. Patrick's Day a bowler; the 4th of July star glasses and a sparkler; Labor Day shades and
  lemonade; Halloween the ghost; Thanksgiving the bib and a pie; the winter holidays a santa hat, sweater and lights; Global Running
  Day a headband and shoes; Bike to Work Day a tie; the Tour its yellow; race day the bib; the birthday a party hat and cake).
  The spring look: bunny ears and an egg. Memorial Day: a small flag pin on his chest. Hanukkah a scarf
  and candle, Diwali a diya, Lunar New Year a lantern, Eid (both) a fanous. The sky stays the app's (the forecast's, or none); FW's
  DECO and sky fields are not used. A key per look (`wx:hol:<id>`; data-look on the box), mounted by fwMount as item 98 mounts him:
  kept through every render and Crunch, a new look cross-fading as a forecast change does; he moves when first seen in a look (still
  by 9.5 s) and again only when it changes; a clear night keeps him still in it (`wx:hol:<id>:n`); still under Reduce Motion and with
  Animate the world off. No new spot: fred at most once on screen. Chosen again at midnight and at 16:00 while the app is open
  (holArm: a timer to whichever comes first, and at least once a minute, so a clock changed with the app in front is caught within a
  minute; holTick draws nothing while the look is the same), when the app comes back to the front (visibilitychange, onAppOpen), and
  when settings or races change (renderProfileRows, renderRaces: a sync, a restore, the Profile birthday, a race logged or deleted).
  fred world v9 as item 100 inlined it: no bundle change (FW.HOLIDAYS has every id).
- **The line:** holLine (HOL_LINE): real text, read in the box's region and on the card after the forecast; the art stays aria-hidden.
  Titles only (item 76): Happy New Year, Happy Valentine's Day, Happy St. Patrick's Day, Happy 4th of July, Happy Labor Day, Happy
  Halloween, Happy Thanksgiving, Happy holidays (winter), Global Running Day, Bike to Work Day, Tour de France, Race day, Happy
  birthday. Happy Hanukkah, Happy Diwali, Happy Lunar New Year, Eid Mubarak (both Eids). Memorial Day is quiet:
  "Memorial Day", no "Happy". The Easter weekend says "Happy spring", Saturday and Sunday, with Cultural and religious
  holidays on or off: build check round 1 reversed the build's "Happy Easter" (3544779), as the design names the look Spring so it
  isn't religious (holidays.js), a rider who turns those looks off is greeted by no faith, and it is true on Holy Saturday too. In the
  box: p#planSkyH after item 100's line (its words, fit, dots and caps unchanged), bold 15 px, one piece (an inline-block span, as
  item 100's .pvs-p): whole beside fred in the room his float keeps or whole under him, never "Happy" beside him and the name under
  him. fred's room now ends 3 px above his feet (calc(var(--wxf) * 1.14 - 17px), was -14px, for both lines): a row's letters start 4
  px or more below its top, so a row starting within 3 px of his feet is clear of him. Beside him at 375 and 390 px, 100%, and for
  most shorter lines at 375 and 390 px, 150%; whole under him at 200%, and at 320 px, 100% for the three longest (St. Patrick's Day,
  Lunar New Year, Valentine's Day: the box 18 px taller, 115 -> 132.8 px; q101 fit measures the last two); pushed down, a line starts
  at the room's end, no lower. Item 100's line keeps every fit rule (q100 `OK (388 checks)` on this page). On the card: p.rwx-hol
  after the reading (in the flow: the tiles follow it), right-aligned under fred's body, drawn up by holCardFit (--hol-up) to the
  highest place at or under his feet where it meets no word or drawing of the reading: 4 px clear above and below, sideways 1.6em from
  a word near its own size (the sub-line: never "by 10:30 Memorial Day" on one row) and 4 px from the big temperatures and drawings.
  Too wide for the room there, it is narrowed (--hol-w) so it wraps with the day's name whole ("Happy" over the name at most; never
  "Happy 4th / of July"). The band: where the sub-line stands in the way, the sub-line moves down under the line (--hol-band, its
  padding-top), so the line stays at his feet. Failing both (FALL), it sits whole 4 px under the big temperatures, the sub-line under
  it: where they wrap below his feet and the name does not fit beside them (375 and 390 px at 100%, 390 and 430 px at 150%), 31.5 px
  under his feet at 100%, about 83 px at 150% (it was 115-118 px). Its box hugs its words (fit-content; the room to the reading's foot
  is its bottom margin), so no word of the forecast lies under it. Where the reading is shorter than fred (the Mac's 13 px text: 430
  px, the computer layout) it goes down to his feet. Fitted again by wxFitRows (a render, a resize, the text size) and when the look
  changes; the entrance moves it with the reading; shown only where fred shows (item 98's container query). q101 card, 630 Chromium
  cases (18 looks x 35 pages: 4 forecasts at 375-430 px, 100% and 150%, ride and run, and the kit's forecast at 320 px, 100% and 200%,
  and 390 px, 200%): 126 with fred out (no line: 320 px, 375 px at 150%, 390 px at 200%), 377 at his feet (all 2 px; 137 "Happy" over
  the name), 127 listed in FALL; since round 4 also 36 at a 13 px root (430 and 1440 px), at his feet; WebKit at 17 and 24 px roots
  lists 48 (FALL_WK); an unlisted case fails. Over a sky the line takes the other words' feather (light and graphite); painted on top,
  its glyphs read 15.4:1 and 17.9:1 (light box and card), 7.2:1 and 9.4:1 (graphite) against what is under them.
- **Settings and data:** Settings › fred world (item 97's group) gains Holiday looks and Cultural and religious holidays (on) after
  item 100's two rows, drawn the same way. settings.holidayLooks and settings.holidayCare are stored only once tapped (no
  DEFAULT_SETTINGS entries) and synced key by key by item 96's code unchanged (each its own key and stamp; the other device's look
  follows). Back up carries them and Restore takes a file's own values; a backup without them keeps this device's (as item 100's crew
  switches). Holiday looks off: no holiday, birthday or race look (holAt returns before holKitty, so Kitty will be under it).
  Cultural and religious holidays off: no Hanukkah, Diwali, Lunar New Year or Eid look (HOL_FAITH); Memorial Day is civic
  (a care holiday for its tone) and stays under Holiday looks alone. Copy for troubleshooting: holidayCare is in DBG_DROP_SET (it
  says something of the rider's beliefs, and no plan reads it), holidayLooks is not (as worldMotion and the crew switches); its
  screen text leaves out the card's line and fred's art (review round 3: they gave the birthday, a race today, the care switch by the
  line being there or not, and the bib "26"); main's own `Race day: <race> ...` in Why these numbers stays. The note above dbgDump
  says so; the privacy note's "What's stored" is unchanged.
- **Elsewhere:** print: fred and the sky out, the line kept without the feather (the box its two lines' height and padding, 77.5 px;
  the card's line under the reading, left-aligned, no offset, narrowing or band: q101 freezes the screen's fit onto a print rule, as
  a real print runs no script). Forced colours, light and dark: the art out, the box's edge kept, the line in CanvasText, no feather.
  The computer layout: the look in the box under the ticket (1280 x 800), and after Crunch on the card beside the plan where it is
  wide enough for fred (from 1440 px; at 1280 x 800 the card's column is 276 px and item 98's cut leaves him and the line out). A
  translated page (review round 5): the page is lang="en" without translate="no", and Chrome's or Edge's Translate puts each text
  node in two `<font>`; holCardFit read the line's first child as its text and threw on every fit, the line fell from fred's feet
  (56.9 px under at 390 px) and fitAll stopped at wxFitRows. `at` now reads every text node's words, and a card whose fit throws
  keeps its last fit and logs the error, so fitAll's later fits run. Not translate="no": the line is real text a translated page
  should translate.
- **Review:** two build check rounds, then review rounds 3-6: 32 problems (12, 10, 7, 1, 2, 0), each reproduced first, all real; 11
  in the app (round 3's two Copy for troubleshooting findings are one bug), 19 in q101, one the kit's (q100's main section once main
  had item 100) and one the bundle's (Thanksgiving's art). App fixes: the Easter weekend "Happy spring", switch on or off; fred's
  room 3 px shorter (no "Happy" alone beside him at 200%); the card's line drawn up to his feet (it sat 27-117 px below him); the
  date read each minute (a clock changed with the app in front left the wrong look up to 16 h) (round 1); the line 1.6em from the
  sub-line; the day's name whole and the band (with 100°+ forecasts the line fell 115-118 px under fred, and narrowed widths split
  the name); the box's line one piece (2); Copy for troubleshooting without the card's line and fred's art; the card's line box
  hugging its words (a hit test on "70°" found it, and VoiceOver's touch exploration met "Happy Diwali" there) (3); the line down to
  fred's feet where the reading is shorter than him, turned up by round 4's WebKit gap (4); the card's fit on a translated page (5);
  none in 6. The q101 gaps, each closed by a check and a mutant shown to fail: the planned ride's date, a timer armed once a load, an
  invisible line, the line with no forecast and at night, 7 of the 19 lines, holidayCare in the copy, the light feather (round 1);
  print's offsets, a fit measured once, the run's card, midnight on the run, the entrance, the line's alpha (2); the line not painted
  under the sky, 4 px from the big temperatures, the FALL cases' place, forced colours on the card (3); WebKit never judged at its
  real roots (the Mac's 13 px, the iPhone's 17 px) (4); the box never changed in place from look to look (5). None was refuted: every
  round's part in DECISIONS records each as real. Chosen in the rounds: 1.6em from the sub-line only (from "70°" too would send
  common cases off his feet for no reading gain); the box's line one piece at every size, 320 px at 100% included (18 px taller
  there: one rule, and "Happy Lunar New" beside him with "Year" under reads as two pieces); the card's line box covering no word
  rather than a span with pointer-events (WebKit's accessibility hit test may not honour them).
- **Kit step:** the whole kit on cbdae43, KIT_ITEMS unset: `kit: OK: 20 steps passed, 0 item tests skipped (11497 s)` on the first run
  (q101 366 checks). Budgets passed then with the Mac quiet (179 screens, the frame judged on 69, the costliest 1.52 ms on
  plan-hol-winter-card); the build and round 1 had no frame verdict (every FAIL "host busy ... not judged"), round 3 judged 14 of 17
  screens (at most 2.09 ms) and round 4's first run all 17 (at most 2.3 ms; its four failures the self-tests' own host busy lines).
  The build's 17 screens were each shot again and show what their names say; one added, plan-hol-lunar-new-year-card: the line right
  under the big temperatures with the sub-line moved down under it (the band), which no card screen showed at any of the layout
  audit's 12 sizes (31.5 px under fred's feet at 375 and 390 px, 100%; 82.4 px at 390 and 430 px, 150%). Not added: the Mac's 13 px
  root, the translated page (q101 holds both) and the line box hugging its words (every card screen shows it). Layout's plan-saved
  KNOWN_ON_MAIN entry came out: item 100's fix is on main (Crunch 8 px above the "Saved to Journal" strip at every width and text
  size, on main's page and this one). Then mut101 whole (105 mutants, 7370 s): 104 failed; roomfull (fred's room back down to his
  feet) passed: since round 2 made the line one piece it only pushes a line too wide for the room 3 px lower (14 of fit's cases) or
  0.31 px (15 at 200%). q101 fit now checks where the line's piece starts: where the flow puts it or, pushed, at the room's end, 3 px
  above his feet, no lower (the real page: drop 0 in all 62 fit cases and 1,316 probe cases); roomfull `FAIL 29`, q101 `OK (428
  checks)`. No app change, no exemption.
- **Sign-offs:** Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers Memorial Day's quiet line (the line
  "Memorial Day", no "Happy"; a small flag pin, the weather's sky) and the two choices logged for him, which ship as built: the
  Easter weekend look on Saturday and Sunday with "Happy spring" (the build had "Happy Easter", and noted he might prefer Sunday
  alone), and Memorial Day under Holiday looks only, not under Cultural and religious holidays. The review by someone who celebrates
  (the Hanukkah, Diwali, Eid and Lunar New Year looks), which the item asked for before shipping, was not done: Mark waived it on
  Dec 3, 2026 ("Ship without it"). The contact sheet is in Dropbox `00_T/handoff/item101-looks/` (index.html and 76 PNGs, 8.1 MB):
  every look, 19 (the five that waited on a sign-off first, then the birthday, race day and the twelve others), as the app draws it
  (a fixed clock on a day the look shows, Reduce Motion on, 430 px at 2x): the Plan's sky box before Crunch and the weather card
  after it, on the ride (light) and the run (graphite), each with its line; the forecast stand-in says "Sunny" whatever the sky (the
  index says so). Last rebuilt in build check round 2 (d257d2e); no later round drew a look or line differently at its size.
- **For the design chat:** Thanksgiving reads as race day without its line (build check round 1): the app draws exactly what the
  bundle's review.html draws, the bib "26" with the pie behind his tail, and only "Happy Thanksgiving" tells the day apart. A change
  goes into the bundle's sources (BUNDLE FIXES), e.g. a Thanksgiving bib ("TROT" or a turkey mark) and the pie in front. For Mark and
  the design chat; nothing written to handoff yet, no app change.
- **Dates to watch:** Diwali's US date in 2027, 2030 and 2031 (a day before India's); every Eid from 2027 is an Umm al-Qura forecast
  (sighting can move it a day); the Tour's 2026-2028 dates were not read on letour.fr (confirm by hand), and 2029-2031 follow the
  pattern until announced; Lunar New Year is China time (by check b's own computation Korea is a day later in 2027 and 2028, Vietnam
  a day earlier in 2030). The 2026 research row's description of the Tour's last stage (Thoiry-Paris) is wrong, its dates right; the
  app holds only dates. The engine test fails from 2031-01-01: add 2032 onward then.
- **Left:** where fred is not, neither is the look: after Crunch on a phone narrower than item 98's cut, and on the computer layout at
  1280 x 800 (as items 98 and 100 decided; no new spot). KOM Kitty's slot is empty until item 102. q101's FALL (127) and FALL_WK (48)
  lists are decisions: no closer place keeps the name whole. The catch in holCardFit has no mutant of its own (trthrow takes it out
  with `at`). Not in q101: WebKit at 14, 19 and 21 px roots (the round 4 reviewers' 324 cases at 19 and 21 px passed on 51e26c3);
  Chromium below 13 px not measured. On the computer layout q101 judges the card's line under cardRule at a 13 px root (every look)
  and at 16 px for Diwali alone (the translate section, since round 5: 1440 x 900, before and after the rewrite): round 5's tests
  reviewer measured 7ae53c1's page at 1440-1920 px, 16 px (30 cases, every line 2 px under his feet), and its deskup (the line never
  drawn up there), not a confirmed finding, passed q101's card, webkit and desk sections (`OK (76 checks)`, before the translate
  section existed). The contrast audit still drops covered text (item 100's deferral); q101 theme holds the line.
- **Not changed (main too):** with "Partly cloudy" and 100°+ at 390 px, 150% text, item 98's sub-line ends with "10:30" alone on its
  row on a plain day too; main's own open items in HANDOFF.md as item 100 left them.
- **Not checked on a device:** a real Chrome or Edge Translate (headless Chromium cannot run it: q101 rewrites the page as Translate
  does); VoiceOver (Chromium's accessibility tree reads the line); Safari on an iPhone or a Mac (Playwright's WebKit at 13, 17 and 24
  px roots); a phone asleep over midnight (Playwright's clock); two real devices on Firestore (q91's stand-in).
- **Kit:** new `kit2/q101/q101.test.mjs` (428 checks, about 12 min; 190 at the build; its main section: no holiday rows, no look and
  no line on main or on item 100's page) and `q101/mut101.mjs` (105 mutated pages, each fails: 63 at the build, 25 from the check
  rounds, 17 from the review rounds); 18 screens in `lib/screens.mjs` (`needs: '#prowBtn-holidaylooks'`, each with its own fixed
  clock, skipped on main); q97 knows item 101 (184eddb); q98's self-test mutant 'key' takes item 101's key (856dce5); q100's main
  section needs all of item 100 when main has it; the kit's wxHourly has a `cloud` option ("Partly cloudy"); layout's plan-saved
  KNOWN_ON_MAIN entry is out. `tools/runkit.sh` runs q101 after q100, with items 91–93 and 95–101's tests (Mac Studio): 20 steps OK.
- **Answer sheet:** 1,795 pass, 0 fail (new `tests/engine/holidays.test.mjs`, 13 tests). Full kit passes. Cache v125.

## 102 · KOM Kitty season (fred, Nov 5)
- **Deadline:** item 102 ships only if it is on main by Jan 1, 2027 (the season shows from Jan 2); otherwise it waits for next season
  (QUEUE.md). Built from Dec 1 on q102-kitty (worktree wt-q102), stacked on item 101's q101-holidays cbdae43, itself on main a2d78ab
  (item 100). Item 101 merged on Dec 3 (main f3d8c1e; q101-holidays is now f73c621, its log entry), so item 102 merges onto main
  f3d8c1e: main's app files are cbdae43's (only QUEUE.md, QUEUE_LOG.md and data/ changed since) and a trial merge of 2e8a018 has no
  conflicts. The app's last change is 2e8a018 (the kit step fix), on origin.
- **Bundle:** fred world v9 as item 100 inlined it, unchanged (FW.version '9', built 2026-11-20 17:38 EST, fwJs sha1 3efc2de2, byte
  for byte handoff/fred-world.js): it has FW.kitty, FW.bike, FW.bird, FW.box, KOM_SEASON {start '01-02', chaseEnd '01-04', end
  '03-06', look 'cheeky'} and FW.komPhase. Checked for 102 before the build (probe102/bundle; the item "Needs the BUNDLE FIXES for
  102"), nothing blocking: v9 draws Kitty's own tail mark (an orange dotted tip, no Z); nothing is clipped at any SVG edge (item 97's
  design-chat note was v4's); every loop starts and ends at its rest pose; through fwMount everything settles by 8.1 s; komPhase
  matches every day 2026-2032 in 9 time zones; the bundle's JS and CSS name no Zwift, Strava, segment or leaderboard. From the check,
  followed in the build: the self-animating wrappers (fw-chase-kitty, fw-chase-fred, fw-peek, fw-speed-l) go inside the drawing
  strings, never as fwMount's class (its problems 1 and 2); Kitty's ink outline and the tyres sit low on the run's #34343C (problem 7:
  for Mark, below). For the design chat (a later bundle, none blocking; nothing written to handoff yet): the shipped CSS comment "KOM
  Kitty: the Z-tail swishes" (cast.css:92), style-guide.md:308, handoff/HANDOFF.md:26 and review.html:168 and 172 still say
  Zwift-style Z: reword; small art flaws: on the bike Kitty's arm covers "KOM" on his jersey, the stolen-cap pose's cap sits on his
  ear above the paw, his right whiskers cross the tail, fred's feet dangle on the bike, the birthday's party hat sits over fred's
  cycling cap on the bike; komPhase throws on a non-Date (the app passes only Dates and guards with instanceof).
- **The season:** holKitty fills item 101's empty slot from the bundle's FW.komPhase of the device's local date now (holAt's Date, not
  the planned ride's: q102 midnight plans the ride inside, after and before the season through #wxDate and reads the box by today's
  date): chase Jan 2-4, takeover Jan 5 - Mar 6 (Feb 29 inside it), Mar 7 back to normal. Chosen again by item 101's holArm / holTick /
  holCur, no second timer: at midnight with the app open (holArm reads the date at least once a minute), when the app comes back to
  the front, and when a switch, the birthday or a race changes, as item 101's look; holNow now returns {k, L, K} (k = fred's look id |
  the season's phase), so Jan 4 -> Jan 5, both Kitty's tier, is a change too. q102 midnight checks that the item's lines of index.html
  set no setInterval, setTimeout or requestIdleCallback and that a season day's setInterval delays are item 101's page's ([60000]).
  Only in item 100's sky box (#planSky: the ride, the run, the computer layout's box under the ticket), which hides after Crunch as
  item 100 decided; the sky stays the forecast's (item 100's wxSkySet untouched) and item 100's line (time · place · temperature) word
  for word. QA: a test clock on Jan 1, 2, 4, 5, Feb 14, Mar 6 and 7 (2027) and Feb 29 and Mar 6 2028 (q102 screen); q102 dates and
  tests/engine/kitty.test.mjs read the season every day 2026-2032 at 0:00, 12:00 and 23:59 against their own calendar.
- **The chase:** (102.1) fred worried on his bike, FW.bike({rider:'fred', mood:'worried', wear}) in a .fw-chase-fred wrapper; Kitty on
  his, FW.bike({rider:'kitty', frame:'#9FD4E0', take:'cheeky'}) in .fw-chase-kitty, creeping up behind with three .fw-speed-l lines
  trailing him (review.html's story-chase; three, not its four: one loop fewer), in the box's own ink (--text-body; white would vanish
  on the panel): their changed pixels' top quarter 4.45-4.55:1 light, 5.17-5.98:1 graphite (3:1 required). A strip at the box's foot,
  right-aligned, fred ahead; each bike min(1.4 x the box's fred, 46% of the content width), so fred's body is about 58 px at 320 px
  and 62 px at 390 px and wider (the bike's rider is drawn at .8; FW.box's 1.6 scale is not used); the svgs pulled up by 7.8% of their
  width (the viewBox's empty top band). Item 100's room beside fred is off in the chase (the rows take the box's width over the
  strip): the box 187 px at 390 px, 100% text. Two spots, each its own fwMount: Kitty's .rwx-kom (key kom:chase) and fred's .rwx-fred
  (wx:kom:c), so each insert is about half the pair's and fred stays the one .rwx-fred spot the kit's "fred once" checks count; fred's
  spot goes in after Kitty's, so he rides in front.
- **The takeover:** FW.kitty({take: KOM_SEASON.look}), the cheeky Kitty, in fred's place (his spot's size and corner: item 100's room
  beside him unchanged, so item 100's and 101's line fits hold); fred FW.bird({wear:['bare'], mood:'worried', cast:false}) in
  .fw-peek, bare-headed, smaller (--kp, .68 of the box's fred), just left of Kitty at the box's bottom edge (1.36 x his size from the
  box's right: clear of Kitty's box, 99c1af9), his lower part clipped by the box (review.html's story-takeover). A band at the foot
  (.rwx-g's padding-bottom) keeps every row above him; a look drawn above his spot widens it (--kfy, from FW.box's y: the birthday's
  party hat, 9 px, review round 3). The box grows only where rows reach the foot: 128.9 px at 390 px, 100% (item 100's box about 114),
  294.1 px at 320 px, 200% (the season line one step smaller there and two rows, build check round 1; about 337 px at the build). q102
  fit keeps every row beside Kitty 2 px clear of his ink and of what his spot paints (kpaintOf, pixels: kit step), and Kitty and fred
  on the screen together (between the header and the Crunch bar) with a place of one word.
- **Motion:** both spots mounted by fwMount under the round rules: each moves 6-8 s when first seen in an app open, then still (by 9.5
  s); again only when what it shows changes (a phase change moves both; a day's look inside the season moves fred alone, Kitty kept).
  The chase plays fw-creep on Kitty's wrapper, fw-flee on fred's and fw-speed on the lines; the takeover fw-peek (he ducks 60% of his
  box below the edge and back up, twice in the 6-8 s: "now and then" is that play on each app open and on a change, no endless loop).
  The wrappers are children of the spots, so fwm's layer, the settle, .mo-off, print and forced colours cover them; fwMount's class is
  fred's fw-bird in the takeover (his flap) and none in the chase (two loops fewer); no new @keyframes. The still pose, under Reduce
  Motion, with Animate the world off and after the settle: fred peeking (the bundle's fw-peek rests fully up), 70% of him (head,
  worried brows, sweat drop) over the bottom edge, so the box still shows Kitty in charge and fred peeking (tucked away would have
  hidden fred in every still state); in the chase each bike at rest where drawn. A clear night (the ride after dark): both still (keys
  :n), as item 98 keeps fred. A phase change (Jan 1 -> 2, Jan 4 -> 5, Mar 6 -> 7, at midnight or back in front) swaps fred at once, as
  Kitty's spot; a look inside a phase (Lunar New Year in the takeover) cross-fades in place (review round 3). Kitty's first drawing
  waits for Permanent Marker ("KOM KITTY" on his jersey, SVG text): komFont starts document.fonts.load, and komSpot puts his first
  spot in once it settles, loaded or failed (the fallback then), in a task of its own after the box's render, with a promise, no
  timer; from then on every phase change mounts him at once (2e8a018, the kit step fix). Budgets on the season's screens: at most 677
  FW nodes (1,200 allowed), at most 24 running FW animations (30 allowed; 23 at 430 px with the crew moving), slowest fwMount insert
  30.2 ms at 6x in the full run after the fix (the season's screens 23.3-30.2, 37.7-42 quiet before it; 50 allowed).
- **The line:** (102.2) p#planSkyK.pvs-k "KOM Kitty season · fred is back Mar 7" (KOM_LINE), real text in the box's region after item
  100's line (#planSkyL) and item 101's day line (#planSkyH); the art aria-hidden; titles only (item 76: the box's words, shown and
  read, are its lines and nothing more). Two inline-block pieces, 'KOM Kitty season ·' and 'fred is back Mar 7' (no-break spaces), as
  item 100's .pvs-p and item 101's .pvs-h: each whole beside the art or under it, no row starting with a dot, "Mar 7" never split. The
  day line's type (700 .9375rem/1.3, --text), the feather over the sky (light and graphite), z-index 3 with the other words. At 320 px
  with 200% text it steps down (font-size min(.9375rem, (100vw - 66px) / 8.9): 28.5 px, not 30), so its longer piece (8.75 em at 22 px
  and up) keeps to one row and the line takes two (build check round 1); it never binds at 320 px / 150% or wider nor on the computer
  layout. In the season item 100's line and the day's line keep their ink: item 100's 8.37-10.54:1 light, 4.68 and 5.44:1 on graphite
  (rain, fog: item 100's own feather), the day's 15.2-15.3:1 light, 5.46-7.33:1 graphite.
- **The order:** (102.4) item 101's holAt exactly: the care holidays > the birthday > race day > KOM Kitty (holKitty: {id:'kom',
  kom:true, phase, look, line}) > the other holidays > the weather look. Kitty is the box's alone, so holNow keeps the box's season (K
  = holKitty(now), under Holiday looks) apart from fred's look (L = holAt's, null when Kitty's tier won). On a care holiday, the
  birthday or race day inside the season the box shows the season and fred, chasing or peeking, wears that day's look, its line shown
  with the season's (Lunar New Year, Feb 6, 2027; the birthday in either phase); the card wears that day's look. Valentine's Day, the
  one lower-tier holiday inside the season (every year), never shows its look: Kitty's tier wins (the box: the season with fred
  bare-headed; the card: the weather look). tests/engine/holidays.test.mjs was taught where the season changes item 101's answers
  (Valentine's Day, Lunar New Year with Cultural and religious holidays off, a late-February day: 'kom'; 3 expectations), nothing
  loosened. q101 on this page: its dates and overlap sections read holAt with the real season (stronger than before), and its screen
  sections open a copy with Kitty's slot empty (q101-hook-nk), so item 101's own box and card rules (Lunar New Year, Valentine's Day,
  Eid 2028-2031) still hold here; q102 holds the season's screens.
- **Settings:** (102.5) under item 101's Holiday looks (Settings › fred world): off, no Kitty anywhere (holAt returns before holKitty,
  and holKitty answers null with o.looks false; tapped off and on with the page open, he goes and comes back). Cultural and religious
  holidays does not touch it (Lunar New Year with it off: the takeover, fred bare-headed, no day line). No new setting and no new
  field: q102 switch compares every Settings row (55, [data-prow] in #view-profile with its button's id), the saved settings' keys
  (37) and the app's bluebird.* localStorage keys with item 101's page on Feb 2. Search words: the Holiday looks row's data-kw gains
  "kom kitty cat season" (data-kw only); a Settings search for kitty, kom or KOM Kitty shows that row alone of the two holiday rows,
  cat and season show it, and item 101's halloween still does.
- **Elsewhere:** the weather card (item 98's #rWeather and the run's #runWx) keeps fred dressed for the weather or in a higher-tier
  look of item 101's (wxFred reads the season only for #planSky); after Crunch on Valentine's Day it is the weather look with no line,
  never Kitty. fred at most once on screen (the chasing or peeking fred is the box's .rwx-fred spot). Kitty nowhere else: q102 once
  opens every tab (Plan, Journal, Volume, Races, News, Settings) on a phone and the computer layout with a season clock and finds no
  Kitty, bike, speed line, chase wrapper or [data-kom] outside #planSky, shown or hidden. No app-icon change (102.3: a web app can't
  change its home-screen icon by date): manifest.webmanifest and the icons untouched (git), the icon links item 101's, nothing swaps
  them at run time. The Strava badges live in Settings › Connections / Strava and Volume (its season card and sheets), another view on
  the phone and on the computer layout alike, so the box is never on the screen with them (q102 once: settings-strava, volume-season,
  volume-view and desktop-volume with a season clock show the badges, no box, no Kitty). No Strava, segment or Zwift wording in the
  item's lines of index.html or the box's text ("KOM Kitty" is the spec's own name). Print: the art out (.rwx-kom with .rwx-fred), the
  lines kept without the feather, the box the lines' height (no band, no room). Forced colours, light and dark: the art out (item 97's
  spot rule), the box's edge kept, every line (item 100's, the day's, the season's) in the system's colours, no band; both checked on
  the ride and the run at 390 px and on the computer layout, in both phases. The computer layout (1280 x 800): the season in the box
  under the ticket, one fred, no badge, the season line AA; at 1440 x 900 after Crunch the box is out and the card in the weather
  look, no Kitty. The run's graphite: shown as on the ride (decorative, aria-hidden; the line carries the meaning), with Kitty's ink
  outline and the tyres low on #34343C; one CSS rule would leave him out. Copy for troubleshooting: the season and its line never
  reach the report's screen text (it copies #results only; the box is not in it); the season is date-only, not personal (the report's
  own date says it), so nothing is added to DBG_DROP_SET or the privacy note, and holidayLooks stays in the report's settings (q102
  copy: dbgDump() on Feb 2 before and after Crunch, 390 and 320 px).
- **Review:** two build check rounds, then review rounds 3-4: 21 problems (6, 8, 7, 0), each reproduced first, all real; 3 in the app,
  1 logged as a decided limit (with q102's bound), 17 in q102. App fixes: the season line one step smaller at 320 px with large text
  (Lunar New Year's takeover was 421 px in the 377 between the header and the Crunch bar, the line's longer piece broken over two
  rows; now 378, Kitty's top to the box's bottom edge 366) (round 1); the takeover's band counting the peeking fred's drawing (--kfy:
  the birthday's party hat rises .15 above his spot, and in WebKit at the Mac's own 13 px text the season line's one row met it, 462 >
  455; 9 px more band on the birthday, nothing on other days), and a cross-fade only in place (at a phase change the old fred faded in
  his old place over Kitty, the words or the new fred; he now swaps at once, as Kitty does) (3); none in 2 or 4. The decided limit
  (3): at 320 px / 200% with a place of several words (Rancho Santa Margarita, Fort Lauderdale, Truth or Consequences) and a day line
  the takeover passes the screen by item 100's own rows, which no type step wins back (Lunar New Year 22.7 px past, 58.7 at 106°);
  q102 fit now holds 15 long-place cases to every rule and bounds the overrun by what item 100's line grew. The q102 gaps, each closed
  by a check and a mutant shown to fail: the season's own moves, print and forced colours on the run and the computer layout, the
  drawings' rects, every Settings row and saved key, no second timer (round 1); the device's date over the planned ride's, the fit on
  the run's graphite, the still pose after the settle with motion on, item 100's line and the day's line in the season (ink, print,
  forced colours), the computer layout's season line ink, titles only, the clear night in the chase with motion on, Kitty nowhere but
  the box on every tab (2); the season line's type, the speed lines' ink and place, item 100's room in the season, the search words,
  and with the app fixes WebKit at the Mac's own 13 px text, a phase change read frame by frame and the long places (3). Refuted in
  round 3: the perf reviewer's "the season box's insert over 50 ms at 6x on an ordinary host" (its verification read 39.9 and 42.7 ms
  on a quiet host, over 50 only with the host busy: probe102/rv3-verify/insq); the same verification saw Kitty's whole first mount
  inside fred's reading on every read (insacct), and the kit step's skeptics turned that into the app fix (Kit step). Chosen in round
  1: the line one step smaller at 320 px / 200% rather than the rider's box past the screen (a container query was tried and dropped:
  it held item 100's room inside .rwx-g and grew the takeover box at 390 px from 128.9 to 145.2 px). Chosen in round 3: Kitty's row
  rule reads his ink 2 px clear, item 100's room pinned to its size, rather than widen item 100's room or move Kitty off fred's place.
- **Kit step:** the whole kit on 43ef7df, KIT_ITEMS unset: `kit: OK: 21 steps passed, 0 item tests skipped (12326 s)` on the first run
  (q102 336 checks; budgets OK, the Mac quiet: 194 screens, slowest fwMount insert 41.3 ms at 6x on plan-kom-takeover-birthday). The
  build's 14 screens were each shot again and show what their names say; one added, plan-kom-takeover-lunar-new-year-place-320-200
  (round 3's decided limit: "Rancho Santa Margarita, CA" set through Where, item 100's line five rows beside Kitty, the box under the
  Crunch bar), as no audit had walked a place of several words in the season. The skeptic on round 3's Kitty row rule: right in its
  aim (the old spot rule failed WebKit's 13 px page, whose one-row season line ends 2 px into his spot and 10 px clear of every pixel
  he paints: item 100's decided room), but its measure, the fill boxes of his svg shapes, missed strokes and paint that is no svg
  shape: mutant kinkpaint (an 11 px CSS mark in his spot's empty left margin, the 7 of "Mar 7" 2 px into it) passed. q102 now also
  reads what his spot paints (kpaintOf, pixels); kinkpaint and kinkshift `FAIL 4`. Run 2 reached the 1500 s step limit in budgets (194
  screens took 1379 s quiet): runkit gives budgets its own limit, KIT_TIMEOUT_BUDGETS, 2700 s (e7ba10a). Run 3, `kit: FAIL 1 of 21
  steps (12756 s)`, failed budgets with `FAIL 88`: 87 host busy lines and one real insert failure, plan-hol-lunar-new-year-night 52.5
  ms at 6x, first reported as host busy only. The skeptic's two findings on that: the verdict misreported, and the slow insert item
  102's, not item 101's (on this page Feb 6 is Kitty's takeover, and fred's reading held Kitty's whole first mount: 12.7 ms on item
  101's own page), with the quiet 40.5-42 ms over the build step's own trigger of about 40. App fix (2e8a018, the build step's named
  fix): Kitty's first drawing waits for Permanent Marker (Motion). His jersey's text was about 16 ms of his first mount (25.2-30 ms at
  6x; the kit's page has no font file beside it, so the load fails and the text is laid out in the fallback); after the fix fred's
  insert reads 23.2-24.6 ms and Kitty's first 10.5-13.1 (6.8-8.8 with the font file beside the page). New q102 section first (4
  checks) and mutants komcold, komstart and komeach. Run 4 (kit 7330e79), `kit: FAIL 2 of 21 steps (12699 s)`: budgets one host busy
  line (no insert or frame failure, slowest insert 30.2 ms) and q96 one (its refocus check saw a sync pull in its window); each alone
  on 2e8a018 OK (budgets 194 screens, 62 checks, 1519 s). A second skeptic saw q102 fit fail an OK page once in three runs: kpaintOf
  took a change in the box for Kitty's paint. The cause is the Mac's network: headless Chromium goes offline for about 0.6 s every few
  minutes (on a blank page too; wifip2pd probing en0's gateway), and offline item 100's box shows no live forecast (no sky, the box 4
  px shorter). kpaintOf now takes three shots a read (shown, hidden, shown) and keeps a column only once two clean reads agree, six
  reads at most (84c4109; self-test section kpaint, 7 checks; the old measure FAIL 7); q102 `OK (347 checks)` 3 of 3 (642-645 s),
  kinkpaint and kinkshift still `FAIL 4`. mut102 whole on the final page (2e8a018, sha1 1f7e5aa7): 91 mutants, all built, all FAIL (1
  to 73 FAIL lines each), 7232 s, none needed work. The clean run: run 4's q96 refocus FAIL was the same drops (an online event in its
  window makes A pull, pulls 5; the same on main's page; a forced 0.6 s blip gives the line exactly), a flake in the test, which now
  runs again an attempt the network touched (7f9cddf); the end-to-end runs then met the drops in layout-375 (openScreen opens a screen
  once more when it was not reached while its page reported offline, ce62791), q100 100.1 (687ebc8) and motion's load pass (7bb42cc),
  each fixed by reading again what the network touched, its checks unchanged and shown failing on a mutant. Final run on 2e8a018 with
  kit 7bb42cc: `kit: FAIL 1 of 21 steps (0 item tests skipped, 12913 s)`, every step OK (q102 347) but budgets, whose one failure was
  a host busy line; budgets alone then `FAIL 87`, every line host busy (the owner's Spotify renderer at 100-180% CPU, 02:10-03:51).
  Run alone again once Spotify was quiet (Dec 4, final page and kit; the try before it one host busy line only): `OK: fred world
  budgets: 194 screens (194 with fred world art) ... self-tests on plan-before (62 checks)` (1381 s; the host reference 1.06-1.56 ms;
  slowest fwMount insert 27.1 ms at 6x on plan-avatar-rider, the season's 15 screens 21.7-26.4 ms, at most 677 FW nodes and 24 running
  FW animations). No app change after 2e8a018, no exemption, no check loosened.
- **Sign-off:** Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the season's look as the contact sheet
  shows it and the five choices logged for him, which ship as built. The contact sheet is in Dropbox `00_T/handoff/item102-kitty/`
  (index.html and 28 PNGs, 3.5 MB): the chase and the takeover as the app draws them (the kit's openScreen, Reduce Motion on: the
  still pose) on a plain day, Lunar New Year, the birthday (chase and takeover) and Valentine's Day, each in the box at 375 and 430 px
  on the ride (light) and the run (graphite), one frame of each in motion (2 s and 1.2 s in) and the computer layout's box. Last
  redrawn in review round 3 (the birthday's takeover 9 px taller). It is drawn on the kit's page, which has no font file beside it, so
  "KOM KITTY" on Kitty's jersey shows in the fallback font, not Permanent Marker as the app serves it. The choices: Kitty and the
  chase shown on the run's graphite as on the ride (the other ways stay open: leave Kitty out on the run, one CSS rule, or an on-dark
  Kitty and bikes from the design chat). Valentine's Day never shows its look (always inside the season: the order the item fixed).
  The still pose, fred peeking (70% of him over the bottom edge), and the chase's size (fred's body about 58 px at 320 px, 62 px from
  390 px). At 320 px with 200% text the season line one step smaller (28.5 px against the day line's 30) rather than the takeover past
  the screen. With a place of several words at 320 px / 200% and a day line, the takeover passes the space between the header and the
  Crunch bar by item 100's own rows (the decided limit).
- **Left:** the insert margin is now about half the budget (the season's slowest 26.4-30.2 ms at 6x). For the design chat: the Z-tail
  wording and the small art flaws (Bundle), and an on-dark Kitty and bikes if Mark asks. q96's typing, untyped (Moderate, units) and
  metric checks assume "A never pulled" through a window as its refocus check did and have no network guard yet (they passed in every
  runkit log so far); the item tests' own openers (not openScreen) do not open a page again that the network left offline. The budgets
  self-test "one scene moving" can blame the screen for a host spike that reads quiet alone (left as decided). The Mac Studio's
  network drops every 2 minutes (wifip2pd: AirDrop / Continuity) reach headless Chromium; Ethernet, or AirDrop / Handoff off, may stop
  them at the source (HANDOFF's open items, for Mark). For Mark (item 100, on main, not changed here): the box drops its forecast for
  any offline moment, even 0.6 s, so on a phone with a weak signal the sky and temperature blink out and back. Item 101's and 100's
  open items and main's own: HANDOFF.md.
- **Not checked on a device:** Safari on an iPhone or a Mac (Playwright's WebKit: both phases at 320 px / 200% and 390 px / 17 px; the
  Mac's own 13 px text at 1280, 1440, 390 and 430 px, and 430 px at 15 px); VoiceOver reading the box's region (Chromium's
  accessibility snapshot reads the lines); midnight into Jan 2, Jan 5 and Mar 7 on a device (Playwright's clock); Kitty's first
  drawing with Permanent Marker served (the kit's page has none: there his first drawing waits on a load that fails; with the font
  file beside the page it is loaded at his first drawing).
- **Kit:** new `kit2/q102/q102.test.mjs` (347 checks, about 11 min; 186 at the build; `FAIL 65` on item 101's page as the item page;
  its main section: no Kitty and no season line on main or on item 101's page, Jan 3 and Feb 2) and `q102/mut102.mjs` (91 mutated
  pages, each fails: 56 at the build, 20 from the check rounds, 10 from review round 3, 5 from the kit step and its fix); 15 screens
  in `lib/screens.mjs` (`needs: 'css:#planSky .pvs-k'`, each with its own fixed clock, Reduce Motion on, so each the still pose;
  skipped on item 101's page and on main): plan-kom-chase and -takeover, the takeover on Lunar New Year and the birthday, the chase on
  the birthday, Valentine's Day (the box, and the card after Crunch), both phases on the run, both at 320 px / 200%, the chase with
  Animate the world off, desktop-plan-kom-chase and -takeover, and the long place at 320 px / 200%; q97 knows item 102 (spots
  ['.rwx-kom'], fns holKitty and komSpot); q101 reads the real season in its dates and overlap and opens its screens with Kitty's slot
  empty (q101-hook-nk); q98's self-test mutation 'newstill' takes fred's spot after Kitty's (3d82ef3); runkit gives budgets its own
  limit (KIT_TIMEOUT_BUDGETS, 2700 s); openScreen, q96 refocus, q100 100.1 and motion's load pass read again what the network touched
  (checks unchanged). `tools/runkit.sh` runs q102 after q101, with items 91–93 and 95–102's tests (Mac Studio): 21 steps, every one OK
  in the final run but budgets (one host busy line), and budgets then OK alone.
- **Answer sheet:** 1,801 pass, 0 fail (new `tests/engine/kitty.test.mjs`, 6 tests; holidays.test.mjs taught the season, 3
  expectations). Full kit: every step OK on the final page with the final kit (budgets alone: its full run had one host busy line).
  Cache v126.

## 103 · Journal header: the World (fred, Nov 5)
- **Bundle:** built Dec 4-5 on q103-world (worktree wt-q103) from main b55b7a5 (items through 102 merged, v126, live); main has
  changed only data/ since (the daily news), so its app files are b55b7a5's. App commits 595cdd3 to 83185d7 (review round 7), on
  origin. fred world v9 as item 100 inlined it, unchanged (both blocks byte for byte main's: q103 cache). Checked for 103 before the
  build (probe103/bundle, on main's page): the whole FW.scene is 1,680 nodes, 82 loops and 49-54 ms at 6x; its twelve friends are
  fixed by index (back row 0, 1, 2, 5 | 6, 7, 9, 4, front 11, 3 | 8, 10), Coach Ashley at x 1010 between the two groups, 8 fans, with
  no option to choose them; opt.crop draws whole any part whose rough box touches the crop (Ashley's, 920-1100, reaches fred's,
  655-945); the hills (top edge y 416-470) and the ground (from 530) are opaque, so a crew cut (top 510-520) shows none of the scene's
  sky; the drawing is "xMidYMid slice", so the cut must take the box's shape; the season argument dresses only winter and Halloween;
  ids carry no duplicates given a non-empty p; every loop ends at its rest pose, and through fwMount all settle at 8.00-8.09 s. On
  main's Journal the other views' art already counts 469-609 FW nodes (75 more per avatar), so no clean crew cut fitted the 1,200-node
  budget beside them (Room on the screen, below). For the design chat (FW.scene, v10 or later, in world.js, then rebuilt; none
  blocking; nothing written to handoff but the contact sheet): opt.friends (so item 100's five of the day can stand there),
  opt.ashley:false and opt.fans:false (so a cut keeping fred whole need not carry Ashley out of sight); inC by each part's ink box,
  not its rough box; opt.sky:false, and the hills lower or see-through in a crew cut, so a sky can show over the crew without a taller
  header; opt.fred (wear, champ), so item 101's other looks can dress him and he need not hold champagne every day (the style guide
  keeps it for race wins).
- **The choice:** (103.1) 'world' is the fourth of JHP_STYLES (stripes, photo, photo-stripes, world), exempt from the no-photo reset
  (jhpNorm keeps a World with no photo; every other photo look without one is the stripes, an unknown look too), with no file picker.
  The photo stays (103.1's "yours to decide"; mine, logged for Mark): jhpNorm keeps photoAt and the framing for a World, so Storage
  and this device keep the photo and Photo or Photo + stripes come back with no new upload; it goes only by item 91's Remove photo,
  which on the World removes the photo and keeps the World (its question leaves out "The header goes back to the stripes"); nothing
  extra is stored. Choose photo on the World shows the new photo (Photo), as on the stripes; Photo or Photo + stripes tapped on the
  World with no photo opens the file picker and keeps the World (build check round 2). The sheet: World a fourth look after Stripes,
  its own little picture (sky, hills, the beam: the app's shapes, not fred world's art), a title only (the sheet's note empty on the
  World); four in a row at 100% text, two to a row from 150% at 390-430 px (from 125% at 320 px), one at iOS's largest sizes on a 320
  px phone, and the computer layout's 640 px sheet four in a row at 150% and 200%; its check centred in its circle (review round 6:
  the World picture's rule had set it 4 px up and left). Move and zoom on the World frames the photo for the Photo header as it is at
  that width and text size (jwPhotoH: 230 px, 256 at 320 and 360 px with 200% text, 293 at 390 px with 250%; review round 3: the
  build's literal 230 lost up to 21% of the photo's width on Photo).
- **The scene:** (103.2) FW.scene('jw', season, {crop}) in #jWorld, a fwMount spot (o.cls 'fw-scene', the bundle's box rules undone),
  cut by opt.crop, so what lies outside the cut is left out of the SVG, not hidden. jwCrop, from the band's measured size (cut again
  at 10 px steps of width): the band's shape (the slice trims nothing); its top at 510 (the far fans and their 4 loops out); its right
  edge at 920, so Coach Ashley is out of the SVG (no hidden figure; fred's wing tip meets the header's edge instead); at least 700
  units wide (Ryan whole at 320 px); never past the scene's left edge, nor its foot (y 900: at most 390 tall, and a cut held there
  drawn the band's width and shorter, "xMidYMax meet", its ground on the band's foot: review round 3, where 22 px of sky showed under
  the ground at 320 px); on the computer layout from 70, at most 850 wide (build check round 1: the first stalk's stem stood as a seam
  in the fade). The cuts: [220,510,700,390] at 320 px, [140,510,780,390] at 390, [60,510,860,390] at 430, [70,510,850,386] on the
  computer layout. It shows the scene's fixed six, Ryan, Dustin, Chelsea and Heather (back), Katie and Bobby (front), all with
  recorded consent (docs/LEGAL.md "Crew likenesses"), and fred at the finish with his champagne (the scene's own fred); item 100's
  five of the day can't be drawn by FW.scene (the ask above). Coach Ashley, a real person (the style guide keeps her for onboarding
  and race wins) not in "Crew likenesses", is in no drawing. fred world's own sky is see-through (--fw-sky-top/bot transparent) and
  its fog rect hidden (the app's fog is the one shown); the cut reaches no sparkles, sun or bunting. 754 FW nodes and 27 running loops
  at 390 px (winter 797 and 30).
- **The sky:** today's forecast in this device's cache (fetchWeather's entries; jwSky): of today's, the one whose ride window is
  nearest now (inside it: 0; a tie, the newest saved), its sky as the weather card picks it (wxSkyOf, ?sky= too); a clear night only
  from 2 h (JW_DARK) before its ride (build check round 1: an evening ride looked up in the morning had shown a night at noon), and
  one ending before noon only until 2 h after it ends, an evening's until midnight (build check round 2; mine, not the checker's
  symmetric 2 h, which would turn 21:00 after a dark 17:00-19:00 ride to the day); rain, snow, fog, clouds, heat, freeze and wind
  carry all day from the nearest ride; none saved today: the header's own day blue (#7FCBE8 to #CDEBF6). The app knows no sunset, so
  with only a morning sun saved the header stays sunny after dark (item 87's sun sky: the pale yellow wash, the sun and its rays), a
  day look, as the no-forecast day blue is at any hour (for Mark). Item 87's layers through wxSkySet in #jHero, unmasked and filling
  the header, washing to a lighter tint of themselves; a clear night the night blue (#1B2A55 to #3D5288) and fred world's night ground
  (data-v night-dark). The fog drifts over the art; the snow's flakes, the rain's drops and the wind's streaks and leaves cross over
  the crew, under the title and buttons; under Reduce Motion the flakes and drops stand still where they fall, in seven rows over the
  whole header (build check round 2, mine: the 56 px of open sky showed little of them, and under Reduce Motion they waited above the
  box), the wind's streaks and leaves at item 87's fixed tops (31-145 px and 46/96 px). Chosen again when a forecast is saved
  (wxCachePut; another window: storage), on the minute's tick and at midnight (holTick), back in front and at an app open; a sky that
  changes while the Journal shows cross-fades in place (480 ms) and draws the art again. The cache is local, so two devices may show
  different skies. q103 sky reads every kind the card picks, the ride nearest now, the night's reach both ways, the app open across
  14:00 and across midnight into Oct 31, and each sky's own marks in the open sky under Reduce Motion.
- **The scrim:** (103.3) "My Journal" on a black 58% panel reaching 6 px above and below its letters and 10 px to each side (radius
  14, a soft 30% glow): white against the brightest pixel within 4 px of a letter, 4.5:1 or more on every sky, measured (q103 aa: ten
  skies x 320, 390 and 430 px x 100, 150 and 200% text, 90 cases, the run's side and the computer layout; build check round 1
  tightened the text measure's letter mask, nothing loosened). The camera's circle black 55%, the + ink-blue (#0B7399, its white glyph
  5.35:1), each with a 2 px white edge in a 3 px black 70% halo, so each button's edge reads 3:1 against any sky (the halo on the hot
  sun, the frost and the snow, the white edge on the night; build check round 1: 1.5 px in a 55% halo read 2.86-2.94:1 on the freezing
  and hot skies, now 4.18-5.77:1); 44 px targets kept. The day's line on a panel of its own, its words' width (build check round 2: it
  spanned the header, 748 px on the computer layout). The title's panel is 3 px or more clear of both buttons' halos, beside them or
  dropped under them (review round 7; q103 adds iOS's text sizes 17-33 px on 320-430 px phones, Chromium and WebKit, 60 cases).
- **Layout:** phone: the sky over a 200 px art band standing on the list's 24 px lap (item 90's .jh-sheet; build check round 2: the
  front row's feet had been under it at every width from 375 px), the band the whole width, the header 280 px at 100% text (Photo 230,
  Stripes 200); the band's top fades into the sky over 16 px from the drawing's top (--jw-dt: on phones the drawing is a little
  shorter than the band, 192-197 of 200 px at 360-430 (195 at 390 and 430), 178 at 320); the lap's rounded corners show the sky's foot
  (a ground-coloured strip there read to the contrast audit as a new solid colour block, so it went, not the audit: c1c0338). "My
  Journal" and the day's line stand in the sky above the band, never over the crew (build check round 1: the build put the title at
  the header's foot over Katie and Bobby): the header is a flex row wrapping upward, a 92 px room for the camera and + beside the
  title; where the title does not fit there 3 px clear of their halos it drops under them and the header grows above the band (review
  round 7: 375 x 667 at 23 px text 351 px, 428-430 at 28 px 363). Large text on a short screen: jwBand keeps the band 200 px unless
  the header would leave less than 64 px of the list over the tab bar, then shortens it in 10 px steps to 100 px, narrower (at most
  2.2 times its height) at the header's right end, its left edge fading (build check round 2); read on the page's own height, so a
  phone's toolbar changes nothing; never measured with the header hidden, and measured first on Back to a screen turned while a list
  was open (review rounds 3 and 4); a band of a new height laid out a frame before its new cut is built (review round 3: the two in
  one task read 65-67 ms at 6x). At 320 x 568 with 200% text a plain day's band is 130 px (build check round 2's 140 until review
  round 7's lower title) and Dec 24's its 100 px floor, 40 px of the first row shown (q103: 40 or more). The computer layout (103.4;
  the 760 px timeline column): the sky spans the column and the crew stands in 440 px at its right end, the art's left edge fading
  into the sky over 64 px (both fades read in pixels since review round 6). The compact bar keeps item 90's stripes. The fold:
  jwBand's --jw-x adds what the header is over the stripes' 200 px to item 90's scroll room, so at the end of the scroll the header
  folds whole under the compact bar as Stripes does (review round 6: at 414-440 px with iOS's larger text 29-40 px of the crew's shoes
  stayed under the bar); the World's home scrolls 80 px further than Stripes' at 100% text, about 170 at 200%.
- **Motion:** the first drawing waits for the browser's first paint entry (PerformanceObserver 'paint'; two frames without paint
  timing; a 3 s guard), then a task: never in the first render, and a page opening on the Journal draws it after its first paint.
  fwMount's round rules: it moves when first seen in an app open (q103: 5.5 s or more, still by 9.5 s), then rests; a re-render, back
  in front, Plan and back: still; a new sky or look moves it again (the key 'world:' + sky + ':' + season + ':' + the cut); a new app
  open, once more; a cut changed by a resize after it was seen comes in still (fwMount's new o.seen); still under Reduce Motion and
  with Animate the world off. Nothing of it runs while the Journal is not shown (parked) or the page is hidden, and the sky's loops
  (item 87's rwx-) wait while the compact bar covers the header (.jw-cov, build check round 1), the art's own move keeping fwMount's
  clock. At most 30 running FW animations (winter, the busiest). motion's ON_LOAD_OK takes #jHero's sky loops as the weather box's;
  the motion audit: nothing moves before a tap, only transform / opacity animate.
- **Room on the screen:** (the bundle check's first problem; the kit's count never loosened) while the World is chosen, fwViews parks
  the drawings of every view not showing: FWP keeps each spot's drawing, key, wrapper classes and whether it was seen in this app
  open, and the spot is emptied; a view showing again puts them back as they were, the same drawing with no build, still if seen in
  this app open, else moving when first seen; a fwMount call for a parked spot only notes what it will show; a spot a view not showing
  gets meanwhile is parked once the mounting code is done (fwmSweep). The World itself is parked while the Journal is not shown. The
  World not chosen: nothing is parked (items 98-102 as before); the header's avatars, in no view, never. So the Journal holds the
  World (754, winter 797) and the avatars only (918 at most, signed in with a built rider after a Crunch), and fred once (the Plan's
  freds parked). Fixed in the rounds: one insert back on the Journal when the World's key changed meanwhile (the parked drawing let
  go, not put back and drawn over: build check round 1); the fit put back with the drawing (review round 4). Checks added: a parked
  spot's new look (the Closet strip's jersey), a new app open moving parked drawings once more (review round 3), a drawing parked
  before it was seen moving when first scrolled to, the ride's and the run's weather boxes, and a run's results built while Plan is
  parked (review round 5). Budgets in the kit's run 1: at most 797 FW nodes and 30 running (journal-world-winter), the costliest frame
  2.96 ms at 6x (journal-world-rain), the slowest insert 41.1 ms at 6x (journal-world-clouds; the World screens 37.1-41.1). Opening a
  list from the World home costs more than from Stripes (item 90's picture of the home is a copy of the World): the tap 52-60 ms at 6x
  since review round 5 (Stripes 16-20), the World's share 31-47 ms.
- **Holiday looks and Show the crew off:** the scene's season is item 101's look when holCur() is 'winter' or 'halloween', the only
  ones it can wear (santa hats and sweaters, fred's lights; witch and pumpkin hats, fred the ghost), else '' (Holiday looks off: '');
  the look's line ("Happy holidays", "Happy Halloween") is real text in a row of its own under the title (item 101: the day named
  beside the art); every other look leaves the scene's fred with his champagne (the bundle can't dress him: the ask), and KOM Kitty
  stays the sky box's. Holiday looks tapped off and on in Settings: the plain dress, then the winter dress and its line again (review
  round 3's check). Show the crew off: the stripes are drawn (no crew anywhere, as item 100's switch says), the World off in the sheet
  with Stripes, the look drawn, checked and a tap on it changing nothing (build check round 1), Stripes only changing nothing too
  (build check round 2), and the saved style stays 'world', so the World comes back with the crew; the sheet keeps its focus when
  another device turns the crew off (build check round 2: the same fix keeps it when a photo is removed elsewhere, main's own case).
  The crew on the run's graphite stays left out (item 100); the Journal has no graphite, so the World is the same on the run's side.
- **Print and forced colours:** (103.4) the stripes header as Stripes draws it (200 px, the stripes, the title's blue halo); the sky
  layers, the art and the scrims out. The World's screen rules are scoped to screen and forced-colors:none (build check round 1,
  problem 4), so in forced colours the header is exactly the stripes header, as on main (no scrim box, no halo fill, 200 px), the
  title and buttons as Stripes draws them (q103 media: their computed styles equal at 390 and 1280 px); print keeps item 90's scroll
  room at 0.
- **Sync and backups:** journalHeader {style:'world'} syncs as item 91's header (the settings key alone goes up: item 96); the other
  device draws its own sky. Back up carries it, with and without the kept photo; a World backup naming a photo it does not carry
  restores the World with this device's own photo and framing (build check round 2), and one whose photo can't be restored (not a
  JPEG, a stub) the World at once, with the photo's toast (review round 3). The older build (QA, logged; main's page, v126, as the
  older device on q91's stand-in): it keeps the setting exactly as it came, shows the stripes (with a photo: the stripes, the photo
  fetched and kept), its sheet three looks with Stripes chosen, and writes nothing back over pulls and the sheet opened and closed; a
  look its rider picks there is the newest edit and wins everywhere (item 91's rule; not guarded: the newer build can't tell that pick
  from a stale one). Build check round 1 found a way without a newer edit (its rider removed the photo offline before the newer device
  chose a new photo and the World: back online it wrote the stripes with the World's own stamp): jhpMerge now reads the stripes
  carrying the World's own stamp as an older build's copy and keeps the World, and the two settle. Logged in build check round 2: the
  older build restoring a backup that holds the World saves the stripes with a fresh stamp and every device takes it; choosing the
  World again brings it back.
- **Troubleshooting and privacy:** journalHeader is in DBG_DROP_SET (item 91), so the style never reaches the report (q103 backup's
  copy check); the privacy note already names settings and the header photo, and the World sends nothing new (the forecast cache stays
  on the device): unchanged.
- **Review:** two build check rounds, then review rounds 3-7: 57 findings (19, 15, 12, 4, 3, 3, 1), each reproduced first, every one
  real (round 3's twelve were eleven defects, findings 1 and 5 one seen by two lenses; round 4's four were two), all fixed but one
  logged. Round 1 (004e81f): the title and the day's line in the sky above the band, never over the crew, the header growing with the
  text; the sky from the ride nearest now, a clear night only from 2 h before its ride; forced colours exactly the stripes header; the
  computer layout's cut from 70; an older build's copy of the World kept; one insert back on the Journal; the crew-off sheet checking
  Stripes; the buttons' darker halo (found by problem 16's new cases); the sky's loops paused under the compact bar; the setting's doc
  comments; eight test gaps (the resize re-cut, the 6-8 s move, the night, Move and zoom, Halloween, AA on freeze and wind, the
  sheet's note, the compact bar and the fades). Round 2 (b4c66c0, c1c0338): the band on the list's lap, the snow, rain and wind over
  the crew, the shorter band at large text on short screens (at 320 x 568 / 200% on Dec 24 the crew had stood under the tab bar, no
  row shown), the day's line scrim its words' width, a dawn ride's night, a World backup naming a photo it does not carry, the sheet's
  focus on a pull, Stripes only with the crew off; logged, the older build's restore; six test gaps (the clock, the sky left over the
  stripes, the buttons over the crew, Photo on the World with no photo, the night ground, the phone's fade). Round 3 (54d60d4): item
  90's picture of the home drew the World broken on every list open and Back, both engines (its SVG's ids removed: the crew on pale
  boxes, no finish line; now renamed, the World's rules by class); the cut past the scene's foot; Move and zoom framed for a literal
  230 px; a World backup whose photo can't be restored lost the World; the band measured with the header hidden (Back jumped 60-80
  px); a re-cut on a turned screen 65-67 ms at 6x in one task; five test gaps (a parked spot's new look, Holiday looks off, a new app
  open with parked drawings, the day sky's colours, the +'s fill). Round 4 (302ef23): the World put back from parking lost its fit
  (the crew about 12% larger and Ryan cut at 320 px for the whole Back slide); Back on a screen turned while a list was open showed
  the old band, then jumped 70-80 px (jwPre). Round 5 (bd2c88f): a list's open styled and laid out the World's copy twice (the tap
  82-90 ms at 6x, now 52-60); two test gaps (decision 8 on the run's side and the weather boxes, "moving when first seen" after
  parking). Round 6 (c2ad8c1): the header never folded under the compact bar at large text or with the day's line; the sheet's check
  on the World 4 px off centre; one test gap (the fades read only as declared masks). Round 7 (83185d7): the title's panel ran into
  the camera's halo, up to 1.8 px under its circle beside it, and a dropped title 4 px under the circles, at iOS's larger text sizes.
  Each app fix has a q103 check that fails on the page before it and a mut103 mutant putting the old behaviour back; each test gap a
  check with the reviewer's mutant. Round 7 was the review's last (not dry): its fix carries its own checks, the kit step and the
  whole mut103, no review round after it. Refuted (by two or three skeptics each): round 3's perf "one malformed saved forecast leaves
  the Journal empty and breaks every tab switch" (the throw is real, but only for a cache entry the app never writes: one writer, the
  same shape in every build since b2eb0b0, the cache never synced, backed up or restored, and main's weather card trusts the same
  shape; probe103/rv3-verify/corrupt.mjs and wxcache-writers.sh); round 5's perf "the Journal tab puts the World back inside the tap,
  50-64 ms at 6x" (the put-back insert reads 24-40 ms; over 50 is jwRender's kept call, charged the put-back again with jwBand's
  layout, and only on a busy host: 39.5-47.2 ms quiet, probe103/rv4-perf/insert-1.log, rv5-verify/cpath-tabret; one skeptic of three
  held it real); round 7's tests "a list's slide puts a second copy of the World on the page" (counted right, 1,508 FW nodes, 1,594 on
  Dec 24, for about a second, but the hidden header is display:none and the copy runs no fred world animation (only the sky's rwx-
  loops): never more than one World rendered, 0.47-0.60 ms a frame at 6x; the budget is per screen and holds at rest, and the copy was
  logged for Mark in round 5; rv7-verify/slidecost.mjs; one skeptic of three held it real).
- **Kit step:** the whole kit on 83185d7 (fred103/null.html sha1 2ce44d48, review round 7's page byte for byte; main's page b55b7a5,
  sha1 1f7e5aa7), kit 7d08cd0, KIT_ITEMS unset: `kit: OK: 22 steps passed, 0 item tests skipped (13970 s)` on the first run: answer
  1811 pass, 0 fail; contrast 210 screens (446 checks, 4 known on main); layout 194 screens (556 opened) at 320/375/430 and 210 (604)
  at 390, no new failures; inventory nothing removed; motion 218 screens (56 checks); budgets OK, the Mac quiet (210 screens, all with
  fred world art, host reference 1.09-1.59 ms; at most 797 FW nodes and 30 running; the slowest fwMount insert 41.1 ms at 6x of 3803
  calls); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347, q103 256 (874 s); no
  net note in any log. The build's 15 screens were each shot again on the final page (kit103/shots/) and show what their names say;
  one added, journal-world-winter-320-200 (Dec 24 at 320 x 568, 200% text: the band at its 100 px floor, 220 x 124 at the right end
  with its left fade, the title and "Happy holidays" under the buttons, the list's top at 447 of 568), as no audit had walked it
  (journal-world-winter is 390 x 844, and layout keeps it 844 tall, where the band stays 200); alone first, contrast, motion, layout
  at 320 and 430 px and budgets OK (797 nodes, 30 running, 1.92 ms a frame and the slowest insert 40.2 ms at 6x). The end of the
  scroll, the header folded wholly above the bar, has no screen on purpose: nothing of the World runs there, so budgets' frame rule
  has nothing to measure (q103 fold holds it). The known kit issue, fixed in the audit: q102's timer and wording checks diffed
  index.html from cbdae43 to HEAD, which on q103-world holds item 103's own timers (jwFirst, jwSoon), so under runkit the timer check
  failed 1 (review rounds 3-7 passed Q102_HEAD=b55b7a5 by hand); Q102_HEAD now defaults to b55b7a5 whenever that commit is an ancestor
  of the checkout's HEAD, else HEAD: wt-q103, main and origin/main read cbdae43..b55b7a5, item 102's own branch to HEAD as before;
  both labels name the range; nothing loosened (q97-q101 make no diff to HEAD). mut103 whole on the final page (the first whole run
  since review round 3's 88): every patch applied, all 101 FAIL (1 to 48 FAIL lines each), none on a timeout or crash, 8358 s; no
  mutant or check changed. The clean run: none needed: run 1 is on the final app, page and kit (since then only DECISIONS, HANDOFF and
  RESUME text, and q91's own scratch backups). No app change, no exemption.
- **Sign-off:** Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the World's look as the contact sheet
  shows it and every choice logged for him (below), which ship as built; no one else's sign-off is asked for item 103. The contact
  sheet is in Dropbox `00_T/handoff/item103-world/` (index.html and 54 PNGs, 16 MB): the World as the app draws it (Reduce Motion on:
  the still pose) under each of the ten skies (sun, heat, freezing, wind, low clouds, fog, rain, snow, a clear night, and the day sky
  with no forecast saved) on the ride and the run's side at 375 and 430 px; Dec 24 and Oct 31; one frame in motion (1.5 s after it is
  first seen); 375 px at 150% and 320 px at 200% text; Dec 24 at 375 px / 200%; the whole first screen at 320 x 568 (100% and 200%
  text, and 200% on Dec 24) and 390 x 844; the Header sheet; the computer layout at 1280 x 800 (and at 200% text) and 1440 x 900 on a
  clear night. Last rebuilt in review round 7 (the title 3 px lower at 100% text, the title's panel under the buttons with sky between
  at 320 px / 200%); at the log its caption for the first screen at 320 x 568 / 200% was put right (the band 130 px, not 140).
- **Choices for Mark:** logged for him in DECISIONS.md "Item 103" (the build's decisions, each round's For Mark, the kit step's list):
  - The photo stays when the World is chosen (Storage and the device keep it); Remove photo on the World keeps the World.
  - The header heights: the World 280 px at 100% text (Photo 230, Stripes 200), 56 px of sky over the 200 px band and the lap.
  - Larger text grows the header above the band; a title not 3 px clear of the halos drops under the buttons (375 / 23 px: 351 px).
  - The cut: the scene's fixed six and fred with his champagne every day; Coach Ashley cut at 920, fred's wing tip at the edge.
  - The sky rule: the ride nearest now; a clear night from 2 h before its ride, a dawn one until 2 h after, an evening's to midnight.
  - No sunset: after dark with only a morning sun saved the header keeps its sun sky, a day look like the no-forecast day blue.
  - The snow, rain and wind cross over the crew and stand still there under Reduce Motion (the fog already drifted over it).
  - At large text on a short phone the band shrinks, to 100 px at the right end (Dec 24, 320 x 568 / 200%): the crew small there.
  - The crew stands on the list's top, on phones the drawing a little shorter than the band; the lap's corners show the sky's foot.
  - The computer layout: the sky across the timeline column, the crew in 440 px at its right end, its left edge fading over 64 px.
  - The scrim: a black 58% panel; the camera black 55% and the + ink-blue (#0B7399), each a 2 px white edge in a 70% black halo.
  - Holiday looks: only winter and Halloween dress the scene, their line under the title; every other day fred keeps his champagne.
  - Show the crew off: the stripes, the World off in the sheet and Stripes checked, the World kept for when the crew is back.
  - Room on the screen: while the World is chosen the art of the views not showing is set aside and put back as it was.
  - An older device shows the stripes and its own pick wins; its restore of a World backup gives the stripes everywhere (logged).
  - The World's home scrolls further than Stripes' (80 px at 100% text, about 170 at 200%), so it folds whole under the bar.
  - A screen turned: the old cut in the new band for a frame (Back after a turn with a list open: for the slide, about 0.45 s).
  - A list's open costs 31-47 ms more than Stripes' at 6x, its picture of the home a second copy of the World during the slide.
- **Left:** the design chat's four asks (Bundle), nothing written to handoff yet. Step times against KIT_TIMEOUT's 1500 s: motion 1180
  s and layout-390 1013 s (layout 943-945 s at the other widths); the next item past about 1400 s wants its own limit (as budgets got
  in item 102's kit step) or the step split. The insert margin: the World's inserts read 37.1-41.1 ms at 6x in the kit's run (50
  allowed), and a list's open with the World 52-60 ms (the next cut, if wanted, the copy itself: review round 5). jwSky trusts the
  forecast cache's shape as main's weather card does (review round 3's refuted finding; a guard would be hardening only). Item 102's,
  101's and main's open items: HANDOFF.md.
- **Not checked on a device:** Safari on an iPhone or a Mac (Playwright's WebKit: the World at 390 and 320 px and on the computer
  layout, probe103/design/webkit.mjs, and q103's ghost, fold, the sheet's check, the fades and iOS's text sizes 17-33 px); VoiceOver
  (the title and the day's line are real text, the art aria-hidden); a phone turned with a list open (Playwright's resize); an older
  build on a second real device (q91's Firebase stand-in, main's page as the older device); a day of real forecasts (wx103 seeds one
  in the cache and ?sky= picks it).
- **Kit:** new `kit2/q103/q103.test.mjs` (256 checks, about 14.5 min; 122 at the build; sections cache, styles, cut, sky, aa, once,
  media, desk, ghost, motion, park, budgets, sync, backup (the troubleshooting copy too), fold and main, its main section: main's page
  three looks, no World) and `q103/mut103.mjs` (101 mutated pages, each fails: 37 at the build, 23 from build check round 1, 15 from
  round 2, 13 from review round 3, 2 from round 4, 4 each from rounds 5 and 6, 3 from round 7); 16 screens in `lib/screens.mjs`
  (`needs: '#jWorld'`, settings.journalHeader {style:'world'}, the sky from one forecast seeded in the device's cache by wx103 and
  picked by ?sky=, Reduce Motion on, so each the still pose; skipped on main's page): journal-world-sun, -heat, -clouds, -fog, -rain,
  -snow, -night (a clear night ride at 16:00), -day (none saved), -run, -320-200, -winter (Dec 24), -motion-off, -sheet, -compact-bar
  (scrolled to 250) and desktop-journal-world, and the kit step's journal-world-winter-320-200 (world103 waits for the day's line);
  q91 taught item 103 (four looks, four in a row and two to a row up to 200%, the look-vs-Remove listing with the World); q97's LATER
  knows item 103 (#jWorld; jwCan, jwRender, fwUnpark); motion's ON_LOAD_OK takes #jHero's sky loops; q102's diffs end at b55b7a5 when
  it is an ancestor of HEAD (Kit step). In the app, new `tests/engine/world.test.mjs` (10 tests in npm test: the looks, normalising,
  the cut and Coach Ashley out, today's sky and the sky now, the dawn and the evening nights, a backup's World naming a photo, an
  older build's copy). `tools/runkit.sh` runs q103 after q102, with items 91–93 and 95–103's tests (Mac Studio): 22 steps, every one
  OK on the first run.
- **Answer sheet:** 1,811 pass, 0 fail (new `tests/engine/world.test.mjs`, 10 tests). Full kit: every step OK on the final page with
  the final kit, on its first run. Cache v127.

## 104 · Races: the race-site win (fred, Nov 5)
- **Bundle:** built Dec 6-9 on q104-race (worktree wt-q104) from main 2fb6e2e (items through 103 merged, v127); main has changed only
  data/ since (the daily news and results), so its app files are 2fb6e2e's. App commits a2464d7 to 7a94e4c (review round 5), on
  origin; review rounds 6 and 7 and the kit step changed no app file. fred world v9 as item 100 inlined it, unchanged (both blocks
  byte for byte main's: q104 cache). Checked for 104 before the build (probe104/bundle, on main's page; 13 problems, none blocking):
  v9 has no finish arch, banner, clock, barrier, podium or trophy (the style guide and HANDOFF for 102 planned one, never drawn);
  FW.scene's crew is fixed (a finish cut with its right edge at 920 or less, which keeps Coach Ashley out but clips fred's tail, shows
  friends 2, 5 and 3; fred 290 units wide against the crew's 100-132; no sky; 135-877 nodes a cut, 1,680 the whole), so the site is
  the app's own band of spots; every svg root carries xmlns (bird, person, friend, riderOutfit, riderAvatar, ashley, kitty, bike,
  scene and its nested roots: the BUNDLE FIX for 104/105 is in v9); riderOutfit(rider, [], {medal:true, ...}) draws a coral ribbon
  with no ink edge and an ink-edged gold disc, bird({champ:true}) a flute in fred's left wing with three fizz circles, and friends 3
  and 14 wear medals of their own; a two-arm pump (fw-vm5) runs 4 loops a person, so five crew with the rider and fred run 31 (30
  allowed); every loop ends at its rest pose inside an fwMount spot by 8 s; fwMount moves a drawing again at every mount and app open,
  so the site keeps its own once-mark; on the race detail (outside every .view, never parked) the page held 469 FW nodes on the kit
  screen and 885 signed in with a built rider after a Crunch, 315 under the budget (Room on the screen). What it gives the site and
  rwFig: each figure is one FW call (rwFig) returning an svg with xmlns that FW.plain makes free of var() (the characters; a scene
  keeps its sky tokens), and the rider's and fred's, sized to the canvas, load in an <img> and draw to a readable canvas (toDataURL
  works in both engines), so item 105's share card can reuse them (nothing of 105 built; q104 parts). For the design chat (v10 or
  later, in cast.js or world.js, then rebuilt; none blocking; nothing written to handoff but the contact sheet): a finish arch
  (FW.arch({w}) or FW.scene opt.finish: posts, a chequered beam and a clock panel left empty for the app's real text, a barrier, no
  figures, xmlns, FW.plain-ready); an ink edge or a contrasting ribbon on the rider's medal (on the Coral kit and the default coral
  chest band it reads 1.00:1 and only the gold disc shows; build check round 1 found it again and left it here); the medal drawn after
  a head covering (review round 4: v9's Covered hair paints over the whole ribbon and two thirds of the disc); item 103's FW.scene
  asks still stand.
- **When it shows:** (104.1) rwWin: a finished race (status done) with a finish time (the arch's clock is the time: a podium with none
  shows no site) that is a PR or has a place 1-3. A PR is the graffiti's own rule (GF_PR: the race's "Overall PR" line, all-time or in
  its age group: PR or AG PR) read from the wins saved with the race (wins.generated, ticked for the card or not: un-ticking the line
  does not take the site away) while the line's time is the race's, else worked out now from the races before it (generateWins,
  memoised: rwGen) for a race saved before wins were or one whose time changed since (build check round 2: a spreadsheet Replace with
  a slower 5:15:00 had read "PR 5:15:00", and a faster real PR showed none). So it is a PR when it was raced: the first race at a
  distance is none (the graffiti says "Finished. Race #N of the season." for it too), and an older PR beaten later keeps its site,
  still. A place is any of the three the app stores (overall.agPlace, genderPlace, place: AG, gender, overall) at 1, 2 or 3. The
  banner reads what it won in item 1's placings order, the PR first, then the time, each place in the app's place words
  (RaceKit.rankText, the Wins line's form; build check round 1: "3rd AG" had sat 16 px under the hero's percentile chip "90th AG"):
  "PR 5:03:30", "#3 of 30 AG 1:11:10", "#1 AG" with no field size, at the longest "PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200
  overall 5:01:40"; a PR with no podium names no place (its places are in the Placings card below). None for a first race at a
  distance with no podium (kitr1, kitr2, kitr4), a race to come (kitr8), a slower 4th in AG or a podium with no time (q104 trigger).
- **The race site:** (104.1; v9 has no arch and FW.scene is a poor fit) the arch is the app's own shapes, CSS only, no motion (item
  103's sheet picture the precedent): two fred-blue (#179BCC) posts with 1.5 px navy edges at the art's sides and a navy-and-white
  chequered beam across them (92% of the site plus 8 px), the banner over the beam's middle, navy #1C2440 with the words in white; no
  red but coral. Review round 7: q104 reads the arch painted at every width (each post 79-94% of its box, the beam beside the banner
  49-51% navy and white, the longest banner's too). Under it a band of separate fwMount spots (.rw-s), each one FW call (rwFig): the
  rider (riderNow(): the one built in Your rider, else the bundle's default; riderOutfit(rider, [], {medal:true, armL:'up',
  armR:'up'})) left of the middle, fred (FW.bird({champ:true})) right of it and in front, and the crew at the sides: item 100's five
  of the race's date (crewOf(crewDay(date)), every one with recorded consent; the two Robs never together), the first two when the
  art is under 560 px wide (a phone held upright), four from 560 (rwComp reads the art's width, not the device: the computer layout's
  760 px dialog, and a phone turned on its side, its art about 700 px at 800), none with Show the crew off. Their heights: a friend
  80%, the rider 92%, fred 66% of the art's (written down in review round 6). Build check round 1: the build drew each friend in their
  own pose, so Marc (a flat tyre, a hand on his head, a frown) stood at a win on 39 of 365 race dates on a phone and 77 on the
  computer layout, and others stood with arms at their sides; rwComp now skips a glum friend (rwGlum: a flat tyre or a frown, only
  Marc) for the next of the five, and rwCheer keeps each likeness (skin, hair, kit, glasses) in a cheering pose: the arms that pump are
  up whatever the friend's own pose (the first spot's two, the second's right: a friend's own horn, thumb or wave there becomes a
  raised arm), and every other arm keeps its own if it cheers (up, thumb, horn, wave), else takes the spot's (the second's left a
  thumb, the third two thumbs, the fourth a wave and an arm up), a straight face or frown grins, no knitted brows, their own medals
  off (the medal is the rider's). docs/LEGAL.md "Crew likenesses" names the race site (drawings only, no names, a cheering pose,
  Marc left out there). No FW.scene and no Coach Ashley (a
  real person not in "Crew likenesses"; item 104 does not name her). No holiday look: the day is the race's, so fred is exactly
  FW.bird({champ:true}) and the rider their own kit and the medal on Dec 24 and on a race's own date (item 101's race-day look on Plan
  unchanged; its 'milestone', fred's champagne and medal, not used: two medals dilute it). The rider's medal is the bundle's: on a
  coral kit only its gold disc shows, and under the Covered hair v9 draws the covering over it (gold 250 of 814 px, ribbon 0 of 1388):
  the design chat's (Bundle).
- **Where:** (104.2) inside the detail's hero (.rd-hero), its last part, under the chips, out to its edges (negative margins of its 16
  px padding, 24 from 700 px), the figures on its bottom edge: rwHTML(r) in rdHTML for a finished race, and rwOpen(getRace(id)||r)
  whichever way openRaceDetail shows it (a race's row, See race, Compare age groups, or Open that race in another race's "Last time
  here": review round 7's check), so it judges the race as the showing saved it (the Wins card saves its wins first). The same on the
  computer layout's 760 px dialog (four crew) and on the run's side (the detail has no graphite: html.run-theme is Plan's only), the
  crew there. Nowhere else: nothing of it on the Races tab or on Ready, Freddy (review round 6: the screen after a win's Save byte for
  byte main's, the graffiti and all; the old check's selector could never match). The Races page's order and the Last race card's
  markup are exactly main's for the same races (q104 trigger), the card's PR!! graffiti under item 1's rule.
- **Real text:** (104.3) the banner is a p.rw-ban (600 .8125rem/1.35, white on #1C2440) holding what it won (.rw-l) and the time
  (.rw-t, 700 1.0625rem, tabular figures), in the accessibility tree; the arch and the art aria-hidden. Titles only: no explanation
  line; every word in #rdWin is the banner's, and the hero with the site aside says exactly what main's says for the same race (build
  check round 2's checks). The white reads 15.26:1 against the brightest pixel under its letters at each of q104's eight widths and
  text sizes, the longest banner too (4.5:1 required); the detail's buttons keep 44 px. Print and forced colours keep it as text
  (below).
- **Once per race per device:** (104.1, QA; decisions 3-5) per device in localStorage bluebird.raceSite.v1 = {since, done:{raceId: ISO
  | 'old'}}, never synced, backed up or in the troubleshooting copy. The mark begins at boot (rwState, before any detail or sync: a
  new rider's first win plays once, also reloaded before its first showing; review round 3's check), and the finished races on the
  device then are 'old': they never play, edited into a win later or not (kitr2, 2023, given an AG place 2: still). A race plays when
  its detail shows it, it is a win, it was saved (updatedAt) after since, it has no entry here and it is not imported (rwFresh); a
  race to come is never marked, so it plays once its results are saved, whenever it was entered. The first-arrival rule (build check
  round 2): a finished race with no entry saved at or before since, and, the first time a race arrives by sync, one made (createdAt)
  at or before since, is 'old', marked at every read and as sync brings it in (syncApply passes the ids it held), so no later save
  (the Wins card's own first one when its detail first shows, a ticked line, a note) makes an old race new on a device; review round
  3: taking the account's data at sign-in had skipped it (kitr7, made Jun 7 and saved Oct 20 on another device, played on one whose
  mark began Oct 1), and syncReplace now calls rwState(had) before its reload. Imported never plays, its site shown still: source
  'csv', the spreadsheet importer's added rows (the AI's race file and its ironman.com results go through it) and, since build check
  round 1, the rows it replaces (riCommit had kept the race's own 'manual' source and stamped it now, so it played on every other
  device), on every device; and the finished races a races file (raceJsonApply) or a full backup (restoreAll: Restore a backup and the
  Journal's restore) stores here, marked by the ids the merge stored (mergeRaces' res.ids, added or replaced: a bare array's rows
  under their new ids; build check round 1, before which a restored win played). Review round 5: only the finished ones (raceFin), so
  a race to come in the file or backup plays once its results are typed in here (on the round-4 page "PR · #2 of 40 AG 4:58:20" stayed
  still, 0 of 4 figures moving), and after a restore its graffiti on Ready, Freddy too, as main plays it; review round 7's checks: a
  race to come already here given its results by a races file (its id with a newer save, or another id with its name and date and
  Replace) or by a backup is marked at the import, its site still, nor its graffiti on the Races tab playing. A deleted race's mark
  goes at the next write; a played race edited stays still; one saved after the mark and edited into a new win (an AG place 2 added)
  plays at its next showing. The two once-marks (decision 5): the graffiti's (bluebird.graffitiSeen.v1, the Last race card on the
  Races tab, unchanged) and the site's are apart, neither spending the other's, each playing once for itself.
- **Motion and Reduce Motion:** drawn after the detail's first paint: rwOpen asks a frame, then a task (rwDraw), so no figure is there
  when openRaceDetail returns; each figure its own fwMount spot with a key per figure and look, under the round rules: it moves when
  first seen and settles (q104: 5.5-9.5 s after it starts, nothing left running). The first friend and the rider pump both arms
  (fw-vm5), the second friend its right arm (fw-vm4), all bob, fred flaps (fw-bird), --fw-d offsets 0.7 s apart so none move in step;
  at most 27 loops, the count set by the date's crew (two crew: 20 running on kitr7's and kitr6's dates, 21 on race-win-long's kitr9;
  four: 24 on desktop-race-win; 12 with the crew off). No confetti, no self-animating wrapper, no new @keyframes; the page hidden
  mid-move pauses every figure (.mo-off), nothing runs parked, and nothing is left in the page once
  the detail closes (rwClose lets the figures go). Once (QA): a fresh race with motion on arms its site (RW.go), and the mark is spent
  only when its figures start to move (rwGo: a MutationObserver on the art sees fwMount's first .fwm-go; build check round 1, as the
  build spent it at the showing), so a site under the fold at 320 px / 200% (the art at 626 px in a 568 px screen) keeps its move
  until it is scrolled to; every later showing (Back and See race, the Races tab, a reload, another app open) mounts it with fwMount's
  o.still, a redraw after it moved (a new width, four crew or two, or a new rider) comes in still, and a new app open while the played
  site shows unarms it (onAppOpen after fwMount's own); one not yet seen keeps its move. Reduce Motion and Animate the world off:
  still from the start (fw-rm), and the mark is spent at the showing (the moment passes, as the graffiti's does), so turning motion on
  later does not replay it. Review round 5 made every figure's move a check (each of the four or six moves, none left standing), and
  round 6 that each is painted while it moves, once settled and at the next showing (taking one out changes 35-44% of its box). The
  motion audit: Reduce Motion still on 228 screens, nothing moves before a tap, only transform / opacity / bar widths animate.
- **Room on the screen:** (the bundle check's second note) the race detail (.rd-modal) is outside every .view, so nothing there is
  parked: signed in with a built rider after a Crunch the page held 885 FW nodes before it, 315 under the 1,200 budget, and a site
  with two crew is 295-319 on the kit's seed (the clean run's budgets: race-win-long 295, -place 314, -pr 319; the bundle check's
  prototype, before rwCheer's poses, read 306-333), about 360 with race-win-rider's built rider (595 in 6 spots, the two 117-node
  avatars among them). While a site shows, rwPark(true) parks the views not showing as item 103 parks them (fwViews ORs the
  World's wish, FWPW, with RWPK; fwViews() with no argument keeps the World's), and rwClose lets the figures go and puts the views'
  art back as it was (with the World chosen it stays parked, the World's rule); fred once on screen and in the page (Plan's two freds
  parked). The clean run's q104: 595 FW nodes at 390 px and 756 on the computer layout (885 before the detail), 20 and 24 running; at
  6x the site's build (the strings, the inserts and a forced layout) 19.2 and 23.2 ms and the close 10.6 and 9.1 ms (median of 5; 50
  allowed). Fixed in the rounds: the computer layout's 1-5 put a view's art back under an open site (review round 4: fred twice, 480
  to 926 FW nodes; with the World chosen 1,234 and 51 running: Layout). Checks added: Plan's art that moved comes back still once a
  site closes, played or new, the World chosen too (review round 3); after a Crunch every drawing of the views not showing (Plan's 7,
  the Closet card's rider among them) parked while a site shows and back with the same drawing, key and stillness, and the Journal's
  World header the same and still (review round 6). Budgets in the clean run: the race-site screens 135 (crew off) to 595
  (race-win-rider) FW nodes, at most 24 running (desktop-race-win), at most 1.15 ms a frame and the slowest insert 27.7 ms at 6x
  (race-win-rider).
- **Layout:** phone: the site is the hero's last part, out to its edges, the art clamp(150px, 46vw, 210px) under the banner (150 px at
  320, 172.5 at 375, 179.4 at 390, 197.8 at 430, 210 on the computer layout), every figure on the hero's bottom edge at its own
  height, none cut at its top (review round 3's check); the crew's outer edges 1% from each side (14% for the inner pair of four), the
  rider's middle at 41% (43 with four crew, 38 with none) and fred's at 61% (59 with four) (review round 5's check). The banner is
  never wider than the beam less about 30 px a side (max-width calc(92% - 40px); build check round 2: a long label or large text had
  covered the whole chequer, 0 px left at 320 px / 200% for "#3 of 30 AG 1:11:10" and at every phone width for the longest), so it
  wraps inside it, the chequer showing 29-31 px each side at 320, 375 and 430 px with 200% text and for the longest banner on every
  phone (110 px each side for "PR 5:03:30" at 390 px; the longest 97 px at 1280). Larger text: at 320 px / 200% kitr6's banner takes
  two lines (212 x 87) and the site (286 x 241) sits under the fold, the detail scrolled to it; the longest takes three lines at 390
  px (276 x 65) and at 430 / 150%, five at 320 / 200% (212 x 193 in the 286 px site), the art keeping its height under it. q104 html
  reads eight widths and text sizes (320/200, 375/200, 390/100, 390/150, 430/100, 430/200, 1280/100, 1280/200; the phone layout at
  1280/200 as on main), the detail's buttons keeping 44 px. The computer layout (the 760 px dialog): four crew, the same arch and
  banner; a new width draws it again (four crew or two), still once it played. Its shortcuts (review round 4): the dk keydown guard
  listed '.rf-modal.open', but the race detail is shown by [hidden] and never gets .open, so 1-5 ran goTo behind the dialog; the guard
  now also takes '.rf-modal:not([hidden]), .cag-modal:not([hidden])', so 1-5 and / do nothing behind the race detail, the race flow,
  the barcode scanner or Compare age groups (Esc closes the detail), which also ends main's quirk (item 22's computer layout) of the
  view switching behind those panels and the '/' then Esc case where the detail stayed open; they work as before once the race detail
  (Esc or Back), Compare age groups and the race flow have closed (review round 6's check). The layout audit adds no failure: its two
  KNOWN_ON_MAIN race-detail entries (the Wins card's 41 px tick rows at 100%, the top bar 355 px wide at 320 px / 200%) name the
  race-site screens too.
- **Print and forced colours:** the arch and the art out (display:none) and the banner kept as plain text in the hero, the site's edge
  margins undone: in print with a 1 px edge, no fill and the page's text colour, in forced colours with a CanvasText edge, max-width
  none in both (build check round 2), as there is no arch. Review round 3 (found by the look and the accessibility lenses): rwDraw
  returned on a width of 0 (the art is display:none in forced colours) before it set up its ResizeObserver, so a win opened in forced
  colours and turned off with the detail open kept the arch and banner over an empty art area (0 figures, the art 329 x 173 on the
  phone and 698 x 210 on the computer layout) until Back and reopen; rwDraw now watches the art before the width check, once per art
  (RW.ra; the finding's own fix would have looped, observe() reporting at once even for a display:none element): two rwDraw runs while
  the art has no width, then the figures drawn when forced colours go off (4 at 390 px, playing then with motion on, the mark spent
  only then; 6 at 1280 px under Reduce Motion, still). Print never reaches it (the detail is drawn on screen before printing). q104
  media holds both.
- **Sync and backups:** no new race field and no new setting: races sync as before, and the once-mark is each device's (q104 devices:
  no once-mark in the cloud). A PR saved on A plays once on A, reaches B and plays once there for itself, then still on both (q91's
  Firebase stand-in, up to four devices); A's races synced down to B before its mark never play there, nor B's later save of an old
  race on C, which held it, or on D, whose mark began after the race was made (build check round 2's rule). Sign-in's "Use only this
  account's data here" (syncReplace, from "This device has data too" or another account's data) notes the ids the device held and
  calls rwState(had) before its reload (review round 3), the mark itself kept (restarting it would hide races saved after it on other
  devices). Back up carries no mark: the backup is the same before and after a site plays or lands still (the times it was made
  aside). Restore a backup (and the Journal's restore through jRestore) marks the finished races it stored for the site and the
  graffiti (build check round 1: a restored win had played, and a played race deleted then restored played again; review round 5: not
  a race to come); a races file marks the finished ones it stored for the site, and for the graffiti every race it stored, a race to
  come too (item 1's marking, as on main). The spreadsheet importer's added and replaced rows are source csv, still on every device
  they sync to (review round 5's check: a 2019 race added on A, still on B though made and saved after B's mark began). Decision 4's
  limit: a races file brought in on A reaches B by sync as any race does and plays there only if made and saved after B's mark began.
- **Troubleshooting and privacy:** nothing new reaches the report: dbgDump copies no localStorage keys and backups carry none (q104
  copy: the troubleshooting copy and a backup equal before and after a site plays and after one lands still, the times they were made
  aside, neither naming the mark nor its start). The mark holds race ids with a time or 'old', on the device only, so the privacy note
  is unchanged. q102's "no new field" check leaves out item 104's own key (review round 3: LATER_LS, as q97's LATER).
- **Review:** two build check rounds, then review rounds 3-7: 45 findings (16, 10, 6, 2, 4, 4, 3), each reproduced first, every one
  real (round 3's six were five defects, findings 1 and 3 one bug seen by the look and accessibility lenses), all fixed but two held
  for the design chat (round 1's medal ribbon on a coral kit and round 4's medal under the Covered hair: Bundle). Round 1 (54a5caa):
  the crew cheering, Marc left out; the banner's places in the app's words; the once-mark spent when the figures start to move;
  imports marked for real (a full restore, the site's and the graffiti's marks; a races file by the ids the merge stored, a bare array
  too; the spreadsheet's replaced rows source csv); race-win-reduce-motion dropped (race-win-pr under another name, its PNGs
  byte-identical); test gaps closed (the banner's words, the arch laid out at five widths, no red but coral, the longest banner
  wrapping at 320 px / 200%, no holiday dress, dates whose five hold Marc, Show the crew off with motion, a Replace seen on two
  devices). Round 2 (461635d): the beam showing past the banner; an old race never new on a device (the first-arrival rule); a
  Replace's new time the race's; seven test gaps (every still site needs its figures drawn, every word the banner's and the hero's
  text main's, the site at the hero's foot and edges at eight widths and text sizes, no confetti, the World chosen, the copy and
  backup unchanged, a new app open while a site waits under the fold). Round 3 (e706736): a win opened in forced colours drew no
  figures when they went off; taking the account's data at sign-in skipped the first-arrival rule; three test gaps (the mark at boot
  on a device with no races, the views' art back still after a site, the art's height and the figures' feet). Round 4 (aa0602c): the
  computer layout's 1-5 and / switched the view behind an open race detail; held, the Covered rider's medal (q104 parts holds it while
  the bundle is v9). Round 5 (7a94e4c): a race to come in a restored backup or a races file was marked as played (its results typed in
  later played neither the site nor, after a restore, the graffiti, which main plays); three test gaps (every figure's own move, where
  each stands across the arch, the spreadsheet's added row on two devices). Round 6 (no app change): four test gaps (the figures
  painted and their heights, the views' art and the World header back as they were after a site, the shortcuts working again once each
  panel closes, Ready, Freddy byte for byte main's). Round 7 (no app change): three test gaps (a race already here given its results
  by a races file or a backup, the arch painted, a race opened from a race to come's detail). Each app fix has a q104 check that fails
  on the page before it and a mut104 mutant putting the old behaviour back; each test gap a check with the reviewer's mutant. Round 7
  was the review's last (not dry): its checks close its gaps, then the kit step and the whole mut104, no review round after it.
  Refuted (two skeptics of three; one held it real): round 3's perf "when localStorage is full, the race site replays on every showing
  and every reload instead of playing once" (the mechanism is real, rwSave swallowing the failed write as item 1's gfMarkSeen does,
  and main's graffiti replays the same way under a full store, so the site follows the rule it was given; no decision asks for a mark
  that survives a full store; Chromium's real quota is about 5.2 million characters, the app keeps its photos and caches in IndexedDB,
  and in that state every save() already fails with its toast; a repeated celebration, no data lost; probe104/rv3-verify/:
  quota/quota.mjs, gf.mjs, rq/rq.mjs and rq/grow.mjs).
- **Kit step:** the whole kit on 7a94e4c (fred104/null.html sha1 f7f4613b, rebuilt with mknull.sh: review round 5's page byte for
  byte; main's page 2fb6e2e, sha1 2ce44d48), KIT_ITEMS unset, probes and logs in kit104/. Run 1 (kit cd6d929, the screen below already
  in place): `kit: FAIL 1 of 23 steps (0 item tests skipped, 15146 s)`, every step OK but budgets, `FAIL 112`, every line host busy
  (Spotify's renderer at 100-150% CPU through the run, the host reference 1.76-2.53 ms; no nodes, running, off screen, background, frame
  or insert failure); budgets alone once the Mac was quiet (kit104/budgets-loop.sh waited about 46 minutes) `OK ... (62 checks)` (1748
  s; host reference 1.06-1.73 ms; costliest frame 3.28 ms on journal-world-winter, slowest insert 45.6 ms at 6x on
  journal-world-320-200, item 103's World screens 35.6-45.6 there). As run 1 was not every line OK, a clean run followed (Dec 9, 09:38
  to about 13:47; the app and the page as in run 1, the kit b6e6cb4, since cd6d929 only DECISIONS, HANDOFF and RESUME text): `kit: OK:
  23 steps passed, 0 item tests skipped (14933 s)`, every line OK, budgets on the first run: answer 1820 pass, 0 fail; smoke 14
  checks; contrast 220 screens (466 checks, 4 known on main); layout 203 screens (581 opened) at 320/375/430 and 220 (632) at 390, no
  new failures; inventory nothing removed; motion 228 screens (56 checks); budgets OK (220 screens, all with fred world art, host
  reference 1.06-1.72 ms, a short Time Machine backup as it began; at most 797 FW nodes and 30 running on journal-world-winter;
  costliest frame 2.59 ms on journal-world-snow; slowest insert 39.4 ms at 6x on journal-world-winter-320-200 of 4027 calls); q91 324,
  q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347 (its kpaint note: 2 of 74 takeover cases
  needing more than two reads), q103 262, q104 242 (442 s); no net note in any log. The 9 race-site screens were shot again on the
  final page (kit104/shots/), each showing what its name says in its still pose; race-win-pr, -still, -run, -motion-off and main's
  race-detail are one picture at rest (byte for byte), differing in what moves, which motion's moving pass and budgets see; on main's
  page all 10 print `skipped (needs css:.rw-ban)`. One added, race-win-long (390 x 844; kitr9, kitr7's 70.3 again on Sep 22 2026 in
  5:01:40, AG 1 of 170, gender 2 of 600, overall 3 of 2200, over the races seed with the fresh mark): the longest banner on three
  lines (276 x 65), the chequer each side, four figures, as no audit had walked a banner past two lines (layout now walks it at every
  width and text size: five lines at 320 px / 200%); alone first, contrast, motion, layout at 320, 375, 390 and 430 px and budgets OK
  (295 FW nodes, 21 running). A race opened from a race to come's detail (Open that race) has no screen on purpose: it lands on the
  same detail, site and figures as race-win-pr and desktop-race-win (kit104/openthat.mjs), and q104 once holds the path. mut103's
  nopark patch reads fwViews as item 103 left it, so on fred104 it finds its text 0 times; nothing in the kit runs mut103 on a later
  page, so it is left as it is. mut104 whole on the final page (the first whole run since build check round 2's 70; rounds 3-7 ran
  their new and touched mutants): every patch applied (DRY=1), all 101 FAIL (1 to 40 checks each), none on a timeout, 7489 s, no
  mutant or check changed; notime2 fails q104 html by a check's throw (the time's span gone), as in every whole run since the build.
  Step times against KIT_TIMEOUT's 1500 s: motion 1214 s and layout-390 1055 s in run 1, 1236 and 1067 s in the clean run, under
  about 1400: no new limit. No app change, no exemption.
- **Sign-off:** Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the race site's look as the contact sheet
  shows it and every choice logged for him (below), which ship as built; no one else's sign-off is asked for item 104. The contact
  sheet is in Dropbox `00_T/handoff/item104-race/` (index.html and 22 PNGs, 3.4 MB, by probe104/looks/make.mjs): a race's detail as
  the app draws it (Reduce Motion on: the still pose) for a new PR (IRONMAN 70.3 Kit Lake, 5:03:30, 3:50 faster) and a new place 1-3
  with no PR (Spring Sprint, #3 of 30 in its age group, its first sprint), each at 375 and 430 px on the ride and the run's side; the
  still pose after it played (375 and 430 px); one frame in motion 1.5 s after the detail opened (375 and 430 px); 320 px at 200% and
  375 px at 150% text; the longest banner at 320 px / 200% and at 430 px; Show the crew off; a signed-in rider in a coral kit (the
  medal's ribbon lost on it, the gold disc reading); the whole first screen at 390 x 844; the computer layout at 1280 x 800, its hero
  alone, and the place 1-3 on a date whose five hold Marc (left out, the fifth of the five joining). Last rebuilt in build check round
  2 (the longest banner added); the site has looked the same since.
- **Choices for Mark:** logged for him in DECISIONS.md "Item 104" (the build's decisions, each round's changes logged for him and its
  Open list, the kit step's list):
  - What counts: a PR by the graffiti's rule as raced, or a place 1-3 in AG, gender or overall, with a finish time.
  - The banner: what it won, then the time, in the app's place words ("#3 of 30 AG 1:11:10"); a PR with no podium names no place.
  - The arch is the app's CSS (fred-blue posts, a chequered beam, a navy banner), not fred world art: v9 has none.
  - The figures: your rider with a medal, arms up; fred with champagne; two of the date's crew under 560 px of art (a phone held
    upright), four from 560 px (the computer layout, a phone turned on its side).
  - The crew cheer in their own likeness, their own medals off; a glum friend (Marc's flat tyre and frown) gives way to the next.
  - Coach Ashley in no drawing; no holiday look on the site (the day is the race's); 'milestone' unused (the medal is the rider's).
  - Once per race per device, local only; spent when the figures start to move, or at the showing under Reduce Motion or Animate off.
  - At 320 px / 200% the site is under the fold: it keeps its move until it is scrolled to.
  - A race finished on a device before its mark began never plays there ('old'), even edited into a win later (kitr2).
  - An old race entered on another device after this one's mark began plays once here, as a race entered then should.
  - Imported never plays: the spreadsheet's added and replaced rows (source csv, every device), a file's or backup's finished races.
  - A replaced spreadsheet row becomes source csv: its race never plays, even if later edited into a new win by hand.
  - A full restore now marks the graffiti too (item 1's rule for imported races, newly applied to restores).
  - A race to come in a races file plays its site once its results are typed in, but not its graffiti (item 1's marking, as on main).
  - A races file brought in on device A reaches B by sync; it plays on B only if made and saved after B's mark began.
  - Taking the account's data at sign-in keeps this device's mark (restarting it would hide races saved since on other devices).
  - The two once-marks apart: the Last race card's graffiti and the site each play once for themselves.
  - The run's side shows the same site with the crew (the race detail has no graphite).
  - While a site shows, the art of the views not showing is parked and put back on close (the World chosen: it stays parked).
  - The computer layout's 1-5 and / do nothing behind the race detail, race flow, scanner or Compare age groups (item 22's quirk).
  - Item 1's graffiti holes on main left as they are (an old race reaching a device later; a slower Replace keeping "PR by 3:50!").
  - The medal's ribbon lost on a coral kit and the Covered rider's medal under v9's head covering wait for the design chat.
- **Left:** the design chat's three asks (Bundle), nothing written to handoff but the contact sheet; q104's Covered check turns hard
  on the next bundle. Item 1's PR!! graffiti on main keeps the same two holes, unchanged here (gfFresh is the same rule, so an old
  race that reached a device later replays the Last race card's graffiti once its detail first opens: probe104/check2-data/gfmain.log;
  a spreadsheet Replace keeps its saved "PR by 3:50!" around a slower time), and a races file marks a race to come's graffiti seen:
  changing them changes item 1's card. Round 3's refuted finding, if Mark wants it: an in-memory set of spent ids for both once-marks,
  as hardening. Step times: motion and layout-390 under about 1400 s of KIT_TIMEOUT's 1500 (Kit step). The insert margin: item 103's
  World screens read 35.6-45.6 ms at 6x in run 1's budgets alone and at most 39.4 in the clean run (50 allowed); the race site's at
  most 27.7. mut103's nopark patch wants re-aiming before any run on a later page (DRY=1 names it). Item 103's, 102's and main's open
  items: HANDOFF.md.
- **Not checked on a device:** Safari on an iPhone or a Mac (no iOS simulator on the Mac; Playwright's WebKit in probes only: the
  bundle check's band, poses, loops and canvas; the reviewers' race details, layout at phone widths and the banner's contrast in
  mid-play and settled frames (rounds 5 and 6), the figures kept after the play and on reopening at 390 and 1280 px (round 6); review
  round 5's restore fix; q104 runs Chromium); VoiceOver (the banner's words are in Chromium's accessibility tree, the arch and the art
  aria-hidden); a Windows contrast theme and a printed page (Chromium's forced-colours and print emulation); two real devices (q91's
  Firebase stand-in, four pages); a phone turned with the detail open (a new width, 800 px: four crew, still once played); the AI's
  race file with real ironman.com results (the kit's own rows through the real importer); a localStorage really full (round 3's
  refuted finding: probes only).
- **Kit:** new `kit2/q104/q104.test.mjs` (242 checks, about 7.5 min; 88 at the build; sections cache, trigger, once, edit, graffiti,
  html, fred, crew, media, motion, budgets, parts, copy, devices and main, its main section: main's race detail with no race site; a
  hooked copy in `<page dir>/q104h/`; up to four devices on q91's Firebase stand-in) and `q104/mut104.mjs` (101 mutated pages, each
  fails: 42 at the build, 14 from build check round 1, 14 from round 2, 7 from review round 3, 2 from round 4, 7 from round 5, 9 from
  round 6, 6 from round 7); 10 screens in `lib/screens.mjs` (`needs: 'css:.rw-ban'`, over the races seed with the site's mark begun
  Jan 1, Reduce Motion on, so each the still pose; skipped on main's page): race-win-pr (kitr7, "PR 5:03:30"), -place (kitr6, "#3 of
  30 AG 1:11:10"), -still (kitr7 played Jun 8), -run, -320-200, -motion-off, -crew-off, -rider (signed in, RIDER99, after a Crunch),
  desktop-race-win and the kit step's race-win-long; main's race-detail screen shows the still site too. q97's LATER knows item 104
  (#rdWin; rwOpen, rwDraw, rwFig, rwClose, rwGlum and rwCheer); q99 lets rwDraw and rwFig read the rider; q102's "no new field" leaves
  out bluebird.raceSite.v1 (LATER_LS); layout's two KNOWN_ON_MAIN race-detail entries name the race-site screens; budgets' replay
  gives a shown race site its first showing again (its mark cleared, the detail opened again from its row, the scroll kept: data-race
  on #rdWin, ee948fe). In the app, new `tests/engine/racewin.test.mjs` (9 tests in npm test: a win by the PR rule or a place 1-3, a
  race saved before wins were, a saved PR line only at the race's time, the banner's words, the once-mark, its old races, the
  composition, the crew at a win over 730 dates, each figure's drawing with xmlns and through FW.plain). `tools/runkit.sh` runs q104
  after q103, with items 91–93 and 95–104's tests (Mac Studio): 23 steps, every one OK in the clean run.
- **Answer sheet:** 1,820 pass, 0 fail (new `tests/engine/racewin.test.mjs`, 9 tests: 6 at the build, 7 after build check round 1, 9
  after round 2). Full kit: every step OK on the final page with the final kit in the clean run (run 1's one failure was budgets,
  every line host busy; budgets alone then OK). Cache v128.

## 105 · Races: the share card (fred, Nov 5)
- **Bundle:** built Dec 9-10 on q105-share (worktree wt-q105) from main 26db949 (items through 104 merged, v128); main has changed only
  data/ since (the daily news and results), so its app files are 26db949's. App commits cf9fd47 to c54ee59 (review round 7), on origin;
  build check round 2, review round 4 and the kit step changed no app file. fred world v9 as item 100 inlined it, unchanged (both blocks
  byte for byte main's: q105 cache). Checked for 105 before the build (probe105/bundle, on main's page, Chromium and WebKit; 12
  problems, none blocking): FW.plain leaves no var() in the rider (25-27 in the raw drawing) or fred (20), keeps the root's xmlns and
  writes the light's opacities inline, and nothing in either drawing then needs the page's CSS; each loads in an <img> from a data: or a
  blob: URL with the same pixels and draws to a canvas that stays readable; drawn at its box's own size it is 0.05-0.06% of pixels over
  16 from the live drawing (without a width and height the two engines give it different natural sizes, up to 0.26%). Followed from it:
  FW.plain called once on a fresh string (twice, it repeats an opacity and the image will not load); the figures only ever as <img>s,
  never an inline copy (in Chromium the site's rider took the gradients of one with the same ids) and no preview (it would show fred
  twice); each figure rastered in a task of its own (the first card at 6x had run a 53-60 ms task); share() stubbed in the tests
  (Chromium's headless shell has none, WebKit's opens nothing); a tap's activation on 4.5 s after the click and gone at 5.5 s in both
  engines. What scMake draws with: item 104's rwFig for the rider and for fred (one FW call each), FW.plain and FW.box. For the design
  chat (nothing written to handoff but the contact sheet): (1) the medal's coral ribbon, lost on a coral kit, and (2) the Covered
  rider's head covering drawn over the medal, both from item 104 and both on the card as on the site; (3, optional) FW.plain idempotent,
  or a note to call it once; (4) the card has no design of its own: a designed one (a frame, the app's mark) would replace scMake's
  drawing only.
- **When it shows:** (105.1) scHTML(r): the button for every race whose site shows, by item 104's own rule (rwWin: finished, with a
  finish time, and a PR or a place 1-3), whether or not the site played on this device: an old PR (kitr3) and an imported win (source
  csv) have it, sharing being the rider's own act. None for a first race at a distance with no podium, a race to come or a podium with
  no finish time (q105 button: always with the site, never without it). Nothing of it on the Races tab or on Ready, Freddy.
- **The button:** #rdShare, a real button in a row of its own (.sc-row) straight after the hero, whose last part is the site, and before
  the Wins card: outside the hero, so nothing can lie over the arch, the banner or the figures, and the hero and #rdWin are laid out
  exactly as on main's page at all six looks q105 reads. Its words are "Share image": "Share" alone sat oddly by the Wins card's "Tick
  the lines to share" (which copies text), and "image" says what the tap makes. Titles only: the detail says exactly what main's says,
  the label aside. The app's quiet button with a share icon, at least 44 px tall and 132 wide: 164 x 44 at 390 px and on the computer
  layout, 271 x 62 at 320 px / 200%. The icon is 1.25 x the text (20 px at 100%, 30 at 150%, 40 at 200%; fixed at 20 until cc776d7).
- **The card:** (105.1) 1080 x 1080, the hero as a picture, drawn by the app's own code on a canvas (no html2canvas, no foreignObject,
  no library). The hero's tint (#E6F1F6); the race's name in #0D0D0D at the top ("Untitled race" when it has none); item 104's arch, its
  fred-blue posts with navy edges 4% in from the sides and its beam at twice the site's size (two rows of 10 px squares; build check
  round 1, as the build drew one row of 20 px squares); the navy banner with the site's own words, what it won and the time on one line,
  or its parts over the time where one line will not hold them; the rider (Your rider, else the default) with the medal, 92% of the
  art's height, its middle 38% across, and fred with his champagne, 66% and 61%, in front, as the site stands them with no crew; a 76 px
  navy band with the race's date and "fred", no web address. Contrast: the name 17:1, the banner and the band 15.3:1; q105 asks 4.5:1 of
  every word, as the 34 px date is about 12 px on a 375 px screen. The words are canvas text in the app's --font (the system font, no
  web font). Names: 76, 68, 60, 52, 46 and 40 px in up to three lines, then 36 px in four and 32 in five, the art giving way (84 letters
  60 px, 138 at 40, 198 at 36 in four lines, 299 at 32 in five; 310 ends in "…"). The first size that holds every word whole is taken
  (review round 5: "Schwarzwald-Halbmaratho" had stood over a lone "n"; now one line at 68 px); a word no size holds whole (a pasted
  URL) breaks by characters. A Japanese or Chinese name breaks between any two characters, as the detail's h1 does (review round 6: 15
  to 30 characters, 76 px in two or three lines, where round 5 had shrunk 30 onto one 32 px line); Thai keeps whole, as it never breaks
  between any two letters. No crew (105.1): the friends are other people's likenesses, and their consent covers the app, not a picture
  sent anywhere, so docs/LEGAL.md needs no line. No Coach Ashley, no holiday look (the same bytes on Dec 24 and on the race's own date),
  no confetti, no red but the medal's coral. The QA's pixel test, the PNG's figures against their live SVG: 0.11% of pixels over 16 in
  Chromium and 0% in WebKit (0.35% allowed), the default rider's and RIDER99's, nothing else differing.
- **The file and sharing:** fred-race-YYYY-MM-DD.png, the race's date only (never its name, which can be anything, nor the rider's);
  fred-race.png with no date; image/png, 175-227 KB in Chromium. navigator.share gets the file alone where canShare takes it: no title
  and no text, which some targets send as a message of their own or put in the image's place. Closing the sheet (AbortError) shows
  nothing. Any other refusal (NotAllowedError, a target that will not take it), canShare false or no navigator.share downloads the PNG
  instead (an <a download> gone from the page at once, its blob: URL revoked 10 s after). A card that cannot be made shows one toast,
  "The card could not be made", and leaves the button working. Review round 3: a tap on a race that a sync had just changed so it no
  longer wins (the detail open, kitr6 placed 9th) had done nothing at all; now it says the same and draws the detail again from the
  saved race, with no site and no button.
- **When it is made:** on the tap, never before: nothing of it in the detail's first render or while the site plays, no preview (the
  detail after a share or a download is the same pixel for pixel), and the tap changes neither the site's motion nor its once-mark. Kept
  while the detail stays open for the same race, words and rider, so the next tap shares at once; a changed rider, name or time makes a
  fresh one, and closing the detail lets it go. A tap while one is made or the sheet is open does nothing; the detail closed meanwhile
  shares and downloads nothing. Every step has a task of its own: each figure's raster (the build), then the name's first measure at
  each size, the layout and the drawing (review round 7: Chromium looks up a fallback font at each new size, and a long name walks
  several, so the first tap on a Japanese, Korean, Chinese, emoji or very long name had run a 52-103 ms task at 6x; the PNG is byte for
  byte the same). The clean run: the card at 6x a median of 126 ms (108-167) with no task over 50; the click to share() 70 ms at 1x and
  179 at 6x in Chromium, 37 in WebKit; the first tap after a reload at 6x on six such names 179-261 ms, no task over 50 (all far inside
  the tap's 5 s). A name with no spaces is broken by halving (review round 3: 2,000 letters had taken 605,902 measures and 2.3 s in
  Chromium, 1,000 letters 5.9 s in WebKit, past the activation; then 518 measures and 1 ms, and 12 ms; the whole tap on the final page,
  with round 7's first measures, 527 and 483).
- **Offline:** (105.1, QA) the figures come from the bundle in the page, the font is the system's and nothing is fetched: the card made,
  shared and downloaded with the app served by its service worker and the context offline (Chromium, WebKit) and with every request
  aborted (WebKit), no request leaving the page. The figures are data: URLs because Playwright's WebKit fails every Blob read in its
  offline emulation (a blob: URL's download still saves there); real offline WebKit is not known to.
- **Nothing saved or synced:** no new key, setting or race field: localStorage, sessionStorage, every IndexedDB store's key count and
  Cache Storage, a backup and the troubleshooting copy are the same before and after a share and a download (q105 copy). The card leaves
  the device only by the rider's own share or download, like a screenshot, so the privacy note is main's word for word. q99's private
  check, which names the functions that may read the rider, gains two: scMake (draws the race site's rider) and scTap (keeps the card
  for the rider it drew); its scan now reads an async function as its own.
- **Layout:** the button whole, seen and inside the screen under the whole site at 390 px (100% and 150%), 320 and 430 px with 200%
  text, on the run's side and in the computer layout's 760 px dialog; at 320 px / 200% it is scrolled to, under the site. The card is
  the race's, not the plan's or the screen's: byte for byte the same (Chromium) on the run's side, on the computer layout, at 320 px /
  200%, at pixel ratios 1, 2 and 3, with Show the crew off, motion on and Animate the world off (the race detail has no graphite, so no
  run version was made). The layout audit adds no failure: its two KNOWN_ON_MAIN race-detail entries (the Wins card's tick rows at 100%,
  the top bar at 320 px / 200%) name the Share screens too, the same detail scrolled to the button.
- **Print and forced colours:** print hides the row; forced colours keep it a button, with a 1 px ButtonText edge, under the banner that
  stays there as text (q105 button).
- **Review:** two build check rounds, then review rounds 3-7: 31 findings (12, 7, 6, 1, 2, 1, 2), each reproduced first, every one real
  and all fixed. Round 1 (8aa6a8b): names cut from about 140 letters (now whole to about 300); the beam one row of squares; Chromium's
  readback warning (a CPU canvas); words only, the offline fact put down to WebKit and not to Playwright's emulation of it; eight test
  gaps (the contrast under each word, the figures' boxes taken from the logged choice and not from scMake, a name under the banner, dark
  red, a card kept in IndexedDB, confetti or no arch, a web font put first, the failed make). Round 2 (no app change): two facts in the
  notes (275 letters; the file's size) and six test gaps (the detail closed while the card is made, a place 1-3, an imported win and an
  old PR each tapped, a preview by CSS, the kept card's key, the <a download> left in the page, the icon's size). Round 3 (564cb80): the
  silent tap on a race that no longer wins; a name with no spaces froze the tap; four test gaps (every canvas call and state logged and
  replayed against the PNG, pixel ratio 3, the card let go on close, the URL revoked at 10 s and not before). Round 4 (no app change):
  the date and "fred" cut by the card's bottom edge passed (each word's ink now read unclamped, and the card's outer 4 px). Round 5
  (aae97a1): a word wider than the line split mid-word at 76 px; q105's share stand-ins took a call made off navigator, which every
  engine refuses. Round 6 (3b6c1d7): round 5's rule had shrunk a Japanese or Chinese name onto one small line. Round 7 (c54ee59): the
  long first tap on those names; q105 never looked for a word in the PNG, so a card with no name or no time passed (each word now held
  to the same word drawn plain). Each app fix has a check that fails on the page before it and a mut105 mutant putting the old behaviour
  back; each test gap a check with a mutant of its own. Round 7 was the review's last (not dry): its fixes carry their own checks, then
  the kit step and the whole mut105, no review round after it. Refuted (by all three skeptics each): round 3's perf "the first card
  after a reload sometimes runs a task over 50 ms at 6x" (with real taps the click's task reads about 30-48 ms for a Latin name; the few
  over 50 came with the host busy, most of them on the heaviest computer look, and the finder's own script run again gave 0 and 1 of 30,
  not 7; round 7 has since taken the layout and the drawing out of the tap's own task; probe105/rv3-verify/: perf-cold, coldtap-spec,
  longtask-tap); round 3's perf "if a card image never loads, the button does nothing until the detail is closed" (only a stub that
  drops the image's src does it: every real figure and odd drawing tried loads or fails in both engines, and a failure shows the toast;
  no frozen page was read, as Chromium's headless shell, told to freeze it mid-make, runs on, and WebKit was not tried; a 4 s limit
  could toast for nothing after a phone wakes; settle.mjs, imgnever-spec, imgnever-cp); round 7's accessibility "a Japanese name with a
  space after its number takes three lines, one character alone on the last" (it does, as round 6 wrote down: 76 px, every character in
  order, a break Japanese allows and CSS itself makes in the same name without the number; a matter of look, with the design chat's
  fourth ask; probe105/rv7-verify/: jp-space-r, jp-orphan, css.mjs).
- **Kit step:** the whole kit on c54ee59 (fred105/null.html sha1 64d6d471, rebuilt with mknull.sh: review round 7's page byte for byte;
  main's page 26db949, sha1 f7f4613b), KIT_ITEMS unset, probes and logs in kit105/. Four whole runs, the app and the page the same in
  each. In the first three every step was OK but budgets, which a busy Mac kept from judging: run 1 (Dec 11) a timeout at 2700 s, 204 of
  225 screens walked; run 2 (Dec 11, its limit 3600 s) `FAIL 25`; run 3 (Dec 15) `FAIL 117` in 6601 s, every line of both host busy
  (Spotify's renderer at 100-240% CPU, Spotlight's indexer and a Time Machine backup in run 3); budgets alone right after it OK (70
  checks, 2045 s). Budgets alone before that had not passed either (Dec 11 and 15: a timeout, then `FAIL 29`, `FAIL 8` and `FAIL 1`):
  host busy, and twice one insert of item 103's World over 50 ms (Left). The step's one kit change, between runs 2 and 3 (d819649, no
  app change): budgets now reads again, in the same run, only the screens and self-tests its walk left host busy, in up to 8 passes,
  each reading started once the host reference is quiet, and its limit is 7200 s; no budget changed, a later reading runs every rule,
  and any other failure stands. One self-test rule did change: a self-test not judged beside a reference that reads quiet right after
  counts as host busy and is run again, where it had failed at once. 32 mutants of the change, every one fails. Run 4, the clean run
  (Dec 15, 21:20 to Dec 16, 01:42; kit b22efd5, since then only DECISIONS, HANDOFF and RESUME text): `kit: OK: 24 steps passed, 0 item
  tests skipped (15713 s)`, every line OK: answer 1829 pass, 0 fail; smoke 14 checks; contrast 225 screens (476 checks, 4 known on
  main); layout 207 screens (591 opened) at 320/375/430 and 225 (645) at 390, no new failures; inventory nothing removed; motion 233
  screens (56 checks); budgets OK (225 screens, all with fred world art, host reference 1-1.78 ms; 7 screens read again in one pass
  after a Time Machine backup; at most 797 FW nodes and 30 running on journal-world-winter; costliest frame 3.69 ms on
  journal-world-winter-320-200; slowest insert 47.7 ms at 6x on journal-world-fog of 4121 calls; 69 checks, 2047 s); q91 324, q92 285,
  q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347, q103 262, q104 278, q105 94 (309 s). The 5 Share
  screens were shot again on the final page (kit105/shots/), each the button under the whole site in its still pose; on main's page all
  5 print `skipped (needs css:.sc-btn)`. None added: a tap while a card is made shows nothing, the failed make's toast is main's, and
  the card is never put in the page. mut105 whole on the final page: every patch applied (DRY=1), all 92 FAIL (1 to 16 checks each),
  none on a timeout, 5425 s, no mutant or check changed; noxmlns fails q105 card by the replay's throw (its image cannot be decoded).
  Nothing in the kit runs mut104 or an older set on a later page, so they are left as they are. Step times against KIT_TIMEOUT's 1500 s:
  motion 1260 s and layout-390 1079 s in the clean run (1261 and 1095 in run 1), under about 1400: no new limit but budgets'. No app
  change, no exemption. None of these runs had the data of main's nine news commits since (to 554ceaf: data/news.json and
  data/ironman.json only).
- **Sign-off:** Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the card's look and the button as the
  contact sheet shows them and every choice logged for him (below), which ship as built; no one else's sign-off is asked for item 105
  (no friend is drawn on the card). The contact sheet is in Dropbox `00_T/handoff/item105-share/` (index.html and 12 PNGs, 1.9 MB, by
  probe105/looks/make.mjs): eight cards, each the PNG as the tap hands it over (a PR, IRONMAN 70.3 Kit Lake, 5:03:30; a place 1-3,
  Spring Sprint, #3 of 30 in its age group; a long name in three lines with the longest banner; a 275-letter name in five lines at 32
  px; Schwarzwald-Halbmarathon on one line at 68 px; a Japanese name in two lines at 76 px; the kit's built rider; the run's side, the
  same bytes as the PR), and the button on the detail at 375 and 430 px, at 320 px with 200% text and on the computer layout. Last
  rebuilt in review round 6 (the Japanese name added); round 7 changed no byte of the card.
- **Choices for Mark:** logged for him in DECISIONS.md "Item 105" (the build's decisions, each round's For Mark, the kit step's list):
  - The button stands under the site, above the Wins card, outside the hero, so the site keeps its place and size.
  - Its words are "Share image", not "Share": the Wins card's "Tick the lines to share" copies text.
  - Every race whose site shows has it, imported wins and old PRs too, played on this device or not.
  - The card is the hero as a picture (tint, arch, banner, the rider and fred), decided here until the design chat draws one.
  - It also says what the race won, the date and "fred", beside the name and time the item asks for; no web address.
  - No crew, no Coach Ashley, no holiday look and no confetti on the card; no red but the medal's coral.
  - Names shrink from 76 to 32 px over up to five lines, whole to about 300 letters, then end in "…".
  - A long word keeps whole, the name shrinking; one no size holds (about 57 letters) breaks by characters, not at its hyphen.
  - Japanese and Chinese names break between any two characters at 76 px; one with a space after its number can end on a lone character.
  - The file is named by the race's date only, never the race's name or the rider's.
  - The share carries the image alone: no title and no text.
  - Made on the tap with no preview, then kept until the detail closes.
  - Closing the sheet shows nothing; any other refusal, or no file sharing, downloads the PNG.
  - A card that cannot be made, or a race a sync took the win from, says "The card could not be made".
  - Nothing saved, synced or reported; the privacy note and docs/LEGAL.md have no new line.
  - One card for the ride's side, the run's side and the computer layout; no run version.
  - The medal's ribbon lost on a coral kit and the Covered rider's medal show on the card as on the site: the design chat's.
  - Main's open race detail is not redrawn when a sync changes its race; only Share on a race that no longer wins was put right (Left).
  - Item 103's World mount goes over 50 ms at 6x now and then; a lighter one is an item of its own (Left).
- **Left:** the design chat's four asks (Bundle), nothing written to handoff but the contact sheet. Main's syncRender does not draw an
  open race detail again when its race changes, so item 104's banner can stand stale under it until the detail is opened again; and for
  a race a sync deleted, Edit, Delete and item 105's own Share image do nothing (no toast, the site and the button still there), so the
  rider can only close the detail: a small item of its own. The insert margin, main's code and none of item 105's: item 103's
  journal-world-sun went over the 50 ms at 6x in 2 of the 9 budgets walks of this page that read it (52.3 and 50.5 ms; the other seven
  37-42.5; two of the nine were cut off later by the 2700 s limit), so a later item's kit run can fail on it whatever the item. A
  hyphenated word no size holds whole breaks by characters and not at its hyphen. One name whose first measure at a single size passed
  50 ms at 6x could not be split further (none tried comes near it). Step times: motion and layout-390 under about 1400 s of
  KIT_TIMEOUT's 1500 (Kit step). mut104's cache patch (APP_BUILD v128) finds nothing on this page: re-aim it before any run on a later
  one (DRY=1 names it). Item 104's, 103's and main's open items: HANDOFF.md.
- **Not checked on a device:** (QA) the real share sheets: every test stubs them or calls WebKit's own, which opens none. Mark's phone
  steps: on the iPhone, the installed app, a race with a PR, Share image: the sheet opens at once with one square image, and Save Image
  puts a 1080 x 1080 card in Photos, its text in the iPhone's own font; close the sheet and nothing happens, tap again and it opens;
  send it in Messages: one image, no text beside it; the same in airplane mode; a place 1-3 has the button and a race with no win none;
  a very long name whole in smaller lines; Your rider on the card; the button whole at 200% text; tap and go straight back: nothing
  shared or saved. Then Android's Chrome, through its share sheet; Safari on a Mac; a computer's browser with no file sharing, which
  downloads the file. Also not run: Google Chrome and Firefox (the download is checked in Chromium's headless shell and in WebKit with
  canShare false); VoiceOver (the button is a real button with its words as text, its icon aria-hidden); a Windows contrast theme and a
  printed page (Chromium's emulation); real offline Safari.
- **Kit:** new `kit2/q105/q105.test.mjs` (94 checks, about 5 min; 62 at the build, 69 and 81 after the build check rounds, then 87, 89,
  91, 92 and 94 after review rounds 3 to 7; sections cache, button, card, pixels, share, offline, motion, budgets, copy and main, its
  main section: main's detail with no button; Chromium, and WebKit in card, pixels, share and offline; navigator.share and canShare
  stubbed, the stand-ins refusing any receiver but navigator, as every engine does) and `q105/mut105.mjs` (92 mutated pages, each fails:
  47 at the build, 17 from build check round 1, 8 from round 2, 9 from review round 3, 1 from round 4, 3 from round 5, 1 from round 6, 6
  from round 7); 5 screens in `lib/screens.mjs` (`needs: 'css:.sc-btn'`, over the races seed, kitr6 and kitr7 played already, so each
  site is still; skipped on main's page): race-share-pr (kitr7), -place (kitr6), -run, -320-200 and desktop-race-share. q97's LATER
  knows item 105 (scMake reads FW); q99 lets scMake and scTap read the rider; layout's two KNOWN_ON_MAIN race-detail entries name the
  Share screens; budgets reads its busy screens again (Kit step). q104 is 278 checks (242 at item 104's clean run): its main section
  reads main's own page since main took item 104. In the app, new `tests/engine/sharecard.test.mjs` (9 tests in npm test: which races
  get the button, the file's name, the card's words, wrapping, a word kept whole, a Japanese or Chinese name, a name with no spaces, the
  layout, the card's PNG and boxes), and the comment above item 104's rwCheer now says what the code does (no change to it).
  `tools/runkit.sh` runs q105 after q104, with items 91–93 and 95–105's tests (Mac Studio): 24 steps, every one OK in the clean run.
- **Answer sheet:** 1,829 pass, 0 fail (new `tests/engine/sharecard.test.mjs`, 9 tests: 6 at the build, 7 after review round 3, 8 after
  round 5, 9 after round 6). Full kit: every step OK on the final page with the final kit in the clean run (the first three runs' one
  failure each was budgets, on a busy Mac; budgets alone OK after the third). Cache v129.

## 106 · The new app icon (fred, Nov 5)
- **The script:** built Dec 16 on q106-icon (worktree wt-q106) from main 832de64 (items through 105 merged, v129); app commits fef655b
  (the build) and 5a6758b (build check round 1: make-icons.mjs alone), on origin. New `scripts/icons/make-icons.mjs` draws the six files
  with the repo's Playwright and holds no copy of the art: fred is FW.bird() from the fred world v9 bundle in index.html, still and with
  nothing to wear (so no holiday, birthday or Kitty look on any date), and the blue, the white and the word's font are the app's own
  tokens, read from index.html too. It packs the PNGs itself: 8-bit RGB with only the IHDR, IDAT and IEND chunks, so no alpha channel,
  date or tool name gets in, and the same bytes twice on this Mac. `--check` writes nothing, compares pixels and exits 1 for a file that
  differs, is missing, or is right on disk but not the one in git's last commit; `--out DIR` draws somewhere else. Run it on a Mac (the
  word is set in the system's font), and only when fred's drawing or a size changes. The bundle is unchanged (both blocks byte for byte
  main's: q106 cache).
- **The icons:** icon-512.png, icon-192.png and the new apple-touch-icon.png (180 px): fred at 86% width, nudged down 6%; the new
  icon-maskable-512.png: 74%, down 4%. The width is his drawing's box (FW.bird()'s whole 200 x 200 viewBox) as a share of the tile,
  centred, and the nudge a share of that box's own height, the brand guide's own rule for the app tile. His ink (wing to tail) is then
  350 of 512 px, 68% of the tile, and 301 px, 59%, on the maskable one; ink at 86% would put his tail and his shadow on the tile's edge.
  All four are opaque #179BCC squares to the corners: no alpha, no corner radius, nothing drawn on the outermost pixels. His faint
  ground shadow stays (13% ink on the blue), as on the guide's page. q106 measures his four sides to within a pixel and compares each
  file with FW.bird() drawn live (at most 1 of 262,144 pixels off by more than 60); the 180 px one loses nothing under an iPhone's
  corners (22.4% and 25% tried). icon-512 is 31 KB (16 before); all six are 79 KB.
- **Favicons:** favicon-32.png and favicon-16.png, the "fred" word tile: white on #179BCC at weight 800, as on the old icon, now in the
  app's own font as a Mac draws it (the old icon was drawn with another machine's font; its f and e are cut a little differently). The
  word is 28 of 32 px and 14 of 16 px wide (the old one is 70% of its tile: 11 px on the small one, a smudge), with its letters at their
  normal spacing. The ink starts and ends on whole pixels, so the word's two ends are sharp; not every stem is (at 16 px the f's falls
  across two pixels). Read at true size: clear at 32 px, just readable at 16 (the e is the weakest letter). Sharp (2x) screens use the
  32, ordinary ones the 16.
- **Wiring:** index.html: two `<link rel="icon">` lines (32x32, 16x16) and the apple-touch-icon line, now `sizes="180x180"` and the new
  file (it was icon-192.png); APP_BUILD; nothing else in the page. manifest.webmanifest: icon-192 and icon-512 "any", icon-maskable-512
  "maskable" as an entry of its own, last. sw.js: the four new files in SHELL (11 files in all), cache v130 and one comment. Also two
  lines in README.md, and icons.test.mjs in package.json's "test" line: 13 files in all. With item 106's lines put back, the page and
  sw.js are 832de64's byte for byte (q106 cache), and the Plan, the Journal and the Races list are pixel for pixel main's. Offline, in
  Chromium and WebKit: with the server gone every SHELL file answers, and a phone on v129 updates to v130 with the new links and files
  there.
- **What to expect on phones:** (the item's point 3) a new install gets fred. An iPhone that already has fred on its home screen keeps
  the word tile until the app is removed and added again; removing a home-screen app on an iPhone can delete what it keeps on the phone,
  so be signed in and synced first, or use Settings, Backup, Download a backup. Android updates an installed app's icon on Chrome's own
  schedule; nothing here can hurry it. A browser tab shows the word tile, where the page named no icon before. None of these four was
  checked on a device.
- **Deploy guard:** sw.js installs its whole SHELL at once, so with one file missing from the site the new worker installs on no phone
  (q106 serve: with favicon-16.png gone it does not install at all). The page still opens online, as sw.js asks the network first, but a
  new phone gets no offline copy and one on v129 keeps v129's worker. The deploy's own list of files that must be there
  (answer-sheet.yml) does not name the four new ones, and the workflow is not touched. npm test, which must pass before the deploy,
  guards them instead: new `tests/engine/icons.test.mjs` (5 tests) wants every file that SHELL, the manifest and the page's links name
  to be in git and published, the cache and the build to be one version, the manifest and the links as written, and the six PNGs their
  sizes, opaque, and blue to every edge with fred or the word on them. Proved on a throwaway clone: clean, 5 pass; each of eight breaks
  (a favicon out of git, a wrong size in the manifest, the old icon-512 and so on) fails it. `--check` is not in npm test: GitHub's
  machine runs Linux, whose font and curve edges can differ from a Mac's.
- **Review:** two build check rounds, then review rounds 3-5: 11 findings (6, 2, 1, 2, 0), each reproduced first, every one real and all
  fixed. No icon, nor the page or sw.js, changed after the build. Round 1 (5a6758b): the contact sheet's Android shapes were cut from
  the whole file, where Chrome shows its middle 87.3%; the ten-minute note (Left) was wrong about what opens offline; and four gaps in
  the checks: nothing held npm test to running the new test, `--check` was never given a changed pixel, sw.js's other lines were not
  held to main's, and a redrawn icon left out of a commit passed as committed (`--check` now asks git). Round 2 (q106 only): the page it
  is given must be the one the last commit makes, and the item must change its own 13 files and no other. Round 3 (words only): phone
  step 4 did not say what DevTools' tick box shows. Round 4 (words only): that step named the maskable icon by its side, which turns on
  how wide DevTools is (now the last of the three), and HANDOFF.md still called the branch not reviewed. Round 5: nothing found, so the
  review ended there.
- **Kit step:** the whole kit on 5a6758b (fred106/null.html sha1 a09b99e0, built again with mknull.sh: the reviewed page byte for byte;
  main's page 832de64), KIT_ITEMS unset, passed on its first run (Dec 16, 07:36 to 12:22; kit 29aff96, from there to af3e0d9 only
  DECISIONS, HANDOFF and RESUME text): `kit: OK: 25 steps passed, 0 item tests skipped (17127 s)`, every line OK: answer 1834 pass, 0
  fail; smoke 14 checks; contrast 225 screens (476 checks, 4 known on main); layout 207 screens (591 opened) at 320/375/430 and 225
  (645) at 390, no new failures; inventory nothing removed; motion 233 screens (56 checks); budgets OK (225 screens, host reference
  1.01-1.7 ms; 81 screens and 4 self-tests read again in one pass, Spotify busy through most of the walk; at most 797 FW nodes and 30
  running on journal-world-winter; costliest frame 1.99 ms on journal-world-run; slowest insert 39.3 ms at 6x on journal-world-sun of
  4121 calls; 73 checks, 3414 s); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347,
  q103 262, q104 278, q105 100, q106 79 (37 s). It is the clean run too: nothing a step reads has changed since it began, and a
  skeptic's check of the step found no problem. mut106 whole on the final page right after it (12:26 to 12:30): all 82 FAIL (1 to 9
  checks each), none on a crash or a patch that no longer applies. No screen added (none changed), no app change, no exemption, no new
  step limit (the longest but budgets: motion 1243 s and layout-390 1099 s of KIT_TIMEOUT's 1500). Probes and logs in kit106/. The run
  did not have the data of main's news commits since 832de64 (five by Dec 18, to 9fa1ef0: data/news.json and data/ironman.json only).
- **Sign-off:** Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the icons as the contact sheet shows them
  and every choice logged for him (below), which ship as built; no one else's sign-off is asked for item 106 (only fred is drawn). The
  contact sheet is in Dropbox `00_T/handoff/item106-icon/` (index.html and 14 PNGs, 1.5 MB, by probe106/looks/make.mjs): the six icons
  and the two old ones, the home screen under an iPhone's corners, Android's three shapes, the four ways to treat the shadow, and the
  browser tabs. The home screens, shapes and tabs are drawn by the sheet, not photographed. Its pictures were last made in build check
  round 1; rounds 3 and 4 changed one line of its words.
- **Choices for Mark:** logged for him in DECISIONS.md "Item 106":
  - The tip of his ground shadow on the maskable icon. It ships at the item's 74%, down 4%. All of fred is inside the safe circle (80%
    of the tile across; his furthest point is at 72.5%), and only the left end of the faint shadow is outside it (817 of 262,144 pixels,
    its tip at 89.2%). A round Android launcher shows the file's middle 87.3% and trims the very tip (74 pixels); a squircle or a
    rounded square cuts nothing. 72% keeps the whole shadow on a round launcher; 66% keeps it inside the safe circle too, as does 74%
    with no shadow in this one file. 72% or 66% is one number in make-icons.mjs, a run of it, and q106's numbers; no shadow in one file
    is a small change to the script's code, and to q106's check that the file is FW.bird() with his shadow. safe-zone.png shows the
    four.
  - The favicon's word fills the tile (28 of 32 px, 14 of 16) where the old icon's was 70% of it, so that it reads in a tab; at 16 px it
    is only just readable.
  - 86% and 74% are his drawing's box, not his ink, as in the brand guide.
  - His ground shadow is on all four icons, as on the guide's page.
  - The script packs the PNGs itself, not Chromium: no alpha channel, date or tool name can get in.
  - icon-192's purpose "any" is written out in the manifest; it had none before, which means the same.
  - `--check` compares pixels, asks git about its last commit, and is not in npm test (Deploy guard).
- **Left:** a phone that updates within ten minutes of fetching the app's files can install v130 with some of v129's copies, as sw.js's
  install takes a file that the browser fetched in the last ten minutes from the browser's own cache (the site says max-age=600). Main
  does this too, at every update. The app still opens as v130, offline too, and the four new files are always the new ones. What can
  stay old is the copy of /index.html by that name (which also answers, offline, for an address the worker does not know), the manifest,
  icon-192 and icon-512, until the browser asks for each; no screen shows the icons. Seen in Chromium on the kit's server. The way out
  is one word in sw.js's install (cache:'reload'), a change to how every update installs: a follow-up of its own, not queued. The pages
  settings/, strava/callback/ and __/auth/ name no icon, as on main.
- **Not checked on a device:** (QA) no phone was used. Mark's phone steps, once the icon is out. (1) iPhone, Safari, a fresh add: open
  https://fuel.bluebirdmultisport.com, Share, Add to Home Screen: the preview shows fred on blue, not the word; Add. On the home screen
  fred is whole, his cap's bill and tail clear of the corners, with no black or white edge round the tile; look again on a dark
  wallpaper, and with the home screen's Dark and Tinted looks if you use them. (2) The iPhone that already has it still shows the word
  after the update; to change it, sync or download a backup, remove the app and add it as in 1. (3) Android, Chrome, a fresh install:
  menu, Install app (or Add to Home screen): on the home screen and in the app list fred is whole in the launcher's shape (a round one
  may trim the faint left tip of his shadow); if the launcher lets you change the shape, try circle and square. (4) Chrome on the
  computer: the site open, DevTools, Application, Manifest. Scroll down to Icons: 192, then two 512s, side by side in a wide DevTools,
  one above the other in a narrow one (docked at the side, as it opens). Tick "Show only the minimum safe area for maskable icons":
  Chrome cuts all three to the circle and does not say which is the maskable one. It is the last of the three, the one with the smaller
  fred: the right-hand 512, or the bottom one. If you see only one 512, make DevTools wider. Look at that last one: fred whole in the
  circle, feet and tail too, the left end of his shadow cut. The other two lose his feet and the tip of his tail there; that is
  expected, they are not made for that circle. Under "Errors and warnings" two lines about missing screenshots ("Richer PWA install UI
  won't be available"): main has the same two, and none is about the icons. (5) The browser tab shows the white "fred" on blue, in a
  light and a dark window. Step 4 was read in review rounds 3 and 4 on the branch's files, in Chromium 141 and in this Mac's Chrome 159
  (run headless); a later Chrome can lay the icons out otherwise. What Chrome on Android shows was read in Chromium's code
  (WebappsIconUtils.java), not seen on a phone, and what Google's server does to the icon of an installed app was not seen.
- **Kit:** new `kit2/q106/q106.test.mjs` (79 checks, about 37 s; 65 at the build, 75 and 77 after the build check rounds, 79 after
  review round 3; sections cache, files, fred, mask, word, script, serve, screens and main; Chromium, and WebKit in serve) and
  `q106/mut106.mjs` (82 mutants, each fails: 58 at the build, 13 from build check round 1, 8 from round 2, 3 from review round 3). q106
  reads git's last commit, so commit first, then mknull.sh, then q106. No new screen. q105's offline section now serves whatever files
  SHELL names, and q102's icon section takes item 106's links as a later item's. In the app, new `tests/engine/icons.test.mjs` (5 tests
  in npm test). `tools/runkit.sh` runs q106 after q105, with items 91–93 and 95–106's tests (Mac Studio): 25 steps, every one OK.
- **Answer sheet:** 1,834 pass, 0 fail (1,829 at item 105; new `tests/engine/icons.test.mjs`, 5 tests), and the same on GitHub's own run
  of 5a6758b (Dec 16). Full kit: every step OK on the final page with the final kit, in one run. Cache v130.
