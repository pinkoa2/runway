<script lang="ts">
	import { page } from '$app/state';
	import { lang, t } from '$lib/i18n';

	const ORIGIN = 'https://tingcellostudio.org';

	/** Page name, shown before the site name. Omit on the home page. */
	let {
		title,
		description,
		noindex = false,
	}: { title?: string; description?: string; noindex?: boolean } = $props();

	let fullTitle = $derived(title ? `${title} · ${$t.meta.site}` : $t.meta.site);
	let desc = $derived(description ?? $t.meta.description);
	let url = $derived(ORIGIN + page.url.pathname);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={desc} />
	{#if noindex}<meta name="robots" content="noindex" />{/if}
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={$t.meta.site} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={desc} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={$lang === 'zh' ? 'zh_TW' : 'en_US'} />
	<meta property="og:locale:alternate" content={$lang === 'zh' ? 'en_US' : 'zh_TW'} />
	<meta property="og:image" content="{ORIGIN}/og-image.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
