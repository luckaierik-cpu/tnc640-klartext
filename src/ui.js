(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS='tnc640:v1';
/* nástroje programu BOGIE_PODEST (valcové frézy/vrtáky; T13 zahlbovač sa v simulácii berie ako plochá fréza R12) */
const SEED_TOOLS=[{t:'22',name:'END_D20',r:'10',l:'100'},{t:'9',name:'CENTER_D16',r:'8',l:'60'},{t:'10',name:'DRILL_D17_5',r:'8.75',l:'120'},{t:'12',name:'TAP_M20',r:'10',l:'60'},{t:'13',name:'CSINK_D24_90',r:'12',a:'90',l:'60'}];
const SAMPLE_TOOLS=[{t:'1',name:'FREZA D12',r:'6',l:'75'},{t:'2',name:'FREZA D8',r:'4',l:'60'},{t:'3',name:'VRTAK 8.5',r:'4.25',l:'90'},{t:'4',name:'NAVRTAVAK 90',r:'5',a:'90',l:'70'},{t:'5',name:'ZAVITNIK M10',r:'5',l:'80'},{t:'6',name:'GULOVA FREZA D10',r:'5',r2:'5',l:'70'},{t:'99',name:'SONDA TS',r:'2',l:'100'}];
const EXAMPLES={DOSKA:{d:'snímanie, čelo, kontúra RL, kapsa, vŕtanie, závity, guľová fréza',txt:`BEGIN PGM DOSKA MM
BLK FORM 0.1 Z X+0 Y+0 Z-30
BLK FORM 0.2 X+120 Y+80 Z+0
; --- 1. snimanie hrany ---
TOOL CALL 99 Z
L Z+100 R0 FMAX
TCH PROBE 1410 PROBING ON EDGE ~
  Q1100=+20 ;1ST POINT REF AXIS ~
  Q1101=+0 ;1ST POINT MINOR AXIS ~
  Q1102=-5 ;1ST POINT TOOL AXIS ~
  Q1103=+100 ;2ND POINT REF AXIS ~
  Q1104=+0 ;2ND POINT MINOR AXIS ~
  Q1105=-5 ;2ND POINT TOOL AXIS ~
  Q372=+2 ;PROBING DIRECTION ~
  Q320=+2 ;SET-UP CLEARANCE ~
  Q260=+30 ;CLEARANCE HEIGHT ~
  Q1125=+1 ;CLEAR. HEIGHT MODE ~
  Q309=+0 ;ERROR REACTION ~
  Q1126=+0 ;ALIGN ROTARY AXIS ~
  Q1120=+0 ;TRANSER POSITION ~
  Q1121=+0 ;CONFIRM ROTATION
; --- 2. frezovanie celnej plochy ---
TOOL CALL 1 Z S4000 F800
L Z+100 R0 FMAX M3
CYCL DEF 233 FACE MILLING ~
  Q215=+0 ;MACHINING OPERATION ~
  Q389=+2 ;MILLING STRATEGY ~
  Q350=+1 ;MILLING DIRECTION ~
  Q218=+120 ;FIRST SIDE LENGTH ~
  Q219=+80 ;2ND SIDE LENGTH ~
  Q227=+0 ;STARTNG PNT 3RD AXIS ~
  Q386=-1 ;END POINT 3RD AXIS ~
  Q369=+0 ;ALLOWANCE FOR FLOOR ~
  Q202=+2 ;MAX. PLUNGING DEPTH ~
  Q370=+1.2 ;TOOL PATH OVERLAP ~
  Q207=+800 ;FEED RATE MILLING ~
  Q385=+800 ;FINISHING FEED RATE ~
  Q253=+2000 ;F PRE-POSITIONING ~
  Q357=+2 ;CLEARANCE TO SIDE ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q347=+0 ;1ST LIMIT ~
  Q348=+0 ;2ND LIMIT ~
  Q349=+0 ;3RD LIMIT ~
  Q220=+0 ;CORNER RADIUS ~
  Q368=+0 ;ALLOWANCE FOR SIDE ~
  Q338=+0 ;INFEED FOR FINISHING ~
  Q367=+0 ;SURFACE POSITION
L X+0 Y+0 R0 FMAX
CYCL CALL
; --- 3. vonkajsia kontura ostrova (RL) ---
L X-20 Y+40 R0 FMAX
L Z-7 R0 FMAX
APPR LCT X+10 Y+40 R10 RL F300
L Y+70
RND R8
L X+110
RND R8
L Y+10
RND R8
L X+10
RND R8
L Y+40
DEP LCT X-20 Y+40 R10 F1000
L Z+50 R0 FMAX
; --- 4. pravouhla kapsa ---
TOOL CALL 2 Z S5000 F600
L Z+100 R0 FMAX M3
CYCL DEF 251 RECTANGULAR POCKET ~
  Q215=+0 ;MACHINING OPERATION ~
  Q218=+40 ;FIRST SIDE LENGTH ~
  Q219=+24 ;2ND SIDE LENGTH ~
  Q220=+4 ;CORNER RADIUS ~
  Q368=+0.2 ;ALLOWANCE FOR SIDE ~
  Q224=+0 ;ANGLE OF ROTATION ~
  Q367=+0 ;POCKET POSITION ~
  Q207=+600 ;FEED RATE MILLING ~
  Q351=+1 ;CLIMB OR UP-CUT ~
  Q201=-8 ;DEPTH ~
  Q202=+3 ;PLUNGING DEPTH ~
  Q369=+0.1 ;ALLOWANCE FOR FLOOR ~
  Q206=+150 ;FEED RATE FOR PLNGNG ~
  Q338=+0 ;INFEED FOR FINISHING ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q203=-1 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q370=+1 ;TOOL PATH OVERLAP ~
  Q366=+1 ;PLUNGE ~
  Q385=+500 ;FINISHING FEED RATE ~
  Q439=+0 ;FEED RATE REFERENCE
L X+60 Y+40 R0 FMAX M99
; --- 5. navrtanie a vrtanie ---
PATTERN DEF ~
  POS1 (X+20 Y+20 Z-1) ~
  POS2 (X+100 Y+20 Z-1) ~
  POS3 (X+100 Y+60 Z-1) ~
  POS4 (X+20 Y+60 Z-1)
TOOL CALL 4 Z S2000 F150
L Z+100 R0 FMAX M3
CYCL DEF 240 CENTERING ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q343=+1 ;SELECT DIA./DEPTH ~
  Q201=-2 ;DEPTH ~
  Q344=-9 ;DIAMETER ~
  Q206=+150 ;FEED RATE FOR PLNGNG ~
  Q211=+0 ;DWELL TIME AT DEPTH ~
  Q203=+0 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q342=+0 ;ROUGHING DIAMETER ~
  Q253=+750 ;F PRE-POSITIONING
CYCL CALL PAT FMAX
TOOL CALL 3 Z S1800 F200
L Z+100 R0 FMAX M3
CYCL DEF 200 DRILLING ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q201=-18 ;DEPTH ~
  Q206=+200 ;FEED RATE FOR PLNGNG ~
  Q202=+6 ;PLUNGING DEPTH ~
  Q210=+0 ;DWELL TIME AT TOP ~
  Q203=+0 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q211=+0 ;DWELL TIME AT DEPTH ~
  Q395=+0 ;DEPTH REFERENCE
CYCL CALL PAT FMAX
; --- 6. zavity M10 ---
TOOL CALL 5 Z S300
L Z+100 R0 FMAX M3
CYCL DEF 207 RIGID TAPPING ~
  Q200=+4 ;SET-UP CLEARANCE ~
  Q201=-14 ;DEPTH OF THREAD ~
  Q239=+1.5 ;THREAD PITCH ~
  Q203=+0 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE
CYCL CALL PAT FMAX
; --- 7. drazka gulovou frezou ---
TOOL CALL 6 Z S6000 F500
L Z+50 R0 FMAX M3
L X+35 Y+15 R0 FMAX
L Z+2 FMAX
L Z-3 F100
L X+85 F500
CC X+85 Y+40
C X+85 Y+65 DR+
L X+35
L Z+50 R0 FMAX M30
END PGM DOSKA MM`}};
const SAMPLE=`0 BEGIN PGM UKAZKA MM
1 BLK FORM 0.1 Z X+0 Y+0 Z-30
2 BLK FORM 0.2 X+100 Y+80 Z+0
3 * - OBVODOVA KONTURA
4 TOOL CALL 1 Z S4000 F800
5 L Z+100 R0 FMAX M3
6 L X-20 Y-20 R0 FMAX
7 L Z+2 R0 FMAX
8 L Z-5 R0 F300
9 APPR LCT X+5 Y+40 R+8 RL F600
10 L Y+75
11 RND R8
12 L X+95
13 RND R8
14 L Y+5
15 CHF 6
16 L X+5
17 L Y+40
18 DEP LCT X-20 Y+40 R+8 F1000
19 L Z+100 R0 FMAX
20 * - KAPSA
21 TOOL CALL 2 Z S5000 F600
22 L Z+100 R0 FMAX M3
23 CYCL DEF 251 RECTANGULAR POCKET ~
Q215=+0 ;MACHINING OPERATION ~
Q218=+40 ;FIRST SIDE LENGTH ~
Q219=+24 ;2ND SIDE LENGTH ~
Q220=+5 ;CORNER RADIUS ~
Q368=+0 ;ALLOWANCE FOR SIDE ~
Q224=+0 ;ANGLE OF ROTATION ~
Q367=+0 ;POCKET POSITION ~
Q207=+500 ;FEED RATE MILLING ~
Q351=+1 ;CLIMB OR UP-CUT ~
Q201=-10 ;DEPTH ~
Q202=+4 ;PLUNGING DEPTH ~
Q369=+0 ;ALLOWANCE FOR FLOOR ~
Q206=+150 ;FEED RATE FOR PLNGNG ~
Q338=+0 ;INFEED FOR FINISHING ~
Q200=+2 ;SET-UP CLEARANCE ~
Q203=+0 ;SURFACE COORDINATE ~
Q204=+50 ;2ND SET-UP CLEARANCE ~
Q370=+1 ;TOOL PATH OVERLAP ~
Q366=+1 ;PLUNGE ~
Q385=+500 ;FINISHING FEED RATE ~
Q439=+0 ;FEED REFERENCE
24 L X+50 Y+40 R0 FMAX M99
25 * - VRTANIE
26 TOOL CALL 3 Z S2500 F200
27 L Z+100 R0 FMAX M3
28 CYCL DEF 200 DRILLING ~
Q200=+2 ;SET-UP CLEARANCE ~
Q201=-15 ;DEPTH ~
Q206=+150 ;FEED RATE FOR PLNGNG ~
Q202=+5 ;PLUNGING DEPTH ~
Q210=+0 ;DWELL TIME AT TOP ~
Q203=+0 ;SURFACE COORDINATE ~
Q204=+50 ;2ND SET-UP CLEARANCE ~
Q211=+0 ;DWELL TIME AT DEPTH ~
Q395=+0 ;DEPTH REFERENCE
29 CYCL DEF 220 POLAR PATTERN ~
Q216=+50 ;CENTER IN 1ST AXIS ~
Q217=+40 ;CENTER IN 2ND AXIS ~
Q244=+60 ;PITCH CIRCLE DIAMETR ~
Q245=+0 ;STARTING ANGLE ~
Q246=+360 ;STOPPING ANGLE ~
Q247=+0 ;STEPPING ANGLE ~
Q241=+6 ;NR OF REPETITIONS ~
Q200=+2 ;SET-UP CLEARANCE ~
Q203=+0 ;SURFACE COORDINATE ~
Q204=+50 ;2ND SET-UP CLEARANCE ~
Q301=+1 ;MOVE TO CLEARANCE ~
Q365=+0 ;TYPE OF TRAVERSE
30 L Z+250 R0 FMAX M30
31 END PGM UKAZKA MM`;

/* ================= stav ================= */
let st={progs:{},tools:SAMPLE_TOOLS.map(t=>({...t})),cur:null,toolsUpd:0,pnts:{},pntsUpd:0};
let undoS=[],redoS=[];let sel=0;let sim=null;let mode='blk';let tab='ed';
const uid=()=>'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function loadLocal(){try{const j=JSON.parse(localStorage.getItem(LS)||'null');if(j&&j.progs){st=Object.assign(st,j);return true}}catch(e){}return false}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}}
function newProg(name,unit,blocks,extra){const id=uid();const p=Object.assign({id,name,unit,blocks,updated:Date.now()},extra||{});st.progs[id]=p;return p}
if(!loadLocal()||!Object.keys(st.progs).length){const p=newProg('UKAZKA','MM',importText(SAMPLE),{sample:true});st.cur=p.id}
if(!st.progs[st.cur])st.cur=Object.keys(st.progs)[0];
// jednorazové doplnenie nástrojov SEED_TOOLS (len chýbajúce čísla, existujúce sa neprepisujú)
if((st.toolsSeed||0)<2){for(const t of SEED_TOOLS){const z=st.tools.find(q=>String(q.t)===t.t);if(z&&t.a&&z.a===undefined&&/CSINK|NAVRT/i.test(z.name||'')){z.a=t.a;st.toolsUpd=Date.now()}}let n=0;for(const t of SEED_TOOLS)if(!st.tools.some(z=>String(z.t)===t.t)){st.tools.push({...t});n++}st.tools.sort((a,b)=>(+a.t||0)-(+b.t||0));st.toolsSeed=2;if(n)st.toolsUpd=Date.now();saveLocal()}

const cur=()=>st.progs[st.cur];

/* ================= ukladanie (db) ================= */
let db=null,col=null,dbReady=false,dbFail=false;const wq={};
function status(){const p=cur();let s;
  if(p&&p.sample&&!p.dirty)s='ukážka – neuložená';
  else if(Object.values(wq).some(w=>w.t||w.busy))s='ukladám…';
  else if(dbReady)s='uložené v účte';
  else if(dbFail)s='uložené v tomto prehliadači';
  else s='uložené lokálne';
  $('saveSt').textContent=s}
function touch(p){p.updated=Date.now();p.dirty=true;saveLocal();queue(p.id);status()}
function queue(id){if(!db)return;const w=wq[id]||(wq[id]={});clearTimeout(w.t);w.t=setTimeout(()=>{w.t=null;flush(id)},900)}
async function flush(id){
  const w=wq[id];if(w.busy){w.again=true;return}
  w.busy=true;status();
  try{
    if(id==='tooltable'){await col.doc('tooltable').set({kind:'tools',tools:st.tools,updated:st.toolsUpd||Date.now()})}
    else if(id==='pointtables'){await col.doc('pointtables').set({kind:'pnts',pnts:st.pnts||{},updated:st.pntsUpd||Date.now()})}
    else{const p=st.progs[id];
      if(!p||p.deleted){await col.doc(id).delete();if(p)delete st.progs[id]}
      else{const body={kind:'pgm',name:p.name,unit:p.unit,blocks:p.blocks,updated:p.updated};
        if(JSON.stringify(body).length>250000){toast('Program je príliš veľký na uloženie v účte (limit ~250 kB). Uložený len lokálne.');}
        else{await col.doc(id).set(body);p.synced=true}}}
    saveLocal()
  }catch(e){if(e&&e.code==='quota_exceeded')toast('Úložisko je plné – zmažte staré programy');else if(e&&e.code==='unavailable'){setTimeout(()=>queue(id),2000)}else{dbFail=true;console.warn(e)}}
  w.busy=false;if(w.again){w.again=false;flush(id)}status()
}
(async()=>{
  try{
    const C=window.claude;if(!C||!C.use){dbFail=true;status();return}
    const [d,u]=await Promise.all([C.use('db'),C.use('user')]);
    const id=u&&await u.id();
    if(!d||!id){dbFail=true;status();return}
    db=d;col=db.collection('data/users/'+id);
    const tmo=setTimeout(()=>{if(!dbReady){dbFail=true;status()}},10000);
    col.onSnapshot(snap=>{
      if(snap.metadata.fromCache)return;
      clearTimeout(tmo);const first=!dbReady;dbReady=true;dbFail=false;
      const seen=new Set();let changed=false;
      for(const ds of snap.docs){const r=ds.data();if(!r)continue;
        if(ds.id==='tooltable'){if((r.updated||0)>(st.toolsUpd||0)&&!(wq.tooltable&&(wq.tooltable.t||wq.tooltable.busy))){st.tools=(r.tools||[]).map(t=>({...t}));st.toolsUpd=r.updated;changed=true}continue}
        if(ds.id==='pointtables'){if((r.updated||0)>(st.pntsUpd||0)&&!(wq.pointtables&&(wq.pointtables.t||wq.pointtables.busy))){st.pnts=JSON.parse(JSON.stringify(r.pnts||{}));st.pntsUpd=r.updated;changed=true}continue}
        if(r.kind!=='pgm')continue;seen.add(ds.id);
        const loc=st.progs[ds.id];const busy=wq[ds.id]&&(wq[ds.id].t||wq[ds.id].busy);
        if(!busy&&(!loc||(r.updated||0)>(loc.updated||0))){st.progs[ds.id]={id:ds.id,name:r.name,unit:r.unit,blocks:(r.blocks||[]).slice(),updated:r.updated,synced:true};changed=true;if(ds.id===st.cur){undoS=[];redoS=[]}}
        else if(loc)loc.synced=true}
      for(const p of Object.values(st.progs)){
        if(seen.has(p.id))continue;
        if(p.synced&&!(wq[p.id]&&(wq[p.id].t||wq[p.id].busy))){delete st.progs[p.id];changed=true;continue}
        if(p.dirty&&!p.synced)queue(p.id)}
      if(first&&snap.docs.every(x=>x.id!=='tooltable')&&st.toolsUpd)queue('tooltable');
      if(first&&snap.docs.every(x=>x.id!=='pointtables')&&st.pntsUpd)queue('pointtables');
      // ukážku zahodiť, ak má používateľ vlastné programy v účte
      if(first){for(const p of Object.values(st.progs))if(p.sample&&!p.dirty&&seen.size){delete st.progs[p.id];changed=true}}
      if(!st.progs[st.cur]){const k=Object.values(st.progs).sort((a,b)=>b.updated-a.updated)[0];if(k)st.cur=k.id;else{const p=newProg('UKAZKA','MM',importText(SAMPLE),{sample:true});st.cur=p.id}changed=true}
      saveLocal();status();if(changed){if(sel>=cur().blocks.length)sel=0;renderAll()}
    },e=>{clearTimeout(tmo);dbFail=true;status()});
  }catch(e){dbFail=true;status()}
})();

/* ================= editácia ================= */
function blocks(){return cur().blocks}
function snapshot(){undoS.push({id:st.cur,b:blocks().slice(),sel});if(undoS.length>150)undoS.shift();redoS=[]}
function commit(nb,ns){snapshot();const p=cur();p.blocks=nb;if(ns!==undefined)sel=ns;syncName(p);touch(p);renderAll()}
function syncName(p){const b=p.blocks;const n0=parse(b[0]||'');if(n0.t==='begin'){p.name=n0.name;p.unit=n0.unit;const l=b.length-1;const nl=parse(b[l]||'');if(nl.t==='end'&&(nl.name!==n0.name||nl.unit!==n0.unit))b[l]='END PGM '+n0.name+' '+n0.unit}}
function undo(){const u=undoS.pop();if(!u)return;if(u.id!==st.cur){undoS=[];return}redoS.push({id:st.cur,b:blocks().slice(),sel});const p=cur();p.blocks=u.b;sel=u.sel;syncName(p);touch(p);renderAll()}
function redo(){const u=redoS.pop();if(!u)return;undoS.push({id:st.cur,b:blocks().slice(),sel});const p=cur();p.blocks=u.b;sel=u.sel;syncName(p);touch(p);renderAll()}
function insertAt(arr){ // vloží za vybraný blok
  const b=blocks().slice();let at=Math.min(sel+1,b.length);const last=parse(b[b.length-1]||'');if(last.t==='end'&&at>b.length-1)at=b.length-1;if(at<1&&parse(b[0]||'').t==='begin')at=1;
  b.splice(at,0,...arr);commit(b,at+arr.length-1)}
function replaceRange(a,n,arr){const b=blocks().slice();b.splice(a,n,...arr);commit(b,a+arr.length-1)}

/* ================= zvýraznenie ================= */
function hlLine(line){
  if(/^\s*;/.test(line))return '<span class="k-cm">'+esc(line)+'</span>';
  if(/^\s*\*/.test(line))return '<span class="k-h">'+esc(line)+'</span>';
  const i=line.indexOf(';');let code=i<0?line:line.slice(0,i);const cm=i<0?'':line.slice(i);
  const m=/^(BLK FORM 0\.[12]|BLK FORM CYLINDER|TOOL CALL|TOOL DEF|CYCL DEF \d+(?:\.\d+)?|TCH PROBE \d+|PATTERN DEF|SEL PATTERN|CYCL CALL(?: POS| PAT)?|BEGIN PGM|END PGM|CALL LBL|CALL PGM|(?:APPR|DEP) P?L?[TNC]T?|TRANS DATUM \w+|PLANE \w+|FN \d+:|LBL|LP|L|CC|CR|CT|CP|C|RND|CHF|STOP)(?=\s|$)/.exec(code);
  let head='';if(m){head='<span class="k-kw">'+esc(m[0])+'</span>';code=code.slice(m[0].length)}
  const out=code.split(/(\s+)/).map(t=>{if(/^\s*$/.test(t))return t;let c='';
    if(/^I?[XYZABCUVW][+-]/.test(t)||/^I?P[RA][+-]/.test(t))c='k-c';
    else if(/^R[LR0]$/.test(t))c='k-rc';
    else if(/^F(MAX|AUTO|[+-]?[\d.Q])/.test(t))c='k-f';
    else if(/^M\d+$/.test(t))c='k-m';
    else if(/^Q[LRS]?\d+/.test(t))c='k-q';
    else if(/^(REP\d*|GOTO|IF|EQU|NE|GT|LT|DR[+-])$/.test(t))c='k-kw';
    return c?'<span class="'+c+'">'+esc(t)+'</span>':esc(t)});
  return head+out.join('')+(cm?'<span class="k-cm">'+esc(cm)+'</span>':'')
}

/* ================= vykreslenie zoznamu ================= */
let msgBy={};
function renderList(){
  const b=blocks();const L=$('list');
  L.innerHTML=b.map((blk,i)=>{
    const ls=blk.split('\n');const ms=msgBy[i]||[];const lv=ms.some(m=>m.l==='e')?' e':ms.length?' w':'';
    let body=hlLine(ls[0]);
    if(ls.length>1){
      if(i===sel)body+=ls.slice(1).map(l=>'<span class="qs">  '+hlLine(l)+'</span>').join('');
      else body+='<span class="qs">  … '+(ls.length-1)+' parametrov</span>'}
    const mh=ms.slice(0,3).map(m=>'<div class="msg '+m.l+'">'+(m.l==='e'?'✕ ':'! ')+esc(m.m)+'</div>').join('');
    return '<div class="row'+(i===sel?' sel':'')+lv+'" data-i="'+i+'"><span class="nr">'+i+'</span><code>'+body+'</code>'+mh+'</div>'}).join('');
  $('edInfo').textContent=b.length+' blokov';
  updBlkAct()}
function scrollSel(){const r=$('list').querySelector('.row.sel');if(r)r.scrollIntoView({block:'nearest'})}
function updBlkAct(){const b=blocks();const n=parse(b[sel]||'');const fixed=n.t==='begin'||n.t==='end';
  $('bDel').disabled=fixed;$('bDup').disabled=fixed;$('bUp').disabled=fixed||sel<=1;$('bDn').disabled=fixed||sel>=b.length-2;
  $('undo').disabled=!undoS.length;$('redo').disabled=!redoS.length}
function renderAll(){
  const p=cur();$('pgmName').textContent=p.name+(p.unit==='INCH'?' (inch)':'');
  runSim();renderList();renderChk();status();
  if(mode==='txt')$('txt').value=exportText(blocks());
  draw();
}
function runSim(){
  try{sim=simulate(blocks(),st.tools,{pnt:st.pnts||{}})}catch(e){sim={nodes:[],moves:[],msgs:[{i:0,l:'e',m:'Vnútorná chyba simulácie: '+e.message}],stock:null,tools:[],stats:{lf:0,lr:0,time:0,zmin:0}}}
  msgBy={};for(const m of sim.msgs)(msgBy[m.i]=msgBy[m.i]||[]).push(m);
  // dĺžky pre prehrávanie
  let acc=0;for(const mv of sim.moves){mv.a=acc;acc+=mv.len||0;let l=0;for(let k=1;k<mv.pts.length;k++){const a=mv.pts[k-1],b=mv.pts[k];l+=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])}mv.plen=l}sim.total=acc;
}
function fmtT(min){if(!isFinite(min))return '–';const s=Math.round(min*60);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function renderChk(){
  const ne=sim.msgs.filter(m=>m.l==='e').length,nw=sim.msgs.length-ne;
  $('stats').innerHTML=`<div class="e"><b>${ne}</b><span>chyby</span></div><div class="w"><b>${nw}</b><span>upozornenia</span></div><div><b>${fmtT(sim.stats.time)}</b><span>odhad času (min:s)</span></div><div><b>${Math.round(sim.stats.lf)}</b><span>dráha posuvu [mm]</span></div>`;
  $('msgs').innerHTML=sim.msgs.length?sim.msgs.map(m=>`<li class="${m.l}"><button data-i="${m.i}"><span class="n">N${m.i}</span><span class="ic">${m.l==='e'?'✕':'!'}</span><span>${esc(m.m)}</span></button></li>`).join(''):'<li class="ok">Bez chýb a upozornení. Program je syntakticky v poriadku.</li>';
  $('tl').innerHTML=sim.tools.length?sim.tools.map(t=>`<span>N${t.i} T${esc(t.id)}${t.name?' '+esc(t.name):''} R${fnum(t.R)}${t.S?' S'+esc(t.S):''}</span>`).join(''):'<span>žiadny TOOL CALL</span>';
  const c=$('tabCnt');c.textContent=ne||nw||'';c.className='cnt'+(ne?'':' w');
}

/* ================= softklávesy ================= */
const CC_=['CYCL CALL','volanie cyklu','ccall'];
const GROUPS=[
 {n:'Dráhy',k:[['L','priamka','L'],['CC','stred kruhu','CC'],['C','kruh okolo CC','C'],['CR','kruh s R','CR'],['CT','tangenc. kruh','CT'],['RND','zaoblenie','RND'],['CHF','skosenie','CHF'],['APPR','nábeh','APPR'],['DEP','odjazd','DEP'],['LP','polárna priamka','LP'],['CP','polárny kruh','CP']]},
 {n:'Nástroj',k:[['TOOL CALL','vyvolanie','tcall'],['TOOL DEF','definícia','tdef'],['BLK FORM','polotovar','blk'],['STOP','zastavenie','stop'],['M30','koniec + odjazd','gEnd'],['Nástroje','tabuľka','tools']]},
 {n:'Vŕtanie',k:[[200,'vŕtanie'],[201,'vystružovanie'],[202,'vyvrtávanie'],[203,'univerz. vŕtanie'],[204,'zahlbovanie zospodu'],[205,'hlboké vŕtanie'],[208,'vyvŕtavanie frézou'],[240,'centrovanie'],[241,'delový vrták'],CC_,['CALL POS','volanie na pozícii','ccallpos']]},
 {n:'Závity',k:[[206,'závit s hlavou'],[207,'závit GS'],[209,'závit s lámaním'],[262,'frézovanie závitu'],[263,'závit + zahĺbenie'],[264,'vŕtanie + závit'],[265,'helix. vŕtanie + závit'],[267,'vonkajší závit'],CC_]},
 {n:'Kapsy a čapy',k:[[251,'pravouhlá kapsa'],[252,'kruhová kapsa'],[253,'drážka'],[254,'kruhová drážka'],[256,'pravouhlý čap'],[257,'kruhový čap'],[258,'mnohouholník'],CC_]},
 {n:'Plochy',k:[[233,'frézovanie čela'],[232,'frézovanie čela (starší)'],[230,'riadkovanie'],CC_]},
 {n:'SL kontúry',k:[[14,'kontúra (LBL)'],[20,'údaje kontúry'],[21,'predvŕtanie'],[22,'hrubovanie'],[23,'dokončenie dna'],[24,'dokončenie steny'],[25,'kontúrový ťah'],[276,'3D kontúrový ťah'],[270,'údaje ťahu'],[275,'trochoidálna drážka'],CC_]},
 {n:'Vzory',k:[['PATTERN DEF','vzor bodov','patdef'],['SEL PATTERN','tabuľka bodov','selpat'],['CALL PAT','volanie na vzore','ccallpat'],['Tabuľky','.PNT','pnts'],[220,'vzor na kružnici'],[221,'vzor v riadkoch'],[224,'kód DataMatrix']]},
 {n:'Transformácie',k:[[7,'nulový bod'],[8,'zrkadlenie'],[10,'rotácia'],[11,'mierka'],[26,'mierka osí'],['TRANS','TRANS DATUM','trans'],[247,'vzťažný bod'],[19,'rovina (starší)'],['PLANE','naklopenie','plane']]},
 {n:'Špeciálne',k:[[9,'čas zotrvania'],[12,'PGM CALL'],[13,'orientácia vretena'],[32,'tolerancia'],[225,'gravírovanie']]},
 {n:'Snímanie',k:[[400,'základné natočenie'],[410,'stred obdĺžnika vnútri'],[411,'stred obdĺžnika vonku'],[412,'stred diery'],[413,'stred čapu'],[417,'vzťažný bod v Z'],[1400,'snímanie polohy'],[1401,'snímanie kruhu'],[1402,'snímanie gule'],[1404,'drážka / výstupok'],[1410,'snímanie hrany'],[1411,'dva kruhy'],[1412,'šikmá hrana'],[1416,'priesečník hrán'],[1420,'snímanie roviny']]},
 {n:'Program',k:[['LBL','návestie','lbl'],['CALL LBL','podprogram / opak.','call'],['Q =','Q-parameter','qset'],['FN 9–12','podmienený skok','fnj'],[';','komentár','cmt'],['*','nadpis sekcie','head'],['…','ľubovoľný blok','raw']]},
 {n:'Šablóny',k:[['Štart','nástroj + M3','gStart'],['Obdĺžnik','kontúra','gRect'],['Kruh','kontúra','gCirc'],['Koniec','odjazd + M30','gEnd']]}
];
let grp=0;
function renderKeys(){
  $('grp').innerHTML=GROUPS.map((g,i)=>`<button role="tab" data-g="${i}" aria-selected="${i===grp}">${g.n}</button>`).join('');
  $('kgrid').innerHTML=GROUPS[grp].k.map(k=>{const isC=typeof k[0]==='number';const key=isC?'cyc'+k[0]:k[2];
    const lab=isC?(CY[k[0]]&&CY[k[0]].g==='probe'?'TCH '+k[0]:'CYCL '+k[0]):k[0];
    return `<button data-k="${key}"><b>${esc(lab)}</b><span>${esc(k[1])}</span></button>`}).join('')}

/* ================= formuláre ================= */
const Cf=(k,lab,o)=>Object.assign({k,t:'coord',lab:lab||k},o||{});
const N=(k,lab,o)=>Object.assign({k,t:'num',lab},o||{});
const T=(k,lab,o)=>Object.assign({k,t:'text',lab},o||{});
const SEG=(k,lab,opts,o)=>Object.assign({k,t:'seg',lab,opts},o||{});
const RC=SEG('R','Korekcia',[['','—'],['R0','R0'],['RL','RL'],['RR','RR']],{h:'RL = nástroj vľavo od kontúry, RR = vpravo, R0 = bez korekcie'});
const RC0=SEG('R','Korekcia',[['','—'],['R0','R0']]);
const FD={k:'F',t:'feed',lab:'Posuv F',h:'mm/min; FMAX = rýchloposuv (len v tomto bloku)'};
const MM=T('M','M funkcia',{h:'napr. 3 (vreteno CW), 8 (chladenie), 99 (volanie cyklu), 30 (koniec). Viac: „3 8“'});
const DRs=SEG('DR','Smer',[['+','DR+ proti hod.'],['-','DR− v smere hod.']]);
const RAD=N('RAD','Polomer R',{sign:1});
function tokPathVals(n){const v={};for(const a of['X','Y','Z','PR','PA'])if(n.c&&n.c[a])v[a]={v:n.c[a].v.replace(/^\+/,''),inc:n.c[a].inc};
  if(n.rc)v.R=n.rc;if(n.rad)v.RAD=n.rad.replace(/^\+/,'');if(n.dr)v.DR=n.dr;if(n.f)v.F=n.f;if(n.m&&n.m.length)v.M=n.m.join(' ');if(n.len)v.LEN=n.len.replace(/^\+/,'');if(n.cca)v.CCA=n.cca.replace(/^\+/,'');return v}
function coordTok(a,c){if(!c||c.v===undefined||String(c.v).trim()==='')return null;const s=sv(c.v);return (c.inc?'I':'')+a+s}
function pathStr(kw,v,order){
  const t=[kw];
  for(const k of order){
    if(['X','Y','Z','PR','PA'].includes(k)){const s=coordTok(k,v[k]);if(s)t.push(s)}
    else if(k==='LEN'&&v.LEN)t.push('LEN'+String(v.LEN).replace(/^\+/,''));
    else if(k==='CCA'&&v.CCA)t.push('CCA'+String(v.CCA).replace(/^\+/,''));
    else if(k==='RAD'&&v.RAD)t.push(kw==='RND'?'R'+String(v.RAD).replace(/^\+/,''):'R'+sv(v.RAD));
    else if(k==='DR'&&v.DR)t.push('DR'+v.DR);
    else if(k==='R'&&v.R)t.push(v.R);
    else if(k==='F'&&v.F)t.push('F'+v.F);
    else if(k==='M'&&v.M)for(const m of String(v.M).split(/[\s,]+/).filter(Boolean))t.push('M'+m.replace(/^M/i,''))}
  return t.join(' ')}
const PATHF={
 L:{t:'L – priamka',f:[Cf('X'),Cf('Y'),Cf('Z'),RC,FD,MM],o:['X','Y','Z','R','F','M'],d:{R:'R0'},help:'Priamkový pohyb. Zadajte len osi, ktoré sa menia. „I“ = prírastkovo.'},
 CC:{t:'CC – stred kruhu (pól)',f:[Cf('X'),Cf('Y')],o:['X','Y'],help:'Stred kruhu pre C a pól pre polárne súradnice LP/CP. Bez súradníc = posledná poloha.'},
 C:{t:'C – kruh okolo CC',f:[Cf('X'),Cf('Y'),Cf('Z'),DRs,RC,FD,MM],o:['X','Y','Z','DR','R','F','M'],d:{DR:'+'},help:'Kruhový oblúk okolo stredu CC do koncového bodu. Koncový bod = štart → celý kruh.'},
 CR:{t:'CR – kruh s polomerom',f:[Cf('X'),Cf('Y'),RAD,DRs,RC,FD,MM],o:['X','Y','RAD','DR','R','F','M'],d:{DR:'+'},help:'R+ = oblúk menší ako 180°, R− = väčší ako 180°.'},
 CT:{t:'CT – tangenciálny kruh',f:[Cf('X'),Cf('Y'),Cf('Z'),RC,FD,MM],o:['X','Y','Z','R','F','M'],help:'Oblúk plynulo nadväzuje na predchádzajúci prvok kontúry.'},
 RND:{t:'RND – zaoblenie rohu',f:[N('RAD','Polomer R'),FD],o:['RAD','F'],help:'Zaoblí roh medzi predchádzajúcim a nasledujúcim prvkom.'},
 CHF:{t:'CHF – skosenie',f:[N('LEN','Dĺžka')],o:[],help:'Skosenie rohu – dĺžka na každej strane.'},
 LP:{t:'LP – polárna priamka',f:[Cf('PR','PR polomer'),Cf('PA','PA uhol'),Cf('Z'),RC,FD,MM],o:['PR','PA','Z','R','F','M'],help:'Priamka v polárnych súradniciach okolo pólu CC.'},
 CP:{t:'CP – polárny kruh / skrutkovica',f:[Cf('PA','PA uhol'),Cf('Z'),DRs,RC,FD,MM],o:['PA','Z','DR','R','F','M'],d:{DR:'+',PA:{v:'360',inc:true}},help:'Kruh okolo pólu CC; s IZ vznikne skrutkovica (helix).'}
};
const AMODES={APPR:{LT:['X','Y','Z','LEN','R','F'],LN:['X','Y','Z','LEN','R','F'],CT:['X','Y','Z','CCA','RAD','R','F'],LCT:['X','Y','Z','RAD','R','F']},DEP:{LT:['LEN','F'],LN:['LEN','F'],CT:['CCA','RAD','F'],LCT:['X','Y','Z','RAD','F']}};
const AHELP={LT:'priamka tangenciálne k prvému prvku, dĺžka LEN',LN:'priamka kolmo na prvý prvok, dĺžka LEN',CT:'kruhový oblúk o uhle CCA a polomere R',LCT:'priamka + tangenciálny oblúk s polomerom R'};
const AF={X:Cf('X'),Y:Cf('Y'),Z:Cf('Z'),LEN:N('LEN','Dĺžka LEN'),CCA:N('CCA','Uhol CCA'),RAD:N('RAD','Polomer R'),R:SEG('R','Korekcia',[['RL','RL'],['RR','RR']]),F:FD};

let F=null; // aktuálny formulár {spec,vals,edit:{a,n}}
function openForm(spec,vals,edit){sheetCb=null;F={spec,vals:vals||{},edit};drawForm()}
function fieldHTML(f,v){
  const id='f_'+f.k;const val=v[f.k];const h=f.h?`<div class="h">${esc(f.h)}</div>`:'';
  const lab=`<label for="${id}">${esc(f.lab)}</label>`;
  if(f.t==='coord'){const vv=val||{};return `<div class="f">${lab}<div class="iw"><button type="button" data-inc="${f.k}" aria-pressed="${!!vv.inc}" title="Prírastkovo">I</button><input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(vv.v||'')}"><button type="button" data-pm="${id}" aria-label="Zmeniť znamienko">±</button><button type="button" data-qb="${id}" title="Q-parameter">Q</button></div>${h}</div>`}
  if(f.t==='num'){return `<div class="f${f.q?' q':''}">${lab}<div class="iw"><input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(val==null?'':val)}"><button type="button" data-pm="${id}" aria-label="Zmeniť znamienko">±</button>${f.q?'':`<button type="button" data-qb="${id}" title="Q-parameter">Q</button>`}</div>${h}</div>`}
  if(f.t==='text'){return `<div class="f">${lab}<div class="iw"><input id="${id}" autocomplete="off" ${f.up!==false?'autocapitalize="characters"':''} value="${esc(val==null?'':val)}"></div>${h}</div>`}
  if(f.t==='area'){return `<div class="f" style="grid-template-columns:1fr">${lab}<textarea class="ta mono" id="${id}" spellcheck="false" autocapitalize="characters">${esc(val==null?'':val)}</textarea>${h}</div>`}
  if(f.t==='seg'){return `<div class="f"><label>${esc(f.lab)}</label><div class="chips" role="group">${f.opts.map(o=>`<button type="button" data-seg="${f.k}" data-v="${esc(o[0])}" aria-pressed="${(val||'')===o[0]}">${esc(o[1])}</button>`).join('')}</div>${h}</div>`}
  if(f.t==='chk'){const set=new Set(val||[]);return `<div class="f"><label>${esc(f.lab)}</label><div class="chips">${f.opts.map(o=>`<button type="button" data-chk="${f.k}" data-v="${o}" aria-pressed="${set.has(o)}">${o}</button>`).join('')}</div>${h}</div>`}
  if(f.t==='feed'){const m=val==='MAX'||val==='AUTO'?val:'';return `<div class="f">${lab}<div class="iw"><input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(m?'':(val||''))}" placeholder="${m?'F'+m:''}"><button type="button" data-fm="MAX" aria-pressed="${m==='MAX'}">FMAX</button></div>${h}</div>`}
  if(f.t==='tools'){return `<div class="f" style="grid-template-columns:1fr"><label>Z tabuľky nástrojov</label><div class="chips">${st.tools.map(t=>`<button type="button" data-tool="${esc(t.t)}">T${esc(t.t)} ${esc(t.name||'')} <span style="opacity:.7">R${esc(t.r)}</span></button>`).join('')||'<span class="note">Tabuľka je prázdna</span>'}</div></div>`}
  if(f.t==='pnlist'){const ns=Object.keys(st.pnts||{}).sort();return `<div class="f" style="grid-template-columns:1fr"><label>Tabuľky v aplikácii</label><div class="chips">${ns.map(n=>`<button type="button" data-pnt="${esc(n)}">${esc(n)}.PNT <span style="opacity:.7">${st.pnts[n].rows.length} b.</span></button>`).join('')||'<span class="note">Žiadna – vytvorte ju v menu → Tabuľky bodov</span>'}</div></div>`}
  if(f.t==='sec')return `<div class="sec">${esc(f.lab)}</div>`;
  if(f.t==='note')return `<p class="note">${esc(f.lab)}</p>`;
  return ''}
function fields(){return typeof F.spec.f==='function'?F.spec.f(F.vals):F.spec.f}
function readForm(){const v=F.vals;for(const f of fields()){const el=$('f_'+f.k);
  if(f.t==='coord'){v[f.k]=Object.assign({},v[f.k]||{},{v:el.value.trim()})}
  else if(f.t==='num'||f.t==='text'||f.t==='area')v[f.k]=el.value;
  else if(f.t==='feed'){if(el.value.trim()!=='')v.F=el.value.trim().replace(',','.');else if(v.F!=='MAX'&&v.F!=='AUTO')v.F=''}}
  return v}
function drawForm(){
  const s=F.spec;$('shT').textContent=s.t;
  $('shB').innerHTML=(s.help?`<p class="note">${esc(s.help)}</p>`:'')+'<div class="fl">'+fields().map(f=>fieldHTML(f,F.vals)).join('')+'</div>';
  $('shF').innerHTML=`<div class="prev" id="prev"></div><div class="btns">${F.edit&&!s.noDel?'<button class="btn dng" id="fDel">Zmazať</button>':''}<button class="btn" id="fCan">Zrušiť</button><button class="btn pri" id="fOk">${F.edit?'Uložiť':'Vložiť'}</button></div>`;
  showSheet();updPrev();
  const first=$('shB').querySelector('input,textarea');if(first&&window.matchMedia('(min-width:900px)').matches)first.focus()}
function build(){try{return F.spec.b(readForm())}catch(e){return null}}
function updPrev(){const r=build();const p=$('prev');if(!p)return;
  if(!r||!r.length){p.textContent='—';return}
  const errs=[];r.forEach(x=>{const n=parse(x);if(n.t==='unk'||(n.extra&&n.extra.length))errs.push(x.split('\n')[0])});
  p.innerHTML=r.map(x=>x.split('\n').map(hlLine).join('\n')).join('\n')+(errs.length?'\n<span style="color:var(--err)">✕ blok obsahuje neplatnú syntax</span>':'')}
function okForm(){const r=build();if(!r||!r.length){toast('Vyplňte formulár');return}
  if(F.spec.check){const m=F.spec.check(F.vals);if(m){toast(m);return}}
  const ed=F.edit;hideSheet();if(ed)replaceRange(ed.a,ed.n,r);else insertAt(r);scrollSel()}

/* -- konkrétne formuláre -- */
function pathSpec(kw){const P=PATHF[kw];return{t:P.t,help:P.help,f:P.f,b:v=>{if(kw==='CHF'){const l=String(v.LEN||'').trim();return l?['CHF '+l.replace(/^\+/,'')]:null}return[pathStr(kw,v,P.o)]}}}
function apprSpec(kw){return{t:kw==='APPR'?'APPR – nábeh na kontúru':'DEP – odjazd z kontúry',
  help:kw==='APPR'?'Nábeh na prvý bod kontúry s korekciou RL/RR. Nasledujúci blok má byť prvý prvok kontúry.':'Odjazd z posledného bodu kontúry. Korekcia sa zruší (R0).',
  f:v=>[SEG('mode','Spôsob',Object.keys(AMODES[kw]).map(k=>[k,k]),{h:AHELP[v.mode]||''}),...AMODES[kw][v.mode].map(k=>AF[k])],
  b:v=>[pathStr(kw+' '+v.mode,v,AMODES[kw][v.mode])]}}
function toolSpec(){return{t:'TOOL CALL – vyvolanie nástroja',help:'Číslo alebo názov nástroja z tabuľky, os nástroja, otáčky S a posuv F.',
  f:[{k:'tools',t:'tools'},T('T','Nástroj',{h:'číslo (5) alebo názov v úvodzovkách ("FREZA_D10")',up:false}),SEG('ax','Os',[['Z','Z'],['X','X'],['Y','Y']]),N('S','Otáčky S'),N('F','Posuv F'),N('DL','DL'),N('DR','DR',{h:'Delta hodnoty dĺžky a polomeru (prídavok)'})],
  b:v=>{const t=String(v.T||'').trim();if(!t)return null;const tt=/^\d+$/.test(t)||/^QS?\d+$/i.test(t)||/^".*"$/.test(t)?t:'"'+t+'"';
    const r=['TOOL CALL',tt,v.ax||'Z'];if(v.S)r.push('S'+String(v.S).replace(/^\+/,''));if(v.F)r.push('F'+String(v.F).replace(/^\+/,''));if(v.DL&&+v.DL!==0)r.push('DL'+sv(v.DL));if(v.DR&&+v.DR!==0)r.push('DR'+sv(v.DR));return[r.join(' ')]}}}
function tcallVals(n){return{T:n.tool,ax:n.ax||'Z',S:n.S,F:n.F,DL:n.DL?n.DL.replace(/^\+/,''):'',DR:n.DR?n.DR.replace(/^\+/,''):''}}
const tdefSpec={t:'TOOL DEF – definícia nástroja',help:'Predvoľba nástroja (výmena nástroja vopred). Dĺžka L, polomer R a rádius rohu R2 sú voliteľné.',f:[T('T','Nástroj'),N('L','Dĺžka L'),N('R','Polomer R'),N('R2','Rádius rohu R2',{h:'0 = valcová, R2 = R guľová fréza'})],
  b:v=>{const t=String(v.T||'').trim();if(!t)return null;const r=['TOOL DEF',t];if(v.L)r.push('L'+sv(v.L));if(v.R)r.push('R'+sv(v.R));if(v.R2&&+v.R2!==0)r.push('R2'+sv(v.R2));return[r.join(' ')]}};
const blkSpec={t:'BLK FORM – polotovar',help:'Kváder polotovaru pre grafiku: MIN bod (0.1) a MAX bod (0.2). „I“ pri MAX = rozmer prírastkovo.',
  f:[SEG('ax','Os nástroja',[['Z','Z'],['Y','Y'],['X','X']]),{t:'sec',k:'s1',lab:'MIN bod'},Cf('X1','X',{inc:false}),Cf('Y1','Y'),Cf('Z1','Z'),{t:'sec',k:'s2',lab:'MAX bod'},Cf('X2','X'),Cf('Y2','Y'),Cf('Z2','Z')],
  b:v=>{const c=(a,k)=>coordTok(a,v[k])||a+'+0';return['BLK FORM 0.1 '+(v.ax||'Z')+' '+['X','Y','Z'].map(a=>c(a,a+'1').replace(/^I/,'')).join(' '),'BLK FORM 0.2 '+['X','Y','Z'].map(a=>c(a,a+'2')).join(' ')]}};
function blkVals(n1,n2){const v={ax:n1.ax};for(const a of['X','Y','Z']){if(n1.c[a])v[a+'1']={v:n1.c[a].v.replace(/^\+/,'')};if(n2&&n2.c[a])v[a+'2']={v:n2.c[a].v.replace(/^\+/,''),inc:n2.c[a].inc}}return v}
const cHead=nr=>(CY[nr].g==='probe'?'TCH PROBE ':'CYCL DEF ')+nr+' '+CY[nr].n;
function cycSpec(nr){const c=CY[nr];return{t:cHead(nr),help:CHELP[nr]||'',
  f:[...c.q.map(q=>typeof q==='string'?T('Q'+q,'Q'+q,{q:1,h:QD[q][1],up:false}):N('Q'+q,'Q'+q,{q:1,h:(QD[q]?QD[q][1]:'')}))],
  b:v=>{const ls=[cHead(nr)];for(const q of c.q){let x=String(v['Q'+q]==null?'':v['Q'+q]).trim();
      if(typeof q==='string'){x=x.replace(/"/g,'');ls.push('Q'+q+'="'+x+'" ;'+qCmt(nr,q));continue}
      x=x.replace(',','.');if(x==='')x=String(qDef(nr,q));ls.push('Q'+q+'='+sv(x)+' ;'+qCmt(nr,q))}return[ls.join('\n')]},
  check:v=>{for(const q of c.q){if(typeof q==='string')continue;const x=String(v['Q'+q]||'').trim();if(x&&isNaN(val(sv(x.replace(',','.')),{})))return 'Q'+q+': neplatná hodnota'}return null}}}
const CHELP={224:'Prevedie text QS501 na kód DataMatrix a na každej tmavej bunke vykoná naposledy definovaný obrábací cyklus (napr. 200 s malou hĺbkou). Cyklus je aktívny hneď po definícii – netreba CYCL CALL. Q225/Q226 = ľavý dolný roh, začína sa ľavým horným riadkom.',
 276:'Ako cyklus 25, ale berie aj súradnice Z z podprogramu kontúry (3D kontúra). Pred ním CYCL DEF 14 a odporúčaný 270. Q1=0: jeden prechod po 3D kontúre.',
 1400:'Snímanie polohy jedného bodu v smere Q372 (±1 X, ±2 Y, ±3 Z). Snímacie cykly sa nesimulujú – kontroluje sa syntax a korekcia R0.',1401:'Snímanie stredu a priemeru diery alebo čapu (Q1115: 0 diera, 1 čap).',1402:'Snímanie stredu gule.',
 1404:'Snímanie stredu a šírky drážky alebo výstupku.',1410:'Snímanie dvoch bodov na hrane – natočenie obrobku. Q1121=1 ho uloží ako základné natočenie.',1411:'Snímanie dvoch kruhov (dier/čapov) – natočenie spojnice ich stredov.',
 1412:'Snímanie šikmej hrany pod menovitým uhlom Q1130.',1416:'Priesečník dvoch hrán (roh) – snímanie dvoch priamok.',1420:'Snímanie troch bodov roviny – natočenie roviny (napr. pre PLANE).',200:'Pred volaním: nástroj nad stredom diery (L X Y R0 FMAX), potom CYCL CALL alebo M99.',201:'Vystružovanie – zanorenie posuvom Q206, výjazd posuvom Q208.',202:'Vyvrtávanie s orientovaným zastavením vretena a odsunutím od steny (Q214, Q336). Vyžaduje stroj s orientáciou vretena.',
 203:'Vŕtanie s odoberaním prísuvu, lámaním triesky a časom zotrvania.',204:'Zahlbovanie zospodu vyvrtávacou tyčou: Q250 hrúbka materiálu, Q249 hĺbka zahĺbenia. Vyžaduje orientáciu vretena.',
 205:'Hlboké vŕtanie s predzastavením a lámaním triesky.',206:'Rezanie závitu s vyrovnávacou hlavou. Posuv = otáčky × stúpanie.',207:'Vŕtanie závitu bez vyrovnávacej hlavy (synchrónne). Otáčky v TOOL CALL, stúpanie Q239.',
 208:'Vyvŕtanie diery frézou po skrutkovici.',209:'Synchrónne rezanie závitu s lámaním triesky.',240:'Q343=1: hĺbka sa počíta z priemeru Q344 (uhol hrotu z tabuľky nástrojov).',
 241:'Vŕtanie delovým vrtákom – otáčky a chladenie pri zanáraní a výjazde (Q426–Q430).',
 262:'Frézovanie vnútorného závitu. Volajte v strede diery. Nástroj = závitová fréza z tabuľky.',263:'Frézovanie závitu so zahĺbením.',264:'Vŕtanie a frézovanie závitu jedným nástrojom.',265:'Vŕtanie a frézovanie závitu po skrutkovici (bez predvŕtania).',267:'Frézovanie vonkajšieho závitu. Volajte v strede čapu.',
 251:'Volajte s nástrojom v strede kapsy (Q367=0). Polomer rohu Q220 ≥ polomer nástroja.',252:'Volajte s nástrojom v strede kapsy.',253:'Volajte v strede drážky (Q367=0).',254:'Kruhová drážka: stred roztečnej kružnice Q216/Q217, priemer Q375.',256:'Volajte v strede čapu.',257:'Volajte v strede čapu.',258:'Mnohouholníkový čap – volajte v strede.',
 233:'Volajte v štartovacom (ľavom dolnom) rohu plochy.',232:'Frézovanie čela – štart Q225/Q226, rozmery Q218/Q219.',230:'Riadkové frézovanie plochy (starší cyklus).',
 20:'Údaje kontúry pre SL cykly 21–24. Musí byť pred nimi; je aktívny hneď po definícii.',21:'Predvŕtanie pre SL kontúru.',22:'Hrubovanie SL kontúry (kapsa / ostrovy z CYCL DEF 14). Volanie: CYCL CALL.',23:'Dokončenie dna SL kontúry.',24:'Dokončenie steny SL kontúry.',
 25:'Ťah po otvorenej alebo uzavretej kontúre z CYCL DEF 14 s korekciou podľa RL/RR v kontúre.',270:'Spôsob nábehu a odjazdu pre cyklus 25.',275:'Trochoidálna drážka po kontúre z CYCL DEF 14.',
 220:'Automaticky volá naposledy definovaný obrábací cyklus v každom bode vzoru. Q200/Q203/Q204 vzoru majú prednosť.',221:'Automaticky volá naposledy definovaný obrábací cyklus v každom bode mriežky.',
 225:'Gravírovanie textu QS500. Volanie CYCL CALL v štartovacom bode textu.',247:'Aktivuje vzťažný bod z tabuľky vzťažných bodov.',
 400:'Základné natočenie zo dvoch bodov na priamke.',410:'Vzťažný bod v strede vnútorného obdĺžnika.',411:'Vzťažný bod v strede vonkajšieho obdĺžnika.',412:'Vzťažný bod v strede diery (vnútorný kruh).',413:'Vzťažný bod v strede čapu (vonkajší kruh).',417:'Vzťažný bod v osi snímača (Z na povrchu).'};
function cycVals(n){const v={};for(const q in n.q)v['Q'+q]=String(n.q[q]).replace(/^\+/,'').replace(/^"(.*)"$/,'$1');return v}
function cycDefaults(nr){const v={};for(const q of CY[nr].q)v['Q'+q]=typeof q==='string'?String(QD[q][2]).replace(/"/g,''):String(qDef(nr,q));
  if(CY[nr].g==='probe')return v;const p=lastCycQ();for(const q of[200,203,204])if(p[q]!==undefined&&CY[nr].q.includes(q))v['Q'+q]=p[q];return v}
function lastCycQ(){const b=blocks();for(let i=Math.min(sel,b.length-1);i>=0;i--){const n=parse(b[i]);if(n.t==='cycdef'&&!n.probe){const o={};for(const q in n.q)o[q]=String(n.q[q]).replace(/^\+/,'');return o}}return{}}
const strip=x=>String(x==null?'':x).trim().replace(/^\+/,'');
function oldSpec(nr){
  const head='CYCL DEF '+nr+'.0 '+OLD[nr];const t='CYCL DEF '+nr+' '+OLD[nr];
  if(nr===7)return{t,help:'Posunie nulový bod. Zrušenie: X+0 Y+0 Z+0.',f:[Cf('X'),Cf('Y'),Cf('Z')],b:v=>{const r=[head];let k=1;for(const a of['X','Y','Z']){const x=coordTok(a,v[a]);if(x)r.push('CYCL DEF 7.'+(k++)+' '+x)}return r.length>1?r:null}};
  if(nr===8)return{t,help:'Zrkadlí os(i). Bez osí = zrušenie zrkadlenia.',f:[{k:'ax',t:'chk',lab:'Osi',opts:['X','Y','Z']}],b:v=>[head,'CYCL DEF 8.1 '+(v.ax||[]).join(' ')]};
  if(nr===10)return{t,help:'Natočí súradnicový systém okolo osi nástroja. ROT+0 = zrušenie.',f:[Cf('ROT','Uhol ROT')],b:v=>{const x=coordTok('ROT',v.ROT);return x?[head,'CYCL DEF 10.1 '+x]:null}};
  if(nr===11)return{t,help:'Zmena mierky obrysov. SCL 1 = zrušenie.',f:[N('SCL','Faktor SCL')],b:v=>v.SCL?[head,'CYCL DEF 11.1 SCL '+strip(v.SCL)]:null};
  if(nr===26)return{t,help:'Rôzna mierka pre jednotlivé osi so stredom CCX/CCY. Faktor 1 = bez zmeny.',f:[N('X','Faktor X'),N('Y','Faktor Y'),N('Z','Faktor Z'),N('CCX','Stred CCX'),N('CCY','Stred CCY')],
    b:v=>{const r=[];for(const a of['X','Y','Z'])if(strip(v[a]))r.push(a+strip(v[a]));if(!r.length)return null;r.push('CCX'+sv(v.CCX||'0'),'CCY'+sv(v.CCY||'0'));return[head,'CYCL DEF 26.1 '+r.join(' ')]}};
  if(nr===9)return{t,help:'Zastavenie posuvu na zadaný čas.',f:[N('VT','Čas [s]')],b:v=>v.VT?[head,'CYCL DEF 9.1 DWELL '+strip(v.VT)]:null};
  if(nr===12)return{t,help:'Z programu sa stane obrábací cyklus – volá sa CYCL CALL alebo M99.',f:[T('PGM','Program',{h:'napr. TNC:\\nc_prog\\KAPSA.H',up:false})],b:v=>v.PGM?[head,'CYCL DEF 12.1 PGM '+String(v.PGM).trim()]:null};
  if(nr===13)return{t,help:'Orientované zastavenie vretena (M19) na uhol.',f:[N('A','Uhol')],b:v=>[head,'CYCL DEF 13.1 ANGLE '+strip(v.A||'0')]};
  if(nr===14)return{t,help:'Zoznam podprogramov kontúry pre SL cykly. Prvá kontúra = kapsa, ďalšie = ostrovy (alebo podľa RL/RR a smeru).',f:[T('L','Návestia',{h:'čísla LBL oddelené medzerou, napr. 1 2 3'})],
    b:v=>{const l=String(v.L||'').trim().split(/[\s,/]+/).filter(Boolean);return l.length?[head,'CYCL DEF 14.1 CONTOUR LABEL'+l.join(' /')]:null}};
  if(nr===19)return{t,help:'Naklopenie roviny (starší spôsob, odporúča sa PLANE). Hodnoty 0 = zrušenie.',f:[N('A','A'),N('B','B'),N('C','C')],b:v=>{const r=['A','B','C'].filter(a=>strip(v[a])!=='').map(a=>a+sv(v[a]));return r.length?[head,'CYCL DEF 19.1 '+r.join(' ')]:[head,'CYCL DEF 19.1']}};
  if(nr===32)return{t,help:'Tolerancia dráhy pri obrábaní kontúr (HSC). T bez hodnoty = zrušenie.',f:[N('TT','Tolerancia T'),SEG('HSC','Režim',[['0','0 – dokončenie'],['1','1 – hrubovanie']]),N('TA','Tolerancia rot. osí TA')],
    b:v=>{const r=[head,'CYCL DEF 32.1 T'+strip(v.TT)];if(v.TT)r.push('CYCL DEF 32.2 HSC-MODE:'+(v.HSC||'0')+(v.TA?' TA'+strip(v.TA):''));return r}};
}
function oldGroup(i){const b=blocks();const n=parse(b[i]);if(n.t!=='oldcyc')return null;let a=i;while(a>0){const p=parse(b[a]);if(p.t==='oldcyc'&&p.n===n.n&&p.sub>0)a--;else break}
  const h=parse(b[a]);if(!(h.t==='oldcyc'&&h.n===n.n&&h.sub===0))return null;let e=a+1;while(e<b.length){const p=parse(b[e]);if(p.t==='oldcyc'&&p.n===n.n&&p.sub>0)e++;else break}return{a,n:e-a,nr:n.n,subs:b.slice(a+1,e).map(parse)}}
function oldVals(g){const v={};for(const s of g.subs){const r=s.rest;let m;
  if(g.nr===7&&(m=/^(I?)([XYZ])(.+)$/.exec(r)))v[m[2]]={v:m[3].replace(/^\+/,''),inc:!!m[1]};
  if(g.nr===8)v.ax=r.split(/\s+/).filter(x=>/^[XYZ]$/.test(x));
  if(g.nr===10&&(m=/^(I?)ROT\s*(.+)$/.exec(r)))v.ROT={v:m[2].replace(/^\+/,''),inc:!!m[1]};
  if(g.nr===11&&(m=/SCL\s*(.+)$/.exec(r)))v.SCL=m[1];
  if(g.nr===26){for(const a of['X','Y','Z']){m=new RegExp('(?:^|\\s)'+a+'\\s*([\\d.]+)').exec(r);if(m)v[a]=m[1]}if((m=/CCX\s*([+-]?[\d.]+)/.exec(r)))v.CCX=strip(m[1]);if((m=/CCY\s*([+-]?[\d.]+)/.exec(r)))v.CCY=strip(m[1])}
  if(g.nr===9&&(m=/(?:V\.CAS|DWELL)\s*(.+)$/.exec(r)))v.VT=m[1];
  if(g.nr===12&&(m=/PGM\s*(.+)$/.exec(r)))v.PGM=m[1];
  if(g.nr===13&&(m=/ANGLE\s*(.+)$/.exec(r)))v.A=m[1];
  if(g.nr===14&&(m=/LABEL\s*(.+)$/.exec(r)))v.L=m[1].split('/').map(x=>x.trim()).join(' ');
  if(g.nr===19)for(const a of['A','B','C']){m=new RegExp('\\b'+a+'([+-][\\d.]+)').exec(r);if(m)v[a]=strip(m[1])}
  if(g.nr===32&&s.sub===1&&(m=/T\s*(.*)$/.exec(r)))v.TT=m[1];
  if(g.nr===32&&s.sub===2){if((m=/HSC-MODE:\s*(\d)/.exec(r)))v.HSC=m[1];if((m=/TA\s*([\d.]+)/.exec(r)))v.TA=m[1]}}return v}
const transSpec={t:'TRANS DATUM – posunutie nulového bodu',f:v=>[SEG('mode','Režim',[['AXIS','AXIS – posun'],['RESET','RESET – zrušiť']]),...(v.mode==='RESET'?[]:[Cf('X'),Cf('Y'),Cf('Z')])],
  b:v=>v.mode==='RESET'?['TRANS DATUM RESET']:['TRANS DATUM AXIS '+['X','Y','Z'].map(a=>coordTok(a,v[a])).filter(Boolean).join(' ')]};
const planeSpec={t:'PLANE – naklopenie roviny',help:'Priestorové uhly SPA/SPB/SPC. Konkrétne voľby (TURN/STAY, SYM, TABLE ROT) závisia od kinematiky stroja – overte s príručkou stroja.',
  f:v=>[SEG('mode','Funkcia',[['SPATIAL','SPATIAL'],['RESET','RESET']]),...(v.mode==='RESET'?[]:[N('SPA','SPA'),N('SPB','SPB'),N('SPC','SPC')]),SEG('pos','Polohovanie',[['TURN','TURN (natočiť)'],['STAY','STAY (bez pohybu)']])],
  b:v=>v.mode==='RESET'?['PLANE RESET '+(v.pos==='TURN'?'TURN MB MAX FMAX':'STAY')]:['PLANE SPATIAL SPA'+sv(v.SPA||'0')+' SPB'+sv(v.SPB||'0')+' SPC'+sv(v.SPC||'0')+' '+(v.pos==='TURN'?'TURN MB MAX FMAX SYM- TABLE ROT':'STAY')]};
const ccallSpec={t:'CYCL CALL – volanie cyklu',help:'Zavolá naposledy definovaný obrábací cyklus v aktuálnej polohe. Alternatíva: M99 v bloku L.',f:[MM],b:v=>[pathStr('CYCL CALL',v,['M'])]};
const PTY=[['POS','body'],['ROW','rad'],['PAT','mriežka'],['FRAME','rámik'],['CIRC','kruh'],['PITCHCIRC','výsek']];
const PHELP={POS:'Až 9 ľubovoľných bodov (absolútne súradnice).',ROW:'Body v jednom rade: začiatok X/Y, rozstup D, počet NUM, natočenie ROT.',PAT:'Mriežka bodov: rozstupy DX/DY, počty NUMX/NUMY; ROTX/ROTY skosia osi.',FRAME:'Ako mriežka, ale len body na obvode (rámik).',CIRC:'Body rovnomerne po celej kružnici: stred, priemer D, štartovací uhol, počet.',PITCHCIRC:'Body na kružnici s uhlovým krokom STEP.'};
const PF={POS:[],ROW:['X','Y','D','NUM','ROT','Z'],PAT:['X','Y','DX','DY','NUMX','NUMY','ROT','ROTX','ROTY','Z'],CIRC:['X','Y','D','START','NUM','Z'],PITCHCIRC:['X','Y','D','START','STEP','NUM','Z']};PF.FRAME=PF.PAT;
const PLAB={X:['X','začiatok / stred X'],Y:['Y','začiatok / stred Y'],D:['D','rozstup (rad) / priemer kružnice'],NUM:['NUM','počet bodov'],ROT:['ROT','natočenie celého vzoru [°]'],Z:['Z','povrch obrobku – pripočíta sa ku Q203 cyklu'],DX:['DX','rozstup v X'],DY:['DY','rozstup v Y'],NUMX:['NUMX','počet stĺpcov'],NUMY:['NUMY','počet riadkov'],ROTX:['ROTX','skosenie hlavnej osi [°]'],ROTY:['ROTY','skosenie vedľajšej osi [°]'],START:['START','uhol 1. bodu [°]'],STEP:['STEP','uhlový krok [°]']};
const pnum=(k,x,ty)=>{x=String(x==null||x===''?'0':x).trim().replace(',','.');if(/^NUM/.test(k))return x.replace(/^\+/,'');if(k==='D'&&ty!=='ROW')return x.replace(/^\+/,'');return sv(x)};
const patdefSpec={t:'PATTERN DEF – vzor bodov',help:'Definuje body; obrábací cyklus (napr. 200) sa na nich vykoná blokom CYCL CALL PAT. Platí len pre os nástroja Z.',
  f:v=>{const ty=v.ty||'CIRC';const f=[SEG('ty','Typ vzoru',PTY,{h:PHELP[ty]})];
    if(ty==='POS'){f.push(SEG('cnt','Počet bodov',[1,2,3,4,5,6,7,8,9].map(k=>[String(k),String(k)])));const c=+(v.cnt||2);for(let k=1;k<=c;k++){f.push(N('X'+k,'X'+k),N('Y'+k,'Y'+k))}f.push(N('Z','Z',{h:PLAB.Z[1]}))}
    else PF[ty].forEach(k=>f.push(N(k,PLAB[k][0],{h:PLAB[k][1]})));return f},
  b:v=>{const ty=v.ty||'CIRC';let it=[];
    if(ty==='POS'){const c=+(v.cnt||2);for(let k=1;k<=c;k++)it.push('POS'+k+'( X'+pnum('X',v['X'+k])+' Y'+pnum('Y',v['Y'+k])+' Z'+pnum('Z',v.Z)+' )')}
    else it.push(ty+'1( '+PF[ty].map(k=>k+pnum(k,v[k],ty)).join(' ')+' )');
    return['PATTERN DEF\n'+it.join('\n')]}};
function patVals(n){if(!n.items.length||n.bad.length)return null;const ty=n.items[0].k;if(n.items.some(x=>x.k!==ty))return null;if(ty!=='POS'&&n.items.length>1)return null;
  if(n.items.some(x=>Object.values(x.a).some(a=>a.inc)))return null;const v={ty};const s=a=>a?String(a.v).replace(/^\+/,''):'';
  if(ty==='POS'){if(n.items.length>9)return null;v.cnt=String(n.items.length);n.items.forEach((x,k)=>{v['X'+(k+1)]=s(x.a.X);v['Y'+(k+1)]=s(x.a.Y)});v.Z=s(n.items[0].a.Z)||'0'}
  else PF[ty].forEach(k=>v[k]=s(n.items[0].a[k]));return v}
const selpatSpec={t:'SEL PATTERN – tabuľka bodov',help:'Vyberie tabuľku bodov (.PNT). Ak nie je v rovnakom adresári ako program, zadajte celú cestu (TNC:\\...\\NAZOV.PNT).',
  f:v=>[{k:'pnl',t:'pnlist'},T('file','Súbor tabuľky',{h:'napr. DIERY.PNT alebo TNC:\\nc_prog\\DIERY.PNT',up:false})],
  b:v=>{let f=String(v.file||'').trim().replace(/"/g,'');if(!f)return null;if(!/\.PNT$/i.test(f))f+='.PNT';return['SEL PATTERN "'+f+'"']}};
const ccallPatSpec={t:'CYCL CALL PAT – volanie na vzore',help:'Vykoná naposledy definovaný obrábací cyklus na všetkých bodoch posledného PATTERN DEF. Medzi bodmi odíde na bezpečnú výšku (Q204).',f:[FD,MM],b:v=>[pathStr('CYCL CALL PAT',v,['F','M'])]};
const ccallPosSpec={t:'CYCL CALL POS – volanie na pozícii',help:'Presun na zadanú polohu a zavolanie cyklu.',f:[Cf('X'),Cf('Y'),Cf('Z'),FD,MM],b:v=>[pathStr('CYCL CALL POS',v,['X','Y','Z','F','M'])]};
const lblSpec={t:'LBL – návestie',help:'Začiatok podprogramu alebo časti programu. LBL 0 = koniec podprogramu.',f:[T('L','Číslo / názov')],b:v=>{const l=String(v.L||'').trim();if(!l)return null;return['LBL '+(/^\d+$/.test(l)?l:'"'+l.replace(/"/g,'')+'"')]}};
const callSpec={t:'CALL LBL – volanie',help:'Bez REP: zavolá podprogram (končí LBL 0). S REP n: zopakuje časť programu od LBL n-krát.',f:[T('L','Návestie'),N('REP','Opakovania REP')],
  b:v=>{const l=String(v.L||'').trim();if(!l)return null;const s='CALL LBL '+(/^\d+$/.test(l)?l:'"'+l.replace(/"/g,'')+'"');return[v.REP&&+v.REP>0?s+' REP'+(+v.REP):s]}};
const qSpec={t:'Q-parameter – vzorec',help:'Priradenie hodnoty alebo vzorca. Funkcie: SIN COS TAN SQRT SQ ABS INT PI…, uhly v stupňoch.',f:[T('Q','Parameter',{h:'napr. Q1, QL5, QR10'}),T('E','Výraz',{h:'napr. 5, Q2*2+10, SIN(30)*Q5'})],
  b:v=>{let q=String(v.Q||'').trim().toUpperCase();if(/^\d+$/.test(q))q='Q'+q;if(!/^Q[LR]?\d+$/.test(q)||!String(v.E||'').trim())return null;return[q+' = '+String(v.E).trim().toUpperCase()]},
  check:v=>{try{evalExpr(v.E,{});return null}catch(e){return 'Výraz: '+e.message}}};
const fnSpec={t:'FN 9–12 – podmienený skok',f:[SEG('fn','Podmienka',[['9','= (EQU)'],['10','≠ (NE)'],['11','> (GT)'],['12','< (LT)']]),T('A','Hodnota 1',{h:'napr. Q1'}),T('B','Hodnota 2',{h:'napr. 10 alebo Q2'}),T('L','Skoč na LBL')],
  b:v=>{const op={9:'EQU',10:'NE',11:'GT',12:'LT'}[v.fn];if(!v.A||!v.B||!v.L)return null;return['FN '+v.fn+': IF '+sv(v.A).toUpperCase()+' '+op+' '+sv(v.B).toUpperCase()+' GOTO LBL '+String(v.L).trim()]}};
const cmtSpec={t:'; Komentár',f:[T('C','Text',{up:false})],b:v=>v.C?['; '+v.C]:null};
const headSpec={t:'* Nadpis sekcie',f:[T('C','Text')],b:v=>v.C?['* - '+String(v.C).toUpperCase()]:null};
const stopSpec={t:'STOP – zastavenie programu',f:[MM],b:v=>[pathStr('STOP',v,['M'])]};
const rawSpec={t:'Blok – priamy zápis',help:'Zapíšte blok v syntaxi Klartext bez čísla bloku. Parametre cyklu na samostatných riadkoch.',noDel:false,f:[{k:'RAW',t:'area',lab:'Text bloku'}],
  b:v=>{const t=String(v.RAW||'').replace(/\r/g,'').split('\n').map(s=>s.trim().replace(/\s*~$/,'')).filter(Boolean);if(!t.length)return null;
    const out=[];for(const l of t){if(/^Q\d+\s*=/.test(l)&&out.length&&/^CYCL DEF \d+(\s|$)/.test(out[out.length-1].split('\n')[0])&&!/^CYCL DEF \d+\./.test(out[out.length-1]))out[out.length-1]+='\n'+l;else out.push(l.replace(/^\d+\s+/,''))}return out}};
/* šablóny */
const gStart={t:'Šablóna – štart s nástrojom',help:'Vyvolá nástroj, odjazd do bezpečnej výšky a zapnutie vretena.',f:[{k:'tools',t:'tools'},T('T','Nástroj'),N('S','Otáčky S'),N('F','Posuv F'),N('ZS','Bezpečná výška Z'),SEG('M','Vreteno',[['3','M3'],['13','M13 (+chlad.)'],['4','M4']])],
  b:v=>{if(!v.T)return null;return[`TOOL CALL ${v.T} Z S${v.S||1000} F${v.F||300}`,`L Z${sv(v.ZS||'100')} R0 FMAX M${v.M||3}`]}};
const gEnd={t:'Šablóna – koniec programu',f:[N('ZS','Odjazd Z'),SEG('M','Koniec',[['30','M30'],['2','M2'],['5','M5 (len stop vretena)']])],b:v=>[`L Z${sv(v.ZS||'250')} R0 FMAX M${v.M||30}`]};
const gRect={t:'Šablóna – obdĺžniková kontúra',help:'Vygeneruje nábeh APPR LCT, kontúru s RL (súsledné frézovanie pri M3), zaoblenia rohov a odjazd DEP LCT. Nástroj musí byť vyvolaný vopred.',
  f:[SEG('side','Strana',[['out','vonkajšia'],['in','vnútorná']]),N('X0','Ľavý dolný roh X'),N('Y0','Ľavý dolný roh Y'),N('L','Dĺžka X'),N('W','Šírka Y'),N('RR','Zaoblenie rohov'),N('Z','Hĺbka Z'),N('ZS','Bezpečná výška Z'),N('FZ','Posuv zanorenia'),N('F','Posuv frézovania')],
  b:v=>{const x0=+v.X0||0,y0=+v.Y0||0,L=+v.L,W=+v.W,r=+v.RR||0,z=v.Z||'-5',zs=v.ZS||'50';if(!(L>0&&W>0))return null;
    const my=y0+W/2;const ar=Math.max(1,Math.min(8,L/6,W/6));const f=n=>sgn(n);const out=[];const rnd=()=>{if(r>0)out.push('RND R'+fnum(r))};
    if(v.side==='in'){const cx=x0+L/2;out.push(`L X${f(cx)} Y${f(my)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(x0)} Y${f(my)} R+${fnum(ar)} RL F${v.F||500}`);
      out.push(`L Y${f(y0)}`);rnd();out.push(`L X${f(x0+L)}`);rnd();out.push(`L Y${f(y0+W)}`);rnd();out.push(`L X${f(x0)}`);rnd();out.push(`L Y${f(my)}`,`DEP LCT X${f(cx)} Y${f(my)} R+${fnum(ar)} F${v.F||500}`)}
    else{const sx=x0-2*ar-10;out.push(`L X${f(sx)} Y${f(my-2*ar)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(x0)} Y${f(my)} R+${fnum(ar)} RL F${v.F||500}`);
      out.push(`L Y${f(y0+W)}`);rnd();out.push(`L X${f(x0+L)}`);rnd();out.push(`L Y${f(y0)}`);rnd();out.push(`L X${f(x0)}`);rnd();out.push(`L Y${f(my)}`,`DEP LCT X${f(sx)} Y${f(my+2*ar)} R+${fnum(ar)} F${v.F||500}`)}
    out.push(`L Z${sv(zs)} R0 FMAX`);return out}};
const gCirc={t:'Šablóna – kruhová kontúra',help:'Kruh okolo CC s nábehom APPR LCT a odjazdom DEP LCT, korekcia RL (súsledne pri M3).',
  f:[SEG('side','Strana',[['out','vonkajšia (čap)'],['in','vnútorná (diera)']]),N('CX','Stred X'),N('CY','Stred Y'),N('D','Priemer'),N('Z','Hĺbka Z'),N('ZS','Bezpečná výška Z'),N('FZ','Posuv zanorenia'),N('F','Posuv frézovania')],
  b:v=>{const cx=+v.CX||0,cy=+v.CY||0,D=+v.D;if(!(D>0))return null;const r=D/2;const f=n=>sgn(n);const zs=v.ZS||'50',z=v.Z||'-5';const out=[`CC X${f(cx)} Y${f(cy)}`];
    if(v.side==='in'){const ar=Math.max(0.5,Math.min(5,r/3));out.push(`L X${f(cx)} Y${f(cy)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(cx-r)} Y${f(cy)} R+${fnum(ar)} RL F${v.F||500}`,`C X${f(cx-r)} Y${f(cy)} DR+`,`DEP LCT X${f(cx)} Y${f(cy)} R+${fnum(ar)} F${v.F||500}`)}
    else{const ar=Math.max(2,Math.min(10,r/2));const sx=cx-r-2*ar-10;out.push(`L X${f(sx)} Y${f(cy-2*ar)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(cx-r)} Y${f(cy)} R+${fnum(ar)} RL F${v.F||500}`,`C X${f(cx-r)} Y${f(cy)} DR-`,`DEP LCT X${f(sx)} Y${f(cy+2*ar)} R+${fnum(ar)} F${v.F||500}`)}
    out.push(`L Z${sv(zs)} R0 FMAX`);return out}};

function keyAction(k){
  if(k==='tools'){openTools();return}
  if(k==='pnts'){openPnts();return}
  if(PATHF[k]){openForm(pathSpec(k),Object.assign({},PATHF[k].d?JSON.parse(JSON.stringify(PATHF[k].d)):{}));return}
  if(k==='APPR'||k==='DEP'){openForm(apprSpec(k),{mode:'LCT',R:'RL'});return}
  if(k.startsWith('cyc')){const nr=+k.slice(3);if(CY[nr])openForm(cycSpec(nr),cycDefaults(nr));else openForm(oldSpec(nr),nr===11?{SCL:'1'}:{});return}
  const map={tcall:[toolSpec(),{ax:'Z'}],tdef:[tdefSpec,{}],blk:[blkSpec,{ax:'Z',X1:{v:'0'},Y1:{v:'0'},Z1:{v:'-40'},X2:{v:'100'},Y2:{v:'100'},Z2:{v:'0'}}],stop:[stopSpec,{}],
    ccall:[ccallSpec,{}],ccallpos:[ccallPosSpec,{F:'MAX'}],selpat:[selpatSpec,{file:Object.keys(st.pnts||{})[0]?Object.keys(st.pnts)[0]+'.PNT':''}],patdef:[patdefSpec,{ty:'CIRC',X:'50',Y:'50',D:'60',START:'0',STEP:'30',NUM:'6',Z:'0',DX:'10',DY:'10',NUMX:'3',NUMY:'2',ROT:'0',ROTX:'0',ROTY:'0',cnt:'2',X1:'10',Y1:'10',X2:'30',Y2:'10'}],ccallpat:[ccallPatSpec,{F:'MAX'}],trans:[transSpec,{mode:'AXIS'}],plane:[planeSpec,{mode:'SPATIAL',pos:'TURN'}],lbl:[lblSpec,{L:String(nextLbl())}],call:[callSpec,{}],
    qset:[qSpec,{}],fnj:[fnSpec,{fn:'9'}],cmt:[cmtSpec,{}],head:[headSpec,{}],raw:[rawSpec,{}],
    gStart:[gStart,{ZS:'100',M:'3',S:'3000',F:'500'}],gEnd:[gEnd,{ZS:'250',M:'30'}],gRect:[gRect,{side:'out',X0:'0',Y0:'0',L:'100',W:'60',RR:'5',Z:'-5',ZS:'50',FZ:'200',F:'500'}],gCirc:[gCirc,{side:'in',CX:'50',CY:'50',D:'40',Z:'-5',ZS:'50',FZ:'150',F:'400'}]};
  const m=map[k];if(m)openForm(m[0],m[1])}
function nextLbl(){let mx=0;for(const b of blocks()){const n=parse(b);if(n.t==='lbl'&&/^\d+$/.test(n.lbl))mx=Math.max(mx,+n.lbl)}return mx+1}
function editBlock(i){
  const b=blocks();if(i<0||i>=b.length)return;const n=parse(b[i]);
  const one={a:i,n:1};
  if(n.t==='begin'){openPgmProps();return}
  if(n.t==='end'){toast('END PGM sa upravuje automaticky podľa BEGIN PGM');return}
  if(n.t==='path'&&PATHF[n.kw]&&!n.extra.length&&!hasOther(n)){openForm(pathSpec(n.kw),tokPathVals(n),one);return}
  if(n.t==='appr'&&AMODES[n.kw][n.mode]&&!n.extra.length){const v=tokPathVals(n);v.mode=n.mode;openForm(apprSpec(n.kw),v,one);return}
  if(n.t==='tcall'&&!n.extra.length&&!n.DR2){openForm(toolSpec(),tcallVals(n),one);return}
  if(n.t==='tdef'){openForm(tdefSpec,{T:n.tool,L:n.L,R:n.R,R2:n.R2},one);return}
  if(n.t==='blk1'||n.t==='blk2'){const a=n.t==='blk1'?i:i-1;const n1=parse(b[a]||''),n2=parse(b[a+1]||'');if(n1.t==='blk1'&&n2.t==='blk2'){openForm(blkSpec,blkVals(n1,n2),{a,n:2});return}}
  if(n.t==='cycdef'&&CY[n.n]&&(CY[n.n].g==='probe')===!!n.probe&&Object.keys(n.q).every(q=>CY[n.n].q.map(qKey).includes(q))){openForm(cycSpec(n.n),cycVals(n),one);return}
  if(n.t==='oldcyc'&&OLD[n.n]){const g=oldGroup(i);if(g){openForm(oldSpec(g.nr),oldVals(g),{a:g.a,n:g.n});return}}
  if(n.t==='ccall'&&!n.extra.length){openForm(ccallSpec,tokPathVals(n),one);return}
  if(n.t==='ccallpos'&&!n.extra.length){openForm(ccallPosSpec,tokPathVals(n),one);return}
  if(n.t==='ccallpat'&&!n.extra.length){openForm(ccallPatSpec,tokPathVals(n),one);return}
  if(n.t==='selpat'){openForm(selpatSpec,{file:n.file},one);return}
  if(n.t==='patdef'){const v=patVals(n);if(v){openForm(patdefSpec,v,one);return}}
  if(n.t==='lbl'){openForm(lblSpec,{L:n.lbl},one);return}
  if(n.t==='call'){openForm(callSpec,{L:n.lbl,REP:n.rep||''},one);return}
  if(n.t==='qset'){openForm(qSpec,{Q:n.q,E:n.expr},one);return}
  if(n.t==='comment'){openForm(cmtSpec,{C:b[i].replace(/^\s*;\s?/,'')},one);return}
  if(n.t==='head'){openForm(headSpec,{C:b[i].replace(/^\s*\*\s*-?\s*/,'')},one);return}
  if(n.t==='stop'&&!n.extra.length){openForm(stopSpec,tokPathVals(n),one);return}
  openForm(rawSpec,{RAW:b[i]},one)}
function hasOther(n){return Object.keys(n.c||{}).some(a=>!['X','Y','Z','PR','PA'].includes(a))}

/* ================= vlastnosti programu, programy, nástroje, menu ================= */
function sheetSimple(title,html,foot){F=null;$('shT').textContent=title;$('shB').innerHTML=html;$('shF').innerHTML=foot||'';$('shF').hidden=!foot;showSheet()}
function showSheet(){$('shF').hidden=false;$('scrim').classList.add('on')}
function hideSheet(){$('scrim').classList.remove('on');F=null;sheetCb=null}
let sheetCb=null;
function openPgmProps(){
  const p=cur();
  sheetSimple('Vlastnosti programu',`<div class="fl"><div class="f"><label for="pName">Názov</label><div class="iw"><input id="pName" autocapitalize="characters" value="${esc(p.name)}"></div><div class="h">Písmená A–Z, číslice, _ a - (bez medzier)</div></div>
   <div class="f"><label>Jednotky</label><div class="chips" role="group"><button data-unit="MM" aria-pressed="${p.unit==='MM'}">MM</button><button data-unit="INCH" aria-pressed="${p.unit==='INCH'}">INCH</button></div></div></div>`,
   `<div class="btns"><button class="btn" data-close>Zrušiť</button><button class="btn pri" id="pSave">Uložiť</button></div>`);
  let unit=p.unit;
  sheetCb=e=>{const u=e.target.closest('[data-unit]');if(u){unit=u.dataset.unit;$('shB').querySelectorAll('[data-unit]').forEach(x=>x.setAttribute('aria-pressed',x===u))}
    if(e.target.id==='pSave'){const nm=cleanName($('pName').value);if(!nm){toast('Zadajte platný názov');return}const b=blocks().slice();b[0]='BEGIN PGM '+nm+' '+unit;const l=b.length-1;if(parse(b[l]).t==='end')b[l]='END PGM '+nm+' '+unit;hideSheet();commit(b,sel)}}}
const cleanName=s=>String(s||'').trim().toUpperCase().replace(/\s+/g,'_').replace(/[^A-Z0-9_\-]/g,'').slice(0,32);
function loadExample(n){const x=EXAMPLES[n];let nm=n,k=1;while(Object.values(st.progs).some(p=>!p.deleted&&p.name===nm))nm=n+'_'+(++k);
  let b=importText(x.txt);if(nm!==n){b[0]='BEGIN PGM '+nm+' MM';b[b.length-1]='END PGM '+nm+' MM'}
  const used=new Set();for(const l of b){const m=/^TOOL CALL\s+(\d+)/.exec(l);if(m)used.add(m[1])}
  const added=[],diff=[];for(const t of SAMPLE_TOOLS){if(!used.has(t.t))continue;const e=st.tools.find(z=>String(z.t)===t.t);
    if(!e){st.tools.push({...t});added.push('T'+t.t)}else if(parseFloat(String(e.r).replace(',','.'))!==parseFloat(t.r)||(parseFloat(e.r2||0)||0)!==(parseFloat(t.r2||0)||0))diff.push('T'+t.t)}
  st.tools.sort((a,b)=>(+a.t||0)-(+b.t||0));
  const p=newProg(nm,'MM',b,{sample:true});touch(p);switchTo(p.id);hideSheet();if(added.length)toolsChanged();
  toast('Príklad '+nm+' načítaný'+(added.length?' · pridané nástroje '+added.join(', '):'')+(diff.length?' · '+diff.join(', ')+' máte s iným polomerom – simulácia použije váš':''))}
function openProgs(){
  const ps=Object.values(st.progs).filter(p=>!p.deleted).sort((a,b)=>b.updated-a.updated);
  const d=t=>new Date(t).toLocaleString('sk-SK',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
  sheetSimple('Programy',`<div class="btns" style="margin-bottom:10px"><button class="btn pri" id="pNew">Nový program</button><button class="btn" id="pImp">Importovať .H</button></div>
  <div class="menu" style="margin-bottom:10px">${Object.entries(EXAMPLES).map(([n,x])=>`<button data-ex="${n}">Príklad ${n}.H<span>${esc(x.d)} · doplní chýbajúce nástroje</span></button>`).join('')}</div>
  <ul class="plist">${ps.map(p=>`<li class="${p.id===st.cur?'cur':''}"><button class="op" data-open="${p.id}"><b>${esc(p.name)}.H</b><span>${p.blocks.length} blokov · ${esc(p.unit)} · ${d(p.updated)}${p.sample&&!p.dirty?' · ukážka':''}</span></button><button class="ib" data-dupp="${p.id}" title="Duplikovať" aria-label="Duplikovať ${esc(p.name)}"><svg viewBox="0 0 24 24" style="stroke:var(--ink)"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg></button><button class="ib" data-delp="${p.id}" title="Zmazať" aria-label="Zmazať ${esc(p.name)}"><svg viewBox="0 0 24 24" style="stroke:var(--err)"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></li>`).join('')}</ul>
  <p class="note">${dbReady?'Programy sa ukladajú do vášho účtu a sú dostupné na všetkých zariadeniach.':'Programy sa ukladajú v tomto prehliadači.'}</p>`);
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='pNew'){openNew();return}
    if(t.id==='pImp'){$('file').click();return}
    if(t.dataset.ex){loadExample(t.dataset.ex);return}
    if(t.dataset.open){switchTo(t.dataset.open);hideSheet();return}
    if(t.dataset.dupp){const s=st.progs[t.dataset.dupp];let nm=s.name+'_2';let k=2;while(Object.values(st.progs).some(p=>p.name===nm))nm=s.name+'_'+(++k);
      const b=s.blocks.slice();b[0]='BEGIN PGM '+nm+' '+s.unit;if(parse(b[b.length-1]).t==='end')b[b.length-1]='END PGM '+nm+' '+s.unit;const p=newProg(nm,s.unit,b);touch(p);openProgs();return}
    if(t.dataset.delp){const id=t.dataset.delp;const p=st.progs[id];
      if(t.dataset.sure!=='1'){t.dataset.sure='1';t.style.background='var(--err)';t.querySelector('svg').style.stroke='#fff';toast('Ťuknite znova pre zmazanie '+p.name);return}
      p.deleted=true;if(p.synced&&db)flush(id);else delete st.progs[id];
      if(id===st.cur){const k=Object.values(st.progs).filter(x=>!x.deleted).sort((a,b)=>b.updated-a.updated)[0];if(k)switchTo(k.id);else{const n=newProg('NOVY','MM',['BEGIN PGM NOVY MM','BLK FORM 0.1 Z X+0 Y+0 Z-40','BLK FORM 0.2 X+100 Y+100 Z+0','END PGM NOVY MM']);touch(n);switchTo(n.id)}}
      saveLocal();openProgs();return}}}
function openNew(){
  sheetSimple('Nový program',`<div class="fl"><div class="f"><label for="nName">Názov</label><div class="iw"><input id="nName" autocapitalize="characters" placeholder="napr. PRIRUBA_01"></div></div>
  <div class="f"><label>Jednotky</label><div class="chips"><button data-nu="MM" aria-pressed="true">MM</button><button data-nu="INCH" aria-pressed="false">INCH</button></div></div>
  <div class="sec">Polotovar (BLK FORM)</div>
  <div class="f"><label for="nX">X × Y × Z</label><div class="iw"><input id="nX" inputmode="decimal" value="100"><input id="nY" inputmode="decimal" value="100"><input id="nZ" inputmode="decimal" value="40"></div><div class="h">Nulový bod v ľavom dolnom rohu na hornej ploche (Z0 = povrch)</div></div></div>`,
  `<div class="btns"><button class="btn" data-close>Zrušiť</button><button class="btn pri" id="nOk">Vytvoriť</button></div>`);
  let u='MM';
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.nu){u=t.dataset.nu;$('shB').querySelectorAll('[data-nu]').forEach(x=>x.setAttribute('aria-pressed',x===t))}
    if(t.id==='nOk'){const nm=cleanName($('nName').value);if(!nm){toast('Zadajte názov programu');return}
      if(Object.values(st.progs).some(p=>p.name===nm&&!p.deleted)){toast('Program '+nm+' už existuje');return}
      const x=+$('nX').value.replace(',','.')||100,y=+$('nY').value.replace(',','.')||100,z=+$('nZ').value.replace(',','.')||40;
      const p=newProg(nm,u,['BEGIN PGM '+nm+' '+u,'BLK FORM 0.1 Z X+0 Y+0 Z'+sgn(-z),'BLK FORM 0.2 X'+sgn(x)+' Y'+sgn(y)+' Z+0','END PGM '+nm+' '+u]);touch(p);switchTo(p.id);sel=2;hideSheet();renderAll()}}}
function switchTo(id){st.cur=id;sel=0;undoS=[];redoS=[];saveLocal();renderAll();fitView();$('list').scrollTop=0}
function openTools(){
  const rows=()=>st.tools.map((t,i)=>`<tr><td><input data-ti="${i}" data-tk="t" value="${esc(t.t)}" inputmode="numeric" aria-label="Číslo"></td><td><input data-ti="${i}" data-tk="name" value="${esc(t.name)}" aria-label="Názov" autocapitalize="characters"></td><td><input data-ti="${i}" data-tk="r" value="${esc(t.r)}" inputmode="decimal" aria-label="Polomer"></td><td><input data-ti="${i}" data-tk="r2" value="${esc(t.r2||'')}" inputmode="decimal" aria-label="Rádius rohu R2" placeholder="0"></td><td><input data-ti="${i}" data-tk="a" value="${esc(t.a||'')}" inputmode="decimal" aria-label="Uhol hrotu" placeholder="0"></td><td><input data-ti="${i}" data-tk="l" value="${esc(t.l||'')}" inputmode="decimal" aria-label="Dĺžka"></td><td><button class="ib" data-tdel="${i}" aria-label="Odstrániť"><svg viewBox="0 0 24 24" style="stroke:var(--err)"><path d="M6 6l12 12M18 6 6 18"/></svg></button></td></tr>`).join('');
  sheetSimple('Tabuľka nástrojov',`<p class="note">Simulácia berie polomer R podľa čísla v TOOL CALL. R2 je rádius rohu: 0 = valcová fréza, R2 = R guľová, medzi tým rádiusová (torická). A° = uhol hrotu zahlbovača alebo navrtávača (napr. 90): nástroj sa potom kreslí ako kužeľ, 0 = valcová alebo gulová. Zodpovedá tabuľke TOOL.T na stroji – udržiavajte ju zhodnú.</p>
   <div class="scroll"><table class="tt"><thead><tr><th style="width:13%">T</th><th>Názov</th><th style="width:15%">R</th><th style="width:12%">R2</th><th style="width:12%">A°</th><th style="width:13%">L</th><th style="width:48px"></th></tr></thead><tbody id="ttb">${rows()}</tbody></table></div>
   <button class="btn" id="tAdd" style="margin-top:10px;width:100%">Pridať nástroj</button>`,`<div class="btns"><button class="btn pri" data-close>Hotovo</button></div>`);
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='tAdd'){const mx=st.tools.reduce((m,x)=>Math.max(m,+x.t||0),0);st.tools.push({t:String(mx+1),name:'',r:'5',l:''});toolsChanged();$('ttb').innerHTML=rows();return}
    if(t.dataset.tdel){st.tools.splice(+t.dataset.tdel,1);toolsChanged();$('ttb').innerHTML=rows()}}}
function pntsChanged(){st.pntsUpd=Date.now();saveLocal();queue('pointtables');runSim();renderList();renderChk();draw()}
function openPnts(name){const names=Object.keys(st.pnts||{}).sort();
  if(!name){sheetSimple('Tabuľky bodov',`<p class="note">Body pre CYCL CALL PAT po bloku SEL PATTERN. Názov tabuľky sa páruje s názvom súboru v SEL PATTERN (napr. "TNC:\\nc_prog\\DIERY.PNT" → DIERY). Na stroj ju preneste ako súbor .PNT.</p>
     <div class="menu">${names.map(n=>`<button data-pn="${esc(n)}">${esc(n)}.PNT<span>${st.pnts[n].rows.length} bodov</span></button>`).join('')||'<p class="note">Zatiaľ žiadna tabuľka.</p>'}</div>
     <div class="btns" style="margin-top:10px"><button class="btn" id="pnNew">Nová tabuľka</button><button class="btn" id="pnImp">Importovať .PNT</button></div>`,`<div class="btns"><button class="btn pri" data-close>Hotovo</button></div>`);
    sheetCb=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.pn){openPnts(t.dataset.pn);return}
      if(t.id==='pnImp'){$('file').click();return}
      if(t.id==='pnNew'){let k=1;while(st.pnts['BODY'+k])k++;const nm='BODY'+k;st.pnts[nm]={name:nm,unit:cur().unit||'MM',rows:[{x:'+10',y:'+10',z:'+0',fade:'',clamp:''}]};pntsChanged();openPnts(nm)}};return}
  const tb=st.pnts[name];if(!tb){openPnts();return}
  const rows=()=>tb.rows.map((r,i)=>`<tr><td class="mono" style="color:var(--mut)">${i}</td>${['x','y','z'].map(k=>`<td><input data-pi="${i}" data-pk="${k}" value="${esc(r[k])}" inputmode="decimal" aria-label="${k.toUpperCase()}${i}"></td>`).join('')}<td><button class="ib" data-pf="${i}" aria-pressed="${/^Y/i.test(r.fade||'')}" title="Skryť bod (FADE)" style="font-size:12px;font-weight:700">${/^Y/i.test(r.fade||'')?'skr.':'–'}</button></td><td><button class="ib" data-pd="${i}" aria-label="Odstrániť"><svg viewBox="0 0 24 24" style="stroke:var(--err)"><path d="M6 6l12 12M18 6 6 18"/></svg></button></td></tr>`).join('');
  sheetSimple(name+'.PNT',`<label class="fl">Názov tabuľky<input id="pnName" value="${esc(name)}" autocapitalize="characters" class="mono"></label>
    <p class="note">X/Y = poloha bodu, Z = povrch obrobku (s Q203 = 0). „skr.“ = bod sa preskočí (FADE). Použitie v programe: <span class="mono">SEL PATTERN "${esc(name)}.PNT"</span> a potom <span class="mono">CYCL CALL PAT</span>.</p>
    <div class="scroll"><table class="tt"><thead><tr><th style="width:10%">NR</th><th>X</th><th>Y</th><th>Z</th><th style="width:48px">FADE</th><th style="width:48px"></th></tr></thead><tbody id="pnb">${rows()}</tbody></table></div>
    <div class="btns" style="margin-top:10px"><button class="btn" id="pnAdd">Pridať bod</button><button class="btn" id="pnIns">Vložiť SEL PATTERN</button></div>
    <div class="btns" style="margin-top:8px"><button class="btn" id="pnExp">Stiahnuť ${esc(name)}.PNT</button><button class="btn" id="pnDel" style="color:var(--err)">Zmazať tabuľku</button></div>`,`<div class="btns"><button class="btn" id="pnBack">Späť</button><button class="btn pri" data-close>Hotovo</button></div>`);
  let tmr=null;
  $('shB').oninput=e=>{const el=e.target;if(el.dataset.pi!==undefined){tb.rows[+el.dataset.pi][el.dataset.pk]=el.value.trim();clearTimeout(tmr);tmr=setTimeout(pntsChanged,500)}};
  $('pnName').onchange=e=>{const nn=cleanName(e.target.value).toUpperCase();if(!nn||nn===name)return;if(st.pnts[nn]){toast('Tabuľka '+nn+' už existuje');e.target.value=name;return}delete st.pnts[name];tb.name=nn;st.pnts[nn]=tb;pntsChanged();openPnts(nn)};
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='pnBack'){openPnts();return}
    if(t.id==='pnAdd'){const l=tb.rows[tb.rows.length-1]||{x:'0',y:'0',z:'0'};tb.rows.push({x:l.x,y:l.y,z:l.z||'+0',fade:'',clamp:''});pntsChanged();$('pnb').innerHTML=rows();return}
    if(t.dataset.pd){tb.rows.splice(+t.dataset.pd,1);pntsChanged();$('pnb').innerHTML=rows();return}
    if(t.dataset.pf){const r=tb.rows[+t.dataset.pf];r.fade=/^Y/i.test(r.fade||'')?'':'Y';pntsChanged();$('pnb').innerHTML=rows();return}
    if(t.id==='pnExp'){saveFile(name+'.PNT',exportPNT(tb));return}
    if(t.id==='pnDel'){if(!confirm('Zmazať tabuľku '+name+'.PNT?'))return;delete st.pnts[name];pntsChanged();openPnts();return}
    if(t.id==='pnIns'){hideSheet();insertAt(['SEL PATTERN "'+name+'.PNT"','CYCL CALL PAT FMAX']);return}}}
function toolsChanged(){st.toolsUpd=Date.now();saveLocal();queue('tooltable');runSim();renderList();renderChk();draw()}
function openMenu(){
  sheetSimple('Menu',`<div class="menu">
   <button data-m="progs">Programy<span>otvoriť, nový, zmazať</span></button>
   <button data-m="export">Stiahnuť ${esc(cur().name)}.H<span>pre sieťový disk TNC</span></button>
   <button data-m="copy">Kopírovať text programu<span>do schránky</span></button>
   <button data-m="import">Importovať súbor .H / .PNT<span>program alebo tabuľka bodov</span></button>
   <button data-m="tools">Tabuľka nástrojov<span>${st.tools.length} nástrojov</span></button>
   <button data-m="pnts">Tabuľky bodov<span>${Object.keys(st.pnts||{}).length} tabuliek .PNT</span></button>
   <button data-m="props">Vlastnosti programu<span>názov, jednotky</span></button>
   <button data-m="net">Prenos na stroj po sieti<span>postup</span></button>
   <button data-m="help">Pomoc<span>ako na to · verzia ${typeof APP_VER!=='undefined'?APP_VER:'?'}</span></button>
  </div><p class="note">Neoficiálna pomôcka na prípravu programov. Pred spustením na stroji program vždy overte v grafike a testovacom behu riadiaceho systému.</p>`);
  sheetCb=e=>{const t=e.target.closest('[data-m]');if(!t)return;const m=t.dataset.m;
    if(m==='progs')openProgs();if(m==='export')doExport();if(m==='copy')doCopy();if(m==='import')$('file').click();if(m==='tools')openTools();if(m==='pnts')openPnts();if(m==='props')openPgmProps();if(m==='help')openHelp();if(m==='net')openNet()}}
function openNet(){sheetSimple('Prenos na stroj po sieti',`<div class="help">
<p><b>Čo aplikácia robí:</b> súbor <kbd>${esc(cur().name)}.H</kbd> pripraví presne pre TNC – čísla blokov, parametre cyklov s <kbd>~</kbd>, kódovanie ASCII bez diakritiky a konce riadkov CR+LF.</p>
<p><b>Čo nevie:</b> poslať súbor priamo do stroja. Prehliadač nemá prístup do vašej siete a TNC neprijíma súbory cez web. Súbor treba uložiť do zdieľaného priečinka, ktorý má TNC pripojený ako sieťovú jednotku.</p>
<p><b>1. Na stroji raz nastavte sieťovú jednotku:</b> Správa programov → <kbd>NET</kbd> → <kbd>DEFINE NETWORK CONNECTN.</kbd> (v novších verziách v ponuke Nastavenia → Sieť). Zadáte zdieľaný priečinok Windows / NAS (napr. <kbd>&#92;&#92;SERVER&#92;NC_PROG</kbd>), typ <kbd>cifs</kbd>, meno a heslo. Toto nastavenie býva chránené kódom – dohodnite sa s údržbou alebo IT.</p>
<p><b>2. Z PC:</b> Menu → <kbd>Stiahnuť .H</kbd> a súbor uložte priamo do zdieľaného priečinka (alebo ho tam presuňte).</p>
<p><b>3. Z mobilu:</b> stiahnutý súbor uložte do cloudového priečinka (OneDrive, Google Drive, Dropbox…), ktorý sa na PC v dielni synchronizuje do zdieľaného priečinka. Alternatíva: Menu → <kbd>Kopírovať text</kbd> a vložiť do súboru .H na PC.</p>
<p><b>4. Na stroji:</b> Správa programov → sieťová jednotka → súbor skopírujte na <kbd>TNC:&#92;nc_prog</kbd>. Pred obrábaním ho otvorte, skontrolujte v grafike / testovacom behu a až potom spustite.</p>
<p><b>Alternatíva:</b> PC so softvérom TNCremo (prenos cez LSV-2 po Ethernete) – súbor z aplikácie uložíte na PC a prenesiete ním.</p></div>`,`<div class="btns"><button class="btn" data-close>Zavrieť</button><button class="btn pri" id="netDl">Stiahnuť .H</button></div>`);
  sheetCb=e=>{if(e.target.id==='netDl')doExport()}}
function openHelp(){sheetSimple('Pomoc',`<div class="help">
<p><b>Bloky:</b> ťuknite na blok, tým ho vyberiete. Nové bloky sa vkladajú <b>za vybraný blok</b> cez klávesy dole (Dráhy, Nástroj, Cykly…). Dvojité ťuknutie alebo <kbd>Upraviť</kbd> otvorí formulár bloku.</p>
<p><b>Polia:</b> <kbd>I</kbd> = prírastková súradnica, <kbd>±</kbd> = znamienko (mobilná klávesnica nemá mínus), <kbd>Q</kbd> = vloží Q-parameter.</p>
<p><b>Text:</b> režim Text zobrazí celý súbor .H – môžete písať, vkladať a kopírovať. Zmeny sa prevezmú po opustení poľa.</p>
<p><b>Simulácia:</b> 3D ťahom otáčate, v pohľadoch XY/XZ/YZ posúvate, dvoma prstami alebo kolieskom zoomujete. Ťuknutím na dráhu sa vyberie blok. Prehrávanie ukáže postup obrábania.</p>
<p><b>Cykly:</b> parametre zodpovedajú príručke TNC 640 pre softvér 34059x-17 (10/2022). Na starších strojoch môžu niektoré posledné parametre chýbať – aplikácia na to upozorní varovaním. PATTERN DEF a cyklus 224 (DataMatrix) sa simulujú vrátane bodov; kód DataMatrix sa generuje v ASCII režime, takže rozloženie bodov sa môže od stroja líšiť, obsah je rovnaký. Snímacie cykly sa nesimulujú.</p>
<p><b>Offline a inštalácia:</b> na adrese GitHub Pages sa aplikácia po prvom otvorení uloží do zariadenia a funguje aj bez internetu, vrátane 3D. V Chrome na Androide zvoľte v menu ⋮ „Pridať na plochu“ alebo „Inštalovať aplikáciu“, na iPhone v Safari Zdieľať → „Pridať na plochu“. Nová verzia sa stiahne automaticky pri otvorení so signálom.</p>
<p><b>Príklad:</b> menu → Programy → Príklad DOSKA.H – kompletný program (snímanie hrany 1410, čelné frézovanie 233, kontúra s RL a APPR/DEP LCT, kapsa 251, navŕtanie/vŕtanie/závity cez PATTERN DEF, drážka guľovou frézou). Chýbajúce nástroje T1–T6 a sondu T99 doplní do tabuľky nástrojov; existujúce nástroje neprepisuje.</p>
<p><b>Snímacie cykly:</b> TCH PROBE 400–417 a 1400–1420 sa kreslia fialovo – čiarkovane predpolohovanie, plnou čiarou snímanie. Dotyky sú na menovitej (programovanej) geometrii, sonda začína Q320 + 2 mm pred plochou, ako polomer gule sa berie R nástroja v TOOL CALL (inak 1 mm). Materiál sa neodoberá, namerané hodnoty ani vzťažné body sa nepočítajú – overuje sa poradie a kolízne pohyby. Pri Q301=0 (4xx) je prejazd medzi bodmi priamy vo výške merania; 1412 a 1416 sú zjednodušené na rovinu XY.</p>
<p><b>Tabuľky bodov:</b> menu → Tabuľky bodov. Body X/Y/Z, FADE = bod sa preskočí. „Vložiť SEL PATTERN“ pridá do programu <span class="mono">SEL PATTERN "NAZOV.PNT"</span> a <span class="mono">CYCL CALL PAT FMAX</span>; pred tým musí byť CYCL DEF obrábacieho cyklu. Z bodu sa pripočíta k Q203 (súradnica povrchu). Súbor .PNT stiahnite a skopírujte na stroj do rovnakého adresára ako program (alebo uveďte cestu). Stĺpec CLAMP sa uchováva, ale nesimuluje. Šírky stĺpcov zodpovedajú bežnému formátu – pri prvom použití overte jednu tabuľku na stroji.</p>
<p><b>Obrobok:</b> polotovar z BLK FORM sa zobrazuje ako teleso, z ktorého sa odoberá materiál podľa skutočnej dráhy stredu nástroja (valcová fréza s polomerom z tabuľky). Farba udáva hĺbku (svetlá = plytko, tmavá = hlboko). Ide o výškovú mapu s rozlíšením 1/230 dlhšej strany polotovaru (na mobile 1/150), pri malých nástrojoch jemnejšou až 1/420 (1/300) – guľové a rádiusové frézy sa modelujú podľa R2 z tabuľky (pri strmých rampách približne); podrezania a bočné nástroje nie. Prepínače Obrobok / Dráhy / Stred skrývajú jednotlivé vrstvy.</p>
<p><b>Kontrola:</b> chyby syntaxe, chýbajúce parametre, rýchloposuv do materiálu, cyklus s aktívnou korekciou, nedefinované LBL a pod. Ťuknutím skočíte na blok.</p>
<p><b>Korekcia RL/RR:</b> s prepínačom <kbd>Stred nástroja</kbd> sa kreslí dráha stredu nástroja (ekvidištanta) – vonkajšie rohy s prechodovým oblúkom, vnútorné rohy v priesečníku. Bodkovane je naprogramovaná kontúra. Porušenie kontúry (nástroj väčší ako prvok) sa hlási v Kontrole.</p>
<p><b>Obmedzenia simulácie:</b> RND/CHF sa presne kreslia len medzi priamkami; PLANE, cyklus 19, PATTERN DEF, gravírovanie a FK programovanie sa graficky nezobrazujú; cykly (najmä SL a závitové) sa kreslia zjednodušene. Snímacie cykly sa len kontrolujú.</p>
<p><b>Klávesnica (PC):</b> <kbd>↑</kbd><kbd>↓</kbd> výber, <kbd>Enter</kbd> upraviť, <kbd>Del</kbd> zmazať, <kbd>Ctrl+Z</kbd>/<kbd>Ctrl+Y</kbd>.</p></div>`,`<div class="btns"><button class="btn pri" data-close>Rozumiem</button></div>`)}
async function saveFile(fn,txt){
  try{const d=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(d){await d.save({filename:fn,data:txt});toast('Súbor '+fn+' pripravený');return}}catch(e){}
  if(!window.claude){try{const u=URL.createObjectURL(new Blob([txt],{type:'application/octet-stream'}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Súbor '+fn+' stiahnutý');return}catch(e){}}
  showText(txt,fn)}
async function doExport(){saveFile(cur().name+'.H',exportFile(blocks()))}
function showText(txt,fn){sheetSimple(fn,`<p class="note">Sťahovanie tu nie je dostupné – skopírujte text a uložte ho ako ${esc(fn)}.</p><textarea class="ta mono" id="expT" readonly style="min-height:50vh;width:100%">${esc(txt)}</textarea>`,`<div class="btns"><button class="btn" data-close>Zavrieť</button><button class="btn pri" id="cpy">Kopírovať</button></div>`);
  sheetCb=e=>{if(e.target.id==='cpy')doCopy()}}
async function doCopy(){try{await navigator.clipboard.writeText(toAscii(exportText(blocks())));toast('Program skopírovaný')}catch(e){showText(exportText(blocks()),cur().name+'.H')}}
$('file').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const txt=await f.text();
  if(/\.pnt$/i.test(f.name)||/^\s*BEGIN\s+\S+\.PNT\b/i.test(txt)){const t=parsePNT(txt,cleanName(f.name.replace(/\.[^.]+$/,'')));if(!t.rows.length){toast('Tabuľka neobsahuje body');return}st.pnts[t.name]=t;pntsChanged();toast('Tabuľka '+t.name+'.PNT načítaná ('+t.rows.length+' bodov)');openPnts(t.name);return}
  const b=importText(txt);if(!b.length){toast('Súbor je prázdny');return}
  const n0=parse(b[0]);let nm=n0.t==='begin'?n0.name:cleanName(f.name.replace(/\.[^.]+$/,''));const unit=n0.t==='begin'?n0.unit:'MM';
  if(n0.t!=='begin'){b.unshift('BEGIN PGM '+nm+' '+unit);b.push('END PGM '+nm+' '+unit)}
  const ex=Object.values(st.progs).find(p=>p.name===nm&&!p.deleted);if(ex){let k=2;while(Object.values(st.progs).some(p=>p.name===nm+'_'+k))k++;nm=nm+'_'+k;b[0]='BEGIN PGM '+nm+' '+unit;b[b.length-1]='END PGM '+nm+' '+unit}
  const p=newProg(nm,unit,b);touch(p);hideSheet();switchTo(p.id);toast('Importované: '+nm+' ('+b.length+' blokov)')});

let tt=null;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}

/* ================= udalosti editora ================= */
let lastTap={i:-1,t:0};
$('list').addEventListener('click',e=>{const r=e.target.closest('.row');if(!r)return;const i=+r.dataset.i;const now=Date.now();
  if(i===sel&&lastTap.i===i&&now-lastTap.t<450){editBlock(i);lastTap={i:-1,t:0};return}
  lastTap={i,t:now};if(i!==sel){sel=i;renderList();draw()}});
$('list').addEventListener('keydown',e=>{const b=blocks();
  if(e.key==='ArrowDown'){sel=Math.min(b.length-1,sel+1);renderList();scrollSel();draw();e.preventDefault()}
  else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);renderList();scrollSel();draw();e.preventDefault()}
  else if(e.key==='Enter'){editBlock(sel);e.preventDefault()}
  else if(e.key==='Delete'){delSel();e.preventDefault()}});
document.addEventListener('keydown',e=>{if($('scrim').classList.contains('on')){if(e.key==='Escape')hideSheet();if(e.key==='Enter'&&F&&e.target.tagName==='INPUT'){e.preventDefault();okForm()}return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();e.shiftKey?redo():undo()}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();redo()}});
function delSel(){const b=blocks();const n=parse(b[sel]||'');if(n.t==='begin'||n.t==='end')return;
  const og=n.t==='oldcyc'?oldGroup(sel):null;if(og){replaceRange(og.a,og.n,[]);sel=Math.max(0,og.a-1)}else{const nb=b.slice();nb.splice(sel,1);commit(nb,Math.max(0,sel-1))}renderList()}
$('bEdit').onclick=()=>editBlock(sel);
$('bDel').onclick=delSel;
$('bDup').onclick=()=>{const b=blocks().slice();b.splice(sel+1,0,b[sel]);commit(b,sel+1);scrollSel()};
$('bUp').onclick=()=>{const b=blocks().slice();if(sel<=1)return;[b[sel-1],b[sel]]=[b[sel],b[sel-1]];commit(b,sel-1);scrollSel()};
$('bDn').onclick=()=>{const b=blocks().slice();if(sel>=b.length-2)return;[b[sel+1],b[sel]]=[b[sel],b[sel+1]];commit(b,sel+1);scrollSel()};
$('undo').onclick=undo;$('redo').onclick=redo;$('menuBtn').onclick=openMenu;$('pgmBtn').onclick=openProgs;
$('grp').addEventListener('click',e=>{const t=e.target.closest('[data-g]');if(!t)return;grp=+t.dataset.g;renderKeys()});
$('kgrid').addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t)keyAction(t.dataset.k)});
function setMode(m){if(m===mode)return;if(mode==='txt')applyTxt();mode=m;$('mBlk').setAttribute('aria-pressed',m==='blk');$('mTxt').setAttribute('aria-pressed',m==='txt');
  $('list').hidden=m!=='blk';$('blkact').hidden=m!=='blk';$('keys').hidden=m!=='blk';$('txt').hidden=m!=='txt';if(m==='txt')$('txt').value=exportText(blocks());else renderList()}
function applyTxt(){const nb=importText($('txt').value);if(!nb.length)return;if(JSON.stringify(nb)!==JSON.stringify(blocks()))commit(nb,Math.min(sel,nb.length-1))}
$('mBlk').onclick=()=>setMode('blk');$('mTxt').onclick=()=>setMode('txt');
$('txt').addEventListener('blur',()=>{if(mode==='txt'){applyTxt()}});
let txtT=null;$('txt').addEventListener('input',()=>{clearTimeout(txtT);txtT=setTimeout(()=>{const nb=importText($('txt').value);if(nb.length){const p=cur();if(JSON.stringify(nb)!==JSON.stringify(p.blocks)){snapshot();p.blocks=nb;syncName(p);touch(p);runSim();renderChk();draw();$('pgmName').textContent=p.name}}},700)});
/* formulár – delegované udalosti */
$('scrim').addEventListener('click',e=>{
  if(e.target.id==='scrim'||e.target.closest('#shX')||e.target.closest('[data-close]')){hideSheet();return}
  if(sheetCb){sheetCb(e);return}
  if(!F)return;const t=e.target.closest('button');if(!t)return;
  if(t.id==='fOk'){okForm();return}
  if(t.id==='fCan'){hideSheet();return}
  if(t.id==='fDel'){const ed=F.edit;hideSheet();replaceRange(ed.a,ed.n,[]);sel=Math.max(0,ed.a-1);renderList();return}
  if(t.dataset.inc){readForm();const k=t.dataset.inc;F.vals[k]=Object.assign({},F.vals[k]||{});F.vals[k].inc=!F.vals[k].inc;t.setAttribute('aria-pressed',F.vals[k].inc);updPrev();return}
  if(t.dataset.pm){const el=$(t.dataset.pm);let v=el.value.trim();v=v.startsWith('-')?v.slice(1):(v.startsWith('+')?'-'+v.slice(1):'-'+v);el.value=v;updPrev();return}
  if(t.dataset.qb){const el=$(t.dataset.qb);let v=el.value.trim();const s=/^[+-]/.test(v)?v[0]:'';v=v.replace(/^[+-]/,'');v=/^Q/i.test(v)?v.replace(/^Q[LR]?/i,''):'Q'+v;el.value=s+v;el.focus();updPrev();return}
  if(t.dataset.seg){readForm();const k=t.dataset.seg;F.vals[k]=t.dataset.v;if(typeof F.spec.f==='function')drawForm();else{t.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===t));updPrev()}return}
  if(t.dataset.chk){readForm();const k=t.dataset.chk;const s=new Set(F.vals[k]||[]);s.has(t.dataset.v)?s.delete(t.dataset.v):s.add(t.dataset.v);F.vals[k]=['X','Y','Z'].filter(x=>s.has(x));t.setAttribute('aria-pressed',s.has(t.dataset.v));updPrev();return}
  if(t.dataset.fm){readForm();F.vals.F=F.vals.F===t.dataset.fm?'':t.dataset.fm;$('f_F').value='';drawForm();return}
  if(t.dataset.pnt){$('f_file').value=t.dataset.pnt+'.PNT';updPrev();return}
  if(t.dataset.tool){const tl=st.tools.find(x=>x.t===t.dataset.tool);$('f_T').value=tl.t;updPrev();return}
});
$('scrim').addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.ti!==undefined){st.tools[+el.dataset.ti][el.dataset.tk]=el.value;clearTimeout(el._t);el._t=setTimeout(toolsChanged,500);return}
  if(F){if(el.id==='f_F'&&el.value.trim()&&(F.vals.F==='MAX'||F.vals.F==='AUTO')){F.vals.F='';const b=$('shB').querySelector('[data-fm]');if(b)b.setAttribute('aria-pressed','false')}updPrev()}});
