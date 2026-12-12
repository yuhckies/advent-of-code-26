// Advent of Code 2026, Day 12, Part 1: Unfathomable Workshop
// https://adventofcode.com/2026/day/12

import { readInput, writeAnswer } from "@aoc"

type Matrix = number[][]
type Edge = [number, number]
const rooms = new Map<string, { recursive: string[]; mundane: string[] }>()
const input = (await readInput(import.meta.url)).join("\n")
for (const match of input.matchAll(/Room "(.)":\s*([\s\S]*?)(?=Room "|$)/g)) {
 const [recursive, mundane] = match[2]!.trim().split(/\n\s*\n/)
 rooms.set(match[1]!, { recursive: recursive!.split("\n"), mundane: mundane!.split("\n") })
}

const dy = [-1, 0, 1, 0]
const dx = [0, 1, 0, -1]
const doorCells = (n: number) => [Math.floor(n / 2), Math.floor(n / 2) * n + n - 1,
 (n - 1) * n + Math.floor(n / 2), Math.floor(n / 2) * n]

function mundaneDistances(grid: string[]): Matrix {
 const n = grid.length
 const doors = doorCells(n)
 return doors.map(start => {
  const distance = Array<number>(n * n).fill(Infinity)
  distance[start] = 0
  const queue = [start]
  for (let i = 0; i < queue.length; i++) {
   const cell = queue[i]!, y = Math.floor(cell / n), x = cell % n
   for (let side = 0; side < 4; side++) {
    const ny = y + dy[side]!, nx = x + dx[side]!, next = ny * n + nx
    if (ny < 0 || ny >= n || nx < 0 || nx >= n || grid[ny]![nx] !== ".") continue
    if (distance[next] !== Infinity) continue
    distance[next] = distance[cell]! + 1
    queue.push(next)
   }
  }
  return doors.map(cell => distance[cell]!)
 })
}

function shortestPaths(graph: Edge[][], start: number): number[] {
 const distances = Array<number>(graph.length).fill(Infinity)
 const heap: Edge[] = []
 const push = (entry: Edge) => {
  let i = heap.length
  heap.push(entry)
  while (i > 0) {
   const parent = (i - 1) >> 1
   if (heap[parent]![1] <= entry[1]) break
   heap[i] = heap[parent]!
   i = parent
  }
  heap[i] = entry
 }
 distances[start] = 0
 push([start, 0])
 while (heap.length) {
  const [node, distance] = heap[0]!
  const last = heap.pop()!
  if (heap.length) {
   let i = 0
   while (i * 2 + 1 < heap.length) {
    let child = i * 2 + 1
    if (child + 1 < heap.length && heap[child + 1]![1] < heap[child]![1]) child++
    if (heap[child]![1] >= last[1]) break
    heap[i] = heap[child]!
    i = child
   }
   heap[i] = last
  }
  if (distance !== distances[node]) continue
  for (const [next, weight] of graph[node]!) {
   const candidate = distance + weight
   if (candidate >= distances[next]!) continue
   distances[next] = candidate
   push([next, candidate])
  }
 }
 return distances
}

function expand(grid: string[], previous: Map<string, Matrix>): Matrix {
 const n = grid.length
 const graph: Edge[][] = Array.from({ length: n * n * 4 }, () => [])
 for (let y = 0; y < n; y++) {
  for (let x = 0; x < n; x++) {
   const base = (y * n + x) * 4
   const distances = previous.get(grid[y]![x]!)!
   for (let side = 0; side < 4; side++) {
    for (let other = 0; other < 4; other++) {
     const weight = distances[side]![other]!
     if (side !== other && Number.isFinite(weight)) graph[base + side]!.push([base + other, weight])
    }
    const ny = y + dy[side]!, nx = x + dx[side]!
    if (ny >= 0 && ny < n && nx >= 0 && nx < n) {
     graph[base + side]!.push([(ny * n + nx) * 4 + (side + 2) % 4, 1])
    }
   }
  }
 }
 const doors = doorCells(n).map((cell, side) => cell * 4 + side)
 const boundary = new Set<number>()
 for (let i = 0; i < n; i++) {
  boundary.add(i * 4)
  boundary.add((i * n + n - 1) * 4 + 1)
  boundary.add(((n - 1) * n + i) * 4 + 2)
  boundary.add(i * n * 4 + 3)
 }
 const visited = new Set<number>()
 for (const start of boundary) {
  if (visited.has(start)) continue
  const queue = [start], exits: number[] = []
  visited.add(start)
  for (let i = 0; i < queue.length; i++) {
   const node = queue[i]!
   if (boundary.has(node)) exits.push(node)
   for (const [next] of graph[node]!) {
    if (visited.has(next)) continue
    visited.add(next)
    queue.push(next)
   }
  }
  if (exits.length > 1 && exits.some(exit => !doors.includes(exit))) {
   throw new Error("Room has connected noncentral boundary openings")
  }
 }
 return doors.map(start => {
  const distances = shortestPaths(graph, start)
  return doors.map(end => distances[end]!)
 })
}

let distances = new Map([...rooms].map(([name, room]) => [name, mundaneDistances(room.mundane)]))
for (let level = 0; level <= 8; level++) {
 distances = new Map([...rooms].map(([name, room]) => [name, expand(room.recursive, distances)]))
}
const answer = distances.get("T")![3]![1]!
if (!Number.isSafeInteger(answer)) throw new Error("Answer is unreachable or exceeds integer precision")
writeAnswer(answer, import.meta.url)
