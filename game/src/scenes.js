// Six hand-painted postcards. Each level paints BOTH twins from the same
// function: the left twin passes an empty variant set, the right twin
// passes the set of difference ids. Every difference is therefore a real,
// named change in the scene data — added, removed, recoloured or moved —
// at the exact coordinates the player must click.

import {
  W, H, rng, sky, circle, ellipse, rect, rrect, poly, line, glow,
  cloud, lantern, tree, pine, house, bird, cat, flower, sparkle, finishPostcard,
} from './paint.js';

/* ------------------------------------------------------------------ */
/* Level 1 — Harbor at Dawn                                            */
/* ------------------------------------------------------------------ */
function paintHarbor(c, v) {
  sky(c, [[0, '#7d6bb5'], [0.38, '#e88ca0'], [0.62, '#ffc98a'], [0.72, '#ffe3ae']]);
  // sun + halo
  glow(c, 215, 268, 150, 'rgba(255,214,140,0.75)');
  circle(c, 215, 268, 44, '#fff3c4');
  circle(c, 215, 268, 37, '#ffe9a3');
  cloud(c, 105, 78, 1.05, 'rgba(255,225,220,0.92)');
  cloud(c, 415, 58, 0.8, 'rgba(255,215,225,0.85)');
  cloud(c, 545, 128, 0.65, 'rgba(255,230,215,0.8)');
  cloud(c, 300, 128, 0.55, 'rgba(255,220,220,0.7)');
  // birds — difference: one extra bird joins the flock
  bird(c, 392, 96, 1, '#4a3560');
  bird(c, 428, 78, 0.8, '#4a3560');
  bird(c, 360, 72, 0.7, '#4a3560');
  if (v.has('bird')) bird(c, 468, 104, 0.95, '#4a3560');
  // far headland
  poly(c, [[0, 300], [90, 262], [185, 288], [260, 300], [260, 330], [0, 330]], '#8a6a9e');
  poly(c, [[430, 306], [540, 272], [640, 292], [640, 330], [430, 330]], '#7d5f96');
  // sea
  const sea = c.createLinearGradient(0, 312, 0, H);
  sea.addColorStop(0, '#f7b98a');
  sea.addColorStop(0.25, '#d97f96');
  sea.addColorStop(0.6, '#5f7fa8');
  sea.addColorStop(1, '#33507e');
  c.fillStyle = sea;
  c.fillRect(0, 312, W, H - 312);
  // sun path on the water
  const r = rng(11);
  for (let i = 0; i < 46; i++) {
    const y = 322 + r() * 140;
    const spread = 26 + (y - 312) * 0.55;
    const x = 215 + (r() - 0.5) * 2 * spread;
    line(c, x - 12 - r() * 16, y, x + 12 + r() * 16, y, 'rgba(255,226,160,0.55)', 3);
  }
  for (let i = 0; i < 34; i++) {
    const x = r() * W, y = 326 + r() * 142;
    line(c, x, y, x + 14 + r() * 22, y, 'rgba(255,255,255,0.28)', 2.4);
  }
  // shore houses, left
  rect(c, 0, 300, 168, 26, '#6b4a63');
  house(c, 18, 308, 62, 66, '#f4e3c8', '#b8503f');
  house(c, 92, 308, 54, 52, '#e8d7f0', '#6a4a8a');
  // difference: one window goes dark
  if (v.has('window')) rect(c, 22, 262, 16, 20, '#4a3a55');
  // lighthouse on rocks, right
  poly(c, [[492, 352], [540, 316], [600, 330], [628, 356], [620, 380], [500, 380]], '#4c3a5e');
  poly(c, [[512, 356], [560, 328], [606, 348], [600, 372], [520, 372]], '#5d4870');
  const lx = 556;
  poly(c, [[lx - 21, 330], [lx + 21, 330], [lx + 14, 196], [lx - 14, 196]], '#f6ecd9');
  poly(c, [[lx - 19.4, 300], [lx + 19.4, 300], [lx + 17.6, 268], [lx - 17.6, 268]], '#d94f30');
  poly(c, [[lx - 16.2, 240], [lx + 16.2, 240], [lx + 14.8, 214], [lx - 14.8, 214]], '#d94f30');
  rect(c, lx - 19, 186, 38, 10, '#3c2c50');
  rect(c, lx - 12, 158, 24, 28, '#3c2c50');
  // difference: the lamp is lit in one twin, dark in the other
  if (!v.has('lamp')) {
    glow(c, lx, 172, 66, 'rgba(255,220,130,0.85)');
    rect(c, lx - 8, 162, 16, 20, '#ffe9a3');
  } else {
    rect(c, lx - 8, 162, 16, 20, '#5a6a86');
  }
  poly(c, [[lx - 17, 158], [lx + 17, 158], [lx, 132]], '#b8503f');
  circle(c, lx, 130, 4.5, '#3c2c50');
  rrect(c, lx - 8, 292, 16, 26, 7, '#5d4030');
  // big sailboat, centre
  const bx = 332, by = 392;
  ellipse(c, bx, by + 26, 86, 10, 'rgba(20,30,60,0.35)');
  line(c, bx, by - 8, bx, by - 196, '#5d4030', 5);
  // difference: the pennant changes colour
  poly(c, [[bx, by - 196], [bx + 44, by - 186], [bx, by - 174]], v.has('flag') ? '#8a5fd6' : '#e64560');
  // mainsail with a painted star — difference: the star is missing
  poly(c, [[bx + 6, by - 188], [bx + 6, by - 22], [bx + 82, by - 22]], '#fff6e3');
  poly(c, [[bx + 6, by - 188], [bx + 6, by - 22], [bx + 30, by - 22]], 'rgba(232,140,160,0.35)');
  if (!v.has('sailstar')) sparkle(c, bx + 34, by - 92, 1.7, '#e8a13a');
  poly(c, [[bx - 6, by - 168], [bx - 6, by - 22], [bx - 66, by - 22]], '#ffe3c2');
  poly(c, [[bx - 6, by - 168], [bx - 6, by - 22], [bx - 26, by - 22]], 'rgba(217,79,48,0.28)');
  line(c, bx - 70, by - 18, bx + 88, by - 18, '#5d4030', 5);
  poly(c, [[bx - 78, by - 14], [bx + 92, by - 14], [bx + 66, by + 24], [bx - 52, by + 24]], '#a8502f');
  poly(c, [[bx - 78, by - 14], [bx + 92, by - 14], [bx + 86, by - 2], [bx - 72, by - 2]], '#c96a3f');
  circle(c, bx - 34, by + 6, 7, '#ffe9a3');
  circle(c, bx + 2, by + 6, 7, '#ffe9a3');
  circle(c, bx + 38, by + 6, 7, '#ffe9a3');
  // small rowboat, left
  ellipse(c, 118, 414, 58, 8, 'rgba(20,30,60,0.35)');
  poly(c, [[62, 392], [176, 392], [158, 416], [82, 416]], '#3f7d8c');
  poly(c, [[62, 392], [176, 392], [170, 402], [68, 402]], '#57a3b5');
  line(c, 118, 392, 160, 362, '#8a6844', 5);
  ellipse(c, 166, 358, 12, 5, '#a87c50', -0.7);
  circle(c, 104, 384, 10, '#f2c49b');
  poly(c, [[88, 380], [120, 380], [104, 366]], '#e8c85a'); // straw hat
  // buoy — difference: it changes colour
  const buoyCol = v.has('buoy') ? '#ffd166' : '#e64560';
  ellipse(c, 466, 432, 30, 7, 'rgba(20,30,60,0.3)');
  poly(c, [[452, 430], [480, 430], [472, 402], [460, 402]], buoyCol);
  rect(c, 456, 414, 20, 7, '#fff6e3');
  circle(c, 466, 398, 6, buoyCol);
  // dock foreground
  poly(c, [[0, 448], [268, 448], [300, 480], [0, 480]], '#7a5638');
  for (let i = 0; i < 7; i++) line(c, 6 + i * 42, 450, 16 + i * 44, 480, 'rgba(50,32,18,0.55)', 3);
  line(c, 0, 448, 268, 448, '#96703f', 5);
  rect(c, 238, 420, 10, 30, '#5d4030');
  // cat on the dock + fish bucket — difference: the bucket is gone
  cat(c, 74, 452, 0.92, '#e8913a', '#c96a2a');
  if (!v.has('bucket')) {
    poly(c, [[158, 424], [192, 424], [186, 452], [164, 452]], '#57a3b5');
    rect(c, 156, 418, 38, 8, '#3f7d8c');
    poly(c, [[168, 418], [182, 404], [184, 418]], '#c8d8e8'); // fish tail
    circle(c, 175, 414, 3, '#8fb3cc');
  }
  finishPostcard(c, 11);
}

