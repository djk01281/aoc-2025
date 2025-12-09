import { describe, it, expect } from "vitest";
import { readExample } from "../utils/input";
import { part1, part2 } from "./index";

const exampleInput = readExample("day01");

describe("Day 01", () => {
  it("Part 1: should solve example", () => {
    const result = part1(exampleInput);
    // TODO: Update expected value from problem description
    expect(result).toBe(3);
  });

  it("Part 2: should solve example", () => {
    const result = part2(exampleInput);
    // TODO: Update expected value from problem description
    expect(result).toBe(0);
  });
});
