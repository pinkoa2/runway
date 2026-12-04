<script lang="ts">
	import '../app.css';
	import { onMount, tick } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.svg';
	import { lang, t, initLang } from '$lib/i18n';

	let { children } = $props();

	const HINT_KEY = 'menuHinted';

	let menuOpen = $state(false);
	// Hidden until mount so returning visitors never see it flash in.
	let showHint = $state(false);
	let menuBtn: HTMLButtonElement;
	let scrollY = $state(0);
	// The doodle would sit on top of scrolling text, so it only shows at the top of the page.
	let scrolled = $derived(scrollY > 8);
	// The hint only belongs at the top of real pages, not on the QR card or an error.
	let hintHere = $derived(!scrolled && !page.error && page.url.pathname !== '/qr');
	const linkEls: HTMLAnchorElement[] = [];

	const links = [
		{ href: '/', key: 'home' },
		{ href: '/about', key: 'aboutMe' },
		{ href: '/educator', key: 'educator' },
		{ href: '/contact', key: 'contactMe' },
	] as const;

	// Share the site via the native share sheet; fall back to copying the link.
	let copied = $state(false);
	async function share() {
		const url = 'https://tingcellostudio.org';
		if (navigator.share) {
			try {
				await navigator.share({ title: $t.meta.site, url });
			} catch {
				/* dismissed */
			}
			return;
		}
		// navigator.share / navigator.clipboard only exist on secure (HTTPS) pages;
		// fall back to the legacy copy command so the button never silently does nothing.
		let ok = false;
		try {
			await navigator.clipboard.writeText(url);
			ok = true;
		} catch {
			ok = legacyCopy(url);
		}
		if (ok) {
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} else {
			window.prompt('', url);
		}
	}

	function legacyCopy(text: string) {
		const ta = document.createElement('textarea');
		ta.value = text;
		ta.setAttribute('readonly', '');
		ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
		document.body.appendChild(ta);
		ta.select();
		ta.setSelectionRange(0, text.length);
		let ok = false;
		try {
			ok = document.execCommand('copy');
		} catch {
			/* unsupported */
		}
		ta.remove();
		return ok;
	}

	onMount(() => {
		const stop = initLang();
		try {
			showHint = !localStorage.getItem(HINT_KEY);
		} catch {
			showHint = true;
		}
		return stop;
	});

	function dismissHint() {
		if (!showHint) return;
		showHint = false;
		try {
			localStorage.setItem(HINT_KEY, '1');
		} catch {
			/* ignore */
		}
	}

	async function toggleMenu() {
		dismissHint();
		menuOpen = !menuOpen;
		if (menuOpen) {
			await tick();
			linkEls[0]?.focus();
		}
	}

	function closeMenu({ restoreFocus = true } = {}) {
		if (!menuOpen) return;
		menuOpen = false;
		if (restoreFocus) menuBtn?.focus();
	}

	// Following a menu link closes the menu; focus moves with the new page.
	afterNavigate(() => closeMenu({ restoreFocus: false }));

	$effect(() => {
		document.documentElement.lang = $lang === 'zh' ? 'zh-Hant' : 'en';
	});

	// Lock page scroll behind the open menu.
	$effect(() => {
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});
</script>

<svelte:window
	bind:scrollY
	onkeydown={(e) => {
		if (e.key === 'Escape') closeMenu();
	}}
/>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#dfe8ee" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Noto+Serif+TC:wght@400;700&display=swap" rel="stylesheet" />
</svelte:head>

