// Advent of Code 2026, Day 03, Part 1: Foggy Forest
// https://adventofcode.com/2026/day/3

import { readInput, writeAnswer } from "@aoc";

const grid = await readInput(import.meta.url);
const height = grid.length;
const width = grid[0]?.length ?? 0;
let answer = 0;

for (let y = 0; y < height; y++) {
 for (let x = 0; x < width; x++) {
  if (grid[y][x] !== "#") continue;

  const maxSize = Math.min(width - x - 1, height - y - 1);
  for (let size = 1; size <= maxSize; size++) {
   if (
    grid[y][x + size] === "#" &&
    grid[y + size][x] === "#" &&
    grid[y + size][x + size] === "#"
   ) {
    answer++;
   }
  }
 }
}

writeAnswer(answer, import.meta.url);