/* ------------------------------------------------------------------ */
/* Level 2 — Night Market                                              */
/* ------------------------------------------------------------------ */
function stall(c, x, y, w, awningA, awningB, body) {
  // posts + counter
  rect(c, x + 4, y - 128, 8, 128, '#4c3423');
  rect(c, x + w - 12, y - 128, 8, 128, '#4c3423');
  rect(c, x - 4, y - 58, w + 8, 58, body);
  rect(c, x - 8, y - 66, w + 16, 12, '#8a6844');
  // striped canopy: a shallow pitched roof with a scalloped valance
  for (let i = 0; i < 6; i++) {
    const sx = x - 14 + i * ((w + 28) / 6);
    const sw = (w + 28) / 6;
    poly(c, [[sx, y - 132], [sx + sw, y - 132], [sx + sw - 3, y - 162], [sx + 3, y - 162]],
      i % 2 ? awningB : awningA);
    ellipse(c, sx + sw / 2, y - 130, sw / 2, 8, i % 2 ? awningB : awningA);
  }
  line(c, x - 14, y - 162, x + w + 14, y - 162, 'rgba(30,18,40,0.55)', 4);
  glow(c, x + w / 2, y - 96, w * 0.62, 'rgba(255,190,100,0.34)');
}

function paintMarket(c, v) {
  sky(c, [[0, '#141b3d'], [0.55, '#2c2a5e'], [1, '#4a2c5e']]);
  const r = rng(23);
  for (let i = 0; i < 90; i++) {
    const x = r() * W, y = r() * 210;
    circle(c, x, y, 0.9 + r() * 1.6, `rgba(255,246,220,${0.35 + r() * 0.6})`);
  }
  // moon — difference: crescent becomes full
  glow(c, 548, 70, 74, 'rgba(255,240,200,0.5)');
  circle(c, 548, 70, 30, '#fdf3d0');
  if (!v.has('moon')) circle(c, 532, 60, 26, '#1c2150');
  else { circle(c, 538, 62, 5, '#e8d9ae'); circle(c, 558, 80, 4, '#e8d9ae'); circle(c, 552, 56, 3.4, '#e8d9ae'); }
  // rooftops silhouette
  poly(c, [[0, 210], [70, 168], [150, 196], [230, 158], [320, 192], [410, 162], [500, 196], [580, 170], [640, 200], [640, 260], [0, 260]], '#221a44');
  for (let i = 0; i < 16; i++) rect(c, 18 + r() * 600, 196 + r() * 34, 9, 12, 'rgba(255,205,120,0.85)');
  // street
  rect(c, 0, 404, W, 76, '#33254e');
  for (let i = 0; i < 12; i++) ellipse(c, 30 + i * 54, 446 + (i % 2) * 18, 26, 6, 'rgba(255,255,255,0.05)');
  glow(c, 320, 420, 330, 'rgba(255,180,90,0.16)');
  // string lights across the top — difference: one big bulb is missing
  const wire = (y0, sag) => {
    c.beginPath();
    c.moveTo(-6, y0);
    c.quadraticCurveTo(W / 2, y0 + sag * 2, W + 6, y0 - 8);
    c.strokeStyle = 'rgba(10,8,24,0.85)';
    c.lineWidth = 2.4;
    c.stroke();
  };
  wire(46, 40);
  const bulbCols = ['#ffd166', '#ff8fa0', '#8ff5c8', '#ffb340', '#a8c8ff'];
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const x = -6 + t * (W + 12);
    const y = (1 - t) * (1 - t) * 46 + 2 * (1 - t) * t * 126 + t * t * 38;
    if (v.has('bulb') && i === 3) continue;
    line(c, x, y, x, y + 8, 'rgba(10,8,24,0.85)', 2);
    glow(c, x, y + 15, 17, 'rgba(255,205,110,0.55)');
    circle(c, x, y + 15, 6.4, bulbCols[i % bulbCols.length]);
  }
  // three stalls
  stall(c, 26, 408, 168, v.has('awning') ? '#3f9d8c' : '#d94f30', '#f6ecd9', '#5d3a5e');
  stall(c, 236, 408, 168, '#e8a13a', '#7a3b6e', '#4a3a6e');
  stall(c, 446, 408, 168, '#3f7d8c', '#f6ecd9', '#5e3a4a');
  // vendors behind their counters: aprons, faces, little caps
  const vendorCols = ['#c95d7e', '#3f9d8c', '#e8a13a'];
  [110, 320, 530].forEach((vx, i) => {
    poly(c, [[vx - 19, 346], [vx + 19, 346], [vx + 13, 308], [vx - 13, 308]], vendorCols[i]);
    poly(c, [[vx - 10, 346], [vx + 10, 346], [vx + 8, 318], [vx - 8, 318]], '#f6ecd9');
    circle(c, vx, 296, 13, '#f2c49b');
    poly(c, [[vx - 14, 290], [vx + 14, 290], [vx + 9, 278], [vx - 9, 278]], '#7a3b2e');
    circle(c, vx - 4.5, 297, 1.8, '#2b2118');
    circle(c, vx + 4.5, 297, 1.8, '#2b2118');
    c.beginPath(); c.arc(vx, 301, 4.5, Math.PI * 0.15, Math.PI * 0.85);
    c.strokeStyle = '#a85a40'; c.lineWidth = 2; c.stroke();
  });
  // left stall: fruit crates — difference: oranges become green apples
  const fruit = v.has('fruit') ? '#8fd14f' : '#ff9435';
  for (const [cx, col] of [[66, fruit], [118, '#e64560'], [66, '#ffd166']]) {
    const cy = col === '#ffd166' ? 372 : 330;
    const ccx = col === '#ffd166' ? 92 : cx;
    rect(c, ccx - 26, cy, 52, 30, '#8a6844');
    line(c, ccx - 26, cy + 10, ccx + 26, cy + 10, '#6e5233', 3);
    for (let i = 0; i < 5; i++) circle(c, ccx - 17 + i * 9, cy - 4 - (i % 2) * 6, 7.5, col);
    for (let i = 0; i < 4; i++) circle(c, ccx - 12 + i * 9, cy - 15, 7, col);
  }
  // centre stall: steaming bowls — difference: one bowl is gone
  for (const bx of [272, 320, 368]) {
    if (v.has('bowl') && bx === 320) continue;
    poly(c, [[bx - 19, 330], [bx + 19, 330], [bx + 12, 346], [bx - 12, 346]], '#f0e6d2');
    ellipse(c, bx, 330, 19, 5.5, '#e8a13a');
    circle(c, bx - 6, 329, 4, '#7fb069');
    circle(c, bx + 7, 330, 3.6, '#e64560');
    c.beginPath();
    c.moveTo(bx - 5, 320);
    c.quadraticCurveTo(bx - 11, 308, bx - 4, 298);
    c.moveTo(bx + 6, 320);
    c.quadraticCurveTo(bx + 12, 308, bx + 5, 298);
    c.strokeStyle = 'rgba(255,255,255,0.65)';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.stroke();
  }
  // big pot centre stall
  ellipse(c, 320, 386, 34, 22, '#3c3c50');
  ellipse(c, 320, 370, 34, 9, '#565670');
  ellipse(c, 320, 369, 27, 6.5, '#d97f3a');
  // right stall: jars and watermelons
  for (const [jx, col] of [[486, '#c96a3f'], [522, '#3f7d8c'], [558, '#8a5fd6']]) {
    ellipse(c, jx, 322, 15, 19, col);
    rect(c, jx - 8, 298, 16, 9, col);
    ellipse(c, jx - 5, 314, 4.5, 9, 'rgba(255,255,255,0.35)');
  }
  for (const [mx, my] of [[496, 382], [540, 382], [518, 360]]) {
    ellipse(c, mx, my, 24, 17, '#2f7d4f');
    c.save();
    c.beginPath(); c.ellipse(mx, my, 24, 17, 0, 0, Math.PI * 2); c.clip();
    for (const k of [-14, -5, 5, 14]) line(c, mx + k, my - 18, mx + k * 0.6, my + 18, '#1e5c38', 4);
    c.restore();
  }
  // hanging lanterns — difference: the middle one changes colour
  lantern(c, 110, 196, 21, '#e64560');
  lantern(c, 320, 196, 23, v.has('lantern') ? '#3fbf8c' : '#ffb340');
  lantern(c, 530, 196, 21, '#ff7a45');
  // hanging sign, right of centre — difference: star becomes a moon
  line(c, 428, 168, 428, 188, 'rgba(10,8,24,0.9)', 3);
  rrect(c, 404, 188, 48, 56, 8, '#7a3b2e');
  rrect(c, 409, 193, 38, 46, 6, '#96603f');
  if (!v.has('sign')) sparkle(c, 428, 216, 1.35, '#ffd166');
  else { circle(c, 428, 216, 13, '#ffd166'); circle(c, 434, 211, 11, '#96603f'); }
  // cat in the street — difference: the cat has wandered off
  if (!v.has('cat')) cat(c, 212, 452, 0.85, '#4a4258', '#332c40');
  ellipse(c, 452, 456, 40, 7, 'rgba(0,0,0,0.3)');
  rect(c, 430, 424, 44, 30, '#8a6844');
  circle(c, 442, 420, 8, '#ffd166');
  circle(c, 460, 418, 8, '#ff9435');
  finishPostcard(c, 23);
}

