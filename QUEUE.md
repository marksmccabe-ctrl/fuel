# fred build queue
Work top to bottom. Status: TODO → DOING → DONE (or BLOCKED + reason).

## 1 · DONE 2026-09-29 · fred v3: new look ("soft minimal") + all queued behavior changes
Done: every screen restyled to the soft-minimal spec with the new Plan/Results/Journal/Volume/Races/Log a race/Settings layouts; full test kit 63/63 OK; see QUEUE_LOG.md.
Attachment: docs/design/fred-design-spec_2026-09-28_v2.pdf. The PDF is the source of truth for LOOK; this text is the source of truth for BEHAVIOR. Where anything is ambiguous, choose what matches the PDF most closely and list the decision in QUEUE_LOG.md. Keep all existing features, ids, math, sync, the Strava connection and its rules, importers, the AI prompt cards, the CdA estimate and exports; this item restyles them and adds the behaviors below. No server/Worker changes. Commit once per numbered part; run the full test kit after parts 3, 7 and 11. In the log, include a 390px screenshot of every page next to the matching PDF page.

0) DESIGN SYSTEM (PDF pages 2–3)
- CSS variables: page #FAFAFA; panel #FFFFFF; blue #179BCC, green #BECC41, teal #2ABCBB, black #0D0D0D, red #EA233A (warnings and "worse" deltas only). Tints: blue rgba(23,155,204,.09), green rgba(190,204,65,.14), teal rgba(42,188,187,.10), grey rgba(142,142,147,.08). Dark text on tints: blue #127EA6, green #5F6A12, teal #1F8F8E.
- Text: primary #0D0D0D, body #3A3A3C, ALL secondary text and labels #6E6E73 (the renders show #8E8E93; do not use it for text). #8E8E93/#B5B5BA only for icons, inactive tabs and decoration.
- Type: system font, tabular numbers. Page title 28/600 left-aligned; hero numbers 40–48 weight 300; stat numbers 22–34/300; section titles 15.5/600; rows 14–15/400 with values in grey on the right; caps labels 12/700 uppercase +0.07em.
- Shapes: panels radius 18–22, 1.5px outline; inputs 44px tall, radius 12, #E5E5EA border; "auto" fields have a dashed border and an "auto" label; chips fully round; primary button black, 50px, radius 16; hairlines 1px #F0F0F2. No drop shadows except the selected segment of a segmented control.
- THE RULE: each page has exactly one tinted panel (the most important thing, tint + outline in the same color). Everything else is white with a colored or grey outline. No solid color blocks anywhere except buttons, dots, charts and pills.
- Shared components: tinted panel; outlined input section (caps heading + its inputs, always open); outlined collapsible section (48px header: title, grey summary, caret that rotates; open/closed remembered per device); timeline (11px dots on a 1.5px #D2D2D7 rail, hollow = upcoming or in progress); delta pills (better: bg rgba(190,204,65,.22) text #5F6A12; worse: bg rgba(234,35,58,.10) text #C21A2F; flipped when a goal is "Less"); segmented control (#F0F0F2 track, white selected segment, optional color dots); chips; checkbox rows (20px, done = green fill + struck-through grey text).

1) HEADER AND NAVIGATION
- Header: large left-aligned page title, optional grey subline (sync status or ride date), account circle on the right. Remove the centered logo bar; the fred tile stays on sign-in, splash and the app icon.
- Bottom nav: 5 tabs with line icons and labels: Plan · Journal · Volume · Races · Settings (Profile is renamed Settings). Active #0D0D0D, inactive #B5B5BA.
- Update the manifest/meta theme-color to #FAFAFA.

2) PLAN (PDF page 4): four sections, all open
- RIDE (the one tinted panel, in the chosen effort's color): Time | Distance segmented control; Time mode = hours + minutes; Distance mode = distance + avg speed + time (auto); then the effort control Recovery / Steady / Hard with teal/blue/green dots. The tint and outline follow the selected effort.
- WHERE & WHEN (grey outline): location; "Use my location · or type a temperature"; Date · Start · Ends (auto).
- STOPS (grey outline): one row per stop (mile or time, with estimated ride time and clock time) and Water / My baggies / Aid table chips; "+ Add a stop (up to 4)".
- TODAY & BIKE (grey outline): No gels · Caffeine · Fewest bottles chips; then "Bike" with a segmented control per bike (e.g. Tri · 3 cages / Road · 2 cages).
- Crunch the plan: full-width black button under the sections. Every input visible; nothing behind a tap; sections 12px apart with caps headings.

3) RESULTS (PDF page 5): prep checklist, in this order
- Top numbers (tinted in the effort color): "Steady · 4:30 · refill at 3:30"; bottles · gels · temperature (dew point); g carbs/hr · g total · concentration; "Adjust this ride" (existing Adjust panel, restyled).
- Weather: a SMALL outlined card above Bottles (about the Gels section's size): condition icon, temp, condition, "→ 54° by 12:30", feels / WBGT / band, one line of details (wind + gusts, humidity, dew point, rain, UV), and "Changed your plan: …". No sky gradient.
- Bottles (was Mix): tick row per bottle (cage + full recipe) and per refill baggie; header "N of M done". Ticks are saved on the plan and sync.
- Gels (was Pack): tick row per gel type with count and timing; the caffeine gel on its own row.
- Closet (was Wear): tick row per clothing item.
- During the ride: timeline bar + key moments (ride time and clock time).
- Nutrition totals (open): carbs, kcal (= carbs × 4), sodium, fluid, caffeine, ride time; a per-hour line; black "Copy" button. Copy text (plain sentence, commas, no dots): "Planned fueling for my {H:MM} {effort} ride on {M/D}: {X} g carbs total ({Y} g per hour), {kcal} calories, bottles at {C}% concentration, {Na} mg sodium ({Na/hr} mg per hour), {oz} oz fluid ({oz/hr} oz per hour), {N} gels, {mg} mg caffeine at {time}." Leave out parts that don't apply.
- Details: collapsed (the math).
- Save bar at the bottom: "Save it to your Journal to check in after the ride." Not now / Save to Journal (see part 4).

4) JOURNAL (PDF page 6): planned → check-in flow + timeline
- Save to Journal stores a planned entry with a full snapshot of the plan (inputs, bottles and recipes, gels and times, per-hour targets, caffeine, weather summary, clothing, stops, ticks), then clears Plan (keep the last location), with a toast "Saved to Journal · We'll ask how it went after {start + duration}" and a small "Planned" card on Plan. Not now saves nothing and keeps the results on screen.
- Groups: Check in (planned entries whose end has passed; teal dot on the Journal tab while any wait; Plan shows "How did {day}'s ride go?"), Upcoming (future plans), Done.
- Timeline layout: upcoming as hollow dots at the top, then entries newest first. Entry line: "MM/DD/YY HH:MM · H:MM · Name" (date/time and duration bold; name grey, defaulting to "{Effort} ride"; time follows the phone's 12/24-hour setting). Second line: actual numbers or the matched Strava ride (same date and sport, start within 90 min). Tags colored by meaning. Dot = effort color; races black. The waiting check-in is the one tinted item (teal) with a "How did it go?" button.
- Check-in sheet (same style): header "MM/DD/YY HH:MM · H:MM", Later / Save; "What you actually took in": bottles finished (quarter steps, "of N planned"), gels ("of N · K caffeine"), extra food (from products or custom carbs/sodium), ride time (pre-filled from Strava/import). Live line: "You took in X g carbs/hr (planned Y) · Z mg sodium/hr · W oz/hr". Then Energy / Stomach / Thirst / Clothes, Notes, Name (optional). Later keeps it in Check in.
- Checked-in entries get Copy with the ACTUAL version: "I took in {g/hr} g carbs per hour on my {H:MM} {effort} ride on {M/D}: {X} g carbs total, {kcal} calories, bottles at {C}% concentration, {Na} mg sodium ({Na/hr} mg per hour), {oz} oz fluid, {N} gels, {mg} mg caffeine at {time}."
- Patterns ("What fred noticed", collapsible under the timeline) and closet learning use ACTUAL intake only; planned-only entries never feed them. Migrate existing entries to Done.

5) VOLUME (PDF page 7): layout 5
- Top: sync line with Sync now; Season | Off-season; sport chips; Hours ▾.
- Season card (tinted blue): hours so far · on pace for (blue) · goal, with the progress bar directly underneath (dashed on-pace extension, green goal tick, grey last-season tick, labels), then the permission line.
- Four tiles: Last week (vs 5-week average), This week so far (vs the SAME days of last week), This month (vs the same days last year), Avg/week over the last 5 weeks (vs the weekly need for the goal).
- Charts: Hours per year and Months as in the PDF. Folded: Month by month list; sideways link.
- Hours per year scrolls sideways when there are more seasons than fit (imported history can go back 15+ years):
  - Bars keep a fixed comfortable width (about 32px bar + 10px gap on a phone; roughly the 8 most recent seasons visible at 390px). They never squeeze to fit.
  - The chart opens scrolled to the RIGHT end, so the current season, its dashed on-pace bar and the goal line are in view; the user swipes (touch) or scrolls (trackpad, Shift+wheel) LEFT to see older seasons.
  - Only the bars scroll: the card title, "% vs year before" label and legend stay fixed, and the y-scale is shared across all seasons (tallest season of all time), so bars stay comparable while scrolling.
  - When older seasons are hidden, show a soft fade on the left edge plus a small "‹ 2011" hint (the oldest season) that scrolls the chart all the way left when tapped; hide it once the start is reached. Mirror with a fade on the right when scrolled away from the newest season.
  - Scroll snaps to whole bars; each bar is tappable to show that season's hours, workouts and % vs the prior year in a small popover. Keyboard: the chart is focusable and ←/→ move one season.
  - With 8 or fewer seasons: no scrolling, no fades, no hint.
- Off-season mode: same content as today, restyled (the off-season card is the tinted panel, teal). The "Season over?" card offers Not yet / Start on a date… (date picker, default tomorrow) / Switch to off-season; a scheduled start shows "Off-season starts {date}" with Change / Cancel and switches automatically that day.

6) RACES (PDF page 8): layout 1 + graffiti
- Order is fixed: Last race card → Your bests → buttons → lists.
- Last race card (grey outline): "Your last race · date", race name, the time circled in green marker with "PR!!" and an arrow in blue marker, a handwritten note built from the top win (e.g. "first sub-5, baby!"), the race's selected wins with dark check marks, a teal squiggle, Copy wins / See race.
- Graffiti: fonts Permanent Marker and Caveat Brush, self-hosted as woff2 in /assets/fonts with their OFL license files (no runtime Google Fonts). The circle draws itself (~1.4 s) and "PR!!" pops ONCE, the first time the Races tab opens after a new race is saved; afterwards static. prefers-reduced-motion = static. A race with no PR gets no circle: a gentle note instead ("Finished. Race #N of the season.").
- Your bests: the ONLY colored card (tint + outline = teal All time, blue Age group, green chapter): view switch with dots, distance chips, best time, 2×2 leg PRs in grey-outlined tiles, four good-things lines.
- Buttons: + Log a race (black) · Table · Compare.
- Lists (grey outlines, collapsible): All races by year (name, black "PR" badge, time; second line: date · AG · Gender · Overall), Chapters (+ New chapter), then the "Add more races with AI" card (dashed).

7) LOG A RACE (PDF pages 9–10)
- Cards tinted in their leg color: Overview, T1, T2, Finish, Nutrition and Feel grey; Swim teal; Bike blue; Run green. Progress dots on top; ← and "Next: …" at the bottom.
- Digits-only times in EVERY duration field (log cards, check-in ride time, anywhere h:mm:ss is typed): formatted from the right as typed (451 → 4:51, 3051 → 30:51, 30851 → 3:08:51); numeric keypad; pasting h:mm:ss works; minutes or seconds over 59 flagged red.
- Bike and run halves: any two of leg time, first half and second half compute the third ("auto"); a manual edit turns auto off for that field; first half longer than the leg is flagged.
- NO wins, PRs or comparisons anywhere while logging (remove "Last time here…", negative-split notes and PR hints). Only entry help remains.
- Finish: overall time with a check that the legs add up; placings in the fixed order Age group → Gender → Overall, each "place of finishers"; age group; race weight; read-only weather summary.
- Nutrition card is the only place for carbs/sodium (bike and run), race morning and notes. Remove them from the Bike card; migrate existing bike values; the spreadsheet importer's "Carbs/hr" maps here.
- After Save: "Ready, Freddy." in marker font, the graffiti time, EVERY win listed together with tick boxes, the "found with fred · find your wins" switch, "Copy N wins", Done. The ticked wins feed the Races last-race card.
- Placings order AG → Gender → Overall everywhere else too: race detail, all-races table columns, Compare rows, wins lines, CSV/Excel exports.

8) SETTINGS (PDF page 11): search + list with colored lines, no boxes
- "Search settings" (filters rows live by label and value) and "Recently changed" chips (last 3 edited; tap to jump).
- Groups with a 2px line in their color under the heading and 1px lines in the same color at low opacity between rows: Fueling (blue), Gear (green), You (teal), Account & data (black). No panels, no tint on this page.
- Rows: label left, current value right in grey, chevron; tap opens that setting's editor in a sheet (existing editors, restyled). Fueling: Carbs per hour, Sweat rate, Sweat sodium, Drink mix, Gels, Sodium top-off, Carb top-off, Caffeine, All products. Gear: each bike, Add a bike, Closet. You: Name for results, Birthday (with age group), Gender, Weight, Units, Volume goal, Counts toward volume. Account & data (always last): Account, Strava, Imported training, Backup, Privacy, then "Delete my account" in grey.

9) ALL RACES TABLE (PDF page 12)
- Restyle only the frame (page color, rounded frame, title 17/600, chips per part 0). The cell colors are FROZEN: dew-point bands (≤55 #ADFBB1, 55–60 #FFFEB0, 60–65 #F7C6AB, 65–70 #FF7860, >70 #E6B0FF) on Temp/Dew/Humidity/Wind/NTP; W/kg bands (<1.5 #FF5E42, 1.5–2 #FFFD70, 2–2.5 #F2AA84, 2.5–3 #A3C4A7, ≥3 #C3C9D0); negative split #BECC41; best-in-view blue dot; the group header bands. Add a test that fails if any of these change.

10) EVERYTHING ELSE
Restyle every remaining screen with the same system and the one-tint rule: sign-in, empty states (Volume, Races), The science, Privacy, Compare, the Since chapter editor, closet editor, product library, bike editor, import sheets, AI prompt cards, the CdA section, the Strava callback page, toasts and the Adjust panel. Nothing keeps the old solid-color blocks.

11) QUALITY
- Contrast: WCAG AA on every screen (extend the automated contrast test to all screens in this build).
- Larger text: the layout matrix (320/375/390/430 × 100/150/200%) passes on every screen, including new ones. The scrolling year chart is exempt from the no-horizontal-overflow check only inside its own scroll container.
- Motion: only the graffiti draw/pop (once), toasts and caret rotation; prefers-reduced-motion disables all of it. Light mode only.
- Tests for: Plan's four sections with every input visible and the Ride tint following the effort, Plan → Journal (save, clear, toast time, Check in/Upcoming grouping, check-in math, Copy texts), digits-only entry, auto halves, no wins during logging, placings order in every listed place, nutrition migration, off-season scheduled start, Volume tiles' same-day comparisons, the Hours-per-year chart with 16 seeded seasons (opens at the newest season, scrolls left to 2011, shared y-scale, "‹ 2011" hint appears and disappears correctly, no scrolling with 8 or fewer seasons), Races order and the one colored card, graffiti plays once and respects reduced motion, Settings search and recently changed, frozen table colors.
- All existing tests still pass.

## 2 · DONE 2026-09-29 · Import training history: pick the right sheet in Excel files
Done: .xlsx imports pick the sheet whose header matches a known format (or the biggest usable one), ask "Which sheet?" when unsure, and pre-fill columns by header name; see QUEUE_LOG.md.
When an .xlsx is chosen, don't assume the first sheet. Pick the sheet whose header row matches a known format (TrainingPeaks, Strava, Garmin) or, failing that, the sheet with the most rows; if several look plausible, show a "Which sheet?" picker before the column-matching step. Pre-fill the column dropdowns by header name (Date/WorkoutDay, Hours/TimeTotalInHours, Meters/DistanceInMeters, Sport/WorkoutType, Title). Test with a workbook whose first sheet is a "Read me" of notes and whose data is on a sheet named "Workouts".

## 3 · DONE 2026-09-30 · Bug: imported training + Strava double-count the same workouts
Done: Volume now pairs each imported workout with at most one Strava activity (same local day, same sport, moving OR elapsed time within max(10%, 5 min) or distance within 10%) and counts Strava once; Settings shows the match count and a Sources view shows merges. The before/after on Ashley's real data must be read on her device; see QUEUE_LOG.md.
Ashley imported her TrainingPeaks history (CSV), then Strava synced; Volume now counts many workouts twice (once from the import, once from Strava). The rule "same date and sport, durations within 10% → count once (prefer Strava)" is either not applied or not matching. Fix it so each real workout is counted exactly once, whichever order sources arrive in.
1) Diagnose first and log what was actually wrong. Check:
- Dates: compare Strava's start_date_local (the athlete's local day), not start_date (UTC), with TrainingPeaks' WorkoutDay.
- Sports: map both sides into the same groups before comparing (Strava Ride/VirtualRide/GravelRide/MountainBikeRide and TrainingPeaks Bike/MTB → Bike; Run/TrailRun/VirtualRun and Run → Run; Swim → Swim; WeightTraining/Workout and Strength → Strength).
- Durations: TrainingPeaks TimeTotalInHours is usually elapsed time; Strava moving_time is shorter. Compare against BOTH moving_time and elapsed_time.
- Whether de-duplication runs only at import time (so later Strava syncs are never checked) instead of every time Volume is computed.
2) Matching rule, applied whenever Volume numbers are computed (so order doesn't matter):
- Same local date (±1 day only when one side has no time of day), same sport group, and EITHER duration within max(10%, 5 min) of Strava's moving OR elapsed time, OR (when both have distance) distance within 10%.
- Imported swims whose title contains "time estimated" match on date + sport + distance within 10% alone, ignoring duration.
- Pair one-to-one: each Strava activity absorbs at most one imported workout (closest match first), so a genuine double day (AM and PM run) or a brick stays two workouts.
- When matched, count the Strava activity and skip the imported one in the math (Strava has the real recorded time). Never delete imported rows.
3) Show it:
- Settings › Imported training: "6,034 imported · N matched to Strava and counted once."
- A small "Sources" view reachable from any Volume week or month: its workouts with source (Strava / imported) and which were merged.
4) Tests (seeded, no real Strava calls):
- TrainingPeaks Bike 2.0 h, 55 km on 2026-09-26 + Strava Ride same local day (moving 1:58, elapsed 2:05) → counted once, Strava kept.
- Strava start_date is the next day in UTC but the same local day → still matched.
- Imported swim with an estimated time + Strava swim of similar distance the same day → counted once, Strava's time used.
- Two real runs on one day with one Strava run → one pair merged, the other kept.
- Import after Strava, and Strava after import → identical totals.
- Recompute on the real data and log before/after hours per year in QUEUE_LOG.md.

## 4 · DONE 2026-09-30 · Polish round 2 (from iPhone testing)
Done: Plan boxes tinted with Advanced drop-downs, Settings groups fold with striped rows, Journal cards centred, Volume reordered (season card first, View at the bottom, avg-month tile), Races Custom anchors + striped lists; see QUEUE_LOG.md.
Apply on top of the v3 build. For parts marked CHECK FIRST, verify on the current build; if already fixed, note "already fixed" in QUEUE_LOG.md and skip it. The bottom tab bar is confirmed fixed: don't change it.
Screenshot of the current build (Volume): docs/queue-log/item4/volume-current-build.png.

1) PLAN: fewest buttons, advanced in drop-downs, every box lightly colored
- Principle for the whole Plan tab: show only what every ride needs; anything advanced goes in a collapsed "Advanced" drop-down (caret, closed by default, open/closed remembered per device).
- Every Plan box gets a light 10% tint with a matching 1.5px outline (this overrides the one-tint rule for Plan only): Ride = the selected effort's color (teal / blue / green); When & where = teal; Stops = blue; Advanced = green; the plan summary at the bottom = grey.
- RIDE (unchanged): Time | Distance, the time or distance + speed inputs, and effort (Recovery / Steady / Hard).
- WHEN & WHERE (rename from "Where & when"): only three inputs visible: Location, Date, Start time. Put a small location-pin icon inside the Location field for "use my location" (no separate link). Move "type a temperature instead" and the "Ends" time into this box's own "Advanced" drop-down.
- STOPS: one compact row when there are none ("No stops · + Add a stop"); stop rows appear only after adding one.
- ADVANCED (was "Today & bike"): a collapsed drop-down with No gels / Caffeine / Fewest bottles and the bike choice. Default bike = the last one used.
- The plan summary at the bottom must stay visible and must NOT be inside the Advanced drop-down; Crunch the plan stays below it.
- Remove the rule/tip about practicing the first gel at 20 minutes wherever it appears (Plan, Results, and anywhere else in the app). Search for it by text; if you can't find it, say so in the log.

2) SETTINGS: all collapsed at first, striped rows
- The four groups (Fueling, Gear, You, Account & data) are collapsible, collapsed the first time the tab opens, each showing its group name, colored line and a one-line summary. Open/closed is remembered after that.
- Rows inside a group alternate white / slightly darker (#F6F6F8) like spreadsheet rows, keeping the thin colored separator lines. Text stays AA-contrast on both.
- Remove the "Recently changed" chips entirely. Keep the search box; a search auto-opens the groups that have matches.

3) JOURNAL: text in the box
- The text inside the Journal's card (the check-in / "How did it go?" card and the empty-state card) is not centered and is a bit too big. Center it inside its box as in the PDF (horizontally for single-line headings and buttons; vertically within the row) and make it one step smaller: title 17px/600, body 14px/400. Screenshot before/after in the log.

4) VOLUME
- "This month" tile: compare against this season's average month, not the same month last year. Average month = season hours so far ÷ elapsed months (the current month counts as days elapsed ÷ days in month). Compare this month so far against that average scaled to the days elapsed. Label: "vs avg month this year".
- "Hours per year" card: give it a light tint and matching outline (teal 10%) so it stands out from the white cards. The season card stays blue.
- CHECK FIRST · Upright and sideways views keep their own unit: switching the sideways view to Sessions/Pace/Miles must not change the upright view, and vice versa. Upright has its own Hours / Miles / Sessions menu that every upright card follows. Both remembered per device.
- VOLUME PAGE ORDER (confirmed still wrong in the current build; replaces the "CHECK FIRST · Nothing above the first card" bullet):
  - Nothing between the "Volume" title and the season card: the season card is the first thing on the page.
  - New order, top to bottom: season card → the four tiles → Hours per year → months chart → month by month → then a "View" section at the very bottom holding everything that used to sit on top:
    - sport chips (All · Bike · Run · Swim · Strength) and the unit menu (Hours ▾ / Miles / Sessions),
    - the Season | Off-season switch,
    - "Off-season starts Nov 6 · Change · Cancel",
    - "Synced from Strava · 29 min ago · Sync now · ⋯".
  - So filters are never hidden: when any filter isn't the default (a sport other than All, or a unit other than Hours), show a small grey line inside the season card's top-right, e.g. "Bike · Miles ›", that scrolls to the View section when tapped. With the defaults, show nothing.
  - Pull-to-refresh on Volume still syncs Strava; a failed sync shows a toast at the bottom.
  - App-wide: the same rule applies to every tab. The first thing under the page title is the page's main card; controls, sync lines and notices go lower on the page, never above it.
- CHECK FIRST · Year chart: start at the first season that has workouts (no "2019 · 0 · −100%" when data starts in 2020). A real zero season between active ones shows 0 with no %; the first shown season has no %.
- CHECK FIRST · Empty state AI card: replace the three numbered steps with one line: "Not on Strava? Paste this prompt into any AI app and it'll guide you." Keep Copy prompt, the Import training history link and the privacy line.

5) RACES
- "Your bests" view switch becomes: All time · Age group · Custom. Custom (green, as chapters are today) shows bests since a personal anchor the athlete picks: a new baby, a bike crash, a diagnosis, a move, a new coach, anything. The Custom segment has a picker listing their anchors plus "+ Add an anchor" (name, start date, optional end date, icon: baby, bandage, heart, briefcase, bike, house, star). Existing chapters migrate into anchors unchanged (names, dates, public names). Wins lines use the anchor name ("Fastest 70.3 since the crash").
- All races list: alternate rows white / slightly darker (#F6F6F8), like spreadsheet rows. Same for the Chapters/anchors list.

Tests: Plan shows only Ride, When & where (3 inputs), Stops row, Advanced (closed) and the visible summary; every Plan box tinted; the 20-minute gel rule text is gone; Settings opens all collapsed, remembers state, rows striped, no Recently changed; Journal card text centered and resized; Volume "This month" math vs average month (seeded); Hours per year tinted; Custom anchors (add, pick, edit, migrate existing chapters, wins wording); striped race rows; plus the CHECK FIRST items when they apply. All existing tests still pass.

## 5 · DONE 2026-09-30 · Header logo, "chapter" wording, carb-targets link
Done: the centred fred-tile header is back on every tab, all copy says "chapter", "Why these carb targets?" removed (footer science links unchanged); see QUEUE_LOG.md.
1) Bring the logo back: restore the previous header on every tab (centered row with the blue 26×26 "fred" tile, a 1px × 18px divider and the page title at 18/800; account circle on the right). Remove the large left-aligned page titles. Keep everything below the header as it is.
2) Use the word "chapter", never "anchor", everywhere in the app (Races "Custom" bests, the picker, "+ Add a chapter", editor, wins lines, Settings, tests). Search the code and copy for "anchor" and replace user-facing text.
3) Remove the "Why these carb targets?" link/section everywhere it appears. Keep "The science →" in the footer at the very bottom of the app and its page, unchanged.
Tests: logo header on every tab; no user-facing "anchor"; no "Why these carb targets?"; The science link still in the footer. All existing tests still pass.

## 6 · DONE 2026-09-30 · Results › Bottles: recipe-card rows
Done: bottles named by size with ingredient lines (dotted leader, amount right, Water last in blue), full recipe on every bottle, "Baggie for the refill" cards, no "cage" in Results; ticks kept; see QUEUE_LOG.md.
Approved mockup: docs/queue-log/item6/mockup-bottles.png.
- Name each bottle by its size: "34 oz bottle", "28 oz bottle" (use the user's units: "1 L bottle" in metric). Remove "cage 1/2/3" everywhere in Results.
- Under the name, one line per ingredient: ingredient name LEFT-aligned, amount RIGHT-aligned (tabular numbers, 600 weight), with a dotted leader line filling the space between them (CSS: a flex filler with border-bottom: 2px dotted #C7C7CC). Order: drink mix, carb top-off, sodium top-off (salt shows grams and teaspoons, e.g. "1.0 g · ⅙ tsp"), then Water last, with its name and amount in dark blue #127EA6.
- Show the full recipe on every bottle, even when identical to the one above (no "same recipe").
- Refill baggies: title "Baggie for the refill" with grey "· at 4:00 · 24 oz bottle" after it; its powder lines; last line "Water at the refill ···· 24 oz".
- Keep the tick box on each bottle/baggie and "N of M done" in the header.
- Long ingredient names wrap on the left; the amount stays on the right, bottom-aligned with the name's last line. Must pass the larger-text matrix (at 200% the leader line may shrink to nothing, never overlap).
- Tests: two identical bottles both show full recipes; no "cage" text in Results; metric shows liters and ml; the leader line never overlaps text at 320px and 200% text. All existing tests still pass.

## 7 · DONE 2026-09-30 · Results › Bottles: recipe-card rows (revised; sent as "item 6" on 2026-09-30 after item 6 was done)
Done: 1 L bottles read "1 L bottle (34 oz)" for imperial users; the rest was already done by item 6; share-image role names fixed; see QUEUE_LOG.md.
Approved mockup: docs/queue-log/item6/mockup-bottles.png. Only what differs from item 6 needs doing; the rest is checked and logged as "already done".
- Name each bottle by its size: "34 oz bottle", "28 oz bottle" (metric users: "1 L bottle", "750 ml bottle"). A 1 L bottle for an imperial user reads "1 L bottle" with "(34 oz)" in grey. Remove "cage 1/2/3" everywhere in Results.
- Under the name, one line per ingredient: ingredient name LEFT-aligned, amount RIGHT-aligned (tabular numbers, 600 weight), with a dotted leader line filling the space between them (CSS: a flex filler with border-bottom: 2px dotted #C7C7CC). Order: drink mix, carb top-off, sodium top-off (salt shows grams and teaspoons, e.g. "1.0 g · ⅙ tsp"), then Water last, with its name and amount in dark blue #127EA6.
- Show the full recipe on every bottle, even when identical to the one above (no "same recipe").
- Refill baggies: title "Baggie for the refill" with grey "· at 4:00 · 24 oz bottle" after it; its powder lines; last line "Water at the refill ···· 24 oz".
- Keep the tick box on each bottle/baggie and "N of M done" in the header.
- Long ingredient names wrap on the left; the amount stays on the right, bottom-aligned with the name's last line. Must pass the larger-text matrix (at 200% the leader line may shrink to nothing, never overlap).
- Tests: two identical bottles both show full recipes; no "cage" text in Results; metric shows liters and ml; the leader line never overlaps text at 320px and 200% text.

## 8 · DONE 2026-09-30 · Plan with the bottles people own (fewest bottles)
Done: Settings › My bottles (+ big-bottle cages per bike), the engine plans with owned bottles (no extra stops, fewest, none under a third, big ones at the start), the one-time question, the carry/drink/skip leftover choice, the top card line, Adjust forces one size; see QUEUE_LOG.md.
(Sent as "item 7" on 2026-09-30.)
1) How fred learns bottle sizes
- Until the athlete tells us, assume every bottle is the standard size for their cages (today's behavior).
- Settings › Gear › My bottles: size chips (20, 21, 24, 26, 28 oz, 750 ml, 1 L, custom) with a count for each. Per bike: how many cages fit a big bottle (1 L+); default = all.
- Just-in-time question in Results the first time a plan leaves a bottle under ~33% full and no bigger bottles are saved: "Your 5th bottle only has 8 oz. Do you have any bigger bottles?" [I have 1 L bottles] [Other size…] [No]. "I have 1 L bottles" asks how many (1 / 2 / 3+), saves to My bottles and re-plans immediately; "Other size…" opens the size chips; "No" is remembered (never asked again; changeable in Settings) and shows the choice in part 3.
2) Engine
- After computing total fluid per leg (between stops), choose bottles from what the athlete owns to cover it, in priority order: (a) never add a stop, (b) fewest bottles, (c) no bottle under ~33% full, (d) biggest bottles in big-bottle cages on the first leg (start of the ride); normal bottles for refills.
- Each bottle's recipe scales with its volume, so every bottle has the same concentration; hourly carbs and sodium stay exactly as planned.
3) Small leftover that bigger owned bottles can't absorb: show a choice, not automatic: Carry a small bottle (X oz) · Drink X oz before the start (or at the stop) · Skip it (X oz under plan, Y%). Default = carry. Same "you can keep it" pattern as the concentration override.
4) Results: one line in the top card when bottle choice saved a bottle: "Using your two 1 L bottles: 4 bottles instead of 5." Adjust this ride can force a single size for that ride.
5) Tests: 5 h × 24 oz/hr with 2 × 1 L + 28 oz bottles owned → 4 bottles (1 L, 1 L, 28, 28), 123.6 oz ≥ 120 oz, equal concentrations; nothing saved yet → the just-in-time question appears once, answering "1 L × 2" re-plans to 4 bottles, answering "No" never asks again and shows the leftover choice; big bottles never placed in cages marked as not fitting; stops are never added to use smaller bottles; metric units. All existing tests still pass.

## 9 · DONE 2026-10-01 · Journal check-in: sleep and meals before the ride
Done: optional Before-the-ride section (sleep, last meal with quick picks, coffee, dinner), timeline summary, Copy sentence + caffeine total, three What-fred-noticed observations (4+ rides); see QUEUE_LOG.md.
(Sent as "item 8" on 2026-09-30, after item 8 was done.)
Add a "Before the ride" section to the Journal check-in sheet, between "What you actually took in" and "How it went". Everything in it is optional; skipping it never blocks Save. Same look as the rest of the sheet.

1) Sleep (last night)
- Hours slept: stepper in 0.5 h steps (default blank; shows e.g. "7.5 h").
- Quality: chips Poor · OK · Great.

2) Meals before the ride
- Last meal before the ride:
  - When: chips "Under 1 h" · "1–2 h" · "2–3 h" · "3 h+" before the start (or tap to enter a clock time).
  - What: a short text field with quick-pick chips from the athlete's own history (the 6 most-used entries, e.g. "Oatmeal", "Bagel + PB", "Toast + banana"); tapping a chip fills the field.
  - Size: chips Light · Normal · Big.
  - Carbs (optional): number in grams.
- Coffee / caffeine before: switch; when on, amount chips (1 cup · 2 cups · other mg). Counts toward the ride's caffeine total in Copy and patterns.
- Dinner the night before: short text + size chips (Light · Normal · Big).

