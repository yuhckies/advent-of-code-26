// Advent of Code 2026, Day 08, Part 2: Word Pass
// https://adventofcode.com/2026/day/8

import { readInput, writeAnswer } from "@aoc";

const parameters = new Map(
 (await readInput(import.meta.url)).map((line) => {
  const [name, value] = line.split(": ");
  return [name, value] as const;
 }),
);

export function passwordAt(
 seed: string,
 start: bigint,
 length: number,
): string {
 const seedLength = BigInt(seed.length);
 let password = "";

 for (let offset = 0; offset < length; offset++) {
  let position = start + BigInt(offset);

  while (position > seedLength) {
   let low = 1n;
   let high = position;
   while (low < high) {
    const middle = (low + high) / 2n;
    const extendedLength = seedLength + (middle * (middle + 1n)) / 2n;
    if (extendedLength < position) low = middle + 1n;
    else high = middle;
   }

   const step = low;
   const previousLength = seedLength + (step * (step - 1n)) / 2n;
   position = previousLength + 2n * step - position;
  }

  password += seed[Number(position - 1n)];
 }

 return password;
}

const seed = parameters.get("Seed") ?? "";
const startValue = parameters.get("Password start") ?? "";
const passwordLength = Number(parameters.get("Password length"));
if (
 !seed ||
 !/^\d+$/.test(startValue) ||
 BigInt(startValue) < 1n ||
 !Number.isSafeInteger(passwordLength) ||
 passwordLength < 1
) {
 throw new Error("Invalid password parameters");
}

const passwordStart = BigInt(startValue) + 100000000000000n;
writeAnswer(passwordAt(seed, passwordStart, passwordLength), import.meta.url);
