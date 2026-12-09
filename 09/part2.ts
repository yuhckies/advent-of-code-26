// Advent of Code 2026, Day 09, Part 2: Peaceful Parlour
// https://adventofcode.com/2026/day/9

import { readInput, writeAnswer } from "@aoc";

const board = await readInput(import.meta.url);
const height = board.length;
const width = board[0]?.length ?? 0;
if (!width || board.some((row) => row.length !== width)) {
 throw new Error("Invalid board");
}

const shapes: Record<string, number> = {
 "#": 0,
 "|": 5,
 "-": 10,
 F: 6,
 "7": 12,
 L: 3,
 J: 9,
};
const printTimes: Record<number, number> = {
 0: 0,
 5: 2,
 10: 3,
 6: 5,
 12: 7,
 3: 11,
 9: 13,
};
const initial = board.flatMap((row) =>
 [...row].map((tile) => {
  if (tile === ".") return [5, 10, 6, 12, 3, 9];
  if (!(tile in shapes)) throw new Error("Unknown tile");
  return [shapes[tile]];
 }),
);
const traceCount = initial.filter((options) => options[0] !== 0).length;
if (!traceCount) throw new Error("No traces");
const directions = [
 { dx: 0, dy: -1, bit: 1, opposite: 4 },
 { dx: 1, dy: 0, bit: 2, opposite: 8 },
 { dx: 0, dy: 1, bit: 4, opposite: 1 },
 { dx: -1, dy: 0, bit: 8, opposite: 2 },
];
const neighbours = initial.map((_, index) =>
 directions.map((direction) => {
  const x = (index % width) + direction.dx;
  const y = Math.floor(index / width) + direction.dy;
  return {
   ...direction,
   index: x < 0 || x >= width || y < 0 || y >= height ? -1 : y * width + x,
  };
 }),
);

function propagate(options: number[][]): boolean {
 const queue = options.map((_, index) => index);
 const queued = options.map(() => true);
 let head = 0;
 const enqueue = (index: number) => {
  if (!queued[index]) {
   queue.push(index);
   queued[index] = true;
  }
 };
 while (true) {
  while (head < queue.length) {
   const index = queue[head++];
   queued[index] = false;
   const remaining = options[index].filter((shape) =>
    neighbours[index].every(({ index: other, bit, opposite }) =>
     (other === -1 ? [0] : options[other]).some(
      (candidate) => Boolean(shape & bit) === Boolean(candidate & opposite),
     ),
    ),
   );
   if (!remaining.length) return false;
   if (remaining.length === options[index].length) continue;
   options[index] = remaining;
   for (const neighbour of neighbours[index]) {
    if (neighbour.index !== -1) enqueue(neighbour.index);
   }
  }

  const parent = options.map((_, index) => index);
  const size = options.map(() => 1);
  const find = (index: number): number => {
   while (parent[index] !== index) {
    parent[index] = parent[parent[index]];
    index = parent[index];
   }
   return index;
  };
  const forced = options.map((candidates) =>
   candidates.reduce((a, b) => a & b),
  );
  for (let index = 0; index < options.length; index++) {
   for (const { index: other, bit } of neighbours[index]) {
    if (other <= index || !(forced[index] & bit)) continue;
    const a = find(index);
    const b = find(other);
    if (a === b) {
     if (size[a] !== traceCount) return false;
    } else {
     const [large, small] = size[a] >= size[b] ? [a, b] : [b, a];
     parent[small] = large;
     size[large] += size[small];
    }
   }
  }
  let changed = false;
  for (let index = 0; index < options.length; index++) {
   for (const { index: other, bit, opposite } of neighbours[index]) {
    if (other <= index || forced[index] & bit) continue;
    const root = find(index);
    if (root !== find(other) || size[root] === traceCount) continue;
    for (const [tile, connection] of [
     [index, bit],
     [other, opposite],
    ]) {
     const remaining = options[tile].filter((shape) => !(shape & connection));
     if (!remaining.length) return false;
     if (remaining.length === options[tile].length) continue;
     options[tile] = remaining;
     enqueue(tile);
     for (const neighbour of neighbours[tile]) {
      if (neighbour.index !== -1) enqueue(neighbour.index);
     }
     changed = true;
    }
   }
  }
  if (!changed) return true;
 }
}

function solve(options: number[][]): number[][] | null {
 if (!propagate(options)) return null;
 let branch = -1;
 for (let index = 0; index < options.length; index++) {
  if (
   options[index].length > 1 &&
   (branch === -1 || options[index].length < options[branch].length)
  ) {
   branch = index;
  }
 }
 if (branch === -1) return options;
 for (const shape of options[branch]) {
  const attempt = options.slice();
  attempt[branch] = [shape];
  const solution = solve(attempt);
  if (solution) return solution;
 }
 return null;
}

const repaired = solve(initial);
if (!repaired) throw new Error("No repair found");
let answer = 0;
for (const [index, options] of repaired.entries()) {
 const x = index % width;
 const y = Math.floor(index / width);
 answer += printTimes[options[0]] * (1 + y + 1000 * x);
}
writeAnswer(answer, import.meta.url);
