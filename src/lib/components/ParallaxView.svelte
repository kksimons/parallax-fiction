<script lang="ts">
	import { detectSensors, requestGyroPermission, clamp } from '$lib/engine/sensors';

	let {
		discoveredLeft = false,
		discoveredRight = false,
		onDiscoverLeft = () => {},
		onDiscoverRight = () => {}
	}: {
		discoveredLeft?: boolean;
		discoveredRight?: boolean;
		onDiscoverLeft?: () => void;
		onDiscoverRight?: () => void;
	} = $props();

	const caps = detectSensors();

	let angle = $state(0);
	let targetAngle = 0;
	let gyroActive = $state(false);
	let canvas = $state<HTMLCanvasElement | null>(null);
	let rafId = 0;
	let statusText = $state('The wall is smooth. Or is it?');

	let firedLeft = false;
	let firedRight = false;

	let solved = $derived(discoveredLeft && discoveredRight);

	const REVEAL_THRESHOLD = 18;

	function checkDiscoveries() {
		if (!firedLeft && !discoveredLeft && angle < -REVEAL_THRESHOLD) {
			firedLeft = true;
			onDiscoverLeft();
		}
		if (!firedRight && !discoveredRight && angle > REVEAL_THRESHOLD) {
			firedRight = true;
			onDiscoverRight();
		}
	}

	function grooveVisibility(a: number, side: 'left' | 'right'): number {
		if (solved) return 1;
		const already = side === 'left' ? discoveredLeft : discoveredRight;
		if (already) return 0.75;
		const norm = side === 'left' ? clamp(-a / 45, 0, 1) : clamp(a / 45, 0, 1);
		return clamp(Math.pow(norm, 1.4), 0, 1);
	}

	function draw() {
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

		const wallShift = Math.sin((angle * Math.PI) / 180) * 3;

		const grad = ctx.createLinearGradient(0, 0, 0, h);
		grad.addColorStop(0, '#1a1a26');
		grad.addColorStop(0.4, '#12121e');
		grad.addColorStop(1, '#08080f');
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, w, h);

		ctx.save();
		ctx.translate(wallShift, 0);

		ctx.fillStyle = 'rgba(50, 50, 70, 0.12)';
		for (let i = 0; i < 120; i++) {
			const px = (i * 41 + 7) % w;
			const py = (i * 67 + 23) % h;
			ctx.fillRect(px, py, 1, 1);
		}
		ctx.fillStyle = 'rgba(80, 80, 100, 0.06)';
		for (let i = 0; i < 8; i++) {
			const vx = (i * 53 + 11) % w;
			const vy = (i * 89 + 37) % h;
			const vlen = 15 + (i * 13) % 20;
			ctx.fillRect(vx, vy, vlen, 1);
		}

		ctx.restore();

		const doorX = w * 0.26;
		const doorW = w * 0.48;
		const doorY = h * 0.1;
		const doorH = h * 0.78;

		const leftVis = grooveVisibility(angle, 'left');
		const rightVis = grooveVisibility(angle, 'right');

		if (leftVis > 0.02) {
			const depth = 3 * leftVis;
			const alpha = clamp(leftVis * 1.1, 0, 1);

			ctx.globalAlpha = alpha;
			ctx.fillStyle = '#030306';
			ctx.fillRect(doorX + wallShift - depth, doorY, 2, doorH);
			ctx.fillStyle = '#2e2e42';
			ctx.fillRect(doorX + wallShift + depth, doorY, 1, doorH);

			ctx.fillStyle = '#030306';
			ctx.fillRect(doorX + doorW + wallShift - depth + 1, doorY, 2, doorH);
			ctx.fillStyle = '#2e2e42';
			ctx.fillRect(doorX + doorW + wallShift + depth, doorY, 1, doorH);
			ctx.globalAlpha = 1;
		}

		if (rightVis > 0.02) {
			const depth = 3 * rightVis;
			const alpha = clamp(rightVis * 1.1, 0, 1);

			ctx.globalAlpha = alpha;
			ctx.fillStyle = '#030306';
			ctx.fillRect(doorX + wallShift, doorY - depth, doorW, 2);
			ctx.fillStyle = '#2e2e42';
			ctx.fillRect(doorX + wallShift, doorY + depth, doorW, 1);

			ctx.fillStyle = '#030306';
			ctx.fillRect(doorX + wallShift, doorY + doorH - depth + 1, doorW, 2);
			ctx.fillStyle = '#2e2e42';
			ctx.fillRect(doorX + wallShift, doorY + doorH + depth, doorW, 1);
			ctx.globalAlpha = 1;
		}

		if (solved) {
			const glowGrad = ctx.createLinearGradient(doorX, doorY, doorX, doorY + doorH);
			glowGrad.addColorStop(0, 'rgba(232, 193, 112, 0)');
			glowGrad.addColorStop(0.5, 'rgba(232, 193, 112, 0.06)');
			glowGrad.addColorStop(1, 'rgba(232, 193, 112, 0.02)');
			ctx.fillStyle = glowGrad;
			ctx.fillRect(doorX + wallShift, doorY, doorW, doorH);

			ctx.strokeStyle = 'rgba(232, 193, 112, 0.35)';
			ctx.lineWidth = 1;
			ctx.strokeRect(doorX + wallShift, doorY, doorW, doorH);
		} else if (leftVis > 0.4 && rightVis > 0.4) {
			ctx.strokeStyle = `rgba(232, 193, 112, ${Math.min(leftVis, rightVis) * 0.15})`;
			ctx.lineWidth = 1;
			ctx.strokeRect(doorX + wallShift, doorY, doorW, doorH);
		}

		if (Math.abs(angle) > 3) {
			const lightX = w / 2 + Math.sin((angle * Math.PI) / 180) * w * 0.3;
			const lightGrad = ctx.createRadialGradient(lightX, h * 0.3, 0, lightX, h * 0.3, w * 0.5);
			lightGrad.addColorStop(0, 'rgba(232, 193, 112, 0.03)');
			lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
			ctx.fillStyle = lightGrad;
			ctx.fillRect(0, 0, w, h);
		}

		if (!solved) {
			ctx.font = '10px monospace';
			ctx.textAlign = 'center';
			if (Math.abs(angle) < 6 && !discoveredLeft && !discoveredRight) {
				ctx.fillStyle = 'rgba(70, 70, 90, 0.5)';
				ctx.fillText('move to look around', w / 2, h - 10);
			}
		}

		if (solved) {
			ctx.font = '10px monospace';
			ctx.textAlign = 'center';
			ctx.fillStyle = 'rgba(232, 193, 112, 0.6)';
			ctx.fillText('the door is here', w / 2, h - 10);
		}
	}

	function tick() {
		const diff = targetAngle - angle;
		if (Math.abs(diff) > 0.1) {
			angle += diff * 0.18;
			checkDiscoveries();
		}
		draw();
		rafId = requestAnimationFrame(tick);
	}

	function updateStatus() {
		if (solved) {
			statusText = 'The door was here the whole time.';
		} else if (discoveredLeft && discoveredRight) {
			statusText = 'The door is clear. Press the seam.';
		} else if (discoveredLeft) {
			statusText = 'Vertical grooves — a frame. What hides on the right?';
		} else if (discoveredRight) {
			statusText = 'A seam — a door outline. What hides on the left?';
		} else if (Math.abs(angle) > REVEAL_THRESHOLD) {
			statusText = 'Something catches the light. The wall has depth.';
		} else {
			statusText = 'The wall is smooth. Or is it?';
		}
	}

	$effect(() => {
		updateStatus();
	});

	function handleMouseMove(e: MouseEvent) {
		if (!canvas || solved) return;
		const rect = canvas.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width;
		targetAngle = clamp((x - 0.5) * 90, -45, 45);
	}

	function handleMouseLeave() {
		if (solved) return;
		if (!discoveredLeft && !discoveredRight) {
			targetAngle = 0;
		}
	}

	let touching = false;
	function handleTouchStart(e: TouchEvent) {
		if (solved) return;
		touching = true;
		updateTouch(e);
	}
	function handleTouchMove(e: TouchEvent) {
		if (!touching || solved) return;
		e.preventDefault();
		updateTouch(e);
	}
	function handleTouchEnd() {
		touching = false;
		if (solved) return;
		if (!discoveredLeft && !discoveredRight) {
			targetAngle = 0;
		}
	}
	function updateTouch(e: TouchEvent) {
		if (!canvas || !e.touches[0]) return;
		const rect = canvas.getBoundingClientRect();
		const x = (e.touches[0].clientX - rect.left) / rect.width;
		targetAngle = clamp((x - 0.5) * 90, -45, 45);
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
		if (solved || e.gamma === null) return;
		targetAngle = clamp(e.gamma, -45, 45);
	}

	$effect(() => {
		rafId = requestAnimationFrame(tick);
		return () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener('deviceorientation', handleOrientation);
		};
	});
