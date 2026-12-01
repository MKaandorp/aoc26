import { extractFunction, highlight } from '#lib/server/highlight.js';
import source from './solution.ts?raw';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const code = ['countIds', 'frequencies', 'mostCommon', 'leastCommon']
		.map((name) => extractFunction(source, name))
		.join('\n\n');

	return { code: await highlight(code) };
};
