<script lang="ts">
	import '../app.css';
	import { game } from '$lib/engine/game.svelte';
	import { audioEngine } from '$lib/engine/audio';
	import { getRoom } from '$lib/content/chapters';
	import { ITEMS } from '$lib/content/items';
	import TextOutput from '$lib/components/TextOutput.svelte';
	import InputBar from '$lib/components/InputBar.svelte';
	import VerbButtons from '$lib/components/VerbButtons.svelte';
	import InventoryPanel from '$lib/components/InventoryPanel.svelte';
	import Illustration from '$lib/components/Illustration.svelte';
	import TuningForge from '$lib/components/TuningForge.svelte';
	import ParallaxView from '$lib/components/ParallaxView.svelte';
	import RubbingStone from '$lib/components/RubbingStone.svelte';
	import ClockworkGarden from '$lib/components/ClockworkGarden.svelte';
	import Breadcrumb from '$lib/components/Breadcrumb.svelte';
	import { viewport } from '$lib/ui/viewport.svelte';

	let input = $state('');
	let inputFocused = $state(false);
	// "Composing" — the immersive typing overlay — only engages when a soft keyboard
	// is actually present (mobile). On desktop, focusing the field changes nothing
	// structural, so the world stays put.
	let composing = $derived(inputFocused && viewport.keyboardOpen);
	let muted = $state(true);
	let audioStarted = $state(false);
	let flashDir = $state<string | null>(null);
	let flashToken = 0;

	let currentRoom = $derived(getRoom(game.state.currentRoom));

	let illustration = $derived(currentRoom?.illustration);
	let roomExits = $derived(currentRoom?.exits ?? {});

	let currentRoomName = $derived(
		currentRoom
			? `P${currentRoom.part} · Ch.${currentRoom.chapter}${currentRoom.challenge ? ` · C${currentRoom.challenge}` : ''} — ${currentRoom.name}`
			: 'Parallax'
	);

	let suggestions = $derived(getSuggestions());

	let showTuning = $derived(
		game.state.currentRoom === '3.14' &&
			game.state.flags['crystal_placed'] === true &&
			game.state.flags['forge_gutted'] !== true
	);

	let showParallax = $derived(game.state.currentRoom === '20.0');

	let showRubbing = $derived(
		game.state.currentRoom === '11.1' &&
			game.state.flags['ch11_read_oldest'] !== true
	);

	let showClockwork = $derived(
		game.state.currentRoom === '10.1' &&
			game.state.flags['ch10_solved'] !== true
	);

	let showCh3Rubbing = $derived(
		game.state.currentRoom === '3.12' &&
			game.state.flags['ch3_hidden_carving'] !== true &&
			game.state.flags['wizard_freed'] !== true
	);

	let showCh13Rubbing = $derived(
		game.state.currentRoom === '13.2' &&
			game.state.flags['ch13_throne_revealed'] !== true
	);

	// A room-specific interactive widget is taking over the controls area.
	let widgetActive = $derived(
		showTuning || showParallax || showRubbing || showClockwork || showCh3Rubbing || showCh13Rubbing
	);

	// Pin the terminal to the region visible above the keyboard (see viewport.svelte.ts).
	let gameStyle = $derived(
		viewport.active
			? `height: ${viewport.height}px; transform: translateY(${viewport.offsetTop}px);`
			: ''
	);

	// Which screen edges have a live exit, for the ambient swipe affordance.
	let exitEdges = $derived({
		top: !!(roomExits.forward || roomExits.north || roomExits.up),
		bottom: !!(roomExits.back || roomExits.south || roomExits.down),
		left: !!roomExits.west,
		right: !!roomExits.east
	});

	let showEdges = $derived(!composing && !widgetActive);

	// Breadcrumb back-step: tappable only if an exit from here actually leads to the
	// previous room (honest about the non-Euclidean world — no teleporting).
	let prevRoomId = $derived(
		game.state.roomHistory && game.state.roomHistory.length >= 2
			? game.state.roomHistory[game.state.roomHistory.length - 2]
			: null
	);

	let backDir = $derived(
		prevRoomId ? (Object.keys(roomExits).find((d) => roomExits[d] === prevRoomId) ?? null) : null
	);

	function handleBack() {
		if (backDir) game.processInput('go ' + backDir);
	}

	function flashMove(dir: 'top' | 'bottom' | 'left' | 'right') {
		flashDir = dir;
		const token = ++flashToken;
		setTimeout(() => {
			if (flashToken === token) flashDir = null;
		}, 220);
	}

	function handleTuningLock() {
		game.processInput('wait');
	}

	function handleDiscoverLeft() {
		if (game.state.flags['parallax_left'] !== true) {
			game.processInput('lean left');
		}
	}

	function handleDiscoverRight() {
		if (game.state.flags['parallax_right'] !== true) {
			game.processInput('lean right');
		}
	}

	function handleRubbingReveal() {
		game.processInput('rub inscription');
	}

	function handleCh3RubbingReveal() {
		game.processInput('rub deposits');
	}

	function handleCh13RubbingReveal() {
		game.processInput('rub frost');
	}

	function handleClockworkSync() {
		game.processInput('use garden');
	}

	function getSuggestions(): string[] {
		const nouns: string[] = [];
		const room = getRoom(game.state.currentRoom);
		if (!room) return nouns;

		for (const itemId of room.items) {
			const item = ITEMS[itemId];
			if (item && !game.state.inventory.includes(itemId)) {
				nouns.push(item.name);
			}
		}
		for (const itemId of game.state.inventory) {
			const item = ITEMS[itemId];
			if (item) nouns.push(item.name);
		}
		const roomSuggestions: Record<string, string[]> = {
			'1.1': ['colors', 'bands', 'beep', 'flashlight'],
			'1.2': ['door', 'inscription', 'floor', 'stone'],
			'1.3': ['darkness', 'walls', 'scratches', 'flashlight'],
			'1.4': ['chalice', 'ceiling', 'pedestal'],
			'1.4b': ['basin', 'water', 'crack', 'keeper', 'inscription'],
			'1.5': ['pool', 'water', 'reflection'],
			'2.1': ['sign', 'flowers', 'balloons', 'bedroll'],
			'2.2': ['flowers', 'pollen', 'field'],
			'2.3': ['well', 'sign', 'stone'],
			'2.3b': ['shell', 'conch', 'pedestal', 'dreamer', 'inscription', 'listen'],
			'2.4': ['balloons', 'key', 'flame', 'mirror', 'heart', 'tether'],
			'2.5': ['inscription', 'cliff', 'cave', 'beep'],
			'5.0': ['fog', 'cloud', 'beep', 'listen'],
			'5.0b': ['paths', 'fog', 'beep', 'listen', 'left', 'right', 'forward'],
			'5.1': ['bridge', 'path', 'ridge', 'edge', 'listen'],
			'5.2': ['footprints', 'world', 'below', 'storm', 'listen'],
			'3.11': ['inscription', 'darkness', 'doorway'],
			'3.12': ['scars', 'chest', 'visor', 'shadows', 'wall', 'deposits', 'rub'],
			'3.14': ['forge', 'mechanic', 'crystal', 'workbench', 'housing', 'signal', 'beep', 'turn', 'left', 'right', 'wait'],
			'3.15': ['crystal', 'pedestal', 'ward', 'shelves'],
			'3.16': ['mechanic', 'hands', 'walls'],
			'4.1': ['balloons', 'sign', 'key', 'flame', 'mirror', 'heart', 'fifth'],
			'4.2': ['balloon', 'sign', 'everything'],
			'4.3': ['world', 'pattern', 'egg', 'door'],
			'11.0': ['wall', 'message', 'crystal', 'scratch', 'writing', 'voice', 'echo'],
		'11.1': ['crystal', 'message', 'inscription', 'oldest', 'wall', 'carving', 'rub'],
		'8.0': ['canteen', 'traveler', 'trickle', 'boulder', 'fill', 'take'],
		'8.1': ['arch', 'riddle', 'passage', 'water'],
		'8.2': ['wells', 'key', 'flame', 'mirror', 'heart', 'pour'],
		'8.3': ['mirage', 'city', 'cistern', 'water', 'listen', 'west', 'wait'],
		'10.0': ['garden', 'flowers', 'gate', 'rival', 'person', 'figure'],
		'10.1': ['flowers', 'clock', 'gate', 'rival', 'inscription'],
		'10.2': ['rival', 'gears', 'key', 'bench', 'clearing'],
		'13.0': ['ice', 'aurora', 'palace', 'crabs', 'sound', 'listen'],
		'13.1': ['crabs', 'gate', 'marks', 'patterns', 'ice_keeper', 'place', 'descended', 'broke', 'searched', 'built'],
		'13.2': ['figure', 'throne', 'scars', 'ice_keeper', 'beep', 'frost', 'rub'],
		'13.3': ['ice', 'palace', 'north', 'crabs'],
		'15.0': ['rubble', 'stone', 'seed', 'bench', 'ruins', 'repair', 'place'],
			'15.1': ['bench', 'inscription', 'sit', 'silence', 'shoot', 'green'],
			'16.0': ['console', 'signal', 'waveform', 'beep', 'screen', 'pattern'],
			'16.1': ['relay', 'connect', 'switch', 'signal', 'amplify'],
			'16.2': ['antenna', 'sky', 'inscribe', 'tune', 'calibrate', 'dial'],
			'17.0': ['door', 'inscription', 'floor', 'mark', 'room', 'chair', 'desk', 'screen'],
			'17.1': ['pool', 'reflection', 'water', 'face', 'mirror'],
			'18.0': ['door', 'drop', 'room', 'stone', 'empty'],
			'19.0': ['walk', 'beep', 'white', 'door'],
			'19.1': ['door', 'handle', 'footnote', 'mark', 'reflection', 'light'],
			'20.0': ['wall', 'left', 'right', 'stone', 'shift', 'lean', 'seam', 'groove', 'door'],
			'21.0': ['door', 'handle', 'plane', 'beep'],
			'21.1': ['wizards', 'shard', 'egg', 'garden'],
			'21.2': ['door', 'voice', 'light']
		};
		const extra = roomSuggestions[game.state.currentRoom] || [];
		nouns.push('walls', 'floor');
		nouns.push(...extra);
		return [...new Set(nouns)];
	}

	function ensureAudio() {
		if (!audioStarted) {
			audioEngine.init();
			audioStarted = true;
		} else {
			audioEngine.resume();
		}
	}

	function submitCommand(text: string) {
		game.processInput(text);
	}

	function handleVerb(verb: string) {
		if (verb === 'CMDS') {
			game.processInput('help');
			return;
		}
		if (verb === 'CRAFT') {
			input = 'combine ';
			return;
		}
		// While composing, every verb inserts into the line so you can keep typing the
		// noun (and the keyboard stays up). With the keyboard closed, the action verbs
		// fire immediately as one-taps.
		if (!composing && (verb === 'LOOK' || verb === 'WAIT' || verb === 'LISTEN')) {
			game.processInput(verb.toLowerCase());
			return;
		}
		input = verb.toLowerCase() + ' ';
	}

	function handleInventorySelect(itemName: string) {
		input = 'examine ' + itemName;
	}

	function toggleMute() {
		if (muted) {
			ensureAudio();
		}
		muted = !muted;
		audioEngine.setMuted(muted);
	}

	function reset() {
		if (confirm('Start over? Your progress will be lost.')) {
			game.reset();
		}
	}

	const ARROW_DIRS: Record<string, string[]> = {
		arrowup: ['forward', 'north', 'up'],
		arrowdown: ['back', 'south', 'down'],
		arrowleft: ['west'],
		arrowright: ['east'],
		w: ['forward', 'north', 'up'],
		s: ['back', 'south', 'down'],
		a: ['west'],
		d: ['east'],
	};

	function isInputFocused(): boolean {
		const el = document.activeElement;
		if (!el) return false;
		const tag = el.tagName.toLowerCase();
		return tag === 'input' || tag === 'textarea';
	}

	function handleKeydown(e: KeyboardEvent) {
		if (isInputFocused()) return;
		const key = e.key.toLowerCase();
		const candidates = ARROW_DIRS[key];
		if (!candidates) return;
		const room = getRoom(game.state.currentRoom);
		if (!room) return;
		for (const dir of candidates) {
			if (room.exits[dir]) {
				e.preventDefault();
				game.processInput('go ' + dir);
				return;
			}
		}
	}

	let touchStartX = 0;
	let touchStartY = 0;
	let touchTarget: EventTarget | null = null;

	function handleTouchStart(e: TouchEvent) {
		if (e.touches.length !== 1) return;
		touchStartX = e.touches[0].clientX;
		touchStartY = e.touches[0].clientY;
		touchTarget = e.target;
	}

	function handleTouchEnd(e: TouchEvent) {
		if (composing) return;
		if (e.changedTouches.length !== 1) return;
		const touch = e.changedTouches[0];
		const dx = touch.clientX - touchStartX;
		const dy = touch.clientY - touchStartY;
		const threshold = 40;
		if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

		const room = getRoom(game.state.currentRoom);
		if (!room) return;

		const onTextOutput = touchTarget instanceof Element && touchTarget.closest('.text-output');

		if (Math.abs(dx) > Math.abs(dy)) {
			if (dx > 0 && room.exits['east']) {
				game.processInput('go east');
				flashMove('right');
			} else if (dx < 0 && room.exits['west']) {
				game.processInput('go west');
				flashMove('left');
			}
		} else if (!onTextOutput) {
			if (dy > 0) {
				const dir = ['back', 'south', 'down'].find((d) => room.exits[d]);
				if (dir) {
					game.processInput('go ' + dir);
					flashMove('bottom');
				}
			} else {
				const dir = ['forward', 'north', 'up'].find((d) => room.exits[d]);
				if (dir) {
					game.processInput('go ' + dir);
					flashMove('top');
				}
			}
		}
	}

	$effect(() => {
		game.init();
	});

	$effect(() => viewport.start());
