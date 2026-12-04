<script lang="ts">
	import { t } from '$lib/i18n';
</script>

<footer>
	<div class="inner">
		<p class="name">{$t.name}</p>
		<ul class="links">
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
			<li>
				<a href="mailto:tingcellostudio@gmail.com">
					<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
						<rect x="2" y="4" width="20" height="16" rx="2" />
						<polyline points="2,4 12,13 22,4" />
					</svg>
					tingcellostudio@gmail.com
				</a>
			</li>
		</ul>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--color-4);
		padding: 2.5rem 1.5rem;
		padding-bottom: max(2.5rem, env(safe-area-inset-bottom));
	}

	.inner {
		max-width: 860px;
		margin: 0 auto;
		display: grid;
		gap: 1rem;
	}

	.name {
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--accent);
	}

	.links {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.links a {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		color: var(--accent);
		text-decoration: none;
		font-size: 0.95rem;
		letter-spacing: 0.02em;
	}

	.links a:hover {
		text-decoration: underline;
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
		footer {
			padding: 2.5rem 3rem;
		}

		.inner {
			grid-template-columns: 1fr auto;
			align-items: center;
		}

		.links {
			flex-direction: row;
			gap: 1.75rem;
		}
	}

	@media print {
		footer {
			display: none;
		}
	}
</style>
