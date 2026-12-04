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
const MOUNT = "fwMount(S, ()=>F.scene('jw', sea, {crop:c}), k, {cls:'fw-scene', seen}); }";
const CROP = "function jwCrop(w, h){ const a=Math.max(1, w)/Math.max(1, h), W=Math.min(920, Math.max(700, Math.round(400*a))), H=Math.round(W/a); return [920-W, 510, W, H]; }";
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
  ['nocrop', 'cut', s => rep(s, MOUNT, "fwMount(S, ()=>F.scene('jw', sea, {}), k, {cls:'fw-scene', seen}); }")],
  ['ashley', 'cut', s => rep(s, CROP, "function jwCrop(w, h){ const a=Math.max(1, w)/Math.max(1, h), W=Math.min(960, Math.max(700, Math.round(400*a))), H=Math.round(W/a); return [960-W, 510, W, H]; }")],
  ['slice', 'cut', s => rep(s, CROP, "function jwCrop(w, h){ return [140, 510, 780, 400]; }")],
  ['fans', 'cut,budgets', s => rep(s, CROP, "function jwCrop(w, h){ const a=Math.max(1, w)/Math.max(1, h), W=Math.min(920, Math.max(700, Math.round(440*a))), H=Math.round(W/a); return [920-W, 470, W, H]; }")],
  ['fwsky', 'cut', s => rep(s, '#jWorld.fw-scene{position:absolute;border-radius:0;background:transparent;--fw-sky-top:transparent;--fw-sky-bot:transparent}', '#jWorld.fw-scene{position:absolute;border-radius:0;background:transparent}')],
  ['fwfog', 'cut', s => rep(s, '#jWorld .fw-fog{display:none}', '')],
  // 103.2: the sky
  ['nosky', 'sky', s => rep(s, "wxSkySet(H, WX_SC[sky] ? sky : '', !!was && V.classList.contains('active'));", "wxSkySet(H, '', false);")],
  ['skykey', 'sky,motion', s => rep(s, "k='world:'+sky+':'+sea+':'+c.join(',')", "k='world:'+sea+':'+c.join(',')")],
  ['anyday', 'sky', s => rep(s, "if(m && m[1]===today && e && e.wxLast", "if(m && e && e.wxLast")],
  ['oldest', 'sky', s => rep(s, "(!b || (+e.ts||0)>(+b.ts||0))) b=e; });", "(!b || (+e.ts||0)<(+b.ts||0))) b=e; });")],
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
  ['deskwide', 'desk,cut', s => rep(s, 'width:min(100%,440px);height:200px;', 'width:100%;height:200px;')],
  // the views not showing parked; motion
  ['nopark', 'park,once,budgets', s => rep(s, 'function fwViews(on){ FWPON=!!on; fwUnpark(!on); if(on) fwPark(); }', 'function fwViews(on){ FWPON=false; fwUnpark(true); }')],
  ['noseen', 'park,motion', s => rep(s, 'FWM.set(el, r); if(!o.seen) fwmArm(el, r); }', 'FWM.set(el, r); fwmArm(el, r); }')],
  ['firstrender', 'motion', s => rep(s, "const JW={sky:'', p:false,", "const JW={sky:'', p:true,")],
  ['nofwm', 'motion', s => rep(s, MOUNT, "if(S.dataset.k!==k){ S.dataset.k=k; S.innerHTML=F.scene('jw', sea, {crop:c}); S.classList.add('fw-scene'); } }")],
  // sync, backup, the troubleshooting copy
  ['syncdrop', 'sync', s => rep(s, "function jhpDocMerge(d, other){ if(!d || (!d.journalHeader && !other)) return d;", "function jhpDocMerge(d, other){ if(d && d.journalHeader && d.journalHeader.style==='world') d=Object.assign({}, d, {journalHeader:Object.assign({}, d.journalHeader, {style:'stripes'})}); if(!d || (!d.journalHeader && !other)) return d;")],
  ['nobackup', 'backup', s => rep(s, "function backupData(){ const d={app:'bluebird-fuel', version:1, kind:'all', exported:new Date().toISOString(), settings, ", "function backupData(){ const d={app:'bluebird-fuel', version:1, kind:'all', exported:new Date().toISOString(), settings:Object.assign({}, settings, {journalHeader:Object.assign({}, settings.journalHeader, {style:'stripes'})}), ")],
  ['nocopy', 'backup', s => rep(s, "'bikeTombs','journalHeader','weightLb',", "'bikeTombs','weightLb',")],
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
