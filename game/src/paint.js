// Hand-drawn canvas primitives shared by every postcard scene.
// All coordinates live in a fixed 640x480 picture space so a difference
// defined once lands on the same pixel in both twins.

export const W = 640;
export const H = 480;

/** Deterministic rng so decorative detail is identical in both twins. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}

export function circle(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function rrect(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.stroke();
}

export function glow(c, x, y, r, inner, outer = 'rgba(255,200,90,0)') {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

/** A puffy cloud built from overlapping ellipses. */
export function cloud(c, x, y, s, fill) {
  ellipse(c, x, y, 46 * s, 17 * s, fill);
  ellipse(c, x - 30 * s, y + 5 * s, 30 * s, 13 * s, fill);
  ellipse(c, x + 32 * s, y + 5 * s, 32 * s, 14 * s, fill);
  ellipse(c, x + 2 * s, y - 12 * s, 28 * s, 15 * s, fill);
}

/** Paper lantern hanging from (x, yTop) on a string. */
export function lantern(c, x, yTop, r, body, cap = '#7a3b1e') {
  line(c, x, yTop, x, yTop + 12, 'rgba(40,25,15,0.75)', 2);
  const cy = yTop + 12 + r * 0.92;
  glow(c, x, cy, r * 2.5, 'rgba(255,190,90,0.40)');
  ellipse(c, x, cy, r, r * 0.92, body);
  c.save();
  c.beginPath();
  c.ellipse(x, cy, r, r * 0.92, 0, 0, Math.PI * 2);
  c.clip();
  c.strokeStyle = 'rgba(120,40,20,0.35)';
  c.lineWidth = 1.6;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath();
    c.ellipse(x + k * r, cy, r * 0.34, r * 0.92, 0, 0, Math.PI * 2);
    c.stroke();
  }
  ellipse(c, x - r * 0.35, cy - r * 0.4, r * 0.3, r * 0.2, 'rgba(255,255,240,0.5)');
  c.restore();
  rect(c, x - r * 0.42, cy - r * 0.98, r * 0.84, 6, cap);
  rect(c, x - r * 0.42, cy + r * 0.9, r * 0.84, 6, cap);
  line(c, x, cy + r * 0.96 + 6, x, cy + r * 0.96 + 20, '#d94f30', 3);
  circle(c, x, cy + r * 0.96 + 23, 3.5, '#d94f30');
}

/** Round-canopy tree with a tapered trunk and speckled leaves. */
export function tree(c, x, y, s, leaf, leafDark, seed = 7) {
  poly(c, [[x - 5 * s, y], [x + 5 * s, y], [x + 2.4 * s, y - 52 * s], [x - 2.4 * s, y - 52 * s]], '#5d4030');
  line(c, x, y - 40 * s, x - 20 * s, y - 64 * s, '#5d4030', 5 * s);
  line(c, x, y - 44 * s, x + 21 * s, y - 68 * s, '#5d4030', 5 * s);
  const blobs = [[0, -88, 40], [-30, -66, 28], [30, -66, 29], [-12, -104, 26], [16, -102, 24]];
  for (const [dx, dy, r] of blobs) circle(c, x + dx * s, y + dy * s, r * s, leafDark);
  for (const [dx, dy, r] of blobs) circle(c, x + (dx - 4) * s, y + (dy - 5) * s, (r - 5) * s, leaf);
  const r = rng(seed);
  for (let i = 0; i < 26; i++) {
    const a = r() * Math.PI * 2;
    const d = r() * 44 * s;
    circle(c, x + Math.cos(a) * d, y - 84 * s + Math.sin(a) * d * 0.72, 2.6 * s, 'rgba(255,255,230,0.35)');
  }
}

/** Pine tree: stacked triangles with a snow option. */
export function pine(c, x, y, s, green, snow = false) {
  rect(c, x - 4 * s, y - 16 * s, 8 * s, 16 * s, '#4c3423');
  const tiers = [[46, 0], [38, -34], [29, -66], [19, -96]];
  for (const [half, dy] of tiers) {
    poly(c, [[x - half * s, y - 12 * s + dy * s], [x + half * s, y - 12 * s + dy * s], [x, y - 58 * s + dy * s]], green);
    if (snow) {
      poly(c, [[x - half * 0.45 * s, y - 34 * s + dy * s], [x + half * 0.45 * s, y - 34 * s + dy * s], [x, y - 58 * s + dy * s]], 'rgba(245,250,255,0.9)');
    }
  }
}

