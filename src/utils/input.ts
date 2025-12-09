import { readFileSync } from 'node:fs';

export const readInput = (day: string): string =>
  readFileSync(new URL(`../${day}/input.txt`, import.meta.url), 'utf-8').trim();

export const readExample = (day: string): string =>
  readFileSync(new URL(`../${day}/example.txt`, import.meta.url), 'utf-8').trim();
