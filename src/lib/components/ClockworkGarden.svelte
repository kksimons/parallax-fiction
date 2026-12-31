<script lang="ts">
	let { onSync }: { onSync: () => void } = $props();

	const PERIODS = [1500, 3000, 6000];
	const MATCH = 1;

	let speeds = $state<number[]>([0, 2, 0, 2]);
	let synced = $state(false);
	let matchedCount = $derived(speeds.filter((s) => s === MATCH).length);

	let petals: HTMLElement[] = [];
	let beepBar: HTMLElement | null = null;

	let angles = [0, 0, 0, 0];
	let lastTime = performance.now();
	let lastBeep = performance.now();
	let beepIntensity = 0;
	let rafId = 0;

	let statusText = $derived(
		synced
			? 'The garden harmonizes. Every flower pulses with the same rhythm. The mechanism catches — and the gate grinds open.'
			: matchedCount === 0
				? 'Four flowers spin at different speeds. The beep pulses above them. Tap a flower to change its speed. Match all four to the pulse.'
				: matchedCount < 4
					? `${matchedCount} flower${matchedCount > 1 ? 's' : ''} matched. The others are still out of rhythm.`
					: ''
	);

	function tick() {
		const now = performance.now();
		const dt = now - lastTime;
		lastTime = now;

		for (let i = 0; i < 4; i++) {
			angles[i] = (angles[i] + (dt / PERIODS[speeds[i]]) * 360) % 360;
			const el = petals[i];
			if (el) el.style.transform = `rotate(${angles[i]}deg)`;
		}

		const sinceBeep = now - lastBeep;
		if (sinceBeep >= 3000) {
			lastBeep = now;
			beepIntensity = 1;
		} else {
			beepIntensity = Math.max(0, 1 - sinceBeep / 500);
		}
		if (beepBar) {
			beepBar.style.opacity = String(0.2 + beepIntensity * 0.8);
			beepBar.style.transform = `scaleX(${0.25 + beepIntensity * 0.75})`;
		}

		rafId = requestAnimationFrame(tick);
	}

	function cycleSpeed(idx: number) {
		if (synced) return;
		const newSpeeds = [...speeds];
		newSpeeds[idx] = (newSpeeds[idx] + 1) % 3;
		speeds = newSpeeds;

		if (newSpeeds.every((s) => s === MATCH)) {
			synced = true;
			setTimeout(() => onSync(), 1500);
		}
	}

	$effect(() => {
		lastTime = performance.now();
		lastBeep = performance.now();
		rafId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(rafId);
	});
</script>

<div class="clockwork-garden" class:synced>
	<div class="cg-header">
		<span class="cg-label">CLOCKWORK GARDEN</span>
		<span class="cg-sub">{#if synced}synced{:else}{matchedCount}/4 matched{/if}</span>
	</div>

	<div class="beep-row">
		<div class="beep-bar-bg">
			<div class="beep-bar" bind:this={beepBar}></div>
		</div>
		<span class="beep-label">the pulse</span>
	</div>

	<div class="flowers">
		{#each speeds as speed, i (i)}
			<button
				class="flower-btn"
				class:matched={speed === MATCH}
				onclick={() => cycleSpeed(i)}
				aria-label="Flower {i + 1}: {speed === 0 ? 'fast' : speed === 1 ? 'matched' : 'slow'}. Tap to change."
			>
				<div class="flower-gear" bind:this={petals[i]}>
					<svg viewBox="0 0 48 48" class="gear-svg">
						<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5" />
						<circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
						<circle cx="24" cy="24" r="5" fill="none" stroke="currentColor" stroke-width="1.5" />
						{#each [0, 60, 120, 180, 240, 300] as a (a)}
							<line x1="24" y1="5" x2="24" y2="1" stroke="currentColor" stroke-width="2" transform="rotate({a} 24 24)" />
						{/each}
						{#each [30, 90, 150, 210, 270, 330] as a (a)}
							<line x1="24" y1="8" x2="24" y2="5" stroke="currentColor" stroke-width="1" opacity="0.4" transform="rotate({a} 24 24)" />
						{/each}
					</svg>
				</div>
				<span class="speed-tag">{speed === 0 ? 'fast' : speed === 1 ? 'matched' : 'slow'}</span>
			</button>
		{/each}
	</div>

	<div class="status" class:synced>
		{statusText}
	</div>
</div>

<style>
	.clockwork-garden {
		border-top: 1px solid var(--border);
		padding: 8px 14px 10px;
		background: #050505;
		flex-shrink: 0;
	}

	.clockwork-garden.synced {
		animation: syncPulse 0.8s ease-out;
	}

	@keyframes syncPulse {
		0% { background: #050505; }
		30% { background: #0e1208; }
		100% { background: #050505; }
	}

	.cg-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 6px;
	}

	.cg-label {
		color: var(--text-amber);
		font-size: 10px;
		letter-spacing: 1.5px;
		font-weight: bold;
	}

	.cg-sub {
		color: var(--text-dim);
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.beep-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 6px;
	}

	.beep-bar-bg {
		flex: 1;
		height: 6px;
		background: #0a0a0a;
		border: 1px solid var(--border);
		border-radius: 3px;
		overflow: hidden;
		transform-origin: left center;
	}

	.beep-bar {
		height: 100%;
		width: 100%;
		background: linear-gradient(90deg, rgba(232, 193, 112, 0.3), rgba(232, 193, 112, 0.8));
		transform-origin: left center;
		opacity: 0.2;
		transition: opacity 0.1s linear;
	}

	.beep-label {
		color: var(--text-dim);
		font-size: 9px;
		letter-spacing: 1px;
		text-transform: uppercase;
		flex-shrink: 0;
	}

	.flowers {
		display: flex;
		justify-content: space-around;
		align-items: center;
		padding: 8px 4px;
	}

	.flower-btn {
		background: transparent;
		border: none;
		cursor: pointer;
		padding: 4px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		color: var(--text-dim);
		transition: color 0.3s;
	}

	.flower-btn:active {
		transform: scale(0.92);
	}

	.flower-btn.matched {
		color: var(--text-amber);
	}

	.flower-gear {
		width: 44px;
		height: 44px;
	}

	.gear-svg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 0 0 transparent);
		transition: filter 0.3s;
	}

	.flower-btn.matched .gear-svg {
		filter: drop-shadow(0 0 6px rgba(232, 193, 112, 0.4));
	}

	.speed-tag {
		font-size: 9px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: var(--text-dim);
	}

	.flower-btn.matched .speed-tag {
		color: var(--text-amber);
		font-weight: bold;
	}

	.status {
		color: var(--text);
		font-size: 12px;
		line-height: 1.4;
		padding: 7px 2px 2px;
		min-height: 2.8em;
		transition: color 0.4s;
	}

	.status.synced {
		color: var(--text-amber);
		font-weight: bold;
	}
</style>
