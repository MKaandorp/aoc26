<script lang="ts">
	let { paused = false, showControls = true }: { paused?: boolean; showControls?: boolean } =
		$props();

	// `paused` only sets the starting state; the button takes over from there.
	// svelte-ignore state_referenced_locally
	let isPaused = $state(paused);
</script>

<div class="scene-wrap" class:paused={isPaused}>
	<svg
		viewBox="0 0 900 520"
		width="100%"
		role="img"
		aria-label="A snowy winter scene with a shed in the middle. Inside the shed a train is being cleaned and fixed by elves. Outside, an elf stands near the door holding a hat that is almost blown off."
	>
		<!-- Background -->
		<g>
			<path class="soft-line" d="M40 420 Q180 390 310 417 T590 412 T860 420" />
			<path class="line" d="M0 454 Q160 444 300 452 T590 448 T900 454" />
		</g>

		<!-- Wind -->
		<g class="wind soft-line">
			<path d="M60 110 Q110 100 165 108" />
			<path d="M95 138 Q160 127 230 137" />
			<path d="M650 120 Q730 111 810 120" />
			<path d="M690 150 Q760 142 835 149" />
		</g>

		<!-- Snowflakes -->
		<g>
			<circle
				class="flake"
				cx="70"
				cy="20"
				r="2"
				style="animation-duration: 7s; animation-delay: -3s;"
			/>
			<circle
				class="flake"
				cx="130"
				cy="60"
				r="2.5"
				style="animation-duration: 9s; animation-delay: -6s;"
			/>
			<circle
				class="flake"
				cx="190"
				cy="10"
				r="1.7"
				style="animation-duration: 6s; animation-delay: -2s;"
			/>
			<circle
				class="flake"
				cx="250"
				cy="45"
				r="2.2"
				style="animation-duration: 8s; animation-delay: -5s;"
			/>
			<circle
				class="flake"
				cx="320"
				cy="0"
				r="1.8"
				style="animation-duration: 7.5s; animation-delay: -1s;"
			/>
			<circle
				class="flake"
				cx="390"
				cy="32"
				r="2.3"
				style="animation-duration: 9.5s; animation-delay: -7s;"
			/>
			<circle
				class="flake"
				cx="470"
				cy="18"
				r="1.8"
				style="animation-duration: 8.4s; animation-delay: -2.5s;"
			/>
			<circle
				class="flake"
				cx="540"
				cy="54"
				r="2.1"
				style="animation-duration: 6.8s; animation-delay: -4s;"
			/>
			<circle
				class="flake"
				cx="610"
				cy="14"
				r="1.6"
				style="animation-duration: 7.7s; animation-delay: -5.5s;"
			/>
			<circle
				class="flake"
				cx="690"
				cy="0"
				r="2.4"
				style="animation-duration: 8.9s; animation-delay: -2s;"
			/>
			<circle
				class="flake"
				cx="760"
				cy="42"
				r="1.7"
				style="animation-duration: 7.2s; animation-delay: -6.2s;"
			/>
			<circle
				class="flake"
				cx="840"
				cy="24"
				r="2.2"
				style="animation-duration: 9.2s; animation-delay: -1.8s;"
			/>
		</g>

		<!-- Simple trees -->
		<g transform="translate(120 370)">
			<path class="paper-fill line" d="M0 -80 L-26 -34 L-12 -36 L-36 0 L36 0 L12 -36 L26 -34 Z" />
			<path class="line" d="M0 0 V28" />
		</g>

		<g transform="translate(770 374) scale(0.9)">
			<path class="paper-fill line" d="M0 -80 L-26 -34 L-12 -36 L-36 0 L36 0 L12 -36 L26 -34 Z" />
			<path class="line" d="M0 0 V28" />
		</g>

		<!-- Shed -->
		<g transform="translate(260 155)">
			<!-- Roof -->
			<path class="paper-fill line" d="M0 88 L190 0 L380 88" />
			<path class="paper-fill line" d="M28 88 V248 H352 V88" />

			<!-- Wood texture -->
			<path class="soft-line" d="M58 96 V248" />
			<path class="soft-line" d="M94 96 V248" />
			<path class="soft-line" d="M306 96 V248" />
			<path class="soft-line" d="M270 96 V248" />
			<path class="soft-line" d="M28 130 H352" />
			<path class="soft-line" d="M28 174 H352" />
			<path class="soft-line" d="M28 214 H352" />

			<!-- Door opening -->
			<rect x="122" y="102" width="136" height="146" class="paper-fill" />
			<path class="soft-line" d="M190 102 V248" />

			<!-- Left door -->
			<g transform="translate(122 102)">
				<g class="door-left">
					<path class="paper-fill line" d="M0 0 H68 V146 H0 Z" />
					<path class="soft-line" d="M10 8 V138 M30 8 V138 M50 8 V138" />
					<path class="soft-line" d="M0 26 H68 M0 72 H68 M0 118 H68" />
				</g>
			</g>

			<!-- Right door -->
			<g transform="translate(190 102)">
				<g class="door-right">
					<path class="paper-fill line" d="M0 0 H68 V146 H0 Z" />
					<path class="soft-line" d="M10 8 V138 M30 8 V138 M50 8 V138" />
					<path class="soft-line" d="M0 26 H68 M0 72 H68 M0 118 H68" />
				</g>
			</g>

			<!-- Interior shadow -->
			<rect x="132" y="112" width="116" height="126" fill="#00000008" />

			<!-- Train inside -->
			<g transform="translate(150 165) scale(0.82)">
				<!-- smoke -->
				<g>
					<circle
						class="train-smoke"
						cx="80"
						cy="-58"
						r="8"
						fill="#00000010"
						style="animation-delay: 0s;"
					/>
					<circle
						class="train-smoke"
						cx="88"
						cy="-72"
						r="10"
						fill="#00000010"
						style="animation-delay: 1s;"
					/>
					<circle
						class="train-smoke"
						cx="78"
						cy="-90"
						r="12"
						fill="#00000010"
						style="animation-delay: 2s;"
					/>
				</g>

				<!-- body -->
				<path class="paper-fill line" d="M0 52 H116 V28 H148 V52 H162 V76 H0 Z" />
				<rect x="32" y="10" width="48" height="42" class="paper-fill line" />
				<path class="line" d="M80 10 H106 V52" />
				<path class="line" d="M118 14 V0 H132 V28" />
				<path class="line" d="M8 52 L24 32 H44" />

				<!-- windows -->
				<rect x="40" y="20" width="12" height="12" class="paper-fill line" />
				<rect x="58" y="20" width="12" height="12" class="paper-fill line" />

				<!-- wheels -->
				<g class="wheel">
					<circle cx="34" cy="80" r="13" class="paper-fill line" />
					<path class="soft-line" d="M34 67 V93 M21 80 H47" />
				</g>
				<g class="wheel">
					<circle cx="94" cy="80" r="13" class="paper-fill line" />
					<path class="soft-line" d="M94 67 V93 M81 80 H107" />
				</g>
				<g class="wheel">
					<circle cx="144" cy="80" r="10" class="paper-fill line" />
					<path class="soft-line" d="M144 70 V90 M134 80 H154" />
				</g>

				<path class="line" d="M34 80 H94 H144" />
			</g>

			<!-- cleaning elf -->
			<g transform="translate(158 208) scale(0.72)">
				<g class="cleaning-elf">
					<circle cx="0" cy="-34" r="12" class="paper-fill line" />
					<path class="accent-fill line" d="M-16 -18 Q0 -26 16 -18 L18 16 Q0 22 -18 16 Z" />
					<path class="accent2-fill line" d="M-14 -16 Q0 -12 14 -16 L14 -8 Q0 -4 -14 -8 Z" />
					<path class="line" d="M-8 16 L-10 40 M8 16 L10 40" />
					<path class="line" d="M-12 40 H-2 M8 40 H18" />
					<g transform="translate(16 -6)">
						<g class="cleaning-arm">
							<path class="line" d="M0 0 L24 -4" />
							<rect x="24" y="-8" width="14" height="10" rx="2" class="paper-fill line rag" />
						</g>
					</g>
					<path class="line" d="M-16 -2 L-28 8" />
				</g>
			</g>

			<!-- fixing elf -->
			<g transform="translate(230 218) scale(0.68)">
				<g class="fixing-elf">
					<circle cx="0" cy="-34" r="12" class="paper-fill line" />
					<path class="accent-fill line" d="M-16 -18 Q0 -26 16 -18 L18 16 Q0 22 -18 16 Z" />
					<path class="accent2-fill line" d="M-14 -16 Q0 -12 14 -16 L14 -8 Q0 -4 -14 -8 Z" />
					<path class="line" d="M-8 16 L-10 40 M8 16 L10 40" />
					<path class="line" d="M-12 40 H-2 M8 40 H18" />
					<path class="line" d="M-12 -2 L-24 10" />
					<g transform="translate(12 -8)">
						<g class="hammer-arm">
							<path class="line" d="M0 0 L18 -20" />
							<path class="line" d="M16 -26 L28 -18" />
						</g>
					</g>

					<path class="spark soft-line" d="M34 -20 L42 -24 M36 -12 L46 -12 M34 -4 L42 0" />
				</g>
			</g>
		</g>

		<!-- Outside elf -->
		<g transform="translate(195 355)">
			<g class="outside-elf">
				<!-- legs -->
				<path class="line" d="M-10 42 L-12 74 M10 42 L14 74" />
				<path class="line" d="M-18 74 H-6 M10 74 H24" />

				<!-- coat -->
				<path class="accent-fill line" d="M-24 -6 Q0 -18 24 -6 L28 40 Q0 48 -28 40 Z" />
				<path class="accent2-fill line" d="M-20 -2 Q0 4 20 -2 L20 8 Q0 14 -20 8 Z" />
				<path class="line coat-flap" d="M6 8 Q18 20 22 38" />

				<!-- head -->
				<circle cx="0" cy="-24" r="16" class="paper-fill line" />
				<path class="line" d="M6 -23 q4 2 0 4" />
				<path class="line" d="M-4 -14 q4 4 10 0" />

				<!-- left arm -->
				<path class="line" d="M-22 2 L-40 20" />

				<!-- right arm holding hat -->
				<g transform="translate(22 2)">
					<g class="arm-holding-hat">
						<path class="line" d="M0 0 L26 -12" />
						<g transform="translate(26 -12)">
							<g class="hat-group">
								<path
									class="accent-fill line"
									d="M-12 -4 Q-8 -22 -30 -34 Q-5 -34 12 -14 Q16 -8 16 -2 Z"
								/>
								<circle cx="-30" cy="-34" r="4" class="paper-fill line" />
							</g>
						</g>
					</g>
				</g>

				<!-- scarf -->
				<path class="accent2-fill line" d="M-10 -2 Q0 0 12 -4 L12 6 Q0 12 -10 8 Z" />
				<path class="accent2-fill line" d="M-6 8 Q-24 8 -36 -2" />
			</g>
		</g>
	</svg>

	{#if showControls}
		<div class="controls">
			<button type="button" onclick={() => (isPaused = !isPaused)}>
				{isPaused ? 'Play' : 'Pause'}
			</button>
			<span>Snow, wind, working elves, and a worried elf outside.</span>
		</div>
	{/if}
</div>

<style>
	.scene-wrap {
		--paper: var(--color-paper, #faf8f3);
		--ink: var(--color-ink, #292824);
		--muted: var(--color-muted, #85827a);
		--border: var(--color-border, #e8e3d9);
		--accent: var(--color-accent, #647c69);
		--accent-2: var(--color-secondary, #b67c65);
	}

	svg {
		display: block;
		background: var(--paper);
	}

	.line {
		fill: none;
		stroke: var(--ink);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.soft-line {
		fill: none;
		stroke: var(--muted);
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.paper-fill {
		fill: var(--paper);
	}

	.accent-fill {
		fill: var(--accent);
	}

	.accent2-fill {
		fill: var(--accent-2);
	}

	/* Snow */
	.flake {
		fill: var(--muted);
		opacity: 0.75;
		animation: snowfall linear infinite;
	}

	/* Wind lines */
	.wind {
		opacity: 0.55;
		animation: windShift 2.4s ease-in-out infinite;
	}

	/* Outside elf */
	.outside-elf {
		animation: bodyBob 1.6s ease-in-out infinite;
		transform-box: fill-box;
		transform-origin: center bottom;
	}

	.hat-group {
		animation: hatBlow 1.15s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: 28px 16px;
	}

	.coat-flap {
		animation: flap 0.9s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: top left;
	}

	.arm-holding-hat {
		animation: armTense 1.15s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: 58px 68px;
	}

	/* Elves inside shed */
	.cleaning-elf {
		animation: bodyBob 1.4s ease-in-out infinite;
		transform-box: fill-box;
		transform-origin: center bottom;
	}

	.cleaning-arm {
		animation: wipe 1s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: 0 0;
	}

	.rag {
		animation: ragWipe 1s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: center;
	}

	.fixing-elf {
		animation: bodyBob 1.3s ease-in-out infinite reverse;
		transform-box: fill-box;
		transform-origin: center bottom;
	}

	.hammer-arm {
		animation: hammer 0.8s ease-in-out infinite;
		transform-box: fill-box;
		transform-origin: 0 0;
	}

	.spark {
		opacity: 0;
		animation: sparkFlash 0.8s ease-in-out infinite;
	}

	/* Train */
	.train-smoke {
		animation: smokeRise 4s linear infinite;
	}

	.wheel {
		animation: tinyWheelTurn 3s linear infinite;
		transform-box: fill-box;
		transform-origin: center;
	}

	/* Shed door */
	.door-left {
		animation: doorCreakLeft 5s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: 0 100%;
	}

	.door-right {
		animation: doorCreakRight 5s ease-in-out infinite alternate;
		transform-box: fill-box;
		transform-origin: 100% 100%;
	}

	.paused * {
		animation-play-state: paused !important;
	}

	@media (prefers-reduced-motion: reduce) {
		.flake,
		.wind,
		.outside-elf,
		.hat-group,
		.coat-flap,
		.arm-holding-hat,
		.cleaning-elf,
		.cleaning-arm,
		.rag,
		.fixing-elf,
		.hammer-arm,
		.spark,
		.train-smoke,
		.wheel,
		.door-left,
		.door-right {
			animation: none !important;
		}
	}

	@keyframes snowfall {
		from {
			transform: translate(0, -40px);
		}
		to {
			transform: translate(-40px, 560px);
		}
	}

	@keyframes windShift {
		0%,
		100% {
			transform: translateX(0);
			opacity: 0.45;
		}
		50% {
			transform: translateX(10px);
			opacity: 0.75;
		}
	}

	@keyframes bodyBob {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-2px);
		}
	}

	@keyframes hatBlow {
		from {
			transform: rotate(-10deg) translate(0, 0);
		}
		to {
			transform: rotate(18deg) translate(4px, -7px);
		}
	}

	@keyframes flap {
		from {
			transform: rotate(-2deg);
		}
		to {
			transform: rotate(5deg);
		}
	}

	@keyframes armTense {
		from {
			transform: rotate(-5deg);
		}
		to {
			transform: rotate(8deg);
		}
	}

	@keyframes wipe {
		from {
			transform: rotate(-20deg);
		}
		to {
			transform: rotate(22deg);
		}
	}

	@keyframes ragWipe {
		from {
			transform: translateX(-1px);
		}
		to {
			transform: translateX(5px);
		}
	}

	@keyframes hammer {
		0%,
		100% {
			transform: rotate(16deg);
		}
		40% {
			transform: rotate(-34deg);
		}
		60% {
			transform: rotate(12deg);
		}
	}

	@keyframes sparkFlash {
		0%,
		55%,
		100% {
			opacity: 0;
		}
		60%,
		70% {
			opacity: 1;
		}
	}

	@keyframes smokeRise {
		0% {
			transform: translate(0, 0) scale(1);
			opacity: 0.55;
		}
		100% {
			transform: translate(-12px, -48px) scale(1.18);
			opacity: 0;
		}
	}

	@keyframes tinyWheelTurn {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes doorCreakLeft {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(-3deg);
		}
	}

	@keyframes doorCreakRight {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(3deg);
		}
	}

	.scene-wrap {
		background: var(--paper);
		overflow: hidden;
	}

	.controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.75rem 1rem 1rem;
		font-size: 0.875rem;
		color: var(--muted, #85827a);
		font-family: var(--font-ui, system-ui, sans-serif);
	}

	button {
		background: transparent;
		border: 1px solid var(--border, #d9d3c8);
		border-radius: 4px;
		padding: 0.45rem 0.8rem;
		color: var(--ink, #292824);
		cursor: pointer;
		font: inherit;
	}

	button:hover {
		background: #00000004;
	}

	@media (prefers-reduced-motion: reduce) {
		button {
			display: none;
		}
	}
</style>
