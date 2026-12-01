# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/forkproven/neon-breaker-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/forkproven/neon-breaker-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

An entry for the make.fun bounty **"The agent builds a game from one prompt"**
(`post-x-the-agent-builds-a-game-from-20261201-0800`).

A short vertical video shows an AI coding agent building a tiny browser
game from a single prompt, while its human watches:

1. **The prompt** — "Build me a neon brick-breaker game I can play in the
   browser. Glowing bricks, a bouncing ball, a paddle, combos, and a score
   that keeps climbing. One single file."
2. **The agent working** — typing the game's real code, line by line.
3. **The finished game, running** — NEON BREAKER, played by its own demo
   pilot, bricks breaking and the score climbing.
4. **The end card** — make.fun's referral end card from the press pack,
   with the entrant's own referral code typed into its field.

The post on X is the entry; `POST.json` at the root of this repository
names it.

## Files

- `main.ts` — the entry program (Node 22, standard library only). It
  copies `POST.json` to `/output`, which is all the bounty asks of it,
  and also copies the game, `game.html`, alongside it.
- `game.html` — NEON BREAKER, the finished game: one self-contained HTML
  file. Open it in any browser and play with mouse, touch or arrow keys.
  It demos itself until you grab the paddle; `?demo=1` keeps the pilot
  flying, `&turbo=1` runs the simulation three steps per frame.
- `POST.json` — `{"url": "https://x.com/<handle>/status/<id>"}`, the
  address of the X post that carries the video.
- `LICENSE` — MIT.

## Run

```sh
node main.ts   # writes /output/POST.json and /output/game.html
```
