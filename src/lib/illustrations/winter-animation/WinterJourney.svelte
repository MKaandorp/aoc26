<script lang="ts">
	let paused = $state(false);
</script>

<figure class:paused>
	<svg
		viewBox="0 0 640 280"
		role="img"
		aria-label="An elf walking through a snowy landscape towards a cottage"
		xmlns="http://www.w3.org/2000/svg"
	>
		<g
			fill="none"
			stroke="var(--ink)"
			stroke-width="1.3"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<circle cx="480" cy="48" r="20" opacity=".65" />
			<path d="M0 166 Q80 140 155 167 T320 157 T490 157 T640 146" opacity=".25" />
			<path d="M0 211 Q120 205 220 213 T425 210 T640 209" />
			<path
				d="M22 236 Q51 233 76 236 M180 246 Q210 243 239 246 M450 230 Q478 227 510 230"
				opacity=".4"
			/>
			{#each [{ x: 80, y: 180, s: 1 }, { x: 155, y: 188, s: 0.66 }] as tree (tree.x)}
				<g transform="translate({tree.x} {tree.y}) scale({tree.s})">
					<path
						d="M0-110 L-19-76 L-8-78 L-31-45 L-15-48 L-39-13 Q0-5 39-13 L15-48 L31-45 L8-78 L19-76 Z"
						fill="var(--paper)"
					/>
					<path d="M-5-7 V22 M5-7 V22 M-12 22 H12" />
					<path d="M-19-45 Q-7-40 7-44 M-26-16 Q-7-11 13-16" opacity=".5" />
				</g>
			{/each}
			<g transform="translate(522 195)">
				<path d="M-43 0 V-51 L1-81 L45-51 V0 M-51-49 L1-88 L53-49" fill="var(--paper)" />
				<path d="M-13 0 V-32 H13 V0 M-9-28 V-4 M5-17 H8" />
				<rect x="-32" y="-38" width="13" height="15" rx="1" fill="var(--oat)" />
				<rect x="22" y="-38" width="13" height="15" rx="1" fill="var(--oat)" />
				<path d="M-25.5-38 V-23 M-32-30 H-19 M28.5-38 V-23 M22-30 H35" />
				<path d="M24-70 V-91 H35 V-62 M22-91 H37" />
				<path d="M30-97 Q15-105 30-113 T43-130" opacity=".3" />
				<path d="M-50 0 Q0 5 51 0 M-45-49 Q-22-58 1-81 Q24-60 45-49" opacity=".5" />
			</g>
		</g>
		<g class="walker">
			<g
				class="body"
				stroke="var(--ink)"
				stroke-width="1.7"
				stroke-linejoin="round"
				stroke-linecap="round"
			>
				<g transform="translate(-5 5)">
					<g class="leg-b">
						<path d="M0 0 L-2 17 L-2 27" fill="none" /><path
							d="M-5 25 L-5 29 H7 Q11 27 6 24 Z"
							fill="var(--ink)"
						/>
					</g>
				</g>
				<g transform="translate(3 5)">
					<g class="leg-a">
						<path d="M0 0 L2 17 L2 27" fill="none" /><path
							d="M-1 25 L-1 29 H11 Q15 27 10 24 Z"
							fill="var(--ink)"
						/>
					</g>
				</g>
				<g transform="translate(2 -24)">
					<g class="arm-b">
						<path d="M0 0 L-7 12 L-5 22" fill="none" stroke-width="5" /><circle
							cx="-5"
							cy="22"
							r="2.5"
							fill="var(--paper)"
						/>
					</g>
				</g>
				<rect x="-20" y="-25" width="15" height="28" rx="5" fill="var(--oat)" />
				<path d="M-10-28 Q0-33 10-25 L15 5 Q0 10-15 5 Z" fill="var(--pine)" />
				<path d="M-12-1 Q0 2 13-1" fill="none" />
				<g transform="translate(5 -23)">
					<g class="arm-a">
						<path d="M0 0 L7 11 L9 19" fill="none" stroke-width="6" /><path
							d="M0 0 L7 11 L9 19"
							fill="none"
							stroke="var(--pine)"
							stroke-width="3.5"
						/><circle cx="9" cy="21" r="3" fill="var(--paper)" />
					</g>
				</g>
				<path
					d="M-10-32 Q-17-40-8-49 Q3-56 12-45 L13-39 L18-35 L13-32 Q10-25 2-26 Q-8-26-10-32 Z"
					fill="var(--paper)"
				/>
				<path d="M-10-35 L-19-42 L-9-43" fill="var(--paper)" />
				<circle cx="8" cy="-39" r="1.3" stroke="none" fill="var(--ink)" />
				<path d="M7-31 Q10-30 12-32" fill="none" stroke-width="1" />
				<path d="M-15-47 Q-13-62-29-75 Q-6-72 4-61 Q12-54 15-46 Z" fill="var(--pine)" />
				<path d="M-15-47 Q0-51 15-46" fill="none" stroke-width="3" />
				<circle cx="-29" cy="-75" r="4" fill="var(--paper)" />
				<g transform="translate(-9 -27)">
					<g class="scarf"><path d="M1 0 Q-15 0-23-8 L-27-1 Q-15 9 2 7" fill="var(--clay)" /></g>
				</g>
				<path d="M-12-28 Q0-23 13-29 L14-23 Q0-17-12-22 Z" fill="var(--clay)" />
			</g>
		</g>
		<g fill="var(--muted)" opacity=".55">
			{#each [[30, 4, 1.5, -2], [76, 20, 2, -5], [130, 0, 1.3, -3], [182, 10, 2, -1], [240, 0, 1.4, -6], [280, 30, 1.8, -3.7], [330, 0, 1.5, -5.5], [380, 0, 2, -0.5], [420, 20, 1.4, -2.7], [478, 0, 1.8, -4], [531, 10, 1.5, -6.7], [589, 0, 2, -3.5]] as flake (flake[0])}
				<circle
					class="flake"
					cx={flake[0]}
					cy={flake[1]}
					r={flake[2]}
					style:animation-delay={`${flake[3]}s`}
				/>
			{/each}
		</g>
	</svg>
	<figcaption>
		<span>A long walk through the winter snow.</span>
		<button type="button" onclick={() => (paused = !paused)} aria-pressed={paused}>
			{paused ? 'Play' : 'Pause'}
		</button>
	</figcaption>
</figure>

<style>
	figure {
		--paper: var(--color-paper, #faf8f3);
		--ink: var(--color-ink, #292824);
		--muted: var(--color-muted, #85827a);
		--oat: var(--color-border, #e8e3d9);
		--pine: var(--color-accent, #647c69);
		--clay: var(--color-secondary, #b67c65);
		margin: 2rem 0;
		background: var(--paper);
		overflow: hidden;
	}
	svg {
		display: block;
		width: 100%;
		height: auto;
		overflow: hidden;
	}
	figcaption {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		padding: 0.5rem 1rem 1rem;
		color: var(--ink);
		font-family: var(--font-story, Georgia, serif);
		font-style: italic;
		font-size: 0.85rem;
	}
	button {
		background: transparent;
		border: 1px solid var(--muted);
		border-radius: 4px;
		padding: 0.35rem 0.75rem;
		color: var(--ink);
		font-family: var(--font-ui, system-ui, sans-serif);
		font-size: 0.8rem;
		cursor: pointer;
	}
	button:focus-visible {
		outline: 2px solid var(--ink);
		outline-offset: 3px;
	}
	.walker {
		animation: journey 14s linear infinite;
	}
	.body {
		animation: bob 0.6s ease-in-out infinite;
	}
	.leg-a,
	.leg-b,
	.arm-a,
	.arm-b {
		transform-origin: 0 0;
		animation: stride 0.6s ease-in-out infinite alternate;
	}
	.leg-b,
	.arm-a {
		animation-direction: alternate-reverse;
	}
	.scarf {
		transform-origin: 0 0;
		animation: flutter 0.8s ease-in-out infinite alternate;
	}
	.flake {
		animation: snow 7s linear infinite;
	}
	.paused .walker,
	.paused .body,
	.paused .leg-a,
	.paused .leg-b,
	.paused .arm-a,
	.paused .arm-b,
	.paused .scarf,
	.paused .flake {
		animation-play-state: paused;
	}
	@keyframes journey {
		from {
			transform: translate(-65px, 184px);
		}
		to {
			transform: translate(700px, 184px);
		}
	}
	@keyframes bob {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-3px);
		}
	}
	@keyframes stride {
		from {
			transform: rotate(-25deg);
		}
		to {
			transform: rotate(25deg);
		}
	}
	@keyframes flutter {
		from {
			transform: rotate(-4deg);
		}
		to {
			transform: rotate(9deg);
		}
	}
	@keyframes snow {
		from {
			transform: translate(0, -40px);
		}
		to {
			transform: translate(32px, 290px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.walker {
			animation: none;
			transform: translate(300px, 184px);
		}
		.body,
		.leg-a,
		.leg-b,
		.arm-a,
		.arm-b,
		.scarf,
		.flake {
			animation: none;
		}
		button {
			display: none;
		}
	}
</style>
