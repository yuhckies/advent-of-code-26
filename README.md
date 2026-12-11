![TypeScript](https://shields.io/badge/TypeScript-3178C6?logo=TypeScript&logoColor=FFF&style=flat-square) ![Shield](https://img.shields.io/badge/2026-%E2%AD%90%20%2022-gray?logo=adventofcode&labelColor=8a2be2)
# Advent of Code 2026 🎄

My Advent of Code 2026 solutions, written in TypeScript and run with [Bun](https://bun.sh). Each day gets its own folder with an input file and solution files.

## Getting started

Install [Bun](https://bun.sh) and the [Doppler CLI](https://docs.doppler.com/docs/install-cli). Sign in and link this repo to your Doppler project/config:

```sh
doppler login
doppler setup
```

Add `SESSION_COOKIE` to that Doppler config. Create a day folder and download its input with:

```sh
bun run newday 1
```

`newday` runs through `doppler run`, which makes the configured secret available to the helper. If you prefer a local `.env` file, put `SESSION_COOKIE=...` there and use `bun run newday:local 1`.

The GitHub workflow uses `SESSION_COOKIE` synced from Doppler to GitHub Actions. Make sure the Doppler GitHub integration is configured for this repository; the workflow passes that secret to the same `newday:local` command used for local `.env` runs. See [Doppler's GitHub Actions setup](https://docs.doppler.com/docs/github-actions).

Run a solution by day and part:

```sh
bun run day 6 1
```

This runs `06/part1.ts`. You can also run a solution directly:

```sh
bun 01/part1.ts
```

## Solutions

| Exercise Description | Link | Stars |
| --- | --- | --- |
| [Day 01: Dusty Shed](https://adventofcode.com/2026/day/1) | [2026/01](https://github.com/yuhckies/advent-of-code-26/tree/main/01) | ⭐⭐ |
| [Day 02: Fulminating Farmland](https://adventofcode.com/2026/day/2) | [2026/02](https://github.com/yuhckies/advent-of-code-26/tree/main/02) | ⭐⭐ |
| [Day 03: Foggy Forest](https://adventofcode.com/2026/day/3) | [2026/03](https://github.com/yuhckies/advent-of-code-26/tree/main/03) | ⭐⭐ |
| [Day 04: Perilous Pier](https://adventofcode.com/2026/day/4) | [2026/04](https://github.com/yuhckies/advent-of-code-26/tree/main/04) | ⭐⭐ |
| [Day 05: Rhythmic Factory](https://adventofcode.com/2026/day/5) | [2026/05](https://github.com/yuhckies/advent-of-code-26/tree/main/05) | ⭐⭐ |
| [Day 06: Obscured Airfield](https://adventofcode.com/2026/day/6) | [2026/06](https://github.com/yuhckies/advent-of-code-26/tree/main/06) | ⭐⭐ |
| [Day 07: Lava Flows](https://adventofcode.com/2026/day/7) | [2026/07](https://github.com/yuhckies/advent-of-code-26/tree/main/07) | ⭐⭐ |
| [Day 08: Word Pass](https://adventofcode.com/2026/day/8) | [2026/08](https://github.com/yuhckies/advent-of-code-26/tree/main/08) | ⭐⭐ |
| [Day 09: Peaceful Parlour](https://adventofcode.com/2026/day/9) | [2026/09](https://github.com/yuhckies/advent-of-code-26/tree/main/09) | ⭐⭐ |
| [Day 10: Icy Expanse](https://adventofcode.com/2026/day/10) | [2026/10](https://github.com/yuhckies/advent-of-code-26/tree/main/10) | ⭐⭐ |
| [Day 11: Sprawling Warehouse](https://adventofcode.com/2026/day/11) | [2026/11](https://github.com/yuhckies/advent-of-code-26/tree/main/11) | ⭐⭐ |

---

I also keep a blog displaying my thoughts, views and opinions on each day's problem and how I went about solving it. You can find that [here](https://kie.ac/b/aoc)!
