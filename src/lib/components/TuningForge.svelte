<script lang="ts">
	import { detectSensors, requestGyroPermission, clamp } from '$lib/engine/sensors';

	let { onLock }: { onLock: () => void } = $props();

	let tuningPosition = $state(0.5);
	const targetPosition = Math.random() * 0.6 + 0.2;
	let locked = $state(false);
	let lockProgress = $state(0);

	const caps = detectSensors();
	let gyroActive = $state(false);

	let smoothVelocity = 0;
	let lastPos = 0.5;
	let lastTime = performance.now();
	let lockTimerMs = 0;

	let statusText = $state(
		'The static is thick. Turn the crystal. Sweep slowly across the bands.'
	);
	let currentZone = 'far';

	let canvas = $state<HTMLCanvasElement | null>(null);
	let rafId = 0;
	let startTime = performance.now();

	function heartbeat(t: number): number {
		const cycle = ((t % 1) + 1) % 1;
		if (cycle < 0.06) return cycle / 0.06;
		if (cycle < 0.10) return 1 - ((cycle - 0.06) / 0.04) * 1.4;
		if (cycle < 0.14) return -0.4 + ((cycle - 0.10) / 0.04) * 0.4;
		if (cycle < 0.26) return Math.sin(((cycle - 0.14) / 0.12) * Math.PI) * 0.3;
		return 0;
	}

	function updateNarration(proximity: number) {
		let zone: string;
		if (proximity > 0.88) zone = 'lock';
		else if (proximity > 0.6) zone = 'close';
		else if (proximity > 0.25) zone = 'mid';
		else zone = 'far';

		if (zone === currentZone) return;
		const prevZone = currentZone;
		currentZone = zone;

		if (zone === 'lock') {
			statusText = 'There. Almost. The waves are nearly one. Hold still. Let it lock.';
		} else if (zone === 'close') {
			statusText = 'The static thins. Peaks inch toward peaks. The crystal warms.';
		} else if (zone === 'mid') {
			statusText =
				prevZone === 'lock' || prevZone === 'close'
					? 'You pushed past it. The signal scattered. Come back. Slower.'
					: 'A shape in the noise. Closer. But not yet.';
		} else {
			statusText = 'The static is thick. Turn the crystal. Sweep slowly across the bands.';
		}
	}

	function draw(proximity: number) {
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const dpr = window.devicePixelRatio || 1;
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
			canvas.width = Math.floor(w * dpr);
			canvas.height = Math.floor(h * dpr);
		}
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);

		const midY = h / 2;
		const amp = h * 0.3;
		const time = (performance.now() - startTime) / 1000;
		const cycles = 3;
		const scrollSpeed = caps.reducedMotion ? 0.05 : 0.25;
		const phaseOffset = (tuningPosition - targetPosition) * 2.2;

		if (proximity < 0.95) {
			const noiseAmt = (1 - proximity) * 0.12;
			ctx.fillStyle = `rgba(85, 255, 85, ${noiseAmt})`;
			for (let i = 0; i < (caps.reducedMotion ? 20 : 50); i++) {
				ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
			}
		}

		ctx.strokeStyle = `rgba(255, 170, 85, ${0.18 + proximity * 0.15})`;
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		for (let x = 0; x <= w; x++) {
			const t = (x / w) * cycles - time * scrollSpeed;
			const y = midY - heartbeat(t) * amp;
			if (x === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.stroke();

		const isNear = proximity > 0.82;
		const playerAlpha = 0.45 + proximity * 0.45;
		ctx.strokeStyle = isNear
			? `rgba(255, 215, 130, ${playerAlpha})`
			: `rgba(85, 255, 85, ${playerAlpha})`;
		ctx.lineWidth = isNear ? 2.5 : 2;
		ctx.beginPath();
		for (let x = 0; x <= w; x++) {
			const t = (x / w) * cycles - time * scrollSpeed + phaseOffset;
			const y = midY - heartbeat(t) * amp;
			if (x === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.stroke();

		if (lockProgress > 0.01 && !locked) {
			ctx.fillStyle = `rgba(255, 170, 85, ${0.4 + lockProgress * 0.4})`;
			ctx.fillRect(0, h - 3, w * lockProgress, 3);
		}

		if (locked) {
			ctx.fillStyle = 'rgba(255, 220, 150, 0.12)';
			ctx.fillRect(0, 0, w, h);
		}
	}

	function tick() {
		const now = performance.now();
		const dt = Math.max(now - lastTime, 1);

		const instantVel = Math.abs(tuningPosition - lastPos) / dt;
		smoothVelocity = smoothVelocity * 0.85 + instantVel * 0.15;
		lastPos = tuningPosition;
		lastTime = now;

		const error = Math.abs(tuningPosition - targetPosition);
		const proximity = clamp(1 - error * 5, 0, 1);

		const inZone = error < 0.045;
		const isStill = smoothVelocity < (caps.reducedMotion ? 0.003 : 0.0008);

		if (inZone && isStill && !locked) {
			lockTimerMs += dt;
			lockProgress = clamp(lockTimerMs / 2000, 0, 1);
			if (lockTimerMs >= 2000) {
				locked = true;
				triggerLock();
			}
		} else if (!locked) {
			lockTimerMs = Math.max(0, lockTimerMs - dt * 1.5);
			lockProgress = clamp(lockTimerMs / 2000, 0, 1);
		}

		updateNarration(proximity);
		draw(proximity);

		rafId = requestAnimationFrame(tick);
	}

	function triggerLock() {
		statusText = 'The waves meet. Peak over peak, valley over valley. The static clears.';
		currentZone = 'locked';
		setTimeout(() => onLock(), 1800);
	}

	async function enableGyro() {
		if (caps.needsGyroPermission) {
			const granted = await requestGyroPermission();
			if (!granted) return;
		}
		window.addEventListener('deviceorientation', handleOrientation);
		gyroActive = true;
	}

	function handleOrientation(e: DeviceOrientationEvent) {
		if (locked || e.gamma === null) return;
		tuningPosition = clamp((e.gamma + 25) / 50, 0, 1);
	}

	let dragging = false;

	function handlePointerDown(e: PointerEvent) {
		if (locked) return;
		dragging = true;
		updateFromPointer(e);
	}

	function handlePointerMove(e: PointerEvent) {
		if (!dragging || locked) return;
		updateFromPointer(e);
	}

	function handlePointerUp() {
		dragging = false;
	}

	function updateFromPointer(e: PointerEvent) {
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		tuningPosition = clamp((e.clientX - rect.left) / rect.width, 0, 1);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (locked) return;
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			tuningPosition = clamp(tuningPosition - 0.015, 0, 1);
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			tuningPosition = clamp(tuningPosition + 0.015, 0, 1);
		}
	}

	$effect(() => {
		startTime = performance.now();
		lastTime = performance.now();
		rafId = requestAnimationFrame(tick);
		window.addEventListener('keydown', handleKeydown);

		return () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener('keydown', handleKeydown);
			window.removeEventListener('deviceorientation', handleOrientation);
		};
	});
</script>

<div class="tuning-forge" class:locked>
	<div class="tuning-header">
		<span class="tuning-label">◢ SIGNAL FORGE</span>
		<span class="tuning-sub">{#if locked}locked{:else}tuning{/if}</span>
	</div>

	<canvas
		bind:this={canvas}
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={handlePointerUp}
		onpointerleave={handlePointerUp}
		class="waveform"
		aria-label="Signal tuning display — drag to turn the crystal"
	></canvas>

	<div class="status" class:locked>
		{statusText}
	</div>

	<div class="input-row">
		{#if caps.hasGyro && !gyroActive && !locked}
			<button class="gyro-btn" onclick={enableGyro}>
				⟳ enable motion tuning
			</button>
		{/if}
		{#if !locked}
			<input
				type="range"
				min="0"
				max="1"
				step="0.005"
				value={tuningPosition}
				oninput={(e) => {
					tuningPosition = parseFloat(e.currentTarget.value);
				}}
				class="tuning-slider"
				aria-label="Turn the crystal"
			/>
		{/if}
	</div>

	<div class="fallback">
		*"The signal finds those who stop searching."*
	</div>
</div>

<style>
	.tuning-forge {
		border-top: 1px solid var(--border);
		padding: 8px 14px 10px;
		background: #050505;
		flex-shrink: 0;
	}

	.tuning-forge.locked {
		animation: lockPulse 0.6s ease-out;
	}

	@keyframes lockPulse {
		0% {
			background: #050505;
		}
		30% {
			background: #1a1208;
		}
		100% {
			background: #050505;
		}
	}

	.tuning-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 5px;
	}

	.tuning-label {
		color: var(--text-amber);
		font-size: 10px;
		letter-spacing: 1.5px;
		font-weight: bold;
	}

	.tuning-sub {
		color: var(--text-dim);
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.waveform {
		width: 100%;
		height: 110px;
		display: block;
		border: 1px solid var(--border);
		border-radius: 2px;
		background: #060606;
		touch-action: none;
		cursor: ew-resize;
	}

	.status {
		color: var(--text);
		font-size: 12px;
		line-height: 1.4;
		padding: 7px 2px;
		min-height: 2.8em;
		transition: color 0.4s;
	}

	.status.locked {
		color: var(--text-amber);
		font-weight: bold;
	}

	.input-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.gyro-btn {
		background: #0c1c0c;
		color: var(--text-amber);
		font-size: 10px;
		padding: 4px 10px;
		border-radius: 3px;
		border: 1px solid #3a2a1a;
		white-space: nowrap;
		flex-shrink: 0;
	}

	.gyro-btn:active {
		background: #1a2a1a;
	}

	.tuning-slider {
		flex: 1;
		accent-color: var(--text-amber);
		height: 4px;
	}

	.fallback {
		color: var(--text-dim);
		font-size: 10px;
		text-align: center;
		font-style: italic;
		padding-top: 2px;
	}
</style>
