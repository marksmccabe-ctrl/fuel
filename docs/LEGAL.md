# Legal and data-use records

Approvals and permissions fred relies on, with what each one allows. The code that enforces each one is named under it.

## IRONMAN: reading ironman.com (item 53)

IRONMAN has approved fred reading ironman.com for (a) IRONMAN Pro Series standings and (b) the upcoming race calendar. Nothing else on
ironman.com is read (no results pages, athlete pages, course or aid-station pages, photos). Approved {date}, by {name}, see {email}.

> **Mark: paste the approval email's text here** (the whole email, with its date and sender), and fill in {date}, {name} and {email}
> above.

```
{the approval email}
```

### What fred reads, and how

- **Exactly these addresses**, nothing else on ironman.com or its subdomains (`scripts/news/lib/ironman.mjs`, `IM_ALLOW`):
  - `https://www.ironman.com/proseries/standings` (and `/proseries/standings/{year}`, where that page redirects to the current season);
  - `https://www.ironman.com/races` (the race calendar);
  - `https://www.ironman.com/robots.txt`, read first so the site's crawl rules are respected.

  The fetcher refuses every other ironman.com address before any request is made: link checks, feeds, articles, JSON calls, and redirects
  that would leave the list (`scripts/news/lib/fetch.mjs`). A test proves it (`tests/news/ironman.test.mjs`).
- **Facts only.** Standings: rank, athlete, country, points, races counted, for women and men. Calendar: each upcoming IRONMAN and
  IRONMAN 70.3 race's name, date, place, series flags (Pro Series, World Championship, Regional Championship) and its official race page
  link. The pages themselves are never stored, not even in the job's cache. The last good facts are kept in `data/ironman.json`.
- **Only in the GitHub Actions news jobs.** Nothing else reads ironman.com: not the app, and not a run on any other machine.
- **How often.** The calendar at most once a day (the daily job). The standings at most once a day in a race week (Monday to Sunday with
  a Pro Series or World Championship race), plus the news-results run on Sunday night and Monday morning.
- **Who is asking.** Every request carries the User-Agent `fred-news (+https://fuel.bluebirdmultisport.com; hello@flipturncreative.com)`.
- **Errors and blocks.** On an HTTP error, a refusal (401, 403, 429, a bot-check page, robots.txt) or a page fred cannot read, fred makes
  no more ironman.com requests that run and logs the reason. The last good copy stays in place and the app keeps showing it.
- **Never passed to the AI.** No standings row, race name or place from ironman.com goes into any AI prompt. The story of a race on the
  ironman.com calendar asks about "the race". The Pro Series is no longer read from news reports.
- **Credited wherever it shows.** "Standings: IRONMAN Pro Series ↗" (the official standings page) and "Race calendar: IRONMAN ↗" (the
  official race calendar) appear on every screen that shows these facts: News › Racing, the race page, the pro card and Pros you follow.

### Still never read

Every other ironman.com page, and T100 (t100triathlon.com), PTO (protriathletes.org) and every other site's results pages. fred links to
them only. See `docs/NEWS.md`.

## Crew likenesses (item 100)

fred's Plan page shows five of "the crew" each day: cartoon drawings of real friends of Bluebird Multisport, drawn by the design chat
(the fred world bundle, `FW.FRIENDS`). Only the drawings ship: no surname, team, home town or story. With Settings › fred world ›
Show their names on (it is off unless a rider turns it on), each drawing has the person's first name under it. Every user of fred can
see them.

Each person below agreed to their drawing and their first name being shown to every user of fred. Mark confirmed each one's consent on
Nov 30, 2026.

| # | First name | Consent confirmed | What they agreed to |
|---|---|---|---|
| 0 | Ryan | Nov 30, 2026 | their drawing and first name, shown to every user |
| 1 | Dustin | Nov 30, 2026 | their drawing and first name, shown to every user |
| 2 | Chelsea | Nov 30, 2026 | their drawing and first name, shown to every user |
| 3 | Bobby | Nov 30, 2026 | their drawing and first name, shown to every user |
| 4 | Anne | Nov 30, 2026 | their drawing and first name, shown to every user |
| 5 | Heather | Nov 30, 2026 | their drawing and first name, shown to every user |
| 6 | Luke | Nov 30, 2026 | their drawing and first name, shown to every user |
| 7 | Mark | Nov 30, 2026 | their drawing and first name, shown to every user |
| 8 | Maria | Nov 30, 2026 | their drawing and first name, shown to every user |
| 9 | Rob | Nov 30, 2026 | their drawing and first name, shown to every user |
| 10 | Marc | Nov 30, 2026 | their drawing and first name, shown to every user |
| 11 | Katie | Nov 30, 2026 | their drawing and first name, shown to every user |
| 12 | Bentley | Nov 30, 2026 | their drawing and first name, shown to every user |
| 13 | John | Nov 30, 2026 | their drawing and first name, shown to every user |
| 14 | Steve | Nov 30, 2026 | their drawing and first name, shown to every user |
| 15 | Julia | Nov 30, 2026 | their drawing and first name, shown to every user |
| 16 | Chiara | Nov 30, 2026 | their drawing and first name, shown to every user |
| 17 | Rob | Nov 30, 2026 | their drawing and first name, shown to every user |
| 18 | Paul | Nov 30, 2026 | their drawing and first name, shown to every user |

\# is the friend's index in `FW.FRIENDS` and in the app's `CREW_NAMES` (index.html). Two friends are Rob (9 and 17); they never show on
the same day.

### How to withdraw

Anyone in the crew can withdraw at any time by emailing Mark. Their drawing and first name are taken out in the next build of fred.

### Where the code holds it

- The drawings: the fred world bundle (`FW.friend`, `FW.FRIENDS`), inlined in index.html; the crew's daily five: `crewDay` and
  `crewOf` in index.html (`tests/engine/crew.test.mjs`).
- The first names: `CREW_NAMES` in index.html, shown only with Settings › fred world › Show their names on (`settings.crewNames`).
- The race site (item 104): on a race's detail, two (four on a wide screen) of the race date's five (`rwComp` in index.html), drawings
  only, no names, each in their own look in a cheering pose (`rwCheer`; a friend whose own drawing is a mishap, Marc's flat tyre, is
  left out there) (`tests/engine/racewin.test.mjs`).
- All of it: off with Settings › fred world › Show the crew (`settings.crewShow`).
