<script lang="ts">
	import { page } from '$app/state';
	import { t } from '$lib/i18n';
	import Seo from '$lib/Seo.svelte';

	let notFound = $derived(page.status === 404);
</script>

<Seo title={notFound ? $t.notFoundTitle : $t.errorTitle} />

<main>
	<div class="content">
		<p class="status">{page.status}</p>
		<h1>{notFound ? $t.notFoundTitle : $t.errorTitle}</h1>
		<span class="strings" aria-hidden="true"></span>
		<p class="body">{notFound ? $t.notFoundBody : $t.errorBody}</p>
		<a href="/" class="btn">{$t.backHome}</a>
	</div>
</main>

<style>
	main {
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 5rem 1.5rem 2rem;
	}

	.content {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
		max-width: 420px;
		width: 100%;
	}

	/* The status code is a quiet display numeral, lighter than the heading it sits over. */
	.status {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 500;
		font-size: 3.5rem;
		line-height: 1;
		color: var(--accent-soft);
		font-variant-numeric: lining-nums;
	}

	h1 {
		font-size: 2.4rem;
		color: var(--accent);
	}

	.body {
		font-size: 1.05rem;
		line-height: 1.6;
		color: var(--text-soft);
	}

	.btn {
		margin-top: 0.75rem;
	}
</style>
