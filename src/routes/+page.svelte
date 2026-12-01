<script lang="ts">
	import { resolve } from '$app/paths';
	import WinterJourney from '#lib/illustrations/winter-animation/WinterJourney.svelte';
	import { chapters, TOTAL_DAYS } from '#lib/chapters.js';

	const byDay = new Map(chapters.map((chapter) => [chapter.day, chapter]));
	const days = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1);
</script>

<svelte:head>
	<title>Advent of Code 2026, told as a storybook</title>
	<meta
		name="description"
		content="Advent of Code 2026 puzzles retold as short illustrated chapters, with interactive explanations of each solution."
	/>
</svelte:head>

<article>
	<div class="wide">
		<WinterJourney />
	</div>

	<p class="kicker">Advent of Code 2026</p>
	<h1>A Winter of Puzzles</h1>

	<p>
		Every December, <a href="https://adventofcode.com/2026" rel="external">Advent of Code</a> hides a
		small programming puzzle behind each door of an advent calendar. This year the elves need supplies
		before the 12th, and the only way to get them is an old train and a lot of clever thinking.
	</p>
	<p>
		Each chapter retells one day's puzzle. It starts with the story, works through a small example,
		and then lets you play with a picture of the solution before showing the code behind it.
	</p>

	<h2>Chapters</h2>
	<ol class="toc">
		{#each days as day (day)}
			{@const chapter = byDay.get(day)}
			<li class:upcoming={!chapter}>
				<span class="day">Day {day}</span>
				{#if chapter}
					<span class="entry">
						<a href={resolve(chapter.route)}>{chapter.title}</a>
						<span class="summary">{chapter.summary}</span>
					</span>
				{:else}
					<span class="entry">Not written yet</span>
				{/if}
			</li>
		{/each}
	</ol>
</article>

<style>
	.wide {
		position: relative;
		left: 50%;
		width: min(var(--illustration-width), calc(100vw - 32px));
		transform: translateX(-50%);
	}

	.kicker {
		margin: var(--space-lg) 0 0;
		font-family: var(--font-ui);
		font-size: 0.8rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--color-muted);
	}

	h1 {
		margin: 0 0 var(--space-md);
		font-size: 2.4rem;
		font-weight: 500;
		line-height: 1.2;
	}

	h2 {
		margin: var(--space-xl) 0 var(--space-sm);
		font-size: 1.45rem;
		font-weight: 500;
		line-height: 1.3;
	}

	p {
		margin: 0 0 var(--space-sm);
	}

	.toc {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--color-border);
	}

	.toc li {
		display: grid;
		grid-template-columns: 4.5rem 1fr;
		gap: var(--space-sm);
		align-items: baseline;
		padding: var(--space-sm) 0;
		border-bottom: 1px solid var(--color-border);
	}

	.day {
		font-family: var(--font-code);
		font-size: 0.85rem;
		color: var(--color-muted);
	}

	.entry {
		display: flex;
		flex-direction: column;
	}

	.summary {
		font-size: 0.9rem;
		color: var(--color-muted);
	}

	.upcoming .entry {
		font-family: var(--font-ui);
		font-size: 0.85rem;
		color: var(--color-muted);
		opacity: 0.7;
	}

	@media (max-width: 560px) {
		h1 {
			font-size: 2rem;
		}
	}
</style>
