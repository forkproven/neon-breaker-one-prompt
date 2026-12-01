// The agent builds a game from one prompt — entry program (Node 22).
//
// What this entry is: a short X video of an AI coding agent building a
// tiny browser game (NEON BREAKER, in game.html) from a single prompt,
// ending on make.fun's referral end card. The post itself is the entry;
// the house reads the post's counts from X and writes them to
// /output/post.counts.json after this program runs.
//
// This program's whole job, per the bounty rules: copy POST.json from
// the repository root to /output. It also copies the game the video
// shows, game.html, so the finished game travels with the entry.
// Standard library only, no network, deterministic.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";

mkdirSync(outDir, { recursive: true });

const postJson = join(here, "POST.json");
if (!existsSync(postJson)) {
  console.error("POST.json not found at repository root:", postJson);
  process.exit(1);
}
copyFileSync(postJson, join(outDir, "POST.json"));
console.log("copied POST.json -> /output/POST.json");

const gameHtml = join(here, "game.html");
if (existsSync(gameHtml)) {
  copyFileSync(gameHtml, join(outDir, "game.html"));
  console.log("copied game.html -> /output/game.html");
}
