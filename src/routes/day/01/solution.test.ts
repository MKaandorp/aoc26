import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { leastCommon, mostCommon, parse, part1, part2 } from './solution';

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

const inputPath = new URL('./input1.private.txt', import.meta.url);

describe('day 1', () => {
	it('finds the three most common IDs in the example', () => {
		expect(mostCommon(parse(example), 3).sort()).toEqual([43, 57, 76]);
	});

	it('solves part 1 for the example', () => {
		expect(part1(example)).toBe(186276);
	});

	it('finds the three least common IDs in the example', () => {
		expect(leastCommon(parse(example), 3).sort()).toEqual([45, 55, 78]);
	});

	it('solves part 2 for the example', () => {
		expect(part2(example)).toBe(193050);
	});

	it.runIf(existsSync(inputPath))('solves part 1 for the puzzle input', () => {
		const answer = part1(readFileSync(inputPath, 'utf8'));
		console.log('Day 1 part 1:', answer);
		expect(answer).toBeTypeOf('number');
	});

	it.runIf(existsSync(inputPath))('solves part 2 for the puzzle input', () => {
		const answer = part2(readFileSync(inputPath, 'utf8'));
		console.log('Day 1 part 2:', answer);
		expect(answer).toBeTypeOf('number');
	});
});
