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
const MUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
const GMP = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>';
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
        <button class="ico" id="game-btn" aria-label="Play mini game" title="Gift Catch Game">${GMP}</button>
        <button class="ico" id="bgm-btn" aria-label="Toggle music" title="Christmas Music">${MUS}</button>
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
        <div class="xm-logo"><b>P</b><img src="logo.png" alt="" onerror="this.remove()">${BIG_HAT}</div>
      </div>
      <div class="xm-word">PEAKSMP</div>
      <div class="xm-tag">CHRISTMAS EDITION</div>
      <div class="xm-net">PEAKSMP · MINECRAFT NETWORK</div>
    </div>
    <button id="pi-skip" type="button">SKIP →</button>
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
    setTimeout(() => finish(), 6600)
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
  document.getElementById('pi-skip').onclick = finish;
};

/* ===== Auto-play intro.mp4 -> Sleek Post-Video Loader (~1.5s) -> Homepage ===== */
(function () {
  const cssFallback = window.playPeakIntro;

  function showQuickLoader(onDone) {
    const prevL = document.getElementById('pk-loader');
    if (prevL) prevL.remove();
    const l = document.createElement('div');
    l.id = 'pk-loader';
    l.setAttribute('aria-hidden', 'true');
    l.innerHTML = `
      <div class="pkl-logo"><img src="logo.png" alt="PeakSMP" onerror="this.remove()"></div>
      <div class="pkl-title">PEAK<em>SMP</em></div>
      <div class="pkl-bar"><i id="pkl-fill"></i></div>
      <div class="pkl-txt" id="pkl-txt">ENTERING PEAKSMP · 0%</div>
    `;
    document.body.classList.add('intro-lock');
    document.body.appendChild(l);

    const fill = document.getElementById('pkl-fill');
    const txt = document.getElementById('pkl-txt');
    const start = performance.now();
    const DUR = 1450;

    function tick(now) {
      const p = Math.min(1, (now - start) / DUR);
      const pct = Math.round(p * 100);
      if (fill) fill.style.width = pct + '%';
      if (txt) txt.textContent = p < 0.9 ? `ENTERING PEAKSMP · ${pct}%` : 'WELCOME!';
      if (p < 1) requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          l.classList.add('exit');
          document.body.classList.remove('intro-lock');
          setTimeout(() => { l.remove(); if (onDone) onDone(); }, 620);
        }, 120);
      }
    }
    requestAnimationFrame(tick);
  }

  window.playPeakIntro = function (force) {
    if (!force && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!force) {
      let seen = false;
      try { seen = sessionStorage.getItem('pk-intro-seen') === '1'; } catch (e) {}
      if (seen) return;
    }
    const prev = document.getElementById('pk-vid-intro');
    if (prev) prev.remove();
    const prevCss = document.getElementById('pk-intro');
    if (prevCss) prevCss.remove();
    const prevL = document.getElementById('pk-loader');
    if (prevL) prevL.remove();

    const wrap = document.createElement('div');
    wrap.id = 'pk-vid-intro';
    wrap.innerHTML = `
      <video id="pk-iv" src="intro.mp4" autoplay playsinline muted preload="auto"></video>
      <div id="pk-vid-controls">
        <button id="pk-mute" type="button">🔊 SOUND</button>
        <button id="pk-vskip" type="button">SKIP →</button>
      </div>
    `;
    document.body.classList.add('intro-lock');
    document.body.appendChild(wrap);

    const v = document.getElementById('pk-iv');
    const muteBtn = document.getElementById('pk-mute');
    const skipBtn = document.getElementById('pk-vskip');
    let done = false;

    function finishToLoader() {
      if (done) return;
      done = true;
      try { sessionStorage.setItem('pk-intro-seen', '1'); } catch (e) {}
      wrap.classList.add('exit');
      setTimeout(() => {
        wrap.remove();
        showQuickLoader();
      }, 420);
    }

    function fallback() {
      if (done) return;
      done = true;
      wrap.remove();
      document.body.classList.remove('intro-lock');
      if (typeof cssFallback === 'function') cssFallback(force);
    }

    v.onerror = fallback;
    v.onended = finishToLoader;
    const playPromise = v.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(() => fallback());
    }

    muteBtn.onclick = () => {
      v.muted = !v.muted;
      muteBtn.textContent = v.muted ? '🔊 SOUND' : '🔇 MUTE';
    };
    skipBtn.onclick = finishToLoader;
  };

  const rb = $('rb');
  if (rb) rb.onclick = () => window.playPeakIntro(true);
  window.playPeakIntro(false);
})();

