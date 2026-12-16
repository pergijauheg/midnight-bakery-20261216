# The Midnight Bakery — 6 counters, 48 differences, magnifier & hints

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/pergijauheg/midnight-bakery-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/pergijauheg/midnight-bakery-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game set in a bakery that never closes. Six counters —
the Bread Shelf, the Cake Case, the Oven Corner, the Candy Jars, Menu & Till,
and the Cat's Nook — each hide **8 fair differences** between the original
panel and its copy: **48 in all**. A braid turns chocolate-dark, the sign flips
to CLOSED, the oven fire goes out, the tart suddenly costs 9, and Miso the cat
opens her eyes.

Every object is painted procedurally on canvas (loaves, braids, candy jars, a
brass scale, a sleeping cat — thirty-odd kinds in `game/src/objects.js`), so
the game is a handful of static files with no assets and no network requests.

## How to play

- **Click** a difference on either panel. Found differences get a gold ring
  and a tick on both panels; the big red counter shows how many are left.
- **Magnifier (M)** — a brass lens follows your mouse at 1.9× zoom.
- **Hint (H)** — three per counter; blue rings pulse around a remaining
  difference. Hints cost points, so spend them late.
- **Streaks** — consecutive finds score 100, 125, 150…; a wrong click resets
  the streak and costs 25. Clearing a counter banks a bonus, bigger if you
  kept your hints.
- **Keyboard** — arrow keys move the red crosshair (mirrored on both panels),
  Enter or Space marks a spot, N moves to the next counter, R restarts.
- The clock runs all night; find all 48 before dawn for the final tally.

## Run it

```sh
python3 -m http.server --directory game   # then open http://localhost:8000
```

Entry program (copies `game/` + `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's "Make the best spot the difference game"
bounty. MIT licensed — see `LICENSE`.
