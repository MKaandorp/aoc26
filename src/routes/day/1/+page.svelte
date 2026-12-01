<script lang="ts">
	import ShedScene from '#lib/illustrations/shed-scene/ShedScene.svelte';
	import { countIds, frequencies, leastCommon, mostCommon, parse, product } from './solution';
	import { resolve } from '$app/paths';
	import { meta } from './meta';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const EXAMPLE_IDS = [
		57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76
	];
	const EXAMPLE = EXAMPLE_IDS.join('\n');

	let input = $state(EXAMPLE);
	let usingExample = $derived(input === EXAMPLE);

	const ids = $derived(parse(input));
	const fullSorted = $derived(frequencies(ids));
	const distinct = $derived(fullSorted.length);
	const finalMax = $derived(fullSorted[0]?.[1] ?? 1);

	// --- The stacking floor ------------------------------------------------
	let step = $state(0);
	let playing = $state(false);
	let lineUp = $state(false);
	let part = $state<1 | 2>(1);

	const processed = $derived(Math.min(step, ids.length));
	const complete = $derived(ids.length > 0 && processed === ids.length);
	const counted = $derived(ids.slice(0, processed));
	const tally = $derived(countIds(counted));
	const currentId = $derived(processed > 0 ? ids[processed - 1] : undefined);
	const queue = $derived(ids.slice(processed, processed + 8));

	const order = $derived(lineUp ? frequencies(counted).map(([id]) => id) : [...tally.keys()]);
	const position = $derived(new Map(order.map((id, i) => [id, i])));

	const picked = $derived(part === 1 ? mostCommon(ids, 3) : leastCommon(ids, 3));
	const pickedSet = $derived(complete ? new Set(picked) : new Set<number>());

	/** Is the 4th-place ID level with 3rd place? Then "the three" is ambiguous. */
	const tie = $derived.by(() => {
		if (fullSorted.length <= 3) return false;
		const third = part === 1 ? fullSorted[2][1] : fullSorted[fullSorted.length - 3][1];
		const fourth = part === 1 ? fullSorted[3][1] : fullSorted[fullSorted.length - 4][1];
		return third === fourth;
	});

	// Geometry of the illustration (SVG user units).
	let floorWidth = $state(900);
	const W = $derived(Math.round(Math.max(340, Math.min(900, floorWidth))));
	const FLOOR = 300;
	const STACK_ROOM = 215;
	const crates = $derived(distinct <= 24);
	const slot = $derived(
		crates ? Math.min(64, (W - 20) / Math.max(distinct, 1)) : (W - 20) / distinct
	);
	const crateSize = $derived(Math.min(slot - 12, 40, STACK_ROOM / finalMax));
	const unit = $derived(STACK_ROOM / finalMax);
	const left = $derived((W - slot * distinct) / 2);

	const fast = $derived(ids.length > 200);
	$effect(() => {
		if (!playing) return;
		const timer = setInterval(
			() => {
				if (step >= ids.length) {
					playing = false;
					return;
				}
				step = Math.min(step + (fast ? 10 : 1), ids.length);
			},
			fast ? 60 : 450
		);
		return () => clearInterval(timer);
	});

	function startOver() {
		playing = false;
		lineUp = false;
		step = 0;
	}

	async function loadFile(event: Event & { currentTarget: HTMLInputElement }) {
		const target = event.currentTarget;
		const file = target.files?.[0];
		if (!file) return;
		input = await file.text();
		target.value = '';
		startOver();
	}

	function useExample() {
		input = EXAMPLE;
		startOver();
	}

	function tone(id: number) {
		if (pickedSet.has(id)) return 'picked';
		if (!complete && id === currentId) return 'current';
		return 'plain';
	}

	const caption = $derived.by(() => {
		if (ids.length === 0) return 'There are no crates on the floor.';
		if (processed === 0) return 'Every crate is still waiting. Move the first one onto the floor.';
		if (complete) {
			const which = part === 1 ? 'tallest' : 'shortest';
			return lineUp
				? `All ${fmt(ids.length)} crates are stacked and lined up by height. The three ${which} stacks are marked in green.`
				: `All ${fmt(ids.length)} crates are stacked, one stack per ID. The three ${which} are marked in green; line them up to see why.`;
		}
		const height = currentId === undefined ? 0 : (tally.get(currentId) ?? 0);
		return height === 1
			? `Crate ${currentId} has an ID we haven’t seen yet, so it starts a new stack.`
			: `Crate ${currentId} joins its stack, which is now ${height} high.`;
	});

	// Example pile: a gentle, deterministic tilt per crate so it looks hand-placed.
	const tilt = (i: number) => (((i * 37) % 7) - 3) * 1.4;

	const fmt = (n: number) => n.toLocaleString('en-US');
	const answers = $derived(
		[1, 2].map((p) => {
			const three = p === 1 ? mostCommon(ids, 3) : leastCommon(ids, 3);
			return { part: p, three, value: product(three) };
		})
	);
