// Advent of Code 2026, Day 04, Part 2: Perilous Pier
// https://adventofcode.com/2026/day/4

import { readInput, writeAnswer } from "@aoc";

const barcode = (await readInput(import.meta.url)).join("");
let answer = barcode.length;

for (let length = 1; length <= barcode.length; length++) {
 const instructions = new Array<string | undefined>(length);
 let valid = true;

 for (let i = 0; i < barcode.length; i++) {
  const colour = barcode[i];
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
  answer = length;
  break;
 }
}

writeAnswer(answer, import.meta.url);
