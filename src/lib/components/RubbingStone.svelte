<script lang="ts">
	import { SvelteSet } from 'svelte/reactivity';

	let {
		inscription = [''],
		revealed = false,
		onReveal = () => {},
		label = 'INSCRIPTION',
		hint = 'The surface is weathered. Something is carved beneath. Drag to reveal.',
		theme = 'stone'
	}: {
		inscription?: string[];
		revealed?: boolean;
		onReveal?: () => void;
		label?: string;
		hint?: string;
		theme?: 'stone' | 'frost';
	} = $props();

	let canvas = $state<HTMLCanvasElement | null>(null);
	let maskCanvas: HTMLCanvasElement | null = null;

	let isDragging = false;
	let lastEraseX = 0;
	let lastEraseY = 0;
	let cursorX = -100;
	let cursorY = -100;
	let showCursor = $state(false);

	let completed = $state(false);
	let fadeAlpha = $state(1);
	let rafId = 0;

	const GRID_COLS = 14;
	const GRID_ROWS = 6;
	const TOTAL_CELLS = GRID_COLS * GRID_ROWS;
	let revealedCells = new SvelteSet<number>();
	let revealedPct = $state(0);

	const REVEAL_THRESHOLD = 0.48;
	const BRUSH_RADIUS = 24;

	let statusText = $derived(
		completed || revealed
			? 'The surface clears. The inscription is visible.'
			: revealedPct > 0.35
				? 'Words emerge from beneath the deposits. Keep clearing.'
				: revealedPct > 0.1
					? 'Mineral deposits flake away. Something is carved here.'
					: hint
	);

	function initMask(w: number, h: number) {
		maskCanvas = document.createElement('canvas');
		const dpr = window.devicePixelRatio || 1;
		maskCanvas.width = Math.floor(w * dpr);
		maskCanvas.height = Math.floor(h * dpr);
		const mctx = maskCanvas.getContext('2d');
		if (!mctx) return;
		mctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		if (theme === 'frost') {
			const grad = mctx.createLinearGradient(0, 0, w, h);
			grad.addColorStop(0, '#b8c8d8');
			grad.addColorStop(0.4, '#a0b4c8');
			grad.addColorStop(1, '#889eb4');
			mctx.fillStyle = grad;
			mctx.fillRect(0, 0, w, h);

			for (let i = 0; i < 800; i++) {
				const px = Math.random() * w;
				const py = Math.random() * h;
				const b = Math.random();
				mctx.fillStyle = `rgba(${200 + b * 55}, ${220 + b * 35}, ${240 + b * 15}, ${0.2 + b * 0.3})`;
				mctx.fillRect(px, py, 1 + Math.random() * 3, 1 + Math.random() * 3);
			}

			mctx.strokeStyle = 'rgba(180, 200, 220, 0.15)';
			mctx.lineWidth = 1;
			for (let i = 0; i < 20; i++) {
				mctx.beginPath();
				const x1 = Math.random() * w;
				const y1 = Math.random() * h;
				const angle = Math.random() * Math.PI;
				const len = 10 + Math.random() * 40;
				mctx.moveTo(x1, y1);
				mctx.lineTo(x1 + Math.cos(angle) * len, y1 + Math.sin(angle) * len);
				mctx.stroke();
			}
		} else {
			const grad = mctx.createLinearGradient(0, 0, w, h);
			grad.addColorStop(0, '#3a3a4a');
			grad.addColorStop(0.4, '#2e2e3e');
			grad.addColorStop(1, '#222232');
			mctx.fillStyle = grad;
			mctx.fillRect(0, 0, w, h);

			for (let i = 0; i < 600; i++) {
				const px = Math.random() * w;
				const py = Math.random() * h;
				const b = Math.random();
				mctx.fillStyle = `rgba(${90 + b * 70}, ${90 + b * 70}, ${110 + b * 70}, ${0.25 + b * 0.35})`;
				mctx.fillRect(px, py, 1 + Math.random() * 2, 1 + Math.random() * 2);
			}

			mctx.strokeStyle = 'rgba(70, 70, 95, 0.12)';
			mctx.lineWidth = 1;
			for (let i = 0; i < 14; i++) {
				mctx.beginPath();
				const x1 = Math.random() * w;
				const y1 = Math.random() * h;
				const angle = Math.random() * Math.PI;
				const len = 15 + Math.random() * 55;
				mctx.moveTo(x1, y1);
				mctx.lineTo(x1 + Math.cos(angle) * len, y1 + Math.sin(angle) * len);
				mctx.stroke();
			}
		}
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
			if (maskCanvas) initMask(w, h);
		}
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);

		const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
		if (theme === 'frost') {
			bgGrad.addColorStop(0, '#0a1a28');
			bgGrad.addColorStop(0.5, '#08121e');
			bgGrad.addColorStop(1, '#040810');
		} else {
			bgGrad.addColorStop(0, '#1a1428');
			bgGrad.addColorStop(0.5, '#12101e');
			bgGrad.addColorStop(1, '#080812');
		}
		ctx.fillStyle = bgGrad;
		ctx.fillRect(0, 0, w, h);

		ctx.strokeStyle = 'rgba(80, 60, 100, 0.08)';
		ctx.lineWidth = 1;
		for (let i = 0; i < 8; i++) {
			ctx.beginPath();
			const x = (i * w) / 8;
			ctx.moveTo(x, 0);
			ctx.lineTo(x + 15, h);
			ctx.stroke();
		}

		ctx.font = '15px Georgia, serif';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';

		const lineH = 24;
		const startY = h / 2 - ((inscription.length - 1) * lineH) / 2;

		for (let i = 0; i < inscription.length; i++) {
			const y = startY + i * lineH;
			ctx.shadowColor = 'rgba(232, 193, 112, 0.5)';
			ctx.shadowBlur = 6;
			ctx.fillStyle = 'rgba(232, 193, 112, 0.85)';
			ctx.fillText(inscription[i], w / 2, y);
		}
		ctx.shadowBlur = 0;

		if (maskCanvas && fadeAlpha > 0.01 && !revealed) {
			ctx.globalAlpha = fadeAlpha;
			ctx.drawImage(maskCanvas, 0, 0, w, h);
			ctx.globalAlpha = 1;
		}

		if (!completed && !revealed && revealedPct > 0.02) {
			ctx.fillStyle = 'rgba(232, 193, 112, 0.12)';
			ctx.fillRect(0, h - 2, w * revealedPct, 2);
		}

		if (showCursor && !completed && !revealed) {
			ctx.strokeStyle = 'rgba(232, 193, 112, 0.25)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.arc(cursorX, cursorY, BRUSH_RADIUS, 0, Math.PI * 2);
			ctx.stroke();
		}

		if (completed || revealed) {
			const glowGrad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.5);
			glowGrad.addColorStop(0, 'rgba(232, 193, 112, 0.06)');
			glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
			ctx.fillStyle = glowGrad;
			ctx.fillRect(0, 0, w, h);
		}
	}

	function eraseAt(x: number, y: number) {
		if (!maskCanvas || completed || revealed) return;
		const mctx = maskCanvas.getContext('2d');
		if (!mctx) return;

		mctx.globalCompositeOperation = 'destination-out';
		mctx.beginPath();
		mctx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
		mctx.fill();

		for (let i = 0; i < 3; i++) {
			const angle = Math.random() * Math.PI * 2;
			const dist = Math.random() * BRUSH_RADIUS * 0.7;
			mctx.beginPath();
			mctx.arc(
				x + Math.cos(angle) * dist,
				y + Math.sin(angle) * dist,
				6 + Math.random() * 10,
				0,
				Math.PI * 2
			);
			mctx.fill();
		}
		mctx.globalCompositeOperation = 'source-over';

		if (!canvas) return;
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		const cellW = w / GRID_COLS;
		const cellH = h / GRID_ROWS;

		const margin = 1;
		for (let r = margin; r < GRID_ROWS - margin; r++) {
			for (let c = margin; c < GRID_COLS - margin; c++) {
				const cx = c * cellW + cellW / 2;
				const cy = r * cellH + cellH / 2;
				const dx = cx - x;
				const dy = cy - y;
				if (dx * dx + dy * dy < BRUSH_RADIUS * BRUSH_RADIUS) {
					revealedCells.add(r * GRID_COLS + c);
				}
			}
		}

		const activeCells = TOTAL_CELLS - 2 * GRID_COLS - 2 * (GRID_ROWS - 2) + 4;
		revealedPct = revealedCells.size / activeCells;

		if (revealedPct >= REVEAL_THRESHOLD && !completed) {
			triggerComplete();
		}
	}

	function eraseLine(x0: number, y0: number, x1: number, y1: number) {
		const dx = x1 - x0;
		const dy = y1 - y0;
		const dist = Math.sqrt(dx * dx + dy * dy);
		const steps = Math.max(1, Math.ceil(dist / 6));
		for (let i = 0; i <= steps; i++) {
			const t = i / steps;
			eraseAt(x0 + dx * t, y0 + dy * t);
		}
	}

	function triggerComplete() {
		completed = true;

		const fadeStart = performance.now();
		const fadeDuration = 900;

		function fadeTick() {
			const elapsed = performance.now() - fadeStart;
			fadeAlpha = Math.max(0, 1 - elapsed / fadeDuration);
			if (fadeAlpha > 0.01) {
				requestAnimationFrame(fadeTick);
			} else {
				setTimeout(() => onReveal(), 700);
			}
		}
		fadeTick();
	}

	function tick() {
		draw();
		rafId = requestAnimationFrame(tick);
	}

	function getCanvasPos(e: PointerEvent): { x: number; y: number } | null {
		if (!canvas) return null;
		const rect = canvas.getBoundingClientRect();
		return { x: e.clientX - rect.left, y: e.clientY - rect.top };
	}

	function handlePointerDown(e: PointerEvent) {
		if (completed || revealed) return;
		e.preventDefault();
		const pos = getCanvasPos(e);
		if (!pos) return;
		isDragging = true;
		lastEraseX = pos.x;
		lastEraseY = pos.y;
		cursorX = pos.x;
		cursorY = pos.y;
		showCursor = true;
		eraseAt(pos.x, pos.y);
	}

	function handlePointerMove(e: PointerEvent) {
		const pos = getCanvasPos(e);
		if (!pos) return;
		cursorX = pos.x;
		cursorY = pos.y;
		showCursor = true;
		if (!isDragging || completed || revealed) return;
		e.preventDefault();
		eraseLine(lastEraseX, lastEraseY, pos.x, pos.y);
		lastEraseX = pos.x;
		lastEraseY = pos.y;
	}

	function handlePointerUp() {
		isDragging = false;
	}

	function handlePointerLeave() {
		isDragging = false;
		showCursor = false;
	}

	$effect(() => {
		if (canvas) {
			requestAnimationFrame(() => {
				if (canvas) {
					initMask(canvas.clientWidth, canvas.clientHeight);
				}
			});
			rafId = requestAnimationFrame(tick);
		}
		return () => {
			cancelAnimationFrame(rafId);
		};
	});