/* záložky */
function setTab(t){tab=t;document.querySelectorAll('.tabs [data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id===t));if(t==='sim'){resize();}if(t==='ed')scrollSel()}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)});
$('msgs').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;sel=+b.dataset.i;if(mode!=='blk')setMode('blk');if(window.matchMedia('(max-width:899px)').matches)setTab('ed');renderList();scrollSel();draw()});

/* ================= 3D zobrazenie ================= */
const cnv=$('cnv'),ctx=cnv.getContext('2d'),glc=$('gl');let W=0,H=0,DPR=1;
const V={yaw:-30,pitch:58,sc:1,ox:0,oy:0,cx:0,cy:0,cz:0,name:'iso'};
const VIEWS={iso:[-30,58],xy:[0,0],xz:[0,90],yz:[-90,90]};
let prog=1;let playing=false;
const LSb=(k,d)=>{try{const v=localStorage.getItem('tnc640:'+k);return v===null?d:v!=='0'}catch(e){return d}};
let showC=LSb('showC',true),showS=LSb('showS',true),showP=LSb('showP2',false),showR=LSb('showR',false);let colTool=LSb('colTool',true);
function P(p){const a=V.yaw*Math.PI/180,b=V.pitch*Math.PI/180;const x=p[0]-V.cx,y=p[1]-V.cy,z=p[2]-V.cz;
  const x1=x*Math.cos(a)-y*Math.sin(a),y1=x*Math.sin(a)+y*Math.cos(a);const ys=y1*Math.cos(b)+z*Math.sin(b);
  return[W/2+x1*V.sc+V.ox,H/2-ys*V.sc+V.oy]}
