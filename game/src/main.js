// Postcard Pairs — The Lantern Atlas.
// Two hand-painted postcards, a handful of sneaky changes, one ticking clock.
// Click either twin where they differ; chain finds for combo points, spend
// hints wisely, and don't click wrong — the clock notices.

import { LEVELS } from './scenes.js';
import { W, H } from './paint.js';
import {
  playFound, playWrong, playHint, playWin, playLose, playClick,
  setMuted, isMuted,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('canvas-a');
const canvasB = $('canvas-b');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');
const overlay = $('overlay');
const overlayCard = $('overlay-card');
const toast = $('toast');

const SAVE_KEY = 'postcard-pairs-v1';
const COMBO_WINDOW_MS = 6000;
const WRONG_TIME_PENALTY = 5;
const WRONG_SCORE_PENALTY = 50;
const HINT_COST = 150;
const FOUND_POINTS = 100;

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot'); // cover | menu | win | play — freezes the clock for screenshots

function loadSave() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}
function storeSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    /* private mode: play on without saving */
  }
}
const save = loadSave();
if (!save.levels) save.levels = {};

const game = {
  levelIndex: 0,
  state: 'menu', // menu | playing | won | lost
  found: new Set(),
  score: 0,
  combo: 1,
  lastFindAt: 0,
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: 0,
  timeTotal: 1,
  hintTarget: null,
  hintUntil: 0,
  wrongMarks: [], // {x, y, panel, until}
  pops: [], // {x, y, at} expanding rings on a find
  particles: [], // confetti {x, y, vx, vy, born, life, col, panel}
  startedAt: 0,
};

// Offscreen base paintings, repainted once per level.
const baseA = document.createElement('canvas');
const baseB = document.createElement('canvas');
baseA.width = baseB.width = W;
baseA.height = baseB.height = H;

const level = () => LEVELS[game.levelIndex];
const remaining = () => level().diffs.filter((d) => !game.found.has(d.id));

function paintBases() {
  const lv = level();
  lv.paint(baseA.getContext('2d'), new Set());
  lv.paint(baseB.getContext('2d'), new Set(lv.diffs.map((d) => d.id)));
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function bump(id) {
  const el = $(id);
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

let toastTimer = 0;
function showToast(html, kind = '') {
  toast.innerHTML = html;
  toast.className = `show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = ''; }, 1500);
}

function syncHud() {
  const lv = level();
  $('level-name').textContent = `${lv.name} — ${lv.place}`;
  $('left-num').textContent = String(remaining().length);
  $('score-num').textContent = String(game.score);
  $('combo-num').textContent = `×${game.combo}`;
  $('hint-count').textContent = String(game.hintsLeft);
  $('btn-hint').disabled = game.state !== 'playing' || game.hintsLeft <= 0;
  $('timer-text').textContent = fmtTime(game.timeLeft);
  const frac = Math.max(0, Math.min(1, game.timeLeft / game.timeTotal));
  const bar = $('timer-bar');
  bar.style.width = `${frac * 100}%`;
  bar.className = game.timeLeft <= 12 ? 'danger' : frac <= 0.32 ? 'warn' : '';
  const best = save.levels[lv.id];
  $('best-label').textContent = best
    ? `Best on this postcard: ${best.score} pts ${'★'.repeat(best.stars)}${'☆'.repeat(3 - best.stars)}`
    : 'No score yet on this postcard — make it count.';
}

/* ------------------------------------------------------------------ */
/* Drawing: base painting + markers, pops, confetti, hint ring         */
/* ------------------------------------------------------------------ */
function drawPanel(ctx, base, panel, now) {
  ctx.drawImage(base, 0, 0);
  const lv = level();

  // hint ring: a shrinking dashed circle around the neighbourhood
  if (game.hintTarget && now < game.hintUntil) {
    const t = 1 - (game.hintUntil - now) / 2600;
    const rad = 96 - t * 34 + Math.sin(now / 130) * 5;
    ctx.beginPath();
    ctx.arc(game.hintTarget.x, game.hintTarget.y, rad, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,209,102,0.95)';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 9]);
    ctx.lineDashOffset = -now / 28;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // on a loss, reveal what was still hiding
  if (game.state === 'lost') {
    for (const d of remaining()) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,209,102,0.95)';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([8, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // found markers on BOTH twins
  for (const d of lv.diffs) {
    if (!game.found.has(d.id)) continue;
    const pop = game.pops.find((p) => p.id === d.id);
    const age = pop ? (now - pop.at) / 450 : 1;
    const scale = age < 1 ? 0.4 + 0.6 * (1 - Math.pow(1 - age, 3)) + Math.sin(age * Math.PI) * 0.22 : 1;
    const rad = d.r * 0.82 * scale;
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
    ctx.strokeStyle = '#ff5d73';
    ctx.lineWidth = 4;
    ctx.stroke();
    // tick badge at the top-right of the ring
    const bx = d.x + rad * 0.72;
    const by = d.y - rad * 0.72;
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#52e0a4';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.strokeStyle = '#0d3a26';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // expanding pop rings
  for (const p of game.pops) {
    const age = (now - p.at) / 550;
    if (age >= 1) continue;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 18 + age * 58, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(82,224,164,${0.75 * (1 - age)})`;
    ctx.lineWidth = 5 * (1 - age) + 1;
    ctx.stroke();
  }

  // wrong-click red X
  for (const m of game.wrongMarks) {
    if (m.panel !== panel || now > m.until) continue;
    const s = 17;
    ctx.beginPath();
    ctx.moveTo(m.x - s, m.y - s);
    ctx.lineTo(m.x + s, m.y + s);
    ctx.moveTo(m.x + s, m.y - s);
    ctx.lineTo(m.x - s, m.y + s);
    ctx.strokeStyle = '#ff3b57';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(m.x, m.y, 27, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,59,87,0.65)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  // confetti
  for (const p of game.particles) {
    if (p.panel !== panel) continue;
    const age = (now - p.born) / p.life;
    if (age >= 1) continue;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 130 * age * age;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.rot + age * 7);
    ctx.globalAlpha = 1 - age;
    ctx.fillStyle = p.col;
    ctx.fillRect(-4.5, -2.6, 9, 5.2);
    ctx.restore();
  }
}

function burst(x, y, now) {
  const cols = ['#ffd166', '#ff5d73', '#52e0a4', '#8ecbff', '#ffb340'];
  for (const panel of ['a', 'b']) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 34 + Math.random() * 96;
      game.particles.push({
        x, y, panel, born: now, life: 750 + Math.random() * 450,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 66,
        rot: Math.random() * Math.PI, col: cols[i % cols.length],
      });
    }
  }
}

