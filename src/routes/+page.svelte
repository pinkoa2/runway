<script lang="ts">
	import { t } from '$lib/i18n';
	import Seo from '$lib/Seo.svelte';
	import Footer from '$lib/Footer.svelte';
	import { jsonLd, person } from '$lib/schema';
</script>

<Seo />

<svelte:head>
	{@html jsonLd(person)}
</svelte:head>

<main>
	<div class="photo-side">
		<picture>
			<source
				type="image/webp"
				srcset="/portrait-800.webp 800w, /portrait-1600.webp 1600w"
				sizes="(min-width: 768px) 50vw, 100vw"
			/>
			<img src="/portrait.jpg" alt={$t.portraitAlt} width="1600" height="2399" fetchpriority="high" />
		</picture>
	</div>

	<div class="bio-side">
		<!-- First screen: who she is, and the one thing most visitors came for.
		     Actions come before the bio so "Cello lessons" lands on a phone's first screen;
		     on desktop the bio is shown first (see the order rules below). -->
		<section class="hero">
			<h1 class="name">{$t.name}</h1>
			<p class="title">{$t.title}</p>

			<nav class="actions">
				<a href="/educator" class="btn btn-primary">{$t.homeLessons}</a>
				<div class="secondary">
					<a href="/about" class="btn">{$t.aboutMe}</a>
					<a href="/contact" class="btn">{$t.contactMe}</a>
				</div>
			</nav>

			<p class="intro">{$t.intro}</p>
		</section>

		<!-- Below the fold: a doorway into teaching. -->
		<section class="teaching" aria-labelledby="teaching-heading">
			<span class="strings" aria-hidden="true"></span>
			<h2 id="teaching-heading">{$t.edu.headline}</h2>
			<p class="teaching-body">{$t.edu.tagline} {$t.edu.lessonsIntro}</p>
			<a href="/educator" class="more">
				{$t.homeLessonsLink}
				<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
					<path d="M5 12h14M13 6l6 6-6 6" />
				</svg>
			</a>
		</section>

		<div class="end">
			<Footer />
		</div>
	</div>
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
	}

	/* --- Photo --- */
	/* Cap the photo on phones so the name peeks above the fold. */
	.photo-side {
		width: 100%;
		height: min(133.33vw, 72svh);
		overflow: hidden;
		flex-shrink: 0;
	}

	.photo-side picture {
		display: contents;
	}

	.photo-side img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center top;
		display: block;
	}

	/* --- Bio column --- */
	.bio-side {
		display: flex;
		flex-direction: column;
		padding: 2.25rem 1.5rem 1.5rem;
	}

	.hero,
	.teaching,
	.end {
		max-width: 580px;
		width: 100%;
		margin: 0 auto;
	}

	.hero {
		display: flex;
		flex-direction: column;
	}

	.name {
		font-size: clamp(2.75rem, 11vw, 3.25rem);
		line-height: 1;
		color: var(--accent);
	}

	.title {
		margin-top: 0.75rem;
		font-size: 0.95rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--accent-soft);
	}

	/* Wide tracking is for Latin caps; Chinese needs only a breath of it. */
	.title:lang(zh-Hant) {
		letter-spacing: 0.08em;
	}

	.intro {
		margin-top: 2.25rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--color-4);
		font-size: 1.05rem;
		line-height: 1.75;
		color: var(--text-soft);
		max-width: 34em;
	}

	.actions {
		margin-top: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.secondary {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.secondary .btn {
		padding-left: 1rem;
		padding-right: 1rem;
	}

	/* --- Teaching doorway --- */
	/* The strings mark the turn from who she is to how she teaches. */
	.teaching {
		margin-top: 4rem;
		display: flex;
		flex-direction: column;
	}

	.teaching .strings {
		margin-bottom: 2rem;
	}

	h2 {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 500;
		font-size: 2.1rem;
		line-height: 1.15;
		text-wrap: balance;
		color: var(--accent);
	}

	.teaching-body {
		margin-top: 0.9rem;
		font-size: 1.05rem;
		line-height: 1.7;
		color: var(--text-soft);
		max-width: 34em;
	}

	.more {
		margin-top: 1.25rem;
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		font-size: 1.05rem;
		letter-spacing: 0.04em;
		color: var(--accent);
		text-decoration: underline;
		text-decoration-color: var(--color-3);
		transition: text-decoration-color 0.2s;
	}

	.more:hover {
		text-decoration-color: var(--accent);
	}

	.more svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.more:hover svg {
		transform: translateX(3px);
	}

	@media (prefers-reduced-motion: reduce) {
		.more svg {
			transition: none;
		}
	}

	/* --- Desktop: photo pinned left, column scrolls from intro into teaching --- */
	@media (min-width: 768px) {
		main {
			flex-direction: row;
			align-items: flex-start;
			padding: 1.5rem 0 1.5rem 1.5rem;
		}

		.photo-side {
			width: 50%;
			height: calc(100dvh - 3rem);
			position: sticky;
			top: 1.5rem;
			border-radius: 12px;
		}

		.bio-side {
			width: 50%;
			padding: 0 3rem 2rem;
		}

		/* The intro owns the first screen, centred against the photo. */
		.hero {
			min-height: calc(100dvh - 3rem);
			justify-content: center;
			padding: 4rem 0;
		}

		.name {
			font-size: clamp(3.5rem, 5.6vw, 5.5rem);
		}

		.title {
			margin-top: 1rem;
			font-size: 1rem;
		}

		/* Desktop has room for the bio on the first screen, so it reads before the actions. */
		.intro {
			order: 1;
			margin-top: 1.75rem;
		}

		.actions {
			order: 2;
			margin-top: 2.25rem;
			flex-direction: row;
			flex-wrap: wrap;
			align-items: center;
		}

		.actions .btn-primary {
			padding-left: 2.25rem;
			padding-right: 2.25rem;
		}

		.secondary {
			display: flex;
		}

		.teaching {
			margin-top: 2rem;
		}

		h2 {
			font-size: 2.6rem;
		}
	}
</style>