function bounds(){const mn=[Infinity,Infinity,Infinity],mx=[-Infinity,-Infinity,-Infinity];const add=p=>{for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],p[k]);mx[k]=Math.max(mx[k],p[k])}};
  if(sim&&sim.stock){add(sim.stock.min);add(sim.stock.max)}
  if(sim){const top=sim.stock?sim.stock.max[2]:Infinity;const sp=Math.max(10,sim.stock?(sim.stock.max[0]-sim.stock.min[0])*0.25:30);
    for(const mv of sim.moves){if(sim.stock&&!showR&&(mv.k==='r'||mv.k==='cr'))continue;for(const p of mv.dpts)add(mv.k==='r'||mv.k==='cr'?[p[0],p[1],Math.min(p[2],top+sp)]:p)}}
  if(!isFinite(mn[0])){add([0,0,0]);add([100,100,-20])}return[mn,mx]}
function autoYaw(){// na výšku orientovanom plátne otočiť dlhý obrobok tak, aby využil výšku
  if(V.name!=='iso'||V.manual||!sim||!sim.stock)return;const a=sim.stock,Lx=a.max[0]-a.min[0],Ly=a.max[1]-a.min[1];
  V.yaw=(H>W*1.15&&Lx>1.4*Ly)?-64:(H>W*1.15&&Ly>1.4*Lx)?-28:-30}
