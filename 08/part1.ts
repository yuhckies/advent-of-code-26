// Advent of Code 2026, Day 08, Part 1: Word Pass
// https://adventofcode.com/2026/day/8

import { readInput, writeAnswer } from "@aoc";

const parameters = new Map(
 (await readInput(import.meta.url)).map((line) => {
  const [name, value] = line.split(": ");
  return [name, value] as const;
 }),
);

let letters = parameters.get("Seed") ?? "";
const passwordStart = Number(parameters.get("Password start"));
const passwordLength = Number(parameters.get("Password length"));

if (
 !letters ||
 !Number.isSafeInteger(passwordStart) ||
 passwordStart < 1 ||
 !Number.isSafeInteger(passwordLength) ||
 passwordLength < 1
) {
 throw new Error("Invalid password parameters");
}

const passwordEnd = passwordStart - 1 + passwordLength;
for (let step = 1; letters.length < passwordEnd; step++) {
 letters += letters
  .slice(step - 1, 2 * step - 1)
  .split("")
  .reverse()
  .join("");
}

writeAnswer(letters.slice(passwordStart - 1, passwordEnd), import.meta.url);
