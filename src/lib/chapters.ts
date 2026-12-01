import type { RouteId } from '$app/types';

/** Metadata each day folder exports from `meta.ts`. */
export type ChapterMeta = {
	title: string;
	/** One line for the table of contents. */
	summary: string;
};

export type Chapter = ChapterMeta & { day: number; route: RouteId };

/** This year's story runs until December 12th. */
export const TOTAL_DAYS = 12;

const modules = import.meta.glob<{ meta: ChapterMeta }>('/src/routes/day/*/meta.ts', {
	eager: true
});

/** Every written chapter, found from `src/routes/day/<n>/meta.ts`, in day order. */
export const chapters: Chapter[] = Object.entries(modules)
	.map(([path, module]) => {
		const folder = path.split('/').at(-2) ?? '';
		// The glob only matches real route folders, so this is a valid route ID.
		return { day: Number(folder), route: `/day/${folder}` as RouteId, ...module.meta };
	})
	.sort((a, b) => a.day - b.day);