function fitView(){if(!W)return;autoYaw();const[mn,mx]=bounds();
  V.cx=(mn[0]+mx[0])/2;V.cy=(mn[1]+mx[1])/2;V.cz=(mn[2]+mx[2])/2;V.ox=0;V.oy=0;V.sc=1;
  let sx0=Infinity,sx1=-Infinity,sy0=Infinity,sy1=-Infinity;for(const x of[mn[0],mx[0]])for(const y of[mn[1],mx[1]])for(const z of[mn[2],mx[2]]){const p=P([x,y,z]);sx0=Math.min(sx0,p[0]);sx1=Math.max(sx1,p[0]);sy0=Math.min(sy0,p[1]);sy1=Math.max(sy1,p[1])}
  const mxm=Math.max(22,W*0.035),mym=Math.max(34,H*0.06);V.sc=Math.min((W-2*mxm)/Math.max(1e-6,sx1-sx0),(H-2*mym-30)/Math.max(1e-6,sy1-sy0));if(!isFinite(V.sc)||V.sc<=0)V.sc=1;V.oy=8;draw()}
function setView(n){V.name=n;V.manual=false;[V.yaw,V.pitch]=VIEWS[n];document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===n));fitView()}
function css(n){return getComputedStyle($('cv')).getPropertyValue(n).trim()}
function isDark(){return true} // 3D plátno má vždy tmavé pozadie (obrobok sa na ňom lepšie odlíši)
function resize(){const r=$('cv').getBoundingClientRect();if(!r.width||!r.height)return;DPR=Math.min(2,window.devicePixelRatio||1);const first=!W;W=r.width;H=r.height;cnv.width=W*DPR;cnv.height=H*DPR;if(G.r)G.r.setSize(W,H,false);if(first)fitView();else draw()}
const ro=new ResizeObserver(()=>resize());ro.observe($('cv'));
let drawReq=0;
function draw(){if(drawReq)return;drawReq=requestAnimationFrame(()=>{drawReq=0;paint()})}

