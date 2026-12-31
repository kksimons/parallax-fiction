<script lang="ts">
	import type { OutputLine } from '$lib/engine/types';

	let { lines }: { lines: OutputLine[] } = $props();

	let scrollContainer = $state<HTMLElement | null>(null);

	$effect(() => {
		void lines.length;
		if (scrollContainer) {
			requestAnimationFrame(() => {
				scrollContainer?.scrollTo({ top: scrollContainer.scrollHeight, behavior: 'smooth' });
			});
		}
	});
</script>

<div class="text-output" bind:this={scrollContainer}>
	{#each lines as line (line.id)}
		{#if line.type === 'separator'}
			<div class="separator"></div>
		{:else}
			<div class="line type-{line.type}">
				{#each line.text.split('**') as seg, i (i)}
					{#if i % 2 === 1}<strong>{seg}</strong>{:else}{seg}{/if}
				{/each}
			</div>
		{/if}
	{/each}
</div>

<style>
	.text-output {
		flex: 1;
		overflow-y: auto;
		padding: 12px 14px;
		scroll-behavior: smooth;
		-webkit-overflow-scrolling: touch;
	}

	.line {
		white-space: pre-wrap;
		word-wrap: break-word;
		min-height: 1.5em;
	}

	.line:empty::before {
		content: '\00a0';
	}

	.type-narration {
		color: var(--text);
	}

	.type-command {
		color: var(--text-white);
		font-weight: bold;
	}

	.type-system {
		color: var(--text-dim);
		font-style: italic;
	}

	.type-speech {
		color: var(--text-amber);
	}

	.type-fez {
		color: var(--text-cyan);
		font-style: italic;
	}

	.separator {
		height: 0;
		border-top: 1px dashed var(--border);
		margin: 8px 0;
	}

	:global(strong) {
		color: var(--text-bright);
		font-weight: bold;
	}
</style>
