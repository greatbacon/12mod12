<script lang="ts">
	import {quotes} from '$lib/data/quotes';
	import Header from '$lib/ui/Header.svelte';
	import {onMount} from 'svelte';
	import {fade} from 'svelte/transition';

	let index = Math.floor(Math.random() * quotes.length);
	$: quote = quotes[index];

	// The countdown bar is only rendered in the browser, so its animationend is never missed
	let mounted = false;
	onMount(() => (mounted = true));
</script>

<Header />

<main class="content">
	<div class="nav">
		<button type="button" on:click={() => (index = (index - 1 + quotes.length) % quotes.length)}
			>&lt;==</button
		>
		<span class="counter">{index + 1} / {quotes.length}</span>
		<button type="button" on:click={() => (index = (index + 1) % quotes.length)}>==&gt;</button>
	</div>
	<div class="countdown">
		{#if mounted}
			{#key index}
				{#each [1, 2, 3, 4, 5, 5, 4, 3, 2, 1] as seconds, i}
					<!-- the outer pair hides after 1s, the innermost after 5s, which also advances the quote -->
					<span
						class="countdown_square"
						style="animation-delay: {seconds}s"
						on:animationend={() => i === 4 && (index = (index + 1) % quotes.length)}>■</span
					>
				{/each}
			{/key}
		{/if}
	</div>
	{#key quote}
		<div class="quote_block" in:fade|local={{duration: 400}}>
			<div class="display_quote_text">
				{quote.text}
			</div>
			<div class="display_quote_author"><a href={quote.link} target="_blank">{quote.author}</a></div>
		</div>
	{/key}
</main>

<style>
	.content {
		display: flex;
		flex-direction: column;
	}
	.quote_block {
		height: 50%;
	}
	.display_quote_text {
		text-align: center;
		font-size: 2.5em;
	}
	.display_quote_author {
		text-align: center;
		font-size: 1.5em;
	}
	.nav {
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.counter {
		min-width: 7ch;
		font-size: 1.5em;
		text-align: center;
		color: #00ff00;
		font-family: 'fixsys';
	}
	.countdown {
		display: flex;
		justify-content: center;
		gap: 0.5em;
		height: 1.5em;
		color: #00ff00;
	}
	.countdown_square {
		animation: hide 0s forwards;
	}
	@keyframes hide {
		to {
			visibility: hidden;
		}
	}
	button {
		width: 200px;
		height: 50px;
		font-size: 2em;
		text-align: center;
		background: none;
		border: none;
		color: #00ff00;
		font-family: 'fixsys';
	}
	button:hover {
		color: #017501;
	}
</style>