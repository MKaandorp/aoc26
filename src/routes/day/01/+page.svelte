<script lang="ts">
	import { countIds, frequencies, parse, product } from './solution';
	import source from './solution.ts?raw';

	const EXAMPLE = [
		57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76
	]
		.map(String)
		.join('\n');

	let input = $state(EXAMPLE);
	let part = $state<1 | 2>(1);

	const ids = $derived(parse(input));
	const sorted = $derived(frequencies(ids));
	const maxCount = $derived(sorted[0]?.[1] ?? 1);

	// --- Step 2: the tally walkthrough -------------------------------------
	let step = $state(0);
	let playing = $state(false);
	let speed = $state(1);

	const processed = $derived(Math.min(step, ids.length));
	const tally = $derived(countIds(ids.slice(0, processed)));
	const currentId = $derived(processed > 0 ? ids[processed - 1] : undefined);
	const windowStart = $derived(Math.max(0, Math.min(processed - 4, ids.length - 9)));
	const visibleLines = $derived(ids.slice(windowStart, windowStart + 9));

	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			if (step >= ids.length) {
				playing = false;
				return;
			}
			step = Math.min(step + speed, ids.length);
		}, 120);
		return () => clearInterval(timer);
	});

	function resetWalkthrough() {
		playing = false;
		step = 0;
	}

	function setInput(text: string) {
		input = text;
		resetWalkthrough();
	}

	async function loadFile(event: Event & { currentTarget: HTMLInputElement }) {
		const file = event.currentTarget.files?.[0];
		if (file) setInput(await file.text());
	}

	// --- Steps 3 & 4: sort, pick, multiply ----------------------------------
	const picked = $derived(part === 1 ? sorted.slice(0, 3) : sorted.slice(-3).reverse());
	const pickedIds = $derived(new Set(picked.map(([id]) => id)));
	const answer = $derived(product(picked.map(([id]) => id)));

	/** Is the 4th-place entry level with 3rd place? Then "the three" is ambiguous. */
	const tie = $derived.by(() => {
		if (sorted.length <= 3) return false;
		const third = picked[2][1];
		const next = part === 1 ? sorted[3][1] : sorted[sorted.length - 4][1];
		return third === next;
	});

	type Row =
		{ kind: 'row'; id: number; count: number; rank: number } | { kind: 'gap'; hidden: number };
	const rows = $derived.by((): Row[] => {
		const all = sorted.map(([id, count], i) => ({ kind: 'row' as const, id, count, rank: i + 1 }));
		if (all.length <= 16) return all;
		return [...all.slice(0, 8), { kind: 'gap', hidden: all.length - 16 }, ...all.slice(-8)];
	});

	const snippet = (name: string) => {
		const start = source.indexOf(`export function ${name}`);
		const end = source.indexOf('\n}\n', start);
		return source.slice(start, end + 2);
	};

	const code = ['countIds', 'frequencies', 'part1', 'part2'].map(snippet).join('\n\n');
</script>

<svelte:head>
	<title>Day 1: Dusty Shed</title>
</svelte:head>

