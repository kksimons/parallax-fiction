<script lang="ts">
	let { type }: { type: string } = $props();
</script>

{#if type === 'chasm'}
	<div class="illustration chasm-art">
		<div class="art-label">[ The Chasm ]</div>
		<pre>
{`     ╔═══════════╗
     ║  ░░░░░░░  ║
     ║ ░░░░░░░░░ ║
    ░░░░ ~ ~ ░░░░░
   ░░░ ~ ~ ~ ~ ░░░
  ░░░ ~ ~ ~ ~ ~ ░░
 ░░░ ~ ~ ~ ~ ~ ~ ░░
░░░░░░░░░░░░░░░░░░░░
░░ ░ ░░ ░ ░ ░░ ░ ░░
░░░░░░░░░░░░░░░░░░░░
   ░░░░░░░░░░░░░
    ░░░░░░░░░░░
     ░░░░░░░░░
      ░░░░░░░
       ░░░░░
        ░░░
         ░`}
		</pre>
		<div class="art-caption">A frayed rope bridge over nothing.</div>
	</div>
{:else if type === 'wizard'}
	<div class="illustration wizard-art">
		<div class="art-label">[ The Fourth Wizard ]</div>
		<pre>
{`        ┌───┐
       ████████
      ██░░░░░░██
     ██░░░░░░░░██
     ██░░░░░░░░██
      ██░░░░░░██
     ████████████
    ██░░██░░░░██░░██
   ██░░░░██░░██░░░░██
   ██░░░░░░░░░░░░░░██
    ██░░░░░░░░░░░░██
     ██████████████
      ██░██░░██░██
      ██░██░░██░██
      ██░░░░░░░░██`}
		</pre>
		<div class="art-caption">Scarred. Armored. Waiting.</div>
	</div>
{/if}

<style>
	.illustration {
		text-align: center;
		padding: 8px;
		border-bottom: 1px solid var(--border);
		background: #050505;
	}

	.art-label {
		color: var(--text-dim);
		font-size: 11px;
		margin-bottom: 4px;
		letter-spacing: 1px;
	}

	.art-caption {
		color: var(--text-dim);
		font-size: 11px;
		font-style: italic;
		margin-top: 2px;
	}

	pre {
		color: var(--text);
		font-size: 8px;
		line-height: 1.1;
		font-family: var(--font);
		display: inline-block;
		text-align: left;
	}

	@media (min-width: 768px) {
		pre { font-size: 10px; }
	}
</style>
