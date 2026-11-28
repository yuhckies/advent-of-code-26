#!/usr/bin/env bun

import { mkdir, writeFile, stat } from "node:fs/promises";
import { downloadInput } from "./functions";

const day = process.argv[2];
if (!day || !/^\d{1,2}$/.test(day) || Number(day) < 1 || Number(day) > 12) {
 console.error("usage: bun newday <day 1-12>");
 process.exit(1);
}

const dayNumber = Number(day);
const d = String(dayNumber).padStart(2, "0");
const dir = `./${d}`;

try {
 await stat(dir);
 console.log(`day ${d} already exists, skipping`);
 process.exit(0);
} catch (error) {
 if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}

const input = await downloadInput("2026", String(dayNumber));
await mkdir(dir);
await writeFile(`${dir}/${d}.in`, input);

const part1 = `// Advent of Code 2026, Day ${d}, Part 1: Name
// https://adventofcode.com/2026/day/${dayNumber}

import { readInput, writeAnswer } from "../helpers/functions"

for (const line of await readInput(import.meta.url)) {

}

writeAnswer(0, import.meta.url)
`;

const part2 = `// Advent of Code 2026, Day ${d}, Part 2: Name
// https://adventofcode.com/2026/day/${dayNumber}

import { readInput, writeAnswer } from "../helpers/functions"

for (const line of await readInput(import.meta.url)) {

}

writeAnswer(0, import.meta.url)
`;

await writeFile(`${dir}/part1.ts`, part1);
await writeFile(`${dir}/part2.ts`, part2);

console.log("Created", d);