<header>
	<!-- Named by its visible text, in its own language, so voice control can say what it sees. -->
	<button class="pill lang-toggle" onclick={() => lang.update((l) => (l === 'en' ? 'zh' : 'en'))}>
		{#if $lang === 'en'}<span lang="zh-Hant">中文</span>{:else}<span lang="en">English</span>{/if}
	</button>

	<div class="menu-wrap">
		{#if showHint && hintHere && !menuOpen}
			<div class="doodle" aria-hidden="true">
				<span class="doodle-text">{$t.doodle}</span>
				<svg width="70" height="45" viewBox="0 0 55 35" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M 2 20 C 10 4 20 30 30 18 C 40 6 44 24 50 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
					<path d="M 44 12 L 51 18 L 44 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</div>
		{/if}
		<button
			bind:this={menuBtn}
			class="pill menu-btn"
			class:open={menuOpen}
			onclick={toggleMenu}
			aria-label={menuOpen ? $t.menuClose : $t.menuOpen}
			aria-expanded={menuOpen}
			aria-controls="site-menu"
		>
			<svg class="burger" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
				<path class="bar top" d="M1 1h18" />
				<path class="bar mid" d="M1 7h18" />
				<path class="bar bot" d="M1 13h18" />
			</svg>
		</button>
	</div>
</header>

{#if menuOpen}
	<!-- Backdrop click closes; links and Escape are the keyboard paths. -->
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div
		class="menu-overlay"
		onclick={(e) => {
			if (e.target === e.currentTarget) closeMenu();
		}}
	>
		<nav id="site-menu">
			{#each links as l, i}
				<a
					bind:this={linkEls[i]}
					href={l.href}
					aria-current={page.url.pathname === l.href ? 'page' : undefined}
					style="--i: {i}">{$t[l.key]}</a
				>
			{/each}
			<button class="share" onclick={share} style="--i: {links.length}">
				<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
					<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
				</svg>
				<span aria-live="polite">{copied ? $t.linkCopied : $t.share}</span>
			</button>
		</nav>
	</div>
{/if}

<!-- Page content is inert while the menu is open, which also keeps Tab inside header + menu. -->
<!-- Each page renders its own <Footer /> inside its content column. -->
<div class="page" inert={menuOpen}>
	{@render children()}
</div>

<style>
	.page {
		display: contents;
	}

	header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		padding: 1rem 1.25rem;
		padding-top: max(1rem, env(safe-area-inset-top));
		z-index: 100;
		display: flex;
		justify-content: space-between;
		align-items: center;
		/* Only the buttons take taps; the empty band between them lets touches reach the page. */
		pointer-events: none;
	}

	header > * {
		pointer-events: auto;
	}

	.menu-wrap {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.doodle {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--accent);
		/* Soft light halo so the hand-drawn hint stays legible over photos. */
		filter: drop-shadow(0 0 2px color-mix(in srgb, var(--color-5) 95%, transparent)) drop-shadow(0 0 6px color-mix(in srgb, var(--color-5) 80%, transparent));
		animation: doodle-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
	}

	@keyframes doodle-in {
		from {
			opacity: 0;
			transform: translateX(-6px);
		}
	}

	.doodle-text {
		font-family: 'Caveat', 'Noto Serif TC', cursive;
		font-size: 1.5rem;
		line-height: 1;
		transform: rotate(-5deg);
		display: inline-block;
		font-weight: 600;
	}

	.pill {
		/* Translucent fill so the buttons stay legible over photos. */
		background: var(--glass);
		backdrop-filter: blur(6px);
		-webkit-backdrop-filter: blur(6px);
		border: 1.5px solid var(--color-3);
		border-radius: 999px;
		min-height: 44px;
		min-width: 44px;
		padding: 0 1.2rem;
		font-family: inherit;
		font-size: 1rem;
		cursor: pointer;
		letter-spacing: 0.05em;
		color: var(--accent);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		transition: background 0.2s, border-color 0.2s;
	}

	.pill:hover {
		background: var(--color-4);
		border-color: var(--color-2);
	}

	.pill:focus-visible {
		border-radius: 999px;
	}

	/* Hamburger → X, drawn so it shares the stroke weight of the other icons. */
	.burger {
		overflow: visible;
	}

	.bar {
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		transform-origin: 10px 7px;
		transition:
			transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
			opacity 0.2s;
	}

	.open .top {
		transform: translateY(6px) rotate(45deg);
	}

	.open .mid {
		opacity: 0;
	}

	.open .bot {
		transform: translateY(-6px) rotate(-45deg);
	}

	.menu-overlay {
		position: fixed;
		inset: 0;
		z-index: 99;
		background: color-mix(in srgb, var(--color-5) 97%, transparent);
		display: flex;
		align-items: center;
		justify-content: center;
		animation: overlay-in 0.3s ease-out both;
	}

	@keyframes overlay-in {
		from {
			opacity: 0;
		}
	}

	.menu-overlay nav {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.25rem;
	}

	.menu-overlay a {
		font-size: 1.8rem;
		padding: 0.4rem 1rem;
		text-decoration: none;
		letter-spacing: 0.05em;
		color: var(--accent);
		animation: link-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
		animation-delay: calc(60ms + var(--i) * 40ms);
	}

	@keyframes link-in {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
	}

	.share {
		margin-top: 1.25rem;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 44px;
		padding: 0 1.4rem;
		border: 1.5px solid var(--color-3);
		border-radius: 999px;
		background: none;
		font-family: inherit;
		font-size: 1rem;
		letter-spacing: 0.05em;
		color: var(--accent-soft);
		cursor: pointer;
		transition: background 0.2s, border-color 0.2s;
		animation: link-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
		animation-delay: calc(60ms + var(--i) * 40ms);
	}

	.share:hover {
		background: var(--color-4);
		border-color: var(--color-2);
	}

	.share:focus-visible {
		border-radius: 999px;
	}

	.share svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.menu-overlay a:hover {
		text-decoration: underline;
		text-decoration-color: var(--color-2);
	}

	/* Where you are: a short rule under the current page. */
	.menu-overlay a[aria-current='page'] {
		text-decoration: underline;
		text-decoration-color: var(--color-1);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 0.35em;
	}

	@media (prefers-reduced-motion: reduce) {
		.doodle,
		.menu-overlay,
		.menu-overlay a,
		.share {
			animation: none;
		}

		.bar {
			transition: none;
		}
	}
</style>