3) Where it shows
- The Journal timeline entry's second line gains a short summary when filled, e.g. "7.5 h sleep · ate 2 h before".
- The actual-intake Copy text adds a sentence when filled: "Slept 7.5 h (OK). Breakfast 2 h before: oatmeal, normal size (~60 g carbs). 1 coffee."
- "What fred noticed" patterns can use these fields, e.g. "Your stomach was upset 3 of 4 times when you ate less than 1 hour before" or "Energy was 'Strong' 80% of the time after 7+ hours of sleep". Only show a pattern after at least 4 rides with the field filled, and phrase it as an observation, never advice.

4) Data
- New optional fields on journal entries (sleep hours, sleep quality, last meal timing/what/size/carbs, coffee + amount, dinner text/size). Existing entries migrate with the fields empty. Synced like the rest of the entry; included in Download a backup.

5) Tests: check-in saves with the section empty; hours stepper and chips save and reload; quick-pick chips come from the athlete's past entries; timeline summary and Copy sentence appear only when filled; caffeine before the ride adds to the Copy caffeine total; a seeded set of 5 rides produces the "ate under 1 h before" pattern, and 3 rides don't; larger-text matrix passes on the sheet. All existing tests still pass.

## 10 · DONE 2026-10-01 · Races: look back across all age groups and compare
Done: band per race (Dec 31 rule, imported fallback), Your bests age-group picker (remembered per device), band wins lines, Compare age groups view (per-band columns, best per row, percentile summary, tap to open a race), AG chips + column in the All races table; see QUEUE_LOG.md.
(Sent as "item 9" on 2026-10-01, after item 9 was queued.)
1) Age groups per race
- Compute each race's age group from the athlete's birthday with the triathlon rule: age on December 31 of the race year, in 5-year bands (25–29, 30–34, …). If no birthday is saved, use the race's imported "Age Group" value; if neither exists, the race is "Unknown age group" (included in All time only).
- Recompute when the birthday changes.

2) Your bests › Age group: pick any age group
- The Age group segment shows the current band with a picker ("35–39 ▾") listing every band the athlete has raced in, newest first, each with its race count ("30–34 · 6 races"). Choosing one shows the bests card for that band: best time per distance, leg PRs, best placing, good-things lines. The selected band is remembered per device; it resets to the current band when a new race is saved.
- Wins lines can reference bands: "Fastest 70.3 in any age group", "Best swim since 30–34".

3) Compare age groups (new view)
- Entry: a "Compare age groups" link under the bests card, and in the Races overflow menu.
- A table with one column per age group the athlete has raced in (oldest → newest; scrolls sideways on phones, current band pinned on the right; laptops show all). Distance chips on top (default: most-raced distance).
- Rows: Races (count) · Best time · Best swim · Best T1 · Best bike · Best T2 · Best run · Best AG place (place / finishers) · Best AG percentile · Average AG percentile · Best overall percentile. Times compare only within the chosen distance; empty cells show "—".
- The best value in each row gets the bests card's color highlight and bold; percentile rows note "higher is better". Below the table, one plain-language line built from the data, e.g. "Your average AG percentile is higher now (82nd) than in 30–34 (71st)." Observation only, no advice.
- Tap any cell to open the race it came from.

4) All races table: add an "Age group" filter chip row (All · each band) and an "AG" column showing each race's band.

5) Data and privacy: nothing new is stored except the remembered band choice; bands are computed. Works with imported races and Strava-matched ones.

6) Tests: seeded birthday 1987-06-02 with races in 2011–2026 → correct bands (age on Dec 31 rule, e.g. a June 2022 race counts as 35–39); picker lists only bands with races; bests per band correct; Compare table values and best-per-row highlight correct for 70.3 and Olympic; percentile summary line; imported "Age Group" used when no birthday; birthday change recomputes; All races table AG filter; larger-text matrix and sideways scrolling pass. All existing tests still pass.

## 11 · DONE 2026-10-01 · All races table: Age group dropdown
Done: "Age group ▾" dropdown next to the distance chips (bands newest first with counts, × to clear), combines with chips / sort / Pick races, title "35–39 · 70.3 · 4 races", CSV/Excel follow, remembered per device (phone and laptop apart); see QUEUE_LOG.md.
(Sent as "replace item 9 part 4" — item 9 here is item 10, already DOING, so added as the next item. It replaces item 10's Age group chip row in the table with this dropdown.)

- Add an "Age group ▾" dropdown to the table's top bar, next to the distance chips. Options: "All age groups" (default), then every band the athlete has raced in, newest first, each with its count ("35–39 · 7 races"). Bands use the same rule as the rest of the app (age on Dec 31 of the race year from the birthday; imported "Age Group" when there's no birthday).
- Picking a band shows only that band's races. It combines with the distance chips (e.g. 35–39 + 70.3), sorting and Pick races. The title updates: "35–39 · 70.3 · 4 races". Best-in-view highlights, the legend and the CSV/Excel downloads follow the filter.
- When a band is picked, the dropdown button shows it ("35–39 ▾") with a small × to clear back to All. The choice is remembered per device, separately for phone sideways view and laptop.
- Add an "AG" column (just after the race name) showing each race's band, so the filter is easy to check.
- Tests: picking 30–34 shows only races in that band; combines with a distance chip; counts and title correct; × clears; Excel download contains only the filtered rows; remembered after closing and reopening the table.

## 12 · DONE 2026-10-01 · Bug: wins rankings skip races (wrong "#3 all-time")
Done: cause was the overall needing full splits; every comparison now counts all same-distance races with the value (flagged ones out), lines read "#N of M …", #2–#3 need 5+, wins are tappable to see the comparison, saved wins re-ranked once keeping ticks; see QUEUE_LOG.md.
(Sent as item 11; 11 is already the table Age group dropdown, so this is 12. Note: rule 3 hides ranks below #3, so Michigan '26's "#5 of 13 all-time 70.3s" is tested as the computed rank, shown when the comparison is opened, not as a win line.)

Real case: Ashley's IM 70.3 Michigan '26 (5:22:48) is shown as "#3 all-time 70.3". Correct is #5 of 13: Muncie '19 5:10:29, Michigan '25 5:15:50, Rev3 Cedar Point '16 5:16:27, Michigan Titanium '17 5:21:55 were faster. The two skipped races are non-IRONMAN and have only an overall time (no splits).
1) Diagnose and log the cause (brand filter? requiring split data? course matching?).
2) Ranking rules for every rank-based win (overall, legs, transitions, all-time / age group / chapter):
- Compare against ALL races of the same distance type in that scope that have the value being ranked, regardless of brand, course or missing other splits.
- Exclude only races flagged for that leg or overall (no swim, short, long, cancelled, current/altered) from the comparison, and never rank a flagged race itself.
- Each rank line names its comparison: "#5 of 13 all-time 70.3s", "#3 of 6 bikes in 45–49".
3) Only show a rank line when it's meaningful: #1 always; #2–#3 only when there are at least 5 races in that comparison. Drop the rest (e.g. "#3 of 4 transitions" disappears).
4) Make wins checkable: tapping any win line shows the races it was compared against, sorted, with this race highlighted.
5) Recompute wins for all saved races after the fix; keep the athlete's ticked/unticked choices for lines that still exist.
6) Tests with this exact data: Michigan '26 → "#5 of 13 all-time 70.3s"; Rev3 Cedar Point '16 and Michigan Titanium '17 are included; no-swim and short races excluded; transitions line hidden (#3 of 4); bike line "#3 of 5 bikes in 45–49" shown; tapping a line lists the comparison races. All existing tests still pass.

## 13 · DONE 2026-10-01 · House style: grouped lists with colored section titles (option C)
Done: every list page is grouped on #F2F2F7 with the spec's section colours (Plan, Results, Journal check-in, Volume, Races, Log a race, Settings + the new Settings › Account page and the detail pages); heroes unchanged (tints made solid at their old look); nothing removed (inventory test, moves listed); AA title inks used for blue/teal; Athlete type and the TrainingPeaks row left for you / item 14; see QUEUE_LOG.md.
(Sent 2026-10-01 with fred-design-spec_2026-10-01_v1.pdf, the approved look for every page; it is the source of truth for LOOK. Copy in docs/design/.)

Rule: everything people fill in or scroll through is an iPhone-style grouped list; the heroes stay cards. Nothing is removed from any page: every field, line and button that exists today stays (see the PDF).

LOOK (PDF page 2)
- Page background #F2F2F7.
- Section title: small caps, 13px/700, letter-spacing .03em, 20px above and 7px below, sitting on the grey, in the section's DARK color: blue #127EA6, green #5F6A12, teal #1F8F8E, black #0D0D0D.
- White group: background #FFFFFF; TOP edge is a 2px line in the section's color (#179BCC / #BECC41 / #2ABCBB / #0D0D0D); bottom edge 1px #E3E3E8. Groups without a title (Details, Delete, Notes) use a plain 1px #E3E3E8 top line.
- Rows ≥ 46px; 1px #E3E3E8 lines between rows, inset 16px from the left; label left (16px), value right in #6E6E73, chevron when the row opens something; steppers and switches on the right; switches are black (not iPhone green).
- Optional footnote under a group: 12.5px #6E6E73.
- No outlines, tints or striped rows inside grouped screens. Text stays WCAG AA on grey and white.

HEROES THAT STAY CARDS (unchanged): Volume season card, the six boxes, Hours per year (teal tint) and the months chart; Results top-numbers card with "Adjust this ride"; Races last-race graffiti card and Your bests card and the three buttons; Plan's Ride card (tinted in the effort color); the Journal timeline page.

SECTION COLORS
- Plan (PDF p3): WHEN & WHERE teal (Location with a pin icon for "use my location", Date, Start, Type a temperature, Ends) · STOPS blue ("No stops · + Add a stop") · ADVANCED green, collapsed by default (No gels, Caffeine, Fewest bottles as switches, Bike). The plan summary is a footnote that stays visible (never inside Advanced). Crunch the plan below. This replaces "every Plan box tinted".
- Results (PDF p4): WEATHER teal (title "WEATHER · {place} · {start} – {end}"; rows: icon + temp + condition + later temp, feels/WBGT/band; wind + gusts, humidity, dew, rain, UV; footnote "Changed your plan: …") · BOTTLES · N OF M DONE blue (one tick row per bottle and per refill baggie, with the recipe-card lines) · GELS blue · CLOSET green · DURING THE RIDE black (timeline bar row + one row per key moment) · NUTRITION TOTALS blue (totals grid, per-hour row, "Copy for my coach or food app" row with Copy, footnote showing the copied sentence) · Details (untitled, collapsed) · then the Save bar (Not now / Save to Journal).
- Journal check-in (PDF p5): WHAT YOU ACTUALLY TOOK IN blue (footnote = live result line) · SLEEP LAST NIGHT teal · MEALS BEFORE green (Last meal and Dinner rows open small sheets; Coffee before is a switch) · HOW IT WENT black (Energy, Stomach, Thirst, Clothes chip rows) · untitled group: Notes, Name (optional). This replaces the "colored lines + striped rows" check-in look.
- Volume (PDF p6): MONTH BY MONTH blue (month, hours, two delta pills; footnote about the partial month) · VIEW black at the very bottom (Sports, Unit, Mode, Off-season starts, Strava last sync · Sync now).
- Races (PDF p7): "ALL RACES · N" then one group per year (black title + line); each race row = name + PR badge, second line date · AG · Gender · Overall, time, chevron · CHAPTERS green (+ New chapter) · untitled group "Add more races with AI · Copy prompt". This replaces the striped race rows.
- Log a race (PDF p8): each card is one grouped section titled "{LEG} · N OF 10" in its leg color (Swim teal, Bike blue, Run green, Nutrition blue; Overview, T1, T2, Finish, Feel black), progress dots above, fields as rows (auto fields read "1:16:50 · auto"), chip rows for Distance/Brand, ← and "Next: …" below. Finish: overall time row with the check line, then Age group → Gender → Overall as "22 of 180" rows.
- Settings (PDF p9): search box; FUELING blue · GEAR green (each bike, My bottles, Add a bike, Closet) · ACCOUNT & DATA teal (Account, Strava, TrainingPeaks plan, Imported training, Backup, Privacy) · Delete my account in its own group (red text) with the footnote "This deletes your account and all associated data." Groups are shown open (this replaces "collapsed at first" and the striped rows from the earlier polish round; search stays).
- Settings › Account page (same look): Name · Email (from Google, read-only) · Birthday (with age group) · Gender · Athlete type · Name for race results; SETTINGS: Units, Week starts on; CONNECTIONS: Strava, TrainingPeaks plan, Imported training; YOUR DATA: Download a backup, Restore a backup, Import race spreadsheet. The old "You" settings move here. Every other page opened from a Settings row (Fueling pages, Products, Top-offs, Caffeine, each bike, My bottles, Closet, Privacy, The science) uses the same grouped look.

TESTS: each page above renders as grouped with the listed section colors (title color + 2px top line); heroes unchanged; no field, line or button missing compared with the current build (list any you had to move); contrast AA; larger-text matrix passes; every control still works.

## 14 · DONE 2026-10-01 · Volume: six boxes + planned weeks from the TrainingPeaks calendar (PDF page 10; feed verified with the attached TrainingPeaks.ics)
Done: six boxes under the season card (Last week vs 6-wk avg, This/Next week planned, Last month, Avg/week 6 wks, This week vs normal); the TrainingPeaks link is kept on the Worker like a secret (masked, owner-only, Remove deletes link + cached plan), the .ics is parsed on the device; Plan shows tomorrow's planned ride; the Worker (stamped 5fca7a3) needs a redeploy in Cloudflare.
1) Layout under the season card: two rows of three boxes (cards). Row 1: Last week (actual from Strava/imports, "vs 6-wk avg" pill) · This week planned (planned hours; progress bar for done so far; "N h without optional") · Next week planned (a range when any workout is a range, e.g. "10–13 h", with the reason in small text). Row 2: Last month (actual, "vs previous month" pill) · Avg / week, last 6 weeks (actual) · This week vs your normal (this week's planned ÷ 6-week average as +/−%, green outline, reference only).
2) Before a plan is connected, the two planned boxes become one dashed-blue "Connect your plan" box that opens the connect sheet.
3) Connect sheet (also at Settings › Account & data › TrainingPeaks plan): four numbered steps (open TrainingPeaks on a computer · Settings › Account › Calendar · copy the link · paste it below), one paste field accepting webcal:// or https://, and the privacy note "Keep this link private: anyone with it can see your training calendar. fred stores it only in your account; remove it anytime." Store the link like a secret (owner-only, masked after saving; Remove deletes it and the cached plan).
4) Fetching: the Worker fetches the .ics server-side at most every 2 hours and on Refresh (no browser CORS).
5) Parsing (ical.net feed; see the attached file): unfold CRLF + space continuation lines; unescape \n \, \;. Per VEVENT: DTSTART (date-only or date-time) → day; SUMMARY "Type: Title"; DESCRIPTION lines "Workout type: …", "Planned Time: H:MM", "Actual Time: H:MM", "Distance Planned: …", "Actual Distance: …". Skip Workout type Custom / Day Off / notes. A title starting "OPTIONAL:" marks the workout optional. When Planned Time is missing, read durations from the title ("5 hr", "60'", "45'", "5:30", "3:10"); "A OR B" gives a min–max range; if nothing can be read, count it as "1 workout without a planned time".
6) Done-so-far uses fred's own actual hours (Strava/imports, Mon–Sun), falling back to the feed's Actual Time only for days without Strava/import data. Last week stays actual-only (the feed carries just 5 days of history). Same sport counting as the rest of Volume.
7) Small grey note under the boxes: "Plan from TrainingPeaks · updated 2 h ago · changes can take up to a day to appear."
8) Extra: on Plan, "Tomorrow's planned ride: {title} · {duration}" → one tap fills the duration.
9) Tests with the attached TrainingPeaks.ics (today = 2026-10-01): this week = 12.15 h planned incl. 1.5 h optional (bike 8.0, swim 2.25, run 1.92); next week = 7.17 h + "5:30 OR 3:10" → 10.33–12.67 h; Custom check-ins skipped; folded/escaped lines parse; "This week vs your normal" math; link removal deletes the cache; the not-connected box appears with no link. All existing tests still pass.

---

# News tab (sent 2026-10-01 with fred-news-tab-spec_2026-10-01_v1.pdf: the source of truth for LOOK; page numbers refer to it; copy in docs/design/). All athletes, results and headlines in the mockups are sample data; outlet names are real examples.

Global rules for items 15–20:
- House style: grouped lists with colored section titles + 2px top lines (option C), series tags, initials avatars, contrast AA, larger-text matrix passes.
- Facts and links only: never store or show article text, transcripts, photos or copied results tables. Headlines are the source's own titles, linked. Anything fred writes is 1–2 sentences, in its own words, credited and linked.
- Strava: link to a pro's profile only; never pull or show other athletes' activities.
- Anything only Mark can do (keys, accounts): mark that step BLOCKED with exact instructions, build everything else, and make the app degrade gracefully until it's done.

## 15 · DONE 2026-10-01 · Navigation: News tab; Settings in the account circle (PDF p2)
Done: bar Plan · Journal · Volume · Races · News; the account circle opens Settings on every page (marked current there), /settings and ?view= deep links, a red attention dot when Strava needs reconnecting; News has Racing · Commentary · Other, last tab remembered per device; Races unchanged.
1) Bottom bar: Plan · Journal · Volume · Races · News (newspaper icon). Remove the Settings tab.
2) The account circle at the top-right of every page opens Settings (same page as today). Keep /settings as a deep link. Show a small dot on the circle when Settings needs attention (e.g. Strava needs reconnecting).
3) Races is unchanged (the athlete's own races and wins). Do not build any "My races | Pro racing" switch.
4) News opens on its last-used tab: Racing · Commentary · Other (segmented control at the top, remembered per device).
5) Tests: five tabs; circle → Settings on every page; /settings works; the attention dot; existing Settings tests updated to the new entry point.

## 16 · DONE 2026-10-01 · News data pipeline: sources → scheduled jobs → news.json (PDF p10–12)
Done: sources.json (13 sources, feeds + discovery), schema, empty news.json, calendar.json, fixture; four scheduled jobs (US Eastern, DST-proof) build → validate → commit only when valid and changed, issue on failure; polite fetching, matching, confidence rule, World Triathlon API, In short/story/extraction with checks; 20 tests. BLOCKED for Mark: WT_API_KEY and ANTHROPIC_API_KEY secrets (News shows headlines and links only until then).
1) Files in the repo: data/sources.json (every source, with enabled flag; PDF p11), data/news.schema.json (JSON Schema), data/news.json (the published file; format on PDF p11: meta, races, results, pros, story, items, standings), tests/fixtures/news.fixture.json (the sample data from the mockups, for UI tests).
2) Jobs = GitHub Actions scheduled workflows (cron in UTC; times below are US Eastern):
- news-daily: 6:00 and 18:00. Read every enabled RSS and podcast feed; add new items (section "commentary" when about pro racing, else "other" with category + sports); match items to races and pros by names in titles/descriptions; write "in_short" for new articles; extract a podcast timestamp only when the episode notes state one.
- news-weekend: Thursday 6:00. Upcoming pro races for the next 10 days (official series calendars and announcements), pro start times with time zones, previews.
- news-results: Sunday 21:00 and Monday 6:00. Last weekend's results, standings, and 1–3 "story" lines per race.
- news-pros: 1st of each month. Check each pro's links (Instagram, Strava, PTO stats, IRONMAN Pro Series bio, T100 profile, World Triathlon profile); keep only links confirmed from the athlete's own website/bio or an official profile; set links_checked.
- Every job: build → validate against the schema → commit data/news.json only if valid and changed ("[skip ci]"). On failure, keep the previous file and open a GitHub issue with the error.
3) Sources (data/sources.json, PDF p11): Triathlete, Slowtwitch, Tri247, 220 Triathlon, DC Rainmaker, Cyclingnews, Runner's World, endurance.biz (RSS); Pro Tri News, The Triathlon Hour, That Triathlon Life, The World Triathlon Podcast (podcast RSS); World Triathlon (official API). Find each site's official RSS/podcast feed URL; if a source has no feed, set enabled:false and list it in QUEUE_LOG.md. Adding or removing a source must never need code changes.
4) WTCS data: results, splits, rankings and events from the official World Triathlon API (docs: developers.triathlon.org). Needs a free API key → GitHub secret WT_API_KEY. If missing: BLOCKED step for Mark ("register at developers.triathlon.org → copy the API key → GitHub → fuel → Settings → Secrets and variables → Actions → New secret WT_API_KEY"); WTCS races then show links only.
5) Summaries and extraction: Anthropic API, model claude-haiku-4-5-20251001, temperature 0, GitHub secret ANTHROPIC_API_KEY. If missing: BLOCKED step for Mark (console.anthropic.com → API key → secret ANTHROPIC_API_KEY); News then shows headlines and links only (no In short, no story lines, no extracted results).
- "in_short": one sentence, ≤ 25 words, fred's own words, no quote longer than 5 words, only facts present in the source, no opinions or ratings.
- "story": 1–3 lines per race, each tied to exactly one source + URL.
- Extraction returns strict JSON, validated in code (times as h:mm:ss, places as integers, names matched to known pros or added as new pros).
- Articles may be fetched for processing (respect robots.txt; never stored); if a fetch isn't allowed, work from the RSS description only.
6) Results confidence: publish a podium or time only from an official source (World Triathlon API, official press release) or when two independent reports agree; otherwise the race shows "Results coming" with links. Mark each result with "source".
7) Polite fetching: User-Agent "fred-news (+https://fuel.bluebirdmultisport.com)", one request per source per run, cached; no IRONMAN or T100 results pages scraped (link to them only).
8) Size limits: 8 weeks of races/results, 60 days of items, ≤ 300 pros; file ≤ ~400 KB.
9) Tests: RSS and podcast parsing (fixtures), World Triathlon API (mocked), schema validation rejects bad files, the confidence rule, the in_short contract (mocked model; word count, no long quotes), name matching, no-key fallbacks, the failure path keeps the last good file.

## 17 · DONE 2026-10-01 · News › Racing, race pages, pro cards (PDF p3, p6–9)
Done: Racing (chips, This weekend in the viewer's time zone, Last weekend podiums + story line, Standings, Pros you follow), race pages before/after with WTCS splits and an .ics Add to calendar, pro cards with confirmed links only and follow synced in the account; empty / offline / stale / Results coming states; news.json stale-while-revalidate.
1) News › Racing (p3): chips All · IRONMAN · 70.3 · T100 · WTCS (remembered); THIS WEEKEND (blue; series tags: IRONMAN black, 70.3 dark grey, T100 orange #E4572E, WTCS blue #1F5FAD; pro start time in the viewer's time zone; headline pros; → race page; footnote with live-tracking links per series); LAST WEEKEND (green; women and men podiums, one story line, → race page); STANDINGS (black; Pro Series · T100 · WTCS segmented; women/men; top 3 + Full standings link); PROS YOU FOLLOW (teal; only when following anyone).
2) Race page after the race (p6): THE STORY (1–3 lines, each with source tag + link; footnote "Written by fred from the reports below"), RESULTS (top 5 women and men → pro card; WTCS adds Swim · Bike · Run splits, p8), COVERAGE · READ and COVERAGE · LISTEN (the Commentary items linked to this race), official results link. Back link "‹ News".
3) Race page before the race (p7): pro start times (viewer's time zone), place, series, points; PREVIEWS; PROS TO WATCH with a reason; HOW TO FOLLOW (tracker app, livestream, race page) and "Add to calendar" (an .ics with the pro start times, generated in the app).
4) Pro card (p9): initials avatar (no photos), name, country, home base, "Racing {race} {day}" tag, ☆/★ follow; links row (only confirmed links; each opens the official page); RANKINGS; IN THE NEWS (Commentary items mentioning this pro); RECENT RESULTS (last 5 across series; "Full history on PTO stats").
5) Following: followed pro ids stored in the athlete's account (synced). Items about followed pros float to the top of Commentary with a small "Following" tag.
6) States: no file yet → friendly empty state; file older than 10 days → "Updated {date}"; offline → last cached copy (service worker, stale-while-revalidate); a race with no confirmed results → "Results coming".
7) Tests with the fixture: every section renders; chips filter; standings switch; race pages before/after; WTCS splits; pro card links (full and partial); follow/unfollow syncs; Add to calendar .ics has correct times/time zones; empty/stale/offline states.

## 18 · DONE 2026-10-02 · News › Commentary (PDF p4)
Done: chips All · Articles · Podcasts · IRONMAN · T100 · WTCS (remembered); Recaps (green), Previews (blue), Podcasts (black) with source tags, In short only when present, Read on/Listen ↗ in a new tab, “Talks about … at mm:ss” only when known; newest first, followed pros first with a Following tag.
1) Chips: All · Articles · Podcasts · IRONMAN · T100 · WTCS.
2) RECAPS (green) and PREVIEWS (blue): source tag, date, read time, the source's headline, "In short:" (hidden when absent), "Read on {source} ↗" (opens in a new tab, rel="noopener").
3) PODCASTS (black): show, date, length, episode title, "Talks about {race} at mm:ss" when known, "Listen ↗".
4) Newest first; followed pros first. Every item also appears on its race pages and pro cards.
5) Tests: chips; In short hidden when absent; links open externally; timestamp line only when present.

## 19 · DONE 2026-10-02 · News › Other + My sports (PDF p2, p5)
Done: Other with chips, Showing line, Gear & tech (Tested group only when tested; never rated), Cycling & running, Training & science, Industry; My sports sheet from Other and Settings (saved in the account; filters Other only); Report a problem on every News tab and page (names the item ids); CSP img-src keeps third-party images out.
1) Chips: All · Gear & tech · Training · Industry · Cycling · Running; line "Showing: Tri · Bike · Run · My sports ›".
2) Sections: GEAR & TECH (teal; category tag Bikes / Wheels / Wearables / Shoes / Nutrition / Swim; a "Tested" group only when the source used the product; fred never rates gear), CYCLING & RUNNING (blue), INDUSTRY (black; events, brands, pricing, rules, qualifying). Training & science items when present.
3) Every item: source, sport tag, category, age, read time, headline, In short, Read on ↗. No images.
4) My sports sheet (from Other and from Settings): Triathlon, Cycling, Running, Swimming, Gravel & MTB (default: Triathlon, Cycling, Running), plus which sections to show. Stored in the account.
5) Footer on every News tab: "Report a problem" (opens an email to Mark with the item id).
6) Tests: My sports filters Other only (not Racing or Commentary); chips; no third-party images load (check the CSP and network log); Report a problem includes the item id.

## 20 · DONE 2026-10-02 · News launch check
Done: all four jobs run by hand (all green); the first real news.json published (179 items) and deployed by Pages; 11 sources live, Tri247 off (its robots.txt disallows the feed); podcast links and gear sorting fixed; BLOCKED for Mark: WT_API_KEY and ANTHROPIC_API_KEY (Racing fills once they are set). Full kit passes.
- Run every job once by hand; publish the first real news.json; open each tab on an iPhone-sized viewport and compare with the PDF; list in QUEUE_LOG.md which sources are live, which are disabled and why, and any BLOCKED steps for Mark. All existing tests still pass.

## 21 · DONE 2026-10-02 · Standings: top 10 for T100 and WTCS, deep links to the real standings pages
Done: T100 and WTCS top 10 per sex from the World Triathlon API (the API lists the T100 Race To Qatar standings), with points, gap to the leader, the published date and source; Pro Series top 3 only when two reports agree (none yet: its checked link row shows); every Full standings link fetched and verified on GitHub (news-links) and stored in sources.json; checked daily, an issue opens when one breaks. Full kit passes.
Includes the earlier standings fix (sent 2026-10-02): the Standings switch shows but every tab is empty; Pro Series and T100 link the official women's and men's standings; WTCS fixed (World Triathlon rankings request: key, apikey header, WTCS ranking for women and men, current season; status code + sample logged); "Standings unavailable right now · Full standings ↗" instead of empty space; what was wrong logged in QUEUE_LOG.md.
1) T100 top 10 from the official source: World Triathlon publishes the "T100 Race To Qatar Standings" (triathlon.org/world-rankings/t100). Check whether the World Triathlon API (WT_API_KEY) exposes this ranking (list the API's rankings; find T100). If yes, use it: top 10 women and men with points and gap to leader. Only if the API doesn't have it, fall back to the two-sources-agree rule from news articles (top 10, same names and order, points within 1%).
2) WTCS top 10 from the World Triathlon API (women and men, current season, points), fixing the empty WTCS tab as described in the earlier item.
3) IRONMAN Pro Series stays top 3 (two-sources-agree rule), as specified.
4) Deep links (open the standings themselves, never a home page). Before using any link, fetch it once and confirm the page actually shows standings; store the verified URLs in sources.json:
- IRONMAN Pro Series: the standings page on proseries.ironman.com (women and men views if they have separate URLs).
- T100: triathlon.org/world-rankings/t100 (women and men views if separate); PTO stats T100 Standings as a backup link.
- WTCS: the WTCS ranking page under triathlon.org/world-rankings (women and men).
Label them "Full standings ↗" under each list. If a link stops working (404 or redirect to a home page), the daily job logs it and opens a GitHub issue.
5) Display: rank, name, country, points, gap to leader; a women/men switch; the athlete's row taps through to their pro card; "Updated {date} · Source: World Triathlon" (or the two news sources for Pro Series).
6) Tests: T100 and WTCS show 10 rows per sex from the API; Pro Series shows 3 with attribution or the link row; every "Full standings" link was verified and isn't a home page.

## 22 · DONE · Computer (browser) layout separate from the phone layout
Attachment: docs/design/fred-desktop-spec_2026-10-02_v1.pdf (and four "Phone vs browser: options" images). Chosen: Plan = B, Volume = A, News = A, Settings = A.
1) Breakpoints: phone < 700px (today's layout, unchanged); tablet 700–1099px (phone layout, content max 720px, centered); computer ≥ 1100px (layouts below). Same data, components and house style everywhere; only the arrangement changes. Existing phone screenshots must not change.
2) Computer shell: a 232px left sidebar replaces the bottom tab bar: fred logo + name at the top; Plan · Journal · Volume · Races · News with icons (active one on a white pill); account at the bottom (initials, name, "Settings" → opens Settings). Page header: big left-aligned title + page actions on the right. Content max width 1240px, 32px side padding.
3) Plan (option B, three columns): left (~300px) SCHEDULED RIDES list (collapsed rows; the selected ride highlighted); middle = the selected ride's full plan (top numbers card with Adjust this ride, weather, bottles recipe cards, gels, closet, during the ride, totals with Copy, Save bar); right (~360px) PLAN A RIDE (Ride card, When & where, Stops, Advanced, Crunch). Header action: "+ New ride". Selecting a ride in the left list swaps the middle column; crunching a new ride adds it to the list and selects it.
4) Volume (option A, dashboard): row 1 = season card (left) + the six boxes in a 3×2 grid (right); row 2 = Hours per year and the months chart side by side (charts scale to their panel); row 3 = Month by month (2/3 width) + View controls (1/3). Header actions: season picker, "All years" (the sideways view).
5) News (option A, three columns, Racing tab): This weekend + Last weekend | Commentary latest | Standings top 10 (+ Pros you follow under it). Racing · Commentary · Other control above the columns. Commentary and Other tabs = two columns of items + the right rail (standings / My sports). Header actions: series filter, My sports.
6) Settings (option A, list + detail): the grouped settings list on the left (420px, the selected row highlighted); the chosen setting's page on the right; sheets open in the right pane instead of covering the screen. Header action: Search settings.
7) Races and Journal (no mockup; same pattern): Races = last race (graffiti) + Your bests on the left, all races by year + chapters on the right; the big table stays full width. Journal = timeline on the left, the selected entry on the right; the check-in opens as a right-hand panel instead of a full-screen sheet.
8) Computer niceties: hover states on rows and buttons; visible keyboard focus; shortcuts (1–5 switch tabs, / focuses search, Esc closes panels); links open in new tabs; charts and tables use the available width.
9) Tests: layouts at 390, 768, 1280 and 1440px; no horizontal scroll on any page; sidebar only at ≥ 1100px and the bottom bar only below; every feature reachable at every width; Plan B column switching works; Settings detail pane updates on row click; contrast AA and larger text pass; phone screenshots unchanged.

<!-- items 23–30: attached docs/design/fred-round_2026-10-02_v1.pdf (pages A–F; the source of truth for LOOK; names and numbers in mockups are sample data) -->
Done: from 1100px (at the default text size) the app gets its own computer layout: a 232px sidebar, a big page header with actions, Plan B (scheduled rides | the plan | plan a ride), Volume A, News A, Settings A (list + pane), Races and Journal in two columns, hover, focus, shortcuts. Phones are unchanged (pixel diff), tablets get the phone layout centred, and larger text falls back to the phone layout. See QUEUE_LOG.md.

