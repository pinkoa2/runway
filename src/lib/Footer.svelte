<!--
	Rendered by each page as the last child of its content column, so it lines up
	with the text above it (on the desktop home page, the right-hand column).
	Pages whose own ending already invites contact pass signoff={false}.
-->
<script lang="ts">
	import { t } from '$lib/i18n';

	let { signoff = true }: { signoff?: boolean } = $props();
</script>

<!-- Pages place this inside <main>, where <footer> loses its implicit landmark; keep it explicit. -->
<!-- svelte-ignore a11y_no_redundant_roles -->
<footer role="contentinfo">
	<span class="strings" aria-hidden="true"></span>
	{#if signoff}
		<p class="signoff"><a href="/contact">{$t.footerSignoff}</a></p>
	{/if}
	<ul class="links">
		<li>
			<a href="mailto:tingcellostudio@gmail.com">
				<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
					<rect x="2" y="4" width="20" height="16" rx="2" />
					<polyline points="2,4 12,13 22,4" />
				</svg>
				tingcellostudio@gmail.com
			</a>
		</li>
		<li>
			<a href="https://instagram.com/tingzhen0518" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
					<rect x="2" y="2" width="20" height="20" rx="5" />
					<circle cx="12" cy="12" r="4" />
					<circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
				</svg>
				@tingzhen0518
			</a>
		</li>
	</ul>
</footer>

<style>
	footer {
		/* Parents that already space their children set --footer-gap: 0. */
		margin-top: var(--footer-gap, 4.5rem);
		padding-bottom: max(1rem, env(safe-area-inset-bottom));
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.signoff {
		margin-top: 1.5rem;
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 500;
		font-size: 1.9rem;
		line-height: 1.15;
		text-wrap: balance;
	}

	.signoff a {
		color: var(--accent);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.18em;
		transition: text-decoration-color 0.2s;
	}

	.signoff a:hover {
		text-decoration-color: var(--color-2);
	}

	.links {
		list-style: none;
		margin-top: 1rem;
		display: flex;
		flex-direction: column;
	}

	.links a {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		color: var(--accent-soft);
		text-decoration: underline;
		text-decoration-color: transparent;
		font-size: 0.95rem;
		letter-spacing: 0.02em;
		overflow-wrap: anywhere;
		transition: color 0.2s, text-decoration-color 0.2s;
	}

	.links a:hover {
		color: var(--accent);
		text-decoration-color: var(--color-2);
	}

	.links svg {
		flex-shrink: 0;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	@media (min-width: 768px) {
		.signoff {
			font-size: 2.2rem;
		}

		.links {
			flex-direction: row;
			flex-wrap: wrap;
			column-gap: 1.75rem;
		}
	}

	@media print {
		footer {
			display: none;
		}
	}
</style>