/* ------------------------------------------------------------------ */
/* Level 3 — Tea Garden                                                */
/* ------------------------------------------------------------------ */
function paintGarden(c, v) {
  sky(c, [[0, '#bfe3f2'], [0.5, '#e6f3e2'], [1, '#fdf3d0']]);
  glow(c, 96, 74, 110, 'rgba(255,240,190,0.8)');
  circle(c, 96, 74, 30, '#fff6d8');
  cloud(c, 300, 62, 0.85, 'rgba(255,255,255,0.92)');
  cloud(c, 520, 96, 0.6, 'rgba(255,255,255,0.85)');
  // crane in the sky — difference: it has flown away
  if (!v.has('crane')) {
    ellipse(c, 382, 92, 21, 8, '#ffffff', -0.12);
    line(c, 398, 88, 414, 76, '#ffffff', 6);
    circle(c, 416, 75, 5.5, '#ffffff');
    poly(c, [[420, 73], [434, 77], [420, 79]], '#e8a13a');
    circle(c, 414, 70, 3.4, '#e64560');
    poly(c, [[372, 88], [338, 62], [356, 92]], '#e8eef2');
    poly(c, [[378, 96], [352, 116], [368, 100]], '#d4dee6');
    line(c, 364, 98, 340, 108, '#5a6a76', 2.6);
  }
  // layered hills
  poly(c, [[0, 240], [120, 176], [260, 222], [400, 168], [540, 214], [640, 186], [640, 330], [0, 330]], '#9dc98f');
  poly(c, [[0, 286], [160, 232], [340, 272], [500, 238], [640, 272], [640, 360], [0, 360]], '#74b06a');
  const r = rng(37);
  for (let i = 0; i < 40; i++) {
    const x = r() * W, y = 216 + r() * 70;
    circle(c, x, y, 9 + r() * 13, 'rgba(70,130,70,0.5)');
  }
  // pagoda, right
  const px = 528;
  rect(c, px - 34, 300, 68, 74, '#f0e0c4');
  rect(c, px - 26, 238, 52, 64, '#f6ecd9');
  rect(c, px - 18, 190, 36, 50, '#f0e0c4');
  for (const [ry, rw] of [[196, 66], [244, 80], [306, 94]]) {
    // curved eaves sweeping up at the corners
    c.beginPath();
    c.moveTo(px - rw / 2 - 16, ry - 10);
    c.quadraticCurveTo(px - rw / 4, ry + 2, px, ry - 2);
    c.quadraticCurveTo(px + rw / 4, ry + 2, px + rw / 2 + 16, ry - 10);
    c.lineTo(px + rw / 2 - 14, ry - 28);
    c.lineTo(px - rw / 2 + 14, ry - 28);
    c.closePath();
    c.fillStyle = '#3f6d5e';
    c.fill();
    line(c, px - rw / 2 + 14, ry - 28, px + rw / 2 - 14, ry - 28, '#2f574a', 5);
    for (let i = -2; i <= 2; i++) {
      line(c, px + i * rw * 0.16, ry - 26, px + i * rw * 0.2, ry - 4, 'rgba(20,50,40,0.4)', 2.4);
    }
  }
  line(c, px, 170, px, 138, '#8a6844', 4);
  // difference: the golden ball on the spire is missing
  if (!v.has('spire')) { glow(c, px, 130, 26, 'rgba(255,210,110,0.7)'); circle(c, px, 130, 9, '#e8a13a'); }
  for (const wy of [214, 264, 326]) {
    rrect(c, px - 11, wy, 22, 28, 10, '#7a4a2e');
    circle(c, px + 5, wy + 14, 2.4, '#ffd166');
  }
  for (const wx of [px - 24, px + 14]) rect(c, wx, 318, 12, 18, '#ffd98a');
  // cherry tree, left — difference: one blossom cluster turns white
  poly(c, [[118, 356], [134, 356], [130, 262], [122, 262]], '#5d4030');
  line(c, 126, 292, 74, 238, '#5d4030', 9);
  line(c, 128, 278, 186, 226, '#5d4030', 8);
  line(c, 127, 262, 128, 200, '#5d4030', 7);
  const blossom = (x, y, rad, col) => {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      circle(c, x + Math.cos(a) * rad * 0.55, y + Math.sin(a) * rad * 0.45, rad * 0.52, col);
    }
    circle(c, x, y, rad * 0.55, col);
  };
  blossom(74, 222, 52, '#f2a7c3');
  blossom(188, 210, 48, '#f6b8d0');
  blossom(128, 168, 56, '#f2a7c3');
  blossom(128, 168, 40, '#f9c9dc');
  blossom(66, 214, 34, '#f9c9dc');
  blossom(196, 200, 30, v.has('blossom') ? '#fff6ec' : '#f9c9dc');
  for (let i = 0; i < 22; i++) {
    const x = 40 + r() * 230, y = 240 + r() * 130;
    ellipse(c, x, y, 5, 3.4, 'rgba(246,184,208,0.85)', r() * 3);
  }
  // ground + pond
  rect(c, 0, 356, W, 124, '#5d9c52');
  for (let i = 0; i < 60; i++) {
    const x = r() * W, y = 362 + r() * 112;
    line(c, x, y, x + 2, y - 7, 'rgba(40,90,40,0.5)', 2);
  }
  ellipse(c, 330, 434, 252, 52, '#7fc4c9');
  ellipse(c, 330, 430, 240, 46, '#97d4d8');
  for (let i = 0; i < 16; i++) {
    const x = 130 + r() * 400, y = 404 + r() * 56;
    line(c, x, y, x + 18 + r() * 26, y, 'rgba(255,255,255,0.5)', 2.6);
  }
  // lily pads + flower — difference: the flower changes colour
  for (const [lx, ly, lr] of [[168, 428, 24], [452, 414, 20], [512, 444, 26], [262, 452, 18]]) {
    c.beginPath();
    c.ellipse(lx, ly, lr, lr * 0.42, 0, 0.5, Math.PI * 2 - 0.5);
    c.lineTo(lx, ly);
    c.closePath();
    c.fillStyle = '#3f8c4f';
    c.fill();
  }
  flower(c, 452, 406, 1.15, v.has('lily') ? '#ffd166' : '#f28bb4', '#fff3c4');
  flower(c, 180, 420, 0.85, '#f28bb4', '#fff3c4');
  // koi — difference: the orange koi turns white
  const koi = (x, y, col, flip) => {
    ellipse(c, x, y, 26, 9.5, col, flip * 0.16);
    poly(c, [[x - flip * 24, y], [x - flip * 40, y - 11], [x - flip * 40, y + 11]], col);
    circle(c, x + flip * 15, y - 3, 2.4, '#2b2118');
    ellipse(c, x + flip * 2, y - 2, 8, 4.5, 'rgba(255,255,255,0.45)', flip * 0.16);
  };
  koi(258, 426, v.has('koi') ? '#f6f2e8' : '#ff7a2e', 1);
  koi(372, 448, '#e64560', -1);
  koi(150, 452, '#f2c14e', 1);
  // arched bridge over the pond
  c.beginPath();
  c.arc(330, 452, 118, Math.PI * 1.08, Math.PI * 1.92);
  c.strokeStyle = '#b8503f';
  c.lineWidth = 15;
  c.stroke();
  c.beginPath();
  c.arc(330, 440, 118, Math.PI * 1.1, Math.PI * 1.9);
  c.strokeStyle = '#8a3a2e';
  c.lineWidth = 5;
  c.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (1.12 + i * 0.126);
    const x = 330 + Math.cos(a) * 118, y = 452 + Math.sin(a) * 118;
    line(c, x, y - 4, x, y - 30, '#8a3a2e', 5);
    circle(c, x, y - 33, 4.6, '#e8a13a');
  }
  // lantern hanging at the bridge crown — difference: it is gone
  if (!v.has('bridge')) lantern(c, 330, 316, 15, '#ff8a5c');
  // stone lantern, right of pond — difference: lit vs unlit
  const sx = 590;
  rect(c, sx - 16, 404, 32, 10, '#8a94a0');
  rect(c, sx - 6, 366, 12, 40, '#9aa4b0');
  rrect(c, sx - 15, 336, 30, 32, 5, '#8a94a0');
  if (!v.has('stone')) { glow(c, sx, 352, 40, 'rgba(255,214,140,0.8)'); rect(c, sx - 9, 343, 18, 18, '#ffe9a3'); }
  else rect(c, sx - 9, 343, 18, 18, '#4a5566');
  poly(c, [[sx - 24, 336], [sx + 24, 336], [sx, 314]], '#6e7885');
  circle(c, sx, 311, 5, '#8a94a0');
  // tea table under the cherry tree — difference: a cup is missing
  ellipse(c, 128, 404, 74, 10, 'rgba(30,60,30,0.3)');
  rect(c, 76, 372, 104, 9, '#7a5638');
  rect(c, 84, 381, 9, 26, '#5d4030');
  rect(c, 163, 381, 9, 26, '#5d4030');
  ellipse(c, 106, 362, 17, 13, '#3f7d8c'); // teapot
  poly(c, [[120, 358], [134, 350], [122, 366]], '#3f7d8c');
  c.beginPath(); c.arc(90, 360, 9, Math.PI * 0.6, Math.PI * 1.5);
  c.strokeStyle = '#3f7d8c'; c.lineWidth = 4.5; c.stroke();
  circle(c, 106, 348, 4, '#2f5c68');
  for (const cx of [146, 168]) {
    if (v.has('cup') && cx === 168) continue;
    poly(c, [[cx - 9, 360], [cx + 9, 360], [cx + 6, 372], [cx - 6, 372]], '#f6ecd9');
    ellipse(c, cx, 360, 9, 3, '#c98a4b');
  }
  // stepping stones + bamboo fence
  for (const [x, y, w] of [[52, 448, 44], [112, 464, 52], [560, 466, 48]]) ellipse(c, x, y, w / 2, 9, '#b8c0c8');
  for (let i = 0; i < 7; i++) {
    const x = 596 + i * 7;
    rect(c, x, 252 + (i % 2) * 6, 5, 104, '#7fb069');
    line(c, x, 284, x + 5, 284, '#5d8c4a', 2);
    line(c, x, 318, x + 5, 318, '#5d8c4a', 2);
  }
  tree(c, 36, 368, 0.62, '#5da85c', '#478a46', 41);
  finishPostcard(c, 37);
}

