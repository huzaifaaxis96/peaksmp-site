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
const MUS_OFF = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><line x1="3" y1="3" x2="21" y2="21"/></svg>';
const MUS_ON = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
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
        <button class="ico" id="bgm-btn" aria-label="Play music" aria-pressed="false" title="Start music">${MUS_OFF}</button>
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

/* 4 Christmas-Matched Themes (Default: Cranberry Cream) */
const THEMES = [
  ['berry', '🍒 Cranberry Cream'],
  ['berry', '❄️ Snow White'],
  ['pine', '🎄 Evergreen Pine'],
  ['frost', '🌌 Aurora Ice']
];
function showToast(txt) {
  let el = document.getElementById('pk-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'pk-toast';
    el.className = 'pk-toast';
    document.body.appendChild(el);
  }
  el.textContent = txt;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 1400);
}
function setTheme(t, notify) {
  const valid = THEMES.find(x => x[0] === t) ? t : 'berry';
  document.documentElement.dataset.theme = valid;
  try { localStorage.setItem('pk-theme-v3', valid); } catch (e) {}
  const meta = THEMES.find(x => x[0] === valid);
  if (notify && meta) showToast(meta[1]);
}
let _t = null;
try { _t = localStorage.getItem('pk-theme-v3'); } catch (e) {}
setTheme(_t || 'berry', false);