</script>

<div class="parallax-view" class:solved>
	<div class="pv-header">
		<span class="pv-label">◢ THE WALL</span>
		<span class="pv-sub">{#if solved}revealed{:else}examine{/if}</span>
	</div>

	<canvas
		bind:this={canvas}
		onmousemove={handleMouseMove}
		onmouseleave={handleMouseLeave}
		ontouchstart={handleTouchStart}
		ontouchmove={handleTouchMove}
		ontouchend={handleTouchEnd}
		class="wall-canvas"
		aria-label="Stone wall — move mouse or tilt phone to examine from different angles"
	></canvas>

	<div class="status" class:solved>
		{statusText}
	</div>

	{#if caps.hasGyro && !gyroActive && !solved}
		<button class="gyro-btn" onclick={enableGyro}>
			⟳ tilt to examine
		</button>
	{/if}
</div>

<style>
	.parallax-view {
		border-top: 1px solid var(--border);
		padding: 8px 14px 10px;
		background: #050505;
		flex-shrink: 0;
	}

	.pv-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 5px;
	}

	.pv-label {
		color: var(--text-amber);
		font-size: 10px;
		letter-spacing: 1.5px;
		font-weight: bold;
	}

	.pv-sub {
		color: var(--text-dim);
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.wall-canvas {
		width: 100%;
		height: 140px;
		display: block;
		border: 1px solid var(--border);
		border-radius: 2px;
		background: #060606;
		touch-action: none;
		cursor: crosshair;
	}

	.parallax-view.solved .wall-canvas {
		border-color: rgba(232, 193, 112, 0.2);
	}

	.status {
		color: var(--text);
		font-size: 12px;
		line-height: 1.4;
		padding: 7px 2px 2px;
		min-height: 2.8em;
		transition: color 0.4s;
	}

	.status.solved {
		color: var(--text-amber);
		font-weight: bold;
	}

	.gyro-btn {
		background: #0c1c0c;
		color: var(--text-amber);
		font-size: 10px;
		padding: 4px 10px;
		border-radius: 3px;
		border: 1px solid #3a2a1a;
		display: block;
		margin: 0 auto;
	}

	.gyro-btn:active {
		background: #1a2a1a;
	}
</style>