/* ===== Continuous Background Music (bgm.mp3) with Cross-Page Resume ===== */
(function () {
  const btn = $('bgm-btn');
  if (!btn) return;
  const audio = new Audio('bgm.mp3');
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.35;

  let playing = false;
  let wantMusic = true;
  try {
    wantMusic = localStorage.getItem('pk-bgm') !== 'off';
    const savedTime = parseFloat(localStorage.getItem('pk-bgm-pos') || '0');
    if (savedTime > 0) {
      audio.addEventListener('loadedmetadata', () => {
        if (savedTime < audio.duration) audio.currentTime = savedTime;
      }, { once: true });
    }
  } catch (e) {}

  function setUI(on) {
    playing = on;
    btn.classList.toggle('playing', on);
    btn.title = on ? 'Mute Christmas Music' : 'Play Christmas Music';
  }
  function savePos() {
    try { localStorage.setItem('pk-bgm-pos', String(audio.currentTime || 0)); } catch (e) {}
  }
  function tryPlay() {
    if (!wantMusic || playing) return;
    audio.play().then(() => setUI(true)).catch(() => {});
  }

  /* Keep looping forever & save timestamp across page switches */
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    if (wantMusic) audio.play().catch(() => {});
  });
  setInterval(() => { if (playing) savePos(); }, 1000);
  addEventListener('pagehide', savePos);
  addEventListener('beforeunload', savePos);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && wantMusic && audio.paused) tryPlay();
  });

  btn.onclick = () => {
    if (playing) {
      audio.pause();
      wantMusic = false;
      try { localStorage.setItem('pk-bgm', 'off'); } catch (e) {}
      setUI(false);
    } else {
      wantMusic = true;
      try { localStorage.setItem('pk-bgm', 'on'); } catch (e) {}
      audio.play().then(() => setUI(true)).catch(() => {
        btn.title = 'Add bgm.mp3 to enable music';
      });
    }
  };

  /* Try immediate autoplay + unlock cleanly on first tap/key */
  tryPlay();
  addEventListener('pointerdown', () => { if (wantMusic && !playing) tryPlay(); }, { once: true });
  addEventListener('keydown', () => { if (wantMusic && !playing) tryPlay(); }, { once: true });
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

/* ===== Mini-Game: Catch Santa's Gifts ===== */
(function () {
  const openBtn = $('game-btn');
  if (!openBtn) return;

  function openGame() {
    if ($('pk-game-modal')) return;
    let best = 0;
    try { best = +localStorage.getItem('pk-gift-best') || 0; } catch (e) {}
    const m = document.createElement('div');
    m.id = 'pk-game-modal';
    m.innerHTML = `
      <div class="pkg-box">
        <div class="pkg-top">
          <h3>GIFT <span>CATCH.</span></h3>
          <button class="ico" id="pkg-close" type="button" aria-label="Close">✕</button>
        </div>
        <div class="pkg-stats">
          <div>SCORE<b id="pkg-sc">0</b></div>
          <div>LIVES<b id="pkg-lv">3</b></div>
          <div>BEST<b id="pkg-bs">${best}</b></div>
        </div>
        <div class="pkg-arena" id="pkg-arena">
          <div class="pkg-msg" id="pkg-msg">
            <div style="font-size:42px">🎁</div>
            <p>Tap falling <b>🎁 (+1)</b> &amp; <b>⭐ (+3)</b> before they drop! Avoid <b>💣</b>.</p>
            <button class="btn p" id="pkg-start" type="button">Play Now →</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(m);

    let score = 0, lives = 3, running = false, spawnT = null, speed = 2.2;
    const arena = $('pkg-arena'), msg = $('pkg-msg'), scEl = $('pkg-sc'), lvEl = $('pkg-lv'), bsEl = $('pkg-bs');

    function close() {
      running = false;
      clearInterval(spawnT);
      m.remove();
    }
    $('pkg-close').onclick = close;
    m.onclick = e => { if (e.target === m) close(); };

    function endGame() {
      running = false;
      clearInterval(spawnT);
      if (score > best) {
        best = score;
        bsEl.textContent = best;
        try { localStorage.setItem('pk-gift-best', String(best)); } catch (e) {}
      }
      arena.querySelectorAll('.pkg-item').forEach(el => el.remove());
      msg.style.display = 'flex';
      msg.innerHTML = `<div style="font-size:38px">🎄</div><p><b>Game Over!</b> Score: <b>${score}</b> · Best: <b>${best}</b></p><button class="btn p" id="pkg-start" type="button">Play Again ↻</button>`;
      $('pkg-start').onclick = startGame;
    }

    function spawn() {
      if (!running) return;
      const r = Math.random();
      const type = r < 0.2 ? 'bomb' : r < 0.36 ? 'star' : 'gift';
      const el = document.createElement('div');
      el.className = 'pkg-item';
      el.textContent = type === 'bomb' ? '💣' : type === 'star' ? '⭐' : '🎁';
      const maxX = Math.max(10, arena.clientWidth - 42);
      el.style.left = Math.round(10 + Math.random() * maxX) + 'px';
      let y = -36, caught = false;
      const vy = speed + Math.random() * 1.4;
      arena.appendChild(el);

      el.onpointerdown = e => {
        e.stopPropagation();
        if (!running || caught) return;
        caught = true;
        el.remove();
        if (type === 'bomb') {
          lives--; lvEl.textContent = lives;
          if (lives <= 0) endGame();
        } else {
          score += type === 'star' ? 3 : 1;
          speed = Math.min(5.2, 2.2 + score * 0.06);
          scEl.textContent = score;
        }
      };

      (function fall() {
        if (!running || caught) return;
        y += vy;
        el.style.top = y + 'px';
        if (y > arena.clientHeight) {
          el.remove();
          if (type !== 'bomb') {
            lives--; lvEl.textContent = lives;
            if (lives <= 0) endGame();
          }
          return;
        }
        requestAnimationFrame(fall);
      })();
    }

    function startGame() {
      score = 0; lives = 3; speed = 2.2; running = true;
      scEl.textContent = '0'; lvEl.textContent = '3';
      msg.style.display = 'none';
      arena.querySelectorAll('.pkg-item').forEach(el => el.remove());
      clearInterval(spawnT);
      spawnT = setInterval(spawn, 760);
      spawn();
    }
    $('pkg-start').onclick = startGame;
  }

  openBtn.onclick = openGame;
})();
