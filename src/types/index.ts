export type Day = string;

export interface Solution {
  part1: () => number | string;
  part2?: () => number | string;
}
