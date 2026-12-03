// item 102's mutants: each a copy of the item page with one change, in <BASE>/mut102-<name>/ (null.html and sw.js); q102 runs the sections
// that guard it (Q102_ONLY) and must end FAIL. node mut102.mjs [name,name]  -> <BASE>/w/mut102.log (one line per mutant)
// MUT_SRC (default fred102/null.html, q102-kitty) and MUT_BASE (default probe102) override the paths (the Mac Studio's fuel-work folders).
// DRY=1 only builds them.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const SRC = process.env.MUT_SRC || '/Users/markmccabe/code/fuel-work/fred102/null.html', BASE = process.env.MUT_BASE || '/Users/markmccabe/code/fuel-work/probe102';
const KIT = path.dirname(new URL(import.meta.url).pathname), MAIN = process.env.MUT_MAIN || '/Users/markmccabe/code/fuel-work/fred/null.html';
const src = fs.readFileSync(SRC, 'utf8'), sw = fs.readFileSync(path.join(path.dirname(SRC), 'sw.js'), 'utf8');
const rep = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error('mutant: ' + JSON.stringify(a.slice(0, 80)) + ' found ' + n + ' times'); return s.replace(a, () => b); };
const css = (s, rules) => rep(s, '/* }} q102 kitty */', rules + '\n/* }} q102 kitty */');
const KLINE = "const KOM_LINE=['KOM Kitty season\\u00a0·', 'fred is back Mar\\u00a07'];";
const KAT = "const k=holKitty(t, o); if(k) return k;\n";
const RACE = "  const mem=holNth(y,5,1,-1); if((o.races||[]).some(r=>r && r.date===iso) && !(holAdd(mem,-2)<=iso && iso<=mem)) return look('race-day');";
const OTH = "  const oth=on.filter(s=>!H.get(s.id).care).sort(by)[0]; return oth ? look(oth.id) : null; }";
const PH = "ph=o && o.looks!==false && F && F.komPhase && t instanceof Date ? F.komPhase(t) : ''";
const KL1 = "function komLine(g, K){ if(!g) return; let P=g.querySelector(':scope>.pvs-k'); if(!K){ if(P) P.remove(); return; }";
const KS = "function komSpot(W, K, still){ const F=window.FW, id=K ? K.phase : '', S=[...W.querySelectorAll(':scope>.rwx-kom')];";
const M = [
  ['cache', 'cache', s => rep(s, "const APP_BUILD='fred-shell-v126';", "const APP_BUILD='fred-shell-v125';")],
  // 102.3: the icon swapped at run time in the season
  ['iconswap', 'icon', s => rep(s, 'function komSpot(W, K, still){ ', "function komSpot(W, K, still){ if(K){ const l=document.querySelector('link[rel~=\"icon\"],link[rel=\"apple-touch-icon\"]'); if(l) l.setAttribute('href', 'data:,'); } ")],
  // 102.1: the season's dates
  ['nokitty', 'dates,screen', s => rep(s, 'return ph ? {id:', 'return false ? {id:')],
  ['leap', 'dates,screen', s => rep(s, PH, "ph=o && o.looks!==false && F && F.komPhase && t instanceof Date && !(t.getMonth()===1 && t.getDate()===29) ? F.komPhase(t) : ''")],
  ['utc', 'dates,midnight', s => rep(s, PH, "ph=o && o.looks!==false && F && F.komPhase && t instanceof Date ? F.komPhase(new Date(t.getTime()+t.getTimezoneOffset()*6e4)) : ''")],
  ['nochase', 'dates,screen', s => rep(s, "phase:ph, look:", "phase:ph==='chase' ? 'takeover' : ph, look:")],
  // 102.4: Kitty's tier
  ['kombelow', 'dates', s => rep(rep(s, KAT, ''), OTH, "  const oth=on.filter(s=>!H.get(s.id).care).sort(by)[0]; if(oth) return look(oth.id); { const k=holKitty(t, o); if(k) return k; } return null; }")],
  ['komabove', 'order', s => rep(rep(s, KAT, ''), RACE, "  { const k=holKitty(t, o); if(k) return k; }\n" + RACE)],
  ['komcard', 'screen,once', s => rep(s, 'L:L && !L.kom ? L : null, K}; }', 'L, K}; }')],
  ['komcardart', 'screen,once', s => rep(s, "K=k && W.id==='planSky' ? holKom() : null", 'K=k ? holKom() : null')],
  ['holdrop', 'order', s => rep(s, "K=k && W.id==='planSky' ? holKom() : null", "K=k && W.id==='planSky' && !L ? holKom() : null")],
  ['peeklook', 'order', s => rep(s, "F.bird(Object.assign({wear:wear||['bare'], champ:L && L.champ, mood:'worried', cast:false}, L && L.col))", "F.bird({wear:['bare'], mood:'worried', cast:false})")],
  ['bikelook', 'order', s => rep(s, "F.bike({rider:'fred', mood:'worried', wear:wear||[]})", "F.bike({rider:'fred', mood:'worried'})")],
  ['dayline', 'order', s => rep(s, "  if(W.id==='planSky'){ if(K) W.dataset.kom=K.phase;", "  if(W.id==='planSky' && K) holLine(W, g, null); if(W.id==='planSky'){ if(K) W.dataset.kom=K.phase;")],
  // 102.5: the switches
  ['komoff', 'switch,dates', s => rep(s, PH, "ph=o && F && F.komPhase && t instanceof Date ? F.komPhase(t) : ''")],
  ['komcare', 'switch', s => rep(s, PH, "ph=o && o.looks!==false && o.care!==false && F && F.komPhase && t instanceof Date ? F.komPhase(t) : ''")],
  // midnight: the box's key without the phase (Jan 4 to Jan 5 never redrawn)
  ['noarm', 'midnight,motion', s => rep(s, "return {k:(L && !L.kom ? L.id : '')+'|'+(K ? K.phase : ''),", "return {k:(L && !L.kom ? L.id : '')+'|'+(K ? 'kom' : ''),")],
  // 102.1: the drawings and their places
  ['nopeek', 'drawn', s => rep(s, '()=>`<div class="fw-peek">${F.bird(', '()=>`<div class="kom-pk">${F.bird(')],
  ['peekcap', 'drawn', s => rep(s, "wear:wear||['bare'], champ:L && L.champ", "wear:wear||[], champ:L && L.champ")],
  ['peekhappy', 'drawn', s => rep(s, "champ:L && L.champ, mood:'worried', cast:false}", "champ:L && L.champ, cast:false}")],
  ['chasefred', 'drawn', s => rep(s, "F.bike({rider:'fred', mood:'worried', wear:wear||[]})", "F.bike({rider:'fred', wear:wear||[]})")],
  ['kittychalk', 'drawn', s => rep(s, '()=>F.kitty({take:K.look})', "()=>F.kitty({take:'chalk'})")],
  ['kittybike', 'drawn', s => rep(s, "F.bike({rider:'kitty', frame:'#9FD4E0', take:K.look})", "F.bike({rider:'kitty', take:K.look})")],
  ['nospeed', 'drawn', s => rep(s, '[30, 46, 62].map(', '[].map(')],
  ['peekdown', 'drawn', s => css(s, '#planSky>.rwx-fred[data-k^="kom:t"]{bottom:calc(var(--kp) * -1.05)}')],
  ['peekup', 'drawn', s => css(s, '#planSky>.rwx-fred[data-k^="kom:t"]{bottom:0}')],
  ['peekunder', 'drawn,fit', s => css(s, '#planSky>.rwx-fred[data-k^="kom:t"]{right:calc(var(--wxf) * .5)}')],
  ['kittyleft', 'drawn,fit', s => css(s, '#planSky>.rwx-kom[data-k=takeover]{right:auto;left:16px}')],
  ['chaseorder', 'drawn', s => css(s, '#planSky>.rwx-kom[data-k=chase]{right:16px} #planSky>.rwx-fred[data-k^="kom:c"]{right:calc(16px + var(--kb) * 1.043)}')],
  ['bikebig', 'drawn,fit', s => css(s, '#planSky{--kb:min(calc(var(--wxf) * 2), calc((100% - 32px) * .49))}')],
  ['skygone', 'drawn', s => css(s, '#planSky[data-kom]>.rwx-scene{display:none}')],
  ['nightmove', 'drawn', s => rep(s, "komSpot(W, K, k==='night');", 'komSpot(W, K, false);')],
  // 102.2: the line
  ['linetext', 'dates,line', s => rep(s, KLINE, "const KOM_LINE=['KOM Kitty season\\u00a0·', 'fred returns Mar\\u00a07'];")],
  ['segword', 'dates,line,wording', s => rep(s, KLINE, "const KOM_LINE=['KOM Kitty segment season\\u00a0·', 'fred is back Mar\\u00a07'];")],
  ['dotstart', 'dates,fit', s => rep(s, KLINE, "const KOM_LINE=['KOM Kitty season', '·\\u00a0fred is back Mar\\u00a07'];")],
  ['marsplit', 'dates,fit', s => rep(s, KLINE, "const KOM_LINE=['KOM Kitty season\\u00a0·', 'fred is back Mar 7'];")],
  ['lineart', 'line', s => rep(s, "P=document.createElement('p'); P.className='pvs-k'; P.id='planSkyK';", "P=document.createElement('p'); P.className='pvs-k'; P.id='planSkyK'; P.setAttribute('aria-hidden', 'true');")],
  ['linegrey', 'line', s => css(s, '#planSky .pvs-k{color:#A9A9B2}')],
  ['nofeather', 'line', s => rep(s, '.r-wx:is([data-sky],[data-sky-out]) .pvs-h,.r-wx:is([data-sky],[data-sky-out]) .pvs-k,', '.r-wx:is([data-sky],[data-sky-out]) .pvs-h,')],
  ['lineunder', 'line', s => rep(s, '.r-wx .pvs-l,.r-wx .pvs-h,.r-wx .pvs-k,.r-wx .rwx-hol{position:relative;z-index:3}', '.r-wx .pvs-l,.r-wx .pvs-h,.r-wx .rwx-hol{position:relative;z-index:3}')],
  ['piecesinline', 'fit,webkit', s => css(s, '#planSky .pvs-k>span{display:inline}')],
  ['noband', 'fit', s => rep(s, '#planSky[data-kom=takeover] .rwx-g{padding-bottom:calc(var(--kp) * (.7 - var(--kfy, 0)) - 10px)}', '#planSky[data-kom=takeover] .rwx-g{padding-bottom:0}')],
  ['nochaseband', 'fit,webkit', s => rep(s, '#planSky[data-kom=chase] .rwx-g{padding-bottom:calc(min(calc(var(--wxf) * 1.4), 46%) * .81 + 10px)}', '#planSky[data-kom=chase] .rwx-g{padding-bottom:calc(min(calc(var(--wxf) * 1.4), 46%) * .4)}')],
  ['chaseroom', 'fit', s => rep(s, '#planSky[data-kom=chase] .pvs-l::before{display:none}\n', '')],
  // motion
  ['peekcls', 'motion', s => rep(s, "o=L || K ? {cls:ch ? '' : 'fw-bird', still:k==='night'}", "o=L || K ? {cls:ch ? '' : 'fw-bird fw-peek', still:k==='night'}")],
  ['chasecls', 'motion', s => rep(s, "'kom:'+id+(still ? ':n' : ''), {still}); }", "'kom:'+id+(still ? ':n' : ''), {still, cls:K.phase==='chase' ? 'fw-chase-kitty' : ''}); }")],
  ['kittyrekey', 'motion', s => rep(s, "'kom:'+id+(still ? ':n' : ''), {still}); }", "'kom:'+id+(still ? ':n' : '')+(holCur() ? ':'+holCur().id : ''), {still}); }")],
  ['kittystill', 'motion', s => rep(s, "'kom:'+id+(still ? ':n' : ''), {still}); }", "'kom:'+id+(still ? ':n' : ''), {still:true}); }")],
  ['manylines', 'motion', s => rep(s, '[30, 46, 62].map(', 'Array.from({length:14}, (_, i)=>8+i*6).map(')],
  // print and forced colours
  ['printart', 'media', s => rep(s, '.r-wx>.rwx-fred,.r-wx>.rwx-kom{display:none!important}', '.r-wx>.rwx-fred{display:none!important}')],
  ['printband', 'media', s => rep(s, '@media print{ #planSky .rwx-g{padding-bottom:0!important} }', '')],
  ['fcband', 'media', s => rep(s, '@media (forced-colors:active){ #planSky .rwx-g{padding-bottom:0!important} }', '')],
  ['fcline', 'media', s => css(s, '@media (forced-colors:active){ #planSky .pvs-k{forced-color-adjust:none;color:#555} }')],
  // the computer layout
  ['deskhide', 'desk', s => css(s, 'html.dk #planSky>.rwx-kom{display:none!important}')],
  // Copy for troubleshooting (the box's text in the copied screen text, shown or not), the Strava badges
  ['dbgbox', 'copy', s => rep(s, "function dbgScreenText(){ const R=$('results'); if(!R) return ''; const c=R.cloneNode(true);", "function dbgScreenText(){ const R=$('results'); if(!R) return ''; const c=R.cloneNode(true); { const B=$('planSky'); if(B){ const k=B.cloneNode(true); k.hidden=false; c.append(k); } }")],
  ['stravanear', 'once', s => rep(s, "if(!P){ P=document.createElement('p'); P.className='pvs-k'; P.id='planSkyK'; g.append(P); }", "if(!P){ P=document.createElement('p'); P.className='pvs-k'; P.id='planSkyK'; g.append(P); P.insertAdjacentHTML('afterend', '<span class=\"pwrd-strava\"><img src=\"assets/strava/powered-by-strava.svg\" alt=\"Powered by Strava\" width=\"148\" height=\"15\"></span>'); }")],
  // build check round 1 (each passed q102 before that round's checks): the season's own moves never play (the other loops still run)
  ['noplay', 'motion', s => css(s, '#planSky :is(.fw-peek,.fw-chase-kitty,.fw-chase-fred,.fw-speed-l){animation:none!important}')],
  // print and forced colours on the run's graphite and the computer layout
  ['printrun', 'media', s => css(s, '@media print{ html.run-theme .r-wx>.rwx-kom{display:block!important} }')],
  ['printdesk', 'media', s => css(s, '@media print{ html.dk #planSky .rwx-g{padding-bottom:80px!important} }')],
  ['fcrun', 'media', s => css(s, '@media (forced-colors:active){ html.run-theme #planSky .pvs-k{forced-color-adjust:none;color:#555} }')],
  // the drawings larger than their spots, cut off at the box's edges (the spots unchanged)
  ['kittyclip', 'drawn,fit', s => css(s, '#planSky>.rwx-kom[data-k=takeover]>svg{width:150%}')],
  ['bikeclip', 'drawn,fit', s => css(s, '#planSky>.rwx-fred[data-k^="kom:c"]>.fw-chase-fred>svg{width:135%}')],
  // a new setting outside Settings › fred world; a new saved field written when Kitty shows
  ['newrow', 'switch', s => rep(s, '<div class="prow prow-sw" data-prow="heatadj">', '<div class="prow prow-sw" data-prow="komkitty"><button type="button" class="prow-h gr-swb" id="prowBtn-komkitty" aria-pressed="true" data-kw="kom kitty"><span class="prow-l">KOM Kitty season</span><span class="gsw-k" aria-hidden="true"></span></button></div><div class="prow prow-sw" data-prow="heatadj">')],
  ['newfield', 'switch', s => rep(s, KS, KS + " if(K && settings.komSeen!==K.phase){ settings=Object.assign({}, settings, {komSeen:K.phase}); save(KEYS.settings, settings); }")],
  // a second timer reading the season
  ['secondtimer', 'midnight', s => rep(s, KS, 'setInterval(()=>holTick(), 1000); /* a second timer */\n' + KS)],
  // the season line's step down at narrow widths with large text undone: on Lunar New Year at 320 px / 200% the takeover is taller than
  // the space between the header and the Crunch bar (Kitty and fred never on the screen together)
  ['nostep', 'fit', s => rep(s, 'font-size:min(.9375rem, calc((100vw - 66px) / 8.9));', '')],
  // build check round 2 (each passed q102 before that round's checks; the acceptance checkers' own mutants): the season read from the
  // planned ride's date (#wxDate, a future one), today's otherwise
  ['ridedate', 'midnight', s => rep(s, 'L=holAt(t, o), K=holKitty(t, o);', "L=holAt(t, o), K=holKitty((()=>{ const m=/^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(($('wxDate')||{}).value||''); return m && m[0]>todayISO() ? new Date(+m[1], +m[2]-1, +m[3], 12) : t; })(), o);")],
  // the takeover's band gone on the run's graphite only (the rows run into the peeking fred there)
  ['runband', 'fit', s => css(s, 'html.run-theme #planSky[data-kom=takeover] .rwx-g{padding-bottom:0}')],
  // with motion on, fred tucked below the edge once his move ends (Reduce Motion and the switch unchanged)
  ['settle', 'motion', s => css(s, 'html.fw-anim #planSky>.rwx-fred.fwm:not(.fwm-go)>.fw-peek{transform:translateY(64%)}')],
  // item 100's line and the day's line in the season: a grey day line; both left out of print; both a fixed grey in forced colours
  ['daylineaa', 'line', s => css(s, '#planSky[data-kom] .pvs-h{color:#A9A9B2}')],
  ['printlines', 'media', s => css(s, '@media print{ #planSky[data-kom] :is(.pvs-l,.pvs-h){display:none!important} }')],
  ['fclines', 'media', s => css(s, '@media (forced-colors:active){ #planSky[data-kom] :is(.pvs-l,.pvs-h){forced-color-adjust:none;color:#8E8E93} }')],
  // the season line in the panel's own colour on the computer layout (its text and place unchanged)
  ['deskline', 'desk', s => css(s, 'html.dk #planSky .pvs-k{color:var(--panel)}')],
  // an explanation under the season line in the chase (left out of print)
  ['explain2', 'screen', s => css(rep(s, KL1, KL1.replace('if(!K){ if(P) P.remove(); return; }', "{ const X=g.querySelector(':scope>.pvs-x'); if(X && !(K && K.phase==='chase')) X.remove(); } if(!K){ if(P) P.remove(); return; } if(K.phase==='chase') queueMicrotask(()=>{ const Q=g.querySelector(':scope>.pvs-k'); if(Q && !g.querySelector(':scope>.pvs-x')) Q.insertAdjacentHTML('afterend', '<div class=\"pvs-x\">Kitty is right behind fred. From Jan 5 he takes the box.</div>'); });")),
    '#planSky .pvs-x{margin:4px 0 0;font:400 .8125rem/1.3 var(--font);color:var(--text);position:relative;z-index:3} @media print{ #planSky .pvs-x{display:none} }')],
  // Kitty mounted moving on a clear night in the chase (the takeover unchanged)
  ['chasenight', 'drawn', s => rep(s, "komSpot(W, K, k==='night');", "komSpot(W, K, k==='night' && !!K && K.phase!=='chase');")],
  // Kitty drawn in the Races view too while the season is on
  ['elsewhere', 'once', s => rep(s, 'if(!K || !F) return;', "if(!K || !F) return; { const v=document.getElementById('view-races'); if(v && !v.querySelector(':scope>.kom-x')) v.insertAdjacentHTML('afterbegin', '<div class=\"kom-x\" aria-hidden=\"true\" style=\"width:88px;margin:8px auto 0\">'+F.kitty({take:K.look})+'</div>'); }")],
  // review round 3 (each passed q102 before that round's checks): the takeover's band sized to fred's spot only (afd2a54's), not to his
  // drawing (the birthday's party hat rises .15 above it: at the Mac's 13 px text the season line's one row ran into the hat)
  ['hatband', 'webkit', s => rep(s, 'calc(var(--kp) * (.7 - var(--kfy, 0)) - 10px)', 'calc(var(--kp) * .7 - 10px)')],
  // the cross-fade at a phase change (afd2a54's): the old fred fading in his old place inside the new layout, over Kitty or the words
  ['xfade', 'midnight', s => rep(s, ' fade=morph && motionOK() && S.every(x=>pl(x.dataset.k)===pl(id));', ' fade=morph && motionOK();')],
  // the takeover's box taller with a place of several words than the decided limit (item 100's longer line) at 320 px / large text
  ['longband', 'fit', s => css(s, '#planSky[data-kom=takeover]:has(.pvs-l>.pvs-p:nth-child(4)) .rwx-g{padding-bottom:calc(var(--kp) * .7 + 14px)}')],
  // the season line's type: a fixed 15 px (the rider's text size ignored), a step that cuts too far (/ 12)
  ['kpx', 'fit,webkit', s => rep(s, 'font-size:min(.9375rem, calc((100vw - 66px) / 8.9));', 'font-size:min(15px, calc((100vw - 66px) / 8.9));')],
  ['kstep12', 'fit', s => rep(s, 'font-size:min(.9375rem, calc((100vw - 66px) / 8.9));', 'font-size:min(.9375rem, calc((100vw - 66px) / 12));')],
  // the speed lines white (review.html's: gone on the light panel), and in front of Kitty (over fred) instead of trailing him
  ['speedwhite', 'drawn,webkit', s => rep(s, 'background:currentColor;color:var(--text-body)}', 'background:currentColor;color:#fff}')],
  ['speedahead', 'drawn,webkit', s => rep(s, '#planSky .kom-sl{position:absolute;left:-14%;', '#planSky .kom-sl{position:absolute;left:100%;')],
  // item 100's room kept in the chase by padding (the float off), and the room beside Kitty 40 px wider than fred's
  ['chasepad', 'fit', s => css(s, '#planSky[data-kom=chase] .pvs-l{padding-right:calc(var(--wxf) * 1.21 - 10px)}')],
  ['roomwide', 'fit', s => css(s, '#planSky[data-kom=takeover] .pvs-l::before{width:calc(var(--wxf) * 1.21 + 30px)}')],
  // the Holiday looks row's search words without "kom kitty cat season"
  ['kwgone', 'switch', s => rep(s, 'costume hat kom kitty cat season"', 'costume hat"')],
  // kit step (the skeptic on round 3's Kitty row rule): a mark painted by CSS in Kitty's spot's empty left margin (no svg shape: his ink's
  // boxes miss it), over the end of the season line's one row at WebKit's 13 px; and his drawing moved 24 user units left inside his own
  // svg (his spot and svg where they were), his whiskers over that row's end
  ['kinkpaint', 'webkit', s => css(s, "#planSky>.rwx-kom::before{content:'';position:absolute;left:0;top:18%;width:11px;height:42%;border-radius:6px;background:#34343c}")],
  ['kinkshift', 'webkit', s => css(s, '#planSky>.rwx-kom .fw-kitty-svg>.fw-ch{translate:-24px 0}')],
  // kit step, the insert margin: Kitty's first drawing in the render that dresses fred, the font cold (the fix undone); the font's load
  // started but Kitty drawn at once anyway; every new drawing of his waiting (a phase change no longer at once)
  ['komcold', 'first', s => rep(s, 'if(!N && !komFont()) return;', '')],
  ['komstart', 'first', s => rep(s, 'if(!N && !komFont()) return;', 'if(!N) komFont();')],
  ['komeach', 'first', s => rep(s, "if(komFont.s===2 || !fs || !fs.load) return true;", "if(!fs || !fs.load) return true; if(komFont.s===2){ komFont.s=0; return true; }")],
];
const pick = (process.argv[2] || '').split(',').filter(Boolean), out = path.join(BASE, 'w', 'mut102.log'); fs.mkdirSync(path.dirname(out), { recursive: true });
for (const [name, only, f] of M) {
  if (pick.length && !pick.includes(name)) continue;
  const dir = path.join(BASE, 'mut102-' + name); fs.mkdirSync(dir, { recursive: true });
  let t; try { t = f(src); } catch (e) { fs.appendFileSync(out, name + ': BUILD ' + e.message + '\n'); console.log(name, 'BUILD', e.message); continue; }
  fs.writeFileSync(path.join(dir, 'null.html'), t); fs.writeFileSync(path.join(dir, 'sw.js'), sw);
  if (process.env.DRY) { console.log(name, 'built'); continue; }
  let log = ''; try { log = execFileSync('perl', ['../tools/timeout.pl', '1800', process.execPath, 'q102.test.mjs', path.join(dir, 'null.html'), MAIN], { cwd: KIT, env: Object.assign({}, process.env, { Q102_ONLY: only }), encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { log = (e.stdout || '') + (e.stderr || ''); }
  fs.writeFileSync(path.join(dir, 'q102.log'), log);
  const last = log.trim().split('\n').pop(), fails = log.split('\n').filter(l => /^\s+FAIL /.test(l)).map(l => l.trim().slice(0, 160));
  const line = name + ' (' + only + '): ' + last + (fails.length ? ' | ' + fails.slice(0, 2).join(' | ') : '');
  fs.appendFileSync(out, line + '\n'); console.log(line);
}
