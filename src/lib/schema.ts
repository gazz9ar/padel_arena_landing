const SITE = 'https://padelxarena.com';
const APP_URL = 'https://app.padelxarena.com';

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: crumbs.map((crumb, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: crumb.name,
			item: new URL(crumb.path, SITE).href,
		})),
	};
}

export const organizationSchema = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	name: 'Padel Arena',
	url: SITE,
	logo: `${SITE}/assets/logo.webp`,
	sameAs: ['https://www.instagram.com/padel.x.arena/'],
};

export const webSiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: 'Padel Arena',
	url: SITE,
};

export const softwareApplicationSchema = {
	'@context': 'https://schema.org',
	'@type': 'SoftwareApplication',
	name: 'Padel Arena',
	applicationCategory: 'SportsApplication',
	operatingSystem: 'Web',
	url: APP_URL,
	description:
		'Progressive web app connecting padel players directly with independent coaches — book lessons, find partners, and track your progress.',
	offers: {
		'@type': 'Offer',
		price: '0',
		priceCurrency: 'EUR',
	},
};
