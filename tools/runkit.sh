#!/bin/sh
# usage: sh runkit.sh <page> [checkout]   -- the whole kit, one step at a time (4-CPU machine), on one built test page
#   page      a null.html built by tools/mknull.sh from the checkout (Firebase off, sw.js beside it)
#   checkout  the fred checkout the page was built from (default: FRED_REPO, else the repo the kit is a worktree of): the answer sheet runs there, and its history says
#             which item tests apply
# Steps, in order:
#   answer     cd <checkout> && npm test (the answer sheet)
#   smoke      smoke/smoke.test.mjs
#   contrast   contrast/contrast.test.mjs (every screen)
#   layout-W   layout/layout.test.mjs at each of its widths W (320, 375, 390, 430: its own default list, read from the file), one
#              process per width (each about 8 minutes; all four in one process pass the 1500 s limit), 100/150/200% text
#   inventory  inventory/inventory.mjs: snap the page, diff inventory/baseline-main.json against it with inventory/allow.json
#              (INV_REPO=<checkout>, so a KNOWN_ON_MAIN entry for a problem item NN fixes is off once item NN is in the checkout)
#   motion     motion/motion.test.mjs (all passes)
#   budgets    budgets/budgets.test.mjs (the fred world budgets on every screen, with its self-tests; a page with no fred world, none
#              of its parts (the bundle's tag, window.FW, fwMount), main before item 97, passes with "OK: no fred world in this page";
#              one with only some of them fails). Its frame rule is judged only next to a quiet host (the
#              host reference, budgets/hostref.html, read with the screen held still): on a busy machine (screen sharing with a busy
#              screen, another browser test) the screens it could not judge, and only those, are read again after the walk once the
#              reference reads quiet (its last line says how many); those still not judged when its passes or its time are used up
#              fail it with "host busy ... frame not judged" lines, which give the page no verdict, neither OK nor FAIL on those
#              frames (their other rules are still judged): run it again when the machine is quieter
#   qNN        every item test qNN/qNN.test.mjs, in item order (q100 after q99, q101 after q100, q102 after q101, q103 after q102, q104 after q103, q105 after q104, q106 after q105), when item NN is in <checkout>: its history has a commit "qNN: ...",
#              "qNN WIP ..." or "Merge item NN ..." (main before an item is merged has none, so that item test is skipped and says so).
#              KIT_ITEMS="91 93" runs just those, KIT_ITEMS=all runs every one, KIT_ITEMS=none none. A test KIT_ITEMS leaves out whose
#              item IS in the checkout prints "skipped, not chosen (KIT_ITEMS=...), but item NN is in this checkout", and the kit line
#              counts them ("(n of them in this checkout, left out by KIT_ITEMS)"): leave KIT_ITEMS unset to check every merged item
#              on the page (an item's proof run should). A test whose usage line (line 1)
#              asks for [main null.html] gets KIT_MAIN as its second argument (default: <scratchpad>/fred/null.html, main with
#              Firebase off). QNN_REPO defaults to <checkout>.
# Output (stdout): a first line naming the page, checkout and log folder; one line per step, "name: <the step's final line> (<n> s)";
#   a last line "kit: OK: ..." or "kit: FAIL n of m steps ...". A step passes only when it exits 0 and its final line starts with "OK:".
#   A failing step shows its final line ("FAIL n"), or "FAIL (exit n) <last Error line>" when it crashed, or "FAIL timeout ..." when
#   it ran past KIT_TIMEOUT seconds (default 1500 per step; budgets KIT_TIMEOUT_BUDGETS, default 7200). Every step's full output is in the log folder (KIT_LOGS, default
#   <kit>/logs/runkit-<date-time>/<name>.log). Exit status: 0 when every step passed.
PAGE="$1"; KIT="$(cd "$(dirname "$0")/.." && pwd)"
CO="${2:-${FRED_REPO:-$(dirname "$(git -C "$KIT" rev-parse --path-format=absolute --git-common-dir)")}}"
[ -n "$PAGE" ] && [ -f "$PAGE" ] || { echo "usage: sh runkit.sh <page> [checkout]   (page not found: $PAGE)"; exit 2; }
[ -f "$CO/package.json" ] || { echo "usage: sh runkit.sh <page> [checkout]   (no package.json in the checkout: $CO)"; exit 2; }
PAGE="$(cd "$(dirname "$PAGE")" && pwd)/$(basename "$PAGE")"; CO="$(cd "$CO" && pwd)"
SCRATCH="$(dirname "$KIT")"
# GNU timeout, or tools/timeout.pl where there is none (macOS)
command -v timeout >/dev/null 2>&1 && TMO=timeout || TMO="perl $KIT/tools/timeout.pl"
MAIN="${KIT_MAIN:-$SCRATCH/fred/null.html}"; T="${KIT_TIMEOUT:-1500}"
LOGS="${KIT_LOGS:-$KIT/logs/runkit-$(date +%Y%m%d-%H%M%S)-$$}"; mkdir -p "$LOGS"
unset LAYOUT_ONLY LAYOUT_SCALES LAYOUT_ALL LAYOUT_DEBUG MO_PASS MO_DEBUG MO_INSPECT_ALL KC_DEBUG KC_HIDDEN INV_VERBOSE Q93_ONLY BUDGETS_DEBUG BUDGETS_SELF BUDGETS_INS_ALL
export LC_ALL=C
BUILD="$(grep -o "APP_BUILD *= *'[^']*'" "$PAGE" | head -1 | sed "s/.*'\(.*\)'/\1/")"
HEAD="$(git -C "$CO" log -1 --format='%h %s' 2>/dev/null | cut -c1-60)"
echo "runkit: page $PAGE (${BUILD:-no APP_BUILD}), checkout $CO (${HEAD:-not a git checkout}), logs $LOGS"
START=$(date +%s); N=0; BAD=0; SKIP=0; SKIPIN=0

