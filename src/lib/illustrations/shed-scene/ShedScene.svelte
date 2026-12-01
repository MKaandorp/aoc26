<script lang="ts">
	// Self-contained SVG: its CSS is scoped under `.shed-scene` and uses `shed-*` keyframes.
	import scene from './shed-scene.svg?raw';

	let { showControls = true }: { showControls?: boolean } = $props();
	let paused = $state(false);
</script>

<figure class:paused>
	<!-- Our own static illustration asset; never user input. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html scene}
	{#if showControls}
		<button type="button" onclick={() => (paused = !paused)} aria-pressed={paused}>
			{paused ? 'Play' : 'Pause'}
		</button>
	{/if}
</figure>

<style>
	figure {
		margin: 0;
		position: relative;
	}

	button {
		position: absolute;
		right: var(--space-sm, 16px);
		bottom: var(--space-sm, 16px);
		padding: 0.3rem 0.7rem;
		border: 1px solid var(--color-border, #e8e3d9);
		border-radius: var(--radius, 4px);
		background: var(--color-paper, #faf8f3);
		color: var(--color-ink, #292824);
		font-family: var(--font-ui, system-ui, sans-serif);
		font-size: 0.8rem;
		cursor: pointer;
	}

	button:hover {
		border-color: var(--color-muted, #85827a);
	}

	button:focus-visible {
		outline: 2px solid var(--color-ink, #292824);
		outline-offset: 3px;
	}

	@media (prefers-reduced-motion: reduce) {
		button {
			display: none;
		}
	}
</style>