## 23 · DONE · Bottle concentration + Consistency and Training load boxes (PDF A, B)
1) Carbs are not powder grams: every product stores label values per serving (serving size g, carbs g, sodium mg, caffeine mg); carbs per gram = carbs ÷ serving size. Never treat powder grams as carbs anywhere (plans, recipes, totals, Copy text, Journal). Audit and fix; list fixes in QUEUE_LOG.md. Bottle carbs = Σ(powder g × that product's carbs per g). Concentration = bottle carbs ÷ water ml × 100 (1 oz = 29.57 ml), one decimal. Custom products without a carbs value show "carbs unknown" and are left out of concentration with a note.
2) Results › Bottles (PDF A, option A): a small blue tag on each bottle and baggie title row, e.g. "6.6% · 55 g carbs". Footnote under the group: "Every bottle mixes to X%" (or each bottle's value when they differ).
3) Duplicate baggies for the same stop become one row: "2 baggies for stop 1 · at 2:00 · one per 28 oz bottle", recipe shown once.
4) Volume (PDF B): two new boxes under the six (phone: a row of two; computer: a full-width row of two):
- Consistency · last 12 weeks: a word (Steady / Moderate / Uneven / Erratic) + "varies N% week to week" (coefficient of variation of weekly hours over the last 12 complete Mon–Sun weeks) + a mini bar chart of the 12 weeks + a pill comparing with the same 12 weeks a year ago. Leave out weeks marked as planned recovery weeks in the TrainingPeaks plan, if connected. Provisional bands: ≤ 25% Steady, 25–40% Moderate, 40–60% Uneven, > 60% Erratic (log the real distribution). "Not enough data" under 8 weeks.
- Training load · this week: per-session load = TSS from imports, else Strava Relative Effort (suffer_score), else hours × 50 (flagged). Range = 3-week average ± 15%. Show "412 so far · 4 of 7 days", a bar with the range shaded and a marker, and below / within / above range. Footnote with the data sources used.
5) Tests: 55 g carbs per 62 g serving → 55 g carbs; 55 g in 28 oz = 6.6%; no powder-as-carbs anywhere; baggie de-duplication; Ashley's real last 12 weeks → 23% "Steady"; recovery-week exclusion; training-load range and states; missing-data states.
Done: carbs always from label values (no powder-as-carbs case found; "carbs unknown" for products without a carbs value), a blue "6.6% · 55 g carbs" tag on every carb bottle and baggie with a footnote, same-stop baggies merged into one row, and Volume's Consistency (12-week CV, recovery weeks left out) and Training load (TSS, Relative Effort, hours × 50; 3-week range) boxes. Needs you: redeploy the Worker for Relative Effort; check Ashley's real Consistency %. Full kit passes. See QUEUE_LOG.md.

## 24 · DONE · Remove the brand feature completely
1) Remove every remaining brand control (selectors, headers/groupings, filters, "choose a brand first" steps, brand-based defaults) under Gels and every product type. List removals in QUEUE_LOG.md.
2) Each product type's page = one flat list of ALL products of that type (every brand + custom): Favorites (★) first, then A–Z by product name; search on top; "+ Add your own product" at the bottom. Rows show the product name as sold (e.g. "Maurten Gel 100") and key numbers in grey (carbs/serving, sodium, caffeine). No separate brand label, field or column anywhere.
3) Picking a product never changes another type. Existing selections and favorites carry over.
4) Tests: no brand UI anywhere in Settings or Plan; Gels lists every gel (favorites first, then A–Z); search by name; selections and favorites unchanged.
Done: no brand control, filter, header, field or default left (list in QUEUE_LOG.md); Gels, Drink mix and Sodium top-off are each one flat list (★ first, then A–Z) with search on top, grey key numbers and "+ Add your own product" at the bottom; names as sold (an old brand is folded into the name); picks and favorites carry over. Full kit passes. See QUEUE_LOG.md.

## 25 · replaced · Plain water bottle: real water, sipped across the whole ride; "I know what I like" per ride
Replaced (2026-10-03) by item 32 (plain water bottles, final behavior and wording) and items 31–33 ("I know what I like" becomes My bottles). Not built as written; see QUEUE_LOG.md.
1) Bug: the plain water bottle currently gets electrolytes and is scheduled as one of the bottles drunk in turn. It must contain ONLY water.
2) Planning: the bottle count doesn't change: with N bottles needed, one becomes plain water and N−1 carry all carbs and sodium (example: 5 h needing 5 × 28 oz → 1 water + 4 mixed). The water bottle is sipped evenly across the whole ride (oz/hr = bottle size ÷ ride hours; e.g. 28 ÷ 5 = 5.6 oz/hr), not refilled unless "Refill it at stops" is on. The mixed bottles' recipes are recomputed so carbs/hr and sodium/hr stay exactly as planned (e.g. each mixed bottle lasts 1 h 15 min); if a bottle would exceed the concentration limit, offer "Move the extra to gels: +N gel(s) at {times}" or "Keep bottles at X.X%" (default: gels; with No gels on, only "keep").
3) Controls: Adjust this ride › BOTTLES: "Plain water bottle" Off/On, "Refill it at stops" Yes/No, size. Saved with that ride only.
4) Results: first bottle row "28 oz bottle · plain water · sip about 6 oz an hour, whole ride", one line "Water ···· 28 oz", no concentration tag. During the ride: "Plain water: sip about 6 oz each hour, finish by 5:00" and the mixed bottles' windows. Copy text adds "1 bottle of plain water, sipped through the ride"; the ride summary shows "· 1 water bottle".
5) "I know what I like" becomes a per-ride choice: remove it from the bike settings (and don't add it to Settings). Put it in Plan › Advanced next to No gels · Caffeine · Fewest bottles and in Adjust this ride, with a plain label based on what it actually does (e.g. "Use my own recipe today") and a one-line description when on. Applies to that ride only; new plans start with it off; summary shows "· my own recipe". Log what it changes and the label chosen.
6) Tests: water bottle has zero carbs/sodium/powder; 5 h/5 bottles → 1 water + 4 mixed with carbs/hr and sodium/hr unchanged and water at 5.6 oz/hr; schedule windows; over-limit choice; refill on/off; "I know what I like" only in Plan › Advanced and Adjust, per ride, off by default.

## 26 · DONE · Medication out of Caffeine; bottle settings easy to find
1) Remove the medication setting from the Caffeine page (Caffeine shows only caffeine; its rules live in Settings › Advanced). New row "Medications" in Settings › Account under a HEALTH heading, with one line saying what fred does with it. If nothing uses it, hide it and say so in QUEUE_LOG.md. Values carry over.
2) Bottles in three places: Settings › Gear › "Bottles" (sizes and counts, which cages fit big bottles, default switch "Carry one plain water bottle", off); Plan › Advanced row "Bottles · 3 mixed" (or "· 3 mixed + 1 water") opening the same choices for this ride; Results › Bottles section title gets an "Edit bottles" link that opens Adjust this ride at its BOTTLES group (which sits at the top of Adjust). Per-ride changes apply to that ride; the Settings switch sets the default for new plans. Search finds Bottles by "bottle", "water", "cage".
3) Tests: no medication on Caffeine; Medications row (or hidden + log note); Edit bottles opens Adjust at Bottles; Plan › Advanced row; default applies to new plans only.
Note (2026-10-03): the plain-water parts of point 2 (the "Carry one plain water bottle" switch and "· 3 mixed + 1 water") are replaced by item 32; the rest of item 26 stands.
Done: Medications moved off the Caffeine page to Settings › Account › HEALTH › Medications (one line on what fred does with it; values carried over); Settings › Gear › Bottles (sizes and counts, which cages take a 1 L bottle per bike; search finds it by bottle, water, cage); Results › Bottles › "Edit bottles" opens Adjust this ride at its Bottles choice. Plain-water parts not built (item 32). Full kit passes. See QUEUE_LOG.md.

## 27 · DONE · Capsules show their size, whole capsules only, correct scoop counts (PDF C)
1) Every capsule line shows the product's label values: "3 capsules · 250 mg sodium each (750 mg)" (plus other listed electrolytes). Missing per-capsule sodium → "sodium per capsule unknown · add it in Settings ›", left out of the math.
2) Capsules are swallowed, not mixed: in each bottle row, a separate line after the recipe: "Swallow with this bottle: 3 × Precision Electrolyte Capsules · 250 mg sodium each (750 mg)", not a recipe ingredient with a dotted leader. During the ride shows when to take them (spread across the bottle's window).
3) Whole capsules only: round per bottle; make up the difference with that bottle's salt top-off if set, otherwise carry it to the next bottle; ride sodium within ±5% of plan. Never half capsules.
4) Scoops match grams using grams per scoop: "81 g (2 scoops)", "67 g (1⅔ scoops)", "59 g (1½ scoops)", to the nearest quarter or third; no scoop size saved → grams only.
5) Tests: label-based capsule sodium and totals; no half capsules; sodium within ±5%; capsule lines aren't ingredients; scoop counts match grams; missing values show the note.
Done: each bottle's capsules on their own line after the recipe with the label values ("Swallow with this bottle: 3 × Precision Electrolyte Capsules · 250 mg sodium each (750 mg)"), whole capsules only (handed out bottle by bottle, the ride's sodium within half a capsule of the plan), when to take them under During the ride, scoops worked out from grams per scoop, and "sodium per capsule unknown" for products without it (left out of the math). Full kit passes. See QUEUE_LOG.md.

## 28 · DONE · Results: Save bar pinned to the bottom (PDF D)
1) The bar ("Save it to your Journal to check in after the ride." + Not now / Save to Journal) is pinned to the bottom, directly on top of the tab bar with no gap, always visible while viewing results; solid background, hairline on top. Never moves on scroll/overscroll (fixed, outside the scroller, safe-area padding, no transformed ancestors). Page content gets bottom padding for bar + tab bar.
2) Nothing renders after the bar: everything in Details ("Bottles, leg by leg", "Why these numbers", the math) stays inside Details, above it.
3) After saving: a slim "Saved to Journal ✓ · View ›" for 5 seconds, then gone for that ride. "Not now" hides it for that viewing. Computer layout: pinned to the bottom of the middle column.
4) Tests: bar bottom = tab bar top after scrolling to the end and overscrolling (iPhone-size viewport); nothing below the bar; last Details row fully visible; saved and Not now states; computer position.
Done: the Save bar is pinned directly on top of the tab bar while viewing results (fixed, outside the scroller, safe-area padding; it never moves on scroll or overscroll), nothing renders after it, "Saved to Journal ✓ · View ›" for 5 seconds after saving, "Not now" hides it for that viewing; on a computer it sits at the bottom of the middle column. Full kit passes. See QUEUE_LOG.md.

## 29 · DONE · Hide research citations outside The science (PDF E)
- Remove every RESEARCH tag and paper link (e.g. "Jentjens et al., 2002", "Mougin et al., 2025") from Plan › Fine-tune today, Adjust this ride, Results, Settings, tooltips and info sheets. Keep the plain one-line explanations and the switches. Citations live only on The science page (still linked from the footer).
- Tests: no "et al." or RESEARCH tag renders anywhere except The science; switches and explanations still work.
Done: every research tag and paper link ("Jentjens et al., 2002", RESEARCH, GUIDELINE) is gone from Plan, Adjust this ride, Results, Settings, tooltips and info sheets; the plain one-line explanations and the switches stay; citations live only on The science (still linked from the footer). Full kit passes. See QUEUE_LOG.md.

## 30 · DONE · Journal entry cleanup, option A (PDF F)
1) Top of the Journal: "RIDES · N" with the Rows | Cards switch (replaces the "1 ride · Expand all · Collapse all" buttons lower down).
2) Each open entry, in the grouped house style: header with date · time · duration and the ride name, and "Edit" in the top-right; WHAT YOU TOOK IN (blue; bottles with concentration, gels, extra food; footnote with the result per hour); HOW IT WENT (black; chips); WORE (green; clothing list + clothes chip); NOTES ("Add a note ›" when empty); COPY FOR YOUR COACH (blue; a row "Copy what I took in" with a black Copy button, the copied sentence as the footnote); then a separate group with a red "Delete this entry" row (confirm + Undo as today).
3) Below the entries: WHAT FRED NOTICED (teal) as a grouped row ("Shows up after 3 check-ins · 1 of 3" until then).
4) Remove "Back up (export)" and "Restore (import)" from the Journal (they stay in Settings › Account & data). Footer on one line: "Planning tool, not medical advice · The science › · Privacy".
5) Tests: Edit in the entry header; Copy group copies the sentence; Delete row confirms with Undo; no backup/restore on the Journal; Rows | Cards at the top; What fred noticed below the entries; larger text and computer layout pass.
Done: "RIDES · N" with Rows | Cards at the top; each open entry in grouped sections (WHAT YOU TOOK IN, HOW IT WENT, WORE, NOTES, COPY FOR YOUR COACH, a separate Delete group with confirm + Undo) with Edit at the top right, on the phone and in the computer pane; WHAT FRED NOTICED below the entries; Back up / Restore only in Settings › Account & data; the footer on one line at 390. Full kit passes. See QUEUE_LOG.md.

<!-- items 31–33: from the message with fred-round_2026-10-02_v2.pdf (pages A–G; the source of truth for LOOK; names and numbers are sample data) and docs/design/plan-front-location-in-ride.png (the FINAL front-page order; it overrides PDF page C). That message's first two items, "Hide research citations outside The science" and "Journal entry cleanup, option A", were skipped: items 29 and 30 have the same titles. They replace item 25 and the plain-water parts of item 26. -->
## 31 · DONE · Plan front page, final layout (plan-front-location-in-ride.png; picker and Advanced page PDF D)
Order, top to bottom (must fit a 390×844 screen above the pinned Crunch at default text size):
1) Greeting: "Good morning / Good afternoon / Good evening, {first name}" by local time (5–11:59 / 12–16:59 / 17–4:59).
2) RIDE card (blue tint), in this order: Time | Distance small switch top-right · Duration as one button ("2 h 30 m ⌄") opening an hours/minutes wheel (Distance: distance + speed the same way) · effort Recovery / Steady / Hard · "Steady · 85 g carbs/hr" · when TrainingPeaks has a planned ride, one small line "TP · Tomorrow: 5 hr Z2 · Use" · location row "📍 Carmel, IN · Fri Oct 2 · 8:00 AM ›" (opens location/date/start) · "Stops" row ("None" / "1 · mi 34", opens the stops editor). Location and Stops are separated by thin dividers inside the card; there is no separate Where & when group. Weather always comes from the forecast (shown on Results).
3) BOTTLES card: see item 32.
4) NUTRITION card: three tiles, Drink mix · Gels · Electrolytes, showing the product this ride uses (★ if favorite). Tapping a tile opens a picker for that type (search, FAVORITES first, then all A–Z). The choice applies to this ride only; a "Make this my default" switch also saves it to Settings.
5) "Advanced settings ›" row with a one-line summary ("Caffeine · Tri · Both"), opening a new page (header "‹ Plan · Advanced settings · Reset"; sub-line "For this ride only · Settings › sets your defaults"):
- TODAY: Bike · No gels · Plan for (Nutrition / Clothing / Both)
- BOTTLES TODAY: Bottle size (Preferred, 1 L first) · Refill water bottle at stops
- FLUID & STRENGTH: Fluid today (auto or oz/hr) · Strength limit (%) · Heat: lower carb target ~15%
- GELS & CAFFEINE: First gel at · Caffeine on/off · Caffeine from
- PRESETS: Presets for this bike · Save today as a preset
Any other per-ride option that exists today goes into the matching group (list them in QUEUE_LOG.md). Reset returns everything to defaults. Values are saved with the plan (Scheduled rides, Journal).
6) "Crunch the plan" pinned above the tab bar.
7) Remove: "Type a temperature", "Feels-like temp", "Use my typed temperature instead of the forecast" (migrate plans with a typed temperature to the forecast), "Why the strength stops at 8%", the "Fewest bottles" option and its explanation (the engine always uses the athlete's 1 L bottles first when owned), and the old "I know what I like" / "Pin 3 × 45 g" layout (now "My bottles" in item 32).
8) Tests: greeting by time; location and Stops editable inside the Ride card; TP line only when a planned ride exists; nutrition picker per ride vs "Make this my default"; Advanced settings groups and Reset; removed items gone; front page fits 390×844.
Done: the Plan front page in the final order (plan-front-location-in-ride.png): greeting; RIDE card (blue) with Time | Distance, the Duration button and its wheel (or distance + speed), effort, the TrainingPeaks line, the location row and the Stops row; BOTTLES; NUTRITION tiles with a per-ride picker; "Advanced settings ›" (a page with Reset, presets and every per-ride option); Crunch pinned above the tab bar. Typed temperature, Fewest bottles and "I know what I like" removed from Plan (see the log for where each option went). Full kit passes. See QUEUE_LOG.md.

## 32 · DONE · Bottles card and plain water bottles, final behavior and wording (PDF E, F)
1) BOTTLES card: header "BOTTLES" with the bike and cages on the right ("Tri · 3 cages"); switch "fred decides" | "My bottles".
2) Before Crunch nothing is calculated on Plan (no percentages, bottle counts, refills or extra gels):
- fred decides shows only the line "fred picks your bottles when you crunch the plan" / "1 plain water bottle + fred picks the rest" / "2 plain water bottles + fred picks the rest", and the water row.
- My bottles shows only what the athlete sets (item 33).
3) Water row (both modes): "💧 Plain water, whole ride" with 0 · 1 · 2 (default 0; Settings › Gear › Bottles can set the default to 1), sub-line "sipped evenly · no mix, no salt".
4) Planning: each water bottle is plain water only (no mix, salt, capsules or carbs), sipped evenly over the whole ride (oz/hr = size ÷ ride hours), not refilled unless "Refill water bottle at stops" is on (Advanced settings). Water counts toward total fluid; the mixed bottles carry ALL carbs and sodium, recipes and concentrations recomputed from product labels (never powder grams as carbs). If a mixed bottle would pass the strength limit, add gels to stay under it. Water bottles take cages first; mixed bottles use the rest; extra mixed bottles become refills at stops. Carbs/hr, sodium/hr and fluid/hr stay as planned for 0, 1 or 2 water bottles.
5) Results after Crunch: water bottle rows first: "28 oz bottle · plain water", grey tag "sip ~6 oz/hr", one line "Water ···· 28 oz". Mixed bottles tagged "7.8% · 65 g carbs". Footnote: "N plain water bottle(s) sipped all ride · mixed bottles carry all carbs and sodium", plus " · +N gel(s) to stay under X%" only when gels were added. During the ride: a water line across the whole ride, "💧 Plain water: sip about 6 oz each hour · finish by {end}", above the bottle/gel/refill moments.
6) Doesn't fit the cages: at the very top of Results, "Only 1 cage left for mixed bottles. It would need to be 11% to last until your first stop." with one-tap fixes "+ Stop at {time}" / "Use a 1 L bottle" (only if owned) / "No water bottle"; the affected bottle shows "needs a fix" instead of a recipe. Never silently exceed the strength limit.
7) Copy text and the ride summary mention it: "1 bottle of plain water, sipped through the ride" / "· 1 water bottle".
8) Tests: water bottles contain only water; 0→1→2 keeps per-hour totals; no calculated numbers on Plan before Crunch; Results rows, tags, footnote (gel part only when added) and the During-the-ride water line; 3-cage vs 2-cage behavior and fixes; refill at stops on/off; Copy text and summary.
Done: Plan › BOTTLES: "fred decides | My bottles" and "Plain water, whole ride" 0 · 1 · 2, nothing calculated before Crunch; plain water bottles in the plan (water only, sipped evenly, cages first, carbs/sodium/fluid per hour kept, mixed bottles held at the strength limit with gels added, refill at stops); Results water rows first with "sip ~N oz/hr", the footnote, the During-the-ride water line, the "Only 1 cage left" card with its fixes; Copy text and summary; Settings default; the Water cage role migrated. Full kit passes. See QUEUE_LOG.md.

## 33 · DONE · My bottles: three kinds including electrolyte-only (PDF G; the middle screen's "Carbs come from" switch is NOT built)
1) My bottles mode shows one row per kind: Carb & electrolyte (count stepper + "Carbs in each" g), Electrolyte only (count stepper; an electrolyte product with no/negligible carbs, e.g. tabs, sticks, capsules dissolved per label; never a carb mix), Plain water (the 0 · 1 · 2 row from item 32). Counts respect the bike's cages at the start; extra bottles become refills. fred fills the rest of the carb target with gels. A line under the card: "3 cages: 1 carb + 1 electrolyte + 1 water · gels fill the rest to 85 g/hr".
2) Electrolyte-only bottles exist only in My bottles; fred decides never offers them and has no other controls than the water row.
3) Sodium: carb and electrolyte bottles share the sodium target by fluid volume; water carries none. The electrolyte product is set in Settings › Fueling ("Electrolyte product") and in the NUTRITION card's Electrolytes tile, using label values.
4) Results: each bottle names its kind ("28 oz bottle · electrolyte only") with tags: carb "7.2% · 60 g carbs", electrolyte "0 g carbs · 1,000 mg Na", water "sip ~11 oz/hr". Footnote "Gels fill the rest: N gels to reach 85 g carbs/hr".
5) Tests: 1 carb + 1 electrolyte + 1 water on 3 cages hits carbs/hr (with gels) and sodium/hr; electrolyte bottles never contain carb mix; label-based sodium; steppers respect cages.
Done: My bottles has one row per kind: Carb & electrolyte (count + "Carbs in each"), Electrolyte only (count), Plain water (0 · 1 · 2); counts respect the bike's cages (extra bottles become refills); gels fill the rest of the carb target; carb and electrolyte bottles share the sodium target by fluid volume, water none; electrolyte bottles never hold carb mix (the Electrolyte product, by its label); Results name each kind with its tag and "Gels fill the rest: N gels to reach 85 g carbs/hr". Fred decides never offers electrolyte-only bottles (cage roles retired; a bike that had Electrolyte cages opens in My bottles). Full kit passes. See QUEUE_LOG.md.

## 34 · DONE · Answer sheet for the fueling engine (golden rides + always-true rules), run on every change
Goal: an automatic test that checks fred's plan math on every commit and blocks deploys when an answer is wrong.

1) Test athletes (fixtures, never the real users' settings): "Test A" (carb targets 60/85/90 g/hr, sweat 34 oz/hr, sodium 1,024 mg/L, Tri bike 3 cages, Road bike 2 cages, bottles 2 × 1 L + 4 × 28 oz, products with full label values: one carb drink mix, one carb-only powder, two gels incl. one with caffeine, one electrolyte capsule, one electrolyte stick, table salt) and "Test B" (smaller athlete: 60/70/80 g/hr, sweat 20 oz/hr, sodium 700 mg/L, Road bike 2 cages, 3 × 24 oz bottles). Store as tests/fixtures/athletes.json.

2) Golden rides (tests/golden/rides.json), about 25, each with its inputs and expected outputs:
- Recovery 1:00 · Steady 2:30 · Hard 2:00 · Steady 5:00 · Steady 6:30 with 2 stops
- Cold 40°F · cool 55°F · hot 90°F humid · hot dry 95°F
- 1 cage only · 2 cages · 3 cages · 1 L bottles available vs not
- Plain water 0 / 1 / 2 · 2-cage bike + 1 water (must warn, not exceed the limit)
- My bottles: carb + electrolyte + water · electrolyte-only bottles
- No gels · caffeine on (timing) · caffeine off
- Capsules that need rounding · scoops that need rounding
- Product missing carbs or sodium values (must show "unknown", never guess)
- Distance mode (100 mi at 18 mph) · a real ride: Oct 3, 5:04 Steady, 56°F (from the Journal)
Expected values come from an INDEPENDENT reference calculator (tests/reference/calc.js) written only from the written rules below, never by importing the app's engine. Where the app and the reference disagree, do not change either automatically: list each disagreement in QUEUE_LOG.md with both answers and which rule decides it, fix the one that breaks a rule, and leave genuine judgment calls marked for Mark.

3) Always-true rules (checked on every golden ride AND on 2,000 randomly generated athletes/rides per run, e.g. with fast-check):
- A plain water bottle contains only water.
- No mixed bottle exceeds the strength limit (default 8%); extra carbs go to gels; if gels are off, show the shortfall instead.
- Carbs/hr within ±2 g of the target (when gels are allowed); sodium/hr within ±5%; fluid/hr within ±1 oz.
- Bottle carbs = Σ(powder grams × that product's carbs per gram); powder grams are never counted as carbs.
- Whole capsules only; scoop counts match grams (nearest quarter).
- Bottles at the start never exceed the bike's cages; otherwise a cage warning with fixes is shown.
- Totals equal the sum of the items listed (bottles + baggies + gels + food).
- Rounding: grams to 1 g, ounces to 1 oz.
- Weather: cold band reduces fluid as the current band table says (record the table in the test file).

4) Run it: `npm test` runs the answer sheet; a GitHub Action runs it on every push and pull request; a failing answer blocks the Pages deploy. Each test failure prints the ride, the expected vs actual numbers, and the rule broken, in plain words.

5) Deliver: the fixtures, golden rides, reference calculator, random-input rules, the Action, and a one-page tests/README.md listing every ride and rule in plain English (for a dietitian review later). Report pass/fail and any disagreements in QUEUE_LOG.md.
Done: the answer sheet runs on every push and pull request (npm test, GitHub Action answer-sheet): 34 golden rides and 2,000 random rides against an independent reference and the always-true rules; 12 disagreements found, the rule-breakers fixed, judgment calls J1–J14 for Mark (tests/README.md). The deploy gate needs Settings › Pages › Source: GitHub Actions.

<!-- items 35–38: from the message with fred-round_2026-10-04_v1.pdf (pages A–D; the source of truth for LOOK; names and numbers are sample data). They replace any earlier, not-yet-DONE versions of "Volume season card: percentage next to 'on pace for'", "Volume: leaner boxes, no TrainingPeaks sentence, weekly load chart", "Consistency and Training load boxes" and "This week vs your normal": none were in the queue (item 23, which built the Consistency and Training load boxes, is DONE), so nothing is marked replaced. The answer-sheet tests (item 34) must pass after every item. -->

## 35 · DONE · Volume season card: so far · goal · on pace, one-line percentages, "need" tag (PDF A)
1) Order of the three numbers: so far · goal · on pace (on pace in blue).
2) Labels, each on one line: "so far" · "goal · +10%" · "on pace · +17%" (bold %). Both percentages compare with last season's total: (value ÷ last season − 1), whole percent with sign. No previous season → no percentages.
3) Remove the sentence "You can average X h a week from here and still hit your goal." Instead, under the progress bar, the legend reads: "| 2025: 414 h" (left) · a small white tag "need 7.0 h/wk" (centre, bold) · "▮ goal 456 h" (right). If the goal is already reached, the tag reads "goal reached ✓"; if it can't be reached in the weeks left at any reasonable volume, "need 20+ h/wk".
4) Off-season mode and the computer layout use the same card.
5) Tests: order and labels; 486 vs 414 → "+17%"; negative sign when below; no-last-season case; the need tag value = (goal − so far) ÷ weeks left, one decimal; goal-reached state; no wrapping at 320–430px widths.
Done: season card: so far · goal · on pace with one-line % vs last season; the need tag in the legend (goal reached ✓ / 20+); off-season and computer layout use the same card; full kit + answer sheet green; log in QUEUE_LOG.md.

## 36 · DONE · Volume: six small squares, less text, no TrainingPeaks sentence (PDF B)
1) Six equal small squares in a 3-column grid under the season card:
- Row 1: Last week "8.4 h" + pill "−2.7" (vs 6-week avg) · This week "12.5 h" + progress bar + "4.1 done" (blue border) · Next week "10–13 h" + "planned" (blue border).
- Row 2: {Month} "38 h" + pill "−25" (vs previous month) · 6-week avg "11.1 h" + pill "+4.1" (vs what the goal needs) · Consistency (green border): the word (Steady / Moderate / Uneven / Erratic), a tiny 12-week bar chart (latest highlighted), "± N% · 12 wk".
2) One label, one number, one small note per square. Longer explanations ("11.5 h without optional", the Saturday ride title, the consistency formula and year-ago comparison) move into each square's detail sheet, opened by tapping it.
3) Remove "Plan from TrainingPeaks · updated … · changes can take up to a day to appear" from Volume (last-updated lives in Settings › TrainingPeaks plan).
4) No Training load box, no "vs normal" box, no Longest ride box (remove them if built).
5) Tests: exactly six squares in this order; formats as above; each opens its detail; no TrainingPeaks sentence; layout holds at 320–430px and larger text; computer layout shows the same six.
Done: six equal small squares (Last week · This week · Next week / {Month} · 6-week avg · Consistency), one label, number and note each, details in each square's sheet; no TrainingPeaks sentence, no Training load / vs normal / Longest ride box; full kit + answer sheet green; log in QUEUE_LOG.md.

## 37 · DONE · Journal: ride summary row as a "scorecard" (PDF C)
1) Each collapsed ride (Rows mode): left tile (blue tint) with actual carbs per hour, large ("79"), and "g carbs/hr"; right: line 1 "{duration} · {effort}" bold with the date far right; line 2 "{total} g total · {sodium} mg Na/hr · {fluid} oz/hr"; line 3 grey "{temp}° · wind {speed} mph {dir} · {distance} mi"; line 4 blue: products used, short names, " · " separated; under it the check-in answers as pills: red for problems (Faded, Stomach upset, Sloshy, Lots of gas), green for good (Energy strong, Stomach OK, Thirst just right, Clothes just right), grey for neutral (Some gas).
2) Rides not checked in show planned numbers in grey and a "Check in ›" pill instead of feeling pills.
3) Missing data hides its piece; no empty separators.
4) Cards mode and the open entry keep the full detail (Journal cleanup option A).
5) Tests: all four lines and pill colors; planned-only state; missing wind/distance; larger text wraps cleanly; computer layout uses the same row.
Done: each Journal ride is a scorecard row: a blue-tint carbs/hr tile; duration · effort and date; totals, sodium and fluid per hour; weather and distance; products; the check-in answers as pills, or grey planned numbers and "Check in ›"; full kit + answer sheet green; log in QUEUE_LOG.md.

## 38 · DONE · Facts from your rides (results nudges, facts only, weather-aware) + personal fluid limits (PDF D)
1) Where and when: only on the Results after Crunch, only when a fact qualifies, at most ONE per plan (the strongest: highest share, then most rides). A teal card at the top, "FROM YOUR RIDES", with ✕ (hides it for this ride only).
2) Content: facts from the athlete's own check-ins, never advice. No buttons that change the plan or settings. Banned wording (tested): try, should, consider, recommend, suggest, better, avoid. Template: "On N of M similar rides {condition}, you marked {outcome}." Second line: how "similar" was defined, including the weather (e.g. "Similar = Steady · cool band · 48–68°F · dew ≤ 50°"), and, when there are at least 2 such rides, the other side ("0 of 5 at 7.5% or below"). Link "See the rides ›" opens the matching Journal entries.
3) Kinds (each only when it applies to this plan): bottle strength (above X% → stomach upset / sloshy); carbs per hour (under X g/hr → faded); fluid (above X oz/hr → sloshy / "too much" / peeing; under X oz/hr → thirsty); product (with product P → stomach upset; fact only, no swap); clothing (below X°F with item Y → cold hands/feet, only when the plan includes clothing); heat + humidity (warm/hot band with dew point above X → thirsty / cramping / faded at the fluid and sodium used); wind / rain (rain or wind above X mph below Y°F → cold). Threshold X comes from this plan's value or forecast.
4) "Similar rides" = same effort, same weather band (cold / cool / mild / warm / hot, from fred's band table), temperature within ±10°F, dew point within ±8°F, rain vs dry matching, at least 1:30 long, checked in. Past weather = the forecast saved with the plan (or observed if available). "Obvious" = the outcome on at least 3 rides AND on at least 75% of the similar rides with that condition (3 of 4 or better); otherwise say nothing.
5) Never toward less water: fluid facts are facts only; the engine never lowers fluid because of a fact.
6) Personal fluid limits: Settings › Fueling › FLUID LIMITS: "Lowest fluid I'll plan" and "Highest fluid I'll plan" (oz/hr; blank = fred's built-in limits). Footnote: "fred never plans below or above these, whatever the weather or your sweat rate." Every plan respects them; Results shows "at your floor" / "at your ceiling" next to fluid when a limit applied. Add both limits to the answer sheet's always-true rules.
7) Journal › What fred noticed uses the same facts-only wording, with no buttons (remove any "apply"/"cap" buttons).
8) Tests: no fact under 3 rides or under 75%; only one fact shown; banned words never render; weather line always present; a cold sloshy ride never counts as similar to a hot humid one; ✕ hides for this ride; "See the rides" lists the right entries; fluid limits respected in every golden ride and random test; no plan or setting changes from facts.
Done: "From your rides": one teal card on Results with a fact from the athlete's own check-ins (facts only, banned advice words tested, weather-aware similarity, 3+ rides and 75%+), ✕ hides it for the ride, "See the rides"; Settings › Fluid limits (lowest / highest per hour) respected by every plan, "at your floor / ceiling" on Results; answer sheet rule A10 + 4 golden rides; full kit + answer sheet green; log in QUEUE_LOG.md.