/* --- WebGL scéna (three.js, ak je k dispozícii) --- */
const G={r:null,ok:false};
// paleta hĺbky: od povrchu (svetlá) po dno (tmavá)
const TOOLC=[[0.12,0.88,0.95],[1,0.58,0.1],[0.22,0.8,0.36],[0.72,0.3,0.96],[0.92,0.2,0.22],[0.96,0.85,0.2],[1,0.45,0.72],[0.3,0.52,1]];
const DEPTH=[[0xff,0xe0,0x8a],[0xf0,0x93,0x4a],[0xb0,0x44,0x6c],[0x4d,0x27,0x74]];
function depthRGB(t,o,k){t=Math.max(0,Math.min(1,t))*(DEPTH.length-1);const i=Math.min(DEPTH.length-2,Math.floor(t)),f=t-i;const a=DEPTH[i],b=DEPTH[i+1];
  o[k]=(a[0]+(b[0]-a[0])*f)/255;o[k+1]=(a[1]+(b[1]-a[1])*f)/255;o[k+2]=(a[2]+(b[2]-a[2])*f)/255}
function loadThree(){if(window.THREE){initGL();return}
  // najprv lokálna kópia (GitHub Pages, offline), potom CDN
  const src=['lib/three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
  const next=i=>{if(i>=src.length||window.THREE){if(window.THREE)initGL();return}const s=document.createElement('script');s.src=src[i];s.onload=()=>window.THREE?initGL():next(i+1);s.onerror=()=>{s.remove();next(i+1)};document.head.appendChild(s)};next(0)}
if('serviceWorker' in navigator&&!window.claude&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
function initGL(){const T=window.THREE;if(!T||G.ok)return;
  try{G.r=new T.WebGLRenderer({canvas:glc,antialias:true,alpha:true,preserveDrawingBuffer:false})}catch(e){G.r=null;return}
  if(!G.r.getContext()){G.r=null;return}
  G.r.setPixelRatio(DPR);G.r.setClearColor(0x000000,0);if(W)G.r.setSize(W,H,false);
  G.scene=new T.Scene();G.cam=new T.OrthographicCamera(-1,1,1,-1,1,40000);G.scene.add(G.cam);
  G.hemi=new T.HemisphereLight(0xffffff,0x5a5e6a,0.8);G.scene.add(G.hemi);
  G.key=new T.DirectionalLight(0xffffff,0.55);G.key.position.set(-0.45,0.75,1);G.cam.add(G.key);G.key.target.position.set(0,0,-1);G.cam.add(G.key.target);
  G.fill=new T.DirectionalLight(0xffffff,0.18);G.fill.position.set(0.6,-0.3,0.4);G.cam.add(G.fill);G.fill.target.position.set(0,0,-1);G.cam.add(G.fill.target);
  G.root=new T.Group();G.scene.add(G.root);
  // nástroj
  G.tool=new T.Group();
  G.mCut=new T.MeshStandardMaterial({color:0xc9ced6,roughness:0.35,metalness:0.35});
  G.mHold=new T.MeshStandardMaterial({color:0x5d6577,roughness:0.45,metalness:0.3});
  const cyl=(r1,r2,h,m)=>{const g=new T.CylinderGeometry(r2,r1,h,32);g.rotateX(Math.PI/2);g.translate(0,0,h/2);return new T.Mesh(g,m)};
  G.cut=cyl(1,1,1,G.mCut);G.hold=cyl(1,1,1,G.mHold);G.cone=cyl(1,1,1,G.mHold);G.tool.add(G.cut,G.hold,G.cone);G.tool.visible=false;G.scene.add(G.tool);
  G.ok=true;G.sim=null;glc.hidden=false;draw()}
function camSync(){const T=window.THREE;const a=V.yaw*Math.PI/180,b=V.pitch*Math.PI/180;
  const R=[Math.cos(a),-Math.sin(a),0],U=[Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b)],D=[-Math.sin(a)*Math.sin(b),-Math.cos(a)*Math.sin(b),Math.cos(b)];
  const tx=V.cx-R[0]*V.ox/V.sc+U[0]*V.oy/V.sc,ty=V.cy-R[1]*V.ox/V.sc+U[1]*V.oy/V.sc,tz=V.cz-R[2]*V.ox/V.sc+U[2]*V.oy/V.sc;
  const c=G.cam;c.left=-W/2/V.sc;c.right=W/2/V.sc;c.top=H/2/V.sc;c.bottom=-H/2/V.sc;const far=20000;
  c.position.set(tx+D[0]*far,ty+D[1]*far,tz+D[2]*far);c.up.set(U[0],U[1],U[2]);c.lookAt(tx,ty,tz);c.near=1;c.far=2*far;c.updateProjectionMatrix()}
// výšková mapa polotovaru
function buildScene(){const T=window.THREE;G.sim=sim;
  while(G.root.children.length){const o=G.root.children.pop();if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()}
  G.hm=null;const dark=isDark();G.dark=dark;
  const[mn,mx]=bounds();
  // mriežka pod obrobkom
  const s=sim.stock;const z0=s?s.min[2]:mn[2];
  const span=Math.max(mx[0]-mn[0],mx[1]-mn[1],20);const step=[1,2,5,10,20,50,100,200].find(v=>span/v<=14)||500;
  const gx0=Math.floor((mn[0]-span*0.06)/step)*step,gx1=Math.ceil((mx[0]+span*0.06)/step)*step,gy0=Math.floor((mn[1]-span*0.06)/step)*step,gy1=Math.ceil((mx[1]+span*0.06)/step)*step;
  const gp=[];for(let x=gx0;x<=gx1+1e-9;x+=step)gp.push(x,gy0,z0-0.6,x,gy1,z0-0.6);for(let y=gy0;y<=gy1+1e-9;y+=step)gp.push(gx0,y,z0-0.6,gx1,y,z0-0.6);
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gp,3));
  G.grid=new T.LineSegments(gg,new T.LineBasicMaterial({color:0x2a2c33,depthTest:false,depthWrite:false}));G.grid.renderOrder=-1;G.root.add(G.grid);G.gridStep=step;
  if(!s)return;
  const Lx=s.max[0]-s.min[0],Ly=s.max[1]-s.min[1],Lz=s.max[2]-s.min[2];if(Lx<=0||Ly<=0||Lz<=0)return;
  const mob=window.matchMedia('(max-width:899px)').matches;let rmin=Infinity;for(const mv of sim.moves)if(mv.R>0&&mv.k!=='r'&&mv.dpts.some(p=>p[2]<s.max[2]))rmin=Math.min(rmin,mv.R);
  // rozlíšenie: základ 150/230 buniek, pre malé nástroje jemnejšie (bunka ≤ R/1.3), strop 300/420
  const base=mob?360:480,cap=mob?600:800;const N=Math.round(Math.max(base,Math.min(cap,isFinite(rmin)?Math.max(Lx,Ly)/(rmin/1.3):base)));const h=Math.max(Lx,Ly)/N;
  const nx=Math.max(2,Math.round(Lx/h)),ny=Math.max(2,Math.round(Ly/h));
  const hm={nx,ny,x0:s.min[0],y0:s.min[1],hx:Lx/nx,hy:Ly/ny,top:s.max[2],bot:s.min[2],z:new Float32Array((nx+1)*(ny+1)).fill(s.max[2]),own:new Uint8Array((nx+1)*(ny+1)),oid:0,mi:0,lim:-1,d:null};
  G.toolIdx={};G.toolList=[];for(const t of sim.tools){const k=String(t.id);if(G.toolIdx[k]===undefined){G.toolList.push(t);G.toolIdx[k]=G.toolList.length}}
  const nv=(nx+1)*(ny+1);const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3);
  hm.stockC=[0.70,0.71,0.77];hm.ao=true;const cs=Math.min(hm.hx,hm.hy);hm.r1=Math.max(1,Math.round(6/cs));hm.r2=Math.max(hm.r1+1,Math.round(15/cs));
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=j*(nx+1)+i;pos[k*3]=hm.x0+i*hm.hx;pos[k*3+1]=hm.y0+j*hm.hy;pos[k*3+2]=hm.top;nor[k*3+2]=1;col[k*3]=hm.stockC[0];col[k*3+1]=hm.stockC[1];col[k*3+2]=hm.stockC[2]}
  const idx=new (nv>65535?Uint32Array:Uint16Array)(nx*ny*6);let q=0;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;idx[q++]=a;idx[q++]=b;idx[q++]=d;idx[q++]=a;idx[q++]=d;idx[q++]=c}
  const g=new T.BufferGeometry();g.setIndex(new T.BufferAttribute(idx,1));
  hm.pA=new T.BufferAttribute(pos,3);hm.nA=new T.BufferAttribute(nor,3);hm.cA=new T.BufferAttribute(col,3);[hm.pA,hm.nA,hm.cA].forEach(a=>a.setUsage(T.DynamicDrawUsage));
  g.setAttribute('position',hm.pA);g.setAttribute('normal',hm.nA);g.setAttribute('color',hm.cA);
  hm.mat=new T.MeshStandardMaterial({vertexColors:true,roughness:0.85,metalness:0,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
  hm.mesh=new T.Mesh(g,hm.mat);hm.mesh.frustumCulled=false;G.root.add(hm.mesh);
  // bočné steny (4 pásy)
  hm.sides=[];const sm=new T.MeshStandardMaterial({color:0x5c5f6b,roughness:0.8,metalness:0});
  const side=(cnt,nrm,pt)=>{const p=new Float32Array(cnt*2*3),n=new Float32Array(cnt*2*3);const ix=[];
    for(let k=0;k<cnt;k++){for(const r of[0,1]){n.set(nrm,(k*2+r)*3)}if(k<cnt-1){const a=k*2,b=a+1,c=a+2,d=a+3;ix.push(a,d,c,a,b,d)}}
    const gg=new T.BufferGeometry();const pa=new T.BufferAttribute(p,3);pa.setUsage(T.DynamicDrawUsage);gg.setAttribute('position',pa);gg.setAttribute('normal',new T.BufferAttribute(n,3));gg.setIndex(ix);
    const m=new T.Mesh(gg,sm);m.frustumCulled=false;G.root.add(m);hm.sides.push({pa,cnt,pt})};
  // pt(k) -> index vrcholu na okraji, poradie tak, aby trojuholníky smerovali von
  side(nx+1,[0,-1,0],k=>k);                       // y=min
  side(ny+1,[1,0,0],k=>k*(nx+1)+nx);              // x=max
  side(nx+1,[0,1,0],k=>ny*(nx+1)+(nx-k));         // y=max
  side(ny+1,[-1,0,0],k=>(ny-k)*(nx+1));           // x=min
  // hrany polotovaru (spodok + zvislé)
  const e=[],a=s.min,b=s.max;const C=[[a[0],a[1]],[b[0],a[1]],[b[0],b[1]],[a[0],b[1]]];
  for(let k=0;k<4;k++){const p=C[k],n=C[(k+1)%4];e.push(p[0],p[1],a[2],n[0],n[1],a[2],p[0],p[1],a[2],p[0],p[1],b[2])}
  const eg=new T.BufferGeometry();eg.setAttribute('position',new T.Float32BufferAttribute(e,3));
  hm.edges=new T.LineSegments(eg,new T.LineBasicMaterial({color:dark?0x9aa3ba:0x7a8299,transparent:true,opacity:0.55}));G.root.add(hm.edges);
  G.hm=hm;hmFull();}
function hmFull(){const hm=G.hm;hm.d=[0,hm.nx,0,hm.ny];hmFlush()}
function hmDirty(i0,i1,j0,j1){const hm=G.hm;if(!hm.d)hm.d=[i0,i1,j0,j1];else{hm.d[0]=Math.min(hm.d[0],i0);hm.d[1]=Math.max(hm.d[1],i1);hm.d[2]=Math.min(hm.d[2],j0);hm.d[3]=Math.max(hm.d[3],j1)}}
function stampSeg(a,b,R,R2,cn){const d=hmStamp(G.hm,a,b,R,R2,cn);if(d)hmDirty(d[0],d[1],d[2],d[3])}
function stampPts(D,R,f,R2,cn){// f = podiel dĺžky (0..1)
  let L=0;for(let k=1;k<D.length;k++)L+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1],D[k][2]-D[k-1][2]);let rem=f>=1?Infinity:L*f;
  const maxL=Math.max(3*R,4*G.hm.hx);
  for(let k=1;k<D.length&&rem>0;k++){let a=D[k-1],b=D[k];const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    if(l>rem){const t=rem/l;b=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}rem-=l;
    const ll=Math.min(l,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));const n=Math.max(1,Math.ceil(ll/maxL));
    for(let s=0;s<n;s++){const t0=s/n,t1=(s+1)/n;stampSeg([a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0,a[2]+(b[2]-a[2])*t0],[a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1,a[2]+(b[2]-a[2])*t1],R,R2,cn)}}}
