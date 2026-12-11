// Advent of Code 2026, Day 11, Part 1: Sprawling Warehouse
// https://adventofcode.com/2026/day/11

import { readInput, writeAnswer } from "@aoc"

let acc = 2026n

for (const line of await readInput(import.meta.url)) {
 if (line.trim() === "") continue

 const instruction = line.match(/^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/)
 if (!instruction) throw new Error(`Invalid instruction: ${line}`)

 const [, addition, subtraction, comparison, threshold] = instruction
 if (threshold !== undefined) {
  const limit = BigInt(threshold)
  if (comparison === "<" ? acc >= limit : acc <= limit) continue
 }

 acc = addition !== undefined ? acc + BigInt(addition) : BigInt(subtraction!) - acc
}

writeAnswer(acc, import.meta.url)