## 39 · DONE · Sweat rate by weather and effort (3 × 3 grid)
Design: `docs/design/sweat-rate-grid.png` (option A is the one to build; option B is not).
1) Settings › Fueling › Sweat rate opens a sheet: "Start from" Light / Normal / Heavy / Custom (fills the whole grid), then a 3 × 3 grid of oz/hr: rows Cold (under 50°F) · Mild (50–75°F) · Hot (over 75°F), each with its color and range; columns Recovery · Steady · Hard.
2) Each box is either auto (grey, from the chosen starting level, the effort and the weather band using fred's existing model) or the athlete's own (blue, with a dot and "yours"). Tapping a box opens a small editor under the grid: "{Band} · {Effort}", "auto would be N", − / + stepper (1 oz steps), "Back to auto". Changing Light/Normal/Heavy updates only the auto boxes; boxes the athlete set stay as they are. "Custom" just means at least one box is the athlete's own.
3) Planning: fluid/hr for a ride = the value for its effort at the ride's forecast temperature, blended linearly between neighbouring bands near the edges (band centres 40°F, 62°F, 85°F; below 40 use Cold, above 85 use Hot), so one degree never causes a jump. No extra heat increase is added on top of a box the athlete set (the old "hot days add 50%" applies only inside the auto values). The personal fluid floor and ceiling still apply last. Sodium follows the fluid as today.
4) The Settings row reads "Sweat rate · by weather & effort" (or "· Normal" when all boxes are auto). Results shows the source next to fluid: "24 oz/hr · your Mild · Steady" or "· auto".
5) Migration: existing single sweat rates become the starting level (closest of Light/Normal/Heavy) with the Mild · Steady box set to the athlete's old number if it differs.
6) Add to the answer sheet: every box (auto and own) is used for its effort/band; blending at 50°F and 75°F is continuous; own boxes never get the heat increase; floor/ceiling still apply; sodium/hr = fluid × sweat sodium.
7) Tests: the grid fills from each starting level; own boxes survive a level change; Back to auto; blended values at 60°F, 74°F, 76°F; the Results label; migration.
Done: Settings › Sweat rate is a 3 × 3 grid (Cold · Mild · Hot × Recovery · Steady · Hard): Start from Light / Normal / Heavy / Custom, auto (grey) or own (blue) boxes, an editor with − / + and Back to auto; planning blends between band centres 40 · 62 · 85°F, own boxes get no heat increase, limits apply last; Results names the source; migration from a single rate; answer sheet R4a + A11 + 7 golden rides; full kit + answer sheet green; log in QUEUE_LOG.md.

<!-- 2026-10-05 round (docs/design/fred-round_2026-10-05_v1.pdf, pages A–E; the PDF is the source of truth for LOOK; names and numbers are sample data). Its item 1, "Sweat rate by weather and effort, 3 × 3 grid" (PDF A, option A only), is item 39 above: skipped here as the same item. -->

## 40 · DONE · Journal notes: Injury, Sickness, Life event, PT, Bike fit, Coaching call, Other (PDF B, C)
(PDF B still shows a "Health" type; it is replaced by Injury and Sickness.)
1) Journal filter: All · 🚴 · 📝 Notes (add 🏃 when running reaches the Journal). "+ Note" button top right of the list.
2) Types (icon, color): Injury 🩹 amber #D98E04 · Sickness 🤒 grey · Life event ⭐ violet #4F41CC · PT 🩺 teal · Bike fit 🔧 green · Coaching call 📞 violet · Other 📝 black.
3) New note sheet: type chips, then the type's fields, then free-text Notes:
- Injury: What, Started, Ended (date or "still going" switch), Body area + side, How bad (Minor / Train around it / Can't train).
- Sickness: What, Started, Ended / still going, How bad.
- Life event: What, Started, Ended (optional).
- PT: Date, body area, exercises (list), pain 0–10.
- Bike fit: Date, bike (from Settings), fitter, "What changed" list (item + amount), "+ Add a change".
- Coaching call: Date, coach, length, Takeaways (list), To do before next call (tick boxes), next call date (optional reminder).
- Other: Date, Title.
4) Timeline: notes sit among rides by date: icon tile, TYPE in its color, date, title, one grey summary line ("Aug 18 – still going · train around it", "3 takeaways · next call Oct 18", "pain 2/10").
5) Opening a note shows grouped sections (house style) with Edit; to-dos can be ticked directly.
6) Privacy: the athlete's own data, included in Back up/Restore, never shared or sent to any AI; the editor says "Private to you". Notes never change hours, plans or settings.
7) Tests: create/edit/delete each type; fields save; still-going items; notes in All and Notes only; to-do ticks persist; backup/restore includes notes.
Done: Journal notes: Injury, Sickness, Life event, PT, Bike fit, Coaching call, Other (Health replaced by Injury and Sickness), each with its fields, a note sheet ("Private to you"), the open view with Edit and to-do ticks, notes among rides by date, filter All · 🚴 · 📝 Notes and + Note; synced as their own collection, in Back up / Restore; full kit + answer sheet green; log in QUEUE_LOG.md.

## 41 · DONE · Injury, sickness and life events on the Volume year (PDF C)
1) Volume year chart (per week): injury weeks shaded light amber, sickness weeks light grey (any week overlapping the span), type icon above each span; life events as a violet ⭐ pin with a dashed line at their start week. Legend: Injury · Sick · Life event.
2) Summary under the chart: "{year}: N weeks injured · N days sick · N life events" (weeks = calendar weeks touched; days = days in spans).
3) "ON YOUR YEAR": the year's injuries, sickness and life events by date (icon, title, dates, length or "still going"); tap opens the note. "YEAR BY YEAR": one row per year with 🩹 weeks, 🤒 days, ⭐ count.
4) Previous years (‹ 2025) show the same overlays; still-going spans run to today.
5) Tests: spans across week and year boundaries; summary counts; previous-year overlays; list order; tap opens the note.
Done: the Volume year shows injury (amber) and sickness (grey) weeks with their icons, life events as violet ⭐ pins; legend; "{year}: N weeks injured · N days sick · N life events"; ON YOUR YEAR (tap opens the note) and YEAR BY YEAR; earlier years with ‹ / ›; still-going spans run to today; full kit + answer sheet green; log in QUEUE_LOG.md.

## 42 · DONE · Running phase 1: sport button, Run mode in Plan, running settings (PDF D screens 1–3, PDF E look A and Settings 9a)
1) Sport button: the Plan card's "RIDE" label becomes a white pill "🚴 RIDE" with up/down arrows (reads as tappable). Tapping opens a menu: Ride (bottles in cages) · Run (handheld, flasks, vest or belt). "Ride + run" (PDF D screen 4) is phase 2: do NOT build it now. The last sport used is remembered.
2) Look: fred IGNORES the phone's dark mode everywhere. Ride is always the current light look. Run switches the Plan screen and its Results to the graphite theme (PDF E, option A): background #26262C, cards #34343C, lines rgba(255,255,255,.10), text #F2F2F7, secondary text #A1A1AA, accent violet #7B6CF6 (text #B3A9FF), Crunch button #B3A9FF with dark text; title "Today's run". No red as a section color (red stays for problems).
3) Run card: "🏃 RUN" pill · Time | Distance · Duration (wheel) or distance + pace · effort Easy / Steady / Hard · "Steady · 60 g carbs/hr · ~8:30 /mi" · location/date/start row · "Water stops / aid" row (None / every N mi / custom list of miles; what's there: water, sports drink, gels).
4) CARRY card (replaces Bottles for runs): Handheld · Soft flasks · Vest · Belt, with count and size (defaults from Settings). Before Crunch, no numbers: "fred picks what goes in the flasks when you crunch the plan". NUTRITION card and Advanced settings as for rides.
5) Engine for runs: carbs/hr from the running targets; fluid from the running sweat grid; sodium from the shared sweat sodium; personal fluid floor/ceiling apply. Carried fluid is limited by the carry choice; refills at aid stations (water or the athlete's mix if they carry powder); gels fill the rest of the carbs; strength limit applies to flasks. Results: flasks with recipes and strength tags, refills at aid stations (by mile and time), gels by time and mile, totals.
6) Settings (PDF E, 9a): a Cycling | Running switch at the top of Settings. Running shows RUNNING · FUELING (Carbs per hour Easy/Steady/Hard, default 45 · 60 · 75 g; Sweat rate, the same 3 × 3 grid as item 39 but its own values, defaulting to the cycling grid; Carry default) and SHARED (Products, Sweat sodium, Fluid limits, Account & data). Cycling shows today's settings plus SHARED.
7) Answer sheet: add run scenarios (1:45 Steady with 2 × 500 ml flasks and aid every 2 mi; 3:30 Hard with vest, no aid; hot 85°F with handheld; carry too small without aid → clear warning, never an over-strength flask) and run rules (carried fluid never exceeds carry capacity; flasks under the strength limit; carbs/hr and sodium/hr on target with gels; aid refills counted correctly).
8) Not in this phase: Ride + run, running in Journal, Volume, Races and News.
9) Tests: sport menu; theme switches with the sport and ignores system dark mode; run inputs; carry choices; results for flasks, aid and gels; running settings and shared settings; all new answer-sheet scenarios pass.
Done: running phase 1: a sport button (Ride / Run), the graphite run theme, the Run card, Carry, the run engine, Settings per sport, and answer-sheet rules R17 (log in QUEUE_LOG.md).

## 43 · DONE · Clean-up check
After items 39–42, list in QUEUE_LOG.md anything that conflicts with earlier items (e.g. old sweat-rate text "Hot days add 50% automatically", the old "Health" note type) and remove or update it.
Done: clean-up after items 39–42: the weigh-in sets the ride's sweat-grid box; the sodium and bottle hints use the Hot · Steady box; the tips name the box (log in QUEUE_LOG.md).

<!-- 2026-10-05 round, part 2 (docs/design/fred-round_2026-10-05_v2.pdf, pages A–C; the PDF is the source of truth for LOOK; names and numbers are sample data). -->

## 44 · DONE · Upcoming rides on Plan (TrainingPeaks + planned) and weather re-checks (PDF A)
(Replaces the separate Scheduled rides list; fold its swipe Move/Delete into these rows.)
1) Under the Advanced settings row on Plan: "UPCOMING" (black title) with "from TrainingPeaks · 14 days" on the right. One list by date of (a) TrainingPeaks planned workouts for the athlete's sports in the next 14 days and (b) rides already planned in fred (with or without a TP match), no duplicates. Each row: day + date tile, "TP" badge when from TrainingPeaks, title, one grey line (duration · effort · "not planned yet" / "planned {date}"), and a status: "Plan it" (black button), "Planned ✓" (green), or "Forecast changed" (amber).
2) "Plan it" fills the calculator from the workout (date, start time if given, duration, effort mapped from TP intensity/zones, sport) and shows a dismissible bar "Planning {day} · {title}". Crunching saves the plan linked to that TP workout.
3) Opening a planned ride re-fetches the forecast; the results card also has "↻ Update weather" and "Weather checked N min ago". If temperature changes by 5°F or more, dew point by 5°F or more, rain/dry flips, or the plan's fluid would change by 2 oz/hr or more: an amber note at the top, "The forecast changed since you planned this" + "Planned {date} at X° · now Y°…", with "See changes" and "Keep my plan".
4) "See changes" sheet: WEATHER (temperature, dew point, wind, rain) and YOUR PLAN (fluid/hr, sodium/hr, bottles and refills, strength, carbs/hr, clothing) as old → new, unchanged items in grey. Buttons "Use the new forecast" / "Keep my plan". Nothing changes until tapped; the previous version stays in the ride's history. "Keep my plan" hides the note until the forecast changes again.
5) Rides more than ~10 days out use typical weather for that date and place, labeled "typical weather · forecast not ready yet", and switch to the real forecast check once available.
6) TrainingPeaks changes: moved or deleted workouts show "moved to Fri" / "removed from TrainingPeaks" on linked plans; never delete fred plans automatically.
7) Tests: TP + fred merge without duplicates; Plan it fills the calculator; "Forecast changed" thresholds; changes-sheet values; Use vs Keep; typical-weather label; moved/removed TP workouts.
Done: Upcoming on Plan (TrainingPeaks workouts and planned rides, next 10 days): Plan it, open, Move/Delete, weather re-checks with See changes, typical weather past 10 days (log in QUEUE_LOG.md).

## 45 · DONE · My stack: supplements & medications, a reference list (Account › Health) (PDF B)
1) Account (tap M) gets a HEALTH group: "My stack" (summary "18 supplements · 2 meds") and "Injuries & sickness" (opens those Journal notes; summary "1 still going"). Account & data, Connections and Settings move into an ACCOUNT group below. The old Medications row moves into My stack.
2) My stack page: header "‹ Account · My stack · + Add"; buttons "Scan a barcode" and "Import from Excel". Grouped list by when: Morning · Night · Food habits · Medications · As needed (with counts). Each row: name (bold), optional grey line ("for: …" notes, "not weekends", "dose not set"), dose on the right. Paused items greyed with "paused".
3) Medications hidden by default: one row "N prescriptions · Hidden on screen · tap to show".
4) Add/edit: Supplement or Medication · Name · Dose (amount + unit, or "not set" with an optional target range) · When (Morning / Night / Daily at a time / Some days, e.g. not weekends / Before training: which sessions, how long before / As needed) · Paused switch · Notes ("what it's for") · Caffeine in it (mg) + "Count toward caffeine in plans".
5) Caffeine tie-in only: a pre-training item with caffeine shows in that plan's caffeine list ("Caffeine pill · your stack · 200 mg · 45 min before") and counts toward the caffeine limit. Nothing else in the stack affects plans.
6) Import from Excel: read a sheet with columns like Supplement / Dosage / Time / notes (e.g. the "Pills" sheet). Map Time → When; Dosage → Dose ("NONE" → paused); ranges in the name like "Curcumin (500-1000mg/day)" → name "Curcumin", target range, dose not set; notes → "for:" line. Preview everything before saving; items that look like prescriptions go to Medications for the athlete to confirm.
7) Footer: "fred only keeps track. It doesn't check doses or interactions; ask your doctor or pharmacist. Private to you, never sent to AI." Included in Back up / Restore; never shared.
8) A reference list only: no reminders, no notifications, no daily tick-offs, and nothing from the stack appears in the Journal.
9) Tests: grouping and counts; hidden medications; add/edit/pause; some-days schedules; caffeine tie-in; Excel import mapping and preview with the Pills sheet; backup includes the stack.
Done: My stack: supplements and medications in Account › Health (grouped by when, editor, Excel import with preview, caffeine tie-in, backup) (log in QUEUE_LOG.md).

## 46 · DONE · Barcode scanning (stack + fueling products) (PDF C)
1) Scanner: camera barcode reading inside the app, using the browser's BarcodeDetector where it works and a free open-source decoder (zxing-wasm) everywhere else, so it works on iPhone. "Type it instead" always available.
2) Lookups (free sources, in this order, results cached):
- Supplements: NIH Dietary Supplement Label Database (DSLD) API. First check whether it can be searched by UPC; if not, get the product name from the barcode via Open Food Facts / USDA, then search DSLD by name and let the athlete pick.
- Medications (OTC boxes): openFDA NDC Directory (free API key for the higher daily limit), matching the NDC inside the UPC.
- Fueling products (gels, drink mixes, chews, sports drinks): Open Food Facts and USDA FoodData Central (branded foods, by GTIN/UPC) for serving size, carbs, sodium, caffeine.
3) "Found it" screen: name, brand, form, label contents, and the source with the barcode; the athlete confirms dose/when (stack) or serving values (products) before saving. Show "Always check this against your own label."
4) "Not found": explain (pharmacy bottles often carry the pharmacy's own code), let the athlete add it by hand, and remember that barcode for next time on this account.
5) Entry points: My stack "Scan a barcode" and Settings › Products "+ Add" → "Scan".
6) Show the source name on each scanned item and follow each database's terms (e.g. Open Food Facts attribution). Never send scans to AI.
7) Tests: scanner fallback on iPhone Safari; each source with a known barcode; not-found path; saved manual barcode; a scanned product fills carbs per serving correctly (never treating powder grams as carbs).
Done: Barcode scanning: Scan a barcode in My stack and the product editor (camera, BarcodeDetector or zxing-wasm), lookups in DSLD, openFDA, Open Food Facts and USDA, Found it / Not found, cache; only the number leaves the device (log in QUEUE_LOG.md).

<!-- 2026-10-05 round, part 3 (docs/design/fred-round_2026-10-05_v3.pdf, pages A–G; the PDF is the source of truth for LOOK; names and numbers are sample data). -->

## 47 · DONE · Fixes: Sessions label, note form, run-mode buttons, Kona missing, Neversecond C30+ and S200 (PDF A, B, C)
1) Journal wording: replace "Rides" with "Sessions" everywhere in the Journal (filter: All · Sessions · Notes; count: "SESSIONS · N"; empty states; generic Copy text). Ride- or run-specific screens keep their own words.
2) New note form: every input's text left-aligned and vertically centered (including the date); "still going" → "Still going" (sentence case for all labels); Body area = one row with two pickers side by side (area ⌄ | side ⌄); How bad = one-row segmented control (Minor · Train around it · Can't train) that fits at 320px without wrapping.
3) Run mode (dark theme): "Plan it" and every light button use the theme's button colors (background #B3A9FF, text #15121F); check all buttons, chips and links on dark for WCAG AA contrast. Upcoming shows only workouts for the current sport, with a sport icon and "Showing runs. Switch to 🚴 Ride to see rides." (and the reverse). Wording "tap to swap for this run", tile sub-labels "this run". The Advanced settings summary shows run items (caffeine, carry), never the bike name.
4) News › Racing: the IRONMAN World Championship (Kona, Sat Oct 10, 2026, men and women the same day) is missing from the next 10 days. Find why (IRONMAN events aren't in the World Triathlon API); add a maintained pro-race calendar file (pro-races.json: name, series, date, place, official links) merged with the API events so IRONMAN, 70.3, T100 and WTCS races always appear. Add Kona now with "Start lists ↗" to the official IRONMAN page. Re-check the still-empty Standings (Pro Series, T100, WTCS) and log what's failing.
5) Products:
- Gels: "Neversecond C30+ Energy Gel (caffeine)": 60 ml, 30 g carbs, 200 mg sodium, 75 mg caffeine per gel (Cola, Berry, Espresso; note "check your packet; espresso may differ").
- Electrolytes: "Neversecond S200 Sodium Booster": liquid, 200 mg sodium per capful, 0 g carbs, 0 kcal; unit "capful", whole capfuls only, mixed into bottles as a sodium top-off; recipe line "S200 Sodium Booster ···· N capfuls · {N×200} mg".
Mark both NEW. Add both to the answer-sheet product fixtures (capfuls whole; sodium = capfuls × 200 mg; C30+ caffeine counts toward the limit).
6) Tests: Sessions wording; note form layout at 320–430px and larger text; button contrast in run mode; sport-filtered Upcoming; Kona appears in the 10-day window from Oct 1–10, 2026; both products in plans.
Done: 2026-10-05. Journal says Sessions; the note form tidied; run mode uses the theme's button colours and Upcoming shows this sport only; Kona shows from a maintained pro-race calendar (data/pro-races.json); Neversecond C30+ and S200 (NEW) with answer-sheet fixtures. See QUEUE_LOG.md.

## 48 · DONE · Remove the TP line from the Ride card; TrainingPeaks workout details, fully expanded (PDF D)
1) Remove the TrainingPeaks suggestion line ("TP · Tomorrow's planned ride … · Use") from the blue Ride card; Upcoming under the calculator replaces it.
2) In Upcoming, each TrainingPeaks title shows a small › and opens a detail sheet; "Plan it" still plans directly.
3) Detail sheet (TrainingPeaks calendar feed data only): "Close" and "Open TrainingPeaks ↗" (opens the TP calendar; the feed has no per-workout link); TP badge, sport icon + workout type, date (and start time if present); title without the "Bike:" prefix; chips "Planned h:mm" / "Planned distance" (or "No planned time in TP" / "No distance set") and "suggested: {effort}"; for completed workouts, actual time, distance, speed/pace.
4) Description ALWAYS fully shown, nothing collapsed: lines starting with a duration or repeat ("10'", "3x(…)", "4x 15 min…", "50 min") become step rows under WORKOUT with the amount in bold; "+++" lines are section breaks; all other text (including repeated plan notes) appears in full under "NOTES FROM YOUR PLAN". Keep the coach's wording exactly.
5) One "Plan it" button. No two-version cards: workouts with alternatives ("5:30 Z2 OR 3:10…") show the full description and one Plan it; the athlete sets the time.
6) Effort: TrainingPeaks sends no intensity, so fred suggests one from the words (Z1/recovery/easy → Recovery; Z2/endurance/aerobic → Steady; intervals/threshold/VO2/tempo/hills/% of FTP above 80 → Hard), shown as "suggested" in the sheet and the calculator for the athlete to confirm.
7) Tests: TP line gone; parsing on the real feed's workouts (steps, sections, full notes); missing planned time; effort suggestions; completed workouts show actuals.
Done: 2026-10-05. The Ride card's TP line is gone; a TrainingPeaks workout in Upcoming opens its details, fully expanded (steps, sections, notes word for word), with a suggested effort and one Plan it. See QUEUE_LOG.md.

## 49 · DONE · Plan rides hour by hour when the weather changes (PDF E)
1) First, report in QUEUE_LOG.md which temperature the engine uses today (start, average, high, or other).
2) Use the hourly forecast for the ride's window at the ride's location. For each hour (last partial hour pro-rated), fluid/hr = the sweat grid value for that hour's temperature (and dew point) and effort, blended as in the sweat-rate item; personal fluid floor/ceiling apply per hour. Sodium/hr follows each hour's fluid.
3) Carbs/hr stay constant. Bottle strength stays constant (one recipe for mixed bottles); gels fill each hour's carb gap, whole gels only, no two within 15 min.
4) Bottles and refills follow the hourly fluid; bottle windows and refill times come from the cumulative fluid curve.
5) Results: top card shows "52→80°" when the spread is 8°F or more; a "YOUR RIDE WARMS UP" (or "COOLS DOWN") card with the temperature line and fluid oz/hr bars per hour; an "HOUR BY HOUR" list (time · °F · oz · gels). Under 8°F spread, keep today's single-temperature view.
6) Clothing: unchanged (based on the start temperature). Never suggest when to take layers off or add them during the ride.
7) Answer sheet: add a warming ride (52→80°F over 5:30) and a cooling ride; per-hour fluid matches the grid, total = sum of hours, carbs/hr constant, gels whole, floor/ceiling hold every hour.
8) Tests: spread thresholds; partial last hour; hourly fluid and sodium; gel taper; bottle windows; no in-ride clothing advice anywhere.
Done: 2026-10-05. A ride whose forecast moves 8 °F or more is planned hour by hour (fluid, sodium, gels, refills per hour; "Your ride warms up" card and HOUR BY HOUR list; no in-ride layer advice); answer sheet rules R4b/R6b/R7b/A12 and rides g48–g52. The temperature report is in QUEUE_LOG.md.

## 50 · DONE · Fix: Fluid limits rows open the same editor (PDF F)
1) Bug: "Lowest fluid I'll plan" and "Highest fluid I'll plan" open the same editor. Fix the cause (shared state or handler); log it in QUEUE_LOG.md.
2) Both rows open one "Fluid limits" sheet (Cancel · Fluid limits · Done) with two boxes, each with − / + (1 oz steps), the value in oz/hr, a "No limit" switch and one grey explanation line. The box for the tapped row is highlighted (blue border) and scrolled into view.
3) Validation: highest ≥ lowest + 4 oz/hr; if a change breaks that, move the other value and show an amber note saying what changed. Never save crossed limits. Cancel discards both changes.
4) Under the boxes: "Your sweat grid runs {min}–{max} oz/hr. Limits apply after it."
5) Settings rows show "20 oz/hr" / "No limit" after saving.
6) Tests: each row highlights the right box; values save independently; No limit; the 4 oz gap rule; Cancel; values used by the planner and the answer sheet.
Done: 2026-10-05. Cause logged (both rows shared one sheet, nothing marked the tapped row, every keystroke saved). One Fluid limits sheet (Cancel · Done), −/+ and No limit per box, the tapped row highlighted, 4 oz/hr apart with an amber note, saved on Done only. See QUEUE_LOG.md.

## 51 · DONE · Move HEALTH into the main Settings page (PDF G)
1) The HEALTH group (teal) moves from the Account page into the main Settings list, directly after FUELING: "My stack" ("18 supplements · 2 meds") and "Injuries & sickness" ("1 still going").
2) My stack's back button reads "‹ Settings". Search finds both rows ("stack", "supplement", "medication", "injury", "sick").
3) The Account page keeps only account items (Account & data, Connections); remove HEALTH from it.
4) Main Settings order: Search · FUELING · HEALTH · GEAR · ADVANCED · ACCOUNT.
5) Tests: HEALTH appears once, after Fueling; both rows open the right pages; back navigation; search.
Done: 2026-10-05. HEALTH (My stack, Injuries & sickness) is on the main Settings list after Fueling; order Search · Fueling · Health · Gear · Advanced · Account; the Account page keeps Account & data and Connections; My stack's back reads ‹ Settings. See QUEUE_LOG.md.

## 52 · DONE · Ride-day plan: bottles by start time, whole gels per hour, caffeine timed (PDF A, 2026-10-06)
1) Engine:
   - Carbs/hr stay at the target every hour (85 g in the sample). Fluid/hr comes from the 3 × 3 sweat grid for each hour's forecast temperature and the ride's effort (blended between bands, floor/ceiling last). Sodium follows fluid.
   - Bottle start times come from the cumulative fluid curve: a new bottle starts where the previous one runs out. Rounding: a start (or a stop) within 5 minutes of a whole hour is planned and shown at that hour (2:55 → 3:00, 5:05 → 5:00); other starts keep 5-minute precision (1:30, 2:25). The bottles' carbs adjust for the shifted stretch.
   - Gels are whole numbers per clock hour of the ride (last partial hour pro-rated), not at exact minutes for plain gels.
   - Each bottle's carbs = its stretch's carb target minus the gels in that stretch; its strength is set per bottle to land that, never above the strength limit. If a bottle would exceed the limit, that hour gets one more gel. Each hour's carbs land within ±5 g of the target.
   - Caffeine gels get specific times: spread evenly from the athlete's "Caffeine from" time to ride end minus 60 minutes (never later), at least 45 minutes apart, within the caffeine limit; each is counted in its hour's gel number. If the window can't fit them, drop the extra and note it in the Details.
2) Results › BOTTLES · START TIMES: one row per bottle (and refill): ride time large ("1:30"), clock time under it, the forecast temperature at that moment as a thermometer tag (blue under 60°F, amber 60–71°F, red 72°F and up), bottle icon (numbered, dashed outline for refills), size, recipe ("70 g · 6.9%"), tick box. Stops appear in order as a slim dashed divider row, "⛽ stop 4:00 · refill 1 L × 2", never a solid block. No explanatory text above or below the list.
3) Results › GELS PER HOUR: hour tiles (Hr 1 … last ½) with gel icons and the count; plain gels orange (#E4572E), caffeine gels dark brown (#5A3A1B) with a "C" and "C at 2:30" under their tile; legend in the card header ("6 gels · ■ plain · ■ caffeine"). No sentence under the tiles.
4) No labels block, no Garmin line and no grey guidance on this page. Guidance (hourly Eat alert on the Edge, "plain gels any time in the hour", caffeine timing) lives on The science / help page only.
5) Advanced settings: a switch "Same recipe in every bottle" (default off); when on, all mixed bottles share one strength and gels per hour absorb the difference (still whole, caffeine timing unchanged).
6) The exact-minute gel timeline (During the ride) stays further down for those who want it; Copy text uses the start-time and gels-per-hour format, with caffeine times.
7) Answer sheet: whole gels per hour; each bottle's carbs = stretch target − gels; every strength ≤ limit; per-hour carbs within ±5 g; hour rounding within 5 minutes; no caffeine gel in the last 60 minutes; caffeine spacing ≥ 45 min; caffeine total within the limit; totals add up; both switch states.
8) Tests: Saturday's warming ride (52→80°, 5:30, caffeine from 2:00, 2 caffeine gels) gives bottle starts 0:00 · 1:30 · 3:00 · 4:00 · 5:00 with a stop divider at 4:00, a 2-1-1-1-1-0 gel pattern with caffeine at about 2:30 and 4:00, temperature tags on every row; the same-recipe switch; Copy text; no grey text on the page.
Done: 2026-10-05. Bottles · start times (clock, forecast tag, numbered bottles, dashed refills and stop divider) and Gels per hour (whole gels, caffeine at its own times) on Results; each bottle its own strength (its stretch's carbs less its gels, never over the limit), each hour within ±5 g where whole gels allow; Same recipe in every bottle switch; Copy by start time and gels per hour; guidance on The science; answer sheet R18 + A13, J15/J16, golden g53–g56. The PDF's 2-1-1-1-1-0 needs one recipe (with each bottle its own strength the ride gives 2-2-2-1-1-0); see QUEUE_LOG.md.

## 53 · DONE · IRONMAN standings and race calendar from ironman.com (approved scope)
1) docs/LEGAL.md: record the approval: "IRONMAN has approved fred reading ironman.com for (a) IRONMAN Pro Series standings and (b) the upcoming race calendar. Nothing else on ironman.com is read (no results pages, athlete pages, course or aid-station pages, photos). Approved {date}, by {name}, see {email}." Mark paste in the email text. Remove the old "never scrape ironman.com" guardrail from NEWS.md only for these two things; keep it for everything else and for T100 (PTO) and every other site.
2) Fetch rules: runs only in the GitHub Actions news jobs (ironman.com is blocked from the dev sandbox), at most once a day for the calendar and once a day on race weeks for standings (plus the existing news-results run on Sunday/Monday); a User-Agent that names fred and a contact email; stop and log if a page returns an error or a block; cache the last good copy and keep serving it.
3) Standings: Pro Series men and women, full table (rank, athlete, country, points, races counted), with "Standings: IRONMAN Pro Series ↗" attribution and the official link; drop the two-sources rule for Pro Series only. Show "updated {date}" and a top-10 by default with "Full standings".
4) Calendar: every upcoming IRONMAN and IRONMAN 70.3 event (name, date, place, series flags such as Pro Series / World Championship, official race page link) merged into the race list; `data/pro-races.json` keeps only hand-entered T100 and other races and never duplicates an ironman.com entry (match on name + date). "This weekend / next 10 days" uses the merged list.
5) Never pass any of this data to AI; attribution on every screen that shows it; News affiliation disclaimer unchanged.
6) Tests (news pipeline): parser on saved copies of the two pages (fixtures), failure and block handling keeps the last good data, de-duplication against pro-races.json, attribution present, no other ironman.com URL is ever fetched (allow-list test).
Note (2026-10-05): item 53's text arrived a second time with `docs/design/fred-round_2026-10-06_v2.pdf` (A · Upcoming collapses while
planning, B · Concentration caps in Settings by heat stress, C · Sweat grid rows Cold · Moderate · Hot by heat stress). The text was item
53's again, so nothing new was queued; A–C wait for their item text.
Done: 2026-10-06. ironman.com's two approved pages (Pro Series standings, race calendar) read only in GitHub Actions, once a day (standings: race weeks + results runs), allow-list enforced in the fetcher, error or block stops and keeps the last good copy (data/ironman.json); Pro Series full table (top 10 + Full standings, Updated · Standings: IRONMAN Pro Series ↗), every IRONMAN / 70.3 race in the race list with flags, credited on every screen; never to the AI; docs/LEGAL.md (placeholders) and docs/NEWS.md. Real pages checked by the first Actions run; see QUEUE_LOG.md.

## 54 · DONE · Why each bottle is what it is; Cold is 55 °F and lower (chat, 2026-10-06)
From the owner in chat, with the mockups agreed there:
1) Each bottle row on Results says why: how long it is drunk over, its oz/hr and its g carbs/hr. A plain water bottle is sipped through the
   whole ride: its ounces ÷ the ride's time, and that share is in the math (the mixed bottles carry the rest of each hour's fluid).
2) A "Why · hour by hour" card under Gels per hour: each hour's carbs as drink + gels against the target, feels-like, fluid (water + mix)
   and sodium, with where the fluid comes from (the sweat grid, the blend between its rows, the plain water's even share).
3) The oz/hr come from the sweat rate 3 × 3 grid. "Cold is 55 and lower": the Cold box counts fully at 55 °F and below, then blends into
   Mild by 62 °F (Mild and Hot as before).
4) Fix: a refill bottle got 3 g of carbs (0.4%) on a warming ride with Cold · Steady 20 and one plain water bottle, leaving hour 4 at 2 g
   from the bottles and its sodium at 393 mg.
Done: Why each bottle is what it is: a why line on each bottle, the Why · hour by hour card (carbs drink + gels vs target, feels-like, fluid water + mix, sodium; where the fluid comes from), plain water sipped over the whole ride; Cold is 55 °F and lower; the ride-day plan keeps the bottles' carbs (gel-free tail with the hour before; over-strength as any, then half gels). Full kit green; npm test 1395 pass, 0 fail; cache v79.

