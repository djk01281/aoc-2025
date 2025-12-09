import { readInput } from "../utils";
import { z } from "zod";

const DIAL_SIZE = 100;
const START_POSITION = 50;

const RotationSchema = z
  .string()
  .regex(/^(L|R)(\d+)$/, "Must be in format L[number] or R[number]")
  .transform((line) => {
    const [, direction, distance] = line.match(/^(L|R)(\d+)$/)!;
    return {
      direction,
      distance: parseInt(distance),
    };
  })
  .pipe(
    z.object({
      direction: z.enum(["L", "R"]),
      distance: z.number(),
    })
  );

type Rotation = z.infer<typeof RotationSchema>;

const part1 = (input: string): number | string => {
  try {
    const lines = input.split("\n").filter(Boolean);

    const rotations = lines.map((line) => RotationSchema.parse(line));

    const { count } = rotations.reduce(
      (acc, { direction, distance }) => {
        const newPosition =
          direction === "R"
            ? (acc.position + distance) % DIAL_SIZE
            : (acc.position - distance + DIAL_SIZE) % DIAL_SIZE;

        return {
          position: newPosition,
          count: newPosition === 0 ? acc.count + 1 : acc.count,
        };
      },
      { position: START_POSITION, count: 0 }
    );

    return count;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("Validation error:", error.message);
      return `Parse error: ${error.issues[0].message}`;
    }
    throw error;
  }
};

const part2 = (input: string): number | string => {
  const lines = input.split("\n");

  // TODO: Implement Part 2 solution

  return 0;
};

// Run solutions
const input = readInput("day01");
console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));

export { part1, part2 };
