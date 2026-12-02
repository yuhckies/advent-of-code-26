// Advent of Code 2026, Day 02, Part 1: Fulminating Farmland
// https://adventofcode.com/2026/day/2

import { readInput, writeAnswer } from "@aoc";

const colours = "roygbv";
let position = 0;
let distance = 0;

for (const line of await readInput(import.meta.url)) {
 for (const colour of line) {
  const nextPosition = colours.indexOf(colour);
  if (nextPosition === -1)
   throw new Error(`Invalid waypoint colour: ${colour}`);
  distance +=
   (nextPosition - position + colours.length) % colours.length ||
   colours.length;
  position = nextPosition;
 }
}

writeAnswer(distance, import.meta.url);
