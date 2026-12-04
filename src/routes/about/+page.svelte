<script lang="ts">
	import { t } from '$lib/i18n';
	import Seo from '$lib/Seo.svelte';
</script>

<Seo title={$t.meta.about} />

<main>
	<div class="content">
		<h1>{$t.aboutMe}</h1>
		<div class="divider"></div>
		<p class="placeholder">{$t.aboutPlaceholder}</p>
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
		gap: 1.5rem;
		max-width: 420px;
		width: 100%;
	}

	h1 {
		font-size: 2.4rem;
		color: var(--accent);
		margin: 0;
	}

	.divider {
		width: 3rem;
		height: 1.5px;
		background: var(--color-3);
	}

	.placeholder {
		font-size: 0.95rem;
		color: var(--accent-soft);
		letter-spacing: 0.03em;
		margin: 0;
	}
</style>
