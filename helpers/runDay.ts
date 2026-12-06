#!/usr/bin/env bun

import { fileURLToPath } from "node:url";

const [day, part, ...extra] = process.argv.slice(2);

if (
 !day ||
 !/^\d{1,2}$/.test(day) ||
 Number(day) < 1 ||
 Number(day) > 12 ||
 !part ||
 !/^[12]$/.test(part) ||
 extra.length > 0
) {
 console.error("usage: bun run day <day 1-12> <part 1-2>");
 process.exit(1);
}

const paddedDay = String(Number(day)).padStart(2, "0");
const scriptUrl = new URL(`../${paddedDay}/part${part}.ts`, import.meta.url);

if (!(await Bun.file(scriptUrl).exists())) {
 console.error(`Solution not found: ${paddedDay}/part${part}.ts`);
 process.exit(1);
}

const child = Bun.spawn([process.execPath, fileURLToPath(scriptUrl)], {
 stdin: "inherit",
 stdout: "inherit",
 stderr: "inherit",
});

process.exit(await child.exited);
