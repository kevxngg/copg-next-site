// Crops every option of the real WebUI in each language it speaks. Usage, with a COPG-Next checkout:
// COPG_REPO=/path/to/COPG-Next CHROME=/path/to/chrome node tools/capture-options.mjs assets/options en,es,de,id,zh,ar
import {spawn} from 'node:child_process';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';
const R=process.env.COPG_REPO,OUT=process.argv[2],LANGS=process.argv[3].split(','),only=process.argv[4];
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'};
const cfg=JSON.parse(fs.readFileSync(R+'/module/COPG.json','utf8'));cfg.PACKAGES_GALAXY_S25_ULTRA=['com.epicgames.fortnite:cpu=sd8elite:gpu=adreno830:cow'];
cfg.app_environment={'com.epicgames.fortnite':{sim:{enabled:true,operator:'21407',carrier:'Movistar',country:'es',virtual_if_absent:true},location:{enabled:true,latitude:40.4168,longitude:-3.7038,altitude:650,accuracy:10,interval_ms:1000},region:{enabled:true,locale:'es-ES',timezone:'Europe/Madrid'}}};
const srv=http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(/\/COPG\.json$/.test(u)){s.writeHead(200,{'content-type':'application/json'});s.end(JSON.stringify(cfg));return}let p=path.join(R,u);if(!fs.existsSync(p)&&u.startsWith('/webroot/'))p=path.join(R,'module',u.slice(9));fs.readFile(p,(e,b)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream'});s.end(b)})});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const port=srv.address().port,dbg=20000+Math.floor(Math.random()*20000);
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'cap-'));
const ch=spawn(process.env.CHROME||'chrome',['--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars','--remote-debugging-port='+dbg,'--user-data-dir='+prof,'--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','about:blank'],{stdio:'ignore'});
const kill=()=>{try{ch.kill()}catch{}};setTimeout(()=>{console.log('TIME LIMIT');kill();process.exit(2)},100000).unref();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let tab;for(let i=0;i<60&&!tab;i++){try{tab=(await(await fetch(`http://127.0.0.1:${dbg}/json`)).json()).find(t=>t.type==='page')}catch{}if(!tab)await sleep(150)}
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const wait=new Map();ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&wait.has(d.id)){wait.get(d.id)(d);wait.delete(d.id)}};
const cmd=(method,params={})=>new Promise(r=>{const id=++n;wait.set(id,r);ws.send(JSON.stringify({id,method,params}))});
const ev=async e=>{const r=await cmd('Runtime.evaluate',{expression:`(async()=>{${e}})()`,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(r.result.exceptionDetails.exception?.description||'eval');return r.result?.result?.value};
await cmd('Page.enable');await cmd('Emulation.setDeviceMetricsOverride',{width:412,height:1700,deviceScaleFactor:2,mobile:true});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
const base=`http://127.0.0.1:${port}/webroot/index.html`;const miss=[];
async function crop(lang,id,sel,pad=0){if(only&&!id.startsWith(only))return;
 const r=await ev(`const q=${JSON.stringify([].concat(sel))}.map(s=>typeof s==='string'?document.querySelector(s):null).map(e=>e).filter(Boolean).filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed');if(!q.length)return null;q[0].scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,60));const b=q.map(e=>e.getBoundingClientRect());return{x:Math.min(...b.map(r=>r.left)),y:Math.min(...b.map(r=>r.top)),r:Math.max(...b.map(r=>r.right)),b:Math.max(...b.map(r=>r.bottom)),n:q.length}`);
 if(!r||r.r-r.x<20){miss.push(lang+' '+id);return}
 const s=await cmd('Page.captureScreenshot',{format:'webp',quality:82,clip:{x:Math.max(0,r.x-pad),y:Math.max(0,r.y-pad),width:Math.min(412,r.r-r.x+2*pad),height:r.b-r.y+2*pad,scale:1}});
 fs.mkdirSync(path.join(OUT,lang),{recursive:true});fs.writeFileSync(path.join(OUT,lang,id.replace('.','-')+'.webp'),Buffer.from(s.result.data,'base64'))}
for(const lang of LANGS){
 await cmd('Page.navigate',{url:base});await sleep(500);
 await ev(`localStorage.clear();localStorage.setItem('copg-lang','${lang}');localStorage.setItem('copg-theme','dark');localStorage.setItem('copg-accent','indigo');localStorage.setItem('copg-intro','0')`);
 await cmd('Page.navigate',{url:base+'?'+lang});await sleep(1500);
 // ── package editor, every option on ──
 await ev(`document.querySelector('.nav-item[data-page="library"],[data-nav="library"]')?.click();const st=document.createElement('style');st.textContent='*{transition:none!important;animation:none!important}';document.head.append(st);
  const p=COPG.listPackages().find(x=>x.clean==='com.epicgames.fortnite')||{};Modals.openPackage(p.clean?p:null);await new Promise(r=>setTimeout(r,400));
  document.getElementById('pfPackage').dispatchEvent(new Event('input',{bubbles:true}));window.__dev=Object.keys(COPG.config).length;`);
 await crop(lang,'start.1','#pfType');
 await ev(`document.querySelector('#pfType [data-type=cpu_only]').click()`);await crop(lang,'start.2','#pfType');
 await ev(`document.querySelector('#pfType [data-type=blocked]').click()`);await crop(lang,'start.3','#pfType');
 await ev(`document.querySelector('#pfType [data-type=device]').click();`);await crop(lang,'start.0','#pfDeviceField');
 await ev(`for(const c of document.querySelectorAll('#pfToggles input[type=checkbox]')){if(c.id==='pfBlock')continue;if(!c.checked){c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))}}
  for(const h of document.querySelectorAll('.tgroup__head'))if(h.getAttribute('aria-expanded')!=='true')h.click();
  const S=(i,v)=>{const e=document.getElementById(i);if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}};
  S('pfAidExact','0123456789abcdef');const ac=document.getElementById('pfAid');ac.disabled=false;ac.checked=true;ac.dispatchEvent(new Event('change',{bubbles:true}));S('pfTwRefresh','120');S('pfTwDpi','480');S('pfCellLac','1234');S('pfCellCi','56789012');S('pfCellMcc','214');S('pfCellMnc','07');S('pfTwProxy','192.168.1.10:8080');
  const ram=document.querySelector('[data-ram="16"]');ram&&ram.click();const cp=document.getElementById('pfCpuRow');if(cp)cp.style.display='';await new Promise(r=>setTimeout(r,300));document.activeElement?.blur()`);
 const E={'hardware.0':['#pfWithCpuRow','#pfCpuRow'],'hardware.1':['#pfGpuRow','#pfGpuSub'],'hardware.2':'#pfSysfsRow','hardware.3':['#pfScreenRow','#pfScreenSub'],'hardware.4':'#pfHdrRow','hardware.5':['#pfRamRow','#pfRamSub'],'hardware.6':'#pfNothermalRow','hardware.7':'#pfGamemodeRow',
  'ids.0':['#pfAidRow','#pfAidExactField'],'ids.1':['#pfBootidRow','#pfBootidSub'],'ids.2':['#pfGsfRow','#pfGsfSub'],'ids.3':['#pfGaidRow','#pfGaidSub'],'ids.4':['#pfDrmRow','#pfDrmSub'],'ids.5':['#pfTelRow','#pfTelSub'],'ids.6':['#pfMacRow','#pfMacSub'],
  'network.0':'#pfEnvCard_sim','network.1':'#pfEnvCard_location','network.2':'#pfEnvCard_region','network.3':['#pfCellRow','#pfCellSub'],'network.4':['#pfProxyRow','#pfProxySub'],'network.5':'#pfHidevpnRow',
  'system.0':'#pfCowRow','system.1':'#pfHidedevRow','system.2':'#pfMockRow','system.3':'#pfPlaysrcRow','system.4':'#pfAllowssRow','comfort.0':'#pfDndRow','comfort.1':'#pfDabRow','comfort.2':'#pfKsoRow','comfort.3':'#pfNologRow'};
 for(const[k,s]of Object.entries(E))await crop(lang,k,s);
 await ev(`const w=document.getElementById('pfWithCpu'),b=document.getElementById('pfBlock');w.checked=false;w.dispatchEvent(new Event('change',{bubbles:true}));b.checked=true;b.dispatchEvent(new Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,100))`);await crop(lang,'hardware.8','#pfBlockRow');
 // ── ⋮ menu ──
 await ev(`Modals.closeAll();await new Promise(r=>setTimeout(r,300));const pk=COPG.listPackages().find(x=>x.clean==='com.epicgames.fortnite')||{clean:'com.epicgames.fortnite',name:'Fortnite',type:'device'};window.__p={...pk,type:pk.type==='catalog'?'device':pk.type};AppActions.open(window.__p,{installed:true,onEdit(){},onRemove(){}});await new Promise(r=>setTimeout(r,400))`);
 for(const[i,a]of ['edit','copy','report','relaunch','stop','info','clear','uninstall','remove'].entries())await crop(lang,'actions.'+i,`#appActionsModal [data-action="${a}"]`);
 // ── spoof report with a saved result ──
 await ev(`document.querySelectorAll('.bottom-sheet.open').forEach(s=>s.classList.remove('open'));const L=['I/COPGModule(  901): Module loaded','I/COPGModule(  901): [PKG] Processing: '+__p.clean,'I/COPGModule(  901): [SPOOF] Device spoofed: SM-S938B (samsung)',"I/COPGModule(  901): [PROP] ro.product.model -> 'SM-S938B' (read-back 'SM-S938B')","I/COPGModule(  901): [PROP] ro.soc.model -> 'SM8750' (read-back 'SM8750')","I/COPGModule(  901): [PROP] ro.board.platform -> 'sun' (read-back 'sun')",'I/COPGModule(  901): [SYS] 15 of 15 system files match the profile','I/COPGModule(  901): [CPU] private namespace result=0 phase=done(6)','I/COPGModule(  901): [GPU] Adreno (TM) 830 hooked=10'];
  const raw=['@@PID 901','@@LOG',...L,'@@SEEN_CPU','mounts 1','Hardware\\t: Qualcomm Technologies, Inc SM8750-AB','      8 CPU part\\t: 0x001','@@REAL_CPU','Hardware\\t: QTI SM6225','      4 CPU part\\t: 0x801','      4 CPU part\\t: 0xd09','@@MODULES','COPG on','@@LSPD','@@END'].join('\\n');
  const res=SpoofReport.evaluate(SpoofReport.parse(raw),{pkg:__p.clean,device:true,cpu:'sd8elite',gpu:'adreno830',java:false,files:true});SpoofReport.saveReport(__p.clean,res,raw);SpoofReport.saveReport(__p.clean,res,raw);SpoofReport.open(__p);await new Promise(r=>setTimeout(r,500));
  [...document.querySelectorAll('#spoofReportBody > *')].forEach((e,i)=>e.id='rr'+i)`);
 await crop(lang,'report.0','#rr0');await crop(lang,'report.1',['#rr1','#rr2','#rr3']);await crop(lang,'report.2','#rr4');await crop(lang,'report.3','#spoofReportHistory');
 // ── devices ──
 await ev(`document.querySelectorAll('.bottom-sheet.open').forEach(s=>s.classList.remove('open'));document.querySelectorAll('.visible').forEach(o=>o.classList.remove('visible'));const go=k=>[...document.querySelectorAll('nav button,nav a,.nav-item,.bottom-nav button')].find(b=>(b.dataset.page||b.dataset.target||b.id||'').toLowerCase().includes(k))?.click();window.__go=go;go('library');await new Promise(r=>setTimeout(r,500));
  document.querySelector('#libTabDevices,[data-tab=devices]')?.click();await new Promise(r=>setTimeout(r,400));const c=[...document.querySelectorAll('#pageLibrary *')].filter(e=>/SM-S938B/.test(e.textContent)).map(e=>[e,e.getBoundingClientRect()]).filter(([e,b])=>b.width>340&&b.height>60&&b.height<200).pop();if(c)c[0].id='devcard';`);
 await crop(lang,'devices.0',['#addDeviceBtn'],10);await crop(lang,'devices.1','#devcard');await crop(lang,'devices.2','#devcard');
 // ── settings ──
 await ev(`__go('settings');await new Promise(r=>setTimeout(r,500));const row=i=>document.getElementById(i)?.closest('.setting-row');const it=document.getElementById('introToggle');if(it)it.checked=true;for(const t of document.querySelectorAll('.setting-row--toggle')){const k=t.querySelector('[data-i18n]')?.dataset.i18n;if(k)t.id='s_'+k}`);
 const S={'settings.0':['#themeSettingRow','#accentSettingRow'],'settings.1':'#s_set_intro','settings.2':['#langSettingRow','#s_set_fullscreen'],'settings.3':'#s_set_debug','settings.4':['#s_set_content_auto','#contentCheckNowRow'],'settings.5':'#integrationsRow','settings.7':'#bugReportRow'};
 for(const[k,s]of Object.entries(S))await crop(lang,k,s);
 await ev(`__go('library');await new Promise(r=>setTimeout(r,300));document.getElementById('libBackupBtn')?.click();await new Promise(r=>setTimeout(r,500));const s=document.querySelector('.bottom-sheet.open');if(s)s.id='bk'`);await crop(lang,'settings.6','#bk');
}
console.log('missing:',miss.join(', ')||'none');kill();srv.close();process.exit(0);
