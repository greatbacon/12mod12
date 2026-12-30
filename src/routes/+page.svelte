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
				<div
					class="countdown_bar"
					on:animationend={() => (index = (index + 1) % quotes.length)}
				/>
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
		width: 500px;
		max-width: 100%;
		height: 6px;
		margin: 0 auto;
	}
	.countdown_bar {
		height: 100%;
		background: #00ff00;
		animation: countdown 5s linear forwards;
	}
	@keyframes countdown {
		from {
			transform: scaleX(1);
		}
		to {
			transform: scaleX(0);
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