## 55 · DONE · Copy for troubleshooting (chat, 2026-10-06)
From the owner in chat: "add a button down there, copy for troubleshooting, and I want everything and I mean everything in that results copy
clipboard thing so that you can truly understand everything under the hood". Kept from the standing rules: medications and the stack never
go to AI, so they are left out of it.
Done: Copy for troubleshooting on Results: the screen as text and everything under the hood as JSON; medications and the stack left out. Full kit green; npm test 1395 pass, 0 fail; cache v80.

## 56 · DONE · Fueling math: hour by hour, per-bottle caps, gels, sodium (supersedes this morning's per-bottle cap correction where they overlap)
GOLDEN RIDE (build it as a fixture; numbers from the Oct 6 troubleshooting copy, fred-shell-v80): 5:30, Steady 85 g/hr, start 8:00 AM,
Carmel IN, Sat Oct 10. WBGT by hour: 53.8, 57.5, 62.2, 66.4, 70.3, 73.1 (last ½ hour). Sweat grid: cold Steady 20 oz/hr (Mark's own);
moderate Steady = fred's default (27.1 in the copy). Sodium 1,000 mg/L. TT bike, 3 cages, 2 big. 1 plain water bottle, 28 oz. Bottles owned:
1 L × 4, 28 oz × 9. Gel: Neversecond C30 (30 g, 200 mg Na); caffeine C30+ × 2. Mix: C90 (90 g carbs per 94 g, 200 mg Na). Top-up: S200
capfuls (200 mg, whole). Rounding: nearest. Caps: Hot 3 · Moderate 6 · Cold 8.
A) FLUID BY HOUR, AND THE OVERRIDE
1. Each hour's fluid = the sweat grid value for that hour's heat band × effort (Mark's own number if set, else fred's default). Golden ride,
   override off: 20, 20, 27, 27, 27, 13.5 (last ½) = 134.5 oz.
2. A fluid override still wins when set, but it must be obvious and one tap to drop: Results line "Fluid: your override, 24 oz/hr · Use my
   sweat grid" (tap clears it for this ride). In Adjust this ride, the fluid control shows "fred's grid: 20–27 oz/hr today" as the default
   choice.
3. A bottle lasts as long as its fluid lasts at those hourly rates (a 1 L in cold hours lasts longer), so start times and the refill move
   with it.
B) CAP EACH BOTTLE BY ITS OWN HOURS
1. A carb bottle's cap = the cap of the warmest hour in which it is drunk for 30 minutes or more (WBGT bands from Settings: Cold → coldPct,
   Moderate → modPct, Hot → hotPct). A short last bottle with no 30-minute hour uses the hour it's mostly in. Never the ride average. Golden
   ride: first 1 L (8:00 to about 10:15) counts the 8 and 9 o'clock hours only → Cold → 8%; every later bottle → Moderate → 6%.
2. Settings → Advanced → Concentration caps: allow Cold up to 12% (default stays 8), Moderate up to 8, Hot up to 6. The science page gets the
   sentences in F3.
C) GELS PER HOUR, NOT PER RIDE
1. For each full hour: bottle carbs at cap = that hour's cap × that hour's mix fluid (plain water excluded). Gels for the hour = (target −
   that) ÷ 30, rounded nearest (per Settings), minimum 0. The bottle then carries target − 30 × gels, never above its cap. An hour may come up
   to half a gel (15 g) short; no hour may exceed 90 g (bottle + gels). If it would, drop a gel.
2. A bottle's carbs = the bottle carbs of the hours it covers, prorated by minutes; mix grams follow from that.
3. Remove the ride-level gel count and both "+1" bumps (the cap bump and the plain-water bump). The ride total is whatever the hours add up
   to; show it as before.
4. Golden ride, Cold cap 8: 2 gels every full hour, 10 total; bottles carry 25 g/hr → first 1 L about 5.7%, later bottles about 3.9%, last
   bottle 6%. Golden ride, Cold cap 12: 1 gel in hours 1–2 (bottle at cap, about 53 g/hr), 2 in hours 3–5 → 8 gels.
D) THE LAST 30 MINUTES
1. No gel in the last 30 min (as now). Its bottle sits at its cap and the rest is a planned shortfall, never pushed into the hour before.
   Results says, as a fact: "No gel in the last 30 min, so the last half hour is about 23 g under. That's planned." Golden ride: 85 g every
   full hour, about 20 g in the last half.
E) SODIUM FOLLOWS FLUID, BOTTLE BY BOTTLE
1. Each carb bottle's sodium target = sodium concentration (mg/L) × that bottle's fluid in L, minus the mix's sodium and the gels taken while
   that bottle is in use; top up with whole capfuls/tablets/pinches. Plain water bottles carry nothing, but their fluid counts toward each
   hour's liters. Golden ride: about 590 mg/hr in the cold hours, about 800 in the warm ones; ride total still ≈ 1,000 mg/L × total liters.
F) COPY
1. Remove the Results note "Suggested ≤ X% today leaves no room for carb powder…" everywhere.
2. "How we calculated this" and "Why these numbers" state the real rules: fluid by hour from the grid; cap per bottle by its warmest
   30-minute hour; gels per hour rounded nearest, bottle fills to its cap; no hour over 90 g; last 30 min gel-free and short on purpose. Drop
   the "8% hard max" wording.
3. The science → Bottle strength, add: "Your gut sees the total: carbs divided by all the fluid you drink that hour, gels included. Bottle
   strength caps are about moving fluid out of the stomach quickly, which matters most in the heat. In cool hours a stronger bottle is
   fine." Facts, no advice.
G) TESTS (answer sheet; everything existing still passes)
1. Golden ride, override off: fluid 20/20/27/27/27/13.5; first bottle cap 8%, others 6%; 10 gels; hours 1–5 = 85 ± 2 g; last ½ ≈ 20 g; no
   hour > 90 g; each bottle's sodium within one capful of 1,000 mg/L × its liters.
2. Golden ride, override 24 on: flat 24 oz/hr; Results shows the override line with the clear tap.
3. Golden ride, Cold cap 12: 8 gels; hour 1 bottle at 12%.
4. Regression: a plain water bottle never adds a gel while every bottle is at or under its cap.
5. Property test, 2,000 random rides: no hour > 90 g; every bottle ≤ its cap; ride carbs within one gel (30 g) of target, not counting the
   planned last-30-min shortfall.
6. Settings: Cold cap accepts 8–12 and the engine uses it per bottle.
Bump the cache name; the answer sheet gates the deploy.
Done: Fluid by hour from each hour's heat band (no blending), each bottle capped by its warmest 30-minute hour, gels per hour from the bottle at its cap, no hour over 90 g, the gel-free last 30 min short on purpose and said, sodium per bottle; override line with Use my sweat grid; caps Cold 12 / Moderate 8 / Hot 6; answer sheet R19 + A14 + G10 with the item's golden ride; cache v81.

## 57 · DONE · Adjustments use the per-hour engine; last gel allowed 30 min before the finish
1) Every ride adjustment (pinned carbs total, +N gels, pinned concentration, same recipe) runs through the per-hour engine. Remove the old
   whole-ride path. A carb pin or +N gels raises the hours that have room (bottle under its cap, hour under 90 g), one gel per hour at a
   time, most room first. No hour over 90 g; no hour gets 3 gels while another full hour has 1.
2) Last gel: allowed up to 30 minutes before the finish, inclusive; nothing after. Gel windows end at finish − 30, so a final partial hour
   can take one gel at its start when its target needs it (5:30 ride: a gel at 5:00). Nearest rounding as elsewhere.
3) Golden ride (sweat grid, no pin, Cold cap 8): 11 gels, 2 in each full hour and 1 at 5:00; 85 g every full hour and 42.5 in the last
   half; first 28 oz bottle about 5.7%, later bottles about 4.5%; no shortfall line.
4) Adjust: never offer "Add N gels" for the last-30-minute gap. If a pin asks for more than the caps allow, say which hours are at 90 and
   stop there.
5) Tests: golden ride as in 3; golden ride pinned to 500 g → extra gels land in hours with room, no hour over 90, no 3-and-1 split; a 5:00
   ride's last gel is at 4:30, a 5:20 ride's at 4:50; property test over 2,000 rides: no gel later than finish − 30 and no hour over 90,
   with and without pins.
Done: Every adjustment (carb pin, gels pin, strength or mix pin, same recipe) plans hour by hour; a pin the hours can't take stops at 90 g an hour and says which hours; the last gel may go at finish − 30 (5:30 → 5:00, 5:00 → 4:30, 5:20 → 4:50); golden ride 11 gels, 85 g every full hour, 42.5 in the last half, no shortfall line; no "Add N gels" for the last 30 min; same recipe is one recipe, salt included. Cache v82.

## 58 · DONE · Results clean-up: fewer words, weather first, stops out
1) Bottles · start times: drop the clock time under each bottle's ride time. Keep the ride time and the temperature. Copy-for-coach text
   unchanged.
2) WHY · hour by hour: remove the two paragraphs above the table (the sweat-grid sentence and the plain-water sentence) and the paragraph
   below it ("Carbs aim for 85 g/hr… over the ride"). In their place, one extra row in the table under FEELS, each hour's band and cap:
   "Cold · 8%", "Mod · 6%", "Hot · 3%". The plain-water split stays as the "5+19" already in the FLUID row. Nothing else explains the table.
3) Remove the "Your ride warms up" box.
4) Move the weather box above Bottles · start times. Order: headline stats → Adjust this ride → Weather → Bottles → Gels per hour → Why ·
   hour by hour → Mix & pack → Gels → Closet → During the ride → Nutrition totals → Details.
5) Stops, out (rides). Remove: the Stops row and sheet on the Plan card; the stops settings (by time or distance, water, baggies, aid);
   "refill at 3:25" in the Results header; the "stop 3:25 · refill 28 oz × 2" rows; "AT THE REFILL" in Details (it becomes one bottle list
   by start time); "Refill 2 bottles from your 2 baggies" in During the ride; "Baggie for the refill" and "Water at the refill" in Mix &
   pack; the stop/refill text in the coach copy. Bottles keep their start times and recipes. When the ride needs more bottles than the bike
   has cages, the extra ones are listed by start time exactly like the others, and the summary says "3 on the bike · 2 more along the
   way". No advice about where they come from. Old journal entries that saved stops still open; the stop rows just don't show. Run aid
   stations untouched.
6) Last gel, confirming the rule already queued: allowed up to 30 minutes before the finish, inclusive; never later.
7) Tests, golden ride: no clock times in bottle rows; no paragraphs in Why, band/cap row present; no "warms up" box; weather above
   bottles; the words stop, refill and baggie appear nowhere on Results, Details, During the ride or the coach copy; bottles 4 and 5 still
   listed with start times and recipes; "3 on the bike · 2 more along the way". Stop-related tests deleted, not skipped; everything else
   still passes.
Done: Bottles show the ride time and temperature only; Why · hour by hour is the table with a Cap row ("Cold · 8%") and no sentences; no "Your ride warms up" box; Weather above Bottles; rides have no stops (no Stops row or sheet, pocket bottle or water refill; "3 on the bike · 2 more along the way"; no stop, refill or baggie on Results, Details, During the ride or the coach copy); the last gel up to the finish − 30. Cache v83.

## 59 · DONE · Bottles: sizes, part-fills, and a BOTTLE row in the hour table (fred round, Oct 7, TODO 1)
Need = the ride's total mix fluid (the hourly mix added up). Bottles come from My bottles. The first bottles ride in the cages, with at most
as many 1 L as the bike has big cages; later ones are "along the way" and can be any size owned. Hourly drinking stays at the sweat grid: a
bigger bottle just lasts longer and the next one starts later. Never plan more than the grid + 2 oz/hr in any hour.
Pick, in this order:
1) Full bottles whose total lands within 4 oz UNDER the need (never over). Fewest bottles, then closest to the need, 1 L before 28 oz where
   the cages allow.
2) Otherwise full bottles plus one part-filled LAST bottle that makes the total exact, if the part is at least a third of that bottle
   (about 10 oz on a 28, 11 on a 1 L).
3) If the leftover is smaller than a third: swap the bottle right before it from 28 oz to 1 L (then the one before that, and so on) until
   the total is within 4 oz under the need or just over it. If just over, part-fill the last bottle to make it exact.
4) Only if no swap is possible (no 1 L owned, or the cages won't take one): part-fill the small leftover anyway and say "small fill: no 1 L
   to swap in."
Carbs: each bottle's carbs follow its hours; a part-filled bottle's cap uses its fill volume. Nutrition totals show the fluid actually
planned and, when under, "(N oz under your grid)". Results shows fills: "1 L · fill to 32 oz". Start times, "N on the bike · N more along
the way", Mix & pack and the coach copy all show real sizes and fills.
WHY · hour by hour: add a "BOTTLE" row under CARBS with the strength of the bottle in hand that hour ("5.8%"; "5.8 → 4.5%" when it changes
during the hour). The plain water bottle never appears there.
Tests (28 oz and 1 L owned; bike with 3 cages, 2 big):
- need 128 → 1 L, 1 L, 28, 1 L filled to 32 oz: 4 bottles, exact
- need 96 → 1 L, 1 L, 28: exact
- need 70 → 1 L, 1 L: 68 oz, 2 under
- need 75 → 1 L, 28, 28 filled to 13 oz
- need 130 → 1 L, 1 L, 28, 1 L: 129.6, within 4 under
- only 28 oz owned, need 100 → 28, 28, 28, 28 filled to 16 oz
- only 28 oz owned, need 92 → 28, 28, 28, 28 filled to 8 oz with the small-fill note
- the BOTTLE row matches the bottle list hour by hour
- property test, 2,000 rides: never more than 4 oz under the need; never over the grid + 2 oz/hr in any hour; never more 1 L on the bike
  than big cages; part-fills below a third only with the note. All existing tests pass.
Done: Done Oct 7: bottles picked by R21 (full within 4 oz under, else one part-filled last bottle; cages first, the rest along the way); fills, the small-fill note, the BOTTLE row; answer sheet R21/A15; cache v84.

## 60 · DONE · Hour share cap uses the bottle's real drinking rate (fred round, Oct 7, TODO 2)
1) An hour's bottle carbs are capped at that hour's cap × the fluid actually drunk from the bottle(s) in hand during that hour (its ml/hr ×
   minutes in the hour), not the sweat-grid figure. Each bottle still never exceeds its own cap × its volume.
2) When an hour is short after gel rounding, the bottle in hand fills up to that cap before the hour is left short.
3) Tests: no hour's bottle carbs exceed cap × fluid drunk that hour; no bottle exceeds its cap; all existing tests pass.
Done: Done Oct 7: an hour's bottle carbs capped on the fluid really drunk from the bottles (the last bottle's stretch under the grid when under); A14 checks it; regress baselines refreshed; cache v85.

## 61 · DONE · Ride card: one button for time or distance (fred round, Oct 7, TODO 3)
1) Ride card top row: the sport button (RIDE ⇕) on the left; on the right, ONE "how long" button. Remove the Time | Distance switch and
   the Duration row from the card.
   - Time: clock icon + "5 h 30 m" + ⌄.
   - Distance: route icon + "100 mi · 18 mph", with "about 5 h 33 m" on a second line + ⌄.
   - Run mode: same button in the dark run style; distance shows pace instead of speed ("13.1 mi · 8:30 /mi · about 1 h 51 m").
2) Tapping it opens a "How long" sheet: Cancel · How long · Done, with the Time | Distance switch at the top (remembers the last choice).
   Time = hours and minutes wheels, as today. Distance = miles + average speed wheels (km and km/h in metric), with "Ride time about H h MM
   m" under them. Done applies; Cancel changes nothing.
3) Everything else on the card stays as is: effort, carbs line, location row.
4) Same stored data (mode, duration, distance, speed); a plan saved in Distance mode shows as distance on the button.
5) "Plan it" from Upcoming/TrainingPeaks fills the same button: timed workouts set Time; workouts with a planned distance set Distance.
6) Tests: one button in both modes and no switch on the card; the sheet switches modes and remembers the last one; 100 mi at 18 mph → 5 h
   33 m; run pace math; the second line wraps at 200% text without overflowing; the front page still fits 390×844. All existing tests pass.
Done: Done Oct 7: one how-long button on the ride card (Time, Distance with 'about H h MM m', run with its pace) and the How long sheet (Cancel · How long · Done, Time | Distance on top); Plan it sets Distance; cache v86.

## 62 · DONE · QA pass: tests, rules, copy, design QA (run LAST; report in AUDIT.md) (fred round, Oct 7, TODO 4)
Ground rules: fix bugs, stale words and alignment only. No new features, no math changes beyond the rules below, no design changes that need
a decision; list those under "For Mark". Deploy only if the answer sheet and every test pass.
1) TESTS: run the answer sheet and every test. Fix what fails; note each fix.
2) RULES CHECK (golden ride + 2,000-ride property test, rides and runs): fluid from the sweat grid by hour; override per ride only; each
   bottle capped by its warmest 30-min hour; gels rounded per hour, nearest; no hour over 90 g; no gel later than 30 min before the finish;
   sodium bottle by bottle at mg/L × liters; bottle sizes per TODO 1; no stops, refills or baggies anywhere. Any break = bug.
3) STALE WORDS: search the whole app for old ride-average and stop wording and fix it. Known: "Moderate band by average WBGT", "(48.4 g + 3
   × 40.1 g + 14.6 g)" and any typed mix grams, "today's cap: 6%", "+N gels to stay under", "6% most", "held at it", "÷ 28.0 oz bottles" in
   Details step 1, "refill", "baggie", "stop". Results copy should only describe per-hour, per-bottle math.
4) DESIGN QA: screenshot every screen and sheet at 375, 390 and 430 wide; bike and run looks; text at 100% and 200%. Check: things that
   should be centered are centered; numbers line up in columns; even spacing between cards; nothing clipped, overlapping or scrolling
   sideways; no orphan words; tap targets 44 px or more; WCAG AA contrast; red only for warnings and slower times; same formats everywhere
   (oz, g, %, mg, h m). Fix small misalignments directly. Known: the CAP row wraps "Cold ·" over "8%"; show the band on one line and the %
   under it, no dot.
5) CONSOLE: clear the "ResizeObserver loop" warning that shows up in every copy, and anything else in the console.
6) REPORT: AUDIT.md with what passed, what was fixed (before/after screenshots), and "For Mark" decisions, shortest first. Bump the cache
   name.
Done: QA pass: AUDIT.md (tests, rules check, stale words, design QA at 375/390/430 × 100/200%, console), Cap row band over %, ResizeObserver warning gone, v87

## 63 · DONE · Results: cut the extra words (fred round, Oct 8, from Mark's marked-up screenshots)
TOP CARD: 1) header keeps "Hard · 5:30", no "3 on the bike · 1 more along the way · 1 water bottle"; 2) no "Weather checked just now ·
↻ Update weather" row: the forecast refreshes on its own when Results opens if it's more than an hour old; 3) no "Using your three 1 L
bottles: 3 bottles instead of 4." line; 4) the button reads "Adjust", not "Adjust this ride".
WEATHER: 5) the title is just "WEATHER" (no "· Carmel, IN · 8:00 AM – 1:30 PM"); 6) the second line ends at the WBGT: "Feels 65° · WBGT
63°" (no "· Moderate band"); 7) no "Changed your plan: Moderate band → bottles ≤ 6%" line.
BOTTLES · START TIMES: 8) each bottle row reads "19 oz/hr · 30 g carbs/hr · 6% cap" (no "drink over 1:45", no "from hr 2").
GELS PER HOUR: 9) no gel count in the header ("11 gels ·"), keep the plain / caffeine key; 10) no "C at 2:00" / "C at 3:30" under the
tiles (the C on the gel icon says it).
MIX & PACK: 11) no "1 plain water bottle sipped all ride · mixed bottles carry all carbs and sodium · +1 gel for the carbs the plain water
doesn't carry"; 12) no "Carb bottles mix to 5.3%, 5.5% and 5.8%."
RULE FROM HERE ON: 13) Results shows numbers and short labels. No sentence that explains what the numbers already show; explanations live
in Details. Warnings and anything that changes what the rider does stay. Apply this to the rest of Results and run looks too, and list
every extra cut in AUDIT.md so Mark can bring any back.
TESTS: 14) golden ride and a Hard 5:30: none of the removed strings on Results; Details unchanged; all existing tests pass. Bump the cache
name.
Done: Results: numbers and short labels (Mark's 12 cuts; the forecast refreshes itself when over an hour old; rule 13 sweep with every extra cut listed in AUDIT.md; Details unchanged word for word), v88

<!-- fred round · Oct 8 (pictures: fred-round_2026-10-08.pdf; TODO N = the page marked TODO N). Work top to bottom; the answer sheet and
all tests pass before each next item. Golden ride: Sat Oct 10, 5:30 Steady, Carmel IN, 8:00 AM, sweat grid on, no pins.
Shared bottle chips (items 64, 65, 67): each carb bottle gets a numbered chip in start order. Colors: ① fred blue #179BCC · ② teal #1E9E9D ·
③ olive #8E9A1F · ④ slate, then repeat. They differ in lightness as well as hue, are never red or orange, and pass 3:1 on white; the number
is always shown, so color is never the only cue. -->

## 64 · DONE · Hour chart: drink colored by bottle (fred round, Oct 8, TODO 1)
1) WHY · hour by hour: the drink part of each hour's bar takes the color of the bottle drunk that hour; when bottles change mid-hour that
   bar's drink part splits side by side by minutes. Gels stay orange.
2) Under the bars: one bracket per bottle spanning exactly its minutes, with its chip and strength ("① 5.6%"). Under the brackets one dotted
   line across the whole ride: "water · sip all ride" (only with plain water).
3) Legend: bottle chips with sizes ("① 1 L ② 1 L ③ 28 oz") plus the gels swatch; no "drink"; no BOTTLE row in the table.
4) Tests: three bottles, three colors; Hour 3's drink splits about 13/47; bracket edges match bottle minutes; the water line shows; chips
   match items 65 and 67; legible at 375 wide and 200% text.
Done: Hour chart: drink colored by bottle; chips, brackets, water line, legend

## 65 · DONE · Bottles · start times: two lines, water rail (fred round, Oct 8, TODO 2)
1) Carb bottles one row each in start order: start time · temperature · numbered bottle (chip color) · two lines · checkbox. Line 1 bold:
   size · strength ("1 L · 5.6%"; part-fill "1 L · 32 oz · 5.6%"). Line 2 muted: "56 g carbs · 15 oz/hr". No cap, no g carbs/hr, no
   drink-over text.
2) Plain water: a dotted vertical rail down the left edge of the carb rows; the water bottle as the LAST row on light grey: grey bottle icon
   · "28 oz water" bold · "sip 5 oz/hr all ride" muted · checkbox; no time or temperature. No water: no rail, no row. Two: two rows, one rail.
3) Run mode: same layout, dark run style.
4) Tests: three carb rows at two lines; no "cap"; water last; the rail spans the carb rows; nothing wraps at 375; at 200% line 2 may wrap
   but never overlaps the checkbox; checkboxes still feed "N of N done".
Done: Bottles · start times: each bottle on two lines ("1 L · 5.6%" / "N g carbs · N oz/hr"), numbered chips in start order, plain water last on grey with a dotted rail beside the carb rows, one tick per bottle shared with Mix & pack (N of N done); the run's flasks in the same rows in the graphite look. Review: 11 fixes. Cache v90.

## 66 · DONE · Weather card: aligned list (fred round, Oct 8, TODO 3)
1) Keep "WEATHER", remove the full-width teal rule; one rounded card like the summary card: white, 1.5 px light-teal border, radius 20, 16 px.
2) Header: sky icon in a soft rounded 56 px square, "58° → 73°" large and light, under it "Cloudy · warming to 73° by 1:30" ("cooling to …";
   within 2°, just the temp and the sky word).
3) Five rows (icon, label left, value right, tabular, thin dividers): Feels like 62° · WBGT 61° · Wind 8 mph [arrow] · gusts 18 · Humidity ·
   dew 44% · 44° · Rain · UV 0% · 3. Rain = the ride's highest hourly chance. Same fields; nothing new computed.
4) Run mode in the dark run style.
5) Tests: no full-width rule; five rows in order; values in one right-aligned column; nothing wraps at 375; at 200% the value drops under
   its label.
Done: Weather card as an aligned list: one rounded card (no full-width teal rule), the sky in a soft square, "58° → 73°" with "Cloudy · warming to 73° by 1:30", five rows (Feels like, WBGT, Wind · gusts, Humidity · dew, Rain · UV) with one right-aligned value column (under the label at large text); Rain the ride's highest hourly chance, the same as Details; the run's card in the graphite look. Review: 8 fixes. Cache v91.

## 67 · DONE · How we calculated this: five stages (fred round, Oct 8, TODO 4)
1) WHAT GOES IN (2×2 chips: Effort, Sweat grid boxes used, Sweat sodium, Weather first → last hour WBGT); five stages down a thin line
   (numbered dot, label, one big answer, one muted line, mini strip): 1 FLUID, HOUR BY HOUR · 2 BOTTLE STRENGTH CAP · 3 GELS FILL THE GAP ·
   4 BOTTLES · 5 SODIUM (capfuls per bottle chips).
2) Every number, unit and product name from the plan (metric when set, the rider's own salt product); nothing typed.
3) The old step text behind "Show the full math" at the bottom; remove "OUR RULE · Spacing is our rule".
4) Run mode: the same five stages using pace hours and the run's carry.
5) Tests: four chips; five stages in order; strips match the hour table; bottle bar widths match minutes; capfuls match Mix & pack; "Show
   the full math" opens the old text; nothing overflows at 375 or 200%.
Done: How we calculated this in five stages: what goes in (effort, the sweat grid's boxes, sweat sodium, weather), then fluid hour by hour, the strength cap, gels fill the gap, the bottles (bars as wide as their minutes) and sodium per bottle; the old steps behind Show the full math, no Our rule tag; the run gets the same stages. Review: 14 fixes. Cache v92.

## 68 · DONE · Remove "During the ride" (fred round, Oct 8, TODO 5)
1) Delete the whole section on Results, bike and run: timeline bar, key and list.
2) Gel times stay on the Gels list and in Details › Gel schedule.
3) Remove its code, collapse state, any Settings toggle and strings; old plans open without it; Save as image and coach copy don't include it.
4) Tests: no "During the ride" on Results; the Gel schedule lists every gel; its tests deleted, not skipped.
Done: During the ride removed entirely (section, code, CSS, its saved open/closed state and its strings; there was no Settings toggle); the gel minutes stay on the Gels list (caffeine) and in Details › Gel schedule, now at the plan's own minutes. Found in the kit: editors no longer pull focus back from a field already chosen. Cache v93.

## 69 · DONE · Plan screen: cut two lines (fred round, Oct 8, TODO 6)
1) Ride card: no "Suggested: Steady" and "tap to confirm"; the line reads "85 g carbs/hr" (the chosen effort's target). A TrainingPeaks
   workout's effort is simply selected, no confirm step.
2) Bottles card: no "1 plain water bottle + fred picks the rest" or its other versions.
3) Same in run mode.
4) Tests: neither string on Plan, bike or run; the carbs line follows the effort; a TrainingPeaks ride opens with its effort selected, no
   prompt.
Done: Plan screen: the effort line is the carb target only ("85 g carbs/hr"; a run's keeps its pace) and follows the effort; a TrainingPeaks workout's effort is simply selected (no Suggested, no tap to confirm); "1 plain water bottle + fred picks the rest" and its other versions removed, and the run Carry card's "fred picks…" line. Cache v94.

## 70 · DONE · "No room for carb powder" note (fred round, Oct 8, TODO 7)
1) Search the whole app for "leaves no room for carb powder" and "Those carbs are in gels"; remove any that remain. Test: neither string
   on any screen.
Done: Neither "leaves no room for carb powder" nor "Those carbs are in gels" is on any screen (the note went in item 56; two code comments reworded); new kit test q70; answer sheet 1,661 pass, 0 fail; full kit passes; cache v95.

## 71 · DONE · Hour table row order (fred round, Oct 9, TODO 1)
1) WHY · hour by hour table rows in this order: CARBS, SODIUM, WATER, TEMP, CAP.
2) FLUID is renamed WATER, sub-label "oz · plain + mix", values unchanged (e.g. 20 over 5+15). FEELS is renamed TEMP; keep the blue
   (cold) and orange (warm) colors.
3) The chart above the table and every number stay the same.
Done: The hour table reads CARBS, SODIUM, WATER ("oz · plain + mix"), TEMP, CAP; FLUID is WATER, FEELS is TEMP (same colours); the chart and every number unchanged (checked against v95); new kit test q71; answer sheet 1,661 pass, 0 fail; full kit passes; cache v96.

## 72 · DONE · "Mix & pack" becomes "Bottles", a mixing grid (fred round, Oct 9, TODO 2)
1) Header "BOTTLES · N OF 4" (N = checked); "Edit bottles" stays on the right.
2) One line under the header: each product's short name and full brand name, from the products actually used ("C90 Neversecond High
   Carb Mix · S200 Neversecond Sodium Booster").
3) Columns = bottles in drinking order; the plain-water bottle is always the last column. Column head: bottle icon with chip number and
   color as on the hour chart (① #179BCC, ② #1E9E9D, ③ #8E9A1F, water grey), the size (1 L / 28 oz), the % (or "water").
4) Rows: C90 · grams (grey dash where none); S200 · capfuls (dash where none); WATER · oz (blue); TAPE · start: a masking-tape chip with
   the start time only ("2:15", "4:00"), a bottle starting at 0:00 gets a dash (bottle ① and the water bottle); LASTS · drink: how long
   each bottle is drunk ("2h 15m", "1h 45m", "1h 30m"; water = the whole ride, "5h 30m"), from the hour chart's start and finish times;
   a row of checkboxes, one per bottle; checking one fills only its checkbox.
5) Remove the old per-bottle rows: long product names on every bottle, "1 capful · 200 mg", the "% · g carbs" pill, "(34 oz)".
Done: Mix & pack is Bottles, a mixing grid: products once on top by short and full name, bottles across in drinking order (plain water last) with chips matching the hour chart, rows per product, Water, Tape (start time), Lasts (from the hour chart), a row of ticks; new kit test q72; answer sheet 1,661 pass, 0 fail; full kit passes; cache v97.

## 73 · DONE · Closet: one row per body zone (fred round, Oct 9, TODO 3)
1) Six rows: Head, Torso, Arms, Hands, Legs, Feet. Each: zone name; a three-step meter (Light / Medium / Thermal) filled to the level; the
   level word; the item; a checkbox. Meter colors: Light #E3EAB8, Medium #A9BA3C, Thermal #5E6C10, empty steps #EBEBEF.
2) Wind layer: a small pill with a wind icon (#4E6378 text on #E6ECF2) after the item: "vest" on the torso, "wind" elsewhere.
3) Header line "Steady · 51° → 73° feels-like", start temp blue, end temp orange. No "Dressed for…", no Top/Arms/Legs sub-labels.
4) Legend at the bottom: Light · Medium · Thermal · Wind layer. Packed rows fade to 45%.
5) Engine: every closet item gets a zone, a level and a wind flag. Today's ride: cap → Head Light; thermal jersey + wind vest → Torso
   Thermal + wind; arm warmers → Arms Medium; full-finger gloves → Hands Light; leg warmers → Legs Medium; toe covers → Feet Light + wind.
   Two items in a zone: both on the one row.
Done: Closet is one row per body zone (Head, Torso, Arms, Hands, Legs, Feet): a three-step meter (Light/Medium/Thermal), the level, the item, a wind pill ("vest" on the torso, "wind" elsewhere), a tick; header "Steady · 51° → 73° feels-like"; legend; packed rows fade; every closet item has a zone, a level and a wind flag; new kit test q73; answer sheet 1,661 pass, 0 fail; full kit passes; cache v98.

## 74 · DONE · "Copy for my coach or food app": the copied text (fred round, Oct 9, TODO 4)
1) Plain text only (no markdown or emoji), in exactly this shape:
   Ride plan · <Day Mon D> / <h:mm> · <effort> · <start>°F → <end>°F / (blank) / Per hour / <g> g carbs · <mg> mg sodium · <oz> oz water /
   (blank) / Total / <g> g carbs · <mg> mg sodium / <oz> oz water · <mg> mg caffeine / (blank) / Products / one line per product with an
   indented line of what it adds: gels "×<count>" (caffeinated and plain on separate lines; "· <mg> mg caffeine" only when there is some),
   the carb mix "<powder g> g" then "<carb g> g carbs · <n> bottles", the sodium booster "×<n> capfuls" then "<mg> mg sodium", "Plain water
   <oz> oz".
2) Full brand and product names from the pantry.
3) Every number matches Nutrition totals exactly (today 468 g carbs, 3,706 mg sodium, 124 oz water, 150 mg caffeine).
Done: Copy for my coach or food app puts plain text on the clipboard: the date and ride line, per hour, totals (the Nutrition totals numbers: 468 g carbs, 3,706 mg sodium, 124 oz water, 150 mg caffeine on the PDF ride), then each product by its full pantry name with what it adds, plain water last; new kit test q74; answer sheet 1,661 pass, 0 fail; full kit passes; cache v99.

