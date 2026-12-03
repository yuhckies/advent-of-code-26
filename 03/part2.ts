// Advent of Code 2026, Day 03, Part 2: Foggy Forest
// https://adventofcode.com/2026/day/3

import { readInput, writeAnswer } from "@aoc";

const grid = await readInput(import.meta.url);
const height = grid.length;
const width = grid[0]?.length ?? 0;
let answer = 0;

for (let y = 0; y < height; y++) {
 for (let x = 0; x < width; x++) {
  if (grid[y][x] !== "#") continue;

  const maxDx = Math.min(width - x - 1, height - y - 1);
  for (let dx = 1; dx <= maxDx; dx++) {
   const maxDy = Math.min(x, height - y - dx - 1);
   for (let dy = 0; dy <= maxDy; dy++) {
    if (
     grid[y + dy][x + dx] === "#" &&
     grid[y + dx][x - dy] === "#" &&
     grid[y + dx + dy][x + dx - dy] === "#"
    ) {
     answer++;
    }
   }
  }
 }
}

writeAnswer(answer, import.meta.url);