</script>

<svelte:head>
	<title>Day 1 · {meta.title}</title>
</svelte:head>

{#snippet crate(id: number, size: number, cls: string)}
	<g class="crate {cls}">
		<rect width={size} height={size} rx="2" />
		<path d="M3 {size * 0.2} Q{size / 2} {size * 0.2 + 0.8} {size - 3} {size * 0.2}" />
		<path d="M3 {size * 0.8} Q{size / 2} {size * 0.8 - 0.8} {size - 3} {size * 0.8}" />
		<text x={size / 2} y={size / 2} font-size={Math.max(size * 0.3, 8)}>{id}</text>
	</g>
{/snippet}

<article>
	<!-- 1. Illustrated introduction -->
	<div class="wide">
		<ShedScene />
	</div>

	<p class="kicker"><a class="back" href={resolve('/')}>All chapters</a> · Day 1</p>
	<h1>{meta.title}</h1>
	<p class="source">
		<a href="https://adventofcode.com/2026/day/1" rel="external">adventofcode.com/2026/day/1</a>
	</p>

	<p>
		The weather has kept the planes on the ground, and the workshop is running out of parts. An elf
		leads you through the snow to an old shed at the edge of the North Pole. Inside, under the dust
		and cobwebs, is a Christmas train. If it leaves soon, it can still bring back what the workshop
		needs.
	</p>

	<!-- 2. The problem -->
	<h2>Crates without labels</h2>
	<p>
		The shed is full of crates, and each one has an ID number painted on its side. Nobody remembers
		which ID means what. Someone does remember that there used to be <em>a lot</em> of gizmos,
		gadgets and contraptions, and only <em>a few</em> thingamabobs, thingamajigs and screws.
	</p>
	<p>
		So there's a shortcut. The three IDs that appear most often are probably the first group; the
		three that appear least often are probably the second. For each group, the answer is the three
		IDs multiplied together.
	</p>
	<p>
		The full puzzle, with your own input, is on
		<a href="https://adventofcode.com/2026/day/1" rel="external">Advent of Code</a>.
	</p>

	<!-- 3. Example -->
	<h2>A small pile</h2>
	<p>Here are twenty-one crates. Which IDs turn up most often? Least often?</p>

	<figure class="pile">
		<svg
			viewBox="0 0 420 190"
			role="img"
			aria-label="A pile of 21 crates labelled with the example IDs, in no particular order"
		>
			{#each EXAMPLE_IDS as id, i (i)}
				<g
					transform="translate({18 + (i % 7) * 56 + (Math.floor(i / 7) % 2) * 10} {14 +
						Math.floor(i / 7) * 58}) rotate({tilt(i)} 22 22)"
				>
					{@render crate(id, 44, 'plain')}
				</g>
			{/each}
		</svg>
	</figure>

	<p>
		It's hard to tell just by looking. Your eye keeps jumping back to the same crates, and once the
		pile is a few hundred crates high, guessing stops working. We need a way to see it at a glance.
	</p>

	<!-- 4. Interactive explanation -->
	<h2>Stacking the crates</h2>
	<p>
		Take the crates one at a time. If its ID already has a stack, put the crate on top of that
		stack; if not, start a new one. After one pass, every ID has a single stack, and how tall it is
		tells you how often that ID appeared. Then line the stacks up from tallest to shortest. The
		three most common IDs are at one end, and the three least common are at the other.
	</p>

	<figure class="wide floor" bind:clientWidth={floorWidth}>
		<svg
			viewBox="0 0 {W} 345"
			role="img"
			aria-label="{processed} of {ids.length} crates stacked into {tally.size} stacks"
		>
			<text class="label" x="10" y="16">Next up</text>
			{#each queue as id, i (processed + i)}
				<g class="slot" style:transform="translate({10 + i * 38}px, 26px)">
					{@render crate(id, 30, i === 0 ? 'next' : 'plain')}
				</g>
			{:else}
				<text class="label" x="10" y="48">Nothing left to stack.</text>
			{/each}

			<path class="ground" d="M10 {FLOOR} Q{W / 2} {FLOOR + 3} {W - 10} {FLOOR}" />

			{#each tally as [id, height] (id)}
				{@const x = left + (position.get(id) ?? 0) * slot}
				<g class="slot" style:transform="translate({x}px, 0px)">
					{#if crates}
						{@const ox = (slot - crateSize) / 2}
						{#each { length: height }, k (k)}
							<g
								class:drop={id === currentId && k === height - 1 && !complete}
								transform="translate({ox} {FLOOR - (k + 1) * crateSize})"
							>
								{@render crate(id, crateSize, tone(id))}
							</g>
						{/each}
						<text class="count" x={slot / 2} y={FLOOR + 24}>×{height}</text>
					{:else}
						{@const rank = pickedSet.has(id) ? picked.indexOf(id) : -1}
						{@const bw = Math.max(slot * 0.55, rank >= 0 ? 4 : 1)}
						<rect
							class="bar {tone(id)}"
							x={(slot - bw) / 2}
							y={FLOOR - height * unit}
							width={bw}
							height={height * unit}
						/>
						{#if rank >= 0 && !lineUp}
							{@const onRight = x > W / 2}
							{@const ly = FLOOR - height * unit - 10 - rank * 16}
							<path class="leader" d="M{slot / 2} {FLOOR - height * unit - 3} V{ly + 4}" />
							<text
								class="pick-label"
								x={slot / 2 + (onRight ? -4 : 4)}
								y={ly}
								text-anchor={onRight ? 'end' : 'start'}
							>
								{id} ×{height}
							</text>
						{/if}
					{/if}
				</g>
			{/each}
			{#if !crates && complete && lineUp}
				{@const first = part === 1 ? 0 : distinct - 3}
				{@const gx = left + (first + 1.5) * slot}
				{@const gtop = FLOOR - Math.max(...picked.map((id) => tally.get(id) ?? 0)) * unit}
				{@const onRight = gx > W / 2}
				<path class="leader" d="M{gx} {gtop - 3} V{gtop - 14}" />
				<text
					class="pick-label"
					x={gx + (onRight ? -4 : 4)}
					y={gtop - 8}
					text-anchor={onRight ? 'end' : 'start'}
				>
					{picked.join(', ')}
				</text>
			{/if}
		</svg>
		<figcaption>{caption}</figcaption>
	</figure>

	<div class="controls" role="group" aria-label="Stacking controls">
		<button
			onclick={() => {
				playing = false;
				step = processed + 1;
			}}
			disabled={complete}
		>
			Next crate
		</button>
		<button onclick={() => (playing = !playing)} disabled={complete} aria-pressed={playing}>
			{playing ? 'Pause' : 'Play'}
		</button>
		<button
			onclick={() => {
				playing = false;
				step = ids.length;
			}}
			disabled={complete}
		>
			Stack them all
		</button>
		<button onclick={() => (lineUp = !lineUp)} aria-pressed={lineUp} disabled={processed === 0}>
			Line up by height
		</button>
		<button onclick={startOver} disabled={processed === 0}>Start over</button>
	</div>

	{#if complete}
		<div class="controls" role="group" aria-label="Which three">
			<button onclick={() => (part = 1)} aria-pressed={part === 1}>Three tallest</button>
			<button onclick={() => (part = 2)} aria-pressed={part === 2}>Three shortest</button>
			<span class="picked-list">
				{#each picked as id, i (id)}{i > 0 ? ', ' : ''}{id} (×{tally.get(id)}){/each}
			</span>
		</div>
	{/if}

	{#if tie}
		<p class="aside">
			With this input, the 4th {part === 1 ? 'tallest' : 'shortest'} stack is exactly as tall as the 3rd,
			so “the three” could mean more than one set of IDs. Real puzzle inputs are made so this never happens.
		</p>
	{/if}

	<p class="aside">
		{#if usingExample}
			These are the twenty-one crates from the pile above.
		{:else}
			This floor holds your puzzle input: {fmt(ids.length)} crates with {fmt(distinct)} different IDs.
		{/if}
		<label class="link">
			{usingExample ? 'Try your own puzzle input' : 'Load a different file'}
			<input type="file" accept=".txt,text/plain" onchange={loadFile} />
		</label>
		{#if !usingExample}
			· <button class="link" onclick={useExample}>back to the example</button>
		{/if}
	</p>

	<!-- 5. The algorithm -->
	<h2>The same idea, in code</h2>
	<p>
		The stacks are a <code>Map</code> from ID to count. One pass over the <i>n</i> crates builds it.
		Lining up the stacks means sorting the <i>k</i> distinct IDs by count, which takes
		<i>O</i>(<i>k</i> log <i>k</i>) time. Then picking the three tallest or shortest is just reading
		from either end. The picture above runs on these exact functions.
	</p>
	<div class="code">
		<!-- Highlighted at prerender time from our own solution.ts; never user input. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html data.code}
	</div>

	<!-- 6. Conclusion -->
	<h2>Loading the train</h2>
	<p>
		{usingExample ? 'For the example pile' : 'For your puzzle input'}, the answers are:
	</p>
	<dl class="answers">
		{#each answers as a (a.part)}
			<dt>{a.part === 1 ? 'Most common' : 'Least common'}</dt>
			<dd>
				{#if a.three.length === 3}
					{a.three.join(' × ')} = <span class="result">{fmt(a.value)}</span>
				{:else}
					needs at least three different IDs
				{/if}
			</dd>
		{/each}
	</dl>
	<p>
		Counting and then sorting is a pattern you'll keep seeing. Once you turn a jumble into a tally,
		“most” and “least” questions become easy. The crates go aboard, and the train is one step closer
		to leaving.
	</p>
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
		margin: 0;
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

	code,
	.count,
	.picked-list,
	.answers dd {
		font-family: var(--font-code);
	}

	code {
		font-size: 0.85em;
	}

	figure {
		margin: var(--space-lg) 0;
	}

	svg {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.pile svg {
		max-width: 460px;
		margin-inline: auto;
	}

	figcaption {
		max-width: var(--content-width);
		margin: var(--space-sm) auto 0;
		padding-inline: 24px;
		box-sizing: border-box;
		font-style: italic;
		font-size: 0.9rem;
		color: var(--color-muted);
		min-height: 3.2em;
	}

	/* Crates */
	.crate rect,
	.crate path {
		fill: var(--color-paper);
		stroke: var(--color-ink);
		stroke-width: var(--stroke-width);
		stroke-linejoin: round;
	}

	.crate path {
		fill: none;
		stroke-width: 1;
		opacity: 0.45;
	}

	.crate text {
		font-family: var(--font-code);
		fill: var(--color-ink);
		text-anchor: middle;
		dominant-baseline: central;
	}

	.crate.next rect {
		stroke-dasharray: 3 3;
	}

	.crate.current rect {
		stroke: var(--color-secondary);
	}

	.crate.current text {
		fill: var(--color-secondary);
	}

	.crate.picked rect {
		fill: color-mix(in srgb, var(--color-accent) 14%, var(--color-paper));
		stroke: var(--color-accent);
	}

	.crate.picked text {
		fill: var(--color-accent);
	}

	.bar {
		fill: var(--color-muted);
		opacity: 0.55;
	}

	.bar.current {
		fill: var(--color-secondary);
		opacity: 1;
	}

	.leader {
		stroke: var(--color-accent);
		stroke-width: 1;
	}

	.pick-label {
		font-family: var(--font-code);
		font-size: 12px;
		fill: var(--color-accent);
	}

	.bar.picked {
		fill: var(--color-accent);
		opacity: 1;
	}

	.ground {
		fill: none;
		stroke: var(--color-ink);
		stroke-width: var(--stroke-width);
		stroke-linecap: round;
	}

	.label {
		font-family: var(--font-ui);
		font-size: 13px;
		fill: var(--color-muted);
	}

	.count {
		font-size: 12px;
		fill: var(--color-muted);
		text-anchor: middle;
	}

	.slot {
		transition: transform var(--transition-duration) ease;
	}

	.drop {
		animation: drop var(--transition-duration) ease-out;
	}

	@keyframes drop {
		from {
			opacity: 0;
			translate: 0 -14px;
		}
	}

	/* Controls: quiet text buttons */
	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-xs) var(--space-sm);
		margin: 0 0 var(--space-sm);
		font-family: var(--font-ui);
		font-size: 0.85rem;
	}

	button {
		font: inherit;
		padding: 0.3rem 0.7rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: transparent;
		color: var(--color-ink);
		cursor: pointer;
	}

	button:hover:not(:disabled) {
		border-color: var(--color-muted);
	}

	button[aria-pressed='true'] {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}

	button:disabled {
		color: var(--color-muted);
		opacity: 0.6;
		cursor: default;
	}

	button:focus-visible,
	.link:focus-within {
		outline: 2px solid var(--color-ink);
		outline-offset: 3px;
	}

	.picked-list {
		color: var(--color-accent);
	}

	.aside {
		font-size: 0.9rem;
		color: var(--color-muted);
	}

	.back {
		color: var(--color-muted);
		text-decoration-color: var(--color-border);
	}

	.back:hover {
		color: var(--color-ink);
	}

	.source {
		margin: var(--space-xs) 0 var(--space-md);
		font-family: var(--font-ui);
		font-size: 0.9rem;
	}

	.source a {
		color: var(--color-muted);
		text-decoration-color: var(--color-border);
	}

	.source a:hover {
		color: var(--color-ink);
		text-decoration-color: var(--color-muted);
	}

	.link {
		font-family: var(--font-ui);
		font-size: inherit;
		padding: 0;
		border: none;
		color: var(--color-ink);
		text-decoration: underline;
		text-decoration-color: var(--color-border);
		text-underline-offset: 3px;
		cursor: pointer;
	}

	.link input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}

	.code :global(pre) {
		margin: var(--space-md) 0;
		font-family: var(--font-code);
		padding: 0 0 0 var(--space-sm);
		border-left: 1px solid var(--color-border);
		overflow-x: auto;
		font-size: 0.78rem;
		line-height: 1.7;
		tab-size: 2;
	}

	.answers {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: var(--space-xs) var(--space-md);
		margin: var(--space-md) 0;
		align-items: baseline;
	}

	.answers dt {
		font-family: var(--font-ui);
		font-size: 0.85rem;
		color: var(--color-muted);
	}

	.answers dd {
		margin: 0;
		font-size: 0.95rem;
	}

	.result {
		color: var(--color-accent);
	}

	@media (max-width: 560px) {
		h1 {
			font-size: 2rem;
		}
		.answers {
			grid-template-columns: 1fr;
		}
		.answers dd {
			margin-bottom: var(--space-xs);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.slot {
			transition: none;
		}
		.drop {
			animation: none;
		}
	}
</style>
