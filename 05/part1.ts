// Advent of Code 2026, Day 05, Part 1: Rhythmic Factory
// https://adventofcode.com/2026/day/5

import { readInput, writeAnswer } from "@aoc";

const input = (await readInput(import.meta.url)).join(" ");
const buttons = input
 .match(/\[[^\]]+\]/g)!
 .map((button) => button.slice(1, -1));

function press(value: bigint, button: string): bigint {
 if (button === "oct") return BigInt(value.toString(8));
 if (button === "bksp") return value / 10n;
 if (button[0] === "*") return value * BigInt(button.slice(1));
 if (button[0] === "/") return value / BigInt(button.slice(1));
 if (button.includes("->")) {
  const [from, to] = button.split("->");
  return BigInt(value.toString().replaceAll(from!, to!));
 }
 return BigInt(`${value}${button}`);
}

const reachable = new Set([0n]);

for (let presses = 0; presses < 3; presses++) {
 for (const value of [...reachable]) {
  for (const button of buttons) reachable.add(press(value, button));
 }
}

const answer = [...reachable].reduce((sum, value) => sum + value, 0n);
writeAnswer(answer, import.meta.url);
