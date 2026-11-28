![TypeScript](https://shields.io/badge/TypeScript-3178C6?logo=TypeScript&logoColor=FFF&style=flat-square) ![Shield](https://img.shields.io/badge/2026-%E2%AD%90%20%200-gray?logo=adventofcode&labelColor=8a2be2)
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

Run a solution directly:

```sh
bun 01/part1.ts
```

## Solutions

| Exercise Description | Link | Stars |
| --- | --- | --- |

---

I also keep a blog displaying my thoughts, views and opinions on each day's problem and how I went about solving it. You can find that [here](https://kie.ac/b/aoc)!