# the answer sheet: node --test ends with its counts ("pass N", "fail N", then duration_ms); make them one OK / FAIL line
npmline() {
  p=$(grep -aE '^[^ ]+ pass [0-9]+$' "$1" | tail -1 | awk '{print $NF}')
  f=$(grep -aE '^[^ ]+ fail [0-9]+$' "$1" | tail -1 | awk '{print $NF}')
  if [ "$2" = 0 ] && [ "$f" = 0 ] && [ -n "$p" ] && [ "$p" -gt 0 ]; then echo "OK: answer sheet (npm test) $p pass, 0 fail"
  elif [ "$2" != 124 ]; then echo "FAIL ${f:-?} (npm test exit $2: ${p:-?} pass, ${f:-?} fail)"; fi
}

# step <name> <dir> <command...>: run one step in <dir>, its output into <name>.log, and print its summary line
step() {
  name="$1"; dir="$2"; shift 2; log="$LOGS/$name.log"; t0=$(date +%s); N=$((N + 1))
  (cd "$dir" && exec $TMO "$T" "$@") > "$log" 2>&1; e=$?
  s=$(( $(date +%s) - t0 ))
  [ "$name" = answer ] && npmline "$log" "$e" >> "$log"
  last="$(grep -av '^[[:space:]]*$' "$log" | tail -1)"
  if [ "$e" = 0 ] && [ "${last#OK:}" != "$last" ]; then echo "$name: $last ($s s)"; return 0; fi
  BAD=$((BAD + 1))
  if [ "$e" = 124 ]; then echo "$name: FAIL timeout after $T s, last line: $last"
  elif [ "${last#FAIL}" != "$last" ]; then echo "$name: $last ($s s)"
  else err="$(grep -aE 'Error|error:' "$log" | tail -1)"; echo "$name: FAIL (exit $e) ${err:-$last} ($s s)"; fi
  return 1
}

# inco <NN>: is item NN in the checkout's history (a "qNN: ...", "qNN WIP ..." or "Merge item NN ..." commit)? A folder that is not a
# git checkout counts every item in
inco() {
  git -C "$CO" rev-parse --git-dir > /dev/null 2>&1 || return 0
  git -C "$CO" log --format=%s HEAD | grep -qE "^q$1([: ]|\$)|^Merge item $1([^0-9]|\$)"
}
# applies <NN>: does item NN's test run: KIT_ITEMS names it (or says all), or KIT_ITEMS is unset (auto) and item NN is in the checkout
applies() {
  case " $(echo "${KIT_ITEMS:-auto}" | tr ',' ' ') " in
    *" all "*) return 0 ;; *" none "*) return 1 ;; *" auto "*) ;; *" $1 "*) return 0 ;; *) return 1 ;;
  esac
  inco "$1"
}