/* ------------------------------------------------------------------ */
/* Level 4 — Snow Station                                              */
/* ------------------------------------------------------------------ */
function paintStation(c, v) {
  sky(c, [[0, '#2c3e6e'], [0.5, '#5a6fa8'], [0.78, '#c98a9e'], [1, '#f2c49b']]);
  glow(c, 566, 92, 80, 'rgba(255,240,200,0.55)');
  circle(c, 566, 92, 25, '#fdf3d0');
  circle(c, 554, 84, 21, '#46598c');
  // mountains with snow caps
  const mountain = (pts, col) => {
    poly(c, pts, col);
    const [tx, ty] = pts[1];
    poly(c, [[tx - 34, ty + 44], [tx, ty], [tx + 34, ty + 44], [tx + 12, ty + 34], [tx, ty + 46], [tx - 14, ty + 32]], '#f4f8ff');
  };
  mountain([[-40, 300], [110, 128], [270, 300]], '#4a5a8c');
  mountain([[180, 300], [350, 104], [520, 300]], '#3c4c7e');
  mountain([[430, 300], [560, 156], [690, 300]], '#46598c');
  // snowy ground
  rect(c, 0, 300, W, 180, '#e8eef8');
  ellipse(c, 120, 330, 220, 42, '#f4f8ff');
  ellipse(c, 520, 322, 240, 38, '#eef4fc');
  // pines — difference: one pine wears a golden star
  pine(c, 44, 330, 0.95, '#2f5c4a', true);
  pine(c, 606, 336, 1.05, '#2f5c4a', true);
  pine(c, 556, 318, 0.7, '#38684f', true);
  if (!v.has('star')) { glow(c, 606, 208, 30, 'rgba(255,214,110,0.75)'); sparkle(c, 606, 208, 1.25, '#ffd166'); }
  // station house, left
  const hx = 78, hy = 392;
  rect(c, hx, hy - 118, 168, 118, '#a8503f');
  for (let i = 0; i < 6; i++) line(c, hx, hy - 100 + i * 19, hx + 168, hy - 100 + i * 19, 'rgba(90,40,30,0.4)', 2.4);
  poly(c, [[hx - 16, hy - 116], [hx + 184, hy - 116], [hx + 150, hy - 168], [hx + 18, hy - 168]], '#5d3a4a');
  // difference: the snow cap on the roof is missing
  if (!v.has('snowcap')) {
    poly(c, [[hx + 14, hy - 170], [hx + 154, hy - 170], [hx + 146, hy - 156], [hx + 22, hy - 156]], '#ffffff');
    ellipse(c, hx + 84, hy - 170, 72, 9, '#ffffff');
  }
  rect(c, hx + 118, hy - 196, 22, 34, '#8a94a0');
  ellipse(c, hx + 129, hy - 198, 15, 6, '#ffffff');
  // clock — difference: the hands tell a different time
  circle(c, hx + 84, hy - 92, 27, '#f6ecd9');
  c.beginPath(); c.arc(hx + 84, hy - 92, 27, 0, Math.PI * 2);
  c.strokeStyle = '#3c2c50'; c.lineWidth = 5; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, hx + 84 + Math.cos(a) * 20, hy - 92 + Math.sin(a) * 20, 2, '#3c2c50');
  }
  if (!v.has('clock')) {
    line(c, hx + 84, hy - 92, hx + 84, hy - 110, '#3c2c50', 4.5);
    line(c, hx + 84, hy - 92, hx + 98, hy - 86, '#3c2c50', 4);
  } else {
    line(c, hx + 84, hy - 92, hx + 70, hy - 104, '#3c2c50', 4.5);
    line(c, hx + 84, hy - 92, hx + 84, hy - 74, '#3c2c50', 4);
  }
  circle(c, hx + 84, hy - 92, 3.6, '#d94f30');
  // door with wreath — difference: the wreath is gone
  rrect(c, hx + 22, hy - 66, 38, 66, 16, '#4a2e3e');
  if (!v.has('wreath')) {
    c.beginPath(); c.arc(hx + 41, hy - 42, 13, 0, Math.PI * 2);
    c.strokeStyle = '#2f7d4f'; c.lineWidth = 8; c.stroke();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      circle(c, hx + 41 + Math.cos(a) * 13, hy - 42 + Math.sin(a) * 13, 3, '#e64560');
    }
    poly(c, [[hx + 41, hy - 26], [hx + 30, hy - 18], [hx + 41, hy - 20]], '#e64560');
    poly(c, [[hx + 41, hy - 26], [hx + 52, hy - 18], [hx + 41, hy - 20]], '#e64560');
  }
  // warm windows, one with a cat silhouette
  for (const wx of [hx + 84, hx + 128]) {
    rect(c, wx, hy - 58, 32, 38, '#ffd98a');
    line(c, wx + 16, hy - 58, wx + 16, hy - 20, '#5d4030', 3);
    line(c, wx, hy - 39, wx + 32, hy - 39, '#5d4030', 3);
    rect(c, wx - 3, hy - 62, 38, 6, '#ffffff');
  }
  cat(c, hx + 100, hy - 20, 0.42, '#3c2c50', null);
  // platform + lamp — difference: the lamp is dark
  rect(c, 0, 392, W, 20, '#c8d2e2');
  rect(c, 0, 392, W, 5, '#ffffff');
  const lampPost = (x, lit) => {
    rect(c, x - 3, 300, 6, 94, '#3c3c50');
    line(c, x, 300, x + 16, 288, '#3c3c50', 5);
    if (lit) glow(c, x + 19, 296, 46, 'rgba(255,220,140,0.85)');
    circle(c, x + 19, 296, 9, lit ? '#ffe9a3' : '#7a8698');
    poly(c, [[x + 7, 290], [x + 31, 290], [x + 19, 278]], '#3c3c50');
  };
  lampPost(262, !v.has('lamp'));
  lampPost(596, true);
  // train, right: locomotive + carriage
  const ty = 392;
  // smoke puffs — difference: the big puff is missing
  if (!v.has('smoke')) {
    circle(c, 512, 212, 21, 'rgba(244,248,255,0.92)');
    circle(c, 534, 192, 16, 'rgba(244,248,255,0.85)');
  }
  circle(c, 492, 232, 14, 'rgba(244,248,255,0.9)');
  // carriage
  rrect(c, 300, ty - 96, 128, 78, 10, '#7a3b5e');
  rect(c, 300, ty - 96, 128, 14, '#5e2c48');
  ellipse(c, 364, ty - 98, 66, 8, '#ffffff');
  for (let i = 0; i < 4; i++) {
    const wx = 314 + i * 30;
    // difference: one carriage window goes dark
    const dark = v.has('trainwin') && i === 2;
    rrect(c, wx, ty - 74, 21, 28, 5, dark ? '#3c3c50' : '#ffd98a');
    if (!dark) circle(c, wx + 10, ty - 58, 5.5, 'rgba(120,80,50,0.55)');
  }
  rect(c, 300, ty - 34, 128, 8, '#e8a13a');
  // locomotive
  rrect(c, 436, ty - 84, 96, 62, 12, '#2f6d5e');
  rrect(c, 492, ty - 126, 52, 106, 8, '#386f60');
  rect(c, 500, ty - 114, 36, 34, '#ffd98a');
  line(c, 518, ty - 114, 518, ty - 80, '#2f574a', 3);
  poly(c, [[486, ty - 126], [550, ty - 126], [542, ty - 140], [494, ty - 140]], '#2f574a');
  ellipse(c, 518, ty - 141, 26, 6, '#ffffff');
  rect(c, 452, ty - 112, 20, 30, '#3c3c50');
  poly(c, [[446, ty - 112], [478, ty - 112], [472, ty - 124], [452, ty - 124]], '#3c3c50');
  circle(c, 462, ty - 52, 11, '#e8a13a');
  glow(c, 540, ty - 44, 34, 'rgba(255,230,160,0.8)');
  circle(c, 540, ty - 44, 8, '#fff3c4');
  poly(c, [[532, ty - 20], [566, ty], [532, ty]], '#b8503f');
  // wheels + rails
  for (const [wx, wr] of [[330, 15], [398, 15], [462, 17], [516, 19]]) {
    circle(c, wx, ty - 4, wr, '#2c2c3e');
    circle(c, wx, ty - 4, wr * 0.45, '#8a94a0');
    line(c, wx - wr, ty - 4, wx + wr, ty - 4, '#565670', 3.4);
    line(c, wx, ty - 4 - wr, wx, ty - 4 + wr, '#565670', 3.4);
  }
  rect(c, 0, 408, W, 52, '#b9c6d8'); // gravel bed under the tracks
  for (let i = 0; i < 16; i++) rect(c, 8 + i * 41, 414, 22, 30, '#6e5638');
  rect(c, 0, 416, W, 6, '#8a94a0');
  rect(c, 0, 438, W, 6, '#8a94a0');
  rect(c, 0, 408, W, 4, '#ffffff');
  ellipse(c, 90, 472, 150, 14, '#f4f8ff');
  ellipse(c, 480, 474, 210, 13, '#eef4fc');
  // snowman — difference: the scarf changes colour
  ellipse(c, 150, 458, 34, 8, 'rgba(90,110,150,0.3)');
  circle(c, 150, 438, 25, '#ffffff');
  circle(c, 150, 402, 17, '#ffffff');
  circle(c, 144, 398, 2.6, '#2c2c3e');
  circle(c, 156, 398, 2.6, '#2c2c3e');
  poly(c, [[150, 402], [172, 406], [150, 408]], '#ff7a2e');
  const scarf = v.has('scarf') ? '#3fbf8c' : '#e64560';
  c.beginPath(); c.arc(150, 416, 15, Math.PI * 0.15, Math.PI * 0.85);
  c.strokeStyle = scarf; c.lineWidth = 9; c.stroke();
  rect(c, 160, 418, 10, 26, scarf);
  line(c, 128, 434, 102, 416, '#5d4030', 4);
  line(c, 172, 434, 198, 414, '#5d4030', 4);
  circle(c, 150, 434, 3, '#2c2c3e');
  circle(c, 150, 446, 3, '#2c2c3e');
  // suitcase on the platform — difference: it changes colour
  const caseCol = v.has('suitcase') ? '#3f7d8c' : '#b8503f';
  rrect(c, 238, 356, 46, 36, 7, caseCol);
  rect(c, 238, 370, 46, 6, 'rgba(0,0,0,0.25)');
  c.beginPath(); c.arc(261, 356, 11, Math.PI, 0);
  c.strokeStyle = '#5d4030'; c.lineWidth = 4.5; c.stroke();
  rect(c, 252, 362, 18, 12, '#ffd166');
  sparkle(c, 261, 368, 0.55, '#b8503f');
  // falling snow, identical in both twins
  const r = rng(53);
  for (let i = 0; i < 130; i++) {
    circle(c, r() * W, r() * H, 1.2 + r() * 2.4, `rgba(255,255,255,${0.4 + r() * 0.55})`);
  }
  finishPostcard(c, 53);
}

