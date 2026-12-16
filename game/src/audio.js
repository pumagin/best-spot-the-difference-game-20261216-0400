// Tiny synthesized sound effects — no audio files, just WebAudio oscillators.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
  return muted;
}
export function isMuted() {
  return muted;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Bright two-note chime; pitch climbs with the combo. */
export function playFound(combo = 1) {
  const base = 660 * Math.pow(1.059, Math.min(combo - 1, 8));
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.24, 'sine', 0.16);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.08);
}

/** Low buzz for a wrong click. */
export function playWrong() {
  tone(196, 0, 0.22, 'sawtooth', 0.07, 147);
  tone(98, 0, 0.22, 'square', 0.045, 73);
}

/** Soft sparkle arpeggio for a hint. */
export function playHint() {
  [880, 1175, 1568].forEach((f, i) => tone(f, i * 0.07, 0.22, 'triangle', 0.1));
}

/** Little fanfare arpeggio on a win. */
export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.15));
  tone(1568, 0.58, 0.7, 'sine', 0.12);
}

/** Descending sigh when time runs out. */
export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.17, 0.4, 'triangle', 0.13));
}

/** UI click. */
export function playClick() {
  tone(740, 0, 0.07, 'triangle', 0.07);
}
