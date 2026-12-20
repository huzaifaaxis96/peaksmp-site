/* ===== CONFIG: yahan apna data daalo ===== */
const IP="play.peaksmp.lol";
const PORT="";   // port yahan daalo (abhi khali)
const DISCORD_URL="https://discord.gg/pRJ9m5QG28";
/* ======================================== */
const $=id=>document.getElementById(id);
const slug=s=>s.toLowerCase().replace(/[^a-z]/g,'');
/* image: images/<naam>.png agar mile to dikhegi, warna emoji */
const img=n=>`<img src="images/${slug(n)}.png" alt="" loading="lazy" onerror="this.remove()">`;
function fixLinks(){document.querySelectorAll('[data-discord]').forEach(a=>{a.href=DISCORD_URL;a.target="_blank";a.rel="noopener"})}
function cp(b,v){navigator.clipboard&&navigator.clipboard.writeText(v);const t=b.textContent;b.textContent="✓ Copied!";setTimeout(()=>b.textContent=t,1500)}
const PG=window.PAGE||location.pathname.split('/').pop()||'index.html';
const NAV=[['index.html','🏠 Home'],['store.html','🛒 Store'],['features.html','⚡ Features'],['events.html','🎄 Events'],['staff.html','🛡️ Staff Apply']];
const MI='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
document.body.insertAdjacentHTML('afterbegin',`<div class="bg"><i></i><i></i><i></i></div><canvas id="snow"></canvas><header class="top glass"><a class="brand" href="index.html"><span class="lg"><b>P</b><img src="logo.png" alt="" onerror="this.remove()"></span><span>PEAKSMP</span></a><div class="acts"><button class="ico" id="mb" aria-label="Menu">${MI}</button><button class="ico" id="tb" aria-label="Theme"></button></div><nav class="mp" id="mp">${NAV.map(n=>`<a href="${n[0]}" class="${PG===n[0]?'on':''}">${n[1]}</a>`).join('')}<a data-discord>💬 Discord ↗</a></nav></header>`);
const SUN='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
/* theme: frost (default) / dark */
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('pk-theme',t)}catch(e){}$('tb').innerHTML=t==='dark'?SUN:MOON}
let _t=null;try{_t=localStorage.getItem('pk-theme')}catch(e){}
setTheme(_t||'frost');
$('tb').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'frost':'dark');
$('mb').onclick=e=>{e.stopPropagation();$('mp').classList.toggle('open')};
addEventListener('click',e=>{if(!e.target.closest('#mp'))$('mp').classList.remove('open')});
const mn=document.querySelector('main');
if(mn&&!document.body.classList.contains('home'))mn.insertAdjacentHTML('beforeend','<a class="btn back" href="index.html">← Back to Home</a>');
const ft=document.querySelector('footer');
if(ft)ft.innerHTML='© 2026 PeakSMP™. All rights reserved.<br>Not affiliated with Mojang or Microsoft.';
document.querySelectorAll('[data-ip]').forEach(e=>e.textContent=IP);
document.querySelectorAll('[data-port]').forEach(e=>e.textContent=PORT);
fixLinks();
/* optional background image: images/hero.jpg */
const hi=new Image();hi.onload=()=>document.documentElement.style.setProperty('--hero','url(images/hero.jpg)');hi.src='images/hero.jpg';
/* glass shine follows finger/mouse */
addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.glass');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
/* frost particles (soft, depth based) */
(function(){const c=$('snow'),x=c.getContext('2d');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){c.style.display='none';return}
 let W,H,S=[];function size(){W=c.width=innerWidth;H=c.height=innerHeight}size();addEventListener('resize',size);
 const N=Math.min(90,Math.floor(innerWidth/11));
 for(let i=0;i<N;i++){const z=Math.random();S.push({x:Math.random()*W,y:Math.random()*H,z,r:1+z*3.2,v:.3+z*1.1,d:Math.random()*6.28})}
 (function draw(){x.clearRect(0,0,W,H);for(const s of S){s.d+=.008;s.y+=s.v;s.x+=Math.sin(s.d)*.4+.15;if(s.y>H+8){s.y=-8;s.x=Math.random()*W}if(s.x>W+8)s.x=-8;
  const g=x.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*2.2);g.addColorStop(0,'rgba(235,248,255,'+(.35+s.z*.55)+')');g.addColorStop(1,'rgba(200,235,255,0)');
  x.fillStyle=g;x.beginPath();x.arc(s.x,s.y,s.r*2.2,0,6.283);x.fill()}requestAnimationFrame(draw)})();
})();
