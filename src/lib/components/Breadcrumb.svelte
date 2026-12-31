<script lang="ts">
	import { getRoom } from '$lib/content/chapters';

	let {
		history,
		canGoBack,
		onBack
	}: { history: string[]; canGoBack: boolean; onBack: () => void } = $props();

	// Show the tail of the trail: the current room plus a few steps behind it.
	const MAX = 4;

	let trail = $derived(
		history
			.slice(-MAX)
			.map((id) => ({ id, name: getRoom(id)?.name ?? '???' }))
	);

	let truncated = $derived(history.length > MAX);
</script>

{#if trail.length > 0}
	<div class="breadcrumb" aria-label="Your trail">
		{#if truncated}<span class="ellipsis">…</span>{/if}
		{#each trail as crumb, i (crumb.id + '@' + i)}
			{@const isCurrent = i === trail.length - 1}
			{@const isPrev = i === trail.length - 2}
			{#if i > 0 || truncated}<span class="sep">·</span>{/if}
			{#if isCurrent}
				<span class="crumb current">{crumb.name}<span class="caret">▮</span></span>
			{:else if isPrev && canGoBack}
				<button class="crumb back" onclick={onBack} aria-label="Go back to {crumb.name}">
					‹ {crumb.name}
				</button>
			{:else}
				<span class="crumb past">{crumb.name}</span>
			{/if}
		{/each}
	</div>
{/if}

<style>
	.breadcrumb {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 3px 12px;
		font-size: 10px;
		letter-spacing: 0.4px;
		color: var(--text-dim);
		white-space: nowrap;
		overflow-x: auto;
		scrollbar-width: none;
		flex-shrink: 0;
		opacity: 0.85;
	}

	.breadcrumb::-webkit-scrollbar {
		display: none;
	}

	.ellipsis,
	.sep {
		color: var(--text-dim);
		opacity: 0.4;
		flex-shrink: 0;
	}

	.crumb {
		flex-shrink: 0;
	}

	.past {
		opacity: 0.4;
	}

	.back {
		background: transparent;
		color: var(--text-dim);
		font-family: var(--font);
		font-size: 10px;
		letter-spacing: 0.4px;
		padding: 0;
		opacity: 0.7;
		transition: color 0.15s, opacity 0.15s;
	}

	.back:hover,
	.back:active {
		color: var(--text);
		opacity: 1;
	}

	.current {
		color: var(--text);
		opacity: 1;
	}

	.caret {
		margin-left: 2px;
		color: var(--text-bright);
		animation: blink 1.1s step-end infinite;
	}

	@keyframes blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}

	@media (prefers-reduced-motion: reduce) {
		.caret { animation: none; }
	}
</style>