let lastTick = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (game.state === 'playing' && !shotMode) {
    game.timeLeft -= dt;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      loseLevel();
    }
    syncHud();
  }
  if (shotMode === 'hint' && game.hintTarget) game.hintUntil = now + 1500;
  game.pops = game.pops.filter((p) => now - p.at < 700);
  game.wrongMarks = game.wrongMarks.filter((m) => now < m.until);
  game.particles = game.particles.filter((p) => now - p.born < p.life);
  drawPanel(ctxA, baseA, 'a', now);
  drawPanel(ctxB, baseB, 'b', now);
  requestAnimationFrame(frame);
}

/* ------------------------------------------------------------------ */
/* Game flow                                                           */
/* ------------------------------------------------------------------ */
function startLevel(index) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  const lv = level();
  game.state = 'playing';
  game.found = new Set();
  game.score = 0;
  game.combo = 1;
  game.lastFindAt = 0;
  game.mistakes = 0;
  game.hintsLeft = lv.hints;
  game.timeLeft = lv.time;
  game.timeTotal = lv.time;
  game.hintTarget = null;
  game.wrongMarks = [];
  game.pops = [];
  game.particles = [];
  game.startedAt = performance.now();
  paintBases();
  overlay.classList.add('hidden');
  syncHud();
}

function starsFor() {
  const fracLeft = game.timeLeft / game.timeTotal;
  if (game.mistakes === 0 && fracLeft > 0.22) return 3;
  if (game.mistakes <= 3) return 2;
  return 1;
}

function winLevel() {
  game.state = 'won';
  const bonus = Math.ceil(game.timeLeft) * 10;
  game.score += bonus;
  const stars = starsFor();
  const lv = level();
  const prev = save.levels[lv.id];
  if (!prev || game.score > prev.score) {
    save.levels[lv.id] = { score: game.score, stars: Math.max(stars, prev?.stars || 0) };
  } else if (stars > prev.stars) {
    prev.stars = stars;
  }
  storeSave();
  playWin();
  syncHud();
  const isLast = game.levelIndex >= LEVELS.length - 1;
  overlayCard.innerHTML = `
    <div class="stars">${'★'.repeat(stars)}<span class="dim">${'★'.repeat(3 - stars)}</span></div>
    <h2>Postcard solved!</h2>
    <p class="sub">Every change on <b>${lv.name}</b> found with ${fmtTime(game.timeLeft)} to spare
      (time bonus +${bonus})${game.mistakes ? `, ${game.mistakes} wrong click${game.mistakes > 1 ? 's' : ''}` : ', not a single wrong click'}.</p>
    <div class="big-score">${game.score} points</div>
    <div class="overlay-actions">
      ${isLast ? '' : '<button class="primary" id="ov-next" type="button">Next postcard →</button>'}
      <button id="ov-replay" type="button">↻ Play again</button>
      <button id="ov-menu" type="button">☰ All postcards</button>
    </div>`;
  overlay.classList.remove('hidden');
  if (!isLast) $('ov-next').onclick = () => { playClick(); startLevel(game.levelIndex + 1); };
  $('ov-replay').onclick = () => { playClick(); startLevel(game.levelIndex); };
  $('ov-menu').onclick = () => { playClick(); showMenu(); };
}

