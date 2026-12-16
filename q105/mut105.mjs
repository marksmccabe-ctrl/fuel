// item 105's mutants: each a copy of the item page with one change, in <BASE>/mut105-<name>/ (null.html and sw.js); q105 runs the sections
// that guard it (Q105_ONLY) and must end FAIL. node mut105.mjs [name,name]  -> <BASE>/w/mut105.log (one line per mutant)
// MUT_SRC (default fred105/null.html, q105-share) and MUT_BASE (default probe105) override the paths. DRY=1 only builds them.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const SRC = process.env.MUT_SRC || '/Users/markmccabe/code/fuel-work/fred105/null.html', BASE = process.env.MUT_BASE || '/Users/markmccabe/code/fuel-work/probe105';
const KIT = path.dirname(new URL(import.meta.url).pathname), MAIN = process.env.MUT_MAIN || '/Users/markmccabe/code/fuel-work/fred/null.html';
const src = fs.readFileSync(SRC, 'utf8'), sw = fs.readFileSync(path.join(path.dirname(SRC), 'sw.js'), 'utf8');
const rep = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error('mutant: ' + JSON.stringify(a.slice(0, 80)) + ' found ' + n + ' times'); return s.replace(a, () => b); };
const HTML = 'function scHTML(r){ return rwWin(r) ?';
const ROW = '.sc-row{display:flex;justify-content:center;margin:0 0 12px}';
const FIGS = "for(const [t, h, x] of [['r', .92, .38], ['f', .66, .61]]){ const svg=rwFig({t}, rider),";
const DRAW = 'g.drawImage(img, fx, fy, fw, fh);';
const ABORT = "if(e && e.name==='AbortError') return 'cancel';";
const KEPT = 'SC.k=k; SC.f=f; }';
const POSTS = "g.fillStyle='#179BCC'; g.fillRect(x, L.beam, 18, L.G-L.beam); g.strokeRect(x+1.5, L.beam+1.5, 15, L.G-L.beam);";
const BEAM = "g.save(); rr(bx, L.beam, bW, 26, 8); g.clip(); g.fillStyle=NV; g.fillRect(bx, L.beam, bW, 26); g.fillStyle='#fff';\n  for(let x=0; x<bW-6; x+=20) for(const y of [0, 10]) g.fillRect(bx+3+x+y, L.beam+3+y, 10, 10); g.restore(); rr(bx+1.5, L.beam+1.5, bW-3, 23, 7); g.stroke();";
const BAND = "g.fillText('fred', W-P, L.G+38); /* the band */";
const NAME = "L.name.L.forEach((t, j)=>{ g.font=fo(700, L.name.s); g.fillText(t, P, 48+j*L.nh); });";
const FIG0 = "for(const [t, h, x] of [['r', .92, .38], ['f', .66, .61]]){";
const M = [
  ['cache', 'cache', s => rep(s, "const APP_BUILD='fred-shell-v129';", "const APP_BUILD='fred-shell-v128';")],
  ['bundle', 'cache', s => rep(s, '<script id="fwJs">', '<script id="fwJs">/* q105 */')], /* the bundle edited by hand */
  // 105.1: the button, which races, where
  ['alldone', 'button', s => rep(s, HTML, "function scHTML(r){ return r && r.status==='done' ?")], /* a button on every finished race */
  ['nocsv', 'button', s => rep(s, HTML, "function scHTML(r){ return rwWin(r) && r.source!=='csv' ?")], /* an imported win left out */
  ['small', 'button', s => rep(s, 'min-width:132px;min-height:44px;', 'min-width:132px;min-height:30px;')], /* a 30 px target */
  ['wide', 'button', s => rep(s, 'min-width:132px;', 'min-width:360px;')], /* wider than a 320 px screen */
  ['overlap', 'button', s => rep(s, ROW, '.sc-row{display:flex;justify-content:center;margin:-56px 0 12px;position:relative;z-index:3}')], /* pulled up over the figures */
  ['inhero', 'button', s => rep(rep(s, "rwHTML(r)}</section>`;", "scHTML(r)+rwHTML(r)}</section>`;"), 'if(!up) h+=scHTML(r)+`<section', 'if(!up) h+=`<section')], /* in the hero, over the site: the site moved down */
  ['label', 'button', s => rep(s, 'aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/></svg>Share image</button>', 'aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/></svg>Share your win as an image</button>')],
  ['explain', 'button', s => rep(s, 'Share image</button></div>`', 'Share image</button><p class="sc-x">Makes a picture of your win to send.</p></div>`')], /* an explanation line: titles only */
  ['ghost', 'button', s => rep(s, ROW, ROW.replace('}', ';opacity:0}'))], /* the button there, see-through: an empty gap under the site (the hit test still lands on it) */
  ['everynoid', 'button', s => rep(s, "Share image</button></div>` : ''; }", "Share image</button></div>` : '<div class=\"btnrow\"><button type=\"button\" class=\"btn quiet\" data-rd=\"share\">Share image</button></div>'; }")], /* a Share button with no id on every other finished race */
  ['print', 'button', s => rep(s, '@media print{ .sc-row{display:none!important} }', '')],
  ['fcedge', 'button', s => rep(s, '@media (forced-colors:active){ .sc-btn.btn{border:1px solid ButtonText} }', '@media (forced-colors:active){ .sc-btn.btn{border:0} }')],
  // the card
  ['title', 'card', s => rep(s, 'await N.share({files:[f]});', "await N.share({files:[f], title:'My race'});")], /* a title passed with the file */
  ['privname', 'card', s => rep(s, "'fred-race-'+r.date+'.png'", "'fred-'+String(r.name||'race').replace(/\\W+/g, '-')+'.png'")], /* the race's name in the file's */
  ['size', 'card', s => rep(s, 'SC_W=1080,', 'SC_W=1000,')],
  ['jpeg', 'card', s => rep(s, "cv.toBlob(ok, 'image/png');", "cv.toBlob(ok, 'image/jpeg', .9);")], /* JPEG bytes in a file called image/png */
  ['noplain', 'card', s => rep(s, 'await scImg(F.plain(svg).replace(', 'await scImg(svg.replace(')], /* var() left in: the figures' colours lost */
  ['nomedal', 'card', s => rep(s, FIGS, "for(const [t, h, x] of [['r', .92, .38], ['f', .66, .61]]){ const svg=t==='r' ? F.riderOutfit(rider, [], {armL:'up', armR:'up'}) : rwFig({t}, rider),")],
  ['crew', 'card', s => rep(s, FIGS, "for(const [t, h, x] of [['r', .92, .38], ['f', .66, .61], ['c', .6, .86]]){ const svg=rwFig({t, i:3}, rider),")], /* a friend drawn in */
  ['norider', 'card', s => rep(s, 'const rider=riderNow(), H=L.G-L.art,', 'const rider=riderNorm({}), H=L.G-L.art,')], /* the default rider always */
  ['red', 'card', s => rep(s, "B=L.ban, NV='#1C2440';", "B=L.ban, NV='#E2463F';")], /* a red banner and band */
  ['oneline', 'card', s => rep(s, '[[76, 3], [68, 3], [60, 3], [52, 3], [46, 3], [40, 3], [36, 4], [32, 5]]', '[[76, 1], [68, 1], [60, 1], [52, 1], [46, 1], [40, 1]]')], /* a long name cut to one line */
  ['tagline', 'card', s => rep(s, "g.fillText('fred', W-P, L.G+38);", "g.fillText('fred · fuel planner', W-P, L.G+38);")], /* another word */
  ['font', 'card', s => rep(s, "fo=(w, s)=>w+' '+s+'px '+ff,", "fo=(w, s)=>w+' '+s+'px Georgia,serif',")],
  ['noxmlns', 'card', s => rep(s, 'await scImg(F.plain(svg).replace(', "await scImg(F.plain(svg).replace(' xmlns=\"http://www.w3.org/2000/svg\"', '').replace(")], /* the image fails to load: no card */
  // build check round 1 (the acceptance checkers' findings): each passed q105 before it
  ['longcut', 'card', s => rep(s, '[[76, 3], [68, 3], [60, 3], [52, 3], [46, 3], [40, 3], [36, 4], [32, 5]]', '[[76, 3], [68, 3], [60, 3], [52, 3], [46, 3], [40, 3]]')], /* round 1's names: cut with "…" from about 140 letters */
  ['beam20', 'card', s => rep(s, BEAM, "g.save(); rr(bx, L.beam, bW, 26, 8); g.clip(); for(let x=0; x<bW; x+=20) for(let y=0; y<26; y+=20){ g.fillStyle=((x+y)/20)%2 ? '#fff' : NV; g.fillRect(bx+x, L.beam+y, 20, 20); } g.restore(); rr(bx+1.5, L.beam+1.5, bW-3, 23, 7); g.stroke();")], /* round 1's beam: one row of 20 px squares over a 3 px strip */
  ['readback', 'card', s => rep(s, "const g=cv.getContext('2d', {willReadFrequently:true});", "const g=cv.getContext('2d');")], /* a GPU canvas read back per figure: Chromium's readback warning */
  ['hidetime', 'card', s => rep(s, "g.fillStyle='#fff'; g.textAlign='center'; /* the banner", "g.fillStyle=NV; g.textAlign='center'; /* the banner")], /* the banner's words navy on navy */
  ['lowname', 'card', s => rep(s, "g.textAlign='left'; g.fillStyle='#0D0D0D'; L.name.L.forEach", "g.textAlign='left'; g.fillStyle='#B4C2CC'; L.name.L.forEach")], /* the name pale grey on the tint, 1.6:1 */
  ['undername', 'card', s => rep(s, 'A=48+nm.L.length*nh+36', 'A=48+nh+36')], /* the banner placed as for a one-line name: a long name's lines under the beam and banner */
  ['darkred', 'card', s => rep(s, "B=L.ban, NV='#1C2440';", "B=L.ban, NV='#B3261E';")], /* banner, beam, edges and band a dark red */
  ['confetti', 'card', s => rep(s, BAND, BAND + " for(let i=0; i<70; i++){ g.save(); g.fillStyle=['#F26B5B', '#F5C542', '#179BCC'][i%3]; g.translate(90+(i*137)%900, 300+(i*71)%640); g.rotate(i*.7); g.fillRect(-10, -4, 20, 8); g.restore(); }")],
  ['bluebits', 'card', s => rep(s, BAND, BAND + " g.fillStyle='#179BCC'; for(let i=0; i<12; i++) g.fillRect(120+i*70, 300+(i%3)*90, 14, 14);")], /* confetti in the card's own colours, square to it */
  ['noarch', 'card', s => rep(rep(s, POSTS, ''), BEAM, '')], /* no posts, no beam */
  ['marker', 'card', s => rep(s, "fo=(w, s)=>w+' '+s+'px '+ff,", "fo=(w, s)=>w+' '+s+'px \"Permanent Marker\",'+ff,")], /* the graffiti web font put before the system stack */
  ['scale75c', 'card', s => rep(s, FIG0, "for(const [t, h, x] of [['r', .75, .38], ['f', .66, .61]]){")], /* the rider at 75% of the art's height */
  ['moved2c', 'card', s => rep(s, FIG0, "for(const [t, h, x] of [['r', .92, .30], ['f', .66, .70]]){")], /* the rider 30% across, fred 70% */
  ['notoast', 'share', s => rep(s, "catch(e){ if(n===SC.n) toast('The card could not be made'); }\n  finally{ if(n===SC.n) SC.busy=false; } }", "catch(e){ return; }\n  SC.busy=false; }")], /* a failed make: no toast, the button left busy */
  ['idb', 'copy', s => rep(s, KEPT, "SC.k=k; SC.f=f; try{ const q=indexedDB.open('fred-share', 1); q.onupgradeneeded=()=>q.result.createObjectStore('cards'); q.onsuccess=()=>{ const t=q.result.transaction('cards', 'readwrite'); t.objectStore('cards').put(c.blob, id); }; }catch(e){} }")], /* the card kept in IndexedDB */
  ['scale75', 'pixels', s => rep(s, FIG0, "for(const [t, h, x] of [['r', .75, .38], ['f', .66, .61]]){")], /* the pixel test alone: the rider at 75% */
  ['moved2', 'pixels', s => rep(s, FIG0, "for(const [t, h, x] of [['r', .92, .30], ['f', .66, .70]]){")], /* the pixel test alone: moved apart */
  // build check round 2 (the acceptance checkers' findings): each passed q105 before it
  ['closemid', 'share', s => rep(rep(s, "if(!c) throw new Error('card'); if(n!==SC.n) return;", "if(!c) throw new Error('card');"), 'if(n!==SC.n || RD.id!==id || RD.root.hidden) return; /* (the detail closed while it was made) */', '')], /* the detail closed while it is made: shared or downloaded anyway, over the Races list */
  ['prtap', 'share', s => rep(s, 'async function scTap(r){ if(SC.busy || !r || RD.id!==r.id) return;', "async function scTap(r){ if(SC.busy || !r || RD.id!==r.id || (rwWin(r) && (!rwWin(r).pr || r.source==='csv'))) return;")], /* a place 1-3 or an imported win: the button does nothing */
  ['bgpreview', 'share', s => rep(s, KEPT, "SC.k=k; SC.f=f; const pb=document.getElementById('rdShare'), fr=new FileReader(); fr.onload=()=>{ if(pb){ pb.style.background='url('+fr.result+') 8px center/40px 40px no-repeat, #fff'; pb.style.paddingLeft='60px'; } }; fr.readAsDataURL(c.blob); }")], /* a preview as the button's background (a data: URL, no element added): fred twice on screen */
  ['bgpreviewm', 'motion', s => rep(s, KEPT, "SC.k=k; SC.f=f; const pb=document.getElementById('rdShare'), fr=new FileReader(); fr.onload=()=>{ if(pb){ pb.style.background='url('+fr.result+') 8px center/40px 40px no-repeat, #fff'; pb.style.paddingLeft='60px'; } }; fr.readAsDataURL(c.blob); }")], /* the same, the motion section alone */
  ['keyid', 'share', s => rep(s, 'const k=JSON.stringify([id, scText(r), riderNow()]);', 'const k=id;')], /* the card kept by the race alone: a new rider or time shares the old card */
  ['keepa', 'share', s => rep(s, 'a.download=f.name; a.hidden=true; document.body.append(a); a.click(); a.remove();', 'a.download=f.name; a.hidden=true; document.body.append(a); a.click();')], /* the download's <a> left in the page */
  ['keepac', 'copy', s => rep(s, 'a.download=f.name; a.hidden=true; document.body.append(a); a.click(); a.remove();', 'a.download=f.name; a.hidden=true; document.body.append(a); a.click();')], /* the same, the copy section alone */
  ['icon20', 'button', s => rep(s, '.sc-btn>svg{width:1.25em;height:1.25em;flex:none}', '.sc-btn>svg{width:20px;height:20px;flex:none}')], /* round 0's icon: a fixed 20 px, not growing with the text */
  // review round 3 (the reviewers' findings): each passed q105 before it
  ['deadtap', 'share', s => rep(s, "if(!rwWin(r)){ scClose(); openRaceDetail(r.id); toast('The card could not be made'); return; }", 'if(!rwWin(r)) return;')], /* 8aa6a8b's silent tap when the saved race no longer wins */
  ['countdown', 'card', s => rep(s, "let k=1, hi=c.length-1; while(k<hi){ const md=(k+hi+1)>>1; if(m(c.slice(0, md).join(''))<=w) k=md; else hi=md-1; }", "let k=c.length-1; while(k>1 && m(c.slice(0, k).join(''))>w) k--;")], /* 8aa6a8b's break: every prefix measured, quadratic in a name with no spaces */
  ['nolimit', 'card', s => rep(s, 'function scLines(U, sep, m, w, n=Infinity){', 'function scLines(U, sep, m, w, n0){ const n=Infinity;')], /* halving kept, every line of every size laid out */
  ['strokeword', 'card', s => rep(s, BAND, BAND + " g.lineWidth=2; g.strokeStyle='#fff'; g.strokeText('fuel planner', W/2, L.G+38);")], /* an outlined word in the band */
  ['putconfetti', 'card', s => rep(s, BAND, BAND + " for(let i=0; i<40; i++){ const d=g.createImageData(14, 14); for(let j=0; j<d.data.length; j+=4){ d.data[j]=0xF5; d.data[j+1]=0xC5; d.data[j+2]=0x42; d.data[j+3]=255; } g.putImageData(d, 90+(i*137)%900, 700+(i*53)%240); }")], /* gold squares put in the art */
  ['shadow', 'card', s => rep(s, POSTS, "g.shadowColor='#F5C542'; g.shadowBlur=24; " + POSTS + " g.shadowColor='transparent'; g.shadowBlur=0;")], /* a gold glow round the posts */
  ['dpr', 'card', s => rep(s, "cv.width=cv.height=W; const g=cv.getContext('2d', {willReadFrequently:true}); if(!g) return null;", "const D=Math.round(devicePixelRatio)||1; cv.width=cv.height=W*D; const g=cv.getContext('2d', {willReadFrequently:true}); if(!g) return null; g.scale(D, D);")], /* the card sized by the screen's pixel ratio: 3240 px on an iPhone */
  ['keepclose', 'share', s => rep(s, "function scClose(){ SC.n++; SC.busy=false; SC.k=''; SC.f=null; }", 'function scClose(){ SC.n++; SC.busy=false; }')], /* the card kept after the detail closes */
  ['revokenow', 'share', s => rep(s, 'a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u), 10000);', 'a.click(); a.remove(); URL.revokeObjectURL(u);')], /* the download's URL revoked at once */
  // review round 4 (the reviewers' finding): passed q105 (card, pixels) and the engine test before it
  ['bandcut', 'card', s => rep(s, "if(T.date) g.fillText(T.date, P, L.G+38); g.textAlign='right'; g.font=fo(700, 40); g.fillText('fred', W-P, L.G+38);", "if(T.date) g.fillText(T.date, P, W-4); g.textAlign='right'; g.font=fo(700, 40); g.fillText('fred', W-P, W-4);")], /* the band's words at the card's foot: their lower half cut by the edge */
  // review round 5 (the reviewers' findings): each passed q105 before it
  ['midword', 'card', s => rep(s, 'if(L.length>n) continue; if(U.every(u=>cjk.test(u) || M(u)<=w)) return {s, L}; f=f || {s, L}; }', 'if(L.length>n) continue; return {s, L}; }')], /* 564cb80's first fit: "Schwarzwald-Halbmaratho" over a lone "n" at 76 px */
  // review round 6 (the reviewers' finding): passed q105 before it
  ['cjkwhole', 'card', s => rep(s, 'if(U.every(u=>cjk.test(u) || M(u)<=w)) return {s, L};', 'if(U.every(u=>M(u)<=w)) return {s, L};')], /* aae97a1: a Japanese or Chinese name one "word" kept whole, shrunk onto one line (32 px for 30 characters, under the band's date) */
  ['detach', 'share', s => rep(s, 'async function scSend(f){ const N=navigator; let can=false; try{ can=!!(N.share && N.canShare && N.canShare({files:[f]})); }catch(e){}\n  if(can){ try{ await N.share({files:[f]});', 'async function scSend(f){ const {share, canShare}=navigator; let can=false; try{ can=!!(share && canShare && canShare({files:[f]})); }catch(e){}\n  if(can){ try{ await share({files:[f]});')], /* share and canShare taken off navigator: refused by every engine, every tap downloads */
  ['detachshare', 'share', s => rep(s, 'if(can){ try{ await N.share({files:[f]});', 'if(can){ try{ const sh=N.share; await sh({files:[f]});')], /* share alone taken off navigator: its refusal downloads */
  // review round 7 (the reviewers' findings): each passed q105 before it
  ['coldmeasure', 'budgets', s => rep(rep(s, "tick=()=>new Promise(ok=>setTimeout(ok, 0));\n  for(const [s] of SC_NS){ await tick(); m(T.name, 700, s); } await tick(); m(T.date, 600, 34); await tick();", "tick=()=>new Promise(ok=>setTimeout(ok, 0));"), "const L=scLay(T, m), B=L.ban, NV='#1C2440'; await tick();", "const L=scLay(T, m), B=L.ban, NV='#1C2440';")], /* 3b6c1d7: the name measured and laid out in the tap's own task (52-103 ms at 6x for a Japanese, Korean, Chinese, emoji or long name) */
  ['yieldonly', 'budgets', s => rep(s, "for(const [s] of SC_NS){ await tick(); m(T.name, 700, s); } await tick(); m(T.date, 600, 34); await tick();", 'await tick();')], /* a yield before the layout and after it, every size's first measure in the layout's one task (a 98 character Chinese name: 71 ms at 6x) */
  ['noname', 'card', s => rep(s, NAME, "L.name.L.forEach((t, j)=>{ g.font=fo(700, L.name.s); g.fillText(t, P, 48+j*L.nh, W-2*L.P); });")], /* a maxWidth spelt from a property the layout lacks (NaN): no race name drawn */
  ['notime', 'card', s => rep(s, "g.font=fo(700, 68); g.fillText(T.time, x+a+18, B.y+12+66); }", "g.font=fo(700, 68); g.fillText(T.time, x+a+18, B.y+12+66, B.W-a); }")], /* the same slip on the banner's time (B.W for B.w): "PR" and no time */
  ['squish', 'card', s => rep(s, NAME, "L.name.L.forEach((t, j)=>{ g.font=fo(700, L.name.s); g.fillText(t, P, 48+j*L.nh, Math.round(m(t, 700, L.name.s)*.6)); });")], /* the name squeezed into 60% of its width */
  ['clipname', 'card', s => rep(s, NAME, "g.save(); g.beginPath(); g.rect(0, 0, W, 40); g.clip(); L.name.L.forEach((t, j)=>{ g.font=fo(700, L.name.s); g.fillText(t, P, 48+j*L.nh); }); g.restore();")], /* the name drawn inside a clip that leaves it out */
  // the QA's pixel test
  ['shift', 'pixels', s => rep(s, DRAW, 'g.drawImage(img, fx+2, fy, fw, fh);')], /* the figures 2 px off their boxes */
  ['blur', 'pixels', s => rep(s, '`<svg width="${fw}" height="${fh}" `', '`<svg width="${fw>>1}" height="${fh>>1}" `')], /* rastered at half size and stretched */
  // share, download, cancel
  ['twice', 'share', s => rep(s, 'async function scTap(r){ if(SC.busy || !r', 'async function scTap(r){ if(!r')], /* no guard: a second tap makes and shares again */
  ['nokeep', 'share', s => rep(s, 'let f=SC.k===k ? SC.f : null;', 'let f=null;')], /* made again at every tap */
  ['abortdl', 'share', s => rep(s, ABORT, '')], /* a cancel downloads it */
  ['aborttoast', 'share', s => rep(s, ABORT, "if(e && e.name==='AbortError'){ toast('Not shared'); return 'cancel'; }")],
  ['errquiet', 'share', s => rep(s, ABORT, "return 'cancel';")], /* any refusal does nothing (no download) */
  ['nocanshare', 'share', s => rep(s, 'can=!!(N.share && N.canShare && N.canShare({files:[f]}));', 'can=!!N.share;')],
  ['norevoke', 'share', s => rep(s, 'setTimeout(()=>URL.revokeObjectURL(u), 10000);', '')],
  ['late', 'share', s => rep(s, 'async function scSend(f){ const N=navigator;', 'async function scSend(f){ await new Promise(ok=>setTimeout(ok, 5600)); const N=navigator;')], /* shared after the tap's activation ended */
  // offline
  ['webfont', 'offline', s => rep(s, 'async function scMake(r){ const T=scText(r), F=window.FW;', "async function scMake(r){ try{ await fetch('https://fonts.googleapis.com/css2?family=Inter:wght@600;700'); }catch(e){} const T=scText(r), F=window.FW;")], /* a web font fetched for the card */
  ['online', 'offline', s => rep(s, 'async function scTap(r){ if(SC.busy || !r', "async function scTap(r){ if(!navigator.onLine){ toast('Sharing needs a connection'); return; } if(SC.busy || !r")],
  // motion, mounting
  ['eager', 'motion', s => rep(s, HTML, 'function scHTML(r){ if(rwWin(r)) setTimeout(()=>scMake(r), 0); return rwWin(r) ?')], /* the card made on the detail's first render */
  ['preview', 'motion', s => rep(s, KEPT, "SC.k=k; SC.f=f; const im=new Image(); im.src=URL.createObjectURL(c.blob); im.style.cssText='display:block;width:120px;margin:8px auto'; document.querySelector('.rd-modal .sc-row').after(im); }")], /* a preview: fred twice on screen */
  ['mounted', 'motion', s => rep(s, 'const rider=riderNow(), H=L.G-L.art,', "const rider=riderNow(), H=L.G-L.art; { const d=document.createElement('div'); d.style.cssText='position:fixed;left:-2000px;width:200px;height:200px'; document.body.append(d); fwMount(d, rwFig({t:'f'}, rider), 'sc:f', {still:true}); } const")], /* the art put in the page off-screen to draw it */
  ['redraw', 'motion', s => rep(s, 'await scSend(f); }', 'await scSend(f); openRaceDetail(id); }')], /* the detail drawn again after a share: the site's figures mounted anew */
  // budgets
  ['heavy', 'budgets', s => rep(s, FIGS, "{ const t0=performance.now(); while(performance.now()-t0<70); } " + FIGS)], /* a 70 ms block */
  ['pulse', 'budgets', s => rep(s, ROW, ROW + ' @keyframes fw-scp{to{opacity:.7}} .sc-btn{animation:fw-scp 1s infinite alternate}')], /* the button pulses */
  ['fwrow', 'budgets', s => rep(s, '`<div class="sc-row">', '`<div class="sc-row fwm">')], /* the row counted as FW art */
  // nothing saved, synced or reported
  ['saved', 'copy', s => rep(s, KEPT, "SC.k=k; SC.f=f; localStorage.setItem('bluebird.shareCard.v1', JSON.stringify({id, at:Date.now()})); }")],
  ['dbg', 'copy', s => rep(s, 'hoursTable:r && r.rows, errors:DBG_ERRS.slice()};', 'hoursTable:r && r.rows, errors:DBG_ERRS.slice(), shareCards:SC.n};')],
  ['privacy', 'copy', s => rep(s, '<p class="priv-lead">Nothing leaves this device until you sign in with Google. After that:</p>', '<p class="priv-lead">Nothing leaves this device until you sign in with Google. After that:</p><p>A share card stays on this device until you share it.</p>')],
];
const pick = (process.argv[2] || '').split(',').filter(Boolean), out = path.join(BASE, 'w', 'mut105.log'); fs.mkdirSync(path.dirname(out), { recursive: true });
for (const [name, only, f] of M) {
  if (pick.length && !pick.includes(name)) continue;
  const dir = path.join(BASE, 'mut105-' + name); fs.mkdirSync(dir, { recursive: true });
  let t; try { t = f(src); } catch (e) { fs.appendFileSync(out, name + ': BUILD ' + e.message + '\n'); console.log(name, 'BUILD', e.message); continue; }
  fs.writeFileSync(path.join(dir, 'null.html'), t); fs.writeFileSync(path.join(dir, 'sw.js'), sw);
  if (process.env.DRY) { console.log(name, 'built'); continue; }
  let log = ''; try { log = execFileSync('perl', ['../tools/timeout.pl', '1800', process.execPath, 'q105.test.mjs', path.join(dir, 'null.html'), MAIN], { cwd: KIT, env: Object.assign({}, process.env, { Q105_ONLY: only }), encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { log = (e.stdout || '') + (e.stderr || ''); }
  fs.writeFileSync(path.join(dir, 'q105.log'), log);
  const last = log.trim().split('\n').pop(), fails = log.split('\n').filter(l => /^\s+FAIL /.test(l)).map(l => l.trim().slice(0, 160));
  const line = name + ' (' + only + '): ' + last + (fails.length ? ' | ' + fails.slice(0, 2).join(' | ') : '');
  fs.appendFileSync(out, line + '\n'); console.log(line);
}
