export function parse(input: string): number[] {
	return input
		.split('\n')
		.map((line) => line.trim())
		.filter((line) => line.length > 0)
		.map(Number);
}

/** Tallies how often each ID occurs, in order of first appearance. */
export function countIds(ids: number[]): Map<number, number> {
	const counts = new Map<number, number>();
	for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
	return counts;
}

/** Returns each distinct ID with its count, sorted from most to least frequent. */
export function frequencies(ids: number[]): [id: number, count: number][] {
	return [...countIds(ids).entries()].sort(([, a], [, b]) => b - a);
}

/** Returns the `n` most frequent IDs, most frequent first. */
export function mostCommon(ids: number[], n: number): number[] {
	return frequencies(ids)
		.slice(0, n)
		.map(([id]) => id);
}

/** Returns the `n` least frequent IDs, least frequent first. */
export function leastCommon(ids: number[], n: number): number[] {
	return frequencies(ids)
		.reverse()
		.slice(0, n)
		.map(([id]) => id);
}

export const product = (ids: number[]) => ids.reduce((acc, id) => acc * id, 1);

export function part1(input: string): number {
	return product(mostCommon(parse(input), 3));
}

export function part2(input: string): number {
	return product(leastCommon(parse(input), 3));
}
