// Advent of Code 2026, Day 07, Part 2: Lava Flows
// https://adventofcode.com/2026/day/7

import { readInput, writeAnswer } from "@aoc";

type Equation = { terms: Map<string, number>; x: number; y: number };
const pivots = new Map<string, Equation>();
const epsilon = 1e-9;

function addTerm(terms: Map<string, number>, name: string, value: number) {
 const coefficient = (terms.get(name) ?? 0) + value;
 if (Math.abs(coefficient) < epsilon) terms.delete(name);
 else terms.set(name, coefficient);
}

for (const line of await readInput(import.meta.url)) {
 const [name, instruction] = line.split(" is ");
 const equation: Equation = { terms: new Map([[name, 1]]), x: 0, y: 0 };
 const absolute = instruction.match(/^at (-?\d+),(-?\d+)$/);
 const relative = instruction.match(/^([+-]\d+),([+-]\d+) from ([A-Z]+)$/);
 const between = instruction.match(/^between ([A-Z]+) and ([A-Z]+)$/);

 if (absolute) {
  equation.x = Number(absolute[1]);
  equation.y = Number(absolute[2]);
 } else if (relative) {
  addTerm(equation.terms, relative[3], -1);
  equation.x = Number(relative[1]);
  equation.y = Number(relative[2]);
 } else if (between) {
  addTerm(equation.terms, name, 1);
  addTerm(equation.terms, between[1], -1);
  addTerm(equation.terms, between[2], -1);
 } else {
  throw new Error("Invalid instruction");
 }

 while (equation.terms.size > 0) {
  const variable = [...equation.terms.keys()].sort()[0];
  const coefficient = equation.terms.get(variable)!;
  const pivot = pivots.get(variable);
  if (!pivot) {
   for (const [term, value] of equation.terms) {
    equation.terms.set(term, value / coefficient);
   }
   equation.x /= coefficient;
   equation.y /= coefficient;
   pivots.set(variable, equation);
   break;
  }
  for (const [term, value] of pivot.terms) {
   addTerm(equation.terms, term, -coefficient * value);
  }
  equation.x -= coefficient * pivot.x;
  equation.y -= coefficient * pivot.y;
 }
 if (
  equation.terms.size === 0 &&
  (Math.abs(equation.x) > epsilon || Math.abs(equation.y) > epsilon)
 ) {
  throw new Error("Conflicting instructions");
 }
}

const expressions = new Map<string, Equation>();

function locate(name: string): Equation {
 const cached = expressions.get(name);
 if (cached) return cached;
 const pivot = pivots.get(name);
 if (!pivot) return { terms: new Map([[name, 1]]), x: 0, y: 0 };

 const result: Equation = { terms: new Map(), x: pivot.x, y: pivot.y };
 for (const [term, coefficient] of pivot.terms) {
  if (term === name) continue;
  const expression = locate(term);
  result.x -= coefficient * expression.x;
  result.y -= coefficient * expression.y;
  for (const [variable, value] of expression.terms) {
   addTerm(result.terms, variable, -coefficient * value);
  }
 }
 expressions.set(name, result);
 return result;
}

const answer = locate("X");
if (answer.terms.size > 0) throw new Error("Ambiguous X");
writeAnswer(`${answer.x},${answer.y}`, import.meta.url);
