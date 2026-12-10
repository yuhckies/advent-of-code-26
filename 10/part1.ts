// Advent of Code 2026, Day 10, Part 1: Icy Expanse
// https://adventofcode.com/2026/day/10

import { readInput, writeAnswer } from "@aoc";

function minimumInstructions(region: string[]): number {
 const width = Math.max(...region.map((row) => row.length));
 const robots: number[] = [];
 const shelters: number[] = [];
 const walkable = new Set<number>();

 for (const [y, row] of region.entries()) {
  for (const [x, tile] of [...row].entries()) {
   const position = y * width + x;
   if (tile === "." || tile === "@" || tile === "S") {
    walkable.add(position);
   }
   if (tile === "@") robots.push(position);
   if (tile === "S") shelters.push(position);
  }
 }

 if (robots.length !== shelters.length) {
  throw new Error("Mismatched robot and shelter counts");
 }

 const distances = robots.map((robot) => {
  const distance = new Map<number, number>([[robot, 0]]);
  const queue = [robot];
  for (let head = 0; head < queue.length; head++) {
   const position = queue[head];
   const x = position % width;
   const neighbours = [position - width, position + width];
   if (x > 0) neighbours.push(position - 1);
   if (x + 1 < width) neighbours.push(position + 1);

   for (const neighbour of neighbours) {
    if (!walkable.has(neighbour) || distance.has(neighbour)) continue;
    distance.set(neighbour, distance.get(position)! + 1);
    queue.push(neighbour);
   }
  }
  return shelters.map((shelter) => distance.get(shelter) ?? Infinity);
 });

 let costs = new Map<number, number>([[0, 0]]);
 for (const distancesToShelters of distances) {
  const nextCosts = new Map<number, number>();
  for (const [mask, cost] of costs) {
   for (const [shelter, distance] of distancesToShelters.entries()) {
    const bit = 2 ** shelter;
    if ((mask & bit) !== 0 || !Number.isFinite(distance)) continue;
    const nextMask = mask | bit;
    const nextCost = cost + distance;
    if (nextCost < (nextCosts.get(nextMask) ?? Infinity)) {
     nextCosts.set(nextMask, nextCost);
    }
   }
  }
  costs = nextCosts;
 }

 const minimum = costs.get(2 ** shelters.length - 1);
 if (minimum === undefined) {
  throw new Error("No shelter route");
 }
 return minimum;
}

const regions: string[][] = [];
let region: string[] = [];
for (const line of await readInput(import.meta.url)) {
 if (line === "") {
  if (region.length > 0) regions.push(region);
  region = [];
 } else {
  region.push(line);
 }
}
if (region.length > 0) regions.push(region);

let answer = 1n;
for (const region of regions) {
 answer *= BigInt(minimumInstructions(region));
}

writeAnswer(answer, import.meta.url);
