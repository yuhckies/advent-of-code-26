// Advent of Code 2026, Day 01, Part 1: Dusty Shed
// https://adventofcode.com/2026/day/1

import { readInput, writeAnswer } from "../helpers/functions"

const counts = new Map<number, number>()

for (const line of await readInput(import.meta.url)) {
 const id = Number(line)
 counts.set(id, (counts.get(id) ?? 0) + 1)
}

const answer = [...counts.entries()]
 .sort((a, b) => b[1] - a[1])
 .slice(0, 3)
 .reduce((product, [id]) => product * id, 1)

writeAnswer(answer, import.meta.url)