function loseLevel() {
  if (game.state !== 'playing') return;
  game.state = 'lost';
  playLose();
  syncHud();
  const lv = level();
  const left = remaining().length;
  overlayCard.innerHTML = `
    <h2>Out of time!</h2>
    <p class="sub">${left} change${left > 1 ? 's were' : ' was'} still hiding on <b>${lv.name}</b> —
      the dashed rings on the postcards show where. The twins keep their secrets… this time.</p>
    <div class="big-score">${game.score} points · ${game.found.size}/${lv.diffs.length} found</div>
    <div class="overlay-actions">
      <button class="primary" id="ov-retry" type="button">↻ Try again</button>
      <button id="ov-menu" type="button">☰ All postcards</button>
    </div>`;
  overlay.classList.remove('hidden');
  $('ov-retry').onclick = () => { playClick(); startLevel(game.levelIndex); };
  $('ov-menu').onclick = () => { playClick(); showMenu(); };
}

function showMenu() {
  game.state = 'menu';
  const cards = LEVELS.map((lv, i) => {
    const best = save.levels[lv.id];
    const stars = best ? best.stars : 0;
    return `
      <button class="level-card" type="button" data-level="${i}">
        <span class="lc-key">${i + 1}</span>
        <canvas width="320" height="240" data-thumb="${i}"></canvas>
        <span class="lc-body" style="display:block">
          <span class="lc-name">${lv.name}</span>
          <span class="lc-meta" style="display:block">${lv.diffs.length} changes · ${fmtTime(lv.time)} · ${lv.hints} hints${best ? ` · best ${best.score}` : ''}</span>
          <span class="lc-stars">${'★'.repeat(stars)}<span class="dim">${'★'.repeat(3 - stars)}</span></span>
        </span>
      </button>`;
  }).join('');
  overlayCard.innerHTML = `
    <h2>✦ Postcard Pairs</h2>
    <p class="sub">Six postcards from the Lantern Atlas, each printed twice — but the twin
      is never quite identical. Spot every change before the clock runs out.
      Click <b>either</b> picture; chain finds for combos; wrong clicks cost 5 seconds.</p>
    <div class="level-grid">${cards}</div>
    <p class="sub" style="margin:4px 0 0">Keys: <kbd>1</kbd>–<kbd>6</kbd> pick a postcard · <kbd>H</kbd> hint · <kbd>R</kbd> restart · <kbd>M</kbd> mute · <kbd>Esc</kbd> menu</p>`;
  overlay.classList.remove('hidden');
  // paint thumbnails from the real scene painters
  overlayCard.querySelectorAll('canvas[data-thumb]').forEach((cv) => {
    const lv = LEVELS[Number(cv.dataset.thumb)];
    const c = cv.getContext('2d');
    c.scale(0.5, 0.5);
    lv.paint(c, new Set(lv.diffs.map((d) => d.id)));
  });
  overlayCard.querySelectorAll('.level-card').forEach((btn) => {
    btn.onclick = () => { playClick(); startLevel(Number(btn.dataset.level)); };
  });
  syncHud();
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */
function handleClick(panel, evt) {
  if (game.state !== 'playing') return;
  const canvas = panel === 'a' ? canvasA : canvasB;
  const rect = canvas.getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * W;
  const y = ((evt.clientY - rect.top) / rect.height) * H;
  const now = performance.now();

  const hit = remaining()
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter(({ d, dist }) => dist <= d.r)
    .sort((p, q) => p.dist - q.dist)[0];

  if (hit) {
    const d = hit.d;
    game.found.add(d.id);
    game.combo = now - game.lastFindAt <= COMBO_WINDOW_MS
      ? Math.min(5, game.combo + 1)
      : 1;
    game.lastFindAt = now;
    const gained = FOUND_POINTS * game.combo;
    game.score += gained;
    if (game.hintTarget && game.hintTarget.id === d.id) game.hintTarget = null;
    game.pops.push({ id: d.id, x: d.x, y: d.y, at: now });
    burst(d.x, d.y, now);
    playFound(game.combo);
    bump('stat-left');
    if (game.combo > 1) bump('stat-combo');
    showToast(`+${gained}<div style="font-size:21px;font-weight:700">${d.label}</div>`, 'good');
    syncHud();
    if (remaining().length === 0) {
      setTimeout(winLevel, 650);
      game.state = 'won'; // freeze the clock during the celebration
    }
  } else {
    // clicking an already-found ring is forgiven
    const already = level().diffs.some(
      (d) => game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
    );
    if (already) return;
    game.mistakes += 1;
    game.combo = 1;
    game.score = Math.max(0, game.score - WRONG_SCORE_PENALTY);
    game.timeLeft = Math.max(0, game.timeLeft - WRONG_TIME_PENALTY);
    game.wrongMarks.push({ x, y, panel, until: now + 800 });
    playWrong();
    const panelEl = $(panel === 'a' ? 'panel-a' : 'panel-b');
    panelEl.classList.remove('shake');
    void panelEl.offsetWidth;
    panelEl.classList.add('shake');
    showToast(`−${WRONG_TIME_PENALTY}s<div style="font-size:21px;font-weight:700">nothing changed there</div>`, 'bad');
    syncHud();
    if (game.timeLeft <= 0) loseLevel();
  }
}

canvasA.addEventListener('pointerdown', (e) => handleClick('a', e));
canvasB.addEventListener('pointerdown', (e) => handleClick('b', e));

function useHint() {
  if (game.state !== 'playing' || game.hintsLeft <= 0) return;
  const left = remaining();
  if (!left.length) return;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintTarget = left[Math.floor(Math.random() * left.length)];
  game.hintUntil = performance.now() + 2600;
  playHint();
  showToast(`<div style="font-size:26px;font-weight:800">Look inside the golden ring…</div>`);
  syncHud();
}

function toggleMute() {
  const nowMuted = setMuted(!isMuted());
  $('btn-mute').textContent = nowMuted ? '✕' : '♪';
  $('btn-mute').title = nowMuted ? 'Sound off (M)' : 'Sound on (M)';
  if (!nowMuted) playClick();
}

$('btn-hint').onclick = useHint;
$('btn-restart').onclick = () => { playClick(); startLevel(game.levelIndex); };
$('btn-mute').onclick = toggleMute;
$('btn-menu').onclick = () => { playClick(); showMenu(); };

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'm') { toggleMute(); return; }
  if (game.state === 'menu') {
    const n = Number(k);
    if (n >= 1 && n <= LEVELS.length) startLevel(n - 1);
    return;
  }
  if (k === 'escape') { showMenu(); return; }
  if (k === 'r') { startLevel(game.levelIndex); return; }
  if (k === 'h') { useHint(); return; }
  if ((game.state === 'won' || game.state === 'lost') && (k === 'enter' || k === ' ')) {
    const primary = overlayCard.querySelector('.primary');
    if (primary) primary.click();
  }
});