<main>
	<header>
		<p class="eyebrow">Advent of Code 2026 · Day 1</p>
		<h1>Dusty Shed</h1>
		<p class="lede">
			Every container in the shed has an ID number written on it. <strong>Part 1:</strong> multiply
			together the three IDs that show up <em>most</em> often. <strong>Part 2:</strong> do the same
			for the three that show up <em>least</em> often. Both parts come down to one idea: count first,
			then sort.
		</p>
	</header>

	<section>
		<h2><span class="num">1</span> Read the input</h2>
		<p>
			The input is one ID per line. Parsing means splitting on newlines, dropping blank lines and
			turning each line into a number. You can edit the list, or load your own puzzle input. It
			stays in your browser.
		</p>
		<div class="input-row">
			<textarea
				aria-label="Puzzle input"
				spellcheck="false"
				value={input}
				oninput={(e) => setInput(e.currentTarget.value)}></textarea>
			<div class="input-side">
				<div class="stat"><span>{ids.length}</span> IDs</div>
				<div class="stat"><span>{sorted.length}</span> distinct</div>
				<label class="button">
					Load file…
					<input type="file" accept=".txt,text/plain" onchange={loadFile} hidden />
				</label>
				<button class="ghost" onclick={() => setInput(EXAMPLE)} disabled={input === EXAMPLE}>
					Use example
				</button>
			</div>
		</div>
	</section>

	<section>
		<h2><span class="num">2</span> Count each ID</h2>
		<p>
			Walk through the list once and keep a tally in a <code>Map</code> from ID to count. Each line either
			adds a new ID with a count of 1, or adds one to an ID we've already seen. This takes a single pass,
			so it's fast even for thousands of lines.
		</p>

		<div class="controls">
			<button onclick={() => (playing = !playing)} disabled={ids.length === 0}>
				{playing ? 'Pause' : step >= ids.length && ids.length > 0 ? 'Replay' : 'Play'}
			</button>
			<button
				class="ghost"
				onclick={() => {
					playing = false;
					step = Math.min(processed + 1, ids.length);
				}}
				disabled={processed >= ids.length}
			>
				Step
			</button>
			<button
				class="ghost"
				onclick={() => {
					playing = false;
					step = ids.length;
				}}
				disabled={processed >= ids.length}
			>
				Skip to end
			</button>
			<button class="ghost" onclick={resetWalkthrough} disabled={processed === 0}>Reset</button>
			<label class="speed">
				Speed
				<select bind:value={speed}>
					<option value={1}>1 line</option>
					<option value={10}>10 lines</option>
					<option value={100}>100 lines</option>
				</select>
			</label>
			<span class="progress">{processed} / {ids.length}</span>
		</div>

		<div class="walk">
			<ol class="lines" aria-label="Input lines">
				{#each visibleLines as id, i (windowStart + i)}
					{@const index = windowStart + i}
					<li class:done={index < processed - 1} class:current={index === processed - 1}>
						<span class="lineno">{index + 1}</span>{id}
					</li>
				{/each}
			</ol>

			<div class="tally" aria-label="Tally so far">
				{#if tally.size === 0}
					<p class="muted">
						The tally is empty. Press <em>Play</em> or <em>Step</em> to start counting.
					</p>
				{:else}
					{#each tally as [id, count] (id)}
						<span class="chip" class:hit={id === currentId}>
							<b>{id}</b><span>×{count}</span>
						</span>
					{/each}
				{/if}
			</div>
		</div>
		{#if currentId !== undefined}
			<p class="caption">
				Line {processed}: ID <b>{currentId}</b>
				{tally.get(currentId) === 1
					? 'is new, so it goes into the tally with a count of 1.'
					: `has been seen before, so its count goes up to ${tally.get(currentId)}.`}
			</p>
		{/if}
	</section>

	<section>
		<h2><span class="num">3</span> Sort by count and pick three</h2>
		<p>
			Sort the tally from highest count to lowest. The three most common IDs are at the top, and the
			three least common are at the bottom. The only difference between the parts is which end you
			take.
		</p>

		<div class="tabs" role="tablist">
			<button
				role="tab"
				aria-selected={part === 1}
				class:active={part === 1}
				onclick={() => (part = 1)}
			>
				Part 1 · most common
			</button>
			<button
				role="tab"
				aria-selected={part === 2}
				class:active={part === 2}
				onclick={() => (part = 2)}
			>
				Part 2 · least common
			</button>
		</div>

		<div class="bars">
			{#each rows as row (row.kind === 'row' ? row.id : 'gap')}
				{#if row.kind === 'gap'}
					<div class="gap">… {row.hidden} more IDs in between …</div>
				{:else}
					<div class="bar-row" class:picked={pickedIds.has(row.id)}>
						<span class="rank">#{row.rank}</span>
						<span class="id">{row.id}</span>
						<span class="track">
							<span class="fill" style:width="{(row.count / maxCount) * 100}%"></span>
						</span>
						<span class="count">{row.count}×</span>
					</div>
				{/if}
			{/each}
		</div>

		{#if tie}
			<p class="warn">
				Heads up: the 4th {part === 1 ? 'most' : 'least'} common ID has the same count as the 3rd, so
				"the three" isn't well defined for this input. The real puzzle inputs are made so this doesn't
				happen.
			</p>
		{/if}
	</section>

	<section>
		<h2><span class="num">4</span> Multiply</h2>
		{#if picked.length === 3}
			<p class="equation">
				{#each picked as [id], i (id)}
					{#if i > 0}<span class="op">×</span>{/if}<span class="factor">{id}</span>
				{/each}
				<span class="op">=</span><span class="answer">{answer.toLocaleString('en-US')}</span>
			</p>
		{:else}
			<p class="muted">You need at least three distinct IDs to get an answer.</p>
		{/if}
	</section>

	<section>
		<h2><span class="num">5</span> The code</h2>
		<p>
			This page uses the same functions as the solution and its tests. Counting takes one pass over
			the <i>n</i>
			lines, and sorting the <i>k</i> distinct IDs is <i>O</i>(<i>k</i> log <i>k</i>). Then you just
			read three entries off one end or the other.
		</p>
		<pre><code>{code}</code></pre>
	</section>
</main>

<style>
	:global(body) {
		margin: 0;
		background: #fbfaf7;
		font-family:
			ui-sans-serif,
			system-ui,
			-apple-system,
			'Segoe UI',
			sans-serif;
		line-height: 1.55;
	}

	main {
		--bg: #fbfaf7;
		--surface: #ffffff;
		--text: #1d1d1f;
		--muted: #6b6b70;
		--line: #e4e2dc;
		--accent: #1f6f4a;
		--accent-soft: #e3f1ea;
		--hit: #b4561d;
		--hit-soft: #fbeadf;
		--mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;

		max-width: 52rem;
		margin: 0 auto;
		padding: 3rem 1.25rem 5rem;
		background: var(--bg);
		color: var(--text);
	}

	@media (prefers-color-scheme: dark) {
		main {
			--bg: #141416;
			--surface: #1c1c1f;
			--text: #ececef;
			--muted: #9a9aa2;
			--line: #2e2e33;
			--accent: #5cc493;
			--accent-soft: #1b3328;
			--hit: #f0975d;
			--hit-soft: #3a2518;
		}
		:global(body) {
			background: #141416;
		}
	}

	.eyebrow {
		margin: 0;
		color: var(--accent);
		font-weight: 600;
		font-size: 0.85rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	h1 {
		margin: 0.25rem 0 0.75rem;
		font-size: 2.4rem;
		line-height: 1.1;
	}

	.lede {
		font-size: 1.1rem;
		max-width: 44rem;
	}

	section {
		margin-top: 2.75rem;
	}

	h2 {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-size: 1.3rem;
		margin: 0 0 0.5rem;
	}

	.num {
		display: inline-grid;
		place-items: center;
		width: 1.7rem;
		height: 1.7rem;
		border-radius: 50%;
		background: var(--accent);
		color: var(--bg);
		font-size: 0.9rem;
	}

	p {
		max-width: 44rem;
	}

	code,
	pre,
	textarea,
	.lines,
	.chip,
	.bar-row,
	.equation {
		font-family: var(--mono);
	}

	code {
		font-size: 0.92em;
	}

	.muted {
		color: var(--muted);
	}

	/* Input */
	.input-row {
		display: flex;
		gap: 1rem;
		align-items: stretch;
	}

	textarea {
		flex: 1;
		min-height: 9rem;
		padding: 0.75rem;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--surface);
		color: var(--text);
		font-size: 0.9rem;
		resize: vertical;
	}

	.input-side {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		min-width: 9rem;
	}

	.stat {
		color: var(--muted);
	}

	.stat span {
		color: var(--text);
		font-weight: 700;
		font-size: 1.4rem;
		font-variant-numeric: tabular-nums;
	}

	/* Buttons */
	button,
	.button {
		font: inherit;
		font-size: 0.9rem;
		padding: 0.45rem 0.9rem;
		border-radius: 6px;
		border: 1px solid var(--accent);
		background: var(--accent);
		color: var(--bg);
		cursor: pointer;
		text-align: center;
	}

	button.ghost {
		background: transparent;
		color: var(--accent);
	}

	button:disabled {
		opacity: 0.4;
		cursor: default;
	}

	button:focus-visible,
	.button:focus-within,
	select:focus-visible,
	textarea:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}

	/* Walkthrough */
	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin: 1rem 0;
	}

	.speed {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--muted);
		font-size: 0.9rem;
	}

	select {
		font: inherit;
		padding: 0.3rem;
		border-radius: 6px;
		border: 1px solid var(--line);
		background: var(--surface);
		color: var(--text);
	}

	.progress {
		margin-left: auto;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}

	.walk {
		display: grid;
		grid-template-columns: 9rem 1fr;
		gap: 1rem;
	}

	.lines {
		list-style: none;
		margin: 0;
		padding: 0.5rem 0;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--surface);
	}

	.lines li {
		padding: 0.1rem 0.75rem;
		color: var(--text);
	}

	.lines li.done {
		color: var(--muted);
	}

	.lines li.current {
		background: var(--hit-soft);
		color: var(--hit);
		font-weight: 700;
	}

	.lineno {
		display: inline-block;
		width: 2.8rem;
		color: var(--muted);
		font-weight: 400;
		font-size: 0.8rem;
	}

	.tally {
		display: flex;
		flex-wrap: wrap;
		align-content: flex-start;
		gap: 0.35rem;
		max-height: 15rem;
		overflow-y: auto;
		padding: 0.6rem;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--surface);
	}

	.tally .muted {
		margin: 0;
	}

	.chip {
		display: inline-flex;
		gap: 0.3rem;
		padding: 0.15rem 0.5rem;
		border-radius: 999px;
		background: var(--accent-soft);
		font-size: 0.85rem;
		transition: background 0.2s;
	}

	.chip span {
		color: var(--muted);
	}

	.chip.hit {
		background: var(--hit);
		color: var(--bg);
	}

	.chip.hit span {
		color: var(--bg);
	}

	.caption {
		margin-top: 0.6rem;
		color: var(--muted);
	}

	/* Sorted bars */
	.tabs {
		display: flex;
		gap: 0.25rem;
		margin: 1rem 0;
		border-bottom: 1px solid var(--line);
	}

	.tabs button {
		background: transparent;
		color: var(--muted);
		border: none;
		border-bottom: 2px solid transparent;
		border-radius: 0;
		padding: 0.5rem 0.9rem;
	}

	.tabs button.active {
		color: var(--accent);
		border-bottom-color: var(--accent);
		font-weight: 600;
	}

	.bars {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.bar-row {
		display: grid;
		grid-template-columns: 3rem 3.5rem 1fr 3rem;
		align-items: center;
		gap: 0.75rem;
		padding: 0.2rem 0.5rem;
		border-radius: 6px;
		font-size: 0.9rem;
		color: var(--muted);
	}

	.bar-row .id {
		color: var(--text);
	}

	.track {
		height: 0.7rem;
		border-radius: 4px;
		background: var(--line);
		overflow: hidden;
	}

	.fill {
		display: block;
		height: 100%;
		background: var(--muted);
		opacity: 0.5;
		transition: width 0.3s;
	}

	.bar-row.picked {
		background: var(--accent-soft);
	}

	.bar-row.picked .id {
		color: var(--accent);
		font-weight: 700;
	}

	.bar-row.picked .fill {
		background: var(--accent);
		opacity: 1;
	}

	.count {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}

	.gap {
		padding: 0.4rem 0.5rem;
		color: var(--muted);
		font-size: 0.85rem;
		text-align: center;
		border-top: 1px dashed var(--line);
		border-bottom: 1px dashed var(--line);
	}

	.warn {
		margin-top: 1rem;
		padding: 0.75rem 1rem;
		border-left: 3px solid var(--hit);
		background: var(--hit-soft);
		border-radius: 0 6px 6px 0;
	}

	/* Answer */
	.equation {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.6rem;
		font-size: 1.6rem;
	}

	.factor {
		color: var(--accent);
		font-weight: 700;
	}

	.op {
		color: var(--muted);
	}

	.answer {
		font-weight: 800;
		font-size: 2rem;
	}

	pre {
		overflow-x: auto;
		padding: 1rem 1.25rem;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--surface);
		font-size: 0.85rem;
		line-height: 1.5;
		tab-size: 2;
	}

	@media (max-width: 40rem) {
		.input-row {
			flex-direction: column;
		}
		.input-side {
			flex-direction: row;
			flex-wrap: wrap;
			align-items: center;
		}
		.walk {
			grid-template-columns: 1fr;
		}
		.progress {
			margin-left: 0;
		}
	}
</style>