function hmAdvance(lim){const hm=G.hm;if(lim<hm.lim-1e-9){hm.z.fill(hm.top);hm.own.fill(0);hm.mi=0;hmFull()}
  const M=sim.moves;while(hm.mi<M.length&&M[hm.mi].a+(M[hm.mi].len||0)<=lim+1e-9){const mv=M[hm.mi];if(mv.R>0&&!mv.probe){hm.oid=G.toolIdx[String(mv.tool)]||0;stampPts(mv.dpts,mv.R,1,mv.R2,mv.cone)}hm.mi++}
  if(hm.mi<M.length&&M[hm.mi].a<lim){const mv=M[hm.mi];if(mv.R>0&&mv.len&&!mv.probe){hm.oid=G.toolIdx[String(mv.tool)]||0;stampPts(mv.dpts,mv.R,(lim-mv.a)/mv.len,mv.R2,mv.cone)}}
  hm.lim=lim;if(hm.d)hmFlush()}
function hmFlush(){const hm=G.hm;const[i0,i1,j0,j1]=hm.d;hm.d=null;const nx=hm.nx,ny=hm.ny,nx1=nx+1,Z=hm.z,pos=hm.pA.array,nor=hm.nA.array,col=hm.cA.array;
  const mg=hm.r2+1;const a0=Math.max(0,i0-mg),a1=Math.min(nx,i1+mg),b0=Math.max(0,j0-mg),b1=Math.min(ny,j1+mg);const span=Math.max(1e-6,hm.top-hm.bot),sc=hm.stockC;
  // ambient occlusion z výškovej mapy: čím vyššie okolie nad bodom (jamy, steny), tým tmavšie
  const DR=[[1,0],[.7071,.7071],[0,1],[-.7071,.7071],[-1,0],[-.7071,-.7071],[0,-1],[.7071,-.7071]],cs=Math.min(hm.hx,hm.hy);
  for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const k=j*nx1+i,z=Z[k];pos[k*3+2]=z;
    const zl=Z[j*nx1+Math.max(0,i-1)],zr=Z[j*nx1+Math.min(nx,i+1)],zd=Z[Math.max(0,j-1)*nx1+i],zu=Z[Math.min(ny,j+1)*nx1+i];
    const gx=(zr-zl)/(hm.hx*((i>0&&i<nx)?2:1)),gy=(zu-zd)/(hm.hy*((j>0&&j<ny)?2:1));let gxs=gx,gys=gy;
    if(Math.hypot(gx,gy)>1.2){// strmá stena: sklon z širšieho okolia (±2 bunky), aby tieňovanie po stene nekmitalo
      const g=(ii,jj)=>Z[Math.max(0,Math.min(ny,jj))*nx1+Math.max(0,Math.min(nx,ii))];
      gxs=(g(i+2,j)+g(i+2,j-1)+g(i+2,j+1)-g(i-2,j)-g(i-2,j-1)-g(i-2,j+1))/(12*hm.hx);gys=(g(i,j+2)+g(i-1,j+2)+g(i+1,j+2)-g(i,j-2)-g(i-1,j-2)-g(i+1,j-2))/(12*hm.hy)}
    const il=1/Math.hypot(gxs,gys,1);nor[k*3]=-gxs*il;nor[k*3+1]=-gys*il;nor[k*3+2]=il;
    let oc=0,n=0;const steep=Math.hypot(gx,gy)>1.2;
    if(z<hm.top-1e-4&&!steep){for(const r of[hm.r1,hm.r2]){for(const d of DR){const ii=Math.max(0,Math.min(nx,Math.round(i+d[0]*r))),jj=Math.max(0,Math.min(ny,Math.round(j+d[1]*r)));const e=(Z[jj*nx1+ii]-z)/(r*cs*1.1);oc+=e<=0?0:e>=1?1:e;n++}}oc/=n}
    const m=1-0.5*oc;
    // stena (výškový rozdiel k susedovi > 3 mm): jednotná farba po celej výške, aby sa po úzkych dlhých trojuholníkoch netvorili pruhy
    let dmx=0,bz=z,bk=k;for(const q of[j*nx1+Math.max(0,i-1),j*nx1+Math.min(nx,i+1),Math.max(0,j-1)*nx1+i,Math.min(ny,j+1)*nx1+i]){const dz=Math.abs(Z[q]-z);if(dz>dmx)dmx=dz;if(Z[q]<bz){bz=Z[q];bk=q}}
    if(dmx>6){if(colTool){const tc=TOOLC[((hm.own[bk]||1)-1)%TOOLC.length];col[k*3]=tc[0]*.7;col[k*3+1]=tc[1]*.7;col[k*3+2]=tc[2]*.7}else{depthRGB(0.06+0.94*(hm.top-bz)/span,col,k*3);col[k*3]*=.7;col[k*3+1]*=.7;col[k*3+2]*=.7}}
    else if(z>=hm.top-1e-4){col[k*3]=sc[0];col[k*3+1]=sc[1];col[k*3+2]=sc[2]}
    else if(colTool){const tc=TOOLC[((hm.own[k]||1)-1)%TOOLC.length];const dk=m*(1-0.22*(hm.top-z)/span);col[k*3]=tc[0]*dk;col[k*3+1]=tc[1]*dk;col[k*3+2]=tc[2]*dk}
    else{depthRGB(0.06+0.94*(hm.top-z)/span,col,k*3);col[k*3]*=m;col[k*3+1]*=m;col[k*3+2]*=m}}
  for(const A of[hm.pA,hm.nA,hm.cA]){A.updateRange.offset=b0*nx1*3;A.updateRange.count=(b1-b0+1)*nx1*3;A.needsUpdate=true}
  for(const sd of hm.sides){const p=sd.pa.array;for(let k=0;k<sd.cnt;k++){const v=sd.pt(k);const x=pos[v*3],y=pos[v*3+1];p.set([x,y,Z[v]],k*6);p.set([x,y,hm.bot],k*6+3)}sd.pa.needsUpdate=true}}
