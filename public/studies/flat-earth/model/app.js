import {V} from './verses.js';
import {Q,M} from './data.js';
const $=i=>document.getElementById(i),CAT={s:'Scripture',n:'Non-canonical book',a:'Ancient text or map',m:'Modern flat earth claim',h:'Historian’s note'};
const quote=(k,tag=true)=>{const v=k.startsWith('v:'),ref=k.slice(2);
 if(v&&!V[ref])return `<div class="q"><cite><span class="tag s">${CAT.s}</span><a target="_blank" rel="noopener" href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref)}&version=NKJV">Read ${ref}</a></cite></div>`;
 const q=v?{r:ref+' (NKJV)',t:V[ref],c:'s'}:Q[ref];
 return `<div class="q">${q.t?`<blockquote>${/^[“‘]/.test(q.t)||v?q.t:'“'+q.t+'”'}</blockquote>`:''}${q.n?`<p>${q.n}</p>`:''}<cite>${tag?`<span class="tag ${q.c}">${CAT[q.c]}</span>`:''}${q.r}</cite>${q.d?`<small>${q.d}</small>`:''}</div>`};

/* model */
const NOTICE='<p class="notice">Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.</p>';
let cur=M[0],sel=null,S3=null,els=[];
const panel=()=>{const p=sel&&cur.parts.find(p=>p[0]===sel);
 $('panel').innerHTML=p?`<button id="back">All parts of this version</button><h2 style="margin-top:14px">${p[1]}</h2><p>${p[2]}</p>${p[3].map(k=>quote(k)).join('')}${p[4]?`<p class="guess"><b>Filling a gap:</b> ${p[4]}</p>`:''}${NOTICE}`
 :`<h2>${cur.n}</h2><p class="date">${cur.d}</p><p>${cur.s}</p><h3>How it works</h3><dl style="margin-top:4px">${cur.how.map(h=>`<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join('')}</dl><h3>Parts and their sources</h3><div class="chips">${cur.parts.map(p=>`<button data-p="${p[0]}">${p[1]}</button>`).join('')}</div>${NOTICE}`;$('panel').scrollTop=0};
const pick=(id,move)=>{sel=id;panel();S3?.hi(id);if(id&&move)S3?.focus(id);els.forEach(e=>e.b.classList.toggle('on',e.id===id))};
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='back'){pick(null);S3?.view()}else if(b.dataset.p){pick(b.dataset.p,true)}});
const EV={bible:[['The Flood','flood'],['Joshua’s long day','stop'],['Hezekiah’s sign','back']]};
function version(id,keep){cur=M.find(m=>m.id===id);sel=null;[...$('vers').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===id));
 $('sl').hidden=!['enoch','cosmas','gleason'].includes(id);$('sl').style.display=$('sl').hidden?'none':'';
 $('cut').parentElement.style.display=['egypt','ferguson'].includes(id)?'none':'';
 $('ev').innerHTML=(EV[id]||[]).map(([n,k])=>`<button id="ev-${k}" data-e="${k}">${n}</button>`).join('');panel();
 if(!S3)return;S3.show(id,$('cut').checked,keep);$('labels').innerHTML='';els=cur.parts.map(p=>{const b=document.createElement('button');b.textContent=p[1];b.tabIndex=-1;b.addEventListener('click',()=>pick(p[0],true));$('labels').append(b);return {id:p[0],b,w:b.offsetWidth,o:{}}})}
$('vers').innerHTML=M.map(m=>`<button data-v="${m.id}" id="ver-${m.id}">${m.n}</button>`).join('');
$('vers').addEventListener('click',e=>{const b=e.target.closest('button');if(b)version(b.dataset.v)});
let msg='',until=0,n=0;
function tick(r,S){ // labels: selected first, then in list order, skipping any that would overlap
 const box=[],vw=$('view').clientWidth,vh=$('view').clientHeight,show=$('names').checked,cap=vw<600?7:20;let k=0;
 for(const e of [...els].sort((a,b)=>(b.id===sel)-(a.id===sel))){const o=S3.spot(e.id,e.o);let ok=o&&o.in&&(show||e.id===sel)&&k<cap;
  if(ok){const x=Math.max(4,Math.min(vw-e.w-4,o.x-e.w/2)),y=o.y-12,b=[x-4,y-5,x+e.w+4,y+29];ok=y>4&&y<vh-(innerWidth<=820?86:30)&&!(y<(innerWidth<600?52:40)&&x<vw*.62)&&(innerWidth<=820||!(x+e.w>vw-150&&y<205))&&!box.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);if(ok){box.push(b);k++;e.b.style.transform=`translate(${x}px,${y}px)`}}
  e.b.style.visibility=ok?'visible':'hidden'}
 if(n++%10===0){const t=S.flood>0?(S.flood<.7?'“…all the fountains of the great deep were broken up, and the windows of heaven were opened.” Genesis 7:11':'“The fountains of the deep and the windows of heaven were also stopped…” Genesis 8:2'):S.stop>0?'“So the sun stood still, And the moon stopped…” Joshua 10:13':S.back>0?'“…He brought the shadow ten degrees backward…” 2 Kings 20:11':r.say||'';if(t!==msg)$('say').textContent=msg=t}}
version('bible');
try{const {start,loadLand}=await import('./scene.js');await Promise.all([loadLand(),document.fonts?.load('30px Manrope').catch(()=>0)]);
 S3=start($('gl'),id=>pick(id),tick);window.model=S3;const S=S3.S;const lab=()=>$('play').textContent=S.play?'Pause':'Play';lab();
 version('bible');$('wait').remove();
 $('play').addEventListener('click',()=>{S.play=!S.play;lab()});
 $('speed').addEventListener('input',e=>S.speed=+e.target.value);$('season').addEventListener('input',e=>S.season=+e.target.value);
 $('cut').addEventListener('change',()=>{const s=sel;version(cur.id,true);if(s)pick(s)});
 for(const k of ['whole','top','under','ground'])$('v-'+k).addEventListener('click',()=>S3.view(k));
 $('zin').addEventListener('click',()=>S3.zoom(.8));$('zout').addEventListener('click',()=>S3.zoom(1.25));
 $('ev').addEventListener('click',e=>{const k=e.target.dataset.e;if(!k)return;S.play=true;lab();S.flood=S.stop=S.back=0;S3.view('whole');if(k==='flood')S.flood=.001;if(k==='stop'){S.t=Math.floor(S.t)+.31;S.stop=8}if(k==='back'){S.t=Math.floor(S.t)+.42;S.back=5}});
}catch(e){console.error(e);const w=$('wait');if(w)w.innerHTML='<p>The 3D view could not start on this device. Every part and its sources are still listed here and in the study.</p>'}
