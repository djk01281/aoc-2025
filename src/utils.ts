import { readFileSync } from "node:fs";

export const readInput = (day: string) =>
  readFileSync(new URL(`./${day}/input.txt`, import.meta.url), "utf-8").trim();
