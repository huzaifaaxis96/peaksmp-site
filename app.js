/* ===== CONFIG: yahan apna data daalo ===== */
const IP="play.peaksmp.lol";
const PORT="";   // port yahan daalo (abhi khali)
const DISCORD_URL="https://discord.gg/QRk5te6rZN";
/* ======================================== */
const $=id=>document.getElementById(id);
document.querySelectorAll('[data-discord]').forEach(a=>{a.href=DISCORD_URL;a.target="_blank";a.rel="noopener"});
document.querySelectorAll('[data-ip]').forEach(e=>e.textContent=IP);
document.querySelectorAll('[data-port]').forEach(e=>e.textContent=PORT);
function cp(b,v){navigator.clipboard&&navigator.clipboard.writeText(v);const t=b.textContent;b.textContent="✓ Copied!";setTimeout(()=>b.textContent=t,1500)}
const ft=document.querySelector('footer');
if(ft)ft.innerHTML='<p>© 2026 PeakSMP™. All rights reserved.</p><p>Not affiliated with Mojang or Microsoft.</p>';
const mn=document.querySelector('main');
if(mn&&!document.body.classList.contains('home')){const b='<a class="btn back" href="index.html">← Back to Home</a>';mn.insertAdjacentHTML('afterbegin',b);mn.insertAdjacentHTML('beforeend',b)}
/* snowfall */
document.body.insertAdjacentHTML('afterbegin','<canvas id="snow"></canvas>');
(function(){const c=$('snow'),x=c.getContext('2d');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){c.style.display='none';return}
 let W,H,S=[];function size(){W=c.width=innerWidth;H=c.height=innerHeight}size();addEventListener('resize',size);
 const N=Math.min(120,Math.floor(innerWidth/9));
 for(let i=0;i<N;i++)S.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.4+.8,v:Math.random()*.9+.4,d:Math.random()*6.28,o:Math.random()*.5+.3});
 (function draw(){x.clearRect(0,0,W,H);for(const s of S){s.d+=.01;s.y+=s.v;s.x+=Math.sin(s.d)*.5;if(s.y>H+5){s.y=-5;s.x=Math.random()*W}
  x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fillStyle='rgba(225,235,255,'+s.o+')';x.fill()}requestAnimationFrame(draw)})();
})();