step answer "$CO" npm test
step smoke "$KIT/smoke" node smoke.test.mjs "$PAGE"
step contrast "$KIT/contrast" node contrast.test.mjs "$PAGE"
WIDTHS="$(sed -n "s/.*process.argv\[3\] || '\([0-9,]*\)'.*/\1/p" "$KIT/layout/layout.test.mjs" | head -1)"
for w in $(echo "${WIDTHS:-320,375,390,430}" | tr ',' ' '); do step "layout-$w" "$KIT/layout" node layout.test.mjs "$PAGE" "$w"; done
# INV_REPO: a KNOWN_ON_MAIN entry an item fixes (until: NN) applies only while item NN is not in this checkout
if [ -f "$KIT/inventory/allow.json" ]; then step inventory "$KIT/inventory" env "INV_REPO=$CO" node inventory.mjs "$PAGE" "$KIT/inventory/allow.json"
else step inventory "$KIT/inventory" env "INV_REPO=$CO" node inventory.mjs "$PAGE"; fi
step motion "$KIT/motion" node motion.test.mjs "$PAGE"
# budgets has a limit of its own (KIT_TIMEOUT_BUDGETS, default 7200 s; 2700 until item 105): its walk grows with the screens (194 took 1379 s
# on a quiet Mac in item 102's kit step, 1315 s for 179 the day before) and each busy reading of the host reference adds up to 40 s of
# waits; item 102's second run reached 1500 s two screens short of the end, four screens read again while Time Machine ran. Still a limit:
# a hung walk stops. Item 105's kit step: 225 screens take about 1800 s on a quiet Mac (220 took 1748-1789 s at item 104), and a host busy
# now and then (alone: 24 of the 97 screens it read frames on read again, 38 reads more, each a 20 s wait and its windows; 14 still busy)
# took the walk past 2700 s twice, 21 and 17 screens short of the end, with no verdict on any of them; with 3600 s the walks ended, in 2992
# to 3182 s, each with 8 to 29 screens left "host busy", and one such screen failed the run. So budgets now reads those again itself, and
# only those, once its reference reads quiet (its readAgain): about 20 s a screen, and the waits for the host (a pass waits up to 1200 s, longer
# than Time Machine's hourly backup, about 16 minutes), none started later than 6600 s after its start (its BUDGET.endMs). 7200 s is that and
# 600 s more, longer than any one reading with its waits (about 200 s), so budgets ends on its own lines and not on this limit: a smaller
# KIT_TIMEOUT_BUDGETS can cut the passes off with no verdict. On a quiet Mac it takes none of it. A limit is no check: every frame is still
# judged only next to a quiet host, and a host that stays busy still ends FAIL on its host busy lines
T0="$T"; T="${KIT_TIMEOUT_BUDGETS:-7200}"; step budgets "$KIT/budgets" node budgets.test.mjs "$PAGE"; T="$T0"

# in item order (q91 ... q99, then q100, q101, q102, q103, q104, q105, q106: a plain glob would put q100 to q106 first); the folder holds no spaces
for t in $(for f in "$KIT"/q*/q*.test.mjs; do n="${f##*/q}"; echo "${n%.test.mjs} $f"; done | sort -n | cut -d" " -f2); do
  [ -f "$t" ] || continue
  dir="$(dirname "$t")"; name="$(basename "$t" .test.mjs)"; n="${name#q}"
  if ! applies "$n"; then
    SKIP=$((SKIP + 1))
    # a test KIT_ITEMS leaves out although its item is in the checkout says so: the kit then has not checked that item on this page
    if inco "$n"; then SKIPIN=$((SKIPIN + 1)); echo "$name: skipped, not chosen (KIT_ITEMS=\"$KIT_ITEMS\"), but item $n is in this checkout: unset KIT_ITEMS (or name $n) to run it"
    else echo "$name: skipped, item $n is not in this checkout (no q$n or Merge item $n commit; KIT_ITEMS=$n runs it)"; fi
    continue
  fi
  repo="$CO"; case "$n" in ''|*[!0-9]*) ;; *) eval "repo=\${Q${n}_REPO:-\$CO}" ;; esac
  if head -1 "$t" | grep -q '\[main null.html\]'; then step "$name" "$dir" env "Q${n}_REPO=$repo" node "$(basename "$t")" "$PAGE" "$MAIN"
  else step "$name" "$dir" env "Q${n}_REPO=$repo" node "$(basename "$t")" "$PAGE"; fi
done

TOTAL=$(( $(date +%s) - START ))
IN=""; [ "$SKIPIN" = 0 ] || IN=" ($SKIPIN of them in this checkout, left out by KIT_ITEMS)"
if [ "$BAD" = 0 ]; then echo "kit: OK: $N steps passed, $SKIP item tests skipped$IN ($TOTAL s)"; exit 0; fi
echo "kit: FAIL $BAD of $N steps ($SKIP item tests skipped$IN, $TOTAL s)"; exit 1
