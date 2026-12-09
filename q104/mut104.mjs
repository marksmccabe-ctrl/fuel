// item 104's mutants: each a copy of the item page with one change, in <BASE>/mut104-<name>/ (null.html and sw.js); q104 runs the sections
// that guard it (Q104_ONLY) and must end FAIL. node mut104.mjs [name,name]  -> <BASE>/w/mut104.log (one line per mutant)
// MUT_SRC (default fred104/null.html, q104-race) and MUT_BASE (default probe104) override the paths. DRY=1 only builds them.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const SRC = process.env.MUT_SRC || '/Users/markmccabe/code/fuel-work/fred104/null.html', BASE = process.env.MUT_BASE || '/Users/markmccabe/code/fuel-work/probe104';
const KIT = path.dirname(new URL(import.meta.url).pathname), MAIN = process.env.MUT_MAIN || '/Users/markmccabe/code/fuel-work/fred/null.html';
const src = fs.readFileSync(SRC, 'utf8'), sw = fs.readFileSync(path.join(path.dirname(SRC), 'sw.js'), 'utf8');
const rep = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error('mutant: ' + JSON.stringify(a.slice(0, 80)) + ' found ' + n + ' times'); return s.replace(a, () => b); };
const FRESH = "function rwFresh(r){ if(!r || r.source==='csv') return false; const o=rwState(); return !rwOwn(o.done, r.id) && String(r.updatedAt||r.createdAt||'')>o.since; }";
const OPEN = "if(window.FW && rwFresh(r)){ if(fwOn() && 'MutationObserver' in window) RW.go=true; else rwMark([r.id]); }";
const GO = "function rwGo(){ if(!RW.go || !RW.id || !document.querySelector('#rdWin .rw-s.fwm-go')) return; RW.go=false; if(RW.mo) RW.mo.disconnect(); rwMark([RW.id]); }";
const SWEEP = "\n  races.forEach(r=>{ if(r && r.status==='done' && r.id && !rwOwn(o.done, r.id) && (at(r.updatedAt||r.createdAt)<=o.since || had && !had.has(r.id) && at(r.createdAt)<=o.since)){ o.done[r.id]='old'; n++; } });";
const DRAW0 = "if(!box || !RD.root || RD.root.hidden || !r || !F || !F.bird || !F.riderOutfit || !F.box) return;";
const FIG = "function rwFig(c, rider){ const F=window.FW; return c.t==='f' ? F.bird({champ:true}) : c.t==='r' ? F.riderOutfit(rider, [], {medal:true, armL:'up', armR:'up'}) : F.friend(c.i, c.p || rwCheer(c.i, 0)); }";
const CSSP = '@media print{ .rw-arch,.rw-art{display:none!important} .rd-hero>.rw{margin:12px 0 0;padding:0} .rw-ban{margin:0;max-width:none;border:1px solid;background:none;color:inherit} }';
const CSSF = '@media (forced-colors:active){ .rw-arch,.rw-art{display:none!important} .rd-hero>.rw{margin:12px 0 0;padding:0} .rw-ban{margin:0;max-width:none;border:1px solid CanvasText} }';
const PARK = "function rwPark(on){ if(RWPK===!!on) return; RWPK=!!on; fwViews(); }";
const KEYS = ", .rf-modal:not([hidden]), .cag-modal:not([hidden])')) return;";
const CSSS = ".rw-s{position:absolute;bottom:0} .rw-s>svg{display:block;width:100%;height:100%}";
const RO = "  if(RW.ro && RW.ra!==art){ RW.ro.disconnect(); RW.ro.observe(art); RW.ra=art; }";
const M = [
  ['cache', 'cache', s => rep(s, "const APP_BUILD='fred-shell-v128';", "const APP_BUILD='fred-shell-v127';")],
  // 104.1: which races
  ['nopr', 'trigger', s => rep(s, "return m && m[3]===t ? m : null; };", "return null; };")], /* PRs left out: only podiums */
  ['noplace', 'trigger', s => rep(s, "places=K.placings(r).filter(x=>x.place!=null && x.place<=3)", "places=K.placings(r).filter(x=>x.place!=null && x.place<=3 && x.k==='ag')")], /* gender and overall podiums left out */
  ['top5', 'trigger', s => rep(s, "x.place!=null && x.place<=3)", "x.place!=null && x.place<=5)")], /* a 4th or 5th counts */
  ['notime', 'trigger', s => rep(s, "if(!r || r.status!=='done' || K.totalSec(r)==null) return null;", "if(!r || r.status!=='done') return null;")], /* a podium with no finish time */
  ['selected', 'trigger', s => rep(s, "const o=L.find(x=>x && x.id==='w-overall'),", "const o=L.find(x=>x && x.id==='w-overall' && (r.wins.selected||[]).includes(x.id)),")], /* only the lines ticked for the card */
  ['stalepr', 'trigger', s => rep(s, "return m && m[3]===t ? m : null; };", "return m; };")], /* round 2 (the checker's): a saved PR line kept whatever the race's time now: a Replace with a slower time still "PR" */
  ['nofallback', 'trigger', s => rep(s, "const m=g.length && pr(g) || pr(rwGen(r)),", "const m=g.length ? pr(g) : pr(rwGen(r)),")], /* round 2: saved wins with no PR line at this time trusted: a Replace with a faster time (a real PR) shows no site */
  ['explaindiv', 'trigger', s => rep(s, '<div class="rw-art" aria-hidden="true"></div></div>`; }', '<div class="rw-art" aria-hidden="true"></div><div class="rw-x" style="font-size:.8125rem;text-align:center;padding:4px 0">Your race site plays once on this device.</div></div>`; }')], /* round 2 (the checker's): an explanation line in a div */
  ['ordinal', 'trigger', s => rep(s, "W.places.map(x=>RaceKit.rankText(x.place, x.finishers, ({ag:'AG', gender:'gender', overall:'overall'})[x.k]))", "W.places.map(x=>RaceKit.ordinal(x.place)+' '+({ag:'AG', gender:'gender', overall:'overall'})[x.k])")], /* round 1: a place worded as the hero's percentile chips are ("3rd AG" under "90th AG") */
  ['ontab', 'trigger', s => rep(s, "<div class=\"lr-btns\">${lines.length?", "${rwHTML(r)}<div class=\"lr-btns\">${lines.length?")], /* the site on the Races tab's card too */
  ['oncele', 'trigger,once', s => rep(s, "<p class=\"rf-cele-sub\">${up ? esc([r.name", "${up ? '' : `<div class=\"rd-hero\">${rwHTML(r).replace(' id=\"rdWin\"', '')}</div>`}<p class=\"rf-cele-sub\">${up ? esc([r.name")], /* review round 6 (the reviewer's): the arch and its banner on Ready, Freddy too, over the graffiti, no figure in it */
  ['order', 'trigger', s => rep(s, "<p class=\"gf-note${info.pr?' pr':''}\">${esc(info.note)}${info.pr?GF_STAR:''}</p>\n    ${lines.length ?", "${lines.length ?")], /* the Last race card loses its note (item 1's card changed) */
  ['explain', 'trigger', s => rep(s, "<div class=\"rw-art\" aria-hidden=\"true\"></div></div>`; }", "<div class=\"rw-art\" aria-hidden=\"true\"></div><p class=\"rw-x\">Your race site plays once.</p></div>`; }")], /* an explanation line */
  // once per race per device
  ['replay', 'once', s => rep(s, GO, GO.replace(" rwMark([RW.id]); }", " }"))], /* the mark never spent: plays at every showing */
  ['noappopen', 'once', s => rep(s, "onAppOpen(()=>{ if(RW.go) return; document.querySelectorAll('#rdWin .rw-s').forEach(s=>{ const x=FWM.get(s); if(x) fwmUnarm(s, x); }); });", '')], /* a new app open moves it again */
  ['rmkeep', 'once', s => rep(s, OPEN, OPEN.replace(" else rwMark([r.id]);", ''))], /* Reduce Motion or the switch off keeps the mark: plays later */
  ['foldspend', 'once', s => rep(s, OPEN, OPEN.replace("RW.go=true; else rwMark([r.id]);", "RW.go=true; rwMark([r.id]);"))], /* round 1: spent at the showing (the old rule): a site under the fold never scrolled to loses its move */
  ['resizemove', 'once', s => rep(s, GO, GO.replace("RW.go=false; if(RW.mo)", "if(RW.mo)"))], /* round 1: after it played, a redraw (a new width) mounts it moving: it plays twice */
  ['restoremark', 'once', s => rep(s, "saveRaces(); const fin=raceFin(rr.ids); gfMarkSeen(fin); rwMark(fin); }", "saveRaces(); }")], /* round 1: a full backup's races not marked: they play */
  ['restoreall', 'once', s => rep(s, "const fin=raceFin(rr.ids);", "const fin=rr.ids;")], /* review round 5: a race to come in a restored backup marked too: its results typed in later never play, the site nor the graffiti */
  ['fileall', 'once', s => rep(s, "rwMark(raceFin(res.ids));", "rwMark(res.ids);")], /* review round 5: the same for a races file's race to come: its site never plays */
  ['updids', 'once', s => rep(s, "races[i]=r; res.updated++; res.ids.push(r.id); } else res.kept++;", "races[i]=r; res.updated++; } else res.kept++;")], /* review round 7 (the reviewer's): a races file or backup bringing the results of a race already here (same id, newer) not marked: its site and the graffiti play */
  ['nameids', 'once', s => rep(s, "races[j]=r; res.updated++; res.ids.push(r.id); } else res.skipped++;", "races[j]=r; res.updated++; } else res.skipped++;")], /* review round 7 (the reviewer's): the same for one stored over a race of the same name and date (Replace it with the imported one?) */
  ['rawids', 'once', s => rep(s, "saveRaces(); gfMarkSeen(res.ids); rwMark(raceFin(res.ids)); renderRaces();", "saveRaces(); gfMarkSeen(list.map(r=>r && r.id)); rwMark(raceFin(list.map(r=>r && r.id))); renderRaces();")], /* round 1: the file's own ids marked: a row with none (stored under a new id) plays */
  ['csv', 'once', s => rep(s, FRESH, FRESH.replace("if(!r || r.source==='csv') return false; ", "if(!r) return false; "))], /* csv imports play */
  ['jsonmark', 'once', s => rep(s, "gfMarkSeen(res.ids); rwMark(raceFin(res.ids));", "gfMarkSeen(res.ids);")], /* a races file's races not marked */
  ['noold', 'once', s => rep(rep(s, "races.forEach(r=>{ if(r && r.status==='done') o.done[r.id]='old'; }); n=1; }", "n=1; }"), SWEEP, '')], /* finished races already here when the mark begins: edited, they play */
  ['since', 'once,devices', s => rep(s, SWEEP, SWEEP.replace("(at(r.updatedAt||r.createdAt)<=o.since || had && ", "(had && "))], /* round 2: a finished race saved before the mark that came later (synced) is never marked: the Wins card's first save, a tick, makes it new */
  ['oldsweep', 'once,devices', s => rep(s, SWEEP, '')], /* round 2 (the checker's): round 1's mark: only the races here at its start are 'old' */
  ['arrive', 'devices', s => rep(s, "if(ch.race){ saveRaces(); rwState(had); }", "if(ch.race) saveRaces();")], /* round 2: nothing marked as sync brings races in: an old race synced down and saved again on another device plays here */
  ['replaceold', 'devices', s => rep(s, " races=rl; rwState(had); }", " races=rl; }")], /* review round 3: the account's data taken at sign-in (Replace) skips the first-arrival rule: an old race saved again elsewhere plays there */
  ['nocreated', 'devices', s => rep(s, SWEEP, SWEEP.replace(" || had && !had.has(r.id) && at(r.createdAt)<=o.since", ''))], /* round 2: an old race first reaching this device with a newer save's stamp plays here */
  ['appopenarmed', 'once', s => rep(s, "onAppOpen(()=>{ if(RW.go) return; document", "onAppOpen(()=>{ document")], /* round 2 (the checker's): a new app open unarms a site not yet seen: it loses its move */
  ['noraces', 'once', s => rep(s, "\nrwState(); /* this device's mark begins", "\nif(races.length) rwState(); /* this device's mark begins")], /* review round 3: no mark begun on a device with no races: a new rider's first win is old at its first showing */
  ['navopen', 'once', s => rep(rep(s, "rdBuild(); if(RD.root.hidden && !RD.opener) RD.opener=document.activeElement; RD.id=id;", "rdBuild(); const shut=RD.root.hidden; if(shut && !RD.opener) RD.opener=document.activeElement; RD.id=id;"), "focus({preventScroll:true}); rwOpen(getRace(id)||r); /* q104", "focus({preventScroll:true}); if(shut) rwOpen(getRace(id)||r); /* q104")], /* review round 7 (the reviewer's): the site armed only when the detail was shut: a race opened from another's detail (Last time here, Open that race) an empty arch, nothing parked */
  ['stillgo', 'once', s => rep(s, "const still=!RW.go; RW.k=k;", "const still=false; RW.k=k;")], /* a played race mounted to move: moves again at each showing */
  // edited, deleted
  ['markany', 'edit', s => rep(s, "if(RW.mo) RW.mo.disconnect(); if(!$('rdWin')) return rwPark(false);", "if(RW.mo) RW.mo.disconnect(); if(window.FW && rwFresh(r) && !$('rdWin')) rwMark([r.id]); if(!$('rdWin')) return rwPark(false);")], /* round 1 (the checker's): a showing with no site (a race to come, a race with no win) spends the mark: its results later never play */
  ['created', 'edit', s => rep(s, FRESH, FRESH.replace("String(r.updatedAt||r.createdAt||'')>o.since", "String(r.createdAt||'')>o.since"))], /* saved again into a win: never plays (created before the mark) */
  ['noclose', 'edit,motion', s => rep(s, "  if(a){ a.querySelectorAll('.rw-s').forEach(s=>fwMount(s, '')); a.textContent=''; } rwPark(false); }", "  rwPark(false); }")], /* closed: its figures left in the hidden detail */
  ['editgone', 'edit', s => rep(s, DRAW0, DRAW0 + " { const o0=rwState(), d0=o0.done[r.id]; if(!RW.go && d0 && d0!=='old' && String(r.updatedAt||'')>d0) return; }")], /* round 2 (the checker's): a played race saved again draws no figures */
  ['beatgone', 'edit', s => rep(s, DRAW0, DRAW0 + " if(!RW.go && races.some(x=>x.id!==r.id && x.status==='done' && x.type===r.type && String(x.date)>String(r.date) && RaceKit.totalSec(x)!=null && RaceKit.totalSec(x)<RaceKit.totalSec(r))) return;")], /* round 2 (the checker's): an older PR beaten later draws no figures */
  // the graffiti
  ['gfmark', 'graffiti', s => rep(s, GO, GO.replace(" rwMark([RW.id]); }", " rwMark([RW.id]); gfMarkSeen([RW.id]); }"))], /* the site spends the graffiti's mark */
  ['gfshared', 'graffiti', s => rep(s, OPEN, OPEN.replace("if(window.FW && rwFresh(r)){", "if(window.FW && rwFresh(r) && gfFresh(r)){"))], /* the site plays only while the graffiti is unseen */
  // visible HTML, AA
  ['ariahidden', 'html', s => rep(s, '<p class="rw-ban">', '<p class="rw-ban" aria-hidden="true">')],
  ['banclear', 'html', s => rep(s, 'padding:4px 12px;border-radius:8px;background:#1C2440;color:#fff;', 'padding:4px 12px;border-radius:8px;background:rgba(28,36,64,.15);color:#fff;')], /* white on the art and the hero's tint */
  ['noarch', 'html', s => rep(s, '<div class="rw-arch" aria-hidden="true"><i class="rw-p"></i><i class="rw-p rw-pr"></i><i class="rw-b"></i></div>', '<div class="rw-arch" aria-hidden="true"></div>')], /* round 1 (the checker's): no posts, no beam: the banner floats */
  ['ghostarch', 'html', s => rep(s, '.rw-arch{position:absolute;inset:8px 4% 0}', '.rw-arch{position:absolute;inset:8px 4% 0;opacity:0}')], /* review round 7 (the reviewer's): the arch laid out, never painted: the banner floats over the figures */
  ['ghostposts', 'html', s => rep(s, 'border-radius:4px 4px 0 0;background:#179BCC}', 'border-radius:4px 4px 0 0;background:transparent;border-color:transparent}')], /* review round 7: the posts there, seen by every style, with nothing painted */
  ['nochequer', 'html', s => rep(s, 'background:repeating-conic-gradient(#1C2440 0 25%,#fff 0 50%) 0 0/10px 10px}', 'background:#1C2440}')], /* review round 7: the beam a flat navy bar, no chequer */
  ['redpost', 'html', s => rep(s, 'border-radius:4px 4px 0 0;background:#179BCC}', 'border-radius:4px 4px 0 0;background:#E2463F}')], /* round 1 (the checker's): red posts */
  ['nowrap', 'html', s => rep(s, 'letter-spacing:.02em;text-align:center;overflow-wrap:anywhere}', 'letter-spacing:.02em;text-align:center;overflow-wrap:anywhere;white-space:nowrap}')], /* round 1 (the checker's): a banner that cannot wrap: the longest is cut at 320 px / 200% */
  ['beam', 'html', s => rep(s, 'width:fit-content;max-width:calc(92% - 40px);', 'width:fit-content;max-width:100%;')], /* round 2 (the checker's): a long or large banner as wide as the site: no chequer shows */
  ['artfoot', 'html', s => rep(s, '.rw-s{position:absolute;bottom:0}', '.rw-s{position:absolute;bottom:18%}')], /* review round 3: the figures float over the hero's foot, heads cut */
  ['artsmall', 'html', s => rep(s, '.rw-art{position:relative;height:clamp(150px,46vw,210px)', '.rw-art{position:relative;height:clamp(96px,28vw,120px)')], /* review round 3: the art 96-120 px, not 150-210 */
  ['small', 'html,crew', s => rep(s, "s.style.cssText=`height:${c.h}%;", "s.style.cssText=`height:${c.h*.65}%;")], /* review round 6 (the reviewer's): every figure at 65% of its size, the arch half empty over their heads */
  ['stack', 'html', s => rep(s, "(c.a==='l' ? 'left:' : 'right:')+c.x+'%'", "'left:'+c.x+'%'")], /* review round 5 (the reviewer's): the right-hand crew drawn over the left-hand crew, the arch's right side empty */
  ['nocentre', 'html,crew', s => rep(s, "`left:${c.x}%;transform:translateX(-50%)`", "`left:${c.x}%`")], /* review round 5: the rider and fred by their left edge, not their middle: both half a figure to the right */
  ['dkplace', 'html', s => rep(s, '.rd-hero>.rw{position:relative;z-index:1;margin:16px calc(-1 * var(--rw-p)) calc(-1 * var(--rw-p));padding:0 6px}', '.rd-hero>.rw{position:relative;z-index:1;margin:16px calc(-1 * var(--rw-p)) calc(-1 * var(--rw-p));padding:0 6px} @media (min-width:1100px){.rd-hero>.rw{margin:16px 0 0}}')], /* round 2 (the checker's): on the computer layout the site off the hero's foot and edges */
  ['notime2', 'html', s => rep(s, '<span class="rw-t">${esc(K.fmtTime(K.totalSec(r)))}</span>', '')], /* the time only in the art */
  // fred, Ashley, the figures
  ['ashley', 'fred', s => rep(s, FIG, FIG.replace("F.friend(c.i, c.p ||", "c.i===18 || c.i===8 ? F.ashley({}) : F.friend(c.i, c.p ||"))], /* Coach Ashley in for a friend */
  ['twofred', 'fred', s => rep(s, FIG, FIG.replace("F.friend(c.i, c.p ||", "c.cls!=='fw-vm5' ? F.bird({}) : F.friend(c.i, c.p ||"))], /* a second fred */
  ['medal', 'fred', s => rep(s, FIG, FIG.replace("F.friend(c.i, c.p || rwCheer(c.i, 0));", "(({medal, ...q})=>F.friend(c.i, q))(c.p || rwCheer(c.i, 0));"))], /* the crew's own medals left on */
  ['holiday', 'fred', s => rep(s, FIG, FIG.replace("c.t==='f' ? F.bird({champ:true}) :", "c.t==='f' ? (HL=>F.bird(Object.assign({champ:true}, HL ? {wear:HL.wear.slice()} : {}, HL && HL.col)))(holCur()) :"))], /* round 1 (the checker's): fred in the day's holiday look */
  ['norider', 'fred', s => rep(s, FIG, FIG.replace("F.riderOutfit(rider, [], {medal:true, armL:'up', armR:'up'})", "F.riderOutfit(FW.RIDER_DEFAULT, [], {medal:true, armL:'up', armR:'up'})"))], /* the default rider, not the user's */
  // the crew
  ['crewon', 'crew', s => rep(s, "rwComp(w, settings.crewShow!==false && !!F.friend, r.date)", "rwComp(w, !!F.friend, r.date)")], /* Show the crew off ignored */
  ['crewday', 'crew', s => rep(s, "crewOf(crewDay(d)).filter(i=>!rwGlum(i)).slice(0, n)", "crewOf(crewDay()).filter(i=>!rwGlum(i)).slice(0, n)")], /* today's crew, not the race date's */
  ['glum', 'crew', s => rep(s, "crewOf(crewDay(d)).filter(i=>!rwGlum(i)).slice(0, n)", "crewOf(crewDay(d)).slice(0, n)")], /* round 1: Marc at a win, frowning with his flat tyre */
  ['ownpose', 'crew,fred', s => rep(s, "p:rwCheer(i, j), x:X[j][0]", "p:j===0 ? {medal:false, armL:'up', armR:'up'} : {medal:false}, x:X[j][0]")], /* round 1: each friend's own pose (the build's): arms at the sides, a straight face, running arms */
  ['crewoffstill', 'crew', s => rep(s, "const still=!RW.go; RW.k=k;", "const still=!RW.go || settings.crewShow===false; RW.k=k;")], /* round 1 (the checker's): Show the crew off lands it still */
  ['runcrew', 'crew', s => rep(s, CSSP, CSSP + '\nhtml.sport-run .rw-c{display:none}')], /* the crew left out on the run's side */
  // print, forced colours
  ['print', 'media', s => rep(s, CSSP, '')],
  ['fcempty', 'media', s => rep(rep(s, RO, ''), "  if(!w) return; /* (not laid out: print, forced colours) */", "  if(!w) return; /* (not laid out: print, forced colours) */\n" + RO)], /* review round 3: the art watched only once it has a width: opened in forced colours, it stays empty when they go off */
  ['fcloop', 'media', s => rep(s, RO, RO.replace("if(RW.ro && RW.ra!==art){", "if(RW.ro){"))], /* review round 3 (the checkers'): watched anew at every run: observe() reports at once, so rwDraw runs every frame while the art has no width */
  ['forced', 'media', s => rep(s, CSSF, '@media (forced-colors:active){ .rw-arch{display:none!important} }')], /* the art's box kept, no edge */
  // motion
  ['firstrender', 'motion', s => rep(s, "  requestAnimationFrame(()=>{ if(RW.id===r.id) RW.t=setTimeout(rwDraw, 0); }); }", "  rwDraw(); }")], /* drawn in the detail's first render */
  ['selfanim', 'motion', s => rep(s, '.rw-s{position:absolute;bottom:0}', '.rw-s{position:absolute;bottom:0} html.fw-anim .rw-s.fwm-go{animation:fw-ch-bob 2s ease-in-out infinite}')], /* a self-animating wrapper */
  ['fredonly', 'once,crew,motion', s => rep(s, "{cls:c.cls, still}", "{cls:c.cls, still:still || c.t!=='f'}")], /* review round 5 (the reviewer's): only fred moves, the rider and the crew frozen through the one play */
  ['nocls', 'once,crew,motion', s => rep(s, "{cls:c.cls, still}", "{still}")], /* review round 5 (the reviewer's): no figure's own move: no arm pumps, fred never flaps */
  ['ghost2', 'once,motion', s => rep(s, CSSS, CSSS + ' .rw-s{transition:opacity .3s} html.fw-anim .rw-s:not(.fwm-go){opacity:0}')], /* review round 6 (the reviewer's): the figures shown only while they move: with motion on an empty arch after the play and at every later showing */
  ['overart', 'motion', s => rep(s, '.rw-art{position:relative;height:clamp(150px,46vw,210px)', '.rw-art::after{content:"";position:absolute;inset:0;z-index:9;background:#EAF6FB} .rw-art{position:relative;height:clamp(150px,46vw,210px)')], /* review round 6: the figures there and opaque, a panel painted over them (no style of theirs says so: only the shots do) */
  ['loops', 'motion', s => rep(s, "cls:j===0 ? 'fw-vm5' : j===1 ? 'fw-vm4' : ''}));", "cls:'fw-vm5'}));")], /* every friend pumping both arms: 37 loops on the computer layout */
  ['reseen', 'motion', s => rep(s, "function rwPark(on){ if(RWPK===!!on) return; RWPK=!!on; fwViews(); }", "function rwPark(on){ if(RWPK===!!on) return; RWPK=!!on; if(!on) FWP.forEach(p=>{ p.seen=false; }); fwViews(); }")], /* review round 3: the views' art put back as never seen: Plan's moves again after a site */
  ['stripgone', 'motion', s => rep(s, PARK, PARK.replace("RWPK=!!on; fwViews(); }", "RWPK=!!on; if(!on) FWP.forEach((p,el)=>{ if(p.o.still) FWP.delete(el); }); fwViews(); }"))], /* review round 6 (the reviewer's): the views' still drawings not put back: after a Crunch the rider is gone from Plan's Closet card */
  ['worldmoves', 'motion', s => rep(s, PARK, PARK.replace("fwViews(); }", "fwViews(); if(!on && FWPW) FWP.forEach((p,el)=>{ if(el.id==='jWorld') p.seen=false; }); }"))], /* review round 6 (the reviewer's): the World header put back as never seen: it moves again after a site */
  ['deadkeys', 'motion', s => rep(s, KEYS, ", .rf-modal, .cag-modal')) return;")], /* review round 6 (the reviewer's): the shortcuts dead from the first race panel on (they stay in the page, hidden) until a reload */
  ['cagkeys', 'motion', s => rep(s, KEYS, ", .rf-modal:not([hidden])')) return;")], /* review round 6: 1-5 switch the view behind Compare age groups */
  ['flowkeys', 'motion', s => rep(s, KEYS, ", .rd-modal:not([hidden]), .cag-modal:not([hidden])')) return;")], /* review round 6: the same behind the race flow (only the detail guarded) */
  ['keys', 'motion', s => rep(s, ", .rf-modal:not([hidden]), .cag-modal:not([hidden])')) return;", "')) return;")], /* review round 4: the shortcuts' guard misses the race detail: 1-5 switch the view behind it, its art put back under the site */
  ['nopark', 'motion,budgets,fred', s => rep(s, "function rwPark(on){ if(RWPK===!!on) return; RWPK=!!on; fwViews(); }", "function rwPark(on){}")], /* the views' art left in: Plan's freds and crew stay in the page */
  ['unpark', 'motion', s => rep(s, "function fwViews(on){ if(on!==undefined) FWPW=!!on; FWPON=FWPW || RWPK; fwUnpark(!FWPON); if(FWPON) fwPark(); }", "function fwViews(on){ if(on!==undefined) FWPW=!!on; FWPON=FWPW || RWPK; if(FWPON) fwPark(); }")], /* parked, never put back */
  ['worldskip', 'motion', s => rep(s, DRAW0, DRAW0.replace("!F.box) return;", "!F.box || FWPW) return;"))], /* round 2 (the checker's): no figures while the World header is chosen */
  ['confetti', 'motion', s => rep(s, "  rwPark(true); if(RW.go){", "  { const k=document.createElement('div'); k.className='rw-k'; k.style.cssText='position:absolute;inset:0;z-index:0'; art.prepend(k); fwMount(k, '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 170\" class=\"fw-deco\">'+[0,1,2,3,4].map(i=>'<rect class=\"fw-fall\" style=\"--fw-y:'+((i*47)%170)+'px;animation-delay:-'+(i*.25)+'s\" x=\"'+(20+i*60)+'\" y=\"'+((i*37)%120)+'\" width=\"6\" height=\"10\" rx=\"1.5\" fill=\"'+['#179BCC','#BECC41','#2ABCBB','#F49AC1','#F6B23E'][i]+'\"/>').join('')+'</svg>', 'rw:k', {still}); }\n  rwPark(true); if(RW.go){")], /* round 2 (the checker's): the bundle's falling confetti behind the figures */
  // budgets
  ['heavy', 'budgets', s => rep(s, "art.append(s); fwMount(s, svg,", "art.append(s); for(let z=0; z<12; z++){ s.innerHTML=svg+svg; art.getBoundingClientRect(); } s.textContent=''; fwMount(s, svg,")], /* the build twelve times over, each laid out: a heavy insert */
  // the parts
  ['covered', 'parts', s => rep(s, FIG, FIG.replace("F.riderOutfit(rider, [],", "F.riderOutfit(Object.assign({}, rider, {hairStyle:'covered'}), [],"))], /* review round 4: the bug copied to every rider: a head covering drawn over the medal */
  ['noxmlns', 'parts', s => rep(s, FIG, "function rwFig(c, rider){ const F=window.FW; return (c.t==='f' ? F.bird({champ:true}) : c.t==='r' ? F.riderOutfit(rider, [], {medal:true, armL:'up', armR:'up'}) : F.friend(c.i, c.p || rwCheer(c.i, 0))).replace(' xmlns=\"http://www.w3.org/2000/svg\"', ''); }")],
  // the copy
  ['backup', 'copy', s => rep(s, "function backupData(){ const d={app:'bluebird-fuel', version:1, kind:'all', exported:new Date().toISOString(), settings,", "function backupData(){ const d={app:'bluebird-fuel', version:1, kind:'all', exported:new Date().toISOString(), raceSite:localStorage.getItem(RW_KEY), settings,")],
  ['dbgmark', 'copy', s => rep(s, "hoursTable:r && r.rows, errors:DBG_ERRS.slice()};", "hoursTable:r && r.rows, errors:DBG_ERRS.slice(), playedSites:(()=>{ try{ const d=JSON.parse(localStorage.getItem(RW_KEY)||'{}').done||{}; return Object.keys(d).filter(k=>d[k]!=='old'); }catch(e){ return null; } })()};")], /* round 2 (the checker's): the races this device played in the troubleshooting copy */
  // two devices
  ['csvreplace', 'devices', s => rep(s, "const src=riPrune(JSON.parse(JSON.stringify(p.rec))); //", "const src=riPrune(JSON.parse(JSON.stringify(p.rec))); delete src.source; //")], /* round 1: a replaced row keeps the race's own source: plays on the devices it syncs to */
  ['addsrc', 'devices', s => rep(s, "const rec=JSON.parse(JSON.stringify(p.rec)); if(!String(rec.course", "const rec=JSON.parse(JSON.stringify(p.rec)); delete rec.source; if(!String(rec.course")], /* review round 5 (the reviewer's): the importer's added rows lose source csv: an old race plays on the devices it syncs to */
  ['synced', 'devices', s => rep(rep(s, GO, GO.replace(" rwMark([RW.id]); }", " rwMark([RW.id]); upsertRace(Object.assign({}, getRace(RW.id), {rwPlayed:1})); }")), FRESH, FRESH.replace("return !rwOwn(o.done, r.id)", "return !r.rwPlayed && !rwOwn(o.done, r.id)"))], /* the once-mark kept in the race (synced): the other device never plays */
];
const pick = (process.argv[2] || '').split(',').filter(Boolean), out = path.join(BASE, 'w', 'mut104.log'); fs.mkdirSync(path.dirname(out), { recursive: true });
for (const [name, only, f] of M) {
  if (pick.length && !pick.includes(name)) continue;
  const dir = path.join(BASE, 'mut104-' + name); fs.mkdirSync(dir, { recursive: true });
  let t; try { t = f(src); } catch (e) { fs.appendFileSync(out, name + ': BUILD ' + e.message + '\n'); console.log(name, 'BUILD', e.message); continue; }
  fs.writeFileSync(path.join(dir, 'null.html'), t); fs.writeFileSync(path.join(dir, 'sw.js'), sw);
  if (process.env.DRY) { console.log(name, 'built'); continue; }
  let log = ''; try { log = execFileSync('perl', ['../tools/timeout.pl', '1800', process.execPath, 'q104.test.mjs', path.join(dir, 'null.html'), MAIN], { cwd: path.join(KIT), env: Object.assign({}, process.env, { Q104_ONLY: only }), encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { log = (e.stdout || '') + (e.stderr || ''); }
  fs.writeFileSync(path.join(dir, 'q104.log'), log);
  const last = log.trim().split('\n').pop(), fails = log.split('\n').filter(l => /^\s+FAIL /.test(l)).map(l => l.trim().slice(0, 160));
  const line = name + ' (' + only + '): ' + last + (fails.length ? ' | ' + fails.slice(0, 2).join(' | ') : '');
  fs.appendFileSync(out, line + '\n'); console.log(line);
}