</script>

<svelte:head>
	<title>PARALLAX — The Lost Early Chapters</title>
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

<div
	class="game"
	class:composing
	style={gameStyle}
	role="application"
	aria-label="Parallax text adventure"
	ontouchstart={handleTouchStart}
	ontouchend={handleTouchEnd}
>
	<header class="game-header">
		<span class="chapter-label">{currentRoomName}</span>
		<div class="header-controls">
			<button class="icon-btn" onclick={toggleMute} aria-label="Toggle sound">
				{muted ? '🔇' : '🔊'}
			</button>
			<button class="icon-btn" onclick={reset} aria-label="Reset game">↺</button>
		</div>
	</header>

	{#if !composing}
		<Breadcrumb history={game.state.roomHistory ?? []} canGoBack={!!backDir} onBack={handleBack} />
	{/if}

	{#if illustration}
		<Illustration type={illustration} />
	{/if}

	<TextOutput lines={game.output} />

	{#if showTuning}
		<TuningForge onLock={handleTuningLock} />
	{:else}
		{#if showParallax}
			<ParallaxView
				discoveredLeft={game.state.flags['parallax_left'] === true}
				discoveredRight={game.state.flags['parallax_right'] === true}
				onDiscoverLeft={handleDiscoverLeft}
				onDiscoverRight={handleDiscoverRight}
			/>
		{/if}

		{#if showRubbing}
			<RubbingStone
				inscription={['I built this place for us.', 'I have to go.', "I'll come back.", 'I promise.']}
				revealed={game.state.flags['ch11_read_oldest'] === true}
				onReveal={handleRubbingReveal}
				label="OLDEST CARVING"
				hint="The crystal has grown over the carving. Drag to clear it."
			/>
		{/if}

		{#if showCh3Rubbing}
			<RubbingStone
				inscription={['He was already locked in', 'when I got here.', 'The armor was his.', 'I sat with him', 'until the cold was bearable.']}
				onReveal={handleCh3RubbingReveal}
				label="HIDDEN CARVING"
				hint="Mineral deposits cover the stone near the floor. Drag to reveal."
			/>
		{/if}

		{#if showCh13Rubbing}
			<RubbingStone
				inscription={['I stopped.', "I made sure it didn't."]}
				onReveal={handleCh13RubbingReveal}
				label="FROST-COVERED THRONE"
				hint="Frost covers the throne. Something is carved beneath the ice. Drag to clear."
				theme="frost"
			/>
		{/if}

		{#if showClockwork}
			<ClockworkGarden onSync={handleClockworkSync} />
		{/if}

		{#if !composing}
			<InventoryPanel
				inventory={game.state.inventory}
				onSelect={handleInventorySelect}
			/>
		{/if}

		<div class="controls-bar">
			<VerbButtons onVerb={handleVerb} />
		</div>
	{/if}

	<InputBar bind:value={input} bind:focused={inputFocused} {suggestions} onSubmit={submitCommand} />

	<!-- Ambient swipe affordance: faint glints on edges that have a live exit. -->
	{#if showEdges}
		<div class="edges" aria-hidden="true">
			{#if exitEdges.top}<div class="edge edge-top"></div>{/if}
			{#if exitEdges.bottom}<div class="edge edge-bottom"></div>{/if}
			{#if exitEdges.left}<div class="edge edge-left"></div>{/if}
			{#if exitEdges.right}<div class="edge edge-right"></div>{/if}
		</div>
	{/if}

	<!-- Directional pulse confirming a swipe move. -->
	{#if flashDir}
		<div class="flash flash-{flashDir}" aria-hidden="true"></div>
	{/if}

	<!-- The world recedes while a command is composed. -->
	{#if composing}
		<button
			class="dim"
			aria-label="Dismiss keyboard"
			onclick={() => (document.activeElement as HTMLElement | null)?.blur()}
		></button>
	{/if}
</div>

<style>
	.game {
		display: flex;
		flex-direction: column;
		/* Fallback when the VisualViewport API is unavailable; otherwise height +
		   translateY are set inline from viewport.svelte.ts so the terminal pins to
		   the area above the soft keyboard with no scroll-jump. */
		height: 100vh;
		height: 100dvh;
		max-width: 640px;
		margin: 0 auto;
		background: var(--bg);
		border-left: 1px solid var(--border);
		border-right: 1px solid var(--border);
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		overflow: hidden;
		transform-origin: top center;
	}

	.game-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 6px 12px;
		background: #050505;
		border-bottom: 1px solid var(--border);
		flex-shrink: 0;
	}

	.chapter-label {
		font-size: 11px;
		color: var(--text-dim);
		letter-spacing: 0.5px;
	}

	.header-controls {
		display: flex;
		gap: 8px;
	}

	.icon-btn {
		background: transparent;
		color: var(--text-dim);
		font-size: 16px;
		padding: 2px 6px;
		border-radius: 3px;
	}

	.icon-btn:active {
		background: var(--border);
	}

	.controls-bar {
		display: flex;
		align-items: stretch;
		border-top: 1px solid var(--border);
		flex-shrink: 0;
		position: relative;
		z-index: 30;
		background: var(--bg);
	}

	/* World-recede layer while composing a command. */
	.dim {
		position: absolute;
		inset: 0;
		z-index: 20;
		background: rgba(3, 6, 3, 0.74);
		backdrop-filter: blur(1.5px);
		border: none;
		padding: 0;
		cursor: default;
		animation: dim-in 0.2s ease-out;
	}

	@keyframes dim-in {
		from { opacity: 0; }
		to { opacity: 1; }
	}

	/* Ambient edge glints marking directions with a live exit. */
	.edges {
		position: absolute;
		inset: 0;
		pointer-events: none;
		z-index: 5;
	}

	.edge {
		position: absolute;
		opacity: 0.5;
		animation: edge-breathe 4s ease-in-out infinite;
	}

	.edge-top {
		top: 0; left: 0; right: 0; height: 44px;
		background: linear-gradient(to bottom, rgba(85, 255, 85, 0.10), transparent);
	}
	.edge-bottom {
		bottom: 0; left: 0; right: 0; height: 44px;
		background: linear-gradient(to top, rgba(85, 255, 85, 0.10), transparent);
	}
	.edge-left {
		top: 0; bottom: 0; left: 0; width: 36px;
		background: linear-gradient(to right, rgba(85, 255, 85, 0.10), transparent);
	}
	.edge-right {
		top: 0; bottom: 0; right: 0; width: 36px;
		background: linear-gradient(to left, rgba(85, 255, 85, 0.10), transparent);
	}

	@keyframes edge-breathe {
		0%, 100% { opacity: 0.28; }
		50% { opacity: 0.6; }
	}

	/* Directional pulse confirming a swipe move. */
	.flash {
		position: absolute;
		pointer-events: none;
		z-index: 25;
		animation: flash-fade 0.22s ease-out forwards;
	}

	.flash-top {
		top: 0; left: 0; right: 0; height: 40%;
		background: linear-gradient(to bottom, rgba(136, 255, 136, 0.22), transparent);
	}
	.flash-bottom {
		bottom: 0; left: 0; right: 0; height: 40%;
		background: linear-gradient(to top, rgba(136, 255, 136, 0.22), transparent);
	}
	.flash-left {
		top: 0; bottom: 0; left: 0; width: 35%;
		background: linear-gradient(to right, rgba(136, 255, 136, 0.22), transparent);
	}
	.flash-right {
		top: 0; bottom: 0; right: 0; width: 35%;
		background: linear-gradient(to left, rgba(136, 255, 136, 0.22), transparent);
	}

	@keyframes flash-fade {
		from { opacity: 1; }
		to { opacity: 0; }
	}

	@media (prefers-reduced-motion: reduce) {
		.edge { animation: none; opacity: 0.4; }
		.dim { animation: none; }
		.flash { animation-duration: 0.01s; }
	}

	@media (min-width: 768px) {
		.game {
			max-width: 900px;
		}
	}

	@media (max-height: 500px) {
		:global(.exits-bar) {
			display: none;
		}
	}
</style>