/* ------------------------------------------------------------------ */
/* Level 5 — Oasis Caravan                                             */
/* ------------------------------------------------------------------ */
function camel(c, x, y, s, fur, blanket) {
  ellipse(c, x, y + 4 * s, 74 * s, 9 * s, 'rgba(120,60,30,0.3)');
  // legs
  for (const [lx, bend] of [[-44, 6], [-30, -8], [36, -6], [50, 8]]) {
    line(c, x + lx * s, y - 52 * s, x + (lx + bend) * s, y - 26 * s, fur, 9 * s);
    line(c, x + (lx + bend) * s, y - 26 * s, x + lx * s, y - 2 * s, fur, 7.5 * s);
    ellipse(c, x + lx * s, y - 1 * s, 8 * s, 3.6 * s, fur);
  }
  // body with two humps
  ellipse(c, x, y - 66 * s, 62 * s, 27 * s, fur);
  ellipse(c, x - 26 * s, y - 92 * s, 24 * s, 20 * s, fur);
  ellipse(c, x + 24 * s, y - 92 * s, 24 * s, 20 * s, fur);
  ellipse(c, x - 8 * s, y - 48 * s, 34 * s, 10 * s, 'rgba(160,95,45,0.35)');
  // neck + head
  c.beginPath();
  c.moveTo(x + 48 * s, y - 78 * s);
  c.quadraticCurveTo(x + 78 * s, y - 96 * s, x + 76 * s, y - 128 * s);
  c.strokeStyle = fur;
  c.lineWidth = 17 * s;
  c.lineCap = 'round';
  c.stroke();
  ellipse(c, x + 84 * s, y - 132 * s, 17 * s, 10.5 * s, fur, 0.25);
  ellipse(c, x + 97 * s, y - 126 * s, 8 * s, 6 * s, fur, 0.4);
  circle(c, x + 80 * s, y - 136 * s, 2.6 * s, '#2b1c10');
  poly(c, [[x + 68 * s, y - 140 * s], [x + 72 * s, y - 152 * s], [x + 78 * s, y - 140 * s]], fur);
  line(c, x + 92 * s, y - 120 * s, x + 102 * s, y - 122 * s, 'rgba(90,50,25,0.7)', 2.4 * s);
  // tail
  c.beginPath();
  c.moveTo(x - 60 * s, y - 76 * s);
  c.quadraticCurveTo(x - 74 * s, y - 52 * s, x - 68 * s, y - 30 * s);
  c.strokeStyle = fur;
  c.lineWidth = 6 * s;
  c.stroke();
  circle(c, x - 68 * s, y - 26 * s, 6 * s, '#8a5a30');
  // saddle blanket draped between the humps, humps still peeking over it
  poly(c, [[x - 24 * s, y - 98 * s], [x + 24 * s, y - 98 * s], [x + 20 * s, y - 62 * s], [x - 20 * s, y - 62 * s]], blanket);
  poly(c, [[x - 24 * s, y - 98 * s], [x + 24 * s, y - 98 * s], [x + 23 * s, y - 89 * s], [x - 23 * s, y - 89 * s]], '#ffd166');
  line(c, x - 21 * s, y - 70 * s, x + 21 * s, y - 70 * s, 'rgba(255,209,102,0.85)', 3 * s);
  for (let i = 0; i < 5; i++) {
    const tx = x - 17 * s + i * 8.5 * s;
    poly(c, [[tx, y - 62 * s], [tx + 4.5 * s, y - 62 * s], [tx + 2.2 * s, y - 52 * s]], '#ffd166');
  }
  sparkle(c, x, y - 80 * s, 0.8 * s, '#fff3c4');
}

