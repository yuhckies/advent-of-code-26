// Advent of Code 2026, Day 04, Part 1: Perilous Pier
// https://adventofcode.com/2026/day/4

import { readInput, writeAnswer } from "@aoc";

let answer = 0;

for (const line of await readInput(import.meta.url)) {
 for (let length = 1; length <= line.length; length++) {
  const instructions = new Array<string | undefined>(length);
  let valid = true;

  for (let i = 0; i < line.length; i++) {
   const colour = line[i];
   if (colour === "?") continue;

   const position = i % length;
   if (
    instructions[position] !== undefined &&
    instructions[position] !== colour
   ) {
    valid = false;
    break;
   }
   instructions[position] = colour;
  }

  if (valid) {
   answer += length;
   break;
  }
 }
}

writeAnswer(answer, import.meta.url);
