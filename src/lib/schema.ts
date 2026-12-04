// Structured data (schema.org JSON-LD) so search engines understand who the site is about.
// Only facts already stated on the site — add location, languages, etc. once confirmed.

const ORIGIN = 'https://tingcellostudio.org';

export const person = {
	'@type': 'Person',
	'@id': `${ORIGIN}/#person`,
	name: 'Ting-Chen Chen',
	alternateName: '陳婷辰',
	jobTitle: 'Cellist',
	description: 'Cellist and interdisciplinary artist: solo and chamber performance, studio recording, cross-genre collaboration, and cello teaching.',
	url: ORIGIN,
	image: `${ORIGIN}/portrait.jpg`,
	email: 'mailto:tingcellostudio@gmail.com',
	sameAs: ['https://instagram.com/tingzhen0518'],
};

export const lessons = {
	'@type': 'Service',
	name: 'Cello lessons',
	serviceType: 'Cello lessons',
	description: 'Private cello lessons for all levels (beginners, advanced students, and adults), remote or in person, plus cello ensembles.',
	url: `${ORIGIN}/educator`,
	provider: { '@id': `${ORIGIN}/#person` },
};

/** Serialize for {@html} inside <svelte:head>; escapes `<` so content can't close the tag. */
export function jsonLd(...nodes: object[]) {
	const data = { '@context': 'https://schema.org', '@graph': nodes };
	return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</` + `script>`;
}
