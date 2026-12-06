// Advent of Code 2026, Day 06, Part 2: Obscured Airfield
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

function distances(start: number) {
 const result = new Map([[start, 0]]);
 const queue = [start];
 for (let i = 0; i < queue.length; i++) {
  for (const neighbour of connections.get(queue[i])!) {
   if (result.has(neighbour)) continue;
   result.set(neighbour, result.get(queue[i])! + 1);
   queue.push(neighbour);
  }
 }
 return result;
}

const side = Math.sqrt(connections.size);
const corners = [...connections.keys()].filter(
 (id) => connections.get(id)!.size === 2,
);
const fromFirst = distances(corners[0]);
const adjacent = corners.find((id) => fromFirst.get(id) === side - 1)!;
const fromSecond = distances(adjacent);

function position(id: number): [number, number] {
 const x = (fromFirst.get(id)! - fromSecond.get(id)! + side - 1) / 2;
 return [x, fromFirst.get(id)! - x];
}

const anchors = [
 [1, 47, 30],
 [2, 29, 59],
 [3, 56, 35],
];
let answer: string | undefined;

for (const swap of [false, true]) {
 for (const signX of [-1, 1]) {
  for (const signY of [-1, 1]) {
   function orient(id: number) {
    const [x, y] = position(id);
    return [signX * (swap ? y : x), signY * (swap ? x : y)];
   }
   const [x, y] = orient(1);
   const offsetX = 47 - x;
   const offsetY = 30 - y;
   if (
    anchors.every(([id, targetX, targetY]) => {
     const [x, y] = orient(id);
     return x + offsetX === targetX && y + offsetY === targetY;
    })
   ) {
    const [x, y] = orient(2026);
    answer = `${x + offsetX},${y + offsetY}`;
   }
  }
 }
}

if (answer === undefined) throw new Error("No matching orientation");
writeAnswer(answer, import.meta.url);
