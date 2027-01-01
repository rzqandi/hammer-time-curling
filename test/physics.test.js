const assert = require('assert');
const P = require('../game/physics.js');
// launch moves up-sheet
let s = P.makeStone(210, 820, 'red'); P.launch(s, 0, 0.6, 0);
assert(s.vy < 0 && s.moving, 'launch');
// friction stops stone inside sheet
let stones = [s];
for (let i = 0; i < 60 * 20 && P.anyMoving(stones); i++) P.step(stones, 1 / 60);
assert(!P.anyMoving(stones) && s.y > 0 && s.y < 820, 'stops');
// curl bends path sideways
let c = P.makeStone(210, 820, 'red'); P.launch(c, 0, 0.55, 1);
let cs = [c]; for (let i = 0; i < 60 * 20 && P.anyMoving(cs); i++) P.step(cs, 1 / 60);
assert(Math.abs(c.x - 210) > 8, 'curl bends: ' + c.x);
// collision transfers momentum
let a = P.makeStone(210, 400, 'red'), b = P.makeStone(210, 360, 'yellow');
a.vy = -200; a.moving = true; let pair = [a, b];
for (let i = 0; i < 120; i++) P.step(pair, 1 / 60);
assert(b.y < 360, 'hit stone moves');
// scoring: closest team counts until opponent stone
let end = [P.makeStone(210, 150, 'red'), P.makeStone(225, 165, 'red'),
           P.makeStone(250, 190, 'yellow'), P.makeStone(210, 600, 'yellow')];
let sc = P.scoreEnd(end);
assert(sc.team === 'red' && sc.points === 2, 'score ' + JSON.stringify(sc));
assert(P.scoreEnd([P.makeStone(210, 600, 'red')]).points === 0, 'blank end');
// AI shot is sane
let shot = P.aiShot([], 'yellow', 0.7, () => 0.5);
assert(shot.power > 0 && shot.power <= 1 && Math.abs(shot.angle) < 0.2, 'ai shot');
console.log('ALL TESTS PASS');