## 75 · DONE · Results page: each fact once, new order (fred round, Oct 10)
1) Order inside #results: Weather · Packing (#rNut) · Why · hour by hour · Ride totals (#rRide, rebuilt) · Closet · Details (trimmed) ·
   Copy for troubleshooting; the save bar stays pinned; #upcNote, #rNutWarn and #topStale just above the card they belong to.
2) Bottles becomes Packing: "PACKING · N OF M" (M = bottles + gel types), Edit bottles stays; no brand line, no LASTS row; under the ticks a
   6px grey gap, "GELS · 11" in #E5562E, a row per gel type (icon: plain #E5562E, caffeine #5A3A22 with a white "c"; "×9"; plain/caffeine;
   a muted line from the gel schedule; a tick that counts toward N). Remove #rGels.
3) Why · hour by hour: one gel icon per gel in each bar's orange part (white plain, #5A3A22 with "c" caffeine); a caffeine icon in the
   legend; rows unchanged. Remove #rGph and #rDay.
4) Ride totals: the top card keeps its tint, "Steady · 5:30", Adjust and #tePanel, #topFluid; #topGrid becomes a white inset grid
   (CARBS · SODIUM · WATER × PER HOUR / TOTAL, big numbers, small muted units); under it "150 mg caffeine · 1,872 kcal" (no caffeine part
   at 0) and the black Copy button (#totCopy, moved). Remove #rTotals. Every number = what Nutrition totals showed.
5) Details: only How we calculated this (stages + Show the full math), Weather: how it changed your plan, Why these numbers. Remove
   #rDetLegs, Gel schedule, Numbers by hour (#rTable), Session summary (#rSummary), #logCard. "Save as image" (#shareBtn) becomes a
   centred text link just above the save bar's buttons.
6) Remove #rFact from the page (factFor/renderFact stay in the code, unused).
7) Closet: no "Steady · 51° → 73° feels-like" line.
QA: no caffeine gels → no caffeine row, no "c", no caffeine text in Ride totals; no drink mix → Packing shows only water and gels; each
section remembers collapsed/open after a reload. No engine math changes.
Done: the results page reads each fact once, in the new order: Weather, Packing (bottles + gels), Why · hour by hour (gels in the bars), Ride totals (one grid + Copy), Closet, Details (three rows), troubleshooting; Save as image above the save bar. Cache v100.

## 76 · DONE · Ride card becomes the ride ticket (fred round, Oct 13, TODO 1)
Pictures: docs/design/fred-round_2026-10-13_v1.pdf p.2. Mocks simplify inside sections; where a mock and the live app differ inside a box,
the live app wins. No explanation lines anywhere new: titles and labels only. No engine math changes.
1) Top half: background #0B7399 (var(--on-blue)), white text. Top row: the RIDE sport chip (white 16% fill, white text and icon, ↕
   arrows) left; "Duration ⌄" in white right, opening the existing duration picker. The duration big: 800 weight, ~64px, letter-spacing
   -.03em, tabular figures, then "hours" in #D6EEF7. Effort segmented control on a rgba(0,0,0,.2) track: unselected white text, selected a
   white pill with var(--on-blue) text, same teal / blue / green dots.
2) Tear line: 1.5px dashed var(--outline), with 20px half-circle notches in the page colour at both edges.
3) Bottom half (white): WHERE (place) · WHEN (date, start time under it) · FUEL ("85 g/hr" in var(--on-blue), "carbs" under it). Labels in
   .v-caps. The bottom row is one button that opens the existing location/date sheet.
4) Remove the old "85 g carbs/hr" line and the location row. Same data and behaviour; only the layout changes.
Done: the ride ticket (blue top with the sport chip, Duration ⌄, the big duration and the effort; a tear line; WHERE · WHEN · FUEL as one button), cache v101.

## 77 · DONE · Plan page before Crunch: ticket · Settings · Crunch (fred round, Oct 13, TODO 2)
Pictures: p.3.
1) The Plan page shows only: the ride ticket, a Settings box, Crunch the plan. Runs keep their CARRY box.
2) Settings box (white, 1.5px var(--chip-line), 20px radius): gear icon in a soft square, "Settings", a chevron; one muted summary line:
   carbs per effort · products brand · bike and cages ("75 · 85 · 90 g · Neversecond · Bluebird, 3 cages"); opens the Settings view.
3) Remove from Plan: the Bottles box (#botCard) including fred decides | My bottles and the manual steppers (#botMine, #botMineLine), the
   Nutrition box, the Advanced settings row.
4) Every plan uses fred decides; a rider or saved plan set to "mine" falls back to fred decides; old Journal entries stay readable.
5) Remove the Plan › Advanced settings page (its controls move in items 80 and 81). The one-ride Strength limit is removed (the heat-band
   caps decide); a saved plan with a strength override recrunches without it.
Done: the Plan before Crunch is the ride ticket, one Settings box (carbs per effort · the products' brand · the bike) and Crunch the plan; every plan is fred decides; the Bottles and Nutrition boxes, Advanced and the one-ride Strength limit are gone. Cache v102.

## 78 · DONE · One box style for every section on Plan (fred round, Oct 13, TODO 3) · border only
Pictures: p.4.
1) Each section's outer container only: background, outline, corner radius, padding, the gap between sections, and the title moving
   inside the box. Nothing inside a section is added, removed, reordered or restyled.
2) Every section is a white box: border-radius var(--r-panel); 1.5px outline in a light version of its colour (blue #A9D6EA · teal
   var(--wx-line) · green #D9E09B · plain rows var(--chip-line)); 14–16px padding, 14px between boxes, 16px page gutter.
3) Title inside the box, top left, .v-caps in the section's on-colour; caret, "Edit bottles" and counts top right inside the box;
   hairlines inside stop at the box padding.
4) Convert Packing (#rNut) and Closet (#rWearCard) to boxes; Weather (#rWeather): title inside its box; Details (#rDetails): a box-shaped
   tap row. Hero boxes keep their fill and blue outline: the ride ticket and Ride totals.
5) Folds keep working and remember open/closed; the title row is now inside the box.
Done: every section on Plan is a white box with a light outline in its colour, its title inside; the ride ticket and Ride totals keep their fill; nothing inside a section changed. Cache v103.

## 79 · DONE · Weather card becomes gauge tiles (fred round, Oct 13, TODO 4) · wxCardHTML
Pictures: p.5.
1) Keep the top: sky icon in its soft square, "58° → 66°" large and light, the existing sub line.
2) The five rows become a 2×3 grid of tiles (1.5px var(--hairline) outline, 14px radius, 8px gap): a .v-caps label, the value 18px/700,
   a small gauge. Fields as now; nothing new fetched:
   a. FEELS LIKE: start → end from the hourly values the hour table's TEMP row uses (one number if within 2°; w.avgF if no hourly data);
      gauge: 6px grey track 30–100°F with a var(--teal) segment from start to end.
   b. WBGT · HEAT: start → end the same way (w.avgW fallback); gauge: a 3-part bar sized by settings.wbgtCold and settings.wbgtHot
      (var(--blue) · var(--teal) · #E5562E), a black tick at the ride's WBGT, "cold · mod · hot" under it.
   c. WIND: a 46px compass circle with "N" and the existing arrow rotation ((w.wdir+180)%360); speed (wxSpd); sub: compass point · gusts N.
   d. HUMIDITY: rh %, then "dew N°" small grey; a 6px var(--blue) fill bar at rh%.
   e. RAIN: drop icon, wxRainRide(w) %; sub "dry all ride" at 0, else "up to N%".
   f. UV: value + word (0–2 low · 3–5 moderate · 6–7 high · 8–10 very high · 11+ extreme); a 5-colour scale (#8DBE3F #F2C230 #F08A24
      #E5562E #8E5BB5) with a black tick.
3) Metric gets °C and km/h. Keep the stale/typical note. The no-forecast card (wxCardNone) is unchanged.
Done: the weather card's five rows are six gauge tiles (Feels like, WBGT · heat, Wind, Humidity, Rain, UV), its top unchanged; nothing new fetched. Cache v104.

## 80 · DONE · Settings regrouped into boxes (fred round, Oct 13, TODO 5)
Pictures: p.6. Same box style as item 78; titles and row labels only (no description lines under titles or rows).
1) YOU (blue): Carbs per hour · Sweat rate · Sweat sodium · Fluid limits (one row opening the existing both-limits sheet).
2) PRODUCTS (blue): Drink mix · Gels (value shows "first at N min") · Caffeine · Electrolyte · Carb top-off · All products.
3) GEAR (green): Bikes (lists bikes; "Add a bike" inside) · Bottles · Plain water bottle 0 / 1 (settings.waterDefault) · Same recipe in
   every bottle (toggle, from Advanced settings) · Closet.
4) HEAT & LIMITS (teal): Bottle strength caps (the caps now inside the Drink mix sheet) · Heat bands (settings.wbgtCold / wbgtHot) · Lower
   carbs in the heat (toggle, from Advanced settings).
5) HEALTH (teal): My stack · Injuries & sickness. CONNECTIONS (grey): Strava · TrainingPeaks plan · Imported training.
6) ACCOUNT (grey): Profile (name, birthday, gender, weight) · Units & week · Plan for: Nutrition / Clothing / Both (from Advanced settings) ·
   News sports · Account & sync · Backup · Privacy.
7) Remove the "Advanced" row and section; its contents land in the groups above. Keep search, the Cycling | Running switch and every
   existing sheet's behaviour. "First gel at" moves into the Gels sheet.
Done: Settings in boxes: YOU · PRODUCTS · GEAR · HEAT & LIMITS · HEALTH · CONNECTIONS · ACCOUNT, titles and labels only; the Advanced row is gone and its controls live in those groups; First gel at is in the Gels sheet. Cache v105.

## 81 · DONE · Adjust this ride (fred round, Oct 13, TODO 6) · the Ride totals Adjust panel becomes a sheet
Pictures: p.7.
1) Header: Reset · "Adjust this ride" · Done. No explanation lines.
2) BOTTLES box: Bike (only with 2+ bikes) · Bottles (existing picker) · Plain water 0 / 1 / 2 (limits as botWaterMax; starts at
   settings.waterDefault) · Fluid (the existing override, an "auto" placeholder with oz/hr).
3) PRODUCTS box: Drink mix · Gels (add "None", which replaces "No gels") · Caffeine on/off · Electrolyte.
4) Every change is this ride only, starts at the Settings default, and recrunches.
Done: Ride totals › Adjust opens a Plan sheet with BOTTLES (Bike, Bottles, Plain water, Fluid) and PRODUCTS (Drink mix, Gels incl. None, Caffeine, Electrolyte), this ride only; the old steppers are gone; Settings › Bikes › Default bike. Cache v106.

## 82 · DONE · Upcoming workouts: boxed list (fred round, Oct 13, TODO 7)
Pictures: p.8.
1) A blue box: "UPCOMING" in .v-caps, "TrainingPeaks" (or "next 10 days") small grey right. Drop the per-row "TP" tag, the emoji, the 2px
   black rule and the footer line.
2) Each row: a 44px date tile (soft grey square, DOW small over the date); the workout name 15px/700; under it an effort dot (teal
   Recovery · blue Steady · green Hard), then duration · effort. Right: "Plan" outline pill in var(--on-blue); "Planned" green tint chip;
   "Check" amber chip when the forecast changed. Swipe actions (Move / Delete) and tapping a row to open the workout stay as now.
3) Plan it (row or workout sheet): set the duration with a new helper upcPlanMin(w): plannedMin, else the LONGEST of w.alts ("5:30 Z2 OR
   3:10" → 5:30), else rangeMax, else rangeMin; distance fallback only when there's no time; remove the "Set the time" toast and bar line;
   upcTpMin() stays for row display and the changed check.
4) Plan it collapses the Upcoming box to its header row ("· N workouts" and a caret); a tap reopens it; it reopens by itself when the
   Planning bar is closed or another workout is planned.
QA (round): phone width Plan before Crunch shows ticket, Settings, Crunch only; after Crunch every section is a rounded box (screenshot each
before and after: everything inside identical except Weather and the ticket); Weather on a no-forecast ride, a metric ride, a ride whose
temperature barely moves; every control that left Advanced settings works from Settings (default) and from Adjust (one ride); Plan it on
one time, "5:30 Z2 OR 3:10", a 4:00–5:00 range, and distance only.
Done: Upcoming is a blue box of rows (date tile, name, effort dot, duration · effort; Plan / Planned / Check on the right); Plan it takes the planned time or the longest alternative and folds the box to its title. Cache v107.

<!-- fred journal · Oct 13 (pictures: docs/design/fred-journal_2026-10-13_v1.pdf). -->
## 83 · DONE · Journal home: stripes header + one list box (fred journal, Oct 13)
Pictures: docs/design/fred-journal_2026-10-13_v1.pdf. Counts and values in the mocks are examples.
1) Header: full-width, 200px, background var(--blue), with two diagonal stripes (SVG polygons, no gradients) running up to the right:
   teal var(--teal) then green var(--green). "My Journal" bottom-left in white, 34px/800, letter-spacing -.02em. A 40px white "+" circle
   top-right opens the existing new-entry flow. The page meets the header with a 24px rounded top edge in the page grey.
2) Under it, one white box (box style as item 78; no title) listing the journal's groups. Each row: a coloured line icon, a label, a grey
   count, a chevron; hairlines start after the icon.
   All entries · Planned (blue calendar) · To check in (amber clipboard, count as an amber badge) · Rides (blue bike) · Runs (teal runner) ·
   Notes (green note) · Injuries & sickness (orange heart) · What fred noticed (teal sparkle).
   Each opens its list. Rides = month boxes, each row: date tile, "Effort · time", "g/hr · oz/hr · temp", and a feel chip (Strong / Good /
   Faded, or Check in). Hide a row whose count is 0, except All entries.
3) Remove the All | Sessions | Notes switch and the "What fred noticed" fold; their content now lives in the rows. Keep Rows | Cards inside
   each list, swipe actions and the check-in flows as they are.
Done: the Journal home is a fred-blue stripes header (My Journal, a + for a new note) over one box of groups (All entries · Planned · To check in · Rides · Runs · Notes · Injuries & sickness · What fred noticed), each opening its list in month boxes; the switch and the fold are gone. Cache v108.

<!-- fred · Oct 13 (picture: canvas "fred design 2" › Adjust · this ride only, the CARBS box at the top). Builds on item 81 (Adjust this ride). -->
## 84 · DONE · Adjust this ride: total carbs (fred, Oct 13)
Picture: canvas "fred design 2" › Adjust · this ride only (the CARBS box at the top).

1) Add a CARBS box at the top of the Adjust sheet, above BOTTLES. It is one control:
   - − / + buttons, 44px
   - in the middle: the ride's total carbs, big (e.g. "420 g total"), with the per hour under it in var(--on-blue) (e.g. "76 g/hr")
   - per hour = total ÷ ride hours, always shown together
   - a thin bar under it: the fill = this ride's total; a black tick = the Settings default
     (carbs per hour for this effort × hours). Grey labels "0" on the left and "468 g · your 85 g/hr" on the right.
2) Steps of 10 g. Range: 0 up to the Settings default for this effort × hours. Never above that, and never above 90 g in any hour.
   It starts at the plan's current total.
3) It's this ride only, and it recrunches. Use the existing carb pin (PN.carbs), stored as g/hr = total ÷ hours, through the
   hour-by-hour path (R19). Don't add a second pin.
   - The cut is spread evenly across hours.
   - fred takes out whole gels first, then lowers bottle strength.
   - All existing rules hold: per-hour heat caps, no hour over 90 g, last gel no later than 30 min before the finish.
4) Remove the old "Carbs per hour", "Gels" and "Concentration" steppers from Adjust. Carbs is the one lever; fred splits it between
   gels and bottles.
   - Drink mix, Gels (product, including None), Caffeine and Electrolyte pickers stay in the PRODUCTS box.
5) Everything follows the new total: Ride totals, the hour chart and table, Packing (gel count and grams per bottle), Copy for coach,
   and the planned numbers saved to the Journal.
   Reset puts it back to the Settings default.

QA:
- On a 5:30 Steady ride at 85 g/hr, step from 468 g down to 300 g. g/hr reads 55 and every hour is near 55. Gels drop before bottle
  strength. No gel in the last 30 min.
- Step back up: it stops at 468 g.
- Reset returns to 468 g.
- A 1:00 ride and a no-gels ride both behave.
Done: Adjust this ride starts with a CARBS box: the ride's total in 10 g steps (with its g/hr and a bar against the Settings default), from the plan's floor up to the default, this ride only through the carb pin; Reset returns to the default. Cache v109.

<!-- fred · Oct 14 (reference: docs/design/fred-motion-demo.html, working code for every motion and timing below). -->
## 85 · DONE · Motion: everywhere + signature moments (fred, Oct 14)
Reference: docs/design/fred-motion-demo.html. Open it on a phone; every motion and timing below is working code there. Copy its feel exactly.
Look and layout don't change; this item only adds motion.

0) One motion language. Add these to :root and use nothing else:
   --t-fast:140ms  --t-base:240ms  --t-slow:380ms
   --ease-out:cubic-bezier(.2,.8,.2,1)  --ease-spring:cubic-bezier(.34,1.4,.64,1)
   Rules:
   - Animate only transform and opacity, plus bar widths. Never animate layout, height or top/left.
   - Only one thing moves at a time, and only when something changed.
   - No motion on scroll or on plain page load, except the Crunch sequence in 7).

EVERYWHERE
1) Press: every button, tappable row, chip and tile gets scale(.97) on :active. Transition: transform var(--t-fast) var(--ease-out).
   Rows also tint to var(--hairline) while pressed.
2) Segmented controls (effort, Cycling | Running, Rows | Cards, fred decides switches and every other .v-seg):
   - The selected background is one absolutely positioned white pill.
   - It slides between options: transform var(--t-base) var(--ease-spring).
   - Text colour changes over var(--t-base). No jump.
3) Sheets (Adjust this ride, check-in, workout details, Settings sheets and every bottom sheet):
   - Open: rise from translateY(105%) to 0 over var(--t-slow) var(--ease-spring), with the scrim fading in over var(--t-base).
   - Close: the reverse.
   - Tapping the scrim closes the sheet.
4) Results stagger (after Crunch, and when opening a saved plan):
   - Each result box fades from opacity 0 and rises 12px to its place, over var(--t-slow) var(--ease-out).
   - Each box starts 60 ms after the one before.
   - Stagger the first 8 boxes; any boxes after that appear with the 8th.
   - Recrunches from Adjust don't re-stagger. Only the numbers change, as in 5).
5) Reduce Motion:
   - Under @media (prefers-reduced-motion: reduce), set all three --t- values to 0ms.
   - Every JS animation checks the same setting and jumps straight to the end state.
   - Everything stays fully usable.

SIGNATURE
6) Numbers roll. When a number changes in place (Ride totals after Adjust, the Adjust carbs control, any stepper value):
   - The old digits slide out and the new ones slide in.
   - Going up, they slide upward; going down, they slide downward.
   - var(--t-base) var(--ease-out), on tabular figures inside an overflow-hidden box.
   - Linked values (g/hr under the total) and bars (the carbs meter) follow over the same var(--t-base).
7) The Crunch sequence (fresh crunch only):
   a) Crunch button: while it runs, three skewed stripes (var(--blue), var(--teal), var(--green)) sweep left to right across the
      button, and the label reads "Crunching…".
      - The sweep lasts as long as the crunch, with a 600 ms minimum so it reads.
      - Never add more waiting than that.
   b) The results stagger in (4).
   c) Hour chart bars grow up from the bottom: scaleY 0→1 from transform-origin bottom, 520 ms var(--ease-out).
      - Bar 1 starts 240 ms after the results appear.
      - Each bar after that starts 70 ms later.
   d) Ride totals count up from 0 to their values over 700 ms, ease-out cubic, starting 300 ms after the results appear.
      - Commas appear as they count.
      - On recrunch, use the roll from 6) instead.

NOT NOW (later item): confetti, animated weather icons, collapsing Journal header, shared-element / morph transitions.

QA:
- Phone width, real device if possible, both light and dark.
- Press, segment, sheet, stagger, roll and the full Crunch sequence each feel like the demo page.
- With the phone's Reduce Motion on, everything appears instantly and still works.
- Adjust → change carbs: numbers roll, nothing re-staggers.
- Scrolling the results page never triggers motion.
- No frame drops on the results page (only transform and opacity animate).
Done: motion everywhere: tokens, press, sliding segment pill, rising sheets, results stagger, rolling numbers and the Crunch sequence (stripes, stagger, growing hour bars, Ride totals counting up); nothing on load or scroll; Reduce Motion stops all of it. Cache v110.

<!-- fred · Oct 15. Fixes item 85: the results' bars and count-up played at Crunch time, below the fold, and were over before Mark scrolled to them. -->
## 86 · DONE · Motion plays when I can see it (fred, Oct 15)
Problem: after a fresh Crunch, staggerIn($('results'), {bars:…}) and countUp(#totGrid tbody td b) run immediately (index.html ~11556), while most result boxes are below the fold. Hour by hour's bars and Ride totals' count-up finish off screen, so Mark only ever sees the Crunch button sweep. The same goes for the run results (runCrunchResult) and #weatherResults (~9875).

1) One shared helper, the only one in the app (items 87–93 reuse it):
   inView(el, play, {once:true}) → one IntersectionObserver (threshold .35, rootMargin "0px 0px -10% 0px").
   - When el is first clearly on screen, it calls play(el) and stops watching it.
   - Boxes that come into view on the same frame play 60 ms apart, in page order.
   - A box already on screen when it's registered plays right away.
   - Also export loopWhileVisible(el): toggles a class (.mo-off) that sets animation-play-state: paused on el's looping animations while el is off screen or the page is hidden. Item 87's skies use it.
2) After a fresh Crunch (and when opening a saved plan, stagger only), "arm" each result box in its start state instead of playing it:
   - every box: the item 85 stagger start (opacity 0, 12px down)
   - #rWhy: wy-from (bars at scaleY 0)
   - Ride totals: numbers held at 0, with their final width locked (as countUp does now)
   Then register each box with inView.
3) When a box comes into view, play its own animation from item 85, with the same timings:
   - box: rise and fade
   - #rWhy: bars grow 70 ms apart
   - Ride totals: count up over 700 ms, starting when the box arrives (drop the extra 300 ms delay)
4) Play once. Scrolling back up and down doesn't replay anything. Only the next fresh Crunch or opened plan re-arms.
5) A recrunch (Adjust, a quiet forecast refresh), leaving the page, or a new Crunch disconnects what's still waiting and snaps every armed box to its final state. No half-faded boxes, no zeros left in the totals. Keep the CU.g / staggerEnd guards.
6) Timers (moHold, CU.t, staggerEnd) start when a box plays, not at Crunch time, so nothing finishes early while it's off screen.
7) Reduce Motion, motionOK() false, or no IntersectionObserver: nothing is armed, and everything shows its final values at once.
8) The in-place number roll (Adjust, "Use my sweat grid") doesn't change; that happens where you're already looking.

QA (iPhone, Reduce Motion off):
- Crunch a 3 h ride and wait 5 s without scrolling. Then scroll slowly: each box fades up as it arrives, the hour bars grow when Hour by hour comes into view, and Ride totals count up from 0 when they come into view.
- Scroll back up and down: nothing replays.
- Crunch, then recrunch from Adjust before scrolling: every box is at its final state, with no stuck zeros.
- Reduce Motion on: everything instant.
Done: result boxes, the hour bars and the Ride totals count-up now play the first time each one is clearly in view after a fresh Crunch (above the Save bar; once; 60 ms apart when several arrive together), through one shared inView helper that later items reuse, plus loopWhileVisible for looping animations; a recrunch, leaving Plan or Reduce Motion lands everything at once. Cache v111.

<!-- fred · Oct 15 round, items 87–93 (references: docs/design/fred-round_2026-10-15_v1.pdf, docs/design/fred-motion-3.html,
     docs/design/fred-duration-wheel.html; canvas "fred design 2"). They build on item 86, "Motion plays when I can see it" (its
     IntersectionObserver, item 86 above). The rules for all seven follow. -->
REFERENCES (Mark adds these to docs/design/ with this prompt)
- docs/design/fred-round_2026-10-15_v1.pdf: pictures of every screen below. Page numbers are given in each item.
- docs/design/fred-motion-3.html: working demo of items 87–90 (tabs: Weather · Volume · Journal). Every timing, curve and colour in those items is live code there. When this text and the demo disagree on a detail of feel, copy the demo.
- docs/design/fred-duration-wheel.html: working demo of item 93. Open it on an iPhone.
- Canvas "fred design 2" › rows "Deficit & weight" (7 boards) and "Journal · your photo up top" (4 boards): items 91–92.
RULES FOR ALL SEVEN
- Numbers in the pictures are examples.
- Use fred's tokens. The motion tokens and the Reduce Motion rules from item 85 apply to everything new. Under Reduce Motion, every entrance, loop, count-up and morph jumps to its end state, and every control stays fully usable.
- Two of item 85's rules change on purpose:
  a) Volume and Journal now animate the first time they are seen in an app open (items 88 and 90). Item 85 allowed no motion on page load.
  b) Chart bar heights may animate. Prefer transform: scaleY with transform-origin bottom for entrances, and height (or a FLIP scale) for morphs between values. Item 85 allowed only bar widths.
- Item 86's IntersectionObserver ("plays when I can see it") is the trigger for every entrance here. Reuse it; don't add a second observer system.
- Bump the cache version in each item.

## 87 · DONE · Weather card: a living sky (fred, Oct 15)
Pictures: PDF p.2–3. Code: fred-motion-3.html › Weather tab. The CSS is under "/* weather: skies */" and "/* weather: icons */", and the JS is WXD, IC, SC, setScene, wxRender and haptic-free helpers.
Builds on item 79 (gauge tiles, wxCardHTML). This brings animated skies back on purpose. v3-3 removed the old v2 skies; these are new, calmer, and in fred's colours.

1) One sky per ride, from the forecast window. Check in this order; the first match wins:
   a) rain, drizzle or thunderstorm (wxSkyKind) → Rain
   b) snow → Snow
   c) fog → Fog
   d) feels-like max ≥ 90°F, or WBGT max ≥ settings.wbgtHot → Heat
   e) feels-like min ≤ 32°F → Freezing
   f) average wind ≥ 18 mph, or any gust ≥ 30 mph → Wind
   g) cloudy / overcast → Low clouds
   h) clear or partly cloudy, in daylight → Sun
   i) clear at night (is_day 0 for the whole window) → no sky; keep today's static moon icon
   Put the thresholds in one constant at the top (WX_SKY_T) so we can tune them.

2) The sky layer
   - A div behind the top of the weather box: absolute, top 0, full width, 176px tall, z-index 0, pointer-events none, overflow hidden.
   - Masked so it fades out downward: mask-image: linear-gradient(#000 55%, transparent) (also set -webkit-mask-image).
   - Background: linear-gradient(180deg, <sky colour> 0%, var(--panel) 100%). In dark mode, mix the sky colour 26% into the panel (color-mix(in srgb, <sky> 26%, var(--panel))).
   - The WEATHER title, the icon square, the temperatures and the six gauge tiles sit above it (z-index 1). Tiles keep their white panel.
   Per sky (sky colour · what's in it · how it moves):
   - Sun · #FFE9AE · a warm radial glow at the top right (scale .9 ↔ 1.08, 5 s, alternate); 12 rays turning once every 40 s; a 56px sun disc (radial #FFE07A → #F2C230, soft glow) centred about 36px in from the right edge and 22px down.
   - Heat · #FBD0BA · a 76px orange sun (radial #FFB86B → #E5562E) half off the top-right corner, throbbing every 2.4 s; a warm glow; 4 wavy heat lines that rise from the bottom of the sky and fade (3.2 s each, 0.8 s apart).
   - Freezing · #CFE8F4 · frost crystals that draw in from both top corners (SVG strokes, stroke-dashoffset 1 → 0 over 2.6 s, once, branches 0.2–0.6 s apart); 6 small white sparkles twinkling (2.8 s, staggered).
   - Wind · #D3F0EF · 5 teal gust streaks zipping left to right (a 22-long dash on a 100-long path, 1.7–2.6 s each, staggered); 2 small green leaves tumbling across (4.6 s and 5.8 s). In any sky, when gusts are ≥ 20 mph, the compass needle wobbles (±12°, a 2.4 s loop).
   - Low clouds · #D3DAE0 · 5 soft clouds (grey and white) drifting slowly along the top edge, partly cut off (38–60 s per crossing, two speeds).
   - Fog · #DFE4E8 · 5 wide blurred bands drifting left and right (11–17 s, alternate) over the whole weather box, tiles included, at low strength: rgba(186,195,203,.62) in light mode, rgba(150,160,170,.26) in dark mode.
   - Rain · #CADCE7 · 2 slow grey clouds at the top; 30 slanted drops falling (0.7–1.15 s, random offsets).
   - Snow · #BFDDEE · 28 flakes (3–6.5px, white with a thin blue ring) falling over 5–9 s and swaying ±9px.

3) The icon in the 54px square animates too, with the same line icons and small loops:
   - Sun: rays turn (14 s) and the disc pulses.
   - Heat: the disc pulses and two heat lines rise.
   - Freezing: the snowflake turns (22 s).
   - Wind: the three lines draw in and fade (2.6 s, 0.25 s apart).
   - Low clouds: two clouds drift ±1.6px.
   - Fog: the lines slide.
   - Rain: drops fall from the cloud (1 s).
   - Snow: dots fall (2.6 s).
   Square background per sky: Sun #FFF4D6 · Heat #FDE3D6 · Freezing #E6F1F6 · Wind #E5F4F4 · Low clouds #ECEFF2 · Fog #EEF0F2 · Rain #E6F1F6 · Snow #E6F1F6. In dark mode, mix 26% into the panel.

4) Readability
   - Whenever a sky shows, the WEATHER title, the temperatures and the sub line get a soft feather in the panel colour: text-shadow: 0 0 2px, 0 0 8px, 0 0 16px, 0 0 24px, all var(--panel). The → arrow gets none.
   - In dark mode, dim the clouds (opacity .5, filter brightness(.72)) so they never match the white text.

5) Entrance (item 86's observer, once per fresh crunch)
   - The box rises as in item 85, and the temperature row fades up from 120 ms.
   - The six tiles rise 60 ms apart, starting at 220 ms.
   - Then each tile animates (delays add the tile's 60 ms step):
     - Feels-like bar grows from the left: 650 ms, from 480 ms.
     - WBGT and UV markers slide in from the left: 900 ms spring, from 520 ms.
     - Compass needle swings from north to the wind direction: 1.1 s spring, from 560 ms.
     - The rain drop fills from the bottom to the % chance: 900 ms, from 700 ms.
     - Humidity bar grows.
   - The sky fades in over 700 ms.

6) Changes in place (a recrunch with a new forecast, time or place)
   - Temperatures and tile numbers roll (item 85).
   - Bars and markers slide to their new values; markers use a spring.
   - The needle turns the short way round.
   - The drop level eases.
   - The sky cross-fades: the old one out and the new one in, 480 ms.
   - Feels-like bar colour: ≥ 85°F → #E5562E, ≤ 40°F → var(--blue), else var(--teal).

7) Performance
   - Animate transform and opacity only.
   - Pause every sky and icon animation when the box is off screen (IntersectionObserver → animation-play-state: paused) and when the page is hidden.
   - Cap particles at the counts above.

8) Reduce Motion
   - No loops, no icon motion, values jump.
   - The sky colour wash stays, with a still frame: sun and rays still, frost fully drawn, no drops or flakes.

QA:
- Force each sky (a dev query ?sky=sun|heat|freeze|wind|clouds|fog|rain|snow): each matches PDF p.2. Text stays readable over every one, in light and dark mode.
- A real forecast with 25 mph gusts shows Wind, and the needle wobbles.
- A night ride shows no sky.
- Scroll the box off screen: the CPU settles (animations paused).
- Reduce Motion on: still frames only.
Done: the weather box has a living sky behind its top (one of eight, picked from the forecast in a fixed order; a clear night keeps the moon), an animated icon, a gauge entrance when it comes into view, in-place morphs (rolls, slides, the needle the short way, a 480 ms sky cross-fade) and feathered text that stays AA over every sky. Paused off screen; a still frame under Reduce Motion. Cache v112.


## 88 · DONE · Volume: colour, and motion on first view (fred, Oct 15)
Pictures: PDF p.4–5. Code: fred-motion-3.html › Volume tab.

