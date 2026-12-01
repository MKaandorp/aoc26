export function parse(input: string): number[] {
	return input
		.split('\n')
		.map((line) => line.trim())
		.filter((line) => line.length > 0)
		.map(Number);
}

/** Returns the `n` most frequent IDs, most frequent first. */
export function mostCommon(ids: number[], n: number): number[] {
	const counts = new Map<number, number>();
	for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);

	return [...counts.entries()]
		.sort(([, a], [, b]) => b - a)
		.slice(0, n)
		.map(([id]) => id);
}

export function part1(input: string): number {
	return mostCommon(parse(input), 3).reduce((product, id) => product * id, 1);
}
