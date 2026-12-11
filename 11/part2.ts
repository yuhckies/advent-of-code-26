// Advent of Code 2026, Day 11, Part 2: Sprawling Warehouse
// https://adventofcode.com/2026/day/11

import { readInput, writeAnswer } from "@aoc"

type Interval = [bigint, bigint]

function countLocations(lines: string[]): bigint {
 let intervals: Interval[] = [[2026n, 2026n]]

 for (const line of [...lines].reverse()) {
  if (line.trim() === "") continue
  const instruction = line.match(/^acc = (?:acc \+ (-?\d+)|(-?\d+) - acc)(?: if acc ([<>]) (-?\d+))?$/)
  if (!instruction) throw new Error(`Invalid instruction: ${line}`)

  const [, addition, subtraction, comparison, threshold] = instruction
  const value = BigInt(addition ?? subtraction!)
  const limit = threshold === undefined ? undefined : BigInt(threshold)
  const candidates: Interval[] = []

  function addBranch(low: bigint, high: bigint, executed: boolean) {
   if (limit !== undefined) {
    if ((comparison === "<") === executed) {
     const maximum = comparison === "<" ? limit - 1n : limit
     if (high > maximum) high = maximum
    } else {
     const minimum = comparison === ">" ? limit + 1n : limit
     if (low < minimum) low = minimum
    }
   }
   if (low <= high) candidates.push([low, high])
  }

  for (const [low, high] of intervals) {
   if (addition !== undefined) addBranch(low - value, high - value, true)
   else addBranch(value - high, value - low, true)
   if (limit !== undefined) addBranch(low, high, false)
  }

  candidates.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
  intervals = []
  for (const [low, high] of candidates) {
   const previous = intervals[intervals.length - 1]
   if (previous && low <= previous[1] + 1n) {
    if (high > previous[1]) previous[1] = high
   } else {
    intervals.push([low, high])
   }
  }
 }

 return intervals.reduce((total, [low, high]) => total + high - low + 1n, 0n)
}

writeAnswer(countLocations(await readInput(import.meta.url)), import.meta.url)
