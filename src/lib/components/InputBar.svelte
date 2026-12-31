<script lang="ts">
	let { value = $bindable(''), focused = $bindable(false), suggestions, onSubmit }: {
		value: string;
		focused?: boolean;
		suggestions: string[];
		onSubmit: (text: string) => void;
	} = $props();

	let filtered = $derived(
		value.trim().length > 0
			? suggestions.filter((s) => s.toLowerCase().includes(value.toLowerCase().split(/\s+/).pop() ?? ''))
				.filter((s) => !value.toLowerCase().includes(s.toLowerCase()))
				.slice(0, 5)
			: []
	);

	function submit() {
		const v = value.trim();
		if (v) {
			onSubmit(v);
			value = '';
		}
	}

	function acceptSuggestion(s: string) {
		const words = value.trim().split(/\s+/);
		words[words.length - 1] = s;
		value = words.join(' ') + ' ';
	}
</script>

<div class="input-bar" class:composing={focused}>
	<div class="suggestions">
		{#each filtered as s, i (i)}
			<button class="suggestion" onmousedown={(e) => e.preventDefault()} onclick={() => acceptSuggestion(s)}>{s}</button>
		{/each}
	</div>
	<div class="input-row">
		<span class="prompt">&gt;</span>
		<input
			type="text"
			bind:value
			onsubmit={(e) => { e.preventDefault(); submit(); }}
			onkeydown={(e) => { if (e.key === 'Enter') submit(); }}
			onfocus={() => focused = true}
			onblur={() => setTimeout(() => focused = false, 150)}
			autocomplete="off"
			autocapitalize="off"
			spellcheck="false"
			placeholder="type a command..."
			enterkeyhint="send"
		/>
		<button class="send" onclick={submit} aria-label="Send">⏎</button>
	</div>
</div>

<style>
	.input-bar {
		border-top: 1px solid var(--border);
		padding: 4px 8px;
		background: #050505;
		position: relative;
		z-index: 30;
		transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
	}

	/* When the player is composing a command, the prompt glows — a word readied
	   to be sent into the dark. The world behind it is dimmed by the page. */
	.input-bar.composing {
		border-top-color: var(--text-dim);
		background: #060d06;
		box-shadow: 0 -10px 30px -8px rgba(85, 255, 85, 0.18);
	}

	.input-bar.composing .prompt {
		color: var(--text-bright);
		text-shadow: 0 0 8px rgba(136, 255, 136, 0.6);
	}

	.suggestions {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		min-height: 0;
		padding-bottom: 4px;
	}

	.suggestion {
		background: var(--border);
		color: var(--text);
		font-size: 11px;
		padding: 3px 8px;
		border-radius: 3px;
		border: 1px solid #2a4a2a;
		transition: background 0.15s;
	}

	.suggestion:hover, .suggestion:active {
		background: #2a5a2a;
	}

	.input-row {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 0;
	}

	.prompt {
		color: var(--text-dim);
		font-weight: bold;
	}

	input {
		flex: 1;
		background: transparent;
		color: var(--text);
		font-size: 15px;
		caret-color: var(--text);
	}

	input::placeholder {
		color: #2a5a2a;
		opacity: 0.6;
	}

	.send {
		background: var(--border);
		color: var(--text);
		font-size: 16px;
		padding: 4px 10px;
		border-radius: 3px;
	}

	.send:active {
		background: #2a5a2a;
	}
</style>
