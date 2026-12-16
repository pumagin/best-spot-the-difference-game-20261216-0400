# Postcard Pairs — The Lantern Atlas

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/pumagin/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/pumagin/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game about six hand-painted postcards from a travelling
lantern atlas. Every postcard was printed twice — but the twin is never quite
identical. Find every sneaky change before the clock runs out.

![Cover: the Night Market postcard and its twin, three changes already ringed](screenshots/1-cover.jpg)

## The six postcards

| # | Postcard | Changes | Clock |
|---|----------|---------|-------|
| 1 | Harbor at Dawn — lighthouse, sailboat, a cat and its fish bucket | 7 | 2:30 |
| 2 | Night Market — lanterns, noodle bowls, one wandering cat | 8 | 2:20 |
| 3 | Tea Garden — cherry blossom, koi, a crane overhead | 8 | 2:10 |
| 4 | Snow Station — the last train home, a snowman in a scarf | 9 | 2:00 |
| 5 | Oasis Caravan — camels, palms and a duck on the pond | 9 | 1:50 |
| 6 | Aurora Fjord — northern lights, a fox, a lighthouse beam | 10 | 1:40 |

Every scene is drawn in code on canvas from the same scene data for both
twins; each difference is a named change in that data — something added,
removed, recoloured or swapped — so every ring you earn is a real change,
never a rendering accident.

## How to play

- **Click either postcard** where the two pictures differ. Found changes get a
  ring and a tick on *both* twins, with a confetti pop.
- **Chain finds** within 6 seconds to raise your combo multiplier (up to ×5).
- **Wrong clicks** cost 5 seconds and 50 points, reset the combo, and shake
  the postcard. Clicking an already-found ring is forgiven.
- **Hints** (`H`) draw a shrinking golden ring around one hiding change, for
  150 points and one of your limited hint tokens.
- The **timer bar** turns amber, then red and pulsing, as time runs low.
  Finishing banks a time bonus of 10 points per second left.
- Earn up to **3 stars** per postcard (flawless and fast is best); best score
  and stars are kept in `localStorage`.
- Keys: `1`–`6` pick a postcard in the menu, `H` hint, `R` restart,
  `M` mute, `Esc` menu, `Enter` for the main button after a win/loss.
- Sound is synthesized live with WebAudio — chimes that climb with your
  combo, a buzz for misses, a little fanfare for a solved postcard.

## Run it

Static files, no build step, no network:

```sh
node serve.ts          # serves game/ on http://localhost:8080
```

Hand-in (copies `game/` + `screenshots/` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged from real game states via `shots.json`
(`?shot=cover|menu|hint|win&level=N&found=K`, clock frozen).

## Layout

- `game/index.html`, `game/style.css` — page and HUD
- `game/src/paint.js` — hand-drawn canvas primitives (lanterns, cats, trees…)
- `game/src/scenes.js` — the six postcard painters + difference data
- `game/src/audio.js` — synthesized sound effects
- `game/src/main.js` — game state, input, markers, menu, scoring
- `main.ts` / `serve.ts` — hand-in program and local static server
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

---

Built for the make.fun spot-the-difference competition. Join make.fun with
referral code `z9221bm1`.