</script>

<div class="rubbing-stone" class:completed>
	<div class="rs-header">
		<span class="rs-label">◢ {label}</span>
		<span class="rs-sub">{#if completed || revealed}revealed{:else}rub to reveal{/if}</span>
	</div>

	<canvas
		bind:this={canvas}
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={handlePointerUp}
		onpointerleave={handlePointerLeave}
		class="stone-canvas"
		aria-label="Weathered surface with carved inscription. Drag to clear and reveal the text."
	></canvas>

	<div class="status" class:completed>
		{statusText}
	</div>
</div>

<style>
	.rubbing-stone {
		border-top: 1px solid var(--border);
		padding: 8px 14px 10px;
		background: #050505;
		flex-shrink: 0;
	}

	.rubbing-stone.completed {
		animation: revealPulse 0.8s ease-out;
	}

	@keyframes revealPulse {
		0% {
			background: #050505;
		}
		30% {
			background: #1a1408;
		}
		100% {
			background: #050505;
		}
	}

	.rs-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 5px;
	}

	.rs-label {
		color: var(--text-amber);
		font-size: 10px;
		letter-spacing: 1.5px;
		font-weight: bold;
	}

	.rs-sub {
		color: var(--text-dim);
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.stone-canvas {
		width: 100%;
		height: 150px;
		display: block;
		border: 1px solid var(--border);
		border-radius: 2px;
		background: #060606;
		touch-action: none;
		cursor: crosshair;
	}

	.rubbing-stone.completed .stone-canvas {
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

	.status.completed {
		color: var(--text-amber);
		font-weight: bold;
	}
</style>