LOOK
1) Season card (volGoalCardHTML) becomes the hero
   - Background: linear-gradient(155deg, #1388B5 0%, #0B7399 52%, #085A79 100%). No border. White text, with labels at 75% white.
   - Fred's two stripes at the right edge: teal and green polygons, 200px wide, full height, opacity .26. The content sits above them.
   - Bar: track white 18%, fill white, on-pace dashes white 55%.
   - Last-season tick white 70%, goal tick var(--green), "need … /wk" in #D9E46B.

2) The six tiles: colour three of them; the other three stay white with a border.
   - This week: linear-gradient(155deg, #2AAEDD 0%, #179BCC 50%, #0B7399 100%), white text; bar track white 28%, fill white.
   - 6-week avg: linear-gradient(155deg, #3CCBCA 0%, #2ABCBB 50%, #147574 100%), white text.
   - Consistency: linear-gradient(155deg, #D2DE62 0%, #BECC41 55%, #97A92B 100%), ink #2C3208. Small bars #2C3208 at 20%, the latest bar solid #2C3208.
   - On the blue and teal tiles, pills are white 22% with white text (keep the +/− sign).
   - Without a TrainingPeaks plan, This week keeps the blue gradient, and "Next week · Plan · connect it ›" stays white.

3) Hours per year (volYearsHTML)
   - Background: linear-gradient(160deg, #2ABCBB 0%, #1E9C9B 55%, #147574 100%). No border.
   - Past seasons' bars white 42%; the current season solid white; the on-pace extension dashed white 85%.
   - Value labels white; year labels white 75%.
   - Keep the % vs year before under every season as pills: up is a white 92% pill with #147574 text, down is #FBEDE7 with #B4471F text. The current season compares its on-pace total, as now.
   - Keep the caption, the scrolling (> 8 seasons) and the tap popover.

   Everything else on Volume stays a white box: the weekly chart, Months, Month by month, Every month every year, and View.

MOTION
4) Once per app open
   - Each Volume box plays its entrance the first time it comes into view during an app open (item 86's observer).
   - Leaving Volume and coming back shows everything still; boxes not yet seen still play when first scrolled to.
   - "App open" means a cold start, or coming back after 30 minutes or more in the background. Use visibilitychange and keep the hidden-at time in memory, not storage. Keep it as a constant (VOL_REPLAY_MIN = 30).
   - Pull-to-sync, sport and unit switches, and syncs never replay the entrance.

5) Feel
   - Ease-out only (var(--ease-out)); no springs in the entrance.
   - Boxes rise 6px, not 12.
   - Every box is readable in about 0.6 s.
   - Boxes that arrive together start 30 ms apart.
   Timings in ms, from the moment a box is in view (the PDF p.5 table has the same numbers):
   - Every box: fade in and rise 6px · 0 → 200
   - Season card:
     - bar fill (scaleX from 0): 60 → 450
     - on-pace dashes draw from the left (clip-path): 360 → 200
     - last-season tick and the labels row fade: 300 → 200
     - goal tick drops 6px and fades: 400 → 200
     - stripes slide in along their angle: 0 / 60 → 400
   - Six tiles:
     - tile i rises: i×25 → 200
     - This week bar fills: 150 → 350
     - Consistency bars (j = 0–11): 150 + j×15 → 180
     - pills fade: 150 + i×25 → 200
   - Hours per week:
     - bars (i = week): 40 + i×6 → 300
     - injury, sick and life bands and their icons fade: 300 → 200
     - life-event star drops 6px: 380 → 200
   - Hours per year:
     - bars (i = season): 40 + i×30 → 320
     - on-pace extension draws upward: 380 → 200
     - values: 150 + i×30 → 200
     - % pills fade: 200 + i×30 → 200
   - Months:
     - grey last-season bars: 40 + i×12 → 280
     - blue this-season bars: 140 + i×15 → 300
     - in-progress dashed bar: 400 → 200
     - average and goal lines draw left to right: 380 / 440 → 260
   - Month by month: rows rise 4px, 40 + i×20 → 200
   - Every month, every year: cells fade and scale .85 → 1, 40 + (row + col)×12 → 200

6) Count-ups
   - Applies to: the three season numbers, Last week, the month tile, 6-week avg, and this season's total in Hours per year.
   - Every frame from 0 to the value, eased by cubic-bezier(.45, .05, .15, 1). Write a tiny bezier solver (as in the demo, bez()).
   - Each number has its own timing, so they land one after another (delay → duration, ms):
     - Goal 0 → 650; So far 120 → 950; On pace 280 → 1250
     - Last week 60 → 750; 6-week avg 140 → 1300; the month 220 → 950
     - This season's total (per year) 260 → 1100
   - Each number keeps its final width while it counts (tabular figures plus a min-width locked from the final value), so nothing shifts.
   - No blur. Skip the count when the value is 0.

7) Sport or unit change (View chips)
   - Numbers and pills roll (item 85 roll).
   - Every bar morphs from its old height to its new one (FLIP): read each bar's old height before the re-render, then after it scale from old/new to 1 over var(--t-slow) var(--ease-out). Bars are keyed by their week, month or season index.
   - The season bar's fill, dashes and ticks slide to their new positions.
   - No entrance replay.

8) Sync
   - While syncing, the Strava dot breathes (scale 1 ↔ 1.6 with opacity, a 0.9 s loop).
   - When it finishes, a 14px teal circle with a white check pops in place of the dot (spring).
   - New numbers roll and bars morph as in 7.

QA:
- Cold-open the app and go to Volume. Each box plays as it comes into view, and everything is readable within about 0.6 s of arriving.
- Go to Plan and back: nothing replays. Background the app for 31 minutes, come back to Volume: it plays again.
- Switch All → Bike → Miles: bars morph, numbers roll, nothing re-enters.
- Hours per year still shows % vs year before under every season.
- Reduce Motion: no entrance, no count-ups.
Done: Volume has a deep-blue hero season card with fred's stripes, three gradient tiles, a lime Consistency tile and a teal Hours per year with % pills, darkened where the spec's colours failed AA (all colour stops in one block, the spec's beside them). On first view per app open (and after 30 minutes away) each box fades and rises as it is seen, 30 ms apart, with its bars, ticks and dashes drawing and its numbers counting up; a sport or unit switch and a sync's end roll the numbers and morph the bars in place. Reduce Motion: still. Cache v113.


## 89 · DONE · Volume: tap a tile, it grows in place (fred, Oct 15)
Pictures: PDF p.6. Code: fred-motion-3.html › Volume tab (detailHTML, flipRun, openTile, closeTile).
This replaces the q36 detail sheet (volTileSheetHTML) for the six tiles; it doesn't add a second detail view.

1) Tapping a tile grows it, in place, to the full width of the tile grid (grid-column 1 / -1, three tiles wide), and taller to fit its content.
   - The grown tile moves to the start of its row (CSS order). Its two row-mates and the rows below flow after it.
   - Only one tile is open at a time. Opening another closes the first in the same motion.

2) Motion (FLIP)
   - Measure every tile, and every box below the grid on the page.
   - Change the layout, then play each element from its old box to its new one: translate plus scale, over var(--t-slow) + 60 ms, var(--ease-out).
   - The growing tile hides its small content at once. The big content fades in from 260 ms, and its bars grow 45 ms apart from 320 ms (520 ms each).
   - Closing is the reverse; the small content fades back in from 240 ms.
   - Boxes below slide down or up.
   - If the open tile ends up below the fold, scroll it into view smoothly once the motion ends.

3) Big content keeps the tile's colours (white tiles get blue bars; blue and teal tiles get white bars; green gets #2C3208). Top to bottom:
   - a caps title with its dates on the left, and a 28px × close circle on the right
   - the big value (32px/800)
   - a bar chart, 104px tall, with labels under it
   - three rows (label left, bold value right)
   - a "Workouts ›" link that opens the existing Sources sheet for that week or month (the workout list still lives there)
   Per tile:
   - Last week · Oct 5–11: 7 day bars M–S. Rows: vs 6-week avg (±%), Workouts (count), Longest (day · value).
   - This week · Oct 12–18: each day's planned amount as a dashed outline, with done as a solid fill. The value reads "6.0 h of 12–14 h". Rows: Done, Left (a range), Today (day · what's planned).
   - Next week · Oct 19–25: planned outlines only. Rows: Key day, Rest days, vs this week.
   - The month (e.g. September): its weeks, plus a dashed line for the month before's average week, labelled ("Aug avg"). Rows: vs the month before, Best week, Rides.
   - 6-week avg: the six weeks, plus dashed lines "avg" and "need" (without a goal: the last season's average week, labelled with its year). Rows: 6-week avg, Goal needs (or 2025 avg week), Difference.
   - Consistency: the 12 weeks (the latest solid, the others at 45%), plus a dashed "avg" line. Rows: Spread (± %), A year ago (± %), Missed weeks.
   Plan values are hours, as on the tiles now. Everything else follows the sport and unit chips.

4) Tapping the open tile, or its ×, closes it. Changing sport or unit while a tile is open rebuilds its content in place.
   - Keyboard: Enter or Space opens, Escape closes, and focus moves to the × and back.
   - Reduce Motion: instant.

QA:
- Tap each of the six tiles. Each grows at the start of its row, the rest slide out of the way, and the content matches the list above.
- Tap another while one is open: one motion.
- Tap the open tile: it shrinks back.
- With Bike · Miles, the open tile shows miles (plan tiles stay in hours).
- VoiceOver reads the tile, then its rows.
Done: the six Volume tiles open in place (three tiles wide: title and dates, an x, the value, a small chart, the three rows and Workouts >) with a FLIP motion, instead of a sheet; one open at a time; a sync, a switch or a return keeps it open and moves its numbers in place; focus and screen-reader state follow it. Reduce Motion: no slides. Cache v114.


## 90 · DONE · Journal: motion (fred, Oct 15)
Pictures: PDF p.7. Code: fred-motion-3.html › Journal tab.
The demo's "Drift" option (stripes swaying all the time) is NOT part of this item.

1) Stripes sweep in, on the first Journal view per app open (the same once-per-open rule as item 88.4)
   - Both stripes start 150px right and 210px up, outside the header, and slide to place along their own angle: teal over 640 ms from 60 ms, green over 640 ms from 170 ms, var(--ease-out).
   - "My Journal" fades up 12px from 400 ms.
   - The + pops (scale .3 → 1, spring) at 520 ms.

2) List
   - Rows fade and rise 10px, 45 ms apart, from 320 ms.
   - The "To check in" badge pops (scale 0 → 1, spring) at 820 ms.

3) Scroll
   - The stripes slide left at 0.45× the scroll distance (parallax).
   - "My Journal" scales down to 88% by 120px of scroll.
   - From 110px, a 54px compact bar fades in over the next 45px and stays pinned at the top: blue background, small stripes on the right, "My Journal" 17px/800 white and centred, and its own + (36px).
   - Reduce Motion: no parallax and no shrink; the bar just appears past 130px.

4) + New entry
   - The + turns 45° into an × (CSS rotate, spring) while the sheet rises.
   - The entry tiles pop in (scale .6 → 1 with a fade, spring), 45 ms apart from 140 ms.
   - ×, Cancel or the scrim closes the sheet and turns the × back into a +.

5) Opening a list (Rides, All entries, Notes…)
   - The list slides in from the right (var(--t-slow) ease-out) while the Journal home moves 28% to the left and dims 12%.
   - The list's rows rise 45 ms apart from 200 ms.
   - Back reverses it. Keep the iOS edge-swipe back if it already works.

6) Coming back to the Journal in the same app open: no sweep and no row rise.

QA:
- Cold open → Journal: stripes sweep, rows rise, the badge pops.
- Scroll: the stripes slide and the bar folds in.
- + → the × turns and the tiles pop.
- Rides → slides in. Back → reverses.
- Revisit: still.
- Reduce Motion: instant.
Done: on first view per app open the Journal stripes sweep in, the title, the + and the badge pop and the rows rise; scrolling gives a parallax, a shrinking title and a pinned compact bar with its own +; the + turns into an x over a New entry sheet of six tiles; lists slide in over the home and back out. Volume and the Journal share one once-per-open rule. Reduce Motion: still. Cache v115.


## 91 · DONE · Journal: your own header photo (fred, Oct 15)
Pictures: PDF p.8; canvas "fred design 2" › "Journal · your photo up top".

1) Camera button: a 40px circle (black 35% background, white camera line icon) just left of the + on the Journal header. Also on the compact bar from item 90.3, 36px.

2) It opens a sheet titled "Header"
   - Three thumbnails, each 70px tall with radius 12, the chosen one outlined 2.5px var(--on-blue) with a 2px offset: Photo · Photo + stripes · Stripes. Stripes is today's header and the default.
   - Under them, one box: Choose photo · Move and zoom · Stripes only.
   - There is no "Take photo".
   - When a photo exists, a "Remove photo" row is added at the bottom.

3) Choose photo
   - <input type="file" accept="image/*">, with no capture attribute.
   - On the device: honour EXIF orientation, downscale to at most 1600px wide, re-encode as JPEG at quality .82. Re-encoding through a canvas strips the metadata (including location).
   - Save it locally in IndexedDB and sync it with the Journal: Firebase Storage users/{uid}/journal-header.jpg.
   - The setting is settings.journalHeader = {style: 'stripes'|'photo'|'photo-stripes', x, y, zoom, updatedAt}.
   - Include the photo and the setting in Back up / Restore. Never send the photo to any AI.
   - After the first photo is chosen, the style switches to Photo.

4) Move and zoom
   - A full-width preview of the 230px header with the photo.
   - Drag to move; pinch, or a slider under it, zooms 1–3×.
   - Done saves x, y and zoom (object-position plus scale). Cancel discards.

5) Looks
   - With a photo, the header is 230px tall (stripes stay 200px).
   - Photo: full bleed, with a gradient overlay from transparent at 45% to rgba(0,0,0,.35) at the bottom, so "My Journal" stays readable. The title gets text-shadow 0 1px 12px rgba(0,0,0,.25).
   - Photo + stripes: the same, with the two stripes over it at 82% opacity.
   - The compact bar from item 90.3 shows the photo cropped to 54px, with the same dark fade.

6) Item 90's stripe sweep plays only on the Stripes and Photo + stripes styles; on Photo + stripes, only the stripes move. With Photo, the photo fades in (opacity 0 → 1, 400 ms) instead.

QA:
- Choose a big HEIC portrait from the iPhone library. It shows the right way up, is under 400 KB on disk, and appears on a second signed-in device.
- Move and zoom, then Done: it sticks after a reload.
- Each of the three styles works.
- Stripes only, then pick Photo again: the photo is still there.
- Remove photo: back to stripes, and the file is deleted from Storage.
- Back up / Restore includes it.
Done: the Journal header can be the rider's own photo (Photo, or Photo + stripes) or the stripes, chosen from a camera button sheet with Choose photo and Move and zoom; turned upright, downscaled and stripped of its metadata on the device, kept in IndexedDB, synced through Firebase Storage (owner-only storage.rules, README step 10) and carried in Back up / Restore, never sent to any AI. Cache v116.


## 92 · DONE · Deficit and weight (fred, Oct 15)
Pictures: PDF p.9–10; canvas "fred design 2" › "Deficit & weight" (7 boards).

DATA
1) Weigh-ins
   - A new list KEYS.weights = 'bluebird.weights.v1': [{id, date (ISO), time ('HH:MM'), lb (one decimal), when ('before'|'after'|''), note, createdAt, updatedAt}].
   - Synced like notes (users/{uid}/weights), included in Back up / Restore, never sent to any AI.
   - Stored in lb; shown in kg when the app is metric.
   - The newest weigh-in becomes the Profile weight (settings.weightLb). Settings › You shows "172.4 lb · from weigh-in Oct 15". Typing a Profile weight still works, and does not create a weigh-in.
2) Deficits
   - settings.volume.deficits = [{id, start (ISO, a Monday), weeks (1–16), pace (0.5 | 0.75 | 1 lb/wk), startLb, goalLb, createdAt, endedAt?}].
   - At most one current or planned deficit at a time. Past ones are kept for the year chart.
   - startLb = the latest weigh-in on or before the start (or the Profile weight). goalLb = startLb − pace × weeks.
   - The calories shown = pace × 3500 / 7, rounded to the nearest 25 (0.75 lb/wk → −375 kcal/day).
3) Ride fueling NEVER changes because of a deficit. No code in the plan, the Crunch or Adjust reads deficits. Add a test or an assertion that crunching the same ride with and without a current deficit gives identical results.

PLAN A DEFICIT (on Volume)
4) Volume › View box, a new row under "Off-season starts":
   - A deficit is current: "Deficit" with a green pill "Week 4 of 8" › (opens the sheet to edit or end it).
   - One is planned: "Deficit · Starts Mon, Nov 3" ›.
   - Neither: a blue "+ Plan a deficit" row.
5) The sheet: Cancel · Deficit · Schedule (Save when editing). When one is current, an "End deficit" row sits at the bottom; it sets endedAt to today and asks for a confirmation.
   - Box 1: Starts (a date picker; Mondays only) › · Weeks (a − 8 + stepper, 1–16) · Ends (computed, read-only, a Sunday).
   - Box 2, PACE: a segmented 0.5 lb/wk · 0.75 · 1 lb/wk. Under it: Now 175.5 lb → Goal 169.5 lb (the goal in var(--on-green)), then "About −375 kcal/day".
   - Box 3: Ride fueling with a pill "Stays full" (not tappable) · Weigh-in reminder: days, Mon · Thu by default (pick any days, or Off).
6) Volume card while a deficit is current, placed above the season card:
   - Background linear-gradient(155deg, #D2DE62 0%, #BECC41 55%, #97A92B 100%), ink #2C3208, radius 20.
   - Top line: "DEFICIT · WEEK 4 OF 8" and "Edit ›".
   - Three numbers: now (the latest weigh-in), lb so far (since the start), and the goal with its end date.
   - A progress bar: fill = lost ÷ planned, track #2C3208 at 16%, and a white tick where the plan expects you today.
   - Under the bar: the actual pace "−0.78 lb/wk" (a linear fit of weigh-ins since the start) and "plan −0.75".
   - On reminder days with no weigh-in yet, a "Weigh in" button on the card opens the weigh-in sheet. fred has no push notifications; don't add any.
   - A planned (future) deficit shows nothing on Volume except the View row.
7) Hours per week chart (vwkHTML)
   - Deficit weeks are a band behind the bars: weeks done solid #E4EBB8, planned weeks hatched (#F4F7E2 with #D9E19A 45° stripes). Draw the band first, so the injury, sick and life bands sit on top.
   - Weight is a black line (1.8px, round joins) of each week's weigh-in average. Weeks with no weigh-in are skipped and the line joins across them.
   - The weight line has its own scale on the right: min and max of the year's weigh-ins ± 1 lb, with labels top and bottom in 8.5px grey.
   - The last point is a 3.4px dot with a white ring. While a deficit is current, a dotted var(--on-green) line runs from the last point to the goal at the end week, ending in a hollow green dot.
   - The legend adds "Deficit" (a swatch) and "Weight" (a line).
   - The summary line adds "· 4 of 8 weeks deficit", or "· 8 weeks deficit" for a finished one.
   - A year with no weigh-ins has no line and no right-hand scale.

IN THE JOURNAL
8) + New entry: two more tiles after Life event, in the same 3-column grid:
   - Weigh-in: a scale line icon.
   - Deficit: a green rounded square with a down arrow. It opens the Plan a deficit sheet from 5.
9) Weigh-in sheet: Cancel · Weigh-in · Save
   - Box 1:
     - "Today · 6:42 AM" (tap to change the date and time)
     - the number, big (56px/800) with its unit (20px grey)
     - pills: "−0.6 since Mon" (teal, vs the previous weigh-in) and "Deficit wk 4" (green, only during a deficit)
   - Box 2: Time (Before ride / After ride / —) and Note.
   - A number keypad: 1–9 . 0 ⌫, 48px white keys on the grey sheet.
   - It opens prefilled with the last weigh-in, and the first key press replaces it.
   - Valid range: 50–700 lb (25–320 kg).
   - Editing an existing weigh-in adds a Delete row.
10) Journal home: a "Weight" row (scale icon) between Notes and Injuries & sickness. Its value is the latest weigh-in ("172.4 lb").
    - It opens a Weight list in month boxes: date tile · "172.4 lb" · "−0.6 since Mon · before ride".
    - The row is hidden when there are no weigh-ins.
11) All entries: weigh-ins appear by date among rides and notes.
    - Each one: the scale icon plus "172.4 lb", and a sub line with the change since the previous weigh-in and when it was taken.
    - During a deficit, the newest weigh-in gets a teal pill with the total, "−3.1 total".
    - A deficit shows twice:
      - "Deficit started" on its first day: sub line "8 weeks · −0.75 lb/wk · goal 169.5", green pill "Wk 1".
      - "Deficit ended" on its last day: pill with the result, "−5.8 lb".
    - Tap a weigh-in to edit it; tap a deficit row to open its sheet.
12) Garmin and Apple Health imports are not in this item. Typing it in is the source for now.

QA:
- Plan a deficit starting next Monday: the View row says "Starts Mon, …", and nothing else shows on Volume.
- Move the start to last Monday: the card appears above the season card.
- Log three weigh-ins: the line, the dot and the dotted goal line appear on the chart; the card's numbers and pace update; the Profile weight updates.
- Crunch a 3 h ride with and without the deficit: identical plan.
- Metric shows kg everywhere.
- Back up / Restore keeps the weigh-ins and the deficits.
- Delete a weigh-in: everything updates.
Done: weigh-ins (typed on a keypad from Journal + or the Volume card, a Weight row and list in the Journal, the newest becomes the Profile weight) and a planned deficit (Volume › View or Journal +) shown as a lime card on Volume and a band plus a weekly weight line on the year chart; synced, in Back up / Restore, never sent to any AI, no notifications. Ride fueling never changes because of a deficit (tests/engine/deficit.test.mjs proves it). Cache v117.


## 93 · DONE · Ride ticket: tap the number, spin the wheel (fred, Oct 15)
Pictures: PDF p.11. Code: docs/design/fred-duration-wheel.html. Open it on an iPhone; copy haptic(), wheel() and the CSS for .whs, .band, .wcol, .it.

1) Remove the "Duration ⌄" button from the ticket's top row. The sport chip stays on the left; the right side is empty.
   - The big value (#tkBig: "5:00 hours", or "100 mi · 18 mph" over "about 5 h 33 m") becomes the button that opens the How long sheet (howOpen).
   - Press feedback scale(.97), as in item 85. aria-label: "How long: 5 h 0 m. Change".
2) Ticket top background: a slight gradient instead of flat, linear-gradient(160deg, #1283AF 0%, #0B7399 55%, #09678A 100%).
3) The How long sheet, top to bottom:
   - Cancel · How long · Done
   - the Time | Distance switch (the existing #stopsMode), restyled as a full-width segmented control with the sliding pill from item 85
   - a live readout: "5 h 00 min", or "100 mi · 18 mph" with "about 5 h 33 m" under it
   - the wheels
   Done applies and Cancel changes nothing, as now. Runs keep their Distance + Pace wheels. Ranges stay as they are: hours 0–12, minutes 0–55 in steps of 5, miles 1–200 (km when metric), speed 8–35 mph in 0.5 steps (12–56 km/h).
4) The wheels replace today's scroll-snapped lists, where the highlight moves:
   - Band: one fixed band (var(--tint-blue), 44px tall, radius 11) across both wheels at the centre. The numbers move through it; the band never moves.
   - Size: 5 rows visible in a 236px white box with a 1.5px border and radius 18; rows are 44px. The top and bottom 70px fade into the panel colour.
   - Drum look: each row gets rotateX(−d × 19°) and scale(1 − |d| × .04), with opacity 1 − |d| × .24. d is the row's distance from the centre in rows, capped at 3; rows beyond 3.2 are hidden. Use perspective 420px on each column.
   - Type: 23px tabular. The centre row is ink 700, the rest grey 500.
   - Unit labels sit fixed just right of the centre row, inside the band: "h" / "min", "mi" / "mph" ("km" / "km/h" when metric; "/mi" for run pace).
   - Live: the value changes the moment a row crosses the centre, not after scrolling stops. The readout, aria-selected and the Done value follow immediately.
   - Scrolling: native momentum with scroll-snap-type y mandatory, painted on scroll through requestAnimationFrame.
   - Input: tap a row to go to it; arrow keys ±1, Page Up / Page Down ±4.
5) Haptics: one light tick each time the centre value changes, at most one per 28 ms.
   - Android, or anything with navigator.vibrate: vibrate(6).
   - iPhone (iOS 18+ Safari and the home-screen app) has no vibrate. Flip a hidden <input type="checkbox" switch> by clicking its <label>; both are off screen, aria-hidden, with tabindex −1. iOS then plays its own system tick, and it follows the user's System Haptics setting. Copy haptic() from the demo exactly.
   - Reduce Motion turns off the drum tilt and the smooth scrolls, but keeps the haptic tick.
6) Fallback
   - Keep a constant WHEEL_DRAG = false.
   - If Mark reports the tick doesn't play while spinning on his iPhone (it does play on a tap: the demo's Buzz), set WHEEL_DRAG = true. That switches to the demo's "B · Drag" wheel: pointer-driven, with its own momentum (exponential friction .0035/ms), a rubber band at the ends, and a 260 ms ease-out snap. Same look.
   - Ship with A (native scroll).

QA (on an iPhone with System Haptics on, and on an Android phone):
- Tap the big number: the sheet opens on the current mode.
- Spin Hours: the band stays put, the numbers roll through it with the drum look, and the readout changes with every step.
- Each step ticks: a light tick on iPhone, a short buzz on Android.
- Flip to Distance: miles and speed wheels, and the readout shows "about … h … m".
- Done updates the ticket (time, or distance + speed + about). Cancel doesn't.
- The Duration ⌄ button is gone.
- VoiceOver: the big number reads "How long: …, Change", and each wheel is a listbox.
Done: the ticket's big number opens How long (the Duration button is gone; the ride ticket has a slight gradient, its first stop darkened to #10759D for AA). Time | Distance lives in the sheet, the wheels turn under one fixed centre band with a drum look, each a spinbutton for keyboards and screen readers, the value updates live, and there's a light haptic tick per step (vibrate on Android, the switch trick on iPhone; WHEEL_DRAG fallback coded and off). The plan is unchanged for the same duration. Cache v118.

## 95 · DONE · Two small bugs: sign-in with sync off, the 1 L bottle label id (fred, Nov 1)
From item 92's review and the kit; Mark said fix them (Nov 1).

1) Sync off, no sign-in
   - When fred runs with FIREBASE_CONFIG = null (SYNC_ON false), Settings › Account still offers "Continue with Google" (#gSignIn). Tapping it can't work.
   - Hide the sign-in there when sync is off, the same way the rest of the sync UI already hides (the header sign-in, the gate, the banners). Nothing else on the Account screen changes.
   - With sync on, nothing changes.
2) One id per "Cages that fit a 1 L bottle" label
   - bikeBigHtml(b) writes the label as id="bkbig-<bike id>". It is drawn in the bike editor (#bikeList) and again in the Bottles sheet (#bottlesBig, renderBottlesExtra), so the id is in the page twice and the Bottles copy's chips (aria-labelledby) point at the editor's label.
   - Give each copy its own id (for example a prefix per place), and point each chip group's aria-labelledby at its own label.
   - Keep the chip behaviour and the saved data (bigCages) exactly as they are.
   - Kit: remove the bkbig entry from the inventory audit's KNOWN_ON_MAIN list, so a duplicate comes back as a failure.
3) Header sheet: Move and zoom keeps the focus (found by the kit on the Mac, Nov 1; added to this item, Mark confirmed Nov 5)
   - With the Header sheet open and the focus on Move and zoom, a new photo chosen on another device turns Move and zoom off until the photo arrives. It was disabled, which drops the focus out of the sheet (Chromium on the Mac; item 91's own QA says the focus stays).
   - Turn it off with aria-disabled instead, as Choose photo already is, and ignore a tap while it is off.

QA:
- A page with Firebase off: Settings › Account has no "Continue with Google". With Firebase on: it does, and signing in works as before.
- Open a bike in Settings, then the Bottles sheet: each "Cages that fit a 1 L bottle" group reads its own label (VoiceOver or the accessibility tree), and no id is in the page twice.
- Picking cages in either place still saves the same thing and shows in the other.

Done: with sync off (no Firebase config) Settings › Account no longer offers Continue with Google; the Bottles sheet's "Cages that fit a 1 L bottle" label has its own id (bbbig-, the bike editor keeps bkbig-), so each chip group reads its own label and no id is in the page twice; Move and zoom in the Header sheet is turned off with aria-disabled, so the focus stays in the sheet when a photo arrives from another device, and a tap while it is off does nothing. Saved data unchanged. Cache v119.

## 96 · DONE · Sync: one device can't undo another's settings, and late uploads aren't missed (fred, Nov 1)
From item 92's review; Mark said fix them (Nov 1). Data shapes and ids stay; old builds keep working with the new cloud data.

1) Settings merge per field, not whole doc
   - Today settings (and library, lastPlan) sync as one doc: the newest stamp wins all of it. A device that hasn't pulled for a while uploads its whole settings doc the next time it saves (for example a weigh-in that sets the Profile weight), and that can undo a setting changed on another device in the meantime.
   - Stamp each settings field (top-level key; a nested section such as volume, caf, bikes can be one unit) when it changes here, and merge field by field: for each field the newer stamp wins; on a tie the cloud wins (as now).
   - Keep the existing guards working on top: dfcGuard (deficits), jhpDocMerge (the Journal header photo), bikeTombMerge (deleted bikes stay deleted).
   - A cloud copy from an older build (no field stamps) merges as today (whole doc by its updatedAt), and an older build reading the new doc still works.
   - Library and lastPlan: the same if it is simple; if not, say why in the log and leave them whole-doc.
2) Pull by upload time, for every kind
   - Today the incremental pull asks for records with updatedAt > the cursor, and the cursor only follows rides and races. updatedAt is the saving device's clock at the time of the edit. So a note, weigh-in, chapter, ride or race saved offline on another device and uploaded later (with an older updatedAt) can be missed until the daily full pull.
   - Give every uploaded record (journal, races, chapters, notes, weights) an upload stamp: the server time when it reached the cloud (serverTimestamp, a new field, e.g. syncedAt). updatedAt stays and still decides which copy wins.
   - Pull by the upload stamp (> the cursor minus the existing skew), and move the cursor by the upload stamps of every kind pulled.
   - Records already in the cloud have no upload stamp: the daily full pull still catches them, and a record gets its stamp the next time it is written. Firestore may need an index for the new query; say so in README if it does.
3) Tests (two devices)
   - With the kit's stand-in Firebase (kit2/q91/fbmock.mjs, the q92 sync section): device B changes a setting; device A, which hasn't pulled, saves a weigh-in; both pull: B's setting stands and A's Profile weight is there.
   - Device B saves a note and a weigh-in offline, A pulls (nothing yet), B comes online and uploads; A's next incremental pull (not the full one) gets both.
   - The deficit, header photo and deleted-bike cases from items 91–92 still pass.

QA:
- Two browsers signed in to the same account: change Fuel › carbs on one, save a weigh-in on the other without refreshing first; after both sync, the carbs change is on both.
- One browser offline: add a note and a weigh-in, go back online; the other browser shows them within a normal sync, without a reload the next day.

