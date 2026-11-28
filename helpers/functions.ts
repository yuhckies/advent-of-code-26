import chalk from "chalk";
import "dotenv/config";

export const downloadInput = async (
 year: string,
 day: string,
): Promise<string> => {
 const sessionCookie = process.env.SESSION_COOKIE;
 if (!sessionCookie) {
  throw new Error("Missing SESSION_COOKIE");
 }

 const url = `https://adventofcode.com/${year}/day/${day}/input`;

 const res = await fetch(url, {
  headers: {
   Cookie: `session=${sessionCookie}`,
   "User-Agent": "github.com/yuhckies/advent-of-code-26 - github@kie.ac",
  },
 });

 if (!res.ok) {
  throw new Error(`Input download failed: ${res.status}`);
 }

 if (res.headers.get("content-type")?.includes("text/html")) {
  throw new Error("Invalid input response");
 }

 return res.text();
};

export const writeAnswer = (value: unknown, url: string) => {
 const parts = decodeURIComponent(new URL(url).pathname).split("/");
 const file = parts[parts.length - 1]!;
 const sub = parts[parts.length - 2]!;
 const folder = parts[parts.length - 3]!;

 const year = folder.replace("advent-of-code-", "20");
 const day = sub;
 const part = file.replace(".ts", "").replace("part", "");

 console.log(
  chalk.blue("Advent of Code") +
   " " +
   chalk.yellow(year) +
   ", " +
   chalk.cyan("Day") +
   " " +
   chalk.magenta(day) +
   ", " +
   chalk.green("Part") +
   " " +
   chalk.red(part) +
   ": " +
   chalk.bold.white(String(value)),
 );
};

export const readInput = async (url: string) => {
 const scriptUrl = new URL(url);
 const pathParts = scriptUrl.pathname.split("/");
 const day = pathParts[pathParts.length - 2];

 if (!day) {
  throw new Error("Missing day folder");
 }

 const input = await Bun.file(new URL(`${day}.in`, scriptUrl)).text();
 const normalised = input.replace(/\r\n/g, "\n").replace(/\n$/, "");

 return normalised === "" ? [] : normalised.split("\n");
};

export const toNumbers = (a: string[]) => a.map(Number);

export const sum = (n: number[]) => n.reduce((a, b) => a + b, 0);

export const range = (n: number) => [...Array(n).keys()];

export const get = (g: string[], x: number, y: number) => g[y]?.[x] ?? null;

export const neighbours4 = (x: number, y: number) => [
 [x + 1, y],
 [x - 1, y],
 [x, y + 1],
 [x, y - 1],
];

export const time = <T>(label: string, fn: () => T) => {
 const t = performance.now();
 const v = fn();
 console.log(label, (performance.now() - t).toFixed(2) + "ms");
 return v;
};
