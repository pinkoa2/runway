<script lang="ts">
	import { t } from '$lib/i18n';
	import Seo from '$lib/Seo.svelte';
	import Footer from '$lib/Footer.svelte';
	import { jsonLd, person, lessons } from '$lib/schema';

	// Index of the open core-value card; only one open at a time.
	let open = $state<number | null>(null);

	function toggle(i: number) {
		open = open === i ? null : i;
	}
</script>

<Seo title={$t.meta.educator} description={$t.meta.educatorDescription} />

<svelte:head>
	{@html jsonLd(person, lessons)}
</svelte:head>

<main>
	<!-- Philosophy -->
	<section class="hero">
		<h1>{$t.edu.headline}</h1>
		<span class="strings" aria-hidden="true"></span>
		<p class="tagline">{$t.edu.tagline}</p>
		<a href="/contact?topic=lessons" class="ask">
			{$t.edu.heroLink}
			<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
				<path d="M5 12h14M13 6l6 6-6 6" />
			</svg>
		</a>
	</section>

	<!-- Core values: short on the card, tap to reveal long -->
	<section>
		<h2>{$t.edu.valuesHeading}</h2>
		<div class="values">
			<!-- The title is the disclosure button (its hit area stretches over the card);
			     the long text is a separate region, hidden from everyone while closed. -->
			{#each $t.edu.values as v, i}
				<article class="card" class:open={open === i}>
					<h3>
						<button onclick={() => toggle(i)} aria-expanded={open === i} aria-controls="value-{i}">
							{v.title}
							<span class="chevron" aria-hidden="true"></span>
						</button>
					</h3>
					<p class="card-short">{v.short}</p>
					<div class="card-long" id="value-{i}">
						<p class="card-long-inner">{v.long}</p>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- Lessons -->
	<section>
		<h2>{$t.edu.lessonsHeading}</h2>
		<p class="lessons-intro">{$t.edu.lessonsIntro}</p>
		<div class="lessons">
			{#each $t.edu.lessons as l}
				<article class="lesson">
					<h3>{l.title}</h3>
					<p class="level">{l.level}</p>
					<p class="lead">{l.lead}</p>
					<ul>
						{#each l.items as item}
							<li>{item}</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<!-- CTA -->
	<section class="cta">
		<h2>{$t.edu.ctaHeading}</h2>
		<p>{$t.edu.ctaBody}</p>
		<a href="/contact?topic=lessons" class="btn btn-primary">{$t.edu.ctaButton}</a>
	</section>

	<!-- The CTA already invites contact, so the footer skips its sign-off here. -->
	<Footer signoff={false} />
</main>

<style>
	main {
		max-width: 640px;
		margin: 0 auto;
		padding: 7rem 1.5rem 0;
		display: flex;
		flex-direction: column;
		gap: 4rem;
		/* main's gap already spaces the footer. */
		--footer-gap: 0;
	}

	section {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	/* Section headings share the display voice of the page title. */
	h2 {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 500;
		font-size: 2rem;
		line-height: 1.15;
		color: var(--accent);
	}

	h3 {
		font-family: var(--font-display);
		font-weight: 600;
		line-height: 1.2;
		color: var(--accent);
	}

	/* --- Hero --- */
	.hero {
		gap: 1.25rem;
	}

	h1 {
		font-size: 2.6rem;
		color: var(--accent);
	}

	.tagline {
		font-size: 1.1rem;
		line-height: 1.7;
		color: var(--text-soft);
	}

	.ask {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		font-size: 1.05rem;
		letter-spacing: 0.03em;
		color: var(--accent);
		text-decoration: underline;
		text-decoration-color: var(--color-3);
		transition: text-decoration-color 0.2s;
	}

	.ask:hover {
		text-decoration-color: var(--accent);
	}

	.ask svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.ask:hover svg {
		transform: translateX(3px);
	}

	/* --- Core values --- */
	.values {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.5rem;
		background: var(--surface);
		border: 1px solid var(--color-3);
		border-radius: 16px;
		transition: border-color 0.2s, box-shadow 0.2s;
	}

	.card:hover,
	.card.open {
		border-color: var(--color-1);
		box-shadow: var(--shadow);
	}

	.card h3 {
		font-size: 1.5rem;
	}

	.card button {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		width: 100%;
		padding: 0;
		border: none;
		background: none;
		font: inherit;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}

	/* Stretch the button's hit area over the whole card. */
	.card button::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: 16px;
	}

	.card button:focus-visible {
		outline: none;
	}

	.card:has(button:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}

	.chevron {
		flex-shrink: 0;
		width: 0.55rem;
		height: 0.55rem;
		border-right: 1.5px solid var(--color-1);
		border-bottom: 1.5px solid var(--color-1);
		transform: translateY(-0.2rem) rotate(45deg);
		transition: transform 0.3s;
		margin-right: 0.2rem;
	}

	.open .chevron {
		transform: translateY(0.1rem) rotate(-135deg);
	}

	.card-short {
		font-size: 1rem;
		line-height: 1.6;
		color: var(--text-soft);
	}

	/* Expand via grid-rows so height animates without JS measuring.
	   visibility (delayed on close) keeps collapsed text out of the accessibility tree. */
	.card-long {
		display: grid;
		grid-template-rows: 0fr;
		visibility: hidden;
		transition:
			grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1),
			visibility 0s 0.35s;
	}

	.open .card-long {
		grid-template-rows: 1fr;
		visibility: visible;
		transition: grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.card-long-inner {
		overflow: hidden;
		min-height: 0;
		font-size: 1rem;
		line-height: 1.7;
		color: var(--text-soft);
	}

	.open .card-long-inner {
		padding-top: 0.75rem;
		margin-top: 0.5rem;
		border-top: 1px solid var(--color-4);
	}

	/* --- Lessons --- */
	.lessons-intro {
		font-size: 1.1rem;
		line-height: 1.6;
		color: var(--text-soft);
	}

	.lessons {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2.5rem;
	}

	.lesson {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.lesson h3 {
		font-size: 1.65rem;
	}

	.level {
		font-size: 0.9rem;
		letter-spacing: 0.05em;
		color: var(--accent-soft);
	}

	.lead {
		font-size: 1rem;
		line-height: 1.6;
		color: var(--text-soft);
		margin-top: 0.5rem;
	}

	.lesson ul {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		margin-top: 0.25rem;
	}

	.lesson li {
		padding-left: 1.4rem;
		position: relative;
		font-size: 1rem;
		line-height: 1.6;
		color: var(--text-soft);
	}

	/* Small tinted note glyphs as bullets, cycling through four shapes (a deliberate
	   client choice, kept over the craft floor's no-Unicode-icons default). */
	.lesson li::before {
		content: '♪';
		position: absolute;
		left: 0;
		top: 0;
		font-size: 0.9em;
		color: var(--accent-soft);
	}

	.lesson li:nth-child(4n + 2)::before {
		content: '♫';
	}

	.lesson li:nth-child(4n + 3)::before {
		content: '♩';
	}

	.lesson li:nth-child(4n + 4)::before {
		content: '♬';
	}

	/* --- CTA --- */
	.cta {
		align-items: flex-start;
		gap: 0.75rem;
		padding-top: 2.5rem;
		border-top: 1px solid var(--color-4);
	}

	.cta p {
		font-size: 1rem;
		line-height: 1.6;
		color: var(--text-soft);
	}

	.cta .btn {
		margin-top: 0.75rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.card-long,
		.open .card-long,
		.chevron,
		.ask svg {
			transition: none;
		}
	}

	/* --- Desktop --- */
	@media (min-width: 768px) {
		main {
			max-width: 860px;
			padding: 9rem 3rem 0;
			gap: 5rem;
		}

		h1 {
			font-size: 3.6rem;
		}

		h2 {
			font-size: 2.4rem;
		}

		.tagline {
			font-size: 1.25rem;
			max-width: 36rem;
		}

		.values {
			grid-template-columns: 1fr 1fr;
			gap: 1.25rem;
			align-items: start;
		}

		.card {
			padding: 2rem;
		}

		.lessons-intro {
			font-size: 1.2rem;
		}

		.lessons {
			grid-template-columns: 1fr 1fr;
			gap: 3rem;
			margin-top: 0.5rem;
		}
	}
</style>