/** Simple front-facing house with roof, door and lit windows. */
export function house(c, x, y, w, h, wall, roof, winLit = '#ffd98a') {
  rect(c, x, y - h, w, h, wall);
  poly(c, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - w * 0.34]], roof);
  rrect(c, x + w / 2 - 8, y - 38, 16, 38, 7, '#5d4030');
  circle(c, x + w / 2 + 4.5, y - 19, 2.2, '#ffd166');
  for (const dx of [w * 0.2, w * 0.8]) {
    rect(c, x + dx - 8, y - h + 20, 16, 20, winLit);
    line(c, x + dx, y - h + 20, x + dx, y - h + 40, '#5d4030', 2.2);
    line(c, x + dx - 8, y - h + 30, x + dx + 8, y - h + 30, '#5d4030', 2.2);
  }
}

/** A little bird: two arcs, or a filled silhouette when `filled`. */
export function bird(c, x, y, s, stroke) {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke;
  c.lineWidth = 2.6 * s;
  c.lineCap = 'round';
  c.stroke();
}

/** Cat sitting, seen from the side-front. */
export function cat(c, x, y, s, fur, patch) {
  ellipse(c, x, y - 16 * s, 17 * s, 20 * s, fur); // body
  circle(c, x, y - 46 * s, 14.5 * s, fur); // head
  poly(c, [[x - 13 * s, y - 54 * s], [x - 11 * s, y - 70 * s], [x - 2 * s, y - 58 * s]], fur);
  poly(c, [[x + 13 * s, y - 54 * s], [x + 11 * s, y - 70 * s], [x + 2 * s, y - 58 * s]], fur);
  poly(c, [[x - 10.5 * s, y - 57 * s], [x - 9.6 * s, y - 65 * s], [x - 4.6 * s, y - 58 * s]], '#f2a7b8');
  poly(c, [[x + 10.5 * s, y - 57 * s], [x + 9.6 * s, y - 65 * s], [x + 4.6 * s, y - 58 * s]], '#f2a7b8');
  if (patch) ellipse(c, x + 8 * s, y - 30 * s, 9 * s, 12 * s, patch);
  ellipse(c, x, y - 8 * s, 10 * s, 12 * s, 'rgba(255,250,240,0.85)'); // chest
  // tail curling round the front
  c.beginPath();
  c.arc(x + 13 * s, y - 6 * s, 13 * s, Math.PI * 0.15, Math.PI * 1.25);
  c.strokeStyle = fur;
  c.lineWidth = 6.5 * s;
  c.lineCap = 'round';
  c.stroke();
  circle(c, x - 5.5 * s, y - 47 * s, 1.9 * s, '#2b2118');
  circle(c, x + 5.5 * s, y - 47 * s, 1.9 * s, '#2b2118');
  poly(c, [[x - 2 * s, y - 41 * s], [x + 2 * s, y - 41 * s], [x, y - 38.4 * s]], '#e0708a');
  for (const side of [-1, 1]) {
    line(c, x + side * 8 * s, y - 40 * s, x + side * 17 * s, y - 42 * s, 'rgba(60,45,35,0.55)', 1.3 * s);
    line(c, x + side * 8 * s, y - 38 * s, x + side * 17 * s, y - 36.4 * s, 'rgba(60,45,35,0.55)', 1.3 * s);
  }
  ellipse(c, x - 9 * s, y - 1.5 * s, 7 * s, 3.4 * s, fur);
  ellipse(c, x + 9 * s, y - 1.5 * s, 7 * s, 3.4 * s, fur);
}

/** Flower with petals around a centre. */
export function flower(c, x, y, s, petal, centre = '#ffd166') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * 7 * s, y + Math.sin(a) * 7 * s, 6.4 * s, 4.4 * s, petal, a);
  }
  circle(c, x, y, 4.6 * s, centre);
}

/** Star sparkle (four-point). */
export function sparkle(c, x, y, s, fill) {
  poly(c, [[x, y - 12 * s], [x + 3 * s, y - 3 * s], [x + 12 * s, y], [x + 3 * s, y + 3 * s],
    [x, y + 12 * s], [x - 3 * s, y + 3 * s], [x - 12 * s, y], [x - 3 * s, y - 3 * s]], fill);
}

/** Soft vignette + paper grain to make each panel feel printed. */
export function finishPostcard(c, seed = 3) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(30,16,40,0.20)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  const r = rng(seed);
  c.fillStyle = 'rgba(255,252,240,0.05)';
  for (let i = 0; i < 260; i++) c.fillRect(r() * W, r() * H, 1.6, 1.6);
}
