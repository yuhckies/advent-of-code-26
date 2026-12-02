// Advent of Code 2026, Day 02, Part 2: Fulminating Farmland
// https://adventofcode.com/2026/day/2

import { readInput, writeAnswer } from "@aoc";

const colours = "roygbv";
const counts = Array<number>(colours.length).fill(0);
let remaining = 0;

for (const line of await readInput(import.meta.url)) {
 for (const colour of line) {
  const index = colours.indexOf(colour);
  if (index === -1) throw new Error(`Invalid waypoint colour: ${colour}`);
  counts[index]++;
  remaining++;
 }
}

let position = 0;
let distance = 0;

while (remaining > 0) {
 for (let step = colours.length; step >= 1; step--) {
  const nextPosition = (position + step) % colours.length;
  if (counts[nextPosition] === 0) continue;

  counts[nextPosition]--;
  remaining--;
  distance += step;
  position = nextPosition;
  break;
 }
}

writeAnswer(distance, import.meta.url);
