# Aurora Curling · 极光冰壶

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yyx5998/curling-game-20261229/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yyx5998/curling-game-20261229/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

A complete, original curling game that plays offline in a desktop browser from static
files. You (red) face the computer (blue) over 4 ends, 4 stones each per end, with
the hammer passing to the team that did not score.

## How to play

- Mouse aims; hold Space (or the throw button) to charge power, release to throw.
- Q / E choose left or right curl; arrow keys fine-aim; R restarts the match.
- While your stone slides, hold S (or the sweep button) to sweep: the brush trail
  shows where you swept, and sweeping makes the stone run farther and straighter.
- Stones collide, guards and takeouts work, stones short of the hog line or past
  the back line are removed, and only the team closest to the button scores.
- On a phone the controls stack full-width at the bottom: aim, curl, charge, sweep.

Open `game/index.html` in Chrome, or serve the folder with any static server.
`main.ts` (Node 22) hands the entry in: it validates `game/` and `screenshots/`,
copies them to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`.

MIT licensed. All art is drawn in code; all names and sounds-free presentation are original.
