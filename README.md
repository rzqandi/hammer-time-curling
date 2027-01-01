# Hammer Time Curling

[![Bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![Rank](https://make.fun/badge/best-curling-game-20261228-2125/rzqandi/hammer-time-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![Reward](https://make.fun/badge/best-curling-game-20261228-2125/rzqandi/hammer-time-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

A complete, playable curling game in the browser — you (red) vs an AI skip
(yellow) over 4 ends. Built for the Make.fun bounty:
https://make.fun/bounty/best-curling-game-20261228-2125

## How it plays

- **Drag back** from your stone to aim — arrow is direction, length is power.
  Release to throw.
- **Curl slider** sets spin: the stone bends sideways as it slows, exactly
  like real curling ice.
- **Sweep** by holding SPACE (or pressing the sheet) while a stone slides:
  less friction, longer and straighter.
- Stones collide with elastic physics — takeouts, guards and draws all work.
- Scoring follows real rules: closest stone to the button wins the end, and
  every stone closer than the opponent's best counts. 4 stones each per end,
  loser of an end gets the hammer (last throw) next end.
- The AI draws to the button or plays the takeout on your best stone, with
  human-like error. Synthesized stone-hit sounds, no audio files, no network.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# or just open game/index.html in a browser
npm test             # physics unit tests
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the Make.fun dossier
```

Static files only (`game/index.html` + `game/physics.js`), no build step, no
dependencies, no network requests. `main.ts` + `vendor/makefun-game.ts` (the
kit library, unmodified) package `game/` and `screenshots/` for the bounty.
MIT licensed — see `LICENSE`.
