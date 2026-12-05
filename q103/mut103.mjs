// item 103's mutants: each a copy of the item page with one change, in <BASE>/mut103-<name>/ (null.html and sw.js); q103 runs the sections
// that guard it (Q103_ONLY) and must end FAIL. node mut103.mjs [name,name]  -> <BASE>/w/mut103.log (one line per mutant)
// MUT_SRC (default fred103/null.html, q103-world) and MUT_BASE (default probe103) override the paths. DRY=1 only builds them.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const SRC = process.env.MUT_SRC || '/Users/markmccabe/code/fuel-work/fred103/null.html', BASE = process.env.MUT_BASE || '/Users/markmccabe/code/fuel-work/probe103';
const KIT = path.dirname(new URL(import.meta.url).pathname), MAIN = process.env.MUT_MAIN || '/Users/markmccabe/code/fuel-work/fred/null.html';
const src = fs.readFileSync(SRC, 'utf8'), sw = fs.readFileSync(path.join(path.dirname(SRC), 'sw.js'), 'utf8');
const rep = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error('mutant: ' + JSON.stringify(a.slice(0, 80)) + ' found ' + n + ' times'); return s.replace(a, () => b); };
const css = (s, rules) => rep(s, '@media (forced-colors:active){ #view-journal #jHero>:is(.rwx-scene,.rwx-fog),#view-journal .jw-art{display:none!important}', rules + '\n@media (forced-colors:active){ #view-journal #jHero>:is(.rwx-scene,.rwx-fog),#view-journal .jw-art{display:none!important}');
const MOUNT = "fwMount(S, ()=>F.scene('jw', D.sea, {crop:D.c}), D.k, {cls:'fw-scene', seen});";
const CROP = "function jwCrop(w, h, f){ const a=Math.max(1, w)/Math.max(1, h), W=Math.min(f ? 850 : 920, Math.max(700, Math.round(400*a))), H=Math.min(390, Math.round(W/a)); return [920-W, 510, W, H]; }";
const FCB = '@media screen and (forced-colors:none){\n  #view-journal.jh-world .jhero{flex-flow:row wrap-reverse;justify-content:space-between;align-content:flex-start;align-items:center;gap:6px 12px;min-height:calc(var(--jw-band,200px) + 80px);padding:6px 16px calc(var(--jw-band,200px) + 24px);';
const SKY = "  return b ? wxSkyOf(b.wxLast) || 'night' : 'day'; }";
const M = [
  ['cache', 'cache', s => rep(s, "const APP_BUILD='fred-shell-v127';", "const APP_BUILD='fred-shell-v126';")],
  // 103.1: the fourth look and its photo rule
  ['nostyle', 'styles', s => rep(s, "const JHP_STYLES=['stripes','photo','photo-stripes','world'],", "const JHP_STYLES=['stripes','photo','photo-stripes'],")],
  ['reset', 'styles', s => rep(s, "if(!o.photoAt) Object.assign(o, o.style==='world' ? {} : {style:'stripes'}, {x:50, y:50, zoom:1});", "if(!o.photoAt) Object.assign(o, {style:'stripes', x:50, y:50, zoom:1});")],
  ['picker', 'styles', s => rep(s, "if(v!=='stripes' && v!=='world' && !(h.photoAt>0)){", "if(v!=='stripes' && !(h.photoAt>0)){")],
  ['rmstripes', 'styles', s => rep(s, "{style:h.style==='world' ? 'world' : 'stripes', x:50, y:50, zoom:1, photoAt:0, goneAt:g,", "{style:'stripes', x:50, y:50, zoom:1, photoAt:0, goneAt:g,")],
  ['pickworld', 'styles', s => rep(s, "st=JHP.pend || (h.style==='stripes' || h.style==='world' ? 'photo' : h.style);", "st=JHP.pend || (h.style==='stripes' ? 'photo' : h.style);")],
  ['dropphoto', 'styles', s => rep(s, "jhpSet(Object.assign({}, h, {style:v, updatedAt:jhpStamp(h)})); jhpRender(); jhpSheetDraw(); }", "jhpSet(Object.assign({}, h, {style:v, updatedAt:jhpStamp(h)}, v==='world' ? {photoAt:0, goneAt:Math.max(h.goneAt, h.photoAt)} : {})); jhpRender(); jhpSheetDraw(); }")],
  ['crewoff', 'styles', s => rep(s, "function jwCan(){ const F=window.FW; return settings.crewShow!==false && ", "function jwCan(){ const F=window.FW; return ")],
  // 103.2: the cut
  ['nocrop', 'cut', s => rep(s, MOUNT, "fwMount(S, ()=>F.scene('jw', D.sea, {}), D.k, {cls:'fw-scene', seen});")],
  ['ashley', 'cut', s => rep(s, CROP, "function jwCrop(w, h, f){ const a=Math.max(1, w)/Math.max(1, h), W=Math.min(f ? 850 : 960, Math.max(700, Math.round(400*a))), H=Math.min(390, Math.round(W/a)); return [960-W, 510, W, H]; }")],
  ['slice', 'cut', s => rep(s, CROP, "function jwCrop(w, h){ return [140, 510, 780, 400]; }")],
  ['fans', 'cut,budgets', s => rep(s, CROP, "function jwCrop(w, h, f){ const a=Math.max(1, w)/Math.max(1, h), W=Math.min(920, Math.max(700, Math.round(440*a))), H=Math.round(W/a); return [920-W, 470, W, H]; }")],
  ['fwsky', 'cut', s => rep(s, '#view-journal.jh-world .jw-art.fw-scene{position:absolute;border-radius:0;background:transparent;--fw-sky-top:transparent;--fw-sky-bot:transparent}', '#view-journal.jh-world .jw-art.fw-scene{position:absolute;border-radius:0;background:transparent}')],
  ['fwfog', 'cut', s => rep(s, '#view-journal .jw-art .fw-fog{display:none}', '')],
  // 103.2: the sky
  ['nosky', 'sky', s => rep(s, "wxSkySet(H, WX_SC[sky] ? sky : '', !!was && V.classList.contains('active'));", "wxSkySet(H, '', false);")],
  ['skykey', 'sky,motion', s => rep(s, "k:'world:'+sky+':'+sea+':'+c.join(',')", "k:'world:'+sea+':'+c.join(',')")],
  ['anyday', 'sky', s => rep(s, "if(!m || m[1]!==today || !w) return;", "if(!m || !w) return;")],
  ['oldest', 'sky', s => rep(s, "(d===bd && (+e.ts||0)>(+b.ts||0))){ b=e; bd=d; } });", "(d===bd && (+e.ts||0)<(+b.ts||0))){ b=e; bd=d; } });")],
  ['nightday', 'sky', s => rep(s, SKY, "  return b ? wxSkyOf(b.wxLast) || 'day' : 'day'; }")],
  ['nofade', 'sky', s => rep(s, "wxSkySet(H, WX_SC[sky] ? sky : '', !!was && V.classList.contains('active'));", "wxSkySet(H, WX_SC[sky] ? sky : '', false);")],
  ['nocache', 'sky', s => rep(s, "localStorage.setItem(WX_CACHE_KEY, JSON.stringify(all)); }catch(e){} jwSoon(); }", "localStorage.setItem(WX_CACHE_KEY, JSON.stringify(all)); }catch(e){} }")],
  // 103.3: AA
  ['noscrim', 'aa', s => css(s, '#view-journal.jh-world .jhero .jh-t{background:rgba(0,0,0,.3)!important;box-shadow:none!important}')],
  ['tightscrim', 'aa', s => css(s, '#view-journal.jh-world .jhero .jh-t{padding:2px 4px!important;margin:-2px -4px!important;box-shadow:none!important}')],
  ['nohalo', 'aa', s => css(s, '#view-journal.jh-world .jhero :is(.jh-cam,.jh-add)>span{box-shadow:0 0 0 1.5px #fff!important}')],
  ['small', 'aa', s => css(s, '#view-journal.jh-world .jhero :is(.jh-cam,.jh-add){width:40px!important;height:40px!important}')],
  ['nohol', 'aa', s => rep(s, "function jwSeason(){ const L=holCur(); return L && (L.id==='winter' || L.id==='halloween') ? L.id : ''; }", "function jwSeason(){ return ''; }")],
  ['holline', 'aa', s => rep(s, "function jwHol(){ const L=holCur(), sea=jwSeason(); return sea && L ? L.line : ''; }", "function jwHol(){ return ''; }")],
  // 103.4: print, forced colours, the computer layout
  ['noprint', 'media', s => rep(s, '@media print{ #view-journal #jHero>:is(.rwx-scene,.rwx-fog){display:none!important} }', '')],
  ['noforced', 'media', s => rep(s, '@media (forced-colors:active){ #view-journal #jHero>:is(.rwx-scene,.rwx-fog),#view-journal .jw-art{display:none!important} #view-journal.jh-world .jhero{min-height:200px} #view-journal.jh-world .jhero .jh-stripes{display:block!important} }', '')],
  ['deskwide', 'desk,cut', s => rep(s, 'width:min(100%,440px,calc(var(--jw-band,200px) * 2.2));', 'width:100%;')],
  // the views not showing parked; motion
  ['nopark', 'park,once,budgets', s => rep(s, 'function fwViews(on){ FWPON=!!on; fwUnpark(!on); if(on) fwPark(); }', 'function fwViews(on){ FWPON=false; fwUnpark(true); }')],
  ['noseen', 'park,motion', s => rep(s, 'FWM.set(el, r); if(!o.seen) fwmArm(el, r); }', 'FWM.set(el, r); fwmArm(el, r); }')],
  ['firstrender', 'motion', s => rep(s, "const JW={sky:'', p:false,", "const JW={sky:'', p:true,")],
  ['nofwm', 'motion', s => rep(s, MOUNT, "if(S.dataset.k!==D.k){ S.dataset.k=D.k; S.innerHTML=F.scene('jw', D.sea, {crop:D.c}); S.classList.add('fw-scene'); }")],
  // sync, backup, the troubleshooting copy
  ['syncdrop', 'sync', s => rep(s, "function jhpDocMerge(d, other){ if(!d || (!d.journalHeader && !other)) return d;", "function jhpDocMerge(d, other){ if(d && d.journalHeader && d.journalHeader.style==='world') d=Object.assign({}, d, {journalHeader:Object.assign({}, d.journalHeader, {style:'stripes'})}); if(!d || (!d.journalHeader && !other)) return d;")],
  ['nobackup', 'backup', s => rep(s, "function backupData(){ const d={app:'bluebird-fuel', version:1, kind:'all', exported:new Date().toISOString(), settings, ", "function backupData(){ const d={app:'bluebird-fuel', version:1, kind:'all', exported:new Date().toISOString(), settings:Object.assign({}, settings, {journalHeader:Object.assign({}, settings.journalHeader, {style:'stripes'})}), ")],
  ['nocopy', 'backup', s => rep(s, "'bikeTombs','journalHeader','weightLb',", "'bikeTombs','weightLb',")],
  // build check round 1 (each a gap the acceptance check found, put back as it was or as the checker built it)
  ['titleover', 'aa', s => rep(s, FCB, '@media screen and (forced-colors:none){\n  #view-journal.jh-world .jhero{min-height:calc(var(--jw-band,200px) + 80px);padding-bottom:calc(var(--jw-band,200px) + 24px);')], /* the title at the header's foot, over the front row */
  ['nogrow', 'aa', s => css(s, '#view-journal.jh-world .jhero{height:280px!important}')], /* larger text: the header kept at 256 px, the title over the art */
  ['nightfar', 'sky', s => rep(s, "if(!wxSkyOf(w) && (s-now>JW_DARK || (f<720 && now-f>JW_DARK))) return;", "")], /* an evening's clear night the sky all day */
  ['newest', 'sky', s => rep(s, "if(!b || d<bd || (d===bd && (+e.ts||0)>(+b.ts||0))){ b=e; bd=d; } });", "if(!b || (+e.ts||0)>(+b.ts||0)){ b=e; bd=d; } });")], /* the newest saved, whatever its time */
  ['nonight', 'sky', s => rep(s, '#view-journal.jh-world[data-jw-sky=night] .jhero{background:linear-gradient(180deg,#1B2A55,#3D5288)}', '')],
  ['skymask', 'sky', s => rep(s, '#view-journal.jh-world .jhero>.rwx-scene{bottom:0;height:auto;-webkit-mask-image:none;mask-image:none}', '#view-journal.jh-world .jhero>.rwx-scene{bottom:0;height:auto}')],
  ['forcedscrim', 'media', s => rep(s, '@media screen and (forced-colors:none){\n  #view-journal.jh-world .jhero{', '@media screen{\n  #view-journal.jh-world .jhero{')], /* the scrim and halos kept in forced colours */
  ['deskseam', 'cut', s => rep(s, 'const c=jwCrop(w, h, S.offsetWidth<S.parentNode.offsetWidth), sea', 'const c=jwCrop(w, h), sea')], /* the computer layout's cut from 40: the stem in the fade */
  ['echo', 'sync', s => rep(s, ", w.style==='stripes' && o.style==='world' && o.updatedAt===w.updatedAt ? {style:'world'} : {})); }", ")); }")], /* an older build's stripes copy of the World undoes it */
  ['putback', 'motion', s => rep(s, 'if(pg) FWP.delete(S);', '')], /* back to the Journal: the stale parked World put back, then drawn over */
  ['crewcheck', 'styles', s => rep(s, "inp.checked=(h.style==='world' && !jwCan() ? 'stripes' : h.style)===v;", 'inp.checked=h.style===v;')], /* Show the crew off: the World checked while the stripes show */
  ['noresize', 'cut,motion', s => rep(s, "{ const ro=()=>{ if($('view-journal').classList.contains('jh-world')) jwSoon(); }; if('ResizeObserver' in window){ const o=new ResizeObserver(ro); o.observe($('jWorld')); o.observe($('jHero')); } addEventListener('resize', ro); }", '')],
  ['resizemove', 'motion', s => rep(s, "const seen=r ? !r.due && !r.s && pre(r.k)===pre(D.k) : !!gone && gone.seen && pre(gone.k)===pre(D.k);", 'const seen=false;')],
  ['shortmove', 'motion', s => rep(s, MOUNT, MOUNT + " if(!JW.mo){ JW.mo=new MutationObserver(()=>{ if(S.classList.contains('fwm-go') && !JW.mt) JW.mt=setTimeout(()=>{ JW.mt=0; const q=FWM.get(S); if(q) fwmRest(S, q); }, 1500); }); JW.mo.observe(S, {attributes:true, attributeFilter:['class']}); }")], /* the move cut to 1.5 s */
  ['nowxloop', 'motion', s => rep(s, "wxSkySet(H, WX_SC[sky] ? sky : '', !!was && V.classList.contains('active')); wxLoop(H); }", "wxSkySet(H, WX_SC[sky] ? sky : '', !!was && V.classList.contains('active')); }")],
  ['nocover', 'motion', s => rep(s, "if(h.classList.contains('jw-cov')!==cov) h.classList.toggle('jw-cov', cov); }", '}')], /* the sky's loops run under the compact bar */
  ['movefit', 'styles', s => rep(s, "Hh=jhpGet().style==='world' ? jwPhotoH(hero) : Math.max(230, Math.round(hr.height || 230));", 'Hh=Math.max(230, Math.round(hr.height || 230));')],
  ['sheetnote', 'styles', s => rep(s, "function jhpNoteDraw(){ const n=$('jhpNote'); let t=JHP.note; const h=jhpGet();", "function jhpNoteDraw(){ const n=$('jhpNote'); let t=JHP.note; const h=jhpGet(); if(!t && h.style==='world') t='The World shows your crew under today’s sky. Your photo is kept for Photo.';")],
  ['confirmtext', 'styles', s => rep(s, "It’s deleted from this device and from your account.'+(h.style==='world' ? '' : ' The header goes back to the stripes.')", "It’s deleted from this device and from your account. The header goes back to the stripes.'")],
  ['nohalloween', 'aa', s => rep(s, "function jwSeason(){ const L=holCur(); return L && (L.id==='winter' || L.id==='halloween') ? L.id : ''; }", "function jwSeason(){ const L=holCur(); return L && L.id==='winter' ? L.id : ''; }")],
  ['freezeaa', 'aa', s => css(s, '#view-journal.jh-world:is([data-jw-sky=freeze],[data-jw-sky=wind]) .jhero .jh-t{background:transparent!important;box-shadow:none!important}')],
  ['barstripes', 'desk', s => css(s, '#view-journal.jh-world .jh-cbar .jh-cst{display:none}')],
  ['noleftfade', 'desk', s => rep(s, '@media screen{ #view-journal.jh-world .jhero.jw-lf .jw-art{-webkit-mask-image:linear-gradient(90deg,transparent,#000 64px);-webkit-mask-composite:source-in;mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px)),linear-gradient(90deg,transparent,#000 64px);mask-composite:intersect} }', '')],
  // build check round 2 (each an app problem the acceptance check found, put back as it was, or a test gap the checker's mutant showed)
  ['feetlap', 'cut,aa', s => css(s, '#view-journal.jh-world .jw-art{bottom:-24px!important}')], /* the band's foot under the list's lap: the front row's feet hidden */
  ['snowtop', 'sky', s => rep(s, s.slice(s.indexOf('@media screen and (forced-colors:none) and (prefers-reduced-motion:reduce){ #view-journal.jh-world .jhero .rwx-fl{'), s.indexOf(' /* still: the snow and the rain stand where they fall')), '')], /* Reduce Motion: the flakes and drops wait above the header's top */
  ['precipunder', 'sky', s => rep(s, '#view-journal.jh-world .jhero :is(.rwx-fl,.rwx-rd,.rwx-stk,.rwx-leafw){z-index:2}', '')], /* the snow, rain and wind behind the art (the 56 px of sky alone) */
  ['noband', 'aa', s => rep(s, 'B=Math.max(100, Math.min(200, Math.floor((bot-(H.getBoundingClientRect().top+scrollY)-rows-JW_LIP-64)/10)*10));', 'B=200;')], /* the band always 200 px: the header past the first screen at large text */
  ['holscrim', 'aa', s => css(s, '#view-journal.jh-world .jw-hol:not([hidden]){background:rgba(0,0,0,.58)!important;border-radius:12px} #view-journal.jh-world .jw-hol>span{background:none!important;box-shadow:none!important}')], /* the day's line's scrim across the whole header */
  ['dawnnight', 'sky', s => rep(s, 'if(!wxSkyOf(w) && (s-now>JW_DARK || (f<720 && now-f>JW_DARK))) return;', 'if(!wxSkyOf(w) && s-now>JW_DARK) return;')], /* a dawn ride's clear night the sky all afternoon */
  ['clock', 'sky', s => rep(s, 'function holTick(){ const H=holNow(); holArm(); jwSoon(); if(', 'function holTick(){ const H=holNow(); holArm(); if(')], /* the World not following the clock */
  ['skyleft', 'styles', s => rep(s, "if(!on){ if(JW.sky){ wxSkySet(H, '', false); wxLoop(H); delete V.dataset.jwSky; JW.sky=''; }", "if(!on){ if(JW.sky){ delete V.dataset.jwSky; JW.sky=''; }")], /* the sky left over the stripes */
  ['btnband', 'aa', s => css(s, '@media screen and (forced-colors:none){ #view-journal.jh-world .jhero :is(.jh-cam,.jh-add){top:auto;bottom:110px} }')], /* the camera and + over the crew */
  ['worldphoto', 'styles', s => rep(s, "if(v!=='stripes' && v!=='world' && !(h.photoAt>0)){", "if(v!=='stripes' && v!=='world' && h.style!=='world' && !(h.photoAt>0)){")], /* Photo on the World with no photo: the stripes, no picker */
  ['nightground', 'sky', s => rep(s, "if(sky==='night'){ S.dataset.sky='night'; S.dataset.v='night-dark'; }", "if(sky==='night'){ S.dataset.sky='night'; }")], /* a clear night on the day's pale ground */
  ['phonefade', 'cut', s => rep(s, "pointer-events:none;-webkit-mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px));mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px))}", "pointer-events:none}")], /* no top fade on phones */
  ['backupworld', 'backup', s => rep(s, "if(B.photoAt>0 && B.style==='world'){ const P=jhpNorm(prev); return P.style==='world' ? prev : jhpNorm(Object.assign({}, P, {style:'world', updatedAt:jhpStamp(P)})); }", '')], /* a World naming a photo it doesn't carry: this device's header kept */
  ['focusdrop', 'sync', s => rep(s, "ain && (a.disabled || a.closest('[hidden]') || !m.contains(document.activeElement))", "m.contains(document.activeElement) && (document.activeElement.disabled || document.activeElement.closest('[hidden]'))")], /* the focus read after the looks are turned off: lost */
  ['stripesonly', 'styles', s => rep(s, " || (v==='stripes' && h.style==='world' && !jwCan())) return;", ') return;')], /* Stripes only forgets the World kept with the crew off */
  // review round 3 (each an app problem the review found, put back as it was, or a test gap the reviewer's mutant showed)
  ['ghostids', 'ghost', s => rep(s, s.slice(s.indexOf("  const cl=e=>{ const c=e.cloneNode(true), m=new Map();"), s.indexOf(" /* review round 3: an SVG's own ids")), "  const cl=e=>{ const c=e.cloneNode(true); c.removeAttribute('hidden'); [c, ...c.querySelectorAll('[id],[data-jh-open],[data-jh-add],[data-jh-cam]')].forEach(x=>['id','data-jh-open','data-jh-add','data-jh-cam'].forEach(a=>x.removeAttribute(a))); return c; };")], /* the picture of the home: every id removed, the World's paints naming the hidden header's */
  ['ghostcss', 'ghost', s => rep(rep(rep(s, '#view-journal.jh-world .jw-art.fw-scene{', '#jWorld.fw-scene{'), '#view-journal .jw-art .fw-fog{display:none}', '#jWorld .fw-fog{display:none}'), '#view-journal.jh-world .jhero>.rwx-scene{bottom:0;', '#view-journal.jh-world #jHero>.rwx-scene{bottom:0;')], /* the World's rules by id: the picture (no ids) shows fred world's own sky and fog, the sky layer masked */
  ['footcap', 'cut', s => rep(s, CROP, CROP.replace('H=Math.min(390, Math.round(W/a))', 'H=Math.round(W/a)'))], /* the cut past the scene's foot: 22 px of sky under the ground at 320 px */
  ['fadetop', 'cut', s => rep(s, "pointer-events:none;-webkit-mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px));mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px))}", "pointer-events:none;-webkit-mask-image:linear-gradient(transparent,#000 16px);mask-image:linear-gradient(transparent,#000 16px)}")], /* the top fade at the band's top, over the sky: the shorter drawing's top a hard edge */
  ['mzlit', 'styles', s => rep(s, "Hh=jhpGet().style==='world' ? jwPhotoH(hero) :", "Hh=jhpGet().style==='world' ? 230 :")], /* Move and zoom on the World a literal 230 px: framed for a crop Photo does not show at large text */
  ['dmgbackup', 'backup', s => rep(s, "if(!bh || typeof bh!=='object') return prev; const B=jhpNorm(bh);", "if(!bh || typeof bh!=='object' || jhpRestoreOK(d)) return prev; const B=jhpNorm(bh);")], /* a World backup carrying a photo that can't be restored: nothing restored */
  ['bandhidden', 'ghost', s => rep(s, 'if(H.hidden || !H.offsetHeight) return false;', '')], /* the band measured with the header hidden (a list open): 200 px, its fade lost, on Back */
  ['recutone', 'budgets', s => rep(s, 'if(bc && !JW.bd && ((r && r.k!==D.k) || gone)){ JW.bd=1; JW.gone=gone; requestAnimationFrame(()=>jwSoon()); return; } JW.bd=0;', '')], /* the band's layout and the new cut in one task: 65 ms at 6x */
  ['parkkeep', 'park', s => rep(s, "if(k===P.k && String(o.cls||'')===P.o.cls && !!o.still===P.o.still) return void FWP.set(el, P); const d=k==null ? String(draw()||'') : draw; FWP.set(el, {d, k:k==null ? d : k, o:{cls:String(o.cls||''), still:!!o.still}, seen:!!o.seen}); return; }", 'return void FWP.set(el, P); }')], /* a parked spot keeps its old drawing, the new look forgotten */
  ['appopen', 'park', s => rep(s, 'FWP.forEach(p=>{ p.seen=false; });', '')], /* a new app open: the parked drawings come back still */
  ['holoff', 'aa', s => rep(rep(s, 'function jwSeason(){ const L=holCur();', 'function jwSeason(){ const L=holAt(new Date(), {looks:true, care:settings.holidayCare!==false, birthday:settings.birthday, races:[]});'), 'function jwHol(){ const L=holCur(),', 'function jwHol(){ const L=holAt(new Date(), {looks:true, care:settings.holidayCare!==false, birthday:settings.birthday, races:[]}),')], /* Holiday looks off ignored by the World */
  ['dayblue', 'sky', s => rep(s, 'isolation:isolate;background:linear-gradient(180deg,#7FCBE8,#CDEBF6)}', 'isolation:isolate;background:linear-gradient(180deg,#1B2A55,#3D5288)}')], /* the day sky in the night's colours */
  ['plusblack', 'aa', s => rep(s, '#view-journal.jh-world .jhero .jh-add>span{background:#0B7399;', '#view-journal.jh-world .jhero .jh-add>span{background:rgba(0,0,0,.55);')], /* the + drawn like the camera */
  // review round 4
  ['parfit', 'ghost', s => rep(s, s.slice(s.indexOf('  fwViews(on); const v0=on && S.firstElementChild,'), s.indexOf('\n', s.indexOf('  fwViews(on); const v0=on && S.firstElementChild,'))), '  fwViews(on);')], /* the World put back from parking without its fit: a list left open across another tab, Back's picture sliced (320 px: the crew 12% larger, Ryan cut) */
  ['turnband', 'ghost', s => rep(s, 'jlHome(k); return; } jwPre(); /* q103 */', 'jlHome(k); return; }')], /* the screen turned while a list is open: Back's picture the old band, then a 70-80 px jump */
  // review round 5
  ['ghostorder', 'budgets', s => rep(rep(s, "u=moTok('base')/240; jlBh(); const ls=", "u=moTok('base')/240; V.append(g); jlBh(); const ls="), "L.classList.add('jl-rise'); V.append(g); moFlush(V);", "L.classList.add('jl-rise'); moFlush(V);")], /* the picture in before the rows' read and the start classes: the World's copy styled and laid out twice, 85-95 ms at 6x */
  ['rununpark', 'park', s => rep(s, 'if(all || fwmView(el)) fwMount(el, p.d, p.k, p.o); });', "if(all || (fwmView(el) && !el.closest('#runWx'))) fwMount(el, p.d, p.k, p.o); });")], /* the run's weather box left empty after a Journal visit */
  ['rwxunpark', 'park', s => rep(s, 'if(all || fwmView(el)) fwMount(el, p.d, p.k, p.o); });', "if(all || (fwmView(el) && !el.closest('#rWeather'))) fwMount(el, p.d, p.k, p.o); });")], /* the ride's weather box left empty after a Journal visit */
  ['parkseen', 'park', s => rep(s, "o:{cls:r.c.join(' '), still:r.s}, seen:!r.due});", "o:{cls:r.c.join(' '), still:r.s}, seen:true});")], /* every parked spot noted as seen: a drawing never seen comes back still and never moves in that app open */
  // review round 6
  ['foldroom', 'fold', s => rep(s, "  #view-journal.active.jh-on.jh-world{min-height:calc(100vh + 85px + var(--jw-x,0px))} html.dk #view-journal.active.jh-on.jh-world{min-height:calc(100vh + 195px + var(--jw-x,0px))}", '')], /* item 90's fixed scroll room: the World's taller header never folds whole, the crew's shoes under the bar */
  ['foldvar', 'fold', s => rep(s, "if(V.style.getPropertyValue('--jw-x')!==x) V.style.setProperty('--jw-x', x);", '')], /* the room's rule kept, its measure never set */
  ['tickpos', 'styles', s => rep(s, '#jHdr .jhp-tw>svg{position:absolute;inset:0;width:100%;height:100%}', '#jHdr .jhp-tw svg{position:absolute;inset:0;width:100%;height:100%}')], /* the World picture's rule on the check's svg too: the tick 4 px up and left */
  ['maskadd', 'desk', s => rep(s, '-webkit-mask-composite:source-in;mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px)),linear-gradient(90deg,transparent,#000 64px);mask-composite:intersect} }', 'mask-image:linear-gradient(transparent var(--jw-dt,0px),#000 calc(var(--jw-dt,0px) + 16px)),linear-gradient(90deg,transparent,#000 64px)} }')], /* the masks added, not intersected: the same declared images, both fades lost (the reviewer's rv-mut-maskadd) */
  // review round 7
  ['scrimside', 'aa', s => rep(s, 'align-items:center;gap:6px 12px;min-height', 'align-items:center;gap:6px 0;min-height')], /* no gap beside the buttons: a title that just fits runs its scrim into the camera's halo (375 / 23 px: 0.6 px from its circle) */
  ['scrimdrop', 'aa', s => rep(rep(s, 'align-items:center;gap:6px 12px;min-height', 'align-items:center;gap:0 12px;min-height'), 'max-width:calc(100% + 20px);margin:0 -10px;padding:6px 10px;border-radius:14px', 'max-width:calc(100% + 20px);margin:-6px -10px 0;padding:6px 10px;border-radius:14px')], /* a title under the buttons: its scrim from 50 px, 4 px under the circles (320 / 19-23 px) */
  ['scrimold', 'aa', s => rep(rep(rep(s, 'align-items:center;gap:6px 12px;min-height', 'align-items:center;min-height'), 'max-width:calc(100% + 20px);margin:0 -10px;padding:6px 10px;border-radius:14px', 'max-width:calc(100% + 20px);margin:-6px -10px 0;padding:6px 10px;border-radius:14px'), 'max-width:calc(100% + 20px);margin:0 -10px 5px;color:#fff', 'max-width:calc(100% + 20px);margin:6px -10px 5px;color:#fff')], /* the review's page: the 92 px room and the 50 px row alone (both) */
];
const pick = (process.argv[2] || '').split(',').filter(Boolean), out = path.join(BASE, 'w', 'mut103.log'); fs.mkdirSync(path.dirname(out), { recursive: true });
for (const [name, only, f] of M) {
  if (pick.length && !pick.includes(name)) continue;
  const dir = path.join(BASE, 'mut103-' + name); fs.mkdirSync(dir, { recursive: true });
  let t; try { t = f(src); } catch (e) { fs.appendFileSync(out, name + ': BUILD ' + e.message + '\n'); console.log(name, 'BUILD', e.message); continue; }
  fs.writeFileSync(path.join(dir, 'null.html'), t); fs.writeFileSync(path.join(dir, 'sw.js'), sw);
  if (process.env.DRY) { console.log(name, 'built'); continue; }
  let log = ''; try { log = execFileSync('perl', ['../tools/timeout.pl', '1800', process.execPath, 'q103.test.mjs', path.join(dir, 'null.html'), MAIN], { cwd: KIT, env: Object.assign({}, process.env, { Q103_ONLY: only }), encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { log = (e.stdout || '') + (e.stderr || ''); }
  fs.writeFileSync(path.join(dir, 'q103.log'), log);
  const last = log.trim().split('\n').pop(), fails = log.split('\n').filter(l => /^\s+FAIL /.test(l)).map(l => l.trim().slice(0, 160));
  const line = name + ' (' + only + '): ' + last + (fails.length ? ' | ' + fails.slice(0, 2).join(' | ') : '');
  fs.appendFileSync(out, line + '\n'); console.log(line);
}
