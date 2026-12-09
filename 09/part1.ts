// Advent of Code 2026, Day 09, Part 1: Peaceful Parlour
// https://adventofcode.com/2026/day/9

import { readInput, writeAnswer } from "@aoc";

const board = await readInput(import.meta.url);
const height = board.length;
const width = board[0]?.length ?? 0;
if (board.some((row) => row.length !== width)) {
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
const traceShapes = [5, 10, 6, 12, 3, 9];
const possibilities = board.flatMap((row) =>
 [...row].map((tile) => {
  if (tile === ".") return [...traceShapes];
  if (!(tile in shapes)) throw new Error("Unknown tile");
  return [shapes[tile]];
 }),
);
const directions = [
 { dx: 0, dy: -1, bit: 1, opposite: 4 },
 { dx: 1, dy: 0, bit: 2, opposite: 8 },
 { dx: 0, dy: 1, bit: 4, opposite: 1 },
 { dx: -1, dy: 0, bit: 8, opposite: 2 },
];

const queue = possibilities.map((_, index) => index);
const queued = possibilities.map(() => true);
for (let head = 0; head < queue.length; head++) {
 const index = queue[head];
 queued[index] = false;
 const x = index % width;
 const y = Math.floor(index / width);
 const neighbours = directions.map(({ dx, dy, bit, opposite }) => {
  const nx = x + dx;
  const ny = y + dy;
  const neighbour =
   nx < 0 || nx >= width || ny < 0 || ny >= height ? -1 : ny * width + nx;
  return { neighbour, bit, opposite };
 });
 const remaining = possibilities[index].filter((shape) =>
  neighbours.every(({ neighbour, bit, opposite }) =>
   (neighbour === -1 ? [0] : possibilities[neighbour]).some(
    (other) => Boolean(shape & bit) === Boolean(other & opposite),
   ),
  ),
 );
 if (remaining.length === 0)
  throw new Error("Inconsistent traces");
 if (remaining.length === possibilities[index].length) continue;
 possibilities[index] = remaining;
 for (const { neighbour } of neighbours) {
  if (neighbour !== -1 && !queued[neighbour]) {
   queue.push(neighbour);
   queued[neighbour] = true;
  }
 }
}

let answer = 0;
for (const [index, options] of possibilities.entries()) {
 if (options.length !== 1) continue;
 const x = index % width;
 const y = Math.floor(index / width);
 answer += printTimes[options[0]] * (1 + y + 1000 * x);
}

writeAnswer(answer, import.meta.url);
