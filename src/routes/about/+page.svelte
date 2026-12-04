<script lang="ts">
	import { t } from '$lib/i18n';
	import Seo from '$lib/Seo.svelte';
	import Footer from '$lib/Footer.svelte';
</script>

<Seo title={$t.meta.about} />

<!-- Placeholder until the real bio arrives. The footer gives early visitors a way to reach out. -->
<main>
	<div class="content">
		<h1>{$t.aboutMe}</h1>
		<p class="placeholder">{$t.aboutPlaceholder}</p>
		<Footer />
	</div>
</main>

<style>
	main {
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 6rem 1.5rem 2rem;
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 420px;
		width: 100%;
		--footer-gap: 2.5rem;
	}

	h1 {
		font-size: 2.6rem;
		color: var(--accent);
	}

	.placeholder {
		font-size: 1.05rem;
		color: var(--accent-soft);
		letter-spacing: 0.02em;
	}
</style>
