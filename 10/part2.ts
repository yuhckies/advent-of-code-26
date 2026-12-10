// Advent of Code 2026, Day 10, Part 2: Icy Expanse
// https://adventofcode.com/2026/day/10

import { readInput, writeAnswer } from "@aoc";

type Maze = {
 start: number;
 goal: number;
 moves: number[][];
 reverse: number[][][];
};

function minimumInstructions(region: string[]): number {
 const width = Math.max(...region.map((row) => row.length));
 const tiles = new Map<number, string>();
 for (const [y, row] of region.entries()) {
  for (const [x, tile] of [...row].entries()) {
   if (tile !== "#") tiles.set(y * width + x, tile);
  }
 }
 const offsets = [-width, width, -1, 1];
 const mazes: Maze[] = [];
 for (const [start, tile] of tiles) {
  if (tile !== "@") continue;
  const cells = [start];
  const ids = new Map([[start, 0]]);
  for (let head = 0; head < cells.length; head++) {
   for (const offset of offsets) {
    const next = cells[head] + offset;
    if (tiles.has(next) && !ids.has(next)) {
     ids.set(next, cells.length);
     cells.push(next);
    }
   }
  }
  const goals = cells.filter((cell) => tiles.get(cell) === "S");
  if (
   goals.length !== 1 ||
   cells.filter((cell) => tiles.get(cell) === "@").length !== 1
  ) {
   throw new Error("Invalid maze");
  }
  const moves = cells.map((cell, id) =>
   offsets.map((offset) => ids.get(cell + offset) ?? id),
  );
  const reverse: number[][][] = offsets.map(() => cells.map(() => []));
  for (const [id, destinations] of moves.entries()) {
   for (let d = 0; d < 4; d++) reverse[d][destinations[d]].push(id);
  }
  mazes.push({ start: 0, goal: ids.get(goals[0])!, moves, reverse });
 }

 const patterns: {
  a: number;
  b: number;
  size: number;
  distances: Int32Array;
 }[] = [];
 for (let a = 0; a < mazes.length; a++) {
  for (let b = a; b < mazes.length; b++) {
   if (a === b && mazes.length > 1) continue;
   const left = mazes[a],
    right = mazes[b];
   const size = right.moves.length;
   const distances = new Int32Array(left.moves.length * size).fill(-1);
   const goal = left.goal * size + right.goal;
   const queue = new Int32Array(distances.length);
   queue[0] = goal;
   distances[goal] = 0;
   let tail = 1;
   for (let head = 0; head < tail; head++) {
    const state = queue[head];
    const x = Math.floor(state / size),
     y = state % size;
    for (let d = 0; d < 4; d++) {
     for (const px of left.reverse[d][x]) {
      for (const py of right.reverse[d][y]) {
       const previous = px * size + py;
       if (distances[previous] !== -1) continue;
       distances[previous] = distances[state] + 1;
       queue[tail++] = previous;
      }
     }
    }
   }
   patterns.push({ a, b, size, distances });
  }
 }
 const heuristic = (positions: number[]) => {
  let bound = 0;
  for (const { a, b, size, distances } of patterns) {
   const distance = distances[positions[a] * size + positions[b]];
   if (distance < 0) return Infinity;
   bound = Math.max(bound, distance);
  }
  return bound;
 };

 type State = {
  positions: number[];
  steps: number;
  estimate: number;
  key: string;
 };
 const heap: State[] = [];
 const push = (state: State) => {
  let i = heap.length;
  heap.push(state);
  while (i > 0) {
   const parent = (i - 1) >> 1;
   if (heap[parent].estimate <= state.estimate) break;
   heap[i] = heap[parent];
   i = parent;
  }
  heap[i] = state;
 };
 const pop = () => {
  const result = heap[0];
  const last = heap.pop()!;
  if (heap.length > 0) {
   let i = 0;
   while (i * 2 + 1 < heap.length) {
    let child = i * 2 + 1;
    if (
     child + 1 < heap.length &&
     heap[child + 1].estimate < heap[child].estimate
    )
     child++;
    if (last.estimate <= heap[child].estimate) break;
    heap[i] = heap[child];
    i = child;
   }
   heap[i] = last;
  }
  return result;
 };
 const positions = mazes.map((maze) => maze.start);
 const key = positions.join(",");
 const best = new Map([[key, 0]]);
 push({ positions, key, steps: 0, estimate: heuristic(positions) });
 while (heap.length > 0) {
  const state = pop();
  if (state.steps !== best.get(state.key)) continue;
  if (state.positions.every((position, i) => position === mazes[i].goal))
   return state.steps;
  for (let d = 0; d < 4; d++) {
   const positions = state.positions.map(
    (position, i) => mazes[i].moves[position][d],
   );
   const key = positions.join(",");
   const steps = state.steps + 1;
   if (steps >= (best.get(key) ?? Infinity)) continue;
   const estimate = steps + heuristic(positions);
   if (!Number.isFinite(estimate)) continue;
   best.set(key, steps);
   push({ positions, key, steps, estimate });
  }
 }
 throw new Error("No broadcast route");
}

const regions: string[][] = [];
let region: string[] = [];
for (const line of await readInput(import.meta.url)) {
 if (line === "") {
  if (region.length > 0) regions.push(region);
  region = [];
 } else region.push(line);
}
if (region.length > 0) regions.push(region);

let answer = 1n;
for (const region of regions) {
 answer *= BigInt(minimumInstructions(region));
}
writeAnswer(answer, import.meta.url);
