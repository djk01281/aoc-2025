import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const day = process.env.DAY;

if (!day) {
  console.error('Error: DAY environment variable is required');
  console.log('Usage: DAY=01 pnpm create-day');
  process.exit(1);
}

const dayDir = join(process.cwd(), 'src', `day${day}`);

if (existsSync(dayDir)) {
  console.error(`Error: Directory ${dayDir} already exists`);
  process.exit(1);
}

mkdirSync(dayDir, { recursive: true });

const indexTemplate = `import { readInput } from '../utils';

const part1 = (input: string): number | string => {
  const lines = input.split('\\n');

  // TODO: Implement Part 1 solution

  return 0;
};

const part2 = (input: string): number | string => {
  const lines = input.split('\\n');

  // TODO: Implement Part 2 solution

  return 0;
};

// Run solutions
const input = readInput('day${day}');
console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));

export { part1, part2 };
`;

const testTemplate = `import { describe, it, expect } from 'vitest';
import { readExample } from '../utils/input';
import { part1, part2 } from './index';

const exampleInput = readExample('day${day}');

describe('Day ${day}', () => {
  it('Part 1: should solve example', () => {
    const result = part1(exampleInput);
    // TODO: Update expected value from problem description
    expect(result).toBe(0);
  });

  it('Part 2: should solve example', () => {
    const result = part2(exampleInput);
    // TODO: Update expected value from problem description
    expect(result).toBe(0);
  });
});
`;

writeFileSync(join(dayDir, 'index.ts'), indexTemplate);
writeFileSync(join(dayDir, 'index.spec.ts'), testTemplate);
writeFileSync(join(dayDir, 'input.txt'), '');
writeFileSync(join(dayDir, 'example.txt'), '');

console.log(`✓ Created day${day} directory structure`);
console.log(`✓ Created index.ts (with part1 and part2 functions)`);
console.log(`✓ Created index.spec.ts (with test template)`);
console.log(`✓ Created input.txt (empty - paste your input here)`);
console.log(`✓ Created example.txt (empty - paste example from problem)`);
console.log(`\nNext steps:`);
console.log(`1. Visit: https://adventofcode.com/2025/day/${parseInt(day)}`);
console.log(`2. Copy example input to src/day${day}/example.txt`);
console.log(`3. Copy your puzzle input to src/day${day}/input.txt`);
console.log(`4. Implement part1() and part2() in src/day${day}/index.ts`);
console.log(`5. Run tests: pnpm test`);
console.log(`6. Run solution: DAY=${day} pnpm day`);
