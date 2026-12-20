/* ===== CONFIG: yahan apna data daalo ===== */
const IP = "play.peaksmp.lol";
const PORT = "";   // port yahan daalo (abhi khali)
const DISCORD_URL = "https://discord.gg/pRJ9m5QG28";
/* ======================================== */

const $ = id => document.getElementById(id);
const slug = s => s.toLowerCase().replace(/[^a-z]/g, '');
const img = n => `<img src="images/${slug(n)}.png" alt="" loading="lazy" onerror="this.remove()">`;

function fixLinks() {
  document.querySelectorAll('[data-discord]').forEach(a => {
    a.href = DISCORD_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function cp(b, v) {
  if (!v) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(v).catch(() => {});
  }
  const orig = b.dataset.label || b.textContent;
  b.dataset.label = orig;
  b.textContent = "✓ Copied!";
  clearTimeout(b._t);
  b._t = setTimeout(() => b.textContent = orig, 1500);
}

const PG = window.PAGE || location.pathname.split('/').pop() || 'index.html';

const NAV = [
  ['index.html', 'Home', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>'],
  ['store.html', 'Store', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg>'],
  ['modes.html', 'Modes', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 14 14 10 16 8 14 14 10 16 8 14 10 10"/></svg>'],
  ['features.html', 'Features', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'],
  ['events.html', 'Events', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>'],
  ['staff.html', 'Staff', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/></svg>']
];

const MI = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const PAL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>';
const HAT = '<svg class="santa-hat" viewBox="0 0 40 32" fill="none"><path d="M4 22C8 9 20 3 34 8C29 11 26 15 26 22Z" fill="#c81e3a"/><rect x="2" y="20" width="27" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="9" r="4.5" fill="#fff"/></svg>';
const LOGO_M = '<svg class="lg-m" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V7l4.5 5L12 7l3.5 5L20 7v11H4z"/></svg>';

const LIGHTS = '<i></i>'.repeat(18);

document.body.insertAdjacentHTML('afterbegin', `
<div class="bg">
  <div class="ring"></div>
  <div class="orbit"></div>
  <div class="blob"></div>
  <div class="diamond"></div>
</div>
<canvas id="snow"></canvas>
<div class="hdr-wrap">
  <header class="top">
    <div class="top-in">
      <a class="brand" href="index.html">
        <span class="lg">${LOGO_M}<img src="logo.png" alt="" onload="this.previousElementSibling&&this.previousElementSibling.remove()" onerror="this.remove()">${HAT}</span>
        <span class="brand-txt">
          <span class="brand-name">PEAK<em>SMP</em></span>
          <span class="brand-sub">FROSTFALL EDITION</span>
        </span>
      </a>
      <div class="acts">
        <button class="ico" id="tb" aria-label="Switch theme">${PAL}</button>
        <button class="ico" id="mb" aria-label="Menu" aria-expanded="false">${MI}</button>
      </div>
    </div>
    <nav class="mp" id="mp">
      ${NAV.map(n => `<a href="${n[0]}" class="${PG === n[0] ? 'on' : ''}">${n[1]}</a>`).join('')}
      <a data-discord>Discord ↗</a>
    </nav>
  </header>
  <div class="lights" aria-hidden="true">${LIGHTS}</div>
</div>
`);

document.body.insertAdjacentHTML('beforeend', `
<nav class="dock" aria-label="Quick navigation">
  ${NAV.map(n => `<a href="${n[0]}" class="${PG === n[0] ? 'on' : ''}">${n[2]}<span>${n[1]}</span></a>`).join('')}
</nav>
`);

/* Theme toggle: frost (light blush/crimson default) / dark */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('pk-theme', t); } catch (e) {}
}
let _t = null;
try { _t = localStorage.getItem('pk-theme'); } catch (e) {}
setTheme(_t || 'frost');

$('tb').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'frost' : 'dark');
$('mb').onclick = e => {
  e.stopPropagation();
  const open = $('mp').classList.toggle('open');
  $('mb').setAttribute('aria-expanded', open ? 'true' : 'false');
};
addEventListener('click', e => {
  if (!e.target.closest('#mp')) {
    $('mp').classList.remove('open');
    $('mb').setAttribute('aria-expanded', 'false');
  }
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('mp').classList.remove('open');
    $('mb').setAttribute('aria-expanded', 'false');
  }
});

const mn = document.querySelector('main');
if (mn && !document.body.classList.contains('home')) {
  mn.insertAdjacentHTML('beforeend', '<a class="btn back" href="index.html">← Back to Home</a>');
}

const ft = document.querySelector('footer');
if (ft) ft.innerHTML = '© 2026 PeakSMP™ · Frostfall Edition.<br>Not affiliated with Mojang or Microsoft.';

document.querySelectorAll('[data-ip]').forEach(e => e.textContent = IP);
document.querySelectorAll('[data-port]').forEach(e => e.textContent = PORT || 'Default');
fixLinks();

/* Dynamic greeting + live Christmas countdown (when present on home) */
const greetEl = $('greet');
if (greetEl) {
  const h = new Date().getHours();
  const g = h < 12 ? 'COZY MORNING' : h < 17 ? 'COZY AFTERNOON' : 'COZY EVENING';
  greetEl.textContent = `${g} · WELCOME TO PEAKSMP`;
}

const xmasEl = $('xmas');
if (xmasEl) {
  const tick = () => {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
    if (now > target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / 86400000);
    const h = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    const m = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    const s = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    xmasEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
  };
  tick();
  setInterval(tick, 1000);
}

/* Soft snow particles */
(function () {
  const c = $('snow'), x = c.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { c.style.display = 'none'; return; }
  let W, H, S = [];
  function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
  size();
  addEventListener('resize', size);
  const N = Math.min(70, Math.floor(innerWidth / 14));
  for (let i = 0; i < N; i++) {
    const z = Math.random();
    S.push({ x: Math.random() * W, y: Math.random() * H, z, r: 1.5 + z * 3, v: 0.35 + z * 1.1, d: Math.random() * 6.28, flake: Math.random() > 0.72 });
  }
  (function draw() {
    x.clearRect(0, 0, W, H);
    const dark = document.documentElement.dataset.theme === 'dark';
    for (const s of S) {
      s.d += 0.008;
      s.y += s.v;
      s.x += Math.sin(s.d) * 0.45 + 0.12;
      if (s.y > H + 10) { s.y = -10; s.x = Math.random() * W; }
      if (s.x > W + 10) s.x = -10;
      if (s.flake) {
        x.save();
        x.translate(s.x, s.y);
        x.rotate(s.d * 0.6);
        x.fillStyle = dark ? `rgba(255,235,240,${0.32 + s.z * 0.4})` : `rgba(255,255,255,${0.65 + s.z * 0.3})`;
        x.font = `${Math.round(9 + s.z * 9)}px sans-serif`;
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText('❄', 0, 0);
        x.restore();
      } else {
        x.fillStyle = dark ? `rgba(255,230,235,${0.25 + s.z * 0.45})` : `rgba(255,255,255,${0.55 + s.z * 0.4})`;
        x.beginPath();
        x.arc(s.x, s.y, s.r, 0, 6.283);
        x.fill();
      }
    }
    requestAnimationFrame(draw);
  })();
})();