// poloha nástroja v čase
function tipAt(lim){if(!sim||!sim.moves.length)return null;let mv=null;for(const m of sim.moves){if(m.a>lim)break;mv=m}if(!mv)return null;
  const f=mv.len?Math.min(1,(lim-mv.a)/mv.len):1;return{mv,p:alongPt(mv.dpts,f),q:alongPt(showC?mv.dpts:mv.pts,f)}}
function alongPt(D,f){let L=0;for(let k=1;k<D.length;k++)L+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1],D[k][2]-D[k-1][2]);let rem=L*f;
  for(let k=1;k<D.length;k++){const a=D[k-1],b=D[k];const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(l>=rem&&l>0){const t=rem/l;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}rem-=l}return D[D.length-1]}
function renderGL(tip){if(!G.ok)return false;if(G.sim!==sim||G.dark!==isDark())buildScene();
  if(G.hm){G.root.children.forEach(o=>{if(o!==G.grid)o.visible=showS});if(showS)hmAdvance(prog*sim.total)}
  if(tip&&prog<1){const R=tip.mv.R>0?tip.mv.R:2;const L=Math.max(4*R,12),hh=Math.max(1.6*R,8),hr=Math.max(1.8*R,R+3);
    const cn=tip.mv.probe?0:(tip.mv.cone||0),R2=tip.mv.probe?R:Math.max(0,Math.min(tip.mv.R2||0,R)),key=R+'/'+R2+'/'+cn;
    if(G.toolK!==key){G.toolK=key;const T=window.THREE;
      // profil frézy (rotačné teleso): ploché čelo, zaoblenie R2, valec
      const pr=[new T.Vector2(0,0)],rc=cn?R:R-R2;if(!cn&&rc>0)pr.push(new T.Vector2(rc,0));
      if(cn)pr.push(new T.Vector2(R,Math.min(R*cn,L*0.9)));else if(R2>0)for(let k=1;k<=10;k++){const a=k/10*Math.PI/2;pr.push(new T.Vector2(rc+R2*Math.sin(a),R2-R2*Math.cos(a)))}
      pr.push(new T.Vector2(R,L),new T.Vector2(0,L));
      const lg=new T.LatheGeometry(pr,40);lg.rotateX(Math.PI/2);lg.computeVertexNormals();G.cut.geometry.dispose();G.cut.geometry=lg;G.cut.scale.set(1,1,1);
      G.cone.geometry.dispose();const cg=new T.CylinderGeometry(hr,R*1.05,hr*0.6,32);cg.rotateX(Math.PI/2);cg.translate(0,0,L+hr*0.3);G.cone.geometry=cg}
    G.hold.scale.set(hr,hr,hh);G.hold.position.set(0,0,L+hr*0.6);G.tool.position.set(tip.p[0],tip.p[1],tip.p[2]);G.tool.visible=true}else G.tool.visible=false;
  camSync();G.r.render(G.scene,G.cam);return true}

