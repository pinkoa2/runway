<!--
	Not linked from the menu: Ting-Chen opens /qr on her phone (or prints it)
	so people she meets in person can scan their way to the site.
-->
<script lang="ts">
	import { t } from '$lib/i18n';
	import Seo from '$lib/Seo.svelte';
</script>

<Seo title={$t.meta.qr} noindex />

<main>
	<div class="card">
		<h1 class="name">{$t.name}</h1>
		<p class="tagline">{$t.qrTagline}</p>
		<img src="/qr-code.svg" alt={$t.qrAlt} width="280" height="280" />
		<p class="url">tingcellostudio.org</p>
		<p class="hint">{$t.scanToVisit}</p>
	</div>

	<button class="print" onclick={() => window.print()}>
		<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
			<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />
		</svg>
		{$t.qrPrint}
	</button>
</main>

<style>
	main {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2rem;
		padding: 5rem 1.5rem 2rem;
	}

	.card {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 2rem 2rem 1.75rem;
		background: var(--surface);
		border: 1px solid var(--color-3);
		border-radius: 16px;
	}

	/* Same display face as the name on every other page. */
	.name {
		font-size: 2.1rem;
		color: var(--accent);
	}

	.tagline {
		margin-top: 0.35rem;
		font-size: 0.85rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--accent-soft);
	}

	.tagline:lang(zh-Hant) {
		letter-spacing: 0.06em;
	}

	img {
		display: block;
		width: min(64vw, 260px);
		height: auto;
		margin: 1.5rem 0 1rem;
	}

	.url {
		font-size: 1.05rem;
		letter-spacing: 0.04em;
		color: var(--accent);
	}

	.hint {
		margin-top: 0.25rem;
		font-size: 0.9rem;
		color: var(--text-soft);
	}

	.print {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		padding: 0 1.5rem;
		border: 1.5px solid var(--color-3);
		border-radius: 999px;
		background: none;
		font-family: inherit;
		font-size: 1rem;
		letter-spacing: 0.05em;
		color: var(--accent);
		cursor: pointer;
		transition: background 0.2s, border-color 0.2s;
	}

	.print:hover {
		background: var(--color-4);
		border-color: var(--color-2);
	}

	.print:focus-visible {
		border-radius: 999px;
	}

	.print svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	/* Print: just the card, centred on a white page. */
	@media print {
		:global(header),
		.print {
			display: none !important;
		}

		:global(html),
		:global(body) {
			background: #fff !important;
		}

		main {
			min-height: auto;
			padding: 3cm 0 0;
		}

		.card {
			box-shadow: none;
			padding: 1.5cm 2cm;
			print-color-adjust: exact;
			-webkit-print-color-adjust: exact;
		}

		img {
			width: 7cm;
		}
	}
</style>
