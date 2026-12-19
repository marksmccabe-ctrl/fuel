# Decisions already made for items 91–93 (recovered from the session; the plan files were lost)

## Item 91 · Journal: your own header photo (cache v116)
- Process on the device: honour EXIF orientation, at most 1600 px on the long side, JPEG quality .82 through a canvas (strips all
  metadata including location), stepping quality down until ≤ 400 KB; cut any metadata segment left in the bytes.
- Keep it in IndexedDB (fred-journal › header › photo = {buf, at, w, h, up}); show from a local blob: URL; settings.journalHeader =
  {style, x, y, zoom, updatedAt, photoAt}. Sync to Firebase Storage users/{uid}/journal-header.jpg via a lazily loaded Storage SDK (same
  gstatic version), read with getBlob, never a download URL. photoAt tells a second device whether its copy is current.
- Storage not available (not enabled, offline, rules missing): works on the device and in Back up / Restore, one quiet note in the
  sheet, nothing else breaks. New storage.rules at the repo root (owner-only, image/jpeg, < 600 KB) and a README step (Mark: enable
  Storage on the Blaze plan, publish the rules, set CORS once).
- Never send the photo to any AI: only the account's own Storage upload may carry the bytes. Remove photo deletes local and Storage
  (asks first). Delete my account deletes Storage before Firestore; erase / account switch clear the local copy.
- Back up / Restore carries the photo (re-encoded on restore, ≤ 1 MB accepted).
- White text over a photo stays AA: adaptive scrim band behind "My Journal" only when the photo there is bright (sample at full
  resolution, guard small bright spots); camera circle black 45% over a photo (35% on stripes).
- Sheet: three thumbnails as one radio group (Photo · Photo + stripes · Stripes), Choose photo, Move and zoom, Stripes only, Remove
  photo, and a Done button. Move and zoom: a full-screen sheet the header's exact shape on every width, drag, pinch (and trackpad pinch),
  arrow keys, Zoom and position sliders usable by screen readers; Done saves, Cancel or Escape drops it.
- In Photo + stripes the photo stays still and only the stripes sweep (item 90). The photo does not print.
- Lessons from the first build's 7 review rounds (bake these in from the start): the newer photo always wins between devices (compare
  photoAt, never let an older upload overwrite a newer one); a device only takes the photo settings name; nothing stays in Storage
  that settings no longer name; uploads and deletes must not race (serialize; an in-flight upload after Remove is deleted when it lands);
  retries back off; an offline Remove must not delete another device's newer photo; a new photo chosen while an upload is in flight is
  uploaded after it; restoring a backup without a photo keeps Storage consistent; Move and zoom shows a visible focus ring (also in
  forced colors) and does no full-app refit per frame; the compact bar must not wrap at large text; the sheet's status note must not
  stick or repeat for screen readers; every function name must be unique (the first build once replaced jhShow by reusing its name).
- Kit to update: q90-style Journal entrance (the camera pops with the +), accept (camera black 35% tint, the scrim block), screens.

## Item 92 · Deficit and weight (cache v117)
- Journal + New entry gets Weigh-in and Deficit tiles (8 tiles). Weigh-in sheet: day and time, one big number (lb or kg), change since
  last, Before/After ride, note, keypad; 50–700 lb / 25–320 kg; Delete asks. Weight row on the Journal home and a weight list.
- The newest weigh-in becomes the Profile weight. Volume › View gets a Deficit row and a deficit sheet (Monday start, 1–16 weeks,
  0.5 / 0.75 / 1 lb a week, reminder days, "Ride fueling: Stays full", "fred sends no notifications."). A lime card above the season /
  off-season card; a deficit band and weekly weight line on the year chart.
- Data: weigh-ins bluebird.weights.v1 {id,date,time,lb,when,note,createdAt,updatedAt} syncing to users/{uid}/weights like notes (newest
  edit wins, tombstones); settings.volume.deficits (≤ 50) and settings.volume.weighDays. Fix volNorm so it keeps them, and guard against
  an older cached build's settings (no deficits key) erasing them. Backup includes weights.
- Proofs: tests/engine/deficit.test.mjs (every golden ride, 200 random rides and the runs identical with and without deficits and
  weigh-ins; static check that nothing reachable from the engine, Crunch or Adjust reads them; a tripwire listing where that code may
  live). Drop settings.weightLb from the troubleshooting copy; no AI prompt carries weights; no push notifications.
- Colours: card labels full ink #2C3208, the bar mark white with a 1 px ink edge, Weigh in button white 92% with ink; gradient stops
  as the spec. Profile weight in kg shows one decimal.

## Item 93 · Ride ticket: tap the number, spin the wheel (cache v118)
- The ticket's big number (#tkBig, a button with aria-haspopup=dialog) opens How long; the Duration button (#howBtn, #howL) is gone.
  Accessible name "How long: 5:00 hours. Change" (distance: "How long: 100 mi · 18 mph, about 5 h 33 m. Change").
- Wheels rebuilt to the demo (docs/design/fred-duration-wheel.html): 44 px band, 236 px box, drum tilt, value changes live, haptic()
  from the demo plus one line returning focus; WHEEL_DRAG fallback coded and off. Each column is a role=spinbutton (Up/Right +1,
  Down/Left −1, Page ±4, Home, End, digits); the row list is aria-hidden; faded off-centre rows get a named contrast exemption.
- Reduce Motion: no tilt and no smooth scrolls; opacity steps and the tick stay.
- Ticket gradient first stop #10759D (spec #1283AF fails AA); wheel unit labels in body text colour.
- The plan is unchanged for the same duration (compare against main for several durations and a distance ride).

## Item 95 · Two small bugs: sign-in with sync off, the 1 L bottle label id (cache v119)
- Sync off (FIREBASE_CONFIG null): Settings › Account has no Continue with Google (#syncCard hidden). With sync on, nothing changes.
- The Bottles sheet's copy of "Cages that fit a 1 L bottle" gets its own id bbbig-<bike id> (the bike editor keeps bkbig-); each
  chip group's aria-labelledby points at its own label. bigCages unchanged.
- Point 3: Move and zoom (#jhpMoveBtn) is turned off with aria-disabled (as Choose photo), not disabled, so the focus stays in the
  Header sheet; a tap or Enter while it is off does nothing (jhpMoveOpen returns). q95's move section checks both (added in the kit
  step after a skeptic found the section missing): with no photo, and while a chosen photo is held in "Getting your photo ready…" (the
  test makes createImageBitmap wait), Move and zoom has aria-disabled and is not disabled, the focus on it stays on it in the sheet, and
  a tap, Enter or Space opens nothing; once ready, a tap opens it on the new photo. It fails on main (disabled, the focus drops to the
  page: 6 checks) and on a page without the jhpMoveOpen guard (a tap opens Move and zoom on the old photo: 2 checks). q91's sync check
  covers the other way in: a photo from another device with the focus on Move and zoom.
- Kit: the bkbig dup-id KNOWN_ON_MAIN entry carries until: 95. inventory.mjs reads INV_REPO (runkit sets it to its checkout) and
  turns the entry off once item 95 is in that checkout's history (a q95 or Merge item 95 commit), or when INV_REPO is unset: a bkbig
  duplicate fails there whatever other ids the page has. Main before the merge and other items' branches (96) still print it as
  known. When item 95 merges, delete the entry. Run inventory alone as INV_REPO=<checkout> node inventory.mjs <page> [allow.json].
- Merged 2026-11-05 (main 6a0e3d6, v119; deployed). The bkbig KNOWN_ON_MAIN entry is deleted (inventory's list is empty again); on
  main's v119 page inventory says `OK: inventory nothing removed`, no duplicate ids.
- Kit step (Mac Studio, 2026-11-05): no new screens: settings-bottles shows the Bottles sheet's 1 L label (bbbig-tri) and
  journal-header shows Move and zoom with aria-disabled (no photo yet), each checked on a screenshot. layout.test.mjs had an unescaped
  apostrophe (Mark's, from 97f3def) that stopped every layout step; fixed. New KNOWN_ON_MAIN in layout: overlap calcBtn + planSavedView
  on plan-saved at 150%/200% (the Saved to Journal strip sits over the sticky Crunch bar; on main too; to report to Mark: listed in
  HANDOFF.md, Open items for Mark).
- Kit proof (Mac Studio, 2026-11-05, after the skeptic): the first run had KIT_ITEMS=95, so q91 (the only test of point 3 then), q92
  and q93 did not run on the page and their lines wrongly said "not in this checkout". The skeptic ran them by hand (q91 324, q92 285,
  q93 209 checks, all OK). Rerun with KIT_ITEMS unset (every item in the checkout) and KIT_MAIN = main 7016e8a's page (v118), on
  fred95 (b750e93, v119): `kit: OK: 13 steps passed, 1 item tests skipped (4210 s)`; answer 1763 pass, contrast 106 screens, layout
  103 (305 opened) at 320/375/430 and 106 (314) at 390, inventory nothing removed, motion 114, q91 324 checks (its point 3 check
  passes), q92 285, q93 209, q95 46 (36 + the move section's 10), q96 skipped (not in the checkout).

## Item 96 · Sync: one device can't undo another's settings, and late uploads aren't missed (cache v120)
- Built and reviewed on q96-sync (7 rounds, ended at eafa457); c05e5a5 merges main (item 95, v119) and keeps sw.js and APP_BUILD at
  v120. The design: HANDOFF.md "96" and the header of q96/q96.test.mjs (every scenario and review round).
- Kit step (Mac Studio, 2026-11-06): no new screens (sync logic only; the diff from main 6a0e3d6 adds no ids or markup), no
  exemptions, no app or kit change. q91's sync check "the Header sheet open on B, the focus on Move and zoom, when A chooses a new
  photo: the focus stays in the sheet" passes now that item 95 (#jhpMoveBtn aria-disabled) is merged in. q91 and q92 pass with review
  round 6's q91/fbmock.mjs (real SDK Timestamp math). The layout KNOWN_ON_MAIN entry calcBtn + planSavedView (plan-saved, 150%/200%)
  is seen at 430 px and stays.
- Outside item 96, not fixed here: in Playwright WebKit any sync redraw of the Journal list puts the page at scrollY 0 (on base
  7016e8a too), so q96's noscroll section runs in Chromium only (listed in HANDOFF.md, Open items for Mark).
- Kit proof on fred96 (c05e5a5, v120), KIT_ITEMS unset, KIT_MAIN = fred/null.html (main 6a0e3d6, v119): `kit: OK: 14 steps passed, 0
  item tests skipped (5116 s)`; answer 1763 pass, contrast 106 screens, layout 103 (305 opened) at 320/375/430 and 106 (314) at 390,
  inventory nothing removed, motion 114, q91 324, q92 285, q93 209, q95 43 (its 3 not-vacuous checks skip: main has item 95), q96 101.
- Merged 2026-11-06 (main 6a87e42, v120; pushed, deploys). The log entry is in QUEUE_LOG.md; README's Known limits now say settings
  merge key by key (only the library and the last plan are still one document each).

## Item 97 · fred world: the bundle, motion plumbing and switch (cache v121)
- Bundle: the design chat's v4 (built 2026-11-06 06:14 EST, ~/Dropbox/00_T/handoff), checked against all 15 source fixes by an
  independent verify run (rebuilding from the sources gives the shipped files byte for byte, timestamp aside). Inlined whole by
  `scripts/fw-inline.mjs` (in the repo): CSS in `<style id="fwCss">` before the app's own stylesheet (the app's rules come after it),
  JS in `<script id="fwJs">` right before the main script. A later bundle: rerun the script; never edit the blocks by hand.
- The gate is `html.fw-anim` (the spec's class): the bundle's character loops are written `.fw-anim .fw-…`. The still state is the
  bundle's `.fw-rm`, put on each spot, never on html: the bundle's `.fw-rm *{animation:none!important}` would stop every app animation.
  The switch off is the same still state as Reduce Motion (drops, flakes and falling pieces hidden too), so "off" looks like Reduce
  Motion and nothing hangs mid-fall.
- Settle (rule a), per spot: the app's own `.fwm-go` (not a bundle class): a spot is still unless `html.fw-anim` and `.fwm-go`, by a
  rule in a cascade layer (`@layer fwm`, like item 86's `.mo-off`): a layered `!important` beats the bundle's own `!important`
  shorthand (`fw-dance`). `animation:none` is each part's rest pose (the design chat's note: settle by taking the loops off, not by
  pausing). At 6 s each infinite loop is told to end the round it is in (`effect.updateTiming({iterations: currentIteration+1})`;
  a back-and-forth one stops mid-swing instead, below), so most parts come to rest on their own; at 8 s `.fwm-go` comes off
  regardless (a long round snaps). An engine without the Web Animations timing calls still settles at 8 s. Both count the time
  the spot plays (review round 3).
- `fwMount(el, draw, key)`: the key (what the drawing shows) decides "kept" vs "replaced": each FW call numbers its ids afresh, so two
  calls for the same look give different strings, and comparing strings would restart a drawing on every re-render (item 98.4).
  draw may be a function (built only when the key changes). Without a key the string is the key.
- Still until seen: a spot does not move before inView plays it (rule a: "when they first come into view"), and a new app open
  (onAppOpen, item 88's 30 minutes) lets each kept drawing move once more when next seen. The switch turned on again does not restart
  settled drawings (rule a: they move again only when what they show changes).
- Settings: a "fred world" group (blue, both sports) between Connections and Account; on the computer layout it is in the settings
  list like every group. `settings.worldMotion` has no DEFAULT_SETTINGS entry (item 96 never stamps an untouched default); it syncs
  key by key once changed; sync and restore re-run the gate.
- Print and forced colours: `.fwm>*` hidden, the spot's box kept (the round rules), in the app's CSS so every later spot gets it.
- `fwMount(el, draw, key, o)` (2578996): `o.cls` puts the bundle's wrapper class a drawing needs on its spot (`fw-bird` for fred's
  flap, `fw-ashley` / `fw-waves` for a wave, `fw-scene` for a scene: its loops are written `.fw-anim .fw-bird .fw-ch-wing`);
  `o.still` never moves (item 99's header avatar). Art put in without fwMount never moves (a rule in the `fwm` layer stops every
  fw- element outside a spot): under `html.fw-anim` it would otherwise loop for ever, never paused or settled.
- A back-and-forth (alternate) loop stops halfway through a round (review round 1): `iterations` = the round it is in + .5, or
  + 1.5 once it is past its middle (how far into the round from `localTime`, not `progress`, which runs backwards in a reversed
  round). Every alternate loop in the bundle has two keyframes, one at each extreme, and `ease-in-out`, so mid-swing is the middle of
  its range: within about a degree of the rest pose (bell, sway, wave2, shafts 0; swish and ch-wave -0.5; ch-pump +1; shafts'
  opacity .9), and taking the loop off shows no jump. Ending on a round boundary (2578996's "even round") left it on an extreme
  (Kitty's tail -6 degrees, a wave arm -5) and it snapped to rest. It waits at most one round more; one that can't end by 8 s
  (fw-shafts, 20 s) still snaps then.
- inView is armed only while the spot is on the screen at all (review round 1): one IntersectionObserver at threshold 0 watches the
  spots that wait to be seen and registers item 86's inView when one comes on the screen, stopping it when it leaves (scrolled far
  away, or its view not showing). A waiting inView box makes every scroll on every screen fit the bars (about 1.4 ms a frame at 6x),
  and a kept drawing re-armed at an app open on a view not showing could never play, so it waited all app open. Volume and the
  Journal avoid this by arming only their active view; fwMount spots belong to no one view, so they use the observer instead. The
  first move comes a frame later than a direct inView call (the observer's first word).
- A spot taken out of the page is let go when it was in it: `r.pl` (a mount or sweep saw it there, or the spot observer did), or
  loopWhileVisible saw it there (`LV.p`) or has already let it go (not in `LV.m`). `r.pl` alone missed a spot mounted before it was
  put in, then removed before another fwMount call (a render that empties its box, builds the spot, mounts it, then appends it kept
  one drawing per render). One never put in still waits.
- Budgets (the budgets step's numbers, each drawing alone in a spot at 6x): bird 40 nodes / 2 loops / 4-5 ms insert / ~1 ms a
  frame; Ashley 87 / 2; a crew friend 102 / 1; Kitty 85 / 3 (~2 ms a frame). `FW.scene()` whole is over every budget (1,680 nodes,
  82 loops, ~62 ms insert, ~6 ms a frame): item 103 needs the crop (the crew's part only) and the design chat's help for it.
- Kit: `q97/q97.test.mjs` (a hooked copy of the page reaches fwMount: there is no screen with art yet; review round 1 added: the
  settle counts from when a spot is seen, at mount and after an app open; a replaced drawing pauses; a short time away does not
  replay; an app open on another tab leaves inView nothing to watch; a spot below the fold has no timer and no inView while far off;
  Kitty's tail settles with no jump; a spot mounted before it was put in is let go; the switch is drawn as a switch and each tap
  under Reduce Motion counts; every request is logged from the first one, with a self-test); the motion audit places the
  bundle's 40 @keyframes (item 97, allowed before a tap only inside `.fwm.fwm-go`); `budgets/budgets.test.mjs` (a runkit step) checks
  the round's budgets on every screen, with self-tests on probe drawings (zero art on real screens until item 98).
- Review round 2 (fwMount's contract for the items that call it):
  - Motion starts mid-swing too: `fwmGo`, in the task that adds `.fwm-go`, moves each back-and-forth loop's delay so its round starts
    at the middle of the half it was in (its rest pose, within a degree: Kitty's tail -0.5, a wave arm -0.5, a pump arm +1), not at an
    extreme (from the still pose it jumped 6, 5, 7 degrees in one frame, at mount and at each app-open replay). (Round 3 replaced
    this: moving the phase put crew with offsets in the same half in step; see Review round 3.) Loops whose first keyframe is off the
    rest pose (`fw-ch-sway` -1.6 degrees, the scene's `fw-wob`, `fw-fog`, `fw-float`, `fw-swag`, `fw-peek`) are art for the design
    chat (below), not plumbing.
  - The clean-up of spots a render took out runs once the code mounting is done (`fwmSweep`, a microtask, as item 86's `lvSweep`), and
    spares the spots mounted in that code: a render that empties its box and then mounts and puts back each spot (or builds a fragment)
    kept only the first spot; each later one was let go mid-render, drawn again and moved again on every render.
  - A spot mounted before it is put in is watched by a MutationObserver until that sweep (only then): one put in and taken out again in
    the same code (a render run twice in one task, as the boot pass does) was never seen in the page and was kept for the life of the
    page; it is now let go. A new app open lets go of every spot out of the page, seen or not (none still waits after 30 minutes).
  - loopWhileVisible is registered again when a kept spot is mounted again or starts to move, if it let the spot go (out of the page a
    frame or more): it moved off screen and with the page hidden. `loopWhileVisible(el, true)` (item 86, a new optional argument): a
    spot is still until seen, so no layout is read for its first guess (one forced layout per drawing mounted in a render).
  - One-shot entrances (`fw-enter`, `fw-l-in`) are not for a spot (its start state is not held while it waits): item 103 holds it.
  - Kit: q97 `keep` and `start` sections; `still` walks every tab and the kit's News, Volume, computer-layout and sheet screens with a
    recorder from the main script's first line, checks the main script calls no fwMount and uses no FW, and logs same-origin loads
    (by their path beside the page) against main's after the same walk; the BUNDLE FIXES for 97 are checked on the blocks themselves;
    `.fw-rm` is checked on spots only (never html, body or a view) in every gate-shut state, and an app animation keeps running with the
    switch off; the group shows only its title and labels; its row at 320 px and 150% / 200% text. `lib/screens.mjs` has
    `settings-fw` and `settings-fw-run` (needs `#prowBtn-worldmotion`), so the layout and contrast audits judge the group at every
    width and text size (no screen showed it at 200%).
- Review round 3 (fwMount's contract, the switch, the kit):
  - Each loop keeps its own phase (the brand guide: idle loops "out of step with neighbours", "a group never moves in step"; the
    bundle's crew offsets) and waits in its rest pose (fill none: the still one) until that phase reaches mid-swing (a back-and-forth
    loop: `delay` = the wait, `iterationStart` .5 or 1.5) or its round's start (any other loop of 4 s or less: a bob, a bounce: offset
    into their round they jumped 2-4.5 px, a vm2 bounce 10.8). The wait is under one round; a loop of 4 s or less ends its round by
    8 s; a long one (fw-shafts) may not start at all. Round 2's phase move put three vm4 crew of the scene in step.
  - The move counts the time it plays, not wall time: a spot paused (`.mo-off`: off screen, the page hidden) stops its move's clock
    (the 6 s step and the 8 s end wait too), so one back before the end still ends each round mid-swing (back at 7.3 s after going
    away at 2 s it snapped 4 degrees). Its view no longer showing (another tab: the browser drops its loops) ends the move at once,
    unseen: back on that view it is still (it came back with endless loops that snapped at 8 s).
  - Loops the browser makes anew while a spot moves (a render takes it out and puts it back; mounted again or not) carry on where
    the old ones were: timed again from the stylesheet's timing (`FWT`), set to the move's play time, and after the 6 s step given
    the round end their old one had. fwmSweep does it for spots mounted in that code (before a frame shows them); an
    `animationstart` listener on the spot for the rest (one frame may show the restart). A re-render at the tail's far end jumped
    10.5 degrees; one after the step looped again and snapped.
  - The move starts in a task of its own (`setTimeout` 0): inView may play a spot inside a frame (its check as a scroll ends at the
    page end), and Chrome draws a loop made and retimed there untimed in that frame (Kitty's tail at -6 for one frame).
  - The spot's classes, aria-hidden and drawing are fwMount's: a render that writes its className whole gets `.fwm`, the wrapper
    classes, `.fw-rm` and `.fwm-go` back (a MutationObserver on each spot's class, toggles with a force so no record loops; also on
    each kept fwMount call), and the move carries on (same loops); one that emptied the spot gets the drawing again at its next
    fwMount. Without this the art printed, showed in forced colours and never moved again.
  - Art put in without fwMount: everything inside a drawing (an svg with an fw- class) not in a spot is stopped too (the champagne's
    fizz circles carry no class and looped for ever: New Year's, PB, the sunny look's spritz). Scoped to an svg so the browser rejects
    it at once for every other element (a rule whose last part matches any element walked every element's ancestors on every style
    pass). The bundle's other classless loop, `.fw-speed i`, is drawn by no FW call.
  - The switch in forced colours: no backgrounds there, so every switch drawn this way (`.gsw-k`, `input.gsw`) gets an edge inside its
    track (outline, its size kept), a ButtonText knob, and on a Highlight track with a HighlightText knob.
  - Kit: q97 `bundle` checks ids differ from call to call (no id in two of seven drawings) and the run no longer hides duplicate-spot
    reports; `mount` puts every drawing (holiday and weather looks, Ashley, Kitty, friends, the scene) in without fwMount, bare and
    in its wrapper; `keep` writes a spot's className mid-move and empties one; `start` checks every frame for 3 s, a bob and a vm2
    bounce in the go frame (under 0.5 px), and two vm4 crew with offsets in one half not in step; a new `life` section re-renders a
    moving spot (1 s, 2.6 s, 6.5 s), leaves its view mid-move, and scrolls it away mid-move; `switch` looks at it in forced colours
    (light and dark); `rules` expects a spot scrolled away mid-move to wait and finish its move when back.
- Review round 4: the forced-colours edge took the focus ring of a focused `input.gsw` (same specificity as `input:focus`, later):
  Fluid limits' No limit switches, whose label has no ring, showed no keyboard focus in High Contrast (phone layout; `html.dk
  :focus-visible` still won at desktop width). A last rule in the same block, `input.gsw:focus{outline:2px solid CanvasText;
  outline-offset:1px}`, gives back the app's ring (on mouse focus too, as before), on or off. Kit: q97 `switch` Tabs onto Animate the
  world and both No limit switches (off and on) in forced colours, light and dark, and requires focused to differ from blurred; a
  self-test puts the edge back over the ring.
- Review round 5: round 3's guard part `body svg[class*="fw-"]:not(.fwm *) *` made Chrome (Blink) restyle the whole subtree of any
  element whose class changed: a match on the class attribute in a part that is not the last, with `*` after it, gives the `class`
  attribute a whole-subtree invalidation set. No drawing needed to be there: a class on html or body restyled the whole page (8,380
  elements for ten toggles on plan-adjust, base 10; about 8-9 ms a change at 6x), as did a ps-open sheet, a tab switch and a tap on the
  computer layout (Plan tab 669 to 3,469 elements). Safari was not affected. The part is now `body .fw-ch-fizz:not(.fwm *) circle`
  (both copies): the bundle's one loop on classless parts, reached by its group's class, so the invalidation is keyed on that class
  (back to 10 elements). A later bundle with another classless loop fails q97 `mount` (every drawing put in without fwMount) and
  needs its own part here, by class, never ending in `*` after an attribute match. Kit: q97 `restyle` counts the elements restyled
  (trace UpdateLayoutTree elementCount) for ten toggles of an unused class on html, body and the active view on plan-adjust, against
  main's plus 1% of the page a toggle; a self-test puts round 3's part back and must fail it.
- Design-chat issues for later items (from the verify run; none needed for 97), to send before the item that needs each: the art reads
  `var(--blue)`, which in the app is the ink blue #0B7399, not fred blue #179BCC (98+); under Reduce Motion / `.fw-rm` the scene's
  translucent shadows and rims go opaque (103); `FW.scene()` ids without a prefix ("undefinedsky") (103); 'shaved' hair draws like
  'short' (99); Kitty's tail tip and stolen-cap brim clipped at the SVG edge (102); a confetti deco left in the race-day and birthday
  looks (101); `fw-dance` ignores the bundle's own Reduce Motion rule (harmless in the app: html has no fw-anim then); loops whose
  first keyframe is off the rest pose start with a small jump from the still pose (`fw-ch-sway` -1.6 degrees, vm3 crew: 100;
  `fw-wob`, `fw-fog`, `fw-float`, `fw-swag`, `fw-peek`: 102-103).
- Kit step (Mac Studio, 2026-11-06): no new screens beyond review round 2's `settings-fw` and `settings-fw-run` (needs
  `#prowBtn-worldmotion`), each checked on a screenshot: Settings scrolled to the blue "fred world" group, its one row Animate the
  world with the switch on, on the Cycling side and on the Running side (Settings has no graphite: the run theme colours Plan only).
  On main's page (fred/null.html = main 6a87e42, v120) both print `skipped (needs #prowBtn-worldmotion)`. No other screen: none shows
  fred world art until item 98 (fwMount has no caller). No exemption added in the kit step (the motion audit's 40 KEYFRAMES and its
  ON_LOAD_OK `.fwm.fwm-go` entry are the review's, above); inventory nothing removed with allow.json unchanged (item 97 only adds ids:
  prowBtn-worldmotion, pgT-fw, fwCss, fwJs). No app or kit code change was needed.
- Kit proof on fred97 (3dce12f, v121: main 6a87e42 + item 97), KIT_ITEMS unset, KIT_MAIN default (fred/null.html, main 6a87e42,
  v120): `kit: OK: 16 steps passed, 0 item tests skipped (5569 s)`; answer 1763 pass, smoke 14 checks, contrast 108 screens (242
  checks), layout 105 (311 opened) at 320/375/430 and 108 (320) at 390 (known on main unchanged: 41 / 33 / 35 / 37), inventory
  nothing removed, motion 116 screens (54 checks), budgets 108 screens all zeros and its self-tests (25 checks), q91 324, q92 285,
  q93 209, q95 43, q96 101 (900 s), q97 128.
- Kit step after the skeptic (2026-11-06), two findings, both in the kit: (1) the comment on settings-fw-run in lib/screens.mjs said
  it showed the run's graphite; Settings has none (`run-theme` is set only when the view is Plan), so the comment now says it is the
  Running side (sport toggle on Running), which looks like the Cycling side. (2) No kit screen showed the group on the computer
  layout (html.dk, 1100 px and up: Settings is a two-column grid, html.dk-set), where the RULES FOR ALL TEN ask for the same checks:
  new screen `desktop-settings-fw` (1280 x 800, needs `#prowBtn-worldmotion`) opens Settings from the sidebar's account button
  (`#sbAcct`, "Not signed in · Settings"; the header's account buttons are hidden at that width) and scrolls to the group. At
  150%/200% text a 1280 px window is not the computer layout (q22: 1100 px at the default text size), so it takes the header's
  button there (a first version that clicked only `#sbAcct` could not reach the screen at 150%/200% in layout's 390 pass).
  Screenshots (kit97/shots2): at 100% html `dk dk-set`, the group in the left column (x 264), its row 47 px, the switch on; at 200%
  the wide phone layout, the group under the header. On main's page it prints `skipped (needs #prowBtn-worldmotion)`. Its
  contrast, layout (390 pass, all three text sizes), motion and budgets checks passed alone before the full run. No exemption, no
  app change.
- Kit proof after the skeptic, on fred97 (3dce12f, v121), KIT_ITEMS unset, KIT_MAIN default (fred/null.html, main 6a87e42, v120):
  `kit: OK: 16 steps passed, 0 item tests skipped (5585 s)`; answer 1763 pass, smoke 14 checks, contrast 109 screens (244 checks),
  layout 105 (311 opened) at 320/375/430 and 109 (323) at 390 (known on main unchanged: 41 / 33 / 35 / 37), inventory nothing
  removed (desktop-settings-fw in its snapshot), motion 117 screens (54 checks), budgets 109 screens all zeros and its self-tests (25
  checks), q91 324, q92 285, q93 209, q95 43, q96 101 (899 s), q97 128.
- Merged 2026-11-06 (main 2f8c5c9, v121; pushed, deploys). The log entry is in QUEUE_LOG.md. The review ran 6 rounds (round 6 dry,
  rounds 4-6 at the strict bar): 35 confirmed and fixed. `fred/null.html` is rebuilt from main (byte-equal to fred97's), so later
  items' q97 and budgets runs compare against a main that has item 97.

## Item 98 · Weather card: fred in the living sky (cache v122)
- Bundle: the design chat's rebuild of v4 at 2026-11-06 17:29 EST (`FW.built`; still "v4" in the markers and FW.version, so only
  the build time tells it from 06:14), inlined with `node scripts/fw-inline.mjs ~/Dropbox/00_T/handoff` (never by hand); its own
  header comments in both blocks carry the 17:29 time. An independent check found it good for 98 (probe98/verify-bundle2.json).
- Decisions from the app chat, followed:
  - The looks are the bundle's as shipped, `FW.bird({wear: FW.WX_WEAR[kind]})`, not QUEUE 98.2's words: sun shades + spritz, heat
    shades + sweat, freeze beanie + scarf + puffs, wind scarf, clouds none, fog the cap lamp and its beam, rain umbrella, snow
    beanie + scarf. A clear night (wxSkyOf gives no sky; the card has a forecast) is `FW.WX_WEAR.night` (the vest only: no 'light',
    which would draw the fog beam), mounted with o.still. wear is always an array (a string throws in the bundle).
  - Rain without the flap: the bundle draws a still copy of the right wing over the umbrella while the real wing flaps under it
    inside .fw-bird (a doubled wing at each flap peak). Until the design chat fixes it (FROM-APP-CHAT-3.md point 6), rain is mounted
    without o.cls 'fw-bird' (bob and blink still move); every other look gets 'fw-bird'. Said in the code (WX_FRED's comment): the
    item that takes the fixed bundle puts the flap back (rain: {cls:'fw-bird'}).
  - Plumbing fix (fwmA / fwmEnd): each infinite loop gets only the whole rounds that fit before FW_SETTLE_MS,
    `iterations = floor((FW_SETTLE_MS - wait)/d)` (wait: the delay fwmA sets, or the stylesheet's for a loop it does not re-time);
    fwmEnd takes `min(that, the round end it computes)` (it now judges by the stylesheet timing, FWT, since the loop is no longer
    endless when it runs). A loop with no whole round in 8 s (the scene's 20 s loops) stays at rest. No loop in the 17:29 bundle is
    alternate: the alternate branches stay (harmless, for a later bundle) and the comments no longer call them the bundle's.
    Own addition, found by reading every frame: fred's bird has no fw-pN class, so his blink (4 s) and bob (2 s) have no offset and
    their last round ends at exactly 8 s of their own time, which is a frame after the move's clock (a new or resumed animation starts
    on the next frame). The 8 s cut then landed a frame early and snapped the blink half open to open. fwmTick's last step now lets
    a timed loop's last round finish first (fwmLeft: the longest remaining end of a loop fwmA timed, at most 500 ms, and not past
    9 s of play), then takes .fwm-go off: no step in that frame.
  - Cache v122 (sw.js CACHE and APP_BUILD).
- Built (index.html): wxCardHTML marks the look on .rwx-g (data-fred: the sky, or night; the no-forecast card has none, so no fred);
  wxDress calls wxFred after wxSkySet. wxFred keeps one layer per look, div.rwx-fred.rwx-keep (a fwMount spot, aria-hidden), right
  after .rwx-fog (z-index 2: fog drifts behind him, every word, z-index 3, paints over him), keyed 'wx:'+kind: the same look is kept
  through every render (Adjust's recrunch, a fresh Crunch); another look changed in place cross-fades with the sky (the same 480 ms
  and motionOK test as wxSkySet; .rwx-x / .rwx-pre / .rwx-out, data-fred-out while the old one fades), and the old spot is emptied
  and let go after 520 ms; on a fresh Crunch or under Reduce Motion the swap is at once. The run's fresh Crunch builds a new #runWx:
  runCrunchResult carries the fred layer into it, so the run keeps him like the ride's box does.
- Placement (my decisions): fred's base box (his 200-unit body) is --wxf = 88 px, the same size and place in every look; FW.box gives
  --fx/--fy/--fs on the layer and the svg is placed at x/200 and y/200 of it, width scale x 88. The box sits 0.33 x 88 = 29 px in from
  the card's right padding edge and 0.14 x 88 = 12 px down from its top: the card clips at its padding edge, and the umbrella paints
  0.3175 of his width right and 0.13 up at the top of his bob (measured: everything painted, at rest plus the bob's 12 units, sits
  inside the card in every look, both boxes, at 375 / 430 px and on the computer layout). The words beside him get padding-right
  `1.21 x 88 - 10 px` (to his body's left edge, 25.5 units in, plus a 6 px gap; the beam and the spritz reach under the reading by
  design: words paint over them, with item 87's feather): the temperatures, and the sub-line while it sits beside the square (review
  round 1: first the whole .rwx-main had it, so a sub-line under the square, always below his feet, lost an orphaned last word); the
  reading (.rwx-main) has a min-height so the tiles start below his feet. At 390 px "61° → 70°"
  then wraps to two lines (98.3: it wraps instead of sitting under him).
- The cut: a container query on the card (container rwx, inline-size): fred shows when its content box is at least
  max(305 px, 167 px + 6.25rem). 305 px content is a 340 px card; 167 px + 6.25rem keeps room beside him for the square and the
  widest temperature ("100°" at 2.75rem), so the cut grows with the text size: at 100% he shows from 375 px phones up, at 150% from
  390 px, at 200% only on cards of 425 px or more (a 430 px phone is 398: out). Without container queries (old browsers) he never
  shows. Left out is display:none, so he is never seen, never moves and is paused.
- The computer layout (html.dk): he goes top right of the box, as on a phone. The ride's results column gives the box 276 px at a
  1280 px window (under the cut: no fred, no room kept), 436 px at 1440, 532 at 1920; the run's box is 360 px at 1280 (he shows).
- The entrance (98.6): `.r-wx.wx-arm *{animation-play-state:paused}` pauses him and fwMount's clock watches only .mo-off, so a fred
  seen while the box waits would spend his move paused and unseen. While the box is armed his layer is display:none (so
  IntersectionObserver never calls him seen: his move cannot start); as it plays (.wx-go) he fades in with the sky (a new one-shot
  @keyframes rwx-fred-in, 700 ms, as the sky's 700 ms transition: an animation because a transition does not run from display:none)
  and is seen then. Tested with his top on the screen while the box waits.
- Print: his layer out with the sky (q87's print rule now names .rwx-fred) and the reading's padding given back. Forced colours:
  item 97's spot rule (the drawing out, the box and the room kept).
- 98.5: no change to wxLoop: fwMount registers loopWhileVisible on fred's spot itself (paused off screen and when the page is
  hidden), and a clear night's fred is still (o.still), so the box needs no watch of its own for him.
- Graphite (the run): fred's ink outline is about 2.6:1 on the run's sky and the fog beam reads khaki; the art is aria-hidden, every
  word keeps the item 87 feather over him and the beam. Left as the bundle draws it (a note for the design chat if Mark wants more).
- fred once on screen: the ride's #results and the run's #runResults are not shown together: the run (sportSet, runCrunchResult)
  hides #results but keeps lastResult, so every path that redraws the ride's results checks that #results is shown first
  (refreshResults since review round 2 of the v5 build, below; before that a Units change or a closet temperature on the run side
  showed the ride's box again under the run's); during a cross-fade the old fred is fading out (.rwx-out) for 520 ms. Since review
  round 4 the rule is also kept where results are shown and where the sport changes: render and the Clothing-only branch hide
  #runResults as they show #results (the mirror of runCrunchResult), runApply hides both when the sport shown changes (as sportSet
  does: a sport pulled from another device goes through syncRender's runApply), and each Crunch gives up after its forecast if the
  sport changed while it loaded.
- Kit: motion KEYFRAMES 'fw-l-in' sel is '.fw-anim .fw-scene.fw-enter .fw-L' (the 17:29 bundle gates it), and 'rwx-fred-in' (tap:
  the entrance plays after the Crunch tap) is placed. q97: 'main' skips with a note when the main page has `<script id="fwJs">`;
  'still' allows later items' art (LATER: item 98's .rwx-fred and wxFred, only on a page that has wxFred; any other art or fwMount
  call still fails); the Kitty tail, start and life wording describe the new bundle's plain loops. lib/open.mjs takes opts.query;
  lib/screens.mjs passes a screen's query, takes `needs: 'css:<text>'` (a stylesheet rule's selector has it: fred is drawn only after
  a Crunch, so no element exists at load), and adds 19 screens (needs 'css:.rwx-fred', skipped on a page before item 98):
  plan-wx-fred-<sky> and run-wx-fred-<sky> for the eight skies and night (night: the ride at 8 pm, dark hours in the made-up
  forecast), and desktop-wx-fred (1440 x 900, rain). Each checked on a screenshot. New q98/q98.test.mjs (sections cache, looks,
  size, room, desk, keep, enter, settle, pause, still, media, once, self, main), with mutated copies of the page that must fail:
  rain with the flap, item 97's plumbing (the freeze puffs snap at 8 s), no entrance rule, no reading padding, a key that is not
  the look.
- Seen during the build (not taken: item 98 is built on the 17:29 build, as decided): the design chat shipped v5 at 2026-11-06 19:46
  EST (FROM-DESIGN-CHAT-3.md: points 1-10 of FROM-APP-CHAT-3, so likely the rain wing too). Its boxes grow for motion (umbrella
  0 -37 281 241, fog light -69 0 273 203). The item that takes it must re-check fred's insets: .rwx-fred's right (0.33 of --wxf) and
  top (0.14) were sized for the 17:29 umbrella (0.3175 right, 0.13 up at the bob's top); q98 `size` measures what he paints against
  the card edge and will say if v5's umbrella is cut. With the wing fixed, rain gets {cls:'fw-bird'} (WX_FRED) and q98's looks check
  for rain flips.
- Budgets (the kit; withdrawn in the kit step's fix, below): the build gave the frame rule a 1 ms share for fred world (BUDGET.fwMs: a
  screen over 4 ms passed if, with the FW animations paused, fred world added at most 1 ms to it), on readings of item 87's skies
  over 4 ms a frame at 6x (fred still: rain 3.6-3.8, snow 4.1-4.7, freeze 3.3). Those readings come from a busy host, not from the
  page: the same screens read 0.4-1.5 ms alone and 0.8-1.8 with fred moving on a quiet Mac Studio, and 3.4-4.8 on a budgets step run
  alone with the desktop busy (screen sharing with a busy browser on screen, WindowServer about 50%; the kit step's second fix,
  below), not only late in a long kit run as the first fix said. The share is gone and the rule is QUEUE.md's again (the whole
  screen at most 4 ms). The second 2 s window it brought for a screen over 4 ms (the lower kept) stays, now up to three, and since
  the second fix a frame is judged only next to a quiet host reference ("host busy" otherwise; read with the screen held still since
  the third). The flag for the app chat stays
  (the first fix withdrew it; the second puts it back): item 87's sky alone, fred paused, takes 3.6-4.3 ms of the 4 ms at 6x while
  the desktop is busy (0.4-1.5 on a quiet host), so on a phone already busy the skies leave fred world little room.
- Contrast (the kit): SOLID_ALLOW gains `.rwx-fog` (item 87's fog bands, blurred gradients over the whole box, the same sky as
  .rwx-scene, already allowed): no kit screen had shown ?sky=fog before item 98's.
- Not changed: a 320 px phone at 200% text has no room for "100°" beside the icon square (it runs 5 px past the card edge, as on main;
  fred is left out there). Real temperatures in the kit's forecast fit.
- Runs on fred98 (q98-wx-fred c4852b0, v122; main page fred/null.html = 2f8c5c9, v121), Mac Studio, one at a time: q98 `OK: item 98:
  Weather card, fred in the living sky (224 checks)`; q97 (main as its second argument) `OK: item 97: ... (125 checks)` (its main
  section skipped with a note); motion `OK: motion audit: Reduce Motion still on 136 screens, nothing moves before a tap (7 first loads
  + every screen), only transform / opacity / bar widths animate (54 checks)`; budgets `OK: fred world budgets: 128 screens (30 with
  fred world art) ... (25 checks)`; smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`; contrast on the weather screens
  (22) `OK: contrast AA on 22 screens, no new solid colour blocks (0 known on main) (70 checks)`; layout on the same 22 at 320 and
  390 px x 100/150/200% `OK` (66 opened each, no new failures); npm test 1763 pass, 0 fail. The whole kit (runkit.sh) is the kit step's.
- Review round 1 (the acceptance checkers, eight findings; all real, all fixed; app 20770e2):
  - Look: the room was padding-right on the whole .rwx-main, so the sub-line under the square (.sub-wide: it spans the card, 33-89 px
    below his feet at every phone width) wrapped a last word ("10:30") onto a line of its own at 375-430 px (41 of 101 screens). Now
    the room is on the words beside him: `.rwx-temps` and `.rwx-main:not(.sub-wide) .rwx-sub` (the 768 px card, where the sub-line sits
    beside the square, 8 px above his body's bottom, keeps it); print gives both back. wxFitRows measures the sub-line with the room on
    (it takes .sub-wide off first), so a sub-line that would wrap beside him goes under the square and keeps the card's width. The sub
    lines now match main's on all 24 of the checker's screens (ride and run, night and sun, 375/390/430 px, 100 and 150%). q98 room:
    a sub-line under the square reaches the card's content edge, the one beside the square and the temperatures keep the room; the
    room grid adds a clear night (ride) and the run's sun at 375-430 px, and needs the under-the-square case seen with fred (the night
    at 390 px among them). Fails on the first build (24 screens, subEdge -96.5 px) and on a mutant with the room on .rwx-main.
  - Motion (Chromium only): between the 6 s step and the 8 s end some loops have played their rounds (finished, fill none: the rest
    pose) while the blink still runs. Paused then (.mo-off: off screen, the page hidden), Chromium draws a finished loop that was cut
    short with updateTiming in a mid-round pose (WebKit does not), and loopWhileVisible takes .mo-off off only after his first frame
    back on screen, so that frame showed it and the next snapped to rest (sun: the bob 3 px, the fizz, the wings ~3 degrees). Fix in
    fwmA: `a.onfinish=()=>a.cancel()` (a loop that has played its rounds comes off its part: the rest pose it already showed; cancelled
    CSS animations stay off through play-state changes and come back when .fwm-go comes back, checked in Chromium 141 and WebKit 26). It
    also covers loops that end before the step (a later item's crew: an 8 s blink offset -2.3 s ends at 5.7 s). q98 pause: scrolled
    away at 6.3-6.6 s of play (sun, heat, freeze), back 600 ms later: in his first three frames on the screen every part whose loop is
    done (no animation in its active phase) is at rest. Fails on the first build (sun: the bob 3.0, a fizz circle 50, the wings 5.2) and
    on a mutant without the cancel.
  - Tests: enter runs in both boxes (the run: sport run, #runWx, staggerIn(#runResults)); self: the arm rule scoped to #results fails it
    on the run. desk opens the run at 1280 x 800 (360 px box: fred shown top right, nothing cut, room kept, no word over him) and size
    measures it there; self: no fred in the run's box at html.dk fails desk. keep reads both freds' opacity every frame of the cross-fade:
    no step over 0.2 a frame (scaled by the frame's length), the old one's last frame at most 0.02 and the new one at least 0.98 before
    the old spot goes at 520 ms (the checker's 3000 ms and 1600 ms fades fail it: last frames 0.38 and 0.16); and a card without a look
    put in place in motion: while the old fred shows (opacity over .05) the room stays and no word is over his body (the checker's
    mutant without the data-fred-out rule fails it). All in self.
  - Kit, motion: the static check's fw-l-in selector is the page bundle's own: a page whose FW.built is before 2026-11-06 17:29 (main
    up to item 97, 06:14) is judged on the ungated `.fw-scene.fw-enter .fw-L`, a later one on `.fw-anim .fw-scene.fw-enter .fw-L` only
    (not both for every page: an ungated rule on a 17:29 page still fails, checked on a mutant). Main 2f8c5c9 passes it again.
  - Kit, q97 still: a later item's FW use or fwMount call is allowed only inside its function's body (wxFred's braces matched, strings,
    template literals and line comments skipped), not on any line after it; a self-test puts `FW.kitty({})` on a line after wxFred and
    must see it. The checker's mutant (a line after wxFred) fails; its control fails as before.
  - Runs on fred98 (20770e2, v122; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in two runs (it is near the 10 min
    step limit whole), cache/looks/size/room/desk/enter/media/once/main `OK ... (216 checks)` and keep/settle/pause/still/self `OK ...
    (42 checks)`; the new checks fail on the first build (c4852b0: room 24 screens, pause 3 looks) and on the checkers' own mutants
    (fade1600, fade3000, fredout, runenter2, deskrun); q97 (main as second argument) `OK: item 97: ... (126 checks)`; motion in its
    three passes: motion `OK (20 checks)`, load `OK (22 checks)`, reduce FAIL 1 on run-results (`span.dr-b > b`, white-space
    changed by dayFitRows in 4 frames under Reduce Motion), which main 2f8c5c9 and the first build fail the same way at 22:28 (the
    build's full motion run passed earlier the same evening: the run's results late in the day; not item 98, left for the app chat); budgets `OK ...
    (25 checks)`; smoke `OK (14 checks)`; contrast on the 22 weather screens `OK (70 checks)`; layout on them at 320 and 390 px x
    100/150/200% `OK` (no new failures); npm test 1810 tests, 1763 pass, 0 fail.
- Review round 2 (the acceptance checkers, three findings; all real; app 54a0d57):
  - Motion: loops the browser makes anew after the 6 s step (a fresh Crunch plays the box's entrance again; a render takes the spot
    out and puts it back) were ended by fwmEnd(a, r.st), the clock at the step. The live loops there were ended by their own time,
    which runs a frame behind the clock (about 5984 against 6001), so a 2 s loop whose round ends at 6 s (fred's bob and flap, heat's
    sweat, freeze's first puff: the 17:29 bird has no fw-pN offset) got iterations 3 (end 6000) and its new copy 4 (end 8000): it came
    back mid-round and moved again until 8 s (the checker: sun at 6.5 s, the wings 7-8, about 4 degrees; masked in the app's flow by
    the fade-in, a one-frame jump when the spot is put back with no fade). Fix: at the step fwmTime records r.se, the earliest own
    time of the loops it ends there (only loops fwmA timed from endless, so a running one-shot such as rwx-fred-in cannot pull it
    down), and fwmA ends a new loop by r.se. That alone left one frame: a loop made anew with no round left (iterations 3, its time
    6500) was drawn once mid-round by Chromium before its finish event cancelled it, so fwmA now cancels such a loop at once (its end
    at or before its time), before any frame. q98 remake (new section): the sun look at 6.5 s of play, a fresh Crunch (the tap, as
    Playwright makes it) and the spot taken out and put back with wxFred after it and alone; every frame of the bob (.fw-ch) and the
    wings against their rest pose, none over 0.05, and every timed loop on them seen after the step keeps iterations 3 / end 6000. On
    the round-1 build (20770e2) all three fail (worst 9.6-10.5, loops it4/end8000); self2: a mutant with fwmEnd(a, r.st) and no
    immediate cancel fails it. (A loop the browser makes as the entrance shows him again is still timed at its first frame by
    animationstart, item 97's path: drawn once untimed at its start, the rest pose; the check reads the pose, and judges only timed
    loops' rounds.)
  - Tests, keep: q98 never checked that the new look moves after a look changed in place (rule a). fade() now reads, every frame,
    whether the new spot has .fwm-go and running fw- loops; keep needs that within the fade's 900 ms (seen at about 20 ms) and, in the
    keep section, the new look settled (.fwm-go off, nothing running) 8.7 s after the change. self2: the checker's newstill edit (the
    faded-in spot mounted with o.still) fails it, and so does the checker's own mutant (mut-c2t-newstill: keep FAIL 1).
  - Tests, size: q98 never checked fred's size. geo and room now read his base box and its place from the card's padding edge: 88 x 88
    px (--wxf), 0.33 x 88 = 29.04 px in from the right, 0.14 x 88 = 12.32 px down, within 0.5 px, in size (every look, both boxes, 375,
    430 and the computer layout), desk (1440 ride, 1280 run) and room (every width and text size he shows: 25 cases). self2: --wxf
    70px fails size; the checker's mut-c2t-small70 fails size (FAIL 5) and mut-c2t-small (48 px) size and desk (FAIL 7).
  - q98 is now run in three parts (about 9.5 min whole): cache,looks,size,room,desk,enter,media,once,main (217 checks, 4.0 min);
    keep,settle,pause,still,self (44, 4.4 min); remake,self2 (8, 1.0 min).
  - Runs on fred98 (54a0d57, v122; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in its three parts, all OK
    (217 + 44 + 8 checks); q97 (main as second argument, Q97_REPO wt-q98) `OK: item 97: ... (126 checks)`; motion: motion `OK (20
    checks)`, load `OK (22 checks)`, reduce FAIL 1 at 00:13 (`span.dr-b > b`, white-space set by dayFitRows in 4 frames, on
    run-wx-fred-clouds and run-wx-fred-rain), then main's 4 run screens OK at 00:20, the run screens alone (`^run`, 13 screens) OK on
    this build and on 20770e2 just after, and the whole reduce pass again at 00:28 `OK (20 checks)`, 136 screens: an intermittent
    dayFitRows case in main's code (round 1 saw it on main), not this round's change (fwmA/fwmTime/fwmTick only); budgets `OK ... (25 checks)`; smoke `OK (14 checks)`; npm test 1810 tests, 1763
    pass, 0 fail.
- The bundle's v5 (2026-11-06 19:46 EST, FROM-DESIGN-CHAT-3; an independent check passed it for 98: probe98/verify-bundle3.json,
  groups boxes, motion and app97, problems C3, C7, C12, C13, C14), inlined with `node scripts/fw-inline.mjs ~/Dropbox/00_T/handoff`
  (never by hand): FW.version '5', FW.built '2026-11-06 19:46 EST', the page loads with no console errors. Cache stays v122 (the
  branch is not merged). The API and FW.WX_WEAR are unchanged; three weather boxes grew for motion (sun -14 0 218 202, fog -69 0 273
  203, rain 0 -37 281 241); the bob is 3 units about his feet (transform-box view-box, 100px 186px); no loop over 4 s but the fw-p2
  8 s blink (not in fred's bird).
  - Rain flaps again (decision above, now taken): v5 leaves out the flapping right wing when that wing holds a prop (HOLD_R: the
    umbrella among them), so the still copy over the umbrella is his only right wing. WX_FRED drops `rain:{}` (rain gets
    {cls:'fw-bird'} like every other look); its comment says why. Read in the card every frame of a flap, ride and run: one right
    wing at every frame, none in a flapping group, the left wing flapping 0 to -6 degrees (127 frames).
  - Place and size, measured through his whole move (kit2/q98/reach98.mjs: the look's drawing in a moving sandbox spot, every loop
    paused and set to each 20 ms of 0-4 s, each pose painted on a canvas with 40 units of room round the box; units of his 200-unit
    base box, painted [L T R B]):
    17:29 build at rest / through the move: sun [-3,28,194.5,195] / [-3,17,194.5,195]; heat, wind, clouds [25.5,34,194.5,195] /
    [25.5,23.5,...]; freeze, snow [25.5,16.5,...] / [25.5,5.5,...]; fog [-60,18,194.5,195] / [-60,7,...]; rain (no flap)
    [25.5,-14.5,263.5,195] / [25.5,-25.5,263.5,195]: 27.9 px right of his box (room 0.33 x 88 = 29.04) and 11.2 px above it (room
    0.14 x 88 = 12.32).
    v5 at rest / through the move: rest the same in every look; the move rises 5.5-6 units (was 10.5-11): sun top 22.5, heat, wind,
    clouds 28.5, freeze, snow 11, fog 12.5, rain (with the flap) [25.5,-20.5,263.5,195]: 27.9 px right (room 29.04, 1.1 px to
    spare, as before) and 9.0 px above (room 12.32, 3.3 px to spare, was 1.1). Left reach (toward the reading) and the bottom (toward
    the tiles) are the same as at rest in every look and the same as the 17:29 build (fog's beam -60 units, the spritz -3, his body
    25.5; his feet 195). Nothing is cut by the card and nothing sits closer to a word: the insets (0.33 / 0.14 of --wxf), --wxf 88 px,
    the reading's room and min-height and q98's expected numbers are unchanged. The CSS comment (q98 fred) gives v5's box and painted
    numbers. (The box's own reach is larger, 40.5% right and 18.5% up for the umbrella, but the svg has overflow visible: only what
    is painted counts.)
  - Kit, q98: cache needs the 19:46 build or later; looks needs, for rain in both boxes, the fw-bird wrapper and, every frame of one
    flap (2.1 s from his move's start), a flapping left wing reaching -5 degrees or more and exactly one right-wing path (WING_R) in
    no flapping group; size and desk judge the card edge on the union of his rest raster and his whole move (reach98's sampler, once
    per look; it replaces the fixed 12-unit lift), print the numbers above, check that every moving look's move was sampled (its loops
    ran, his top rose) and that the move reaches no further left or lower than his rest pose. self: rain without the flap (WX_FRED
    `rain:{}` back) fails looks; rain with the flapping right wing drawn under the still one (bird() made to draw it whatever the
    wing holds, the 17:29 doubled wing; a copy of the page) fails looks (2 right wings, 1 flapping). C14: the item 97 plumbing mutant
    now cuts the page from `function fwmTick(` to `\nfunction fwMount(` and puts back main 2f8c5c9's text for that span whole
    (q98/plumb97.txt: fwmTick, fwmTime, fwmStart, fwmA, fwmEnd; it refuses a copy where fwmLeft or the whole-round cap is left), so
    no fwmLeft and no cap: it fails settle on the sun look with a step of 23.2 (his blink cut half open in the frame .fwm-go comes
    off). (The round-2 kit's mutant replaced fwmA/fwmEnd and fwmTick's first line; the verify run's C14 was on the earlier one, which
    kept fwmLeft and did not fail.)
  - Kit, motion: KEYFRAMES['fw-speed'].sel is '.fw-anim .fw-speed-l' (v5's own class for the speed lines), taken from the page's
    bundle build as fw-l-in's is: a page whose FW.built is before 19:46 (main's 06:14, this branch's old 17:29) is judged on
    '.fw-anim .fw-speed i' only. Static audit OK on main's page (fred/null.html, 2f8c5c9) and on this one.
  - q97 compares the blocks with the handoff's v5 files byte for byte: OK.
  - Runs on fred98 (v5, v122; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in its three parts, `OK ... (219 checks)`,
    `OK ... (45 checks)`, `OK ... (8 checks)`; q97 (main as second argument, Q97_REPO wt-q98) `OK: item 97: ... (127 checks)`;
    motion `OK: motion audit: Reduce Motion still on 136 screens, nothing moves before a tap (7 first loads + every screen), only
    transform / opacity / bar widths animate (54 checks)` (801 s); budgets `OK: fred world budgets: 128 screens (30 with fred world
    art) ... (25 checks)`; smoke `OK (14 checks)`; contrast on the weather screens `OK: contrast AA on 22 screens ... (70 checks)`;
    layout (LAYOUT_ONLY the same screens) at 320 and 390 px x 100/150/200% `OK`; npm test 1810 tests, 1763 pass, 0 fail.
- Review of the v5 build, round 1 (the acceptance checkers: six findings, two of them the same timer; all fixed; app 5c1b768 and
  e10c736):
  - Motion: wxFred's fade path set cur._wxT (the old spot's removal at 520 ms) over his own fade-in timer (N._wxT, which takes
    .rwx-x off at 520 ms) without clearing it, so a second look change in place before that timer fired took .rwx-x (the only
    transition rule on him) off the fred fading out and he dropped to 0 in one frame (440 ms apart: 0.47 to 0; 470 ms: 0.72 to 0),
    while the sky beside him faded on (wxSkySet clears W._wxS2). Now `clearTimeout(cur._wxT)` first. No app path makes two looks
    change in place within 520 ms (a new look needs a new forecast: a tapped Crunch is fresh, the quiet refresh is at most every
    10 minutes; the checkers reached it only by calling wxPut straight): hardening, at no cost. Seen while checking it, not changed
    (not a finding, the same unreachable timing): a look changed in place while the box's entrance plays (.wx-go, the first second
    or so after a fresh Crunch): a spot made then fades in by rwx-fred-in (700 ms), and if the look changes again while that runs,
    that spot goes to 0 at once (the animation, not the 480 ms transition, held his opacity). For the app chat if the entrance and
    the cross-fade ever need to meet.
  - Print: the room is gone on paper, but wxFitRows had measured the sub-line with it on, and nothing measures again for print
    (real printing lays the page out for print right after beforeprint, with no frame, observer or timer between: checked with
    page.pdf), so a sub-line under the square only for fred's room (375-430 px phones at 100% text) printed under it, the card 13 px
    taller than main's. Now wxFitRows, when the sub-line wraps, measures it once more with the room off (a class on the reading for
    that moment, .sub-m0: the sub-line's padding-right 0; the first try set and cleared an inline padding-right, which the motion
    audit counts as scripted motion, 4 writes within 500 ms of load on 6 weather screens; a class change wakes neither the audit nor
    fitAll's MutationObserver) and marks one that fits then: .sub-room. The
    q98 print rule puts a `.sub-wide.sub-room` sub-line back beside the square (main's defaults: the square over both rows, the
    temperatures at the end, the sub-line in column 2 with its 4 px margin). Real print (page.pdf, Letter) of the run at 430 px in
    fog and the ride at 390 px in sun: "Sunny" at x 113.2 pt and the same y as main's print (the v5 build: 60.7, under the square).
    A sub-line that wraps without him (320 px) has no .sub-room and prints under the square, as on main. On screen nothing changes.
  - Tests, keep (the run): the run's carried fred was checked by his div only, 500 ms after a Crunch made mid-move, so a fred drawn
    anew in the new box (a new svg and fwMount record, a new move) passed. Now runKeepRun waits for him to settle, tags his div, svg
    and fwMount record, makes a fresh Crunch, and needs a new box with the same three, one spot, no .fwm-go and nothing running 800 ms
    after it and a second later. self2: `if(f){ fwMount(f, ''); nw.prepend(f); }` in runCrunchResult fails it.
  - Tests, keep (twice): an API check (wxPut called straight; labelled so in the test): sun, then rain and fog 440 ms apart, then rain
    and a card without a look 470 ms apart, begun once the entrance is over; every spot's opacity every frame (a spot gone reads 0):
    no step over 0.2 a frame on any, then one fred (fog) or none, data-fred-out gone. Worst step 0.14 on this build; self2: the
    fade-in timer left (no clearTimeout) fails it.
  - Tests, room: no tested card fell between 289 and 342 px, so the 305 px floor of the cut was never pinned (a 260 px floor
    passed). The grid adds 360, 370 and 372 px phones for the ride's rain at 100% text: out at 360 and 370 (cards 328 and 338,
    content 294 and 304), shown at 372 (card 340, content 306). Correction to the cut above: the card's padding and border are 34 px,
    so 305 px of content is a 339 px card, not 340 (a 371 px phone: card 339, fred shown); q98's card rule is `cardW < 339 && on`
    and the CSS comment says 339. self2: `max(260px, ...)` fails room at 360 px (fred in a 328 px card).
  - Tests, still: the drops count was read and never used (and counted the drops the card clips: 30 on a good build). Now still
    opens rain and snow under Reduce Motion and counts drops (.rwx-rd) and flakes (.rwx-fl b) drawn inside the scene's clip (its box
    within the card's padding box): none (30 and 28 in the sky, all above its edge). self2: drops and flakes at top 30% under Reduce
    Motion fail it (25 drops, 28 flakes in view).
  - Tests, media: print as paper gets it: frames and resize listeners stopped, beforeprint sent, print media: the run at 430 px in
    fog and the ride at 390 px in sun (under the square on screen, for his room) print the sub-line beside the square, the ride at
    320 px in rain (it wraps without him) under it; with the main page given, main prints each the same, at the same card height
    (402, 418, 503 px). The v5 build fails the first two. self2: no .sub-room fails it.
  - q98 in its three parts: cache,looks,size,room,desk,enter,media,once,main (226 checks, 4.7 min); keep,settle,pause,still,self
    (47, 4.8 min); remake,self2 (14, 1.5 min).
  - Runs on fred98 (e10c736, v122; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in its three parts `OK ... (226
    checks)`, `OK ... (47 checks)`, `OK ... (14 checks)`; q97 (main as second argument, Q97_REPO wt-q98) `OK: item 97: ... (127
    checks)`; motion: the motion and load passes clean, reduce FAIL 1 (`span.dr-b > b`, white-space set by dayFitRows in 4 frames, on
    run-wx-fred-sun, -freeze and -wind; dayFitRows sets and clears an inline white-space on every fit, so any load where fitAll runs
    in 4 frames within 500 ms trips it: the v5 build b3af2e0 fails the run screens' reduce pass 2 runs in 3, once on run-results
    without fred; main's 4 run screens passed 3 of 3 just after), then the whole reduce pass again `OK: motion audit: Reduce Motion
    still on 136 screens ... (20 checks)`; budgets `OK: fred world budgets: 128 screens (30 with fred world art) ... (25 checks)`;
    npm test 1810 tests, 1763 pass, 0 fail.
- Review of the v5 build, round 2 (the acceptance checkers: one finding, real, fixed; app aabe18a):
  - fred twice on the page: a ride Crunched, then the run Crunched (#results hidden, lastResult kept), then Units changed on the run
    side (Settings opens there: Advanced, Units) or a closet temperature edited: refreshResults ran render(lastResult) with no
    check, and render shows #results, so the ride's box (and its fred) came back under the run's: on a 390 px phone the run's fred at
    page y 1173 and the ride's at 2353; on the computer layout at 1920 x 1200 both on screen at once (the ride's column at the top).
    Main shows both panels the same way (no fred there): older than item 98, which made it a second fred. Fix: refreshResults
    returns when #results is not shown, as carbsSettingsRecrunch, bikeDef, setSwitch and the bottle default already check (the
    Clothing-only branch had that check; it now covers both). The other redraws with no such check (recrunch from Adjust, the
    bottle-size question, botChanged, tgCaf, fluidOverride) are controls inside the ride's results or its Adjust sheet, which opens
    only from them: not reachable on the run side. Not changed, as on main: a Units change does not redraw the run's own results
    (they keep the old units until the next Crunch).
  - Tests, once: sideRun: the ride Crunched (wind, motion), Units changed on the ride side (its box still shown and redrawn: its text
    changes), the run Crunched, Units changed on the run side through Settings, back to Plan (settings.units is the new one), and a
    closet temperature edited (an input event on #closetList): after each, #results hidden, #runResults shown, fred at most once
    on the page (and scrolled to 0, 400, 1200); again on the computer layout at 1920 x 1200 (scrolled to 0 and 150). self2:
    refreshResults as main has it fails it (the ride's box shown again, two freds).
  - Runs on fred98 (aabe18a, v122; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in its three parts `OK ... (229
    checks)`, `OK ... (47 checks)`, `OK ... (15 checks)`; q97 (main as second argument, Q97_REPO wt-q98) `OK: item 97: ... (127
    checks)`; motion `OK: motion audit: Reduce Motion still on 136 screens, nothing moves before a tap (7 first loads + every
    screen), only transform / opacity / bar widths animate (54 checks)` (all three passes clean this time); budgets `OK: fred world
    budgets: 128 screens (30 with fred world art) ... (25 checks)`; npm test 1810 tests, 1763 pass, 0 fail.
- Review of the v5 build, round 3 (the acceptance checkers: one finding, real, a test gap; the app unchanged, aabe18a):
  - Tests, keep: q98 never checked that fred's room goes when the look goes. #rWeather stays in place across renders and Crunches,
    and data-fred on it turns the room on (the temperatures' and the sub-line's padding-right, the reading's min-height); only
    wxFred's `else delete W.dataset.fred` clears it. A mutant without that else (the feels-like card after an offline Crunch keeps
    data-fred "sun", 96.48 px of padding and a 48.52 px min-height, no fred drawn; at 390 px and 150% text its sub-line goes under the
    square) passed every section. Now fade() and twiceRun read the box's data-fred, both paddings and the min-height (roomOf), and
    keep needs none left once the old fred is gone (the card without a look put in place: its last frame, about 900 ms; twice: after
    rain then the card without one); a new check takes the real path (offRun: a sun Crunch online, then the next day with Open-Meteo
    failing and a fresh Crunch, 390 px at 150% text): the feels-like card has no fred, no data-fred and no room, its sub-line placed
    as on a fresh page with no forecast (beside the square). self2: the no-else mutant fails all three.
  - Runs on fred98 (aabe18a, v122, rebuilt; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in its three parts `OK ...
    (229 checks)`, `OK ... (49 checks)`, `OK ... (17 checks)`; q97 (main as second argument, Q97_REPO wt-q98) `OK: item 97: ... (127
    checks)`; motion: the motion and load passes clean, reduce FAIL 1 (`span.dr-b > b`, white-space set by dayFitRows in 4 frames, on
    run-results and run-wx-fred-rain: the intermittent case in main's code, above), then the reduce pass again `OK: motion audit:
    Reduce Motion still on 136 screens ... (20 checks)`; budgets FAIL 1 on its own throttle self-test (a fixed loop 5.7 ms at 1x,
    13.9 ms at 6x, under its 2.5x bar: the machine, not the page), then again `OK: fred world budgets: 128 screens (30 with fred
    world art) ... (25 checks)` (15.7 ms at 6x); npm test 1810 tests, 1763 pass, 0 fail.
- Review of the v5 build, round 4 (the acceptance checkers: two findings, both real, fixed; app 38abbd6):
  - fred twice on the page when the sport changes under shown results without the sport menu: (1) a sport picked on another device
    (settings.sport syncs key by key, item 96): A shows a run's results, B picks Ride, A comes back to the front (visibilitychange,
    a pull): syncRender calls runApply, which switched only the theme and the form, so the run's results stayed under the ride's
    form, and the next ride Crunch showed both boxes (at 1920 x 1200 the ride's fred in the middle column and the run's in the right
    column at once; at 390 px both on the page). (2) the sport picked while a Crunch's forecast loads (the sport menu stays live
    while Crunch is disabled): a run Crunch, tapped or the quiet forecast refresh (wxAutoRefresh: Plan or the app back in front with
    a forecast over an hour old), landed after sportSet had hidden both and showed #runResults on the ride's side; the ride Crunch
    then showed both. Main has both paths with no fred (the run's panel beside the ride's): older than item 98, which made them a
    second fred, as round 2's Units path. Fix: runApply hides both sports' results when the sport shown changes (html.sport-run
    before and after; each hide only when shown, so a load or a runApply with no change writes nothing), as sportSet does; the
    run's Crunch returns after its forecast unless the sport is still run, the ride's unless it is still ride (inside the try: the
    finally gives the button back); render and renderClothingOnly hide #runResults when they show #results, the mirror of
    runCrunchResult hiding #results, so no path shows the two together.
  - Tests, once: twoDev (two devices on the q91 Firebase stand-in, the hooked page with FIREBASE_CONFIG set): A Crunches a run, B
    pulls it and picks Ride, A pulls (visibilitychange until settings.sport is ride): neither result shown, no fred; A Crunches the
    ride: only its box, one fred; B picks Run, A pulls: neither shown; A Crunches the run: only its box, one fred; at 390 x 844 and
    1920 x 1200. raceRun (Open-Meteo 1.5 s late): a run Crunch tapped, Ride picked while Crunch is disabled: the late Crunch shows
    nothing, then the ride Crunched: only its box, one fred; and the mirror (a ride Crunch tapped, Run picked, then the run); at 390
    px and 1920 x 1000; and the quiet refresh at 390 px (the run Crunched, Journal, the clock two hours on, back to Plan: the refresh
    a run Crunch, Ride picked while it loads). self2: runApply without the hide fails twoDev after the pull (the run's results and
    fred under the ride's form); the run Crunch without its sport check fails the race (its results on the ride's side); that and
    render as aabe18a fail it with two freds after the ride Crunch; the ride Crunch without its check fails the mirror (its results
    on the run's side). The refreshResults mutant (round 2) still fails once, now with the ride's box shown on the run side and one
    fred (render hides the run's box for it), so its check asks for the ride's box shown and the run's hidden, not two freds.
  - Runs on fred98 (38abbd6, v122, rebuilt; main fred/null.html 2f8c5c9), Mac Studio, one at a time: q98 in its three parts `OK ...
    (254 checks)` (6.5 min), `OK ... (49 checks)` (4.9 min), `OK ... (21 checks)` (3.0 min); q97 (main as second argument,
    Q97_REPO wt-q98) `OK: item 97: ... (127 checks)`; motion `OK: motion audit: Reduce Motion still on 136 screens, nothing moves
    before a tap (7 first loads + every screen), only transform / opacity / bar widths animate (54 checks)` (all three passes clean);
    budgets `OK: fred world budgets: 128 screens (30 with fred world art) ... (25 checks)`; npm test 1810 tests, 1763 pass, 0 fail.
- Kit step (the whole kit, tools/runkit.sh, on fred98 = q98-wx-fred 38abbd6, v122; main fred/null.html 2f8c5c9, v121; Mac Studio):
  - Screens: the 19 checked on screenshots (plan-wx-fred-sun, -fog, -rain, -night; run-wx-fred-fog, -rain, -night; desktop-wx-fred):
    each shows fred top right of its box in the look its name says (the umbrella in the rain, the cap lamp's beam in fog, the night
    vest at 8 pm), the ride's box white, the run's graphite; on main's page all 19 print `skipped (needs css:.rwx-fred)`. Nothing in
    the review rounds changed what they should show (the room on the words beside him, v5's rain flap, the print sub-line are all
    seen on them or tested by q98). desktop-wx-fred's comment now gives the cut as 339 px (v5 review round 1) and says its sub-line
    sits beside the square at 1440 (436 px card), so the room on a sub-line beside the square is audited there.
  - One screen added, where no audit saw fred: desktop-wx-fred-run (needs 'css:.rwx-fred'; 1280 x 800, ?sky=fog, the run Crunched,
    #runWx scrolled to): the run's box is 360 px on the computer layout, fred shows top right (graphite, his lamp's beam toward the
    reading, the look that reaches furthest under the words). At 150%/200% text a 1280 px window is not the computer layout (608 px
    card, fred shown); the screen waits for his display only on html.dk. Checked on screenshots at 100/150/200%; skipped on main.
  - Contrast (KNOWN_ON_MAIN, two entries, desktop-wx-fred-run only): it is the first kit screen to show the run on the computer
    layout, and main has two failures there, not item 98's (both read on main 2f8c5c9 with a probe: the run Crunched at 1280 x 800,
    the same colours): the sidebar keeps its light fill #F0F0F2 while its labels take the run's light ink #F2F2F7, 1.02:1 (Journal,
    Races, News, Not signed in, Settings); and the Plan column's "Upcoming · N" heading (#prHead) keeps the ride's ink #0D0D0D on the
    run's graphite page #26262C, 1.29:1. For the app chat (the run theme on the computer layout); they print as known.
  - Budgets: the frame rule's second look (item 98, above) had no self-test, so a pause that paused nothing (own = the whole frame)
    or a judge that ignored fwMs would have passed every fred world. Now frameOver(F, own) and ownCost(p) are functions the walk
    calls, and a self-test mounts FW.scene alone on plan-before, measures it (2.2-2.4 ms a frame at 6x) and again with the FW
    animations paused (0.05-0.06 ms): the pause must take more than half off, and at a frame budget just under, FW adding that much
    fails a share just under it, passes one just over, a screen under the budget is not judged on its share, and one over it with
    no second measure fails. Mutants (copies in kit98/mut): ownCost without the pause fails it (2.69 ms paused), frameOver with the
    share test always true fails it. In the walk no screen was over 4 ms on this run (costliest 2.22 ms, run-wx-fred-snow), so the
    second look did not run there. (Replaced in the fix below: the share is gone, and this self-test with it.)
  - First whole run (before the budgets change): `kit: OK: 17 steps passed, 0 item tests skipped (7155 s)`; answer 1763 pass,
    contrast 129 screens (4 known on main), layout 123 (365 opened) at 320/375/430 and 129 (383) at 390, inventory nothing removed,
    motion 137 screens, budgets 129 screens (31 with fred world art), q91 324, q92 285, q93 209, q95 43, q96 101, q97 127, q98 322
    (865 s, under the 1500 s step limit). No app change was needed.
  - Final whole run (after the budgets change; logs/runkit-20261107-092713-33970): `kit: OK: 17 steps passed, 0 item tests skipped
    (7150 s)`; answer 1763 pass, contrast 129 screens (4 known on main), layout 123 (365 opened) at 320/375/430 and 129 (383) at 390,
    inventory nothing removed, motion 137 screens (54 checks), budgets 129 screens (31 with fred world art, 26 checks: the new
    self-test 2.28 ms moving, 0.07 ms paused), q91 324, q92 285, q93 209, q95 43, q96 101, q97 127, q98 322 (865 s). This time three
    weather screens went over 4 ms at 6x and took the second look: run-wx-fred-rain 4.16 ms (own motion 3.7: FW adds 0.46),
    plan-wx-fred-snow 4.77 (4.25: 0.52), run-wx-fred-snow 4.59 (4.37: 0.22), all under the 1 ms share (the first run's costliest
    was 2.22 ms). Those readings came from a busy host (not only late in a two-hour run, as the first fix said: they come back on a
    budgets step run alone with the desktop busy, second fix below), and that budgets OK leaned on the share: under QUEUE.md's rule
    the step would have failed. The first fix withdraws the share; the second judges the frame only on a quiet host.
  - Fix (a skeptic, round 1): the share rested on sky costs that do not reproduce on a quiet host (they do on a busy one: round 2,
    below). Quiet, one test at a time on fred98 (38abbd6):
    budgets on the 20 weather screens, costliest 1.77 ms (run-wx-fred-snow; rain 1.32-1.48, snow 1.76-1.77, the others 0.83-1.27);
    kit98/fix/skycost.mjs, about 1, 8 and 20 s after go() and then with the FW animations paused (fred settles by 8 s, so the later
    windows are the sky alone): rain 0.74-1.47 ms, snow 1.04-1.50, freeze 0.38-0.86, wind 0.52-1.17. budgets.test.mjs: BUDGET.fwMs
    and the share are gone; frameOver(F) is F.ms > 4, the whole screen. Against load, frameLow measures a screen over 4 ms again, up
    to 3 windows in all (BUDGET.tries), stopping at the first under 4, the lowest kept; before each window after the first the walk
    replays the drawings (a new app open, as before the first), so every window has fred moving from the start of his move (without
    it, the third window ended with 2 of the sun's 7 loops running; with it, 7 of 7). ownCost stays only to print, on a failing
    screen's line, the frame with the FW animations paused (not judged). Self-tests: frameLow on made-up windows (3.2 / 5, 3.9 / 5,
    4.5, 4.2 / 4.6, 5, 6 / 4 keep 3.2, 3.9, 4.2 over, 4.6 over and 4 not over, the windows numbered 0, 1, 2 for the replay), and the
    scene probe judged with frameLow and frameOver at a budget just under and just over what it costs, the pause taking its cost
    off. Mutants (kit98/fix/mut, run on the final test): frameLow keeping the last window, not stopping under 4, never measuring
    again, numbering every window 0 (so the walk would not replay), frameOver with a 1 ms leeway, ownCost without the pause: each
    fails the self-test. A copy with a 0.5 ms budget fails plan-wx-fred-sun and
    run-wx-fred-snow, the line giving the three windows, the running count and the paused reading.
  - Proof (budgets alone, the only step the fix touches, as runkit runs it: kit98/fix/step.sh, runkit's own step(); logs
    runkit-20261107-120752-39542): `budgets: OK: fred world budgets: 129 screens (31 with fred world art), ... (27 checks) (348 s)`;
    20 screens measured, costliest 1.51 ms (run-wx-fred-snow), none over 4 ms on a first window; the scene self-test 1.94 ms
    moving, 0.12 paused. Again at the committed kit f3551c2 (logs runkit-20261107-121813-40058): the same OK line (27 checks, 347
    s), costliest 1.98 ms (run-wx-fred-snow), none over 4 ms on a first window. No app change, so the other 16 steps stand as in the
    final whole run above.
  - Fix (a skeptic, round 2): the budgets OK did not hold. The skeptic ran the step alone at the committed kit (one test at a time, no
    other kit, review, node or headless browser on the machine; the desktop busy: WindowServer about 50% CPU, a screen-sharing session
    open since about 12:43, a Time Machine backup) and it failed the 4 ms rule: plan-wx-fred-rain 4.09 ms, plan-wx-fred-snow 4.47,
    run-wx-fred-snow 4.77 (each the lowest of 3 windows; the sky alone, fred paused, 3.56-4.34), the other 17 screens 3.44-3.98; a
    second run 7 minutes later failed snow on both sides again. Every self-test passed, so nothing in the step said its readings
    were inflated. The round-1 note ("load late in a two-hour run") was wrong: the readings follow what the desktop is doing, and
    so did the verdict.
    Measured here (kit98/fix2, one test at a time). hostref.mjs reads, round after round in one browser, the kit's reference page
    (hostref.html, below), plan-before alone, the FW.scene probe and plan-wx-fred-snow, all at 6x. Desktop busy (12:58, the same
    session; WindowServer about 50%, the owner's Chrome about 30%): reference 2.81-2.98 ms a frame, plan-before 0.18-0.34, scene
    5.37-5.57, snow 4.43-4.55 (the sky alone 3.72-3.85). Quiet minutes later (the session idle, WindowServer about 21%): reference
    1.09-1.42, plan-before 0.02-0.06, scene 2.42-3.14, snow 1.86-2.33 (sky alone 1.28-1.79). The readings rise at 1x too (snow
    1.72 ms a frame at 1x while busy), so the slowdown emulation is not what inflates them. Headless Chromium draws with SwiftShader
    (its WebGL renderer), so it is not the screen's GPU; 14 CPU-bound processes (`yes`) did not move the readings (reference
    1.25-1.42), and another headless browser with 4 heavy pages did, with the busy desktop's signature (reference 2.3-2.45,
    plan-before 0.12-0.14, scene 4.69-4.94, snow 3.37-3.56). What in the host does it is not known; what is known is that a fixed
    page reads two to three times higher, the app's screens with it, while the host is busy.
    budgets.test.mjs: the frame is judged only next to a quiet host. hostref.html (budgets/, the kit's own fixed page: a masked sky
    box of 35 rain and 60 snow loops and an SVG of 40 bobbing shapes, the kind of work the skies and fred world do, nothing from
    the app; its loops still except while it is read, html.on) is open in its own context through the walk. refCost reads it as
    frameCost reads a screen. frameHost reads it just before a screen's windows (frameLow) and just after; both at most
    BUDGET.refMs (1.8 ms): the windows are judged as before (OK, or FAIL frame with the paused reading added). Over it: the screen
    is read again 20 s later (a replay first), up to 3 reads; still busy: a "host busy" failure, "frame not judged", never OK or
    FAIL on those windows. After a busy screen the next ones get one read each (no waits) until one finds the host quiet. The
    reference is read at the start of the walk too (again 20 s later while busy, up to 3 reads), and the OK line gives its range
    ("4 ms a frame (host reference a-b ms, quiet at most 1.8)"). The limit: quiet readings 1.09-1.7 (one 2.11 that the re-read put
    right), busy 2.3-3.5; 1.8 is above every quiet reading but that one and well under every busy one. Next to a reading of at
    most 1.8 the screens read at most about 1.4 times their quiet cost, so the skies (quiet at most 2 ms) cannot be pushed over 4
    there. Another host must measure the reference again (REF_MS, the numbers in its comment). The walk's frame on one screen is
    one function now (screenFrame), so a self-test runs it. runkit.sh's comment says what a "host busy" line means (it said such a
    line says nothing of the page; not so, round 3 below: the reference reacted to the screen being measured, which kept moving
    while it was read).
    Self-tests (31 checks): the reference reads its loops (more than 3x its reading with them still) and nothing of it runs between
    reads; frameHost on made-up readings (1/1.2 judged at once; 3/1 then 1/1 judged on the second read after one 20 s wait; 1/3 then
    1/1.5 judged on the second, so both readings count and 1.5 at a 1.5 limit is quiet; three busy reads not judged, two waits, the
    reads numbered 0 1 2 for the replay; one read and no wait once the host stayed busy; 1.5/1.51 busy); screenFrame with the scene
    moving on plan-before: refMs + 1 ms of wall time more work a frame on the reference (a busy host stand-in, reading 4.3-5.1)
    gives "host busy" after 3 reads and 1 read on the next screen; the reference itself again, under a limit no reading reaches and
    a 0.01 ms budget: judged, a frame failure over 3 windows with the paused reading lower, the host quiet again. Mutants
    (kit98/fix2/mut, eleven copies run on the self-tests): hostQuiet on the first reading only, hostQuiet always true, no second
    read, busy windows judged, no one-read mode, no wait, the reference read with its loops still, its loops left on, every read
    numbered 0 (no replay), the walk ignoring a busy host, a busy host not carried to the next screen: each fails a self-test.
    Runs, the step as runkit runs it (kit98/fix2/step.sh, runkit's own step()), kit 9e468e3 + working tree. Quiet (logs
    runkit-20261107-131643-42194, the limit 1.6 then): OK, 31 checks, 461 s, the reference 1.21-1.52 ms, 20 screens judged,
    costliest 1.46 ms (run-wx-fred-snow). Busy: the desktop-busy spell had ended by the time the change was ready, so another
    headless browser with 4 heavy pages loaded the machine through the whole step (logs runkit-20261107-132513-42453): `budgets:
    FAIL 20` (506 s), every self-test passed, the reference at the start 2.95, 2.89, 2.97 (20 s apart), each of the 20 screens
    "host busy ... frame not judged" with the reference 2.64-3.5 next to it (the skies read 2.08-3.54 there), no app verdict. A
    busy spell mid-walk (the same load for 25 s from plan-wx-fred-sun's line; logs runkit-20261107-135407-43186): OK, 535 s,
    run-wx-fred-sun read 2.81/2.82, then 1.48/1.4 20 s later and was judged (0.64 ms); run-results was read again after a 2.11.
    Proof at the committed kit c13eeba (logs runkit-20261107-140557-43968): `budgets: OK: fred world budgets: 129 screens (31 with
    fred world art), ... 4 ms a frame (host reference 1.19-1.8 ms, quiet at most 1.8) ... (31 checks) (484 s)`; 20 screens judged,
    costliest 1.49 ms (run-wx-fred-snow), none read again; the scene self-test 2.02 ms moving, 0.03 paused. One quiet reading was
    1.8, at the limit (plan-wx-fred-fog's, its screen 0.86 ms): a quiet host reaches the limit now and then, and a reading over it
    is read again 20 s later. No app change, so the other 16 steps stand as in the final whole run above.
  - Fix (a skeptic, round 3): two findings, both real.
    (1) The host reference reacted to the screen being measured. It runs in the same headless browser, and the screen kept moving
    while it was read, so a screen over 4 ms on a quiet host pushed the reference over 1.8 and was called "host busy": the step
    failed, but blaming the host, and the kit told the reader a rerun on a quiet machine would do (it would not). The skeptic's
    measures at 8f5ff4c (kit98/sk3/mut, the host quiet, the reference alone 1.23-1.49): two FW.scene probes on plan-before (6.21 ms
    a frame) put the reference at 1.68-1.81 ms, 1.17-1.35 with them paused; walked with the real limits they read 5.58-7.81 and were
    "host busy" (1.89/1.9, 1.68/2.13, 1.94/2.57), the reference 1.49 once they were out; the self-test's one-scene case read
    1.66-2.02 next to its screen, over 1.8 in 3 of 6 quiet runs (it passed only under refMs 1e9). Measured here (kit98/fix3, one at
    a time, the same two scenes): the reference 1.69-1.84 with them moving, 1.15-1.23 with the screen's document timeline at
    playback rate 0, 1.21-1.28 with a stylesheet pausing every animation, 1.14-1.35 with them taken out. The skeptic's
    Page.setWebLifecycleState frozen does nothing to a shown page in this headless shell (the screen drew 142 frames through the
    read, no freeze or visibility event), nor does minimising its window (Browser.setWindowBounds).
    budgets.test.mjs: stillWhile holds the screen still through both reference reads (CDP Animation.setPlaybackRate 0 on its page:
    every CSS animation, transition and Web Animation on its timeline stays where it is; its own scripts still run; 1 again in a
    finally), and the drawings are replayed (a new app open) before every window, the first included (fred's move from its start:
    after a held read the app's clock and the stopped animations no longer agree). A judged window must have had the screen moving
    (__fwkA.snap: an animation running at both its ends advanced at least half its length) and 30 frames, or it is a 'frame'
    failure "not measured with the screen's motion running", so a timeline left stopped can never pass a screen. A host busy line
    gives how far the screen moved through the reads (0 ms when held still).
    (2) The self-tests passed with the gate broken: the skeptic's three mutants (noreport, the report's 'host busy' rule renamed: a
    walk with every reading busy then ended OK; nobracket, both reference reads before the windows; refms50, the limit at 50) passed
    all 31 checks. Now the report is a function (report) and a self-test runs it, through the real checker, on made-up walks (a
    screen the host stayed busy for: "FAIL 1" with its line, never the OK title; every screen busy: no ok for the frame rule; none:
    all ok), and the report fails any failure under a rule it does not list ("every failure is reported under its rule");
    frameHost's self-test records its call order (r w r, r w r z r w r, ...); the busy host stand-in is fixed, BUSY_SPIN 1.5 ms of
    wall time more work a frame on the reference (2.8-3.1 on a quiet host, inside the busy range; it was refMs + 1, so it moved
    with the limit), must read at least HOST_BUSY_LOW (2.3, the lowest busy reading on record) and give "host busy" under the
    committed limit, which must be under HOST_BUSY_LOW.
    New self-tests (36 checks): screenFrame with one scene and with two scenes (over 4 ms) under the committed limits: judged, the
    two scenes a frame failure (5.6-5.8 ms over 3 windows, the paused reading), never "host busy" (the reference 1.24-1.49 next to
    them), each with a trace read from the two pages themselves (traceOn: app opens and windows on the screen page, the reads'
    html.on/off on the reference page, by performance.timeOrigin + now(), the screen's Date being the kit's fixed day): reference,
    (app open, window) 1 to 3 times, reference, the screen moving 0 ms through each reference read and 2150 ms in 2.16 s through
    each window. Not judged there (a busy host), the reference is read alone: busy too, a 'host busy' line (the step fails with no
    verdict); quiet alone, the screen pushed it up and the self-test fails. A screen whose animations are all paused (.fw-paused):
    a 'frame' failure, not measured.
    Mutants (kit98/fix3/mut, mkmut.py, each run on plan-before; the control copy OK, 36 checks): the screen not held still (one
    scene moved 2000 ms through each read; two scenes "the screen pushed it up", the reference 2.01/1.94, 1.3/1.88, 1.33/1.93 next
    to them and 1.45 alone), no replay before a read's first window (trace R W R), the playback rate never given back (windows
    moved 0: not measured), no motion guard (the paused screen passes), the report's 'host busy' rule dropped, no catch-all for an
    unlisted rule, both reference reads before the windows (r r w), refMs 50, that with the stand-in at refMs + 1 (it reads 53),
    a stand-in of 0.01 ms (reads 1.5-1.6): each fails a self-test.
    Docs: hostref.html's comment (its reading rises with anything drawing next to it, the screen under test too, so it is read with
    the screen held still), runkit.sh's comment and RESUME (a host busy line gives that screen's frame no verdict, neither OK nor
    FAIL; no longer "says nothing of the page"), this entry.
    Runs, the step as runkit runs it (kit98/fix3/step.sh, runkit's own step()): on the working tree (logs
    runkit-20261107-155742-47176) `budgets: OK: ... 4 ms a frame (host reference 1.13-1.56 ms, quiet at most 1.8) ... (36 checks)
    (510 s)`, 20 screens judged, none read again, costliest 1.67 ms (run-wx-fred-snow). Under another headless browser's load (4
    heavy pages, kit98/fix2/load.mjs), the self-tests and plan-wx-fred-snow (kit98/fix3/busy-self.out): FAIL 3, all "host busy":
    the one-scene and two-scene self-tests (the reference 2.52-2.83 next to the held screen, 2.7-2.86 alone) and the screen
    (2.69/2.61, 1 read once the host stayed busy); every self-test ok, the stand-in 3.95-4.12. No app change, so the other 16 steps
    stand as in the final whole run above.
    At the committed kit 6cb7c0a (logs runkit-20261107-161552-47605): `budgets: OK: ... 4 ms a frame (host reference 1.08-1.79 ms,
    quiet at most 1.8) ... (36 checks) (509 s)`, 20 screens judged, none read again, costliest 1.78 ms (plan-wx-fred-snow); the
    two-scene self-test judged next to 1.3/1.28 and failed at 5.41-5.54 ms. Three readings of 1.67-1.79 there came just before a
    screen's windows, so the screen's own main thread was read through each reference read too (kit98/fix3/screentask.mjs, five
    weather screens): 2-6 ms of tasks over a read, idle, with readings of 1.6 and 1.64 among them, so those are the host's noise,
    not the screen. That number now goes in a host busy line ("the screen held still meanwhile: its animations moved at most 0 ms
    and its main thread ran at most 4 ms of tasks over a read", seen with every reading counted busy: kit98/fix3/busy05.out), so a
    screen whose own scripts kept working while held still would show there.
    At ab42642 the step ran into the busy desktop the skeptic of round 2 saw (logs runkit-20261107-163031-48006; a screen-sharing
    session with a busy browser on screen: WindowServer about 50%, ScreensharingAgent 40-56%, Chrome 25-28%): the self-tests ran
    while the host was still quiet (all ok; the two scenes judged next to 1.34/1.36, a frame failure at 5.63-6.03 ms), the reference
    read 1.33 at the walk's start, then the host turned busy: every one of the 20 screens "host busy ... frame not judged", the
    reference 3.16-4.45 next to each screen held still (its animations moved 0 ms, its main thread 9-13 ms over a read), the screens
    reading 2.28-4.57 there (run-wx-fred-rain 4.39-4.57 over 3 windows, plan-wx-fred-freeze 4.05 then 3.34): `budgets: FAIL 20 (573
    s)`, no app verdict, as the gate means. Fix 2 could not catch a busy desktop for its run; this is one.
    Proof at ab42642 once the desktop was quiet again (16:53: WindowServer 16-25%, ScreensharingAgent 1%; logs
    runkit-20261107-165337-49050): `budgets: OK: fred world budgets: 129 screens (31 with fred world art), ... 4 ms a frame (host
    reference 1.19-1.72 ms, quiet at most 1.8) ... (36 checks) (510 s)`; 20 screens judged, none read again, costliest 1.78 ms
    (run-wx-fred-heat); the two-scene self-test judged next to 1.32/1.42 and failed at 5.45-6.24 ms, its trace R A W A W A W R W
    with the screen moving 0 ms through each reference read. No app change (q98-wx-fred stays at 38abbd6, v122), so the other 16
    steps stand as in the final whole run above.
  - Fix (a skeptic, round 4): two self-test gaps at 5329ce0. Neither gave a wrong verdict on the page (the skeptic's budgets run at
    5329ce0: OK, 36 checks, 20 screens judged, costliest 1.21 ms; the two-scene self-test judged and failed at 6.06-6.75 ms), but
    each let a one-line break pass every self-test.
    (1) No self-test carried a 'frame' failure through to the step's last line: the report self-test's made-up walks had none, and
    the two-scene self-test checked only screenFrame's own list, never what the walk hands report(). The skeptic's mutants
    (kit98/sk4/mut): frameok (the report's frame rule always ok) and walkdrop (the walk's screenFrame call given [] instead of FAILS)
    passed all 36 checks, and with a 0.1 ms budget plan-wx-fred-snow ended OK under both.
    (2) frameHost's self-test could not tell which read's windows were judged: hfake's windows always read 2 ms. The skeptic's mutant
    firstwin (a screen judged on a later read gets reads[0].F, the windows taken next to a busy reference, beside the quiet read's
    readings) passed all 36.
    budgets.test.mjs, self-tests only (no rule or limit changed: 4 ms, REF_MS 1.8, the 20 s waits, 3 reads, 3 windows). The walk's
    frame block is a function, walkFrame(name, p, A0, M, REF, S, out, info): when an FW animation runs, screenFrame with the walk's
    state and failure list, the drawings replayed when M is a new look, the info line's numbers; each() runs it with ST and FAILS,
    and the walk's state comes from walkState() (ST and every self-test's). The one-scene and two-scene self-tests run walkFrame with
    a state and list of their own, and the two scenes' list goes through report() and the real checker: 'FAIL 1' with its frame
    line, no 'ok at most 4 ms' line, no OK title (on a busy host the same with its host busy line). The report self-test adds a
    made-up walk with two 'frame' failures, one over the budget and one not measured: 'FAIL 2' with both lines, no ok for the frame
    rule, no OK title. hfake's windows read 10 + the read's number: judged on the first read 10; on the second 11, with that read's
    readings (3/1 then 1/1: 1 1; 1/3 then 1/1.5: 1 1.5); not judged after 3 reads 12, with the last read's (3.4/3.5); once, 10. New,
    on the real path (screenFrame, the scene moving): the host busy on the first read only, a 7 ms stand-in on the reference stopped
    in the wait before the second read, from which the screen gets 7 ms more work a frame, under a host limit of 6 for this case (the
    reference on record reads at most 4.45, the busy desktop included; the stand-in more than 7): judged on the second read, its
    windows over 7 ms and the first read's under (8.55/8.49 -> 2.58, then 1.44/1.68 -> 9.82), next to that read's readings and
    listed as read again. 38 checks.
    Mutants (kit98/fix4/mkmut.py, each one line on the new file, run on plan-before with kit98/fix4/runmut.sh, outputs and
    summary.txt in kit98/fix4/mut; the control OK, 38 checks; same01, a 0.1 ms budget on plan-wx-fred-snow with BUDGETS_SELF=0:
    FAIL 1 with its frame line, so the walk still reports through walkFrame). Round 4's: frameok fails the two-scene self-test (its
    report) and the made-up frame walk; walkdrop (walkFrame's screenFrame call given []) the two-scene self-test; firstwin frameHost's
    and busy-then-quiet. Fix 3's ten all still apply (nostill's text moved in ab42642, Performance.enable now on that line; the same
    change made): nostill fails one and two scenes; noreplay0 and stillstuck the busy stand-in, busy then quiet, one and two scenes;
    noguard the paused screen; noreport and nocatchall the report's host busy walks; nobracket frameHost's, one and two scenes;
    refms50, refms50spin and spin0 the busy stand-in. Fix 2's eleven all still apply: judgebusy and noonce fail frameHost's and the
    busy stand-in; noreplay and quietfirst frameHost's; noreread and quietalways frameHost's, the busy stand-in and busy then quiet;
    notsticky and walkignores the busy stand-in; nowait frameHost's and busy then quiet; refoff the reference, the busy stand-in, one
    and two scenes; refon the reference.
    Not closed (a probe beyond round 4's list, walkdropcall): each()'s own call of walkFrame given [] instead of FAILS passes every
    self-test (38 checks, OK). The self-tests run each piece with a list of their own, so none sees the walk's own wiring: each()'s
    calls that hand FAILS to judge, walkFrame and the background and insert checks, and walk()'s report(C, FAILS, ST, ERRS), as
    before for every rule.
    Proof at the committed kit 329b3aa, the step as runkit runs it (kit98/fix4/step.sh, runkit's own step(); logs
    runkit-20261107-184913-55349), the host quiet (Time Machine backing up, WindowServer about 23%): `budgets: OK: fred world
    budgets: 129 screens (31 with fred world art), ... 4 ms a frame (host reference 1.22-1.67 ms, quiet at most 1.8) ... (38 checks)
    (547 s)`; the reference at the walk's start 1.82 then 1.23 (20 s later), 20 screens judged, none read again, costliest 1.58 ms
    (run-wx-fred-snow); the two-scene self-test judged next to 1.45/1.69 and failed at 5.78-5.97 ms, its list through the report
    "FAIL 1". The page is fred98/null.html, main 8c19078 (item 98 merged, v122). No app change.
  - Fix 5 (a skeptic, round 5): four gaps at 329b3aa, each a one-line break that passed all 38 self-tests. None gave a wrong verdict
    on the page (the skeptic's run of the committed kit: OK, 20 screens judged, costliest 1.49 ms), and no rule or limit changed in
    the fix (4 ms, 6x, 1,200, 30, 50 ms, REF_MS 1.8, the 20 s waits, 3 reads, 3 windows).
    (1) nolight: walkFrame's skip test (`> 0` FW animations running) had only been run on probes with 82 and 164 running. As `>
    BUDGET.anims`, every weather screen (3-7 running) went unmeasured: the frame rule printed "no screen had any running" and the walk
    of the 21 screens where FW animations run ended OK.
    (2) judgefirst: screenFrame judging the first read's windows (`frameOver(H.reads[0].F, L)`, taken next to a busy reference) while
    it reports the quiet read's passed, because the busy-then-quiet self-test ran at frameMs 1e9; at 4 ms its screen, 9.36 ms on the
    quiet read, passed on the busy read's 2.27.
    (3) rate5: BUDGET.rate 5, not QUEUE.md's 6, passed (the only slowdown self-test asked for more than 2.5x; the two scenes still
    read over 4 at 5x), and the last line, written by hand, still said "at 6x".
    (4) insskip: each()'s `if (was && !INS_ALL)` as `if (!INS_ALL)` opened no screen again at 6x; the insert rule printed ok having
    measured nothing (at a 1 ms insert budget, plan-results-weather, whose call reads 4.3 ms at 6x, passed). Fix 4's open walkdropcall
    (each()'s walkFrame call given []) is the same kind: nothing ran each() itself, and report() never held what the walk saw against
    what it was handed.
    budgets.test.mjs (3922207, then d7c87f9 after a pass of mutants on the first version; the fix ran over five sessions, the first
    four cut off by a session end, a usage limit, a restart and the app quitting, so this entry, the last mutant runs, a second proof
    and RESUME's note came last):
    - The limits are QUEUE.md's: RULE_TEXT is its budgets line word for word (main 8c19078, line 1870); a self-test reads the numbers
      out of it (ruleNums: 1,200, 30, 4 ms at 6x, 50 ms at 6x), holds BUDGET's nodes, anims, frameMs, rate and insMs to them, and,
      when git can show main's QUEUE.md (git show main:QUEUE.md from the kit's folder: the kit is a worktree of the fred repo), its
      line must be RULE_TEXT. The last line is written from BUDGET (summary()); a self-test gives it other limits and finds their
      numbers in it and none of the rule's. Every CPU slowdown the kit gives a page is logged (RATES, from the page's CDP session):
      the frame instrument must give the screen and the host reference the rule's 6 for its window and 1 after, and a page opened at
      6x (the self-test's and the walker's re-open) must get 6 before it loads.
    - The report holds the walk's state against its failures (gaps()): a rule gets its ok only when nothing failed it and nothing the
      walk saw contradicts that, and each contradiction is a FAIL line of its own (sel "the walk"): on a screen, a number over its
      limit with no failure under that rule there (nodes, running, unmounted art, off-screen groups, running hidden, the frame judged,
      the slowest call at 6x); FW animations that ran where the frame rule measured nothing (the screens the walk lists as having them
      running and, whatever that list says, the screen with the most running: the skeptic's S.max.running cross-check); a window kept
      without the screen moving and no frame failure; a screen or a self-test the host stayed busy for with no host busy line; fwMount
      spots never read at 6x (the skeptic's "S.ins > 0 needs a call measured at 6x", made per group of spots). The walk keeps what it
      saw per screen for this (S.by; S.ran, S.insFrom, S.insSeen, S.insDone). The skeptic's checks on the maxima (S.max.ins6 over
      insMs, S.max.frame over frameMs) are made on every screen's own numbers (S.by), so a screen over a limit that is not the
      costliest is held too.
    - The same for what else the walk hands the report: a self-test the host stayed busy for (busyOr, the reference read alone) is put
      in the walk's state (S.selfBusy) beside its host busy line; each screen's error lists (as opened, and the 6x re-open's) are kept
      in its record (S.by: errs, errs6) as well as handed on, and the errors check takes them from both (each list once). So a list
      dropped in walk()'s own calls still fails the step on what it held, and a state dropped there (a fresh walkState()) fails "every
      screen reached (0)".
    - The walk's work on one screen is walker(B, HOOKED, REF, S, FAILS, ERRS, L, reopen) (it was each(), inside walk()), and a
      self-test runs it: a page of its own of plan-before with a bird in a spot and, far below, a bird put in with innerHTML with a
      fw- loop no app rule reaches, under limits every probe is over (1 node, 1 animation, 0.01 ms a frame, 0.01 ms an insert), with a
      state and lists of its own, the screen opened again at 6x by a reopen that mounts the same bird there (plan-before makes no
      fwMount call of its own). Each rule (nodes, running, not mounted, off screen, background, frame or, the host busy, host busy,
      insert) must have its failure and its line through the report, every FAIL line the walk's own (no gap line), "FAIL n", no OK
      title; the walk's record of the screen (FW ran, measured, its spots read at 6x, its two error lists kept and handed on), held
      against no failures, a gap under each of those rules; and the page opened again slowed to 6 from its start.
    - walkFrame on one bird (2 animations, a light screen as the weather screens are) under the committed limits: measured (a reading,
      the screen in the state's frames, its info number) and judged with no failure (or, on a busy host, a host busy line when the
      reference alone reads busy too).
    - Busy then quiet is judged at a frame budget of the stand-in's own added work (FRAME4 = SPIN4 = 7 ms), between its two reads:
      only a window that had the screen's 7 ms more work a frame can be over it (the scene alone reads 2.1-4 ms there on a quiet host
      and 3.8-6.5 next to a busy one; with the 7 ms, 9.1-10.8 quiet and 10.6-13.7 busy). It must be judged on the second read with
      exactly one 'frame' failure, on that read's reading next to that read's reference, "FAIL 1" through the report, the first read's
      windows under the budget, and listed as read again. It has a scene of its own and runs after the one-scene self-test (a failure
      measures ownCost, which leaves a probe's loops off their CSS play state). Like the other self-tests that need a quiet host, when
      the second read's reference is over the committed 1.8 and the case is not met, it reads the reference alone (busyOr): busy too,
      a host busy line (the step fails, no verdict). The skeptic suggested 4 or 5 ms; the first version (3922207) took 6 ms with no
      fallback and failed as a self-test on a busy host (kit98/fix4/fix5/self3.out: the first read's windows 6.34/5.89 next to
      10.96/10.81, the second read's reference 3.77/3.76), hence the stand-in's own 7 ms. This is the self-test's own budget for a
      made-up case, not the rule's 4 ms.
    - The paused screen's window, kept without motion, is in the walk's state (a frame gap held against no failures): the first pass
      of mutants found nomotionoff (screenFrame not recording it) passing every self-test.
    - busyOr on the busy stand-in (3 reads alone, a host busy line, the self-test in the state, a gap without the line) and on a quiet
      host (a limit no reading reaches: 1 read, nothing). The report's gaps on made-up walks: each of the gaps above, the screen with
      the most running though unlisted and a self-test host busy among them, ends "FAIL 1" with a line of its own, and with its
      failure that line only; a made-up walk with errors in its record and not handed on fails the errors check with them (handed on
      too: each once).
    45 checks.
    Mutants (s3/mkmut.py builds them from the committed file, one line changed in each; run one at a time on plan-before with
    s5/runmut8.sh in the fifth session, outputs and summary.txt in kit98/fix4/fix5/s5/out; 45 checks in each run). The skeptic's four,
    each with the skeptic's own line on the new file: nolight fails the one-bird self-test ("not measured (walkFrame gave no
    reading)") and walker's ("no failure or no line for frame", the report's own line "frame · the walk · FW animations ran on it and
    the frame rule did not measure it"); judgefirst fails busy then quiet (8.86/8.4 -> 2.78, then 1.45/1.36 -> 9.89/10.26/9.78:
    "judged on the second read, 9.78 ms ... next to that read's reference 1.45/1.36, 0 failures", the windows judged being the first
    read's 2.78 ms, taken next to 8.86/8.4; its report still ended "FAIL 1", on the report's own line "frame · the walk · judged at
    9.78 ms a frame (budget 7 ms) with no frame failure"); rate5 fails five: the rule's numbers ("rate 5 but the rule says 6"), the
    last line from the limits, the frame instrument ("CPU slowdown given: 5, 1; to the host reference 5, 1"), walker's (its page
    opened again at 5x) and the 6x open ("a page opened at 5x (the rule's 6x)"); insskip fails walker's ("no failure or no line for
    insert", the report's line "insert · the walk · its fwMount calls (div#fwkW) were never read at 6x", "slowed to undefinedx": no
    page was opened again). Fix 4's open walkdropcall (walker's own walkFrame call given [] instead of FAILS) now fails walker's ("no
    failure or no line for frame", the report's line "judged at 0.26 ms a frame (budget 0.01 ms) with no frame failure"). nomotionoff
    (screenFrame not recording a window kept without motion) fails the paused screen's ("with no failures, no gap"). nolight, rate5,
    insskip, walkdropcall and nomotionoff ran beside item 99's mutant run (4 other test processes), which none of their failures
    needs; insskip's run also had the one-scene self-test "host busy" (the reference 1.96-2.29 next to the screen and 2.07-2.29 alone)
    and the one-bird self-test failed as "the screen pushed it up" (the reference 1.46-2.1 next to it, then 2.14 and 1.63 alone: the
    host turned quiet between the two reads alone), a self-test that falls back on busyOr blaming the screen for a host that settled;
    the step fails either way and a quiet host does not give it, so it is left as it is (not one of round 5's findings).
    The walk demos at d7c87f9 (BUDGETS_SELF=0; s3/out, the fourth session, other agents' tests running): nolight on the skeptic's 21
    screens (-wx-fred-, plan-results-weather, run-results) "FAIL 19", one line "frame · the walk · FW animations ran on it and the
    frame rule did not measure it" for each screen with FW animations running (the two night screens run none), where the skeptic's
    walk ended OK; insskip on plan-results-weather, the line "insert · the walk · its fwMount calls (section#rWeather.r-wx
    div.rwx-fred.rwx-keep) were never read at 6x" (beside a host busy line); walkdropcall at a 0.1 ms budget on plan-wx-fred-snow, the
    host busy there, the line "host busy · the walk · the host stayed busy for it with no host busy failure" (its frame line dropped,
    the walk's record still fails it). On a quiet host (kit98/fix4/fix5/mut/pass2, on 3922207, the same gaps code) walkdropcall01 gave
    "frame · the walk · judged at 0.46 ms a frame (budget 0.1 ms) with no frame failure".
    The earlier mutants (round 4's three, fix 3's ten, fix 2's eleven) and fix 5's own first ones (gapsnone, gapsok, norecord, ranoff,
    insdoneoff, frame5, walkrate1, summary6x) ran on the first version 3922207 (kit98/fix4/fix5/mut/pass1/table.txt): each failed a
    self-test. d7c87f9 kept every condition of the self-tests they fail and added some (the paused screen's gap, walker's error lists,
    more made-up gaps), but for busy then quiet (its 7 ms budget, and its busyOr fallback, which gives a host busy line in its place
    on a busy host), and none of them failed that one alone (firstwin, noreplay0, stillstuck, noreread, nowait and quietalways also
    fail frameHost's or the busy stand-in's), so they were not run again. Fix 5's later ones ran on d7c87f9 (mut/summary.txt, a quiet
    host, 2026-11-08; mut/final, 2026-11-13): maxrunoff (the screen with the most running no longer counted) fails the gaps self-test,
    selfbusyoff (busyOr not putting the self-test in the state) busyOr's, selfbusygap (the gaps ignoring S.selfBusy) busyOr's and the
    gaps', errskeptoff (the errors check ignoring the record) the errors-from-the-record self-test, errspush (walker handing on no
    list as opened) and errs6off (no record of the list at 6x) walker's.
    Not closed: walk()'s own two calls (walker with ST, FAILS and ERRS; report(C, FAILS, ST, ERRS)) are still run by no self-test.
    What fix 5 closes is that a list dropped there is backed by the walk's state: reportdrop (report(C, [], ST, ERRS)) passes the
    self-tests (OK, 45 checks, the host quiet: the reference 1.32-1.55 alone just before), and on the walk at a 0.1 ms budget
    (reportdrop01, BUDGETS_SELF=0, plan-wx-fred-snow; another agent's layout test running, the reference 1.6/1.45 next to the screen)
    it fails: "FAIL 1", the line "frame · the walk · judged at 1.75 ms a frame (budget 0.1 ms) with no frame failure". Also left
    alone, as in fix 4: REF_MS itself (a self-test cannot pin the host limit without restating it).
    Proof at the committed kit d7c87f9 (budgets.test.mjs unchanged since; the kit's HEAD was item 99's e697b67), the step as runkit
    runs it (kit98/fix4/fix5/step.sh, runkit's own step(); s5/proofwait7.sh: polls every 5 minutes, up to 3 hours, until no other
    headless Chromium or node test runs and the reference alone reads quiet; logs runkit-20261116-194400-53294). Item 99's mutant run
    and other agents' probes (and, 18:07-18:28, this session's mutants that need no quiet host) kept 2-11 test processes running from
    17:53 to 19:39; at 19:44 none ran and the reference read 1.21-1.34: `budgets: OK: fred world budgets: 129 screens (31 with fred
    world art), at most 1,200 FW nodes and 30 running FW animations, nothing running off screen or hidden, 4 ms a frame (host
    reference 1.17-1.75 ms, quiet at most 1.8) and 50 ms an insert at 6x; self-tests on plan-before (45 checks) (596 s)`. The
    reference at the walk's start 1.47; 20 screens judged, none read again, costliest 1.39 ms (run-wx-fred-snow; the others
    0.45-1.35); another agent's test started in the last 90 s of the walk, its last screens still next to 1.23-1.42. The self-tests:
    the limits "main's QUEUE.md line word for word"; the frame instrument "CPU slowdown given: 6, 1; to the host reference 6, 1"; one
    bird 0.16 ms next to 1.22/1.49, no failure; one scene 3.09 ms next to 1.61/1.47 (its first read 1.84/1.49, read again); busy then
    quiet 9.09/8.57 -> 2.68, then 1.26/1.59 -> 10.05/9.93/9.94, judged on the second read at 9.93 ms, one frame failure, "FAIL 1"
    through the report; two scenes judged next to 1.29/1.64 and failed at 5.67-6.06 ms (0.2 paused), "FAIL 1" through the report;
    walker "FAIL 8" with the walk's own failures only; the busy stand-in 2.81-3.91, busyOr beside it 3.47, 3.37, 3.42; a page opened
    at 6x 2.5 -> 15.3 ms. The page is fred98/null.html, main 8c19078 (v122). No app change.
    An earlier proof at d7c87f9 in the fourth session (s3/proofwait6.sh, logs runkit-20261116-150432-96862), after other agents' tests
    from 12:49 to 15:04: OK (45 checks, 647 s), the reference 1.25-1.79, 20 screens judged, costliest 2.04 ms (run-wx-fred-snow);
    tests started during that walk and three screens were read again after a reading over 1.8, then judged next to a quiet one
    (plan-wx-fred-heat 1.54/1.81 then 1.66/1.67, plan-wx-fred-fog 1.71/2 then 1.56/1.72, plan-wx-fred-rain 1.77/1.94 then 1.51/1.63).
  - Fix 6 (a skeptic, round 6): seven problems at d7c87f9 (kit98/fix4/sk6: mkmut.py, the demo pages page and page2, out/), all real, and
    fix 5's two open points. No rule or limit changed (4 ms, 6x, 1,200, 30, 50 ms, REF_MS 1.8, HOST_BUSY_LOW 2.3, the 20 s waits, 3
    reads, 3 windows). The proof below was OK, as the skeptic's own run of d7c87f9 was: no wrong verdict on this page, but each problem
    let a page that breaks the rule pass.
    (1) walkreduce: walk()'s run option motion:true as false passed all 45 self-tests; every screen opened with Reduce Motion on,
    nothing of fred world ran, and the frame rule measured nothing (at a 0.1 ms budget plan-wx-fred-snow ended OK), the walk's header
    still saying "Reduce Motion off" (written by hand). (2) win5x: screenFrame's window at frameCost(p, 5) passed; every line still said
    6x (the frame instrument self-test read frameCost's default, never the walk's window). (3) The insert rule never timed the weather
    fred's build: wxFred builds him (F.bird, then F.box) and calls fwMount with the string, so the kit timed the mount alone; sk6/page2
    (draw spinning 60 ms before F.bird) ended OK, slowest 4.6 ms at 6x. (4) reopennob: walker's default re-open without the kit's
    browser (no slowdown) passed; the walker self-test passed a re-open of its own. (5) nolayout: the timed call without its forced
    layout passed (the probes' inserts only had to be over 0 ms). (6) Only 2 of 31 fwMount calls were read at 6x: the re-open was keyed
    on the spots, and the 20 weather looks share fred's one spot (div.rwx-fred.rwx-keep). (7) <script id="fwJs" data-build="v5">
    (sk6/page) made the step exit "OK: no fred world in this page (before item 97)": the exit needed the tag's exact text.
    budgets.test.mjs (5ff576a):
    - Motion: walker records each screen as opened (Reduce Motion from the page's own media query; fred world's gate, html.fw-anim,
      expected open unless the screen's own settings turn Animate the world off) in S.by (reduce, shut); either is a failure under a new
      rule 'motion', listed in the report, with a gap when no failure carries it. walk() builds run()'s options once (RO) and prints its
      header from RO.motion.
    - The frame at 6x: frameCost returns the CPU slowdown the page had for its window (rate: the one the kit sent for it, from RATES);
      frameLow keeps every window's (rates); screenFrame reads its windows at L.rate (frameCost(p, L.rate)) and refuses a read with any
      window at another rate: a 'frame' failure "not measured at 6x", S.by.rateOff, a gap without the failure. In the self-tests,
      traced() holds every slowdown given to the screen's page across walkFrame to the rule's 6 then 1, for one scene, one bird and two
      scenes; a new self-test gives screenFrame a page whose CDP session sends 5 when the kit asks for 6 (so RATES says 5): refused.
    - The insert is the drawing's build and the call. The hooked copy wraps each function of window.FW at the main script's first line
      (the outermost call of one into another, none inside fwMount, which times its own), and hookSource finds the app functions that
      call fwMount (fwCallers: for each call in the main script, the top-level statement it is in, the nearest line at or above it
      starting at column 0, in the app's style; when that is a function declaration, it is a caller; top-level comments skipped; a call
      in any other statement is counted as loose) and wraps each (renamed __fwkC_<name>, a wrapper of the old name noting its start).
      Each fwMount call is charged (__fwIns: ms) its caller's work before it (lead: since the caller's start or its previous fwMount;
      by: its name), the calls of FW's drawing functions in the same task before that (outside a caller, every one since the previous
      fwMount; cleared at the end of their task), and the call with its forced layout (mount); build is the time in FW's functions. On
      item 98's page the caller is wxFred (3 calls; the page line names it), so plan-results-weather reads 2 ms at 1x, 6.5 at 6x (the
      mount alone was 0.8 and 3.7). insJudge judges ms against 50 ms at 6x; its line splits the build (the caller's work, FW's
      functions) from the call. Option A alone (FW's functions) would not have caught page2: its spin is in wxFred's own closure, before
      F.bird. What it costs: a caller that does other work before its fwMount call has that work charged too; on this page wxFred does
      only fred's, and a later item whose render mounts at its end would see the split on a failing line.
    - The re-open: insAgain (walker's, given the opener; the walk's opens in the kit's browser) holds the page opened again to the
      rule's rate (its first slowdown from the kit, RATES): another, or none, is an 'insert' failure "not opened at 6x", its calls not
      judged (S.by.notAt6, a gap without the failure; its calls stay unread, a second gap). Keyed on each call's spot and fwMount key
      (insKey: 'spot [key]', a keyless one by its nodes or "emptied"), so each weather look is opened again once; the never-read gap
      names the keys.
    - fwParts: the bundle's tag matched by /<script\b[^>]*\bid=["']?fwJs\b/, window.FW and fwMount's declaration; none of the three: the
      "before item 97" exit; some but not all: a failure ("fred world in part", naming what is there and what is not).
    - Fix 5's open points. walk() itself is self-tested (it takes its state, list, screen filter, limits and wait; main passes ST,
      FAILS, every screen, BUDGET): on plan-before only, with a state, list and checker of its own, and probes an init script puts in
      every page the walk opens (CTX_INIT, PROBE_INIT: a bird built for SLOW_MS, 80 ms, then mounted in a spot at the top; far below, a
      bird put in with innerHTML with a fw- loop no app rule reaches), the page opened again at 6x included, under 1 node, 1 animation,
      0.01 ms a frame and the committed 50 ms an insert. It replaces the walker self-test (which passed walker a re-open of its own) and
      checks the same and more: a failure and its line in walk()'s own report under nodes, running, not mounted, off screen, background,
      frame (or host busy) and insert (the slow build at 6x, over 50 ms), every FAIL line the walk's own (no gap: reportdrop fails
      here), its header "Reduce Motion off" and no motion failure, its record (Reduce Motion off, the gate open, FW ran and measured,
      its calls 'div#fwkW [kit:w]' read on a page opened at 6x, its error lists kept and handed on) and, held against no failures, a gap
      under each rule. REF_MS: held to the record it was chosen on (HOST_QUIET_HIGH 1.7, the highest quiet reading of fix 2's series;
      REF_MS above it by at most 0.1 and under HOST_BUSY_LOW): a restatement, so REF_MS changed alone fails (refms22, 2.2, passed every
      self-test before).
    - New self-tests (55 checks, from 45): the host limit on the record; fred world's parts on made-up texts (the tag with data-build,
      unquoted, after another attribute; a tag fwJsX; each part alone; none) and the hooked copy; an insert is the build and the call
      (at 6x, FW.bird built again and again for 80 ms then the last string mounted in the same task: 79.6 ms, the build in FW's
      functions 75, the call 4.6, an insert failure at 50 ms through insJudge; a string built in an earlier task, mounted alone: build
      0, 1.9 ms, no failure); the call timed with its spot's layout (a pre-built bird in the first cell of a 3000-row auto-layout table
      that follows its width: the call 13 ms, the spot's layout alone 10.4 ms, the median of 3 by widening the spot a pixel; the call
      must be at least 0.7 of it, the layout at least 4 ms; without the forced layout the call reads 0.6-0.7 ms there:
      kit98/fix6/probe/layout.mjs); the build in the app's own function (a made-up page through hookSource: kitDraw, which waits 40 ms
      and builds before its fwMount call, is the one caller found, the top-level comments skipped and a top-level arrow's call loose;
      run, kitDraw's call reads 42.6 ms, its work before the call 40.1 plus the call 2.5); the window at 5x refused; the walk itself; a
      screen opened with Reduce Motion on (walker on a page of its own): a motion failure through the report, its record a motion gap; a
      page opened again outside the kit's browser: an insert failure "not opened at 6x", two gaps without it; the made-up gaps for
      Reduce Motion on, the gate shut, windows not at 6x and a re-open not at 6x; insKey (two looks in one spot are two keys, the same
      calls in either order one, the gap names "div#x [wx:snow]").
    Demos (BUDGETS_SELF=0, kit98/fix6/out): sk6/page2 (wxFred spinning 60 ms before F.bird; copied to fix6/page2) on
    plan-results-weather and plan-wx-fred-snow: FAIL 2, "insert · section#rWeather.r-wx div.rwx-fred.rwx-keep · 69.1 ms at 6x (budget 50
    ms; the build 65.4 ms (wxFred's work before the call 65.4 ms; in FW's drawing functions 4.3 ms), the call with its spot's layout 3.7
    ms; 61.7 ms at 1x; a new drawing, 63 nodes, key wx:sun)", and 69.7 ms on plan-wx-fred-snow (which the committed kit never
    re-opened), where the skeptic's run ended OK. sk6/page (the tag with data-build="v5"; fix6/page7): no early exit, the walk ran and
    judged plan-wx-fred-snow (OK, 13 checks); that page with fwMount's declaration renamed (fix6/page7b): "FAIL fred world in part: the
    page has the bundle's tag (<script id="fwJs">) and window.FW but not function fwMount(".
    Mutants (kit98/fix6/mkmut6.py builds them from the committed file 5ff576a, one line changed in each, the earlier rounds' own change
    made on the new line where it moved; runmut6.sh runs each on plan-before, the self-tests and the walk of that screen, each with its
    own copy of the page since some change the hook, which is written beside the page; lists.sh ran four lists side by side; outputs,
    summary.txt and table.txt in kit98/fix6/out, table6.py setting the host's failures apart). The control (same): OK, 55 checks, 190 s.
    Side by side, with item 99's tests on the machine too, the host read busy (the reference about 1.7-3.3 next to the screens), so the
    frame self-tests gave host busy lines, or busyOr's "the screen pushed it up" when the host settled between its reads alone (fix 5's
    noted case); the step fails either way, and each mutant failed a self-test of its own besides (table.txt):
    - Round 6's: walkreduce the walk itself (no running, off screen, background or frame failure; a motion failure "opened with Reduce
      Motion on"), and the step's walk of plan-before fails motion too; walkreduce01 (0.1 ms, plan-wx-fred-snow) FAIL 1 "motion · the
      page · opened with Reduce Motion on", where the skeptic's ended OK. win5x the RATES held in one scene, one bird and two scenes
      ("the CPU slowdowns given to its page 5, 1, ... (not the rule's 6 then 1)"), the paused screen and the busy stand-in's quiet read
      ("not measured at 6x"); win5x01 FAIL 1 "frame · not measured at 6x: its windows read 1.41, 1.4, 1.26 ms at a CPU slowdown of 5x",
      where the skeptic's said "0.69 ms a frame at 6x" and ended OK. reopennob the walk itself (its page opened again "at nullx", no
      insert failure for the slow build); reopennob-ins2 (2 ms, plan-results-weather) FAIL 1 "insert · the page · not opened at 6x: the
      page opened again for its fwMount calls had no CPU slowdown from the kit (not the kit's browser)", where the skeptic's ended OK at
      0.9 ms. nolayout the layout self-test (nolayout-ins2 is no demo now: wxFred's lead puts the call over 2 ms either way, 5.2).
      insspots (the re-open on the spots alone) the insert key self-test and the walk itself; tag7 (the committed tag text) fred world's
      parts.
    - Fix 6's own: buildoff (FW's functions not charged) the slow build and the walk itself; leadoff (the caller's work not charged) and
      nocallers (no caller found) the made-up caller; nofwwrap (FW's functions not wrapped: "the build in FW's drawing functions 0") and
      insjudgemount (the insert judged on the call alone) the slow build and the walk itself; motionoff (no motion failure) the Reduce
      Motion self-test; motiongap (no motion gap) that and the made-up gaps; rateoff (no refusal) the 5x window; reopenlax (no refusal)
      the re-open outside the kit's browser; refms22 (REF_MS 2.2) the host limit.
    - Fix 5's and earlier (the skeptic's round 5 four, fix 4's walkdropcall, round 4's three, fix 3's ten, fix 2's eleven, fix 5's own;
      reportdrop, insdoneoff, walkrate1 and errs6off on their new lines): nolight one bird (not measured) and the walk itself; rate5
      eleven (the limits, the last line, the frame instrument and the slow build "at 5x", the RATES held, the 5x window and the re-open
      outside the kit's browser, the walk itself, the 6x open); insskip, walkdropcall, walkdrop, norecord, ranoff, insdoneoff,
      walkrate1, errspush, errs6off and reportdrop the walk itself (reportdrop's report gives the gaps' lines, not the walk's own: fix
      5's open point, closed); firstwin frameHost's and busy then quiet; frameok the made-up frame walk and gaps; nostill the traces
      (the screen moved 2000 ms through a reference read); noreplay0 and stillstuck the busy stand-in, busy then quiet and the traces;
      noguard and nomotionoff the paused screen; noreport the walk itself, the made-up report, gaps and catch-all; nocatchall the
      made-up report; nobracket, judgebusy, noonce, noreplay, noreread, nowait, quietalways and quietfirst frameHost's made-up readings
      (and the stand-in where it reaches); notsticky and walkignores the busy stand-in; refms50 and refms50spin the host limit and the
      stand-in; refoff and refon the reference; gapsnone, gapsok, maxrunoff and selfbusygap the made-up gaps; selfbusyoff busyOr;
      errskeptoff the errors from the record; summary6x the last line; frame5 the frame instrument ("at 5x"). judgefirst and spin0,
      whose failing self-tests need a quiet host, ran just after the proof (item 99's tests back on the machine): judgefirst busy then
      quiet (9.06/9.21 -> 3.33, then 1.89/1.78 -> 10.23/11.03/10.33: judged on the second read under the case's host limit, at 10.23 ms
      over its 7 ms budget, with no frame failure, the first read's 3.33 being the one judged; the line printed is busyOr's, the second
      reference being over 1.8, while the committed kit gives one failure on such readings); spin0 the busy stand-in and busyOr (a 0.01
      ms stand-in reads 1.7-2.51, not the busy range).
    Proof at the committed kit (budgets.test.mjs as in 5ff576a; the kit's HEAD a2e9f72, item 99's; runkit.sh's comment changed in the
    working tree), the step as runkit runs it (kit98/fix6/step.sh: runkit's own step() and budgets line; proofwait6.sh polled every 5
    minutes from 04:09 while item 99's mutant run was on the machine, until 05:19 when no other test ran, the reference alone 1.78,
    1.78, 1.81; logs runkit-20261117-051917-99122): `budgets: OK: fred world budgets: 129 screens (31 with fred world art), at most
    1,200 FW nodes and 30 running FW animations, nothing running off screen or hidden, 4 ms a frame (host reference 1.17-1.75 ms, quiet
    at most 1.8) and 50 ms an insert at 6x; self-tests on plan-before (55 checks) (870 s)`. Every screen opened with Reduce Motion off
    and the gate open; the reference at the walk's start 1.3; 20 screens judged, costliest 2.4 ms (plan-wx-fred-snow); 31 fwMount calls,
    wxFred's, and 18 screens opened again at 6x (2 before): plan-results-weather, run-results and the 16 weather looks whose spot and
    key no earlier screen had (plan-wx-fred-sun's and run-wx-fred-sun's are the results screens' wx:sun, desktop-wx-fred's
    plan-wx-fred-rain's, desktop-wx-fred-run's run-wx-fred-fog's), slowest 8.1 ms at 6x (run-wx-fred-snow; the looks 4.4-8.1 with their
    build, where the committed kit read the call alone, 3.7 on plan-results-weather). The time: 870 s, against 596 for fix 5's proof
    (and 647 for its earlier one): 16 more screens opened again at 6x, 10 more self-tests, and, other tests having started during the
    walk (4 test processes at the end), 7 screens read again after a reading over 1.8 (run-results, run-wx-fred-heat,
    plan-wx-fred-freeze, run-wx-fred-clouds 3 reads, plan-wx-fred-snow, run-wx-fred-snow, desktop-wx-fred 3 reads: 9 more reads, each
    after a 20 s wait, about 4 minutes of it); fix 5's 596 s run read none again, so the re-opens and new self-tests cost little next to
    the waits. The self-tests: one bird 0.7 ms next to 1.69/1.66, no failure; one scene 2.98 ms; busy then quiet 9.1/8.75 -> 3.18, then
    1.74/1.86 -> 10.23/10.09/10.14, judged on the second read at 10.09 ms, one frame failure; two scenes judged next to 1.27/1.34 and
    failed at 5.61-6.7 ms (0.19 paused); the slow build 83.7 ms at 6x (78.3 in FW's functions, the call 5.4), an insert failure; the
    layout 14.2 ms against 11.2 alone; the made-up caller 42.7 ms (40 before the call); the walk itself "FAIL n" with its own failures
    only, its slow build 82.4 ms at 6x. The page is fred98/null.html, main 8c19078 (v122). No app change.
    Not closed, or left as they are: fwCallers reads the app's style (every top-level statement at column 0, the lines inside it
    indented): a call in a top-level arrow or a listener is counted as loose and gets only FW's functions as its build (the page line
    gives the count: none on item 98's page). A caller's work before its fwMount call is all charged to the call, which is stricter than
    the drawing alone when a caller does other work first (wxFred does only fred's; a later item whose render mounts at its end would
    see the split on a failing line). FW builds left over at the end of a task wait for a setTimeout(0) to be cleared, so a task that
    runs before it can be charged them (more, never less). The host limit's self-test restates the record. busyOr's "the screen pushed
    it up" when the host settles between its reads alone (fix 5's noted case) came often in the side-by-side mutant runs; the step fails
    either way, and a quiet host does not give it.
  - Fix 7 (a skeptic, round 7; the last kit fix): six problems at 5ff576a (kit98/sk7: mkmut7.py, the demo pages page2, page3, page4 and
    pageshut, out/), all real. Each was a one-line break that passed all 55 self-tests, and each let a page that breaks the rule pass. The
    skeptic's run of the committed kit had no wrong verdict on item 98's page. No rule or limit changed (4 ms, 6x, 1,200, 30, 50 ms, REF_MS
    1.8, HOST_BUSY_LOW 2.3, the 20 s waits, 3 reads, 3 windows).
    (1) walkL: main's walk took its limits from walk()'s default argument, which no self-test ran (the walk self-test passes its own), and
    the last line was written from BUDGET: `L = Object.assign({}, BUDGET, { insMs: 100 })` there passed, and page2 (wxFred spinning 60
    ms before F.bird: 72 ms at 6x) ended OK under a last line still saying 50 ms. walk()'s other defaults (its state, every screen, the
    real wait) were not held either.
    (2) ins1x: insAgain judging the calls the screen made as opened (1x) passed, because the walk self-test's slow build was 80 ms of wall
    time, over 50 at any slowdown; page3 (a fixed 2e7 Math.sqrt before F.bird: 82.9 ms at 6x, 13.6 at 1x) ended OK.
    (3) reopenreduce: walker's re-open with Reduce Motion on passed (fix 6's motion record read only the walk's first open); page4 (the
    same work only when !reducedMotion()) ended OK at 7.1 ms at 6x.
    (4) callersif: fwCallers stepping up one line from a call, not to the column-0 line, passed (the made-up caller called fwMount on its
    second line); on item 98's page it found no caller (wxFred's calls are 3 to 10 lines in), and page2's 60 ms build ended OK again.
    (5) shutoff: the gate-shut half of the motion rule (`.worldMotion !== true`: every screen read as Animate the world off) passed; no
    self-test ran walker on a page whose gate is shut; pageshut (fwGate keeping html.fw-anim off once a .rwx-fred exists) ended OK with
    nothing measured.
    (6) partexit: main's branch on fred world's parts (`if (!P.all)` for `if (P.none)`) passed; fix 6's page7b (fwMount renamed) ended
    "OK: no fred world in this page".
    budgets.test.mjs (fix 7):
    - The walk's limits. walk() has no defaults: main names its state (ST), the screens (every one, or the regex's), the limits (BUDGET)
      and the wait (sleep). walk() records in its state the limits and the wait it ran with, the screens walked (run()'s list) and those
      skipped for their needs (run()'s own "skipped (needs ...)" lines). After the walk, main holds it to what it asked (heldWalk): every
      limit equal to BUDGET's (by name, either way), the wait the real one, every screen asked for walked or skipped for its needs, none
      walked that was not asked for, walker run once a screen; anything else is a FAIL line. The last line is written from the limits
      the walk recorded (summary(ST)). Self-test: heldWalk on made-up states (the limits or a copy of them held; insMs 100, frameMs 6, no
      limits, waits not slept, a screen not walked, one skipped without needs, one walked not asked for, a walker count off: each named).
    - The insert judged is the page opened again. The walk self-test's probe build is a fixed amount of CPU work: FW.bird built n times,
      n calibrated on the self-test page to about BUILD_1X (25) ms at 1x (6250-7143 builds here). walker records the slowest call as
      opened (by.ins1). The walk self-test requires the build's call as opened under 50 ms, the call judged (read from the page opened
      again) over 50 and more than 2.5x the 1x reading, one insert failure, its reading the one judged (here 18.9-23.1 ms at 1x,
      139-149 ms at 6x).
    - The re-open held to the walk's open. motionOf (walker's and insAgain's) reads Reduce Motion, Animate the world stored off, and
      the gate. insAgain refuses a re-open with Reduce Motion on, or the gate shut with Animate the world on, or the gate other than the
      screen had it: an 'insert' failure "not opened as the walk opens a screen", its calls not judged; the record (reduce6, shut6,
      motion6) and a gap without the failure. The walk self-test's probe builds once under Reduce Motion (a drawing whose moving look
      costs more), and its record must show the re-open with Reduce Motion off and the gate open. Self-test: insAgain in the kit's
      browser at 6x with Reduce Motion on, and with the gate kept shut by an init script (GATE_SHUT): refused, two gaps without the
      failure, none with it.
    - fwMount's callers read twice. The main script is read as JS (scanJs: strings, template literals, comments and regex literals
      skipped; a / is a regex where an expression starts), and only calls in code count. fwCallers reads them the app's way (the
      column-0 line above each call); braceCallers gives each call the column-0 function whose braces hold it. main fails when the two
      differ, when a declaration's body cannot be matched, or when the script is not read whole (its braces balanced, no template
      literal open). On item 98's page: 1768 functions declared at column 0, the script read whole, wxFred (3 calls) both ways. The
      made-up caller is written as wxFred is: three calls several lines into the body after indented lines, one inside a nested arrow,
      and a comment, a string and a regex naming fwMount( inside it. kitDraw (3 calls) must be found both ways, the top-level arrow's
      call loose, and each call's lead its wait (10, 20, 30 ms) plus less than 10. Self-test: callersDiff names a call given to another
      function, one missing and one more; a made-up page with a brace left open is not read whole.
    - The gate shut. Self-test: walker on the self-test screen opened with Reduce Motion off and Animate the world on (it stores no
      worldMotion: on unless false), its gate kept shut by GATE_SHUT. It must give exactly one 'motion' failure (the gate shut), "FAIL 1"
      through the report, a record of Reduce Motion 0 and gate shut 1, and a motion gap without the failure.
    - main's decision on the parts. partsDecision, run by main before it decides whenever the self-tests are on (so on every page, the
      partial page included): the step itself run (BUDGETS_SELF=0: no browser, no self-test of its own) on four made-up pages in a folder
      of its own. None of the parts gives "OK: no fred world in this page (before item 97)", exit 0; the tag and window.FW, window.FW and
      fwMount, and fwMount alone each give "FAIL 1" with "fred world in part", exit 1. A decision that lets a page with only some of the
      parts through fails on that page too. A page with none of the parts now ends "OK: no fred world in this page (before item 97):
      nothing to budget (1 checks)" (0 with the self-tests off); runkit's comment ("passes with OK: no fred world in this page") holds.
    - 62 checks (55 before): the five self-tests above that are new (main's hold, the two readings held to each other, the gate shut,
      the re-open refusals, the parts decision) and main's two checks on the page under test (fwMount's callers read twice; the walk held
      to what main asked).
    Mutants (kit98/fix7/mkmut7.py builds them from the committed file a602834, one line changed in each, an earlier round's change made on
    the new line where it moved; runmut7.sh runs each on its own copy of the page; lists7c.sh ran six lists side by side; outputs,
    summary.txt and table.txt in kit98/fix7/out, table7.py setting the host's failures apart). Item 99's tests were on the machine too (18
    or 19 test processes at each start), so the host read busy and the frame self-tests gave host busy lines, or busyOr's "the screen
    pushed it up" when the host settled between its reads alone. The control (same) gave FAIL 4, all of them host busy lines, with no
    failure of its own. Each mutant failed a self-test or a check of its own besides (table.txt). A first pass at the version before
    partsDecision (kit98/fix7/out-a) was stopped when the parts decision moved into main; every mutant was then rebuilt from a602834 and
    run again.
    - Round 7's, on the skeptic's pages with the self-tests on (as the skeptic ran them):
      - walkL (its change now on main's walk call) fails main's hold on the walk: "judged with insMs 100 (the rule's 50)". With the
        self-tests off it fails on page2 too (walkL-p2: FAIL 1, that line), where the skeptic's walk ended OK.
      - ins1x fails the walk itself: "the build's call 19 ms as opened (1x), 19 ms judged on the page opened again", and no insert
        failure for the slow build.
      - reopenreduce fails the walk itself: its re-open is refused, and the record reads "there Reduce Motion 1". On page4 it gives the
        insert failure "not opened as the walk opens a screen ... Reduce Motion on". With the self-tests off that is reopenreduce-p4: FAIL
        1, where the skeptic's ended OK at 7.1 ms.
      - callersif fails main's callers check, on page2 and on item 98's page: "none, 3 loose" against "wxFred (3 calls)", at lines
        11930, 11932 and 11937 (callersif-p2, self-tests off: FAIL 1). It also fails the made-up caller: "found none", 4 calls in no
        named function.
      - shutoff fails the gate-shut self-test (no failure, "OK: TITLE") and the gate-shut case of the re-open refusal.
      - partexit fails main's decision: every made-up page with some of the parts gave "OK: no fred world", exit 0. It fails on fred98,
        and on page7b itself run as runkit runs it (r7-partexit-p7b: FAIL 1), where the skeptic's exited OK.
      - Three demos ran with the self-tests off on mutants whose guard is a self-test: ins1x-p3, shutoff-shut2 and partexit-p7b. They
        end as the skeptic's did (OK); catching these is the self-tests' job, and runkit always runs them.
      - The committed file on the skeptic's pages with the self-tests off: page2 FAIL 1 (69.5 ms at 6x, wxFred's work 65.2); page3 FAIL
        1 (75.9 ms); page4 FAIL 1 (87.1 ms); pageshut FAIL 4 (the gate shut on both weather screens, and their re-opens refused); page7b
        FAIL 1 "fred world in part".
    - Fix 7's own:
      - heldok (heldWalk finds nothing) fails the hold self-test.
      - limitsoff (walk() records no limits or wait) fails main's hold: "no limits recorded", "its waits were not the real ones".
      - diffnone (callersDiff names nothing) fails the two readings held to each other.
      - noregex and nostrings (the scanner reads no regex literal, or no quoted string) fail main's callers check on item 98's page,
        which is not read whole (depth 5 with 1 template literal open; depth 40 with 3). They also fail the made-up caller (kitDraw
        (4 calls)).
      - braceswalkup (the brace reading gives a call the last function declared above it) fails the made-up caller: the top-level
        arrow's call is given to kitDraw.
      - ins1off (no 1x record) fails the walk itself. calib1 (the probe built once: 1.1 ms at 1x, 8.1 ms at 6x) fails it too.
      - reopenmotionlax (no refusal) fails the re-open refusal. motion6gap (no gap) fails that and the made-up gaps.
    - Fix 6's list, rebuilt (round 6's, fix 6's own, fix 5's and earlier: 59 mutants and 7 demos): each fails a self-test of its own,
      as it did at 5ff576a (table.txt).
      - walkrate1 now also fails the re-open refusal (its re-open is at 1x). nolayout also fails the three probe inserts (the bird
        below read 0 ms without its layout).
      - Demos: win5x01 FAIL 1 "not measured at 6x"; walkreduce01 FAIL 2 (motion, and the re-open refused); reopennob-ins2 FAIL 1 "not
        opened at 6x"; reportdrop01 the walk's record's gap line (the host busy there); same01 and nolayout-ins2 gave host busy lines.
      - judgefirst and spin0, whose failing self-tests need a quiet host, ran just after the proof with no other test on the machine.
        judgefirst fails busy then quiet: "judged on the second read, 9.3 ms ... next to that read's reference 1.4/1.5, 0 failures",
        while the report still ends "FAIL 1" on its gap. That is the clean line fix 6 left open (its run printed busyOr's line). spin0
        fails busyOr and the busy stand-in: a 0.01 ms stand-in reads 1.58-1.73, not in the busy range.
    Proof at the committed kit (budgets.test.mjs as in a602834; the kit's HEAD 0e5c3bf, item 99's), the step as runkit runs it
    (kit98/fix7/step.sh: runkit's own step() and budgets line; proofwait7.sh found no other test process at 12:35 after the mutant lists
    ended, the reference alone 1.35, 1.35, 1.43; logs runkit-20261117-123602-32209): `budgets: OK: fred world budgets: 129 screens (31 with
    fred world art), at most 1,200 FW nodes and 30 running FW animations, nothing running off screen or hidden, 4 ms a frame (host
    reference 1.12-1.41 ms, quiet at most 1.8) and 50 ms an insert at 6x; self-tests on plan-before (62 checks) (634 s)`.
    - The walk: 129 walked and 16 skipped for their needs (item 99's screens) of all 145, held to BUDGET and the real waits. fwMount's
      callers were wxFred (3 calls) both ways: 1768 functions declared at column 0, the main script read whole. Every screen opened with
      Reduce Motion off and the gate open. The reference at the walk's start read 1.41.
    - The frame: 20 screens judged, none read again, costliest 1.65 ms (plan-wx-fred-snow).
    - The inserts: 31 fwMount calls, 18 screens opened again at 6x with Reduce Motion off and the gate open, slowest 9.2 ms at 6x
      (run-results). No other test ran during the step.
    - The new self-tests:
      - the walk itself: 8333 FW.bird builds, 23.2 ms as opened (1x), 143.7 ms judged on the page opened again, an insert failure;
      - the made-up caller: 10.1, 22.6 and 30.1 ms, with leads 10.1, 20.1 and 30.1;
      - the gate shut: one motion failure;
      - the re-open refusals: Reduce Motion on, and the gate shut;
      - main's hold, and the parts decision.
    - The frame self-tests: one bird 0.53 ms next to 1.23/1.29, no failure; one scene 2.31 ms; busy then quiet 8.57/8.53 -> 2.36, then
      1.41/1.42 -> 9.43/9.41/9.57, judged on the second read at 9.41 ms, one frame failure; two scenes judged next to 1.26/1.32 and failed
      at 5.26-5.49 ms (0.18 paused).
    - The page is fred98/null.html, main 8c19078 (v122). No app change.
    Not closed, or left as they are (besides fix 6's, which stand):
    - fwCallers still reads the app's style. A call the two readings give to different functions (a body line at column 0, say) now
      fails the step instead of passing it.
    - The scanner's regex rule is a heuristic: a / after ) is division, so `if (x) /re/.test(s)` would be misread. That shows as the
      script not read whole, or as a disagreement: a failure, never a pass.
    - The walk's skipped screens are read from run()'s own "skipped (needs ...)" line (lib/screens.mjs, item 99's to change). If that
      line changed, a page with screens to skip would fail main's hold, not pass it.
    - The walk self-test's build is calibrated on the self-test page a few minutes before the walk. A host that slows sharply between
      the two could put its 1x reading over 50 ms: the self-test fails, never passes wrongly.
    - The demos with the self-tests off on the mutants whose guard is a self-test (ins1x, shutoff, partexit) still end OK, by design:
      BUDGETS_SELF=0 is for debugging, and runkit always runs the self-tests.
  - The last check (narrow, at f374e35; kit98/sk7b: mkmut.py, out/summary.txt): round 7's six mutants (walkL, ins1x, reopenreduce,
    callersif, shutoff, partexit) and eight of round 6's (walkreduce, win5x, reopennob, nolayout, insspots, tag7, leadoff, nocallers),
    rebuilt on the committed file and run with the self-tests on, each fail a check of their own, on top of the host-busy lines that
    the unchanged control (same: FAIL 4, all host busy) also gave while other tests ran. No rule or limit was loosened, and the fix 7
    entry matches the code. No problems. That ends the budgets step's skeptic rounds (seven, all after item 98's merge, kit only, no
    app change): what stays open is listed under fix 6 and fix 7.

## Item 99 · Your rider, and the rider on the Closet card (cache v123)
- Built on q99-rider (worktree wt-q99, from main 8c19078). Bundle: the design chat's v6 (FW.version '6', built 2026-11-07 22:08 EST),
  inlined with `node scripts/fw-inline.mjs ~/Dropbox/00_T/handoff` (never by hand); the page loads with no console errors.
- Decisions from the app chat, followed:
  - v6 now; the design chat fixes in v7 (FROM-APP-CHAT-5.md points 1-7) the Closet items that draw nothing or barely show. q99's strip
    check keeps ONE named list of these (V6_GAPS in q99.test.mjs, each tied to its point: 1 shoe covers with leg warmers or tights; 2 the
    rain jacket under a windbreaker, a jacket or the vest; 3 a jacket's sleeves under a thermal jersey; 4 wool socks under tights or leg
    warmers; 5 knee warmers; 6 the skullcap over the eyes with glasses 'none'; 7 the headband with shield glasses), printed as notes
    ("(shows)" or "(does not show)"); any other listed item that does not show fails. The item that takes v7 empties the list. No
    work-around in the app.
  - Under-layers draw nothing by design (jersey-light, jersey-med, bibs, the four base layers, summer socks; arm warmers and sun sleeves
    under the sleeves of a thermal jersey or a jacket): not judged. A hot ride with the starter closet shows the bare rider. No text in
    the strip (99.4).
  - Inputs to the bundle are guarded: riderIds passes riderOutfit only string ids that are own keys of FW.OUTFIT_LOOK
    (Object.prototype.hasOwnProperty.call), always an array; custom closet items (uid ids), '__proto__', 'constructor', numbers are left
    out. riderAvatar gets a number (32 or 30).
  - riderNorm (99.2) is the bundle's riderValid rule, value by value, built on FW.RIDER_DEFAULT and FW.RIDER_OPTIONS (riderValid itself
    is not exported): a value not offered (not a string, unknown, a prototype name) is that field's default, keys the bundle has no field
    for are dropped. Runs on load (after `let settings`), on restore and when synced settings arrive (riderSetNorm in syncSetSettings).
  - settings.rider has no DEFAULT_SETTINGS entry (as worldMotion): stored only when the rider taps a choice in the sheet; one key in
    item 96's key-by-key sync (one settingsAt stamp).
  - The strip, both avatars and the sheet's rider are fwMount spots with {still: true}, keyed on what they show (the normalised rider
    and, for the strip, the filtered ids), so item 97's guard lets them be and they never move. FW.box of a rider is 0 0 200 300.
  - Cache v123 (sw.js CACHE and APP_BUILD).
  - Kit: q98's 'main' section skips with a note when the main page has `function wxFred(` (as q97's skips once main has fwJs).
- Built (index.html):
  - Settings › You › Your rider (#prowBtn-rider, data-sheet rider, searchable: avatar, look, skin, hair, jersey ...); its value "Not
    set" until built, then "<jersey name> jersey". The sheet (.ssec #prowB-rider, title "Your rider", no "Saves as you type." line: in
    SET_NOSAVE, each tap saves): the live rider on top (#rdFig, 120 x 180 px, still), then Look (skin, hair style, hair colour, face) /
    Gear (helmet, glasses, lens, frame) / Kit (jersey, pattern, shorts; More colours: the jersey's fade, kit2, and sleeves) as v-folds
    (data-fold rider-look/gear/kit, closed the first time, remembered per device like every v-fold), each with its one-line summary under
    its title: "Light skin · short dark brown hair[ · beard]", "Black helmet · shield · purple lens" (or "no glasses"), "Coral jersey ·
    dots · navy shorts". Every option and name comes from FW.RIDER_OPTIONS / FW.RIDER_NAMES (object options carry their own names);
    every option has a name (q99 and tests/engine/rider.test.mjs check it: none missing). Colour fields (skin from FW.SKIN, hair, helmet,
    lens, frame, jersey, fade, sleeves, shorts) are 44 px round swatches (the colour, a 45% black edge, a ring when pressed; "Same as
    jersey" drawn in the jersey's colour); word fields (hair style, face, glasses, pattern) are 44 px word buttons. Each field's label
    shows the chosen name. Lens and frame hide with no glasses.
  - My decision on 99.1's "(aria-label, aria-pressed) in labelled radio groups": ARIA lets a radiogroup hold only radios, and
    aria-pressed belongs to buttons, so each field is a role=group named by its label (aria-labelledby) holding buttons with aria-label
    and aria-pressed, one pressed, behaving as a radio group the way Carry's kinds do (#carryKinds, the app's pattern with arrow keys):
    one Tab stop per group (the pressed button), the arrow keys move and choose (wrapping). The accessibility tree (Chromium, Playwright's
    aria snapshot) has group "Jersey" holding button "Coral" [pressed]; not heard on a real VoiceOver.
  - My decision on "More colours": the extra kit colours are the jersey's fade (kit2) and the sleeves, the two kit fields the spec's
    summary leaves out; the jersey's 11 colours all show.
  - settings.rider: riderPut stores the whole normalised rider (every bundle field) on any tap, the first one too (affirming a default
    builds it). riderNorm/riderSetNorm/riderBuilt/riderNow/riderIds are plain functions (riderSetNorm runs at boot, before the consts
    below it). In sfDocMerge the cloud's copy is normalised too (cs=riderSetNorm(syncStrip(c))), so a tampered cloud value is not a
    change to apply on every pull (it stays in the cloud until this device changes the rider; nothing draws it).
  - Restore: a backup with no settings.rider keeps this device's (as birthday and gender), one with a rider brings it, a tampered one is
    normalised; riderApply redraws the sheet, strip, avatars and row. Troubleshooting copy: 'rider' in DBG_DROP_SET and the strip
    (#rRider) out of its screen text. AI prompts: aiFill and its helpers never read settings (only name, birthday, gender, races). The
    privacy note: "...settings, closet, bikes and product library; your rider’s look; your last plan; ...".
  - Avatars (riderAv): the header's .hav and #sbAv hold the initial (.av-i) and a spot (.av-r); signed in and built, the rider
    (FW.riderAvatar, 32 / 30 px) replaces the initial (.av-on); signed out: the outline (#syncHdrIn) and the empty circle, built or not.
    renderSyncStatus no longer rebuilds .hav when only the sync state changes (dataset.st still set: its badge). The header's icon rule
    (svg 20 px) drew the rider at 20 px: `header .hacct .hav>.av-r>svg{32px}` (found by q99 avatar).
  - The strip (#rRider, before #rWear in the Closet card, so the list's re-render keeps it): riderStrip(o.wear ids) in renderWear (both
    the full plan and Clothing only), the rider 100 x 150 px centred, the list's hairline under it, aria-hidden, no text. The run has no
    Closet card. On the computer layout it sits in the results column's card.
  - Print: no strip (display none), the avatars show the initial. Forced colours: no strip (no art and no empty band), the avatars show
    the initial, the swatches keep their colours (forced-color-adjust: none, a colour picker's case) with a CanvasText edge and a
    Highlight ring when pressed; pressed word buttons Highlight. Graphite: Settings has none; the header avatar on the run is the same.
- Tests (app): tests/engine/rider.test.mjs, in npm test (8 tests): riderNorm field by field against 20 bad values, riderSetNorm,
  riderIds, every option named, every catalog id has a look, the strip's ids for hot, mild, cold, freezing and wet rides (starter and
  full closets, a custom item each). Two mutants (riderIds with `in`, riderNorm with `in`) fail it.
- Kit: lib/screens.mjs takes a screen's own forecast (`wx: {lo, hi, rain}`, weatherRouteFor) and a 'closet-full' seed, and adds 15
  screens (needs '#prowBtn-rider' or '#rRider'): settings-rider, -built, -look, -gear, -kit (More colours), desktop-settings-rider,
  plan-avatar-rider and desktop-avatar-rider (the cloud page, signed in), plan-closet-rider-hot/-mild/-cold/-freezing/-wet/-full and
  desktop-closet-rider (1440 x 900); each checked on a screenshot. q97 LATER allows item 99's spots and functions (and its recorder
  skips every LATER spot). q98's main skip. No new @keyframes (the rider is still): the motion audit needs no entry. New
  q99/q99.test.mjs (sections cache, row, sheet, build, norm, backup, sync, private, avatar, strip, still, media, fit, main; about 2.5
  min whole). q99/mut99.mjs: 30 mutated copies of the page (probe99/mut-<name>/), each fails q99 in the sections that guard it.
- The strip's pixel method (q99 strip): the rider drawn with FW.plain at the strip's size on a 2x canvas (200 x 300), whole and with
  each item left out: an item shows with at least 120 device px changed by more than 48 in a channel and, where it has its own colour
  (OUTFIT_LOOK's: knee grey #B9C2CF, toe grey, the vest's teal ...), at least 40 of them in it (1x lost thin parts' colour to
  anti-aliasing). Judged on the bundle's default rider and on RIDER99 (review round 1: RIDER99's misses had been notes only; now
  only SKIN_GAPS holds them, below).
- Found, for the design chat (not in FROM-APP-CHAT-5; q99 holds them in SKIN_GAPS, review round 1): on deep brown skin (#5A3622) the
  full-finger gloves (#2A2A30) change no pixel by more than 48 (0 px; d>24: 432), and the leg warmers with shoe covers 113 px; dark
  gloves and leg wear read poorly on the darker skins.
- Runs on fred99 (q99-rider, v123; main fred/null.html 8c19078, v122), Mac Studio, one at a time: q99 (main as second argument)
  `OK: item 99: Your rider, and the rider on the Closet card (224 checks)` (146 s; the strip's notes: gaps 1, 2, 3, 4, 5, 7 seen, 6 not
  reached by these rides); the 30 mutants each FAIL; q98 in three parts (main as second argument) `OK ... (253 checks)` (its main check
  skipped with the note), `OK ... (37 checks)`, `OK ... (33 checks)`; q97 (main as second argument, Q97_REPO wt-q99) `OK: item 97: ...
  (127 checks)`; motion on the 15 new screens `OK ... (26 checks)`; smoke `OK (14 checks)`; contrast on the new screens `OK: contrast AA
  on 15 screens ... (56 checks)`; layout on them at 320 (12 screens x 3 text sizes) and 390 (15 x 3) `OK`, no new failures; inventory
  `OK: inventory nothing removed (7 checks)`; budgets on the new screens: every item 99 rule ok (most FW nodes 234, plan-avatar-rider;
  0 animations running; slowest fwMount 36.6 ms at 6x) but `FAIL 4`: its four frame self-tests "host busy, not judged" (the host
  reference read 3.9-4.3 ms a frame against its quiet 1.8): the gate, not the item; npm test 1818 tests, 1771 pass, 0 fail.
  The whole kit (runkit.sh) and budgets on a quiet host are the kit step's.
- Review round 1 (the acceptance checks' 15 problems; all reproduced, all real; fixed in the app's look and in q99):
  - "Same as jersey" (the fade and the sleeves, '') looked exactly like a field's own disc for 5 of the 11 jerseys (a Black jersey's fade
    and sleeves: two black circles each; Navy, White, Lime, Teal too). It is now the jersey's colour as a ring (.rd-same: a panel-coloured
    middle with a 45% black edge over the jersey's colour; Canvas / CanvasText in forced colours), 44 px, its background-color still the
    jersey's.
  - The Look summary per hair style: "black ponytail", "black braids", "black head covering" (the bundle draws 'covered' as a covering
    in colour c), "short black hair" for the rest; with Covered the colour field (and its group's name) reads "Covering colour".
  - Settings on Running: the row stays in You (Cycling), as placed; the search now counts only the side shown, and a match only on the
    other side gives "No Running settings match “rider”." with a 44 px button "Your rider is under Cycling ›" (or "N under Cycling ›")
    that turns Settings to that side and focuses the row; a search with no match anywhere is the plain line. This was a blank page for
    any other-side match (a Settings search bug since q42's sides, met by this item). The line is rebuilt only when its words change: a
    re-filter between the press and the lift took the button away (a real click never landed).
  - The strip's gaps list is as wide as each point: whole (only a note) where FROM-APP-CHAT-5 says the item draws nothing there (1 shoe
    covers with leg wear; 2 the rain jacket under a windbreaker or a thermal / winter jacket, and under the vest with a thermal jersey,
    points 2+3; 3 a windbreaker over a thermal jersey, its body 1.02:1; 4 wool socks with leg wear; 5 knee warmers); otherwise the part
    the point leaves must show, judged as any item (3: a thermal or winter jacket's body under a thermal jersey; 2: the rain jacket's
    yellow sleeves under the vest; 6 the skullcap and 7 the headband must show at the threshold). Notes say "held" or "judged".
  - A built rider is judged as the default one is. Its misses are held in one more named list, SKIN_GAPS, tied to the dark-skin note
    below (A: full-finger gloves on deep brown skin; B: leg warmers on deep brown skin with shoe covers); the item that takes the fix
    empties it.
  - For the design chat (the app chat to send, after FROM-APP-CHAT-5; q99 holds both in SKIN_GAPS): A. full-finger gloves 'gloves'
    (#2A2A30) on deep brown skin (#5A3622) change no pixel by more than 48 at strip size (d48 0; on the wet rides); B. leg warmers 'legs'
    (#1E1E24) on deep brown skin with shoe covers change 113 device px against 120 (the cold starter ride; point 1's covers draw the sock
    black once the leg warmers are out). Dark gloves and leg wear read poorly on the darker skins: give them a lighter edge or cuff.
  - q99 now also checks (each a mutant that passed before and fails now: q99/mut99.mjs c1-*, from probe99/check1-tests/mk.mjs): every
    swatch painted its own option's colour (skin FW.SKIN, '' the jersey's) and no two alike in a field, for all 11 jerseys (c1-swsame,
    nosame); the pressed ring and word fill in normal colours (c1-noring); the live rider before and above the groups, a still fwMount
    spot, hidden in forced colours and print (c1-figlow, c1-fignofwm); the arrows wrap at both ends and Up / Down move (c1-nowrap,
    c1-noupdown); folds remembered across close, reopen and reload (c1-nofoldmem); tapping the pressed default builds the rider
    (c1-noaffirm); backupData() carries the rider and that export brings it to a fresh page (c1-nobackup); a rider changed in the
    sheet, by a restore and by sync while the results are up redraws the strip (c1-nostripapply); the sync badge (data-st offline, its
    dot, back to synced) with the rider in the circle (c1-nost); the jackets' bodies and the rain jacket's sleeves (c1-nojacket); a
    built rider's miss outside SKIN_GAPS (riderwide); the summaries per style (hairsum); the other side's match (sideblank). On the
    old build (659d8a2) the new checks fail where the app changed: the Same-as mark (sheet, media), the summaries (sheet, build), the
    other side's search (row): `FAIL 7`.
  - Runs (fred99 at q99-rider 40a0bfd, v123; main fred/null.html 8c19078), one at a time: q99 (main as second argument) `OK: item 99:
    Your rider, and the rider on the Closet card (269 checks)` (172 s; notes: points 1, 4, 5 and the dark-skin A, B held; 2, 3, 7
    judged and shown); the 16 new mutants each FAIL in the sections that guard them; q98 in three parts (main second) `OK ... (289
    checks)` (its main check skipped with the note), `OK ... (16 checks)` (self), `OK ... (18 checks)` (self2); q97 (main second,
    Q97_REPO wt-q99) `OK ... (126 checks)` (one fewer than before: the handoff folder now holds v7, built 2026-11-08 09:29 EST, so its
    byte check skips with a note); motion on the 15 rider screens `OK ... (26 checks)`; contrast on them `OK ... (56 checks)`; layout
    on them at 320 `OK`; smoke `OK (14 checks)`; budgets on them: every rule ok (most FW nodes 234, 0 running, slowest fwMount 32.1 ms at
    6x) but `FAIL 4`, the four frame self-tests "host busy, not judged" (reference 2.8-3.2 ms against 1.8; load average 4.5): the gate,
    not the item; npm test 1819 tests, 1772 pass, 0 fail (rider.test.mjs: the Look summary for every hair style).
- Review round 2 (the acceptance checks' 12 problems; all reproduced, all real; two fixed in the app, the rest in q99 and the kit):
  - The app: with Covered the six colours are a covering's, named as plain colours (RD_COVER: Auburn → Rust, Blond → Gold; Black,
    Dark brown, Brown and Grey read as plain colours already) in the buttons' names, the field's chosen name and the Look summary
    ("gold head covering", never "blond head covering"); back to hair, the bundle's hair names. The bundle's names stay as they are.
  - The summaries' "one line" (99.1): at 390 px a summary has 299 px; the longest choices measure 372 (Look: "Deep brown skin · dark
    brown head covering · mustache"), 278 (Gear) and 339 px (Kit), so 88 of the 1,008 Look and 16 of the 264 Kit summaries cannot fit
    one line at 100% text (a font that fits them would be 11.6 px). I first ended them in an ellipsis (nowrap); the layout audit failed
    it (an ellipsis is allowed only on its ELLIPSIS_OK labels), and it cut even the default rider's Kit summary at 150% text ("Bluebird
    blue jersey · plain · black sh…"). My decision: they wrap, never cut. A typical rider's (the default's, RIDER99's) are one line at
    390 px and 100% text; the longest take two. q99 now says so and measures it (the old check claimed one line for every rider but
    measured only RIDER99's Look). Reversible in one CSS line if the app chat wants the ellipsis (then ELLIPSIS_OK needs the entry).
  - V6_GAPS, two more point 1 entries (whole, notes only), found on a Hard freezing (24-29 F) and a Recovery cold (40-44 F) ride with
    the full closet: 'overshoes' with leg wear, and leg wear ('legs', 'tights-light', 'tights-heavy') under overshoes. FROM-DESIGN-CHAT-5
    point 1: v6's overshoes are "a black long sock, which merged with tights" (v7 gives them the covers' cuff from y 256). Measured on
    the default rider: overshoes with tights-heavy 28 px (19 with wool socks too), the tights under them 59 px with 0 in #14141A; each
    alone 442 and 486 px, and the tights with wool socks but no overshoes 464 px (so point 1, not point 4, takes them).
  - q99's strip now judges every ride in RIDES (hot, mild, cold, freezing, wet, and the Hard freezing and Recovery cold rides, the effort
    tapped before the Crunch) with both closets, for the default rider and RIDER99 alike (the ids against the list too), and every other
    skin on the same lists (the default rider in each of FW.SKIN's 8). Round 1's "a built rider is judged as the default one is" only
    held on the cold and wet rides; now it holds on all seven.
  - SKIN_GAPS widened to what that measured (each still one entry, tied to the dark-skin note): A, gloves on deep brown skin: the
    full-finger ones (d48 0) and the fingerless ones (304 px, 8 in #2A2A30: only the light cuff reads; the hot, mild and wet full-closet
    rides); B, leg warmers with shoe covers on tan to deep brown skin: tan 159 px / 38 own, olive 123 / 34, brown 121 / 34, dark brown
    119 / 30, deep brown 113, against 120 / 40 (the cold, freezing, Hard freezing and Recovery cold starter rides). B is point 1's
    consequence (without the leg warmers v6's covers draw the sock black, so they add only the shin above it); on fair, light and rosy
    skin they still pass, and by eye they read on tan, olive and brown (the acceptance check's pair shots). v7's cuff should clear B; A
    is the skin's own contrast (#2A2A30 on #5A3622 is at most 48 a channel) and stays until the art changes.
  - The dark-skin note for the design chat, widened (the app chat to send): A. gloves on deep brown skin (#5A3622): full-finger
    'gloves' (#2A2A30) change no pixel by more than 48 at strip size; fingerless 'gloves-finger' read only by their light cuff (8 px in
    their colour). B. leg warmers 'legs' (#1E1E24) with shoe covers on dark brown (#7E4E2F) and deep brown skin barely differ from the
    shin (119 and 113 device px); on tan, olive and brown they show but measure under the strip's own-colour count. Dark gloves and
    leg wear want a lighter edge or cuff on the darker skins.
  - q99 also checks now (each a mutant that passed before and fails now: q99/mut99.mjs r2-* from probe99/check2-tests/r2/mk2.mjs, and
    this round's own): the not-built sheet's names and summaries for the default rider (face none, "plain", the shield: r2-facenone,
    r2-plainsum, r2-namesunbuilt) and the Gear summary with no glasses (r2-gearnone); each swatch's edge in normal colours (the edge
    over the swatch, or the swatch, 3:1 against the panel, for all 11 jerseys: r2-noedge) and in forced colours, dark and light, the
    edge CanvasText and the pressed ring Highlight, read from a probe element (r2-fcmarks); each bundle block byte for byte by its sha1
    (BUILDS in q99, the v6 22:08 copy probe99/v6-2208-copy, so a hand edit fails whatever the handoff folder holds: r2-bundleedit; the
    item that takes v7 adds its sha1); the strip kept by its key (three refreshResults: the same svg, no child changed: r2-stripkeep)
    and #sbAv the same across offline, online and three sbAcctRender (r2-sbkeep); a built rider on every ride (r2-builtdrop) and a miss
    on a skin neither rider has (skinwide); overshoes only a Hard or Recovery ride lists (noovershoes); the other side's search from
    Cycling ("flask": "Carry is under Running ›", the button turns to Running and focuses #prowBtn-runcarry: r2-sidedir) and that
    button's contrast, 4.5:1 (r2-swgrey); the covering's names (coverhair); the default rider's summaries on one line at 390 px, the longest
    choices in two lines at most and no summary cut at 320 / 390 px and 100-200% text (sumcut: one line by an ellipsis).
  - Kit: lib/screens.mjs adds settings-running-search-rider (Settings on Running, "rider" typed: the line and its button), so
    contrast, layout and motion see .set-none-sw. 16 rider screens now. It is the first kit screen with a search typed, and layout saw
    the Clear button inside the field's right end (input#setSearch + button#setSearchClear, 44 x 44 px shared): main 8c19078 has the
    same (the field 288 x 44 at 320 px with 46 px right padding for the button at x 260; probe99/fix2/clear.mjs), so it is a
    KNOWN_ON_MAIN entry in layout.test.mjs for that screen, with its why.
  - q97's byte check skips while the handoff folder holds v7: for this item run it with FW_HANDOFF=probe99/v6-2208-copy (the v6 22:08
    files), and q99's cache section holds the same bytes by sha1.
  - Runs (fred99/null.html = mknull of q99-rider ecc7c65, cmp-checked; main 8c19078's page as second argument where it applies; one at a
    time, probe99/fix3/runs.sh, logs in probe99/fix3/runs/): q99 `OK (809 checks)`, 201 s. The old build (40a0bfd, rebuilt with mknull
    in probe99/fix3/old40) under the final q99 `FAIL 1`: the covering's names, the one problem fixed in the app; the other eleven were
    test gaps, and each of their 16 mutants (r2-*, coverhair, sumcut, noovershoes, skinwide) ends FAIL under the final q99
    (probe99/w/mutants.log "round 4"). q97 with FW_HANDOFF=probe99/v6-2208-copy `OK (127 checks)` (its byte check run, not skipped);
    q98 in three Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)` (main's check skipped with its note); motion `OK (26 checks)`,
    contrast `OK (58 checks)`, layout 320 and 390 px `OK` on the 16 rider screens; smoke `OK (14 checks)`; npm test 1820 tests, 1773
    pass, 0 fail. Budgets on the rider screens: every rule ok (most FW nodes 234, 0 running, slowest fwMount 27.8 ms at 6x) but
    `FAIL 4`, the frame self-tests "host busy, not judged" (the reference 2.7-3.75 ms a frame against 1.8): the gate, not the item.
- Bundle v7 (the app chat's decisions, followed; the design chat's v7, FW.version '7', built 2026-11-08 09:29 EST, checked on its own
  in probe99/verify-bundle5.json; FROM-APP-CHAT-6.md asks for v8, points 1-3):
  - The app: `node scripts/fw-inline.mjs ~/Dropbox/00_T/handoff` (1bec175, pushed): only the two bundle blocks change; run again it
    changes nothing. The page loads with no console errors in Chromium; WebKit shows only "Not allowed to load local resource" for
    the manifest, fonts and Strava art beside null.html, the same five as main's page (the test folder, not the app). sw.js CACHE and
    APP_BUILD stay v123. q99's BUILDS holds v7 only (sha1 of each handoff file trimmed, as fw-inline inlines it: css 71e5e2c4...,
    js fa84301f..., computed here); v6 went with it, since the strip check holds only v7's gaps. q97 needs no FW_HANDOFF now: its
    byte check runs against the handoff folder (v7) and passes.
  - What v7 changed for the strip (verify-bundle5): the rain jacket outermost, a thermal jersey under the jackets (new order), the
    knee warmers and the headband read, the skullcap off the eyes with glasses none, wool socks drawn over leg wear, shoe covers a
    cuff from y 266 (#1E1E24, an ink outline and a light hem over it), overshoes a cuff from y 256. Every other drawing is unchanged.
  - V6_GAPS and SKIN_GAPS are gone; one list, V7_GAPS (q99.test.mjs), each entry tied to its FROM-APP-CHAT-6 point and as wide as
    measured on v7 (the default rider on all 8 skins and RIDER99, every ride's list, both closets), printed as notes; any other listed
    item that does not show fails, and each entry must be met on a list the strip gets:
    1. leg warmers and tights under overshoes, held whole: tights-heavy 0 px changed on the Hard freezing and Recovery cold full-closet
       lists (with wool socks); any leg wear with overshoes alone 28 px, 0 in its colour.
    2. the shoe covers' own colour, held as their own colour only: 0 device px of #1E1E24 on all 45 judgements (the cuff is covered by
       its ink outline, the hem and the shoe's outline); their pixels changed are still judged and pass, 202 at the least (the cold
       starter list), 324 over tights. OWN.shoes stays #1E1E24, what the item is meant to show.
    3. dark gloves on deep brown skin (#5A3622; once SKIN_GAPS A, now here: one place only): full-finger 'gloves' (#2A2A30) held whole,
       0 px changed (the wet lists); fingerless 'gloves-finger' held as their own colour only, 304 px changed (judged, pass), 8 in
       #2A2A30 (the hot and mild full lists). Narrower than A was, as measured.
  - The v6 gaps v7 fixed, each judged now and printed with its least measurement (FIXED_BY_V7; a test fails if any is never judged),
    on rides or, where no ride reaches it, on direct lists for both riders: shoe covers with leg wear 202 px (45 judgements); overshoes
    with leg wear 608 / 276 own (18); the rain jacket with a windbreaker, a jacket or the vest 4673 / 3979 (17, direct lists too);
    a windbreaker over a thermal jersey 4303 / 3763 (2, direct lists); the thermal and winter jackets over one 4115 / 3606 and
    3939 / 3699 (18 each); wool socks under leg wear with toe covers or bare shoes 262 / 236 (11); knee warmers 450 / 196 (18); the
    skullcap with glasses none 1064 / 371, and 0 px changed over the eyes (x 73.5-126.5, y 97-115; v6's band changed 445 there); the
    headband with the shield 965 / 122 (32); SKIN_GAPS B, leg warmers with shoe covers on tan to deep brown skin, 200 / 104 at the
    least (deep brown, 24 judgements). The jackets' bodies and the rain jacket's sleeves (round 1's c1-nojacket entries, "what the
    point leaves must show") are now judged whole: the check guards more than it did, and c1-nojacket still fails (53 lines).
  - By-design under-layers new with v7, each exactly as wide as stated: wool socks under shoe covers, overshoes or boots (the shin has
    about 18 units between the shorts and the shoe, and a real cover hides the sock; with toe covers or bare shoes they are judged:
    the wet full list, and the direct lists socks-wool and tights-heavy + socks-wool); everything under the rain jacket when it is
    listed (the vest, the windbreaker, the thermal and winter jackets, a thermal jersey: it is outermost, as asked); a thermal jersey
    under a windbreaker or a thermal, winter or rain jacket (with the vest alone it is judged: the cold starter lists). Joined to the
    earlier ones (the light and mid jerseys, bibs, the four base layers, summer socks; arm warmers and sun sleeves under sleeves).
  - The detector's self-test: bib shorts (nothing in every version) with leg warmers is judged as not showing; the leg warmers (in their
    colour) and the toe covers show. v6's negative case (shoe covers under leg warmers) shows on v7.
  - Proof, one at a time on fred99/null.html (mknull of 1bec175), probe99/v7c/runs.sh, logs in probe99/v7c/runs/: q99 (main second)
    `OK: item 99: Your rider, and the rider on the Closet card (904 checks)` (206 s). Each held entry dropped in a scratch copy
    (probe99/v7-holds/, Q99_ONLY=strip) ends FAIL: point 1 `FAIL 18` (tights-heavy 0 px on the Hard freezing and Recovery lists),
    point 2 `FAIL 45` (shoes 202 px, 0 own), point 3 gloves `FAIL 4` (0 px, deep brown, the wet lists), fingerless `FAIL 4` (304 / 8).
    All 72 mutants in q99/mut99.mjs each FAIL (probe99/w/mutants.log "bundle v7, every mutant"; 1899 s), the 10 new ones too:
    v7-woolbare (wool socks dropped with toe covers) `FAIL 9`, v7-woolnone (with bare shoes) `FAIL 31`, v7-vestdry (the vest with no
    rain jacket) `FAIL 45`, v7-heavyvest (a thermal jersey under the vest only) `FAIL 36`, v7-rainunder `FAIL 11`, v7-raindrop
    `FAIL 6`, v7-windheavy `FAIL 2`, v7-skullband (the band over the eyes) `FAIL 2`, v7-legcover (SKIN_GAPS B's width) `FAIL 24`,
    v7-covernone (shoe covers drawn as nothing: point 2 holds only their colour) `FAIL 45`. q97 (main second, Q97_REPO wt-q99, no
    FW_HANDOFF) `OK (127 checks)`, its byte check run; q98 Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)` (main's check skipped with
    its note); motion `OK (26 checks)`, budgets `OK (45 checks)` on the 16 rider screens (no host busy line this time: the reference
    1.31 ms; most FW nodes 234, plan-avatar-rider; 0 running; slowest fwMount 24.6 ms at 6x); smoke `OK (14 checks)`; inventory `OK:
    inventory nothing removed (7 checks)`; contrast `OK (58 checks)`; layout 320 and 390 px `OK`; npm test 1820 tests, 1773 pass, 0 fail.
  - Found, not held (no ride with the starter or full closet lists them; a rider's own closet without wool socks would): with no wool
    socks under them, boots over any leg wear change 192 px but only 18 in #3A2F2A (#3A2F2A on #14141A is 38 at most a channel),
    overshoes over heavy tights 344 / 34, and leg warmers or tights above boots on RIDER99 (deep brown) 70 / 26 (probe99/v7c/covers.mjs).
    Point 2's own colour for the covers clears the overshoes; the boots and the leg wear above them on deep brown skin are for the app
    chat to add to the note for v8 if it wants them. (Corrected in v8 check round 2: "no ride lists them" held only for q99's closets; a
    closet without wool socks on the freezing ride gives the boots over leg wear, so the strip gets them; judged now, FOUND.)
- Review round 3 (6 problems, all real; each reproduced first: q99 as it was, kit2 dca3265's copy in probe99/r3/orig, `OK` on each
  of the round's mutants, logs in probe99/r3/repro/). One app fix, five test gaps; each gap has a q99 check now and a mutant in
  q99/mut99.mjs (r3-*), each ending FAIL under the new q99:
  - A change to a rider already built never reached the other device in any q99 check (only A building from nothing was synced; the
    'strip by sync' and 'norm' checks write the cloud doc directly). The app was right (the round's probe passes on the real page).
    q99 sync now goes on: B opens its sheet and taps two choices (Orange jersey, a head covering); B's whole rider must stand on A, on
    B and in users/u1.settings.rider, with one settingsAt stamp newer than A's, and A's header circle must be FW.riderAvatar of it.
    Then A changes the skin while B, not yet pulled, saves Same recipe: A's rider must stand on both and in the cloud, and B's setting
    too. Mutant r3-riderchange (sfNote never queues a change to a rider already built): `FAIL 2`.
  - The 'later pulls change nothing' check could not see the merge taking the cloud's rider unchecked (syncSetSettings checks it again,
    so the stored copy and the header stayed equal while every pull applied the raw rider). sfDocMerge is now in the hooked copy, and
    q99 norm runs it again on the cloud copy just pulled: any settings it applies must carry this device's checked rider, and 'rider'
    must not be a key to upload. Mutant r3-mergenorm (`cs=syncStrip(c)`, round 1's decision undone): `FAIL 1`.
  - The header's rider was drawn twice on every signed-in load: renderSyncStatus rebuilt .hav when the initial went from '?' (sync
    boot, the user not known yet) to the real one at sign-in. Fixed in the app (8201650): .hav is made only when missing and the
    initial is set through riderAv, which keeps the rider by its key. q99 avatar: a copy that records every drawing put in the header
    circle's .av-r from the app's first line must see one, the one shown, through sign-in, the first pull and later pulls, with "T"
    under it. 1bec175 (check3-tests/base) under it: `FAIL 1` (2 drawn, the first not the one shown); mutant r3-hdrtwice (the old
    line): `FAIL 1`.
  - Nothing checked the rider as painted (pxOf draws on its own canvas; stripOf, avOf and media look at markup, display and rects), so
    a strip clipped to the head, a blank sheet rider and blank avatars passed. q99's paintOf: the spot's svg screenshot at dpr 2,
    set against FW.plain of the same drawing at that size on the colour behind it (the svg's own background first: an avatar's disc
    is a CSS background, which an <img> does not draw), the pixels more than 48 apart, an avatar inside its circle only; the
    screenshot takes 2 CSS px more on each side and the drawing is matched at the best device-pixel offset up to 2 each way (#sbAv
    sits at y .5 and is painted 1 device px lower than its rect: 481 px apart unmatched, 0 matched); at most 0.5% of the pixels apart;
    and up the tree from the svg, no opacity below 1, hidden visibility, clip-path, filter or mask. Judged on every ride and closet
    (28), the Clothing-only results (2), the sheet's rider on opening and after a tap, and both avatars (the header at 390 px, on the
    run, #sbAv on the computer layout). As built: 3 px apart at the most (the sheet's rider, of 86400), 0 on the avatars. Mutants
    r3-stripclip (clip-path inset(0 0 48% 0) on the strip) `FAIL 30`, 11762 px apart on the hot ride; r3-figblank (the sheet's
    rider at opacity 0) `FAIL 2`; r3-avblank (both avatars at opacity 0) `FAIL 3`.
  - The Clothing-only results were never opened. q99 strip now plans Clothing with no gel or drink mix in the library (athlete none),
    so the Crunch falls back to renderClothingOnly (#results data-wear-only '1'): the strip gets exactly outfit()'s list (the rows),
    is FW.riderOutfit of it, 100 x 150 in the card above the list, aria-hidden, no text, still and painted; then the full closet
    (refreshResults' wear-only branch) and the strip wears the new list. Mutant r3-clothonly (riderStrip only in the full plan):
    `FAIL 7`.
  - The sheet's live rider was compared only on a sheet just opened. q99 sheet now checks it after each of the 11 jersey taps with
    the sheet open (the drawing FW.riderOutfit of the rider in that jersey) and as painted after the last; build checks it right after
    the taps that build the rider. Mutant r3-figstale (#rdFig drawn when the sheet opens, not on each tap): `FAIL 3`.
  - Proof, one at a time on fred99/null.html (mknull of 8201650), probe99/r3/runs.sh, logs in probe99/r3/runs/: q99 (main second)
    `OK: item 99: Your rider, and the rider on the Closet card (950 checks)` (252 s); V7_GAPS and the v6 gaps v7 fixed print as before.
    All 80 mutants in q99/mut99.mjs each FAIL (probe99/w/mutants.log "review round 3, every mutant"; 2984 s), the 8 new ones as above.
    q97 (main second, Q97_REPO wt-q99, no FW_HANDOFF) `OK (127 checks)`; q98 in its Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)`
    (main's check skipped with its note); motion `OK (26 checks)`; budgets `OK (45 checks)` on the 16 rider screens (host reference
    1.32 ms, no host busy line; most FW nodes 234, plan-avatar-rider; 0 running; slowest fwMount 24.6 ms at 6x); smoke `OK (14
    checks)`; inventory `OK (7 checks)`; contrast `OK (58 checks)`; layout 320 and 390 px `OK` (LAYOUT_ONLY=rider); npm test 1820
    tests, 1773 pass, 0 fail, 47 todo.
- Review round 4 (11 problems, all real; each reproduced first: q99 as it was, kit2 0e59701's copy in probe99/r4/orig, ends `OK` on each
  of the round's nine test-gap mutants (probe99/mut-c4-*, logs in probe99/r4/repro/), and the old build (8201650, probe99/r4/old) fails
  the three look checks below). Three app fixes, eight test gaps; each has a q99 check now and a mutant in q99/mut99.mjs (r4-*), each
  ending FAIL under the new q99:
  - The live rider scrolled away with the groups (#rdFig the scroller's first child, not sticky), so a tap in Gear or Kit showed no change
    on screen. Fixed in the app: .rd-fig is sticky under the sheet's title bar (top: --set-top-h, which setTopFit sets from the bar's
    height on every resize of it), the sheet's own background behind it, above the groups (z-index 1, under the bar's 2), as the first
    thing in the sheet; still (no size change as it sticks); 80 x 120 below 700 px of height (a short screen keeps room for the choices).
    The sheet takes scroll-padding-top of the bar plus the rider (198 px; 138 short) while the rider sheet is shown, so a control the
    keyboard focuses or a tap scrolls to is never under it. My decisions: sticky on the computer layout too (no side column: one rule for
    every width), no hairline under it (item 76: nothing new in the sheet but the rider). q99 figView (sheet at 390 px, fit at 320 px with
    200% text and on the computer layout): every group open, each field's buttons brought into view the page's way, a real tap on a choice
    not pressed; the rider must be wholly in view (under the bar, above the sheet's bottom and the phone's tab bar), redrawn in the choice,
    the button not under it; then Tab and Shift+Tab through the sheet never leave focus under it (1 px for whole-pixel scrolls). As built:
    100% on all 13 fields at each size, 31 stops each way. Old build: the three figView checks FAIL. Mutants r4-figscroll (sticky off)
    `FAIL 3`, r4-focushide (no scroll-padding: Shift+Tab lands under the rider) `FAIL 2`.
  - With Covered the colour field also colours the beard and mustache (the bundle's riderBase draws them in r.hair). The app now names it:
    the label (rdL-hair, so the group's name follows) reads "Covering colour" with face none, "Covering and beard colour" / "Covering and
    mustache colour" with one; the Look summary "gold head covering and beard" (the face no longer a separate "· beard" there). My decision
    over the other way (a facial-hair colour of its own): riderNorm keeps only the bundle's fields, so that would be a v8 ask, and naming
    it is enough. q99 sheet (with none, mustache and beard) and rider.test.mjs; mutants r4-coverbeard `FAIL 2`, r4-coversum `FAIL 4`.
  - The Gear summary read "Coral helmet · pair · green lens" (and so did the fold button's spoken name). Now "glasses" for the pair
    ('shield' stays "shield", none "no glasses"). q99 sheet (RIDER99's summary and the fold button's name) and rider.test.mjs; mutant
    r4-pair `FAIL 2`.
  - The strip was judged in two jerseys only. q99 strip now judges every jersey colour (FW.RIDER_OPTIONS.kit, 11) for both riders on every
    ride's lists and on the direct lists. Two misses, both on a Black jersey (#1E1E24), as the check found:
    - the winter jacket (#1E2A4A, at most 12 a channel from the jersey [wrong: blue is 38 apart; review round 7]) over a Black jersey with sleeves Same as jersey: 240 px changed, 0
      in its colour (only its seams read; the freezing and Hard freezing full lists, the default rider; the check saw it on all 8 skins).
      With RIDER99's white sleeves it shows (2189 / 1954) [review round 7: RIDER99's Berry fade and dots make it show, never the sleeves];
    - the thermal jersey in Black with arm warmers and the vest: 0 px changed (its sleeves the arm warmers' black, its body under the
      vest; the cold, freezing, Hard freezing and Recovery cold starter lists, both riders).
    Neither is in FROM-APP-CHAT-6. The app chat has not decided them, so q99 holds both in V7_GAPS as a proposed point 4 (each as wide as
    measured: the jacket's own colour only, its pixels changed judged, with kit Black and sleeve ''; the thermal jersey whole with kit
    Black, arm warmers and the vest), printed as "proposed point 4 (not in FROM-APP-CHAT-6: the app chat to decide)". For the app chat:
    add to the v8 note (the winter jacket on a Black jersey wants its own colour or a lighter edge), and decide the thermal jersey (a v8
    ask, a cuff on its sleeves, or a by-design rule: a thermal jersey whose sleeves are the arm warmers' colour). The app does not work
    around the art. Mutants r4-kitnavy (the outer layers gone on a Navy jersey) `FAIL 30`, r4-winterwide (the jacket gone on a Black
    jersey with sleeves of their own) `FAIL 2`, r4-heavywide (the thermal jersey gone on a Navy jersey) `FAIL 8`.
  - riderNorm's tampered values were all values no field offers. q99 norm adds BAD_X: every field but lens (a real choice, kept) set to a
    value another field offers (skin '#F26B5B', hairStyle 'none', hair '#F28C28', face 'shield', helmet '#F28C28', glasses 'covered', frame
    '#E06AAE', kit '#3048B4', kit2 '#E06AAE', sleeve '#D94F92', pattern 'beard', shorts '#F26B5B'; the test checks that premise), on load,
    on restore and from the cloud; the sheet shows one choice pressed per field, its name and the default's summaries. rider.test.mjs's
    BAD gains those values (each skipped for the field that offers it). The app was right. Mutants r4-normcolour and r4-normunion `FAIL 5`
    each; the old rider.test.mjs passes on normcolour (10 of 10), the new one fails it (probe99/r4/npm*).
  - The AI-prompt check searched ids and hex values only. q99 private now gives the page a rider of unusual names (Pink jersey, splatter,
    royal blue shorts, mustache, orange lens ...) and asks every prompt kind with it and with settings.rider taken out: the same text,
    and none of the three summaries, their parts or the chosen names (case aside) unless the prompt without the rider has them too. And
    in the source (comments left out): outside rider* / rd* functions only RIDER_USERS (vN's load line, setSheetOpen, renderProfileRows,
    renderWear, restoreAll, sfDocMerge, syncSetSettings, syncRender, renderSyncStatus, sbAcctRender) read settings.rider or call into the
    rider's code. Mutant r4-ainames `FAIL 2`.
  - paintOf ran only on the 390 px path. Now also the strip on the computer layout (1440 x 900, dpr 2), the sheet's rider on the computer
    layout and at 320 / 390 px with 100-200% text, and the strip at each of those. Mutant r4-dkblank (both blank under html.dk) `FAIL 2`.
  - A rider arriving by sync with the sheet open: q99 strip opens the sheet first; after the pull every field's pressed choice and name,
    the summaries and the live rider (drawn and painted) are the new rider's, and the row names its jersey. Mutant r4-syncsheet `FAIL 2`.
  - The pressed mark's contrast: q99 sheet measures the pressed swatch's outer ring (its widest shadow, 1.5 px or more past the others)
    3:1 on the panel, the pressed word's fill 3:1 against an unpressed one (or the panel) and its words 4.5:1 on it. As built 19.44:1
    each. Mutant r4-ringfaint `FAIL 1`.
  - The names after a change: each label is now compared with the bundle's name of the pressed value for RIDER99 (sheet), after the taps
    (build), on load and restore of tampered riders (norm) and on restore (backup). Mutant r4-namestale `FAIL 8`.
  - The sheet's live rider kept by its key: marked and watched, the sheet closed and reopened, the pressed choice tapped and riderApply
    run: the same svg, nothing changed. Mutant r4-figkeep `FAIL 1`.
  - Three older mutants moved onto the new summary code (their strings changed with it, their intent kept): hairsum, r2-gearnone,
    r2-facenone.
  - Proof, one at a time on fred99/null.html (mknull of 0951826, cmp-checked), probe99/r4/runs.sh, logs in probe99/r4/runs/: q99 (main
    second) `OK: item 99: Your rider, and the rider on the Closet card (2454 checks)` (300 s; 950 before, most of the new ones the jersey
    colours); V7_GAPS prints points 1-3 as before and the proposed point 4's two entries; the v6 gaps v7 fixed print as judged and
    passing (the winter jacket's least now 240 / 0 on a Black jersey, under point 4's hold). The old build (8201650) under it `FAIL 9`
    (the summaries and labels, and figView at 390 px, 320 px at 200% text and the computer layout). All 96 mutants in q99/mut99.mjs each
    FAIL (probe99/w/mutants.log "review round 4, every mutant", 4351 s), the 16 new ones as above. q97 (main second, Q97_REPO wt-q99, no
    FW_HANDOFF) `OK (127 checks)`; q98 in its Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)` (main's check skipped with its note);
    motion `OK (26 checks)`; budgets `OK (45 checks)` on the 16 rider screens (host reference 1.33 ms, no host busy line; most FW nodes
    234, plan-avatar-rider; 0 running; slowest fwMount 24.4 ms at 6x); smoke `OK (14 checks)`; inventory `OK (7 checks)`; contrast `OK
    (58 checks)`; layout 320 and 390 px `OK` (LAYOUT_ONLY=rider); npm test 1822 tests, 1775 pass, 0 fail, 47 todo (rider.test.mjs 12).
- Review round 5 (10 problems, all real; each reproduced first: q99 as it was, kit2 6a3ecc6's copy in probe99/r5/orig, ends `OK` on each of
  the round's five test-gap mutants (probe99/mut-c5-*: painttol, sockbare and csstext 2256-2273 checks, dbgnames 7, shortfig 93; logs in
  probe99/r5/repro/); the acceptance check's probes (copied to probe99/r5/pdata-old and plook-old) on the old build (0951826): p1 proto
  `FAIL 4`, p3 null restore `FAIL 2`, p4 cloud null `FAIL 1`, the shaved taps change nothing on the rider, 844 x 390 leaves 52 px under it).
  Four app fixes, six test gaps; each has a q99 check now and a mutant in q99/mut99.mjs (r5-*), each ending FAIL under the new q99:
  - Shaved: the bundle draws shaved hair as nothing under the helmet, so the six colours changed nothing on the rider while the label and the
    Look summary named a hair colour. Fixed in the app (822b25c): with Shaved and no face the colour field hides (as lens and frame with no
    glasses; the stored colour is kept, riderNorm unchanged), the summary says "shaved head"; with a beard or mustache the field is "Beard
    colour" / "Mustache colour" (rdL-hair, so the group's name follows) and the summary "shaved head · grey beard". q99 sheet checks that and,
    in general, that a field is shown exactly when its choices draw different riders (RIDER99; Shaved with no face and with a beard; Covered;
    the shield; no glasses): only hair under Shaved with no face and lens and frame with no glasses hide, every other field's choices draw 3
    riders or more. rider.test.mjs too. Mutants r5-shavedhide `FAIL 2`, r5-shavedlabel `FAIL 1`, r5-shavedsum `FAIL 1`.
  - A phone held sideways (844 x 390: 82 px under the stuck rider at 100% text, 69 at 200%, against a field's 71-90). Fixed in the app: under
    500 px of height (and 480 px wide or more, the phone layout) the sheet's part is a grid, the rider (80 x 120, still sticky under the title)
    in a column of its own beside the groups, so the sheet's whole height is the choices' (220 px at 100%, 206 at 200%), and scroll-padding-top
    is the bar plus 8 px. My decision over a smaller rider (48 x 72): the rider keeps the size round 4 decided for short screens, and nothing
    covers the groups. The computer layout keeps the band (html.dk is not touched). Found by the new check and fixed with it: at 844 x 390 and
    200% text a tap that rewraps the Look summary above (two lines to one) slid the button tapped 38 px under the title bar. Chromium's scroll
    anchoring hides it only when layout is read before the change; WebKit has no scroll anchoring (probe99/r5/p/shift-wk.mjs: the old click
    line 99 -> 62 under a bar ending at 91, the new one 99 -> 99). The click handler now keeps the tapped button where it was (scrollTop by
    the difference). Mutants r5-landside `FAIL 2`, r5-tapjump (the old click line) `FAIL 1`.
  - figView (review round 5) also measures the rider's size against the decision (o.size: 120 x 180; 80 x 120 below 700 px of height) and
    room for the choices: the view beside the stuck rider (sideways) or under it must hold every field's label and first row. "Under the
    rider" is now the button's or focus's rect over the rider's band (above the groups, or beside them), and a tap allows 1 px at the view's
    edges as the keyboard check already did (the scroll lands on whole pixels: at 375 x 667 the row ends 0.55 px past the tab bar's top, which
    sits 0.19 px over the sheet). It runs at 390 x 844, 320 px with 200% text, 1280 x 800, and now 375 x 667, 667 x 375 and 844 x 390 at 100%
    and 200% text (with the sheet's fit and its painted rider). Mutant r5-shortfig (the 80 x 120 rule gone) `FAIL 4`.
  - A file with "__proto__": {"rider": ...} in its settings: restoreAll's Object.assign made it the settings' prototype, a ghost rider shown
    and never stored. Fixed in the app: restoreAll copies the file's own keys but "__proto__"; riderBuilt and riderNow read the rider as an own
    key only (riderOwn, as riderSetNorm already checked it). q99 backup (a rider and a tampered one, signed in, no rider here): the row "Not
    set", the header's initial, nothing stored or in the cloud, the prototype Object's, after the next settings write and a reload too. q99
    norm: a stored copy with "__proto__" builds no rider on load (the load's own Object.assign still lends the prototype there: the device's
    own storage, left as it was; riderOwn keeps the rider out). Mutants r5-protoassign `FAIL 2`, r5-protoread `FAIL 1`.
  - A null rider: in a backup it erased this device's rider and the erasure synced to every device; in the cloud (null, or the field deleted,
    under a newer stamp) it erased it on pull. Fixed in the app: restoreAll keeps this device's rider when the file's own rider is missing or
    null (riderOwn(d.settings)==null); sfDocMerge gives a cloud copy with no rider this device's built one (the app never removes a rider, so
    none under a newer stamp is a foreign value: no change, the cloud keeps its value until this device changes the rider, as round 1 decided
    for a tampered one; 42 still draws the default). q99 backup (two devices: after both sync the rider stands on A, on B and in the cloud, its
    stamp unchanged) and norm (null and deleted: the rider stands on A and B, stored, the row, the header; later pulls draw nothing again).
    Mutants r5-nullrestore `FAIL 1`, r5-nullcloud `FAIL 2`.
  - The two Black-jersey cases (round 4's "proposed point 4") are out of V7_GAPS, which now holds FROM-APP-CHAT-6 points 1-3 only. My decision
    (the check offered failing or a skip line): AWAIT, a list of its own, each entry as wide as measured on v7; what it holds is neither judged
    nor passed: a "skip: awaiting the app chat (not in FROM-APP-CHAT-6) ..." line each, and the run's last line reads "...; 2 cases awaiting
    the app chat, not judged (the skip lines) (N checks)", never a plain OK. From FW.version 8 nothing in AWAIT holds, so the item that takes v8
    must bring the app chat's decision (a FROM-APP-CHAT point, or a by-design rule). Failing them outright would leave q99 red until the app
    chat answers. For the app chat (still open): the winter jacket on a Black jersey with sleeves Same as jersey (240 px, 0 in #1E2A4A), and
    the thermal jersey in Black with arm warmers and the vest (0 px). Proof: q99 with AWAIT off (probe99/r5/await, Q99_ONLY=strip) `FAIL 11`
    (the check's 10 and the freezing no-leg-wear list's winter jacket).
  - The strip's painted check allowed 0.5% (300 device px), more than some listed items change. Now at most 24 device px for the strip (a
    fifth of SHOW.d48; as built 0-2 of 60000); the sheet and avatars keep 0.5%. Mutant r5-painttol (the wool socks hidden by CSS) `FAIL 9`.
  - The troubleshooting copy by name: with the rider set to RA through the app (riderApply: the row reads "Pink jersey") and taken out the
    same way, the two dbgDump copies must be the same but for when they were made (the "when" field and the first line's time), and the one
    with the rider holds none of its summaries, their parts or its chosen names (case aside) unless the other has them. Mutant r5-dbgnames
    `FAIL 1`.
  - Wool socks under a cover, narrowed to what v7 draws (probe99/r5/p/socks.mjs, the least over both riders and 8 skins): by design under
    overshoes always (0 px, bare shins too), under shoe covers or boots only with leg wear or knee warmers (0-96 px); over bare shins with shoe
    covers (300 / 268) or boots (156 / 136) they are judged. The cold and freezing rides add a closet with every catalog item but leg wear and
    knee warmers (the check's 40-44 F and 24-29 F lists), and the direct lists socks-wool + shoes and + boots; EDGES prints that edge (judged
    102 times, the least 156 / 136, the freezing list with boots) and requires it on a ride. Found, not held: knee warmers with wool socks and
    toe covers or bare shoes leave the socks 92-114 px; no list the strip gets has them (corrected in v8 check round 2: a closet without leg
    warmers gives them, on the wet ride and dry 50-60 F rides; judged now, FOUND). Mutant r5-sockbare `FAIL 8`.
  - Words painted by CSS: stripOf reads every pseudo-element's content in #rRider (none allowed) and its box (the drawing and its padding
    only); the row check adds every ::before / ::after with letters or digits in #prowB-rider. Mutant r5-csstext `FAIL 35`.
  - Moved onto the new code with the same intent: restore-drop, hairsum, r4-coverbeard (each FAIL).
  - Moved onto the new click handler: c1-noaffirm (FAIL 1).
  - Proof, one at a time on fred99/null.html (mknull of 822b25c), probe99/r5/runs.sh, logs in probe99/r5/runs/: q99 (main second) `OK: item
    99: Your rider, and the rider on the Closet card; 2 cases awaiting the app chat, not judged (the skip lines) (2945 checks)` (396 s);
    V7_GAPS prints points 1-3 as before, AWAIT its two skip lines, the v6 gaps v7 fixed as judged and passing, the socks' edge 156 / 136; the
    painted strip 0-2 device px apart. The old build (0951826, probe99/r5/old) under it `FAIL 10`: the shaved field and the general rule, the
    "__proto__" rider on load and on restore (two), the null rider in a backup and in the cloud (null, deleted), and 844 x 390 at 200% text
    (room 69 px for 90, a Tab stop under the rider). The check's probes on the new page (probe99/r5/pdata-new): p1 proto `OK (9)`, p3 null
    restore `OK (5)`, p4 cloud null `OK (2)`. All 110 mutants in q99/mut99.mjs each FAIL (probe99/w/mutants.log "review round 5, every
    mutant", 6644 s; c1-noaffirm, which no longer built there, moved and run after it: FAIL 1). q97 (main second, Q97_REPO wt-q99, no
    FW_HANDOFF) `OK (127 checks)`; q98 in its Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)`; motion `OK (26 checks)`; budgets `OK (55
    checks)` on the 16 rider screens (host reference 1.76 ms; two earlier runs ended `FAIL 2` and `FAIL 4`, every one the self-tests' "host
    busy, not judged" at load average 4-7, the item's rules ok each time; most FW nodes 234, plan-avatar-rider; 0 running; slowest fwMount
    26.1 ms at 6x); smoke `OK (14 checks)`; inventory `OK (7 checks)`; contrast `OK (58 checks)`; layout 320 and 390 px `OK`
    (LAYOUT_ONLY=rider); npm test 1824 tests, 1777 pass, 0 fail (rider.test.mjs 14).
- Review round 6 (8 problems, all real; each reproduced first: q99 as it was, kit2 a2e9f72's copy in probe99/r6/orig, ends `OK` on each of the
  round's five test-gap mutants (probe99/mut-c6-*: groups and labels 74 checks, signout 22, kw 18, centre 45; logs in probe99/r6/repro/); the
  acceptance check's probes on the old build (822b25c, probe99/r6/old): reflow at 320 x 256, 427 x 267 and 320 x 200 room -16, -5, -72 px
  and 14 of 14 Shift+Tab stops under the band; patterns 12 of 330 jersey x fade judgements under 24 px (probe99/r6/repro/pairs-old.log); p7
  diverge `FAIL 2`). Two app fixes, one design-chat ask held in q99, five test gaps; each has a q99 check now and a mutant (r6-*) ending FAIL:
  - Short, narrow windows (a computer browser zoomed in: 1280 x 1024 at 400% is 320 x 256, 1280 x 800 at 300% is 427 x 267): round 5's side
    column needs 480 px of width, so the stuck rider band (bar to 216 px) left no room at all and no choice could be seen, tapped or focused.
    Measured (probe99/r6/plook/room.mjs): a stuck band leaves a whole field from 360 px of height at 100% text and 380 at 200% (the field
    71 / 90 px), on the computer layout from 420 (440 with margin). Fixed in the app (e778443): under 400 px of height and narrower than
    480, and on the computer layout under 440, .rd-fig is position:static (it scrolls with the choices) and scroll-padding-top is the bar plus
    8 px; the 80 x 120 size stays. My decision over a smaller rider in a side column: at 320 x 256 the view is 122 px, so even a 120 px rider
    beside the groups would not show whole, and nothing is ever under a rider that scrolls away. 320 x 200 (400% of 1280 x 800) cannot hold a
    field at all: its bars leave 66 px of view for a 71 px field with nothing stuck (left out of figView, noted). q99 figView gains o.stuck
    (false: not sticky, the whole view holds a field, a tap lands with the button in view and clear of the title bar, the rider need not be in
    view, the keyboard as before) and runs at 320 x 256 (100% and 200% text), 427 x 267, 1280 x 400 (not stuck) and just past each edge,
    390 x 400 at 200% and 1280 x 440 (stuck). Found by it and decided: at 200% text a fold header with its summary is 130-167 px, taller than
    the free view on those windows (122-125 px), so it can never be wholly clear; the keyboard check now asks a control taller than the free
    view to fill it (as much of it shows as the view holds; every other control still wholly clear). Mutants r6-shortnarrow (both rules gone)
    `FAIL 1` (the folds cannot be clicked at 320 x 256), r6-shortdk (the computer layout's rule alone) `FAIL 1` (1280 x 400: 56 px for a 71 px field).
  - A cloud copy with no rider (deleted or null under a newer stamp; the live build makes it: main's restoreAll replaces settings wholesale and
    item 96 writes deleteField() for 'rider'): round 5's sfDocMerge put this device's rider into the cloud copy before merging, so the merge
    saw no change, nothing went up, the device took the deletion's stamp, and A, B and a new device kept different riders for good (p7). Fixed
    in the app (e778443): the merge runs on the cloud copy as it is; when its none wins the stamps and this device has a rider built, the
    rider goes back up (r.up), stamped 1 ms past the deletion. My decision over the suggested "keep this device's own stamp": main's devices
    (v122, the only builds that delete a rider) send the deletion again on every pull against an older stamp; the checker's p7 with that
    variant (probe99/r6/pown) ends `FAIL 2` (the cloud null again, its stamp newer than the first deletion, C with no rider), and with the fix
    `OK (6 ok)`. The cost: the deletion erased which edit was newer, so the first device to pull after it puts its rider back and every other
    takes it (in p7 that is B, back online first: all end on B's Coral). q99 sync: A holds an edit B missed, the cloud's rider deleted or null
    under a newer stamp, a new device C signs in; A pulling first (deleted, null): A's Orange on A, B, C and in the cloud, stamped past the
    deletion, each row and header circle; B pulling first: B's rider everywhere. The old build `FAIL 3` there. Mutants r6-refill (round 5's
    merge) `FAIL 3`, r6-ownstamp (this device's own stamp) `FAIL 3`; r5-nullcloud moved onto the new merge (same intent) `FAIL 2`.
  - Patterns that draw nothing on some jerseys: the bundle draws the chest band in #F26B5B (the Coral jersey's own colour), the side stripe
    in #F0708A and splatter in #2F5FB5, none outlined. Measured on v7 at the sheet's size, the same for the default rider and RIDER99
    (probe99/r6/plook/patr.mjs): 12 of the 330 pattern x jersey x fade judgements change under 24 device px by more than 48 (the band on Coral
    with fade Same as jersey or Berry and on Lime or Orange with a Berry fade, 0; the side stripe on Coral or Pink with Same or Berry and on
    Lime, Pale yellow or Orange with Berry, 0-12; splatter on Bluebird blue with a Navy fade, 0); every other one 39 or more (side), 90 or
    more (splatter), 107 (dots), 502 (chevron), 1142 (band). Not in FROM-APP-CHAT-6, so for the app chat's next note (a band and stripe that
    differ from the jersey and its fade by more than 48 in a channel on every jersey and fade; splatter on the blues). No work-around in the
    app. q99 sheet judges every pattern against Plain on every jersey and fade for both riders (PAT_SHOW 24 device px more than 48 apart, the
    v8 ask's measure) and holds the misses in PAT_AWAIT, as AWAIT does (skip lines, counted on the last line, nothing held from v8 on), each
    exactly as measured (a held one that reads fails). The run's last line now counts 5 cases awaiting the app chat (round 5's two and these
    three). And choice by choice: in each field shown, every two choices draw different riders as painted (PAIR: 120 device px more than 8
    apart, an item's area, or 24 more than 48, a thin part; the nearest skins, 13-19 a channel apart, change 1949 or more; the pairs that draw
    nothing apart 88 at most), for the six riders round 5's field check uses; allowed by name: "Same as jersey" against the jersey's own colour
    (the fade or sleeves of a Navy, Black or White jersey); a pattern PAT_AWAIT holds is skipped there. As built the closest judged pair is
    Plain and Dots under Covered (255 / 197). With PAT_AWAIT off (probe99/r6/await, Q99_ONLY=sheet) `FAIL 2` (the 24 misses, and Plain and
    the side stripe on RIDER99's Coral jersey with a Berry fade).
  - The folds' fields were never read: q99 sheet checks each fold holds its decided fields in order (Look skin, hair style, hair colour, face;
    Gear helmet, glasses, lens, frame; Kit jersey, pattern, shorts, then the fade and sleeves under More colours); the summaries are checked
    against sumsOf, which builds each from its own group's fields. Mutant r6-groups `FAIL 1`.
  - The labels were never compared with their field: each field's label must be its decided one (LABELS: Skin, Hair, Hair colour, Face,
    Helmet, Glasses, Lens, Frame, Jersey, Pattern, Shorts, Jersey fade, Sleeves; the Covered and Shaved forms as before), and the
    accessibility tree is now looked up by those names. Mutant r6-labels `FAIL 3`.
  - Signing out was never done in a session: q99 avatar, at 390 px and on the computer layout, built and not: Settings › Account › Sign out
    leaves the header's outline and #sbAv the empty circle (no av-on, no drawing, no initial; read at 390 px too, where #sbAv is hidden), and
    the account card's Sign in brings back the rider (#sbAv drawn once; the header's circle, hidden while signed out, keeps its drawing by its
    key: 0 redraws) or the initial "T". Mutant r6-signout `FAIL 5`.
  - The row's search words: q99 row searches each decided word (avatar, look, skin, hair, helmet, glasses, jersey, kit, shorts) on a page with
    no rider built. Mutant r6-kw `FAIL 1`.
  - The strip centred: stripOf measures the drawing's middle against its box's; within 1 px on every ride, the Clothing-only results, the
    computer layout and fit's 320 / 390 px (as built 0). Mutant r6-centre `FAIL 4`.
  - Proof, one at a time on fred99/null.html (mknull of e778443), probe99/r6/runs.sh, logs in probe99/r6/runs/: q99 (main second) `OK: item
    99: Your rider, and the rider on the Closet card; 5 cases awaiting the app chat, not judged (the skip lines) (2989 checks)` (523 s); V7_GAPS
    prints points 1-3 as before, AWAIT and PAT_AWAIT their five skip lines. The old build (822b25c) under it `FAIL 4`: the three cloud cases
    and the fit section at 320 x 256 (the folds cannot be clicked). The ten new mutants and the moved one each FAIL (probe99/w/mutants.log "review
    round 6"). q97 (main second, Q97_REPO wt-q99, no FW_HANDOFF) `OK (127 checks)`;
    q98 in its Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)`; motion `OK (26 checks)`; budgets `OK (55 checks)` on the 16 rider screens (host
    reference 1.42 ms, no host busy line); smoke `OK (14 checks)`; inventory `OK (7 checks)`; contrast `OK (58 checks)`; layout 320 and 390
    px `OK` (LAYOUT_ONLY=rider); npm test 1824 tests, 1777 pass, 0 fail. The figView mutants run again under the final q99 (the tall-control
    rule): r4-figscroll `FAIL 19`, r4-focushide `FAIL 1` (as in round 5), r5-landside `FAIL 1`, r5-tapjump `FAIL 4`, r5-shortfig `FAIL 14`. The
    whole mutant set (120 in q99/mut99.mjs) was not run again this round; every check this round adds is new, and the one rule eased (a
    control taller than the free view fills it) is covered by the figView mutants above.
- Review round 7 (5 problems, all real; each reproduced first: q99 as it was, kit2 1904afa's copy in probe99/r7/orig, ends `OK` on each of the
  acceptance check's mutants in the sections that guard them (probe99/r7/repro.sh, logs in probe99/r7/repro/): mut-c7-othcount (row) `OK (18
  checks)`, mut-c7-wordkeys (sheet) `OK (77 checks)`, mut-c7-avmove (avatar, sync, still, backup, sheet) `OK (131 checks)`, mut-c7-darkkit2
  (strip) `OK (2713 checks)`). No app change: the app was right in each; the gaps were q99's, and v7's dark jackets are the design chat's.
  - The dark jackets (problems 1 and 2, one cause). q99's strip judged each list for two riders in every jersey and every skin, but never
    varied the fade, the sleeves, the shorts or the pattern, and the two riders' fades (Deep blue, Berry) and patterns (plain, dots) hid the
    misses. Measured on v7 over the full product jersey x fade x sleeves x shorts x pattern, both riders, every list with an outer layer
    (probe99/r7/p/outer.mjs, outer2.mjs, fields.mjs; outer2.json, analyze2.log: 55,440 judgements, every other field aside):
    - the winter jacket (#1E2A4A): 240-276 device px changed, 0-36 in its own colour (only its seams read), on a Black jersey with a fade Same
      as jersey, Deep blue, Navy or Black, and on a Navy one with a fade Same as jersey, Navy, Olive or Black, each with Black or Navy shorts
      and no pattern or the side stripe, any sleeves (the freezing and Hard freezing full lists); 32 cases x 6 sleeves, both riders;
    - the thermal jacket (#2F3B6E): 240-290 / 0-29 on a Navy jersey with Navy shorts, a fade Same as jersey, Deep blue, Navy or Black, no
      pattern or the side stripe, any sleeves (the cold, Recovery cold and Hard freezing full lists); 8 cases x 6 sleeves;
    - the thermal jersey in Black with arm warmers and the vest: 0 px with every fade, sleeves, shorts and pattern (AWAIT's entry, exact).
    A pattern (dots, chevron, splatter, the band), Royal blue or Pink shorts, or the other fades show the jackets in their own colour (616 /
    389 and more); the windbreaker, the vest and the rain jacket show on every rider. So the cause is the jersey with its fade, the shorts
    and the pattern, never the sleeves: round 4's "with RIDER99's white sleeves it shows (2189 / 1954)" was RIDER99's Berry fade and dots,
    and its "#1E2A4A at most 12 a channel from #1E1E24" is wrong (blue is 38 apart; from Navy at most 31). Corrected there (marked).
    The acceptance check's figures agree (Navy 240 / 0 with fades Same, Navy, Olive, Black; Black with Same, Deep blue, Navy, Black; its
    sweep held the shorts and pattern at the default rider's, Black and plain).
    Not in FROM-APP-CHAT-6, so for the app chat's next note (v8: the winter and thermal jackets want a colour of their own or a lighter edge
    that reads over Black and Navy jerseys, their fades and dark shorts); no work-around in the app. q99:
    - AWAIT's winter-jacket entry (held by sleeves Same as jersey) is replaced by the two measured entries (DARK_WINTER, the thermal jacket);
      each holds only the own colour, the pixels changed still judged. AWAIT now has 3 entries; with PAT_AWAIT's 3 the last line counts 6.
    - judge: what an entry holds that shows (the whole item for hold 'all', its own colour for 'own') fails, the entry being wider than v7,
      for V7_GAPS and AWAIT alike (before, a held case that showed passed unseen: the old entry held RIDER99's Black jersey, which shows).
    - The wide sweep: each list a ride gives that carries an outer layer (vest, windbreaker, thermal / winter / rain jacket, thermal jersey;
      9 lists) and each direct list that does (5), both riders, in each of the 11 jerseys with each other value of the fade, the sleeves, the
      shorts and the pattern (198 riders a list and rider): every item judged as on the rides, one check per list and rider. pxMany draws many
      riders per call (pxOf is pxMany of one); the images go through blob URLs revoked once drawn and each list gets a page of its own (the
      first try, with data: URLs on one page, closed the page after 17 lists).
    - The strip as the app draws it for three dark riders (a Navy jersey with a Navy fade and a Black one with a Black fade and white sleeves,
      freezing full; a Navy jersey with Navy shorts, cold full): exactly the list's items, the jackets too, as painted.
    Mutants: r7-darkkit2 (the checker's: the app wraps FW.riderOutfit and drops the jackets for those riders, the bundle blocks byte for
    byte) `FAIL 12` (the sweep's checks on the jackets' lists); r7-stripdark (riderStrip leaves the winter jacket off a Navy jersey with a Navy
    fade) `FAIL 1`. And q99 with round 6's AWAIT entry put back (probe99/r7/oldawait, Q99_ONLY=strip) `FAIL 9`: the Navy riders not held, and
    RIDER99's Black jersey with sleeves Same as jersey held although it shows (too narrow and too wide at once).
  - The arrow keys (problem 3): only the jersey's were pressed. q99 sheet now presses, in every other field shown (all 12 with RIDER99 and a
    pair of glasses, More colours open: the word groups hair style, face, glasses and pattern, and every colour field), from its first
    choice ArrowLeft (wraps to the last), ArrowRight (back to the first), ArrowDown, ArrowUp, ArrowRight, each focused, pressed, stored and named (the label's name as the
    bundle's for the rider stored), then the rider's own choice again. Mutant r7-wordkeys (the keydown handler finds '.rd-c' only) `FAIL 1`.
  - Stillness after a change (problem 4): the avatars' stillness was read on first drawings only. New watchStill / stillRead: an in-page
    watch every 100 ms from before the change (its first tick at once: a tap redraws within 100 ms) until 4 s after, each spot drawn anew (a
    new svg) with no .fwm-go, nothing running, its fwMount record still, and html.fw-anim on every tick (motion on: Reduce Motion off, the
    switch on). q99 avatar: on the computer layout a tap in the sheet (Orange jersey: #rdFig and #sbAv beside it) and a restore bringing
    another rider (#sbAv); at 390 px a restore (the header circle). q99 sync: A's header circle while B's rider reaches it. Mutant r7-avmove
    (the checker's avmove: a new look mounted without o.still) `FAIL 4` (all four).
  - The other side's count (problem 5): q99 row, at 390 px and on the computer layout, on Running searches "closet" (Your rider and Closet
    under Cycling): the line reads "No Running settings match “closet”. 2 under Cycling ›" with a 44 px button "2 under Cycling ›", which
    turns Settings to Cycling with both rows found (rider, closet) and the first focused. Mutant r7-othcount `FAIL 2`.
  - Proof, one at a time on fred99/null.html (mknull of e778443, the same page as the checker's), probe99/r7/runs.sh, logs in probe99/r7/runs/:
    q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card; 6 cases awaiting the app chat, not judged (the skip lines)
    (3032 checks)` (683 s; the strip section alone 223 s); V7_GAPS prints points 1-3 as before (tights-heavy under overshoes 0 px; the shoe
    covers 202 / 0 at the least; full-finger gloves on deep brown 0; fingerless 304 / 8), AWAIT and PAT_AWAIT their six skip lines. The five
    r7-* mutants each FAIL (probe99/w/mutants.log "review round 7"). q97 (main second, Q97_REPO wt-q99, no FW_HANDOFF) `OK (127 checks)`; q98
    in its Q98_ONLY parts `OK (253)`, `OK (49)`, `OK (21)`; motion `OK (26 checks)`; smoke `OK (14 checks)`; inventory `OK (7 checks)`; contrast
    `OK (58 checks)`; layout 320 and 390 px `OK` (LAYOUT_ONLY=rider); npm test 1824 tests, 1777 pass, 0 fail. Budgets (kit2 a602834's, run only)
    on the 16 rider screens: the first run `FAIL 5` at load average 6 (four self-tests "host busy, not judged", reference 2.9-6.6 ms, and
    plan-avatar-rider's header insert 64.1 ms at 6x, 7.5 at 1x); again `FAIL 4`, the four host-busy self-tests alone (reference 2.0-7.8 ms
    against 1.8): every item rule ok, most FW nodes 234 (plan-avatar-rider), 0 running, slowest fwMount 30.9 ms at 6x. The gate, not the item:
    the app is unchanged since round 6 (`OK (55 checks)` on a quiet host).
- Bundle v8 (stopped: one former hold still fails; the app chat to decide). The design chat's v8 (FW.version '8', built 2026-11-17 14:45
  EST; checked on its own in probe99/verify-bundle6.json, FROM-APP-CHAT-6 points 1-5 and 6B points 6-8) is inlined on q99-rider with
  `node scripts/fw-inline.mjs ~/Dropbox/00_T/handoff` (6a8bb4e, pushed; the handoff files byte-identical to probe99/v8-1445-copy first):
  only the two bundle blocks change, run again it changes nothing, sw.js CACHE and APP_BUILD stay v123; no console errors in Chromium,
  WebKit only main's five file:// lines. q99 (kit) now: BUILDS v8 only (css e24007a5..., js 45548763...), the cache check asks v8 (14:45)
  or later; V7_GAPS, AWAIT, PAT_AWAIT, FWV, the held-but-shows rule and the skip lines are gone; the cases they held are judged in full and
  printed beside v7's (FIXED_BY_V8 in the strip, PAT_WAS in the sheet, each must be judged on a ride's list); OWN takes v8's colours (covers
  #4F6478, thermal jacket #5B4E9E, winter jacket #2F6B4F); the gloves keep their fill (the decision: #C9D1DA is every glove's cuff and the
  overshoes' hem, no one item's own). My decision for the thermal jersey: its own is the jersey's colour (its sleeves: o.armSleeve = o.top)
  or #FFFFFF (the cuff: o.cuff is set by jersey-heavy alone, when it sets the sleeves; the rain jacket clears it), a pixel within 10 of
  either; pxMany takes a list of own colours. mut99: c1-nojacket on v8's jacket strings, four new (v8-winterblack, v8-winterv7,
  v8-heavyblack, v8-bandcoral); all 128 build on the v8 page (DRY), none run yet.
  - On v8 (fred99/null.html = mknull of 6a8bb4e), one at a time: q99 sheet,strip `FAIL 50` (probe99/v8take/runs/q99-sheet-strip-1.log);
    the other sections (main second) `OK (209 checks)`. Each former hold, v7 -> v8 least (changed / own): tights-heavy under overshoes
    0 -> 192 / 144 (850 judgements); shoe covers 202 / 0 in #1E1E24 -> 425 / 340 in #4F6478 (1384); winter jacket on dark jerseys 240-276 /
    0-36 -> 1909 / 1561 (45); thermal jacket on Navy 240-290 / 0-29 -> 3980 / 3525 (3); thermal jersey in Black with arm warmers and the
    vest 0 -> 348 / 192 (44); band 0 -> 430, side stripe 0-12 -> 184, splatter 0 -> 474 device px from Plain at the sheet's size. All pass
    as judged then (corrected in v8 check round 1: point 1 was judged on tights-heavy with wool socks only; leg wear under overshoes without
    wool socks fails on brown to deep skin, and AWAIT's widths were judged on a few riders each).
  - Still failing (the 50): V7_GAPS point 3 on deep brown skin, by the own-colour rule only. Full gloves 204 changed, 0 in #2A2A30 (the
    wet starter and full lists); fingerless 320 changed, 8 in #2A2A30 (the hot and mild full lists); default rider in deep skin and RIDER99,
    every jersey. #2A2A30 is at most 48 a channel from #5A3622, so no fill pixel can count; the v8 cuff carries them (120 and 152 px in
    #C9D1DA, probe99/v8take/gloves.mjs). Not held, no work-around: the app chat decides (the cuff as the gloves' own, a by-design rule, or
    a v9 fill). Not run until then: the mutants, q97, q98, motion, budgets, smoke, inventory, contrast, layout, npm test.
- v8 check round 1 (5 problems: 2 in the art, 3 test gaps; none app-side, so no app change, q99-rider stays at 6a8bb4e). Each reproduced first
  on fred99/null.html (mknull of 6a8bb4e; the handoff files still byte-identical to probe99/v8-1445-copy), probe99/v8fix1/m.mjs, cuff2.mjs,
  reach.mjs, logs in probe99/v8fix1/runs/; the old q99 (f7d609a) passes each checker mutant with exactly the baseline's 50 failures
  (probe99/v8check1-tests/runs/strip-summary.log; sockover FAIL 82, caught only through tights-heavy).
  - Full-finger and fingerless gloves on deep brown (problem 1, the open decision): real, in the art. #2A2A30 on #5A3622: full gloves 204 px
    changed, 0 in the fill, 120 in the #C9D1DA cuff; fingerless 320 / 8 / 152; on dark brown 516 / 312 and 376 / 64 (both riders, runs/m1.log).
    Not held, not worked around, SHOW and OWN unchanged: still the 50 failures, for the app chat (the cuff as own, a by-design rule, or a v9 fill).
  - The thermal jersey's white cuff over the vest (problem 2): real, in the art (round caps on a 10-wide stroke across a 21-wide sleeve): on
    the cold starter list the cuff changes 348-483 px, 41 of them on the vest (x 70-129, y 198-204), every jersey; 0 with no vest
    (runs/cuff2.log). For the design chat's next note (end the cuff at the sleeve); nothing in the app.
  - Point 1's width (problem 3): real, a test gap. FIXED_BY_V8's leg-wear entry was judged on tights-heavy with wool socks only (v8unmet took
    any one item). On v8, legs, tights-light and tights-heavy under overshoes without wool socks: 110-118 changed / 42-50 own on brown, dark
    and deep skin (under SHOW.d48 120), 192 / 144 with wool socks (runs/m1.log; the app reaches them: starter closet plus overshoes, full
    closet less wool socks, runs/reach.log). q99: an entry may list parts (point 1: with and without wool socks), each judged on a ride's
    list with every item of the entry (v8unmet: every item, every part); six more closets on the Hard freezing and Recovery cold rides
    (closetsOf: starter plus overshoes; full less socks-wool, less tights-heavy, less both, less tights-heavy and tights-light, less those
    and socks-wool; setCloset takes '+id' / '~id'), not in the wide sweep (they change only the legs); direct lists each leg wear under
    overshoes with and without wool socks, every direct list now in every jersey and every skin. The comment that said "the others on direct
    lists only" (no direct list had overshoes) and this item's "all pass" above are corrected. This turns q99 red on that case: 156 more
    failures (legs 72, tights-light 44, tights-heavy 40; the least 110 / 42 on deep skin). A former hold failing on v8: not held, for the
    app chat with the gloves (a by-design rule, a v9 drawing, or accept).
  - AWAIT's widths (problem 4): real, a test gap (the wide sweep varies one field from two riders: the thermal jacket was judged on 3
    riders, the winter jacket on 45, the thermal jersey on 44). An entry held by a rider's fields lists its width (prod of its fields: the
    winter jacket 192 riders, DARK_WINTER x Black and Navy shorts x plain and side x 6 sleeves; the thermal jacket 48; the thermal jersey in
    Black 864, every fade, sleeves, shorts and pattern), set on the default rider and RIDER99, judged on every list a ride gave where the
    entry holds (RIDELISTS; only the entry's items measured: pxMany's 'only'), one check per list and rider, and a check that every rider
    of the width is judged on a ride's list. v8 passes: winter least 1909 / 1561 (9 lists), thermal 3965 / 3525 (9 lists), the thermal
    jersey 348 / 192 (2 lists).
  - The wool-sock rule (problem 5): real, a test gap. Measured on v8 over every cover and shin, both riders, all 8 skins (runs/m1.log): with
    knee warmers under any cover 0-28 / 0, with leg wear under overshoes 28 / 0 or boots 16 / 0; but over leg wear above shoe covers 128 /
    64 (v7 96 / 32) and over bare shins under overshoes 196 / 164 (v7 0). Decision: the rule keeps round 5's principle (by design only
    where it holds as measured), so on v8 it narrows to knee warmers under any cover and leg wear under overshoes or boots (judging more,
    never less). Two EDGES added (the socks over bare shins under overshoes: the noleg closet now on Hard freezing and Recovery cold too;
    over leg wear above shoe covers: the cold full list), and direct lists for both; on v8 they show, the least 196 / 164 and 128 / 64.
  - Mutants (q99/mut99.mjs; Q99_BASELINE: the page is red, so a mutant is caught by a FAIL line the page's own strip log lacks), the
    checkers' seven as v8c1-<name> (cmp-identical to their mut8-<name> pages) and the v8 ones, against runs/strip-v8-1.log
    (probe99/w/mutants.log "v8 check round 1"): v8c1-legover FAIL 390 (340 new), v8c1-thermalnavy 224 (18 new: the width checks), v8c1-
    winternavy 224 (18), v8c1-heavynavy 210 (4), v8c1-sockcover 273 (67), v8c1-sockover 450 (244), v8c1-sockskin 304 (98); v8-winterblack
    237 (31), v8-winterv7 246 (40), v8-heavyblack 224 (18), v8-bandcoral (sheet) FAIL 2, c1-nojacket 962 (757). The rest of the 135 not run
    again this round (no app change; the checks this round adds are each shown by these).
  - Proof, one at a time on fred99/null.html (probe99/v8fix1/runs.sh, logs in probe99/v8fix1/runs/): q99 strip `FAIL 206` (302 s): the
    gloves' 50 and the leg wear's 156, nothing else; q99 (main second) `FAIL 206` (775 s, 6348 ok), the same 206 lines. q97 (main second)
    `OK (127 checks)`; q98 in its parts `OK (253)`, `OK (49)`, `OK (21)`; motion `OK (26 checks)`; budgets `OK (62 checks)` on the 16 rider
    screens (host reference 1.69 ms, no host busy line); smoke `OK (14 checks)`; inventory `OK (7 checks)`; contrast `OK (58 checks)`;
    layout 320 and 390 px `OK` (LAYOUT_ONLY=rider); npm test 1824 tests, 1777 pass, 0 fail.
- v8 check round 2 (3 problems, all real and all in the art; two were test gaps too; none app-side, so no app change: q99-rider stays at
  6a8bb4e). Each reproduced first on fred99/null.html (mknull of 6a8bb4e; the handoff files still byte-identical to probe99/v8-1445-copy,
  their trimmed sha1s BUILDS'), probe99/v8fix2/repro.mjs (runs/repro.log: each closet's list from the app's strip, equal to outfit()'s, and
  each item measured with q99's rules on the default rider in 8 skins and RIDER99, Chromium and WebKit at 2x and 3x). The old q99 (8ebe0b1)
  passed the checkers' two mutants with exactly the page's own 206 failures (probe99/v8check2-tests/runs/summary.txt). Round 1's "the strip
  fails on exactly two cases" was wrong: this round adds three more cases, and Safari's and an iPhone's readings.
  - Boots with no wool socks (problem 2): real, a test gap; in the art. On the freezing ride (25-26 F at the ride's hour) the full closet less
    wool socks gives "jersey-heavy base-thermal jacket-winter arms tights-heavy gloves-lobster balaclava gaiter boots" (less tights-heavy too:
    tights-light; less tights-light as well: legs; the starter closet plus boots: "jersey-heavy vest arms legs gloves-thermal head boots").
    On v8 (Chromium 2x): over leg wear the boots change 192-193 px but only 18-19 in #3A2F2A, every rider (over bare shins 506 / 192); the
    leg wear above them is under SHOW on olive to deep skin for tights-heavy (90 / 44 to 74 / 28) and tan to deep for legs and tights-light
    (116 / 38 to 70 / 26); the same on v7. q99 never judged them: the freezing ride had no closet without wool socks and no direct list had
    boots without them. Bundle v7's "found, not held ... no ride lists them" is corrected in place.
  - Wool socks under knee warmers with toe covers or bare shoes (problem 3): real, a test gap; in the art. The wet ride with the full closet
    less leg warmers gives "jersey-med base-ss vest jacket-rain arms knees gloves cap socks-wool toes" (less toe covers too: no toes); a dry
    ride at 50-51 F (forecast 50-54 F) and a Recovery one at 56-57 F give the same with a thermal jersey. On v8 the socks read 92 / 50 with
    toe covers and 114 / 52 with bare shoes on every rider (WebKit 2x 90 / 48 and 114 / 48), under 120. q99 never judged them (the wet ride
    ran the starter and full closets only; no direct list had knee warmers). Review round 5's "no list the strip gets has them" is corrected
    in place.
  - q99 for both: FOUND, a list beside FIXED_BY_V8 and EDGES (boots with no wool socks; leg warmers or tights above them; wool socks under
    knee warmers with no foot cover, in two parts, toe covers and bare shoes): judged as any item (nothing held), every item and part must be
    judged on a ride's list (one check), each printed with its least. The freezing ride adds LEGBOOT (full~socks-wool,
    full~tights-heavy~socks-wool, full~tights-heavy~tights-light~socks-wool, starter+boots); the wet ride and a new cool ride (forecast 50-54
    F, Steady, run with these two closets only) add KNEESOCK (full~legs, full~legs~toes). Direct lists in every jersey and skin, both riders:
    boots alone, each leg wear over boots, knees + socks-wool + toes, knees + socks-wool. FIXED_BY_V8's and FOUND's records share one
    function (track).
  - Safari and an iPhone (problem 1): real, in the art; a gap in how q99 measured (Chromium at 2x only). Reproduced (repro.log): legs under
    overshoes in WebKit 2x tan 116 / 52, olive 116 / 52, brown 115 / 52, dark 110 / 45, deep 103 / 39 (Chromium 2x: tan 156 / 54, olive 120
    / 50, brown 118 / 50, dark 116 / 46, deep 110 / 42); heavy tights there 116 / 51 on dark in WebKit (Chromium 120 / 50); the socks over
    light tights above shoe covers 264 / 148 in WebKit at 3x and 260 / 148 in Chromium at 3x, against 270 (Chromium 2x 128 / 64). My decision:
    SHOW is an area, 30 CSS px changed and 10 in the item's own colour, so at 3x it is 270 / 90 device px. Every item stays judged at Chromium
    2x (the decided measure), and every item that showed there within half again of SHOW (under 180 changed or 60 own; every judgement, the
    sweeps too) is measured again as Chromium at 3x (Android phones), WebKit at 2x (Safari on a Mac or iPad) and WebKit at 3x (an iPhone)
    draw it, on a canvas as pxMany does (pxMany takes the scale; the checkers' canvas runs matched their painted screenshots), one check per
    screen, list and item; and a check that the band is wide enough (no item reads under two thirds, by area, of its Chromium 2x number on
    another screen; the widest gap is 74%: legs over overshoes on tan skin, 156 -> 116 in WebKit at 2x). Half again, not the checkers' "about
    10%": a quarter (my first try) missed that tan rider. Nothing held; 1x stays out (the decided 2x: a thin part's own colour is lost to
    anti-aliasing at 1x; the checkers' 1x run fails only the known cases). The socks over leg wear above shoe covers are round 1's open
    decision 3 (the narrowed wool-sock rule): at 3x they read under SHOW on both engines.
  - q99 strip on v8 now (runs/strip-new2.log, 393 s): `FAIL 801`, every failure in the art: the gloves on deep brown 98 (72 full gloves, 24
    fingerless, 2 wide-sweep checks); leg wear under overshoes without wool socks 156 (as round 1); boots over leg wear with no wool socks
    224 (own colour 18-19); leg wear above them 121 (legs 52, tights-light 36, tights-heavy 33); wool socks under knee warmers 188 (92 / 50,
    114 / 52); other screens 14 (WebKit 2x: leg wear under overshoes on tan to deep, heavy tights from dark, 10 checks; at 3x the socks over
    leg wear above shoe covers, 260 in Chromium and 264 in WebKit, 4). Each check of this round's (FOUND on a ride's list, the band, the
    other screens found) passes; every former hold's numbers as round 1.
  - For the design chat's next note (art, not app): boots over dark leg wear need a lighter boot or a light cuff (#3A2F2A on #14141A is 38 a
    channel at most); the leg wear above boots and overshoes needs more height above the cuff (y 262), more on dark skin; the wool sock under
    knee warmers needs more height or a colour of its own past the knee warmer; the sock band above the shoe-cover cuff (y 266) taller than
    about 4 units clears 3x; the thermal jersey's white cuff over the vest (round 1).
  - Mutants (q99/mut99.mjs, against runs/strip-new2.log as Q99_BASELINE; probe99/w/mutants.log "v8 check round 2"): the checkers' two as
    v8c2-bootsnosock (cmp-identical to mut8-bootsnosock) `FAIL 940` (484 new) and v8c2-kneesock (mut8-kneesock) `FAIL 801` (188 new: the
    socks' lines read 0 px where the page reads 92 and 114); v8c2-wksock (on Safari only, wool socks over leg wear above shoe covers drawn as
    nothing) `FAIL 804` (5 new, all from the other screens' pass), and the old q99 (8ebe0b1) passes it with the page's own 206 lines
    (runs/strip-old-wksock.log, 0 new); v8c1-legover `FAIL 975` (340 new) and v8c1-sockover `FAIL 1051` (250 new) still caught. The other 133
    not run again (no app change; the checks they guard are unchanged).
  - Proof, one at a time on fred99/null.html (probe99/v8fix2/runs.sh and chain.sh, logs in probe99/v8fix2/runs/): q99 strip `FAIL 801`
    (393 s); q99 (main second) `FAIL 801` (865 s, 7738 ok), the same 801 lines; q97 (main second) `OK (127 checks)`; q98 in its parts
    `OK (253)`, `OK (49)`, `OK (21)`; motion `OK (26 checks)`; budgets `OK (62 checks)` on the 16 rider screens (host reference 1.32 ms, no
    host busy line); smoke `OK (14 checks)`; inventory `OK (7 checks)`; contrast `OK (58 checks)`; layout 320 and 390 px `OK`
    (LAYOUT_ONLY=rider); npm test 1824 tests, 1777 pass, 0 fail.
- Bundle v8 accepted (Mark's decision; q99 green on v8; no app change: q99-rider stays at 6a8bb4e, v123). After reading the v8 check rounds,
  Mark decided item 99 ships on fred world v8. The app chat's note to the design chat after v8 (handoff/FROM-APP-CHAT-7.md) asks for polish:
  1 boots over leg wear, 2 leg wear above boots and overshoes on darker skin, 3 wool socks under knee warmers, 4 wool socks above shoe covers
  at 3x, 5 the thermal jersey's cuff overhang, 6 build checks; and "for the record" accepts dark gloves on deep brown reading by their cuff.
  That is a v9 a later item takes; item 99 does not wait for it.
  - q99 (kit): one named list, ACCEPTED_V8, each entry tied to its FROM-APP-CHAT-7 point: its lists (when) and its width (screen -> item ->
    skins), exactly as measured on v8. The widths were measured with q99 itself: Q99_ACCEPT_DUMP=<file> runs the strip with every entry as
    wide as its lists and writes every reading of its items on every screen q99 measures it on (probe99/accept/dump1.jsonl, 8161 readings,
    analysed by probe99/accept/an.py; runs/dump1.log `OK (8323 checks)`, 419 s, so nothing outside the six cases reads under SHOW anywhere).
    Every cell (screen, item, skin) read all under SHOW or all at SHOW, over every list, jersey, fade, sleeves, shorts, pattern and both
    riders, so the widths are per screen, item and skin and none is wider than measured. Inside a width a reading under SHOW passes only at
    or over the entry's floor on that screen (90% of its least v8 reading there, rounded up, pixels changed and own colour separately; own 0
    where v8's least is 0); a reading at SHOW inside a width prints "now shows" as a note, never a failure; one check per entry that every
    cell of its width is judged; each entry prints a note per screen with its reading and floor. An accepted Chromium 2x reading is measured
    on the other screens too (with the items within half again of SHOW), and so is any reading of an entry's case whose item and skin are in
    its width on another screen, so a later build that shows well at 2x still has those cells judged; the band check reads only items that
    showed at Chromium 2x, as before. Anything outside the list that reads under SHOW still fails; SHOW (120 / 40 at Chromium 2x), PAT_SHOW
    (24), OWN and the by-design under-layers are unchanged.
  - ACCEPTED_V8, entry by entry (least v8 reading changed / own -> floor; readings under SHOW per screen; C Chromium, W WebKit):
    1. Point 1, boots over leg warmers or tights with no wool socks (their own colour, #3A2F2A within 48 of the leg wear: they read by their
       outline): every skin, every screen. C2x 192 / 18 -> 173 / 17; C3x 353 / 61 -> 318 / 55; W2x 194 / 18 -> 175 / 17; W3x 334 / 46 ->
       301 / 42 (224 readings on each). Over bare shins (506 / 192) and with wool socks they are outside it.
    2. Point 2, leg warmers or tights above boots with no wool socks: at 2x (both engines) leg warmers and light tights on tan to deep brown,
       heavy tights on olive to deep brown (fair to ruddy, and heavy tights on tan, read 126-130 / 44-50); at 3x (both engines) leg warmers
       and light tights on dark and deep brown, heavy tights on deep brown. C2x 70 / 26 -> 63 / 24; C3x 228 / 82 -> 206 / 74; W2x 67 / 23 ->
       61 / 21; W3x 233 / 84 -> 210 / 76 (121, 91, 121, 91 readings).
    3. Point 2, leg warmers or tights above overshoes with no wool socks: Chromium 2x leg warmers and light tights on brown to deep brown,
       heavy tights on brown and deep brown (on dark they read 120 / 50); WebKit 2x leg warmers and light tights on tan to deep brown, heavy
       tights on brown to deep brown; no width at 3x (they read there, 286 and more). C2x 110 / 42 -> 99 / 38; W2x 103 / 39 -> 93 / 36 (156
       and 164 readings). With wool socks they read (192 / 144).
    4. Point 3, wool socks under knee warmers with toe covers or bare shoes: every skin, every screen. C2x 92 / 50 -> 83 / 45; C3x 196 / 174
       -> 177 / 157; W2x 90 / 48 -> 81 / 44; W3x 202 / 176 -> 182 / 159 (188 readings on each; bare shoes 114 / 52 at C2x).
    5. Point 4, wool socks over leg warmers or tights above shoe covers: Chromium and WebKit at 3x, every skin (at 2x they read, 128 / 64
       and 124 / 64). C3x 260 / 148 -> 234 / 134; W3x 264 / 148 -> 238 / 134 (461 readings on each).
    6. "For the record", full-finger and fingerless dark gloves on deep brown skin, read by their #C9D1DA cuff: deep brown only (dark brown
       reads 516 / 312 and 376 / 64), every screen. C2x 204 / 0 -> 184 / 0; C3x 400 / 0 -> 360 / 0; W2x 212 / 0 -> 191 / 0; W3x 396 / 0 ->
       357 / 0 (492 readings on each; fingerless alone 320 / 8, 740 / 56, 316 / 8, 740 / 56). These floors were entry-wide (the weakest
       item's); since the skeptic below they are per item (fingerless 288 / 8, 666 / 51, 285 / 8, 666 / 51).
  - Confirmed by Mark, the v8 check rounds' own decisions: SHOW is an area (270 / 90 device px at 3x); items within half again of SHOW are
    measured again on Chromium 3x and WebKit 2x and 3x, with the band check (no item under two thirds of its Chromium 2x area; the widest
    74%, leg warmers over overshoes on tan skin, 156 -> 116 in WebKit at 2x); 1x is not judged; the wool-sock by-design rule is narrowed to
    where v8 draws nothing.
  - Mutants (q99/mut99.mjs, 150; the page green, so Q99_BASELINE=runs/q99-2.log and any FAIL line is the mutant's own; probe99/w/mutants.log
    "bundle v8 accepted", per-mutant logs in probe99/mut-<name>/q99.log). Twelve new, for each entry one just outside its width (the same item
    drawn as nothing on a list, skin or screen it does not cover) and one under its floor: v8a1-out (boots gone over leg wear WITH wool socks,
    the freezing full list) `FAIL 31`; v8a1-floor (the boots without their outline over leg wear, no wool socks: 30 / 30 against 173 / 17)
    `FAIL 245`, all floor lines; v8a2-out (leg wear above boots gone on ruddy skin) `FAIL 10`; v8a2-floor (the same on deep brown) `FAIL 105`,
    all floor lines; v8a3-out (leg wear under overshoes gone on tan skin, Chromium only: tan is in the width on WebKit 2x, not Chromium) `FAIL
    15`; v8a3-floor (the same on deep brown, every engine) `FAIL 162` (142 floor lines, 20 at 3x where entry 3 has no width); v8a4-out (wool
    socks gone under leg warmers or tights with toe covers or bare shoes) `FAIL 98`; v8a4-floor (the socks under knee warmers in the knee
    warmers' grey: 84 / 0 against 83 / 45) `FAIL 206`, all floor lines; v8a5-out (the socks over leg wear above shoe covers gone in Chromium:
    2x is outside entry 5) `FAIL 69`; v8a5-floor (a grey rib across part of those socks' band: at 2x they still read, 128 / 48 and 124 / 46;
    at 3x 262 / 122 and 266 / 126 against 234 / 134 and 238 / 134; probe99/accept/m5.mjs) `FAIL 4`, all four the 3x floor; v8a6-out (the dark
    gloves gone on dark brown) `FAIL 8`; v8a6-floor (the gloves without their #C9D1DA cuff on deep brown: 0 px left of the full glove against
    184) `FAIL 92`, all floor lines, every one the full-finger gloves': the fingerless half passed it (200 / 28 over the entry-wide 184 /
    0; skeptic, below). A first try at v8a5-floor (those socks in another grey) failed only at 2x, outside the width, so it was
    replaced by the rib; and the twelve's first run showed a width cell (WebKit 2x heavy tights on olive above boots) left unjudged when
    Chromium 2x read the case past the band, a failure from a case that showed: q99 now measures any reading of an entry's case on every
    screen where its item and skin are in the width (accElsewhere; on v8 the same readings, the band unchanged), and every mutant was run
    again on that q99. The other 138 each fail with lines of their own (the fewest one line: nofilter, privacy, store-open, print, hint, the
    c1-, r2-, r4- to r7- sheet and fit ones as before); the v8 ones: c1-nojacket `FAIL 908`, v8-winterblack 40, v8-winterv7 52, v8-heavyblack
    30, v8-bandcoral (sheet) 2, v8c1-legover 370, v8c1-thermalnavy 18, v8c1-winternavy 24, v8c1-heavynavy 10, v8c1-sockcover 73, v8c1-sockover
    250, v8c1-sockskin 98, v8c2-bootsnosock 526, v8c2-kneesock 206, v8c2-wksock 5. None passes: no q99 change was needed for them.
  - Proof, one at a time on a quiet machine (no other headless Chromium or test node running), fred99/null.html rebuilt with mknull.sh from
    6a8bb4e (byte-identical to before), probe99/accept/chain.sh, logs in probe99/accept/runs/: q99 `OK: item 99: Your rider, and the rider
    on the Closet card (8607 checks)` (884 s, q99-2.log); with main's page second `OK: ... (8608 checks)` (905 s, q99-main-2.log); the twelve
    v8a-* 5438 s, the other 138 29742 s. (q99-1 and q99-main, before accElsewhere, ended the same: 8607 and 8608 checks.) Not run this step
    (no app change, no other test touched): q97, q98, motion, budgets, smoke, inventory, contrast, layout, npm test; v8 check round 2's runs
    of them on this page stand.
  - Skeptic on how ACCEPTED_V8 was recorded (two findings, both reproduced, both fixed in q99; nothing loosened). (1) Entry 6's floor was
    one per screen for both items, 90% of the full-finger gloves' least (184 / 0 at Chromium 2x), so the fingerless gloves (320 / 8) could lose
    their #C9D1DA cuff on deep brown skin and still pass: 200 / 28 at Chromium 2x and 192 / 28 at WebKit 2x over 184 / 0 and 191 / 0, and at
    3x 436 / 92 and 440 / 96, at SHOW, so q99 printed "now shows" for a worse build. Reproduced: the old q99 (4f2c989) strip on that page
    `OK (8323 checks)` (probe99/acc2/runs/old-fingercuff.log; the skeptic's full run probe99/accchk1-fingernocuff/q99-full.log `OK (8607)`).
    Fix: every entry's least and floor are per item (least: screen -> item -> [changed, own], from dump1.jsonl over each item's width
    cells): entry 6 fingerless 320 / 8, 740 / 56, 316 / 8, 740 / 56 -> 288 / 8, 666 / 51, 285 / 8, 666 / 51 (full-finger as before); entries
    2 and 3 heavy tights a little higher (2: C2x 74 / 28 -> 67 / 26, C3x 228 / 84 -> 206 / 76, W2x 74 / 29 -> 67 / 27, W3x 233 / 88 -> 210 /
    80; 3: C2x 114 / 44 -> 103 / 40, W2x 110 / 45 -> 99 / 41); leg warmers and light tights, and entries 1, 4 and 5 (one item), unchanged.
    The notes print each item's least and floor, and the "now shows" note says to drop an entry only on a run that is otherwise green. New
    mutant v8a6-fingercuff (the fingerless cuff off on deep brown, the skeptic's page byte for byte): `FAIL 26`, 24 at Chromium 2x's floor
    (288 / 8) and 2 at WebKit 2x's (285 / 8); the old q99 passes it. v8a6-floor now `FAIL 118` (the fingerless half's 26 added). (2) The
    check "each case v7 held ... (nothing held)" and the comments (header, the bundle v8 note above PAT_SHOW, judge(), the wide sweep's check)
    said nothing is held, beside ACCEPTED_V8: they now say "nothing held outside ACCEPTED_V8" (Bundle v8 accepted, Mark's decision); text
    only, so no mutant (no build can pass through it). Proof, one at a time on a quiet machine, fred99/null.html rebuilt with mknull.sh from
    6a8bb4e (byte-identical), probe99/acc2/chain.sh, logs in probe99/acc2/runs/: q99 `OK: item 99: Your rider, and the rider on the Closet
    card (8607 checks)` (882 s, q99.log; every item's least on each screen equal to dump1's); with main's page second `OK (8608 checks)` (883 s);
    all 151 mutants against q99.log (probe99/w/mutants.log "acc2", runs/mutants-acc2.txt): every one `FAIL` with lines not in the baseline,
    the fewest one line as before (nofilter, privacy, store-open, print, hint, c1-, r2-, r4- to r7- sheet and fit ones); the counts as in the
    last pass but v8a6-floor 92 -> 118 and v8a3-out 15 -> 21 (the six more its 3x lines, Chromium tan leg wear drawn as nothing; the old q99
    gives 21 too, probe99/acc2/runs/old-v8a3-out.log, so the 15 logged above was from an earlier q99 state); 409 s for the new one, 29390 s
    for the other 150.
  - Skeptic, round 2, on how ACCEPTED_V8 was recorded (two findings, both reproduced, both fixed; nothing loosened). (1) Q99_ACCEPT_DUMP,
    the measuring switch, turned off every width and floor (accOf, floorOk, accElsewhere) and the run still ended OK: on mut99's v8a2-floor
    page (leg wear above boots, no wool socks, drawn as nothing on deep brown) the old q99 with the switch set ended `OK (8323 checks)`
    (probe99/dump3/runs/old-dump.log; the skeptic's probe99/accchk2-dumpmode), printing a 0 px reading "at or over its floor" (63 / 24).
    Fix: with the switch set, the strip section's first check fails ("ACCEPTED_V8's widths and floors apply ... a measuring run with no
    widths or floors, not a verdict"), so a dump run always ends FAIL; its accepted lines say "measured ... (Q99_ACCEPT_DUMP: no width or
    floor applied)", not "at or over its floor", and its notes and width checks say the same; mut99's runner no longer hands Q99_ACCEPT_DUMP
    on to a mutant (a mutant may carry its own environment, a 4th field). New mutant v8a-dump (v8a2-floor's page with the switch set):
    `FAIL 1`, that check; the old q99 passes it. The new q99 with the switch set: `FAIL 1`, that check only, on fred99 (runs/dump-fred99.log;
    its readings, sorted, equal accept/dump1.jsonl line for line, 8161) and on the v8a2-floor page (runs/new-dump.log: 785 lines
    "measured", none "at or over its floor"). The dump1 run above (`OK (8323 checks)`) was such a measuring run, not a verdict; what it
    showed still holds, as the switch never touched readings outside the entries' items and lists (the dump on fred99 fails that one check
    only). (2) HANDOFF.md said 150 mutants and to drop any entry that prints "now shows": now 152, and an entry is dropped only when, on a
    run that is otherwise green (never a dump run), q99 prints it as "now shows" and "never under SHOW" on every screen of its width. Proof,
    one at a time on a quiet machine, fred99/null.html from 6a8bb4e as before, probe99/dump3/chain.sh then chain-rest.sh (the first start
    was stopped at 15:13 EST Nov 20 when every process under the session was killed; the rest restarted detached at 17:31), logs in
    probe99/dump3/runs/: q99 `OK: item 99: Your rider, and the rider on the Closet card (8608 checks)` (895 s, q99.log; one more than 8607,
    the new check); with main's page second `OK (8609 checks)` (892 s); all 152 mutants against q99.log (probe99/w/mutants.log "dump3",
    runs/mutants-dump3.txt): every one `FAIL` with lines not in the baseline (none OK, BUILD or TIMEOUT), the other 151 with the same counts
    as acc2; 438 s for v8a-dump, 29682 s for the other 151.
  - Next: the kit step (a skeptic; all 152 q99 mutants; q97, q98, motion, budgets on an idle Mac, smoke, inventory, contrast, layout, npm
    test), then log and merge (v123 live).
- Kit step (the whole kit, tools/runkit.sh, on fred99 = q99-rider 6a8bb4e, v123, rebuilt with mknull.sh, byte-identical to before;
  KIT_ITEMS unset, so q91-q99 all ran; KIT_MAIN default, fred/null.html = main 8c19078, v122; Mac Studio, Nov 21; scratch in kit99/):
  - Screens: none added. Item 99's 16 were already in lib/screens.mjs with their needs ('#prowBtn-rider': settings-rider, -built,
    -look, -gear, -kit, settings-running-search-rider, desktop-settings-rider, plan-avatar-rider, desktop-avatar-rider; '#rRider':
    plan-closet-rider-hot, -mild, -cold, -freezing, -wet, -full, desktop-closet-rider), and run() skips each on a page without it
    (on main's page all 16 print `skipped (needs ...)`). Each checked on a screenshot on the v8 page (kit99/shots.mjs, kit99/shots/):
    the sheet with the default rider and three folded summaries ("Light skin · short dark brown hair", "Black helmet · shield · purple
    lens", "Bluebird blue jersey · plain · black shorts"); built (RIDER99: "Deep brown skin · curly black hair · beard", "Coral helmet ·
    glasses · green lens", "Coral jersey · dots · navy shorts"); Look, Gear and Kit open (Kit with More colours: Jersey fade Berry),
    the rider stuck under the title bar; Settings on Running with "rider" typed ("No Running settings match “rider”." and "Your rider
    is under Cycling ›"); the sheet as the pane beside the list at 1280 x 800 (Kit open); the rider in the header circle (signed in,
    390 px) and in #sbAv (1280 x 800, "Kit Rider"); the Closet strip over its list on the hot (bare rider, summer jersey, bib shorts),
    mild (arm and knee warmers, toe covers), cold (RIDER99: headband, thermal jersey and vest, gloves, leg warmers, shoe covers),
    freezing, wet (RIDER99: cycling cap, full-finger gloves, toe covers) and full-closet freezing rides (balaclava, winter jacket,
    lobster gloves, thermal tights) and on the computer layout (1440 x 900, wet, RIDER99, "Rain likely" under the list). Not added: a
    phone held sideways (review round 5's side column) and the short, narrow windows (round 6): q99's fit section (figView) checks
    them, and the sheet's colours there are the ones these screens audit.
  - First run: `kit: FAIL 1 of 18 steps (0 item tests skipped, 8871 s)`, every step OK but motion `FAIL 1`: "reduce moved:
    div#runResults span.dr-b > b · script: style white-space · changed in 4 frames under Reduce Motion (load) · on run-wx-fred-snow".
    Not item 99's: main's page fails it the same way (the run screens' reduce pass, 2 runs of 2: run-wx-fred-sun x16, and rain and snow
    x4 once; kit99/mo-main1.log, mo-main2.log), as fred99 does (3 of 3, kit99/mo-run1-3.log). Item 98's rounds met it as "an
    intermittent dayFitRows case in main's code" and passed it by running again (above). Cause: main's dayFitRows (r1008) sets
    white-space:nowrap on each run row's first line, reads its scrollWidth and clears it in the same statement, on every fitAll (a frame
    queued by any DOM mutation or body resize); the audit's observer compared each record's oldValue with the attribute as it stood at
    the callback, so every set-and-clear counted as a change, and a load where fitAll ran in 4 frames within 500 ms read as scripted
    motion. No frame ever shows the nowrap: a task's records reach the observer before the next frame.
    Decision (b), the audit was wrong; fixed in motion/motion.test.mjs (no app change, no KNOWN_ON_MAIN entry): the observer judges an
    inline style by what each batch of records leaves (the style before the batch's first record against the style at its end), so
    a property set and cleared in one task is no change; every value a frame can show is still noted (a tween writes once per frame,
    in a task of its own). New self-test probe __moPa (white-space set, scrollWidth read and cleared in one task every 20 ms), in the
    Reduce Motion and first-load passes: it must run 4 times or more and not be caught. The old observer (kit99/mo/motion-mut.test.mjs,
    this file with the old block) fails it ("moved ... changed in 6 frames") and the run screens again (`FAIL 2`, kit99/mo/mut-run.log);
    the new one passes the run screens on fred99 (reduce and load, `OK (21 checks)`) and on main's page (reduce, `OK (21 checks)`), and
    the whole step on fred99 `OK ... 153 screens ... (56 checks)` (54 + the two new self-test checks; __moP9's height tween still caught).
  - Exemptions: none added (no inventory/allow.json, KNOWN_ON_MAIN, ELLIPSIS_OK, SIDEWAYS_OK or KEYFRAMES entry); ACCEPTED_V8 stands as
    Mark decided ("Bundle v8 accepted"). q99 and the app unchanged, so q99's 152 mutants were not run again. Budgets ended OK in both
    runs (some screens read again after "host busy" readings, then judged).
  - Proof, after the motion fix (the same page and checkout, end to end, one run at a time, nothing else running but the desktop):
    `kit: OK: 18 steps passed, 0 item tests skipped (8937 s)`; answer 1824 tests, 1777 pass, 0 fail (47 todo); smoke 14 checks; contrast
    145 screens (4 known on main), 316 checks; layout 136 screens (404 opened) at 320/375/430 and 145 (431) at 390, no new failures;
    inventory nothing removed; motion 153 screens, 56 checks; budgets 145 screens (46 with fred world art), the reference 1.07-1.72 ms,
    62 checks; q91 324, q92 285, q93 209, q95 43, q96 101, q97 126, q98 321, q99 8609 (882 s, under the 1500 s step). Next: log and merge
    (v123 live).
- Merged 2026-11-21 (main 8c66750, v123; pushed, deploys). The kit step's skeptic (round 1) found no problems. The log entry
  ("Queue item 99 done: log entry", 61bf62d) is in QUEUE_LOG.md; before it went in, five checkers tested its claims against this
  file, the code and the logs, and nine wrong or stale lines were corrected. npm test on the merge: 1777 pass, 0 fail. fred/null.html
  rebuilt from main: sha a3ea1d76, the same as fred99's. Item 100 takes fred world v9 first (probe99/v9-1738-copy/CHECKS.md);
  ACCEPTED_V8's entries 1-5 go only by HANDOFF's drop rule, and entry 6 (the dark gloves, unchanged in v9) stays.

## Item 100 · Front page: the sky card and the crew (cache v124)
- Bundle v9 (item 100's first step: the design chat's fred world v9, FW.version '9', built 2026-11-20 17:38 EST, asked for in
  handoff/FROM-APP-CHAT-7.md; its claims in probe99/v9-1738-copy/FROM-DESIGN-CHAT-7.md). Decisions already made (Mark's and the app
  chat's): item 99 shipped on v8 with ACCEPTED_V8 (Mark: "Ship on v8"); item 100 takes v9 first, checked on its own (probe100/
  verify-bundle7.json, its probes in fwcheck7/<label>/); the cache goes to v124 once, in item 100's build step, not now; q97, q98 and q99
  move to v9 with nothing loosened; an ACCEPTED_V8 entry goes only by HANDOFF's rule; entry 6 stays; no app change for item 99 unless a
  check needs one (none did).
  - The app (q100-front, worktree wt-q100 from main 8c66750): `node scripts/fw-inline.mjs probe99/v9-1738-copy` (the snapshot first
    checked: fred-world.js 100,487 bytes sha1 3efc2de2..., fred-world.css 16,996 bytes sha1 a621409b...), 11a8d56 "q100: fred world v9
    (built 2026-11-20 17:38 EST) inlined with scripts/fw-inline.mjs", pushed. Only the two bundle blocks change (index.html with both
    blocks taken out is byte-identical to main's); the blocks are the snapshot's files trimmed (css bf5dc546..., js 5b51b1e4...); run again
    it changes nothing; sw.js CACHE and APP_BUILD stay fred-shell-v123. fred100/null.html (mknull) sha1 0bfd9161, the same as the
    checker's fwcheck7/app/fredv9/null.html. Loaded in Chromium and WebKit, motion on and Reduce Motion (probe100/main/load.mjs): FW.version
    '9', built '2026-11-20 17:38 EST', both markers v9, fred in the wet box and the strip drawn; no console errors in WebKit; in Chromium the
    one weberror is the kit's init script reading localStorage on about:blank, which main's page gives the same (fwcheck7/app/weberr.mjs).
  - What v9 changed for the rider (verify-bundle7.json; probe100/main/d89.cjs): only cast.js's person changed. Boots #B0343A (v8
    #3A2F2A, within 48 of the leg wear). No white base sock under boots or overshoes without wool socks (so leg wear above both cuffs
    replaces skin, not the sock's top and ink, in the leave-one-out). With wool socks, leg warmers and tights end at y 260 (was 262), and
    the knee band at y 263 (else 266) with its ink line and highlight moved up. The thermal jersey's cuff is two butt-capped dashes on the
    arm path, under the hand and clipboard. Every other drawing, the avatars and the default rider are byte-identical to v8; no box,
    class, id or animation changed.
  - ACCEPTED_V8, entry by entry (v8's least -> v9's least in its v8 width, pixels changed / own; C Chromium, W WebKit; v9 as q99 itself
    prints it for the retired entries, probe100/main/runs/retired-v9.txt from q99-main.log, every reading on the ride and direct lists in
    the width, and the same as probe100/main/mpx.mjs reads on bare lists):
    1. Boots over leg wear, no wool socks (point 1): C2x 192 / 18 -> 962 / 648; C3x 353 / 61 -> 1860 / 1568; W2x 194 / 18 -> 964 / 648;
       W3x 334 / 46 -> 1856 / 1568 (own counted in #B0343A). Dropped.
    2. Leg wear above boots, no wool socks (point 2): C2x legs and light tights 70 / 26 -> 168 / 116, heavy tights 74 / 28 -> 180 / 116;
       C3x 228 / 82 -> 440 / 310, heavy 228 / 84 -> 436 / 308; W2x 67 / 23 -> 154 / 122, heavy 74 / 29 -> 160 / 122; W3x 233 / 84 ->
       426 / 308, heavy 233 / 88 -> 438 / 308. Dropped.
    3. Leg wear above overshoes, no wool socks (point 2): C2x legs and light tights 110 / 42 -> 204 / 144, heavy 114 / 44 -> 220 / 144;
       W2x 103 / 39 -> 212 / 152, heavy 110 / 45 -> 220 / 152. Dropped.
    4. Wool socks under knee warmers, toe covers or bare shoes (point 3): C2x 92 / 50 -> 328 / 154; C3x 196 / 174 -> 828 / 382; W2x
       90 / 48 -> 326 / 152; W3x 202 / 176 -> 834 / 384. Dropped.
    5. Wool socks over leg wear above shoe covers, 3x (point 4): C3x 260 / 148 -> 436 / 292; W3x 264 / 148 -> 436 / 292. Dropped.
    6. Dark gloves on deep brown skin ("for the record"): every reading as v8's on every screen (q99's notes: full-finger C2x 204 / 0,
       C3x 400 / 0, W2x 212 / 0, W3x 396 / 0; fingerless 320 / 8, 740 / 56, 316 / 8, 740 / 56; 468 and 24 readings under SHOW per
       screen, each at or over its floor). Kept with its v8 widths and floors.
    The drop, by HANDOFF's rule: q99 with BUILDS v9, OWN.boots #B0343A, the main fix and all six entries, on fred100 with main's page
    second, not a dump run (probe100/main/runs/q99-keep6.log, 907 s): `OK: item 99: Your rider, and the rider on the Closet card (8647
    checks)`; entries 1-5 print "never under SHOW" for every item on every screen of their widths (accnotes.py) and "now shows" on each
    (1: 224 readings on each of the four screens; 2: 121, 91, 121, 91; 3: 156 and 164; 4: 188 on each; 5: 461 and 461), and each width
    check passes (every cell judged). Then entries 1-5 were removed (n 6 keeps its number).
  - FORMER_V8 (found by the mutant rerun, fixed; nothing loosened): with entries 1-5 gone, their cases on the other screens were measured
    only when Chromium 2x read them within half again of SHOW, and on v9 they read far above it, so the cells accElsewhere had kept measuring
    on Chromium 3x and WebKit fell out: mut99's v8c2-wksock (Safari alone drawing the wool socks over leg wear above shoe covers as nothing)
    `OK (8277 checks)` against the q99 with the entries dropped. q99 now keeps the retired entries as FORMER_V8 (each as it was, least
    printed beside v9's, never a floor): every reading of a retired entry's case whose item and skin are in its width on another screen is
    measured there (as accElsewhere did) and judged against SHOW, and one check per entry that every cell of its v8 width is still judged
    ("ACCEPTED_V8 n (..., retired with v9): every screen, item and skin of its v8 width is still judged, against SHOW"); each prints its v9
    least per screen and item beside v8's (the table above). It only adds measurements and checks to the strip section.
  - q99 (kit): BUILDS v9 only (v8 went with v9, as v7 with v8); the cache check asks v9 (17:38) or later and v9's sha1s; OWN.boots
    #B0343A (v9 draws #3A2F2A nowhere: the BUILDS-only q99 on v9 failed 379 boots lines, 0-12 own, fwcheck7/app/logs/q99-strip.log); the
    by-design rules unchanged, as v9 measures them (the wool socks' own colour stays 0-12 under covers with knee warmers or leg wear; the
    knee band's move changes 164 / 60 / 0 px under shoe covers / overshoes / boots, none of it the sock's; fwcheck7/app/logs/bydesign.log),
    their comment brought to v9; v9 no longer draws the base sock, which no check expected (mut99's v9a2-basesock puts it back). SHOW,
    PAT_SHOW, OWN otherwise, FIXED_BY_V8, FOUND, EDGES, the band and other-screens checks: unchanged. Lost: entries 1-5 (their cases now
    fail under SHOW as any item), and the v8 build. Gained: v9's build and boot colour.
  - q99's main section (my decision): main's page is 8c66750 (item 99 in, v8), so "no Your rider row and no strip on main" can no longer
    hold there (fwcheck7/app/logs/q99main-on-v8.log: the unchanged q99 fails it on main itself). As q97 (main has item 97) and q98 (main has
    item 98) already do, it skips with a note once main has item 99 (`\nfunction riderStrip(`), and names main's bundle when BUILDS lacks it
    ("its bundle (built 2026-11-17 14:45 EST) is not one BUILDS names, so the cache section fails on it as the item page"); for a main from
    before item 99 the old check runs as before. Proof (Q99_ONLY=main): main's page `OK (1 checks)` with the note; fred98/null.html (item 98,
    no rider) `OK (2 checks)`, the old check passing; main's page with that marker hidden ('function riderStrip (', mainnorider/null.html)
    `FAIL 1` ("no Your rider row and no strip on main ... {"row":true,"strip":true}"): the check still bites.
  - q97 and q98: q98's cache check asked v5 (19:46) or later, now v9 (17:38) or later with FW.version 9 or more; q97 had no version check,
    and gains the same one in its cache section (its handoff byte check passes on v9: the Dropbox handoff holds v9). Main's page (v8) as the
    item page (Q9N_ONLY=cache): q99 `FAIL 2` (the version and "no sha1 here for this build"), q98 `FAIL 1`, q97 `FAIL 1` (probe100/main/runs/
    v8-*-cache.log). Nothing else in either changed.
  - mut99: SRC fred100/null.html and BASE probe100 (MUT_SRC, MUT_BASE override). Retired: v8a1-floor (the boots without their outline over
    leg wear: v9's boots read by their colour without it, 1152 / 1152) and v8a5-floor (a grey rib on the socks' band above shoe covers:
    v9's band still reads, 196 / 112 at 2x, 438 / 266 at C3x); fwcheck7/app/logs/mut-v9drop.log showed both passing v9. New, each putting
    back what v8 drew for one case (probe100/main/mpx.mjs reads v8's least exactly): v9-boots38 (every boots in #3A2F2A: own 0, OWN);
    v9a1-thin (entry 1's case in #3A2F2A with a thin #B0343A band: 240 / 24 at C2x, 425 / 72 at C3x, 242 / 24 and 406 / 72 on WebKit, over
    entry 1's old floors and under SHOW); v9a2-basesock (entries 2 and 3: v8's base sock under boots and overshoes without wool socks:
    C2x deep brown 70 / 26 and 110 / 42); v9a4-kneeband (entry 4: the knee band to y 266 over wool socks with no cover: 92 / 50);
    v9a5-legtop (entry 5: leg wear with wool socks ending at y 262 above shoe covers: 260 / 148 at C3x, 264 / 148 at W3x). Against the q99
    that kept entries 1-5 (probe100/main/q99.keep6.mjs, probe100/w/mutants-keep6.log): v9a1-thin, v9a2-basesock, v9a4-kneeband `OK (8363
    checks)`, v9a5-legtop `OK (8357 checks)`, so each is caught only because its entry is gone; v9-boots38 `FAIL 379` there too (OWN is
    v9's in that copy; the old OWN, #3A2F2A, failed the real v9 with the same 379). "A page drawing nothing for wool socks under knee
    warmers" is v8c2-kneesock (no cover; under a cover they are by design).
  - Proof, one at a time on fred100/null.html (probe100/main/runs.sh, logs in probe100/main/runs/, summary-1.txt and summary.txt; Mac
    Studio, load 3-7 from other work): q99 (the final, with FORMER_V8) with main's page second `OK: item 99: Your rider, and the rider on
    the Closet card (8647 checks)` (q99-main.log; the band's widest gap 79%, WebKit 2x light tights on tan skin, 248 -> 196; before
    FORMER_V8 `OK (8561 checks)`, q99-main-1.log, 905 s); q97 (main second, Q97_REPO wt-q100) `OK (128 checks)` (127 + the new version check;
    its handoff byte check ran and passed); q98 in its parts (main second) `OK (253 checks)`, `OK (49)`, `OK (21)`; motion on the 16
    rider screens `OK ... (27 checks)`; smoke `OK (14 checks)`; inventory `OK: inventory nothing removed (7 checks)`; contrast `OK:
    contrast AA on 16 screens ... (58 checks)`; layout (LAYOUT_ONLY=rider) 320 px 13 screens (39 opened) and 390 px 16 (48), `OK`, no new
    failures; budgets `OK: fred world budgets: 16 screens (15 with fred world art) ... (host reference 1.6-1.6 ms, quiet at most 1.8) ...
    (62 checks)`, no host busy line outside its self-tests; npm test in wt-q100 1824 tests, 1777 pass, 0 fail, 47 todo.
  - Mutants: all 155 of q99/mut99.mjs (152 - v8a1-floor - v8a5-floor + the five v9 ones) on fred100, detached and one at a time
    (probe100/w/mutants.log, per-mutant logs probe100/mut-<name>/q99.log; 31457 s): against the q99 with entries 1-5 dropped, 154 `FAIL`
    with lines of their own (the page is green, so every FAIL line is the mutant's; the fewest one line, as before: nofilter, privacy,
    store-open, print, hint and the c1-, r2-, r4- to r7- sheet and fit ones), and one passed: v8c2-wksock `OK (8277 checks)` (FORMER_V8
    above). After FORMER_V8, the strip mutants whose case lies in a retired width, the new ones and the dump one again (6514 s): v8c2-wksock
    `FAIL 5` (WebKit 2x and 3x, both lists, and the band check), v8a1-out 31, v8a2-out 10, v8a2-floor 105, v8a3-out 21, v8a3-floor 162,
    v8a4-out 67, v8a4-floor 207, v8a5-out 69, v9-boots38 379, v9a1-thin 245, v9a2-basesock 308, v9a4-kneeband 206, v9a5-legtop 4 (the 3x
    lines), v8a-dump 106. FORMER_V8 only adds measurements and checks to the strip section, so the other 140 (each already FAIL on the
    first pass, or not running the strip) cannot pass through it: not run a third time. The v8 mutants of the other entries as on the first
    pass: v8a6-out 8, v8a6-floor 118, v8a6-fingercuff 26, v8c2-bootsnosock 484, v8c2-kneesock 188 (the page drawing nothing for wool
    socks under knee warmers).
  - The app code for item 99 is unchanged (no check needed a change); cache stays v123 until item 100's build step bumps it to v124.
  - For the design chat (none blocks this step; from the independent check, verify-bundle7.json): (1) the v9 boots #B0343A are a brick
    red within 48 a channel of the app's warning red --red #C4162A (20 / 30 / 16), and QUEUE's round rules say "Red is warnings only":
    the app chat or Mark decides (accept, logged, or a v10 boot that is not red and still clears 48 from the leg wear, ink and covers);
    (2) on the run (graphite) theme the crew's ink and dark kit sink into the page #26262C (25-65% of each friend's pixels within 48),
    a decision before item 100's crew ships (leave the crew out under html.run-theme, or an on-dark keyline from the design chat; a plain
    --fw-ink override is not enough); (3) with wool socks under overshoes a one-device-row grey line shows between the tights (now ending
    at y 260) and the overshoe cuff; (4) build-check gaps also in v8, none in the real sources: a raw newline in a CSS string, '<!--' and
    '-->' in the JS ('-->' also passes fw-inline.mjs), the '.' after 0x1F / 1e5 / 1n and #private names; HANDOFF.md's Known limits do not
    name them, :26 still says Kitty's Z is in Zwift's style, the Files table leaves out the two test files; test-bundle.js always exits 0
    and its two cuff-under-jacket checks look for v8's cuff string, so they cannot fail on v9; FROM-DESIGN-CHAT-7 says 33 new unit cases
    fail on v8, 30 do; the design chat's boot numbers run about 10 px over q99's method (a harness difference).
- v9 check round 1 (the acceptance checkers on item 100's first step; one problem, low, tests lens; fixed in the kit, no app change).
  - The problem: on v9, q99 no longer judged FROM-APP-CHAT-7 point 2's case (leg wear above boots and overshoes, no wool socks) on Safari
    or at 3x for skins outside the retired entries' v8 widths. Item 99's q99 judged those cells on v8 through the band (fair to ruddy read
    126 / 44 above boots and 166 / 60 above overshoes at Chromium 2x, inside half again of SHOW); v9 reads them 252 / 116 and 292 / 144,
    past the band, and FORMER_V8 put back only the width cells (tan and darker, heavy tights olive or brown and darker). Reproduced: the
    checker's probe100/mut9-wkfair/null.html (sha1 bc6bdc9d; Safari only, no leg wear above boots and overshoes without wool socks on fair
    skin, and no heavy tights there on tan) with q99 at ee2e551, Q99_ONLY=strip: `OK: item 99: Your rider, and the rider on the Closet card
    (8363 checks)` (437 s, probe100/v9r1/runs/old-wkfair-1.log). Real, on the kit's side; not the band's decided scope (my call): these are
    the cases FROM-APP-CHAT-7 named, and item 99's q99 judged every skin of them on every screen.
  - The fix (q99, nothing loosened): FORMER_V8 measures each retired entry's case on every screen whatever the skin (formerElsewhere
    without the width test: every reading of the case at Chromium 2x is measured again on Chromium 3x, WebKit 2x and WebKit 3x), and its
    per-entry check now asks every screen, item and all 8 skins judged ("ACCEPTED_V8 n (..., retired with v9): its case is still judged on
    every screen, item and skin, against SHOW"), a superset of the old width cells. width and least stay v8's: each note prints v9's least
    over every skin and, where a v8 width was, the least inside it beside v8's. On fred100 the other screens' pass takes 3387 riders and
    lists (3240 before); each retired item is judged as often on every screen as at Chromium 2x (legs above boots 94 times on each).
  - The check bites: the same mutant with the new q99 `FAIL 35` (437 s, probe100/v9r1/runs/new-wkfair-1.log): every fair-skin leg wear and
    tan heavy tights list above boots and overshoes on WebKit 2x and 3x reads 0 / 0, and the band check (0%). mut99 gains it as
    v9c1-wkfair (byte-identical to mut9-wkfair).
  - Proof, one at a time on fred100/null.html (probe100/v9r1/runs.sh, logs and summary.txt in probe100/v9r1/runs/; load 4-7 from other
    work): q99 with main's page second `OK: item 99: Your rider, and the rider on the Closet card (8647 checks)` (910 s; the same checks,
    each wider; the band's widest gap 79% as before, WebKit 2x light tights on tan skin, 248 -> 196); q97 (main second) `OK (128 checks)`;
    q98 in its parts (main second) `OK (253 checks)`, `OK (49)`, `OK (21)`; motion on the 16 rider screens `OK ... (27 checks)`; budgets
    `OK: fred world budgets: 16 screens ... (host reference 1.48-1.48 ms, quiet at most 1.8) ... (62 checks)` (host busy only in its
    self-tests); smoke `OK (14 checks)`; npm test in wt-q100 1824 tests, 1777 pass, 0 fail, 47 todo. Contrast, layout and inventory not
    rerun (the change is in q99's strip section alone; no app change).
  - Mutants (probe100/w/mutants.log; mut99 now 156): v9c1-wkfair `FAIL 35`; the strip mutants of entries 2, 3 and 5's cases again:
    v8a2-out `FAIL 31` (10 before: ruddy skin is now judged on the other screens too), v8a3-out `FAIL 24` (21 before), v8c2-wksock `FAIL 5`
    (its first run hit the runner's 900 s limit under load and ended on a closed page, `FAIL 1`, not counted; run again alone it read as
    before). The change only widens what the strip section measures and asks of FORMER_V8, so the other mutants, each already FAIL, cannot
    pass through it: not run again.
  - App: no change (the gap was in the kit); q100-front stays at 11a8d56, cache v123.
- v9 check round 2 (the acceptance checkers again; two problems, both low, tests lens; both fixed in the kit, no app change).
  - Problem 1: on v9, q99 no longer measured wool socks over bare shins above boots on Safari or at 3x for 5 of the 8 skins. On v8 the
    list `socks-wool boots` read 156-164 / 136-144 at Chromium 2x on every skin, inside the band (under 180), so every other screen judged
    all 36 riders (and 425 on the freezing ride's list with them). v9 leaves out the white base sock under boots, so the wool sock's
    leave-one-out now replaces skin: 180 / 144 on fair, light, ruddy, dark and deep brown, exactly the band's edge (`v.d48 < 180`), and
    they fell out (6 and 3 riders left, tan skin). Reproduced: the checker's probe100/mut9-wksockboots/null.html (sha1 605d5c4f; Safari only,
    no wool socks there on those five skins) with q99 at d985944, Q99_ONLY=strip: `OK: item 99: Your rider, and the rider on the Closet card
    (8363 checks)` (443 s, probe100/v9r2/runs/old-wksockboots-1.log; its WebKit lines "3 riders" and "6 riders ... least 144 / 144, tan
    skin"). Real, kit side. The same kind of gap as round 1, outside FORMER_V8 (its list has wool socks).
  - The fix (q99, the checker's more robust option; nothing loosened): V8_NEAR, the 43 lists and items item 99's q99 measured on Chromium
    3x, WebKit 2x and WebKit 3x on v8 (taken from probe99/acc2/runs/q99-main.log, `OK (8608 checks)`, the same 43 on each screen; 32 lists).
    Every Chromium 2x reading of one of them goes to the other screens whatever it reads (as FORMER_V8 does for its cases), and one new
    check asks each of the 43 measured on all three screens for every rider judged on it at Chromium 2x, all 8 skins ("strip: other
    screens: each list and item item 99 measured on Safari and 3x on v8 (V8_NEAR, 43) is measured ... (3318) ..."). Changing the band
    test to `<=` would also have caught the 180 readings, but by a hair; the band, SHOW, PAT_SHOW, OWN, the by-design rules, ACCEPTED_V8
    entry 6 and FORMER_V8 are unchanged. The other screens' pass grows from 3387 riders and lists to 4088 (the gloves lists from 12 riders
    to 29, `jersey-med ... gloves` from 210 to 425, the two wool-sock lists back to 425 and 36); the band's widest gap is still 79%.
  - Problem 2: nothing held FROM-APP-CHAT-7 point 5 (the thermal jersey's cuff no longer overhangs the sleeve, FROM-DESIGN-CHAT-7 point 5):
    the checker's probe100/mut9-cuffwide/null.html (sha1 b3433ae3; v9 with the cuff dashes as wide across as v8's, ink 31 and cuff 26, butt
    caps kept) passed q99 in full, `OK (8605 checks)`. Reproduced: probe100/v9check2-tests/cuffpx.mjs reads 180 px changed against v9, 27
    on the vest, for the default rider and a Black jersey; grep finds no cuff, overhang or viewBox-bounds check in q97, q98, q99, motion,
    budgets or layout. Never held before, so not a loosening; real, kit side.
  - The fix (q99, strip section): with the vest, alone and on the cold starter list, the default rider and RIDER99 in their jerseys and in
    Black, at 2x and 3x strip size, as the strip draws it and with both arms in each of FW's 11 poses, and the reach pose where FW draws it
    (on the bike, the person at .62), in Chromium and WebKit (200 drawings each): the cuff's paint (the drawing against the same with
    riderOutfit's extra `{cuff: null}`, more than 48 in a channel, alpha too, drawn with 60 units round the viewBox) must land only on the
    sleeve (where the sleeve's colour paints, found by drawing o.armSleeve in two flag colours, or within its 4-unit ink outline), none
    outside the viewBox, and some cuff in every drawing. One check per engine. v9 reads 0 off the sleeve in every drawing (every cuff
    pixel is on the sleeve's colour itself, so a 2-unit margin would still read 0); v8 (main's page) 46-48 px at 2x on the strip and off
    the sleeve in 188 of the 200; the mutant 86-87 px at 2x on the strip, 176 of 200 (its wrap leaves FW.bike alone). The least cuff is 46
    device px (Chromium) / 48 (WebKit), Black jersey on the bike at 2x. Probe: probe100/v9r2/cuffprobe.mjs and cuffq99.mjs (the q99 block's
    own text run on a page).
  - The viewBox part (my decision): drawn alone, person() in the reach pose puts the arm and hand past x 200 (the hand to 221.5), and 10
    device px of v9's cuff with them, all on the sleeve (v8 20). The reach pose is drawn only by FW.bike (the app never calls it), and there
    the cuff paints nothing outside the bike's viewBox (v9 0, v8 0). So the viewBox is held in every pose but the reach drawn alone, where
    the sleeve rule holds it; FROM-DESIGN-CHAT-7's "paint outside the viewBox: 0, reach included" is true on the bike, not for person()
    alone (a note for the design chat).
  - The checks bite: new q99, Q99_ONLY=strip: mut9-wksockboots `FAIL 5` (468 s, runs/new-wksockboots-1.log: the two lists on WebKit 2x and
    3x read 0 / 0 on light skin, and the band check 0%); mut9-cuffwide `FAIL 2` (427 s, runs/new-cuffwide-1.log: the cuff check in Chromium
    and in WebKit, 87 / 86 px off the sleeve on the strip at 2x). mut99 gains both as v9c2-wksockboots and v9c2-cuffwide, byte-identical to
    the checker's (DRY build sha1s equal); mut99 now 158.
  - Proof, one at a time on fred100/null.html (probe100/v9r2/runs.sh, logs and summary.txt in probe100/v9r2/runs/; load 3-5 from other
    work): q99 with main's page second `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (965 s; 8647 and the three
    new checks: V8_NEAR and the cuff in each engine; the main section skips as before); q97 (main second) `OK (128 checks)`; q98 in its
    parts (main second) `OK (253 checks)`, `OK (49)`, `OK (21)`; motion on the 16 rider screens `OK ... (27 checks)`; budgets `OK: fred
    world budgets: 16 screens ... (host reference 1.15-1.15 ms, quiet at most 1.8) ... (62 checks)` (host busy only in its self-tests);
    smoke `OK (14 checks)`; npm test in wt-q100 1824 tests, 1777 pass, 0 fail, 47 todo. Contrast, layout and inventory not rerun (only
    q99's strip section changed; no app change).
  - Mutants (probe100/w/mutants.log, through mut99): v9c2-wksockboots `FAIL 5`, v9c2-cuffwide `FAIL 2`. The other 156 not run again: the
    change adds readings to the strip section's other-screens pass and three checks, and takes nothing away, so a mutant that failed
    still fails.
  - App: no change (both gaps were in the kit); q100-front stays at 11a8d56, cache v123, fred world v9.
- Build (item 100's build step, Mac Studio, 2026-11-22; q100-front from 11a8d56, fred world v9 as inlined there, no bundle change).
  - Decisions already made (Mark's and the app chat's), followed:
    - Cache v124 (sw.js CACHE and APP_BUILD), once, in this step.
    - Bundle v9 as inlined at 11a8d56. Its boots (brick red #B0343A) sit within 48 a channel of the warning red --red #C4162A against
      the round's rule "Red is warnings only": Mark decides (accept, or a v10 boot colour from the design chat). No app change and no
      work-around here; open.
    - The crew's first names live in the app (BUNDLE FIXES for 100), CREW_NAMES in FW.FRIENDS order: 0 Ryan, 1 Dustin, 2 Chelsea, 3 Bobby,
      4 Anne, 5 Heather, 6 Luke, 7 Mark, 8 Maria, 9 Rob, 10 Marc, 11 Katie, 12 Bentley, 13 John, 14 Steve, 15 Julia, 16 Chiara, 17 Rob,
      18 Paul; checked against the sources' cast.js (~/Dropbox/00_T/fred-world/fred-world/cast.js, FRIENDS lines 311-330: the same 19
      people in the same order; the app takes the first word of each name only, never surnames, teams, towns or quirks).
    - Rotation: five friends a day from the local date alone. The scheme: day d = the local date's day number (Date.UTC of its year,
      month and day / 86 400 000: no clock time, no daylight saving); the five are friends 5d to 5d+4 round the 19 (s = 5d mod 19, then
      s, s+1 ... s+4 mod 19). Since 5 and 19 share no factor, every friend shows on exactly 5 days of every 19, every 3 or 4 days, never
      two days running; the two Robs (9 and 17) are 8 apart in the order, more than a window of 5, so never on one day. The same five all
      day, on every reload and every device (nothing stored). tests/engine/crew.test.mjs holds the rule over 3000 days and across
      daylight saving.
    - Motion by the round rules: each friend a kept fwMount spot (key crew:<i>, its own id prefix cw<i>-, never a string reused), with
      the bundle's fw-vm0 and --fw-d (-0.6 s a slot) so the bobs are offset without adding a loop (verify-bundle7's finding): a friend
      runs its bob, and a blink for 1, 2 and 13; it moves for 6-8 s when first seen in an app open, then still; still under Reduce Motion
      and with Animate the world off (item 97's gate). Equal body size: each slot is its friend's FW.box width at the body's scale
      (friends 10, 12 and 17 are 241, 212 and 212 units wide against the body's 200).
    - Where: after the Plan's "Planning tool, not medical advice · The science behind it →" footer (kept), on the page background, no
      band. Main's Plan footer already has the Privacy link the spec names (button.privlink[data-privacy], shown once sign-in is
      configured, privInit; hidden on the kit's Firebase-off null.html, as on main): no line added. At least 8 px clear of the tab bar at
      the end of the scroll, else left out, decided on layout changes only. Not on the computer layout (html.dk).
    - The run (graphite) theme, provisional: the box follows the run's sky mix and text colours (item 98's run box: the panel #34343C,
      color-mix of the sky, light words); the crew is left out while html.run-theme is on (v9's ink #1C2440 and dark kit sink into
      #26262C; a --fw-ink override turns the faces light; no on-dark option in the bundle). One switch: the CSS rule `html.dk
      #planCrew,html.run-theme #planCrew{display:none!important}` (take `html.run-theme #planCrew` out of it to show the crew there).
      Mark decides later: this, an on-dark crew from the design chat, or a band.
    - Settings › fred world: "Show the crew" (on) and "Show their names" (off), settings.crewShow / settings.crewNames, stored only once
      tapped (no DEFAULT_SETTINGS entries, as worldMotion and rider), synced key by key by item 96's code unchanged (one settingsAt stamp
      each), kept by Back up / Restore like worldMotion (a backup without them gives the defaults). Item 97 made the group (sg-fw, "items
      100 and 101 add their switches here"): the two rows go there, after Animate the world, drawn the same way (prow-sw rows, gr-swb
      buttons, aria-pressed). Names on: the first name under each friend as real text (the list labelled "The crew"; the art aria-hidden);
      off: no name element at all and the list aria-hidden. worldMotion is not in the privacy note's "What's stored" nor in DBG_DROP_SET,
      so neither crew switch is added there.
    - The box (100.1) and its forecast (100.2), Crunch hiding it and the computer layout (100.3), print and forced colours: as below.
    - docs/LEGAL.md "Crew likenesses" is not written: each person's consent date and scope come from Mark. Its shape is in
      probe100/legal-crew-draft.md (the 19 first names, date and scope "(to come)", how to withdraw: an email to Mark, removed in the next
      build). Item 100 cannot merge until Mark gives the details.
  - Built (index.html):
    - The sky box `section#planSky.r-wx.pv-sky` (aria-label "Ride forecast") right after the ride ticket (#rideSec) in #planSecs, so
      before Settings on the ride and before the run's Carry box and Settings on the run. A plain Plan box (white panel, border var(--ol)
      solid var(--chip-line), radius var(--r-panel), the Settings box's style), min-height var(--wxf) x 1.3 (114 px), never a height.
      Item 87/98's scoped CSS now names #planSky beside #results>.r-wx and #runResults>.r-wx where the box needs it (position, isolation,
      overflow; the words over the sky's z-index; the feather on the line, light and graphite; the print rules); the weather card's own
      rules are unchanged. Its parts are the card's: .rwx-g (data-sky, data-fred) holds the one line `p#planSkyL.pvs-l`; wxDress (wxSkySet:
      item 87's masked .rwx-scene layer and fog; wxFred: item 98's looks, WX_WEAR, a clear night still; wxLoop) dresses it in place (the same
      sky and look keep their layers and fred; another cross-fades as on the card). fred always shows in the box (`#planSky>.rwx-fred
      {display:block}`, no container cut): the line keeps item 98's room beside him (padding-right var(--wxf) x 1.21 - 10 px) and wraps
      there (the time never split: 8:00 AM with a no-break space). Never FW.wxSky or .fw-wx (v9 has neither).
    - The line: "Thu 8:00 AM · Carmel · 61°": the ride's weekday and start (the ticket's own formats), the place's first part (the
      forecast's place, or the Where field's), and the forecast's temperature at the start (wxTempAt, the weather card's first number) in
      bold. Uppercase caps style. No explanation line (item 76).
    - Only a live forecast of this ride (wxLast under the current fetchWeather key, not a saved one from the cache, not typical weather)
      draws a sky and a number; otherwise (no place the lookup finds, no forecast, offline, a failing network with a saved forecast, a date
      over 10 days out) the box shows fred in his cap: data-fred 'clouds' (FW.WX_WEAR.clouds is [], so FW.bird with no wear, the cap), no
      sky, the line time · place. My decisions: a saved forecast is not shown as a live one (the box has no note line to say "saved"), and
      typical weather (a date 11+ days out) counts as no forecast (no lookup from the box for it).
    - The lookup (100.2): wxReq() (new) is the ride a lookup is for, taken out of fetchWeather unchanged (place, date, start, length, the
      picked place, the key), so Crunch and the box share one key. fetchWeather(quiet) is Crunch's lookup with a quiet mode for the box (its
      notes go to no element) and one lookup at a time (wxBusy: a Crunch during the box's lookup of the same ride waits for it and finds
      its forecast; if it failed, Crunch tries again and says so). The box asks (skyBoxFetch) when Plan opens: at boot, on the Plan tab, the
      app back in front (visibilitychange), the Plan sheet closed (updateSummaries: a changed ride), the results gone, a resize; never while
      the Plan sheet is open, offline (navigator.onLine false), with results shown, or for a forecast under an hour old (Crunch's rule);
      and a ride's key tried from the box is not tried again from there for 10 minutes (wxAutoRefresh's interval), success or not. So a
      Crunch after the box's lookup makes no request at all, and tab switches, the app coming back and a failing network make no storm.
    - After Crunch (100.3): a MutationObserver on #results' style, #runResults' hidden and #view-plan's data-ride sets the box's hidden from
      the computed display of the results (skyShown), before the next frame, so fred is once on the page in every frame; results gone (the
      sport changed, a new ride) bring it back. On the computer layout the box sits under the ticket in the Plan-a-ride column (column 3
      with the form) and is out whenever Results is shown beside it; with a scheduled ride's plan shown instead (Results hidden by its rule)
      it shows.
    - The crew `ul#planCrew.crew` after the footer in #view-plan: crewRender builds the day's five (li.crew-f, each a .crew-a spot with
      --bw and --fw-d, and a span.crew-n with names on), sizes from FW.box on the strip (--sw the five boxes' widths in bodies, --ch the
      tallest box's height), mounts each with fwMount (F.friend(i, {idp:'cw'+i+'-'}), key crew:<i>, {cls:'fw-vm0'}). Widths by container
      query units (100cqw less the four 8 px gaps), a vw fallback; the svg top-aligned in a box of --ch, so feet and names line up. With
      names on, a slot is at least its name's width and the row wraps (flex-wrap): at 150% and 200% text the five go to two rows, one body
      size, nothing cut or overlapping. crewSoon runs it after settings change (renderProfileRows: a tap, a sync, a restore), on the Plan
      tab, an app open and the app back in front (a new day's five).
    - The room (crewFit): the crew's bottom on the screen at the end of the scroll against the highest of the tab bar and a fixed or sticky
      bar over it (#planBar, #planSaved); under 8 px it is hidden (U.dataset.room keeps the gap). Run by a ResizeObserver on #view-plan, the
      tab bar, #planBar and #planSaved and on resize (text size, a phone turned, a bar coming or going), never on scroll. Measured: 33-46 px
      at 320-430 px wide, 100-200% text; after "Saved to Journal" on a phone (#planSaved fixed over the page end, no padding for it on
      main) it can be under 8: left out then.
    - Settings: rows prowBtn-crewshow and prowBtn-crewnames in #pgB-fw (data-kw for search), drawn by renderProfileRows with
      worldMotion's switch line (crewShow on unless false, crewNames only when true), each tap saves and calls crewRender.
    - Print: no crew, no sky or fred in the box (q87's print rule covers the box as .r-wx), the line's room and feather off. Forced
      colours: item 97's spot rule hides fred's and the crew's drawings; the box's sky and fog out too (#planSky only), the crew's art
      boxes collapsed, the box's edge kept.
  - My decisions (beyond the list): the box carries .r-wx so item 87's load-time sky loops stay inside the motion audit's ON_LOAD_OK
    entry ('.r-wx .rwx-scene': the living sky keeps its loops, rule b) and the card's feather and print rules reach it; aria-label "Ride
    forecast" (a label, not an explanation line); the box shows fred at every width (its line wraps beside him) rather than item 98's
    305 px cut, which was sized for the card's big temperature; a crew turned off keeps no art (its spots emptied); the names list is a
    ul labelled "The crew" only while names show.
  - Tests (app): tests/engine/crew.test.mjs in npm test (5 tests: CREW_NAMES against the list and FW.FRIENDS' length; crewDay by the local
    date at any clock time and across daylight saving; five a day, 5 in 19, every 3-4 days, never two running, never both Robs, over 3000
    days; the same five all day and another the next).
  - Kit: lib/screens.mjs: 14 screens (needs '#planSky' or '#planCrew', skipped on main), each checked on a screenshot: plan-sky-sun, -rain,
    -snow (?sky=), -night (start 8 pm: no sky, fred in his vest), -none (no forecast), -noplace (the place search finds nothing), -offline
    (offline before Plan opens again), -run (graphite, rain); plan-crew and plan-crew-names (scrolled to the end above the tab bar),
    plan-crew-names-320-200 (the row wraps) and plan-crew-names-430-150; desktop-plan-sky (the box under the ticket) and
    desktop-plan-sky-results (Results beside it, the box out). A screen may carry its own route (tried before the kit's). No new @keyframes
    (the motion audit needs no entry: the crew's loops are the bundle's, run in .fwm.fwm-go; the box's sky in .r-wx .rwx-scene). q100/
    q100.test.mjs (sections cache, place, looks, nofc, fetch, once, desk, crew, motion, room, theme, switch, names, sync, backup, media,
    fit, main; a hooked copy logs every lookup from the main script's first line). q100/mut100.mjs: 40 mutants. runkit.sh runs the item
    tests in item order (q100 after q99).
  - Kit changes the new screens needed: q97 'still' LATER allows item 100's spots (#planSky, #planCrew) and crewRender on a page that has
    it, and q97 'switch' expects the fred world group's rows to be Animate the world then item 100's two (on such a page); q98 'once'
    (none): with no results up, the only fred on the page is the sky box's (on a page that has it; none before item 100); budgets: the
    paused-scene self-test hides plan-before's own art (now the box and crew), and the Reduce Motion and gate-shut self-tests accept the
    walk's second, correct failure there (the screen's own fwMount calls refused as "not opened as the walk opens a screen"); layout: a
    sticky bar the page scrolls (no scroller between it and the page) that is not stuck (scrolled to its own place: the Crunch bar at
    the end of a long Plan, under the header, on plan-crew-names-320-200 at 320 and 390 px) is page content, not a floating layer, so
    the header over it is not an overlap of two tap targets. A first version without the "page scrolls" part also took a sheet's
    sticky title bar for page content (settings-profile-weigh-in: Done over the name field, a new failure in the full 390 px pass); with
    it the full pass is clean on the item page and on main's.
  - q100's sync and backup checks first passed a mutant that dropped crewSoon from the settings line (renderProfileRows): the test's
    own tab taps and app-open nudges redrew the crew. They now wait for the value to arrive in the page's settings, then read the
    crew with nothing else happening (sync: B and A on Plan; backup: before the Plan tab); the mutant fails 3.
  - Runs on fred100/null.html (q100-front b7b8f1b + f639375, v124), main page fred/null.html (8c66750, v123), Mac Studio, one at a time
    (probe100/b100/runs.sh, logs and summary.txt in probe100/b100/runs/; load 3-6 from other work):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (114 checks)` (137 s); on main's page as the item page
      `FAIL 26`; mut100: all 40 mutants FAIL (probe100/w/mut100.log, per-mutant logs probe100/mut100-<name>/q100.log; nosync after the
      fix above, `FAIL 3`).
    - q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (957 s).
    - q98 in parts (main second): `OK (253 checks)` (after the once fix; before it `FAIL 9`, all the sky box's fred counted as a stray),
      `OK (49)`, `OK (21)`.
    - q97 (main second) `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)` (after the switch fix; before it
      `FAIL 1`, the group's three rows).
    - motion on the 14 new screens `OK: motion audit: Reduce Motion still on 14 screens, nothing moves before a tap (0 first loads + every
      screen), only transform / opacity / bar widths animate (27 checks)`; no new @keyframes.
    - budgets on the new screens and plan-before `OK: fred world budgets: 15 screens (15 with fred world art) ... (host reference
      1.06-1.51 ms, quiet at most 1.8) ... (62 checks)` (after the self-test fixes; before them `FAIL 3`, the three self-tests, every real
      rule ok): most FW nodes 609 (desktop-plan-sky-results), most running 13 (plan-sky-sun), costliest frame 1.35 ms at 6x
      (plan-sky-rain), slowest fwMount 14.2 ms at 6x; plan-before 469 nodes in 6 spots, 7 running.
    - smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`; inventory `OK: inventory nothing removed (7 checks)` (allow.json
      unchanged: item 100 only adds).
    - contrast on the new screens `OK: contrast AA on 14 screens, no new solid colour blocks (0 known on main) (54 checks)`.
    - layout on the new screens: 320 px `OK` (12 screens x 3 text sizes, 32 opened), 390 px `OK` (14 x 3, 38 opened); the whole 390 px pass
      `OK: ... 159 screens (469 opened), no new failures, 38 known on main` on the item page and `145 screens (431 opened), 14 skipped
      (needs #planSky, #planCrew), no new failures, 38 known on main` on main's.
    - npm test in wt-q100: 1829 tests, 1782 pass, 0 fail, 47 todo (crew.test.mjs's 5 among them).
    The whole kit (runkit.sh) is the kit step's.
  - Open: Mark's decisions on the v9 boots (#B0343A against "red is warnings only") and on the crew on the run's graphite (provisional:
    left out); docs/LEGAL.md "Crew likenesses" waits for each person's consent date and scope (probe100/legal-crew-draft.md): item 100
    cannot merge before it. Not checked: a real VoiceOver on the names list; a real phone's Dynamic Type (the kit's text sizes are a
    root font size).
- Build check round 1 (the acceptance checkers on the build, b7b8f1b + f639375: 19 problems, 7 in the app (look 2, data 5), 12 in
  q100 (tests lens); every one reproduced on fred100/null.html with the checkers' probes (probe100/check1-look, check1-data,
  check1-tests); all real, all fixed; cache still v124, no bundle change).
  - App (wt-q100 index.html):
    - The box keeps a live forecast it has (medium, look): after Save to Journal, + New ride or a day changed and back, planReset or the
      new key dropped the shared forecast and the box's own 10-minute block (stamped by its successful lookup) stopped it asking again:
      the cap for a ride with a forecast. Now the box keeps its own copy of each live forecast it sees this session (SKY_KEPT, by ride
      key; read while results are up too, so Crunch's own lookup is kept for after Save), shown while under an hour old (Crunch's
      WX_MAX_AGE), and skyBoxFetch asks nothing while a copy is fresh. No request, no cap-then-sky flicker. The shared state (wxLast,
      wxAccepted, wxKey, #tempF) is not touched from the copy, so Crunch after Save still looks up as main does.
    - The box's late lookup no longer writes another ride's forecast (medium, data): fetchWeather gives each lookup a record
      ({key, p, quiet}) and wxLookup's gone() drops a quiet lookup's answer (success, cache fallback and failure: returns null, writes
      nothing) when the ride changed (wxReq's key) or the record is no longer wxBusy (a Crunch took over, or it gave up).
    - A hung lookup holds nothing (medium, data): a Crunch waits on the box's lookup of the same ride at most WX_WAIT_MS 4 s, then looks
      up itself (its record replaces the box's, so the box's late answer is dropped); the box's own lookup gives up after WX_QUIET_MS 15 s
      (skyBoxFetch.p clears, that ride's try counts as failed: 10 minutes). On the checkers' hang probe Crunch shows results 4.1 s after the
      tap (it was "Crunching..." past 15 s; main 0.16 s, which makes no lookup before Crunch). 4 s is above a normal lookup (the q100 wait
      case is two 1.2 s answers in turn) and short enough not to read as stuck.
    - The ride changed during the box's lookup (low, data): skyBoxFetch's settle calls skySoon (the ride as it is now: its own lookup if
      due) instead of only drawing; an overtaken try (null) clears its 10-minute stamp, since it did not fail, so a ride the rider returns
      to is asked again. The key check, the hour rule and the 10 minutes after a real failure keep it from looping.
    - Offline is the cap (low, data): skyLive returns nothing while navigator.onLine is false, and the window's offline and online events
      redraw the box (online: the sky back, a lookup if due). Spec 100.2 is followed as written; the forecast in hand stays in memory and
      comes back with the network.
    - The line's room only beside fred (low, look): the padding-right on #planSky .pvs-l became a right float of fred's size
      (.pvs-l::before: width as the old padding, height fred's box from the box's top), so the rows under him use the box's width, and the
      place is one inline-block piece (.pvs-p, at most the line's width), so a place too long for the room beside fred goes under him
      whole ("INDIANAPOLIS", "MECHANICSBURG" at 320 px 150/200% and 390 px 200%). overflow-wrap:break-word alone was tried and still split
      the word beside the float (Chrome breaks before it moves a line past a float); hyphens were not wanted ("INDIANAP-OLIS" beside him
      is the same problem). Print hides the float (fred is not printed).
    - An old backup without the crew switches keeps this device's (low, data): restoreAll keeps crewShow / crewNames when the file has no
      key for them, as it keeps the rider, birthday and gender (the value does not change, so nothing is stamped or synced). The Build
      note and q100 'backup' said "gives the defaults, as worldMotion": that was the build's reading, now changed. worldMotion itself is
      left as item 97 made it (a backup without it gives the default); making it keep this device's too is a one-line follow-up for Mark
      to decide, not done here.
  - Kit (q100/q100.test.mjs, 155 checks, was 114): new sections keep (a day and back, Crunch then Save, + New ride on the computer
    layout, offline after live then online) and race (the late lookup answered and failing, then recrunchQuiet: wxKey, wxLast and the
    card stay the Crunched ride's; the hung lookup: results within 8 s; the ride changed during the lookup: its forecast with nothing
    else; back to the first ride: asked again). Tightened: place (the outline in the Settings box's colour), looks and nofc (the box's
    whole text is the line), nofc (a ride 15 days out: the cap and no request), fetch (a Crunch during a failing box lookup: a second place
    search and the note; the Plan sheet open, three start times: no request, one lookup after Done; the wait case now two 1.2 s answers),
    crew (a new day while the app stays open: the next day's five when it is back in front), motion (Journal and back, a resize and the
    app back in front: nothing moves, the same six svg nodes), room (the footer's link shown and the element at its own centre at every
    size; at the edge, 4 px of room: left out, 9 px: shown and at least 8 px clear), theme (the run sky's first stop within 4 of 26% of
    the sky's --wx-c in #34343C), names (each name on one line), sync (the Plan footer's Privacy link shows where sign-in is configured),
    backup (an old backup keeps names on and the crew off), media (print: no feather, no room), fit (Indianapolis and Mechanicsburg at
    320 / 390 px, 150 / 200%: no word over two rows; rows beside fred clear of him, judged by each row's middle against fred's foot: the
    big number's glyph box reaches 3 px above its line box). The HOOK also hands out wxKey.
  - mut100.mjs gains 22 mutants (c1-*): the app problems as the build had them (keep, offline, race, hang, slowchange, overtaken, backup,
    split), the checkers' 13 test mutants as they built them (room0, nofoot, typical, sheetopen, crunchnote, fredagain, crewredo,
    namebreak, runsky, note, edge, printfeather, daystale) and printroom (print keeps fred's room); tight, stale, hourold and print
    follow the changed source.
  - Runs on fred100/null.html (q100-front 891b7e0, v124), main page fred/null.html (8c66750), Mac Studio, one at a time (probe100/r1:
    runs.sh and runs2.sh, logs and summary.txt in r1/runs and r1/runs2):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (155 checks)` (208 s); on the build as the checkers had it
      (probe100/check1-tests/base, f639375) `FAIL 15`: the day and back, Save, + New ride, back online, the late lookup ok and failing,
      the hung lookup (20.1 s), the changed ride, both backups, print's room, four long-place fits.
    - mut100, the 22 new and the 4 changed mutants: all FAIL (probe100/r1/w/mut100.log, per-mutant logs probe100/r1/mut100-<name>/);
      the other 36 build unchanged from the new source (DRY) and guard sections that were only tightened.
    - q99 (main second) `OK (8650 checks)` (990 s); q98 in parts `OK (253)`, `OK (49)`, `OK (21)`; q97 `OK (128 checks)`.
    - motion on the 14 new screens `OK (27 checks)`; budgets on them and plan-before `OK (62 checks)`, host reference 1.16-1.42 ms;
      smoke `OK (14 checks)`; contrast `OK (54 checks)`; layout 320 px and 390 px on the new screens `OK`; inventory `OK (7 checks)`;
      npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo. The probes: check1-data p-fetch (counts, offline, slowchange, race-ok,
      race-fail, hang) all ok, hang 4.1 s (main 0.16 s); check1-look flip and aftersave (phone, desk) live with no new request;
      probe100/r1/words.mjs (3 places x 4 widths x 3 text sizes) no word split, no row beside fred over him.
  - Open as before: Mark on the v9 boots and on the crew on graphite (provisional), docs/LEGAL.md "Crew likenesses" (consent dates and
    scope from Mark) before merge; and now whether worldMotion should also survive an old backup as the crew switches do.
- Build check round 2 (the acceptance checkers on round 1, 891b7e0: 13 problems, 5 in the app (look 3, data 2), 8 in q100 (tests
  lens); each reproduced first (the checkers' probes check2-data p2-cache stale/stalestuck and p2-slow box on 891b7e0, probe100/r2
  repro-*.txt; check2-look's places and wordfix; their c2t mutants); all real, all fixed; cache still v124, no bundle change).
  - App (wt-q100 index.html):
    - A place of several words no longer drops under fred whole (medium, look): round 1's one piece per place (.pvs-p) left the rows
      beside fred empty after "THU 8:00 AM ·" and the box taller (Salt Lake City 149 px at 320 px 150%, Colorado Springs 176 / 196 px,
      Rancho Santa Margarita 138 px), and a row could start with the dot. Now each word of the place is its own piece (a word too long
      for the room beside fred still goes under him whole: Indianapolis, Mechanicsburg) and each dot is held to the word before it: the
      separators are a no-break space and the dot ("8:00 AM ·"), and the place's last dot sits inside its last word's piece, because
      Chrome breaks after an inline-block whatever follows it (a no-break space after the piece still let "· 61°" start a row: probe100/r2
      words2.mjs, 5 of 84 cases, before the dot went inside). The same boxes are now 117, 117, 146 and 116 px; 7 places x 4 widths x 3
      text sizes: no row starting with a dot, no word split, nothing beside fred over him (r2/words2-new.txt).
    - The crew has a size cap (low, look): a slot is min(its share of the column, 76 px a body), with the vw fallback capped the same,
      so a tablet or a phone turned keeps a large phone's size (76 px, Rob 80.5 px, the crew 115 px tall at 768 x 1024, 1024 x 768 and
      844 x 390; it was 129 px a friend, 196 px tall) and the row is centred (justify-content was already center). 76 px is about the
      430 px phone's 72 px; fred in the box is 88 px.
    - Print drops the box's minimum height (low, look): #planSky{min-height:0!important} beside the print rule that hides fred's room,
      as item 98 does for the card: the box prints as its line and padding (52 px, was 114 px).
    - The box's failed lookup writes nothing (medium, data): wxLookup's catch returns false for a quiet lookup (after the gone() check)
      with no cache fallback and no nulling. Round 1 let it take the saved copy into the shared state (wxKey, wxAccepted, wxLast.stale):
      with the network back, Crunch then made no request and showed "Saved forecast from 10 min ago", and the box (which never shows a
      saved copy) kept the cap until that copy was an hour old. Crunch now looks up as main does and falls back on the cache itself; the
      box's normal 10 minutes apply. With that, skyLive also needs the shared forecast to be under an hour old (!wxOld(), as its kept
      copies are): a failed relookup of an hour-old forecast no longer replaces it, so without the rule the box would show it as live.
    - Slow weather.gov (medium, data): nwsWBGT gives up after 8 s (an AbortController, as the place search's 8 s; its catch already
      keeps the estimated WBGT), so Open-Meteo's speed sets a lookup's length, for Crunch too (main has no limit: a slow NDFD held
      Crunch 18 s on the checkers' probe; it is now 8 s at most and the estimate, which main uses whenever NDFD fails). A Crunch waiting
      on the box's lookup of the same ride now waits 4 s (WX_WAIT_MS) only for a lookup that has no forecast yet (hung: then it looks up
      itself); once the box's lookup has its forecast (own.fc, set when Open-Meteo answers) Crunch waits for its end (weather.gov's 8 s at
      most), so no second lookup. And a late answer is no longer dropped just because the box stopped waiting (WX_QUIET_MS 15 s still
      frees the box to ask another ride): gone() asks whether another lookup started since (wxLatest, the last one started) or the ride
      changed, not whether it is still wxBusy, and a quiet success draws the box (skySoon). On the checkers' p2-slow: the box live at
      ~8 s with the estimate (was the cap for 10 minutes); Crunch tapped at 3 s with NDFD at 18 s: results 5.0 s after the tap with 3
      requests (was 22.1 s, 6; main 18.2 s, 3); NDFD at 6 s, Crunch at 1 s: 5.0 s, 3 (was 10.2 s, 6; main 6.2 s, 3).
  - Kit (q100/q100.test.mjs, 249 checks, was 155): looks (the line in the caps style, uppercase; painted over the sky: the running
    animations held, each row of the line shot shown and hidden must differ; rain and snow: the box's sky runs item 87's loops, rwx-fall /
    rwx-snow), nofc (the box's failing lookup takes nothing in, wxLast and wxKey empty; Crunch on the failing network falls back on the
    saved copy itself, as main; the sport changed with that saved copy in hand under the same key: the cap; a forecast now over an hour
    old whose relookup fails: the cap), fetch (#wxOut hidden during the box's lookup, after its failure and when Plan opens; weather.gov
    at 18 s: the box live within 12 s with the estimate, one request of each kind; Crunch during the box's wait on weather.gov at 6 s and
    18 s: one request of each kind, results under 7.5 / 8 s), keep (a saved forecast, the boot lookup failing, the network back: Crunch
    makes a place search and a forecast request, no "Saved forecast"; no Crunch: 10 minutes on, the box live), race (#wxOut hidden during
    the hung lookup; Crunch's own place search 3.8-5 s after the tap, by the HOOK's performance.now() stamps, results within 8 s still
    the outer bound; the box's lookup hung for good and the start changed at ~2 s: live for 9:00 within 21 s with one place search and one
    forecast; the box's forecast answering at 17 s, the ride the same: taken, no second lookup), room (768 x 1024, 1024 x 768, 844 x 390:
    each friend at most 76 px a body, the crew no taller, the row centred, shown at 768), theme (on the run: ticket, box, then the Carry
    box and Settings, in the page and on the screen; the line painted on graphite), names (the accessibility tree exactly `- list "The
    crew":` and the five listitems; each .crew-a aria-hidden="true"), media (print: the box at most its line, padding and border + 2
    px), fit (each of 3 widths x 2 text sizes opened once, six places: the three of round 1 and Salt Lake City, San Francisco, Rancho
    Santa Margarita; no row beside fred left empty or short of a word that would fit there, no row starting with a dot). The HOOK also
    stamps each request (window.__q100t).
  - mut100.mjs gains 18 mutants (c2-*): the app problems as round 1 had them (words, dot, crewcap, printh, stale, nwsbound, wait4,
    latedrop) and hourlive (the new hour rule), and the checkers' test mutants (zline, quietout, quietms, skystill, wait65, runorder,
    label, caps) and ariaart (their probe showed no AX change; the attribute check catches it); equal, print, explain, stale, c1-typical,
    c1-race and c1-hang follow the changed source.
  - Not done: the contrast audit's own "is the text painted" step (the checkers' second suggestion for zline): with no shown/hidden
    difference it judges the line boxes' pixels, so text drawn under a layer reads as fine there; making that a failure touches every
    screen of the audit and wants its own run on main; q100's painted checks hold the box's line meanwhile.
  - Runs on fred100/null.html (q100-front 0137d7a, v124), main page fred/null.html (8c66750), Mac Studio, one at a time (probe100/r2:
    runs.sh, logs and summary.txt in r2/runs):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (249 checks)` (289 s); on round 1's build (r2/base,
      891b7e0) `FAIL 26`: the box's failing lookup takes the saved copy, Crunch with weather.gov slow (6 s, 18 s), the box with weather.gov
      at 18 s, the saved copy and the network back (Crunch and box), the late answer, the three big screens, print's height, and the
      places of several words.
    - mut100, all 80 (the 40 of the build, the 22 of round 1, the 18 new): all FAIL (2226 s; r2/w/mut100.log, per-mutant logs
      r2/mut100-<name>/).
    - q99 (main second) `OK (8650 checks)` (959 s); q98 in parts `OK (253)`, `OK (49)`, `OK (21)`; q97 `OK (128 checks)`.
    - motion on the 14 new screens `OK (27 checks)`; budgets `OK (62 checks)`, host reference 1.14-1.72 ms, no host-busy line; smoke
      `OK (14 checks)`; contrast `OK (54 checks)`; layout 320 px and 390 px on the new screens `OK`; inventory `OK (7 checks)`; npm test
      in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo. The checkers' probes on the new page: p2-cache stale and stalestuck ok (Crunch
      makes 1 geo + 1 forecast + 1 NWS request, no note; the box live at 11 minutes), p2-slow box ok (live by 14 s, the estimate),
      crunch 5.0 s with 3 requests (both NDFD timings); r2/words2.mjs 84 of 84 ok.
  - Open as before: Mark on the v9 boots and on the crew on graphite (provisional), docs/LEGAL.md "Crew likenesses" (consent dates and
    scope from Mark) before merge, whether worldMotion should also survive an old backup; and now the weather.gov limit (8 s, then the
    estimate) applies to Crunch too, a change from main Mark may want to know of.
- Review round 3 (the reviewers on 0137d7a: 9 confirmed findings, 3 in the app (state 1, a11y 1, perf 1), 6 in q100 (tests lens); each
  reproduced first (the app ones by the new checks on the unfixed page, probe100/rv3/base/null.html sha1 ebc5aaa1: `FAIL 4`,
  rv3/base-new.log; the test ones by the reviewers' mutants passing the old q100, rv3-tests/logs, and now built into mut100); all fixed;
  cache still v124, no bundle change).
  - App (wt-q100 index.html, c894d7b):
    - A saved forecast is no live one for the box (low, state): after Crunch fell back on the cached copy (a failing network or offline,
      main's fallback, kept), the network back and the results taken away with the key unchanged (a timed run), skyBoxFetch counted the
      saved copy as a forecast in hand (`wxAccepted && wxKey===R.key && !wxOld()`) while skyLive refused it as stale: the cap with no
      request until the copy was an hour old (reviewers' p8: about 40 minutes online). Now the box counts only a live shared forecast
      (not stale, not typical), and fetchWeather lets the quiet lookup past a saved or typical copy; a Crunch tapped while that lookup is
      out waits for it as for any other (wxBusy), else it would take the saved copy under results the lookup then replaces. A success
      replaces the saved copy in the shared state (the box asks only with no results up); a failure writes nothing and stamps the
      10 minutes, as before. Crunch alone is unchanged from main (a saved copy under an hour old is still in hand for it). One
      reviewer read the item's "the same hour-old rule as Crunch" as covering this; two did not, and round 2 counted the same symptom
      a defect ("the box's normal 10 minutes apply"), so it is fixed.
    - The box named for the session (low, a11y): `aria-label="Ride forecast"` was fixed in the HTML, so on the run VoiceOver heard a ride
      word the screen no longer showed. runApply (boot, a sport change, a synced change) now sets "Run forecast" or "Ride forecast",
      beside the other words it relabels (q47); the HTML keeps "Ride forecast" for the first paint.
    - The line kept in place (low, perf): skyBoxRender's guard compared `P.innerHTML` with a string holding U+00A0, which innerHTML
      writes back as `&nbsp;` (and esc's `&#39;` as `'`), so every render (each Plan open, visibilitychange, resize, online) replaced the
      line: a selection on it lost (cut short on WebKit), a screen reader's place rebuilt, a refit queued. It now compares against the
      last string written (`P._l`).
  - Kit (q100/q100.test.mjs, 276 checks, was 249):
    - keep: a forecast saved earlier, Crunch taking it in on a failing network, the network back, the sport to a timed run: no request
      inside the 10 minutes, then one place search and one forecast, the box live, wxLast.stale empty, wxKey the ride's.
    - theme: the box's accessible name on the run exactly `- region "Run forecast":`, back on the ride `- region "Ride forecast":`.
    - fetch: a MutationObserver on #planSkyL across 8 tab switches, then the app back in front, online and a resize with a selection on
      the line: 0 writes and the selection kept (the unfixed page: 9 writes, the selection empty).
    - backup (the file's own values; one restored file never held crewShow): a backup made with crewShow false carries it, and restored on
      a device with the crew on turns it off (no crew, no art, settings and storage false, the switch aria-pressed false); the same for
      crewNames (names gone).
    - fetch, the failing network: the box's stamp set (absolute) to 20 s short of the 10 minutes: no request; just past them: one place
      search (any retry under about 9 min 40 s now fails; before, anything from about 20 s passed).
    - race, hung for good: the new ride's place search 14-16.5 s after the box's first, by the HOOK's stamps (15006 ms), beside the old
      21 s outer bound; fetch: a Crunch 7 s after the box's place search with weather.gov at 18 s takes the box's lookup (one request of
      each kind, results within 3 s: 1079 ms; a 6 s give-up makes 2 of each and 8.1 s).
    - fetch, weather.gov at 18 s: the box live 7.5-9.5 s after the weather.gov request (the page's own clock: a MutationObserver on
      data-wx against the HOOK's stamp; 8016 ms), and a Crunch 3 s into that wait done within 6.5 s (was 8; 4951 ms). The line now
      prints what it measured instead of "8 s at most".
    - motion: after the settle, "Show their names" on and then off (Settings and back): nothing in #view-plan moves for 1.5 s and the six
      svg nodes (fred and the five) are the same ones; sync: B's five svg nodes kept when A's names arrive.
    - room: the 12 sizes now on the page with sign-in configured (SYNCED, signed out, its own Backend: privInit shows Privacy from the
      boot, its own 44 px row under the science link), each checking Privacy shown and the element at its own centre, and the crew's
      room measured with it there; one Firebase-off size (390 x 844, 100%) keeps the null page (no Privacy, as main). sync: Privacy in the
      middle of the screen and the element at its own centre (it sat under the tab bar at the page's top, so the check scrolls it in).
      A reviewer noted the layout audit's 'privacy' screen (kitcloud.html, at every width and text size) already fails rv-mut-priv320
      at 320 px; q100 now holds its own QA line too.
  - mut100.mjs gains 15 mutants (r3-*): savedbox and savedfw (the box's guard, fetchWeather's early return, each as the branch had it),
    label, linehtml, bkshow and bknames (a restore keeping this device's value over the file's), retry60 and retry9, quiet6 and quiet12,
    nws10 and nws65, namesredo (the names in crewRender's key), priv320 and privcover (the crew pulled 44 px over a shown Privacy);
    hourold follows the changed guard; 95 in all.
  - Runs on fred100/null.html (q100-front c894d7b, v124, sha1 5a8ace92), main page fred/null.html (8c66750), Mac Studio, one at a time
    (probe100/rv3: runs.sh, logs and summary.txt in rv3/runs):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (276 checks)` (318 s); the new checks on the unfixed page
      (rv3/base) `FAIL 4`: the line rewritten (9 writes, the selection lost), the saved copy and the network back (no request, the cap),
      the run's label, and the sync Privacy check as first written (it measured Privacy under the tab bar: now scrolled to the middle).
    - mut100, all 95: all FAIL (3154 s; rv3/w/mut100.log, per-mutant logs rv3/mut100-<name>/): r3-savedbox 1, r3-savedfw 1, r3-label 1,
      r3-linehtml 1 (9 writes), r3-bkshow 1, r3-bknames 3 (the old restore checks catch it too), r3-retry60 1, r3-retry9 1, r3-quiet6 2
      (the 7 s Crunch; the new ride asked 6006 ms after), r3-quiet12 1 (12007 ms), r3-nws10 3 (10011 ms), r3-nws65 1 (6514 ms),
      r3-namesredo 3 (motion on and off, sync), r3-priv320 3 (320 px at each text size), r3-privcover 13; hourold, stale, c1-typical and
      c2-hourlive (on or beside the changed guards) FAIL as before; the rest as before, now against the room loop on the sign-in page.
    - q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (985 s); q98 in parts `OK (253
      checks)`, `OK (49)`, `OK (21)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
    - motion `OK: motion audit: Reduce Motion still on 14 screens ... (27 checks)`; budgets `OK: fred world budgets: 15 screens (15 with
      fred world art) ... (host reference 1.1-1.41 ms, quiet at most 1.8) ... (62 checks)`, no host busy line outside its self-tests;
      smoke `OK (14 checks)`; contrast `OK: contrast AA on 14 screens ... (54 checks)`; layout 320 px and 390 px on the new screens `OK`;
      inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo; every inline
      script compiles (probe100/rv3/syn/syn.mjs: 5 scripts OK; a first try reused `ps` in runApply, caught there, renamed `sk`).
  - Open as before: Mark on the v9 boots and on the crew on graphite (provisional), docs/LEGAL.md "Crew likenesses" (consent dates and
    scope from Mark) before merge, whether worldMotion should also survive an old backup, the weather.gov limit for Crunch (a change
    from main); and now a Crunch tapped while the box's lookup is out with a saved copy in hand waits for that lookup (a small change
    to main's Crunch in that one state, as it already waits on the box's lookup otherwise).
- Review round 4 (the reviewers on c894d7b: 3 confirmed findings, 2 in the app (a11y 1, perf 1), 1 in q100 (tests lens); each
  reproduced first on the unfixed page (probe100/rv4/repro.mjs, repro-before.log; the new checks on probe100/rv4/base/null.html, sha1
  5a8ace92: `FAIL 11`, rv4/base-new.log); all fixed; cache still v124, no bundle change).
  - App (wt-q100 index.html, e7befd9):
    - Crunch landed past the results' top in WebKit (high, a11y): the box sits above the results and only the MutationObserver hid it,
      a microtask after the synchronous scrollIntoView in the Crunch handler, runCrunchResult and renderClothingOnly. WebKit has no
      scroll anchoring (CSS.supports('overflow-anchor','auto') false), so everything moved up by the box's height after the scroll: the
      results' top 118 px under the header at 390 px (184 at 320 px, 200%), the run's headline panel entirely under it; main lands 13 px
      below the header. Chromium's anchoring hid it from every audit. Now the observer's body is skySync(), also called in render,
      runCrunchResult and renderClothingOnly the moment the results show, before the scroll is measured (an opened saved plan goes
      through the Crunch handler, so it is covered); the observer stays for the paths that do not scroll. WebKit: ride, run and
      Clothing land at 13 px, scrollY 467 / 802 / 505, as main (rv4/repro-after.log).
    - The crew left out on every Face ID iPhone used as the installed app (high, perf): viewport-fit=cover and the standalone manifest
      give env(safe-area-inset-bottom) 34 px; nav.tabs pads by it (57 -> 91 px) but html's own inset padding sits inside its 100%
      height and adds no scroll room, so crewFit read 5 px (1-5 at larger text) and hid the crew; the build's 33-46 px were all taken
      at an inset of 0. Now .crew's bottom margin is env(safe-area-inset-bottom,0px): only while it shows (hidden is display none, the
      page then as main's), counted by crewFit (it unhides before measuring). With the real env() through CDP: 35-39 px, shown.
  - Kit (q100/q100.test.mjs, 289 checks, was 276):
    - land (new section): WebKit (playwright's webkit, the kit's open() with {browser}), dpr 2, a fresh Crunch on the ride, the run, Plan
      for Clothing (a full plan, render), the Clothing-only results (athlete A with the library emptied: renderClothingOnly,
      data-wear-only 1) and the ride at 320 x 568 / 200%: the box shown before, out after, the results' top within 2 px of main's under
      the header (main opened the same way; 13 at every size). WebKit's "Not allowed to load local resource" console lines for a file
      page's own files are dropped from that section's errors only. The unfixed page: -118 x4, -184.
    - room: the home indicator's inset through CDP Emulation.setSafeAreaInsetsOverride {top 47, bottom 34} and a reload, at 375 x 812,
      390 x 844, 430 x 932 (17 px text), 375 and 430 (21 px), and 390 / 17 px on the sign-in page: env computes 34px (never vacuous),
      the tab bar 88 px or more, the crew shown and 8 px or more clear of it, the footer clear, no sideways scroll (35-39 px). Unfixed:
      room 5, 5, 5, 4, 1, 5, left out.
    - looks (the units gap: tempDisp is plain rounding in US units, so a box that skipped it passed all 276; the reviewers' mutant
      passed `OK (276 checks)`, rv4-tests/logs/metric.log): opened in metric with ?sky=sun the number is the US reading in C (16°, not
      61°) and the weather card's after Crunch; on a US page with the box live, Units to metric and back through Settings › Advanced ›
      Units (q98's steps, unitsTo): 61°, 16°, 61°, no new place search or forecast. The app was already right here.
  - mut100.mjs gains 7 mutants (rv4-*): land (the three skySync calls gone: the bug as it was), landride, landrun, landwear (each call
    alone), inset (the margin back to 0), metric (Math.round for tempDisp on the box's deg= line), unitsstale (the line written only for
    a new forecast object); 102 in all.
  - Runs on fred100/null.html (q100-front e7befd9, v124, sha1 1721fc38), main page fred/null.html (8c66750), Mac Studio, one at a time
    (probe100/rv4: runs.sh, logs and summary.txt in rv4/runs):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (289 checks)` (379 s).
    - mut100, the 7 new and the 3 on changed text (band and nowrap patch the .crew rule; boxstays skyShown, which skySync calls): all
      FAIL (244 s; rv4/w/mut100.log): rv4-land 5, rv4-landride 3 (the ride, Plan for Clothing, 320 px), rv4-landrun 1, rv4-landwear 1,
      rv4-inset 6, rv4-metric 2 (the metric open and the switch), rv4-unitsstale 1 (61°, 61°, 61°), band 1, nowrap 1, boxstays 3. No
      other mutant patches a changed line, so the full 95 were not rerun.
    - q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (961 s); q98 in parts `OK (253
      checks)`, `OK (49)`, `OK (21)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
    - motion `OK: motion audit: Reduce Motion still on 14 screens ... (27 checks)`; budgets `OK: fred world budgets: 15 screens (15 with
      fred world art) ... (host reference 1.15-1.55 ms, quiet at most 1.8) ... (62 checks)`, no host busy line outside its self-tests;
      smoke `OK (14 checks)`; contrast `OK: contrast AA on 14 screens ... (54 checks)`; layout 320 px and 390 px on the new screens `OK`;
      inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo; every inline
      script compiles (probe100/rv3/syn/syn.mjs: 5 scripts OK).
  - Open as before (round 3's list, unchanged).
- Review round 5 (the reviewers on e7befd9: 2 confirmed findings, 1 in the app (a11y), 1 in q100 (tests lens); each reproduced first:
  the new fit cases on the unfixed page fred100/null.html sha1 1721fc38 `FAIL 12` (probe100/rv5/head-fit.log), the new trigger
  checks pass there and fail on their mutants (rv5/head-fetchnofc.log, rv5/pre-*.log); cache still v124, no bundle change).
  - App (wt-q100 index.html, 5f58e13):
    - The time broken past 200% text (low; the reviewers rated it medium, the skeptics low): the weekday and "8:00 AM ·" were plain
      text on #planSky .pvs-l, whose overflow-wrap:anywhere broke them in the room beside fred whenever they did not fit there. The root
      is the iPhone text size, uncapped (html{font:-apple-system-body}); Larger Text AX3-AX5 (40, 47, 53 px) on a 320 pt screen gave
      "12:30 PM / · CARMEL ·" (40 px), "8:00 A / M · CARMEL ·" (47 px), "8:00 A / M · / CARMEL ·" (53 px), in WebKit and Chromium, and a
      375 px screen at 53 px with 12:30 started a row with the dot. Now skyBoxRender builds the line from groups (the weekday and time,
      the place's words): every part an inline-block .pvs-p piece with its dot inside the piece before it (Chrome breaks after an
      inline-block whatever follows), so a piece that does not fit beside fred goes under him whole; overflow-wrap:anywhere stays on
      the line as the last resort for a piece wider than the box. The line's text is unchanged ("Thu 8:00 AM · Carmel · 61°"). The
      reviewers' Safari page-zoom widths (183-214 CSS px) are under the 320 px floor and not counted; the same change covers them.
  - Kit (q100/q100.test.mjs, 305 checks, was 289):
    - fit: the line's measure is one function (fitOf); new cases at 320 px with 40, 47 and 53 px roots, 8:00 and 12:30, and 375 px /
      53 px / 12:30, in Chromium and in WebKit (14): the time on one row with its dot in the same unit, no word over two rows, no row
      starting with a dot, the rows beside fred clear of him, inside the box. Unfixed: FAIL 12 (40 px with 8:00 held in both engines).
    - fetch: the app back in front with the forecast over an hour old: a real hidden-then-visible pair (visibilityState and hidden
      overridden) and nothing else, the second lookup answered 1.2 s late and cold and wet: the cap at once, one more place search and
      one more forecast, the box live with the new number (61° then 41°). Every other check that wanted a new box lookup got it from a
      tab tap, so a page without skySoon in the app-back-in-front listener passed all 289.
    - nofc: opened offline (the cap, no request), then setOffline(false) and the online event alone: one place search, one forecast,
      the box live (103 ms). The only other online check had the forecast in hand, so a plain redraw passed it.
  - mut100.mjs gains 4 mutants (rv5-*): visbox (skySoon gone from the visibilitychange listener, crewSoon kept), onlinerender (online
    -> skyBoxRender), onlinenone (no online listener), wrap (the line as it was: weekday and time plain text); explain, c2-words and
    c2-dot rewritten on the new line (c2-dot: every dot outside its piece); 106 in all.
  - Runs on fred100/null.html (q100-front 5f58e13, v124, sha1 872f3161), main page fred/null.html (8c66750), Mac Studio, one at a time
    (probe100/rv5: runs.sh, logs and summary.txt in rv5/runs):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (305 checks)` (411 s).
    - mut100, the 4 new, the 3 on changed text and the 2 other fit mutants (fitOf moved): all FAIL (443 s; rv5/w/mut100.log):
      rv5-visbox 1, rv5-onlinerender 1, rv5-onlinenone 1, rv5-wrap 12, explain 15, c2-words 29, c2-dot 17, tight 42, c1-split 17. No
      other mutant patches a changed line, so the full 106 were not rerun.
    - q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (958 s); q98 in parts `OK (253
      checks)`, `OK (49)`, `OK (21)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
    - motion `OK: motion audit: Reduce Motion still on 14 screens ... (27 checks)`; budgets `OK: fred world budgets: 15 screens (15 with
      fred world art) ... (host reference 1.12-1.42 ms, quiet at most 1.8) ... (62 checks)`, no host busy line outside its self-tests;
      smoke `OK (14 checks)`; contrast `OK: contrast AA on 14 screens ... (54 checks)`; layout 320 px and 390 px on the new screens `OK`;
      inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo; every inline
      script compiles (probe100/rv3/syn/syn.mjs: 5 scripts OK).
  - Open as before (round 3's list, unchanged).
- Review round 6 (the reviewers on 5f58e13: 3 confirmed findings, 2 in the app (state, perf), 1 in q100 (tests lens); each reproduced
  first: the new checks on the unfixed page (a copy of fred100/null.html sha1 872f3161 in probe100/rv6/page0) `FAIL 2` (probe100/rv6/
  pre.log: the slow case 9122 ms with 2 place searches, 2 forecasts and 2 weather.gov requests; the saved-copy case not done in 12 s,
  a second place search hung), the new switch checks pass there and fail on their mutant; cache still v124, no bundle change).
  - App (wt-q100 index.html, db59e7a):
    - A Crunch on the box's slow lookup (medium-low; the skeptics 2 real, 1 refuted as the price of the 4 s rule): fetchWeather gave
      up on the box's lookup of the same ride 4 s after the tap whenever it had no forecast yet, and wxLookup's gone() then dropped
      that lookup's answer (a newer lookup had started). On a slow signal (2.5 s a request, Crunch 0.5 s after the box's place search)
      the box's forecast came half a second after Crunch gave up: Crunch made its own lookup, every request twice, 9.4 s against
      main's 5.4 s (and if that second place search failed, "Couldn't get the forecast" with a good forecast thrown away). The 4 s now
      count from the tap and from the lookup's last answer, whichever is later (wxHung; the record stamped `at` when it starts and
      when the place search answers): a lookup still answering is followed to its end (4.5 s, one request of each kind), a hung one
      still frees Crunch 4 s after its last answer (the race case's own place search 3.8-5 s after the tap, unchanged). A lookup
      slower than 4 s a request still counts as hung, as decided.
    - A saved forecast no longer made Crunch instant (medium-low; 2 real, 1 refuted as round 3's recorded change): with a saved copy
      in hand (Crunch fell back on it), the results taken away by the sport (a timed run, the same key) and the box's lookup out on a
      stalled signal, a Crunch waited the 4 s and then made a lookup of its own, which nothing bounds: "Crunching..." until the
      browser gave up (main and round 2: at once, no request); at 6 s a request, 22 s and every request twice. Now, when the box's
      lookup hangs (the 4 s above) or fails and a saved copy of this ride under an hour old is in hand (main's own condition), Crunch
      takes that copy as main does, after first overtaking the box's lookup (wxLatest a new record, wxBusy let go), so its late
      answer writes nothing under the results: round 3's reason for the wait kept. With no saved copy, Crunch looks up itself as
      before (main's unbounded lookup, unchanged).
  - Kit (q100/q100.test.mjs, 312 checks, was 305):
    - fetch: each Open-Meteo request 2.5 s, weather.gov fast, Crunch 0.5 s after the box's place search: one request of each kind,
      results with the forecast under 6.5 s (4548 ms; unfixed 9122 ms, 2/2/2).
    - keep: round 3's saved-copy steps, then the signal stalled (requests held), Run, the box's 10 minutes over and its lookup out,
      Crunch 1 s later: done under 4.8 s (4059 ms) with no request of its own and "Saved forecast" on the run's results; the held
      requests then answered: the box's forecast request goes out and wxLast stays the saved copy, #tempF unchanged.
    - switch, sync, backup: both crew switches read as shown (swOf: aria-pressed and .on, which only renderProfileRows sets) after
      each tap (names on, crew off; crew on again), after the reload, on B once A's names arrive and on A once B's crew-off arrives,
      after a restore of a file with the names on onto a device with them off, and before each round 3 restore (on), so its "off"
      after is the file's. Before, the names switch was read only where the HTML's own aria-pressed="false" gave the answer: a page
      that never drew it passed all 305 checks.
  - mut100.mjs gains 3 mutants: r6-slowwait (the `at` stamp at the place search's answer gone: the 4 s from the tap alone),
    r6-savedhang (the saved-copy return gone), r6-nameswitch (['prowBtn-crewnames','crewNames'] dropped from renderProfileRows' list);
    c1-hang, c2-wait4 and c1-crunchnote rewritten on the new text (same bugs); 109 in all.
  - Runs on fred100/null.html (q100-front db59e7a, v124, sha1 f9444883), main page fred/null.html (8c66750), Mac Studio, one at a time
    (probe100/rv6: runs.sh, logs and summary.txt in rv6/runs):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (312 checks)` (428 s).
    - mut100, the 3 new, the 3 on changed text and nobusy (its line changed): all FAIL (593 s; rv6/w/mut100.log): r6-slowwait 1,
      r6-savedhang 1, r6-nameswitch 7, c1-hang 2, c2-wait4 2, c1-crunchnote 1, nobusy 6. No other mutant patches a changed line, so
      the full 109 were not rerun.
    - q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (975 s); q98 in parts `OK (253
      checks)`, `OK (49)`, `OK (21)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
    - motion `OK: motion audit: Reduce Motion still on 14 screens ... (27 checks)`; budgets `OK: fred world budgets: 15 screens (15 with
      fred world art) ... (host reference 1.08-1.37 ms, quiet at most 1.8) ... (62 checks)`, no host busy line outside its self-tests;
      smoke `OK (14 checks)`; contrast `OK: contrast AA on 14 screens ... (54 checks)`; layout 320 px and 390 px on the new screens `OK`;
      inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo; every inline
      script compiles (probe100/rv3/syn/syn.mjs: 5 scripts OK).
  - Open as before (round 3's list), with one change: round 3's "a Crunch tapped while the box's lookup is out with a saved copy in
    hand waits for that lookup" now waits 4 s at most on a stalled lookup, then shows the saved copy (main: at once).
- Review round 7 (the reviewers on db59e7a: 1 confirmed finding, in q100 (tests lens; the app was right, so no app change and no app
  commit this round); reproduced first: the reviewers' mutant (crewRender's aria line moved into its build block) passed the full q100
  `OK (312 checks)`, the same as the page; cache still v124, no bundle change).
  - The crew list's accessibility tree read only at load (medium by the finder, a test gap by all three skeptics): the one read of
    #planCrew's accessibility state was the 'names' section's, on pages opened with the names already set. crewRender sets the list's
    aria-hidden / aria-label "The crew" on every call, after the per-friend loop; a names change made with the page open (a tap, a
    sync through crewSoon, a restore) keeps the day's five, so the build block (`if(U.dataset.k!==k)`) is skipped and only that line
    changes the list for VoiceOver. A page that set it in the build block alone showed the five names but stayed aria-hidden (no list,
    no name) until a reload, and names off left a list "The crew" of empty items; every check after a change counted .crew-n or read
    the switches.
  - Kit (q100/q100.test.mjs, 319 checks, was 312): a11yCrew(p, on) reads #planCrew's ariaSnapshot with Plan showing (a hidden view
    reads '') plus its aria-hidden and aria-label: on, exactly `- list "The crew":` with the day's five listitems, aria-hidden absent,
    the label "The crew"; off, an empty snapshot, aria-hidden "true", no label. Read in motion after each names toggle (on, off), in
    switch after the names tap with the crew still shown (a new stop on Plan before the crew-off tap: after the crew comes back on the
    build block runs, so a read there alone cannot tell) and after the crew is on again, on B in sync once A's names arrive, in backup
    after the names-on restore over names off and after the names-off restore over names on.
  - mut100.mjs gains r7-namesaria (R7_ARIA, the aria line, moved after `U.dataset.k=k; /* a new day: its five */`; sections switch,
    motion, sync, backup): `FAIL 5` (motion on, switch, sync, both backup reads; motion off passes, as the build left it hidden). No
    app text changed, so no other mutant's source changed and the full 110 were not rerun.
  - Runs on fred100/null.html (q100-front db59e7a, v124, sha1 f9444883, rebuilt and byte-identical), main page fred/null.html (8c66750),
    Mac Studio, one at a time (probe100/rv7: runs.sh, logs and summary.txt in rv7/runs):
    - q100 (main second) `OK: item 100: Front page, the sky card and the crew (319 checks)` (428 s).
    - mut100 r7-namesaria `FAIL 5` (65 s; rv7/w/mut100.log).
    - q99 (main second) `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (958 s); q98 in parts `OK (253
      checks)`, `OK (49)`, `OK (21)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
    - motion `OK: motion audit: Reduce Motion still on 14 screens ... (27 checks)`; budgets `OK: fred world budgets: 15 screens (15 with
      fred world art) ... (host reference 1.02-1.8 ms, quiet at most 1.8) ... (62 checks)`, no host busy line outside its self-tests;
      smoke `OK (14 checks)`; contrast `OK: contrast AA on 14 screens ... (54 checks)`; layout 320 px and 390 px on the new screens `OK`;
      inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47 todo; every inline
      script compiles (probe100/rv3/syn/syn.mjs: 5 scripts OK).
  - Open as before (round 6's list).
- Kit step (the whole kit, tools/runkit.sh, on fred100 = q100-front db59e7a, v124, rebuilt with mknull.sh, byte-identical to the
  review's page, sha1 f9444883; KIT_ITEMS unset, so q91-q100 all ran; KIT_MAIN default, fred/null.html = main 8c66750, v123, sha1
  a3ea1d76; Mac Studio, Nov 23; scratch in kit100/):
  - Screens: the 14 of the build were already in lib/screens.mjs with their needs ('#planSky': plan-sky-sun, -rain, -snow, -night,
    -none, -noplace, -offline, -run, desktop-plan-sky, desktop-plan-sky-results; '#planCrew': plan-crew, plan-crew-names,
    plan-crew-names-320-200, plan-crew-names-430-150), and run() already skips a screen whose needs the page lacks ("skipped (needs
    ...)"). Each checked again on a screenshot of the final page (kit100/shots.mjs, kit100/shots/): the box between the ticket and
    Settings with "THU 8:00 AM · CARMEL · 61°" in a sunny sky (fred in sunglasses), rain (umbrella), snow (beanie), "THU 8:00 PM · CARMEL
    · 66°" with no sky and fred in his night vest, "THU 8:00 AM · CARMEL" with fred in his cap and no sky for none, noplace and offline
    (data-wx none, data-fred clouds), the run's graphite with "Run forecast" (rain, the box before the Carry box; the crew out there, the
    provisional rule); the crew of five after the footer above the tab bar (no names, aria-hidden; with names "Chiara, Rob, Paul, Ryan,
    Dustin" and the list "The crew"; two rows at 320 px / 200%, one row at 430 px / 150%, room 36-40 px); on 1280 x 800 the box under
    the ticket in the Plan-a-ride column, and after Crunch Results beside it with the box hidden. On main's page all of them print
    `skipped (needs #planSky)` or `skipped (needs #planCrew)` (kit100/shots-main run).
  - Added (2): plan-sky-rain-320-200 and plan-sky-run-320-200 (320 x 568, scale 2, rain, the ride and the run's graphite). At 200%
    on a 320 px screen the line takes four rows ("THU" / "8:00 AM ·" / "CARMEL ·" beside fred, "61°" under him over the box's lower
    sky); contrast and motion see a screen at its own text size only, and the one 200% Plan screen (plan-crew-names-320-200) has the
    box scrolled off, so no audit had judged the line's words over the lower sky. Both checked on screenshots; a probe of the contrast
    audit with them and the other skies at 200% and 250% (kit100/kcwrap.mjs, screens added to the list in memory only) was `OK ...
    (44 checks)`, 4 or 5 of each screen's texts on sampled backdrops; layout walks a scaled screen only at one of its own sizes, so 250% is
    not a layout screen.
  - Not added: the box in metric units (review round 4 found a q100 gap; the app was right, and the box looks the same with 16° for
    61°: nothing new for an audit); the crew's room for the home indicator (round 4: a bottom margin of env(safe-area-inset-bottom);
    the kit's open() has no safe-area inset, so every audit sees it at 0, as the existing crew screens; q100's room section holds it
    with the inset through CDP at six sizes, 35-39 px clear); the line past 200% (round 5: 40-53 px roots): the audits' text sizes
    stop at 200% (the spec's QA sizes), the probe above found nothing at 250%, and the fault round 5 fixed (a time split over two
    rows) is not one an audit rule reads; q100's fit section holds it in Chromium and WebKit.
  - Run (kit100/runkit1.out, logs kit2/logs/runkit-20261123-014544-26620), every line OK on the first run: `kit: OK: 19 steps passed,
    0 item tests skipped (10052 s)`; answer 1829 tests, 1782 pass, 0 fail (47 todo); smoke 14 checks; contrast 161 screens (4 known on
    main), 348 checks; layout 150 screens (438 opened) at 320/375/430 and 161 (471) at 390, no new failures; inventory nothing removed
    (7 checks; item 100 only adds); motion 169 screens, 56 checks; budgets 161 screens, the reference 1.08-1.43 ms, costliest frame
    1.5 ms (plan-wx-fred-snow), slowest insert 24.2 ms at 6x (plan-avatar-rider), most nodes 703, 62 checks, host busy only in its
    self-tests (desktop-wx-fred-run read twice); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321 (856 s), q99 8650 (986 s,
    under the 1500 s step), q100 319 (424 s). Budgets now counts all 161 screens "with fred world art": the box's fred and the crew are
    mounted in #view-plan on every screen (Journal, Settings: 469 nodes in 6 spots, 0 running, as the walk requires); item 99's run had
    46 of 145.
  - Layout's notes: the KNOWN_ON_MAIN overlap of plan-saved (#calcBtn + #planSavedView) was not seen at 430 px either this time (item
    99's run saw it there; 40 known on main at 430 then, 39 now). The other not-seen notes are the same as item 99's run. Corrected
    after the skeptic (below): this note first said the cover was "not item 100's ... (the strip's timing)", from a probe
    (kit100/saved.mjs) at 430 x 932, not the audit's 844 px, though its own big/saved100.png showed Crunch under the strip. It is item
    100's: after Save to Journal the box is back, the page is 116 px longer, the pinned Crunch goes down to the tab bar and the fixed
    strip covers all but 11 px of it at 100% text (320-390 x 844; 28 px at 430), where main's Crunch sits in place above the strip.
    The audit printed nothing for it because it skips a target none of whose five sample points (the centre and the quarters) a hit
    test finds uncovered (n.covered): at 100% text, where the entry does not apply, Crunch was not a target at all.
  - Before the skeptic: no app change (q100-front stayed at db59e7a, cache v124), no new exemption (no inventory/allow.json,
    KNOWN_ON_MAIN, EXEMPT, SOLID_ALLOW, SIDEWAYS_OK, ELLIPSIS_OK or KEYFRAMES entry), no audit change. The only kit change was the two
    screens, made before the run. The skeptic's finding brought one app change and a q100 section (below); the end-to-end run is the
    one after it. Not revisited (decided or waiting on Mark): v9's brick red boots, the crew left out on the run's graphite
    (html.run-theme #planCrew{display:none}, provisional), docs/LEGAL.md "Crew likenesses" (item 100 cannot merge before it), q99's
    FORMER_V8 and ACCEPTED_V8 entry 6.
  - Skeptic 1 (one finding, real, in the app; fixed in the app, held by a new q100 section; Nov 23):
    - The finding: after Save to Journal, the sky box pushes "Crunch the plan" under the "Saved to Journal ✓ · View ›" strip at 100%
      text on every phone width; the layout audit cannot see it, and this part's layout note had called it not item 100's.
      Reproduced on fred100 (db59e7a, sha1 f9444883) with the skeptic's probe (kit100/skeptic/saved2.mjs: plan-saved opened as the
      layout audit opens it, 844 px tall): Crunch 724-780, the strip 735-788 at 320, 375 and 390 px, 11 of its 56 px showing and a tap
      at its centre on the strip; at 430 px Crunch in place at 707-763, 28 px showing, the centre on the strip; at 150% 11 px (430 px:
      main 20); at 200% none. Main's page (8c66750) at 100%: Crunch in place above the strip (634-690 at 320 px, 577-633 at 430), all
      56 px clear, its centre on Crunch; main at 150% and 200% as item 100 (the known entry). The cause: Plan after a save is the
      ticket again with the box back (382-498 at 390 px), so the page is long enough that the pinned Crunch bar (#crunchBar, sticky,
      bottom var(--navh) + var(--pbsh), z-index 4) sits on the tab bar, where the fixed strip (bottom var(--navh), z-index 6, 5 s) is.
      Real, item 100's (main's shorter page kept Crunch above the strip at 100%), against Mark's 44 px rule for the page's main action
      at the default text size.
    - The fix (app, q100-front 784e9b2, cache still v124): the pinned Crunch already adds --pbsh to its bottom (a hook since q31, never
      set; the rule's comment: "just above the tab bar (and the Save bar when it shows)"). While the strip shows on a phone,
      `html:not(.dk):has(#view-plan.active #planSaved:not([hidden])){--pbsh:var(--psh,53px)}` sets it on the root to the strip's
      height, --psh, which planSavedShow reads as the strip shows (planSavedH, so its first frame has it) and a ResizeObserver on the
      strip reads again when its size changes (text size). So Crunch sits on the strip, not under it, at every text size and through
      any scroll (sticky: never lower than that line), and the focus scroll padding (the same --pbsh) clears both; when the strip goes,
      Crunch is back on the tab bar. My call against the HANDOFF suggestion (the strip moved above Crunch): Crunch moves up and back
      once, but a strip fixed above the pinned spot is crossed by Crunch whenever Crunch is in place above it (430 px at 100%: 707-763
      against a strip at 663-716) or scrolls past it; Crunch above the strip is right in every case and is the rule's own intent. Main's
      150% and 200% cover ends with it (the KNOWN_ON_MAIN entry stays for main's page until item 100 merges: its why says so). The
      computer layout is unchanged (html.dk: Crunch in the page, not pinned). Probe after: Crunch 671-727 above the strip 735-788 at
      320-430 x 844, 100% (637-693 above 701-788 at 320 px / 200%), all 56 px, the centre on Crunch
      (kit100/fix/saved-item100-390-100-fixed.png; the skeptic's before: kit100/skeptic/saved-item100-390-100.png).
    - q100 `saved` (new section): from the first frame the strip shows, in every frame for a second (61-75 frames), Crunch is on the
      screen, none of it under the strip (both ways: the computer layout's strip is in another column), at least 44 px of it showing,
      and a tap at the centre of its shown part reaches it; the same at rest with View on the strip reached at its own centre (phone);
      through a scroll of the whole page and back while the strip shows, none of Crunch under it and wherever 44 px show, a tap reaches
      it; after the strip, Crunch back on the tab bar (its pinned bottom as before the save, the tab bar's height) and reached. Sizes:
      320, 375, 390 and 430 x 844 at 100, 150 and 200% (main's known cover included), 320 x 568 at 100 and 200%, WebKit 390 x 844 and
      320 x 568 / 200%, and 1280 x 800 (Crunch's position unchanged there). On fred100 (784e9b2, sha1 b066bd39) `OK (70 checks)`.
    - Mutants (mut100.mjs, now 114; MUT_BASE kit100, kit100/w/mut100.log): kit-savedover (the rule out: the strip over Crunch as at
      db59e7a) `FAIL 45`; kit-savedlate (no read as the strip shows, the observer's a frame late) `FAIL 5` (the first frame at 200%,
      the strip 87 px against 53); kit-savedguess (never measured: 53 px) `FAIL 15`; kit-savedstays (--pbsh set for good) `FAIL 16`
      (after its first run, `FAIL 5`, "back in its place" also asks the tab bar's height, not only the pinned bottom before the save,
      which that mutant had raised from the start).
    - Not changed: the layout audit. It skips a target none of whose sample points a hit test finds uncovered, which is how a covered
      tap target escapes it; a rule for covered targets would judge every screen's content under the header, the tab bar and the pinned
      bars, not only this one, so the case is held in q100 instead. After the fix, LAYOUT_ONLY=plan-saved at 320/375/390/430 px: `OK`,
      no new failures, 0 known on main (Crunch a target now: its centre reached; 15 targets at 390 px / 100%, 1 covered), and main's
      page the same (its cover skipped as covered).
    - Found while fixing, main's own (not item 100's; HANDOFF, Open items for Mark): on the computer layout the strip after a save is a
      32 px sliver at the window's left edge (planSavedShow places it over #planRideView, which is hidden then: left 0, width 0); and
      with results up at 320 px / 200% text, scrolled back up to the form, the fixed Save bar covers the pinned Crunch (724-780 under
      the bar from 605), identical on main.
    - Runs (fred100 = 784e9b2, v124, sha1 b066bd39; main fred/null.html 8c66750): npm test in wt-q100 1829 tests, 1782 pass, 0 fail, 47
      todo; the whole kit again (the app changed), KIT_ITEMS unset, KIT_MAIN default (kit100/runkit2.out, logs
      kit2/logs/runkit-20261123-051516-71057), every line OK on its first run: `kit: OK: 19 steps passed, 0 item tests skipped (10127
      s)`; answer 1782 pass, 0 fail; smoke 14 checks; contrast 161 screens (4 known on main), 348 checks; layout 150 screens (438
      opened) at 320/375/430 and 161 (471) at 390, no new failures, the same known counts (44, 36, 38, 39) and not-seen notes as the
      first run (plan-saved's entry not seen at any width: fixed on this page); inventory nothing removed (7 checks); motion 169
      screens, 56 checks; budgets 161 screens, the reference 1.05-1.57 ms, costliest frame 1.41 ms (plan-wx-fred-snow), slowest insert
      25.5 ms at 6x (plan-avatar-rider), most nodes 703, plan-saved 609 nodes in 8 spots, 62 checks, host busy only in its self-tests;
      q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321 (857 s), q99 8650 (961 s), q100 388 (540 s; 319 + the saved
      section's 69). No new exemption and no audit rule change (the entry's why text only); the only kit changes after the first run are q100's saved section, the 4
      mutants and the KNOWN_ON_MAIN entry's why (fa97979), all before this run, so it is the end-to-end run after the last change.
  - mut100, every mutant once on the final page (fred100 = q100-front 784e9b2, v124, sha1 b066bd39; Nov 23): all 114 FAIL (4902 s;
    probe100/kit/w/mut100.log, per-mutant logs probe100/kit/mut100-<name>/), every patch applied to today's text, none needed work.
- Merge (Nov 30): Mark gave the crew's consent for all 19 ("Everyone is good to go") and accepted v9's brick red boots ("Red boots
  are fine"). docs/LEGAL.md "Crew likenesses" (0392f19) lists the 19 first names by FW.FRIENDS index, each confirmed by Mark on
  2026-11-30, what they agreed to (their drawing and first name, shown to every user), how to withdraw (an email to Mark; out in the
  next build) and where the code holds it; first names only, as the app shows them. The crew on the run's graphite stays left out
  (provisional, one CSS rule) until an on-dark crew comes or Mark chooses a band. Logged (3d094e5) and merged (main a2d78ab, v124):
  the merge differs from q100-front 3d094e5 only by main's own commits (the news data and Mark's CI fix f880fab); npm test 1782
  pass, 0 fail on main.

## Item 101 · Holidays and the birthday look (cache v125)
- Build (item 101's build step, Mac Studio, 2026-11-23/24; q101-holidays in wt-q101 from q100-front 784e9b2, stacked: it merges after
  item 100, and takes q100-front again if that moves; fred world v9 as item 100 inlined it, no bundle change: FW.HOLIDAYS already has
  every id). The step ran in four sittings (a usage limit, the computer restarting, a pause by Mark): the first ended after ab36303 (the
  app, tests/engine/holidays.test.mjs); the second checked that commit point by point against the item and the decisions below, kept it,
  changed one line (3544779) and did the kit work (d18f2e6); the third taught q97 item 101 (184eddb); the fourth (Nov 30) checked both
  app commits again against every point, taught q98's self-test item 101's key (856dce5), reran what had failed or never run, made the
  contact sheet and wrote this. No app change after 3544779.
  - Decisions already made (Mark's and the app chat's), followed:
    - Cache v125 (sw.js CACHE and APP_BUILD), once, in this step (ab36303). Bundle v9 unchanged.
    - The date: the device's local date and time now (the day the rider sees fred), not the planned ride's. Chosen again at midnight
      and at 16:00 (Hanukkah's eve) while the app is open (holArm: a timer to whichever comes first), when the app comes back to the front
      (visibilitychange, onAppOpen), and when settings or races change (renderProfileRows, renderRaces: a sync, a restore, the Profile
      birthday, a race logged or deleted); fred is mounted again only when the look changes (wxFred's key wx:hol:<id>), so he moves only
      then (round rule a).
    - The table (101.1), by FW.HOLIDAYS id (holSpans): new-year Dec 31 - Jan 1; valentines Feb 14; st-patricks Mar 17; spring Easter
      Saturday and Sunday (Western Easter, the Anonymous Gregorian Computus, holEaster); memorial-day the last Monday in May; july-4 Jul 4;
      labor-day the first Monday in September; halloween Oct 31 (the one Halloween look, the ghost); thanksgiving the US one, the fourth
      Thursday in November; winter Dec 20-26; running-day the first Wednesday in June; bike-to-work the third Friday in May; tour the
      announced dates (2026 Jul 4-26, 2027 Jul 2-25, 2028 Jun 24 - Jul 16), and in a year not in the table the usual pattern the
      research names: the first Saturday of July to the Sunday 22 days later (21 stages, 23 days; 2029 Jul 7-29, 2030 Jul 6-28, 2031
      Jul 5-27); lunar-new-year, diwali, hanukkah and eid from the five-year table (HOL_TABLE, 2026-2031). Left out (no computable
      date): tour-mountains, kona, indy-500; milestone is item 104's. race-day: a race in Races dated today (races[].date, the
      normalised YYYY-MM-DD). birthday (101.4): settings.birthday's month and day; Feb 29 shows on Feb 28 in other years (and on Feb 29,
      not Feb 28, in a leap year); nothing when empty; no new field.
    - The five-year table: the research rows (probe101/dates-research.json), every one confirmed by both checks (dates-check-a.json and
      -b.json: 39 of 39 each, no date disputed; their "disagreements" are dissenting sources or tools each check rejected: ICU's chinese
      calendar off by a day in 2027 and 2030, the tabular islamic-civil / USNO / timeanddate a day later for Eid in some years, sunrise-
      tithi panchangs giving India's Diwali for some US cities, moonsighting.com's old criteria, one wrong description of the 2026 Tour's
      last stage, not its dates). Nothing left out but the Tour 2029-2031 (not announced: the pattern above). Which day: Lunar New Year
      the first day of the lunar year, China time (UTC+8; Korea and Vietnam can differ by a day in some years); Diwali the main day
      (Lakshmi Puja), the US date (a day before India's in 2027, 2030 and 2031); Hanukkah its first day, the look from the evening before
      through the eighth day; Eid the first day of Eid al-Fitr and the first day of Eid al-Adha, one look for both ("Eid Mubarak"), by
      the Umm al-Qura calendar, which the Fiqh Council of North America's calendar matches every year (local moon sighting can move
      either a day). In index.html with a comment naming its sources. tests/engine/holidays.test.mjs checks every holiday's dates for the
      five years and fails once less than 12 months of the table are left (HOL_THRU 2031-12-31, so from 2031-01-01: add 2032 onward
      from new research then).
    - The order (101.2), one look at a time (holAt): care holidays (FW.HOLIDAYS' care:1: memorial-day, hanukkah, diwali,
      lunar-new-year, eid) > birthday > the rider's race day > KOM Kitty (holKitty: item 102's named slot, null now, under Holiday
      looks) > other holidays > the weather look. Memorial Day weekend (Saturday to Monday) never shows a race look (the weather look on
      the Saturday and Sunday, Memorial Day on the Monday).
    - The look (101.3): wherever fred appears (item 98's weather card #rWeather and the run's #runWx, item 100's sky box #planSky)
      fred wears the holiday's wear, and the Tour its colours (FW.bird({wear, champ, ...col}), as the sources' holidays.html and
      review.html draw it), instead of the weather wear, the no-forecast cap's place included; on a clear night still (item 98's
      night). The sky stays the app's (the forecast's, or none); FW's DECO and sky fields are not used. Mounted with fwMount by wxFred as
      item 98 mounts him, a key per look (wx:hol:<id>, :n at night); still under Reduce Motion and with Animate the world off (item 97's
      gate, fw-rm); at most once on screen (no new spot; item 100's rule holds).
    - The line (101.5) (holLine; HOL_LINE): real text, read in the box's region and on the card; the art stays aria-hidden. Titles
      only (item 76): Happy New Year, Happy Valentine's Day, Happy St. Patrick's Day, Happy Easter, Memorial Day (quiet: no "Happy"),
      Happy 4th of July, Happy Labor Day, Happy Halloween, Happy Thanksgiving, Happy holidays, Happy Hanukkah, Happy Diwali, Happy Lunar
      New Year, Eid Mubarak, Global Running Day, Bike to Work Day, Tour de France, Race day, Happy birthday. Where: in the box,
      p#planSkyH.pvs-h after item 100's one line (#planSkyL, unchanged: its words, fit, dots and caps stay item 100's), in the room
      fred's float keeps beside him and under him past it; on the card, p.rwx-hol after the reading (under fred, right-aligned under his
      body), shown only where fred shows (item 98's container cut, the same query: at 320 px, and at 390 px with 200% text, neither
      shows). Over a sky it takes the feather the other words have (light and graphite). Measured (q101 fit): 320 / 375 / 390 px at
      100 / 150 / 200% text, Chromium, and WebKit at 320 px / 200%: inside the box, its rows beside fred clear of his body (1-2 rows
      beside him to 150%, under him at 200%), no word split, nothing cut, no sideways scroll, and item 100's fit rules still hold for its
      line; the card at 390 / 430 px, 100% and 430 px 150%: under fred, inside the card, above the tiles.
    - Settings › fred world (101.6): "Holiday looks" (on) and "Cultural and religious holidays" (on), after item 100's two rows, as
      settings.holidayLooks and settings.holidayCare, stored only when tapped (no DEFAULT_SETTINGS entries), synced key by key by item
      96's code unchanged, kept by Back up / Restore (an old backup without them keeps this device's values, as item 100's crew
      switches). Holiday looks off: no holiday, birthday or race look anywhere (and Kitty later: holAt returns before holKitty).
      Cultural and religious holidays off: no hanukkah, diwali, lunar-new-year or eid look (HOL_FAITH). For Mark: Memorial Day stays
      under Holiday looks only; it is civic (a care holiday for its tone, not cultural or religious).
    - Computer layout: the look wherever items 98 and 100 put fred: in the box under the ticket (1280 x 800), and on the card beside
      the plan after Crunch where the card is wide enough for fred (from 1440 px: at 1280 x 800 the card's column is 276 px, item 98's
      cut leaves fred and so the line out). Print: art hidden, the line kept (no feather; the box the two lines' height and its
      padding). Forced colours: art hidden, edges kept, the line in the system colours.
    - Before shipping (not now): someone who celebrates reviews the Hanukkah, Diwali, Eid and Lunar New Year looks, and Mark confirms how
      quiet Memorial Day is; the sign-offs go in QUEUE_LOG.md. The contact sheet for it: below.
  - My decisions, with why:
    - Hanukkah's eve hour HOL_EVE = 16:00 local: the app knows no place's sunset, and 16:00 is before December sunset in nearly every US
      city (Boston 4:11 pm, Seattle 4:16 pm, New York 4:28 pm), so fred is dressed by the first candle; a fixed hour keeps the rule the
      same on every device and testable.
    - Ties inside a tier: the shorter span first (a day's own holiday over a season), then FW.HOLIDAYS' order. Every overlap the table
      gives in 2026-2031 (17 days; q101 overlap and the engine test list them): the 4th of July over the Tour (2026, 2027, 2028 Jul 4: the
      other tier, the shorter span); Hanukkah over the winter holidays (2027 Dec 25-26, 2028 Dec 20, 2030 Dec 21-26) and New Year's (2027
      Dec 31, 2028 Jan 1) by tier (care); Hanukkah's eve on a winter-holidays day (2027 Dec 24, 2030 Dec 20): the winter look until
      16:00, Hanukkah from 16:00; Eid over Valentine's Day (2029 Feb 14) by tier. No two care holidays and no two holidays with the same
      span overlap in these years, so FW.HOLIDAYS' order decides nothing yet.
    - The Easter weekend's line "Happy Easter", not ab36303's "Happy spring" (3544779): the line names the day, and on Easter Saturday
      and Sunday the day is Easter (the look's name in the bundle, "Spring (Easter)", is the design's; the rider reads the day).
    - holidayCare is in DBG_DROP_SET and the privacy note's never-in-a-debug-report list (it says something of the rider's beliefs, and
      no plan reads it); holidayLooks is not (as worldMotion and the crew switches).
  - Built (index.html; ab36303 and 3544779): the q101 block after item 98's wxDress (HOL_TABLE with its sources, HOL_THRU, HOL_EVE,
    HOL_FAITH, HOL_LINE, holNth, holEaster, holSpans, holKitty, holAt, holNow, holCur, holTick, holSoon, holArm, holLine, the
    visibilitychange and onAppOpen hooks); wxFred dresses fred in holCur()'s look (its own key; data-look on the spot's box; the line by
    holLine) and wxCardHTML writes the card's line; renderRaces and renderProfileRows ask for the look again; the two Settings rows
    (prowBtn-holidaylooks, prowBtn-holidaycare) and their taps (holTick); restoreAll's kept keys; the CSS block "q101 holidays" (.rwx-hol,
    #planSky .pvs-h, print), the feather, print and entrance rules extended to the two lines; DBG_DROP_SET; cache v125; package.json's
    test list; tests/engine/holidays.test.mjs (13 tests: the table is the research rows, the 12 months left, Easter for the six years
    and eight known dates, nth weekdays 2026-2035, every holiday's days in each year, each holiday on its days and not the day before
    or after, every overlap listed and resolved, Hanukkah's eve hour, the order with Memorial Day weekend, the birthday with Feb 29 in
    leap and other years and empty, both switches, the looks named from FW.HOLIDAYS).
  - Kit (kit2):
    - lib/screens.mjs: 17 screens, needs '#prowBtn-holidaylooks' (absent on item 100's page and on main: they print "skipped"), each
      with its own fixed clock (now, local Los Angeles): plan-hol-diwali and -card (a care holiday, sunny), plan-hol-birthday and -card
      (settings.birthday, rain), plan-hol-halloween and -card (rain), plan-hol-race-day-run and -run-card (the races seed's 2026-06-07
      race, the run's graphite), plan-hol-winter and -card (snow), plan-hol-winter-none (no forecast: the cap's place), plan-hol-memorial-
      day (the quiet line), plan-hol-lunar-new-year-night (8 pm: no sky, fred still), plan-hol-hanukkah-320-200 and plan-hol-eid-run-
      320-200 (the line under fred at 200%), desktop-plan-hol (1280 x 800, the box) and desktop-plan-hol-results (1440 x 900, the card
      beside the plan). Each checked on a screenshot (probe101/kit/shots/: the look, the sky and the line its name says).
    - q101/q101.test.mjs (sections cache, dates, overlap, order, birthday, raceday, looks, line, midnight, switch, sync, backup, media,
      fit, theme, motion, desk, main; its header lists every check). A hooked copy hands out holAt, holSpans, holEaster, holNth, the
      table and lines, FWM, backupData and lets the order section put a stand-in Kitty in item 102's slot. Its own calendar (the research
      rows, Gauss's Computus in Lichtenberg's form, nth weekdays by walking the month, the order) is checked against holAt on every day
      2026-2031 at five hours, both switch states.
    - q101/mut101.mjs: 63 mutants, each a one-place change on fred101 (probe101/mut101-<name>/), run on the sections that guard it.
    - tools/runkit.sh: q101 after q100 (its glob sort already put it there; the comments say so).
    - q97 taught item 101 (184eddb), as item 100 taught it (4be3b08): LATER gets item 101 (has `\nfunction holAt(`, no spot of its own:
      fred's spots are items 98 and 100's; fns holAt, which reads FW.HOLIDAYS), and the switch section's rows after crewnames are
      holidaylooks and holidaycare on a page that has item 101.
    - q98's self-test mutant 'key' (856dce5): item 101 renamed wxFred's key to key='wx:'+id (id is the weather's k on a plain day, the
      look's hol:<id> on a holiday), so the mutant no longer applied ("mutation key changed nothing", q98b FAIL 1); it now matches
      either spelling, and on a plain day the mutated key is the weather's, so it still breaks keep as before.
  - Checked again in the fourth sitting, point by point (ab36303, 3544779 against item 101, the round rules and the decisions above):
    nothing to change. In particular: the no-forecast box draws fred in the clouds look (skyBoxRender's fk 'clouds', the cap), so k is
    set and the holiday look takes it; a clear night keeps him still in the look (:n key); Memorial Day sits in the care tier, so the
    weekend rule only matters Saturday and Sunday; holAt returns before holKitty when Holiday looks is off, so Kitty will be under it;
    restoreAll keeps this device's switches for a backup without them; the line is in wxCardHTML (so a render patches it, no flash)
    and kept by holLine on every dress.
  - The contact sheet (for the sign-offs): probe101/looks/make.mjs draws every look (19: the five that wait on a sign-off first, then
    the birthday, race day and the twelve others) as the app draws it on fred101 (3544779), through the kit's openScreen (the forecast
    stand-in, a fixed clock on a day the look shows, Reduce Motion on so every drawing is still, 430 px at 2x): the Plan's sky box before
    Crunch and the weather card after it, on the ride (light) and the run (graphite), each with its line (76 PNGs and index.html,
    8.1 MB) in Dropbox 00_T/handoff/item101-looks/ (nothing else written to handoff). It checks the line is the same in all four places
    and that each image loads (OK 19 looks, 76 PNGs; index: 76 images, none broken). The stand-in's words say "Sunny" whatever the sky
    (the app's QA ?sky= switch draws the sky only); the index says so.
  - Runs (fred101 = q101-holidays 3544779, v125, sha1 f99957e3; main fred/null.html 8c66750; probe101/kit/runs.sh, logs and
    summary.txt in probe101/kit/runs/; one browser test at a time):
    - q101 `OK: item 101: Holidays and the birthday look (190 checks)` (254 s), main second.
    - mut101: all 63 mutants FAIL (probe101/w/mut101.log; per-mutant logs probe101/mut101-<name>/q101.log). Two passed on the first
      run and were dealt with: racesoon (renderRaces without holSoon) was covered only by a later tap; q101 raceday now deletes the race
      in Races with Plan not shown again, and it fails (FAIL 1); syncsoon (renderProfileRows without holSoon) is equivalent on its own
      (renderRaces, which a sync's settings and a restore run too, asks again), so it became syncsoon2, both taken out: FAIL 5.
    - q100 `OK: item 100: Front page, the sky card and the crew (388 checks)` (537 s), on the item 101 page with main's second: item 100's
      behaviour holds.
    - q99 `OK (8650 checks)` (982 s); q98 (its Q98_ONLY parts) a `OK (253 checks)`, b `OK (49 checks)` (Nov 30, after 856dce5), c
      `OK (21 checks)`; q97 `OK (128 checks)` (after 184eddb).
    - npm test in wt-q101: 1842 tests, 1795 pass, 0 fail, 47 todo (holidays.test.mjs's 13 among them).
    - smoke `OK (14 checks)`; inventory `OK: inventory nothing removed (7 checks)`; contrast `OK: contrast AA on 17 screens, no new
      solid colour blocks (0 known on main) (60 checks)`; layout audit at 320 px and 390 px (100/150/200% text) on the new screens
      `OK`; motion `OK: ... Reduce Motion still on 17 screens ... (27 checks)`.
    - budgets: no verdict on the frame rule yet, the machine busy each time (shared: a browser, DaVinci Resolve, a Time Machine backup).
      Three runs alone (Nov 24 `FAIL 16`, Nov 30 `FAIL 19` and `FAIL 21`): every FAIL line is "host busy ... not judged" (the host
      reference read 1.8-3.6 ms against the 1.8 ms quiet limit), none on a limit. Every other rule passes on all 17 screens: at most 589
      FW nodes (plan-hol-winter-card; limit 1,200), 16 running FW animations (limit 30), nothing running off screen or with the page
      hidden, the slowest fwMount insert 19.8 ms at 6x (limit 50). The frames judged with a quiet reference were well under 4 ms
      (plan-hol-winter 1.45 ms, plan-hol-lunar-new-year-night 1.11 ms; on Nov 24 plan-hol-diwali-card 0.5 ms, plan-hol-birthday-card
      0.83 ms); read busy, the costliest was 4.46 ms (plan-hol-winter-card, reference 2.4-3.1). Run budgets alone again when the Mac is
      idle (the kit step does).
  - QUEUE_LOG.md text for the merge (the table's sources; item 101.1 asks for them there):
    "Item 101's five-year table (index.html HOL_TABLE, 2026-2031; research Nov 23, 2026, every row confirmed by two independent checks,
    probe101/dates-research.json, dates-check-a.json and -b.json). Lunar New Year, the first day of the lunar year in China time
    (UTC+8): the Hong Kong Observatory's Gregorian-lunar conversion tables (hko.gov.hk, T2026e-T2031e) and timeanddate.com (Spring
    Festival); checked by a new-moon computation in UTC+8 (Meeus ch. 49; astronomy-engine), lunar-javascript, travelchinaguide.com,
    officeholidays.com and Wikipedia (Node's ICU chinese calendar is a day off in 2027 and 2030 and is not used); Korea and Vietnam can
    differ by a day. Diwali, the main day (Lakshmi Puja), the US date: drikpanchang.com (New York, Los Angeles), timeanddate.com's US
    listing, AstroSage (New York) and calendardate.com (2031); checked by a Pradosh-Kaal computation for US cities and New Delhi,
    prokerala.com and hindutone.com; India keeps it a day later in 2027, 2030 and 2031, and sunrise-tithi panchangs (daanyam.in,
    shreekundli.com) give India's date for some US cities. Hanukkah, its first day (the look from 16:00 the evening before, through the
    eighth day): hebcal.com (page and API), timeanddate.com and the US Naval Observatory's observances API; checked by ICU's hebrew
    calendar and a Dershowitz-Reingold computation. Eid al-Fitr and Eid al-Adha, the first day of each, one look ("Eid Mubarak"): the
    Umm al-Qura calendar (R.H. van Gent, Utrecht University: principal-days table 1447-1450 and converter data 1451-1452; the hijridate
    table from ummulqura.org.sa) and the Fiqh Council of North America's calendar, which agrees every year; 2026 as observed (Saudi
    announcements); checked by ICU's islamic-umalqura, the AlAdhan API (UAQ) and an Umm al-Qura rule at Mecca; every later year is a
    forecast that moon sighting can move a day (the USNO API, timeanddate and the tabular calendar are a day later in some years;
    moonsighting.com gives Feb 3 for Eid al-Fitr 2030). Tour de France: the organisers' dates as reported by AP (NBC Sports, Fox
    Sports, ESPN), the City of Edinburgh Council, Cycling Weekly, Cyclingnews, BikeRadar and francsjeux.com (with ASO's @LeTour post
    for 2028); checked by Wikipedia, cyclingstage.com and tuttobiciweb.it; letour.fr could not be read: confirm by hand; 2029-2031 not
    announced (the first Saturday of July to the Sunday 22 days later until they are). Easter is computed (the Anonymous Gregorian
    Computus), checked against the US Naval Observatory and timeanddate for 2026-2031. tests/engine/holidays.test.mjs fails from
    2031-01-01 (less than 12 months left): add 2032 onward from new research then."
  - Open:
    - The sign-offs, before shipping: someone who celebrates reviews the Hanukkah, Diwali, Eid and Lunar New Year looks, and Mark
      confirms how quiet Memorial Day is (the line "Memorial Day", no "Happy"; a small flag on his chest, the weather's sky). The contact
      sheet is ready for both (handoff/item101-looks/index.html); the sign-offs go in QUEUE_LOG.md.
    - Dates to watch (not disputed among the sources the table uses, but a choice): Diwali's US date in 2027, 2030 and 2031 (a day
      before India's); every Eid from 2027 a forecast (sighting can move it a day); the Tour's 2026-2028 dates not read on letour.fr
      (blocked), 2029-2031 the pattern until announced; Lunar New Year in China time. The 2026 research row's description of the Tour's
      last stage (Thoiry-Paris) is wrong (it ran inside Paris), its dates right; the app holds only dates.
    - Where fred is not, neither is the look: after Crunch on a phone narrower than item 98's cut (320 px; 390 px at 200% text) the
      card leaves fred out and the box is gone, so no look shows until the box is back; on the computer layout at 1280 x 800 the card's
      column is too narrow for fred after Crunch. As items 98 and 100 decided; no new spot (at most once on screen).
    - Easter Saturday's line says "Happy Easter" (the Easter weekend look); Holy Saturday is not Easter itself. Mark may prefer the
      look on Sunday alone; the decision made it Saturday and Sunday.
- Build check round 1 (Nov 30, Mac Studio; the acceptance checkers' 12 problems on 3544779). The worktree and the kit held an earlier,
  interrupted attempt at this round (uncommitted); I reviewed it, kept it and finished it. First main was merged in (653d920: item 100
  is on main as a2d78ab, which holds q100-front 3d094e5; only QUEUE.md, QUEUE_LOG.md, docs/LEGAL.md, data/ and CI changed, no conflict).
  Cache stays v125, bundle v9 unchanged. Each problem, reproduced on 3544779 (probe101/r1/old.html, sha1 f99957e3: the new q101 on it
  ends `FAIL 31`, every new check among them), then:
  - 1 (real) "Happy Easter" with Cultural and religious holidays off, and on Holy Saturday. Decision, reversing the Build part's
    "Happy Easter" (3544779): the line is "Happy spring" both days, with the switch on or off. Why: the design names the look Spring
    so it isn't religious (holidays.js), ab36303 had that line, and a rider who turns cultural and religious looks off is then greeted
    by no faith; "Happy spring" is true on the Saturday too, so no Sunday-only rule is needed. HOL_LINE.spring; the engine test now
    asserts the whole HOL_LINE map. q101: switch has Easter Sunday and Saturday with the switch off (the spring look, "Happy spring");
    dates compares HOL_LINE with the test's own LINES. Mutant easterline (FAIL 5).
  - 2 (real) the box at 200% text: the line's first row caught the last 0.3 px of fred's float ("Happy" alone beside him, the box a
    row taller). Fred's room (#planSky .pvs-l::before) now ends 3 px above his feet (calc(var(--wxf) * 1.14 - 17px)): a row's letters
    start 4 px or more below its top, so a row starting within 3 px of his feet is clear of him and takes the box's width. q101 fit
    adds 430 px, the Halloween, winter and birthday lines at 375/390 px x 150/200%, and a "short row" rule (a row ending short while
    the next word fits: beside him the box less his room, under him the box's width). Mutant roomfull (FAIL 9). Item 100's fit rules
    hold for its own line (q100 OK, below).
  - 3 (real) the card's line sat under the reading, 27-117 px below fred. holCardFit (called by holLine on a card and by wxFitRows:
    a render, a resize, the text size) keeps the line in the flow after the reading (the screen reader reads it after the forecast,
    the tiles follow it) and draws it up (--hol-up) to the highest place at or under his feet where it meets no word or drawing of
    the reading (4 px clear); a line too wide for the room beside the temperatures is narrowed (--hol-w, the widths that clear a word
    of the reading, widest first) so it wraps under him, right-aligned, no word split (text-wrap balance); padding (--hol-dn) keeps
    the tiles under the reading. Measured: 2 px under his feet at 375/390/430 px, 100% and 150% text (Halloween, winter, birthday;
    Lunar New Year at 375/390/430 100% and 430 150%). Where no width both clears the big temperatures and keeps a word whole (at 150%:
    Valentine's Day at 390 and 430 px, Lunar New Year at 390 px) it stays whole right under the reading, right-aligned (the old
    place; q101 names these three). Item 98's cut (where fred shows) and the feather unchanged; print resets the offsets. Mutants
    cardlow (FAIL 15), cardwhole (FAIL 9), tilesup (FAIL 5); cardall and cardup reworked to the new rule (FAIL 6, FAIL 15).
  - 4 (real, not the app's) Thanksgiving reads as race day without its line: the app draws exactly what review.html draws (the
    bundle's bib '26', the pie behind his tail); the day is told apart by its line "Happy Thanksgiving". A change to the art goes into
    the bundle's sources (BUNDLE FIXES), so it is for Mark and the design chat (a Thanksgiving bib, e.g. "TROT" or a turkey mark, the
    pie in front); nothing written to handoff, no app change.
  - 5 (real) a clock change with the app in front left the wrong day's look up to 16 h. holArm now re-arms at the next midnight or
    16:00 but at least once a minute (Math.min(a-n+250, 6e4)); holTick does nothing while the look is the same, so the check costs no
    drawing. q101 midnight: on Playwright's clock (installed before the page loads), the clock set back a day and forward a day with
    the app in front: the look follows within a minute. Mutant dayarm (FAIL 2); noarm reworked (FAIL 5).
  - 6 (real) nothing checked the look follows today, not the planned ride's date. q101 midnight: Oct 30 with the plan's date set to
    Oct 31 and then Nov 8 (back in front too, and on the card after Crunch): no look, no line; Halloween with the ride planned for
    Nov 2: Halloween in the box and on the card. Mutant ridedate (FAIL 3).
  - 7 (real) a timer armed once per load passed. q101 midnight: opened at 15:59:30 on Oct 30 on Playwright's clock, 16:00 passes (no
    look), then midnight brings Halloween with no visibilitychange. Mutant armonce (FAIL 1).
  - 8 (real) an invisible line (opacity 0) passed. spotOf's lineShown needs checkVisibility({opacityProperty, visibilityProperty});
    theme adds the ride's light in the box and on the card: the line seen (opacity 1), 4.5:1 or more on the panel, and the feather
    (20 shadows); graphite's checks need it seen too. Mutant lineinvisible (FAIL 30).
  - 9 (real) the line was never checked with no forecast or on a clear night: both checks now need it shown, word for word. Mutant
    noskyline (FAIL 2).
  - 10 (real) 7 of 19 lines unchecked: q101 dates compares HOL_LINE with LINES word for word, looks checks the line text on the box
    and the card; the engine test asserts the whole map. Mutants thanksexplain (FAIL 1), newyearline (FAIL 5).
  - 11 (real) holidayCare in Copy for troubleshooting unchecked: q101 switch reads dbgDump() with holidayCare false: no key and no
    mention, holidayLooks there. Mutant dbgcare (FAIL 1).
  - 12 (real) the light feather unchecked: in the theme section above (20 shadows on .pvs-h and .rwx-hol over the rain sky). Mutant
    lightfeather (FAIL 2).
  - Runs (fred101 = 653d920 plus this round's app change, sha1 02554a0e; main's page fred/null.html is now main with item 100;
    probe101/r1/runs.sh, logs and summary.txt in probe101/r1/runs/; one browser test at a time):
    - q101 `OK: item 101: Holidays and the birthday look (252 checks)` (329 s), main second; on 3544779 `FAIL 31`.
    - mut101: the 14 new mutants and the 4 reworked (noarm, printline, cardall, cardup) all FAIL (probe101/w/mut101.log); 77 mutants
      in all, every patch builds on today's page (DRY=1).
    - q100 on the item 101 page: with main's page (now holding item 100) second `FAIL 1`, only its main section ("no sky box and no
      crew on main"), which item 100's merge made untrue on purpose: for item 101's kit step to settle in q100 (main now has them);
      with main's page before item 100 (8c66750, probe101/r1/m99) second: see the next line.
    - q100 with main's page before item 100 second (8c66750) `OK: item 100: Front page, the sky card and the crew (388 checks)` (536
      s): item 100's behaviour holds, its line's fit with fred's room 3 px shorter included.
    - q99 `OK (8650 checks)` (980 s); q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)`; q97 `OK (128 checks)`; motion
      `OK ... Reduce Motion still on 17 screens ... (27 checks)`; smoke `OK (14 checks)`.
    - npm test in wt-q101: 1842 tests, 1795 pass, 0 fail, 47 todo; holidays.test.mjs 13 pass (on 3544779's index.html it fails 1: the
      line map).
    - budgets `FAIL 21` (817 s): all 21 FAIL lines are "host busy ... not judged" (the Mac shared and in use), none on a limit; every
      other rule passes on the 17 screens. Rerun alone on an idle Mac (the kit step).
    - Contact sheet rebuilt (spring's line, the card's line under fred): `OK 19 looks, 76 PNGs` in handoff/item101-looks/ (the same 76
      files and index.html, nothing else); its index loads 76 images, none broken.
  - Committed: app c583cf5 on q101-holidays (after the merge 653d920), pushed; kit: q101.test.mjs (252 checks), mut101.mjs (77
    mutants), this part and the HANDOFF row.
  - Open: Thanksgiving's art (point 4) for Mark and the design chat; the Build part's Easter bullets ("Happy Easter", Mark may prefer
    Sunday alone) are replaced by "Happy spring" on both days; q100's main section to be taught that main has item 100 (kit step);
    budgets' frame verdict on an idle Mac; the sign-offs and dates to watch as in the Build part.
- Build check round 2 (Nov 30, Mac Studio; the acceptance checkers' 10 problems on c583cf5). The worktree and the kit were clean (only
  the worktree's untracked node_modules link); the probe101/check-mut-* folders are the checkers' own mutants. Cache stays v125, bundle
  v9 unchanged. The old build is c583cf5's page, kept as probe101/r2/old/null.html (sha1 02554a0e). Each problem reproduced first
  (probe101/r2: rep.sh and rep.log for 4-9, cardlong.mjs and boxsplit.mjs for 1-3), then:
  - 1 (real) the card's line shared the sub-line's row 5-10 px after its last letter ("… by 10:30 Memorial Day", a "Partly cloudy"
    forecast at 414-430 px). Reproduced: 5.5 px (Memorial Day) and 10 px (Diwali) at 430 px. holCardFit now keeps the line 1.6em (24 px
    at 100%) sideways from a word of the reading near its own size (the sub-line: under 1.5x the line's font size); the big temperatures,
    read apart by their size, and the drawings keep 4 px (1.6em from "70°" too would have sent common cases, Halloween at 375 px, off
    his feet for no reading gain). Where the sub-line is what stands in the way, it now moves down under the line (the band, below)
    instead of the line going under the sub-line. q101 card: every card case measures the least sideways gap to a word of the
    sub-line's size on a shared row: 1.5em or more (cardRule), on the kit's "Sunny" forecast, "Partly cloudy" (cloud 45, a new
    `cloud` option of the kit's wxHourly) at 375/390/414/428/430 px, three-digit temperatures and both; light and the run's graphite.
    Mutant subgap (the clearance back to 4 px).
  - 2 (real) with 100°+ forecasts the line fell back 115-118 px under fred in many more cases than the three named, and narrowed widths
    split the day's name ("Happy 4th / of July", "Global / Running / Day"). Two changes:
    - The day's name is kept together: a width is taken only when the line is one row, or "Happy" over the name (two rows, nothing
      else broken). Narrowing below that is never chosen.
    - The band: when no place at his feet clears the reading, holCardFit looks for the highest place that clears the temperatures and
      drawings alone (at his feet unless the temperatures wrap and reach below them), and moves the sub-line down under the line there
      (`--hol-band` on .rwx-sub, its padding-top, `.r-wx[data-look] .rwx-sub`; padding so item 98's sub-line measure is unchanged: wxFitRows
      clears the band before it measures, holCardFit sets it again; holLine clears it with the line; print resets it). Kept only when
      the line then sits there meeting nothing; failing that the old place (whole, as high as it goes).
    - Measured (q101 card, 630 cases: 18 looks x 35 pages, 4 forecasts, 375-430 px, 100% and 150%, ride and run): 126 where item 98's
      cut leaves fred out (320 px, 375 px at 150%, 390 px at 200%: no line, as before), 504 with him: 377 at his feet (all 2 px; 137 of
      them "Happy" over the name), 127 not, each one where the big temperatures wrap and reach below his
      feet (375 and 390 px at 100%; 390 and 430 px at 150%) and the line, its name whole, does not fit beside them. There it sits 4 px
      under the temperatures (31.5 px under his feet at 100%, 83 px at 150%; was 115-118 px under the whole reading), the sub-line under
      it. All 127 are listed in q101 (FALL, by forecast, width and text size), and q101 fails on any unlisted one. The least gap to the
      sub-line on a shared row is now 24.8 px (was 5.5).
    - Mutants namesplit (the old word-only rule), noband (no band), cardwhole reworked (no narrowed widths).
  - 3 (real) the box at 150% text split a two- or three-word line around fred ("Happy / Thanksgiving", "Happy Lunar New / Year"),
    12 px taller than with the line under him whole. The box's line is now one piece (`#planSky .pvs-h>span{display:inline-block;
    max-width:100%}`, as item 100's .pvs-p): beside him whole, or whole under him (wrapping only at the box's width). Chosen for every
    size, 320 px at 100% included, where it costs 18 px (115 -> 132.8 px for Lunar New Year and Valentine's Day): "Happy Lunar New" beside
    him with "Year" under him reads as two pieces, and one rule is simpler than a box-height condition. q101 fit: the day's line is
    "whole" (beside him all of it or none), with Valentine's Day and Thanksgiving added and 320 px at 150% for every line (62 box
    cases); holFit reads the words' rects only (not the piece's own box). Mutant boxsplit.
  - 4 (real, a test gap) print's offsets: q101 media now freezes the screen fit (the line's --hol-up/-w/-dn and the band copied onto an
    !important print rule: a real print runs no script), prints, and needs the line under the reading, meeting no word, no negative
    margin, no padding, no narrowed width and no band on the sub-line. Mutants printoffsets (the checkers' patch) and bandprint (the band
    kept on paper).
  - 5 (real, a test gap) measured once: q101 card adds Halloween after Crunch then 375 -> 430 px, 430 -> 375 px, text 150% -> 100%,
    100% -> 150%, and the run's card 375 -> 430 px, each under cardRule before and after. Mutant fitonce.
  - 6 (real, a test gap) #runWx never placed: the card matrix runs the run's card on graphite (cloudy 414/428/430 px at 100%; the kit's
    forecast 375 px, 430 px at 100% and 150%), all 18 lines. Mutant runfit.
  - 7 (real, a test gap) midnight on the run: q101 midnight opens the run at 23:59:40 on Oct 30, Crunch, and needs Halloween on #runWx
    with its line by midnight, no tap, no reload. Mutant tickrun.
  - 8 (real, a test gap) motion: q101 card taps Crunch for real with motion on (375 px 100%, 430 px 150%), waits for the entrance to
    land (the line's transform back to none) and applies cardRule. Mutant noty.
  - 9 (real, a test gap) alpha: q101 theme composites the line's colour alpha and its opacity over the panel before the ratio (light box
    and card, graphite box and card). Mutant faintline.
  - 10 (real, the kit's) q100's main section: when main has item 100 (#planSky or #planCrew), q100 now needs all of it there: the box
    live with fred and its line, the day's five of the crew drawn, Settings › fred world's two switches there at their defaults (Show
    the crew on, Show their names off), APP_BUILD v124 or later; a main before item 100 still needs none of it. Shown: with main's page
    (a2d78ab) second `OK (2 checks)`, with main 8c66750's (probe101/r1/m99) `OK (2 checks)` (the old branch), with main less its "Show
    the crew" row (probe101/r2/mainmut) `FAIL 1`.
  - Also seen, not item 101's: with "Partly cloudy" and 100°+ at 390 px, 150% text, item 98's sub-line ends with "10:30" alone on its
    row on a plain day too (probe101/r2/shots/n-plain-390-150-hotcloudy.png); the band moves it down whole, unchanged.
  - Runs (fred101 = d257d2e, sha1 20751bbd, matching mknull's build of the commit; main's page fred/null.html is a2d78ab with item 100;
    probe101/r2/runs.sh and after.sh, logs and summary.txt in probe101/r2/runs/; one browser test at a time):
    - q101 `OK: item 101: Holidays and the birthday look (322 checks)` (542 s), main second; on c583cf5 (probe101/r2/old) `FAIL 46`:
      the box split around fred (12), the card on every forecast (28 pages, and the list of cases off his feet), the resize
      checks (5); the print, midnight-run, motion and alpha checks pass there (test gaps, shown by their mutants).
    - mut101 (probe101/w/mut101.log): the 11 new mutants subgap FAIL 13, namesplit FAIL 28, boxsplit FAIL 12, fitonce FAIL 34, runfit
      FAIL 8, noty FAIL 2, noband FAIL 21, printoffsets FAIL 1, bandprint FAIL 1, tickrun FAIL 1, faintline FAIL 4; the ones moved to
      the card section or reworked: cardall FAIL 7, cardup FAIL 36, cardlow FAIL 36, cardwhole FAIL 24, tilesup FAIL 35, printline FAIL 3
      (its patch now ends at the rule, the print line holding the band's reset too). 88 mutants in all, every one builds on d257d2e
      (DRY=1); the other 71 untouched and not run again.
    - q100 with main's page second `OK: item 100: Front page, the sky card and the crew (388 checks)` (539 s).
    - q99 `OK (8650 checks)` (972 s); q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)`; q97 `OK (128 checks)`; motion
      `OK ... Reduce Motion still on 17 screens ... (27 checks)`; smoke `OK (14 checks)`; contrast `OK: contrast AA on 17 screens ... (60
      checks)`; layout 320 and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`.
    - budgets `OK: fred world budgets: 17 screens ... 4 ms a frame (host reference 1.09-1.32 ms, quiet at most 1.8) and 50 ms an insert
      at 6x ... (62 checks)` (364 s): the frame verdict the Build part and round 1 lacked (the Mac quiet this time).
    - npm test in wt-q101: 1842 tests, 1795 pass, 0 fail, 47 todo; holidays.test.mjs 13 pass.
    - Contact sheet rebuilt (the box's line one piece, the card's line at fred's feet with the band): `OK 19 looks, 76 PNGs` in
      handoff/item101-looks/ (the same 76 files and index.html, nothing else; the index names 76 images, all present, 19 sections).
  - Committed: app d257d2e on q101-holidays, pushed; kit: q101.test.mjs (322 checks: the card section split from fit; Q101_DUMP writes
    the card's measurements), mut101.mjs (88 mutants, 1800 s each), q100.test.mjs (main), lib/screens.mjs (wxHourly's cloud option),
    this part and the HANDOFF row.
  - Open: none of the 10 problems was unreal. Thanksgiving's art (round 1, point 4) still for Mark and the design chat. Where the big
    temperatures wrap below fred's feet (127 listed cases, mostly 150% text or three-digit temperatures at 375-390 px), the line sits
    under the temperatures, 31.5 px (100%) or 83 px (150%) under his feet: no closer place keeps the name whole. The box at 320 px,
    100% text is 18 px taller on the two longest lines (the line whole under fred). The review rounds and the kit step (runkit) are
    next; the sign-offs and dates to watch as in the Build part.
- Review round 3 (Dec 1, Mac Studio; the reviewers on d257d2e: 7 confirmed findings, 2 in the app (state, a11y; the two Copy for
  troubleshooting findings are one bug), 4 test gaps in q101 (tests lens)). The worktree and the kit were clean (no interrupted attempt).
  Each reproduced first: the app's two with the reviewers' probes and as mutants that copy d257d2e's code exactly (dbgline: its
  dbgScreenText; holbox: its .rwx-hol rule), the test gaps with the reviewers' own patches (noz, tempgap0, fall100, cardfca: each
  `OK` on d257d2e's q101, probe101/rv3-tests/logs and rv3-verify). Cache stays v125, bundle v9 unchanged, no look or line drawn
  differently (below), so the contact sheet is not rebuilt.
  - 1 (real; findings 1 and 2) Copy for troubleshooting's screen text carried the weather card's day line: dbgScreenText clones
    #results and laid out at 390 px the clone kept p.rwx-hol, so with the copy's date in its first line it gave the birthday's month and
    day ("Happy birthday", at 320 px too, where item 98's cut hides it on screen), a race today ("Race day") and, on a care holiday, the
    Cultural and religious holidays switch by the line being there or not ("Happy Hanukkah"), the value item 101 put in DBG_DROP_SET.
    Also the race-day (and Thanksgiving) art's bib, an SVG text "26" in the aria-hidden .rwx-fred, which innerText reads. Fix: the clone
    drops `.rwx-hol, .r-wx>.rwx-fred` with #rRider (item 99's precedent); the privacy note above dbgDump says so. Main's own "Race day:
    <race> ..." in Why these numbers was there before item 101 and stays. q101 switch: after Crunch, "What Results shows" the same with
    the look as without it (Holiday looks off; Hanukkah: care on against off) on the birthday at 390 and 320 px, a race today and
    Hanukkah, no HOL_LINE text in it and no line "26". Mutants dbgline (d257d2e's list) FAIL 4, dbgart (the line dropped, the art kept:
    "26") FAIL 1.
  - 2 (real; finding 3) the card's line box lay over the forecast: a full-width block (max-width none) drawn up by its negative margin
    and padded down to the reading's foot, stacked over .rwx-main (z 3, later), so elementFromPoint on "70°" or "Sunny ..." gave
    p.rwx-hol; a double-click selected "Happy" (WebKit) or nothing (Chromium), and VoiceOver's touch exploration (WebKit's hit test)
    met "Happy Diwali" there. Fix: `.rwx-hol{width:fit-content}` (margin-left auto keeps it right-aligned, --hol-w still caps it), the
    room to the reading's foot moved from its padding to its bottom margin (`calc(12px + var(--hol-dn))`: the tiles' 12px margin
    collapses into it, so the tiles start where they did); and, as fit-content stops at the width a wrapped line wraps at, a two-row
    line ("Happy" over the name) has --hol-w taken in to its widest row (kept only when every word stays where it was), so its box is
    no wider than its words (the first try without this left one word of the sub-line under the box at 390 px, 150%: mutant
    holnarrow). Rather than a span with pointer-events (WebKit's accessibility hit test may not honour pointer-events), the box itself
    covers no word. Drawn the same: on all 630 card cases near, low, rise, gap, the rows and their words are d257d2e's (only --hol-w
    tighter on 131); the finders' hit probe now 0 of 28 cases in Chromium and in WebKit (probe101/rv3-fix/hit-*.log; was 18 and 15).
    q101 card: each reading word's centre hits the reading, never the line (cover), and the line's own words hit the line (own), in
    cardRule (630 cases) and on six WebKit cards (Diwali 390/100 and 430/150, Halloween 375 and cloudy 430, the birthday hot 390, the
    run's Diwali 390). Mutants holbox (d257d2e's rule) FAIL 37, holwide (no fit-content) FAIL 20, holnarrow FAIL 2.
  - 3 (real, a test gap; finding 4) the line under the sky passed: with .pvs-h/.rwx-hol out of the words layer (z 3) the box's line was
    not painted at all and the card's faded to 1.7:1 under the fog, and q101 (`OK 322`) and the contrast audit (covered text dropped)
    passed. q101 theme now paints it (q100's painted() method): every element taking pointer events, the first element at each row
    (its centre and a fifth in from each end; fred aside) is the line; each row shot with its glyphs and with them transparent (no
    feather): the changed pixels against the same pixels without the line, the brightest 5% at 4.5:1 or more; light box 15.4:1 and card
    17.9:1, graphite box 7.2:1 and card 9.4:1. Mutant noz FAIL 4 (box: the fog on top, 0 pixels drawn; card: .rwx-temps on top, 1.8 and
    2.2:1). The contrast audit's covered-text rule left as it is (item 100's decision: its own run on main).
  - 4 (real, a test gap; finding 5) the 4 px from the big temperatures and the drawings was unchecked ("104°Happy holidays" passed).
    cardOf measures tgap (each row of the line to the text 1.5em or larger and the reading's svgs: sideways on a shared row, up or down
    in shared columns); cardRule needs 3.5 px or more (sub-pixel rounding; least on the page 4.0). Mutant tempgap0 FAIL 11 (0.1 px).
  - 5 (real, a test gap; finding 6) the listed cases (FALL) only needed 0-10 px under whatever lay above, the sub-line too, so the line
    under the whole reading passed. cardRule now measures riseT (under the big temperatures and drawings above it, 0-10 px) and
    subBelow (every row of the sub-line under the line: the band); all 127 listed cases riseT 4, subBelow. Mutants fall100 (the band
    dropped at 100% text) FAIL 11 (riseT 25.9, the sub-line above), fallunder (at every size) FAIL 20. The finding's "a screen reader
    reads it after the sub-line" holds for both (the line is after .rwx-main in the DOM); the place is what changed.
  - 6 (real, a test gap; finding 7) forced colours read only the card's line's display. q101 media now reads it in light and dark: not
    forced-color-adjust none, no feather, CanvasText (a probe span's), not the card's background. Mutants cardfca (the line) FAIL 2 and
    cardfcaall (#rWeather and #runWx) FAIL 2.
  - Runs (fred101 = 51e26c3, sha1 cacd589d; probe101/rv3/runs.sh, logs and summary.txt in probe101/rv3/runs/; one at a time):
    - q101 `OK: item 101: Holidays and the birthday look (337 checks)` (570 s), main second; syntax: every inline script of index.html
      parses (probe101/rv3-fix/syn.mjs `OK 5 inline scripts parse`), sw.js, q101.test.mjs and mut101.mjs node --check.
    - mut101 (probe101/w/mut101.log, 3833 s): the 11 new dbgline FAIL 4, dbgart FAIL 1, holbox FAIL 37, holwide FAIL 20, holnarrow
      FAIL 2, noz FAIL 4, tempgap0 FAIL 11, fall100 FAIL 11, fallunder FAIL 20, cardfca FAIL 2, cardfcaall FAIL 2; again on the
      new CSS and fit: cardall FAIL 7, cardup FAIL 36 (both patches moved to the new rule), cardlow FAIL 36, cardwhole FAIL 24,
      tilesup FAIL 35, subgap FAIL 13, namesplit FAIL 28, fitonce FAIL 34, runfit FAIL 8, noband FAIL 29, noty FAIL 2. 99 mutants
      in all, every one builds on 51e26c3 (DRY=1); the other 77 untouched and not run again.
    - q100 `OK (388 checks)`; q99 `OK (8650 checks)`; q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)`; q97 `OK (128
      checks)`; motion `OK ... (27 checks)`; smoke `OK (14 checks)`; contrast `OK: contrast AA on 17 screens ... (60 checks)`; layout
      320 and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test 1842 tests, 1795 pass, 0 fail, 47 todo.
    - budgets: no clean verdict, the host busy only (the owner's Spotify renderer at about 145% CPU; the host reference 1.8-2.3 ms a
      frame at 6x against quiet at most 1.8): four runs `FAIL 21`, `FAIL 3`, `FAIL 21`, `FAIL 21`, every failure a host busy line, no
      other rule failing; the second judged 14 of 17 screens, costliest 2.09 ms a frame (4 ms allowed), and passed every other rule
      (nodes at most 589, at most 16 animations running, nothing off screen or hidden). The change touches no animation or node count.
      To repeat on an idle Mac.
  - Committed: app 51e26c3 on q101-holidays (part 1), pushed; kit db6bf37 (q101.test.mjs 337 checks, mut101.mjs 99 mutants), then
    this part and the HANDOFF row. No part 2: no run needed a fix (budgets as above: the host busy only).
  - Open: none of the 7 findings was unreal. The contrast audit still drops covered text (item 100's deferral); q101 theme holds the
    line meanwhile. The sign-offs, Thanksgiving's art and the dates to watch as before.
- Review round 4 (Dec 1, Mac Studio; the reviewers on 51e26c3: 1 confirmed finding, a test gap in q101 (tests lens)). The worktree and
  the kit were clean (no interrupted attempt). Cache stays v125, bundle v9 unchanged.
  - 1 (real, a test gap; and the app fix it turned up) q101 never held the line's place on WebKit, the iPhone's engine: its six WebKit
    cards checked only the hit test (cover, own), never cardRule, and its one WebKit box (320 px / 200%) had no `whole` and no `short`;
    and WebKit at scale 1 is not "100%": open() sets no root there, so the app's `-apple-system-body` gives the Mac's 13 px (no case in
    either engine ran at the iPhone's 17 px). Reproduced on the reviewers' mutants with q101 as it was (both `OK 337`): the card's line
    left at its 6px margin in WebKit only (`@supports (font:-apple-system-body)`, the app's own Dynamic Type test) sat 63.7 px under
    fred at 390 px / 17 px (build check round 1's problem 3); the box's line inline under the same test split around him at 375 and
    390 px / 150% ("Happy Lunar New" beside him, "Year" under: round 2's problem 3); at 320 / 200% it stays whole, so that size alone
    cannot catch it. Fix (kit): a `webkit` section (the two old WebKit blocks moved into it; fitOf, holFit, FC and DAYS now top level):
    the box (Lunar New Year, Valentine's Day) at 320/200, 375 and 390 px at 150% and 17 px, 430/150 under the fit section's rules,
    whole and short included; the card and the run's card under cardRule, every look, at 17 px (375 / 390 / 393 / 402 / 430 px, the
    hot forecast at 390, the cloudy at 430, the run's at 390), 24 px (375: item 98's cut, no line; 390, 430, the run's 390) and 13 px;
    each case labelled by the root it measured. FALL_WK lists the 48 cases WebKit puts right under the temperatures (riseT 4, the
    sub-line under it: 22 at 17 px, 26 at 24 px; keyed `wk<root> <forecast> <look> <w>[ run]`), and every case off fred's feet must be
    listed. Running WebKit at 13 px showed the app's own bug: where the reading is shorter than fred (the Mac's 13 px, at 430 px and on
    the computer layout at 1440 and 1600 px, every look, ride and run) holCardFit left the line where it fell, 2.3 px into his feet
    (Chromium at a 13 px root 1.6 px; at 14 px and up it falls below them). Fix (app, 7ae53c1): in holCardFit's `at`, a line above his
    feet goes down to them (`y=feet`, up below 0) and --hol-up is set when `Math.abs(pick.up)>.5` (margin-top 6px minus it); now 2 px
    under his feet there, --hol-up -4.3px; it acts only where the line falls above his feet (the 630 Chromium cases pass as before,
    FALL 127; at the contact sheet's 430 px and 16 px text the line falls below them and is drawn up: not rebuilt). q101: the webkit section's 13 px cards (430, 1440, the run's
    430) and Chromium's card at a 13 px root (430, 1440: labelled "13 px root"); q101 `OK (360 checks)`. Mutants: wkcardlow (WebKit only, the 6px margin) FAIL 15, wkboxsplit (WebKit only, inline) FAIL 4 (375 and
    390 px at 150%, both looks), feetover (51e26c3's `at` and setter) FAIL 7 (Chromium and WebKit 13 px cards, both FALL lists);
    cardlow moved to the new setter line. 102 mutants, every one builds on 7ae53c1 (DRY=1).
  - Runs (fred101 = 7ae53c1, sha1 6e4a7cbe; probe101/rv4/runs.sh, logs and summary.txt in probe101/rv4/runs/; one at a time):
    - q101 `OK: item 101: Holidays and the birthday look (360 checks)` (661 s), main second; syntax: every inline script of index.html
      parses (probe101/rv3-fix/syn.mjs `OK 5 inline scripts parse`), sw.js, q101.test.mjs and mut101.mjs node --check.
    - mut101 (probe101/w/mut101.log, 3546 s): the 3 new wkcardlow FAIL 15, wkboxsplit FAIL 4, feetover FAIL 7; again, as each patches
      holCardFit or its card: cardlow FAIL 38, cardup FAIL 38, cardwhole FAIL 24, tilesup FAIL 35, subgap FAIL 13, namesplit FAIL 28,
      fitonce FAIL 34, runfit FAIL 8, noband FAIL 29, noty FAIL 2, holnarrow FAIL 2, tempgap0 FAIL 11, fall100 FAIL 11, fallunder
      FAIL 20; the other 85 untouched and not run again.
    - q100 `OK (388 checks)`; q99 `OK (8650 checks)`; q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)`; q97 `OK (128
      checks)`; motion `OK ... (27 checks)`; smoke `OK (14 checks)`; contrast `OK: contrast AA on 17 screens ... (60 checks)`; layout
      320 and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test 1842 tests, 1795 pass, 0 fail, 47 todo.
    - budgets: the host busy only (the owner's Spotify renderer at about 110% CPU): `FAIL 4`, `FAIL 21`, `FAIL 21`. The first judged all
      17 screens, costliest 2.3 ms a frame (4 ms allowed), nodes at most 589, at most 16 animations running, no insert over 50 ms; its
      four failures the self-tests' host busy lines (the walk's own self-test "a gap under each rule (the host busy: the screen pushed
      the reference up)"); the other two every failure a host busy line, no other rule failing. To repeat on an idle Mac.
  - Committed: app 7ae53c1 on q101-holidays (part 1), pushed; kit b65f385 (q101.test.mjs 360 checks, mut101.mjs 102 mutants), then
    this part and the HANDOFF row. No part 2: no run needed a fix.
  - Open: the finding was real. Not checked in WebKit: the 19 and 21 px roots (the reviewers' wider matrix, 324 cases, all passing on
    51e26c3 with 83 under the temperatures) and the iPhone's smallest 14 px; Chromium below 13 px (a browser's "small" default) not
    measured. The sign-offs, Thanksgiving's art and the dates to watch as before.
- Review round 5 (Dec 1, Mac Studio; the reviewers on 7ae53c1: 2 confirmed findings, one app bug (perf lens) and one test gap (tests
  lens)). The worktree and the kit were clean (no interrupted attempt). Cache stays v125, bundle v9 unchanged.
  - 1 (real, app) On a page Chrome's or Edge's Translate rewrote, holCardFit threw on every fit. The page is `lang="en"` with no
    `translate="no"`, so a rider whose browser speaks another language is offered "Translate this page"; Translate puts each text
    node in two `<font style="vertical-align: inherit;">`, and `at` read `P.firstChild.data` (an element there: "Cannot read properties
    of undefined (reading 'matchAll')"). holCardFit had already cleared --hol-up, --hol-w, --hol-dn and the band, so the line fell from
    fred's feet to under the reading (2 to 56.9 px at 390 px, 2 to 13 px at 720 and 1440 px), and fitAll (try/finally, no catch)
    stopped at wxFitRows every time: fitOne, mstFit, mxFit and whlFit never ran while the line was laid out, and each fit pushed
    another TypeError into DBG_ERRS. Reproduced on fred101 (sha1 6e4a7cbe) with the finder's probe (probe101/rv5-perf/p4-translate-shot.mjs:
    5 errors, the line's style emptied); main and Holiday looks off show none. Fix (app, cbdae43): `at` reads the words of every text
    node under the line (a SHOW_TEXT TreeWalker, one Range per word in its own node; no words: none split), and each card's fit runs in
    try/catch that puts back the line's inline style and the band it had before and logs the error (console.error, as syncFire does),
    so one failing card keeps its last fit and never stops fitAll's later fits. Not `translate="no"`: the line is real text a
    translated page should translate. The probe after: 0 errors, the line 2 px under his feet translated and after a resize, at 390 and
    1440 px. q101: a `translate` section (390 x 844 and 1440 x 900, Diwali after Crunch): every text node of #results wrapped as
    Translate does, the line "Feliz Diwali", a `.row` planted with a stale `fit-col` (fitOne takes it off when it runs), a resize and
    back: no page or console error on that page, the line under cardRule at his feet before and after, the row refitted. cardOf reads
    the line's words from every text node too. Mutants: trfirst (`at` on the first child again, the catch kept: logged, FAIL 3),
    trthrow (7ae53c1's `at` and no catch: FAIL 3).
  - 2 (real, a test gap) q101 never checked the box after it changed from one holiday look to another with the page open: every box
    check opened a fresh page or went between a look and none (which removes #planSkyH and builds it anew), so holLine's in-place
    update never ran for the box; the card's shiftDays loops did change look to look but never asked for fred's drawing (s.same).
    Reproduced: the reviewers' boxstale (the box's span built only when the line is empty) kept "Happy birthday" on Halloween, "Tour de
    France" on the 4th of July, "Happy holidays" at Hanukkah's eve, and "Happy Hanukkah" (shown and read) after Cultural and religious
    holidays was tapped off on Dec 25 2027; q101 as it was passed it (`OK (360 checks)`). The app is right (no app change). Fix (kit):
    midnight: the box changed in place (the same #planSkyH element, marked before and asked after) from the birthday (Oct 30) to
    Halloween at midnight, from winter to Hanukkah at 16:00 on Dec 24 2027, and from the Tour to the 4th of July (Jul 3 2027, back in
    front the next day): the new day's words, the old ones neither shown nor in the box's accessibility snapshot, fred drawn in the
    new look; switch: Dec 25 2027, Cultural and religious holidays tapped off then on with the page open: the same element winter,
    "Happy holidays" (no "Hanukkah" in the snapshot), then Hanukkah, fred drawn in each; card and webkit: each look reached in place by
    shiftDays requires fred's drawing (s.same) where he shows. Mutant boxstale (midnight,switch) FAIL 4.
  - Runs (fred101 = cbdae43, sha1 20b4dbd0; probe101/rv5/runs.sh, logs and summary.txt in
    probe101/rv5/runs/; one at a time):
    - q101 `OK: item 101: Holidays and the birthday look (366 checks)` (709 s), main second; syntax: every inline script of index.html
      parses (probe101/rv3-fix/syn.mjs `OK 5 inline scripts parse`), q101.test.mjs and mut101.mjs node --check.
    - mut101 (probe101/w/mut101.log, 3668 s): the 3 new trfirst FAIL 3, trthrow FAIL 3, boxstale FAIL 4; again, as each patches
      holCardFit or runs the card loops now asking for s.same: cardup FAIL 38, cardlow FAIL 38, cardwhole FAIL 24, tilesup FAIL 35,
      subgap FAIL 13, namesplit FAIL 28, fitonce FAIL 34, runfit FAIL 8, noband FAIL 29, noty FAIL 2, holnarrow FAIL 2, tempgap0
      FAIL 11, fall100 FAIL 11, fallunder FAIL 20, wkcardlow FAIL 15, feetover FAIL 7. 105 mutants, every one builds on cbdae43
      (DRY=1); the other 86 untouched and not run again.
    - q100 `OK (388 checks)`; q99 `OK (8650 checks)`; q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)`; q97 `OK (128
      checks)`; motion `OK ... (27 checks)`; smoke `OK (14 checks)`; contrast `OK: contrast AA on 17 screens ... (60 checks)`; layout
      320 and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test 1842 tests, 1795 pass, 0 fail, 47 todo.
    - budgets: three runs with the host busy only (the owner's Spotify renderer at about 110% CPU): `FAIL 18`, `FAIL 13`, `FAIL 8`,
      every failure a host busy line (the third judged 11 of 17 screens, costliest 2.45 ms a frame), no other rule failing; the fourth,
      the host quieter, `OK: fred world budgets: 17 screens ... (62 checks)`: all 17 judged, costliest 1.47 ms a frame (4 ms allowed),
      nodes at most 589, at most 16 animations running, the slowest insert 15.3 ms at 6x (50 allowed). Logs budgets-1..3.log and
      budgets.log.
  - Committed: app cbdae43 on q101-holidays (part 1), pushed; kit 94d390e (q101.test.mjs 366 checks, mut101.mjs 105 mutants), then
    this part and the HANDOFF row. No part 2: no run needed a fix.
  - Open: both findings were real. The catch in holCardFit has no mutant of its own (taking it out alone changes nothing while `at`
    holds; trthrow takes both out). Translate was simulated (headless Chromium cannot run it): the wrapping as Chrome does it, the
    line's words changed; a real translated page in Chrome or Edge not tried. Looks unchanged (contact sheet kept). The sign-offs,
    Thanksgiving's art and the dates to watch as before.
- Review round 6 found nothing; the review ended at cbdae43.
- Kit step (Dec 1, Mac Studio; q101-holidays cbdae43, v125). The kit and the worktree were clean (only the worktree's untracked
  node_modules link): no interrupted attempt. The page rebuilt from cbdae43 with mknull.sh (fred101/null.html, sha1 20b4dbd0, the same
  as review round 5's). Scratch: kit101/.
  - Screens: the build's 17 (kit d18f2e6, needs '#prowBtn-holidaylooks', each its own clock) shot again on this page as the audits open
    them (kit101/shots.mjs, kit101/shots/, the state each printed): plan-hol-diwali and -card (sun: the diya, "Happy Diwali" beside
    him in the box, 2 px under his feet on the card), -birthday and -card (rain: the party hat and cake, Thu Oct 29), -halloween and
    -card (rain: the ghost), -race-day-run and -run-card (the run's graphite, sun: the bib "26", "Race day" in #runWx), -winter and
    -card (snow: the hat and sweater, "Happy holidays"), -winter-none (no forecast: no temperature, the cap's place), -memorial-day
    (sun: the small flag, "Memorial Day", no "Happy"), -lunar-new-year-night (8:00 PM: no sky, the lantern), -hanukkah-320-200 (snow)
    and -eid-run-320-200 (graphite, rain: the line under fred at 200%), desktop-plan-hol (1280 x 800: the box under the ticket) and
    desktop-plan-hol-results (1440 x 900: the card beside the plan, "Happy" over "Diwali" at his feet). Each shows what its name says.
    A probe of the five card screens at the layout audit's 12 sizes (kit101/cardstates.mjs): the line at his feet (2 px at 100%, 1 px
    at 150%), one row or "Happy" over the name (at 150% for most looks, and Halloween at 430 px 100%), no line where item 98's cut leaves fred out
    (320 px, 375 px at 150%, 200% text); never the band (the sub-line moved down under the line) and never the place under the big
    temperatures, the two states build check round 2 added after the screens were written. Added plan-hol-lunar-new-year-card (Feb 6
    2027 10:00, sun, the ride's card): the line 4 px under the temperatures with the band at 375 and 390 px, 100% (31.5 px under his
    feet) and at 390 and 430 px, 150% (82.4 px; q101's FALL), at his feet with the band at 430 px, 100% (2 px); shot at 390 px: "Happy
    Lunar New Year" right under "70°", "Sunny · warming to 70° by 10:30" under it. The screen's comment names the 100% widths and 430
    px at 150%; 390 px at 150% is FALL too (as measured here). Not added: the Mac's 13 px root (the audits open Chromium at 100/150/200%
    of 16 px; q101's webkit section and Chromium's 13 px root cases hold it), the translated page (a simulated rewrite, q101's
    translate section: not a state the app opens) and the line box hugging its words (every card screen shows it). On main's page all
    18 print `skipped (needs #prowBtn-holidaylooks)` (kit101/shots.mjs on fred/null.html: `OK 0`). run() already skips a screen whose
    needs is absent (item 91's).
  - layout's KNOWN_ON_MAIN entry for plan-saved (#calcBtn + #planSavedView at 150%/200%) is out: item 100's fix is on main (a2d78ab;
    origin/main 35d6678 changed only data/ironman.json since). `LAYOUT_ONLY='^plan-saved$'` at 320/375/390/430 px x 100/150/200% without
    it: `OK ... (4 checks)`, "0 known on main" at every width, on this page and on main's (fred/null.html, a2d78ab, sha1 b066bd39).
    Measured (kit101/saved.mjs), the same on both pages at every width and text size: Crunch ends 8 px above the strip, no overlap (430
    px 150%: Crunch 666-722, strip 730-783; the entry's figures were Crunch 710-766 under the strip 730-783). The whole kit run below
    printed no note for it. RESUME.md's line that promised it now says it came out.
  - runkit (KIT_ITEMS unset, KIT_MAIN default fred/null.html = main a2d78ab; kit at ae5dca5's code, the run started after both changes
    above and nothing but these notes changed after it; log folder logs/runkit-20261201-120015-35768): `kit: OK: 20 steps passed, 0
    item tests skipped (11497 s)`, every line OK on the first run: answer 1795 pass, 0 fail; smoke 14; contrast 179 screens (4 known on
    main, 384 checks); layout 166 screens (482 opened) at 320/375/430 and 179 (521) at 390, no new failures (its per-width notes of
    unseen KNOWN_ON_MAIN entries are main's, as on item 100's run: settings-gels, pRaceName, neTitleIn, pRatio); inventory nothing
    removed; motion 187 screens (56 checks); budgets OK on the first run (179 screens, all with fred world art, every one walked, the
    frame judged on 69, costliest 1.52 ms on plan-hol-winter-card, the host reference 1.05-1.75 ms, the slowest insert 25.1 ms at 6x
    on plan-avatar-rider; the new screen 578 FW nodes, 0.63 ms a frame; its only "host busy" lines are self-tests' own); q91 324, q92
    285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 366.
  - mut101, every mutant once on the final page (fred101 = cbdae43, v125, sha1 20b4dbd0; main fred/null.html a2d78ab; Dec 1, nothing
    else running; probe101/kit/mutall.sh, MUT_BASE=probe101/kit: probe101/kit/w/mut101.log, per-mutant logs
    probe101/kit/mut101-<name>/): 105 mutants, every patch applies to today's text (DRY=1 first), 104 FAIL on the first run (7370 s).
    One passed: roomfull (fred's room down to his feet again, -14px) `OK (125 checks)`, untouched since build check round 1 and not
    rerun after d257d2e made the box's line one piece (boxsplit's inline-block), which can't be split around him any more. Reproduced
    (probe101/kit/roomfull/, probe.mjs on both pages): no row of either line moves (fit's 96 cases; a sweep of 320-440 px x
    100/125/150/175/200% text showed only a passing redraw of item 100's line, on both pages alike); the piece, when too wide for the
    room beside him, is pushed down to the room's end, so it sits 3 px lower (14 of fit's cases), or 0.31 px lower where it started
    inside the room's last 3 px (15 cases at 200%, the window build check round 1 found), and the box grows 0-3 px. Fixed in q101 (no
    loosening): holFit also measures where the piece starts, and fit checks each case: where the flow puts it (6 px under the reading)
    or, pushed, at the room's end, 3 px above his feet, no lower (`up`, `drop` in its detail). The real page: drop 0 at all 62 fit cases
    and at all 1316 probe cases (fit's 8 looks at its sizes; 4 of them every 2 px from 320 to 440 px at the 5 text sizes). roomfull
    rerun: `FAIL 29`; q101 on the real page `OK: item 101: Holidays and the birthday look (428 checks)` (711 s; 62 more than the runkit
    above). mut101.mjs's comment on roomfull says so.
  - No app change (the worktree stays at cbdae43, cache v125), no exemption added; one KNOWN_ON_MAIN entry removed; one screen added.
  - Open (unchanged, not this step's): the sign-offs before shipping (someone who celebrates reviews the Hanukkah, Diwali, Eid and
    Lunar New Year looks; Mark confirms Memorial Day's quiet line); Thanksgiving's art reads as race day without its line (the
    bundle's, for the design chat); the dates chosen on purpose (Diwali's US date, Eid from 2027 a forecast, Lunar New Year in China
    time, the Tour 2029-2031 by the pattern); q101's FALL and FALL_WK lists are decisions (build check round 2, review round 4); main's
    own bugs in HANDOFF.md's open items. Next: log item 101 and merge it after the sign-offs.
- Merge (Dec 3): Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers Memorial Day's quiet line and the two
  logged choices (Easter weekend "Happy spring" on Saturday and Sunday; Memorial Day under Holiday looks only); the review by someone
  who celebrates was not done: Mark waived it on Dec 3, 2026 ("Ship without it"). Both are in QUEUE_LOG. Logged on q101-holidays
  (f73c621) and merged (main f3d8c1e, v125): the merge differs from q101-holidays f73c621 only by main's own commits (the news and
  ironman data); npm test 1795 pass, 0 fail on main; the answer-sheet run and the live sw.js (`fred-shell-v125`) checked.
  - fred/null.html is now main with item 101 (f3d8c1e, v125, sha1 20b4dbd0: the same index.html as fred101's cbdae43; the old page
    kept as fred/null-a2d78ab-v124.html), so item 101's 18 screens run on main from here on. q101's main section taught: main before
    item 101 has none of it; main with item 101 has all of it, not a part (on Diwali the box's look and "Happy Diwali", the card's after
    Crunch, both switches on); item 100's page still none. On the new main: q101 main `OK (3 checks)`; a copy of main with the line
    misspelt `FAIL 1`; the old main `OK (3 checks)`; q97-q100 and q102's main sections OK.

## Item 102 · KOM Kitty season (cache v126)
- Build (item 102's build step, Mac Studio, 2026-12-01; q102-kitty in wt-q102 from q101-holidays cbdae43, stacked: it merges right
  after item 101, and takes q101-holidays again if that moves; fred world v9 unchanged: the bundle check found nothing blocking).
  - Deadline: item 102 ships only if it is on main by Jan 1, 2027 (it shows from Jan 2); built Dec 1, ready to merge right after item 101.
  - Decisions already made (Mark's and the app chat's), followed:
    - Cache v126 (sw.js CACHE and APP_BUILD), once, in this step (647ac88). Bundle v9 as inlined (FW.version '9', built 2026-11-20 17:38
      EST, fwJs sha1 3efc2de2, byte for byte handoff/fred-world.js): it has FW.kitty, FW.bike, FW.bird, FW.box, KOM_SEASON {start '01-02',
      chaseEnd '01-04', end '03-06', look 'cheeky'} and FW.komPhase. No change to the art, so nothing for the design chat blocks this.
    - The date: the device's local date now (FW.komPhase(t), t holAt's Date): chase Jan 2-4, takeover Jan 5 - Mar 6 (Feb 29 inside it),
      Mar 7 back to normal. Chosen again at midnight with the app open and when it comes back to the front by item 101's holArm / holTick
      / holCur (no second timer): holNow now returns {k, L, K}, k = fred's look id | the season's phase, so Jan 4 -> Jan 5 (both Kitty's
      tier) is a change too.
    - Where: only item 100's sky box (#planSky): the ride, the run (graphite), the computer layout's box under the ticket. The weather
      card (#rWeather, the run's #runWx) keeps fred in the weather look or a higher-tier look of item 101's (wxFred: K only when
      W.id==='planSky'). Fred at most once on screen: the chasing or peeking fred is the box's .rwx-fred spot (wxFred's), Kitty a spot of
      his own (.rwx-kom); the box hides after Crunch as item 100 decided.
    - Chase (102.1): fred worried on his bike, FW.bike({rider:'fred', mood:'worried', wear}) in a .fw-chase-fred wrapper; Kitty on his,
      FW.bike({rider:'kitty', frame:'#9FD4E0', take:'cheeky'}) in .fw-chase-kitty, with three .fw-speed-l lines trailing him (review.html's
      story-chase). Takeover: FW.kitty({take: KOM_SEASON.look}) in fred's place (his spot's size and corner), fred FW.bird({wear:['bare'],
      mood:'worried', cast:false}) in .fw-peek at the box's bottom edge (review.html's story-takeover). The sky stays the forecast's (item
      100's wxSkySet untouched) and item 100's line (time · place · temperature) stays word for word.
    - Motion under the round rules: both spots mounted with fwMount (Kitty's key kom:<phase>[:n], fred's wx:kom:<c|t>[:<look>][:n]), each
      moving 6-8 s when first seen in an app open, then still; again only when what it shows changes (a phase change moves both; a day's
      look inside the season moves fred alone, Kitty kept). The self-animating wrappers (fw-chase-kitty, fw-chase-fred, fw-peek,
      fw-speed-l) are inside the drawing strings, children of the spots, never o.cls (kit2/HANDOFF's note; the bundle check's problems 1
      and 2): fwm's layer, the settle, .mo-off, print and forced colours all cover them. o.cls: fred's peek fw-bird (his flap), the chase
      none (two loops fewer). Still under Reduce Motion and with Animate the world off; the still pose shows both characters as the phase
      means (below).
    - The line (102.2): p#planSkyK.pvs-k "KOM Kitty season · fred is back Mar 7", real text in the box's region (after #planSkyL and item
      101's #planSkyH), the art aria-hidden. Two inline-block pieces (KOM_LINE: 'KOM Kitty season ·' and 'fred is back
      Mar 7'), as item 100's .pvs-p and item 101's .pvs-h: each whole beside the art or under it, no row starting with a dot, "Mar 7"
      never split. The day line's type (700 .9375rem/1.3, --text), the feather over the sky (light and graphite), z-index 3 with the other
      words. Titles only (item 76).
    - The order (102.4), item 101's holAt exactly: care > birthday > race day > KOM Kitty (holKitty, filled: {id:'kom', kom:true, phase,
      look, line}) > other holidays > the weather look. Kitty is box-only, so holNow keeps the box's season (K = holKitty(now), under
      Holiday looks) apart from fred's look (L = holAt's, null when Kitty's tier won): on a care holiday, the birthday or race day inside
      the season the box shows the season, fred (chasing or peeking) wears that day's look and its line shows with the season's; the card
      wears that day's look. On a lower-tier holiday in the season (Valentine's Day, every year; nothing else falls there) Kitty's tier
      wins: no Valentine's look anywhere (box: the season with fred bare-headed; card: the weather look).
    - The switch (102.5): Holiday looks off: no Kitty anywhere (holAt returns before holKitty, and holKitty itself answers null with
      o.looks false). Cultural and religious holidays does not touch it (on Lunar New Year with it off: the takeover, fred bare-headed, no
      day line). No new setting, no new field; the Holiday looks row's search words gain "kom kitty cat season" (data-kw only).
    - 102.3: manifest.webmanifest and the icons untouched (git), the icon links item 101's, nothing swaps them at run time. No Strava,
      segment or Zwift wording in the item's lines (the line's "KOM Kitty" is the spec's own name). The Strava badges live in Settings ›
      Connections / Strava (view-profile) and Volume (its season card and sheets): another view, on the phone and on the computer layout
      alike, so the box is never on the screen with them (q102 once opens settings-strava, volume-season, volume-view and desktop-volume
      with a season clock: badges shown, no box, no Kitty; back on Plan: Kitty, no badge).
    - Print: the art out (.r-wx>.rwx-kom with .rwx-fred), the lines kept without the feather, the box the lines' height (no band, no
      room). Forced colours: the art out (item 97's spot rule), the box's edge kept, the lines in the system colours, no band.
    - Copy for troubleshooting: the season and its line never reach the report's screen text (it copies #results only; the box is not in
      it). The season is date-only, not personal (the report's own date says it), so nothing is added to DBG_DROP_SET or the privacy note;
      holidayLooks stays in the report's settings as before. q102 copy checks dbgDump() on Feb 2 before and after Crunch (390 and 320 px).
  - My decisions, with why (for Mark):
    - The still pose: fred peeking. The bundle's fw-peek rests fully up (0%, 65%, 100% transform none) and ducks 60% of his box below;
      the spot sits so that at rest 70% of him (head, worried brows, sweat drop) shows over the bottom edge and the rest is clipped by the
      box: after the settle, under Reduce Motion and with the switch off the box still shows Kitty in charge and fred peeking, as the
      phase means; in motion he ducks out of sight and back up twice in the 6-8 s ("now and then" is that play on each app open and on a
      change: no endless loop, round rule a). Tucked away would have hidden fred entirely in every still state.
    - The takeover's place: Kitty exactly where fred sits (item 100's room beside him unchanged, so item 100's and 101's line fits hold);
      fred smaller (--kp, .68 of the box's fred) just left of Kitty at the foot (1.36 x his size from the box's right: clear of Kitty's
      box), a band at the foot (.rwx-g padding-bottom) keeping every row above him. The box grows only where rows reach the foot (390 px
      at 100%: 128.9 px, item 100's box 114-ish; 320 px at 200%: about 337 px).
    - The chase's place: a strip at the box's foot, right-aligned, fred ahead; each bike min(1.4 x the box's fred, 46% of the content
      width), so at 320 px fred's body is about 58 px, at 390 px and wider 62 px (the bike's rider is drawn at .8: body = bike width / 2;
      FW.box's 1.6 scale is not used); the svg pulled up by 7.8% of its width (the viewBox's empty top band); item 100's room beside fred
      is off in the chase (the rows take the box's width over the strip). Box 187 px at 390 px, 100% text.
    - Three speed lines, not review.html's four, in the box's own ink (--text-body; white would vanish on the panel): one loop fewer. A
      chase screen with the busiest crew stays under 30 running animations (measured 23 at 430 px with the crew moving).
    - Two spots, not one: each bike its own fwMount (Kitty's and fred's), so each insert is about half the chase's (the bundle check's
      cold 22-25 ms at 6x for the pair), and fred stays the one .rwx-fred spot the kit's "fred once" checks count.
    - A clear night (the ride after dark: no sky): the season's art is still, as item 98 keeps fred still on a clear night (keys :n).
    - The run's graphite: shown as on the ride (decorative, aria-hidden; the line carries the meaning). Kitty's ink outline and the
      tyres sit low on #34343C (bundle check problem 7): for Mark: keep, leave Kitty out on the run, or ask the design chat for an
      on-dark Kitty and bikes (one CSS rule would leave him out).
    - Valentine's Day never shows its look any more (it is always inside the season): logged for Mark; the order the task fixed.
    - q101 on item 102's page: item 101's checks are unchanged; its dates and overlap sections read holAt with the real season (want()
      gives 'kom' Jan 2 - Mar 6 under the care holidays, the birthday and race day: stronger than before), and its screen sections open a
      copy with Kitty's slot empty from the first line (q101-hook-nk), so item 101's own box and card rules (Lunar New Year, Valentine's
      Day, Eid 2028-2031) are still held on its page; q102 holds the season's screens. On item 101's page q101 is as it was.
    - tests/engine/holidays.test.mjs taught the season where it changes item 101's answers (Valentine's Day, Lunar New Year with
      Cultural and religious holidays off, a late-February day: 'kom'), nothing loosened; tests/engine/kitty.test.mjs new (6 tests).
  - Bundle check facts (probe102/bundle, from the check before this step): v9 draws Kitty's own tail mark (an orange dotted tip, no Z),
    nothing clipped at any SVG edge (item 97's design-chat note was v4's); every loop starts and ends at its rest pose; through fwMount
    everything settles by 8.1 s; komPhase matches every day 2026-2032 in 9 time zones; the bundle's JS and CSS name no Zwift, Strava,
    segment or leaderboard. Asks for the design chat (none blocks item 102): the shipped CSS comment "KOM Kitty: the Z-tail swishes"
    (cast.css:92) and style-guide.md:308, handoff/HANDOFF.md:26, review.html:168 and 172 still say Zwift-style Z: reword in a later
    bundle; small art flaws: on the bike Kitty's arm covers "KOM" on his jersey, the stolen-cap pose's cap sits on his ear above the paw,
    his right whiskers cross the tail, fred's feet dangle on the bike, the birthday's party hat sits over fred's cycling cap on the bike;
    komPhase throws on a non-Date (the app passes only Dates and guards with instanceof).
  - Built (index.html; 647ac88, 99c1af9): the q102 block in item 101's holiday code (KOM_LINE, holKitty, holNow's {k, L, K}, holKom,
    komLine, komSpot), wxFred's season branch for the box (fred's chase and peek drawings, the box's data-kom, the season line, Kitty's
    spot; fred's spot put in after Kitty's so fred rides in front), the CSS block "q102 kitty" (the takeover's places and the band, the
    chase strip, the speed lines, print and forced colours), .pvs-k beside .pvs-h in the words layer, the feather (light and graphite)
    and print rules; the Holiday looks row's data-kw; cache v126; package.json's test list; tests/engine/kitty.test.mjs (6 tests: the
    season every day 2026-2032 at three hours in New York's time zone, the order with Kitty, both switches, the look and the line word
    for word, no throw on a bad date) and holidays.test.mjs taught the season (3 expectations).
  - Kit (kit2):
    - lib/screens.mjs (0762c1a): 14 screens, needs 'css:#planSky .pvs-k' (skipped on item 101's page and on main: probe102/kit/shots.mjs
      prints "skipped" for all 14 on both), each its own clock: plan-kom-chase (Jan 3 2027) and -takeover (Feb 2 2027), -takeover-lunar-
      new-year (a care holiday), -takeover-birthday and -chase-birthday, -takeover-valentines and -takeover-valentines-card (the card
      after Crunch in the weather look), -chase-run and -takeover-run (graphite), -chase-320-200 and -takeover-320-200, -chase-still
      (Animate the world off), desktop-plan-kom-chase and -takeover (1280 x 800). Every kit screen opens with Reduce Motion on, so each
      is the still pose. Each checked on a screenshot (probe102/kit/shots/): the phase, the look and the lines its name says.
    - q102/q102.test.mjs (sections cache, icon, dates, screen, midnight, drawn, once, line, fit, order, switch, motion, media, desk,
      copy, wording, webkit, main; its header lists every check; a hooked copy hands out FWM, holAt, holKitty, KOM_LINE, dbgDump).
    - q102/mut102.mjs: 56 mutants, each a one-place change on fred102 (probe102/mut102-<name>/), run on the sections that guard it.
    - tools/runkit.sh: q102 after q101 (its numeric sort already does; the comments say so).
    - q97 taught item 102 as item 101 taught it (LATER: item 102, has `\nfunction komSpot(`, spots ['.rwx-kom'], fns ['holKitty',
      'komSpot']); q101 taught item 102 (its dates and overlap read the real season; its screen sections open q101-hook-nk, Kitty's slot
      empty; see My decisions); q98's self-test mutation 'newstill' matches fred's spot put in after Kitty's (3d82ef3).
  - Runs (fred102 = q102-kitty 99c1af9, v126, sha1 c6cc1006; main fred/null.html a2d78ab; probe102/kit/runs.sh, logs and summary.txt
    in probe102/kit/runs/; one browser test at a time; the Mac shared, the owner's Spotify renderer at about 110% CPU throughout):
    - q102 `OK: item 102: KOM Kitty season (186 checks)` (299 s), main second; on item 101's page as the item page `FAIL 65`.
    - mut102 (probe102/w/mut102.log, per-mutant logs probe102/mut102-<name>/q102.log): 56 mutants, every one builds on 99c1af9's page;
      54 FAIL on the first pass; two passed and the kit was fixed: skygone (the sky layer hidden in the season: drawn checked only that
      the layer was there; it now needs it shown, FAIL 4) and dbgbox (the box's clone in Copy for troubleshooting: the mutant's clone came
      in hidden after Crunch, so it changed nothing; reworked to copy it shown, FAIL 2). All 56 FAIL.
    - q101 `OK: item 101: Holidays and the birthday look (428 checks)` (713 s) on item 102's page with main second; q100 `OK (388 checks)`
      (538 s); q99 `OK (8650 checks)` (957 s); q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)` (after 3d82ef3; before it
      `FAIL 1`, the self-test's mutation text); q97 `OK (128 checks)`.
    - smoke `OK (14 checks)`; inventory `OK: inventory nothing removed (7 checks)`; motion `OK: ... Reduce Motion still on 14 screens ...
      (27 checks)` (no new @keyframes: the season's loops are the bundle's, run in .fwm.fwm-go); contrast `OK: contrast AA on 14 screens,
      no new solid colour blocks (0 known on main) (54 checks)`; layout 320 px `OK` (12 screens x 3 text sizes, 32 opened) and 390 px `OK`
      on the new screens.
    - npm test in wt-q102: 1848 tests, 1801 pass, 0 fail, 47 todo (kitty.test.mjs's 6 among them).
    - Contact sheet (for the sign-off): probe102/looks/make.mjs draws the chase and the takeover as the app draws them on fred102 (the
      kit's openScreen, Reduce Motion on: the still pose): a plain day, Lunar New Year, the birthday (chase and takeover), Valentine's Day,
      each in the box at 375 and 430 px on the ride (light) and the run (graphite), and one frame of each in motion (2 s and 1.2 s in) and
      the computer layout's box: `OK 6 rows, 28 PNGs` and index.html in Dropbox 00_T/handoff/item102-kitty/ (nothing else written there).
    - budgets (alone, on the 14 new screens, four runs: budgets-1..4.log): no frame verdict, the host busy every time (the reference
      1.76-2.47 ms a frame at 6x against quiet at most 1.8; every FAIL line, 16 a run, is a "host busy ... not judged" line), every
      other rule passing on all 14: FW nodes at most 677 (plan-kom-takeover-valentines-card; 1,200 allowed), running FW animations at
      most 24 (plan-kom-chase-birthday, the crew moving; 30 allowed), none with the page hidden, the frames read (busy) 1.5-2.4 ms, the
      slowest fwMount insert 38-46 ms at 6x (50 allowed). That slowest insert is Kitty's first mount on the page: the first SVG text in
      Permanent Marker ("KOM KITTY" on his jersey) starts the font's load and lays the drawing out cold (probe102/build/ins2.mjs: Kitty
      alone, cold, 3.4 ms at 1x and 16.7 ms at 6x, 8 ms without his text; warm 0.9 / 8); item 100's and 101's screens read 14 ms in the
      same busy run (budgets-cmp.log). fwMount's own call is under 1 ms (probe102/build/ins.mjs). To run alone again on a quiet Mac.
  - Open:
    - budgets' frame verdict on a quiet Mac (the kit step), and the insert margin: 38-46 ms at 6x against 50 on a busy host. If a quiet
      run reads over about 40, a fix is to have the font loaded before Kitty's first mount (document.fonts.load of Permanent Marker, then
      komSpot) or to mount him a frame later; not done here (the rule passes, and it would move the mount out of the render that dresses
      the box).
    - For Mark: Kitty and the chase on the run's graphite (shown; or left out by one CSS rule, or an on-dark Kitty from the design
      chat); Valentine's Day never shows its look now (always inside the season); the still pose (peeking) and the chase's size; the
      contact sheet (handoff/item102-kitty/index.html) for the sign-off.
    - For the design chat (later bundle, none blocking): the "Z-tail" wording in cast.css:92 and the docs; the small art flaws listed in
      the bundle check facts above.
    - Not checked: a real iPhone (WebKit at 320 px / 200% and 390 px / 17 px in Playwright only); VoiceOver reading the box's region.
    - Merge order: item 101 first (its sign-offs), then item 102 (q102-kitty merges q101-holidays again if it moved), review rounds and
      the kit step before Jan 1, 2027.
- Build check round 1 (Mac Studio, 2026-12-02; the acceptance checkers' six problems on 99c1af9; app afd2a54, cache v126 kept, bundle v9
  unchanged; fred102 = afd2a54, sha1 2be7d9f5; probe102/r1/, its runs.sh from probe102/kit/runs.sh, logs and summary.txt in r1/runs/).
  - All six reproduced and real; one app fix, five kit fixes. Each new or tightened check fails on the old build or its mutant (mut102:
    10 new mutants, 66 in all; every one builds on afd2a54's page).
    1. The takeover too tall for the screen at 320 px with 200% text (low): reproduced (probe102/r1/fitband.mjs): Lunar New Year 421 px
       in the 377 between the header and the Crunch bar, race day and the birthday's takeover 382, the birthday's chase 383. Cause: the
       line's longer piece, "KOM Kitty season ·", is 8.75 em at 22 px and up (Chromium and WebKit alike; 9.2 em at 15 px), 255 px at 30
       px against 254 px of words, so it broke over two rows and the line took three. Fixed (afd2a54): .pvs-k's font-size min(.9375rem,
       (100vw - 66px) / 8.9) (on a phone the words are the screen less 66 px: the page's gutters, the box's padding and edges): at 320
       px / 200% it steps to 28.5 px (not 30) and the line takes two rows; it never binds at 320 / 150% or wider nor on the computer
       layout (the contact sheet's 375 and 430 px boxes are unchanged, so the sheet was not redrawn). Lunar New Year at 320 / 200 is now
       378 px, Kitty's top to the box's bottom edge 366 px in 377 (both on the screen: probe102/r1/lny-320-200-view.png), race day and
       the birthday 339-340. My choice, for Mark: the line one step smaller there rather than the rider's whole box past the screen; the
       band and the peek are as they were. A container query (11.2cqi on .rwx-g) was tried and dropped: its containment held item 100's
       room (the line's float) inside .rwx-g and grew the takeover box at 390 px from 128.9 to 145.2.
       q102 fit (and webkit) now: Kitty and fred on the screen together (the top of the one to the foot of the other, fred's at the
       box's bottom edge, no taller than the space between the header and the Crunch bar; phone layout). The old page: `FAIL 1` (Lunar New
       Year at 320 / 200: 406.7 px in 377); mutant nostep (the step undone) `FAIL 1`.
    2. The season's own moves unchecked (medium): reproduced (the checkers' noplay passed motion and drawn). q102 motion's watch now
       records each running animation's name by the wrapper it runs on: the chase must play fw-creep on .fw-chase-kitty, fw-flee on
       .fw-chase-fred and fw-speed on .fw-speed-l, the takeover fw-peek on .fw-peek, when first seen (the chase, the takeover, the chase on
       the birthday) and again after midnight into Jan 5 and into Lunar New Year (the change that moves fred only), none running at 9.5 s.
       Mutant noplay `FAIL 5`.
    3. Print and forced colours only on the ride at 390 px (medium): reproduced. q102 media now opens both phases on the ride and the
       run's graphite at 390 px and on the computer layout (1280 x 800), each with the same print and forced-colours (light, dark) checks
       and a check that it opened as that layout. Mutants printrun (Kitty printed on the run) `FAIL 2`, printdesk (an 80 px band in the
       computer layout's print) `FAIL 2`, fcrun (the run's line a fixed grey in forced colours) `FAIL 4`.
    4. The art's rects never judged (medium): reproduced (fitOf measured kart / fart, fitRule never read them). fitRule now takes each
       spot and its drawing's rect together for the row rules in the takeover (the chase's row rule keeps the bikes' spots: each svg is
       pulled up over its viewBox's empty top band, 7.8% of its width, into the gap over the strip, by design) and requires each drawing
       inside the box's padding edge (left, right, top; the foot too but for the takeover's peeking fred); drawn requires each svg at its
       spot's width (Kitty in the takeover, both bikes). Mutants kittyclip `FAIL 24`, bikeclip `FAIL 24`.
    5. "No new setting, no new field" read only Settings › fred world (medium): reproduced. q102 switch now compares every Settings row
       ([data-prow] in #view-profile, 55, with its button's id) and the saved settings' keys (37) and the app's bluebird.* localStorage
       keys after Feb 2's load and a re-render (visibilitychange, resize, Settings and back) with item 101's page on Feb 2 (Q102_PREV;
       a plain day on the item's page when it is not given). Mutants newrow (a row in Settings › Heat) `FAIL 1`, newfield (settings.komSeen
       saved when Kitty shows) `FAIL 1`.
    6. No second timer unchecked (low): reproduced (the checkers' secondtimer passed). q102 midnight now checks the item's lines of
       index.html (git diff since Q102_BASE) set no setInterval, setTimeout or requestIdleCallback, and that on Jan 3 and Feb 2 the page's
       setInterval delays (setInterval wrapped by an init script, the page reloaded) are item 101's page's on that day ([60000]). Mutant
       secondtimer `FAIL 2`.
  - Runs (fred102 afd2a54, main second; one browser test at a time; the host quiet this time: budgets' reference 1.12-1.34 ms):
    q102 `OK: item 102: KOM Kitty season (222 checks)` (329 s); q101 `OK (428 checks)`; q100 `OK (388 checks)`; q99 `OK (8650
    checks)`; q98 a `OK (253 checks)`, b `OK (49 checks)`, c `OK (21 checks)`; q97 `OK (128 checks)`; motion `OK (27 checks)`; smoke
    `OK (14 checks)`; contrast `OK ... 14 screens ... (54 checks)`; layout 320 and 390 `OK`; inventory `OK: inventory nothing removed
    (7 checks)`; budgets (alone) `OK: fred world budgets: 14 screens ... (62 checks)`: the frame verdict at last (costliest 1.41 ms at
    6x, 4 allowed), at most 677 FW nodes, 24 running animations, slowest fwMount insert 40.8 ms at 6x on plan-kom-chase-birthday (50
    allowed); npm test 1848 tests, 1801 pass, 0 fail, 47 todo; mut102's 10 new mutants all FAIL (probe102/w/mut102.log), the 56 earlier
    ones all build on afd2a54's page (not rerun: their pages changed only by the line's step at 320 px / 200%).
  - Open: the insert margin: 40.8 ms on a quiet host, just over the "about 40" the build step named; the fix it named (Permanent
    Marker loaded before Kitty's first mount, or the mount a frame later) is still not done, the rule passing; for Mark: the line's step
    at 320 px with large text (28.5 px against the day line's 30).
- Build check round 2 (Mac Studio, 2026-12-02; the acceptance checkers' eight problems on afd2a54; no app change: app afd2a54, cache
  v126, bundle v9 unchanged, q101-holidays still cbdae43; fred102 = afd2a54, sha1 2be7d9f5; probe102/r2/, its runs.sh from
  probe102/r1/runs.sh, logs and summary.txt in r2/runs/ and r2/logs/).
  - All eight reproduced and real: each a gap in q102, the app right in every case (the item's page passes each new check). Reproduced
    by running round 1's q102 (b59904a's, copied to probe102/r2/old/) on the checkers' own mutant pages (probe102/check-mut-t2*) with the
    sections that should have guarded them: every one `OK` (r2/logs/repro.txt). Each is now in mut102 under the checkers' name, its page
    byte for byte the checkers' (76 mutants in all), and each fails the new q102 (probe102/w/mut102.log). No check was loosened.
    1. The season by the ride's date unchecked (medium): q102 midnight now plans the ride through the plan sheet (#wxDate) and reads the
       box after the sheet and again after visibilitychange: Jan 1 with the ride on Jan 3 and on Feb 2 (none; New Year's look), Jan 4 with
       it on Jan 6 (the chase stays), Mar 5 with it on Mar 8 (the takeover stays), Mar 7 with it on Mar 5, a past date (none). Mutant
       ridedate (holNow's K from a future #wxDate) `FAIL 4`.
    2. The fit never on the run's graphite (medium): q102 fit adds the run: the takeover and Lunar New Year at 320 / 100, 150, 200%, 375
       / 150, 390 / 150 and 430 / 200, the chase at 320 / 200 and 390 / 150, the birthday's chase at 320 / 200 (15 cases, 59 in all), each
       also checked to be open as the run (or the ride). Mutant runband (the takeover's band gone on the run) `FAIL 12`.
    3. The still pose after the settle with motion on unchecked (medium): q102 motion reads the pose after each watch with motion on (the
       chase, the takeover, the birthday's chase when first seen; midnight into Jan 5 and into Lunar New Year after the settle): every
       wrapper (.fw-chase-kitty, .fw-chase-fred, .fw-peek) and its svg with no transform, translate, rotate or scale, no spot .fwm-go;
       the takeover's fred 45-85% above the bottom edge (70%, 69% on Lunar New Year: drawn's measure); each bike's drawing at its spot's
       left and width, pulled up 7.8% of it, Kitty's left of fred's. The same pose is now required under Reduce Motion and with Animate the
       world off. Mutant settle (fred tucked 64% lower once his move ends) `FAIL 3`.
    4. Item 100's line and the day's line in the season unguarded (medium): q102 line now inks #planSkyL and #planSkyH (AA on the panel,
       the feather, painted on top, the glyphs 4.5:1 against what is under them) on Lunar New Year over clouds and the birthday's chase over
       snow (light), the birthday's takeover over rain and Lunar New Year over fog (graphite). Measured: item 100's line 8.37-10.54:1
       light, 4.68 and 5.44:1 on graphite (rain, fog: item 100's own feather, inside AA but the thinnest margin in the box); the day's line
       15.2-15.3:1 light, 5.46-7.33:1 graphite. q102 media now reads every line (#planSkyL, H, K) in print (shown, visible, opaque, a
       height, no feather) and in forced colours light and dark (CanvasText, forced-color-adjust kept), both phases, the ride, the run and
       the computer layout, each with the birthday's line. Mutants daylineaa `FAIL 4`, printlines `FAIL 6`, fclines `FAIL 12`. (q101's
       theme and media still run on its Kitty-less copy: item 101's own rules stay item 101's; the season's days are q102's.)
    5. The season line on the computer layout read for its text only (low): q102 desk now needs it shown, AA on the panel and its ink
       (glyphs 4.5:1, painted on top), both phases at 1280 x 800. Mutant deskline (the line in the panel's colour) `FAIL 2`.
    6. Titles only (item 76) unchecked (low): q102 screen (every QA day), order (every overlap) and desk now require the box's words,
       every text node shown outside the art's svgs and the region's accessibility snapshot, to be item 100's line, the day's line and the
       season's and nothing more (spaces aside). Mutant explain2 (an explanation under the line in the chase, out of print) `FAIL 2`.
    7. The clear night only in the takeover, with Reduce Motion (low): q102 drawn now opens both phases with motion on at 430 px and moves
       the ride to 8 pm: both keys end ':n', both spots still (FWM s), and no spot .fwm-go for 3 s after the change. The day's fred
       fading out (.rwx-out) is left out of that count: item 98's cross-fade lets him end his move as he goes, on item 101's page the
       same (probe102/r2/night.mjs: 5 samples of the old spot moving while it fades, on both pages). Mutant chasenight `FAIL 1`.
    8. No other spot checked on Plan, Settings and Volume only (low): q102 once now opens every tab in turn (Plan, Journal, Volume, Races,
       News, Settings) on the kit screens volume-season (phone) and desktop-volume (computer layout; both with Strava connected, so Volume
       is there), on Jan 3 and Feb 2: no .fw-kitty-svg, .fw-bike-svg, .rwx-kom, .kom-sl, chase wrapper or [data-kom] anywhere in the
       document outside #planSky, shown or hidden; in the box one Kitty spot and its one drawing (two bikes in the chase). Mutant
       elsewhere (Kitty in the Races view) `FAIL 4`.
  - Kit: q102's ink helpers moved out of line to the file's top (desk uses them); new helpers sheet, setField (q101's), wordsOf,
    titlesOnly, rest and atRest; the header lists the new checks.
  - No drawing changed, so the contact sheet was not redrawn.
  - Runs (fred102 afd2a54, main second; one browser test at a time): q102 `OK: item 102: KOM Kitty season (300 checks)` (401 s; 222
    before this round); q101 `OK (428 checks)`; q100 `OK (388 checks)`; q99 `OK (8650 checks)`; q98 a `OK (253 checks)`, b `OK (49
    checks)`, c `OK (21 checks)`; q97 `OK (128 checks)`; motion `OK (27 checks)`; smoke `OK (14 checks)`; contrast `OK ... 14 screens
    ... (54 checks)`; layout 320 and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test 1848 tests, 1801 pass, 0
    fail, 47 todo; mut102's 10 new mutants all FAIL (probe102/w/mut102.log); the 66 earlier ones not rerun (no app change, their pages
    as round 1's, and q102 only gained checks).
    budgets (alone, eight runs, 07:24-09:14): never OK, the host busy in every run (the Mac's own Spotify renderer at 108-157% CPU, load
    3-5; the reference at the start 1.8-2.29 ms against the quiet 1.8), every failure a host busy line but one: try 5 (reference 2.14-2.29,
    the busiest) read plan-kom-chase-birthday's fred spot at 50.7 ms at 6x (budget 50; the build 43 ms, wxFred's work before his call,
    with Kitty's whole mount in it). The other seven: slowest insert 44.6-48.7 ms at 6x, at most 677 FW nodes, 24 running animations
    (r2/runs/budgets-busy1, busy2, try3-8.log). No frame verdict this round.
  - Open: budgets needs a quiet host to end OK (the gate, not the item), and the insert margin is now the thinnest rule: 40.8 ms quiet in
    round 1, 44.6-50.7 busy here, always plan-kom-chase(-birthday) and the takeovers, always fred's spot after Kitty's in the same
    wxFred. Not changed this round (outside the eight problems, and the rule can only be judged on a quiet host): the fixes named in the
    build step stand (Permanent Marker loaded before Kitty's first mount, or Kitty's mount a frame after the box's render); a decision for
    review or the kit step. Everything else open after round 1 stands.
- Review round 3 (Mac Studio, 2026-12-02; the reviewers' seven confirmed findings on afd2a54; app 43ef7df, cache v126 kept, bundle v9
  unchanged, q101-holidays still cbdae43 on origin; fred102 = 43ef7df, sha1 94e9040e; kit 7b337d3; probe102/rv3/, its runs.sh from
  probe102/r2/runs.sh, logs and summary.txt in rv3/runs/, probes fitp.mjs, ink.mjs, fy.mjs there).
  - All seven reproduced and real: two app fixes, one logged as the decided limit (with the kit's bound), four kit gaps. Each new or
    tightened check fails on its mutant (mut102: 10 new, 86 in all; probe102/w/mut102.log under "review round 3").
    1. The birthday's party hat on the peeking fred met the season line (low): reproduced in WebKit at the Mac's own 13 px root
       (probe102/rv3/fitp.mjs, q102's fitOf / fitRule read unchanged): the birthday's takeover at 1280 and 1440 px "planSkyK a row meets
       the peeking fred (462 > 455)", at 430 px with 15 px text 421 > 415. Cause: FW.box raises the party-hat drawing .15 of his spot above
       it (--fy -0.15; in the season only the birthday's look does: probe102/rv3/fy.mjs), the band kept the rows clear of his spot only.
       Fixed (43ef7df): wxFred sets --kfy on #planSky (min(0, FW.box's y / 200)) when it makes the takeover's fred, removes it outside the
       takeover; the band is calc(var(--kp) * (.7 - var(--kfy, 0)) - 10px): 9 px more on the birthday, nothing on any other day (box 130.9
       px at 1280 / 13 px, was 121.9). The same cases then failed only "a row meets Kitty" (also on a plain Feb 2 at 13 px): the one-row line
       ends at item 100's room's edge (1132), which lies 4.5 px inside Kitty's spot (1130) exactly as it lies inside fred's on a plain day,
       where item 100's and 101's rules judge the row against his body (12% in); Kitty's ink starts 12.3 px in (his whiskers; ink.mjs).
       My decision: q102's Kitty row rule reads his ink (the painted shapes, not the rim layers) 2 px clear, with the room itself now
       pinned to item 100's size (4. below), rather than widen item 100's room or move Kitty off fred's place (both decided). q102 webkit
       adds the Mac's own 13 px (no override) at 1280, 1440, 390 and 430 px and 430 px at 15 px with the birthday's takeover, and 1280 and
       430 px at 13 px on a plain takeover and the chase (17 cases). Mutant hatband (the old band) `FAIL 5`.
    2. The old fred cross-faded in his old place at a phase change (low): reproduced (motion on after a tap: Jan 4 -> 5 the chasing fred
       at full opacity over the takeover's Kitty, Jan 1 -> 2 New Year's fred over the season line and the new fred). Fixed (43ef7df):
       wxFred cross-fades only in place (every spot there, current or fading, in the new fred's place: fred's corner, kom:c, kom:t), so a
       phase change swaps him at once as Kitty's spot already does; a look inside a phase (Lunar New Year in the takeover, the birthday in
       the chase) and everything outside the season keep item 98's cross-fade. q102 midnight: motion on, Shift pressed first, every frame
       read from the change: Jan 1 -> 2, Jan 4 -> 5, Mar 6 -> 7 at midnight with the app in front and back in front the next day, no fading
       fred whose place is not the new fred's; Feb 5 -> 6 (Lunar New Year) still cross-fades in place (31 frames). Mutant xfade (the old
       fade) `FAIL 6`.
    3. The takeover past the screen at 320 px / 200% with a place of several words (low): reproduced (Lunar New Year with Rancho Santa
       Margarita, Fort Lauderdale or Truth or Consequences: 399.7 px from Kitty's top to the box's foot in 377; at 106° 435.7). No type step
       wins those rows back: they are item 100's line's own (each word of the place a piece, two more rows beside Kitty), and the season
       line already steps. My decision, for Mark: the decided limit, logged here and in the .pvs-k comment (43ef7df: the guarantee holds
       with a place of one word; with several words at 320 px / 200% and a day line the box passes the space by those rows). q102 fit adds
       15 cases: Rancho Santa Margarita and Fort Lauderdale at 320 px with 150% and 200% text on Lunar New Year, the birthday's takeover
       and race day, Truth or Consequences and a three-digit reading (106°) at 200%: every rule; Kitty and fred on the screen together
       wherever they fit (all 150% cases, the birthday and race day at 200%); where they do not (Lunar New Year at 200%: 22.7 px past with
       the line 36 px taller than with Carmel, at 106° 58.7 past with 72; the birthday at 106°: 28.7 with 72) the overrun no more than
       item 100's line grew, measured in the same page with Carmel first. Mutant longband (24 px more band only with a place of two words
       or more) `FAIL 4`.
    4. The season line's type never read (medium): reproduced (kpx, rem to px, passed). fitRule now requires #planSkyK's computed size
       no larger than the day line's (root x .9375) and no smaller than the step needs (min of that and (innerWidth - 66) / 8.9), and equal
       to #planSkyH's wherever the step does not bind; in every fit, desk and webkit case. Mutants kpx `FAIL 73`, kstep12 (/ 12) `FAIL 37`.
    5. The speed lines only counted (medium): reproduced (speedwhite, speedahead passed). q102 drawn (the chase: light sun, graphite
       snow) and webkit (every chase case): each line in the box's own ink (--text-body as #planSky resolves it), shown, opacity .5 or
       more, its right end at most 15% into Kitty's spot, inside his spot's height, left of fred's spot; drawn also shoots each line shown
       and hidden: the changed pixels' top quarter 4.45-4.55:1 light, 5.17-5.98:1 graphite (3:1 required); fitRule reads each line's right
       and foot too. Mutants speedwhite (1.05:1) `FAIL 6`, speedahead `FAIL 6`.
    6. Item 100's room in the season never measured (low): reproduced (chasepad, roomwide passed). fitRule now applies the pieces' "none
       short" rule to item 100's line too (its .pvs-p and the temperature, a <b>: a taller piece on the same row overlaps by half; its
       line box raised by the big temperature counts against the room it would rise into; a space .4em, q100's), requires in the chase
       #planSkyL's padding-right 0 and its content as wide as .rwx-g's, and in the takeover the room beside Kitty item 100's own (wxf x
       1.21 - 10 by wxf x 1.14 - 17). Mutants chasepad `FAIL 25`, roomwide `FAIL 49`.
    7. The Holiday looks row's search words unchecked (low): reproduced (kwgone passed). q102 switch: the row's data-kw is item 101's
       page's and " kom kitty cat season" word for word; Settings search for kitty, kom and KOM Kitty shows that row alone of the two
       holiday rows and no "No settings match", cat and season show it, item 101's halloween still does. Mutant kwgone `FAIL 2`.
  - Mutants whose source text the fix changed, rerun: noband (taught the new band) `FAIL 43`, dayline `FAIL 14`, nightmove `FAIL 2`,
    chasenight `FAIL 1`; fitRule changed, so the 12 older mutants fit guards were rerun too, each
    still FAIL: peekunder 51, kittyleft 51, bikebig 27, kittyclip 51, bikeclip 27, dotstart 71, marsplit 1, piecesinline 40, nochaseband
    29, chaseroom 25, nostep 6, runband 12 (rv3/runs/mut102-1.log and mut102.log).
  - Contact sheet redrawn (the birthday's takeover 9 px taller): probe102/looks/make.mjs `OK 6 rows, 28 PNGs` in Dropbox
    00_T/handoff/item102-kitty/.
  - Runs (fred102 43ef7df, main second; one browser test at a time): q102 `OK: item 102: KOM Kitty season (336 checks)` (494 s; 300
    before this round); q101 `OK (428 checks)`; q100 `OK (388 checks)`; q99 `OK (8650 checks)`; q98 a `OK (253 checks)`, b `OK (49
    checks)`, c `OK (21 checks)`; q97 `OK (128 checks)`; motion `OK (27 checks)`; smoke `OK (14 checks)`; contrast `OK ... 14 screens
    ... (54 checks)`; layout 320 and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test 1848 tests, 1801 pass, 0
    fail, 47 todo; budgets (alone, three runs): 1 `FAIL 17`, every one a host busy line (reference 1.8-2.2 ms, load about 3), 2 `FAIL 3`,
    the three self-tests host busy only (every screen judged: costliest frame 1.38 ms), 3 `OK: fred world budgets: 14 screens ... (host
    reference 1.11-1.32 ms ...) (62 checks)`: at most 677 FW nodes, 24 running animations, costliest frame 1.48 ms at 6x, slowest fwMount
    insert 41.9 ms (plan-kom-takeover-birthday; 40-47 over the three runs, 50 allowed).
  - Open: for Mark, the limit at 320 px / 200% with a place of several words (3. above), beside round 1's line step; the insert margin
    (41.9 ms quiet) as after round 2; everything else open after round 2 stands. Not checked: a real iPhone or Mac Safari (WebKit in
    Playwright only).
- Kit step (Mac Studio, 2026-12-02; app 43ef7df unchanged, cache v126, bundle v9, q101-holidays cbdae43; fred102 = 43ef7df, sha1
  94e9040e; main page fred/null.html a2d78ab; kit 44703ee and e7ba10a; probes, mutants and logs in kit102/: shots.mjs, kinkp.mjs,
  kleft.mjs, kshot.mjs, mkmut.mjs, q102x/ (round 3's q102 with the old Kitty rule), runkit-1/2/3.txt). No app change, no exemption.
  - Screens: the 14 shot again on 43ef7df's page (kit102/shots/, kit102/shots.mjs), each shows what its name says: the chase (fred on his
    bike ahead, Kitty behind with three speed lines) on Jan 3 and the takeover (Kitty in fred's place, fred peeking at the bottom edge) on
    Feb 2, Lunar New Year's takeover (fred in its look, its line over the season's), the birthday's takeover (the party hat, the band 9 px
    taller) and chase (the hat on the bike), Valentine's Day (no Valentine's look in the box) and its card after Crunch (the weather look,
    no line, no Kitty), both phases on the run's graphite, both at 320 px / 200% (the season line stepped to two rows), the chase with
    Animate the world off, and the computer layout's chase and takeover. Round 3's other changes have no still screen of their own (a
    phase change swapping fred at once is motion, q102 midnight's). One screen added, plan-kom-takeover-lunar-new-year-place-320-200:
    round 3's decided limit (Lunar New Year with "Rancho Santa Margarita, CA" set through Where, 320 px, 200% text: item 100's line takes
    five rows beside Kitty and the box runs under the Crunch bar, the peeking fred past it); no audit walked a place of several words in
    the season. Alone first: layout OK at all four widths (200%), contrast OK (1 screen, 28 checks), motion OK. It needs
    'css:#planSky .pvs-k' as the 14 do and prints "skipped (needs css:#planSky .pvs-k)" on item 101's page and on main's.
  - Run 1 (kit dc3fd13 with the new screen): `kit: OK: 21 steps passed, 0 item tests skipped (12326 s)`: answer 1801 pass, 0 fail; smoke
    14; contrast 194 screens (414 checks, 4 known on main); layout 179 screens (515 opened) at 320/375/430 and 194 (560) at 390; inventory
    nothing removed; motion 202 screens (56 checks); budgets OK on the first run, the Mac quiet (194 screens, host reference 1.06-1.49 ms,
    costliest frame 1.5 ms at 6x on plan-wx-fred-snow, slowest fwMount insert 41.3 ms at 6x on plan-kom-takeover-birthday, 50 allowed:
    [corrected, Kit step fix: this was over the build step's trigger, a quiet reading over about 40, not under it; "the preload stays
    undone" was the wrong call]; 1379 s); q91 324, q92 285, q93 209, q95 43, q96 101,
    q97 128, q98 321, q99 8650, q100 388, q101 428, q102 336.
  - The skeptic's question, review round 3's Kitty row rule (his spot's box -> his painted ink, 2 px clear; item 100's room pinned):
    both, in part. A correction in its aim, a loosening in its measure; the measure fixed in the kit.
    - The aim is right: the old rule contradicted decided points. Kitty sits exactly where fred sits and item 100's room beside him is
      unchanged (both decided), so the room's edge lies 4.5 px inside his spot at every size (kit102/kinkp.log); his ink starts 12.3 px in
      (his whiskers), the leftmost pixel he paints 1.3 px left of that in Chromium, 0.3 in WebKit (the whiskers' 0.88 px stroke). At
      WebKit's own 13 px text (1280, 1440 and 390 px, the birthday and a plain day) the season line's one row ends at 1132 with his spot at
      1130: 2 px into the spot, 10 px clear of every pixel he paints. Round 3's q102 with the old rule put back (kit102/q102x) fails that
      page, `FAIL 4` in webkit; items 100 and 101 judge a row beside fred against his body 12% in, with no clearance. In Chromium (every fit
      case at 16 px) no row enters his spot (31.8-40.6 px clear of his paint), so the two rules agree there. With motion on his ink's left
      does not move through his first move (0.0 px over 541-649 frames, both engines): the still pose is his leftmost.
    - The measure let a real overlap through: "his ink" was the boxes of his svg shapes, and getBoundingClientRect on an svg shape is its
      fill's box in Chromium and WebKit (strokes up to 7.9 px wide not counted: 0.00 px difference measured), and paint that is no svg
      shape (CSS on his spot, a filter) is not read at all. Between his spot's edge and his ink the rule therefore judged nothing painted,
      where the spot rule had judged everything. Proven with a mutant: kinkpaint, an 11 px mark painted by CSS in his spot's empty left
      margin, passed round 3's q102 (webkit `OK`, 14 checks) with the 7 of "Mar 7" 2 px into the mark at WebKit's 13 px (kit102/shots/
      wk-kinkpaint.png beside wk-clean.png). Its sibling kinkshift (his drawing moved 24 user units left inside his own svg, the svg and
      spot where they were: his whiskers over that row's end) failed round 3's q102 already (`FAIL 4`: the ink rule reads shapes moved
      inside an unchanged box, which the spot rule could not).
    - Kit fix (q102, 44703ee): in the takeover fitOfP reads what his spot paints (kpaintOf: his spot and 40 px left of it shot shown and
      hidden, the screen still, the leftmost column that changes) at every fit, desk and webkit case, and fitRule keeps every row beside
      him 2 px clear of it as well as of his ink; a takeover case where it was not read (or the paint runs 40 px past his spot) fails. The
      round-3 correction stays (rows may run to item 100's room edge inside his spot); nothing loosened. mut102 +2: kinkpaint `FAIL 4`
      (a row meets what Kitty's spot paints, 1132 > 1128) and kinkshift `FAIL 4` (88 mutants). q102 whole `OK (336 checks)` on 43ef7df's
      page, main second (the paint read at every takeover case: none "not read").
  - Run 2 (kit 44703ee): every step OK up to budgets, which reached the 1500 s step limit two screens short of the end (`FAIL timeout
    after 1500 s, last line: FAIL 1`: the two left "Target page, context or browser has been closed"; four screens read again after busy
    host readings while Time Machine ran, every frame judged). The walk had grown to 1379 s quiet (194 screens; 1315 s for 179 in item
    101's kit step): a kit limit, not the item. Fixed (e7ba10a): runkit gives budgets a limit of its own, KIT_TIMEOUT_BUDGETS, default
    2700 s (still a limit for a hung walk); the run was stopped there (in q91) and run again from the start.
  - Run 3 (kit e7ba10a, after the last change): `kit: FAIL 1 of 21 steps (0 item tests skipped, 12756 s)`, the one budgets, `FAIL 88
    (1797 s)`: 87 host busy lines (the owner's Spotify renderer at about 110% CPU; the reference 1.74-2.57 ms against quiet at most
    1.8) and one failure of the insert rule itself (that rule has no host busy guard: budgets.test.mjs pushes an 'insert' failure for
    any call over 50 ms, so this line is a real FAIL, not a host busy one), plan-hol-lunar-new-year-night 52.5 ms at 6x [corrected,
    Kit step fix: first written here as "item 101's screen, fred's spot". The screen is item 101's, but on item 102's page Feb 6 is in
    Kitty's takeover (the call's key wx:kom:t:lunar-new-year), and wxFred's build, 41.1 ms, holds Kitty's whole first mount (komSpot,
    called before fred's fwMount in the same wxFred): item 102's cost. On item 101's own page that screen reads 12.7 ms at 6x
    (logs/runkit-20261201-120015-35768)]; the new limit held (1797 s). Every other step OK with run 1's numbers: answer 1801 pass, 0 fail; smoke 14;
    contrast 194 screens (414 checks); layout 179 (515 opened) at 320/375/430 and 194 (560) at 390; inventory nothing removed; motion 202
    screens (56 checks); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 336 (539 s).
    budgets alone once the Mac was quiet (kit102/budgets-1.log): `OK: fred world budgets: 194 screens (194 with fred world art) ...
    (host reference 1.03-1.47 ms, quiet at most 1.8) and 50 ms an insert at 6x; self-tests on plan-before (62 checks)` (1412 s):
    costliest frame 1.53 ms at 6x (plan-hol-winter-card), slowest fwMount insert 42 ms at 6x on plan-kom-takeover-birthday
    (plan-hol-lunar-new-year-night 39.8 ms), 50 allowed. [Corrected, Kit step fix: run 3 is FAIL 88, 87 host busy lines and 1 insert
    rule failure, and the quiet rerun does not undo that failure. "So no app fix: the Permanent Marker preload was for a quiet reading
    over 50" misquoted the build step, whose trigger was a quiet reading over about 40 (Build, Open); the quiet readings were 40.5-42.]
  - Open: [superseded by the Kit step fix below, which clears the margin in the app] the insert margin, quiet 41.3-42 ms at 6x
    (plan-kom-takeover-birthday); on a busy host Lunar New Year night (Kitty's takeover on this page) read 52.5. For Mark, as after
    round 3: Kitty and the chase on the run's graphite; Valentine's Day never showing its look; the still pose and the chase's size; the
    takeover past the screen at 320 px / 200% with a place of several words and a day line (item 100's own rows; now walked by every
    audit as plan-kom-takeover-lunar-new-year-place-320-200); the contact sheet sign-off. For the design chat: the "Z-tail" wording and
    the small art flaws. Item 101's and 100's open items and main's own bugs: HANDOFF. Not checked: a real iPhone or Mac Safari (WebKit
    in Playwright only).
  - Kit step fix (Mac Studio, 2026-12-03; the skeptic's two findings on the kit step above; app 2e8a018 on q102-kitty, cache v126 kept,
    bundle v9 unchanged, q101-holidays cbdae43; fred102 = 2e8a018, sha1 1f7e5aa7; kit 7330e79; probes in kit102/ins/: ins3.mjs, every
    fwMount record of a screen opened at 6x as budgets opens it again; mkvar.mjs, a hooked copy with Kitty's jersey text taken out;
    fontp.mjs, document.fonts on the kit's page; fontk.mjs and kit102/fontpage/, the page with its font file beside it; mutants in
    kit102/mutfix/). Both findings reproduced and real. One app fix, one kit check (with three mutants), and the notes above corrected
    in place (each marked "[corrected, Kit step fix]").
    1. Run 3's verdict was misreported. Its budgets step is `FAIL 88`: 87 "host busy" lines and 1 failure of the insert rule itself.
       That rule has no host busy guard (budgets.test.mjs pushes an 'insert' failure for any call over 50 ms), so the line is a real
       FAIL. HANDOFF and RESUME said the failure was host busy only. The quiet rerun does not undo it.
    2. The slow insert was blamed on item 101, and the build step's trigger was misquoted. plan-hol-lunar-new-year-night is item 101's
       screen, but on item 102's page Feb 6 is in Kitty's takeover: the failing call's key is wx:kom:t:lunar-new-year, and its 41.1 ms
       "build" is wxFred's work before fred's fwMount, which holds Kitty's whole first mount (komSpot runs first in the same wxFred). On
       item 101's own page the same screen reads 12.7 ms at 6x (logs/runkit-20261201-120015-35768). The build step's trigger for the
       Permanent Marker fix was a quiet reading over about 40 (Build, Open), not over 50. Every quiet reading of the kit step met it:
       plan-kom-takeover-birthday 41.3 ms (run 1), 40.5 (run 2), 42 (alone). With build check round 2's 50.7 ms on plan-kom-chase-birthday,
       this was the second busy-host breach of the 50 ms rule on item 102's page.
    - Measured on 43ef7df's page (kit102/ins/ins3.mjs, 6x, quiet). Kitty's first mount (komSpot's call) read 25.2-30 ms. All of it sat
      inside fred's reading: wxFred's work before his call was 31.7-33.5 ms, the call 4.5-8, so fred read 37.8-39.7 on
      plan-hol-lunar-new-year-night, plan-kom-chase and plan-kom-takeover-birthday. With Kitty's jersey text taken out (mkvar notext:
      "KOM" and "KITTY", SVG text in Permanent Marker) his first mount read 10.7-12.6 and fred 19.9-23.3, so the text is about 16 ms of it.
      The kit's page has no font file beside null.html (mknull.sh copies index.html and sw.js only). The text therefore starts a load
      that fails (Chromium: document.fonts.load rejects with NetworkError in 2 ms; check() stays false after the error, and WebKit's
      turns true) and is laid out in the fallback.
    - App fix (2e8a018), the build step's named fix: the font loaded before Kitty's first mount, then komSpot. komFont starts
      document.fonts.load('10px "Permanent Marker"', 'KOM KITTY') the first time Kitty needs a new spot. komSpot returns without his
      spot until the load settles, either loaded or failed (the fallback then). Then its callback runs komSpot for the box as wxFred last
      dressed it (data-kom's phase, still when data-fred is night), in a task of its own after the box's render. That is the rule's own
      "build heavy art after first paint". Once settled (komFont.s 2), every new spot of his mounts at once inside the render as before,
      so round 3's "a phase change swaps fred at once, as Kitty's spot does" holds. It uses no timer, only a promise, so q102's "no
      second timer" holds. Nothing moves when he comes in: the box's band and room hang on data-kom, set in the render. Fred still rides
      in front, because Kitty's spot goes in right after the fog, before fred's. komFont names no FW, so q97's still rule needs nothing.
      I did not choose "mount him a frame later" (the other fix the build step named). It would hold back every phase change's Kitty by
      a frame, against round 3's swap at once, and it would still lay his text out cold.
      After the fix (2e8a018's page, quiet): budgets alone on the four heaviest season screens (plan-hol-lunar-new-year-night,
      plan-kom-chase, plan-kom-takeover, plan-kom-takeover-birthday) gave `OK ... (15 checks)`, slowest insert 25.8 ms at 6x
      (plan-kom-chase; the screens 21.4-25.8). ins3 shows fred's insert at 23.2-24.6 (wxFred's work before it 15-16.2) and Kitty's first
      at 10.5-13.1, each its own call. With the font file beside the page (kit102/fontpage, fontk.mjs) Permanent Marker is loaded at his
      first drawing, his jersey text is in it, Kitty's first mount reads 6.8-8.8 ms and fred's 22.9-23.6.
    - Kit (7330e79): q102 section first, 4 checks. It uses a hooked copy of its own (q102-hook-first.html) whose wrapper on the main
      script's fwMount notes every drawing put in Kitty's spot: Permanent Marker's status, whether wxFred is on the stack, and whether
      fred is drawn in the box. Each page opened on Feb 2 (takeover) and Jan 3 (chase), and the app open into the season (Jan 1 21:00,
      back in front on Jan 2), must put his first drawing in with the font loaded or failed (never unloaded or loading), outside wxFred,
      with fred already drawn, and then draw him. After the font is in, Jan 4 -> 5 (back in front) must draw the takeover's Kitty inside
      wxFred, at once. On 43ef7df's code (mutant komcold) the first drawing read "unloaded, inside the render". mut102 +3, 91 in all,
      every one building on 2e8a018's page: komcold (the fix undone) `FAIL 3`, komstart (the load started, Kitty drawn at once anyway:
      "loading, inside the render") `FAIL 3`, komeach (every new spot of his waits) `FAIL 1`.
    - Runs (fred102 = 2e8a018, main second; one browser test at a time): q102 alone `OK: item 102: KOM Kitty season (340 checks)`
      (kit102/q102-fix.log). Five older mutants whose replaced text sits beside the change, rerun on 2e8a018's page
      (kit102/mutfix/rerun5.txt), each still FAIL: iconswap 2, newfield 1, secondtimer 2, nightmove 2, chasenight 1.
      Run 4, the full kit after the app change (kit 7330e79, KIT_ITEMS unset; kit102/runkit-4.txt, logs/runkit-20261203-002848-40469):
      `kit: FAIL 2 of 21 steps (0 item tests skipped, 12699 s)`. answer 1801 pass, 0 fail; smoke 14; contrast 194 screens (414 checks);
      layout OK at 320, 375, 390 and 430; inventory nothing removed; motion 202 screens (56 checks); q91 324, q92 285, q93 209, q95 43,
      q97 128, q98 321, q99 8650, q100 388, q101 428, q102 340. The two failures:
      - budgets `FAIL 1`, one host busy line only: plan-kom-takeover-valentines-card, the reference 1.82-1.88 ms against 1.8 (macOS's
        own Spotlight and media analysis daemons were busy). There was no insert and no frame failure: slowest insert 30.2 ms at 6x
        (plan-kom-takeover-birthday; the season's screens 23.3-30.2, against 37.7-42 quiet before the fix), costliest frame 2.16 ms.
      - q96 `FAIL 1`: "refocus: a weigh-in row edited with the keyboard keeps the focus through the flush ..." saw pulls 5 in its window.
        That is one full sync pull (syncFetchAll lists its five collections), where the check wants none. Focus, the race name and the
        weight were all right. This is item 96's timing: q96 runs on today's real date (Dec 3, outside the season), where komSpot
        returns before komFont, so the change cannot reach it. It passed in runs 1-3.
      Both steps were rerun alone on 2e8a018: q96 `OK: q96 Sync: ... (101 checks)` (kit102/q96-1.log); budgets
      `OK: fred world budgets: 194 screens (194 with fred world art), ... (host reference 1.07-1.74 ms, quiet at most 1.8) and 50 ms an
      insert at 6x; self-tests on plan-before (62 checks)` (1519 s; kit102/budgets-2.log). Its slowest insert was 27.3 ms at 6x
      (desktop-avatar-rider, item 99's); the season's screens read 22.2-24.7 (plan-hol-lunar-new-year-night 23.1). Its costliest frame
      was 3.27 ms on plan-kom-takeover-run, with the reference rising from 1.14 to 1.49 across the window; read again alone three
      times, it gave 0.83, 0.72 and 2.52 (the last with a 1.43 reference): host noise (0.74 before the fix, 1.24 in run 4), under 4.
    - Open: none from the two findings. The insert margin is now about half the budget on a quiet host (the season's slowest 30.2 ms in
      run 4). Everything open after the kit step above stands: for Mark, the design chat, HANDOFF's items, and a real iPhone or Mac
      Safari not checked.
  - Kit step fix 2 (Mac Studio, 2026-12-03; the second skeptic's one finding on the kit step fix; no app change: app 2e8a018, cache v126,
    fred102 = 2e8a018, sha1 1f7e5aa7; kit 84c4109; probes and logs in kit102/kpfix/: why.mjs, why2.mjs, why3.mjs with page/ (a hooked
    copy that hands out the weather state), net.mjs, route-1.log, old/ (the old measure inside the current q102), dbg/, try1/ (the first
    three runs), runs.sh, summary.txt).
    1. q102 fit failed an OK page once in the skeptic's three full runs: "320 px, 200% text, Rancho Santa Margarita, CA at 106°, the
       takeover with Happy birthday" gave three FAIL lines. kpaintOf's first column (x 145, 41 px left of Kitty's spot) changed between
       the shown and the hidden shot, and the measure read it as his paint (the x0 - 1 sentinel, 144). The finding is real, and the fault
       is the measure, not the app: the skeptic's probe read that case 6 times at 197 (his ink), and 25 runs of it alone passed.
    - The cause, found here: the Mac's network blips. Headless Chromium fires offline and then online about 0.6 s later, every few
      minutes, on a blank page with no app too (net.mjs: 192.9 s and 193.5 s into a 300 s watch, none in another 90 s). At that second
      the Mac's routing log shows failed IPv6 lookups and wifip2pd (the Wi-Fi peer-to-peer daemon) probing en0's gateway (route-1.log).
      While the page is offline, item 100's box shows no live forecast (skyLive returns none when navigator.onLine is false, its decided
      offline rule): no sky, no temperature, item 100's line 4 px shorter, the box 4 px shorter, and on a page scrolled to its end the
      scroll drops 4 px. Then it all comes back (why2.mjs: the sizes; why3.mjs on the hooked copy: "offline" at 6.6 s, the box's
      data-wx live to none, "online" at 7.2 s, back to live). A single shown / hidden pair across that took the box's change for Kitty's
      paint. This step's own runs show the same thing: whole-shot changes of 8282 and 8393 pixels between the two shown shots, in reads where
      the page logged the network event (net 1), and a page moved 3 or 4 px in others.
    - Kit fix (q102, 84c4109). A read (kpaintRead) is three shots: shown, hidden, shown again. It is used only when his spot's rect and
      the scroll held, no online or offline event came, and the two shown shots agree (more than 6 in a channel is a change) in and left
      of the column read; a change right of that column cannot move it. A pixel counts where the shown shots agree and the hidden one
      differs. A column stands only once two used reads agree within 1.5 px, and the leftmost of the two is kept: his paint is in every
      read, a passing change is not. Six reads at most (a blip spoils two); none confirmed means not read, which fitRule fails ("never
      read", now with the reads). Two reads at the first column still give the x0 - 1 sentinel, which fitRule fails.
      - Nothing loosened: a read is used only when nothing but his hiding changed the shot, his paint is never left out, and the value
        kept is never right of what a confirming read saw.
      - A case read more than twice is noted in the log ("kpaint note": each read's x, what moved, the changed pixels' box, the network
        events), and the run's last lines count the reads.
    - Self-test (q102 section kpaint, 7 checks, on the item page's takeover: Feb 2, 390 px, Kitty's spot from 256):
      - The clean takeover reads 267 in two reads.
      - A mark not his, 20 px left of his spot, never counts. Put in between the shown and the hidden shot and left there, the read is
        unstable and read again: 267. Only in the first hidden shot, that read sees it (236) and the next two agree on 267. Over the first
        column (45 px out) only in the first hidden shot, the skeptic's case: that read gives x0 - 1, then 267.
      - A mark put in or taken out after every shown shot: six reads, none used, not read (fitRule fails it).
      - Paint of his own spot (CSS on .rwx-kom, as kinkpaint) is read: 20 px out at 236 (its left), 45 px out at 214 (x0 - 1, which
        fitRule fails).
      - A case the network blipped through runs again, up to three times, as budgets reads a busy host again. It happened once in the
        self-test runs; that case ran again and passed.
      - The old one-pair measure inside the current q102 (old/q102old.test.mjs) fails it, FAIL 7: the four marks read as his paint (236,
        236, 214, 236), and the other three fail on their read counts.
    - Runs (fred102 = 2e8a018, main second; one browser test at a time; each run is runkit's q102 step command: `perl tools/timeout.pl 1500
      env Q102_REPO=wt-q102 node q102.test.mjs fred102/null.html fred/null.html` in q102/):
      - The first three, before the network guard (try1/): q102 OK (347) twice; the third FAIL 2, both in the new self-test, none in the
        74 real takeover cases. In the self-test's edge case a blip moved the page 4 px in two reads, so no two reads agreed within four,
        and the 45 px paint case needed a third read. Fixed with the network guard, six reads, and the self-test running a blipped case
        again.
      - The final three (kit 84c4109's code; the comments tidied after them, and the self-test run once more on the committed file, OK 8
        checks): `OK: item 102: KOM Kitty season (347 checks)` each, in 645, 643 and 642 s (the step limit 1500). In all, 74 takeover cases
        read each time in 150-154 reads. Two to four cases a run needed more than two reads: the 375 px / 100% takeover and the computer
        layout always do, because their first read has one pixel that differs after the first hide, left of his paint, a repaint
        artefact. Three cases across the runs were hit by a network blip (net 1) and read again, each kept on two clean reads: in run 1 the
        375 px / 200% takeover (252; the whole shot changed, 8282 pixels) and the 320 px / 200% Fort Lauderdale race-day case (197; 8393
        pixels), in run 3 the 430 px / 200% Lunar New Year case (307; the page moved 3 px).
      - mut102's kinkpaint and kinkshift, rebuilt on 2e8a018's page (MUT_BASE kit102/kpfix): `FAIL 4` each, still on the kpaint rule
        ("a row meets what Kitty's spot paints (1132 > 1128)", 1292 > 1288 and 260 > 254 for kinkpaint; 1129, 1289 and 255 for
        kinkshift). No other mutant's failure ever cites the kpaint rule (every mut102 log searched), and the change only touches that
        value, so none was rerun.
      - Only q102 changed, so only the q102 step was rerun; run 4's other steps stand (kit 7330e79's code for them, unchanged since).
    - For Mark (item 100, on main; nothing changed here): the box drops its forecast for as long as the device reports offline, even for
      0.6 s, so on a phone with a flaky signal the sky and temperature would blink out and back.
    - Open: none from the finding. Everything open after the kit step fix stands.
  - Kit step, every mutant once (Mac Studio, 2026-12-03; fred102 = 2e8a018, sha1 1f7e5aa7, kit 4952f33): mut102 all, 91 mutants, all
    built (DRY=1) and all FAIL (1 to 73 FAIL lines each), 7232 s, one at a time; none needed work (probe102/kit/w/mut102.log, mutrun.sh).
  - Kit step: clean run (Mac Studio, 2026-12-03; fred102 = 2e8a018, sha1 1f7e5aa7 throughout; no app change; files in kit102/q96/ and
    kit102/clean/):
    - q96 refocus, run 4's one failure ("a weigh-in row edited with the keyboard keeps the focus ...", pulls 5, the focus held). The
      section alone (Q96_ONLY=refocus, runkit's q96 command, one at a time; summary.txt): 15 on fred102: 14 OK, 1 FAIL in another way
      (run 10: flushed false, pulls 0, no race name, 125 s); 15 on main's page (fred/null.html, Q96_REPO the main checkout, read only):
      15 OK; with q102's whole test running beside it, 5 + 5 OK.
    - The cause, both ways, is the Mac's network, not the app and not item 101 or 102 (neither touched sync; main is the same):
      - A probe copy (probe.mjs: each page's online / offline events and a timeline) saw the drop every 2 minutes, on both pages at
        once, offline then online 0.5-0.6 s later (4 in 30 runs on fred102, 2 in 15 on main). On main's page one landed in the second
        check's window (15.4-16.0 s): FAIL, pulls 5, the focus held, the same failure on main.
      - The online event makes A pull (syncWake), once 10 s have passed since its last pull (SYNC_PULL_GAP). A forced 0.6 s blip 1.5 s
        into the first window gives run 4's line exactly on both pages ({"w0":"row q96w2","flushed":true,"pulls":5,"raceName":"From
        B","lb":171.5,"after":"row q96w2"}); 8 s after the last pull it gives no pull.
      - Run 10: both pages offline (forced, 60 s from 2 s in) gives its first line exactly (flushed false, pulls 0, no race name): the
        app's flush and pull wait while offline, as they should. The fixed test later caught it for real (fix102 run 8: both pages
        offline at the start, online at 117.8 s).
    - Verdict: a flake in the test. Its "A never pulled" and "flushed" checks assumed the host's network holds. Fixed in the kit (kit
      7f9cddf): each page records its online / offline events, and whether it is offline, from just after it opened to the last read; an
      attempt that saw any runs again from the start (a new backend and pages), up to three; the checks are the last attempt's,
      unchanged; a rerun is logged as a "refocus note". A forced blip in attempt 1: run again, OK (fred102 and main). A mutant with
      syncFocusBack a no-op (kit102/q96/mut-nofocus): FAIL 2, "after":"BODY" both times. The fixed section 10 + 10 times: all OK, three
      real network events caught and run again.
    - Clean run 1 (kit 7f9cddf; runkit-20261203-154557-73016): answer, smoke, contrast and layout-320 OK; layout-375 `FAIL 1`, plan-sky-sun
      not reached at 200% (the box never "live" in 20 s). Stopped by hand at layout-390 (a full run was due again anyway).
      - plan-sky-sun alone at 375 px, 60 times on each page with a blank-page watcher (kit102/clean/sky/): 119 OK; the one FAIL (fred102,
        all three text sizes, 62 s) started at 16:32:13, the second the watcher saw the drop.
      - The cause (launch.mjs, browsers launched one after another for 290 s): a Chromium up during the drop can miss the network's
        return and report offline, with no online event, until the next change; one launched 3 s after the drop started offline for
        good. Item 100's box shows no live forecast offline, as decided. Main's page the same. Playwright's setOffline(false) does not
        shield a page (pin.mjs: both contexts saw every drop).
      - Fixed in the kit (ce62791): openScreen opens a screen once more when it could not be reached while its page reported offline
        and the screen did not take itself offline (plan-sky-offline does): after a new page in that browser reports online again (at
        most 180 s), with a "net note" in the log. The screen must still be reached and pass every check. Self-test (selftest.mjs, a
        browser whose pages start offline for 30 s): the old opener FAIL, the new one reached after the note, on fred102 and main;
        plan-sky-offline never opens again; a 250 s outage still FAIL.
    - Clean run 2 (kit ce62791; runkit-20261203-170533-4947): `kit: FAIL 2 of 21 steps (0 item tests skipped, 12812 s)`. q96 OK (101
      checks; no refocus note), the four layouts OK (no net note), q102 OK (347). The two:
      - budgets `FAIL 1`, a self-test: "the walk's frame on one screen with one scene moving (89 running) ...: not judged, the reference
        1.63/2.94, 1.86/1.69, 1.74/1.88 next to it and 1.76 alone: the screen pushed it up", while its own trace shows the screen moved
        0 ms through every reference read: the host's noise (a 2.94 spike), read quiet alone. The host busy gate, not the item; budgets
        is rerun alone (below). My route monitor (a `date` per routing message) was still running then; it was stopped at 19:05.
      - q100 `FAIL 1`: "100.1: the line kept in place ... (2 writes)", the selection kept. The network again: offline, item 100's box shows
        no live forecast (as decided) and writes its line, then writes it back on online. A forced 0.6 s blip in the 8 tab switches
        gives that line exactly on fred102 and on main's page; without it, 0 writes. Fixed in the kit (687ebc8): the page's own trusted
        online / offline events (the online the test dispatches is not one) are recorded through the window; a window that saw one is
        measured again once the box is live, at most three times, with a "net note"; the check unchanged. A forced blip in window 1:
        measured again, 0 writes, OK on both pages; mutant r3-linehtml (every render writes the line) still FAIL (9 writes).
    - Clean run 3 (kit 687ebc8; runkit-20261203-205121-70347): answer, smoke, contrast, the four layouts and inventory OK; motion
      `FAIL 1`: "load on-load: div#toast · transition opacity · before the first tap or key (load) ... on load-desktop". Stopped by hand in
      budgets (a full run was due again anyway).
      - load-desktop is signed in on the fake cloud, and the app's offline handler shows "Offline · your changes will sync" (fading in)
        when the network drops: right, and the same on main's page. A forced 0.6 s blip on that load gives the line exactly on fred102 and
        main; without it, OK.
      - Fixed in the kit (7bb42cc): an init script records the page's own trusted online / offline events from its first line and
        whether it started offline; a load state any of whose views saw one is loaded again, at most three times, with a "net note"; only
        the attempt kept is judged, by the same rules. A blip on attempt 1: loaded again, OK on both pages; a blip on all three: judged,
        FAIL; a mutant with the app's own toast 2.5 s after load (kit102/clean/motion/mut-loadtoast): FAIL on all three views, no note.
        The whole load pass on fred102: OK, one real drop caught (load-races offline at the start, loaded again).
    - Clean run 4, the final page and kit (kit 7bb42cc; runkit-20261203-223519-93321; kit102/clean/runkit-4.txt): `kit: FAIL 1 of 21
      steps (0 item tests skipped, 12913 s)`, every step OK but budgets, whose one failure was a host busy line: "plan-hol-winter-card ·
      host busy · the page · frame not judged: the host reference read 1.92/1.9, 1.95/1.67, 1.67/1.88 ms ... (quiet at most 1.8; the
      screen held still ...)". The rest: answer 1801 pass, 0 fail; smoke 14; contrast 194 screens (414 checks); layout OK at 320, 375,
      390 and 430; inventory nothing removed; motion 202 screens (56 checks); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98
      321, q99 8650, q100 388, q101 428, q102 347. No net note or refocus note in it (no drop hit a guarded window); q102's kpaint notes
      as usual (74 takeover cases in 150 reads).
      - budgets alone on the same page and kit (runkit's step command; kit102/clean/budgets/): try 1 (02:10-02:41) `FAIL 87`, every line
        "host busy" (the reference 1.9-2.6 ms against 1.8; the owner's Spotify renderer at 100-180% CPU), nothing else failed. Then
        again.sh: each try waits for the Spotify renderer under 15% CPU (three readings 20 s apart, at most 2 h), runs budgets alone and
        stops on OK or on any line that is not host busy. The renderer stayed at 100-180% from 02:10 to 03:51 (checked every 10
        minutes), so no quiet try ran and the loop was stopped: budgets has not yet ended OK alone on the final page and kit. It is
        to be run alone again with Spotify closed or idle.
      - Budgets alone on the final page and kit (Dec 4; again2.sh, the same loop waiting up to 12 h a try; kit102/clean/budgets/):
        first plan-hol-winter-card alone three times at 04:21-04:24 (`budgets.test.mjs <page> '^plan-hol-winter-card$'`,
        BUDGETS_SELF=0), each host busy (the reference 2.09-2.25 ms, Spotify 100-137%), so not judged. Try 7 (04:27, after Spotify
        read under 15% three times) `FAIL 1`, one host busy line only; try 8 (04:55) `OK: fred world budgets: 194 screens (194 with
        fred world art) ... self-tests on plan-before (62 checks)` (1381 s; the reference 1.06-1.56 ms; slowest insert 27.1 ms at 6x on
        plan-avatar-rider, the season's 15 screens 21.7-26.4 ms, at most 703 FW nodes on a screen, the season's 677 and 24 running FW
        animations; the costliest frame 1.38 ms on plan-wx-fred-snow). So every runkit step has ended OK on 2e8a018 with kit 7bb42cc
        (budgets alone). The 53.7 ms at 6x in the log is the whole FW.scene's info line (no screen uses it; item 103 crops it).
    - Verdict for item 102: no app change (q102-kitty stays at 2e8a018, already on origin); every failure in these runs was the Mac's
      network or a busy host, the same on main's page, and each kit fix keeps its checks as they were (a window the network touched is
      read again; nothing a clean window shows is let through).
    - Open:
      - q96's typing, untyped (Moderate, units) and metric checks assume "A never pulled" through a window the same way and have no
        network guard yet; they passed in every runkit log so far. The item tests' own openers (not openScreen) do not reopen a page the
        network left offline either.
      - The Mac Studio's network drops (every 2 minutes, wifip2pd: the Wi-Fi peer-to-peer daemon, AirDrop / Continuity) reach headless
        Chromium; a quieter host (Ethernet, or AirDrop off) would take them away at the source. For Mark (HANDOFF open items).
      - The budgets self-test "one scene moving" reads a host spike, quiet when read alone, as "the screen pushed it up" even when its
        trace shows the screen still (clean run 2); left as decided.
- Merge (Dec 4): Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the season's look as the contact sheet
  shows it and the five choices logged for him (Kitty and the chase on the run's graphite as on the ride; Valentine's Day never
  showing its look; the still pose and the chase's size; the season line one step smaller at 320 px / 200%; the takeover past the
  screen there with a place of several words), all in QUEUE_LOG. Main (item 101, f3d8c1e) was merged into q102-kitty first (89eeb04:
  QUEUE.md, QUEUE_LOG.md and data/ only), the log written on it (1ae41b1), then merged (main b55b7a5, v126): the merge's tree is
  q102-kitty 1ae41b1's, and index.html, sw.js and tests/ are 2e8a018's (the kit step's page); npm test 1801 pass, 0 fail on main.
  GitHub's answer-sheet run on b55b7a5 passed its answer sheet, but its Pages deploy step failed on GitHub's side ("Fetching artifact
  metadata failed ... re-run the deployment at a later time"), so the site kept v125 until the next deploy (the news job's dispatch of
  answer-sheet.yml, or a re-run of the failed job). The news job did it: its daily commit 46ad8f0 (11:27Z) dispatched answer-sheet.yml on
  main, which passed and deployed; the live sw.js read `fred-shell-v126` at 06:30 EST (11:30Z) and the live page holds KOM_LINE.
  - fred/null.html is now main with item 102 (b55b7a5, v126, sha1 1f7e5aa7, the same index.html as fred102's 2e8a018; the pages
    before it kept as fred/null-f3d8c1e-v125.html and fred/null-a2d78ab-v124.html), so item 102's 15 screens run on main from here
    on. q102's main section taught: main before item 102 and item 101's page have none of it; main with item 102 has all of it, not a
    part (on Jan 3 the chase and on Feb 2 the takeover in the box, live, Kitty's spot in that phase and fred drawn, the season line word
    for word and shown; detected by the app's KOM_LINE). On the new main: q102 main `OK (5 checks)`; a copy of main with the line's
    "Mar 7" made "Apr 7" `FAIL 2`; the f3d8c1e main `OK (5 checks)`; q97-q101's main sections OK.

## Item 103 · Journal header: the World (cache v127)

### Build
- Branch q103-world (worktree wt-q103, from main b55b7a5, v126); app commits 595cdd3, 675948a, 19ae562 and the ones below; bundle v9
  unchanged (both blocks byte for byte main's: q103 cache). Cache v127 (sw.js CACHE and APP_BUILD), once.
- Decisions given (followed): one sky system (the app's), FW draws characters and ground only; 103.1's 'world' in JHP_STYLES, exempt
  from the no-photo reset, no file picker; the cut by opt.crop (left out of the SVG); built after first paint, fwMount's 6-8 s move and
  settle, still under Reduce Motion and Animate the world off; the scrim AA everywhere; print and forced colours the stripes; sync as
  item 91's header under item 96; titles only; the budgets; the older build QA; the contact sheet.
- The bundle check's facts (probe103/bundle/, main's page b55b7a5): the whole FW.scene 1,680 nodes, 82 loops, 49-54 ms at 6x; its
  friends fixed by index (back row 0,1,2,5 | 6,7,9,4, front 11,3 | 8,10), Coach Ashley at x 1010 between them, 8 fans; opt.crop draws
  any part whose rough box touches the crop whole (Ashley's rough box 920-1100 reaches fred's, 655-945); the hills (top edge y 416-470)
  and the ground (from 530) are opaque, so a crew cut (top 510-520) shows 0 units of the scene's sky; preserveAspectRatio "xMidYMid
  slice" (the cut must take the box's shape); the season argument dresses only winter and Halloween; ids from p plus a shared counter
  (no duplicates, a non-empty p); on main's Journal the other views' art already counts 469-609 FW nodes (75 more per avatar), so no
  clean crew cut fitted the 1,200-node screen budget beside them.

#### My decisions (logged for Mark)
1. **The photo stays** when the World is chosen (103.1's "yours to decide"): jhpNorm keeps photoAt and the framing for a World, Storage and
   this device keep the photo, and Photo or Photo + stripes come back with no new upload; the photo goes only by item 91's Remove photo,
   which on the World removes the photo and keeps the World ("The header goes back to the stripes" is left out of its question there).
   Why: the World uses no photo, so dropping it would make a rider upload again to go back; nothing extra is stored. Choose photo on the
   World shows the new photo (Photo), as on the stripes. The sheet: a fourth look, World, after Stripes, its own little picture (sky,
   hills, the beam: the app's shapes, not fred world's art), a title only; four in a row at 100%, two to a row from 150% (iOS's largest on a
   320 px phone one). Move and zoom frames the photo at the photo header's 230 px even while the World shows.
2. **The layout** (no clean crew crop of the 200 px header shows any sky, and 103.2 asks for the forecast's sky): the World header is
   56 px of sky over a 200 px band of the art at its foot (256 px at 100% text; larger text grows it above the band as on the stripes).
   The camera and + sit in the sky, off the crew. [Build check round 1: as built here the title sat at the header's foot over the front
   row and larger text did not grow the header; now "My Journal" stands in the sky above the band beside the camera and +, and drops
   under them as text grows, the header growing: "Build check round 1" (1) below.] The band is the whole width on a phone and at most 440 px at the right end of a wider
   header; on the computer layout (760 px timeline column) the sky spans the column and the crew stands at its right end, the art's left
   edge fading into the sky over 64 px. The band's top fades into the sky over 16 px (the near hill reads as a horizon). Photo is 230 px,
   Stripes 200, the World 256: for Mark. [Build check round 2: the band now stands on the list's 24 px lap (the World 280 px at 100%
   text), and is shorter where large text on a short screen would push the list off the first screen: "Build check round 2" (1), (3).]
3. **The cut** (jwCrop, from the band's measured size, re-cut at 10 px steps of width): the band's own shape (the slice trims nothing),
   top at 510 (the far fans and their 4 loops out), right edge at 920 (Coach Ashley out of the SVG: no hidden figure; fred's wing tip
   meets the header's edge instead), at least 700 units wide (Ryan whole at 320 px), 400 tall otherwise, never past the scene's left
   edge: [140,510,780,400] at 390 x 200 (754 nodes, 27 loops; winter 797 and 30), [220,510,700,438] at 320, [60,510,860,400] at 430,
   [40,510,880,400] on the computer layout [round 1: [70,510,850,386], the first stalk's stem out of the fade]. It shows the scene's fixed six: Ryan, Dustin, Chelsea, Heather (back), Katie and Bobby (front),
   all with recorded consent (docs/LEGAL.md "Crew likenesses"), and fred at the finish (with his champagne: the scene's own fred). Item
   100's five of the day can't be drawn by FW.scene (ask below). The front row's feet are under the Journal sheet's lip at some widths.
4. **The sky**: today's forecast in this device's cache (fetchWeather's entries; the newest saved for today's local date, any ride or
   place [round 1: the ride nearest now; a clear night only from 2 h before its ride: (2) below]), its sky as the weather card picks it (wxSkyOf, ?sky= too): item 87's layer through wxSkySet in #jHero, unmasked, its colour
   washing to a lighter tint of itself; the fog layer drifts over the art. A clear night: a night-blue header and fred world's night
   ground (data-sky night, data-v night-dark on the spot: the scene's own colours for its hills and ground). None saved today: the day
   sky, the header's own day blue (#7FCBE8 to #CDEBF6). The cache is local, so two devices may show different skies. fred world's own sky
   is made see-through (--fw-sky-top/bot transparent) and its fog rect hidden (display:none; the app's fog is the one shown); the cut
   reaches no sparkles, sun or bunting. Redrawn (and moving again) only when the sky, the season or the cut changes (key
   'world:'+sky+':'+season+':'+crop); a forecast saved while the Journal shows cross-fades the sky in place (480 ms) and draws the art again;
   a cut changed by a resize after the World was seen comes in still (fwMount's new o.seen).
5. **Show the crew off**: the stripes are drawn (no crew anywhere, as item 100's switch says), the World choice is off in the sheet (as
   Photo is without a photo; [round 1] Stripes, the look drawn, is the one checked: (7) below) and the saved style stays 'world', so the World comes back with the crew. The crew on the run's graphite
   stays left out (item 100, provisional): the Journal has no graphite (html.run-theme is Plan's only), so the World is the same on the
   run's side.
6. **The holiday looks**: the scene's season is item 101's look when holCur() is 'winter' or 'halloween' (the only ones it can wear), else
   '' (Holiday looks off: ''); the look's line ("Happy holidays", "Happy Halloween") is real text under the title on its own scrim [round
   2: the words' width, not the header's: "Build check round 2" (4)] (item
   101: the day named beside the art); every other look leaves the scene's fred with his champagne. KOM Kitty stays the sky box's.
7. **The scrim** (103.3): "My Journal" on a black 58% panel reaching 6 px round its letters (radius 14, a soft 30% glow), white on the
   lightest pixel under its letters 4.5:1 or more on every sky (measured, not assumed); the camera's circle black 55% and the + an
   ink-blue circle (#0B7399, white glyph 5.35:1 [corrected, Merge: was 5.1:1; probe103/fix1/btn.log reads 5.35]), each with a 1.5 px
   white edge in a 3 px black 55% halo [round 1: 2 px in 70%: (8) below], so the button's edge reads 3:1
   against any sky (the halo on the hot sun and the snow, the white edge on the night); 44 px targets kept. The compact bar keeps item
   90's blue bar with its stripes (no second drawing).
8. **Room on the screen** (the bundle check's first problem; never loosening the kit's count): while the World is chosen, fwMount parks
   the drawings of every view not showing (fwViews: FWP keeps each spot's drawing, key and wrapper classes and whether it was seen in this
   app open; the spot is emptied). A view showing again puts them back as they were, the same drawing with no build, still if seen in this
   app open (o.seen), else moving when first seen; a fwMount call for a parked spot only notes what it will show; a spot a view not
   showing gets meanwhile is parked once the mounting code is done (fwmSweep). The World itself is parked while the Journal is not shown
   (nothing of it runs or counts there). The World not chosen: nothing is parked (items 98-102 behave as before). Not in a view (the
   header's avatars): never parked. So the Journal holds the World (754, winter 797) and the avatars only (918 signed in with a built
   rider after a Crunch), and Plan its own art only.
9. **fred once**: the scene's fred is the only fred on the Journal; the Plan's freds are parked; on the computer layout the Journal is
   the only view showing.
10. **Built after the first paint**: the first drawing waits for the browser's first paint entry (PerformanceObserver 'paint'; without
   paint timing two frames; a 3 s guard), then a task. A page opening straight on the Journal draws it after its first paint.
11. **Print and forced colours**: the stripes header as Stripes draws it (200 px, the stripes, the title's blue halo); the sky layers,
   the art and the scrims out.
12. **Sync and the older build** (QA, logged): journalHeader {style:'world'} syncs as item 91's header (the settings key journalHeader
   alone goes up: item 96); backups carry it (with and without the kept photo). Main's page (v126) as the older device on q91's
   stand-in: it keeps the setting exactly as it came (raw 'world'), normalises it on read to the stripes and shows the stripes (with a
   photo: the stripes, the photo fetched and kept), its sheet shows three looks with Stripes chosen, and it writes nothing back (0 commits
   over pulls and the sheet opened and closed). It changes the World only when its rider changes the header there (a look, Choose photo,
   Move and zoom, Remove photo): that is the newest edit, and item 91's rule makes it win on every device. [Corrected in build check
   round 1: it could also undo the World without a newer edit, when its rider had removed the photo offline before the newer device chose
   a new photo and the World; the newer build now guards that case: (5) below. Round 2: restoring on it a backup that holds the World
   also undoes it, everywhere, and can't be guarded: "Build check round 2" (6).] The newer build does not guard
   against it (decided: it cannot tell an older device's deliberate choice from a stale one, and guarding would let an older device's
   rider never change the header).
13. **Troubleshooting and privacy**: journalHeader is in DBG_DROP_SET (item 91), so the style never reaches the report; the privacy note
   already names settings and the header photo, and the World sends nothing new (the forecast cache stays on the device): unchanged.
14. **Budgets on the Journal with the World** (each sky draws the same art; winter is the busiest): 754 nodes and 27 running loops at
   390 px (797 / 30 in winter), the page at most 918 with a signed-in rider; insert at 6x 25-39 ms (the build, the call and a forced
   layout); the frame rule by the budgets step.

#### For the design chat (the exact ask; nothing written to the handoff folder but the contact sheet)
FW.scene for the World header (item 103), v10 or later, in the sources (world.js), then rebuilt:
1. An option to choose the figures: `opt.friends` (a list of friend indices for the back and front rows, so the day's five of item 100
   can stand there), `opt.ashley:false` and `opt.fans:false` (left out of the string), so a cut keeping fred whole need not carry Coach
   Ashley out of sight (today her rough box, x 920-1100, reaches fred's, 655-945; the app cuts at 920 and fred's wing tip meets the edge).
2. inC by each part's ink box, not its rough box, so a cut leaves out what it does not show.
3. `opt.sky:false` (no sky rect, no fog, no sparkles, no light) for an app that draws its own sky; and the hills' tops lower or see-through
   in a crew cut, so a sky can show over the crew in a 2:1 box without a taller header.
4. fred's bird options for the scene (`opt.fred`: wear, champ), so item 101's other looks (birthday, race day, the care holidays) can
   dress him, and he need not hold champagne every day (the style guide keeps it for race wins).

#### What was built where
- App: q103-world 595cdd3 (the World, cache v127), 675948a (the scrim and halos, the first paint, Move and zoom at 230 px), 19ae562, 6948391
  (tests/engine/world.test.mjs in npm test; the cut never past the scene's left edge). fred103/null.html built with mknull.sh.
- Kit: 51596eb (another session's commit "DECISIONS Item 102 Merge" took in my uncommitted item 103 kit edits: lib/screens.mjs's 15
  screens and wx103, motion's ON_LOAD_OK entry for #jHero's sky loops, q97's LATER item 103 (#jWorld; jwCan, jwRender, fwUnpark), q91's
  four looks and columns, runkit.sh's comments), 69eae13 (q103/q103.test.mjs), 463c011 (q103/mut103.mjs; q91's look-vs-Remove listing),
  cac62ca (q103's day-line check without a throw; HANDOFF's row).
  (51596eb was the main session's own `git commit -a`, Dec 4 06:31 EST, made while this build was editing the kit; it is kept as it is,
  with no force push, and the edits in it are the builder's as they stood then. The main session now commits named paths only.)
- Kit screens (needs #jWorld; on main's page each prints "skipped (needs #jWorld)"): journal-world-sun, -heat, -clouds, -fog, -rain, -snow,
  -night, -day (no forecast saved today), -run (the run's side), -320-200, -winter (Dec 24), -motion-off (Animate the world off),
  -sheet (the four looks), -compact-bar (item 90's stripes bar), desktop-journal-world (1280 x 800). Each opened and shot
  (probe103/design/scr/), each shows what its name says. Reduce Motion is on for every kit screen: each is the still pose.
- q91 taught item 103 (only on a page with #jWorld and jwRender; nothing loosened): the sheet's looks Photo · Photo + stripes · Stripes ·
  World (three on main), four in a row at 100% and two to a row up to 200% (three to a row on main), and the look-vs-Remove listing
  with the World offered. q97's LATER: item 103's spot and functions. motion: item 103's ON_LOAD_OK entry (the sky's rwx- loops in #jHero,
  as the weather box's). runkit.sh picks q103 up after q102 (its item order).
- q103 (q103/q103.test.mjs; Q103_ONLY by section): cache, styles, cut, sky, aa, once, media, desk, motion, park, budgets, sync, backup, main.
  A hooked copy hands out the app's state and notes each World drawing (time, the paint entries then, its length at 6x).

#### Runs (Dec 4, one at a time on fred103/null.html; main's page fred/null.html b55b7a5 second; probe103/runs/runs.sh, logs and summary.txt there)
- q103 `OK: item 103: Journal header, the World (122 checks)` (277 s).
- q91 `OK: q91 Journal: your own header photo (324 checks)` (its first run FAIL 1: the look-vs-Remove listing named three looks; taught).
- q100 (main second) `OK (388 checks)`; q99 `OK (8650 checks)` (960 s); q98 in its parts `OK (253 checks)`, `OK (49)`, `OK (21)`; q97 `OK
  (128 checks)` (its note lists item 103's spot and functions); q101 midnight (the Journal and back) `OK (15 checks)`; q102 once (every tab,
  the Journal among them) `OK (21 checks)`.
- motion on the 15 screens `OK ... (27 checks)`; smoke `OK (14 checks)`; inventory `OK: inventory nothing removed (7 checks)`; contrast on
  the 15 `OK: contrast AA on 15 screens, no new solid colour blocks (0 known on main) (56 checks)`; layout 320 px `OK` (14 screens, 40
  opened, no new failures), 390 px `OK` (15 screens, 43 opened).
- budgets on the 15 screens alone `OK: fred world budgets: 15 screens (15 with fred world art) ... (host reference 1.03-1.55 ms, quiet at
  most 1.8) ... (62 checks)`: 754 FW nodes and 27 running (winter 797 and 30; 320 px / 200% 705 and 24; Animate the world off 0), at most
  2.44 ms a frame at 6x (winter; rain 2.13, snow 2.34), the slowest insert 42.0 ms at 6x (winter; the others 36.5-41.7: under 50 by 8 ms,
  for Mark: a busier phone may need the build split).
- npm test in wt-q103: 1854 tests, 1807 pass, 0 fail, 47 todo (world.test.mjs 6 of them).
- mut103: all 37 mutants FAIL (probe103/w/mut103.log, each log in probe103/mut103-<name>/q103.log): cache 1, nostyle 8, reset 9, picker 3,
  rmstripes 2, pickworld 1, dropphoto 2, crewoff 2, nocrop 28, ashley 11, slice 5, fans 13, fwsky 5, fwfog 5, nosky 11, skykey 2, anyday 1,
  oldest 3, nightday 1, nofade 1, nocache 2, noscrim 6, tightscrim 5, nohalo 4, small 1, nohol 1, holline 1, noprint 2, noforced 2, deskwide 6,
  nopark 6, noseen 1, firstrender 1, nofwm 8, syncdrop 2, nobackup 4, nocopy 1. nohol and holline first failed on a throw (the day's
  line missing); q103 now reads its absence as a failure of the check itself (cac62ca): both `FAIL 2` again, and q103 aa on the item
  page `OK (8 checks)`.
- The whole budgets walk alone (every kit screen, 209): `FAIL 79` (1983 s), all 79 lines host busy (the host reference 2.0-2.9 ms a frame
  at 6x, quiet at most 1.8: the Mac in use), no node, loop, off-screen, background or insert failure; the World screens in it as alone
  (754 nodes, 27 running, 1.62 ms a frame at 6x for journal-world-sun, the slowest insert 39.4 ms). Run again alone: `FAIL 6` (1894 s),
  all 6 host busy (journal-world-clouds, -snow, -run, -320-200, -compact-bar and desktop-journal-world, read last: the reference 1.7-2.4
  ms), every other screen judged and passing; those six were judged and passed in the World screens' own run (above and below). The whole
  walk has not yet ended OK in one run (the Mac in use): for the kit step.
- The final page (app 6948391: comments only since 19ae562; fred103/null.html sha1 73de1845): q103 `OK: item 103: Journal header, the
  World (122 checks)` (274 s); budgets on the 15 World screens alone `OK: fred world budgets: 15 screens (15 with fred world art) ...
  (host reference 1.14-1.46 ms, quiet at most 1.8) ... (62 checks)`; q97 `OK (128 checks)`.
- WebKit (probe103/design/webkit.mjs, not a kit step): the World drawn at 390 and 320 px and on the computer layout (both fades, the cut
  as in Chromium), moving when first seen and still with nothing running by 8 s; no errors but WebKit's own refusals of the copy's local
  files (the manifest and fonts), as on main's page.
- Contact sheet: probe103/looks/make.mjs -> Dropbox 00_T/handoff/item103-world/ (index.html and 47 PNGs: the ten skies on the ride and the
  run's side at 375 and 430 px, winter, Halloween, one frame in motion, 320 px / 200%, the Header sheet, the computer layout at 1280 and 1440).

### Build check round 1 (Dec 4: the acceptance checks' 19 problems)

Each was reproduced before it was fixed: the checkers' probes, logs and shots (probe103/check1-look, check1-data, check1-tests) read
against the code, my own probes (probe103/fix1: the header's boxes, the left edge at cuts from 40 to 140, the buttons' edge), and
the new q103 run on that page (app 6948391, fred103 sha1 73de1845, rebuilt as probe103/fix1/oldpage/null.html: each new check of an app
problem fails there, below); the test gaps (11-18, and 19's hidden page) by their mutants, which the build step's q103 passed
(probe103/check1-tests/q103runs) and the new one fails. All 19 are real; none was set aside. Each fixed (app 004e81f), each with a
q103 check added or tightened, and each with a mut103 mutant that puts the old behaviour back (all FAIL).
The decisions above stand except where this part says otherwise.

#### What changed (decisions 2, 4, 5, 11 and 12 above are superseded where they differ)
1. **The title never over the crew** (problems 1 and 2; replaces decision 2's "larger text grows it above the band", which was not what
   was built: the title sat at the header's foot over Katie and Bobby). "My Journal" (and the day's line) now stand in the sky above the
   200 px art band, never in it. The header is a wrapping flex row read upward (flex-flow: row wrap-reverse) with a 92 px spacer (::after)
   for the camera and +: at 100% text the title fits beside them in the 56 px of sky over the band, so the header stays 256 px; when it
   does not fit (150% at 320-390 px, 200% everywhere) the spacer takes a row of its own and the title drops under the buttons, so the
   header grows (150%: 324 px at 320-390 px, 268 at 430 where the title still fits beside them; 200%: 436 at 320 px, 362 at
   375-430; 1280 px at 200% text, where html.dk is off: 287); the band is unchanged at the foot. The day's line (winter, Halloween)
   is a row of its own under the title and grows the header too (297 px on Dec 24 at 390 px / 100%). The scrim's 6 px reach stays
   inside the title's own row (its bottom margin 0), so it never touches the band. On the computer layout the same (the title at the
   top left, the crew at the right end).
2. **The sky now** (problems 3 and 9; replaces decision 4's "the newest saved for today"; mine, logged for Mark): of today's saved
   forecasts, the one whose ride window is nearest now (inside it: 0; a tie: the newest saved); a clear night only from 2 hours
   (JW_DARK, 120 min) before its ride starts, so an evening ride looked up in the morning leaves the day sky, and at 15:00 a 20:00 night
   gives way to the morning's sun. The app knows no sunset (as HOL_EVE says), so the reverse is not fixed: with only a morning sun saved,
   the header stays sunny after dark (at 21:30: sun). That is item 87's sun sky (the pale yellow wash, the sun and its rays), a day look
   as the World's no-forecast day blue is at any hour, though not the same picture [corrected, Merge: was "the same day-blue picture the
   World shows with no forecast"], so it claims nothing new; a night shown at noon did. Weather (rain, snow, fog, clouds, heat, freeze,
   wind) carries all day from the nearest ride. [Round 2: a dawn ride's clear night still showed all afternoon; a clear night ending
   before noon is now the sky only until 2 h after it ends: "Build check round 2" (5).]
3. **Forced colours** (problem 4; decision 11): the World's screen rules are scoped to `@media screen and (forced-colors:none)`, so in
   forced colours the header is exactly the stripes header (no scrim box, no halo fill, 200 px), as on main.
4. **The computer layout's cut starts at 70** (problem 5; decision 3): jwCrop(w, h, f), f when the band's left edge fades (the band
   narrower than the header): at most 850 units wide, so [70,510,850,386] at 440 x 200, the first stalk's stem (40-54) out of the SVG's
   view and no seam in the 64 px fade. Phones unchanged.
5. **An older build's copy of the World** (problem 6; corrects decision 12, which said the older build changes the World only when its
   rider changes the header there): it can, without a newer edit, when its rider removed the photo offline before the newer device chose
   a new photo and the World: back online it merged the account's World as the stripes (its jhpNorm knows no World) with the World's own
   updatedAt and its larger goneAt, and wrote that up; the newer device took it on the tie. Now guarded in the newer build: jhpMerge
   reads the stripes carrying the World's own stamp (the same updatedAt) as an older build's copy of the World and keeps the World (a
   real change of look always gets a newer stamp, jhpStamp), with the larger goneAt; it writes the World back up, and the older build,
   finding the same copy, writes nothing more: the two settle. What an older device does is otherwise as decision 12 says (it shows the
   stripes and keeps the setting as it came; a look its rider picks there is the newest edit and wins).
6. **One insert on the way back** (problem 7): jwRender works out the World's key before fwViews puts the parked drawings back; a parked
   World whose sky, look or cut changed meanwhile is let go (and whether it was seen, for a re-cut that comes in still) instead of being
   put back and drawn over in the same task.
7. **Show the crew off** (problem 8; decision 5): the sheet now checks the look drawn (Stripes) and leaves the World unchecked and off;
   the saved style stays 'world', so a tap on Stripes changes nothing (it is the look shown) and the World returns with the crew.
   [Round 2: the sheet's Stripes only row still saved the stripes; it now changes nothing either: "Build check round 2" (9).]
8. **The buttons' edge** (found by problem 16's new cases): on the freezing sky (its frost lines round the + at 320-390 px) and the hot
   sky at 320 px / 150% (the header taller, the sun's red rim behind the buttons) the edge read 2.86-2.94:1 with a 1.5 px white edge in
   a 55% halo. Now a 2 px white edge in a 3 px black 70% halo: 4.18-5.77:1 on those skies (probe103/fix1/btn.log), the glyphs as before.
9. **The sky's loops under the compact bar** (problem 19; mine): when the header is wholly under the app header and the compact bar
   (jfDraw), #jHero gets .jw-cov and its sky layers' loops (item 87's rwx-) are paused in .mo-off's cascade layer, as off screen. Only
   the sky layers: the art's own move keeps fwMount's clock (pausing #jWorld under it would let its rounds be cut mid-pose).
10. The doc comments on the setting's shape (item 91's block and the header CSS's) name 'world' (problem 10).

#### Not changed
- Header heights: 256 px at 100% text is kept (the title beside the buttons); Mark still to look.
- The test gaps (problems 11-18) were in q103 only; the app already did what they ask (the resize re-cut and its stillness, the 6-8 s
  move, the night gradient and the unmasked layer, Move and zoom's 230 px, Halloween, AA on freeze and wind, no note on the World, the
  compact bar's stripes and both fades). Problem 17's Remove photo question was already right on the World (it leaves out "The header
  goes back to the stripes"); now checked.

#### q103 (148 checks, was 122) and mut103 (60 mutants, was 37)
- styles: the sheet's note empty on the World (no photo, a kept photo); Move and zoom's stage 230 px while the header is 256; Remove
  photo's question on the World (recorded) never names the stripes; Show the crew off: Stripes checked and focused, the World unchecked
  and off, a tap on either changes nothing.
- cut: the computer layout's cut from 70 (jwCrop with the fade); a resize from 390 to 430 px: viewBox 60 510 860 400 (the band's shape),
  a new key.
- sky: the night's own gradient (#1B2A55 to #3D5288) on #jHero; every sky with a layer: .rwx-scene unmasked and filling the header;
  the ride nearest now, an evening's clear night not the sky at 15:00 (its morning sun is; with no other, the day), one at 16:00 is,
  and at 21:00.
- aa: 10 skies (freeze and wind added) x 320/390/430 px x 100/150/200% = 90 cases; in each the title (and day's line) above the band
  with no crew head under it, 256 px at 100% and taller at 150 and 200%, the band 200 px at the foot; 1280 px at 200% text;
  winter (390 px 100%, 320 and 375 px 200%) and Halloween (390 px 100%, 320 px 200%): the line's words, 4.5:1, above the art.
- The text measure (textAA): the letters' mask is now what turns lighter with the white letters by 90 or more (it was any change over
  40: at 390 px the scrim's own anti-aliased bottom-left corner drew 40-50 lighter in one of the two shots, read as a letter, and the sky
  2 px outside the scrim gave 2.5-3.1:1 although every letter sits on the scrim at 6:1); the page's running loops are held still for the
  two shots. Nothing loosened: 4.5:1 against the brightest pixel within 4 px of a letter, as before.
- media: in forced colours the title's and buttons' computed styles equal the stripes header's (390 and 1280 px).
- desk: the band's mask, 16 px top and 64 px left gradients; scrolled to the end, the compact bar's stripes shown with item 90's colours.
- motion: the move lasts 5.5 s or more (and still by 9.5 s); the page hidden: item 87's rwx- loops in #jHero paused, back when shown;
  scrolled to the end (the header under the compact bar): .jw-cov, no rwx- or fw- loop running in #jHero, back at the top: running; a
  resize after it settled: a new key, no move for 3 s; back to the Journal after a new sky saved on Plan: one World insert (the new
  key), the parked one not put back.
- sync: the older build's offline removal, then the newer device's new photo and World: the World stays on the newer device and the
  account (the new photo kept), and the older build stops writing.
- tests/engine/world.test.mjs: jwCrop with the fade, the sky now (nearest, the night's reach, after dark, the tie), jhpMerge's older
  build copy (8 tests).
- mut103.mjs: the round's mutants (titleover, nogrow, nightfar, newest, nonight, skymask, forcedscrim, deskseam, echo, putback,
  crewcheck, noresize, resizemove, shortmove, nowxloop, nocover, movefit, sheetnote, confirmtext, nohalloween, freezeaa, barstripes,
  noleftfade); the build step's 37 rewritten where the code they change moved (MOUNT, CROP, skykey, anyday, oldest, nofwm).
- lib/screens.mjs wx103: the 'night' screens' forecast a clear night ride at 16:00 (within 2 h of the kit's 15:00).

#### Runs (Dec 4, one at a time; probe103/fix1/runs/runs.sh, logs and summary.txt there)
- App 004e81f, fred103/null.html sha1 a451dec4; main's page fred/null.html (b55b7a5) second where the step takes it.
- q103 `OK: item 103: Journal header, the World (148 checks)` (362 s). On the build step's page (6948391, probe103/fix1/oldpage) the same
  q103 ends `FAIL 23`: the crew-off sheet (2), the computer layout's cut (2), the sky now (3), AA and the title over the art (11: the
  90 cases' AA and placement, the computer layout's four, winter's three and Halloween's two), forced colours (2), the compact bar's
  sky loops (1), the insert on the way back (1), the older build's removal (1) (q103-oldpage.log): each new check of a real problem
  fails where the problem was.
- mut103: all 60 FAIL (probe103/fix1/runs/mut103.log, also appended to probe103/w/mut103.log; each log in probe103/mut103-<name>/):
  the build step's 37 as before (cache 1, nostyle 8, reset 10, picker 3, rmstripes 3, pickworld 1, dropphoto 2, crewoff 2, nocrop 29,
  ashley 12, slice 6, fans 14, fwsky 5, fwfog 5, nosky 11, skykey 4, anyday 1, oldest 3, nightday 3, nofade 1, nocache 2, noscrim 10,
  tightscrim 8, nohalo 4, small 1, nohol 5, holline 5, noprint 2, noforced 2, deskwide 8, nopark 6, noseen 2, firstrender 1, nofwm 10,
  syncdrop 1, nobackup 4, nocopy 1) and the round's 23: titleover 10, nogrow 7, nightfar 2, newest 1, nonight 1, skymask 9, forcedscrim
  4, deskseam 4, echo 1, putback 1, crewcheck 2, noresize 2, resizemove 1, shortmove 1, nowxloop 1, nocover 1, movefit 1, sheetnote 2,
  confirmtext 1, nohalloween 2, freezeaa 1, barstripes 2, noleftfade 2.
- q91 `OK: q91 Journal: your own header photo (324 checks)`; q100 (main second) `OK (388 checks)`; q99 `OK (8650 checks)` (966 s); q98
  in its parts `OK (253 checks)`, `OK (49)`, `OK (21)`; q97 `OK (128 checks)`; q101 midnight `OK (15 checks)`; q102 once `OK (21
  checks)`.
- motion on the 15 World screens `OK ... (27 checks)`; budgets on the 15 alone `OK: fred world budgets: 15 screens ... (host reference
  1.17-1.36 ms, quiet at most 1.8) ... (62 checks)`: 754 FW nodes and 27 running (winter 797 and 30; 320 px / 200% 705 and 24), the
  costliest frame 2.8 ms at 6x (winter), the slowest insert 40.9 ms at 6x (winter), 0 running with the page hidden; smoke `OK (14
  checks)`; contrast on the 15 `OK (56 checks)`; layout 320 px `OK` (14 screens, 40 opened, no new failures), 390 px `OK` (15, 43);
  inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q103: 1856 tests, 1809 pass, 0 fail, 47 todo
  (tests/engine/world.test.mjs 8 pass).
- The whole budgets walk alone (every kit screen): `FAIL 82` (1981 s), all 82 lines host busy (the host reference 1.97-2.36 ms a frame
  at 6x, quiet at most 1.8: the Mac in use, load 3-4), none a node, loop, off-screen, hidden or insert failure: 797 FW nodes and 30
  running at most (journal-world-winter), the slowest insert 42.1 ms at 6x of 3784 calls, 19 screens judged for the frame (the costliest
  2.32 ms, journal-world-snow). The World screens' own run (above) ended OK; the whole walk is still for the kit step on a quiet Mac.
- Probes for this round (probe103/fix1/, not kit steps): look.mjs (the header's boxes and shots at each width and text size), crops.mjs
  (the computer layout's left edge at cuts from 40 to 140), btn.mjs (the buttons' edge per angle), aa.mjs, aa2.mjs and ana.mjs (where
  the text measure found its brightest point), sc.mjs (the title's scroll scale at rest: none), chain1.sh and chain2.sh (the runs in
  order), oldpage/ (the build step's page).
- Contact sheet refreshed (the title moved): probe103/looks/make.mjs -> Dropbox 00_T/handoff/item103-world/ (index.html and 50 PNGs: the
  earlier 47 redrawn, plus 375 px / 150%, Dec 24 at 375 px / 200% and the computer layout at 200%; the 320 px / 200% caption now says
  what is built).

#### For Mark (round 1)
- The sky rule (2): the ride nearest now, a clear night only within 2 h of its ride; after dark with only a morning sun saved the header
  stays sunny (as the no-forecast day sky does at any hour). Say if the World should rather show the plain day sky outside a ride's
  hours, or if the app should learn sunset.
- The header heights (1): 256 px at 100% text as before; with larger text the header grows (up to 436 px at 320 px / 200%), the art
  always whole at its foot. Contact sheet: large-375-150, large-320-200, winter-375-200, desktop-1280-200.
- The buttons' darker halo (8): 70% black round a 2 px white edge, on every sky.

### Build check round 2 (Dec 4: the acceptance checks' 15 problems)

Each was reproduced before it was fixed, on the round 1 page (app 004e81f, fred103 sha1 a451dec4, rebuilt as probe103/fix2/oldpage/null.html,
the same sha1 as the checkers' page): the look problems by my probes (probe103/fix2/fold.mjs: the header's rows, the band, the first
journal row and the tab bar at 320 x 568 / 200% plain and Dec 24, 375 x 667, 390 x 844; shots.mjs: each sky at 2x), the data problems
and the test gaps by the new q103 on that page (FAIL 31, below) and the checkers' logs and mutants read against the code. All 15 are real;
none was set aside. Eight (1-5, 7-9 below) are fixed in the app (b4c66c0, c1c0338), each with a q103 check that fails on the round 1
page and a mut103 mutant putting the old behaviour back (all FAIL); one (6) is the older build's own behaviour, which the newer build
can't change: logged here and in q103 as a logged check; the six test gaps (the checker's 10-15: the clock, the sky left over the
stripes, the buttons over the crew, Photo on the World with no photo, the night ground, the phone's fade) are checks added, each with the
checker's mutant in mut103 (the app already did what they ask).

#### What changed (decisions 2, 4, 5, 6, 7, 12 and round 1's (2) and (7) are superseded where they differ; an in-place note marks each)
1. **The band stands on the list's lap** (problem 1, the front row's feet hidden at every width from 375 px, 14 px of shoes on the
   computer layout). The list's rounded top (item 90's .jh-sheet) laps the header's last 24 px; the art's spot (#jWorld) is now 224 px tall
   with its drawing in the top 200 and nothing of its own in the last 24, under the lap (the scene ends at y 900 and the front row's feet
   stand at about 878: no cut can move them up within it). The lap's rounded corners show the sky's foot (its lightest tint, the night's
   blue) between the ground and the list, as the stripes and photo headers show theirs. (First built with the scene's ground colour,
   var(--fw-ground), painted in those 24 px so the corners showed ground: the kit's contrast audit read that as a new solid colour block
   on the night (#jWorld 390 x 224, 6.34:1); a ground-coloured box is not the scene's art, so it went rather than the audit being taught
   an exception: c1c0338.) The header's padding is the band plus 24: the World is 280 px at 100% text (was 256), larger text grows it
   above the band as before. jwKey cuts for the drawing's part (the spot less JW_LIP, 24): the cuts are unchanged ([140,510,780,400] at
   390 px, [70,510,850,386] on the computer layout). Every figure's lowest ink now stands 10-32 px above the list (10 on the computer layout, 16 at 390-430 px, 32 at 320; q103: 0 or more).
2. **The snow, the rain and the wind show in the World** (problem 2, mine how). The header's open sky is small (56 px at 100% text, most
   of it the title's and the buttons'), and fred world's band is opaque, so the flakes fell behind the crew and, under Reduce Motion, waited
   at item 87's still place above the box. Now, as the fog already drifts over the art (decision 4), the snow's flakes, the rain's drops
   and the wind's streaks and leaves cross over the crew (#jHero's .rwx-scene without its own stacking, those parts at z-index 2: under
   the title and buttons, over the art); and under Reduce Motion the flakes and drops stand still where they fall, in seven rows over the
   whole header (their seeded spread across it; drops at their slant). So a snow day reads as snow, moving or still. Only the World's
   header changes; the weather card and the sky box are as they were.
3. **The header keeps the first screen at large text** (problem 3). The band is 200 px unless the header would leave less than 64 px of
   the list above the tab bar (the page's own height: documentElement.clientHeight, so a phone's toolbar coming and going changes
   nothing); then it is shorter, in 10 px steps, to 100 px (jwBand, from the header's rows, the band and the lap as laid out; observed with
   the header's size and the window's), and narrower (at most 2.2 times its height) at the header's right end, its left edge fading as on
   the computer layout (#jHero.jw-lf: the same mask rule now serves both). The cut follows the band's shape (the crew whole, smaller).
   The buttons' row (the spacer beside or above the title) is now at most 56 px (clamp(50px, 1.1em, 56px)): 200% text no longer adds 19 px
   of empty sky over the title. Measured: 320 x 568 / 200%, a plain day: the band 140 px, the header 382, 66 px of the first row shown (was
   436, 12 px); Dec 24: the band 100 px (the floor), the header 402, 46 px shown (was 496 with the front row under the tab bar and no row
   shown); every case at 100% and 150% text, and 375 x 667 at 200%: the band 200.
4. **The day's line's scrim is the words' width** (problem 4): the line keeps its own row (a <p> the row's width, no background) and its
   words sit in a <span> carrying the scrim (inline-block, so a wrapped line keeps one box): 130 px for "Happy holidays" (110 px of words) on the computer
   layout (was 748); 4.5:1 as before.
5. **A dawn ride's clear night** (problem 5; mine, differing from the checker's symmetric rule): a clear night ride ending before noon
   (before dawn) is the sky only until JW_DARK (2 h) after it ends; one in the evening stays the sky after it, until midnight. The
   checker's rule (2 h after any dark ride) would turn the header to the day sky at 21:00 after a 17:00-19:00 evening ride, which is dark;
   the noon split keeps that night and drops the morning's. The 2 h before a ride stays as round 1 made it. So a 05:00-07:00 dark ride:
   night at 08:30, the day at 12:00 and 15:00; a 17:00-19:00 one: night at 21:30.
6. **An older build restoring a backup that holds the World** (problem 6; logged, decision 12 corrected). Main's page (v126) restoring a
   backup with 'world' in it (one made on item 103, or its own Back up while holding a World it received: the same) reads it as the
   stripes (its jhpNorm knows no World), saves {style:'stripes'} with a fresh stamp and sends it up: every device, the newer ones too,
   takes the stripes. The newer build cannot tell that stamp from a rider's pick of Stripes there, so it does not guard it (as decision 12
   says for a look picked on the older device); choosing the World again brings it back. q103 records it (the restore, what B saves, what
   A and the account then hold) as a logged check.
7. **A World backup naming a photo it does not carry** (problem 7): jhpFromBackup kept this device's header for any backup naming a photo
   it doesn't carry (item 91's rule for the photo looks). The World needs no photo, so such a backup's World is now restored, stamped new,
   with this device's own photo and framing kept (none, or a photo kept for Photo); a device already on the World keeps its header as it
   is. The photo looks keep item 91's rule.
8. **The sheet's focus when a pull turns a look off** (problem 8; item 91/95's root cause, item 103 a new way to it): jhpSheetDraw notes
   the focus before it sets checked and disabled (Chromium drops the focus of a control it disables at once, so reading it after the loop
   found the body) and, if that control is now off or hidden or the focus has left the sheet, focuses the look now chosen (or Choose
   photo). The World focused when another device turns Show the crew off: the focus on Stripes, Escape closes the sheet. The same fixes
   Photo focused when another device removes the photo (main's own case).
9. **Stripes only with the crew off** (problem 9): jhpStyle('stripes') while the World is saved and can't be drawn changes nothing, as the
   ticked Stripes look (decision 5, round 1's (7)): the World comes back with the crew whichever is tapped.

#### The checks (q103 177 checks, was 148; mut103 22 mutants run this round, 75 in all)
- cut: at 320, 390, 430, 1280 and 1440 px the drawing 200 px with its foot 24 px above the header's (the spot 224, the list's lap
  24 px); no figure's ink under the list's top (the crew's six and fred); jwCrop of the drawing's box;
  on phones the 16 px top fade alone (problem 15), on the computer layout both fades.
- sky: the night's ground (data-v night-dark, the ground rect's fill rgb(74, 84, 120); problem 14); a dawn ride's night at 08:30, not at
  12:00 or 15:00, an evening ride's at 21:30, a morning's rain at noon after a dawn ride; the app open across 14:00 (the sun, then the
  16:00 night by the minute's tick) and across midnight into Oct 31 (the day sky, a world:day:halloween key, "Happy Halloween") (problem
  10); under Reduce Motion each of eight skies' own marks drawn in the header's open sky (pixels with and without its layer's parts: sun
  1122, heat 5430, freeze 335, wind, clouds 5385, fog 35683, rain 5898, snow 466 px), snow and rain at least 3 flakes or drops in the open
  and snow, rain and wind over the crew too (problem 2).
- aa: in the 90 cases and the computer layout's four, place() also requires the camera's and the +'s circles above the band's top
  (problem 12), no figure under the list, the band at jwBand's height (200, or shorter with its left fade) and 40 px or more of the first
  journal row shown; 280 px at 100% text; the day's line's scrim the words' width (plus its padding) at 390, 320, 375 (844 and 667 tall) and
  1280 px; 320 x 568 / 200% on Dec 24 and Halloween: the band shorter, the row shown (problems 3, 4).
- styles: Photo and Photo + stripes tapped on the World with no photo: the file picker, the World kept (problem 13); Show the crew off:
  Stripes only changes nothing (9); with motion, the World left for Stripes or by Show the crew off: no layer, no rwx- loop over the
  stripes (problem 11).
- sync: A's sheet open with the World focused, B turns Show the crew off: the focus on Stripes in the sheet, Escape closes it (8); logged:
  main's page restoring its backup holding the World: the stripes with a fresh stamp on B, A and the account (6).
- backup: a World naming a photo it doesn't carry restored on a device on the stripes (the World) and on one with Photo + stripes and its
  photo (the World, its photo and framing kept) (7).
- tests/engine/world.test.mjs (10 tests): the dawn ride's night and the evening's; jhpFromBackup's World naming a photo.
- mut103.mjs: the round's 15 (feetlap, snowtop, precipunder, noband, holscrim, dawnnight, clock, skyleft, btnband, worldphoto, nightground,
  phonefade, backupworld, focusdrop, stripesonly); fwsky, nightfar, deskwide, titleover, nogrow, noresize and noleftfade rewritten where the
  code they change moved. No mutant for (6): the newer build has nothing to put back.
- The kit's contrast audit is unchanged: its new-solid-block finding on the first build of (1) was a real one (a ground-coloured box), so
  the app changed (c1c0338), not the audit.

#### Runs (Dec 4, one at a time; probe103/fix2/runs/runs.sh, logs and summary.txt there; b4c66c0's in runs/b4c66c0/)
- The final page: app c1c0338, fred103/null.html sha1 b7bba256; main's page fred/null.html (b55b7a5) second where the step takes it.
- q103 `OK: item 103: Journal header, the World (177 checks)` (497 s). On the round 1 page (004e81f, probe103/fix2/oldpage, sha1 a451dec4)
  the same q103 ends `FAIL 31` (q103-oldpage.log): the band at the foot (5: 320-1440 px) and the feet under the lap (4: 390-1440 px),
  the 280 px header (2) and Move and zoom's 280 (1), the 90 cases' placement (1) and the computer layout's four (4), the day's line scrim (7), the dawn
  ride (2), the Reduce Motion marks (1), Stripes only (1), the sheet's focus (1), the World backup naming a photo (2).
- mut103 on the final page: the round's 22 all FAIL (probe103/fix2/runs/mut103.log, also appended to probe103/w/mut103.log): feetlap 21,
  snowtop 1, precipunder 1, noband 3, holscrim 7, dawnnight 2, clock 2, skyleft 3, btnband 13, worldphoto 2, nightground 1, phonefade 3,
  backupworld 2, focusdrop 1, stripesonly 1, fwsky 5, nightfar 5, deskwide 14, titleover 3, nogrow 9, noresize 2, noleftfade 2. The
  other 53 were run in round 1 and their code is unchanged (75 in mut103.mjs).
- On the final page: contrast on the 15 World screens `OK: contrast AA on 15 screens, no new solid colour blocks (0 known on main) (56
  checks)`; q91 `OK (324 checks)`; q97 `OK (128 checks)`; motion `OK ... (27 checks)`; budgets on the 15 alone `OK: fred world budgets:
  15 screens ... (host reference 1.17-1.46 ms, quiet at most 1.8) ... (62 checks)`: 754 FW nodes and 27 running (winter 797 and 30),
  the costliest frame 2.72 ms at 6x (snow: its flakes over the crew; was 2.34-2.8), the slowest insert 41.5 ms at 6x (winter); smoke `OK
  (14 checks)`; layout 320 px `OK` (14 screens, 40 opened, no new failures), 390 px `OK`; npm test in wt-q103: 1858 tests, 1811 pass, 0
  fail, 47 todo (world.test.mjs 10).
- The whole budgets walk alone (every kit screen): first `FAIL 1` (1839 s, budgetsall-1.log), one host busy line (run-before, the host
  reference 1.6-1.9 ms, quiet at most 1.8), no node, loop, off-screen, hidden or insert failure; again alone: `OK: fred world budgets: 209
  screens (209 with fred world art) ... (host reference 1.07-1.51 ms, quiet at most 1.8) ... (62 checks)` (1537 s). The whole walk has now
  ended OK in one run (round 1's was left for the kit step).
- On b4c66c0 (the same app but the ground strip c1c0338 took out; one at a time): q103 `OK (177 checks)`; q91 `OK (324)`; q100 (main
  second) `OK (388)`; q99 `OK (8650)` (961 s); q98 in its parts `OK (253)`, `OK (49)`, `OK (21)`; q97 `OK (128)`; q101 midnight `OK (15)`;
  q102 once `OK (21)`; motion `OK (27)`; budgets on the 15 `OK (62)`; smoke `OK (14)`; contrast `FAIL 1` (the strip, above); layout 320
  and 390 `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test 1858 / 1811 pass / 0 fail.
- Contact sheet refreshed: probe103/looks/make.mjs -> Dropbox 00_T/handoff/item103-world/ (index.html and 53 PNGs: every shot redrawn
  (the band on the lap; the snow, rain and wind still over the crew), plus the whole first screen at 320 x 568 / 200% on Dec 24 and on a
  plain day, and 390 x 844 at 100%).

#### For Mark (round 2)
- The header is 280 px at 100% text (was 256): the crew now stands above the list's rounded top, and the lap's corners show a sliver of
  the sky's foot under the ground (first-390x844, sun-375-ride, night-375-ride).
- The snow, the rain and the wind's streaks now cross over the crew, and stand still there under Reduce Motion (snow-*, rain-*, wind-*):
  my call, so a snow day reads as snow in a 56 px sky. Say if the weather should stay behind the crew.
- At large text on a short phone the band shrinks (to 100 px on Dec 24 at 320 x 568 / 200%: first-320x568-200-dec24); the crew is
  small there. The alternative is the header passing the tab bar.
- The sky rule (5): a dawn ride's clear night lasts until 2 h after it; an evening ride's until midnight (not the checker's symmetric 2 h).
- (6): an older device restoring a backup that holds the World turns every device back to the stripes; the newer build can't tell it
  from a pick. Choosing the World again fixes it.

### Review round 3 (Dec 4: the review's 11 confirmed findings, rounds 3 to 7)

Each was reproduced before it was fixed, on the round 2 page (app c1c0338, fred103 sha1 b7bba256, rebuilt as probe103/rv3fix/old/null.html,
the same sha1): the reviewers' and skeptics' probes and logs (probe103/rv3-look, rv3-state, rv3-a11y, rv3-perf, rv3-tests, rv3-verify) read
against the code, and my own (probe103/rv3fix: ghost.mjs, the picture of the home frozen at the push's first frame against the home, and the
Back's, in Chromium and WebKit; foot.mjs and shot320.mjs, the cut's foot, the ground against the list's top and the top fade at 320-1280 px;
aopen.mjs, the app open on Plan after a Crunch; rv3-perf/recut.mjs, the reviewer's re-cut timing, run on the new page). All 11 are real;
none was set aside (findings 1 and 5 are the same defect, seen by two lenses). Six are app problems, fixed (54d60d4), each with a q103 check
that fails on the round 2 page and a mut103 mutant that puts the old behaviour back; five are test gaps (the app already did what they ask),
each a check added with the reviewer's mutant in mut103. The decisions above stand except where this part says otherwise.

#### What changed (decisions 1, 3 and 8 and round 2's (1), (3) and (7) are superseded where they differ)
1. **Item 90's picture of the home draws the World** (findings 1 and 5, the look and the a11y lens). jlGhost's clone of the header removed
   every id, the World's SVG's paint servers too (its gradients, masks, clip paths, patterns: 49 url(#...) references), so its paints named
   the hidden header's and drew nothing (the crew on pale boxes, no finish line or blue beam behind fred); and the World's rules named
   #jHero and #jWorld, which the clone lacks (fred world's own sky and fog back, the sky layer cut to 176 px and masked, the flakes behind
   the crew, no left fade). For the whole slide (about 1 s opening a list, 0.44 s on Back), every time, in both engines. Now the clone's SVG
   ids are renamed (jg-...) with every url(#...) and href pointing at them (only one picture exists at a time: jlLand removes it), the
   other ids removed as before, its move (.fwm-go) off; and the World's rules name classes (#view-journal.jh-world .jw-art.fw-scene,
   #view-journal .jw-art .fw-fog, .jhero>.rwx-scene / .rwx-bg / .rwx-fog, the snow, rain and wind's z-index, .jhero.jw-lf .jw-art, the
   Reduce Motion rows), so the clone matches them. Measured at the push's first frame, 390 x 844: 931 of 99,840 px differ from the home
   (Chromium, sun: the sky's loops), 558 (night), WebKit 371 and 0; the round 2 page 34,557-38,510.
2. **The cut never past the scene's foot** (finding 2; corrects decision 3's "the band's own shape" and round 2's (1)). jwCrop kept the
   cut at least 700 units wide and the band's shape, so a band narrower than 1.75:1 ran past y 900, where the scene ends: at 320 px
   ([220,510,700,438]) the bottom 22 px of the drawing were empty, a stripe of the sky's foot across the whole width between the ground and
   the list (11 px at 340, 5 px at 350-430, the sliver round 2 logged). Now the cut is at most 390 tall (its foot at 900); a cut narrower
   than the band's shape (held at the foot, or the band a few px narrower than its 10 px step) is drawn the band's width and shorter
   (preserveAspectRatio "xMidYMax meet", set by jwRender after fwMount: the drawing kept in FWM / FWP is the bundle's own string), its
   ground on the band's foot; else the band's shape as before ("xMidYMax slice": any rounding off its top, not its foot). The top fade
   starts at the drawing's top (--jw-dt on #jWorld: 22 px at 320, 11 at 340, 5 at 360, 8 at 375, 5 at 390, 4 at 393, 3 at 414, 6 at 428,
   5 at 430, the drawing 192-197 of 200 px at 360-430 [corrected, Merge: was "5 at 360-430"]; 0 on the computer layout), so the hills'
   cut edge never shows. The cuts: [220,510,700,390] at 320 (the drawing 178 px), [140,510,780,390] at 390 (195 px), [60,510,860,390] at
   430, the computer layout's [70,510,850,386] unchanged; the same nodes and loops (nothing of the scene is below 900): 754 and 27, winter
   797 and 30. The far fans stay out (the top stays at 510: decision 3).
3. **Move and zoom on the World frames for the Photo header as it is** (finding 3; decision 1's "230 px"). The World framed at a literal
   230, but the Photo header grows with the title (min-height 230): 256 at 320 and 360 px with 200% text, 293 at 390 px with 250% (iOS
   accessibility sizes), so a crop framed on the World lost up to 21% of its width on Photo. Now jwPhotoH: the photo header's padding (64 +
   42, item 83's .jhero) round the World's title's lines (the same font and width, so they wrap alike), at least 230, measured without
   changing the look on screen (a class swap would restart the art's move and the sky's loops).
4. **A World backup whose photo can't be restored** (finding 4; round 2's (7)). jhpFromBackup kept this device's header whenever the
   backup carried a photo, waiting for jhpRestorePhoto, which on a photo that is not a JPEG or won't decode only showed its toast: the World
   was lost. Now a World backup naming a photo is the World at once (this device's own photo and framing kept, stamped new), carried or not;
   a photo that can be restored comes in over it as before. The photo looks keep item 91's rule.
5. **The band never measured with the header hidden** (finding 6). A list open hides #jHero; the ResizeObserver then ran jwRender, whose
   jwBand read 0 for its height: the band 200 px and its left fade lost (.jw-lf). Back showed that header (280 px at 844 x 390 for one frame
   under Reduce Motion, or the whole slide in the picture), then jumped 60-80 px. Now jwBand does nothing while the header has no box, and
   jlHome measures the band again as soon as the header shows (a screen turned while a list was open), in the first frame back.
6. **A band of a new height is laid out a frame before its new cut** (finding 7). A turn of the screen (390 x 844 to 844 x 390: the band
   200 to 120 px) laid out the page with the new band (jwBand, 21-30 ms at 6x) and built the new cut (35-44 ms) in one task: 65-67 ms at 6x
   by the kit's insert reading, over the 50 ms rule. Now jwBand says whether it changed the band, and jwRender, when it did and a new
   drawing would be built (the World shown or parked), lets the frame lay the band out and builds the cut in a task of its own (rAF, then
   jwSoon; once: a second band change in a row builds at once); a parked World let go then is carried to that run (JW.gone) so a re-cut seen
   in this app open still comes in still. Measured on the new page (the reviewer's recut.mjs, host reference 2.07-2.13 ms: busy): the
   band's task 21-30 ms, each insert 34-44 ms with 0.2-2.4 ms of jwRender's work before it. For one frame the old cut shows in the new
   band's shape, or (the screen turned on another view) the band shows the sky only.

#### The test gaps (findings 8-12: the app already did what they ask)
- 8 (parked spot's new look): the reviewer's parkkeep (a parked spot keeps its old drawing) passed all of q103. Now park: on the Journal
  (Plan parked) Settings, Your rider, a coral jersey: the Closet strip's parked record holds the new key, Plan shows it. (The crew's names
  route the finding offered can't catch it: the crew are keyed by place, 'crew:'+i.)
- 9 (Holiday looks off): holoff passed. Now aa: Dec 24 and Oct 31 with the switch off: world:snow:: (754 nodes), no line; the switch
  tapped in Settings: the plain dress, then the winter dress and its line again.
- 10 (a new app open, parked): appopen passed. Now park: the World parked on Plan moves once more back on the Journal; the crew, seen and
  settled, parked on the Journal, move once more back on Plan (after a Crunch the sky box is not shown: the crew scrolled into view).
- 11 (the day sky's colours): dayblue passed. Now sky: linear-gradient(rgb(127, 203, 232), rgb(205, 235, 246)), data-jw-sky day.
- 12 (the buttons' fills): plusblack passed. Now aa: the + rgb(11, 115, 153), the camera rgba(0, 0, 0, 0.55), both glyphs white, at
  320 / 390 / 430 px x 100 / 150 / 200% and on the computer layout.

#### The checks (q103 234 checks, was 177; mut103 88 mutants, was 75)
- ghost (a new section): in Chromium and WebKit, the sun and the night (Stripes the control): the picture of the home opening a list and
  on Back as the header (its paints its own, 49 of 49; fred world's sky see-through, its fog out, the sky layer unmasked and the header's
  height, still), and at the push's first frame its pixels the home's (at most 3% for the sky's loops; Stripes 0.5%); the band, its fade
  and the header's height kept across a list open and Back at 844 x 390 and 320 x 568 / 200% (Reduce Motion: the first frame back; with
  motion: the picture) and 1280 x 800.
- cut: at 320 (100 and 150% text), 340, 390, 430, 1280 and 1440 px the cut's foot at most 900, the ground rect's bottom on the list's top
  (no sky under it), the top fade from the drawing's top; a cut held at the foot drawn meet; the resize's keys (390 tall).
- styles: Move and zoom on the World at 320 and 360 px / 200% and 390 px / 250%: the Photo header's height (256, 256, 293), as Photo's own.
- backup: a World backup with PNG bytes or a JPEG's first 22 bytes for its photo, on a device on the stripes and on one with Photo +
  stripes: the World (its own photo and framing kept), the photo's toast.
- budgets: the screen turned (390 x 844 to 844 x 390 and back, shown and met back from Plan) at 6x: no World drawing made in a jwRender run
  whose jwBand changed the band, each insert (jwRender's work before the call, the build, the call, a forced layout) at most 50 ms (45.1,
  41.7, 36.9, 34.4). The hook notes each World drawing's jwRender run (its lead, whether its band changed).
- aa, sky, park: the gaps above.
- tests/engine/world.test.mjs: jwCrop's foot at most 900 (the cuts above); jhpFromBackup's World carrying a photo (the World at once).
- mut103.mjs: the round's 13 (ghostids, ghostcss, footcap, fadetop, mzlit, dmgbackup, bandhidden, recutone, parkkeep, appopen, holoff,
  dayblue, plusblack); 16 rewritten where the code they change moved (MOUNT: nocrop, nofwm, shortmove; CROP: ashley; fwsky, fwfog, skymask,
  snowtop, precipunder, noleftfade, phonefade, putback, movefit, backupworld; slice and fans unchanged, their CROP the new one).
- q102 (the kit): its timer check diffed Q102_BASE..HEAD, which on q103-world reads item 103's lines too (jwFirst's and jwSoon's timers, in
  the build since c1c0338): FAIL 1. Q102_HEAD (default HEAD) now ends those diffs; runs.sh passes b55b7a5 (main with item 102 merged), so
  they read item 102's own lines (0 timers). Nothing loosened: on item 102's own branch the default is as before.

#### Runs (Dec 4, one at a time; probe103/rv3/runs.sh, logs and summary.txt in probe103/rv3/runs/)
- Commits: app 54d60d4 (q103-world); kit 7dca581 (q103, mut103), 4b91b8c (q102's Q102_HEAD), and this part with HANDOFF's row.
- The page: app 54d60d4, fred103/null.html sha1 7fbe0fe2; main's page fred/null.html (b55b7a5) second where the step takes it.
- q103 `OK: item 103: Journal header, the World (234 checks)` (627 s). On the round 2 page the new ghost and cut sections end `FAIL 26`
  (the picture of the home: 8; the band across a list: 5; the cut's foot and its fade: 13).
- q102 first `FAIL 1` (the timer check reading item 103's lines, above), then with Q102_HEAD `OK: item 102: KOM Kitty season (347 checks)`;
  q101 `OK: item 101: Holidays and the birthday look (428 checks)`; q100 (main second) `OK (388 checks)`; q99 `OK (8650 checks)` (976 s);
  q98 in its parts `OK (253 checks)`, `OK (49)`, `OK (21)`; q97 `OK (128 checks)`; q91 `OK (324 checks)`; motion `OK ... (27 checks)`;
  budgets on the 15 `OK: fred world budgets: 15 screens ... (host reference 1.12-1.56 ms, quiet at most 1.8) ... (62 checks)`; smoke `OK
  (14 checks)`; contrast `OK: contrast AA on 15 screens, no new solid colour blocks (0 known on main) (56 checks)`; layout 320 px `OK`,
  390 px `OK`; inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q103: 1858 tests, 1811 pass, 0 fail, 47 todo.
- The whole budgets walk (the parking's let-go changed): `OK: fred world budgets: 209 screens (209 with fred world art) ... (host
  reference 1.08-1.51 ms, quiet at most 1.8) ... (62 checks)` (1536 s).
- mut103, the whole of it (the round's changes reach code many of them patch): all 88 FAIL (probe103/rv3/runs/mut103.log, also appended to
  probe103/w/mut103.log; 5921 s): cache 1, nostyle 8, reset 15, picker 3, rmstripes 4, pickworld 4, dropphoto 2, crewoff 4, nocrop 48, ashley
  25, slice 14, fans 22, fwsky 7, fwfog 7, nosky 12, skykey 5, anyday 2, oldest 3, nightday 6, nofade 1, nocache 2, noscrim 12, tightscrim 9,
  nohalo 3, small 1, nohol 8, holline 8, noprint 2, noforced 2, deskwide 14, nopark 7, noseen 2, firstrender 1, nofwm 10, syncdrop 1,
  nobackup 8, nocopy 1, titleover 3, nogrow 9, nightfar 5, newest 1, nonight 1, skymask 10, forcedscrim 4, deskseam 4, echo 1, putback 1,
  crewcheck 1, noresize 2, resizemove 1, shortmove 1, nowxloop 1, nocover 1, movefit 4, sheetnote 2, confirmtext 1, nohalloween 2, freezeaa 1,
  barstripes 2, noleftfade 2, feetlap 26, snowtop 1, precipunder 1, noband 3, holscrim 7, dawnnight 2, clock 2, skyleft 3, btnband 12,
  worldphoto 2, nightground 1, phonefade 10, backupworld 6, focusdrop 1, stripesonly 1, and the round's ghostids 8, ghostcss 4, footcap 6,
  fadetop 10, mzlit 3, dmgbackup 4, bandhidden 5, recutone 2, parkkeep 1, appopen 1, holoff 3, dayblue 1, plusblack 5.
- Contact sheet refreshed (the cut on the lap at every width): probe103/looks/make.mjs -> Dropbox 00_T/handoff/item103-world/ (index.html
  and 54 PNGs: every shot redrawn, plus first-320x568, the whole first screen at 320 x 568 / 100% text; large-320-200's caption names the
  ground on the list's top).

#### For Mark (round 3)
- The crew stands on the list's top at every width now: on phones the drawing is a little shorter than the band (195 of 200 px at 375-430,
  178 at 320), with sky above the hills under the top fade; round 2's 5 px sliver of sky under the ground is gone (first-320x568,
  first-390x844, every phone shot). The lap's rounded corners still show the sky's foot.
- A screen turned with the World showing: for one frame the old cut stands in the new band before the new one is drawn (turned on another
  view: one frame of sky only).

### Review round 4 (Dec 5: the review's 4 confirmed findings, two defects seen by two lenses each)

Each was reproduced before it was fixed, on the round 3 page (app 54d60d4, fred103 sha1 7fbe0fe2), with the reviewers' probes copied to
probe103/rv4fix (lb.mjs: a list left open across the Plan tab, then Back, the World's fit and fred's box by frame; turnback.mjs: the screen
turned while a list is open, then Back, the picture's and the home's height, band, fade and cut by frame; shots in rv4fix/shots). Both
defects are real and item 103's own; both are fixed (302ef23), each with q103 checks that pass on the new page and a mut103 mutant that puts
the old behaviour back. The decisions above stand except where this part says otherwise.

#### What changed
1. **The World put back from parking keeps its fit** (findings 1 and 3, the look and the state lens; round 3's (2) and decision 8). Round 3
   set the drawing's preserveAspectRatio after fwMount, so the drawing kept in FWM / FWP is the bundle's own string ("xMidYMid slice").
   A list left open while another tab shows: back on the Journal, fwViews(on) put that string back while the list hid the header, jwKey
   had no size (null) and jwRender returned before it set the fit. Item 90's picture of the home cloned it: at 320 x 568 the crew drawn
   about 12% larger and centred (fred 48 x 64 for 43 x 57, Ryan cut at the left edge, fred's cap at the right, the hills under the 22 px
   top fade) for the whole Back slide (27-33 frames, both engines), then one frame of the real header the same, then a snap (Reduce Motion:
   the first frame back); about 4% at 375 px, 2.5% at 390-430. Now jwRender notes the fit it sets with its drawing's key (JW.pa) and, right
   after fwViews(on), before any return, sets it again on the drawing put back with that key. --jw-dt was already kept (on #jWorld).
   The same steps now: the picture and every frame back "xMidYMax meet", fred 43 x 57 at 320 px (Chromium, WebKit, Reduce Motion).
2. **Back measures a band the screen changed since** (findings 2 and 4; round 3's (5)). jwBand does nothing while a list hides the header
   (round 3), so a screen turned (or a text size changed) while a list is open left the header's --jw-band and .jw-lf as they were, and
   with motion jhPull's picture (jlGhost) cloned them before jlHome measured: 390 x 844 turned to 844 x 390, the picture 280 px (band 200,
   no fade, a hard edge through the corn stalk) for the whole slide, the home landing at 200 px (WebKit 210): a 70-80 px jump; the
   reverse turn the same the other way. Reduce Motion was right already (jlHome measures first). Now jwBand notes the screen and text size
   it measured on (jwBz: innerWidth, the page's clientHeight, the root font size) and jhPull, on the motion path, calls jwPre: the World on,
   the header hidden and that changed: the header shown for that task only, jwBand, hidden again (nothing paints it; its ResizeObserver
   sees no change). The same screen: nothing, so an ordinary Back lays out the long list no more than before. The picture now has the
   height, band and fade it lands on (Chromium 200 / 120 / fade, WebKit 210 / 130 / fade; reversed 280 / 200). The old cut stands in the
   new band for the slide and is drawn again a frame after it lands (the new cut is not built in the tap: 35-44 ms at 6x on the 50 ms
   rule; decision 6's frame, here the slide's 0.45 s).

#### The checks (q103 242 checks, was 234; mut103 90 mutants, was 88)
- ghost: a list left open across the Plan tab, then Back, at 320 x 568 (Chromium with motion and Reduce Motion, WebKit with motion) and
  375 x 667 (Chromium): the World parked on Plan, and the picture Back slides in (or the first frame back) the home's height, band, fade,
  fit (meet) and fred's box; landed the same. The screen turned while a list is open (390 x 844 to 844 x 390 and back, Chromium; the
  first, WebKit; Reduce Motion): the band changed, and the picture (or the first frame back) has the height, band and fade it lands on.
- mut103: parfit (no fit put back), turnband (no jwPre in jhPull). Both run the ghost section. The Reduce Motion read was first taken a
  task after the frame (jwSoon had set the fit by then: parfit FAIL 3, that case passing); it is now read in the frame after the tap
  (kit 9618c8b): parfit FAIL 4.

#### Runs (Dec 5, one at a time; probe103/rv4/runs.sh, logs and summary.txt in probe103/rv4/runs/)
- Commits: app 302ef23 (q103-world); kit ebc21c7 (q103, mut103), 9618c8b (the Reduce Motion read), and this part with HANDOFF's row.
- The page: app 302ef23, fred103/null.html sha1 35dbf574; main's page fred/null.html (b55b7a5) second where the step takes it.
- q103 `OK: item 103: Journal header, the World (242 checks)` (670 s); after the Reduce Motion read was tightened, the ghost section again:
  `OK: item 103: Journal header, the World (26 checks)` (q103-ghost2.log).
- q102 (Q102_HEAD=b55b7a5, as round 3) `OK: item 102: KOM Kitty season (347 checks)`; q101 `OK: item 101: Holidays and the birthday look
  (428 checks)`; q100 `OK: item 100: Front page, the sky card and the crew (388 checks)`; q99 `OK: item 99: Your rider, and the rider on
  the Closet card (8650 checks)` (979 s); q98 in its parts `OK (253 checks)`, `OK (49 checks)`, `OK (21 checks)`; q97 `OK: item 97: fred
  world, the bundle, motion plumbing and switch (128 checks)`; q91 `OK: q91 Journal: your own header photo (324 checks)`; motion `OK:
  motion audit: Reduce Motion still on 15 screens ... (27 checks)`; smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`;
  contrast `OK: contrast AA on 15 screens, no new solid colour blocks (0 known on main) (56 checks)`; layout 320 px `OK: layout audit, 320
  px x 100%/150%/200% text, 1.2 min (1 checks)`, 390 px `OK: ... (1 checks)`; inventory `OK: inventory nothing removed (7 checks)`; npm
  test in wt-q103: 1858 tests, 1811 pass, 0 fail, 47 todo.
- budgets (the 15) `FAIL 18` twice, alone the second time (781 s each): every failure a host busy line, none other (frame not judged; the
  self-tests that need a quiet host). The host reference at the start 2.06, 2.1, 2.18 and 2.1, 2.19, 2.15 ms a frame at 6x (quiet at most
  1.8), next to each screen 2.0-2.58; load 3.8-5.5, a Spotify renderer at 100-118% CPU the whole time (the owner's app, up 10 days), Time
  Machine and suggestd for a while. What was judged held: 754 FW nodes, 27 running, 0 hidden; the World's insert at 6x 38.7-46.9 ms; q103's
  own budgets section (its own gate) passed: the screen turned at 6x, each re-cut's insert 38.3, 35.5, 36.3, 32.5 ms. The host never went
  quiet: the frame budgets want the kit step on a quiet Mac.
- The whole budgets walk (jwRender's put-back after the parking): `FAIL 101` (1986 s), every one a host busy line (the reference at the
  start 2.16, 2.3, 2.12 ms), none other.
- mut103, the round's two and those whose code the fixes touch or sit beside (nopark, firstrender, putback, bandhidden, recutone): all FAIL
  (probe103/rv4/runs/mut103.log, appended to probe103/w/mut103.log): nopark 7, firstrender 1, putback 1, bandhidden 7, recutone 2, parfit 3
  then (the read tightened) 4, turnband 3. The whole mut103 was not rerun: the fixes add two lines and change no text any other mutant
  patches (all 90 build: DRY=1).
- Contact sheet not rebuilt: the header at rest is unchanged (only the picture of the home during Back and its first frame changed).

#### For Mark (round 4)
- The screen turned while a Journal list is open, then Back with motion: the picture of the home slides in at the height it lands on,
  showing the old cut in the new band (the portrait cut in the landscape band, or the reverse) for the slide (about 0.45 s), and the new
  cut is drawn a frame after it lands, a small shift of the crew (rv4fix/shots/shot-chromium-*-m1-1mid.png against -2landed.png). Building
  the new cut in the tap would break the 50 ms insert rule.

### Review round 5 (Dec 5: the review's 3 confirmed findings, one app problem and two test gaps)

Each was reproduced before it was fixed, on the round 4 page (app 302ef23, fred103 sha1 35dbf574), with the reviewers' probes copied to
probe103/rv5fix (push.mjs: jhPush's task at 6x, 390 x 844, motion on; look.mjs: the slide frame by frame) and their mutant pages
(probe103/rv-mut-rununpark, rv-mut-parkseen: q103 passed on both, 242 checks). The decisions above stand except where this part says
otherwise.

#### What changed
1. **A list opened from the Journal home styles and lays out the picture of the home once** (finding 1, the perf lens; item 90's
   jhPush, which item 103's round 3 made a full copy of the World, about 790 nodes). jhPush put the picture in first, then read the list
   (jlBh, the rows' boxes: a layout with the copy in it), then added the slide's start classes (html.jl-clip changes the root's
   overflow) and flushed: the copy styled and laid out again. Reproduced at 6x: the tap 82-90 ms with the World [Merge: not settled:
   bd2c88f's message and HANDOFF say 85-96, this note and QUEUE_LOG 82-90; the builder's raw output was not saved], 17-24 with Stripes.
   Now the list is read and every start class is on before the picture goes in, then one flush (the order jhPull already used) and
   jl-go: 52-60 ms (Stripes 16-20). The slide is frame for frame the same (picture x 0 to -91.1, list 390 to 64.5, both pages). The
   skeptics split on whether the 50 ms insert rule covers a tap's task; the reorder costs nothing either way, so it is taken. What is
   left of the World's share (the clone with its ids renamed, one style and layout of the copy) is 31-47 ms at 6x on this host.
2. **Decision 8 on the run's side and the weather boxes** (finding 2, a test gap; the app was right). q103's park walk had no forecast
   (openW's route answers nothing), so no weather box drew fred, and it never crunched a run: a fwUnpark that skipped #runWx (or
   #rWeather) passed all of q103.
3. **Decision 8's "else moving when first seen"** (finding 3, a test gap; the app was right). 'back on Plan' read the crew 800 ms after
   the tap, still below the fold, and the only later check that wanted them moving went through an app open, which resets every parked
   record's seen: fwPark noting seen:true for all passed all of q103.

#### The checks (q103 248 checks, was 242; mut103 94 mutants, was 90)
- park: after the Crunch the crew are 'due' (never seen), parked with seen false; back on Plan, scrolled to, they move within 2.5 s
  (before any app open), then settle. With the kit's weatherRoute (07:00, ?sky=sun), a ride and a run: Crunch, the Journal, Plan:
  every Plan drawing back (rwx-fred@planSky, rwx-fred@rWeather or @runWx, rRider, the crew), each as it was (seen: seen and still;
  due: not seen yet), only the World parked; a run's Crunch tapped and the Journal 60 ms later: #runWx built anew while Plan is parked,
  its fred parked with no drawing on the Journal, drawn back on Plan with every Plan drawing.
- budgets: a list opened from the Journal home and Back with the World (motion, a phone): the picture goes in with the list read and
  the start classes on, then exactly one forced layout and jl-go (DOMTokenList.add, append, getBoundingClientRect and offsetWidth
  noted during the tap); at 6x the tap's cost over Stripes' (the medians of five) at most 50 ms, read once more when a slow window
  puts it over (kit 6b9ad1a; the full run read 46.9 on a busy host, the section alone 30.8).
- mut103: ghostorder (the picture in before the read and classes: FAIL 2, the order and 69.5 ms), rununpark (fwUnpark skips #runWx:
  FAIL 2), rwxunpark (skips #rWeather: FAIL 1), parkseen (fwPark notes seen:true: FAIL 3).

#### Runs (Dec 5, one at a time; probe103/rv5/runs.sh, logs and summary.txt in probe103/rv5/runs/)
- Commits: app bd2c88f (q103-world); kit fcdfee7 (q103, mut103), 6b9ad1a (the tap's timing read once more), and this part with
  HANDOFF's row.
- The page: app bd2c88f, fred103/null.html sha1 d767e462; main's page fred/null.html (b55b7a5) second where the step takes it. Syntax:
  every inline script of index.html parses (rv5fix/syn.mjs), sw.js, q103.test.mjs and mut103.mjs node --check; cache v127 kept.
- q103 `OK: item 103: Journal header, the World (248 checks)` (778 s); after the timing re-read, its budgets section alone `OK: item
  103: Journal header, the World (10 checks)` (q103-budgets.log).
- q102 (Q102_HEAD=b55b7a5) `OK: item 102: KOM Kitty season (347 checks)`; q101 `OK: item 101: Holidays and the birthday look (428
  checks)`; q100 `OK: item 100: Front page, the sky card and the crew (388 checks)`; q99 `OK: item 99: Your rider, and the rider on the
  Closet card (8650 checks)` (967 s); q98 in its parts `OK (253 checks)`, `OK (49 checks)`, `OK (21 checks)`; q97 `OK: item 97: fred
  world, the bundle, motion plumbing and switch (128 checks)`; q91 `OK: q91 Journal: your own header photo (324 checks)`; motion `OK:
  motion audit: Reduce Motion still on 15 screens ... (27 checks)`; budgets (the 15) `OK: fred world budgets: 15 screens ... 4 ms a
  frame (host reference 1.11-1.52 ms, quiet at most 1.8) and 50 ms an insert at 6x; self-tests on plan-before (62 checks)` (the host
  quiet this time); smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`; contrast `OK: contrast AA on 15 screens, no new
  solid colour blocks (0 known on main) (56 checks)`; layout 320 px `OK: layout audit, 320 px x 100%/150%/200% text, 1.2 min (1
  checks)`, 390 px `OK: ... (1 checks)`; inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q103: 1858 tests, 1811
  pass, 0 fail, 47 todo.
- The whole budgets walk not run: the fix is jhPush's order (the Journal's list slide), not fwMount, the parking or anything shown
  outside the Journal.
- mut103, the round's four (probe103/rv5/runs/mut103.log, appended to probe103/w/mut103.log): ghostorder FAIL 2 (again FAIL 2 after the
  timing re-read), rununpark FAIL 2, rwxunpark FAIL 1, parkseen FAIL 3. No other mutant patches the lines the fix changed (all 94
  build); the whole mut103 was not rerun.
- Contact sheet not rebuilt: the header at rest is unchanged.

#### For Mark (round 5)
- Opening a Journal list from the home with the World still costs more than with Stripes: at 6x about 45-65 ms against 15-19 (the
  picture of the home is a copy of the World). The share over Stripes reads 31-47 ms, under the 50 ms rule but not by much on a busy
  Mac; the next cut, if wanted, is the copy itself (reusing the hidden header's drawing for the picture instead of cloning it).

### Review round 6 (Dec 5: the review's 3 confirmed findings, two app problems and one test gap)

Each was reproduced before it was fixed, on the round 5 page (app bd2c88f, fred103 sha1 d767e462): the fold with the reviewers' probe
copied to probe103/rv6fix (fold.mjs, WebKit: 414 x 896 / 28 px the list's top at 146 against the bar's foot at 117, 29 px of the crew's
shoes, .jw-cov off; 430 x 932 / 32 px 38 px; Stripes -11), and q103's new fold check FAIL on that page in both engines; the tick by the
new styles check (FAIL on tickpos, the old rule); the test gap with the reviewer's mutant page (q103's desk passed on it; mut103 maskadd
is byte for byte its rule). The decisions above stand except where this part says otherwise.

#### What changed
1. **The World's header folds whole under the compact bar at the end of the scroll** (finding 1). Item 90's scroll room
   (`#view-journal.active.jh-on{min-height:calc(100vh + 85px)}`, 195 px on the computer layout) folds a header up to about 304 px; the
   World grows past that with large text and the day's line (357-369 px at 175-206% text, 339 on Dec 24 at 144%). jwBand now sets
   `--jw-x` on #view-journal, the header's height with the band it sets over the stripes' 200 px (rows + band + the lap - 200; set on
   every run, so again on the header's every resize: the text size, the day's line, the screen), and the CSS block "q103" (screen and
   forced-colors:none only; print keeps item 90's min-height:0) adds it to both rules for `.jh-world`. The World ends as Stripes does:
   the list's top at -11, the header's foot at 13 (WebKit), .jw-cov on. Leaving the World clears the variable. The first screen and
   jwBand's 64 px rule do not change (the room is empty page under the foot).
2. **The sheet's check on the World centred in its circle** (finding 2). `#jHdr .jhp-tw svg{position:absolute;inset:0;...}` (the World's
   little picture) matched the check's svg too; the later `.jhp-ck svg` rule set its size, not its place, so it sat at the circle's
   top-left (4 px up and left). The rule is now `#jHdr .jhp-tw>svg` (the picture's own svg; the check's is a grandchild).
3. **The fades read in pixels** (finding 3, a test gap; the app was right). q103 read only the declared mask-image; a page whose two
   masks were added, not intersected (both composite declarations dropped), declared the same images and passed, the band a hard-edged
   box on the sky wherever .jw-lf is on.
4. **Kit: the journal-world-compact-bar screen scrolls to 250** (lib/screens.mjs; jCompact takes the scroll). Its 320 was clamped to
   item 90's 250 until now; with the World's own room it now folds the header wholly above the bar, where fwMount's gate and .jw-cov
   rightly run nothing, and budgets' frame rule read "not measured with the screen's motion running" (FAIL 1, 0.04 ms, 0 moving). 250
   is the pose rounds 1-5 measured (the bar whole, the World's foot under it, 27 moving: 1.77 ms); the end of the scroll is q103's.

#### The checks (q103 255 checks, was 248; mut103 98 mutants, was 94)
- fold (new): scrolled to the end, the list's top at or above the compact bar's foot, the header's foot too, .jw-cov on and the header
  over 280 px: 414 x 896 / 175%, 430 x 932 / 200%, 440 x 956 / 206%, Dec 24 at 390 x 844 / 100% and 144%, 414 x 896 / 175%, 1280 x 800;
  Chromium and WebKit; Stripes the control (414 x 896 / 175%).
- styles: the sheet's check within 0.5 px of its circle's middle, 14 px, on each of the four looks (each radio checked in turn in the
  DOM, then the World again), the World chosen: 390 px and 320 px / 200%, Chromium and WebKit.
- desk: the art's fades read in pixels (fadeFx: #jHero shot with the art shown and hidden, every loop paused; the art's share in its
  first 2 columns under the top fade against 70 px in, and in the drawing's first 2 rows from --jw-dt against 30 px down, each at most
  15%; the page reads 2-3% at the left edge and 4-6% at the top, the mutant 125-160% and 80-100%), and maskComposite intersect or source-in, never add: 1280 and 1440 (Chromium), and
  where .jw-lf is on: 844 x 390 and 1280 x 800 (WebKit), 320 x 568 / 200% (Chromium).
- mut103: foldroom (the room's rule out: FAIL 1), foldvar (the rule kept, --jw-x never set: FAIL 1), tickpos (the descendant rule back:
  FAIL 1), maskadd (the reviewer's rv-mut-maskadd: FAIL 5).

#### Runs (Dec 5, one at a time; probe103/rv6/runs.sh, logs and summary.txt in probe103/rv6/runs/)
- Commits: app c2ad8c1 (q103-world); kit 5496b74 (q103, mut103), ed54b23 (the compact-bar screen), and this part with HANDOFF's row.
- The page: app c2ad8c1, fred103/null.html sha1 693487e7; main's page fred/null.html (b55b7a5) second where the step takes it. Syntax:
  every inline script of index.html parses (rv6fix/syn.mjs: OK 5 scripts), sw.js, q103.test.mjs, mut103.mjs and lib/screens.mjs node
  --check; cache v127 kept (sw.js CACHE and APP_BUILD).
- q103 `OK: item 103: Journal header, the World (255 checks)` (817 s).
- q102 first `FAIL 1` (its date decision read item 103's own setTimeouts as item 102's lines: run without Q102_HEAD, as round 5 notes);
  with Q102_HEAD=b55b7a5 `OK: item 102: KOM Kitty season (347 checks)`.
- q101 `OK: item 101: Holidays and the birthday look (428 checks)`; q100 `OK: item 100: Front page, the sky card and the crew (388
  checks)`; q99 `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)` (982 s); q98 in its parts `OK (253 checks)`,
  `OK (49 checks)`, `OK (21 checks)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`; q91 `OK: q91
  Journal: your own header photo (324 checks)`; smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`; inventory `OK:
  inventory nothing removed (7 checks)`; npm test in wt-q103: 1858 tests, 1811 pass, 0 fail, 47 todo.
- budgets: first `FAIL 1` (the compact-bar screen, change 4); after it, `FAIL 2` with the host loaded (load average 3.1-3.5; two
  self-tests: the reference read 1.61-2.09 ms beside a moving screen, "the host busy: the screen pushed the reference up"; the
  compact-bar screen measured, 1.77 ms); repeated alone: `OK: fred world budgets: 15 screens (15 with fred world art), at most 1,200
  FW nodes and 30 running FW animations, nothing running off screen or hidden, 4 ms a frame (host reference 1.1-1.62 ms, quiet at most
  1.8) and 50 ms an insert at 6x; self-tests on plan-before (62 checks)`.
- Rerun after change 4 (the screen): motion `OK: motion audit: Reduce Motion still on 15 screens ... (27 checks)`; contrast `OK:
  contrast AA on 15 screens, no new solid colour blocks (0 known on main) (56 checks)`; layout 320 px `OK: layout audit, 320 px x
  100%/150%/200% text, 1.2 min (1 checks)`, 390 px `OK: ... (1 checks)` (each also OK before the change).
- The whole budgets walk not run: the fix is the Journal home's scroll room and the sheet's check, not fwMount, the parking or anything
  shown outside the Journal.
- mut103, the round's four and the four whose lines the fix touched or whose sections changed (probe103/rv6/runs/mut103.log, appended
  to probe103/w/mut103.log): foldroom FAIL 1, foldvar FAIL 1, tickpos FAIL 1, maskadd FAIL 5, skyleft FAIL 3, bandhidden FAIL 7,
  titleover FAIL 3, noleftfade FAIL 7 (now also its pixels). All 98 build; the whole mut103 was not rerun.
- Contact sheet rebuilt (54 PNGs, Dropbox 00_T/handoff/item103-world/): sheet-375.png shows the check centred; the header at rest is
  unchanged.

#### For Mark (round 6)
- The World's home now scrolls further than the Stripes home by what the World's header is over 200 px (80 px at 100% text, up to about
  170 at 200%), so it ends folded under the compact bar as Stripes does.

### Review round 7 (Dec 5: the review's 1 confirmed finding, a look problem)

Reproduced before it was fixed, on the round 6 page (app c2ad8c1, fred103 sha1 693487e7) with the reviewers' probe copied to probe103/rv7fix
(scrimbtn.mjs, WebKit; Chromium agrees to 0.2 px): the title's scrim beside the buttons 0.6 px from the camera's circle at 375 x 667 / 23 px
(4.4 px into its halo), 1.5 and 3.5 px at 428 and 430 / 28, 1.8 px under the circle at 320 / 18; a title dropped under them from 50 px, 4 px
under the camera's circle (circles end at 54, halos at 59) at 320 / 19 and 21, and 3 px into the halos at 390 / 28. The decisions above stand
except where this part says otherwise.

#### What changed
1. **The title's panel clear of the camera and the +** (finding 1, look). The title's scrim reaches 10 px right of and 6 px above its flex box
   (margin -10, padding 10; margin-top -6), the buttons' halos 5 px past their circles; build check round 1's 92 px room and round 2's
   clamp(50px, 1.1em, 56px) row counted neither. Now (CSS block "q103", screen and forced-colors:none): the header's flex gap 6px 12px (the
   column gap counts when the row wraps, so a title beside the buttons ends its scrim by W-110, 3 px clear of the camera's halo at W-107);
   the title's top margin 0 (6 px of sky over it beside the buttons: it sat flush with the header's top at large text); the buttons' row a
   plain 50 px (no clamp); the day's line's top margin 0 (the row gap is its 6 px). A title under the buttons starts at 6 + 50 + 6 = 62 px, 3
   px below both halos' foot. The 92 px room, the element ids and every saved shape are unchanged.
   - 100% text: the header 280 px as before (the title row 50 px; the scrim 6.3 px from the top, was 3.3; its foot 0.3 px over the band, in
     its own row). Chromium at 17 px: 282 (was 280: the title's 51.7 px row).
   - Titles that only just fitted now drop under the buttons: 375 x 667 / 23 px 351 px (was 289), 428-430 / 28 363 (was 301), 390 / 24 354
     (was 292); dropped titles sit 6 px lower than round 2's at 200% (56 px row with the 6 px reach: 50) and 12 px lower at 18-21 px (320 /
     19: 342, was 330; 320 / 21: 347, was 335). 320 x 568 / 200% on Dec 24 and Oct 31: the band 100 px (the floor), 40 px of the first
     journal row shown (was 46; q103's rule is 40 or more). The scroll room (--jw-x) and jwBand follow the laid-out rows.

#### The checks (q103 256 checks, was 255; mut103 101 mutants, was 98)
- aa, every place case (placeOK): the title's scrim (and the day's line's span) 2.5 px or more clear of both circles grown by their 5 px
  halos (the boxes' separation); the aa matrix, the computer layout, the run's side and the day's line cases all carry it.
- aa (new): iOS's Dynamic Type body sizes 17, 19, 21, 23, 28 (AX1) and 33 px (AX2) on 320, 375, 390, 428 and 430 px, Chromium and WebKit
  (60 cases: the page opened once a size, the screen resized, jwBand measuring again), every place rule and 40 px of the first row.
  The page reads 3 px of clearance under the buttons (every dropped title: 62 against 59) and 3.7-114 px beside them (the least at 320 /
  17 px, rv7fix/scrimbtn.mjs: 8.7-8.8 px from the camera's circle).
- placeOK's shorter band: narrower than the header with its left fade, or the header's whole width where 2.2 times its height spans it
  (WebKit 320 x 568 / 28 px: the band 150, the art 320 wide, no fade, as jwRender sizes it; the rule had only met bands under 146 at 320).
- mut103: scrimside (no column gap: FAIL 2), scrimdrop (no row gap, the title's -6 px top margin back: FAIL 7), scrimold (the round 6
  page's three rules: FAIL 7); FCB (the header's rule, titleover's target) carries the new gap.

#### Runs (Dec 5, one at a time; probe103/rv7/runs.sh, logs and summary.txt in probe103/rv7/runs/)
- Commits: app 83185d7 (q103-world); kit fdbbb8c (q103, mut103), and this part with HANDOFF's row.
- The page: app 83185d7, fred103/null.html sha1 2ce44d48; main's page fred/null.html (b55b7a5) second where the step takes it. Syntax: every
  inline script of index.html parses (rv6fix/syn.mjs: OK 5 scripts), sw.js, q103.test.mjs and mut103.mjs node --check; cache v127 kept
  (sw.js CACHE and APP_BUILD).
- q103 `OK: item 103: Journal header, the World (256 checks)` (862 s); q102 (Q102_HEAD=b55b7a5) `OK: item 102: KOM Kitty season (347
  checks)`; q101 `OK: item 101: Holidays and the birthday look (428 checks)`; q100 `OK: item 100: Front page, the sky card and the crew (388
  checks)`; q99 `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)`; q98 in its parts `OK (253 checks)`, `OK (49
  checks)`, `OK (21 checks)`; q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`; q91 `OK: q91 Journal: your
  own header photo (324 checks)`; motion `OK: motion audit: Reduce Motion still on 15 screens, nothing moves before a tap (0 first loads +
  every screen), only transform / opacity / bar widths animate (27 checks)`; budgets `OK: fred world budgets: 15 screens (15 with fred world
  art), at most 1,200 FW nodes and 30 running FW animations, nothing running off screen or hidden, 4 ms a frame (host reference 1.13-1.41 ms,
  quiet at most 1.8) and 50 ms an insert at 6x; self-tests on plan-before (62 checks)` (first time); smoke `OK: kit2 smoke: every tab opens,
  no errors (14 checks)`; contrast `OK: contrast AA on 15 screens, no new solid colour blocks (0 known on main) (56 checks)`; layout 320 px
  `OK: layout audit, 320 px x 100%/150%/200% text, 1.2 min (1 checks)`, 390 px `OK: layout audit, 390 px x 100%/150%/200% text, 1.3 min (1
  checks)`; inventory `OK: inventory nothing removed (7 checks)`; npm test in wt-q103: 1858 tests, 1811 pass, 0 fail, 47 todo.
- The whole budgets walk not run: the fix is the World header's CSS, not fwMount, the parking or anything shown outside the Journal.
- mut103, the round's three and titleover (its source text, FCB, changed): scrimside FAIL 2, scrimdrop FAIL 7, scrimold FAIL 7, titleover
  FAIL 4 (probe103/rv7/runs/mut103.log, appended to probe103/w/mut103.log). All 101 build (DRY); the whole mut103 was not rerun (the fix
  touches the four rules only those mutants patch).
- Contact sheet rebuilt (54 PNGs, Dropbox 00_T/handoff/item103-world/): the title 3 px lower at 100% text; large-320-200 the title's panel
  under the buttons with sky between.

#### For Mark (round 7)
- The header heights at large text (the waiting list's): titles that only just fitted beside the camera and + now drop under them (375 px
  at iOS's largest standard size, 23 px: 351 px, was 289; Plus and Pro Max at AX1: 363, was 301), and every dropped title sits 6-12 px
  lower, its panel 3 px below the buttons' halos. 320 x 568 / 200% on Dec 24: the band 100 px and 40 px of the first row shown (was 46).

### Kit step

- Kit step (Mac Studio, Dec 5; app 83185d7 unchanged, cache v127, bundle v9; fred103/null.html rebuilt with mknull.sh, sha1 2ce44d48,
  round 7's page byte for byte; main's page fred/null.html b55b7a5, sha1 1f7e5aa7; kit 7d08cd0; probes and logs in kit103/: shoot.mjs
  (opens each item 103 screen, shoots it and reads its header, band, cut, day's line and sheet), montage.mjs, shots/, budgets-winter.log,
  runkit-1.txt, wait.sh). The kit and the worktree were clean when the step began (no earlier attempt to build on). No app change, no
  exemption.
  - Screens: the 15 shot again on the final page (kit103/shots/), each shows what its name says: the eight skies at 390 x 844 (sun, the
    heat's red-rimmed sun, low clouds, fog over the art, rain and snow over the crew, the night blue with the night ground, the day blue
    with no forecast saved), each 280 px with the band 200 px on the list's lap ([140,510,780,390], 754 nodes); the run's side (the rain,
    as on the ride: the Journal has no graphite); 320 x 568 / 200% (the title dropped under the camera and +, the band shortened to 130
    px at the right end with its left fade, [70,510,850,381]: round 7's lower title took it from round 2's 140); winter (Dec 24: the
    scene's holiday dress, "Happy holidays" on its own scrim under the title, 321 px, 797 nodes); Animate the world off (the still pose,
    0 moving); the Header sheet with the World chosen (four looks, the World checked with its check centred, Photo and Photo + stripes off
    with no photo); the compact bar at 250 (item 90's stripes bar whole, .jw-cov on, the World's foot under it); the computer layout (the
    sky across the 760 px column, the crew in 440 px at its right end, both fades). Every one needs '#jWorld' (run() skips by needs since
    item 91); on main's page all 16 print `skipped (needs #jWorld)` (contrast on main's page, the World screens only).
  - The rounds' states and the screens that walk them: the list's lap (round 2) on every World screen at rest; the title dropped under
    the buttons (rounds 1 and 7) and the band shortened at large text on a short screen (round 2) on journal-world-320-200; the fold
    under the compact bar on journal-world-compact-bar at 250 (round 6's (4)); the end of the scroll, the header folded wholly above the
    bar, gets no screen: nothing of the World runs there, so budgets' frame rule has no motion to measure (FAIL "not measured with the
    screen's motion running", round 6), and q103 fold checks that pose; the Header sheet with the World chosen on journal-world-sheet.
  - One screen added, journal-world-winter-320-200 (Dec 24, 320 x 568, 200% text): the band at its 100 px floor (220 x 124 at the right
    end, the left fade on), the title and "Happy holidays" under the buttons, the list's top at 447 of 568: build check round 2's (3) and
    round 7's limit (40 px of the first row). No audit walked it: journal-world-winter is 390 x 844 (contrast, motion and budgets see it
    only there; layout gives it each width but keeps 844 tall, where the band stays 200) and journal-world-320-200 is a plain day (no
    day's line, the band 130). Alone first on the final page: contrast `OK ... (30 checks)` (both winter screens), motion `OK ... (27
    checks)`, layout 320 and 430 px `OK` (100/150/200% text each: the screen at its own 200% only), budgets `OK ... (62 checks)` (797
    nodes, 30 running, 1.92 ms a frame at 6x, the slowest insert 40.2 ms at 6x; host reference 1.19-1.35). world103 now takes the day's
    line to wait for (both winter screens wait for "Happy holidays", as journal-world-winter's own go() did).
  - q102's diffs (the known kit issue, an audit fix): its timer and wording checks diff index.html from Q102_BASE (cbdae43) to Q102_HEAD,
    which defaulted to HEAD; on q103-world HEAD holds item 103's own timers (jwFirst, jwSoon), so under runkit, which passes no Q102_HEAD,
    the timer check failed 1 (rounds 3-7 passed Q102_HEAD=b55b7a5 by hand). Now Q102_HEAD defaults to b55b7a5 (main with item 102
    merged) whenever that commit is an ancestor of the checkout's HEAD (git merge-base --is-ancestor), else HEAD: wt-q103 (83185d7),
    main (b55b7a5) and origin/main (0070c03) read cbdae43..b55b7a5, exactly item 102's lines and never fewer; item 102's own branch
    (wt-q102, 1ae41b1, which the merge is not an ancestor of) reads to HEAD as before. Both checks' labels name the range. Nothing
    loosened: the same diffs, the same rules. q97-q101 have no diff to HEAD (no git call at all; q96 reads a fixed commit, 7016e8a,
    and q97-q99's main checks read main's page file): nothing to change there.
  - Run 1 (kit 7d08cd0, KIT_ITEMS unset, KIT_MAIN default; runkit-1.txt, logs kit2/logs/runkit-20261205-163959-83840): `kit: OK: 22
    steps passed, 0 item tests skipped (13970 s)`: answer 1811 pass, 0 fail; smoke 14 checks; contrast 210 screens (446 checks, 4 known
    on main); layout 194 screens (556 opened) at 320/375/430 and 210 (604) at 390, no new failures; inventory nothing removed (7 checks);
    motion 218 screens (56 checks); budgets OK on the first run, the Mac quiet (210 screens, all with fred world art, host reference
    1.09-1.59 ms, 797 FW nodes and 30 running at most (journal-world-winter), the costliest frame 2.96 ms at 6x (journal-world-rain: its
    drops over the crew), the slowest fwMount insert 41.1 ms at 6x of 3803 calls (journal-world-clouds; the World screens 37.1-41.1, the
    new one 40.6), 1551 s); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321 (856 s whole), q99 8650, q100 388, q101 428,
    q102 347 (no Q102_HEAD: "(cbdae43..b55b7a5) set no timer of their own", "85 lines added in cbdae43..b55b7a5"; one kpaint note line,
    2 of 74 takeover cases read 3 times), q103 256 (874 s). No net note in any log. Run 1 is after the last change (kit 7d08cd0; the app
    unchanged), so it is the step's final run; this part and the HANDOFF and RESUME notes change no test.
  - mut103 whole (Dec 5, after run 1; the first whole run since review round 3's 88): all 101 mutants once on the final page (83185d7,
    sha1 2ce44d48), as rv7/runs.sh's mut103 step (kit103/mut/runmut.sh, MUTS unset): every patch applied (DRY=1), all 101 FAIL, none
    on a timeout or crash, 8358 s; no mutant or check changed. Log kit103/mut/mut103.log, each mutant's q103 log in kit103/mut/results/.
  - Step times against KIT_TIMEOUT's 1500 s: motion 1180 s and layout-390 1013 s (layout 943-945 s at the other widths): each later
    item's screens add to them; the next item past about 1400 s wants its own limit (as budgets got in item 102's kit step) or the step
    split.
  - Waiting on Mark, unchanged (none an exemption): the header heights (280 px at 100% text, taller with larger text, the title under the
    camera and + where it does not fit 3 px clear of their halos), the lap's corners showing the sky's foot, the snow, rain and wind over
    the crew, the small band at large text on short phones (journal-world-winter-320-200 shows its floor), the sky rule (dawn / evening,
    no sunset), an older device restoring a World backup (the stripes everywhere, logged), the World's home scrolling further than
    Stripes', the picture of the home holding a second copy of the World during a list slide (per screen at rest: refuted as a breach in
    round 7), a list's open costing 31-47 ms more than Stripes' at 6x, Back's picture after a turn showing the old cut for the slide, and
    the contact sheet. For the design chat later: the fixed six crew, Coach Ashley cut at 920 with fred's wing tip at the edge, fred's
    champagne every day, opt.sky, inC by rough boxes.

### Kit step: clean run

- No new run (Dec 5, after mut103 whole): the kit step's run 1 is already the clean end-to-end run on the final page and the final kit.
  Compared against now: the app head 83185d7 then and now (origin/q103-world 83185d7, main b55b7a5 still its ancestor, so q102 reads
  cbdae43..b55b7a5 as in run 1); fred103/null.html rebuilt with mknull.sh, sha1 2ce44d48 as run 1's page (sw.js 4a291c56); main's page
  fred/null.html sha1 1f7e5aa7 unchanged (Dec 4); run 1 ran with kit 7d08cd0 (committed 16:39:56, the run began 16:39:59, the tree
  clean), and 7d08cd0..HEAD (14e35f5, 3b72707) changes only DECISIONS.md, HANDOFF.md and RESUME.md. No other kit file changed since
  the run began but q91's own scratch backups (q91/photos/q91-backup*.json, ignored, rewritten by q91 during run 1). Nothing any step
  reads changed, so run 1 stands: logs kit2/logs/runkit-20261205-163959-83840, output kit103/runkit-1.txt, final line `kit: OK: 22
  steps passed, 0 item tests skipped (13970 s)`, every line OK (answer 1811 pass, 0 fail; budgets OK on the first run, host reference
  1.09-1.59 ms; q103 256 checks). Open: Mark's look and the merge (the list in Kit step), and the step times against KIT_TIMEOUT.
- Merge (Dec 5): Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the World's look as the contact sheet
  shows it and every choice logged for him (the 18 under "Choices for Mark"), all in QUEUE_LOG; no one else's sign-off was asked for
  item 103. The log written on q103-world (5e594bc: QUEUE.md and QUEUE_LOG.md only), then merged (main 2fb6e2e, v127, onto main
  35c2b13: b55b7a5 and the daily news commits, data/ only): the merge differs from 5e594bc only by main's data/ (news and ironman), and
  index.html, sw.js and tests/ are 83185d7's (the kit step's page: `git diff --stat 83185d7 2fb6e2e -- index.html sw.js` is empty);
  npm test 1811 pass, 0 fail on main. The live sw.js read v126 right after the push; read once more with a cache-busting query at 23:57
  EST (04:57Z Dec 6) it read `const CACHE = 'fred-shell-v127'`, so the deploy was out by then (the answer-sheet.yml run itself not
  read here: no gh on the Mac).
  - fred/null.html is now main with item 103 (2fb6e2e, v127, sha1 2ce44d48, sw.js 4a291c56: fred103/null.html byte for byte, the kit
    step's page; the pages before it kept as fred/null-b55b7a5-v126.html (sha1 1f7e5aa7), fred/null-f3d8c1e-v125.html and
    fred/null-a2d78ab-v124.html), so item 103's 16 screens run on main from here on. Smoke and the 16 screens' audits not run again:
    the same index.html as the page the kit step ran them on.
  - q103's main section taught: main before item 103 and the page before the merge (Q103_PREV, default fred/null-b55b7a5-v126.html)
    have none of it (three looks, no World); main with any one part of item 103 (#jWorld, 'world' in JHP_STYLES, jwRender, the sheet's
    World) has all of it, not a part: the build v127 or later (sw.js CACHE = APP_BUILD); with a saved World and a morning sun saved, at
    390 x 844, view-journal.jh-world and #jWorld holding the scene (six heads, fred once) placed by the aa section's rules (the band
    200 px over the lap, 280 px); data-jw-sky sun and item 87's sun layer in #jHero; the title on its black 58% panel, 4.5:1 or more
    measured (5.97 on main), the buttons' fills, glyphs and edges; the sheet's four looks in order, the World chosen [added, a skeptic:
    each button's white edge in its dark halo, and the buttons' edges measured on the night sky too: Fix (a skeptic) below]. A kit
    fix with it: q103's sync took MAIN as its older build, so with main now item 103 it would test item 103 against itself (the old section on
    the new main `FAIL 2`: the older build receiving the World, and its restore); its older build is now Q103_PREV once main has item
    103 (a missing Q103_PREV fails, it is not skipped). Nothing loosened; no app change.
  - Runs (Mac Studio, from kit2/qNN, FRED_REPO and QNN_REPO wt-q103: the same tests/, index.html and sw.js as 2fb6e2e; NEW is
    ../../fred/null.html; logs and runs.txt in probe103/merge/): `Q103_ONLY=main node q103.test.mjs NEW NEW` `OK: item 103: Journal
    header, the World (7 checks)`; with ../../fred/null-b55b7a5-v126.html as main `OK: item 103: Journal header, the World (3 checks)`;
    `Q103_ONLY=cache,sync,main node q103.test.mjs NEW NEW` `OK: item 103: Journal header, the World (18 checks)`. Mutant main pages
    (probe103/merge/mkmut.mjs; q103 main with each as main): nolook (the World out of the sheet's looks) `FAIL 1`, nodraw (jwRender's
    fwMount call gone: the spot never drawn, so the title is not measured either) `FAIL 2`, nosky (jwSkyNow always the day sky)
    `FAIL 1`, noscrim (the title's panel gone: 1.18:1) `FAIL 1`, build126 (APP_BUILD and CACHE v126) `FAIL 1`, lookonly (b55b7a5's
    page with only the sheet's World added) `FAIL 5`. On NEW as page and main: `Q97_ONLY=main node q97.test.mjs NEW NEW` `OK: item 97:
    fred world, the bundle, motion plumbing and switch (1 checks)`, q98 main `OK: item 98: Weather card, fred in the living sky (1
    checks)`, q99 main `OK: item 99: Your rider, and the rider on the Closet card (1 checks)` (the three skip: main has their items),
    q100 main `OK: item 100: Front page, the sky card and the crew (2 checks)`, q101 main `OK: item 101: Holidays and the birthday look
    (3 checks)`, q102 main `OK: item 102: KOM Kitty season (5 checks)`; the other sections that read main: q97 still,restyle `OK: item
    97: fred world, the bundle, motion plumbing and switch (10 checks)`, q98 media `OK: item 98: Weather card, fred in the living sky (7
    checks)`, q100 land `OK: item 100: Front page, the sky card and the crew (6 checks)` [added, a skeptic: the list left out three;
    run after it, on the same NEW and main, Q93_REPO, Q95_REPO and Q96_REPO wt-q103: `node q93.test.mjs NEW NEW` `OK: q93 Ride ticket:
    tap the number, spin the wheel (209 checks)` (its plan section opens main every run and compares the plan numbers), `node
    q95.test.mjs NEW NEW` `OK: q95 Two small bugs: sign-in with sync off, the 1 L bottle label id (43 checks)` (signin compares main's
    Account screen; ids and move skip, as main has item 95), `Q96_ONLY=fields,late node q96.test.mjs NEW NEW` `OK: q96 Sync: one device
    can't undo another's settings, and late uploads aren't missed (30 checks)` (main read only to see it has item 96, so both take
    the pinned older build 7016e8a)]; `node q91.test.mjs NEW` `OK: q91 Journal: your own header photo (324 checks)` (440 s; q91 has no
    main section and takes no main page).
  - Slips put right in place (the log's fact-check; QUEUE_LOG had the first three right): decision 7's + glyph 5.35:1, not 5.1:1 (the
    app's CSS comment still says 5.1:1, left as it is: the page is not touched after its kit step); review round 3's --jw-dt width by
    width; build check round 1's (2): after dark with a morning sun saved, item 87's sun sky, not the no-forecast day blue's picture; review
    round 5's "before" tap, 82-90 ms here and in QUEUE_LOG, 85-96 in bd2c88f and HANDOFF, noted, not settled (the raw output not saved).
  - Fix (a skeptic, Dec 6): three findings, all real, none rejected.
    (1) q103's main section did not hold main to decision 7's button edges. It measured the edges on the sun sky only, where the fills
    alone read 3:1, so main's page with both buttons' `box-shadow:0 0 0 2px #fff,0 0 0 5px rgba(0,0,0,.7)` set to none (the
    skeptic's edgeless) passed `OK (7 checks)`: its edges 4.15 (the camera) and 3.31 (the +) there. Now main with item 103 must have
    both circles' white edge in its dark halo (each span's computed box-shadow, EDGES, compared beside FILLS), and a second open with
    a 16:00 ride's night saved measures both buttons' edges and glyphs 3:1 on the night sky, where the white edge is what reads (main
    10.16 and 10.78; edgeless 1.33 and 2.02).
    (2) The list of the other sections that read main left out q93's plan, q95's signin and q96's fields and late: added above with
    their runs (the skeptic named q93 only).
    (3) One sync line in q103's header comment was 202 characters (the old text joined onto the new): rewrapped to the file's width.
    Comment only.
    Runs (as above, logs and runs2.txt in probe103/merge/r2/, run2.sh there): `Q103_ONLY=main node q103.test.mjs NEW NEW` `OK: item
    103: Journal header, the World (8 checks)`; with ../../fred/null-b55b7a5-v126.html as main `OK: item 103: Journal header, the World
    (3 checks)`; `Q103_ONLY=cache,sync,main node q103.test.mjs NEW NEW` `OK: item 103: Journal header, the World (19 checks)`. Mutant
    main pages (probe103/merge/mkmut.mjs, edgeless added; q103 main with each as main): edgeless `FAIL 2` (the computed edges, and the
    night sky's), nolook `FAIL 1`, nodraw `FAIL 3`, nosky `FAIL 2`, noscrim `FAIL 1`, build126 `FAIL 1`, lookonly `FAIL 6` (nodraw,
    nosky and lookonly fail the night open too); the skeptic's stylesonly127 (b55b7a5's page with 'world' in JHP_STYLES and the build
    at v127), band160 (the band capped at 160 px) and artnone (the art drawn but display:none) `FAIL 5`, `FAIL 1` and `FAIL 3`.
    Nothing loosened; no app change; main's page not rebuilt (the fix is in the kit only).

## Item 104 · Races: the race-site win (cache v128)

### Build
- Branch q104-race (worktree wt-q104, from main 2fb6e2e, v127); app commits a2464d7 (the race site, cache v128, tests/engine/racewin.test.mjs
  in npm test), 2702daf (data-i on the crew's spots; docs/LEGAL.md names the race site), 78133b7 (a note as a block comment), ee948fe
  (data-race on #rdWin). Pushed to origin q104-race. Contact sheet: handoff/item104-race/ (19 PNGs and index.html, by
  probe104/looks/make.mjs). Bundle v9 unchanged (both blocks byte for byte
  main's: q104 cache). Cache v128 (sw.js CACHE and APP_BUILD), once. fred104/null.html built with mknull.sh.
- Decisions given (followed): 104.1 the PR!! moment grows into the race site, once per race per device, never for imported races, then
  still; 104.2 on the race's own detail, the Races list order and the graffiti card as item 1 set them; 104.3 the time and place as visible
  HTML, the art aria-hidden, AA; built after the view's first paint with fwMount (a key per figure and look), nothing running hidden or
  parked, no self-animating wrapper, no endless loop, no confetti; the budgets; print and forced colours; titles only; red only coral in the
  art; item 105 left unbuilt, the drawing's parts reusable; Coach Ashley not drawn.
- The bundle check's facts (probe104/bundle/, summarised): v9 has no finish arch, banner, clock, barrier, podium or trophy (planned in the
  style guide and HANDOFF's old 102, never drawn); FW.scene's finish parts are fixed (friends 2/5/3, no user rider, Ashley past x 920, fred
  290 units wide against the crew's 100-132; a cut 222-877 nodes); every svg root carries xmlns (bird, person, friend, riderOutfit,
  riderAvatar, ashley, kitty, bike, scene and its nested roots: the BUNDLE FIX for 104/105 is in v9); FW.plain leaves no var() in the
  characters (it leaves the scene's sky tokens); person/riderOutfit medal:true is a coral ribbon (no ink edge) and an ink-edged gold disc;
  bird({champ:true}) holds a flute with three fizz circles; friends 3 and 14 wear medals of their own (friend(i, {medal:false}) takes them
  off); every bundle loop ends inside an fwMount spot by 8 s; on the race detail (outside every .view, never parked) the page held 469 FW
  nodes on the kit screen and 885 signed in with a built rider after a Crunch.

#### My decisions (logged for Mark)
1. **What counts** (104.1). A PR is the graffiti's own rule (GF_PR: the race's "Overall PR" line, all-time or in its age group), read from
   the wins saved with the race (wins.generated, ticked for the card or not: un-ticking the line for the card does not take the site away)
   while the line's time is the race's, or worked out now (generateWins against the races before it) for a race saved before wins were
   (round 2: and for a race whose time changed since its wins were saved, a spreadsheet Replace: its saved line is not taken for the new
   time). So it is "a PR when it was raced": the
   first race at a distance is none (nothing to beat; the graffiti says "Finished. Race #N" for it too), and an older PR beaten later keeps
   its site (still). A place 1-3 is any of the three places the app stores (overall.agPlace, genderPlace, place: AG, gender, overall), 1, 2
   or 3. The race must be finished with a finish time (the arch's clock is the time); a podium with no time shows none. The banner reads
   what it won in item 1's placings order, then the time: "PR 5:03:30", "AG PR …", "#3 of 30 AG 1:11:10", "PR · #1 AG · #2 gender · #3
   overall 5:01:40" (the app says PR everywhere, so the banner does too; round 1: places in the app's place words, not "3rd AG", which read
   as the percentile chips above it). A PR with no podium shows no place (its places are in the Placings card below; the chips are
   percentiles).
2. **The composition** (the bundle check: no arch in v9, FW.scene a poor fit). The arch is the app's own shapes (item 103's Header-sheet
   picture is the precedent): two fred-blue posts with ink edges and a chequered beam, CSS only (no motion), its banner a navy (#1C2440)
   panel over the beam's middle with the words in white (15.3:1). Under it the app's band of separate fwMount spots: the rider (riderNow():
   the one built, else the bundle's default; riderOutfit(rider, [], {medal:true, armL:'up', armR:'up'}), both arms pumping: fw-vm5) left of
   the middle, fred (bird({champ:true}), fw-bird) right of it and in front, and the crew at the sides: item 100's five of the race's date
   (crewOf(crewDay(date)): every one with recorded consent; the two Robs never together), the first two on a site under 560 px wide (every
   phone), four from 560 (the computer layout's 760 px dialog), each friend cheering with its own medal off (the medal is the rider's;
   round 1: rwCheer's cheering poses, a glum friend left out, below), the first with both arms up (fw-vm5), the second pumping its right
   arm (fw-vm4), the others bobbing; --fw-d offsets so none move in step. At
   most 27 loops (20-24 measured). The art is 150-210 px tall (46vw clamped), the figures standing on the hero's bottom edge (a friend 80%,
   the rider 92% and fred 66% of the art's height; as built, written down in review round 6), the site to the hero's edges. fred
   is drawn once. No FW.scene (no Ashley, no fixed crew, nothing to cut). Why not a scene cut: no user rider, fixed friends, fred four times
   a person's width, 222-877 nodes.
3. **Played once, then still**. Per device in localStorage bluebird.raceSite.v1 = {since, done:{raceId: ISO | 'old'}}: never synced, backed
   up or in the troubleshooting copy. Its mark begins at boot (rwState: so a race saved here or synced from another device later plays once
   here), and the finished races already on the device then are 'old' (never play, edited later or not); an upcoming race there plays once
   it has results. Round 2: so are the finished races that reach the device later but were saved at or before since, and, the first time a
   race arrives by sync, one made (createdAt) at or before since: rwState marks them 'old' as sync brings them in (syncApply) and at every
   read, so no later save (the Wins card's first one, a tick, a note) makes them new here. A race plays when its detail shows it, it is a win, it was saved (updatedAt) after since, it is not 'done' and not
   imported; the mark is spent when its figures start to move (round 1: rwGo; it was at the showing, rwOpen), so every later showing (Back and See race, the Races tab, a reload, another app
   open) mounts it with fwMount's o.still; a new app open while the played site still shows unarms it (onAppOpen after fwMount's own), so it
   never moves again. Another device plays it once for itself (its own mark; the race reaches it by sync). Reduce Motion and Animate the
   world off: it lands still (fw-rm), and the mark is spent (the moment passes, as the graffiti's does under Reduce Motion), so turning
   motion on later does not replay it. A race deleted: its mark goes at the next write. Edited: a played race stays still; a race saved
   again into a new win (results added to an upcoming race, an AG place 2 added) plays at its next showing.
4. **Imported** = source 'csv' (the spreadsheet importer, which the AI's race file and its ironman.com results go through, its added rows
   and, round 1, the rows it replaces: on every device, the mark travels with the race) and the finished races a races file or a full backup
   stores on this device (raceJsonApply and, round 1, restoreAll: rwMark beside the graffiti's gfMarkSeen, on the ids the merge stored; review
   round 5: a race to come in the file or backup is not marked, it plays once its results are typed in here). An imported win shows its site still. Limit (for Mark): a races file restored on device A reaches device B by sync as any
   race does; it plays there only if it was made (createdAt) after B's mark began and saved after it (round 2: a race made before B's mark
   is 'old' on B whatever later saves stamp it; before round 2 any save on A after B's mark, even opening its detail, made it play on B);
   the data shape is unchanged (no new race field).
5. **The two once-marks**: the graffiti's (bluebird.graffitiSeen.v1, item 1: the Last race card on the Races tab, unchanged) and the
   site's are apart; each plays once for itself (Save, Ready, Freddy's graffiti, Done, the card static, See race: the site plays). Neither
   spends the other's.
6. **Where** (104.2): inside the detail's hero (.rd-hero), its last part, under the chips, to the hero's edges (negative margins of its 16 /
   24 px padding), the figures on its bottom edge; the same on the computer layout's 760 px dialog (four crew). The detail has no graphite
   (html.run-theme is Plan's only), so the run's side shows the same site with the crew (item 100's rule leaves the crew out only on the
   graphite). 320 px and 150/200% text: the banner wraps, the art keeps its height under it (round 2: the banner is never wider than the
   beam less 30 px a side, so the chequer shows past it whatever the words or the text size).
7. **Holiday looks**: none on the race site (the day it shows is the race's, not today); fred holds his champagne, the rider wears their own
   kit and the medal. Item 101 decided 'race-day' as fred's look on Plan (the weather card and the sky box) on the day of a race in Races
   (races[].date = today), after care holidays and the birthday; unchanged. Item 101 left 'milestone' (fred's champagne and medal) to item
   104: not used (the medal is the rider's; two medals dilute it).
8. **Coach Ashley** is in no drawing (a real person not in docs/LEGAL.md "Crew likenesses"; 104 does not name her).
9. **Parking** (the bundle check's 315-node margin): while a site shows, the views not showing are parked as item 103 parks them
   (fwViews now ORs the World's wish, FWPW, with RWPK, rwPark: fwViews(on) sets the World's, fwViews() keeps it), and put back as they were
   when the detail closes (the World chosen: they stay parked). The detail's figures are let go on close (rwClose), so a hidden detail
   holds no art. Measured: 590 FW nodes on the page signed in with a built rider after a Crunch (885 before), 748 on the computer layout.
10. **Built after the first paint**: rwOpen asks a frame, then a task (rwDraw); a new width (four crew or two) or rider draws again, still.
11. **Print and forced colours**: the arch and the art out (display:none), the banner as plain text in the hero (an edge in forced colours).
12. **Troubleshooting and privacy**: nothing new reaches the report (dbgDump has no localStorage keys; backups carry none); the once-mark is
   device-local, so the privacy note is unchanged.
13. **Item 105**: each figure is rwFig(c, rider), one FW call returning an svg with xmlns that FW.plain makes var-free; the rider's and
   fred's load in an <img> sized to the canvas and draw to a readable canvas (q104 parts). Nothing of 105 built.
14. **The kit**: 10 screens (needs css:.rw-ban; 9 after round 1, which dropped -reduce-motion: it was race-win-pr under another name, never
   emulated in go): race-win-pr, -place, -still, -run, -320-200, -reduce-motion, -motion-off, -crew-off, -rider (signed in, RIDER99, after a Crunch: the avatars and Plan's art parked), desktop-race-win. The existing race-detail
   screen (kitr7, a PR) now shows the still site too. q97 learns item 104 (LATER: #rdWin; rwOpen, rwDraw, rwFig, rwClose).

#### For the design chat (the exact ask; nothing written to the handoff folder but the contact sheet)
1. If the finish arch should be fred world art (it is the app's CSS shapes now): a race-site piece in the sources (cast.js or world.js),
   v10 or later: FW.arch({w}) or FW.scene opt.finish: a finish arch with posts, a chequered beam and a clock panel left empty (the app writes
   the race time and what it won as real text over it), a barrier, no figures, xmlns, FW.plain-ready; and item 103's ask (opt.friends,
   opt.ashley:false, opt.fans:false, opt.sky:false, opt.fred) still stands for a scene version.
2. The rider's medal (person/riderOutfit medal:true): an ink edge (or a contrasting ribbon) on the coral ribbon: on the Coral kit and the
   default coral chest band it reads 1.00:1 and only the gold disc shows (fred's milestone medal has an ink edge).
3. (Review round 4) The medal under a head covering: in cast.js person() the medal sits in .fw-ch-body and the 'covered' hair (item 99's
   BUNDLE FIX) is drawn later in .fw-ch-head, its drape down to y 194, so it paints over the whole ribbon and two thirds of the disc (the
   site's Covered rider: gold 250 of 814 px, ribbon 0 of 1388). Ask: for medal:true draw the ribbon and disc after the covering (in the
   head group, before the beard; not in silhouette), as a medal hangs over a hijab, then build-bundle.py (v10). q104's parts check turns
   hard on the next bundle.

#### Kit (kit2, this step)
- lib/screens.mjs: the 10 race-site screens above (W104, race104: the detail opened from the Races list, every figure drawn, the site
  scrolled into view where it is under the fold), each checked on a screenshot (probe104/screens/): race-win-pr "PR 5:03:30", two crew,
  the rider with the medal, fred with champagne; -place "3rd AG 1:11:10"; -still; -run (html.sport-run, no graphite); -320-200 (the banner
  wrapped, the site scrolled to); -reduce-motion; -motion-off; -crew-off (the rider and fred); -rider (signed in, RIDER99's coral kit, the
  avatars); desktop-race-win (the 760 px dialog, four crew). race-win-reduce-motion is the kit's own Reduce Motion (a first version
  emulated it in go: budgets refuses a page held to Reduce Motion, "nothing of it runs"); q104 checks the Reduce Motion landing itself.
- q104/q104.test.mjs (sections cache, trigger, once, edit, graffiti, html, fred, crew, media, motion, budgets, parts, copy, devices, main;
  a hooked copy in <page dir>/q104h/, so its signed-in copy never stands in for the kit's kitcloud.html; two devices on q91's Firebase
  stand-in with A's races seeded in the account); q104/mut104.mjs (42 mutants, each guarded section named).
- tools/runkit.sh: q104 runs after q103 (the glob already took it; the comments name it). Step times: q104 149 s; the 11 screens add about
  60 s to motion and layout-390 each (item 103's 1180 / 1013 s: under 1,400, no new limit).
- q97: LATER item 104 (#rdWin; rwOpen, rwDraw, rwFig, rwClose). Its 'still' scan reads line comments as code, so the app's note above
  rwFig ("an FW call") is a block comment (78133b7).
- q99 private: rwDraw and rwFig join the functions allowed to read the rider, each with its reason (the race site draws the rider; nothing
  copies it).
- layout: KNOWN_ON_MAIN's two race-detail entries (the Wins card's 41 px tick rows at 100%; the top bar 355 px wide at 320 px / 200%)
  name the race-site screens too: the same detail, failures there on main (race-detail), the site itself adds none.
- budgets: its replay (a new app open) cannot move a race site (decision 3: never again on a device), so the hook's appOpen gives a shown
  race site its first showing instead: the race's once-mark cleared and its detail opened again from its row, the detail's scroll kept
  (the site names its race: data-race on #rdWin, ee948fe). Without it every race-win screen read "not measured with the screen's motion
  running" (0 running), and 320 px / 200% too until the scroll was kept.

#### Runs (Dec 6, probe104/runs/runs.sh; final page fred104/null.html = q104-race ee948fe, v128)
- npm test (wt-q104): 1817 pass, 0 fail (1811 + racewin's 6).
- q104: `OK: item 104: Races, the race-site win (88 checks)` (149 s).
- q97: `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
- q99 (on 78133b7): `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)`. q100, q101 and q103 on 2702daf (the final
  page differs by a comment and data-race only): `OK: item 100: Front page, the sky card and the crew (388 checks)`, `OK: item 101: Holidays
  and the birthday look (428 checks)`, `OK: item 103: Journal header, the World (262 checks)`.
- smoke `OK (14 checks)`; motion on the 11 screens `OK (27 checks)`; contrast `OK: contrast AA on 11 screens (48 checks)`; layout 320 and
  390 on the 11 screens OK (each 0 new failures after the two known entries); inventory `OK: inventory nothing removed (7 checks)`.
- budgets alone on the 11 screens: `OK: fred world budgets: 11 screens (11 with fred world art) ... (62 checks)`: most nodes 590
  (race-win-rider), most running 24 (desktop-race-win), costliest frame 1.25 ms at 6x (desktop-race-win), slowest fwMount call 26.5 ms at
  6x (race-win-rider); the host reference 1.11-1.49 ms. (Two earlier runs: "host busy" on every screen while Spotify's renderer took 130%
  CPU, then the race sites settled before the frame window: the replay above.)
- q104 budgets at 6x: the site's build 17 ms (phone) and 22-23 ms (computer layout) median of 5; the close (the views' art put back) 9-10
  ms; 590 / 748 FW nodes on the page signed in with a built rider after a Crunch (885 before the detail).
- mut104 on the final page (ee948fe, `node mut104.mjs`, 748 s): every patch applied, all 42 FAIL (cache; trigger: nopr, noplace, top5,
  notime, selected, ontab, order, explain; once: replay, noappopen, rmkeep, csv, jsonmark, noold, stillgo; devices: since, synced; edit:
  created, noclose; graffiti: gfmark, gfshared; html: ariahidden, banclear, notime2; fred: ashley, twofred, medal, norider; crew: crewon,
  crewday, runcrew; media: print, forced; motion: firstrender, selfanim, loops, nopark, unpark; budgets: heavy; parts: noxmlns; copy:
  backup). Three were sharpened after the first run (probe104/build/mut1.log): noappopen survived because the app open came after a
  still reopening (q104 now opens the app while the site that played still shows), heavy (a cheap rwFig repeated) read under 50 ms (now
  the inserts repeated and laid out: 326 ms), synced also stilled device A (now only the other device's rwFresh reads the race's flag).

#### Open (for Mark)
- Not reviewed and not merged; no full runkit pass (the steps above ran one at a time on the final page or one a comment and an attribute
  before it).
- The arch is the app's CSS, not fred world art (ask 1 above); the rider's medal ribbon is lost on a coral kit (ask 2).
- Coach Ashley is not drawn (not in "Crew likenesses"); 'milestone' and the holiday looks are not used on the race site.
- A races file restored on one device reaches another by sync as any race does (decision 4's limit).

### Build check round 1 (Dec 6)
The acceptance checkers' 16 problems (look, data, tests). Each was reproduced first: the new q104 checks fail on the build's page
(probe104/fix1/old/null.html = ee948fe, kept for this: `FAIL 14`, every one a problem below) and each test gap by its mutant. 15 are
real and fixed; one (the medal ribbon on a coral kit) is real and stays open for the design chat. App commit 54a5caa on q104-race (cache
still v128, bundle v9 untouched); page fred104/null.html rebuilt from it.

#### What changed in the app (logged for Mark)
1. **The crew cheer** (look, medium). The build drew each friend in their own pose, so Marc (FW.FRIENDS[10]: a flat tyre, a hand on his
   head, a frown, knitted brows) stood at a race win on 39 of 365 race dates (phone) and 77 (computer layout), and others stood with arms
   at their sides, a straight face or running arms. Now rwComp skips a glum friend (rwGlum: o.flat or mouth 'frown'; only Marc) and takes
   the next of the date's five (all five have recorded consent), and rwCheer gives every spot a cheering pose that keeps the likeness
   (skin, hair, kit, glasses): the arms that pump are up whatever the friend's own pose (spot 1 both, fw-vm5; spot 2 its right, fw-vm4),
   and every other arm keeps the friend's own pose if it cheers (up, thumb, horn, wave), else the spot's: spot 2's left 'thumb',
   spots 3 and 4 'thumb' / 'thumb' and 'wave' / 'up';
   a straight face or frown grins; no knitted brows; medal off as before. Loops unchanged (same classes). docs/LEGAL.md's race-site line
   says so. Contact sheet: desktop-1280-place shows kitr6, whose date's five hold Marc.
2. **The banner's places** (look, medium). "3rd AG" sat 16 px under the hero's percentile chip "90th AG". The banner now words a place as
   the app does elsewhere (RaceKit.rankText, the Wins line's form): "#3 of 30 AG 1:11:10", "#2 of 600 gender", "#1 of 900 overall",
   "#1 AG" when the field size is missing; "PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40" at the longest (it wraps
   inside the site at 320 px / 200%). rwWin's places carry finishers. Decision 1's "3rd AG" examples read so now; its line "a PR's
   placings are in the chips" was wrong: the chips are percentiles (the Placings card has the places).
3. **The once-mark is spent when the figures start to move** (look, low; and the tests' "markany"). rwOpen no longer spends it: a fresh
   race with motion on arms the site (RW.go) and rwGo (a MutationObserver on the art, the first .fwm-go: fwMount's own "seen") spends it
   and sets RW.go false, so a redraw after that (a new width, a new rider) comes in still. A site under the fold (320 px with 200% text:
   the art at 626 px in a 568 px screen) that is never scrolled to keeps its move for the next showing. Under Reduce Motion and with Animate
   the world off it is still spent at the showing (decision 3 unchanged). A new app open unarms a site only once it moved (one not yet
   seen keeps its move). A showing with no site (a race to come, a race with no win) never touches the mark.
4. **Imported, for real** (data, medium x2, low). (a) restoreAll (Settings › Restore a backup, and the Journal backup through jRestore)
   merged races and marked none, so a restored win played (and the graffiti too), and a played race deleted then restored played again:
   it now marks the races it stored, the site's and the graffiti's (gfMarkSeen, rwMark), as a races file does. The graffiti's part is a
   change to item 1's card for restores, by item 1's own rule (never for imported races); logged for Mark. (b) mergeRaces returns the ids
   it stored (res.ids: added or replaced; a row with no id gets normalizeRace's new one), and raceJsonApply and restoreAll mark those, not
   the file's ids (a bare array with no ids played on the importing device). (c) The spreadsheet importer's Replace kept the race's own
   source ('manual') and stamped it now, so the race played on every other device it synced to: a replaced row is now source 'csv' (its
   results are the file's), so it never plays on any device (rwFresh and gfFresh read source; nothing else does but normalizeRace and the
   race form, which keeps it). Decision 4 now reads: imported = source csv (the spreadsheet importer's added and replaced rows, the AI's
   file: on every device) and the races a races file or a full backup stores on this device (marked by the ids stored). Its limit (a file
   imported on device A reaching B by sync with a stamp newer than B's mark) stands for races files and backups; the data shape is unchanged.
5. **The kit screen race-win-reduce-motion** was race-win-pr under another name (the same go, the PNGs byte-identical): dropped. Every audit
   but motion's moving pass and budgets opens each race-win screen under the kit's Reduce Motion already, and q104 checks the landing.
   Decision 14 said "-reduce-motion (emulated in go)": wrong; 9 screens now (race-win-pr, -place, -still, -run, -320-200, -motion-off,
   -crew-off, -rider, desktop-race-win).

#### Not changed (open for the design chat)
- The rider's medal ribbon on a coral kit (look, low): real (the ribbon path strokes #F26B5B over a #F26B5B chest, 1.00:1; the contact
  sheet's rider-375.png). It is the bundle's drawing, so it is Ask 2 above, unchanged, and open for item 104's sign-off; no check (the
  build cannot pass or fail it).

#### q104 (111 checks, from 88) and mut104 (56 mutants, from 42)
- New or sharpened checks: trigger (the banner's places in the app's words, never the chips' ordinals; the expected banners); once (a
  full backup restored through #backupFile: still, marked, the graffiti too; a bare-array races file with no ids: marked by its new id,
  still; a site under the fold at 320 px / 200%: the mark kept until it is scrolled to and moves; after it played, a new width (800 px,
  four crew) draws it again still); edit (a race to come saved now and a new race with no win: their detail shows no site and leaves the
  mark; the race given its results plays then); html (at each of the five widths the arch laid out: two posts at the art's sides down to
  its foot, the beam across them behind the banner; no red but coral in the site's own colours; at 320 px / 200% the longest banner wraps
  inside the site); fred (Dec 24's winter look and kitr7's own date's race-day look on Plan: the site's fred exactly FW.bird({champ:true}),
  the rider exactly their kit and the medal); crew (wins on Oct 5, Oct 20 and, at 1280, Oct 12, whose fives hold Marc first, second and
  fourth: he is not there, every friend drawn as rwCheer draws them; Show the crew off with motion on: it moves, settles, the mark
  spent); devices (the spreadsheet importer's Replace on A: source csv, still on A and, synced, on B, the graffiti neither). The fred
  section's crew drawings compare against rwCheer.
- Engine (tests/engine/racewin.test.mjs, 7 tests): the banner's place words; the places' finishers; a new test, the crew at a win over
  730 dates (none glum, every arm cheering, no frown or straight face).
- New mutants: ordinal, foldspend, resizemove, restoremark, rawids, markany, noarch, redpost, nowrap, holiday, glum, ownpose,
  crewoffstill, csvreplace (and the anchors of replay, noappopen, rmkeep, jsonmark, gfmark, gfshared, ashley, twofred, medal, noxmlns,
  loops, crewday, synced moved to the new code).

#### Runs (probe104/fix1/runs.sh; logs in probe104/fix1/runs/)
- Final page fred104/null.html = q104-race 54a5caa, v128 (sha1 per probe104/fix1/runs/mut104.log's header). q97, q104, budgets and the
  mutants ran on it; npm, q99, q100, q101, q103, smoke, motion, contrast, layout 320 / 390 and inventory ran on the page one comment
  reflow before it (the diff is that comment only: probe104/fix1/tested-null.html).
- npm test (wt-q104): 1818 pass, 0 fail (1817 + the crew-at-a-win test).
- q104: `OK: item 104: Races, the race-site win (111 checks)` (203 s); on the build's page (ee948fe) the same q104 `FAIL 14` (trigger 3,
  once 4, edit 1, html 3, fred and crew threw: no rwCheer, devices 1).
- q97: first `FAIL 1` (still: rwGlum and rwCheer read FW.FRIENDS outside the allowed functions); q97 now allows them for item 104 (their
  reason in its LATER entry), then `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`.
- q99 `OK (8650 checks)`, q100 `OK (388 checks)`, q101 `OK (428 checks)`, q103 `OK (262 checks)`, smoke `OK (14 checks)`.
- motion on the 10 screens (race-win-*, desktop-race-win, race-detail) `OK: motion audit: Reduce Motion still on 10 screens ... (27
  checks)`; contrast `OK: contrast AA on 10 screens, no new solid colour blocks (0 known on main) (46 checks)`; layout 320 and 390 `OK`;
  inventory `OK: inventory nothing removed (7 checks)`.
- budgets alone: two runs read host busy (Spotify's renderer at 124-172% CPU; the second judged every screen OK but its self-tests could
  not be), the third `OK: fred world budgets: 10 screens (10 with fred world art) ... (62 checks)`: most nodes 595 (race-win-rider), most
  running 24 (desktop-race-win), costliest frame 1.35 ms at 6x, slowest fwMount call 27.7 ms at 6x. q104's own: build 19.3 / 23.4 ms,
  close 11.2 / 9 ms at 6x; 595 / 756 FW nodes signed in after a Crunch.
- mut104 on the final page (56 mutants, 1413 s): 55 FAIL at once; markany survived because its patch sat after rwOpen's early return for a
  detail with no site (the mutant's fault): moved before it, `FAIL 2`. All 56 FAIL. q104's race() helper returned its wait's promise
  instead of falling back to the site as it stands (`until(...) || S(p)`), so a mutant that drew a different number of figures threw
  instead of failing a check (ontab, crewon): fixed (`(await until(...)) || S(p)`), both rerun to a check's FAIL; q104 rerun OK (111).
- Contact sheet refreshed: 20 PNGs and index.html in handoff/item104-race/ (probe104/looks/make.mjs; new: desktop-1280-place, kitr6 on
  the computer layout, whose date's five hold Marc).

#### Not real
- None: all 16 reproduced (the look and data ones on the build's page, the test gaps by their mutants surviving the build's q104).

#### Open (for Mark)
- Not reviewed again, not merged; no full runkit pass (the steps one at a time).
- The medal ribbon on a coral kit (Ask 2) and the arch as CSS (Ask 1) wait for the design chat.
- The graffiti now also never plays for races a full backup restores (item 1's rule for imported races, newly applied to restores).
- Replaced rows of the spreadsheet importer become source csv: a race whose results came from a file never plays again, even if later
  edited into a new win by hand (as an added csv row already was).
- mut103's nopark patch still targets fwViews' old text (unchanged since the build step).

### Build check round 2 (Dec 6)
The acceptance checkers' 10 problems (look 1, data 2, tests 7). Each was reproduced first: the round-1 page (54a5caa, kept as
probe104/fix2/old/null.html, sha1 63c691fc) fails the new q104 `FAIL 15` (every one a look or data problem below) and the new engine
tests 2 of 9; each test gap by its mutant, which the round-1 q104 passed (the checkers' logs in probe104/check2-tests/runs/) and the new
q104 fails. All 10 are real; all are fixed. App commit 461635d on q104-race (cache still v128, bundle v9 untouched); page
fred104/null.html rebuilt from it (sha1 1767ebf9).

#### What changed in the app (logged for Mark)
1. **The beam shows past the banner** (look, low). The banner (max-width 100%) grew as wide as the site for a long label or large text
   and covered the whole chequered beam (0 px left at 320/200% for "#3 of 30 AG 1:11:10" and at every phone width for the longest
   banner): only two posts under a navy board. .rw-ban is now max-width:calc(92% - 40px), the beam's width less about 30 px a side (the
   beam spans 92% of the site plus 8 px), so a long banner wraps inside that and 29-31 px of chequer show each side at 320, 375 and 430 px
   with 200% text and for the longest banner everywhere (97 px at 1280). Print and forced colours: max-width:none (no arch there).
   Decision 6 says so.
2. **An old race never becomes new on a device** (data, medium). rwFresh is "not done here and saved after since", and only the races
   finished here at the mark's first read were 'old'; a race that reached the device later (sync, a second device signing in) with a stamp
   at or before since was recorded nowhere, so any later save made it new: the Wins card's own first save when its detail first showed
   (renderWinsPicker persists generated wins through upsertRace), a ticked line, a note, on this device or synced from another. rwState now
   marks 'old', at every read and as sync brings races in (syncApply passes the ids it held before), every finished race with no entry
   that was saved at or before since, and, the first time a race arrives by sync, one made (createdAt) at or before since (an old race
   whose first copy here already carries a newer save's stamp). A race to come is never marked (it plays once it has results saved after
   the mark, whenever it was entered). openRaceDetail hands rwOpen the race as the showing saved it (getRace after the Wins card): with
   the marks above it judges the same either way; it reads truer. Decision 3 and decision 4's limit say so.
   Side effect, by the rule: a race finished before the mark and edited later into a win (kitr2, an AG place 2 added) stays still; in
   round 1's q104 that case played only because its seed mark had no 'old' entries, a state a device could not reach.
3. **A Replace's new time is the race's** (data, low). rwWin took the saved "Overall PR" line whatever the race's time had become, so a
   spreadsheet Replace with a slower time read "PR 5:15:00" (and a faster real PR showed no site). The saved line counts only while its
   time (GF_PR's third group) is RaceKit.fmtTime(totalSec(r)); otherwise the PR is worked out again from the races before it
   (generateWins, memoised: rwGen), as for a race saved before wins were. Decision 1 says so. The Last race card's graffiti on the Races
   tab shows the same stale "PR by 3:50!" around a replaced time: that is main's (item 1's) and unchanged; logged below.

#### The tests (q104 170 checks, from 111; mut104 70 mutants, from 56; engine 9 tests, from 7)
- Every "still" check needs the site's figures drawn (staysStill(p, ms, n): an empty site is never still, and with n exactly n drawn):
  the played race edited, the beaten PR, the csv, races-file, backup and id-less imports, the devices' still checks.
- trigger: every word in #rdWin is the banner's (.rw-l, .rw-t); the hero's text with the site aside equals main's for kitr7; a
  spreadsheet Replace through the real importer (kitr7's wins saved first): slower 5:15:00 gives no PR and no site, a race with saved
  wins and no PR given 4:59:00 gives "PR 4:59:00" and its four figures.
- once: kitr7 saved Jun 7 under a mark from Oct 1 with nothing in it: its first showing (wins saved), its second and after a ticked line
  all still, 'old'; the fold test opens the app while the site waits unseen, then it moves when scrolled to and only then is the mark
  spent.
- edit: kitr2 (2023) edited into a win: still, 'old'; slow1 (saved after the mark, no win) edited into AG 2 plays; a race to come entered
  Dec 2025, given results now, plays (what counts is when it was saved as a win).
- html: eight widths and text sizes (320/200, 375/200, 390/100, 390/150, 430/100, 430/200, 1280/100, 1280/200); at each the beam shows
  20 px or more each side of the banner, the site sits at the hero's foot and edges (within 1 px; html.dk at 1280/100, the phone layout
  at 1280/200 as on main), and the longest banner wraps inside the site with the chequer showing and its white 4.5:1 or more.
- motion: no confetti: nothing .fw-fall, .fw-deco or fw-hol-* in #rdWin, no such animation, every child of .rw-art a .rw-s figure, as
  many .fwm as figures; with the World header chosen the site is drawn (two friends, the rider, fred; fred once on screen) and the views
  parked, then they stay parked once it closes.
- copy: the troubleshooting copy and backupData() before and after a site plays and after one lands still under Reduce Motion are equal
  once the times they were made are masked (ISO stamps, ms stamps, the dump's Date header); the old name check kept.
- devices: a third device C holds A's races (synced down) and shows none; B shows kitr7 twice (its first showing saves its wins): still
  both, 'old'; B's save reaches C: still, 'old'; a fourth device D whose mark began Jul 1 first gets kitr7 (made Jun 7) with B's stamp:
  still, 'old'.
- Engine (tests/engine/racewin.test.mjs): a saved PR line counts while its time is the race's (slower: none; faster with no line: a PR);
  the mark's old races (a read marks a finished race saved before the mark; a first sync arrival made before it; a race to come and one
  made after it untouched). The prSub fixture now carries its own time (4:54:12).
- New mutants (14): beam, stalepr, nofallback, explaindiv, oldsweep (round 1's mark), arrive, nocreated, appopenarmed, editgone,
  beatgone, dkplace, dbgmark, worldskip, confetti (the checkers' worldskip, editgone, beatgone, dbgmark, dkplace, explaindiv, confetti and
  appopenarmed patches as they wrote them). Re-aimed: since (round 1's rwFresh stamp clause is now covered by the marks, an equivalent
  mutant: it now drops the sweep's stamp clause). Moved to the new code: nopr, selected (now: the PR only from a ticked line, which the
  worked-out fallback cannot rescue), noold (the mark's first fill and the sweep), print and forced (the banner's max-width:none).

#### Runs (probe104/fix2/runs.sh; logs in probe104/fix2/runs/)
- Every run on the final page fred104/null.html = q104-race 461635d, v128, sha1 1767ebf9 (built from the working copy that commit holds),
  one at a time.
- q104: `OK: item 104: Races, the race-site win (170 checks)` (243 s). On the round-1 page (probe104/fix2/old/null.html, 54a5caa) the same
  q104 `FAIL 15` (q104-old54a5caa.log: html 9, the beam; once 1; edit 1, kitr2; devices 3, B, C, D; trigger 1, the faster Replace) and,
  once kitr7's wins are saved before the Replace (the stale line the checkers saw), trigger `FAIL 2` (q104-trigger-old54a5caa.log).
- npm test (wt-q104): 1820 pass, 0 fail (1818 + the two engine tests); the engine tests on round 1's index.html: 7 pass, 2 fail (the two
  new ones).
- q97 `OK (128 checks)`, q99 `OK (8650 checks)`, q100 `OK (388 checks)`, q101 `OK (428 checks)`, q103 `OK (262 checks)`, smoke `OK (14
  checks)`; motion on the 10 screens `OK: motion audit: Reduce Motion still on 10 screens ... (27 checks)`; contrast `OK: contrast AA on
  10 screens, no new solid colour blocks (0 known on main) (46 checks)`; layout 320 and 390 `OK (1 checks)` each; inventory `OK:
  inventory nothing removed (7 checks)`.
- budgets alone, first run: `OK: fred world budgets: 10 screens (10 with fred world art) ... (62 checks)` (host reference 1.15-1.43 ms):
  most nodes 595 (race-win-rider), most running 24 (desktop-race-win), costliest frame 1.41 ms at 6x, slowest fwMount call 27.6 ms at 6x.
  q104's own: build 16.8 / 21.3 ms, close 9.9 / 8.7 ms at 6x (phone / computer layout); 595 / 756 FW nodes signed in after a Crunch.
- mut104, 70 mutants (2445 s; probe104/w/mut104.log under the header "sha1 1767ebf9", which names round 1's commit because the page was
  built before 461635d was made from it): all 70 FAIL, every round-2 mutant on a round-2 check (beam 9, dkplace 2, explaindiv 1,
  stalepr 1, nofallback 1, since 1, oldsweep 4, arrive 3, nocreated 1, appopenarmed 1, editgone 2, beatgone 1, dbgmark 1, worldskip 1,
  confetti 2).
- Contact sheet refreshed: 22 PNGs and index.html in handoff/item104-race/ (probe104/looks/make.mjs; new: long-320-200 and long-430, the
  longest banner with the chequer showing; large-320-200's caption says so).

#### Not real
- None: all 10 reproduced (the look and data ones on the round-1 page, the test gaps by their mutants).

#### Open (for Mark)
- Not reviewed again, not merged; no full runkit pass (the steps one at a time).
- The medal ribbon on a coral kit (Ask 2) and the arch as CSS (Ask 1) still wait for the design chat.
- The Last race card's graffiti (item 1, main) has the same two holes, pre-existing and unchanged: gfFresh is the same rule, so an old
  race that reached a device later replays the card's graffiti after its detail is first opened (probe104/check2-data/gfmain.log on main),
  and a spreadsheet Replace leaves its saved "PR by 3:50!" around a slower time. Fixing them changes item 1's card: a decision for Mark.
- Left by the rule: an old race that first reaches a device made after that device's mark began (createdAt newer, say a race entered
  on A after B first opened v128 but raced long ago) and saved since plays once on B, as a race entered then should.

### Review round 3 (Dec 6: the review's 6 confirmed findings, two app problems, one of them found twice, and three test gaps)
Each was reproduced first on the round-2 page (fred104/null.html, 461635d, sha1 1767ebf9): the two app problems with the reviewers'
probes copied to probe104/rv3fix/ (fcart/p1.mjs, replace/p.mjs), the test gaps by their mutants. All are real; all are fixed. App commit
e706736 on q104-race (cache still v128, bundle v9 untouched); page fred104/null.html rebuilt from it (sha1 4c8c22ac).

#### What changed in the app (logged for Mark)
1. **A win opened in forced colours draws when they go off** (look, low; findings 1 and 3, the same bug). rwDraw returned on a width of 0
   (the art is display:none in forced colours) before it set up the ResizeObserver, and rwOpen had disconnected it, so nothing watched
   the art: with a contrast theme turned off while the detail stayed open, the arch and banner came back over an empty art area until
   Back and reopen (probe: figs 0 with the art 329x173 on the phone and 698x210 on the computer layout, still 0 after a resize). rwDraw
   now sets up the observer and watches the art before the width check, once per art (RW.ra; rwOpen and rwClose forget it): the
   checkers showed observe() reports at once even for a display:none element, so the finding's own fix (moving the disconnect and
   observe above the return) would run rwDraw every frame while forced colours are on. Now: 2 rwDraw runs while the art has no width,
   then the figures drawn when forced colours go off (4 / 6); with motion on they play then and the mark is spent only then; under
   Reduce Motion still (its mark spent at the showing, decision 3). Print never reaches it (the detail is drawn on screen before printing).
2. **Taking the account's data at sign-in keeps round 2's first-arrival rule** (data, medium). syncReplace ("Use only this account's data
   here", from "This device has data too" and from another account's data) wrote the races and reloaded without rwState(had), so after
   the reload only the updatedAt sweep ran: kitr7 (made Jun 7, saved again on another device Oct 20) arrived on a device whose mark began
   Oct 1 and played there (go 2, the mark spent). syncReplace now notes the ids the device held, puts the account's list in races and
   calls rwState(had) before the reload, as syncApply does: kitr7 'old', still (go 0, still 4) for both sheets; a race made after the mark
   still plays. The mark itself is kept (restarting it would hide races saved after it on other devices); the ids that went are dropped at
   the next rwMark, as for a delete.

#### The tests (q104 194 checks, from 170; mut104 77 mutants, from 70)
- media: a win opened in forced colours, then forced colours off with the detail open: 390 px with motion (4 figures drawn there, they
  play, the mark spent only then) and 1280 px under Reduce Motion (6 figures, still); at most 3 rwDraw runs in the 1.5 s the art has no
  width (2 on the fixed page).
- devices: a device with its own journal entry and a mark from Oct 1 signs in through #gSignIn and #syncAskReplace, once from "This
  device has data too" and once holding another account's data (owner u0): the account's kitr7 (made Jun 7, saved Oct 20) is 'old' and
  still with its 4 figures; rpl1 (made and saved Oct 26) plays once.
- once (finding 4, a test gap): a device with no races and no mark: bluebird.raceSite.v1 exists right after boot (done {}, since no later
  than the page's clock), a podium saved there ('#2 of 40 AG 4:56:40', the first race at its distance, so no PR) plays with an ISO mark,
  and a second one saved then reloaded before its first showing plays too.
- motion (finding 5, a test gap): with motion on, Plan's art moves and settles; then Races, kitr7's site (played: still; fresh: it
  plays), Back: Plan's armed spots and drawn count as before, and Plan shown again: no .fwm-go for 3 s; with the World chosen the parked
  Plan entries keep seen:true through the close and Plan shown again stays still.
- html (finding 6, a test gap): at all eight widths and text sizes, and under the longest banner, the art is clamp(150, 0.46 x
  innerWidth, 210) within 1 px (150 / 172.5 / 179.4 / 197.8 / 210), its foot at the hero's inner foot, every figure's foot on it and none
  above its top (all within 1 px).
- New mutants (7): fcempty (the art watched only once it has a width: the bug), fcloop (watched anew at every run: the checkers' warned
  loop), replaceold (syncReplace without rwState(had)), noraces (the reviewer's `if(races.length) rwState();`), reseen (the reviewer's:
  every parked spot put back as unseen), artfoot (`.rw-s` bottom 18%) and artsmall (the art clamp(96px,28vw,120px)): the checkers showed
  the reviewer's rv-mut-tiny (both at once) was already caught by an incidental fold check, so each half is a mutant of its own.
- q102 (a gap in another item's kit, found by this round's runs): q102 had not run on q104-race before; its 102.5 "no new field" (the
  app's localStorage keys as item 101's page) failed on bluebird.raceSite.v1, item 104's decided per-device key written at boot since the
  build (461635d too). It now leaves out a later item's own key on a page that has that item (LATER_LS, as q97's LATER: item 104's
  bluebird.raceSite.v1 when rwDraw is there); item 102's own pages still get no new key.

#### Runs (probe104/rv3/runs.sh; logs in probe104/rv3/runs/)
- Every run on fred104/null.html = q104-race e706736, v128, sha1 4c8c22ac, one at a time (q104 to npm in one sequence, then mut104,
  then q102 again with its fix).
- q104: `OK: item 104: Races, the race-site win (194 checks)` (308 s; and 194 OK before the commit). Its budgets: build 22 / 26.3 ms,
  close 10.2 / 8.8 ms at 6x (phone / computer layout); 595 / 756 FW nodes signed in after a Crunch.
- q103 `OK (262 checks)`, q101 `OK (428 checks)`, q100 `OK (388 checks)`, q99 `OK (8650 checks)`, q98a `OK (253 checks)`, q98b `OK (49
  checks)`, q98c `OK (21 checks)`, q97 `OK (128 checks)`, q91 `OK: q91 Journal: your own header photo (324 checks)`.
- q102: first `FAIL 1` (102.5 "no new field": `"ls":[[],["bluebird.raceSite.v1"]]`; runs/q102-before-later-key.log), then with the fix
  above `OK: item 102: KOM Kitty season (347 checks)`.
- motion `OK: motion audit: Reduce Motion still on 10 screens ... (27 checks)`; budgets (the race screens) first run `OK: fred world
  budgets: 10 screens (10 with fred world art) ... (host reference 1.08-1.55 ms, quiet at most 1.8) ... (62 checks)`; smoke `OK (14
  checks)`; contrast `OK: contrast AA on 10 screens, no new solid colour blocks (0 known on main) (46 checks)`; layout 320 and 390 `OK (1
  checks)` each; inventory `OK: inventory nothing removed (7 checks)`; npm test (wt-q104): 1820 pass, 0 fail. budgetsall not run: no fix
  touched fwMount, the parking or anything shown outside the race detail.
- mut104 (probe104/w/mut104.log under "e706736 sha1 4c8c22ac"): the 7 new mutants and the 3 whose neighbouring source changed (markany,
  noclose, firstrender: rwOpen's and rwClose's lines) all FAIL: replaceold 2, noraces 1, artfoot 16, artsmall 16, fcempty 2, fcloop 2,
  reseen 3, markany 3, noclose 2, firstrender 2. No mutant's patched text changed (all 77 build: DRY=1).
- Contact sheet not rebuilt: the site looks as it did (only a forced-colours toggle with the detail open changed).

#### Not real
- None: all six reproduced (findings 1 and 3 are one bug).

#### Open (for Mark)
- Not reviewed again, not merged; the steps one at a time, no full runkit pass.
- Everything open after round 2 stands (the arch as CSS, the medal ribbon on coral, item 1's graffiti holes, an old race entered after a
  device's mark began).

### Review round 4 (Dec 6: the review's 2 confirmed findings, one app problem fixed, one in the bundle held for the design chat)
Each was reproduced first on the round-3 page (fred104/null.html, e706736, sha1 4c8c22ac) with the reviewers' probes copied to
probe104/rv4fix/ (keys/kv.mjs, medalpx.mjs). Both are real. App commit aa0602c on q104-race (cache still v128, bundle v9 untouched); page
fred104/null.html rebuilt from it (sha1 a8ec0f31).

#### What changed in the app (logged for Mark)
1. **The computer layout's 1-5 and / switch no tab behind an open race detail** (tests, medium; finding 2). The dk keydown guard listed
   '.rf-modal.open', but the race detail ('rf-modal rd-modal') is shown by [hidden] and never gets .open, so a digit ran goTo behind the
   760 px dialog: that view's art was put back while RWPK held (rwPark parks only the views not showing). Reproduced: key 1 put Plan's
   sky-box fred beside the dialog (fred twice, 480 -> 926 FW nodes); with the World chosen key 2 gave 1,234 nodes, and with motion 51 running
   (the site's 24 and the World's 27). The guard now also takes '.rf-modal:not([hidden]), .cag-modal:not([hidden])' (every rf-modal is made
   hidden; .cag-modal is the same kind of overlay): the race detail, the race flow, the barcode scanner and Compare age groups. Now: the
   view stays Races, fred once, 480 nodes, Esc closes the detail. For Mark: this also ends main's quirk (item 22's computer layout) of 1-5
   switching the view behind those panels, and the '/' then Esc case where the detail stayed open.

#### Not fixed here: the medal under a head covering (look, medium; finding 1)
The site rider is F.riderOutfit(rider, [], {medal:true, ...}); in v9's person() the medal is drawn in .fw-ch-body and the 'covered' hair
(item 99's BUNDLE FIX, offered in Your rider) later in .fw-ch-head, its drape down to y 194, so it paints over the whole ribbon and two
thirds of the disc. Reproduced (medalpx.mjs, through FW.plain at 400x600 against medal:false): short, curly, long, pony, braids, shaved
gold 814 / coral 1388 px each; covered gold 250 / coral 0. It is the bundle's drawing and v9 is not edited (RULES FOR ALL TEN), and an app
patch of rwFig's svg string would leave the medal out of .fw-ch-body's motion and break one FW call per figure (item 105): so it is
design-chat Ask 3 above (the medal drawn after the covering, v10), open for Mark, and q104 holds it.

#### The tests (q104 200 checks, from 194; mut104 79 mutants, from 77)
- motion: on the computer layout, with the site still and while it moves, the World chosen and not: each of 1-5 and / pressed with
  kitr7's detail open: the view still Races, the detail open on kitr7 with its 6 figures, fred once, at most 1,200 FW nodes and 30 running.
- parts: the site rider (rwFig) drawn through FW.plain to a canvas for every RIDER_OPTIONS.hairStyle (the bundle's default kit, not coral):
  the gold disc (600 px or more) and the coral ribbon (1,000 or more) against no medal, every style but Covered; Covered: the medal asked
  for (its ribbon and disc in the svg) and held while FW.version is 9 (the check line says gold 250, ribbon 0), a hard check from the next
  bundle.
- New mutants (2): keys (the guard as before: FAIL 4), covered (the head covering drawn over every rider's medal: FAIL 1).

#### Runs (probe104/rv4/runs.sh; logs in probe104/rv4/runs/)
- Every run on fred104/null.html = q104-race aa0602c, v128, sha1 a8ec0f31 (q104 ran on the same page just before the commit), one at a
  time.
- q104: `OK: item 104: Races, the race-site win (200 checks)` (328 s). Its budgets: build 16.8 / 20.1 ms, close 10.4 / 7.9 ms at 6x
  (phone / computer layout).
- q103 `OK (262 checks)`, q102 `OK (347 checks)`, q101 `OK (428 checks)`, q100 `OK (388 checks)`, q99 `OK (8650 checks)`, q98a `OK (253
  checks)`, q98b `OK (49 checks)`, q98c `OK (21 checks)`, q97 `OK (128 checks)`, q91 `OK: q91 Journal: your own header photo (324 checks)`.
- motion `OK: motion audit: Reduce Motion still on 10 screens ... (27 checks)`; budgets (the race screens) first run `OK: fred world
  budgets: 10 screens (10 with fred world art) ... (host reference 1.16-1.52 ms, quiet at most 1.8) ... (62 checks)`; smoke `OK (14
  checks)`; contrast `OK: contrast AA on 10 screens, no new solid colour blocks (0 known on main) (46 checks)`; layout 320 and 390 `OK (1
  checks)` each; inventory `OK: inventory nothing removed (7 checks)`; npm test (wt-q104): 1867 tests, 1820 pass, 0 fail. budgetsall not
  run: the fix touched no fwMount, parking or anything drawn outside the race detail (only which keys act while an overlay is open).
- mut104 (probe104/w/mut104.log): keys FAIL 4, covered FAIL 1. No other mutant patches the guard's text; all 79 build (DRY=1).
- Contact sheet not rebuilt: the site looks as it did. The Covered rider's look: probe104/rv4-look/out/m-medal.png (the reviewers').

#### Not real
- None: both reproduced.

#### Open (for Mark)
- Not reviewed again, not merged; the steps one at a time, no full runkit pass.
- New: the Covered rider's medal hidden by v9's head covering (design-chat Ask 3); the 1-5 / '/' shortcuts no longer act behind the race
  detail, race flow, scanner or Compare age groups (a change to item 22's computer layout).
- Everything open after round 3 stands (the arch as CSS, the medal ribbon on coral, item 1's graffiti holes, an old race entered after a
  device's mark began).

### Review round 5 (Dec 8: the review's 4 confirmed findings, one app problem and three test gaps)
Each was reproduced first on the round-4 page (aa0602c, sha1 a8ec0f31, kept as probe104/rv5fix/old/null.html): the app problem with the
reviewer's probe copied to probe104/rv5fix/restore/ (before.log, after.log, after-wk.log), the test gaps by their mutants, which the round-4
q104 passed (the reviewers' logs in probe104/rv5-tests/ and rv5-verify/). All four are real; all are fixed. App commit 7a94e4c on q104-race
(cache still v128, bundle v9 untouched); page fred104/null.html rebuilt from it (sha1 f7f4613b).

#### What changed in the app (logged for Mark)
1. **A race to come in a restored backup or a races file is not marked as played** (state, medium; finding 1). restoreAll and raceJsonApply
   marked every race the merge stored, upcoming ones too, so on a new phone a race restored before it was raced never played once its
   results were typed in there: the site "PR · #2 of 40 AG 4:58:20" still (moved 0 of 4) and, after a restore, the PR!! graffiti on Ready,
   Freddy static, which main plays (a regression of build check round 1's restore fix). Only the finished races are marked now (raceFin:
   of the ids a merge stored, those whose race is done): after a restore both marks, for a races file the site's; a race to come plays
   once its results are typed in here (the graffiti plays, 4 figures move, the mark spent then; Chromium and WebKit). Finished races in the
   same backup or file stay imported, still. Decision 4 and the code's notes say so. The races file's graffiti is left as on main (item 1
   marks every id in the file, a race to come too: open for Mark below). riApply (the spreadsheet importer) unchanged: its races are
   source csv and never play.

#### The tests (q104 215 checks, from 200; mut104 86 mutants, from 79)
- once (finding 1): an empty device, a backup through #backupFile and a races file through #raceJsonFile, each with the kit's finished races
  and a race to come: that race unmarked (the graffiti's mark too after the restore); its results typed in through Add your results, Save,
  Done (4:58:20, AG 2 of 40): the site plays once, then still; after the restore the graffiti on Ready, Freddy plays; kitr7 marked, still.
  On the round-4 page `FAIL 2` (probe104/rv5fix/q104-once-old.log).
- once, motion, crew (finding 2, a test gap: one moving figure was enough): a sampler in the page (figWatch: the figures start 50-300 ms
  apart) needs every figure in .fwm-go at once and none still, all bobbing, both arms pumping on the first friend and the rider, the right
  one on the second friend, none on the others, fred flapping: at 390 px (4), 1280 px (6) and with Show the crew off (2).
- html, crew (finding 3, a test gap: only the figures' feet and heads were read): where each stands across the arch, against fixed numbers
  (PLACE, never rwComp's own) within 2 px at all eight widths and text sizes, under the longest banner and with the crew off: friends' outer
  edges 1% (and 14%) from each side, the middles of the rider at 41 / 43 / 38% and fred at 61 / 59 / 61% (two crew / four / none).
- devices (finding 4, a test gap: both real imports only replaced races): the CSV imported on A also adds a race not in the list (Old Harbor
  70.3, 2019, 5:40:00, AG 2): source csv on A and, synced, on B, still with its 4 figures on both, the graffiti neither, though made and
  saved after B's mark began and not marked there.
- New mutants (7): restoreall and fileall (the bug, each import), fredonly, nocls, stack and addsrc (the reviewer's), nocentre (the rider and
  fred placed by their left edge). Re-aimed to the new text: restoremark, rawids, jsonmark.

#### Runs (probe104/rv5/runs.sh; logs in probe104/rv5/runs/)
- Every run on fred104/null.html = q104-race 7a94e4c, v128, sha1 f7f4613b, one at a time.
- q104: `OK: item 104: Races, the race-site win (215 checks)` (348 s; and 215 OK before the commit). Its budgets: build 24.6 / 26.1 ms,
  close 12.4 / 10.7 ms at 6x (phone / computer layout); 595 / 756 FW nodes signed in after a Crunch.
- q103 `OK (262 checks)`, q102 `OK (347 checks)`, q101 `OK (428 checks)`, q100 `OK (388 checks)`, q99 `OK (8650 checks)`, q98a `OK (253
  checks)`, q98b `OK (49 checks)`, q98c `OK (21 checks)`, q97 `OK (128 checks)`, q91 `OK: q91 Journal: your own header photo (324 checks)`.
- motion `OK: motion audit: Reduce Motion still on 10 screens ... (27 checks)`; smoke `OK (14 checks)`; contrast `OK: contrast AA on 10
  screens, no new solid colour blocks (0 known on main) (46 checks)`; layout 320 and 390 `OK (1 checks)` each; inventory `OK: inventory
  nothing removed (7 checks)`; npm test (wt-q104): 1867 tests, 1820 pass, 0 fail.
- budgets (the race screens): first `FAIL 13`, every line "host busy" (Spotify's renderer at 110-185% CPU, the host reference 2.2-4.2 ms;
  budgets-1busy.log); alone, `FAIL 3`, all three the kit's own self-tests, no race screen: two "host busy" (1.9-2.4 ms) and the two-scenes
  one, whose reference read 1.97-2.11 next to it and 2.21 then 1.29 alone as the Mac went quiet mid-read, so it was put down to the screen
  (budgets-2.log); then alone again, the Mac quiet, `OK: fred world budgets: 10 screens (10 with fred world
  art) ... (host reference 1.17-1.37 ms, quiet at most 1.8) ... (62 checks)`: most nodes 595, most running 24, costliest frame 1.34 ms and
  slowest fwMount call 26.3 ms at 6x. budgetsall not run: the fix touched no fwMount, parking or anything drawn.
- mut104 (probe104/w/mut104.log under "7a94e4c sha1 f7f4613b", 1027 s): the 7 new mutants and the 3 re-aimed all FAIL: restoreall 1, fileall
  1, stack 16, nocentre 17, fredonly 4, nocls 4, addsrc 1, restoremark 2, rawids 1, jsonmark 3. All 86 build (DRY=1).
- Contact sheet not rebuilt: the site looks as it did.

#### Not real
- None: all four reproduced.

#### Open (for Mark)
- Not reviewed again, not merged; the steps one at a time, no full runkit pass.
- New: a race to come brought in by a races file still has its graffiti marked seen at the import, as on main (item 1), so typed-in results
  play its race site but not its graffiti; after a full restore both play. Changing it is a change to item 1's card.
- Everything open after round 4 stands (the arch as CSS, the medal ribbon on coral, the medal under a head covering, item 1's graffiti
  holes, an old race entered after a device's mark began).

### Review round 6 (Dec 8: the review's 4 confirmed findings, all test gaps; the app is right and unchanged)
Each was reproduced first: round 5's q104 (in probe104/rv6fix/oldkit/) run on the new mutants of fred104/null.html ended OK on all nine
(probe104/rv6fix/old/w/mut104.log; overart was named covered0 there). All four are real gaps in q104; no app problem was behind any of them. No app commit: the branch stays
at 7a94e4c (cache v128, bundle v9 untouched), the page fred104/null.html as round 5 built it (sha1 f7f4613b).

#### The tests (q104 221 checks, from 215; mut104 95 mutants, from 86)
1. **What is painted** (finding 1, medium: figures that could not be seen, or at 65% of their size, passed every check).
   - Every "still" check now needs its figures to be seen, not only their svg in the page (S().seen: laid out, visible, and the svg and
     every box over it opaque, with no filter, clip or mask).
   - motion, with motion on at 390 px (4 figures) and 1280 px (6): seen while they move, once they settled and at the next showing; and in
     a screenshot each figure taken out changes 25% or more of its box (35-44% on the real page), after the play and at the next showing.
   - html and crew: each figure's height from fixed numbers (a friend 80%, the rider 92%, fred 66% of the art's, within 2 px) at all eight
     widths and text sizes, under the longest banner and with the crew off. Decision 2 now says these numbers (as built).
2. **The views' art back after a site** (finding 2, medium: only a count of Plan's drawings before a Crunch was read).
   - motion: after a Crunch with a built rider and every tab shown: all 7 drawings are parked while the site shows and back with the same
     drawing, key and stillness when it closes, the rider on Plan's Closet card (#rRider) among them, and so once Plan is shown again.
   - motion: the World chosen: the Journal's World header moves and settles; after the Races tab alone, a new race's site and a played
     one's it is the same cut and still for 3 s.
3. **The shortcuts work again** (finding 3, medium: round 4's check pressed them only with the detail open). motion, 1280 px: 1-5 before any
   panel was opened, then the same after the detail closed by Esc and by Back, Compare age groups by Esc and the race flow by its Close, and
   / last (Settings' search). New too: 1, 2 and 5 switch no tab behind Compare age groups or the race flow (round 4 guarded both, only
   the detail was checked).
4. **Nothing of the site on Ready, Freddy** (finding 4, medium: the check looked on the Races tab, where that screen never is). trigger: a
   race to come given 4:58:20 and AG 2 of 40 through the form on main's page and on this one: the screen after Save byte for byte main's.
   once (round 5's two imports, with motion): no part of the site there either. The selector that could never match is gone.
- New mutants (9): ghost2, small, stripgone, worldmoves, deadkeys and oncele (the reviewer's); overart (a panel painted over figures that
  are all opaque: only the screenshots see it), cagkeys and flowkeys (the guard without Compare age groups, without the race flow).

#### Runs (probe104/rv6/runs.sh; logs in probe104/rv6/runs/)
- Every run on fred104/null.html = q104-race 7a94e4c, v128, sha1 f7f4613b, one at a time; each step OK the first time.
- q104: `OK: item 104: Races, the race-site win (221 checks)` (402 s; and 221 OK before the commit). Its budgets: build 21.4 / 20.9 ms,
  close 11.6 / 8.6 ms at 6x (phone / computer layout); 595 / 756 FW nodes signed in after a Crunch.
- q103 `OK (262 checks)`, q102 `OK (347 checks)`, q101 `OK (428 checks)`, q100 `OK (388 checks)`, q99 `OK (8650 checks)`, q98a `OK (253
  checks)`, q98b `OK (49 checks)`, q98c `OK (21 checks)`, q97 `OK (128 checks)`, q91 `OK: q91 Journal: your own header photo (324 checks)`.
- motion `OK: motion audit: Reduce Motion still on 10 screens ... (27 checks)`; budgets (the race screens) `OK: fred world budgets: 10
  screens (10 with fred world art) ... (host reference 1.14-1.35 ms, quiet at most 1.8) ... (62 checks)`; smoke `OK (14 checks)`; contrast
  `OK: contrast AA on 10 screens, no new solid colour blocks (0 known on main) (46 checks)`; layout 320 and 390 `OK (1 checks)` each;
  inventory `OK: inventory nothing removed (7 checks)`; npm test (wt-q104): 1867 tests, 1820 pass, 0 fail. budgetsall not run: the app
  did not change.
- mut104 (probe104/w/mut104.log under "7a94e4c sha1 f7f4613b", Dec 8 21:36, 1791 s): the 9 new mutants all FAIL: oncele 3, small 17, ghost2
  19, overart 2, stripgone 1, worldmoves 1, deadkeys 1, cagkeys 1, flowkeys 1; and the 6 whose checks this round rewrote or added to: ontab
  3, restoreall 1, fileall 1, artsmall 16, reseen 4, keys 5. All 95 build (DRY=1).
- Contact sheet not rebuilt: the site looks as it did.

#### Not real
- None: all four reproduced.

#### Open (for Mark)
- Nothing new. Not reviewed again, not merged; the steps one at a time, no full runkit pass.
- Everything open after round 5 stands (the arch as CSS, the medal ribbon on coral, the medal under a head covering, item 1's graffiti holes,
  a races file's race to come whose graffiti is marked seen, an old race entered after a device's mark began).

### Review round 7 (Dec 9: the review's 3 confirmed findings, all test gaps; the app is right and unchanged)
Each was reproduced first. Round 6's q104 passed on all three of the reviewer's mutants of fred104/null.html (probe104/rv7-tests/q104-imp7.log,
q104-ghostarch.log, q104-navopen.log; the whole q104 OK on rv-mut-combo7, 221 checks). The new checks pass on the real page and FAIL on each
mutant. No app commit: the branch stays at 7a94e4c (cache v128, bundle v9 untouched) and the page fred104/null.html is round 5's build (sha1 f7f4613b).

#### The tests (q104 242 checks, from 221; mut104 101 mutants, from 95)
1. **A race already here, its results imported** (finding 1, medium). Every import q104 tried was a race new to the device, so mergeRaces'
   two "updated" pushes into res.ids were never tested. Those pushes are the only thing that marks such a race. once: the phone holds toc1
   (to come, saved Aug 1) with both marks from Oct 1. Its results (4:58:20, AG 2 of 40) come in three ways: a races file with the same id
   and a newer save; a races file with another id but the same name and date (Replace accepted); a backup with the same id. Each must end
   with the race done and stored once, its raceSite mark a time (not 'old'), rwFresh and gfFresh false, and its site 'PR · #2 of 40 AG
   4:58:20' with its 4 figures still and the mark unchanged. A MutationObserver on the Races tab watches from before the import and must
   see no .gf-play. On the mutant, the Last race card plays the graffiti and then marks it seen itself, so gfFresh alone passes there.
2. **The arch painted** (finding 2, medium). ARCH read only boxes, so an arch that was laid out but never painted passed. html, at all
   eight widths and text sizes and under the longest banner:
   - archOk now also needs .rw-arch, both posts and the beam to be seen (round 6's seen(): opacity 1 all the way up, visible, no filter,
     clip or mask).
   - ARCHPAINT takes screenshots. Taking a post out must change 60% or more of its box outside the banner and the figures (the real page:
     79-94%).
   - Beside the banner on each side, the beam must be 35% or more navy (each channel under 80) and 35% or more white (each channel 250 or
     more). The real page reads 49-51% of each.
3. **A race opened from another race's detail** (finding 3, medium). Last time here's "Open that race" is the one way openRaceDetail runs
   while the detail is open, and no check took it. once: kitr8's detail (no site, no mark), then a real click on its .rd-body
   [data-race-open="kitr7"]:
   - 390 px with motion on: 'PR 5:03:30', all 4 figures drawn, seen and playing (figsOk), the mark spent, Plan's art parked (RWPK) while
     the site shows and back as before on Back.
   - The same tap later: still, with the mark unchanged.
   - 1280 px under Reduce Motion: 6 figures, landing still (fw-rm), the mark spent, parked and put back.
- New mutants (6): updids, nameids and navopen (once), and ghostarch (html), all the reviewer's; ghostposts (the posts there with nothing
  painted, which every style check passes) and nochequer (the beam a flat navy bar), both html.

#### Runs (probe104/rv7/runs.sh; logs in probe104/rv7/runs/)
- Every run used fred104/null.html (q104-race 7a94e4c, v128, sha1 f7f4613b), one at a time, and every step was OK the first time.
  Kit commit 3f160d2 (q104, mut104); syntax: q104.test.mjs and mut104.mjs node --check; all 101 mutants build (DRY=1).
- q104: `OK: item 104: Races, the race-site win (242 checks)` (439 s).
- Other item tests:
  - q103 `OK: item 103: Journal header, the World (262 checks)`
  - q102 `OK: item 102: KOM Kitty season (347 checks)`
  - q101 `OK: item 101: Holidays and the birthday look (428 checks)`
  - q100 `OK: item 100: Front page, the sky card and the crew (388 checks)`
  - q99 `OK: item 99: Your rider, and the rider on the Closet card (8650 checks)`
  - q98a `OK (253 checks)`, q98b `OK (49 checks)`, q98c `OK (21 checks)`
  - q97 `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`
  - q91 `OK: q91 Journal: your own header photo (324 checks)`
- motion `OK: motion audit: Reduce Motion still on 10 screens ... (27 checks)`.
- budgets (the race screens), quiet the first time: `OK: fred world budgets: 10 screens (10 with fred world art) ... (host reference
  1.29-1.52 ms, quiet at most 1.8) ... (62 checks)`.
- smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`; contrast `OK: contrast AA on 10 screens, no new solid colour blocks (0
  known on main) (46 checks)`.
- layout 320 and 390: `OK (1 checks)` each.
- inventory `OK: inventory nothing removed (7 checks)`.
- npm test (wt-q104): 1867 tests, 1820 pass, 0 fail, 47 todo.
- budgetsall was not run: the app did not change.
- mut104: the 6 new mutants, plus noarch and beam (the arch checks this round added to). Logged in probe104/w/mut104.log under "7a94e4c
  sha1 f7f4613b", Dec 9, 539 s. All FAIL: updids 2, nameids 1, navopen 2, ghostarch 32, ghostposts 16, nochequer 16, noarch 40, beam 18
  (beam now also fails the new arch paint check).
- Contact sheet not rebuilt: the site looks as it did.

#### Not real
- None: all three reproduced.

#### Open (for Mark)
- Nothing new. Not reviewed again, not merged; the steps were run one at a time, with no full runkit pass.
- Everything still open after round 6 stands.

### Kit step

- Kit step (Mac Studio, Dec 9; app 7a94e4c unchanged, cache v128, bundle v9; fred104/null.html rebuilt with mknull.sh, sha1 f7f4613b,
  round 5's page byte for byte; main's page fred/null.html 2fb6e2e, sha1 2ce44d48; kit 527c604 plus the screen below, committed as
  cd6d929 with the text run 1 read; probes and logs in kit104/: shoot.mjs (opens each race-site screen, shoots it and reads its banner,
  site, figures and mark), openthat.mjs (a race opened from a race to come's detail, shot at 390, 320 / 200% and 1280), shots/, runs.sh
  and runs/ (the targeted runs), runkit-1.txt, budgets-loop.sh (budgets alone once the Mac is quiet), runs/budgets-loop.txt). The kit and
  the worktree were clean when the step began (no earlier attempt to build on; wt-q104 holds only its untracked node_modules link). No
  app change, no exemption.
  - Screens: the 9 shot again on the final page (kit104/shots/), each shows what its name says, in its still pose (the kit's Reduce
    Motion): race-win-pr ("PR 5:03:30", two crew, the rider with the medal, fred with champagne; the mark spent at the showing),
    -place ("#3 of 30 AG 1:11:10", kitr6), -still (kitr7 played Jun 8: the mark kept), -run (html.sport-run, the same site: the
    detail has no graphite), -320-200 (kitr6's banner on two lines, 212 x 87, the site 286 x 241 scrolled to under the fold),
    -motion-off, -crew-off (the rider and fred only, 133 nodes), -rider (signed in, RIDER99 after a Crunch: the two avatars, 589
    nodes) and desktop-race-win (the 760 px dialog, six figures). race-win-pr, -still, -run, -motion-off and main's race-detail are one
    picture at rest (byte for byte); they differ in what moves (fresh, played, the run's side, Animate the world off), which motion's
    moving pass and budgets see. Every race-site screen needs 'css:.rw-ban' (run() skips by needs since item 91, printing "<name>:
    skipped (needs <selector>)"); on main's page all 10 print `skipped (needs css:.rw-ban)` (contrast there on the race-site screens:
    kit104/runs/contrast-main-skip.log).
  - The rounds' states and the screens that walk them: Show the crew off on race-win-crew-off; the 320 px / 200% hero on
    race-win-320-200; the longest banner on race-win-long (added, below). A race opened from a race to come's detail (Last time here,
    Open that race: review round 7) gets no screen: it lands on the same detail (openthat.mjs: kitr8's detail, then the button; at 390 x
    844 the site at y 304, 356 x 213, as race-win-pr's; at 1280 x 800 at y 321, 710 x 244 with six figures, as desktop-race-win's; the
    shots the same picture), so no audit would see anything new at rest, and budgets' replay opens a shown site again from its row
    whatever opened it (Build, Kit). The path itself (the mark, played once, the views parked and put back) is q104 once's.
  - One screen added, race-win-long (390 x 844, needs css:.rw-ban): kitr9, kitr7's 70.3 again on Sep 22 2026 in 5:01:40, AG 1 of 170,
    gender 2 of 600, overall 3 of 2200 (q104 html's longest banner), over the races seed with the fresh mark: "PR · #1 of 170 AG · #2
    of 600 gender · #3 of 2200 overall 5:01:40" on three lines (276 x 65), the chequer each side, four figures. No audit walked a
    banner past two lines; layout now walks this one at every width and text size (320 / 200%: five lines, 212 x 193, inside the 286 px
    site; 430 / 150%: three). Alone first on the final page: contrast `OK ... (28 checks)`, motion `OK ... (27 checks)`, layout 320,
    375, 390 and 430 `OK (1 checks)` each (at 320 the two known on main every race screen carries, the Wins tick rows at 100% and the
    top bar's sideways scroll at 200%: their KNOWN_ON_MAIN entries already name race-win-.+), budgets `OK ... (62 checks)` (295 FW
    nodes, 21 running, 0.99 ms a frame and the slowest insert 13.7 ms at 6x; host reference 1.27-1.41).
  - The kit note on mut103: q103/mut103.mjs's 'nopark' patches fwViews as item 103 left it (`function fwViews(on){ FWPON=!!on;
    fwUnpark(!on); if(on) fwPark(); }`); item 104's fwViews ORs RWPK in (`FWPON=FWPW || RWPK`), so on fred104 that patch finds its
    text 0 times. mut103 runs only on item 103's page: MUT_SRC defaults to fred103/null.html, runkit.sh runs no mutant set,
    tools/kit-item.js and review-item.js run none, and the one script that runs it (probe104/rv7/runs.sh's mut103 step) gives it
    fred103. Nothing in the kit runs mut103, or an older set, on a later page, so it is left as it is (a mutant set run on a later page
    wants its patches re-aimed first; DRY=1 names any that no longer finds its text).
  - Run 1 (KIT_ITEMS unset, KIT_MAIN default; kit104/runkit-1.txt, logs kit2/logs/runkit-20261209-014453-77951): `kit: FAIL 1 of 23
    steps (0 item tests skipped, 15146 s)`, every step OK but budgets, `FAIL 112`, every line "host busy" (Spotify's renderer at
    100-150% CPU through the run, the host reference 1.76-2.53 ms; no nodes, running, off screen, background, frame or insert failure; the
    slowest insert 45.3 ms at 6x of 4027 calls): answer 1820 pass, 0 fail; smoke 14 checks; contrast 220 screens (466 checks, 4 known
    on main); layout 203 screens (581 opened) at 320/375/430 and 220 (632) at 390, no new failures; inventory nothing removed (7
    checks); motion 228 screens (56 checks); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321 (850 s whole), q99 8650,
    q100 388, q101 428, q102 347 (one kpaint note: 2 of 74 takeover cases read 3 times), q103 262, q104 242 (437 s). No net note in
    any log. Run 1 is after the last change (the screen above was in place when it began; the app unchanged), so it is the step's final
    run.
  - budgets alone (runkit's step command, kit104/budgets-loop.sh: it waited about 46 minutes for the Mac to go quiet, Spotify's renderer
    falling from 100-150% to under 40%, then ran; kit104/runs/budgets-alone-1.log): `OK: fred world budgets: 220 screens (220 with
    fred world art) ... (host reference 1.06-1.73 ms, quiet at most 1.8) ... (62 checks)` (1748 s): most nodes 797 and most running 30
    (journal-world-winter), 108 screens' frames judged, costliest 3.28 ms (journal-world-winter), slowest insert 45.6 ms at 6x of 4027
    calls (journal-world-320-200; item 103's World screens 35.6-45.6 here, 37.1-41.1 in its own kit step), 3 screens read again after
    a busy reading (plan-crew-names-320-200, journal-world-run, desktop-race-win); the race-site screens 135-595 FW nodes (crew-off,
    rider), 12-24 running after a new app open (0 with Animate the world off), at most 1.63 ms a frame (desktop-race-win) and 26 ms an
    insert (race-win-rider) at 6x; race-win-long 295 nodes, 21 running, 1.38 ms, 14.5 ms.
  - Step times against KIT_TIMEOUT's 1500 s: motion 1214 s and layout-390 1055 s (layout 976-992 s at the other widths), under about
    1400: no new limit. budgets 2108 s of its own 2700 in run 1 (host busy re-reads), 1748 s alone.
  - mut104 whole (Dec 9, after run 1; the first whole run since build check round 2's 70, logged under 54a5caa): all 101 mutants once
    on the final
    page (7a94e4c, sha1 f7f4613b, rebuilt with mknull.sh), as rv7/runs.sh's mut104 step (kit104/mut/runmut.sh, MUTS unset): every
    patch applied (DRY=1, kit104/mut/dry.txt), all 101 FAIL (1 to 40 checks each), none on a timeout, 7489 s; no mutant or check
    changed. notime2 still fails html by its throw (the time's span gone), as in every whole run since the build. Log
    kit104/mut/mut104.log (header also in
    probe104/w/mut104.log), each mutant's q104 log in kit104/mut/results/.
  - Waiting on Mark, unchanged (none an exemption, none revisited): the finish arch drawn by the app's CSS (FW.scene has none); Coach
    Ashley not drawn; a race already on a device when the feature first ran there never plays ('old'), and an old race entered after a
    device's mark began plays once; the computer layout's 1-5 and / doing nothing behind the race detail, race flow, barcode scanner or
    Compare age groups; a race to come brought in by a races file plays its site but not its graffiti once its results are typed in
    (item 1's rule on main); item 1's PR!! graffiti holes on main (an old race reaching a device later can replay it; a spreadsheet
    Replace with a slower time keeps an old PR label); the contact sheet sign-off. For the design chat, later: the medal ribbon on a
    coral kit, the medal's ink edge, the Covered rider's medal under v9's head covering (Ask 3; q104 holds that check until the next
    bundle), a finish arch in the bundle.

### Kit step: clean run

- A new run was needed (Dec 9): the kit step's run 1 (kit2/logs/runkit-20261209-014453-77951) ended `kit: FAIL 1 of 23 steps`
  (budgets FAIL 112, all host busy), so it was not every line OK, though budgets alone was OK afterwards. Compared before the new
  run: the app head 7a94e4c then and now; fred104/null.html rebuilt with mknull.sh, sha1 f7f4613b as run 1's page; the kit at b6e6cb4
  (cd6d929..b6e6cb4 changes only DECISIONS.md, HANDOFF.md and RESUME.md; cd6d929's screens.mjs was already in place when run 1 began).
- Clean run (Dec 9, 09:38 to about 13:47, KIT_ITEMS unset, kit b6e6cb4, the tree clean, the Mac quiet but a short Time Machine backup
  as budgets began): logs kit2/logs/runkit-20261209-093814-71094, output kit104/runs/clean-run-1.out. Every line OK, budgets on the
  first run: `kit: OK: 23 steps passed, 0 item tests skipped (14933 s)`. answer 1820 pass, 0 fail; smoke 14 checks; contrast 220
  screens (466 checks, 4 known on main); layout 320/375/390/430 OK (994, 993, 1067, 994 s); inventory 7 checks; motion 228 screens (56
  checks, 1236 s); budgets `OK: fred world budgets: 220 screens ... (host reference 1.06-1.72 ms, quiet at most 1.8) ... (62 checks)`
  (1789 s; most nodes 797 and most running 30 on journal-world-winter, costliest frame 2.59 ms on journal-world-snow, slowest insert
  39.4 ms at 6x on journal-world-winter-320-200 of 4027 calls, 2 screens read again after a busy reading; race-win-long 295 nodes, 21
  running, 0.7 ms, 10.1 ms); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347,
  q103 262, q104 242 (442 s). The app, the page and the kit unchanged after the run (7a94e4c, f7f4613b, b6e6cb4). No app change, no
  exemption. Open: Mark's look and the merge (the list in Kit step).
- Merge (Dec 9): Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the race site's look as the contact
  sheet shows it and every choice logged for him (the 22 under "Choices for Mark"), all in QUEUE_LOG; no one else's sign-off was asked
  for item 104. The log written on q104-race (1baae6f: QUEUE.md and QUEUE_LOG.md only), then merged (main 26db949, v128, onto main
  66ada88: 2fb6e2e and the daily news commits, data/ only): the merge differs from 1baae6f only by main's data/ (news and ironman), and
  index.html, sw.js and tests/ are 7a94e4c's (the kit step's page: `git diff --stat 7a94e4c 26db949 -- index.html sw.js tests/` is
  empty); npm test 1820 pass, 0 fail on main; pushed to origin/main Dec 9. The live sw.js read fred-shell-v127 right after the push;
  read once more with a cache-busting query at 15:11 EST (20:11Z) it read `const CACHE = 'fred-shell-v128'` (4385 bytes, main's sw.js
  byte for byte), so the deploy was out by then (the answer-sheet.yml run itself not read here: no gh on the Mac).
  - fred/null.html is now main with item 104 (26db949, v128, sha1 f7f4613b, sw.js 2e50ca52: fred104/null.html and its sw.js byte for
    byte, the kit step's page; built with mknull.sh from main's own index.html and sw.js, taken with `git show 26db949:` into a scratch
    folder; the pages before it kept as fred/null-2fb6e2e-v127.html (sha1 2ce44d48, a copy), fred/null-b55b7a5-v126.html,
    fred/null-f3d8c1e-v125.html and fred/null-a2d78ab-v124.html), so item 104's 10 screens (race-win-pr, -place, -still, -run,
    -320-200, -motion-off, -crew-off, -rider, -long and desktop-race-win, each needing css:.rw-ban) run on main from here on. Smoke and
    the 10 screens' audits not run again: the same index.html as the page the kit step ran them on (its clean run, every line OK).
  - q104's main section taught: main before item 104 and the page before the merge (Q104_PREV, default fred/null-2fb6e2e-v127.html) have
    no race site (the race detail with no #rdWin and no fred world spot); main with any one part of item 104 (#rdWin, the .rw-ban rule,
    rwOpen or rwDraw, bluebird.raceSite.v1) must have the rest, not a part, read from main's own page (no hook; each logged decision
    sampled there [a second skeptic: not so when written, nor after the first fix; since its fix the build's decisions 1-13 and 19 of
    the 22 choices each have a case or more on main, choices 16, 21 and 22 and choice 15's sync none: Fix (a second skeptic) below],
    every rule of item 104 being q104's other sections, which runkit runs on each later item's page): the build v128 or
    later (sw.js CACHE = APP_BUILD); with the mark begun Jan 1 and motion on, at 390 x 844, kitr7's detail (a PR) opened from the Races
    list: the site the hero's last part, at its foot and edges under the chips; the finish arch (aria-hidden: two fred-blue posts
    reaching the art's foot at its sides, the chequered beam across them behind the banner, 20 px or more of it each side); the banner's
    real text (`PR 5:03:30`, white on navy, not aria-hidden); the art aria-hidden, 150-210 px; the crew's two, the rider with the medal
    and fred with his champagne drawn, seen and standing on the art's foot; every figure moving once (the friends and the rider pumping,
    fred flapping, all bobbing), the race's mark spent then; settled, no figure left in the page after Back; still the next time and
    after a reload, the mark as it was spent; kitr1 (no win) and kitr8 (to come): no site; a race the spreadsheet importer brought in
    here (a PR, `PR 4:50:00`, source csv): still; one it brought in on another device, reaching this one (source csv, saved after this
    device's mark began, no mark for it here): still; another device whose mark began with the races on it: kitr7 still there, marked
    old [added, a skeptic: kitr6 (a place 1-3, no PR) from the Races list, its site drawn and seen, `#3 of 30 AG 1:11:10`; at 1280 x 800
    kitr7's four crew, the rider and fred drawn, seen and on the art's foot under the arch and banner, at the hero's foot and edges,
    each moving once; the crew switched off: the rider and fred only; under Reduce Motion, and with Animate the world off, kitr7 lands
    still, its mark spent then, and motion back on leaves it still: Fix (a skeptic) below] [added, a second skeptic: a case or more of
    each other logged decision, listed in Fix (a second skeptic) below]. A kit fix with it: q104's cache and trigger
    matched main's page (the bundle's two blocks, the Races page's order and the Last race card, the hero's words, Ready, Freddy after a
    win's Save), so with main now item 104 they would match item 104 against itself and pass with nothing checked; they now match
    Q104_PREV once main has item 104 (the page they matched in the kit step, 2fb6e2e's, sha1 2ce44d48; each says so in a note line; a
    missing Q104_PREV fails, it is not skipped). Nothing loosened; no app change.
  - Runs (Mac Studio, from kit2/qNN, FRED_REPO and every QNN_REPO wt-q104: 1baae6f, the same tests/, index.html and sw.js as 26db949;
    NEW is ../../fred/null.html; logs and runs.txt in probe104/merge/, run.sh there, the first pass in r1/): `Q104_ONLY=main node
    q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (14 checks)` [19 after the fix below]; with
    ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races, the race-site win (3 checks)`; `Q104_ONLY=cache,trigger,main node
    q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (29 checks)` [34 after the fix below] (cache and trigger on 2fb6e2e's
    page). Mutant main pages (probe104/merge/mkmut.mjs; q104 main with each as main): nosite (rwHTML gives nothing: no site in a winning
    race's detail) `FAIL 9`, nodraw (rwDraw returns at once: the arch and banner, no figures) `FAIL 6`, noban (the banner's text gone)
    `FAIL 4`, nomark (rwGo without rwMark: the mark never written, so the site plays again) `FAIL 2`, noarch (the posts and beam gone)
    `FAIL 1`, nofred `FAIL 6`, nocrew `FAIL 6`, nonwin (every finished race a win: kitr1 gets a site) `FAIL 1`, csvplays (rwFresh
    without its source csv rule) `FAIL 1`, noold (the races already on a device when its mark begins not marked old, at boot and in the
    sweep) `FAIL 1`, noclose (Back leaves the figures in the page) `FAIL 1`, build127 (APP_BUILD and CACHE v127) `FAIL 1`, cssonly
    (2fb6e2e's page with only the race site's CSS added) `FAIL 10`. The first pass had the importer's race on this device only, and
    csvplays passed it (`OK (13 checks)`): the importer marks its own races on the device that runs it (rwMark in riApply, which
    riCommit calls, as does the sign-in gate's raceCsv after a sign-in), so the source csv rule shows only on another device; the other
    device's csv race was added for it, and every run above is after it. On NEW as page and main: `Q97_ONLY=main node q97.test.mjs NEW
    NEW` `OK: item 97: fred world, the bundle, motion plumbing and switch (1 checks)`, q98 main `OK: item 98: Weather card, fred in the
    living sky (1 checks)`, q99 main `OK: item 99: Your rider, and the rider on the Closet card (1 checks)` (the three skip: main has
    their items), q100 main `OK: item 100: Front page, the sky card and the crew (2 checks)`, q101 main `OK: item 101: Holidays and the
    birthday look (3 checks)`, q102 main `OK: item 102: KOM Kitty season (5 checks)`, `Q103_ONLY=cache,sync,main node q103.test.mjs NEW
    NEW` `OK: item 103: Journal header, the World (19 checks)`; the other sections that read main: q97 still,restyle `OK: item 97: fred
    world, the bundle, motion plumbing and switch (10 checks)`, q98 media `OK: item 98: Weather card, fred in the living sky (7
    checks)`, q100 land `OK: item 100: Front page, the sky card and the crew (6 checks)`, `node q93.test.mjs NEW NEW` `OK: q93 Ride
    ticket: tap the number, spin the wheel (209 checks)` (plan opens main every run), `node q95.test.mjs NEW NEW` `OK: q95 Two small
    bugs: sign-in with sync off, the 1 L bottle label id (43 checks)` (signin compares main's Account screen; signin, ids and move skip
    their not-vacuous checks: main has item 95), `Q96_ONLY=fields,late node q96.test.mjs NEW NEW` `OK: q96 Sync: one device can't undo
    another's settings, and late uploads aren't missed (30 checks)` (main has item 96, so both take the pinned older build 7016e8a). The
    list is every kit file that takes or reads main's page (a grep for fred/null, KIT_MAIN, _PREV and a [main null.html] second
    argument): q93, q95-q104 and runkit.sh; q91 and q92 take a section list as their second argument, and the mut100-mut104 sets, which
    hand fred/null.html on as main, run on their own item's page only (none run here).
  - The log's fact-check: five slips put right in place above (848ce8d, in Build check round 1 and Kit step: the crew's pumping arms
    up whatever the friend's own pose, run 1's host reference 1.76-2.53 ms, the World screens' inserts 35.6-45.6 ms, the last whole
    mut104 before the kit step build check round 2's, notime2's throw since the build). One slip left in the app on purpose:
    index.html's comment above rwCheer (line 18871) says an arm keeps its own pose if it cheers, else takes the spot's, but the code
    puts the pumping arms (the first spot's two, the second's right) up whatever the friend's own pose, as Build check round 1 now
    says. The page is not touched after its kit step; item 105's build, which reuses rwFig, corrects the comment.
  - Fix (a skeptic, Dec 9): three findings, all real, none rejected.
    (1) q104's main section did not hold main to the rest of item 104, as the line above said it did ("has all of it, not a part"): it
    opened only kitr7 (a PR) at 390 x 844 with motion on, so three main pages built from 26db949's page, each missing one logged rule,
    passed it as main did (`OK (14 checks)`): noplace (a place 1-3 never wins, so kitr6's detail has no site: decision 1), wide2 (two
    crew at every width, the computer layout's four gone: decision 2) and nooffmark (rwOpen without its rwMark for a site that lands
    still, so a race shown under Reduce Motion or Animate the world off keeps its mark and plays later: decision 3). Each fails q104's
    own sections as the page (noplace trigger `FAIL 3`, wide2 once `FAIL 2`, nooffmark once `FAIL 4`). Now main with item 104 must also
    show kitr6's site from the Races list, drawn and seen, `#3 of 30 AG 1:11:10`; at 1280 x 800 kitr7's six (ccccrf, four different
    friends) drawn, seen and on the art's foot under the arch and banner, at the hero's foot and edges, each moving once (the first two
    friends and the rider pumping, fred flapping, all bobbing); with the crew switched off, the rider and fred only (added with them: a
    page ignoring the switch, crewon, passed too); under Reduce Motion kitr7 landing still, its mark spent then (a time, not old), and
    still again once Reduce Motion is off, the mark as it was; with Animate the world off the same, and still with it back on (the page
    again with that mark). The line above now says main must have the rest, not a part, each logged decision sampled on main's own page;
    every rule of item 104 stays in q104's other sections, which runkit runs on each later item's page. [A second skeptic: the fix did
    not make that true: the choices for Mark 5, 6, 8, 10 and 12-22 (QUEUE_LOG's list) and the build's decisions 5 and 7-13 still had
    no case on main. Fix (a second skeptic) below.]
    (2) The q95 run's note said signin, ids and move skip their main checks; signin still compares main's Account screen and its Account
    & data page (two checks), and each of the three skips only its not-vacuous check. Put right above, in item 103's words.
    (3) The csvplays note named riCommit for the importer's rwMark; the call is in riApply, beside gfMarkSeen (26db949's index.html,
    line 19150), which riCommit calls, as does the sign-in gate's raceCsv once signed in. Put right above.
    Runs (as above, logs and runs2.txt in probe104/merge/r2/, run2.sh and mkmut2.mjs there): `Q104_ONLY=main node q104.test.mjs NEW NEW`
    `OK: item 104: Races, the race-site win (19 checks)` (51 s); with ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races,
    the race-site win (3 checks)`; `Q104_ONLY=cache,trigger,main node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (34
    checks)` (68 s). Mutant main pages (q104 main with each as main): the skeptic's noplace `FAIL 1`, wide2 `FAIL 1`, nooffmark `FAIL 2`
    (Reduce Motion and Animate the world off), keyonly (2fb6e2e's page with only the once-mark's key added, the build v128) `FAIL 14`,
    nocss (26db949's page without the race site's CSS) `FAIL 6` and banhidden (the banner aria-hidden) `FAIL 1` (skep104m/mut-*, keyonly
    built from 2fb6e2e's page, the others from main's, sha1 f7f4613b); crewon (mkmut2.mjs: rwDraw ignores the crew switch) `FAIL 1` (the
    crew switched off only); the 13 above: nosite `FAIL 14`, nodraw `FAIL 11`, noban `FAIL 7`, nomark `FAIL 2`, noarch `FAIL 2`, nofred
    `FAIL 11`, nocrew `FAIL 10`, nonwin `FAIL 1`, csvplays `FAIL 1`, noold `FAIL 1`, noclose `FAIL 1`, build127 `FAIL 1`, cssonly `FAIL
    15`. Nothing loosened; no app change; main's page not rebuilt (the fix is in the kit only).
  - Fix (a second skeptic, Dec 9): one finding, real, none rejected.
    (1) q104's main section still did not hold main to all of item 104, as its header, the main line above, Fix (1) above, RESUME's
    item 104 line and three pushed commits said (a400b11 "needs all of item 104", 07eb039 "each logged decision sampled on main's
    page", 7b1afef "samples the rest of item 104"): five main pages built from main's (skep104n/mkmut.mjs, from sha1 f7f4613b), each
    missing one logged rule, passed it as main did (`OK (19 checks)`): nopark (rwPark returns at once: the views' art stays in while a
    site shows: decision 9), gfspend (rwGo spends the graffiti's mark too: decision 5), noprint (print no longer hides the arch and the
    art: decision 11), friendmedal (rwCheer gives each friend a medal: decision 2) and glumok (rwGlum false: Marc at a win with his flat
    tyre and frown). The skeptic offered two fixes (samples on main, or words naming only what is sampled); both are taken. Main's
    page now has a case or more of each of the build's decisions 1-13 and of 19 of the 22 choices for Mark (QUEUE_LOG's list), not
    every case of each, and the words say that and no more. Added, each read from main's own page (its app code is inside one closure,
    so the test reads its DOM, its storage and window.FW only: the backup is the file Download a backup saves, the troubleshooting copy
    what Copy for troubleshooting hands the clipboard, item 100's crew worked out from its rule, the holiday look read from Plan's
    #planSky):
    - choice 1: a 2nd in gender ("#2 of 600 gender 5:16:40") and a 1st overall ("#1 of 900 overall 5:18:20") win; a podium with no
      time has no site.
    - choice 5 (decision 2): each friend drawn as FW.friend(i, the cheer) draws them (rwCheer's rule written out in the test), no medal
      of their own and none Coach Ashley (FW.ashley), at 390 and 1280 px and at the three imported sites (the restored backup's race,
      Oct 11, has friend 3, who wears a medal of their own); a win on Oct 5 (Marc among the date's first two): he is not there, the
      next of the five stands in, no flat tyre or frown drawn. [Skeptic 3: the cheer's face never bit on main then (no friend with a
      face of their own to change stood in a sampled crew); since its fix a win on Sep 26 has friend 4's straight face a grin; a frown
      and brows are Marc's alone, never at a win: Fix (skeptic 3) below.] [Skeptic 4: so is the flat tyre, never reached on main
      either: Fix (skeptic 4) below.]
    - choice 6 (decisions 7 and 8): on Dec 24 (winter on Plan) and on the race's own date (race-day), the site's fred exactly
      FW.bird({champ:true}) and the rider FW.riderOutfit(the default rider, [], {medal, both arms up}); no Ashley, no scene cut [skeptic
      3: not so then: the Ashley there was the class count, which cannot see FW.ashley, and no scene or crew was looked at on those
      dates; since its fix each friend's drawing, the scene and the arch's contents are checked there too: Fix (skeptic 3) below].
    - choice 7 (decision 12): a backup made after the site played carries nothing of the mark (its key, its start, the spent time);
      the troubleshooting copy is the same as before the play (its times aside). [Skeptic 3: the backup was a word search then (the
      key's name, a start under "since", the spent time), and two backups carrying the mark passed it; since its fix it is by value
      and before and after: Fix (skeptic 3) below.] [Skeptic 4: by value then for the start's two spellings only (ISO to the second,
      ms): every device compared began its mark on Jan 1, so the comparison could not see the start, and a backup carrying it as
      seconds and a copy carrying its day passed; since its fix the other device's mark begins on Feb 1 and each time set aside is
      read back: Fix (skeptic 4) below.] [Skeptic 5: the comparison still set aside every time by its shape, so the start's day in
      such a shape (ms, ISO, the date string) passed; since its fix only the backup's and the copy's own times are set aside, by
      place: Fix (skeptic 5) below.] [Skeptic 6: and those places took more than main writes there, so the start's day and a spent
      time still passed inside them; since its fix each, whole, is the page's own spelling: Fix (skeptic 6) below.]
    - choice 8: at 320 x 568 and 200% the site under the fold does not move and keeps its mark until it is scrolled to, then plays.
    - choice 9: kitr2 (old) edited into a win by hand (AG place 2): "#2 of 44 AG 2:28:20", still, still old.
    - choice 10: a 2019 race made and saved after the mark began plays once.
    - choices 11-13: a spreadsheet Replace (source csv), a races file and a full backup restored (the graffiti marked too): still.
    - choice 14: a race to come in a races file on an empty device: its results typed in later play its site once ("PR · #2 of 40 AG
      4:58:20", nothing on Ready, Freddy), still after.
    - choice 15's rule without sync: a race saved before the mark began (from Oct 1) is old at its first showing.
    - choice 17 (decision 5): the site played first (over Plan) leaves the graffiti's mark, and the Races tab then plays the graffiti;
      the graffiti played first leaves the site's, and See race plays the site.
    - choice 18 (decision 6): the run's side: no graphite with the detail open, the crew there.
    - choice 19 (decision 9): Plan's art parked while the site shows (none drawn), back as it was on Back.
    - choice 20: on the computer layout 1-5 and / switch no tab behind the open detail.
    - decision 2's loops: at most 30 running at 1280 px (as q104 motion); decision 10: no figure when the row's click returns; every
      figure paused while the page is hidden (104.3); decision 11: print and forced colours (the arch and the art out, the banner's
      words, an edge in forced colours); decision 13: each figure an svg with xmlns; no confetti (nothing under the arch but its
      figures).
    Not on main: choice 16 (the account's data taken at sign-in keeps the mark) and choice 15's sync, which need a signed-in device pair
    (q104 devices); choices 21 and 22 (item 1's graffiti holes; the medal on a coral kit and under v9's head covering): nothing of
    item 104's to see. Every other case of each rule stays in q104's other sections, which runkit runs on each later item's page. The
    q104 header, the main line above and Fix (1) above (in brackets) and RESUME now say this. The three commits' words overstate main's
    coverage as it was then; they are pushed and stay as they are (no force push): this note is the correction.
    Runs (logs, run3.sh and runs3.txt in probe104/merge/r3/; probes in r3/probe/): `Q104_ONLY=main node q104.test.mjs NEW NEW` `OK: item
    104: Races, the race-site win (36 checks)` (97 s; 19 before); with ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races,
    the race-site win (3 checks)`; `Q104_ONLY=cache,trigger,main node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (51
    checks)` (114 s); q104 whole on main's page, as runkit runs it (`node q104.test.mjs NEW NEW`), `OK: item 104: Races, the race-site
    win (276 checks)` (536 s, under KIT_TIMEOUT's 1500). Mutant main pages (q104 main with each as main), each FAIL: the skeptic's five
    (skep104n/mut-*): nopark `FAIL 1` (Plan's art kept), gfspend `FAIL 1` (the two once-marks), noprint `FAIL 1` (print), friendmedal
    `FAIL 3` (the friends' drawings at 390 and 1280 px and the imported sites) and glumok `FAIL 1` (Oct 5); 23 of mut104's mutants built
    on main's page (`DRY=1 MUT_SRC=../../fred/null.html MUT_BASE=../../probe104/merge/r3/m104 node mut104.mjs <names>`), one or more for
    each new sample: ashley `FAIL 3`, backup `FAIL 1`, confetti `FAIL 2`, csvreplace `FAIL 1`, dbgmark `FAIL 1`, fileall `FAIL 1`,
    firstrender `FAIL 1`, foldspend `FAIL 1`, forced `FAIL 1`, gfshared `FAIL 9`, glum `FAIL 1`, holiday `FAIL 2`, jsonmark `FAIL 1`,
    keys `FAIL 1`, loops `FAIL 1` (34 running), medal `FAIL 1` (friend 3 at the restored race), noplace `FAIL 1`, notime `FAIL 1`,
    noxmlns `FAIL 1`, restoremark `FAIL 1`, runcrew `FAIL 1`, since `FAIL 1` and unpark `FAIL 1`; the 20 earlier again: the first
    skeptic's (skep104m/mut-*) noplace `FAIL 7`, wide2 `FAIL 2`, nooffmark `FAIL 2`, keyonly `FAIL 23`, nocss `FAIL 7` and banhidden
    `FAIL 1`, crewon `FAIL 1`, and the 13: nosite `FAIL 23`, nodraw `FAIL 27`, noban `FAIL 13`, nomark `FAIL 7`, noarch `FAIL 2`, nofred
    `FAIL 26`, nocrew `FAIL 25`, nonwin `FAIL 2`, csvplays `FAIL 1`, noold `FAIL 3`, noclose `FAIL 1`, build127 `FAIL 1` and cssonly
    `FAIL 24`. Three of the first draft's samples could not have failed a mutant (seen by reading the mutants and two probes before
    these runs, not by a run), so they were made exact first: Coach Ashley looked for by class (FW.ashley's svg is fw-person-svg, as
    every person's: r3/probe/ashley.mjs), now each friend's drawing against FW.friend's; the friends' own medals looked for only on
    kitr7's crew, none of whom wears one (friends 3 and 14 do: r3/probe/friends.mjs), now at the restored race too (friend 3); and the
    troubleshooting copy searched for the mark's words (dbgmark adds a list of played race ids, none of them), now the copy before and
    after the play compared. Nothing loosened; no app change; main's page not rebuilt (the fix is in the kit only).
  - Fix (skeptic 3, Dec 9): four findings, all real (two of them nits), none rejected.
    (1) The backup sample on main was a word search, though the header, its check's words and choice 7 above said a backup made after
    the play carries nothing of the mark: it looked for the key's name, a start under the key "since" and the spent time, so two
    main pages built from main's (skep104o3/mkmut.mjs, from sha1 f7f4613b) whose backups carry the mark passed q104 main as main did
    (`OK (36 checks)`): bkplayed (the backup lists the races played here: sitesPlayed ["kitr7"]) and bkstart (the mark's start under
    a name of its own: siteFrom). The skeptic's fix is taken, both ways. The first device's search now looks for the start and the
    spent time by value under any key (markIn: the start to the second and as ms, the spent time whole and as ms, since a race's own
    save can fall in the same second as it); its old words stay in it. And a new sample by value: on a device whose mark holds kitr6
    and kitr7 old, their two showings save their wins (still), so later showings save nothing; then, on a device with those races
    whose mark began Jan 1, a backup (the file Download a backup saves) and the troubleshooting copy (the text it hands the
    clipboard) made before kitr7 plays, after it plays and after kitr6 lands still under Reduce Motion are the same, their times
    aside, and the same as the first device's (every finished race old there, so a list of the races marked old differs); none of
    the eight holds the mark's start or either spent time, whole or as ms. On main's page all eight are the same and nothing is found
    (r4/probe/backup.mjs first, then the check).
    (2) The holiday sample said "no Coach Ashley", and choice 6 above "no Ashley, no scene cut", but on Dec 24 and the race's own date
    the test counted [class*="ashley"] only, which cannot see FW.ashley's drawing (an fw-person-svg, as every person's: Fix (a second
    skeptic) above found it), and looked at neither the crew nor a scene there; decashley (in December the crew drawn as FW.ashley)
    passed. Now on both dates each friend's drawing is checked against FW.friend's with the cheer (mCrew: none FW.ashley's), and no
    scene cut and nothing under the arch but its four figures, as at 390 px on Oct 29; the class count stays.
    (3, a nit) The cheer's face rule (a straight face or a frown grins, no knitted brows) never bit on main: friend 4 alone has a
    straight face of their own (r4/probe/friends.mjs, FW.FRIENDS on main's page), and no sampled crew held friend 4; a frown and brows
    are Marc's alone (friend 10), who never stands at a win (rwGlum). Added to the choice 1 device: a win on Sep 26 (a 70.3 in 5:50:00,
    AG 3 of 170, slower than every race there, so no PR moves; the date's first two friends 3 and 4): `#3 of 170 AG 5:50:00`, each
    friend their own drawing, cheering, friend 4's straight face a grin, friend 3's own medal off; the page's FW.FRIENDS read to show
    friend 4's own mouth is flat and that FW draws the grin differently. The frown and the brows stay the rule written out, never
    reached on main: mCrew's comment and the header say so. [Skeptic 4: the flat tyre too, which they left out: Fix (skeptic 4)
    below.]
    (4, a nit) Comment lines the second fix added in q104.test.mjs ran past 140 characters (the header's 147, the dbgCopy comment's
    153, the decision 9 comment's 147 and a dozen of 141-145). Every comment line in the main section and in the header's main part
    is now 140 or under; the header's lines from before the merge are left as they were.
    The words put right: the q104 header (the backup line, a list of the fix's samples, the frown and brows among what is not on main),
    the first device's check ("names none of it (its key; its start and the race's spent time by value, under any key)"), the holiday
    check, choices 5, 6 and 7 above (in brackets) and RESUME. [Skeptic 4: the header's backup line, that check's words, choice 7
    and RESUME still said no start of any spelling, which the two spellings and one start could not hold to: Fix (skeptic 4)
    below.] Runs (logs, run4.sh, runs4.txt and mkmut4.mjs in probe104/merge/r4/;
    probes in r4/probe/): `Q104_ONLY=main node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (38 checks)` (111 s; 36
    before); with ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races, the race-site win (3 checks)`;
    `Q104_ONLY=cache,trigger,main node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (53 checks)` (127 s); q104 whole
    on main's page, as runkit runs it, `OK: item 104: Races, the race-site win (278 checks)` (548 s, under KIT_TIMEOUT's 1500).
    Mutant main pages (q104 main with each as main), each FAIL: the skeptic's four (skep104o3/mut-*): bkplayed `FAIL 1` (the backup
    before and after the play), bkstart `FAIL 2` (the first device's search and the new sample), decashley `FAIL 1` (Dec 24) and
    cheerface `FAIL 1` (Sep 26); six of the fix's own (r4/mkmut4.mjs, from sha1 f7f4613b): bkold (the backup lists the races marked
    old here: the same before and after a play, so only the other device's backup tells it) `FAIL 1`, bkms (the start as ms) `FAIL 2`,
    dbgsince (the troubleshooting copy carrying the start under a name of its own) `FAIL 1`, holfriend (with Plan's winter or
    race-day look the crew in their own pose) `FAIL 2`, holcoach (with either look Coach Ashley under the arch in a box of her own)
    `FAIL 2` and flatsmile (a straight face smiles, FW's plain mouth) `FAIL 1`. The earlier mutants were not run again: the fix adds
    checks and adds to two, takes nothing out and makes nothing easier. Nothing loosened; no app change; main's page not rebuilt (the
    fix is in the kit only).
  - Fix (skeptic 4, Dec 9): two findings, both real (one a nit), none rejected.
    (1) The start of the mark was found in two spellings only, though four lines said a backup or the copy holds none of it: the
    header's backup line ("naming none of the mark (its key, its start, the spent time)"), the first device's check ("its start and
    the race's spent time by value, under any key"), choice 7 above and RESUME ("no start or spent time in them"). The lines that
    said "whole or as ms" were true as written. In the by-value sample every device compared began its mark at the same time
    (FRESH's Jan 1: the device whose mark holds every race old, and the other before and after the play), so the comparison could
    never see the start, whatever its spelling; only markIn could, and it looked for ISO to the second and ms. Two main pages built
    from main's (skep104o4/mkmut2.mjs, from sha1 f7f4613b) passed q104 main as main did (`OK (38 checks)`): bksec (the backup
    carries the start as Unix seconds, siteSec 1767225600) and dbgday (the copy carries its day, siteDay "2026-01-01"). The
    skeptic's fix taken, the way that makes the check bite: the device whose mark holds every race old now begins its mark on Feb
    1 (Y0S), not Jan 1, so its backup and copy differ from the other device's if the start is in them in any spelling the
    comparison keeps (seconds, a day), and markIn looks for its start too; the check also holds that it kept its own start. That
    alone left the same hole in the spellings the comparison sets aside as times (TT: ISO, ms, the date string): the start as the
    date string, or as ISO in Pacific time, is made <t> on every device alike and is neither of markIn's two spellings, so pages
    carrying it would still pass (bkstr and dbgzone below passed 9789cb6's q104, `OK (38 checks)`). So markIn now also reads back
    each time TT sets aside (ttAt: ISO in any zone, one with no zone as UTC and as Pacific time, ms, the date string by its GMT
    offset) and finds one at either start's second, or one holding ms at a spent time's ms. A time with no ms is not held to a
    spent time: the copy made just before kitr7 plays can fall in its second (r5/logs/probe-times.log, on main: its date string
    15:00:00 Pacific, the play's spent time 22:00:01.089Z). And the first device's search of the copy now reads it as it is
    (dbgRaw) too: it searched only the copy with its times made <t> (dbgCopy), where no time could be found. TT is built from the
    same three spellings in the same order (TTR), so what it sets aside is unchanged (checked on main's times and on each mutant's
    spelling, r5/probe/). On main's page nothing is found and every backup and copy compared is the same. What the words now say:
    no start in any spelling (one the comparison keeps differs between Jan 1 and Feb 1; one it sets aside is read back to the
    second); no spent time whole, or read back to the ms; a spent time added in any spelling changes the backup or copy between
    before and after the play. Not seen: a spent time written to the second only, in place of a time already there (the copy's
    own date string, say). [Skeptic 5: not so for the start: one in a shape TT sets aside but less precise than the second (its
    day: local midnight as ms, ISO or the date string), or with a zone TT left outside ('+0900'), read '<t>' on both devices and
    was never at either start's second, so it passed; since its fix only the backup's and the copy's own times are set aside, by
    place, each the time it was made, and that spent time to the second is seen too: Fix (skeptic 5) below.]
    (2, a nit) mCrew's comment writes the cheer out as "no brows, no flat tyre" but named only the frown and the brows as never
    reached on main. The flat tyre (flat:false) is not reached either: friend 10, Marc, alone has one (skep104o4/probe/brows.mjs, run
    again: `[[10,true,"frown",true]]`, r5/logs/probe-brows-skep.log), and he never stands at a win (rwGlum; Oct 5 samples him giving
    way, so no choice loses its case). mCrew's comment and the header's not-on-main line now name the frown, the brows and the flat
    tyre.
    The words put right: the q104 header (the backup line, skeptic 3's by-value line and what is not on main), the two checks' words
    and comments, mCrew's comment, choices 5 and 7 and Fix (skeptic 3) above (in brackets) and RESUME. Runs (logs, run5.sh, runs5.txt
    and mkmut5.mjs in probe104/merge/r5/; probes in r5/probe/): `Q104_ONLY=main node q104.test.mjs NEW NEW` `OK: item 104: Races, the
    race-site win (38 checks)` (110 s; 38 before: the fix adds to two checks, no new one; run again last on the committed file, a
    comment rewrapped after the first run began: the same); with ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races,
    the race-site win (3 checks)`; `Q104_ONLY=cache,trigger,main node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win
    (53 checks)` (127 s); q104 whole on main's page, as runkit runs it, `OK: item 104: Races, the race-site win (278 checks)` (546 s,
    under KIT_TIMEOUT's 1500). Mutant main pages
    (q104 main with each as main), each FAIL: the skeptic's two (skep104o4/mut-*): bksec `FAIL 1` (the other device's backup, siteSec
    1769904000 against 1767225600) and dbgday `FAIL 1` (its copy, "2026-02-01" against "2026-01-01"); three of the fix's own
    (r5/mkmut5.mjs, from sha1 f7f4613b), each run against 9789cb6's q104 too (r5/oldkit/q104/q104.test.mjs, `git show 9789cb6:`):
    bkstr (the backup carries the start as the date string) `FAIL 2` (both checks; 9789cb6's `OK (38 checks)`), dbgzone (the copy
    carries the start as ISO in Pacific time) `FAIL 2` (9789cb6's `OK (38 checks)`) and bkzone (the backup carries the latest spent
    time as ISO in Pacific time, to the ms) `FAIL 2` (9789cb6's `FAIL 1`, the before and after only); for bkstr and dbgzone the
    comparison is blind (every pair the same) and the read-back finds Jan 1 on one device and Feb 1 on the other. The by-value
    sample's earlier mutants again, since its other device changed: r4's bkold `FAIL 1`, bkms `FAIL 2` and dbgsince `FAIL 2` (1 at
    r4: the first device's search of the copy as it is now finds its start too), skeptic 3's bkplayed `FAIL 1` and bkstart `FAIL 2`.
    The other earlier mutants were not run again: the fix adds to two checks, takes nothing out and makes nothing easier. Nothing
    loosened; no app change; main's page not rebuilt (the fix is in the kit only).
  - Fix (skeptic 5, Dec 10): one finding, real, none rejected.
    (1) Fix (skeptic 4)'s "no start in any spelling" (its "What the words now say", RESUME, the header's by-value line, and the
    first device's check, which hands "the start spelt otherwise" to the by-value check) said more than the checks held. The
    by-value comparison set aside every time by its shape (TT: ISO, ms, the date string), so the start written less precisely
    than the second in one of those shapes (its day: local midnight as ms, as ISO or as the date string) read '<t>' on the Jan 1
    device and the Feb 1 device alike, and markIn, which reads each such time back to either start's second, never met it (local
    midnight, Dec 31 08:00Z or Jan 31 08:00Z, is neither). Four main pages built from main's (skep104o5/mkmut.mjs, from sha1
    f7f4613b) passed q104 main as main did (`OK (38 checks)`): bkdayms (the backup carries the start's day as ms), dbgdaystr (the
    copy, as the date string), dbgdayiso (the copy, as ISO) and bkbasic (the backup carries the start as
    '2026-01-01T09:00:00+0900', a zone with no colon, which TT left outside the time and ttAt read as UTC or Pacific; borderline
    against "ISO in any zone", since ISO 8601's extended form needs '+09:00', but caught now all the same). The skeptic's second
    way taken, the one that makes the check bite: the comparison now sets aside only the times the backup and the copy write
    about themselves, picked out by place (TS: the backup's "exported", the copy's head line date and its "when", the first of
    each), and only a time in TT's own shape there, so anything else in the place, or after the date on the head line, is
    compared as it is (any pair TS makes the same, TT made the same too: nothing loosened) [skeptic 6: so against the TT this fix
    widened; 46b4332's TT left a zone with no colon outside the time and compared it, and TS set it aside]. Every other time
    stays in, so the
    start in any spelling that tells Jan 1 from Feb 1 (its day or month, in any shape) differs between the two devices (B0 and
    b2, D0 and d2). The places set aside could then hide the start themselves, so each is held to the time its text was made
    (selfBad: the page's clock read just before and just after each backup and copy, MADE; to the second for the date string)
    [skeptic 6: by its instant only, not its spelling, so more could ride in the place: Fix (skeptic 6) below]:
    the start's day there fails, and so does a spent time written there, since every backup and copy after a play is made
    seconds after its spent time. kitr7 is now opened 1.1 s after b0 and d0 are made (checked: its spent time falls in a later
    second than d0's clock), so a spent time to the second in any other place differs from what that place held before the
    play. That closes Fix (skeptic 4)'s named gap (a spent time written to the second only, in place of a time already there).
    ttAt also reads a zone with no colon ('+0900'), so the first device's search finds bkbasic's start too. The first device's
    copy before and after the play is compared the same way (TS) and its backup's and copies' own times held to their making
    (selfBad). TT no longer sets anything aside in a comparison (dbgCopy is gone); TTR stays for ttAt. A cost: if main later
    writes its own time under another key, the comparison sees it change and q104 main fails there; the places are then to be
    named again, never a shape put back. What the words now say: no start in any spelling that tells Jan 1 from Feb 1; no spent
    time whole, to the ms or to the second, in any place. Not seen: a spent time to the minute or coarser in a place that held
    the time its text was made before the play (the two fall in the same minute), and a start in a spelling that cannot tell
    the two devices apart (its UTC year, or its time of day: midnight UTC on both). [Skeptic 6: "in any place" was not so for the
    three places set aside, which took any fraction digits, any zone and the zone's name, read back by the instant only; and the
    gap is any spent time coarser than the second, 10 s too, not from the minute up: Fix (skeptic 6) below.]
    The words put right: Fix (skeptic 4)'s words and choice 7 above (in brackets), the q104 header's by-value lines (skeptic 4's
    bracketed, skeptic 5's added with what is not seen), the two checks' words and comments, the helpers' comments, and RESUME.
    Runs (logs, run6.sh, runs6.txt and mkmut6.mjs in probe104/merge/r6/; the runs above runs6.txt's "restart" line used places
    that took the whole value and are not counted; probes in r6/probe/: times.mjs, every time in main's backup and copy on the
    two devices, where only "exported", the head line, "when" and the copy's wxDate (a day, the same on both) are not the races'
    own; ts.mjs, TS and selfBad on those texts): `Q104_ONLY=main node q104.test.mjs NEW NEW` `OK: item 104: Races, the
    race-site win (38 checks)` (111 s; 38 before: the fix tightens two checks, no new one; run again last on the committed
    file, comments having changed after the batch began); with ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races,
    the race-site win (3 checks)`; `Q104_ONLY=cache,trigger,main node q104.test.mjs NEW NEW` `OK: item 104: Races, the
    race-site win (53 checks)` (127 s). q104 whole not run again: the fix changes only the main section's checks and helpers no
    other section uses. Mutant main pages (q104 main with each as main), each FAIL: the skeptic's four (skep104o5/mut-*):
    bkdayms `FAIL 1` (bOld: siteDay 1769846400000 on the Feb 1 device), dbgdaystr `FAIL 1` (dOld: "Sat Jan 31 2026 00:00:00
    GMT-0800 ..."), dbgdayiso `FAIL 1` (dOld: "2026-01-31T08:00:00.000Z") and bkbasic `FAIL 2` (bOld, and the first device's
    search reads its '+0900' back to Jan 1); three of the fix's own (r6/mkmut6.mjs, from sha1 f7f4613b), each `OK (38 checks)`
    against 46b4332's q104 (r6/oldkit/q104/q104.test.mjs, `git show 46b4332:`): bkexpday (the backup's "exported" is the start's
    day as ISO) `FAIL 2` and dbgheadspent (the copy's head line date is the latest spent time, to the second) `FAIL 2`, both by
    selfBad alone (every comparison the same), and bkfirstsec (the backup carries the first spent time to the second, before
    any play the time it is made) `FAIL 1`, by b01 alone. The by-value sample's earlier mutants again, since its comparison
    changed, each with the same count as before: r4's bkold `FAIL 1`, bkms `FAIL 2`, dbgsince `FAIL 2`; r5's bkstr `FAIL 2`,
    dbgzone `FAIL 2`, bkzone `FAIL 2`; skeptic 3's bkplayed `FAIL 1`, bkstart `FAIL 2`; skeptic 4's bksec `FAIL 1`, dbgday `FAIL
    1`; and the skeptic's seven that failed 46b4332's q104 (skep104o5/mut-*): bkjst `FAIL 2`, dbgwhen `FAIL 2`, bkexpzone `FAIL
    2`, bkspentsec `FAIL 1`, sincefloor `FAIL 1`, bkkey64 `FAIL 1`, dbgheadstart `FAIL 2`. Nothing loosened; no app change;
    main's page not rebuilt (the fix is in the kit only).
  - Fix (skeptic 6, Dec 15): three findings, all real, none rejected.
    (1) The three places TS set aside (Fix (skeptic 5)) took more than main writes there: any fraction digits and any zone in
    "exported" and "when", the zone's name in the head line's date; and selfBad read only the instant, which Date.parse gives
    without the zone's name or the digits past the third, and the same for a zone of its own with the clock face moved to match.
    So the start's day and a spent time to the second passed inside a place, though the words said the start's day in any shape
    differs and no spent time in any place. Five main pages built from main's (skep104o6/mkmut.mjs, from sha1 f7f4613b) passed
    q104 main as main did (`OK (38 checks)`): dbgzoneday (the head line's "(Pacific Daylight Time, since 2026-01-01)"),
    dbgzonespent ("(Pacific Daylight Time, last 2026-10-29T22:00:03Z)"), dbgwhendigits ("when" with the start's day as more
    digits), bkexpdigits ("exported" with the spent time's Unix seconds as more digits) and bkexpbasic ("exported" in the zone
    '+0100' on the Jan 1 device, '+0200' on the Feb 1 device). Now each place is its whole value ("exported" and "when" up to
    the closing quote, the rest of the copy's head line). selfBad holds it, whole, to the page's own spelling: toISOString's of a
    moment between the page's clock just before and just after the text was made; for the head line one of the strings the
    page's own Date writes for the seconds of that span. And TS sets aside only the shape main writes: toISOString's, and the
    head line's date up to its GMT offset, the zone's name compared.
    (2) Fix (skeptic 5)'s "nothing loosened" was not so against 46b4332's q104: its TT left a zone with no colon outside the time
    and compared it, and TS set it aside in "exported" and "when"; bkexpbasic failed 46b4332's q104 (`FAIL 1`, the two devices'
    backups) and passed a5ea782's. The exact shape closes it. ttAt still reads '+0900', which only finds more.
    (3) The gap named ("a spent time to the minute or coarser") was narrower than the real one: the backup before the play and the
    play are a second or two apart on the page's clock, so any spent time coarser than the second can read the same as the time
    the text was made there before the play (bkfirst10s: the first spent time to 10 s, `OK (38 checks)`). The words now say
    that; the check is as it was (moving the clock further would only move the gap).
    What the words now say: no start in any spelling that tells Jan 1 from Feb 1, and no spent time whole, to the ms or to the
    second, in the text of the backup or the copy. Not seen, and named: a spent time coarser than the second (10 s, a minute or
    more) in a place that held the time its text was made before the play; a start as its year, its day of the month or its time
    of day alone (the same on both devices); which moment of the span between the two clock readings (some 1-25 ms) a text's own
    time names, since any of them is the page's own spelling (bkexpms below passes by it); and the backup's file name (the test
    reads its text). "ISO in any zone", where the read-back (ttAt) was told of, is Z, '+09:00' or '+0900': the words say so.
    Nothing loosened, against either (r7/probe/loosen.mjs: 608 texts with right and wrong spellings in the three places, 285,184
    pairs: none that TS makes the same now which 46b4332's TT or a5ea782's TS told apart, and no text selfBad lets by now which
    a5ea782's named).
    The words put right: choice 7 and Fix (skeptic 5) above (in brackets), the q104 header's by-value lines, the two checks' words
    and comments, the helpers' comments and RESUME. Runs (logs, run7.sh, runs7.txt and mkmut7.mjs in probe104/merge/r7/; why.mjs
    prints which comparison and which place failed; the mutants up to four at a time, main's and 2fb6e2e's pages alone):
    `Q104_ONLY=main node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (38 checks)` (111 s; 38 before: the fix
    tightens two checks, no new one; run again last on the committed file, words in three comments having changed since); with
    ../../fred/null-2fb6e2e-v127.html as main `OK: item 104: Races, the race-site win (3 checks)`; `Q104_ONLY=cache,trigger,main
    node q104.test.mjs NEW NEW` `OK: item 104: Races, the race-site win (53 checks)` (129 s). q104 whole not run again: the fix
    changes only the main section's checks and helpers no other section uses. Mutant main pages (q104 main with each as main):
    the skeptic's six that passed: dbgzoneday `FAIL 2` (dOld), dbgzonespent `FAIL 2` (d01), dbgwhendigits `FAIL 2` (d01),
    bkexpdigits `FAIL 2` (b01) and bkexpbasic `FAIL 2` (b01), each by a comparison of the by-value check and by selfBad on the
    first device, which names the place; bkfirst10s `OK (38 checks)`, in the gap now named. Three of the fix's own
    (r7/mkmut7.mjs, from sha1 f7f4613b), each `OK (38 checks)` against a5ea782's q104 (r7/oldkit/q104/q104.test.mjs,
    `git show a5ea782:`): dbgweekday (the head line's weekday is the
    start's month, "Jan Oct 29 2026 ...") `FAIL 2` and dbgheadzone (its date in the zone GMT+0100 or +0200, the start's month,
    the clock face moved to match) `FAIL 2`, both by selfBad alone (every comparison the same); and bkexpms ("exported" waits
    under 10 ms for a ms whose last digit is the start's month) `OK (38 checks)`: the gap of the moment, shown real. The skeptic's
    six that failed a5ea782's: dbgheadafter `FAIL 2` (1 before: the first device's head line is now held whole too),
    dbgwhenopen `FAIL 2`, bkdaylong `FAIL 1`, bkspentclock `FAIL 1`, sincenow `FAIL 2` and bkmarkkey `FAIL 1`, as before. The
    earlier by-value mutants, each with the same count as before: r6's bkexpday `FAIL 2`, dbgheadspent `FAIL 2`, bkfirstsec
    `FAIL 1`; skeptic 5's bkdayms `FAIL 1`, dbgdaystr `FAIL 1`, dbgdayiso `FAIL 1`, bkbasic `FAIL 2`, bkjst `FAIL 2`, dbgwhen
    `FAIL 2`, bkexpzone `FAIL 2`, bkspentsec `FAIL 1`, sincefloor `FAIL 1`, bkkey64 `FAIL 1`, dbgheadstart `FAIL 2`; r4's bkold
    `FAIL 1`, bkms `FAIL 2`, dbgsince `FAIL 2`; r5's bkstr `FAIL 2`, dbgzone `FAIL 2`, bkzone `FAIL 2`; skeptic 3's bkplayed
    `FAIL 1`, bkstart `FAIL 2`; skeptic 4's bksec `FAIL 1`, dbgday `FAIL 1`. No app change; main's page not rebuilt (the fix is
    in the kit only).

## Item 105 · Races: the share card (cache v129)

### Build
- Branch q105-share (worktree wt-q105, from main 26db949, v128); app commits cf9fd47 (the share card, cache v129, the rwCheer comment put
  right, tests/engine/sharecard.test.mjs in npm test) and cc776d7 (the button's icon grows with the text). Pushed to origin q105-share.
  Bundle v9 unchanged (both blocks byte for byte main's: q105 cache). Cache v129 (sw.js CACHE and APP_BUILD), once. fred105/null.html
  built with mknull.sh. Contact sheet: handoff/item105-share/ (PNG cards and detail shots, index.html; by probe105/looks/make.mjs).
- Decisions given (followed): 105.1 a Share button for every race whose site shows (rwWin: a PR or a place 1-3 with a finish time,
  played here, still or imported), its label only, a 44 px target, never over the arch, the banner or the figures, item 104's site
  keeping its place and size, print hiding it, forced colours keeping it a button with an edge; the card a square PNG drawn from rwFig
  through FW.plain into an <img> and onto a canvas (no html2canvas, no library, no network, no foreignObject), the rider (Your rider,
  else the default) with the medal and fred with his champagne, the race's name and time as canvas text in the app's font, no crew, no
  Coach Ashley, no holiday look, no confetti, red only coral, AA text, long names wrapped or shrunk and never clipped; navigator.share
  with the file where canShare takes it, else a download; a cancel shows nothing; nothing drawn before the tap, nothing put in the page,
  once-mark and motion unchanged, fred once on screen; nothing new saved, synced or reported; the budgets.
- The bundle check's facts (followed): FW.plain is not idempotent (called once, on a fresh rwFig string, then sized: width and height
  written on the plained root, so the <img> rasters at the box's own size); the medal's coral ribbon is invisible on a coral kit and a
  Covered rider's head covering is drawn over the medal (v9: the design-chat asks carry over from item 104); inline SVGs in one page clash
  on ids (so each figure is its own <img>, never inlined); a preview would show fred twice (none); share is stubbed in every test
  (Chromium's headless shell has no navigator.share; WebKit's would open nothing); the tap's activation lasts about 5 s in both engines;
  WebKit under Playwright's setOffline loads no blob: URL (data: for the figures, blob: only for the download, the WebKit offline test
  aborts every request instead) [build check round 1: wrong as put: it is Playwright's WebKit offline emulation, not WebKit, and it
  fails every Blob read (FileReader, arrayBuffer, an <img> from a blob: URL), while an <a download> of a blob: URL still saves; real
  offline WebKit is not known to do this. The figures stay data: URLs, which need no Blob read]; canvas text differs by engine (tested by its words and their boxes, never by pixels); each figure
  rastered in a task of its own (no long task); in-place pixel tests are loose, so the pixel test lays the live SVGs at the card's own
  integer boxes at DPR 1.

#### My decisions (logged for Mark)
1. **Where the button sits.** Centred right under the hero (the site the hero's last part) and above the Wins card, in a row of its own
   (.sc-row): outside the hero, so the site keeps its place and size to the pixel (q105 button: the hero and #rdWin laid out exactly as
   on main's page at 390, 390/150%, 320/200%, 430/200%, the run's side and the computer layout) and nothing can lie over the figures.
   A quiet button (the app's .btn.quiet) with a share icon and the words "Share image": "Share" alone sat oddly under the Wins card's
   "Tick the lines to share" (which copies text); "image" says what the tap makes. 44 px tall, 132 px wide at least; the icon 1.25em
   (20 px at 100%, 40 at 200%). Print hides the row; forced colours give the button a 1 px ButtonText edge.
2. **The card.** 1080 x 1080 (a square every share target takes, sharp on a phone), the hero as a picture: the hero's tint
   (#E6F1F6), the race's name at the top (700 weight, 76 px down to 40, up to three lines; past that the third ends in "…": a 300-letter
   name, never a real one) [build check round 1: wrong: names were cut from about 140 letters. Now 76 px down to 40 in three lines,
   then 36 px in four, 32 px in five; whole to about 300 letters (measured: 299 whole, 310 ends in "…")], item 104's arch (fred-blue posts with navy edges, a chequered beam [build check round 1: it was one row of
   20 px squares over a 3 px strip; now two rows of 10 px squares, the site's beam at twice its size]) with its navy banner (what it won and the
   time, white: 15.3:1; the label's parts over the time when one line will not hold them), the rider and fred standing on the art's
   foot as the site stands them with no crew (the rider 92% of the art's height, its middle 38% across; fred 66%, 61%, in front), and a
   navy band (the race's date, white, left; "fred", white, right: the app's name, no URL). The name is #0D0D0D on the tint (17:1).
   Canvas text in the app's --font (the system font stack: no web font, so offline and with no wait). No crew: the friends are the
   date's cheering crew, other people's likenesses (consent covers the app, not a picture sent anywhere); no Coach Ashley; no holiday
   look (rwFig never dresses for a date); red only the medal's coral.
3. **The file.** fred-race-YYYY-MM-DD.png (the race's date only: never the race's name, which can be anything, nor the rider's);
   fred-race.png for a race with no date. image/png, about 170-230 KB [build check round 2: was "about 150-180 KB"; 175-227 KB
   measured in Chromium, a long name's the most]. share() gets the file only (no title, no text: some targets send
   text as a message of its own or drop the image for it; the card says it all).
4. **When it is made.** On the tap, never before (nothing of it in the detail's first render, nothing while the site plays), and kept
   while the detail stays open for the same race, words and rider (a second tap shares at once). Measured: Chromium 14-25 ms at 1x and
   75-143 ms at 6x (median 87 ms), WebKit 19-29 ms; no long task over 50 ms (each figure rastered in a task of its own); the click to
   share() 36-38 ms at 1x, 131-165 ms at 6x: well inside the tap's 5 s activation in both engines, so share() is called straight from
   the tap's own chain, with no second tap and no prompt. A tap while one is made or the sheet is open does nothing; closing the detail
   lets the card go (scClose).
5. **Errors.** A cancelled sheet (AbortError) shows nothing. Any other refusal (NotAllowedError past the activation, a target that will
   not take a file, canShare false, no navigator.share: Firefox, Chrome on Linux, the headless shell) downloads the PNG instead (an <a
   download> with a blob: URL, revoked 10 s after). A card that could not be made (the art failed to load) toasts "The card could not be
   made"; nothing else is shown.
6. **Offline.** Nothing the card needs is fetched: the figures come from the bundle in the page, the font is the system's. Checked
   with the app served by its own service worker and the context offline (Chromium) and with every request aborted (WebKit).
7. **Nothing saved, synced or reported.** No new key, no field on the race, nothing in a backup or the troubleshooting copy. The
   privacy note needs no line: the card leaves the device only by the rider's own share or download, like a screenshot. docs/LEGAL.md
   needs none either: no friend is drawn on the card.
8. **The rider in the card.** q99's private check names the functions that may read the rider; item 105 adds two: scMake (draws the
   race site's rider, as rwDraw) and scTap (keeps the card for the rider it drew). The rider leaves the device only as the picture the
   rider shares. q99's scan now reads an async function as its own (it took scMake's and scTap's code as the function before them).
9. **The run's side and the computer layout.** The card is the race's, not the plan's: the same bytes on the run's side, on the
   computer layout, at 320 px / 200%, with Show the crew off, Reduce Motion off, Animate the world off, on Dec 24 and on the race's date.

#### The kit (kit_base 46b4332)
- lib/screens.mjs: five screens, each needing the button's rule (css:.sc-btn: skipped on main and before item 105), over the races seed
  with kitr6 and kitr7 played already on this device (RW_DONE2: still): race-share-pr (kitr7), race-share-place (kitr6), race-share-run
  (the run's side), race-share-320-200 (kitr6, 320 px, 200% text), desktop-race-share (the computer layout); share105 opens the detail
  (race104) and scrolls the button on screen under the site. Each shot read (probe105/screens/shots.mjs): the button under the whole
  site, seen, inside the screen; all five skipped on main.
- q105/q105.test.mjs (q104's style: a hooked copy of the page, scMake and fwMount counted, navigator.share and canShare stubbed in
  every page): sections cache, button, card, pixels, share, offline, motion, budgets, copy, main; 62 checks. q105/mut105.mjs: 47 mutants
  (probe105/mut105-<name>/), every one FAIL (the log: probe105/w/mut105.log). Two were not caught at first and the test was made
  stronger: an explanation line put in the button's row (titles only now strips the button alone, not its row) and a share that draws
  the detail again (the settled tap now must mount nothing). An earlier "replay" mutant (fwm-go added by hand) was dropped as
  equivalent: fwMount's own dressing takes the class off at once.
- tools/runkit.sh: q105 after q104 (the loop already sorts by item number; its comments now say so). q97: LATER item 105 (no spot;
  scMake may read FW: FW.plain, FW.box). q99: the private check allows scMake and scTap (decision 8) and reads an async function as its
  own. layout: the two race-detail entries known on main (the Wins tick boxes at 100%, the top bar at 320 px / 200%) cover the Share
  screens too: the same detail scrolled to the button, the Wins card under it; nothing about the button fails. q104 unchanged.
- tests/engine/sharecard.test.mjs (app): 6 tests (which races get the button, the file's name, the words, wrapping with emoji and the
  banner's parts, the layout, the card's PNG and boxes).

#### Runs (fred105 at cc776d7, main's page fred/null.html 26db949 second; one at a time; probe105/kit105/runs/)
- q105 OK (62 checks, 228 s). q104 OK (278 checks, 549 s). q97 OK (128). q99 OK (8650, 965 s). q100 OK (388). q101 OK (428). q103 OK
  (262, 861 s). npm test: 1873 tests, 1826 pass, 0 fail, 47 todo. smoke OK (14). inventory OK (nothing removed, no new duplicate ids
  or nameless controls). contrast OK on the 5 new screens (36 checks). layout 320 and 390 OK on the new screens (after the known-on-main
  entries above; before them: the two known race-detail failures, nothing of the button). motion OK on the new screens (27 checks).
  budgets OK alone on the new screens (62 checks; at most 1,200 FW nodes, 50 ms an insert at 6x). mut105: 47 of 47 FAIL (45 on the first run, explain and redraw after the two fixes; the fixes only add to checks).
- Measured in q105: the card at 6x a median of 87 ms (75-143), its longest task 0 ms; the click to share() 37 ms at 1x, 131 ms at 6x
  (Chromium), 36 ms (WebKit); the pixel test 0.11-0.20% of the figures' pixels over 16 (0.35% allowed), max 53-59 (110 allowed).

#### Mark's phone steps
1. iPhone, the installed app (Safari): Races, a race with a PR (the arch shows). Under the site, "Share image". Tap it: the share sheet
   opens at once with one square image (fred-race-<date>.png). Save Image: Photos has a 1080 x 1080 card with the race's name, the
   banner as on the site, your rider with the medal and fred with his champagne, the date and "fred" in the band. Check the text is
   the iPhone's own font and reads well.
2. Tap Share image again and close the sheet without choosing: nothing else happens (no message, no download). Tap again: the sheet
   opens straight away.
3. Send it in Messages to yourself: one image, no extra text message.
4. Airplane mode on, the app opened from the home screen: the same race, Share image, Save Image: it works.
5. A podium race (a place 1-3) and a race with no win: the first has the button, the second none. A very long race name wraps on the
   card, never cut at the edge.
6. Android, Chrome: the same, through Android's share sheet. On a computer: Safari on the Mac opens its share menu; Chrome or Firefox
   on a PC (no file sharing) download fred-race-<date>.png instead.
7. Settings, Your rider built: the card shows that rider. Larger Text (200%): the button grows and stays whole under the site.

#### For the design chat
- Ask 1 (from item 104, still open): the medal's coral ribbon disappears on a coral kit (no ink edge in v9); the card shows it as the
  site does.
- Ask 2 (from item 104, still open): a Covered rider's head covering is drawn over the medal (the card shows it as the site does).
- Ask 3 (new, optional): FW.plain idempotent, or a note that it must be called once (a second call breaks the drawing's colours).
- Ask 4 (new): the card's look (the hero as a picture: tint, arch, banner, the rider and fred, a navy band with the date and "fred")
  was decided here with no design of its own; a designed card (a frame, the app's mark) would replace scMake's drawing only.

#### Not done / differs
- Nothing of 105.1 left out. Item 106: nothing built.
- Run theme: the race detail has no run theme of its own on main (the hero is the same on both sides), so the card is the same bytes
  on both; no run version of the card was made.
- The QA's real-device steps are Mark's (above); share sheets are stubbed in every test (no engine here opens a real one).

### Build check round 1 (Dec 10)
Twelve findings from the acceptance checkers: ten real (each fixed and now caught by q105, a mutant for each in mut105), two of them
needing an app change only for the look (1, 2), one an app change and a check (3), one a comment and a fact (4); none rejected. App
commit 8aa6a8b on q105-share (cache v129 kept; bundle v9 unchanged). Each finding reproduced first (the checkers' probes and pages in
probe105/check1-*, mine in probe105/r1/); the new checks run on round 0's page (probe105/r1/old/null.html, cc776d7) fail where it was
wrong (card: the look, the beam, the long names; the console warning: probe105/r1/old-card.log).
1. **Long names cut at about 140 letters (real).** scWrap now takes [size, lines] pairs: 76 px down to 40 in three lines, then 36 px in
   four, 32 px in five; the art (the space under the banner) gives way, the figures standing as before at 92% and 66% of it. Measured
   on the card (probe105/r1/names.mjs, the system font in headless Chromium): 84 letters 60 px in three lines, 138 at 40 px, 160 at
   36 px, 198 at 36 px in four lines, 239 at 32 px, 256-299 at 32 px in five lines, all whole; 310 and past end in "…" (the cut moved
   from about 140 to about 300 letters: no real race name is that long). Decision 2's "300-letter" line was wrong for round 0 and is
   bracketed. q105 card: names of 91, 159 and 284 letters whole, inside the card, each line above the beam and the banner, nothing
   painted over it; sharecard.test.mjs: names of 160-400 letters (whole to 290, then five lines ending "…"), every line above the beam
   and the banner. Mutants longcut (round 0's sizes) and oneline FAIL.
2. **The beam one row of squares (real).** Now the site's beam at twice its size: a navy 26 px bar, white 10 px squares in two rows
   (white first, as the site's conic tile), its 3 px navy outline. q105 card: the paints include that bar and the squares in two rows,
   and the PNG's pixels across the beam either side of the banner are a two-row chequer (top and bottom opposite, alternating along
   it). Mutant beam20 (round 0's beam) FAILs 3. Contact sheet regenerated.
3. **Chromium's readback warning (real).** scMake's canvas is getContext('2d', {willReadFrequently:true}) (a one-off CPU canvas, read
   back once per figure to raster it in its own task). Chromium's PNG unchanged; WebKit's bytes changed and the pixel test passes
   (WebKit 0% over 16, max 0: its canvas and its page now raster the SVG alike; Chromium 0.11% over 16, max 59). The card at 6x: a
   median of 91 ms (76-144), its longest task 0 ms; the click to share() 39 ms (1x), 130 ms (6x), 36 ms (WebKit). q105 now fails on
   any console warning in its pages; mutant readback FAILs.
4. **The scImg comment and the offline fact (real, words only).** Both now say it is Playwright's WebKit offline emulation, which fails
   every Blob read (FileReader, arrayBuffer, an <img> from a blob: URL) while an <a download> of a blob: URL still saves; real offline
   WebKit is not known to. q105 offline adds WebKit with the app's own service worker and setOffline (the open app: Playwright's WebKit
   cannot load a page offline): the card shared (the File checked by name, type and size, its bytes unreadable there) and downloaded
   (a 1080 px PNG), nothing fetched. Not a fault in the app, so no mutant.
5. **Text contrast never checked (real).** The stub now reads, for each word drawn on the card, the pixels under its box (measureText's)
   just before it is drawn: at most 2% of them under 4.5:1 against the word's colour. 4.5:1 for every word, the big ones too: the card
   is seen scaled down (on a 375 px screen its 34 px date is about 12 px). Measured: the name 17:1, the banner and the band 15.3:1.
   Mutants hidetime and lowname FAIL.
6. **The pixel test's boxes from scMake (real).** The boxes now come from the logged choice alone: the art from 12 px under the banner
   (the one navy fill the card paints) to the band (its navy foot rect), the rider 92% of it and 38% across, fred 66% and 61%, each
   figure's aspect FW.box's of a fresh rwFig. The card section requires the drawImage boxes within 1 px of them; the pixel test lays
   the live SVGs there and requires scMake's own within 1 px. Mutants scale75 and moved2 FAIL the pixel test alone (24% and 57% of
   pixels over 16, every engine and rider), scale75c and moved2c the card section.
7. **A long name hidden under the banner (real).** Each word's box is read again at toBlob: at most 1% of it changed since it was
   drawn (no later paint over it); long names' lines must sit above the beam and the banner. Mutant undername FAILs (and the engine
   test's layout check fails on it too).
8. **Dark red passes (real).** The PNG outside the figures may hold no saturated red of any shade (hue within 15 degrees of red,
   saturation over .5; 20 edge pixels allowed); every paint and word is in the card's five colours (#E6F1F6, #0D0D0D, #179BCC,
   #1C2440, white). Mutant darkred FAILs 6.
9. **A card kept in IndexedDB passes (real).** The copy check now compares every IndexedDB database with each store's key count,
   Cache Storage and sessionStorage too, before and after a share and a download. Mutant idb FAILs.
10. **Confetti or no arch passes (real).** The stub records every paint on the card (fillRect, strokeRect, fill, stroke: colour,
   transform, alpha, the rect): it must be the decided look and nothing else (the tint; two fred-blue posts 4% in, 18 px, navy edges,
   from the beam to the band; the beam bar, its squares and outline; the one banner; the band), every paint untransformed, opaque and
   in the five colours. Mutants confetti, noarch and bluebits (square fred-blue bits, in the card's own colours) FAIL.
11. **The font check lets a web font in (real).** The words' family must now be the app's --font exactly as a canvas spells it back
   (Chromium's canvas names BlinkMacSystemFont system-ui: why round 0 let any stack with system-ui through), the same number of
   families, nothing before them. Mutant marker FAILs.
12. **The failed make never tried (real).** q105 share: FW.plain fails once: exactly one toast "The card could not be made" (toast()
   counted in the hooked copy), no share, no download, the button not left busy; the next tap makes and shares. Mutant notoast FAILs.

#### Runs (fred105 at 8aa6a8b, sha1 3a429188; main's page fred/null.html 26db949 second; one at a time; probe105/r1/runs/)
- q105 OK (69 checks, 239 s; was 62: the card's look, contrast and cover, the beam, the long names, the failed make, WebKit offline
  through the service worker, the console warnings). q104 OK (278, 549 s). q97 OK (128). q99 OK (8650, 964 s). q100 OK (388). q101 OK
  (428). q103 OK (262, 873 s). npm test: 1873 tests, 1826 pass, 0 fail, 47 todo (sharecard.test.mjs 6 of 6). smoke OK (14). inventory
  OK (7). contrast OK on the 5 Share screens (36). layout 320 and 390 OK on them. motion OK on them (27). budgets OK alone on them (62
  checks, 267 s). mut105: 64 of 64 FAIL (the 47 of round 0 again, oneline rewritten for scWrap's pairs, and 17 new: longcut, beam20,
  readback, hidetime, lowname, undername, darkred, confetti, bluebits, noarch, marker, scale75c, moved2c, notoast, idb, scale75,
  moved2; probe105/w/mut105.log under "build check round 1"). The engine test fails on undername and longcut (5 of 6 pass).
- Contact sheet regenerated (handoff/item105-share/): the beam in two rows on every card, and a new card-longest.png (a 275-letter
  name, five lines at 32 px, whole).
- Kit: q105/q105.test.mjs (the stub's deep paint and word hooks, the five colours, the expected boxes, the pixel test at them, the
  WebKit service-worker offline, the failed make, IndexedDB, Cache Storage and sessionStorage, the console warnings; its header says
  each), q105/mut105.mjs (17 mutants; oneline). Round 1's harness: probe105/r1/runs.sh.

### Build check round 2 (Dec 10)
Seven findings from the acceptance checkers: all real, none rejected; one a fact in these notes (1), six gaps in q105 where the app was
already right (2-7). No app change: q105-share stays at 8aa6a8b (cache v129, bundle v9 unchanged; no app commit this round). Each
reproduced first from the checkers' probes and logs (probe105/check2-tests: behave.mjs and behave2.mjs show what each mutant does,
runs/*.log q105 passing on it), then the new check run on 8aa6a8b (passes) and on the mutant, now in mut105 (fails). Round 2's runs
are in probe105/r2/ (runs.sh for q105 sections, kit.sh for the kit).
1. **Two facts (real, words only).** The contact sheet's longest name has 275 letters, not 276 (round 1's runs line and make.mjs's
   comment put right). Decision 3's size was "about 150-180 KB"; the cards measure 175-227 KB in Chromium (171 KB a place, 179 KB
   kitr7, 198 KB a 91-letter name, 227 KB the 275-letter one): now "about 170-230 KB", bracketed.
2. **The detail closed while the card is made (real, a test gap).** scTap's two guards (after scMake, and before scSend) were never
   both tested: round 0's mutant removed one, which the other covers. q105 share now taps and presses the back button in one task
   (rdClose is synchronous, so no CPU throttle is needed), shared and downloaded: one make, no share, no download, no toast, the
   button not left busy, the Races list showing; the race opened again, a tap shares (or downloads) once. Mutant closemid (both
   guards gone) FAILs 2.
3. **Only kitr7-like PRs tapped (real, a test gap).** q105 share now taps a place 1-3 (kitr6), an imported win (source csv) and an
   old PR (kitr3, its site still): each one share of a 1080 px image/png named for its own date, one make, no toast, its card's words
   the race's name, the banner's label and time as #rdWin shows them (kitr6 "#3 of 30 AG"), the date and "fred". Mutant prtap (the
   tap only for a fresh PR) FAILs.
4. **A preview by CSS passes (real, a test gap).** Two checks now. q105 share, shared and downloaded: the screen before and after the
   tap is the same, pixel for pixel (the button scrolled to the middle, focus and pointer put aside both times, no toast in either
   path). q105 share and motion: no element or ::before / ::after gains a background, border image, mask, list marker or content, and
   no img, image, source, video, object or embed gains a src, href, srcset, poster or data, naming a data: PNG, JPEG or WebP or a
   blob: URL (the page's own before the tap are set aside). Mutants bgpreview (share) and bgpreviewm (motion: the checkers' bgpreview2,
   a data: URL as the button's background) FAIL.
5. **Decision 4's key untested (real, a test gap).** q105 share: share kitr7, set settings.rider to RIDER99 with the detail open (as
   a synced rider would), tap: a second make, bytes not the first card's and equal to a fresh scMake for the new rider; then cut 60 s
   from the race's run through upsertRace, tap: made again, its bytes a fresh card's for the new time. Mutant keyid (the key the race
   id alone) FAILs.
6. **The <a download> left in the page (real, a test gap).** After every download (share: NotAllowedError, canShare false, no share,
   the headless shell, WebKit; the detail closed and opened again; offline through the service worker and with no network; copy) the
   page holds no a[download]. Mutants keepa (share) FAILs 6 and keepac (copy) FAILs.
7. **The icon's size unchecked (real, a test gap).** q105 button, at every look: the icon's box is 1.25 x the button's font size each
   way (within 1 px), and 20 px x the text scale (within 1.5 px): 20 at 390, 30 at 150%, 40 at 320 and 430 at 200%, 20 on the run's
   side and the computer layout. Mutant icon20 (round 0's fixed 20 px) FAILs 3.
Not a finding: the checkers' mirror mutant (the rider drawn flipped in its own box) already failed q105's pixel test (FAIL 4).

#### Runs (fred105 at 8aa6a8b, sha1 3a429188; main's page fred/null.html 26db949 second; one at a time; probe105/r2/)
- q105 OK (81 checks, 257 s; was 69: the icon at six looks, the screen and the page unchanged after a share and a download, the detail
  closed mid-make shared and downloaded, the three other kinds of win tapped, the key, the a[download] gone; click to share() 42 ms
  Chromium 1x, 145 ms at 6x, 30 ms WebKit; the card at 6x a median of 86 ms, longest task 0 ms). q104 OK (278, 549 s). q97 OK (128).
  q99 OK (8650, 974 s). q100 OK (388). q101 OK (428, 712 s). q103 OK (262, 864 s). npm test: 1873 tests, 1826 pass, 0 fail, 47 todo.
  smoke OK (14). inventory OK (7). contrast OK on the 5 Share screens (36). layout 320 and 390 OK on them. motion OK on them (27).
  budgets OK, run alone, on them (62 checks, 318 s). The new checks first on 8aa6a8b alone (button, share, motion: OK, 54 checks;
  r2/runs/base-bsm.log). mut105: the 8 new mutants all FAIL (closemid 2, prtap 1, bgpreview 2, bgpreviewm 1, keyid 1, keepa 6, keepac
  1, icon20 3; probe105/w/mut105.log under "build check round 2"), 72 mutants in all. The 64 of rounds 0 and 1 were not run again:
  the app is unchanged and q105 only gained checks (none loosened).
- Contact sheet not regenerated: the card and the button are unchanged (make.mjs's comment only: 275 letters).
- Kit: q105/q105.test.mjs (shown(), links(), the icon in geo, the new share and motion checks; its header says each), q105/mut105.mjs
  (8 mutants). Round 2's harnesses: probe105/r2/runs.sh (q105 sections), probe105/r2/kit.sh (the kit).

### Review round 3 (Dec 10)
Six findings from the reviewers, each with three skeptics' notes: all six reproduced and real; two app fixes (1, 2), four gaps in q105
where the app was already right (3-6). App commit 564cb80 on q105-share (part 1; cache v129 kept, bundle v9 unchanged); fred105/null.html
rebuilt (sha1 b753191e). Kit commit 1c8fa51 (q105, mut105). Each reproduced first (the reviewers' probes in probe105/rv3-share,
rv3-perf, rv3-tests and the skeptics' in probe105/rv3-verify; mine in probe105/rv3fix/), each new check run on the fixed page (passes)
and on a mutant that copies the bug (fails).
1. **Share image dead when a sync takes the win away (real, low).** With a race's detail open, a sync pull (syncApply on
   visibilitychange or online) can store a change that ends its win (kitr6 placed 9th); nothing draws the open detail again (main's
   behaviour: the banner stays stale too), and scTap's guard `!rwWin(r)` returned at once: no card, no sheet, no download, no toast.
   Fix: scTap, when the saved race no longer wins, toasts decision 5's "The card could not be made", lets any kept card go (scClose)
   and draws the detail again from the saved race (openRaceDetail: no site, no button, focus on the back button); a tap is never
   silent. Not done here (main's, for Mark if wanted): syncRender drawing an open race detail again whenever its race changes, which
   would also put right item 104's stale banner and main's dead Edit and Delete for a race a sync deleted. q105 share (shared and
   downloaded): kitr6's detail open, the race stored placed 9th (upsertRace, as a pull stores it), a tap: one toast, no make, no share,
   no download, the detail drawn again with no site and no button, not busy. Mutant deadtap (8aa6a8b's silent guard) FAILs 2; prtap
   rewritten for the new guard, FAILs.
2. **A name with no spaces froze the tap (real, low: the reviewers' medium for input no real race has).** scLines broke a unit wider
   than a line by counting down from its full length, measuring every prefix, and scWrap did it again for all 8 sizes and the cut:
   2,000 letters with no spaces took 605,902 measures and 2.3 s in Chromium, 1,000 took 5.9 s in WebKit (past the tap's ~5 s
   activation, so a phone would refuse share() and download after the freeze). Fix: the most that fits found by halving (the same k
   wherever prefix widths only grow), and scLines(U, sep, m, w, n) stops past n lines (scWrap passes each size's n, the cut's too).
   Measured (probe105/rv3fix/eq.mjs, the real canvas and --font): the same layout as 8aa6a8b for 14 of 15 names in both engines (a
   real name, 300 letters with spaces, a 200-character URL, 120 CJK, 100 emoji, 'Wm' x150, 'il' x200, K x150 to x2000, 2,000 letters
   with spaces, mixed); family emoji (joined characters, whose prefix widths do not always grow) break at other points, every line
   still fitting. K x1000 in WebKit 5,865 ms -> 12 ms; K x2000 in Chromium 2,341 ms / 605,902 measures -> 1 ms / 518. No name cap
   added (five lines at 32 px hold more than 400 narrow letters). q105 card: K x2000 in Chromium and x1000 in WebKit tapped: at most
   1,500 measures in the tap (518 and 474 measured), five lines at 32 px ending in "…" inside the card, share() inside the activation
   (44 and 53 ms after the click). Engine test: a 2,000-letter unit in a few measures a line, the line limit, the card's layout.
   Mutants countdown (8aa6a8b's break) and nolimit (halving without the limit) FAIL.
3. **strokeText and putImageData unseen (real, a test gap).** The deep stub hooked six calls by name, and the pixel test's background is
   scMake's own card, so an outlined word, confetti put as image data or a shadow passed every section. Now every function and every
   state setter on CanvasRenderingContext2D is wrapped (S.log: each call and state set on a 1080 x 1080 context, in order, with its own
   arguments; the stub's inner calls and the replay not logged): only the card's own calls (fillRect, strokeRect, fillText,
   measureText, save, restore, beginPath, roundRect, rect, clip, fill, stroke, drawImage, getImageData) and states (fillStyle,
   strokeStyle, lineWidth 3, font, textAlign, textBaseline), so no strokeText, putImageData, clearRect, shadow, filter, alpha or
   composite; and the log replayed on a fresh canvas in the same engine must be the shared PNG pixel for pixel (any mark by a route the
   log does not see differs): the card and RIDER99. Mutants strokeword, putconfetti and shadow FAIL.
4. **Every q105 page at DPR 1 (real, a test gap).** The card is the same bytes at every pixel ratio today (Chromium 179,032 B, WebKit
   166,498 B). q105 card: the same PNG at DPR 3 (an iPhone) and on the computer layout at DPR 2; share: WebKit at DPR 3 tapped, its
   card byte for byte WebKit's at DPR 1. Mutant dpr (the canvas W x round(devicePixelRatio), scaled: 3240 px on an iPhone) FAILs 3.
5. **"Closing the detail lets the card go" unchecked (real, a test gap).** q105 share (shared and downloaded): after a share, back:
   SC.f null, SC.k empty, not busy; another race's detail opened and closed; kitr7 again, a tap makes the card again (one more make)
   and shares (or downloads) the same bytes. Mutant keepclose (scClose without letting go) FAILs 2.
6. **"Revoked after 10 s" unchecked (real, a test gap).** The download checks asked only that the URL was revoked by 10.5 s. Now each
   revoke's time since the click is kept: at 9,900 ms or later (setTimeout never fires early; base about 10,040), the URL read 1 s after
   it is made still the PNG (notallowed, cannot, none, native); WebKit's canShare-false download revoked 10 s after too. Mutant revokenow
   (revoked at once) FAILs 6. The offline and copy downloads check the download itself, not its revoke.
Nothing for Mark's look: the card and the button are unchanged (the contact sheet not regenerated). For Mark: the sync follow-up in 1.

#### Runs (fred105 at 564cb80, sha1 b753191e; main's page fred/null.html 26db949 second; one at a time; probe105/rv3/kit.sh, logs in rv3/runs/)
- q105 OK (87 checks, 287 s; was 81: the log and its replay, DPR, unbroken names, the dead tap x2, the card let go x2; the click to
  share() 37 ms Chromium 1x, 132 ms at 6x, 36 ms WebKit, 37 ms WebKit DPR 3; the card at 6x a median of 78 ms, longest task 0 ms).
  q104 OK (278, 547 s). q103 OK (262, 863 s). q102 OK (347, 639 s). q101 OK (428, 712 s). q100 OK (388, 538 s). q99 OK (8650, 962 s;
  its first run hit the 2,700 s timeout with the host busy, FAIL 4 "browser has been closed", rv3/runs/q99-1.log; run again alone).
  q98a OK (253). q98b OK (49). q98c OK (21). q97 OK (128). q91 OK (324). motion OK (27). budgets: host busy, four runs (the
  gate: the owner's own apps and a Time Machine backup kept the load at 3.7-5.9): in the walk, FAIL 2 (rv3/runs/budgets-1.log): the
  five Share screens all judged (at most 4 ms a frame at 6x: costliest 1.56 ms), only the two frame self-tests not judged (reference
  1.72-2.24 ms, quiet at most 1.8); alone three times (budgets-2, -3, -4: FAIL 6, 7, 5), every failure a "host busy" line (the reference
  1.41-3.11 ms a frame next to the screens; run 4's self-tests all judged and passing); every other rule passed in all four (at most
  480 FW nodes, 20 animations running, no fwMount call over 50 ms at 6x: slowest 14.9-19.7 ms). The app's change touches neither
  fwMount nor anything a screen shows until a Share tap, so budgetsall was not run. smoke OK (14). contrast OK (36).
  layout320 OK. layout390 OK. inventory OK (7). npm test: 1874 tests, 1827 pass, 0 fail, 47 todo (sharecard.test.mjs 7 of 7).
  Syntax: every inline script of index.html parses (rv3fix/syn.mjs: OK 5), sw.js, q105.test.mjs and mut105.mjs node --check.
- mut105 (probe105/w/mut105.log under 564cb80): the 9 new FAIL (deadtap 2, countdown 1, nolimit 1, strokeword 3, putconfetti 2, shadow
  2, dpr 3, keepclose 2, revokenow 6), and again those whose code the fixes changed or moved (scTap's guard, scLines): prtap 1, twice 1,
  online 6, notoast 1, closemid 3, keyid 1, nokeep 1, oneline 2, longcut 2, undername 1; 81 mutants in all (all 81 build, DRY=1).

### Review round 4 (Dec 10)
One finding from the reviewers, with three skeptics' notes: reproduced and real, a gap in q105 (the app was already right; the skeptics
rate it low, the reviewers medium). No app change: q105-share stays at 564cb80 (cache v129, bundle v9 unchanged), fred105/null.html
not rebuilt (sha1 b753191e). Kit commit 056a057 (q105, mut105). Reproduced first: the reviewers' mutant (probe105/rv-mut-rv4-bandcut,
the band's two words drawn at y W-4 instead of L.G+38) passed q105 card with the old test, "OK ... (14 checks)"
(probe105/rv4fix/repro-bandcut-card.log), as the reviewers found for pixels and the engine test.
1. **"Each word inside the card" empty top to bottom (real, a test gap).** The stub's box() clamps each word's box to the canvas, the
   card's `inside` read only the anchor (0 <= y <= 1080) and the long names' only the clamped sum (box top + height <= 1080, always true
   for a word whose top is on the card), and contrast and cover are read on the clamped part; so the date and "fred" cut in half by the
   card's bottom edge (ink to 1091.8 and 1089.3) passed card, pixels and tests/engine/sharecard.test.mjs. Fix (q105 only): the stub keeps
   each word's ink unclamped on every pass (raw: measureText's actualBoundingBox left, top, right, bottom; box stays clamped for the pixel
   reads). One rule, `whole`: the advance inside the 40 px margins as before and the ink inside them too (1 px for rounding), top to
   bottom on the card; used by the card's words check, the long names (with their date and "fred" below the band's top) and the name
   with no spaces (now every word, not the name's lines alone). New checks: the date and "fred" each wholly on the band (ink from G, the
   navy foot rect's top, to 1080); the PNG's outer 4 px all round only the tint above G and the navy from G (within 2), so a word or mark
   cut by any edge shows on the pixels themselves even if measureText misread. A note logs the ink boxes: on the card as built the name
   60.5-868.4 x 54.2-111.3, the date 57.1-311.2 x 1028.5-1057.8, "fred" 948.9-1021.7 x 1026.2-1055.3, the band from 1004 (Chromium).
   Mutant bandcut (the reviewers' change) FAILs 5 in card: the words inside, the band, the edge (630 pixels), the long names and the
   name with no spaces. Not done: the engine test still pins scLay's numbers, not where scMake draws the band (scMake returns no word
   anchors; q105 covers it: the ink and the edge in Chromium's card, the ink in WebKit's name with no spaces).
Nothing for Mark: the card and the button are unchanged (the contact sheet not regenerated).

#### Runs (fred105 at 564cb80, sha1 b753191e; main's page fred/null.html 26db949 second; one at a time; probe105/rv4/kit.sh, logs in rv4/runs/)
- q105 OK (89 checks, 287 s; was 87: the band, the edge). q104 OK (278, 547 s). q103 OK (262, 867 s). q102 OK (347, 633 s). q101 OK
  (428, 709 s). q100 OK (388, 538 s). q99 OK (8650, 979 s). q98a OK (253). q98b OK (49). q98c OK (21). q97 OK (128). q91 OK (324).
  motion OK (27). smoke OK (14). contrast OK (36). layout320 OK. layout390 OK. inventory OK (7). npm test: 1874 tests, 1827 pass,
  0 fail, 47 todo. Syntax: q105.test.mjs and mut105.mjs node --check (the app unchanged).
- budgets: host busy, four runs (the gate needs a quiet Mac; the owner's Claude app's renderer at 96% CPU, load 3.6-6.0), every
  failure a "host busy" line or a self-test that needs a quiet host: in the walk FAIL 9 (budgets-1.log: no screen judged, the reference
  1.81-3.02 ms a frame next to the screens, quiet at most 1.8; the four self-tests not judged), alone FAIL 3 (budgets-2: 4 of 5
  screens judged, costliest 2.14 ms of 4; race-share-pr's reference 1.94/1.91), FAIL 3 (budgets-3: 3 judged, costliest 1.67 ms;
  the one-bird self-test's reference 2.59/1.81, 2.14/1.72, 1.54/1.85 next to it and 2, 1.46 alone: read as "the screen pushed it up"
  between busy and quiet), FAIL 4 (budgets-4: 1 judged, 1.27 ms; the reference 1.72-3.1). Every other rule passed in all four (at most
  480 FW nodes, 20 animations running, nothing off screen or hidden, no fwMount call over 50 ms at 6x: slowest 13.3-15.7 ms). The
  change is the kit's q105 alone (no app change), so budgetsall was not run.
- mut105 (probe105/w/mut105.log under 564cb80): bandcut FAIL 5; no app code changed, so no other mutant's source moved (82 mutants in
  all).

### Review round 5 (Dec 10)
Two findings from the reviewers, each with three skeptics' notes: both reproduced and real, none rejected. App commit aae97a1 on
q105-share (part 1; cache v129 kept, bundle v9 unchanged), fred105/null.html rebuilt (sha1 3758c8ec). Kit commit d79d98f (q105,
mut105). Fixer's probes and logs in probe105/rv5fix/ and probe105/rv5/.
1. **A word wider than the line split mid-word at 76 px (real, an app bug; the skeptics rate it low to medium).** scWrap took the first
   [size, lines] whose scLines fitted, and scLines breaks a unit wider than the line by characters, so one long word always "fitted" in
   three lines at 76 px and no smaller size was tried: "Schwarzwald-Halbmaratho" over a lone "n" (993 px against the 968 px line),
   "Triathlon-Landesmeistersc" / "haft Bayern", "Sparkassen-Jedermann-Tri" / "athlon", "IRONMAN 70.3" / "SAINT-POURÇAIN-SUR-SI" / "OULE"
   (reproduced in Chromium and WebKit with the app's own scWrap and --font: probe105/rv5-verify/wrap.mjs). Since cf9fd47, not round
   3's halving. Fix: scWrap takes the first [size, lines] that holds the name with every word whole (each word measured at that size,
   only where the lines fit); a word no size holds whole is broken by characters at the first size that holds it so (round 3's fallback
   for a name with no spaces, unchanged), then the "…" cut. Now Schwarzwald-Halbmarathon one line at 68 px, Triathlon-Landesmeisterschaft
   / Bayern at 68, Sparkassen-Jedermann-Triathlon, Hamburg-Wasser-World-Triathlon and IRONMAN 70.3 / SAINT-POURÇAIN-SUR-SIOULE at 60,
   Internationaler-Bodensee-Marathon at 52; ordinary names at 76 as before (Rennsteig-Supermarathon, Challenge / Walchsee-Kaiserwinkl).
   The measures: a name with no spaces still 518 (Chromium, 2,000 letters) and 474 (WebKit, 1,000); share() 52-55 ms after the click.
   Not done (optional in the finding): a break after a hyphen before the character break, for a hyphenated word no size holds whole
   (about 57 letters or more at 32 px); such a word still breaks by characters. Checks: tests/engine/sharecard.test.mjs, a new test (the
   shrink with a monospace measure, the character fallback, and six real names through scLay with the page's canvas and --font, every
   line whole words); q105 card, a new check: three names tapped (Schwarzwald-Halbmarathon one line at 68 px, Sparkassen-Jedermann-
   Triathlon one at 60, Triathlon-Landesmeisterschaft / Bayern at 68), drawn inside the card above the arch and the banner, and twelve
   names through the page's own scLay, every line whole words, the three ordinary ones at 76 px. Mutant midword (564cb80's first fit)
   FAILs 2 in card (this check and the long names' "whole"); the new engine test fails on 564cb80's scWrap.
2. **q105's share and canShare stand-ins took any receiver (real, a gap in q105; the app was right).** canShare was an arrow function and
   share never read `this`, so a scSend that takes them off navigator (`const {share, canShare}=navigator`) passed every section, though
   every engine refuses such a call (Chrome "Illegal invocation", WebKit "Can only call Navigator.canShare on instances of Navigator"),
   scSend's catch swallows it and every tap downloads with no sheet. Reproduced: the reviewers' mutant (probe105/rv-mut-rv5-detach)
   passed Q105_ONLY=share, "OK ... (21 checks)" (probe105/rv5fix/repro-detach-before.log). Fix (q105 only): the stand-ins throw
   TypeError('Illegal invocation') for a receiver that is not a Navigator (share's as a rejection, it being async), each refusal kept
   in S.bad; a new stub mode, thru, records WebKit's own canShare and share and calls them through with the receiver given (Playwright's
   WebKit has both; headless, share resolves with no sheet and no download). New check in share: Chromium and WebKit with the stand-ins
   and WebKit with its own: canShare true, share called once inside the tap's activation and resolved, nothing refused, no download, no
   toast. Mutants detach (both taken off navigator) FAIL 14 and detachshare (share alone, `const sh=N.share`) FAIL 15 in share. No run
   in Google Chrome (channel 'chrome'): WebKit's own share covers the real engine without a dependency on the host's Chrome.
For Mark: nothing new to decide. The contact sheet regenerated (probe105/looks/make.mjs) with one card added, card-hyphen.png
(Schwarzwald-Halbmarathon, 68 px, one line); the other cards are the same cards as before.

#### Runs (fred105 at aae97a1, sha1 3758c8ec; main's page fred/null.html 26db949 second; one at a time; probe105/rv5/kit.sh, logs in rv5/runs/)
- q105 OK (91 checks, 296 s; was 89). q104 OK (278, 549 s). q103 OK (262, 870 s). q102 OK (347, 638 s). q101 OK (428, 710 s). q100 OK
  (388, 538 s). q99 OK (8650, 986 s). q98a OK (253). q98b OK (49). q98c OK (21). q97 OK (128). q91 OK (324). motion OK (27). smoke OK
  (14). contrast OK (36). layout320 OK. layout390 OK. inventory OK (7). npm test: 1875 tests, 1828 pass, 0 fail, 47 todo. Syntax: every
  inline script of index.html parses (rv3fix/syn.mjs: OK 5), sw.js, q105.test.mjs, mut105.mjs and sharecard.test.mjs node --check.
- mut105 (probe105/w/mut105.log under aae97a1): midword FAIL 2, detach FAIL 14, detachshare FAIL 15; rerun with the stricter stand-ins
  and the new scWrap: title FAIL 1, nocanshare FAIL 3, late FAIL 2, longcut FAIL 2, countdown FAIL 1, nolimit FAIL 1 (85 mutants in
  all). No other mutant's source text moved (none patches scWrap).
- budgets: host busy in all three runs (load 6.2-8.1; the owner's Chrome, its helper and Spotify's renderer at 45-67% CPU), every
  failure a "host busy" line or a self-test that needs a quiet host: in the walk FAIL 5 (budgets-1.log: the reference 1.53-4.31 ms
  next to the five screens, quiet at most 1.8; no screen judged), alone FAIL 7 (budgets-2: the reference 1.93-2.28 at the start, the
  five screens not judged, the one-scene and one-bird self-tests read as "the screen pushed it up"), alone FAIL 7 (budgets-3:
  desktop-race-share judged, 1.64 ms a frame of 4.5; four not judged; three self-tests unjudged on the busy host, the walk()
  self-test's made-up screen read "host busy" before its insert). Every other rule passed in all three (at most 480 FW nodes, 0
  running at rest, nothing off screen or hidden, no fwMount call over 50 ms at 6x: slowest 12.2-14.7 ms). The fix touches only what
  the tap draws (scWrap) and q105, nothing fwMount, the race site or any screen shows, so budgetsall was not run. The gate needs a
  quiet Mac.

### Review round 6 (Dec 10)
One finding from the reviewers, with three skeptics' notes: reproduced and real, none rejected. App commit 3b6c1d7 on q105-share (part
1; cache v129 kept, bundle v9 unchanged), fred105/null.html rebuilt (sha1 ffef3071). Kit commit f608a73 (q105, mut105). Fixer's probes
and logs in probe105/rv6fix/ and probe105/rv6/.
1. **A Japanese or Chinese name shrunk onto one small line (real, an app bug and a regression from round 5; the skeptics rate it low
   to medium).** Round 5's scWrap kept every word whole, a word being what lies between spaces, so a Japanese or Chinese name (written
   with no spaces) was one "word": the name shrank until it fitted one 968 px line. Reproduced with the page's own scLay, the card's
   canvas and --font (probe105/rv6fix/lay.mjs), Chromium / WebKit: 全日本トライアスロン宮古島大会 (15 characters) 68 / 60 px one line,
   第40回全日本トライアスロン皆生大会 (18) 52, アイアンマン70.3セントレア知多半島ジャパン (23) 46, a Chinese name of 23 46 / 40, 25
   characters 40, 30 characters 32 px (under the band's 34 px date), 32 characters back to 76 px in three lines; at 564cb80 every one
   76 px in two or three lines. Latin names, a Korean name (it has spaces) and a Thai one unaffected. Fix: scWrap's whole-word test
   leaves out any unit with Han, Hiragana or Katakana (`cjk.test(u) || M(u)<=w`): such a run breaks between characters at the largest
   size whose lines fit, as before round 5 and as the detail's h1 breaks it; every name above now 76 px in two or three lines in both
   engines ("第40回 全日本…" with its space 76 px in three). Latin compound words keep round 5's shrink (Schwarzwald-Halbmarathon 68 px
   one line, Triathlon-Landesmeisterschaft / Bayern 68). Thai left out on purpose: it has no spaces but never breaks between any two
   letters, so keeping it whole (52 px one line) is the better of the two; Hangul needs nothing. Not done (optional in the notes):
   Intl.Segmenter word breaks. Checks: tests/engine/sharecard.test.mjs, a new test (a monospace CJK name by characters at 40 px, not
   whole at 20; a Latin word still whole; six real Japanese and Chinese names at 76 px in two or three lines, every character in order;
   the prefixes of a 47-character name never larger as they grow, 76 px to 30 characters), fails on aae97a1's scWrap; q105 card, a new
   check: two names tapped (the Japanese of 18 characters and the Chinese of 23, each 76 px in two lines, inside the card, clear of the
   arch and the banner), the same six names and prefixes through the page's own scLay; the long names' "whole" joins a CJK name's lines
   with nothing. Mutant cjkwhole (aae97a1's every() test) FAILs 1 in card; midword's source text follows the new line and still FAILs 2.
For Mark: nothing new to decide. The contact sheet regenerated (probe105/looks/make.mjs) with one card added, card-cjk.png
(第40回全日本トライアスロン皆生大会, 76 px in two lines); the other cards are drawn by the same code as before.

#### Runs (fred105 at 3b6c1d7, sha1 ffef3071; main's page fred/null.html 26db949 second; one at a time; probe105/rv6/kit.sh, logs in rv6/runs/)
- q105 OK (92 checks, 296 s; was 91). q104 OK (278, 548 s). q103 OK (262, 869 s). q102 OK (347, 637 s). q101 OK (428, 712 s). q100 OK
  (388, 538 s). q99 OK (8650, 976 s). q98a OK (253). q98b OK (49). q98c OK (21). q97 OK (128). q91 OK (324). motion OK (27). budgets
  OK (62 checks, 301 s; host reference 1.14-1.76 ms, quiet at most 1.8; load 4.1-4.9). smoke OK (14). contrast OK (36). layout320 OK.
  layout390 OK. inventory OK (7). npm test: 1876 tests, 1829 pass, 0 fail, 47 todo. Syntax: every inline JS script of index.html
  parses (the four text/plain prompts aside), sw.js, q105.test.mjs, mut105.mjs and sharecard.test.mjs node --check.
- mut105 (probe105/w/mut105.log under 3b6c1d7): cjkwhole FAIL 1, midword FAIL 2 (86 mutants in all). No other mutant patches scWrap.
  The fix touches only what the tap draws (scWrap), nothing fwMount, the race site or any screen shows, so budgetsall was not run.

### Review round 7 (Dec 10-11)
Two findings from the reviewers, each with three skeptics' notes: both reproduced and real, none rejected. App commit c54ee59 on
q105-share (part 1; cache v129 kept, bundle v9 unchanged), fred105/null.html rebuilt (sha1 64d6d471). Kit commit b6c9949 (q105,
mut105). Fixer's probes and logs in probe105/rv7fix/ and probe105/rv7/.
1. **The first Share tap on a Japanese, Korean, Chinese, emoji or very long name was a long task at 6x (real, an app bug present since
   the build; the skeptics rate it low).** scMake measured and laid the name out in the tap's own task (before its first await); the
   first measureText of a script the system font lacks, at each new size, has Chromium look up the fallback font (20 ms or more at
   6x), and a long name walks several sizes. Reproduced on 3b6c1d7 (probe105/rv7fix/tap.mjs, a trusted click on the first card after
   a reload at 6x, host reference quiet 1.21 / 1.14 ms): Latin kitr7 0 (no task over 50), Japanese 56, Korean 52, Chinese 50
   characters 68, 98 characters 103, Latin 290 letters 54 ms (logs/cur-1.log). WebKit not affected. Fix: scMake measures the name once
   at each size the layout may try (SC_NS, the size list now shared with scLay) and the band's date (its locale may be Japanese or
   Chinese), each in a task of its own, then lays out in one task and draws in the next. The PNG byte for byte the same (SHA-256 of
   seven names, the 2,000-letter one too, the same before and after in Chromium and WebKit: logs/same.log); share() about 170-260 ms
   after the click at 6x (was 135-200), far inside the activation. The reviewers' two yields around scLay alone were not enough: the
   98-character name still 69-84 ms in its one layout task (mutant yieldonly below). Limit: one name so long that a single size's
   first measure passes 50 ms at 6x cannot be split further; none of the names tried comes near it. Check: q105 budgets, a new check:
   the first card after a reload, a trusted click at 6x, on a Japanese, Korean, emoji, 50 and 98 character Chinese and 290-letter
   Latin name: no long task over 50 ms from the click to share(), each read again up to three times on a busy host (the kitr7 card
   made from evaluate never saw this). Mutants coldmeasure (3b6c1d7's scMake: FAIL 1, ja 57, zh50 70, zh98 95 ms) and yieldonly (FAIL 1,
   zh98 84 ms).
2. **q105 never looked for a word in the PNG (real, a q105 gap; the app draws every word with no maxWidth and is right).** The word
   checks read measureText's box, the pixels before the word (lo), a later paint over it (cov) and the replay of the same calls, so a
   word that drew nothing (a NaN maxWidth: no race name, or no time) or was squeezed passed all 92 checks. Reproduced with the
   reviewers' mutants (probe105/rv7-tests/mk.mjs). Fix (the skeptics' exact form, not a percentage): the STUB's fillText hook records
   how many arguments each word was given, and in deep mode its box (2 px round the ink) after the call against the same word with the
   same font, colour and alignment and no maxWidth drawn on a scratch canvas holding the same pixels from before: [pixels changed,
   pixels differing from the scratch], each by more than 8; a word drawn as it is has [many, 0] in both engines. Checks: q105 card, a
   new check (every word given three arguments and inked exactly so); the same for RIDER99's card and the long, hyphenated and CJK
   names; the name with no spaces given three arguments (Chromium and WebKit). Mutants noname FAIL 6, notime FAIL 2, squish FAIL 6,
   clipname (the name drawn inside a clip that leaves it out) FAIL 5. Not done (optional in the notes): ink in sharecard.test.mjs.
For Mark: nothing new to decide. The card and the button look as before (the same bytes), so the contact sheet was not regenerated.

#### Runs (fred105 at c54ee59, sha1 64d6d471; main's page fred/null.html 26db949 second; one at a time; probe105/rv7/kit.sh, logs in rv7/runs/)
- q105 OK (94 checks, 312 s; was 92; the first tap at 6x: ja, ko, emoji, zh50, zh98, lat290 all 0, share() 185-229 ms). q104 OK
  (278, 550 s). q103 OK (262, 871 s). q102 OK (347, 637 s). q101 OK (428, 713 s). q100 OK (388, 538 s). q99 OK (8650, 971 s). q98a OK
  (253). q98b OK (49). q98c OK (21). q97 OK (128). q91 OK (324). motion OK (27). budgets OK (62 checks, 380 s; host reference
  1.06-1.58 ms, quiet at most 1.8; load 6.7-6.9). smoke OK (14). contrast OK (36). layout320 OK. layout390 OK. inventory OK (7). npm
  test: 1876 tests, 1829 pass, 0 fail, 47 todo. Syntax: every inline script of index.html parses (rv7fix/syn.mjs: OK 5), sw.js,
  q105.test.mjs and mut105.mjs node --check.
- mut105 (probe105/w/mut105.log under c54ee59): coldmeasure FAIL 1, yieldonly FAIL 1, noname FAIL 6, notime FAIL 2, squish FAIL 6,
  clipname FAIL 5; the four whose patched text moved or now sits beside the new lines, oneline FAIL 4, longcut FAIL 2 (the size list
  now SC_NS), red FAIL 11, darkred FAIL 10 (92 mutants in all). The fix touches only the tap's scMake, nothing fwMount, the race site
  or any screen shows, so budgetsall was not run.


### Kit step

- Kit step (Mac Studio, Dec 11 and Dec 15; app c54ee59 unchanged, cache v129, bundle v9; fred105/null.html rebuilt with mknull.sh, sha1
  64d6d471, round 7's page byte for byte; main's page fred/null.html 26db949, sha1 f7f4613b; kit 6a091da at the start; probes and logs in
  kit105/: shoot.mjs (opens each Share screen, shoots it and reads the race, the site, the banner and the button), shots/, waitline.sh and
  waitfor.sh (wait for runkit's next line), budgets-loop.sh, budgets-loop2.sh and budgets-loop3.sh (budgets alone once the Mac is quiet: by
  the busiest process, then by budgets' own host reference), budgets-again.sh (budgets alone once, as runkit runs it), hostref.mjs (a
  reading of hostref.html in a browser of its own: it reads about 1-1.5 ms higher than budgets' own reading, so not used as the gate),
  runs/). The kit and the worktree were clean when the step began (wt-q105 holds only its untracked node_modules link). The app closed on
  Dec 11 at 17:35 in the middle of the step; it was taken up again on Dec 15 from these notes. No app change, no exemption; one kit change,
  budgets (d819649: it reads again what the host was busy for, and its step limit; below).
  - Screens: the five shot again on the final page (kit105/shots/, runs/shoot-fred105.log), each shows what its name says, the Share image
    button under the whole site, seen (the hit test at its middle lands on it) and inside the screen, in the still pose (kitr6 and kitr7
    played already, RW_DONE2): race-share-pr (kitr7, "PR 5:03:30", the site 356 x 213 at y 304, the button 164 x 44 at y 533), -place
    (kitr6, "#3 of 30 AG 1:11:10", the same boxes), -run (html.sport-run; the detail has no graphite: the same picture), -320-200 (kitr6 at
    320 x 568 / 200%, the banner on two lines, the site 286 x 241 at y 250, the button 271 x 62 at y 506, its foot the screen's) and
    desktop-race-share (the 760 px dialog, six figures, the site 710 x 244 at y 321, the button 164 x 44 at y 580). Each needs 'css:.sc-btn'
    (run() skips by needs since item 91, printing "<name>: skipped (needs <selector>)"); on main's page all five print `skipped (needs
    css:.sc-btn)` (runs/shoot-main.log). No screen added: the button has no busy look (a tap while a card is made does nothing and shows
    nothing), the failed make's toast is main's toast, a tap on a race that no longer wins draws main's race-detail again (no site, no
    button), and the card is never put in the page (q105 holds each of these). The two race-detail layout entries known on main (the Wins
    tick boxes at 100%, the top bar at 320 px / 200%) cover the Share screens as before.
  - The kit note on mut104 and the older sets: nothing in the kit runs a mutant set (runkit.sh runs none, tools/kit-item.js and
    review-item.js none); the scripts that run mut104 (probe105/r1/runs.sh, probe105/kit105/runs.sh and probe105/rv3-rv7/kit.sh) give it its
    own page through its MUT_SRC default (fred104/null.html), and mut103, mut102, mut101, mut100 and mut99 default to their own pages too.
    With MUT_SRC=fred105/null.html, DRY=1 builds 100 of mut104's 101 (runs/mut104-dry-fred105.txt): cache's patch (APP_BUILD v128) finds its
    text 0 times there, as it should on item 105's v129 page. Left as they are (a set run on a later page wants its patches re-aimed first;
    DRY=1 names any that no longer finds its text).
  - Run 1 (KIT_ITEMS unset, KIT_MAIN default; runs/runkit-1.txt, logs kit2/logs/runkit-20261211-003046-66344, 00:30-05:03): `kit: FAIL 1 of
    24 steps (0 item tests skipped, 16382 s)`, every step OK but budgets, `FAIL timeout after 2700 s` at journal-world-320-200 (204 of 225
    screens walked; 15 of the 94 screens it read frames on stayed host busy, 40 read again; no failure of any other rule in what it wrote,
    the slowest insert 45.6 ms at 6x): answer 1829 pass, 0 fail; smoke 14 checks; contrast 225 screens (476 checks, 4 known on main); layout
    207 screens (591 opened) at 320/375/430 and 225 (645) at 390, no new failures; inventory nothing removed (7 checks); motion 233 screens
    (56 checks); q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347 (one kpaint note: 2 of
    74 takeover cases read 3 times), q103 262, q104 278, q105 94 (312 s). No net note in any log.
  - budgets alone (runkit's step command, its 2700 s; runs/budgets-alone-2700-1.log): the same, a timeout at 2702 s, 17 screens short
    (journal-world-sheet the last): the reference over 1.8 ms next to 30 of the 97 screens it read frames on, 52 reads again, each a 20 s
    wait and its windows more. Its readings: a median of 1.42 ms and a 90th percentile of 1.93 (item 104's alone run: 1.27 and 1.51, 3
    screens read again). A walk of 220 took 1748-1789 s at item 104; 225 on a quiet host about 1800.
  - The step's limit first (Dec 11): KIT_TIMEOUT_BUDGETS 2700 -> 3600 s, so that a walk on a host busy now and then ends on its own lines
    (7200 s since Dec 15, below).
  - budgets alone with 3600 s (runs/budgets-alone-a1.log, -a2.log): FAIL 29 (3104 s), every line host busy (Spotify's renderer at 77-95%
    CPU), and FAIL 8 (3182 s): 6 host busy screens (race-share-place, -run and desktop-race-share among them, their references 1.76-2.92),
    the walk self-test's host-busy reading ("the screen pushed the reference up"), and one insert, journal-world-sun 52.3 ms at 6x (budget
    50). That screen is item 103's World on main's code (item 105 changes nothing of it). Read alone three times more
    (runs/budgets-jwsun-1..3.log): 50.3, 40 and 43.7 ms. First taken as the busy host pushing it over; not shown: the 52.3 reading's own
    frame had a QUIET reference (1.21/1.36 ms just before; the insert is read some seconds after). See "The insert rule" below.
  - Run 2 with the 3600 s limit (runs/runkit-2.txt, logs kit2/logs/runkit-20261211-094506-7375, 09:45-14:23): `kit: FAIL 1 of 24 steps (0
    item tests skipped, 16678 s)`, every step OK with run 1's counts but budgets, `FAIL 25 (2992 s)`: the whole walk inside the new limit,
    every failure host busy (24 screens and the one-scene frame self-test; Time Machine and the Claude app's renderers busy), no failure
    under any other rule (at most 797 FW nodes and 30 running, slowest insert 48.2 ms at 6x of 4121 calls, journal-world-snow; the Share
    screens 314-480 nodes, 0.89-2.39 ms a frame, at most 2.2 ms an insert at 1x).
  - Step times against KIT_TIMEOUT's 1500 s: motion 1261 and 1259 s, layout-390 1095 and 1092 s (layout 1008-1011 s at the other widths):
    under about 1400, no new limit.
  - The kit step was cut off here on Dec 11 at 17:35: no budgets OK on this page yet.
  - Kit change (budgets reads again what the host was busy for; Dec 15, d819649; kit2/budgets/budgets.test.mjs, tools/runkit.sh, RESUME.md's
    Kit section; no app change, no exemption): a walk wanted about 50 quiet minutes in a row, since one screen left "host busy: frame not
    judged" failed the run and the next run began from nothing. Now, after the walk, the screens and self-tests left host busy, and only
    those, are read again in the same process (readAgain), in up to 8 passes; each reading starts only once the host reference itself reads
    at most 1.8 ms, a pass waits at most 20 minutes for that (Time Machine's hourly backup takes about 16), and nothing starts later than
    110 minutes after the start.
    - What did not change: 1,200 nodes, 30 animations, 4 ms a frame at 6x, 50 ms an insert at 6x, the reference at most 1.8 ms, 2 s windows,
      3 windows, 3 reads 20 s apart (BUDGET's old numbers, still held to QUEUE.md's line and by heldWalk). A frame is judged only between
      two quiet references. Only a 'host busy' result is read again: any other failure stays in the list, and the report holds each failure
      found before the passes to still be there. A later reading is run() and walker again, every rule, into a state and list of its own
      (its fwMount calls opened again at 6x too, though another screen had read the same calls), and its failures count. A judged screen is
      not read again. One still busy at the end keeps its host busy FAIL, with every reading's reference in the line.
    - The report (gaps) holds the passes' records to the walk's: a screen left busy with neither its FAIL nor a recorded reading that judged
      it, a pass or reading with no record, a reading started at or judged next to a busy reference, a screen read again that was not left
      busy or was judged already, a failure of the walk or of a pass gone from the list, an error of a page read again not handed on: each a
      FAIL line. The OK line says how many were read again.
    - One self-test rule changed, not a limit: the five self-tests that need a quiet host (one scene, busy then quiet, one bird, two scenes,
      the walk itself), not judged next to the reference but with the reference quiet alone right after, used to fail at once ("the screen
      pushed it up"; run 2's one-scene line: 1.73/2.3, 1.7/2.09, 2.19/1.61 next to it, 1.7 alone, the host coming and going). That reading
      gives no verdict either, so it is now a host busy line, and the self-test is run again whole on a page opened anew. If the screen does
      push the reference up it is never judged and still ends FAIL; the trace check in the same self-test (the screen still through each
      reference read) is judged on every run, busy or not.
    - runkit.sh: KIT_TIMEOUT_BUDGETS 2700 -> 7200 s (3600 on Dec 11, uncommitted): a busy walk took up to 3182 s, then about 20 s a screen
      read again plus the waits, nothing starting after 6600 s; 600 s more than that covers any one reading. A quiet Mac uses none of it.
    - Self-tests: 6 on made-up walks before any browser, on every page (againDecision), and walk() itself next to a busy stand-in on the
      reference that stops after the walk (left busy, read again in one pass, every rule, judged, its frame failure there the step's): 62
      checks -> 69 on a quiet Mac, one more for each self-test run again.
    - Mutants (kit105/budmut/mut.py, runs in budmut/runs/): 29 on made-up walks (fast.txt; gap-busy and gap-own-state again after a fix of
      the mutant and of the test) and 3 in the browser (browser.txt: the walk makes no passes; a pass judges by a looser frame limit; a pass
      skips the insert rule): every one FAILs. First writing: gap-own-state passed (the report's other check caught the same record), so
      that case now has the pass's own line too.
    - On a busy Mac (a Zoom call, a Chrome tab at 50-80% CPU): two screens (plan-before, journal-world-sun) and four self-tests left busy,
      all judged in 3 passes (budmut/runs/dev2.log, 1760 s), that run FAIL 3 on a fault of the new code since fixed (the walk self-test run
      again calibrated its slow build on a page not warmed up; it now keeps the first run's number); then every self-test that needs a quiet
      host made busy on its first run (variant first-run-busy): OK (77 checks), 8 readings in 3 passes, 1154 s.
    - budgets alone, whole, once, on this page with the change (kit105/budgets-again.sh, runkit's step command and its 7200 s;
      runs/budgets-again-1.log, Dec 15 13:19-14:53): `FAIL 1` (5623 s), not OK. Host busy: none left. The walk left 70 of the 113 screens it
      reads frames on host busy (Spotify's renderer at 100-140% CPU, a backup); pass 1 waited its 1200 s with the reference at 1.92-3.58 and
      read nothing; pass 2 waited 680 s more and read all 70, each judged, no failure, the references 1.05-1.8 ms, the costliest frame 2.33
      ms (journal-world-snow). The one failure is an insert of the walk: journal-world-sun, div#jWorld, 50.5 ms at 6x (budget 50; the build
      1.2, the call with its spot's layout 49.3; 6.1 ms at 1x; 754 nodes), the reference 2.1/3.22 by that screen's frame. Read again in pass
      2 (1.34/1.46) the same insert took 41.3 ms; the walk's failure stands all the same, as asked. Next slowest: journal-world-winter 49.7.
    - The insert rule, read as it stands and left alone: an insert has no host reference. A fwMount call over 50 ms at 6x is judged and
      fails whatever the reference reads beside it, in the walk and in a pass, and is never read again to be taken away. journal-world-sun
      (main's World on main's code) in the six whole walks of this page up to here [the log's fact-check, Dec 16: not all whole: six walks
      read it, the first two (run 1 and budgets alone after it) cut off later by the 2700 s limit]: 37.9, 39.6, 37.6, 52.3, 40.9 and 50.5
      ms in that order (the last, read again in pass 2 of the same run, 41.3); alone 50.3, 40 and 43.7; 39 at item 104. So it goes over in
      some walks (2 of 6), on a quiet reference as on a busy one. For Mark or main's open list: item 103's World mount reads 38-41 ms most
      times and crosses the 50 ms now and then; making it lighter is an item of its own.
    - A skeptic read the change (skep105prep/): sound. On a made-up busy host the good page ended OK with two screens read again, and the
      same page with 6 ms more a frame, left busy by the walk, was judged in pass 1 and ended FAIL 2. Two small gaps in the self-tests, not
      in the code: none covers the report dropping a pass's 'broken' or 'unhooked' record (the code reports both).
  - Run 3 (Dec 15, 15:08-20:45, KIT_ITEMS unset, KIT_MAIN default, kit d819649; runs/runkit-3.txt, logs
    kit2/logs/runkit-20261215-150829-2821): `kit: FAIL 1 of 24 steps (0 item tests skipped, 20231 s)`, every step OK with runs 1 and 2's
    counts (answer 1829 pass; layout 207 screens, 591 opened, at 320/375/430 and 225, 645, at 390; motion 233; q102's one kpaint note, 2 of
    74 cases read 3 times) but budgets, `FAIL 117 (6601 s)`: every line host busy, no failure under any other rule (slowest insert 47 ms at
    6x of 4121 calls, journal-world-snow; journal-world-sun 42.5). The walk judged none of its 113 screens (the reference 1.78-3.14 ms, a
    median of 2.04), and none of the passes got a quiet reading to start on before the 6600 s were up (1200, 1200, 1200 and 360 s waited):
    Spotify's renderer at 100-240% CPU all along, with Spotlight's indexer at about 97% and Time Machine's backup beside it. So the passes do
    not help on a Mac that stays busy for two hours: no verdict, as it should be.
  - budgets alone right after (kit105/budgets-again.sh 2, runkit's step command and its 7200 s; runs/budgets-again-2.log, 20:46-21:20;
    Spotify's renderer idle from about 20:55, the owner's doing or its own, not this step's): `OK: fred world budgets: 225 screens ... (host
    reference 1.03-1.67 ms, quiet at most 1.8) ...; 0 screens and 1 self-test read again (1 reading in 1 pass, the host busy in the walk);
    ... (70 checks)` (2045 s). All 113 screens judged in the walk, the costliest 2.48 ms (journal-world-winter), the slowest insert 39.4 ms
    at 6x (journal-world-winter; journal-world-sun 37); the Share screens 314-480 nodes, 0.65-1.12 ms a frame. With it every step of run 3
    is OK on the same page and kit, in two runs; one run with every line OK was wanted, so run 4:
  - Run 4, the clean run (Dec 15 21:20 to Dec 16 01:42, KIT_ITEMS unset, KIT_MAIN default, kit b22efd5: d819649 and notes only; output
    kit105/runs/runkit-4.txt, logs kit2/logs/runkit-20261215-212022-87443): every line OK, `kit: OK: 24 steps passed, 0 item tests skipped
    (15713 s)`. answer 1829 pass, 0 fail; smoke 14 checks; contrast 225 screens (476 checks, 4 known on main); layout 207 screens (591
    opened) at 320/375/430 and 225 (645) at 390, no new failures (1020, 1005, 1079, 1002 s); inventory nothing removed (7 checks); motion
    233 screens (56 checks, 1260 s); budgets `OK: fred world budgets: 225 screens ... (host reference 1-1.78 ms, quiet at most 1.8) ...; 7
    screens read again (7 readings in 1 pass, the host busy in the walk); ... (69 checks)` (2047 s); q91 324, q92 285, q93 209, q95 43, q96
    101, q97 128, q98 321, q99 8650, q100 388, q101 428, q102 347, q103 262, q104 278, q105 94 (309 s). In budgets the passes did what they
    were made for: a Time Machine backup came in the middle of the World's screens, seven of them were left busy, and pass 1 judged all seven
    (the reference 1.07-1.43 ms). Most nodes 797 and most running 30 (journal-world-winter), costliest frame 3.69 ms of 4
    (journal-world-winter-320-200), slowest insert 47.7 ms of 50 at 6x of 4121 calls (journal-world-fog; journal-world-sun 38.1); the Share
    screens 0.6-1.19 ms a frame. All of these peaks are item 103's World, main's. The app (c54ee59), the page (64d6d471) and the kit's code
    unchanged after the run.
  - The World's insert over the nine whole walks of this page [the log's fact-check, Dec 16: nine walks read it, seven of them whole: the
    first two were cut off later by the 2700 s limit]: journal-world-sun 37.9, 39.6, 37.6, 52.3, 40.9, 50.5, 42.5, 37 and 38.1 ms. Two
    of nine over the rule, so a later item's kit run can fail on it too, on a quiet Mac as well; read the line before taking it for that
    item's (open, above: a lighter mount is an item of its own).
  - Result: item 105's kit step is done. No app change, no exemption, no screen added; the kit change is budgets (d819649). Next: the log
    and the merge. Open for Mark or later, unchanged: his phone steps for the real share sheets (Build), main's syncRender not redrawing an
    open race detail, a hyphenated word no size holds whole, Asks 1-4 for the design chat.
  - mut105, the whole set once on the final page (Dec 16 02:07-03:38, MUTS unset, kit 460f820, page head c54ee59, sha1 64d6d471): all 92
    patches apply (DRY=1) and all 92 FAIL (5425 s), each on the check that guards it; no mutant and no check changed (noxmlns ends on the
    card section's replay throwing "The source image cannot be decoded", its own bug). Log kit105/mut/mut105.log, each mutant's in logs/.

### Kit step: clean run

- No new run needed (checked Dec 16, 03:39): run 4 above is the clean end-to-end run of the final page and the final kit. It ran Dec 15
  21:20 to Dec 16 01:42 with KIT_ITEMS unset; logs kit2/logs/runkit-20261215-212022-87443, output kit105/runs/runkit-4.txt. Its last line:
  `kit: OK: 24 steps passed, 0 item tests skipped (15713 s)`; each of the 24 logs ends on its own OK line, and none has a FAIL line.
- The same then and now: the app head (c54ee59, no file of the checkout newer than the run) and the page (sha1 64d6d471, built again with
  mknull.sh before this check).
- The kit: run 4 started on b22efd5. From there to d9b0151 (fd4044a, 460f820, d9b0151) only DECISIONS.md, HANDOFF.md and RESUME.md changed,
  and no step reads them. Outside git, the only newer files in the kit (logs aside) are q91/photos/q91-backup.json and q91-backup2.json,
  which q91's own test writes as it runs. mut105 ran after it and changed no kit file but its line in this one.
- For the merge: origin/main (554ceaf) is 9 commits ahead of the 26db949 this branch was cut from, all the news job's, touching only
  data/news.json and data/ironman.json. Run 4 did not run with that data.
- Merge (Dec 16): Mark's standing sign-off (Dec 3, 2026: "you always have my sign off") covers the card's look and the button as the
  contact sheet shows them and every choice logged for him (the 19 under "Choices for Mark"), all in QUEUE_LOG; no one else's sign-off
  was asked for item 105 (no friend is drawn on the card). The log written on q105-share (de05d12: QUEUE.md and QUEUE_LOG.md only), then
  merged (main 832de64, v129, onto main 554ceaf: 26db949 and nine news commits, data/ only): the merge differs from de05d12 only by
  main's data/ (news and ironman), and index.html, sw.js and tests/ are c54ee59's (the kit step's page: `git diff --stat c54ee59 832de64
  -- index.html sw.js tests/` is empty). On the merged tree: npm test 1829 pass, 0 fail (1876 tests, 47 todo); the page built from it
  sha1 64d6d471, the kit step's byte for byte; smoke OK (14 checks); `Q105_ONLY=cache,button,card` OK (54 checks). Pushed to origin/main
  Dec 16. The live sw.js read fred-shell-v128 until 03:58:05 EST and fred-shell-v129 at 03:58:30, the live index.html main's byte for
  byte; both read once more at 04:07 EST, each main's own (sw.js sha1 3a6a44ca, index.html 2dfc2618). Both CI runs of 832de64 (news-ci
  and answer-sheet) succeeded.
  - fred/null.html is now main with item 105 (832de64, v129, sha1 64d6d471, sw.js 3a6a44ca: fred105/null.html and its sw.js byte for
    byte, the kit step's page; built with mknull.sh from main's own index.html and sw.js, taken with `git show 832de64:` into a scratch
    folder; the page before it kept as fred/null-26db949-v128.html (sha1 f7f4613b, a copy), beside fred/null-2fb6e2e-v127.html and the
    older ones), so item 105's 5 screens (race-share-pr, -place, -run, -320-200 and desktop-race-share, each needing css:.sc-btn,
    `skipped` on main until now) run on main from here on. Smoke and the 5 screens' audits not run again here: the page's bytes are the
    ones the kit step ran them on (its clean run, every line OK).
  - q105's main section taught: main before item 105 and the page before the merge (Q105_PREV, default fred/null-26db949-v128.html) have
    no Share button on kitr7's detail and no share card in their code; main with any one of three parts of item 105 (the .sc-btn rule,
    #rdShare, scMake) is held to these cases, read from main's own page (no hook; navigator.share and canShare stood in for; Chromium,
    390 x 844, Reduce Motion), one check each: the build v129 or later (sw.js CACHE = APP_BUILD); one Share button, seen, on kitr7's
    detail (a PR), none on kitr1's (no win) [a skeptic: a see-through button passed as seen, and one without the id was not counted;
    both put right, Fix (a skeptic) below]; a tap on it shares one File alone (no title, no text), fred-race-2026-06-07.png, image/png,
    1080 x 1080; the race's name drawn on that PNG whole (the canvas's calls replayed are the PNG); with canShare false a tap downloads
    that PNG under that name and shares nothing; localStorage, sessionStorage, IndexedDB (each store's key count) and Cache Storage the
    same before and after both. Not sampled on main, and so not claimed: every other race (a place 1-3, an imported win, a race to come),
    the button's place, size and looks, the rest of the card (its other words, its arch, banner and figures), a cancel, a refusal, a
    second tap, a failed make, the backup and the troubleshooting copy, offline, motion, the budgets, WebKit, the run's side, the
    computer layout and large text. q105's other sections hold those (not the button's colours) on the page given to them, which runkit does on each later item's
    page. Console warnings on main's page are now read too (the last line said there were none without reading them there).
  - A kit fix with it, as at item 104: q105's cache, button, budgets and copy matched main's page (the bundle's two blocks, the hero and
    the site laid out, the detail's words, the FW nodes and animations, the privacy note), so with main now item 105 button would fail
    (main has a button) and the other three would match item 105 against itself; they now match Q105_PREV once main has item 105 (the
    page they matched in the kit step, 26db949's; each says so in a note line; a missing Q105_PREV fails, it is not skipped). copy's
    reading of the storage is now a helper of its own (stored), the same reading, used by main too. Nothing loosened; no app change.
  - Runs (Mac Studio, from kit2/qNN, FRED_REPO and every QNN_REPO wt-q105: de05d12, the same tests/, index.html and sw.js as 832de64; NEW
    is ../../fred/null.html; logs, runs.txt and run.sh in probe105/merge/): `Q105_ONLY=main node q105.test.mjs NEW NEW` `OK: item 105:
    Races, the share card (9 checks)`; with ../../fred/null-26db949-v128.html as main `OK: item 105: Races, the share card (4 checks)`;
    `Q105_ONLY=cache,button,budgets,copy,main node q105.test.mjs NEW NEW` `OK: item 105: Races, the share card (49 checks)` (cache,
    button, budgets and copy on 26db949's page); all of q105, `node q105.test.mjs NEW NEW`, `OK: item 105: Races, the share card (100
    checks)` (318 s; 94 in the kit step, main's one check now seven).
  - Mutant main pages (probe105/merge/mkmut.mjs; q105 main with each as main), 17, every one FAILs: nobutton (the card's code and CSS
    there, no button on any race) `FAIL 2`, everyrace (the button on every finished race, kitr1 too) `FAIL 1`, hidden (the button there,
    not seen) `FAIL 2`, deadtap (the tap does nothing) `FAIL 3`, nomake (no card made) `FAIL 3`, noname (no race name on the card) `FAIL
    1`, namecover (the name painted over) `FAIL 1`, oblong (1080 x 1350) `FAIL 2`, jpeg `FAIL 3`, withtext (a text with the file) `FAIL
    1`, filename (not named for the date) `FAIL 2`, noshare (always the download) `FAIL 3`, nodownload (canShare false: nothing) `FAIL
    1`, saved (a key of its own in localStorage) `FAIL 1`, build128 (APP_BUILD and CACHE v128) `FAIL 1`, oldsw (main's page beside v128's
    sw.js) `FAIL 1`, cssonly (26db949's page with only the button's CSS added) `FAIL 3`. With NEW handed on as the page before the merge
    (Q105_PREV) main `FAIL 1`. Twelve of mut105's mutants that guard the four sections above, run again with the new main (item 105's
    page, probe105/merge/m105): cache, bundle, label, explain, inhero, pulse, fwrow, idb, keepac, saved, dbg and privacy, each FAILs; the
    other 80 not run again.
  - The other kit tests that read main's page, on NEW as page and main: q97 main `OK: item 97: fred world, the bundle, motion plumbing
    and switch (1 checks)`, q98 main `OK: item 98: Weather card, fred in the living sky (1 checks)`, q99 main `OK: item 99: Your rider,
    and the rider on the Closet card (1 checks)` (the three skip: main has their items), q100 main `OK: item 100: Front page, the sky
    card and the crew (2 checks)`, q101 main `OK: item 101: Holidays and the birthday look (3 checks)`, q102 main `OK: item 102: KOM
    Kitty season (5 checks)`, q103 cache,sync,main `OK: item 103: Journal header, the World (19 checks)`, q104 main `OK: item 104: Races,
    the race-site win (38 checks)`, q104 cache,trigger `OK: item 104: Races, the race-site win (16 checks)`; the other sections that read
    main: q97 still,restyle `OK: item 97: fred world, the bundle, motion plumbing and switch (10 checks)`, q98 media `OK: item 98:
    Weather card, fred in the living sky (7 checks)`, q100 land `OK: item 100: Front page, the sky card and the crew (6 checks)`, q93
    `OK: q93 Ride ticket: tap the number, spin the wheel (209 checks)`, q95 `OK: q95 Two small bugs: sign-in with sync off, the 1 L
    bottle label id (43 checks)`, q96 fields,late `OK: q96 Sync: one device can't undo another's settings, and late uploads aren't missed
    (30 checks)`. The list is item 104's (a grep for fred/null, KIT_MAIN, _PREV and a [main null.html] second argument) and q105: q93,
    q95-q105 and runkit.sh; the mut100-mut105 sets, which hand fred/null.html on as main, run on their own item's page only (none whole
    here).
  - The log's fact-check: one slip of these notes put right in place above, in brackets (Kit step, and in RESUME.md's and HANDOFF.md's
    lines on it): the nine walks of this page that read journal-world-sun were not all whole; two were cut off later by the 2700 s limit
    (run 1 and budgets alone right after it). Two of the nine went over 50 ms, as said.
  - Fix (a skeptic, Dec 16): one finding, real, with a second gap of the same check beside it; neither rejected. A kit fix only: no app
    change, main's page not rebuilt, and main itself passes as before.
    (1) "Seen" was the hit test at the button's middle alone, and that lands on a see-through button too: main's page with the button's
    row at opacity 0 (the skeptic's ghost, an empty gap under the site) passed q105 main `OK (9 checks)` and, as the page, q105 button
    `OK (35 checks)`. The gap was in the button section before the merge. Now seen also needs the button not hidden, and neither it nor
    any box round it see-through (the opacities multiplied, over .99), filtered, clipped or masked: q104's rule for a figure. Both
    sections read it. The words say no more than that: the header and the button check's name say "nothing over its middle" (one point is
    tested, not the whole button), and the header that its colours are not read (runkit's contrast step walks the 5 Share screens).
    (2) "One Share button" and "none" counted #rdShare only, so a second Share button without the id on kitr7 (twobtnnoid) and one
    without it on every other finished race, kitr1 too (everynoid), passed main. Now a Share button is counted by its id, by
    data-rd=share or by the words "Share image", on main and on each of the button section's ten races, where it must be exactly one
    or none.
    Runs (as above; logs, runs.txt, run2.sh and all.sh in probe105/merge/r2/): `Q105_ONLY=main node q105.test.mjs NEW NEW` `OK: item
    105: Races, the share card (9 checks)`; with ../../fred/null-26db949-v128.html as main `OK: item 105: Races, the share card (4
    checks)`; all of q105, NEW NEW, `OK: item 105: Races, the share card (100 checks)` (315 s). The checks are the same in number, each
    of the two stronger. Mutant main pages (mkmut.mjs, five more): ghost, ghostfilter (opacity(0) as a filter on the button), ghostmask
    (its row masked away), twobtnnoid and everynoid, each `FAIL 1`, on this check; the 17 above and NEW as the page before the merge
    run again, each the same FAIL count as above. mut105 has two more for the button section (94 in all), run as the page with the new
    main: ghost `FAIL 6` (each of the six looks) and everynoid `FAIL 1`; five older ones on the two checks run again: alldone, nocsv and
    wide `FAIL 1`, small `FAIL 4`, label `FAIL 7`. The other 87 not run again here.

## Item 106 · The new app icon (cache v130)

### Build
- Branch q106-icon (worktree wt-q106, from main 832de64, v129); app commit fef655b (the icons, scripts/icons/make-icons.mjs, the links,
  the manifest, SHELL, cache v130, tests/engine/icons.test.mjs in npm test, two lines in README.md). Pushed to origin q106-icon. Bundle
  v9 unchanged (both blocks byte for byte main's: q106 cache). Cache v130 (sw.js CACHE and APP_BUILD), once. fred106/null.html built
  with mknull.sh. Contact sheet: handoff/item106-icon/ (index.html and PNGs, by probe106/looks/make.mjs).
- Decisions given (followed): make-icons.mjs draws with the repo's Playwright from the bundle and the app tokens read out of index.html
  (no second copy of the art), FW.bird() still and with nothing to wear, all six files, the same bytes twice on this Mac, `--check`;
  icon-512, icon-192 and apple-touch-icon (180) opaque full-bleed #179BCC squares, no alpha, no corner radius, fred at 86% nudged down
  6%; icon-maskable-512 at 74%, down 4%; favicon-32 and -16 the "fred" word tile; the links with their sizes; icon-192 and icon-512
  "any", the maskable one its own entry; the four new files in SHELL; the workflow file not touched (its own file list does not name the new
  ones), so npm test guards the deploy instead. Nothing else in the page changed: three link lines and APP_BUILD (q106 cache reads the
  lines).

#### My decisions (logged for Mark)
1. **What 86% and 6% measure.** The width is the drawing's box (FW.bird()'s whole 200 x 200 viewBox), as a share of the tile, centred;
   the nudge is a share of that box's own height. That is the brand guide's own rule (the hero's page, "In the app tile":
   `width:86%; transform:translateY(6%)`), and icon-192 is that tile laid out by the browser, each side of fred to the pixel (q106
   fred). Measured on the files: fred's ink (wing to tail) is 350 of 512 px, 68% of the tile; on the maskable one 301 px, 59%. Ink
   at 86% would put his tail and his shadow on the tile's edge. His body is in the middle and his tail runs out to the right, as in the
   guide.
2. **His ground shadow stays.** The guide's page draws it (FW.bird()); the sources' review.html draws its tiles without it
   (`cast:false`). The guide is the approved picture, so it is on all four. It is 13% ink on the blue: faint, and it gives him a
   floor.
3. **The word tile.** White on #179BCC in the app's own font (--font, weight 800), as today's icon and the app's header tile have it, but
   28 of 32 px and 14 of 16 px wide (today's word is 70% of its tile: 11 px on the small one, a smudge), and with its letters at their normal
   spacing (today's -0.05em runs r into e at these sizes). Its ink starts and ends on whole pixels and stands on one, so the stems
   are sharp. Read at true size: "fred" at 32 px clearly, at 16 px just (its e is the weakest letter). Today's icon was drawn with
   another machine's font; the letters fit its own at .98 to .99 (32 px) and .96 to .99 (16 px) (q106 word).
4. **The PNGs are packed by the script**, not by Chromium: 8-bit RGB with only IHDR, IDAT and IEND, so no alpha channel can slip in
   and no date or tool name is in the file. 512 px: 31 KB (16 before); all six 79 KB.
5. **"any" written out on icon-192** (it had no purpose, which means the same).
6. **--check compares pixels**, says "byte for byte" or "pixel for pixel (packed otherwise)", and exits 1 for a file that differs, is
   missing, or is right on disk but not the one in git's last commit (the last since build check round 1). It is not in npm test:
   CI runs on Linux, whose font for the word and whose curve edges can differ from this Mac's. Make the icons on a Mac (the script's head says so).

#### For Mark: one thing to choose (the safe circle)
- On the maskable icon at 74%, down 4%, all of fred is inside the safe circle (80% of the tile across): his furthest point is at 72.5%.
  What lies outside is the left end of his ground shadow, nothing else: 817 of the 262,144 pixels (x 115-189, y 424-450), its tip at
  89.2%. It shows cut in DevTools' "Show only the minimum safe area" view and where a launcher cuts that close.
- Chrome on Android does not show the whole tile (build check round 1; this note said a launcher cuts nothing). Chromium's own code
  (WebappsIconUtils.java) puts the file at 82.5 dp of an adaptive icon's 108, and a launcher shows 72 of those: the file's middle 87.3%.
  There a round launcher trims the faint left tip of the shadow (74 px by q106's count, x 115-135, y 431-444); a squircle or a rounded
  square cuts nothing; all of fred is whole in each. It also makes him look about 15% bigger than in the file. Read in the
  code, not seen on a phone; what Google's server does to the icon of an installed app (a WebAPK) was not seen.
- Built to the spec's numbers. To keep the whole shadow on a round launcher: **72%** (its tip at 86.9%). To keep it inside the safe
  circle too: **66%** (the most that fits at 4% is 66.4%), or 74% with the shadow left out of this one file (all inside at once; fred
  alone would fit up to 81%). The picture of the four: safe-zone.png in the contact sheet. A change is one number in make-icons.mjs, a run
  of it, and q106's numbers (its width, and what the circles cut).

#### What to expect on phones (the spec's point 3, for the log)
- A new install gets fred.
- An iPhone that already has fred on its home screen keeps the word tile until it is removed and added again. Data: removing a
  home-screen app on an iPhone can delete what it keeps on the phone, so be signed in and synced first, or Settings, Backup, Download a backup.
- Android updates an installed app's icon on Chrome's own schedule; nothing here can hurry it.
- A browser tab shows the word tile, where today it shows no icon of ours (the page names none).
None of these four was checked on a device.

#### Left (main's way too, not changed)
- sw.js installs SHELL with cache.addAll, which takes a file the browser fetched in the last ten minutes from the browser's own cache
  (the site says max-age=600, checked on the live one). Seen in Chromium on the kit's server: a phone that updates from v129 within ten
  minutes of fetching its files installs v130 with v129's index.html, manifest, icon-192 and icon-512 in its cache. The app then
  reloads itself, which puts a fresh "./" in the cache, so it opens as v130, offline too (put right in build check round 1: this
  said v129). What stays old is the copy of /index.html by that name, which the worker also answers with, offline, for an address it does
  not know: v129's until the next cache version or until somebody opens /index.html (four more opens of the app did not change it). The
  manifest and the two icons stay v129's until the browser asks for each. The four new files are always the new ones. No screen shows
  the icons, so nobody sees it. The way out is one word in sw.js's install
  (each request with cache:'reload'), a change to how every update installs, so an item of its own.
- settings/, strava/callback/ and __/auth/ are pages of their own and name no icon; as on main.

#### Mark's phone steps (the QA)
1. iPhone, Safari, a fresh add: open https://fuel.bluebirdmultisport.com, Share, Add to Home Screen. The preview shows fred on blue
   (not the word); Add. On the home screen: fred whole, his cap's bill and tail clear of the corners, no black or white edge round the
   tile. Look again on a dark wallpaper, and with the home screen's Dark and Tinted looks if you use them (not checked here).
2. The iPhone that already has it: after the update it still shows the word. To change it: sync or download a backup (above), remove the app, add it as in 1.
3. Android, Chrome, a fresh install: menu, Install app (or Add to Home screen). On the home screen and in the app list fred is whole in
   the launcher's shape (a round one may trim the faint left tip of his shadow); if the launcher lets you change the shape, try circle
   and square.
4. Chrome on the computer: the site open, DevTools, Application, Manifest. Scroll down to Icons: 192, then two 512s, side by side in a wide
   DevTools, one above the other in a narrow one (docked at the side, as it opens). Tick "Show only the minimum safe area for maskable
   icons": Chrome cuts all three to the circle and does not say which is the maskable one. It is the last of the three, the one with the
   smaller fred: the right-hand 512, or the bottom one. If you see only one 512, make DevTools wider. Look at that last one: fred whole
   in the circle, feet and tail too, the left end of his shadow cut (above). The other two lose his feet and the tip of his tail there;
   that is expected, they are not made for that circle. Under "Errors and warnings" two lines about missing screenshots ("Richer PWA
   install UI won't be available"): main has the same two, and none is about the icons.
5. The browser tab shows the white "fred" on blue, in a light and a dark window.

#### The kit (kit_base 2a44e11)
- New q106/q106.test.mjs (65 checks, 75 since build check round 1, 77 since round 2, 79 since round 3; about 37 s): cache, files, fred (against FW.bird() drawn live from the page's own bundle: the box
  and the nudge from his ink's four sides, whole, every pixel), mask, word, script, serve (Chromium and WebKit over http: links, CSP, the
  manifest as Chromium reads it, the install, the site gone and every SHELL file still answering, v129 to v130, and a site with one
  SHELL file missing, where nothing installs), screens (the Plan, the Journal, the Races list pixel for pixel main's), main (832de64 has
  none of it; read from git). Q106_SITE gives it another folder of files. q106/mut106.mjs: 58 mutants (71 since round 1, 79 since round 2, 82 since round 3), each a copy of the site with one
  change, the icon ones drawn again by an edited make-icons.mjs.
- No new kit screen: no screen changed.
- q105 offline served a fixed list of files, so the new SHELL installed nothing there: it now serves whatever SHELL names. q102 icon
  held the page's links to item 101's: it also takes item 106's four, as a later item's. tools/runkit.sh names q106 (it finds it by
  itself).
- tests/engine/icons.test.mjs proved on a throwaway clone: clean, 5 pass; a favicon out of git, SHELL naming a file that is not there,
  the old icon-512, a wrong size in the manifest, a link gone, the build behind the cache, an export-ignore and a file name in another
  case each `fail 1`.
- Runs (Mac Studio, Dec 16, fred106/null.html sha1 a09b99e0 from fef655b, main fred/null.html 832de64; logs probe106/build/runs/): npm
  test 1834 pass, 0 fail; q106 `OK: item 106: The new app icon (65 checks)`; mut106 `58 of 58 FAIL, as they must`; smoke `OK: kit2
  smoke: every tab opens, no errors (14 checks)`; inventory `OK: inventory nothing removed (7 checks)`; q105 cache,offline `OK: item 105:
  Races, the share card (10 checks)`; q97 whole `OK: item 97: fred world, the bundle, motion plumbing and switch (128 checks)`; q102
  cache,icon `OK: item 102: KOM Kitty season (7 checks)`. The two changed sections on item 105's own page too: q105 offline `OK (8
  checks)`, q102 icon `OK (5 checks)`.
- Not run here: the whole kit (contrast, layout, motion, budgets and the other item tests): the kit step's. Every PNG looked at at full
  size and at home-screen and tab size; no phone, and no DevTools window, was used (DevTools since: review rounds 3 and 4).

### Build check round 1
Three checkers (look, install, tests) on fef655b, six findings. All six reproduced first and all real; none rejected. Four were gaps in
the checks and two were wrong words. No icon changed, nor the page, sw.js or the cache (v130): the app commit is 5a6758b, one file,
scripts/icons/make-icons.mjs, so fred106/null.html is the same page (sha1 a09b99e0).
1. **Android's picture (real).** android.png cut its shapes from the whole file, and Chrome shows the file's middle 87.3% (above). Run
   again: a circle there cuts 82 px by the checker's count, only the shadow's left tip, and fred is whole. The sheet's shapes are now drawn that
   way, its caption says the tip is trimmed, safe-zone.png shows both circles and has 72% beside 66% and no shadow, and the note above is put
   right. The icon stays at the spec's 74% and 4%. q106 mask also looks through Chrome's window: a circle, where all of fred is whole
   and no more than the tip may go, a squircle and a rounded square, which cut nothing (mutant maskchrome, 75%: 153 px).
2. **The ten-minute gap (real, words only).** Run again in Chromium with the app's own registration: "./" is v130 after the update and the
   app opens offline as v130; only /index.html by name, and an unknown address, open as v129. "Left" above is put right. sw.js is
   main's here and stays so; cache:'reload' in the install is still an item of its own.
3. **Nothing held npm test to running the guard (real).** package.json's "test" line is one line each item edits by hand; with
   icons.test.mjs out of it, npm test and q106 both passed. q106 files now reads the line: one `node --test` and nothing after it, naming
   every test in git under tests/engine and tests/reference (13) (mutants nopkg, softpkg).
4. **--check was never given a changed pixel (real).** q106 script now gives it one colour value changed by 1, another drawing of the
   right size, a wrong size, a missing file (exit 1, each named in its own line) and the same pixels packed otherwise (exit 0) (mutants checkpix, checkloose,
   checkbytes). The script was right.
5. **sw.js's other lines were not held to main's (real).** q106 cache now puts item 106's lines of sw.js back (CACHE, the note, SHELL's
   four icons) and wants 832de64's file byte for byte; once the page is a later item's it reads sw.js at item 106's merge. The page is held the
   same way, so a line moved is seen too (mutants swstrava, swnever, swother, swreload, moved).
6. **"As committed" was said of the files on disk (real).** An icon redrawn and left out of the commit passed everything here, and the
   deploy would have published the other one. make-icons.mjs --check now also asks git: exit 1, "it matches here, but is not the one in
   git's last commit: commit it"; with --out, or outside a git checkout, it says "as drawn (git not asked)". q106 files wants the six icons, the
   manifest, sw.js, the script, package.json and icons.test.mjs on disk to be the last commit's (not with Q106_SITE), and q106 script tries
   --check on a throwaway clone with the wrong icon committed (mutants partial, a clone, and checkgit). So q106 fails on a checkout with
   one of those files changed and not committed (eleven here; twelve since round 2, with index.html): commit first.

Runs (Mac Studio, Dec 16, wt-q106 at 5a6758b, the page as above, main fred/null.html 832de64; one at a time; logs probe106/fix1/runs/): npm
test 1834 pass, 0 fail; q106 `OK: item 106: The new app icon (75 checks)`; make-icons.mjs --check `6 files, all as committed`; mut106 `71
of 71 FAIL, as they must` (maskchrome then moved from 76% to 75% and run again alone, so that only the new circle check sees it: FAIL 1);
a clean clone as the checkout, the control for partial, q106 files,script `OK (20 checks)`; smoke `OK: kit2 smoke: every tab opens, no
errors (14 checks)`; q105 cache,offline `OK (10 checks)`; q102 cache,icon `OK (7 checks)`. q97 and the inventory were not run again: the
page is byte for byte the one they passed on. The contact sheet was made again and looked at (android.png, safe-zone.png and index.html
changed).

### Build check round 2
Two findings, both from the tests checker, on 5a6758b. Both reproduced first and both real; none rejected. Both were gaps in q106. The
branch itself was right: its page is the one mknull.sh builds (sha1 a09b99e0) and it changes the 13 files it should. Nothing in the app
changed (no app commit this round, cache v130), no icon either, so the contact sheet stands.
1. **The page q106 is given was never held to the commit (real).** q106 reads null.html and the sw.js beside it, which mknull.sh
   builds from the checkout. With the Strava line taken out of sw.js, and the page's title changed, in a commit made after that build, q106
   passed whole, and so did npm test. q106 files now also wants the page and its sw.js to be what git's last commit makes ("run
   tools/mknull.sh on the checkout again"), and index.html joined the files on disk that must be the last commit's (twelve now). So after
   a commit: mknull.sh, then q106. runkit.sh still does not compare the two itself; q106 does it there for every checkout that has item
   106 (mutants oldsw, oldindex, unsaved).
2. **Nothing read which files the item changes (real).** A stray icon at the root, one in assets/, and a line added to settings/ and
   to the worker passed q106 and npm test, and the deploy would have published the two pictures. q106 files now wants
   `git diff --name-only` from 832de64 to the last commit to be item 106's 13 files, no more and no fewer; once main has the item, from
   its merge's first parent to the merge. QUEUE.md and QUEUE_LOG.md may be with them (the log entry comes at the end), and a file in data/
   only if none but main's news jobs wrote it (mutants stray, outside, undone, mydata, straymerge). What it does not read: a commit on
   main after the merge, and the words inside README.md.

Not run with Q106_SITE (a folder of files, no commit to ask). Tried on five right histories, throwaway clones, q106 cache,files, all OK:
item 106 merged onto a main with a newer news commit, with the queue's notes; the same with another news commit after it; the same
with a later item (v131) after it; the branch with main merged into it; and a later item's branch without the merge, where the list is not read and a
note says so (probe106/fix2/controls.sh). npm test does not make these two checks: it runs in the deploy, where there is no built page
and the history is not fetched whole.

Runs (Mac Studio, Dec 16, wt-q106 at 5a6758b, main fred/null.html 832de64; one at a time; logs probe106/fix2/runs/): npm test 1834 pass,
0 fail; q106 `OK: item 106: The new app icon (77 checks)`; make-icons.mjs --check `6 files, all as committed`; mut106 `79 of 79 FAIL, as
they must`; smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`; q105 cache,offline `OK (10 checks)`; q102 cache,icon `OK (7
checks)`. q97, the inventory and the rest of the kit were not run: the page is byte for byte the last round's.

### Review round 3
One finding, from the install checker, on 5a6758b. Reproduced first and real; not rejected. It was a note's words: nothing in the app
changed (no app commit this round, cache v130), and no icon.
1. **Phone step 4 did not say what DevTools shows (real).** It promised "fred whole in the circle" and "no warning". DevTools' own front end
   (the one in Chromium 141) was opened on the branch's files and on main's, in an incognito window and in an ordinary one
   (probe106/fix3/scr/dt2.mjs and dt3.mjs; pictures dt-new-safe.png, dt-new-plain.png and main's, dt-old-*.png). The tick box cuts every icon
   listed to the 80% circle, whatever its purpose, and does not name the maskable one, which is the last of the three (this said the
   right-hand 512, true only where the two 512s sit side by side: review round 4). fred is whole in that one. In icon-192 and icon-512 his feet go (62 of 72 px, 440 of 520) and the tip of his tail. The two lines about screenshots are
   main's too. The icons are right: those two are "any" and are not made for the circle. Step 4 above now says all this; take its
   words for the log's QA entry. The contact sheet's line about DevTools says it too (its words only; no picture was made again).
   - No test can read whether a note is right, so q106 holds what the step stands on. New, in mask: icon-192 and icon-512 in that circle lose
     his feet and the tip of his tail, and nothing else of him (mutants anysafe, any192). The order of the manifest's icons, which puts
     the maskable one last, files already held; mutant order now proves it. DevTools itself is not driven by q106: its
     panel changes with Chrome, so a later Chrome can lay the icons out otherwise.

Runs (Mac Studio, Dec 16, wt-q106 at 5a6758b, page sha1 a09b99e0, main fred/null.html 832de64; one at a time; logs probe106/fix3/runs/): npm
test 1834 pass, 0 fail; q106 `OK: item 106: The new app icon (79 checks)`; make-icons.mjs --check `6 files, all as committed`; mut106 `82
of 82 FAIL, as they must` (three new); smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`.
Not run again: q97, the inventory, q105 and q102 (the page is byte for byte the last round's and nothing they read changed), and the rest of the kit.

### Review round 4
Two findings, from the install and the tests checkers, on 5a6758b. Both reproduced first and both real; none rejected. Both were words in
the notes: nothing in the app changed (no app commit this round, cache v130), and no icon.
1. **Phone step 4 named the maskable icon by its side (real).** "The right-hand 512" was read in Chromium 141 in a wide window only. The
   Chrome on this Mac (159.0.8154.59, run as a separate headless process with a throwaway profile; probe106/fix4/scr/dt159x.mjs and
   dock.mjs, pictures dt159-555.png and dock-chrome.png) puts the two 512s side by side with DevTools 780 px wide or more, and one above
   the other at 770 px or less. Docked at the side DevTools opens about 555 px wide, so there nothing is on the right: the maskable one
   is the bottom picture, and the first 512 is one the tick box cuts. Chromium 141 at that width keeps them side by side with the
   maskable one past the window's right edge. Their order is the same everywhere looked at: icon-192, icon-512, the maskable one. Step 4
   above, round 3's note and the contact sheet's line now say the last of the three, the one with the smaller fred, and where it sits in a
   wide and in a narrow DevTools. Take step 4's words for the log's QA entry. The rest of the step holds in Chrome 159: the box
   cuts all three, and the two lines are about screenshots.
   - No new check: no test can read a note's words, and what the new words stand on was held already. The manifest's order, the maskable one
     last, is q106 files (mutant order; the check's line now says why the order matters); the smaller fred is q106 fred (74%
     against 86%); what the circle cuts is q106 mask (mutants anysafe, any192). DevTools itself is still not driven by q106.
   - The contact sheet: one line of index.html and of the script that makes it (probe106/looks/make.mjs). Made again into a scratch
     folder, the page and every picture came out byte for byte the sheet's.
2. **HANDOFF.md's q106-icon row still ended "not yet reviewed" (real).** True at the build, never changed after. It now names the rounds done.

Runs (Mac Studio, Dec 16, wt-q106 at 5a6758b, page sha1 a09b99e0, main fred/null.html 832de64; one at a time; logs probe106/fix4/runs/): npm
test 1834 pass, 0 fail; q106 `OK: item 106: The new app icon (79 checks)`; make-icons.mjs --check `6 files, all as committed`; mut106 `82
of 82 FAIL, as they must` (none new); smoke `OK: kit2 smoke: every tab opens, no errors (14 checks)`.
Not run again: q97, the inventory, q105 and q102 (the page is byte for byte the last round's and nothing they read changed), and the rest of the kit.

### Review round 5
Dry: the three checkers (look, install, tests) found nothing on 5a6758b (Dec 16), so the review ends here, head 5a6758b, cache v130, page sha1 a09b99e0; the tests checker's own runs: q106 `OK (79 checks)`, mut106 `82 of 82 FAIL, as they must` (probe106/check5-tests/).

### Kit step
Dec 16, Mac Studio. The whole kit passed on its first run. No app change (head 5a6758b, cache v130), no kit code change, no screen added, no
exemption, no step limit changed. The kit and the worktree were clean when the step began (wt-q106 holds only its untracked
node_modules link); fred106/null.html built again with mknull.sh, sha1 a09b99e0, the reviewed page byte for byte. Scripts and logs in kit106/
(whole.sh, waitfor.sh, runs/).
- **Screens: none, as the build said.** `git diff 832de64 HEAD` is the 13 files; in index.html only the icon `<link>` lines and APP_BUILD change,
  and the page built from it differs from main's (fred/null.html) in those lines alone. Nothing else in the page names an icon file. So
  lib/screens.mjs is untouched and its 225 screens all ran here (no `skipped (needs ...)` line). The skip itself, in run() since item 91,
  tried on main before item 105 (fred/null-26db949-v128.html): `race-share-pr: skipped (needs css:.sc-btn)`, contrast OK on the rest.
- **The run** (07:36-12:22, KIT_ITEMS and KIT_MAIN unset, main fred/null.html 832de64; output kit106/runs/runkit-1.txt, logs
  kit2/logs/runkit-20261216-073655-31459): `kit: OK: 25 steps passed, 0 item tests skipped (17127 s)`. answer 1834 pass, 0 fail; smoke 14
  checks; contrast 225 screens (476 checks, 4 known on main); layout 207 screens (591 opened) at 320/375/430 and 225 (645) at 390, no new
  failures, the known ones item 105's count at each width (1012, 1021, 1099, 1015 s); inventory nothing removed (7 checks); motion 233
  screens (56 checks, 1243 s); budgets below; q91 324, q92 285, q93 209, q95 43, q96 101, q97 128, q98 321, q99 8650, q100 388, q101 428,
  q102 347 (two kpaint notes, each read 3 times, no network drop in either), q103 262, q104 278, q105 100 (94 in its own kit step: its
  main section reads main with item 105 now), q106 79 (37 s). Each of the 25 logs ends on its own OK line and none has a FAIL line.
- **budgets**: `OK: fred world budgets: 225 screens ... (host reference 1.01-1.7 ms, quiet at most 1.8) ...; 81 screens and 4 self-tests
  read again (85 readings in 1 pass, the host busy in the walk); ... (73 checks)` (3414 s; 2047 s at item 105). Spotify's renderer ran at
  100-140% CPU for most of the walk and went quiet by itself before the pass, which then judged all 85. Most nodes 797 and most running 30
  (journal-world-winter), costliest frame 1.99 ms of 4 (journal-world-run), slowest of 4121 inserts 39.3 ms of 50 at 6x
  (journal-world-sun, the World's known one: under the limit this time, so no reading alone was needed).
- Step times against the 1500 s limit: the longest are motion 1243 s and layout-390 1099 s, under about 1400: no new limit.
- The same after the run: the app head, the page (built once more, byte for byte) and the kit's code. While it ran only this file changed (9b174cc,
  the round 5 line; no step reads it), and q91's own two backup files, which its test writes. So this run is the clean end-to-end run too; no
  second one was needed.
- mut106 not run here: the review's last round ran all 82 on this page and head (82 of 82 FAIL), and no check changed since.
- Open, for Mark or later, unchanged: the maskable icon's shadow tip (74% as the spec says; 72%, 66% or no shadow are the other choices), his phone steps
  (Build), sw.js's cache.addAll taking files up to ten minutes old (main's way too). Next: the log and the merge.

### Kit step: clean run
Dec 16, Mac Studio, on the final page and kit: app head 5a6758b (cache v130), fred106/null.html built again with mknull.sh, sha1 a09b99e0,
kit dd2b666.
- **Mutants, run now**: `mut106: 82 of 82 FAIL, as they must` (12:26-12:30; log kit106/mut/mut-1.txt, each mutant's own q106.log beside it).
  Each fails on a q106 check, none on a crash or a patch that no longer applies. No patch and no check changed.
- **The run: the kit step's own stands, none made again.** It ran 07:36-12:22 on the same app head and page with the kit at 29aff96. From there
  to dd2b666 git has only DECISIONS.md, HANDOFF.md and RESUME.md, which no step reads; the only other files written since it began are ones the tests write
  themselves (pages beside null.html, q91's two backups, the inventory's log). Main's page (fred/null.html, 832de64) was not rebuilt either. Its
  last lines: `q105: OK: item 105: Races, the share card (100 checks) (312 s)`, `q106: OK: item 106: The new app icon (79 checks) (37 s)`,
  `kit: OK: 25 steps passed, 0 item tests skipped (17127 s)` (kit106/runs/runkit-1.txt, logs kit2/logs/runkit-20261216-073655-31459).
- Next: the log entry and the merge.

### Merge (Dec 18)
- Merged and live: Mark read the log, the publish findings and the release plan and said "Release it" (Dec 18, 2026); no one else's sign-off was
  asked (only fred is drawn). The log on q106-icon is 60d8c04 (QUEUE.md and QUEUE_LOG.md only; written from the finished results, two
  fact-checkers found 5 slips of wording, all real and put right, a fresh reader none in 190 claims). Main 5ebba49 (v130) is the merge of it onto 9fa1ef0
  (832de64 and five news commits, data/ only): against its first parent the 13 files and the two queue files. On the merged tree: npm test 1834
  pass, 0 fail; the page built from it sha1 a09b99e0, the kit step's byte for byte, so the long run was not made again; smoke OK (14 checks); q106
  `OK (79 checks)`. The live sw.js read fred-shell-v129 until 20:17:44 EST and fred-shell-v130 at 20:17:59. Both CI runs of 5ebba49 (news-ci
  50424087084, answer-sheet 50424087063) succeeded on the first try. Live, all 129 published files are main's byte for byte; fresh Chromium and WebKit install the
  worker with its 11 files, no manifest or installability error, no page error; offline it opens as v130 (Chromium).
- Release scripts, the plan and the findings: probe106/release/ (RELEASE-PLAN-106.md, 1-merge-locally.sh, 2-publish.sh, undo.sh), rehearsed on a
  copy of the repo with a pretend GitHub. undo.sh compares item 106's own 13 files with 832de64, so later fixes elsewhere do not stop it; a later
  change in one of the 13, or a later cache, does.
- fred/null.html and fred/sw.js are now main with item 106 (a09b99e0, c8aa8f6e; fred106's byte for byte); the page before is fred/null-832de64-v129.html
  (64d6d471), beside the older ones. No screen came with item 106, so none is newly run on main.
- q106's main section taught: main with a part of item 106 (a new link or v130 in its page, or a new icon in the SHELL of the sw.js beside main's own
  null.html) has the four links whole and no other, CACHE = APP_BUILD in that sw.js, and a SHELL with the six icons and all 832de64's had, none twice, each
  a file of the checkout. Not read on main, and so not claimed: the rest of sw.js, the manifest, the icon files, package.json, icons.test.mjs and
  make-icons.mjs. A kept page (null-<sha>-vNNN.html) has no sw.js of its own, so the one beside it is not read (a note says so).
- A skeptic (Dec 18): five findings, all real, all fixed, none in the app: (1) links and SHELL names inside a comment were read as there (linksOf and
  shellOf now leave comments out); (2) the page before the merge with item 106's worker passed as main before it; (3) the check's name said the sw.js
  was "its own build's" where only CACHE and SHELL are read, and a file twice in SHELL, or one not there, passed (nothing would install);
  (4) the header's list of what is not read on main was too short; (5) older than item 106: one kitcloud.html served every page in fred/ and was
  rebuilt only by date, so a signed-in screen of a kept page would have shown main. It is now written again whenever it is not that page's copy
  (v130, v129, v128 and v130 again asked in turn, each its own; the same page asked twice is not written twice; privacy, plan-avatar-rider,
  desktop-avatar-rider and race-win-rider open on it with no error). No kit test opened one, so no earlier result changes.
- Runs (Mac Studio, one at a time, every QNN_REPO wt-q106, page and main both the new fred/null.html; probe106/merge/): all of q106 `OK (80 checks)`,
  its main section on the kept page `OK (5 checks)`; q105 cache,button,budgets,copy,offline,main `OK (55 checks)`; q104 main `OK (38 checks)` and
  cache,trigger `OK (16 checks)`; q103 cache,sync,main `OK (19 checks)`; q102 icon,main `OK (9 checks)`; q101 main `OK (3 checks)`; q100 main,land `OK (7
  checks)`; q99 main `OK (1 checks)`; q98 main,media `OK (7 checks)`; q97 main,still,restyle `OK (10 checks)`; q93 `OK (209 checks)`; q95 `OK (43
  checks)`; q96 fields,late `OK (30 checks)`; smoke `OK (14 checks)`. These ran before fixes 1-5; after them all of q106 again `OK (80 checks)`.
  The whole kit was not run again.
- mut106: ten more main pages (92 in all): no links, an icon or an old file out of main's SHELL, an older worker, the old version, the links or the SHELL line in a
  comment, a file twice, a file not there, the old page with the new worker. Whole set on the final test: `92 of 92 FAIL, as they must`.
- Publishing: the deploy action sometimes finds "0 artifacts" half a second after storing one (actions/deploy-pages issue 451; Oct 13, Dec 4, 16 and
  18). Start a new answer-sheet run, never "Re-run failed jobs". A retry is proposed (probe106/release/proposed/publish-retry.patch), not decided.
- News jobs, found on the way, not item 106's: the 400 KB limit (the fix is on the local branch news-size-limit, 2f4cb2d, waiting for Mark); the World
  Triathlon and Anthropic keys are refused (Mark's to renew, in the repository's secrets).
- Open: Mark's phone steps (Build). Next: the app, its context, the to-do list and the priorities go to ChatGPT for an audit (Mark, Dec 18).