function palm(c, x, y, s, lean) {
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 30 * s, y - 90 * s, x + lean * 74 * s, y - 158 * s);
  c.strokeStyle = '#8a6844';
  c.lineWidth = 13 * s;
  c.lineCap = 'round';
  c.stroke();
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const px = x + lean * 74 * s * t * t + lean * 30 * s * 2 * t * (1 - t) * 0.4;
    const py = y - 158 * s * t;
    line(c, px - 6 * s, py, px + 6 * s, py - 3 * s, 'rgba(90,60,30,0.55)', 2.6 * s);
  }
  const tx = x + lean * 74 * s, ty = y - 158 * s;
  // drooping fronds fanning both ways, each with leaflet strokes
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const lift = 66 - i * 11;
      const reach = (52 + i * 12) * dir;
      const ex = tx + reach * s;
      const ey = ty + (2 + i * 11) * s;
      c.beginPath();
      c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + reach * 0.5 * s, ty - lift * s, ex, ey);
      c.strokeStyle = i % 2 ? '#3f8c4f' : '#4fa85c';
      c.lineWidth = 6.5 * s;
      c.lineCap = 'round';
      c.stroke();
      for (let j = 1; j <= 4; j++) {
        const t = j / 5;
        const px = tx + reach * s * t;
        const py = ty - lift * s * 2 * t * (1 - t) + (2 + i * 11) * s * t * t;
        line(c, px, py, px + dir * 7 * s, py + 11 * s, 'rgba(47,110,60,0.75)', 2.6 * s);
      }
    }
  }
  circle(c, tx, ty + 4 * s, 7 * s, '#8a5a30');
  return [tx, ty];
}

function paintOasis(c, v) {
  sky(c, [[0, '#5a3a7e'], [0.4, '#c95d7e'], [0.68, '#f29a5c'], [1, '#ffd98a']]);
  const r = rng(67);
  for (let i = 0; i < 46; i++) circle(c, r() * W, r() * 120, 0.9 + r() * 1.5, `rgba(255,246,220,${0.3 + r() * 0.6})`);
  glow(c, 320, 252, 170, 'rgba(255,205,130,0.8)');
  circle(c, 320, 252, 52, '#ffe9b0');
  circle(c, 320, 252, 44, '#ffd98a');
  // birds — difference: one extra bird crosses the sun
  bird(c, 180, 92, 0.95, '#4a2c50');
  bird(c, 222, 72, 0.75, '#4a2c50');
  if (v.has('bird')) bird(c, 262, 104, 0.9, '#4a2c50');
  cloud(c, 110, 130, 0.8, 'rgba(255,205,190,0.75)');
  cloud(c, 520, 104, 0.95, 'rgba(255,195,200,0.7)');
  // dunes
  poly(c, [[0, 300], [160, 258], [340, 292], [500, 262], [640, 296], [640, 480], [0, 480]], '#e8a866');
  poly(c, [[0, 356], [190, 312], [390, 348], [640, 322], [640, 480], [0, 480]], '#dd9250');
  poly(c, [[0, 424], [220, 386], [460, 416], [640, 398], [640, 480], [0, 480]], '#cf7f3e');
  for (let i = 0; i < 26; i++) {
    const x = r() * W, y = 330 + r() * 140;
    line(c, x, y, x + 20 + r() * 30, y - 3, 'rgba(255,230,190,0.4)', 2.6);
  }
  // oasis pond, left
  ellipse(c, 138, 440, 118, 30, '#c96a3f');
  ellipse(c, 138, 436, 108, 26, '#5fb8c9');
  ellipse(c, 138, 433, 92, 20, '#83cdd8');
  line(c, 76, 432, 128, 432, 'rgba(255,255,255,0.65)', 3);
  line(c, 150, 444, 206, 444, 'rgba(255,255,255,0.5)', 3);
  // duck on the pond — difference: it has paddled away
  if (!v.has('duck')) {
    ellipse(c, 168, 430, 17, 10, '#f6ecd9');
    poly(c, [[154, 426], [142, 416], [156, 420]], '#e8dcc2');
    circle(c, 184, 420, 8, '#3f8c6e');
    poly(c, [[190, 418], [202, 421], [190, 425]], '#ffb340');
    circle(c, 186, 418, 1.9, '#1e2c24');
    ellipse(c, 166, 428, 9, 5, '#e0d2b2', -0.2);
  }
  // palms — difference: the date cluster is missing
  const [p1x, p1y] = palm(c, 66, 420, 1.06, 1);
  if (!v.has('dates')) {
    for (let i = 0; i < 9; i++) {
      circle(c, p1x - 12 + (i % 3) * 11, p1y + 16 + Math.floor(i / 3) * 11, 6.4, '#ff7a2e');
    }
  }
  palm(c, 596, 428, 0.92, -1);
  palm(c, 262, 392, 0.62, 1);
  // tent, right — difference: the flag changes colour
  const tx = 496, ty = 404;
  poly(c, [[tx - 84, ty], [tx, ty - 116], [tx + 84, ty]], '#8a4a6e');
  poly(c, [[tx - 84, ty], [tx, ty - 116], [tx - 30, ty]], '#a85a80');
  poly(c, [[tx - 84, ty], [tx + 84, ty], [tx + 70, ty - 18], [tx - 70, ty - 18]], '#ffd166');
  poly(c, [[tx - 26, ty], [tx, ty - 74], [tx + 26, ty]], '#3c2140');
  poly(c, [[tx - 26, ty], [tx, ty - 74], [tx - 8, ty]], '#57304f');
  line(c, tx, ty - 116, tx, ty - 152, '#5d4030', 4);
  poly(c, [[tx, ty - 152], [tx + 40, ty - 143], [tx, ty - 132]], v.has('flag') ? '#3fbf8c' : '#e64560');
  // lantern by the tent door — difference: lit vs dark
  line(c, tx - 56, ty - 64, tx - 56, ty - 40, '#5d4030', 4);
  if (!v.has('tentlamp')) { glow(c, tx - 56, ty - 26, 42, 'rgba(255,214,140,0.85)'); lantern(c, tx - 56, ty - 42, 13, '#ffb340'); }
  else lantern(c, tx - 56, ty - 42, 13, '#7a8698');
  // camels — difference: the lead camel's blanket changes colour
  camel(c, 348, 424, 0.98, '#d99a5c', v.has('blanket') ? '#3f7d8c' : '#c93a5e');
  camel(c, 176, 384, 0.6, '#c98a4e', '#3f6d8c');
  // jars + rug in the foreground — difference: one jar is gone
  const jar = (x, y, s, col) => {
    ellipse(c, x, y - 18 * s, 15 * s, 19 * s, col);
    rect(c, x - 7 * s, y - 42 * s, 14 * s, 9 * s, col);
    ellipse(c, x, y - 43 * s, 8 * s, 3 * s, 'rgba(60,30,20,0.6)');
    ellipse(c, x - 5 * s, y - 24 * s, 4 * s, 9 * s, 'rgba(255,255,255,0.35)');
    line(c, x - 13 * s, y - 14 * s, x + 13 * s, y - 14 * s, '#ffd166', 3 * s);
  };
  jar(272, 462, 1, '#b8503f');
  if (!v.has('jar')) jar(312, 466, 0.78, '#3f7d8c');
  // woven rug — difference: its centre stripe changes colour
  poly(c, [[392, 452], [512, 452], [532, 478], [374, 478]], '#c93a5e');
  poly(c, [[404, 457], [500, 457], [514, 474], [392, 474]], v.has('rug') ? '#3fbf8c' : '#ffd166');
  poly(c, [[430, 460], [474, 460], [482, 472], [424, 472]], '#8a2c4a');
  sparkle(c, 452, 466, 0.7, '#fff3c4');
  // cactus, far right — difference: its flower is missing
  const cx = 592;
  rrect(c, cx - 11, 352, 22, 76, 11, '#3f8c4f');
  rrect(c, cx - 32, 372, 13, 34, 6.5, '#3f8c4f');
  rrect(c, cx - 32, 396, 24, 12, 6, '#3f8c4f');
  rrect(c, cx + 19, 362, 13, 30, 6.5, '#478a46');
  rrect(c, cx + 8, 382, 24, 12, 6, '#478a46');
  for (let i = 0; i < 8; i++) circle(c, cx - 5 + (i % 2) * 10, 364 + i * 8, 1.8, 'rgba(255,255,240,0.7)');
  if (!v.has('cactus')) flower(c, cx, 344, 1.05, '#f28bb4', '#ffd166');
  // grass tufts by the pond
  for (const gx of [36, 64, 224, 248]) {
    for (let i = -2; i <= 2; i++) line(c, gx, 446, gx + i * 6, 424 - Math.abs(i) * -3, '#4fa85c', 3.4);
  }
  finishPostcard(c, 67);
}

