// Hammer Time Curling — shared physics (browser + Node tests)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CurlingPhysics = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const SHEET = { w: 420, h: 900, houseY: 150, houseR: 110, stoneR: 16, hackY: 820 };
  const RINGS = [110, 72, 38, 14]; // outer -> button
  function makeStone(x, y, team) {
    return { x, y, vx: 0, vy: 0, team, spin: 0, moving: false, removed: false };
  }
  function launch(stone, angle, power, spin) {
    // angle: radians from straight up-sheet (-y), power 0..1
    const speed = 140 + power * 520;
    stone.vx = Math.sin(angle) * speed;
    stone.vy = -Math.cos(angle) * speed;
    stone.spin = spin || 0;
    stone.moving = true;
    return stone;
  }
  function step(stones, dt, opts) {
    opts = opts || {};
    const sweep = !!opts.sweep;
    const friction = sweep ? 26 : 52; // px/s^2 decel; sweeping keeps it gliding
    for (const s of stones) {
      if (s.removed) continue;
      const sp = Math.hypot(s.vx, s.vy);
      if (sp > 0) {
        // curl: lateral acceleration, grows as stone slows (real curling behaviour)
        const curl = s.spin * 90 * Math.max(0, 1 - sp / 520);
        const px = -s.vy / sp, py = s.vx / sp;
        s.vx += px * curl * dt;
        s.vy += py * curl * dt;
        const nsp = Math.max(0, sp - friction * dt);
        if (nsp === 0) { s.vx = 0; s.vy = 0; }
        else { s.vx *= nsp / sp; s.vy *= nsp / sp; }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        // side walls: stone leaving sheet sideways is removed (hog-line rule simplified)
        if (s.x < SHEET.stoneR || s.x > SHEET.w - SHEET.stoneR) {
          if (s.y < SHEET.houseY + SHEET.houseR) { s.x = Math.max(SHEET.stoneR, Math.min(SHEET.w - SHEET.stoneR, s.x)); s.vx *= -0.55; }
          else { s.removed = true; s.vx = 0; s.vy = 0; }
        }
        if (s.y < SHEET.stoneR) { s.y = SHEET.stoneR; s.vy *= -0.55; }
        if (s.y > SHEET.h - SHEET.stoneR) { s.y = SHEET.h - SHEET.stoneR; s.vy *= -0.55; }
      }
      s.moving = Math.hypot(s.vx, s.vy) > 4;
      if (!s.moving) { s.vx = 0; s.vy = 0; }
    }
    // collisions: equal-mass elastic, exchange normal velocity component
    for (let i = 0; i < stones.length; i++) for (let j = i + 1; j < stones.length; j++) {
      const a = stones[i], b = stones[j];
      if (a.removed || b.removed) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = SHEET.stoneR * 2;
      if (d > 0 && d < min) {
        const nx = dx / d, ny = dy / d, overlap = (min - d) / 2;
        a.x -= nx * overlap; a.y -= ny * overlap;
        b.x += nx * overlap; b.y += ny * overlap;
        const p = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (p > 0) {
          a.vx -= p * nx; a.vy -= p * ny;
          b.vx += p * nx; b.vy += p * ny;
          a.moving = b.moving = true;
          if (opts.onHit) opts.onHit(Math.abs(p));
        }
      }
    }
    return stones;
  }
  function distToButton(s) { return Math.hypot(s.x - SHEET.w / 2, s.y - SHEET.houseY); }
  function scoreEnd(stones) {
    const live = stones.filter(s => !s.removed && distToButton(s) <= RINGS[0] + SHEET.stoneR)
      .sort((a, b) => distToButton(a) - distToButton(b));
    if (!live.length) return { team: null, points: 0 };
    const team = live[0].team;
    let points = 0;
    for (const s of live) { if (s.team === team) points++; else break; }
    return { team, points };
  }
  function anyMoving(stones) { return stones.some(s => !s.removed && s.moving); }
  // AI: aim at button or at opponent's best stone, with skill-based error
  function aiShot(stones, team, skill, rand) {
    rand = rand || Math.random;
    const opp = stones.filter(s => !s.removed && s.team !== team && distToButton(s) <= RINGS[0] + SHEET.stoneR)
      .sort((a, b) => distToButton(a) - distToButton(b))[0];
    const tx = opp ? opp.x : SHEET.w / 2, ty = opp ? opp.y : SHEET.houseY;
    const dx = tx - SHEET.w / 2, dy = SHEET.hackY - ty;
    const angle = Math.atan2(dx, dy) + (rand() - 0.5) * 0.09 * (1.2 - skill);
    // power to just reach target: v^2 = 2*a*d  -> invert launch speed mapping
    const dist = Math.hypot(dx, dy);
    const need = Math.sqrt(2 * 52 * dist) * (opp ? 1.12 : 1.0);
    const power = Math.max(0.05, Math.min(1, (need - 140) / 520 + (rand() - 0.5) * 0.07 * (1.2 - skill)));
    return { angle, power, spin: (rand() - 0.5) * 0.8 };
  }
  return { SHEET, RINGS, makeStone, launch, step, distToButton, scoreEnd, anyMoving, aiShot };
});
