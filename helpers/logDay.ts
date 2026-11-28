#!/usr/bin/env bun

import { readFile, writeFile } from "node:fs/promises";

const dayNum = process.argv[2];
const dayName = process.argv.slice(3, process.argv.length - 1).join(" ");
const stars = Number(process.argv[process.argv.length - 1]);

if (
 !dayNum ||
 !/^\d{1,2}$/.test(dayNum) ||
 Number(dayNum) < 1 ||
 Number(dayNum) > 12 ||
 !dayName ||
 !Number.isInteger(stars) ||
 stars < 1 ||
 stars > 2
) {
 console.error("usage: bun logDay <day 1-12> <day_name> <stars_count 1-2>");
 process.exit(1);
}

const dayNumber = Number(dayNum);
const d = String(dayNumber).padStart(2, "0");
const entry =
 `| [Day ${d}: ${dayName.replace(/\|/g, "\\|")}](https://adventofcode.com/2026/day/${dayNumber}) | ` +
 `[2026/${d}](https://github.com/yuhckies/advent-of-code-26/tree/main/${d}) | ` +
 `${"⭐".repeat(stars)} |`;

let readme = await readFile("README.md", "utf8");
const newline = readme.includes("\r\n") ? "\r\n" : "\n";
const lines = readme.split(/\r?\n/);
const headerIndex = lines.findIndex((line) =>
 line.startsWith("| Exercise Description |"),
);
const separatorIndex = lines.findIndex(
 (line, index) =>
  index > headerIndex && /^\|(?:\s*:?-{3,}:?\s*\|){3}$/.test(line),
);

if (headerIndex === -1 || separatorIndex === -1) {
 throw new Error("Could not find the Solutions table in README.md");
}

let tableEnd = separatorIndex + 1;
while (tableEnd < lines.length && /^\s*\|.*\|\s*$/.test(lines[tableEnd])) {
 tableEnd++;
}

const dayUrl = `https://adventofcode.com/2026/day/${dayNumber})`;
const existingIndex = lines.findIndex(
 (line, index) =>
  index > separatorIndex && index < tableEnd && line.includes(dayUrl),
);

if (existingIndex >= 0) {
 lines[existingIndex] = entry;
} else {
 lines.splice(tableEnd, 0, entry);
}

tableEnd = separatorIndex + 1;
while (tableEnd < lines.length && /^\s*\|.*\|\s*$/.test(lines[tableEnd])) {
 tableEnd++;
}

const totalStars = lines
 .slice(separatorIndex + 1, tableEnd)
 .reduce((total, line) => {
  const starCell = line.match(/\|\s*(⭐*)\s*\|\s*$/)?.[1] ?? "";
  return total + starCell.length;
 }, 0);

readme = updateBadge(lines.join(newline), totalStars);
await writeFile("README.md", readme);

console.log("Logged", d);

/* --- */

function updateBadge(md: string, totalStars: number): string {
 const encoded = `%E2%AD%90%20%20${totalStars}`;
 const badgePattern = /https:\/\/img\.shields\.io\/badge\/2026-[^?"]+/;

 if (!badgePattern.test(md)) {
  throw new Error("Could not find the 2026 stars badge in README.md");
 }

 return md.replace(
  badgePattern,
  `https://img.shields.io/badge/2026-${encoded}-gray`,
 );
}