/* ------------------------------------------------------------------ */
/* Level 6 — Aurora Fjord                                              */
/* ------------------------------------------------------------------ */
function paintAurora(c, v) {
  sky(c, [[0, '#0a1a33'], [0.55, '#14304e'], [1, '#1e4a5e']]);
  const r = rng(83);
  for (let i = 0; i < 150; i++) {
    circle(c, r() * W, r() * 300, 0.8 + r() * 1.7, `rgba(255,250,230,${0.3 + r() * 0.7})`);
  }
  // aurora ribbons
  const ribbon = (yBase, amp, col, alpha) => {
    c.beginPath();
    c.moveTo(-10, yBase);
    for (let x = 0; x <= W + 10; x += 32) {
      c.lineTo(x, yBase + Math.sin(x / 130 + yBase) * amp - x * 0.045);
    }
    for (let x = W + 10; x >= -10; x -= 32) {
      c.lineTo(x, yBase + 58 + Math.sin(x / 130 + yBase) * amp - x * 0.045);
    }
    c.closePath();
    const g = c.createLinearGradient(0, yBase - 30, 0, yBase + 90);
    g.addColorStop(0, col.replace('A', String(alpha)));
    g.addColorStop(1, col.replace('A', '0'));
    c.fillStyle = g;
    c.fill();
  };
  ribbon(96, 30, 'rgba(80,255,190,A)', 0.5);
  ribbon(66, 24, 'rgba(120,220,255,A)', 0.38);
  ribbon(132, 34, 'rgba(190,140,255,A)', 0.26);
  // big sparkle star — difference: it is missing
  if (!v.has('star')) { glow(c, 118, 66, 34, 'rgba(255,246,200,0.7)'); sparkle(c, 118, 66, 1.5, '#fff6d8'); }
  // moon — difference: crescent becomes full
  glow(c, 562, 66, 66, 'rgba(255,240,200,0.5)');
  circle(c, 562, 66, 26, '#fdf3d0');
  if (!v.has('moon')) circle(c, 548, 57, 22, '#10233f');
  else { circle(c, 553, 59, 4.4, '#e8d9ae'); circle(c, 571, 75, 3.6, '#e8d9ae'); }
  // snowy fjord hills
  poly(c, [[0, 330], [110, 238], [240, 306], [360, 252], [640, 316], [640, 400], [0, 400]], '#274a63');
  poly(c, [[0, 330], [110, 238], [168, 278], [90, 306], [30, 330]], 'rgba(240,248,255,0.85)');
  poly(c, [[300, 282], [360, 252], [430, 292], [370, 310]], 'rgba(240,248,255,0.7)');
  // pine forest silhouette
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 44 + (i % 3) * 7;
    const y = 352 - Math.abs(Math.sin(i * 1.7)) * 26;
    pine(c, x, y + 26, 0.52 + (i % 4) * 0.09, '#173d33', true);
  }
  // decorated pine, far left — difference: its star is gone
  pine(c, 52, 392, 0.98, '#1e4d3a', true);
  for (const [ox, oy, col] of [[40, 330, '#e64560'], [64, 344, '#ffd166'], [48, 362, '#8ff5c8'], [60, 318, '#ff8fa0']]) {
    glow(c, ox, oy, 13, 'rgba(255,220,140,0.55)');
    circle(c, ox, oy, 4.6, col);
  }
  if (!v.has('pinestar')) { glow(c, 52, 262, 28, 'rgba(255,214,110,0.8)'); sparkle(c, 52, 262, 1.15, '#ffd166'); }
  // cabins, left — difference: one window goes dark; chimney smoke
  const cabin = (x, y, w, h, wall) => {
    rect(c, x, y - h, w, h, wall);
    poly(c, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - 34]], '#3c2c40');
    poly(c, [[x - 10, y - h], [x + w + 10, y - h], [x + w / 2, y - h - 34], [x + w / 2 - 6, y - h - 26], [x + 2, y - h + 2]], 'rgba(255,255,255,0.9)');
    rrect(c, x + w / 2 - 11, y - 40, 22, 40, 9, '#4a2e3e');
  };
  cabin(92, 396, 96, 66, '#8a4a3a');
  cabin(206, 402, 76, 54, '#7a5a3a');
  rect(c, 158, 292, 16, 30, '#6e7885');
  // difference: the chimney smoke is missing
  if (!v.has('smoke')) {
    circle(c, 172, 278, 12, 'rgba(240,246,255,0.85)');
    circle(c, 188, 262, 15, 'rgba(240,246,255,0.7)');
    circle(c, 208, 248, 11, 'rgba(240,246,255,0.55)');
  }
  rect(c, 106, 352, 22, 24, v.has('cabinwin') ? '#2c3e55' : '#ffd98a');
  line(c, 117, 352, 117, 376, '#5d4030', 2.6);
  rect(c, 220, 362, 20, 22, '#ffd98a');
  line(c, 230, 362, 230, 384, '#5d4030', 2.6);
  // string lights between cabins — difference: one bulb is missing
  c.beginPath();
  c.moveTo(186, 322);
  c.quadraticCurveTo(214, 344, 244, 330);
  c.strokeStyle = 'rgba(8,14,24,0.9)';
  c.lineWidth = 2.4;
  c.stroke();
  const bulbCols = ['#ffd166', '#ff8fa0', '#8ff5c8', '#ffb340', '#a8c8ff', '#ffd166'];
  for (let i = 0; i < 6; i++) {
    if (v.has('bulb') && i === 2) continue;
    const t = i / 5;
    const x = (1 - t) * (1 - t) * 186 + 2 * (1 - t) * t * 214 + t * t * 244;
    const y = (1 - t) * (1 - t) * 322 + 2 * (1 - t) * t * 344 + t * t * 330;
    glow(c, x, y + 9, 15, 'rgba(255,205,110,0.6)');
    circle(c, x, y + 9, 5.6, bulbCols[i]);
  }
  // lighthouse island, centre-right
  poly(c, [[386, 408], [448, 366], [524, 378], [556, 410], [540, 432], [400, 432]], '#2c4258');
  poly(c, [[410, 400], [462, 372], [520, 386], [500, 404], [428, 406]], 'rgba(240,248,255,0.8)');
  const lx = 468;
  // difference: the light beam is switched off
  if (!v.has('beam')) {
    const beam = c.createLinearGradient(lx, 196, 120, 250);
    beam.addColorStop(0, 'rgba(255,238,180,0.55)');
    beam.addColorStop(1, 'rgba(255,238,180,0)');
    c.fillStyle = beam;
    poly(c, [[lx - 8, 186], [lx - 8, 208], [110, 286], [110, 214]], beam);
  }
  poly(c, [[lx - 22, 384], [lx + 22, 384], [lx + 14, 226], [lx - 14, 226]], '#f6ecd9');
  poly(c, [[lx - 20, 348], [lx + 20, 348], [lx + 18, 314], [lx - 18, 314]], '#c93a5e');
  poly(c, [[lx - 16.6, 282], [lx + 16.6, 282], [lx + 15.2, 252], [lx - 15.2, 252]], '#c93a5e');
  rect(c, lx - 20, 216, 40, 10, '#22344a');
  rect(c, lx - 12, 188, 24, 28, '#22344a');
  glow(c, lx, 202, 58, 'rgba(255,226,150,0.9)');
  rect(c, lx - 8, 192, 16, 20, '#ffeeb8');
  poly(c, [[lx - 18, 188], [lx + 18, 188], [lx, 162]], '#c93a5e');
  circle(c, lx, 159, 4.6, '#22344a');
  rrect(c, lx - 8, 352, 16, 28, 7, '#4a2e3e');
  rect(c, lx - 6, 292, 12, 16, '#ffd98a');
  // snowy shore the cabins stand on, lapping into the fjord
  poly(c, [[0, 398], [210, 390], [336, 402], [0, 402]], '#dfeaf4');
  ellipse(c, 140, 398, 180, 13, '#eef4fc');
  // fjord water with reflections
  const water = c.createLinearGradient(0, 402, 0, H);
  water.addColorStop(0, '#1e4a63');
  water.addColorStop(1, '#102c44');
  c.fillStyle = water;
  c.fillRect(0, 402, W, H - 402);
  for (let i = 0; i < 40; i++) {
    const x = r() * W, y = 410 + r() * 62;
    const cols = ['rgba(120,255,205,0.4)', 'rgba(255,220,150,0.45)', 'rgba(160,210,255,0.35)'];
    line(c, x, y, x + 16 + r() * 30, y, cols[i % 3], 2.8);
  }
  // little boat with a lantern — difference: the lantern changes colour
  ellipse(c, 268, 446, 62, 8, 'rgba(6,16,28,0.45)');
  poly(c, [[214, 424], [326, 424], [304, 448], [236, 448]], '#7a4a2e');
  poly(c, [[214, 424], [326, 424], [320, 434], [220, 434]], '#96603f');
  line(c, 270, 424, 270, 372, '#5d4030', 4.5);
  poly(c, [[274, 378], [274, 420], [306, 420]], '#f0e6d2');
  lantern(c, 238, 384, 12, v.has('boatlamp') ? '#8ff5c8' : '#ffb340');
  circle(c, 292, 414, 9, '#f2c49b');
  poly(c, [[280, 410], [304, 410], [292, 398]], '#c93a5e');
  // buoy — difference: it changes colour
  const buoyCol = v.has('buoy') ? '#ffd166' : '#e64560';
  poly(c, [[352, 462], [378, 462], [371, 438], [359, 438]], buoyCol);
  rect(c, 356, 449, 18, 6, '#f6ecd9');
  circle(c, 365, 434, 5.6, buoyCol);
  // fox on the snowy shore, right — difference: its scarf changes colour
  ellipse(c, 566, 452, 74, 24, '#eef4fc');
  const fx = 566, fy = 448;
  ellipse(c, fx, fy - 22, 30, 19, '#e07a35', -0.08);
  ellipse(c, fx - 4, fy - 14, 20, 11, '#f6e3d0', -0.08);
  circle(c, fx - 32, fy - 40, 15, '#e07a35');
  poly(c, [[fx - 44, fy - 50], [fx - 42, fy - 68], [fx - 32, fy - 54]], '#e07a35');
  poly(c, [[fx - 24, fy - 54], [fx - 18, fy - 70], [fx - 12, fy - 52]], '#e07a35');
  poly(c, [[fx - 41, fy - 54], [fx - 40, fy - 63], [fx - 35, fy - 54]], '#5d3423');
  poly(c, [[fx - 45, fy - 34], [fx - 60, fy - 28], [fx - 44, fy - 24]], '#f6e3d0');
  circle(c, fx - 59, fy - 28, 3.4, '#2b1c10');
  circle(c, fx - 36, fy - 42, 2.6, '#2b1c10');
  // bushy tail with white tip
  ellipse(c, fx + 38, fy - 26, 26, 13, '#e07a35', 0.5);
  ellipse(c, fx + 56, fy - 14, 13, 8.5, '#f6e3d0', 0.5);
  for (const lx2 of [-18, 14]) {
    line(c, fx + lx2, fy - 12, fx + lx2, fy + 2, '#c9632a', 8);
    ellipse(c, fx + lx2 - 3, fy + 3, 8, 3.6, '#5d3423');
  }
  const foxScarf = v.has('foxscarf') ? '#ffd166' : '#3fbf8c';
  c.beginPath(); c.arc(fx - 26, fy - 30, 12, Math.PI * 0.1, Math.PI * 0.95);
  c.strokeStyle = foxScarf; c.lineWidth = 8.5; c.stroke();
  rect(c, fx - 16, fy - 26, 9, 22, foxScarf);
  finishPostcard(c, 83);
}