/* --- 2D vrstva: dráhy, výber, kóty, osi --- */
function paint(){
  if(!W||!sim||!$('cv').offsetWidth)return;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
  const col={feed:css('--feed'),rap:css('--rap'),cyc:css('--cyc'),acc:css('--acc'),ink:css('--ink'),line:css('--line'),mut:css('--mut'),pale:css('--pale'),bg:css('--bg'),prb:css('--prb')};
  const lim=prog*sim.total;const tip=tipAt(lim);const gl=renderGL(tip);const solid=gl&&showS&&G.hm;
  // bez WebGL: obrys polotovaru
  if(!gl&&sim.stock){const a=sim.stock.min,b=sim.stock.max;const c=[[a[0],a[1],a[2]],[b[0],a[1],a[2]],[b[0],b[1],a[2]],[a[0],b[1],a[2]],[a[0],a[1],b[2]],[b[0],a[1],b[2]],[b[0],b[1],b[2]],[a[0],b[1],b[2]]].map(P);
    ctx.fillStyle=col.pale;ctx.globalAlpha=.6;ctx.beginPath();[4,5,6,7].forEach((k,j)=>j?ctx.lineTo(...c[k]):ctx.moveTo(...c[k]));ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle=col.mut;ctx.lineWidth=1;ctx.setLineDash([]);ctx.beginPath();for(const[i,j]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]){ctx.moveTo(...c[i]);ctx.lineTo(...c[j])}ctx.stroke()}
  // nulový bod (symbol)
  {const o=P([0,0,0]);if(o[0]>-20&&o[0]<W+20&&o[1]>-20&&o[1]<H+20){const r=6;ctx.lineWidth=1.4;ctx.strokeStyle=col.ink;ctx.fillStyle=col.bg;ctx.beginPath();ctx.arc(o[0],o[1],r,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=col.ink;ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.arc(o[0],o[1],r,-Math.PI/2,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.arc(o[0],o[1],r,Math.PI/2,Math.PI);ctx.closePath();ctx.fill()}}
  // dráhy
  const styl=k=>{ctx.globalAlpha=1;if(k==='p'){ctx.strokeStyle=col.prb;ctx.setLineDash([]);ctx.lineWidth=2.4}else if(k==='pr'){ctx.strokeStyle=col.prb;ctx.setLineDash([3,3]);ctx.lineWidth=1;ctx.globalAlpha=.8}else if(k==='r'){ctx.strokeStyle=col.rap;ctx.setLineDash([5,4]);ctx.lineWidth=1;if(solid)ctx.globalAlpha=.6}else if(k==='cr'){ctx.strokeStyle=col.cyc;ctx.setLineDash([4,4]);ctx.lineWidth=1;ctx.globalAlpha=.55}else if(k==='c'){ctx.strokeStyle=col.cyc;ctx.setLineDash([]);ctx.lineWidth=solid?.9:1.4;if(solid)ctx.globalAlpha=.4}else{ctx.strokeStyle=col.feed;ctx.setLineDash([]);ctx.lineWidth=solid?1.2:1.8;if(solid)ctx.globalAlpha=.7}};
  const partial=(D,f)=>{ctx.beginPath();if(f>=1){D.forEach((p,k)=>{const q=P(p);k?ctx.lineTo(...q):ctx.moveTo(...q)});return}
    let L=0;for(let k=1;k<D.length;k++)L+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1],D[k][2]-D[k-1][2]);let rem=L*f;ctx.moveTo(...P(D[0]));
    for(let k=1;k<D.length;k++){const a=D[k-1],b=D[k];const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(l>=rem){const t=l?rem/l:1;ctx.lineTo(...P([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]));return}rem-=l;ctx.lineTo(...P(b))}};
  if(showP){
    if(showC){ctx.strokeStyle=col.mut;ctx.lineWidth=1;ctx.setLineDash([2,3]);ctx.globalAlpha=.8;
      for(const mv of sim.moves){if(mv.a>lim)break;if(!mv.cpts)continue;partial(mv.pts,mv.len?Math.min(1,(lim-mv.a)/mv.len):1);ctx.stroke()}ctx.globalAlpha=1;ctx.setLineDash([])}
    for(const mv of sim.moves){if(mv.a>lim)break;if(!showR&&(mv.k==='r'||mv.k==='cr'))continue;styl(mv.k);partial(showC?mv.dpts:mv.pts,mv.len?Math.min(1,(lim-mv.a)/mv.len):1);ctx.stroke()}
    ctx.globalAlpha=1;ctx.setLineDash([])}
  // vybraný blok (s halo)
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const[w,c]of[[6,col.bg],[3,col.acc]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=w>3?.85:1;
    for(const mv of sim.moves){if(mv.i!==sel)continue;ctx.beginPath();(showC?mv.dpts:mv.pts).forEach((p,k)=>{const q=P(p);k?ctx.lineTo(...q):ctx.moveTo(...q)});ctx.stroke()}}
  ctx.globalAlpha=1;ctx.lineCap='butt';
  // kóty polotovaru
  if(sim.stock)dims(col);
  // nástroj
  if(tip){const p=tip.q;
    if(!gl&&prog<1){const R=tip.mv.R||3;ctx.strokeStyle=col.ink;ctx.lineWidth=1.2;const ring=z=>{ctx.beginPath();for(let k=0;k<=24;k++){const a=k/24*2*Math.PI;const q=P([tip.p[0]+R*Math.cos(a),tip.p[1]+R*Math.sin(a),z]);k?ctx.lineTo(...q):ctx.moveTo(...q)}ctx.stroke()};ring(tip.p[2]);ring(tip.p[2]+R*4)}
    if(prog<1){const tp=P(p);ctx.fillStyle=col.acc;ctx.strokeStyle=col.bg;ctx.lineWidth=2;ctx.beginPath();ctx.arc(tp[0],tp[1],4,0,7);ctx.fill();ctx.stroke();
      $('now').textContent='N'+tip.mv.i+'  '+(blocks()[tip.mv.i]||'').split('\n')[0]+'   X'+fnum(p[0])+' Y'+fnum(p[1])+' Z'+fnum(p[2]);hiRun(tip.mv.i)}else{$('now').textContent='';hiRun(-1)}}
  else{$('now').textContent=sim.moves.length?'':'Žiadne dráhy na zobrazenie – pridajte TOOL CALL a pohyby.';}
  triad(col);if(solid){if(colTool)toolLegend(col);else depthBar(col)}
  {const lg=document.querySelector('.cv .lg');if(lg)lg.hidden=!(showP||showR||!solid)}
}
function pill(t,x,y,col,al){ctx.font='600 11px "JetBrains Mono",monospace';const w=ctx.measureText(t).width+10;ctx.textBaseline='middle';
  ctx.fillStyle=col.bg;ctx.globalAlpha=.88;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-w/2,y-9,w,18,5):ctx.rect(x-w/2,y-9,w,18);ctx.fill();ctx.globalAlpha=1;
  ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=col.ink;ctx.textAlign='center';ctx.fillText(t,x,y+.5);ctx.textAlign='left';ctx.textBaseline='alphabetic'}
function dims(col){const a=sim.stock.min,b=sim.stock.max;const cx=P([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]);
  const edges=[];const X=[a[0],b[0]],Y=[a[1],b[1]],Z=[a[2],b[2]];
  for(const y of Y)for(const z of Z)edges.push({ax:0,p:[a[0],y,z],q:[b[0],y,z],L:b[0]-a[0]});
  for(const x of X)for(const z of Z)edges.push({ax:1,p:[x,a[1],z],q:[x,b[1],z],L:b[1]-a[1]});
  for(const x of X)for(const y of Y)edges.push({ax:2,p:[x,y,a[2]],q:[x,y,b[2]],L:b[2]-a[2]});
  const name=['X','Y','Z'];
  for(const ax of[0,1,2]){let best=null,bs=-Infinity;
    for(const e of edges){if(e.ax!==ax)continue;const p=P(e.p),q=P(e.q);const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];const len=Math.hypot(q[0]-p[0],q[1]-p[1]);if(len<34)continue;
      // vonkajšia hrana: najďalej od stredu, preferuj dole/vľavo
      const s=Math.hypot(m[0]-cx[0],m[1]-cx[1])+(ax===2?-(m[0]-cx[0])*0.6:(m[1]-cx[1])*0.6);if(s>bs){bs=s;best={m,p,q}}}
    if(!best)continue;let dx=best.m[0]-cx[0],dy=best.m[1]-cx[1];const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
    const x=best.m[0]+dx*16,y=best.m[1]+dy*16;if(x<20||x>W-20||y<14||y>H-14)continue;pill(name[ax]+' '+fnum(edges.find(e=>e.ax===ax).L).replace(/^\+/,''),x,y,col)}}
function triad(col){const ox=W-38,oy=H-(($('now').textContent)?64:38);const a=V.yaw*Math.PI/180,b=V.pitch*Math.PI/180;
  const pr=v=>{const x1=v[0]*Math.cos(a)-v[1]*Math.sin(a),y1=v[0]*Math.sin(a)+v[1]*Math.cos(a);return[x1,-(y1*Math.cos(b)+v[2]*Math.sin(b))]};
  const ax=[['X',[1,0,0],'#e0182d'],['Y',[0,1,0],'#13a05a'],['Z',[0,0,1],col.feed]];
  ctx.fillStyle=col.bg;ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(ox,oy,30,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();
  ctx.font='700 11px Inter,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineCap='round';
  const L=19;ax.map(([n,v,c])=>{const d=pr(v);return{n,c,d,z:Math.hypot(d[0],d[1])}}).sort((p,q)=>q.d[1]-p.d[1]).forEach(o=>{
    if(o.z<0.15){ctx.fillStyle=o.c;ctx.beginPath();ctx.arc(ox,oy,3.5,0,7);ctx.fill();ctx.fillText(o.n,ox+9,oy-8);return}
    ctx.strokeStyle=o.c;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox+o.d[0]*L,oy+o.d[1]*L);ctx.stroke();ctx.fillStyle=o.c;ctx.fillText(o.n,ox+o.d[0]*(L+8),oy+o.d[1]*(L+8))});
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.lineCap='butt'}
function toolLegend(col){const L=G.toolList;if(!L||!L.length||H<300)return;const row=17,pw=Math.min(W-16,Math.max(...L.map(t=>('T'+t.id+(t.name?'  '+t.name:'')).length))*7.2+44),ph=L.length*row+30;
  const x=8,y=H-ph-($('now').textContent?44:10);ctx.fillStyle=col.bg;ctx.globalAlpha=.82;ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,pw,ph,8):ctx.rect(x,y,pw,ph);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();
  ctx.font='600 10px "JetBrains Mono",monospace';ctx.fillStyle=col.mut;ctx.textBaseline='middle';ctx.fillText('NÁSTROJE',x+10,y+13);ctx.font='600 11px "JetBrains Mono",monospace';
  L.forEach((t,k)=>{const tc=TOOLC[k%TOOLC.length];const yy=y+30+k*row-2;ctx.fillStyle='rgb('+tc.map(v=>Math.round(v*255)).join(',')+')';ctx.beginPath();ctx.arc(x+16,yy,5,0,7);ctx.fill();ctx.fillStyle=col.ink;ctx.fillText('T'+t.id+(t.name?'  '+t.name:''),x+28,yy+.5)});ctx.textBaseline='alphabetic'}
function depthBar(col){const hm=G.hm;const x=W-22,y0=46,h=Math.min(110,H*0.3);if(H<260)return;
  const g=ctx.createLinearGradient(0,y0,0,y0+h);DEPTH.forEach((c,k)=>g.addColorStop(k/(DEPTH.length-1),'rgb('+c.join(',')+')'));
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y0,10,h,4):ctx.rect(x,y0,10,h);ctx.fill();ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();
  let zmin=hm.top;for(let k=0;k<hm.z.length;k++)if(hm.z[k]<zmin)zmin=hm.z[k];
  ctx.font='600 10px "JetBrains Mono",monospace';ctx.textAlign='right';ctx.fillStyle=col.mut;
  ctx.fillText('Z'+fnum(hm.top),x-4,y0+8);ctx.fillText('Z'+fnum(hm.bot),x-4,y0+h);
  if(zmin<hm.top-1e-3&&zmin>hm.bot+1e-3){const yy=y0+h*(hm.top-zmin)/(hm.top-hm.bot);ctx.fillStyle=col.ink;ctx.fillText('▸'+fnum(Math.round(zmin*10)/10),x-4,yy+3)}
  ctx.textAlign='left'}
let runI=-1;function hiRun(i){if(i===runI)return;const L=$('list');const o=L.querySelector('.row.run');if(o)o.classList.remove('run');runI=i;if(i>=0){const r=L.querySelector('.row[data-i="'+i+'"]');if(r){r.classList.add('run');if(playing&&!window.matchMedia('(max-width:899px)').matches)r.scrollIntoView({block:'nearest'})}}}
/* ovládanie */
const ptrs=new Map();let pinch=null,dragged=false,downAt=null;
cnv.addEventListener('pointerdown',e=>{cnv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.offsetX,e.offsetY]);dragged=false;downAt=[e.offsetX,e.offsetY];if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}}});
cnv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const pr=ptrs.get(e.pointerId);const dx=e.offsetX-pr[0],dy=e.offsetY-pr[1];ptrs.set(e.pointerId,[e.offsetX,e.offsetY]);
  if(downAt&&Math.hypot(e.offsetX-downAt[0],e.offsetY-downAt[1])>5)dragged=true;
  if(ptrs.size===2&&pinch){const[a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];zoomAt(d/pinch.d,m[0],m[1]);V.ox+=m[0]-pinch.m[0];V.oy+=m[1]-pinch.m[1];pinch={d,m};draw();return}
  if(ptrs.size===1){if(V.name==='iso'&&!e.shiftKey&&e.button!==1){V.manual=true;V.yaw-=dx*0.45;V.pitch=Math.max(0,Math.min(90,V.pitch+dy*0.45))}else{V.ox+=dx;V.oy+=dy}draw()}});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!dragged&&downAt&&ptrs.size===0)pick(downAt[0],downAt[1]);downAt=null};
cnv.addEventListener('pointerup',up);cnv.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);pinch=null;downAt=null});
cnv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*0.0015),e.offsetX,e.offsetY);draw()},{passive:false});
cnv.addEventListener('dblclick',()=>fitView());
function zoomAt(f,x,y){const ns=Math.max(0.01,Math.min(500,V.sc*f));f=ns/V.sc;V.ox=(V.ox-(x-W/2))*f+(x-W/2);V.oy=(V.oy-(y-H/2))*f+(y-H/2);V.sc=ns}
function pick(x,y){if(!sim)return;let best=null,bd=14;const lim=prog*sim.total;
  for(const mv of sim.moves){if(mv.a>lim)break;if(!showR&&(mv.k==='r'||mv.k==='cr'))continue;const D=showC?mv.dpts:mv.pts;for(let k=1;k<D.length;k++){const a=P(D[k-1]),b=P(D[k]);const d=segD(x,y,a,b);if(d<bd){bd=d;best=mv}}}
  if(best){sel=best.i;renderList();scrollSel();draw();toast('N'+best.i+': '+(blocks()[best.i]||'').split('\n')[0])}}
function segD(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];const l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
$('views').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)setView(b.dataset.v)});
$('fit').onclick=fitView;
function clrLabel(){$('clr').textContent='Farba: '+(colTool?'nástroj':'hĺbka')}clrLabel();
$('clr').onclick=()=>{colTool=!colTool;try{localStorage.setItem('tnc640:colTool',colTool?'1':'0')}catch(e){}clrLabel();if(G.hm)hmFull();draw()};
function tgl(id,k,get,set){const b=$(id);b.setAttribute('aria-pressed',get());b.onclick=()=>{set(!get());b.setAttribute('aria-pressed',get());try{localStorage.setItem('tnc640:'+k,get()?'1':'0')}catch(e){}draw()}}
tgl('ctr','showC',()=>showC,v=>showC=v);tgl('tgS','showS',()=>showS,v=>showS=v);tgl('tgP','showP2',()=>showP,v=>showP=v);tgl('tgR','showR',()=>showR,v=>{showR=v;fitView()});
$('prog').addEventListener('input',e=>{prog=+e.target.value/1000;stopPlay();draw()});
let lastT=0;
function stepPlay(t){if(!playing)return;const dt=lastT?(t-lastT)/1000:0;lastT=t;prog=Math.min(1,prog+dt/(+$('spd').value));$('prog').value=Math.round(prog*1000);draw();if(prog>=1){stopPlay();return}requestAnimationFrame(stepPlay)}
function stopPlay(){playing=false;lastT=0;$('ppI').innerHTML='<path d="M7 4v16l13-8z" fill="currentColor"/>';$('pp').setAttribute('aria-label','Spustiť')}
$('pp').onclick=()=>{if(playing){stopPlay();return}if(prog>=1)prog=0;playing=true;$('ppI').innerHTML='<path d="M7 4h4v16H7zM14 4h4v16h-4z" fill="currentColor"/>';$('pp').setAttribute('aria-label','Pozastaviť');requestAnimationFrame(stepPlay)};
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',draw);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ================= štart ================= */
renderKeys();renderAll();status();loadThree();
const hot=window.claude&&window.claude.hot;
if(hot){hot.snapshot(()=>({cur:st.cur,sel,tab,mode}));const go=d=>{if(d&&d.cur&&st.progs[d.cur]){st.cur=d.cur;sel=Math.min(d.sel||0,cur().blocks.length-1);renderAll();if(d.tab)setTab(d.tab)}};hot.ready?hot.ready(go):go(hot.data)}
})();
