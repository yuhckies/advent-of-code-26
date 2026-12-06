// Advent of Code 2026, Day 06, Part 1: Obscured Airfield
// https://adventofcode.com/2026/day/6

import { readInput, writeAnswer } from "@aoc";

const connections = new Map<number, Set<number>>();

for (const line of await readInput(import.meta.url)) {
 const [id, ...neighbours] = line.split(/[-,]/).map(Number);
 if (!connections.has(id)) connections.set(id, new Set());

 for (const neighbour of neighbours) {
  if (!connections.has(neighbour)) connections.set(neighbour, new Set());
  connections.get(id)!.add(neighbour);
  connections.get(neighbour)!.add(id);
 }
}

const queue = [...connections.keys()].filter(
 (id) => connections.get(id)!.size < 4,
);
const visited = new Set(queue);

for (let i = 0; i < queue.length; i++) {
 for (const neighbour of connections.get(queue[i])!) {
  if (visited.has(neighbour)) continue;
  visited.add(neighbour);
  queue.push(neighbour);
 }
}

writeAnswer(queue[queue.length - 1], import.meta.url);
