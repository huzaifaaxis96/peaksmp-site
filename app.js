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
const REP = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const PAL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>';
const HAT = '<svg class="santa-hat" viewBox="0 0 40 32" fill="none"><path d="M4 22C8 9 20 3 34 8C29 11 26 15 26 22Z" fill="#c81e3a"/><rect x="2" y="20" width="27" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="9" r="4.5" fill="#fff"/></svg>';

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
        <span class="lg"><img src="logo.png" alt="PeakSMP">${HAT}</span>
        <span class="brand-txt">
          <span class="brand-name">PEAK<em>SMP</em></span>
          <span class="brand-sub">CHRISTMAS EDITION</span>
        </span>
      </a>
      <div class="acts">
        <button class="ico" id="rb" aria-label="Replay intro" title="Replay intro">${REP}</button>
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
if (ft) ft.innerHTML = '© 2026 PeakSMP™ · Minecraft Network<br>Not affiliated with Mojang or Microsoft.';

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

/* ===== Epic 7s Christmas Cinematic Logo Reveal (NO loading bar) ===== */
window.playPeakIntro = function (force) {
  if (!force && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!force) {
    let seen = false;
    try { seen = sessionStorage.getItem('pk-intro-seen') === '1'; } catch (e) {}
    if (seen) return;
  }
  const prev = document.getElementById('pk-intro');
  if (prev) prev.remove();

  const STAR = '<svg class="xm-star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2.8 7.5L22 11l-7.2 2.5L12 21l-2.8-7.5L2 11l7.2-2.5z"/></svg>';
  const BIG_HAT = '<svg class="xm-hat" viewBox="0 0 40 32" fill="none"><path d="M4 22C8 9 20 3 34 8C29 11 26 15 26 22Z" fill="#c81e3a"/><rect x="2" y="20" width="27" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="9" r="4.5" fill="#fff"/></svg>';

  const el = document.createElement('div');
  el.id = 'pk-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="xm-beams"></div>
    <div class="xm-bokeh xm-b1"></div>
    <div class="xm-bokeh xm-b2"></div>
    <div class="xm-bokeh xm-b3"></div>
    <canvas id="pi-fx"></canvas>
    <div class="xm-act1">
      ${STAR}
      <div class="xm-merry">MERRY CHRISTMAS</div>
      <div class="xm-year">2026</div>
    </div>
    <div class="xm-flash"></div>
    <div class="xm-ring"></div>
    <div class="xm-ring2"></div>
    <div class="xm-slash"></div>
    <div class="xm-center">
      <div class="xm-logo-wrap">
        <div class="xm-aura"></div>
        <div class="xm-wreath"></div>
        <div class="xm-wreath2"></div>
        <div class="xm-logo"><b>P</b><img src="logo.png" alt="PeakSMP" onerror="this.remove()">${BIG_HAT}</div>
      </div>
      <div class="xm-word">PEAKSMP</div>
      <div class="xm-tag">CHRISTMAS EDITION</div>
      <div class="xm-net">PEAKSMP · MINECRAFT NETWORK</div>
    </div>
  `;
  document.body.classList.add('intro-lock');
  document.body.appendChild(el);

  /* Falling snow + Christmas confetti/spark burst on impact */
  const fx = document.getElementById('pi-fx'), ctx = fx.getContext('2d');
  let W = fx.width = innerWidth, H = fx.height = innerHeight;
  const snow = Array.from({ length: 58 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: 1.4 + Math.random() * 2.6,
    v: 0.7 + Math.random() * 1.6,
    d: Math.random() * 6.28,
    flake: Math.random() > 0.7
  }));
  const sparks = Array.from({ length: 76 }, () => ({
    x: W / 2, y: H / 2,
    vx: (Math.random() - 0.5) * 11,
    vy: (Math.random() - 0.5) * 11,
    r: 1.5 + Math.random() * 3,
    a: 1,
    col: ['#f5d480', '#ff4d6d', '#2ecc71', '#ffffff'][Math.floor(Math.random() * 4)]
  }));
  let fxRun = true, burst = false;
  (function fxDraw() {
    if (!fxRun) return;
    ctx.clearRect(0, 0, W, H);
    for (const s of snow) {
      s.d += 0.015; s.y += s.v; s.x += Math.sin(s.d) * 0.6;
      if (s.y > H + 12) { s.y = -12; s.x = Math.random() * W; }
      if (s.flake) {
        ctx.fillStyle = 'rgba(255,248,235,0.75)';
        ctx.font = `${Math.round(10 + s.r * 3)}px sans-serif`;
        ctx.fillText('❄', s.x, s.y);
      } else {
        ctx.fillStyle = 'rgba(255,245,240,0.6)';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
    }
    if (burst) {
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.962; p.vy *= 0.962;
        p.a *= 0.985;
        ctx.globalAlpha = Math.max(0, p.a);
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(fxDraw);
  })();

  let done = false;
  const timers = [
    setTimeout(() => { if (!done) el.classList.add('hero-in'); }, 1950),
    setTimeout(() => { if (!done) { el.classList.add('boom'); burst = true; } }, 3100),
    setTimeout(() => { if (!done) el.classList.add('tag'); }, 3900),
    setTimeout(() => { if (!done) el.classList.add('net'); }, 4550),
    setTimeout(() => finish(), 7000)
  ];

  function finish() {
    if (done) return;
    done = true; fxRun = false;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem('pk-intro-seen', '1'); } catch (e) {}
    el.classList.add('exit');
    document.body.classList.remove('intro-lock');
    setTimeout(() => el.remove(), 880);
  }
};

const rb = $('rb');
if (rb) rb.onclick = () => window.playPeakIntro(true);
window.playPeakIntro(false);

/* ===== True Non-Stop Background Music (bgm.mp3, zero reload!) ===== */
(function () {
  if (window.__pkBgm) return;
  const audio = new Audio('bgm.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.30;
  window.__pkBgm = audio;

  let unlocked = false;
  function unlock() {
    if (unlocked || document.hidden) return;
    audio.play().then(() => {
      unlocked = true;
      removeEventListener('pointerdown', unlock);
      removeEventListener('keydown', unlock);
    }).catch(() => {});
  }
  window.startPeakMusic = unlock;

  /* Pause cleanly only when app/tab goes background, resume on return */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.pause();
    else if (unlocked) audio.play().catch(() => {});
  });

  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });

  unlock();
  addEventListener('pointerdown', unlock, { passive: true });
  addEventListener('keydown', unlock, { passive: true });
})();

/* ===== Seamless Nav Transition + Zero-Reload Router (keeps BGM playing non-stop!) ===== */
(function () {
  const veil = document.createElement('div');
  veil.id = 'pk-veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<div class="pv-flake">❄</div><div class="pv-lbl" id="pv-lbl">PEAKSMP</div><div class="pv-sub">CHRISTMAS EDITION</div>';
  document.body.appendChild(veil);
  const lbl = document.getElementById('pv-lbl');

  const LABELS = {
    'index.html': 'HOME',
    'store.html': 'STORE',
    'modes.html': 'MODES',
    'features.html': 'FEATURES',
    'events.html': 'EVENTS',
    'staff.html': 'STAFF'
  };

  function updateActiveNav(page) {
    document.querySelectorAll('.dock a, .mp a').forEach(a => {
      const h = (a.getAttribute('href') || '').split('/').pop().split('?')[0];
      a.classList.toggle('on', h === page);
    });
  }

  function hydrateDynamicParts() {
    document.querySelectorAll('[data-ip]').forEach(e => e.textContent = IP);
    document.querySelectorAll('[data-port]').forEach(e => e.textContent = PORT || 'Default');
    fixLinks();
    const gEl = $('greet');
    if (gEl) {
      const h = new Date().getHours();
      gEl.textContent = `${h < 12 ? 'COZY MORNING' : h < 17 ? 'COZY AFTERNOON' : 'COZY EVENING'} · WELCOME TO PEAKSMP`;
    }
    const xEl = $('xmas');
    if (xEl) {
      const now = new Date();
      let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
      if (now > target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
      const diff = Math.max(0, target - now);
      xEl.textContent = `${Math.floor(diff / 86400000)}d ${String(Math.floor((diff / 3600000) % 24)).padStart(2, '0')}h ${String(Math.floor((diff / 60000) % 60)).padStart(2, '0')}m ${String(Math.floor((diff / 1000) % 60)).padStart(2, '0')}s`;
    }
  }

  let busy = false;
  async function navigate(href, push) {
    if (busy) return;
    busy = true;
    const page = href.split('/').pop().split('?')[0] || 'index.html';
    if (lbl) lbl.textContent = LABELS[page] || 'PEAKSMP';
    $('mp') && $('mp').classList.remove('open');
    veil.classList.add('in');

    const minWait = new Promise(r => setTimeout(r, 340));
    try {
      const res = await fetch(href, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const newMain = doc.querySelector('main');
      const curMain = document.querySelector('main');
      if (!newMain || !curMain) throw new Error('No main');

      await minWait;
      document.title = doc.title || 'PeakSMP';
      document.body.className = doc.body.className || '';
      curMain.className = newMain.className;
      curMain.innerHTML = newMain.innerHTML;
      if (page !== 'index.html') {
        curMain.insertAdjacentHTML('beforeend', '<a class="btn back" href="index.html">← Back to Home</a>');
      }

      /* Re-run page-specific inline scripts safely (store, features, events, staff) */
      doc.querySelectorAll('body script:not([src])').forEach(oldS => {
        const s = document.createElement('script');
        s.textContent = `(function(){${oldS.textContent}})();`;
        document.body.appendChild(s);
        s.remove();
      });

      hydrateDynamicParts();
      updateActiveNav(page);
      if (push) history.pushState({ href }, '', href);
      scrollTo(0, 0);
      setTimeout(() => { veil.classList.remove('in'); busy = false; }, 160);
    } catch (err) {
      /* Safe fallback to normal navigation if fetch fails (e.g. local file://) */
      location.href = href;
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || a.target === '_blank' || a.hasAttribute('data-discord')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    navigate(href, true);
  });

  addEventListener('popstate', () => {
    const p = location.pathname.split('/').pop() || 'index.html';
    navigate(p, false);
  });

  /* Smooth fade animation when switching Rank Store / Crate Keys tabs */
  document.addEventListener('click', e => {
    const t = e.target.closest('.tabs .btn');
    if (!t) return;
    setTimeout(() => {
      document.querySelectorAll('#ranks, #keys').forEach(sec => {
        if (sec.style.display !== 'none') {
          sec.classList.remove('tab-fade');
          void sec.offsetWidth;
          sec.classList.add('tab-fade');
        }
      });
    }, 10);
  });
})();

/* ===== Sparkling Cursor / Touch Snow-Dust Trail ===== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let last = 0;
  addEventListener('pointermove', e => {
    const now = performance.now();
    if (now - last < 55) return;
    last = now;
    const s = document.createElement('i');
    s.className = 'pk-spark';
    s.style.left = e.clientX + 'px';
    s.style.top = e.clientY + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 660);
  });
})();