/* ------------------------------------------------------------------ */
/* Level catalogue: differences are data — position, click radius,    */
/* and the label revealed when found.                                  */
/* ------------------------------------------------------------------ */
export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor at Dawn', place: 'Postcard 1 · the easy sunrise',
    time: 150, hints: 3, paint: paintHarbor,
    diffs: [
      { id: 'bird', x: 468, y: 104, r: 40, label: 'an extra bird joined the flock' },
      { id: 'lamp', x: 556, y: 172, r: 42, label: 'the lighthouse lamp went dark' },
      { id: 'flag', x: 354, y: 207, r: 40, label: 'the pennant changed colour' },
      { id: 'sailstar', x: 366, y: 300, r: 42, label: 'the star vanished from the sail' },
      { id: 'window', x: 30, y: 272, r: 38, label: 'a shore-house window went dark' },
      { id: 'buoy', x: 466, y: 416, r: 40, label: 'the buoy changed colour' },
      { id: 'bucket', x: 175, y: 434, r: 42, label: 'the fish bucket is gone' },
    ],
  },
  {
    id: 'market', name: 'Night Market', place: 'Postcard 2 · lanterns & noodles',
    time: 140, hints: 3, paint: paintMarket,
    diffs: [
      { id: 'moon', x: 548, y: 70, r: 44, label: 'the crescent moon became full' },
      { id: 'bulb', x: 154, y: 100, r: 40, label: 'a string-light bulb is missing' },
      { id: 'awning', x: 58, y: 262, r: 44, label: 'the fruit-stall awning changed colour' },
      { id: 'lantern', x: 320, y: 238, r: 44, label: 'the middle lantern turned green' },
      { id: 'sign', x: 428, y: 216, r: 42, label: 'the sign’s star became a moon' },
      { id: 'fruit', x: 66, y: 322, r: 42, label: 'oranges became green apples' },
      { id: 'bowl', x: 320, y: 326, r: 42, label: 'a noodle bowl vanished' },
      { id: 'cat', x: 212, y: 428, r: 44, label: 'the market cat wandered off' },
    ],
  },
  {
    id: 'garden', name: 'Tea Garden', place: 'Postcard 3 · blossom & koi',
    time: 130, hints: 3, paint: paintGarden,
    diffs: [
      { id: 'crane', x: 382, y: 92, r: 46, label: 'the crane flew away' },
      { id: 'spire', x: 528, y: 130, r: 40, label: 'the pagoda’s golden ball is missing' },
      { id: 'blossom', x: 196, y: 200, r: 44, label: 'a blossom cluster turned white' },
      { id: 'bridge', x: 330, y: 344, r: 42, label: 'the bridge lantern is gone' },
      { id: 'cup', x: 168, y: 364, r: 40, label: 'a teacup is missing' },
      { id: 'stone', x: 590, y: 352, r: 42, label: 'the stone lantern went dark' },
      { id: 'koi', x: 258, y: 426, r: 44, label: 'the orange koi turned white' },
      { id: 'lily', x: 452, y: 406, r: 40, label: 'the lily flower changed colour' },
    ],
  },
  {
    id: 'station', name: 'Snow Station', place: 'Postcard 4 · the last train home',
    time: 120, hints: 3, paint: paintStation,
    diffs: [
      { id: 'snowcap', x: 162, y: 224, r: 44, label: 'the snow cap slid off the roof' },
      { id: 'clock', x: 162, y: 300, r: 42, label: 'the station clock tells another time' },
      { id: 'star', x: 606, y: 208, r: 40, label: 'the pine lost its golden star' },
      { id: 'smoke', x: 518, y: 204, r: 44, label: 'a smoke puff is missing' },
      { id: 'lamp', x: 281, y: 296, r: 40, label: 'the platform lamp went dark' },
      { id: 'wreath', x: 119, y: 350, r: 40, label: 'the door wreath is gone' },
      { id: 'trainwin', x: 384, y: 332, r: 40, label: 'a carriage window went dark' },
      { id: 'suitcase', x: 261, y: 372, r: 42, label: 'the suitcase changed colour' },
      { id: 'scarf', x: 150, y: 414, r: 44, label: 'the snowman’s scarf changed colour' },
    ],
  },
  {
    id: 'oasis', name: 'Oasis Caravan', place: 'Postcard 5 · dusk over the dunes',
    time: 110, hints: 2, paint: paintOasis,
    diffs: [
      { id: 'bird', x: 262, y: 104, r: 40, label: 'an extra bird crosses the sky' },
      { id: 'dates', x: 140, y: 286, r: 44, label: 'the date cluster is missing' },
      { id: 'flag', x: 516, y: 261, r: 40, label: 'the tent flag changed colour' },
      { id: 'blanket', x: 348, y: 340, r: 46, label: 'the camel’s blanket changed colour' },
      { id: 'tentlamp', x: 440, y: 378, r: 40, label: 'the tent lantern went dark' },
      { id: 'cactus', x: 592, y: 344, r: 40, label: 'the cactus flower is missing' },
      { id: 'duck', x: 168, y: 426, r: 42, label: 'the duck paddled away' },
      { id: 'jar', x: 312, y: 438, r: 40, label: 'a water jar is gone' },
      { id: 'rug', x: 452, y: 464, r: 44, label: 'the rug’s stripe changed colour' },
    ],
  },
  {
    id: 'aurora', name: 'Aurora Fjord', place: 'Postcard 6 · the final night',
    time: 100, hints: 2, paint: paintAurora,
    diffs: [
      { id: 'star', x: 118, y: 66, r: 40, label: 'the brightest star is missing' },
      { id: 'moon', x: 562, y: 66, r: 42, label: 'the crescent moon became full' },
      { id: 'beam', x: 300, y: 238, r: 52, label: 'the lighthouse beam switched off' },
      { id: 'pinestar', x: 52, y: 262, r: 40, label: 'the pine lost its star' },
      { id: 'smoke', x: 188, y: 262, r: 42, label: 'the chimney smoke is gone' },
      { id: 'bulb', x: 214, y: 340, r: 40, label: 'a string-light bulb is missing' },
      { id: 'cabinwin', x: 117, y: 364, r: 40, label: 'a cabin window went dark' },
      { id: 'boatlamp', x: 238, y: 410, r: 40, label: 'the boat lantern changed colour' },
      { id: 'buoy', x: 365, y: 448, r: 40, label: 'the buoy changed colour' },
      { id: 'foxscarf', x: 540, y: 420, r: 44, label: 'the fox’s scarf changed colour' },
    ],
  },
];