$('tb').onclick = () => {
  const cur = document.documentElement.dataset.theme || 'berry';
  const i = THEMES.findIndex(x => x[0] === cur);
  const next = THEMES[(i + 1) % THEMES.length][0];
  setTheme(next, true);
};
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
  const c = $('berry'), x = c.getContext('2d');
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

  const BIG_HAT = '<svg class="wv-hat" viewBox="0 0 40 32" fill="none"><path d="M4 22C8 9 20 3 34 8C29 11 26 15 26 22Z" fill="#c81e3a"/><rect x="2" y="20" width="27" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="9" r="4.5" fill="#fff"/></svg>';

  const el = document.createElement('div');
  el.id = 'pk-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="wv-beams"></div>
    <div class="wv-bokeh wv-b1"></div>
    <div class="wv-bokeh wv-b2"></div>
    <div class="wv-bokeh wv-b3"></div>
    <canvas id="pi-warp"></canvas>
    <div class="wv-orbits">
      <div class="wv-orb wv-o1"></div>
      <div class="wv-orb wv-o2"></div>
      <div class="wv-orb wv-o3"></div>
      <div class="wv-orb wv-o4"></div>
    </div>
    <div class="wv-flash"></div>
    <div class="wv-ring"></div>
    <div class="wv-ring2"></div>
    <div class="wv-slash"></div>
    <div class="wv-core">
      <div class="wv-logo-wrap">
        <div class="wv-aura"></div>
        <div class="wv-logo"><b>P</b><img src="logo.png" alt="PeakSMP" onerror="this.remove()">${BIG_HAT}</div>
      </div>
      <div class="wv-title-wrap">
        <div class="wv-title"><em>MERRY</em> PEAKSMP</div>
        <div class="wv-echo">MERRY PEAKSMP</div>
      </div>
      <div class="wv-divider"><i></i><b></b><i></i></div>
      <div class="wv-sub">A WINTER ADVENTURE AWAITS</div>
      <div class="wv-net">SEASON 3 · CHRISTMAS EDITION</div>
      <div class="wv-eq"><span></span><span></span><span></span><span></span><span></span></div>
    </div>
  `;
  document.body.classList.add('intro-lock');
  document.body.appendChild(el);

  /* Warp-speed streaks + twinkling starfield + falling snow + explosive confetti burst */
  const cv = document.getElementById('pi-warp'), ctx = cv.getContext('2d');
  let W = cv.width = innerWidth, H = cv.height = innerHeight;
  const onRz = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  addEventListener('resize', onRz);

  const COLS = ['#ff4d6d', '#f5d480', '#ffffff', '#ffb3c6', '#2ecc71'];
  const rays = Array.from({ length: 108 }, () => ({
    ang: Math.random() * 6.283,
    dist: Math.random() * 160,
    spd: 2.8 + Math.random() * 7.8,
    len: 10 + Math.random() * 24,
    col: COLS[Math.floor(Math.random() * COLS.length)]
  }));
  const snow = Array.from({ length: 48 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: 1.2 + Math.random() * 2.4,
    v: 0.6 + Math.random() * 1.5,
    d: Math.random() * 6.28,
    flake: Math.random() > 0.72
  }));
  const sparks = Array.from({ length: 110 }, () => {
    const a = Math.random() * 6.283, p = 3 + Math.random() * 12;
    return {
      x: W / 2, y: H / 2,
      vx: Math.cos(a) * p,
      vy: Math.sin(a) * p,
      r: 1.6 + Math.random() * 3.4,
      a: 1,
      col: COLS[Math.floor(Math.random() * COLS.length)]
    };
  });

  let running = true, burst = false, warpSpeed = 1;
  (function loop() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;

    /* Warp rays */
    for (const r of rays) {
      r.dist += r.spd * warpSpeed;
      r.spd *= 1.016;
      if (r.dist > Math.max(W, H) * 0.75) {
        r.dist = 8 + Math.random() * 44;
        r.ang = Math.random() * 6.283;
        r.spd = 2.6 + Math.random() * 5.8;
      }
      ctx.strokeStyle = r.col;
      ctx.globalAlpha = Math.min(0.9, r.dist / 150) * (burst ? 0.42 : 0.88);
      ctx.lineWidth = burst ? 1.8 : 2.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(r.ang) * r.dist, cy + Math.sin(r.ang) * r.dist);
      ctx.lineTo(cx + Math.cos(r.ang) * (r.dist + r.len), cy + Math.sin(r.ang) * (r.dist + r.len));
      ctx.stroke();
    }

    /* Snowflakes */
    ctx.globalAlpha = 0.8;
    for (const s of snow) {
      s.d += 0.015; s.y += s.v; s.x += Math.sin(s.d) * 0.55;
      if (s.y > H + 12) { s.y = -12; s.x = Math.random() * W; }
      if (s.flake) {
        ctx.fillStyle = 'rgba(255,248,238,0.72)';
        ctx.font = `${Math.round(9 + s.r * 3)}px sans-serif`;
        ctx.fillText('❄', s.x, s.y);
      } else {
        ctx.fillStyle = 'rgba(255,240,245,0.65)';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
    }

    /* Shockwave burst confetti */
    if (burst) {
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.955; p.vy *= 0.955; p.vy += 0.06;
        p.a *= 0.982;
        ctx.globalAlpha = Math.max(0, p.a);
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();

  let done = false;
  const timers = [
    setTimeout(() => { if (!done) { el.classList.add('hero-in'); warpSpeed = 1.35; } }, 1100),
    setTimeout(() => { if (!done) { el.classList.add('boom'); burst = true; warpSpeed = 0.65; } }, 2250),
    setTimeout(() => { if (!done) el.classList.add('tag'); }, 3050),
    setTimeout(() => { if (!done) el.classList.add('net'); }, 3650),
    setTimeout(() => finish(), 6400)
  ];

  function finish() {
    if (done) return;
    done = true; running = false;
    removeEventListener('resize', onRz);
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem('pk-intro-seen', '1'); } catch (e) {}
    el.classList.add('exit');
    document.body.classList.remove('intro-lock');
    setTimeout(() => el.remove(), 920);
  }
};

const rb = $('rb');
if (rb) rb.onclick = () => { $('mp') && $('mp').classList.remove('open'); window.playPeakIntro(true); };
window.playPeakIntro(false);

/* ===== Non-Stop Background Music (DEFAULT OFF — Pure Stop/Start via #bgm-btn) ===== */
(function () {
  if (window.__pkBgm) return;
  const audio = new Audio('bgm.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0;
  window.__pkBgm = audio;

  const TARGET_VOL = 0.30;
  let fadeTimer = null;
  let isPlaying = false;

  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer);
    const steps = 16, stepTime = ms / steps;
    const start = audio.volume, delta = (target - start) / steps;
    let i = 0;
    fadeTimer = setInterval(() => {
      i++;
      audio.volume = Math.max(0, Math.min(1, start + delta * i));
      if (i >= steps) {
        clearInterval(fadeTimer);
        if (done) done();
      }
    }, stepTime);
  }

  function syncBtn() {
    const b = $('bgm-btn');
    if (!b) return;
    b.classList.toggle('on', isPlaying);
    b.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    b.setAttribute('aria-label', isPlaying ? 'Stop music' : 'Play music');
    b.title = isPlaying ? 'Stop music' : 'Start music';
    b.innerHTML = isPlaying ? MUS_ON : MUS_OFF;
  }

  function startMusic() {
    if (isPlaying) return;
    isPlaying = true;
    audio.volume = 0;
    audio.play().then(() => {
      fadeTo(TARGET_VOL, 1200);
      syncBtn();
      showToast('🎵 Music On');
    }).catch(() => {
      isPlaying = false;
      syncBtn();
      showToast('⚠️ bgm.mp3 not found');
    });
  }

  function stopMusic() {
    isPlaying = false;
    clearInterval(fadeTimer);
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0;
    syncBtn();
    showToast('⏹ Music Stopped');
  }

  window.startPeakMusic = startMusic;
  window.stopPeakMusic = stopMusic;

  const btn = $('bgm-btn');
  if (btn) {
    btn.onclick = () => {
      if (isPlaying) stopMusic();
      else startMusic();
    };
  }
  syncBtn();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.pause();
    else if (isPlaying) {
      audio.volume = 0;
      audio.play().then(() => fadeTo(TARGET_VOL, 800)).catch(() => {});
    }
  });

  audio.addEventListener('ended', () => {
    if (!isPlaying) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });
})();

/* ===== Seamless Nav Transition + Zero-Reload Router (keeps BGM playing non-stop!) ===== */
(function () {
  const veil = document.createElement('div');
  veil.id = 'pk-veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<div class="pv-ring"><div class="pv-flake">❄</div></div><div class="pv-lbl" id="pv-lbl">PEAKSMP</div><div class="pv-sub">CHRISTMAS EDITION</div><div class="wv-eq"><span></span><span></span><span></span><span></span><span></span></div>';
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

/* ===== Multi-Color Sparkling Cursor Trail ===== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['#f5d480', '#ff4d6d', '#ffffff', '#ffb3c6'];
  let last = 0, ci = 0;
  addEventListener('pointermove', e => {
    const now = performance.now();
    if (now - last < 48) return;
    last = now;
    const s = document.createElement('i');
    s.className = 'pk-spark';
    const c = cols[ci++ % cols.length];
    s.style.color = c;
    s.style.background = c;
    s.style.left = e.clientX + 'px';
    s.style.top = e.clientY + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 690);
  });
})();

/* ===== Festive Click / Tap Sparkle Burst ===== */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['#f5d480', '#ff4d6d', '#ffffff', '#2ecc71'];
  addEventListener('pointerdown', e => {
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const dist = 26 + Math.random() * 34;
      const b = document.createElement('i');
      b.className = 'pk-burst';
      const c = cols[i % cols.length];
      b.style.color = c;
      b.style.background = c;
      b.style.left = e.clientX + 'px';
      b.style.top = e.clientY + 'px';
      b.style.setProperty('--bx', Math.cos(ang) * dist + 'px');
      b.style.setProperty('--by', Math.sin(ang) * dist + 'px');
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 640);
    }
  }, { passive: true });
})();

/* ===== Interactive Card Spotlight Shimmer ===== */
document.addEventListener('pointermove', e => {
  const card = e.target.closest('.tile, .ipc, .card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  card.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