/* ------------------------------------------------------------------ */
/* Boot — normally the menu; ?shot=… stages a real mid-game moment     */
/* for screenshots (clock frozen, some differences already found).     */
/* ------------------------------------------------------------------ */
function stageShot() {
  const lvl = Math.max(0, Math.min(LEVELS.length - 1, Number(params.get('level') || 2) - 1));
  startLevel(lvl);
  if (shotMode === 'menu') {
    showMenu();
    return;
  }
  const foundCount = Math.max(0, Math.min(level().diffs.length, Number(params.get('found') || 3)));
  const now = performance.now();
  level().diffs.slice(0, foundCount).forEach((d, i) => {
    game.found.add(d.id);
    game.pops.push({ id: d.id, x: d.x, y: d.y, at: now - 900 - i * 10 });
  });
  game.combo = Math.min(5, Math.max(1, foundCount));
  game.score = foundCount * 100 + (foundCount > 1 ? 200 : 0);
  game.timeLeft = Math.round(level().time * 0.58);
  if (shotMode === 'hint') {
    game.hintTarget = remaining()[0];
    game.hintUntil = now + 1500;
    game.hintsLeft = level().hints - 1;
  }
  if (shotMode === 'win') {
    game.found = new Set(level().diffs.map((d) => d.id));
    game.timeLeft = 47;
    game.score = 1450;
    game.state = 'playing';
    winLevel();
    return;
  }
  syncHud();
}

paintBases();
if (shotMode) stageShot();
else showMenu();
requestAnimationFrame(frame);
