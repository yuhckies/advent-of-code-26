import axios from "axios"
import chalk from "chalk"
require("dotenv").config()

export const downloadInput = async (year: string, day: string): Promise<string> => {
  const sessionCookie = process.env.SESSION_COOKIE
  if (!sessionCookie) {
    throw new Error(
      "SESSION_COOKIE is missing. Configure it in Doppler, or set it in .env and run `bun run newday:local <day>`."
    )
  }

  const url = `https://adventofcode.com/${year}/day/${day}/input`

  const res = await axios.get(url, {
    headers: {
      Cookie: `session=${sessionCookie}`,
      "User-Agent": "github.com/yuhckies/advent-of-code-26 - github@kie.ac"
    },
    responseType: "text",
    validateStatus: () => true
  })

  return res.data as string
}

export const writeAnswer = (value: unknown, url: string) => {
  const full = url.replace("file://", "")
  const parts = full.split("/")
  const file = parts.pop()!
  const sub = parts.pop()!
  const folder = parts.pop()!

  const year = folder.replace("advent-of-code-", "20")
  const day = sub
  const part = file.replace(".ts", "").replace("part", "")

  console.log(
    chalk.blue("Advent of Code") + " " +
    chalk.yellow(year) + ", " +
    chalk.cyan("Day") + " " +
    chalk.magenta(day) + ", " +
    chalk.green("Part") + " " +
    chalk.red(part) + ": " +
    chalk.bold.white(String(value))
  )
}

export const readInput = async (url: string) => {
  let path = url.replace("file://", "")
  const parts = path.split("/")
  const day = parts[parts.length - 2]
  parts[parts.length - 1] = day + ".in"
  path = parts.join("/")

  if (path.startsWith("/")) path = path.slice(1)

  return (await Bun.file(path).text()).trim().split(/\r?\n/)
}

export const toNumbers = (a: string[]) => a.map(Number)

export const sum = (n: number[]) => n.reduce((a, b) => a + b, 0)

export const range = (n: number) => [...Array(n).keys()]

export const get = (g: string[], x: number, y: number) =>
  g[y]?.[x] ?? null

export const neighbors4 = (x: number, y: number) =>
  [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]

export const time = <T>(label: string, fn: () => T) => {
  const t = performance.now()
  const v = fn()
  console.log(label, (performance.now() - t).toFixed(2) + "ms")
  return v
}