Done: settings sync key by key (each key has its own stamp in settingsAt; a device uploads only the keys it changed and merges the account's settings first), so a device that hasn't pulled no longer undoes a setting changed on another device; every record carries syncedAt, the server time of its upload, and the incremental pull follows it for every kind, so a note or weigh-in uploaded late arrives with the next normal sync. Older builds keep working with the new cloud data. The library and the last plan stay whole-doc (one list, one plan). Cache v120.

<!-- fred · fred world round, items 97–106 (Nov 5). From the design chat's handoff (v4), rewritten after the app chat's review (Nov 5;
     132 findings, 121 confirmed by three skeptics each). Mark approved fred world to ship to everyone and approved this rewrite. -->
REFERENCES (outside the repo, in Mark's Downloads)
- ~/Downloads/handoff/: HANDOFF.md (the design chat's plan), fred-world.js and fred-world.css (the bundle), real/ (live screens, some with the additions placed), fred-world-brand-guidelines.pdf.
- ~/Downloads/fred-world/fred-world/: the bundle's sources and build-bundle.py; review.html shows every piece live (serve the folder with python3 -m http.server, open /review.html). Ignore app.html and app-screens.js (old layouts).
- real/ is the look, not the layout: front-a.png is a copy of plan.png, journal.png does not match the live Journal, and items 103–105 have no placement there. Place everything in the live DOM with the app's own classes; where this text and real/ disagree, this text wins.
- Where the brand guide disagrees with this text, this text wins (the page is #F2F2F7, not #FAFAFA; no Coach Ashley at Crunch; no confetti).

RULES FOR ALL TEN
- Start after items 95 and 96 are merged: items 99, 101, 102 and 104 add synced settings, and item 96 syncs settings key by key.
- Ship only the bundle (fred-world.js, fred-world.css), inlined between /* fred world vN start */ and /* fred world vN end */ markers, rebuilt with build-bundle.py. Never hand-edit the bundle; a change to the art goes into its sources first (see BUNDLE FIXES).
- One sky system: the weather skies are the app's (item 87: WX_SC, wxSkySet, the masked .rwx-scene layer). Do not use FW.wxSky or the .fw-wx styles in the app; FW draws characters only.
- fred appears at most once on screen at a time (the page as you scroll it, including the computer layout's columns side by side).
- Motion (changes item 85 on purpose, like items 87–90):
  a) Characters may move when they first come into view in an app open: about 6–8 s of idle motion (bob, blink, flap), then they settle into a still pose. They move again only when what they show changes (the forecast, the look). No endless idle loops anywhere, including the header avatar (always still).
  b) The living sky keeps its item-87 loops.
  c) Loops run when Reduce Motion is off and the "Animate the world" switch is on. The gate is !reducedMotion() and the switch, not motionOK() (that is false until the first tap). Set it at boot and when either changes.
  d) Pausing uses item 86's loopWhileVisible (.mo-off), on every mount. The bundle's fw-paused is not used (it misses most of the scene's loops).
  e) Under Reduce Motion everything is still, and the skies follow item 87 §8 (no drops or flakes).
- Every off switch ships with its feature (no switches-last item).
- Each FW drawing is mounted once per spot and kept: no string reused in two places on one page (duplicate ids break the masks).
- Art is aria-hidden. Anything a rider needs to know (a holiday's name, Kitty season, a race time) is visible HTML next to it.
- Contrast AA, 320 px, 150% and 200% text, 44 px targets, the run (graphite) theme, the computer layout (≥1100 px, html.dk), print (art hidden) and forced colours (art hidden, edges kept). Each item states where its addition goes on the computer layout.
- Budgets, checked by a kit test: at most 1,200 FW nodes and 30 running FW animations on a screen; at most 4 ms main thread per frame at 6× CPU slowdown with the screen's motion running; nothing running off screen or in the background; no FW insert longer than 50 ms at 6× (build heavy art after first paint).
- No new explanation lines (item 76): titles and labels only.
- Red is warnings only; festive red in the art is coral #F26B5B.
- Bump the cache in each item. Log each decision in QUEUE_LOG.md.

BUNDLE FIXES (in the sources, then rebuild; each before the first item that needs it)
- For 97: build-bundle.py writes to ~/Downloads/handoff (not a missing handoff/ subfolder), emits the start/end markers and a version that matches the handoff (v4, not 0.1). Prefix every class with fw- (anim → fw-anim, rm → fw-rm, scene, sun, fog, tw, hover, cheer, …), every keyframe and every custom property (--sky-top → --fw-sky-top, …). Deterministic SVG ids (a counter or a caller prefix, not Math.random). Replace the stroke-dashoffset loop (fw-flow) with transform or a one-shot. Swap the two reds (#E2463F, #FF4D5E) for coral. Remove FW.TIPS and the design notes (field c) from the shipped bundle.
- For 99: Your rider: a full range of skin tones (at least 8, light to deep brown, each a [base, shadow] pair), more hair styles (curly, long, shaved, covered), and a name for every colour swatch. Validate every rider value in riderBase (unknown values → the default).
- For 100: the crew's full names, teams, home towns and quirks are not in the shipped bundle (drawings only; the app holds first names for "Show their names").
- For 102: KOM Kitty's tail mark is his own (a K, a paw or a dotted tip), not a Zwift-style Z.
- For 104 and 105: every SVG carries xmlns, and a call can return it with plain colour values instead of var(--…), so it can be drawn to a canvas.

## 97 · DONE · fred world: the bundle, motion plumbing and switch (fred, Nov 5)
No visual change in this item except the new switch.
1) Inline fred-world.css in the <head> and fred-world.js before the app's main <script> (so FW exists during the first render), each between markers. Built from the fixed sources (BUNDLE FIXES for 97).
2) Motion: one function sets html.fw-anim when !reducedMotion() and settings.worldMotion !== false; called at boot, on the prefers-reduced-motion change and when the switch changes. A helper fwMount(el, html) puts a drawing in a spot once, registers it with loopWhileVisible, and starts the 6–8 s settle timer from item 86's inView (RULES a).
3) Settings: a new group "fred world" in item 80's grouped style (where the later items add their switches too), with "Animate the world" (on). Off, or Reduce Motion on: every character is drawn still. Stored as settings.worldMotion only when changed (no DEFAULT_SETTINGS entry: read it with a fallback, so item 96 never stamps an untouched default).
4) Kit: register the bundle's keyframes in the motion audit (KEYFRAMES and ON_LOAD_OK, with item 97); add the budgets test from the round rules.
QA:
- The app looks and behaves exactly as before; no console errors; offline after the first visit.
- The motion and smoke audits pass; npm test passes.

Done: the fred world bundle (v4, built Nov 6) is inlined whole by scripts/fw-inline.mjs (CSS before the app's stylesheet, JS right before the main script; never edited by hand). html.fw-anim is on when Reduce Motion is off and Settings › fred world › Animate the world is on; off is the same still state as Reduce Motion. fwMount(el, draw, key, o) puts a drawing in a spot, keeps it across renders by its key, holds it still until it is first seen, moves it for about 6 s of play time and has every part at rest by 8 s; art put in without fwMount never moves. No screen shows art yet (item 98 is the first caller). settings.worldMotion is stored only when changed and syncs key by key. Kit: the bundle's keyframes in the motion audit and a new budgets step. Cache v121.

## 98 · DONE · Weather card: fred in the living sky (fred, Nov 5)
Look: real/res-weather.png (fred top right of the Weather box).
1) Both weather boxes (#rWeather and the run's #runWx). fred is FW.bird({wear}) in his own kept layer (div.rwx-fred.rwx-keep, aria-hidden), after .rwx-fog and before the reading, so fog drifts behind him and every word paints over him.
2) His look comes from the app's sky kind (wxSkyOf): sun shades, heat spritz, freeze beanie, wind scarf, clouds none, fog light, rain umbrella, snow beanie and scarf. A clear night keeps item 87's still moon and no sky; fred wears his night gear (cap light, vest), still.
3) Room for him: the reading gets padding-right as wide as fred, so it wraps instead of sitting under him. Below about 340 px of card width, fred is left out.
4) He keys on the kind: a forecast change cross-fades him with the sky; a re-render that keeps the kind doesn't restart him.
5) wxLoop also watches the box when only fred is in it (a clear night), so he pauses off screen.
6) Print and the item-87 entrance include his layer.
QA:
- ?sky= each of the eight skies, and a clear night: the right look, nothing covering the temperatures at 320 px, 390 px, 150% and 200% text, both weather boxes, graphite on the run.
- Reduce Motion: fred still, the sky as item 87 §8.

Done: fred sits top right of both weather boxes in his own kept layer, behind every word and in front of the fog. He wears the bundle's weather looks as the design chat shipped them (FW.WX_WEAR), not 98.2's words: sun shades and spritz, heat shades and sweat, freeze beanie, scarf and puffs, wind scarf, clouds none, fog the cap lamp and its beam, rain the umbrella, snow beanie and scarf. A clear night keeps the moon, and fred wears the night vest, still. The words beside him wrap in the room kept for him. He is left out on cards under 339 px (more text needs a wider card: at 200% only 425 px or more), so also in the computer layout's ride column at a 1280 px window (shown at 1440). A forecast change cross-fades him with the sky, a re-render keeps him, the box's entrance brings him in, and print leaves him out. fred is never on the page twice (the run and the ride's results are never shown together). The bundle is now v5 (built Nov 6, 19:46: fred flaps in the rain again), and fwMount plays only whole rounds that end by 8 s. Cache v122.

## 99 · DONE · Your rider, and the rider on the Closet card (fred, Nov 5)
Needs the BUNDLE FIXES for 99.
1) Settings › Your rider (a row in the You group): a sheet with the live rider on top, then Look / Gear / Kit groups that fold to one-line summaries ("Coral jersey · plain · black shorts"); extra kit colours under "More colours". Swatches are 44 px buttons with names (aria-label, aria-pressed) in labelled radio groups.
2) Saved as settings.rider (synced, one unit) only when the rider builds one. Every value is checked against FW.RIDER_OPTIONS on load, on restore and when synced settings arrive (riderNorm); anything else falls back to the default.
3) Until a rider is built, the header circle and #sbAv stay as today (initials when signed in, the outline when signed out). Once built, the rider replaces the initial when signed in; signed out keeps the outline. Always still, and sized for #sbAv on the computer layout.
4) Results › Closet card: a strip on top with the rider wearing exactly the items outfit() returns, still. No text in the strip (items 73, 75, 76). The list stays the source of truth.
5) Restore keeps this device's rider when the backup has none (as for birthday and gender). The troubleshooting copy leaves the rider out (DBG_DROP_SET), and it is never added to an AI prompt. The privacy note's "What's stored" line names "your rider's look".
QA:
- Build a rider, close and reopen: the same rider, and the summaries name the choices.
- Two devices: A builds a rider, B (not pulled yet) saves an unrelated setting, both sync: A's rider stands on both.
- A backup from before this item restores without losing the rider. A tampered rider value in a backup or the cloud draws the default.
- The Closet strip matches the list for a hot, a cold and a wet ride. VoiceOver reads each swatch's name.

Done: Settings › You › Your rider opens a sheet with the live rider on top and Look / Gear / Kit folds, each with a summary that names its choices ("Light skin · short dark brown hair", "Black helmet · shield · purple lens", "Bluebird blue jersey · plain · black shorts"; a long one wraps, never cut); More colours holds the jersey's fade and the sleeves. The rider stays in view while choosing (sticky under the title bar; beside the choices on a phone held sideways); on a very short window, such as a zoomed-in browser, it scrolls with the choices. Every choice is a 44 px named button (aria-label, aria-pressed) in a group named by its label (role=group, since ARIA's radiogroup holds only radios), with one Tab stop and the arrow keys choosing. The first tap stores the whole rider as settings.rider (one key in item 96's sync); riderNorm checks each value against the bundle's options on load, restore and sync, and a backup or cloud copy whose rider is missing, null or deleted never erases this device's. Built and signed in, the rider replaces the initial in the header circle (32 px) and #sbAv (30 px); signed out keeps the outline. The Closet card's strip (100 x 150 px, aria-hidden, no text) draws the rider in exactly the list's catalog items (custom items left out), in the full plan and Clothing only. Every rider drawing is still. Print and forced colours leave the strip out and show the initial; the troubleshooting copy and AI prompts leave the rider out; the privacy note names "your rider’s look". A Settings search that matches only the other sport's side says so, with a button to it (it was a blank page). Ships on fred world v8 (built Nov 17, 14:45), with six cases where an item reads under the strip's bar accepted at their measured v8 sizes (ACCEPTED_V8); v9 (built Nov 20, 17:38) is item 100's to take. Cache v123.

## 100 · DONE · Front page: the sky card and the crew (fred, Nov 5)
Look: real/front-c.png (Option C), with the changes here. Before shipping: the crew's consent is recorded in docs/LEGAL.md ("Crew likenesses": each person, the date, what they agreed to (drawing, first name, shown to every user), how to withdraw: an email to Mark, removed in the next build). Needs the BUNDLE FIXES for 100.
1) Between the ride ticket and Settings: a plain Plan box (white, 1.5 px outline, radius var(--r-panel)), not a tinted panel. Its top shows the forecast's sky the way the weather card does (item 87's masked .rwx-scene layer, through wxSkySet), with fred dressed as in item 98 and one line of the app's own text: time · place · temperature.
2) The forecast: fetched when Plan opens (throttled; the same fetchWeather cache and hour-old rule as Crunch). No place, no forecast or offline: the box shows fred in his cap with no sky and no number.
3) After Crunch, the box hides (the weather card carries the forecast and fred). On the computer layout it sits under the ticket in the Plan-a-ride column, and hides whenever Results is shown beside it.
4) The crew: five friends (rotating daily), drawn still or settling as in the round rules, after the "Planning tool, not medical advice · The science · Privacy" footer (which stays), on the page background (no band). At the end of the scroll they sit at least 8 px clear of the tab bar; if there isn't room, they're left out. Not on the computer layout.
5) Settings › fred world: "Show the crew" (on) and "Show their names" (off), as settings.crewShow and settings.crewNames (only when changed). Names on: first names only, under each friend.
6) Run (graphite) theme: the box follows the run theme's sky mix and text colours.
QA:
- 320 px, 390 px, 150% and 200% text: nothing clipped (the box has a minimum height, not a fixed one), the footer and Privacy visible, the crew clear of the tab bar.
- Crunch: the box is gone and only one fred is on the page. No forecast / offline: fred in his cap, no sky.
- The crew switches work and sync; names off shows no names anywhere.

Done: Plan has a sky box between the ride ticket and Settings (before the Carry box on a run): a plain white Plan box (the Settings box's 1.5 px outline and radius, a minimum height, never a fixed one) whose top is the forecast's sky as on the weather card, with fred dressed for it as in item 98 (a clear night: no sky, fred in his vest), and one line in the caps style, "Thu 8:00 AM · Carmel · 61°", that wraps beside fred a whole piece at a time (the time never split, no row starting with a dot). Only a live forecast of this ride draws a sky and a number; with no place the lookup finds, no forecast, a saved or typical one, or offline, fred wears his cap with no sky and the line is time · place. The forecast is Crunch's own lookup, asked quietly when Plan opens (a ride whose lookup failed not asked again from the box for 10 minutes), and kept through Save to Journal, + New ride and a day changed and back. After Crunch the box goes, so fred is once on the page; on the computer layout it sits under the ticket in the Plan-a-ride column and goes whenever Results shows beside it. After the "Planning tool, not medical advice · The science behind it →" footer, on the page with no band, five of the crew's 19 friends a day by the local date (the same five all day on every device, each every 3 or 4 days, never both Robs), at one body size (at most 76 px), moving 6-8 s when first seen in an app open, then still (still under Reduce Motion and with Animate the world off); left out unless they end at least 8 px clear of the tab bar (the home indicator's inset kept below them), and not on the computer layout. On a run the box takes the graphite theme's sky mix and light words. The crew is left out on the run's graphite for now (provisional: v9's dark outline sinks into it). Settings › fred world adds Show the crew (on) and Show their names (off; on, each first name under its friend and a list "The crew" for VoiceOver; off, no name anywhere), stored once tapped as settings.crewShow and settings.crewNames, synced key by key; a backup without them keeps this device's. Print shows the line alone; forced colours drop the sky, fred and the crew and keep the box's edge. After Save to Journal on a phone, Crunch rides above the "Saved to Journal" strip instead of under it. Each friend's consent (drawing, first name, shown to every user; confirmed by Mark on Nov 30) is recorded in docs/LEGAL.md "Crew likenesses". Ships on fred world v9 (built Nov 20, 17:38), on which item 99's strip shows five of its six accepted v8 cases, so ACCEPTED_V8 keeps only the dark gloves on deep brown skin. v9's brick red boots (#B0343A, near the warning red) are Mark's choice (Nov 30). Cache v124.

## 101 · DONE · Holidays and the birthday look (fred, Nov 5)
Before shipping: someone who celebrates reviews the Hanukkah, Diwali, Eid and Lunar New Year looks, and Mark confirms how quiet Memorial Day is; the sign-offs go in QUEUE_LOG.md.
1) A date table keyed by holiday id (ids added to FW.HOLIDAYS in the sources): fixed dates and nth weekdays computed; Easter by the Computus; Lunar New Year, Diwali, Hanukkah (from the evening before its first day) and Eid al-Fitr and al-Adha (say which) from a five-year table with its source in QUEUE_LOG.md, and a test that fails when less than 12 months are left. Looks with no computable date (Tour mountain stages, Kona, Indy 500) are left out; Bike to Work is the third Friday in May; Thanksgiving is the US one.
2) One Halloween look. One look at a time, in this order: care holidays > birthday > the rider's own race day > KOM Kitty (item 102) > other holidays > the weather look. Memorial Day weekend never shows a race look.
3) The look shows wherever fred appears (weather card, front-page box). The weather card's sky stays the forecast.
4) Birthday: from the existing settings.birthday (no new field): its month and day; Feb 29 shows on Feb 28 in other years. Nothing shows when it is empty.
5) A visible line names the day under fred where he appears ("Happy Diwali"), so screen readers get it.
6) Settings › fred world: "Holiday looks" (on) and "Cultural and religious holidays" (on), as settings.holidayLooks and settings.holidayCare (only when changed).
QA: tests for every holiday's dates for five years, every overlap, the birthday (incl. Feb 29), and both switches.

Done: fred wears the day's holiday look, one at a time, wherever he appears (the Plan's sky box and both weather cards), in place of his weather wear or the no-forecast cap; the sky stays the forecast's, and a clear night keeps him still. The day is the device's local date now, not the planned ride's: New Year's (Dec 31 – Jan 1), Valentine's Day, St. Patrick's Day, the 4th of July, Labor Day, Halloween (one look, the ghost), Thanksgiving (the US one), the winter holidays (Dec 20–26), Global Running Day (the first Wednesday in June), Bike to Work Day (the third Friday in May) and the Tour de France (its announced dates through 2028, then the first Saturday of July to the Sunday 22 days later); the Tour's mountain stages, Kona and the Indy 500 are left out. Lunar New Year (China time), Diwali (the US date), Hanukkah (from 16:00 the evening before its first day through the eighth day) and Eid (the first days of Eid al-Fitr and Eid al-Adha) come from a 2026–2031 table, every row confirmed by two independent checks, and a test fails once less than 12 months of it are left. Their looks: a lantern, "Happy Lunar New Year"; a diya, "Happy Diwali"; a scarf and candle, "Happy Hanukkah"; one look for both Eids, a fanous, "Eid Mubarak". Memorial Day is quiet: a small flag pin and the line "Memorial Day", no "Happy". The Easter weekend, Saturday and Sunday, is the spring look, "Happy spring". The rider's birthday shows on settings.birthday's month and day (Feb 29 on Feb 28 in other years; nothing when it is empty), race day on the day of a race in Races. When days meet: the care holidays (Memorial Day, Hanukkah, Diwali, Lunar New Year, Eid), then the birthday, then race day (never on Memorial Day weekend), then a slot kept for KOM Kitty (item 102), then the other holidays, then the weather look; in a tier the shorter span wins (the 4th of July over the Tour). A line names the day in real text, titles only ("Happy birthday", "Race day"): in the box under its own line, whole beside fred or whole under him; on the card right-aligned 2 px under his feet, "Happy" over the name when it wraps and the forecast's sub-line moved under it when it is in the way (right under the big temperatures where they reach below his feet), only where fred shows. Settings › fred world adds Holiday looks (on; off, no holiday, birthday or race look) and Cultural and religious holidays (on), stored once tapped as settings.holidayLooks and settings.holidayCare and synced key by key; a backup without them keeps this device's, and Copy for troubleshooting leaves holidayCare, the card's line and fred's art out. With Cultural and religious holidays off there is no Hanukkah, Diwali, Lunar New Year or Eid look; Memorial Day, civic, stays under Holiday looks alone. The look is chosen again at midnight and 16:00 with the app open (the date read each minute), when the app comes back to the front, and when the birthday, a race or a switch changes (a sync or a restore too); fred is drawn again, cross-fading, only when the look changes, so he moves only then (still under Reduce Motion and with Animate the world off). On the computer layout the look is in the box under the ticket and, after Crunch, on the card beside the plan from a 1440 px window. Print keeps the line without fred; forced colours drop the art and draw the line in the system's text colour; a page Chrome or Edge translated keeps the card's line in place. Bundle v9 unchanged. Cache v125.

## 102 · DONE · KOM Kitty season (fred, Nov 5)
Needs the BUNDLE FIXES for 102. Ships only if it can be on main by Jan 1; otherwise it waits for next season (log it).
1) FW.komPhase(today). chase (Jan 2–4): the front-page box shows fred worried on his bike with Kitty creeping up behind. takeover (Jan 5 – Mar 6): Kitty replaces fred in the front-page box only; fred peeks from its bottom edge now and then. The weather card keeps fred, dressed for the weather. Mar 7: back to normal.
2) A visible line in the box: "KOM Kitty season · fred is back Mar 7".
3) No app-icon change (a web app can't change its home-screen icon by date). No Strava, segment or Zwift wording, and Kitty is never near the Strava badges.
4) Holidays and the birthday during the season follow item 101's order (the peeking fred wears the look).
5) Under the "Holiday looks" switch.
QA: a test clock on Jan 1, 2, 4, 5, Feb 14, Mar 6 and 7.

Done: KOM Kitty takes over the Plan's front-page sky box for a season each winter, by the device's local date now (not the planned ride's): Jan 2–4 the chase, Jan 5 – Mar 6 the takeover (Feb 29 inside it), and Mar 7 back to normal. The box changes at midnight with the app open (the date read each minute, no second timer), when the app comes back to the front and when Holiday looks is switched. In the chase fred, worried, rides his bike at the box's foot with Kitty on his, creeping up behind with three speed lines trailing him; in the takeover Kitty, cheeky, sits in fred's place, and fred, smaller, bare-headed and worried, peeks from the box's bottom edge just left of him. Each moves 6–8 s when first seen in an app open (fred in the takeover ducks out of sight and back up) and again only when what it shows changes, then rests; a phase change swaps fred at once, a day's look inside the season cross-fades him in place, and a clear night keeps both still. The still pose, under Reduce Motion, with Animate the world off and after the settle, shows Kitty in charge and fred peeking, 70% of him over the edge. Kitty's first drawing goes in just after the box's, once his jersey's font is in (or has failed). Under item 100's line a line in real text says "KOM Kitty season · fred is back Mar 7", two pieces each whole beside the art or under it ("Mar 7" never split, no row starting with the dot), in the day line's type with the sky's feather. At 320 px with 200% text it is one step smaller, so Kitty and the peeking fred share the screen. With a place of several words and a day line there, the box still passes the screen by item 100's own rows. The season is item 101's KOM Kitty slot: a care holiday, the birthday or race day inside it shows the season with fred in that day's look and its line above the season's. Valentine's Day, always inside the season, never shows its look. It is under Settings › fred world › Holiday looks (off: no Kitty anywhere; Cultural and religious holidays does not touch it), with no new setting or field, and a Settings search for "kitty", "kom", "cat" or "season" finds that switch. Kitty is the box's alone: the weather cards keep fred dressed for the weather (or a care holiday, the birthday or race day), fred shows at most once on screen, Kitty never shares a screen with the Strava badges, and no line says Strava, segment or Zwift; the app icon does not change. Print keeps the lines without the art; forced colours drop the art and draw the lines in the system's colours. On the computer layout the season shows in the box under the ticket. On the run's graphite it shows as on the ride. Bundle v9 unchanged. Cache v126.

## 103 · DONE · Journal header: the World (fred, Nov 5)
1) A fourth header choice next to Stripes, Photo and Photo + stripes (item 91): World. Add 'world' to JHP_STYLES, exempt it from the no-photo reset, and say whether choosing it keeps the photo in Storage.
2) The scene (FW.scene) cut to the crew's part (the parts outside the crop are left out of the SVG, not hidden), with the sky from today's forecast, or day when none is cached. Built after first paint; settles as in the round rules.
3) The title, camera and + stay readable: a scrim under "My Journal" so it passes AA over every sky.
4) Forced colours and print: stripes. Computer layout: across the timeline column.
QA: the budgets on the Journal; AA of the title on every sky; an older build syncing the header back (logged).

Done: The Journal header has a fourth look, World, after Photo, Photo + stripes and Stripes in the Header sheet (its own little picture; four in a row, two to a row with larger text, from 150% on a 390-430 px phone and from 125% on a 320 px one; the computer layout's sheet keeps four in a row). It needs no photo: a photo kept for Photo stays in Storage and on the device, so Photo and Photo + stripes come back with no new upload, Remove photo on the World keeps the World, and Move and zoom frames the photo for the Photo header as it is. The World is the crew's part of fred world's scene (Ryan, Dustin, Chelsea, Heather, Katie and Bobby, and fred at the finish with his champagne; Coach Ashley left out of the drawing) standing on the list's rounded top, under the app's own sky from today's forecast saved on this device: the ride nearest now, its sky as the weather card picks it; a clear night (a night blue and fred world's night ground) only from 2 h before its ride, a dawn ride's until 2 h after it, an evening's until midnight; none saved today, the header's day blue. "My Journal" stands in the sky above the crew on a dark panel, and the camera and + on dark and ink-blue circles with white edges in dark halos, so the title reads 4.5:1 and each button 3:1 on every sky, the panel clear of the buttons. The crew is a 200 px band (the header 280 px at 100% text); larger text grows the header above it, the title dropping under the camera and + where it does not fit beside them, and on a short screen the band shortens, to 100 px at the header's right end with its left edge fading, so the list's first row still shows above the tab bar. The fog drifts over the crew and the snow, rain and wind cross over it, standing still where they fall under Reduce Motion. On the winter holidays and Halloween the scene wears item 101's dress, with "Happy holidays" or "Happy Halloween" in real text under the title on its own panel; on other days fred keeps his champagne, and with Holiday looks off the scene is plain. With Show the crew off the header is the stripes and the World is off in the sheet, back with the crew. On the computer layout the sky spans the timeline column and the crew stands in 440 px at its right end, fading into the sky; the run's side shows the same World. It is drawn after the first paint and moves 6–8 s when first seen in an app open, then rests, moving again only when its sky or look changes (a cut changed by a resize comes in still; a forecast saved while it shows cross-fades the sky in place); it is still under Reduce Motion and with Animate the world off, nothing of it runs while the Journal or the page is hidden, and its sky's loops wait while the compact bar covers the header. At the end of the scroll the header folds whole under item 90's stripes bar. While the World is chosen the art of the views not showing is set aside and put back as it was, so the Journal holds only the World and the avatars, fred once. Print and forced colours show the stripes header. The look syncs as item 91's header and Back up carries it (a World backup whose photo can't be restored still restores the World); an older build shows the stripes, keeps the setting and writes nothing back, and its copy never undoes the World, but restoring a backup there turns every device to the stripes until the World is chosen again. Bundle v9 unchanged. Cache v127.

## 104 · DONE · Races: the race-site win (fred, Nov 5)
Needs the BUNDLE FIXES for 104.
1) On a new place 1–3 or a PB, the existing PR!! graffiti moment grows into one celebration: the race site (finish arch with the real race time, crew cheering, the rider with a medal, fred with champagne), played once with the graffiti under its rules (once per race per device, never for imported races), then still.
2) On the race's own detail view; the Races list order and the graffiti card stay as item 1 set them.
3) The race time and place are visible HTML.
QA: a new PB plays once; a reload doesn't replay; imported races don't play; Reduce Motion lands it still.

Done: A finished race's detail shows the race site when the race won something and has a finish time: a PR by the PR!! graffiti's own rule (its "Overall PR" line, all-time or in its age group, as raced: the first race at a distance is none, and an older PR beaten later keeps its site) or a place 1–3 in its age group, gender or overall. At the foot of the detail's top card, under the chips and out to its edges, stands a finish arch (two fred-blue posts and a chequered beam, the app's own shapes) whose navy banner holds what the race won and its time as real text, white on navy, in the app's own place words ("PR 5:03:30", "#3 of 30 AG 1:11:10", up to "PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40"). Under it stand your rider (the one built in Your rider, else the default) with a medal and both arms up, fred with his champagne, and the race date's crew cheering at the sides, two when the site is under 560 px wide (a phone held upright) and four from 560 px (a phone turned on its side, the computer layout), each in their own look (a friend drawn mid-mishap, Marc with his flat tyre, gives way to the next of the day's five); with Show the crew off, the rider and fred alone. Coach Ashley is in no drawing, and the site wears no holiday look. It plays once per race on each device: the figures move 6–8 s the first time the site is seen there (one below the fold waits until it is scrolled to), then rest, and every later showing, a reload, a turned screen and a new app open keep it still; another device plays it once for itself. The races already finished on a device when it first ran the site, a finished race made before then that first reaches it later by sync or by taking the account's data at sign-in, the spreadsheet importer's rows (added or replaced) and the finished races a races file or a restored backup brings in never play: their site shows still. A race to come brought in that way plays once its results are typed in here. Under Reduce Motion or with Animate the world off it lands still and the moment passes. The Races list's order and the Last race card are as item 1 set them, and the card's PR!! graffiti keeps its own rule and its own mark, so the graffiti and the site each play once for themselves; what an import marks for the graffiti changed with the site's: a restored backup's finished races and the races a races file stored (a bare array's under their new ids) are marked seen on the device that brought them in, and a spreadsheet's replaced rows become source csv, which the graffiti never plays on any device. Nothing of the site shows on Ready, Freddy. While a site shows, the art of the views not showing is set aside and put back as it was when the detail closes, so fred is on the screen once. With larger text and on a 320 px phone the banner wraps inside the arch with the chequer showing past it on both sides, and the art, 150–210 px tall, keeps its height under it; the run's side shows the same site. Print and forced colours drop the arch and the art and keep the banner as text with an edge, and a win opened in forced colours draws its figures when they go off. On the computer layout the site shows in the 760 px dialog the same way, and 1–5 and / no longer switch the view behind the race detail, the race flow, the barcode scanner or Compare age groups, working again once each closes. Bundle v9 unchanged. Cache v128.

## 105 · DONE · Races: the share card (fred, Nov 5)
Needs the BUNDLE FIXES for 105.
1) Share on a race win: a square PNG (the rider, fred, the race name and time; no crew), drawn from the SVG to a canvas in the app (works offline; not html2canvas), then navigator.share, or a download where share isn't available.
QA: a pixel test of the PNG against the live drawing; offline; iPhone and Android share sheets.

Done: A finished race whose detail shows the race site (item 104's: a PR or a place 1–3, with a finish time) has a "Share image" button under it, in a row of its own between the detail's top card and the Wins card; a race with no site has none. Every such race has it, an imported win, an old PR and a site already played among them, and the site keeps its place, its size, its one play and its once-mark. One tap makes a square picture of the win, a 1080 x 1080 PNG drawn on the phone: the race's name at the top, the site's finish arch (two fred-blue posts and a chequered beam) with its navy banner holding what the race won and its time in the same words ("PR 5:03:30", "#3 of 30 AG 1:11:10"; a long one stands in lines over the time), your rider (the one built in Your rider, else the default) with the medal and both arms up, fred with his champagne, and a navy band with the race's date and "fred". No crew is on it (they are other people's likenesses), nor Coach Ashley, a holiday look, confetti or a web address. The phone's share sheet then opens with the image alone, no title or text beside it; a browser that cannot share files, or refuses to, downloads it as fred-race-<date>.png, the race's date only. Closing the sheet does nothing, and the next tap opens it again at once: the card is kept while the detail stays open and made again if the rider, the race's name or its time changes. A card that cannot be made says "The card could not be made", and so does a tap on a race that a sync has just changed so it no longer wins, its detail then drawn again without the site and the button. Nothing is drawn before the tap and no preview is shown, so fred is on the screen once. Long names wrap and shrink, whole to about 300 letters (three lines down to 40 px, then four at 36 px and five at 32 px), and only then end in "…"; a long word keeps whole, the name drawn smaller, wherever a size holds it, and a Japanese or Chinese name breaks between its characters at the full size, as the detail's own heading does. It works offline: the art is in the app and the letters are the phone's own font. Nothing is saved, synced, backed up or put in the troubleshooting copy, and the image leaves the device only by the rider's own share or download. The button is at least 44 px tall and grows with larger text, its icon too, whole under the site at 320 px with 200% text; it sits in the same place on the run's side and in the computer layout's 760 px dialog, and the card is the same picture in each. Print hides the button, and forced colours keep it as a button with an edge. Bundle v9 unchanged. Cache v129.

## 106 · DONE · The new app icon (fred, Nov 5)
1) A script in the repo (scripts/icons/make-icons.mjs, the repo's Playwright) renders fred still on #179BCC with fred-world.css and the app tokens, and writes:
   - icon-512.png and icon-192.png: opaque full-bleed squares (no corner radius, no alpha), fred at 86% width, nudged down 6%;
   - apple-touch-icon.png: 180 px, the same, and the <link rel="apple-touch-icon" sizes="180x180"> points at it;
   - icon-maskable-512.png: fred at 74% width, nudged down 4%, in the manifest with "purpose": "maskable";
   - favicon-32.png and favicon-16.png: the "fred" word tile, for browser tabs (<link rel="icon">).
2) Add the new files to SHELL in sw.js.
3) Expectations, in QUEUE_LOG.md: new installs get fred; an iPhone that already has fred on its home screen keeps the word tile until it's removed and added again; Android updates on Chrome's own schedule.
QA: a fresh Add to Home Screen on an iPhone and a fresh install on Android; the maskable icon inside the circle in Chrome DevTools › Application › Manifest.

Done: The app's icon is fred himself on the fred-blue tile, in place of the word "fred": a new install gets him, on an iPhone's home screen (a 180 px icon of its own) and wherever the app is installed from the browser. Android has a version made for it, fred a little smaller, so that all of him fits in a round, squircle or square launcher shape (a round one may trim the faint left tip of his ground shadow). The icons are plain squares, blue to every edge with nothing see-through, as the phones cut the corners themselves. A browser tab shows the white word "fred" on blue, where the page named no icon before: at that size fred would be a smudge. An iPhone that already has fred on its home screen keeps the word tile until the app is removed and added again (be signed in and synced, or download a backup, first), and Android changes an installed app's icon on Chrome's own schedule. All six pictures are drawn by scripts/icons/make-icons.mjs from the page's own fred, blue and font, so there is no second copy of the art, and its --check says whether the files are still what it draws. They install with the app, so they are there offline. No screen of the app changed. Bundle v9 unchanged. Cache v130.

<!-- Back pocket (not queued; noted so they don't get lost):
- Apple Health → fred weight via an iPhone Shortcut (needs Garmin weight to reach Apple Health first).
- A small "Deficit wk 4" chip on the ride ticket.
- The demo's Journal "Drift" (the stripes swaying all the time).
-->
