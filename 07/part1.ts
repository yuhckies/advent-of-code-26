// Advent of Code 2026, Day 07, Part 1: Lava Flows
// https://adventofcode.com/2026/day/7

import { readInput, writeAnswer } from "@aoc";

type Point = [number, number];

const instructions = new Map<string, string>();
const locations = new Map<string, Point>();
const resolving = new Set<string>();

for (const line of await readInput(import.meta.url)) {
 const [name, instruction] = line.split(" is ");
 instructions.set(name, instruction);
}

function locate(name: string): Point {
 const known = locations.get(name);
 if (known) return known;
 if (resolving.has(name)) throw new Error("Circular dependency");
 resolving.add(name);

 const instruction = instructions.get(name);
 if (!instruction) throw new Error("Missing instruction");

 let point: Point;
 const absolute = instruction.match(/^at (-?\d+),(-?\d+)$/);
 const relative = instruction.match(/^([+-]\d+),([+-]\d+) from ([A-Z]+)$/);
 const between = instruction.match(/^between ([A-Z]+) and ([A-Z]+)$/);

 if (absolute) {
  point = [Number(absolute[1]), Number(absolute[2])];
 } else if (relative) {
  const [x, y] = locate(relative[3]);
  point = [x + Number(relative[1]), y + Number(relative[2])];
 } else if (between) {
  const [x1, y1] = locate(between[1]);
  const [x2, y2] = locate(between[2]);
  point = [(x1 + x2) / 2, (y1 + y2) / 2];
 } else {
  throw new Error("Invalid instruction");
 }

 resolving.delete(name);
 locations.set(name, point);
 return point;
}

writeAnswer(locate("SHOVEL").join(","), import.meta.url);
