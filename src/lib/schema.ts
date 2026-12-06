import type { Locale } from '../i18n/locales';
import { localePath } from '../i18n/locales';
import type { Translations } from '../i18n/translations';
import type { Audience } from './audiences';
import { audienceConfig } from './audiences';
import { APP_URL, LINKS, SITE_URL } from './links';

const ORG_ID = `${SITE_URL}/#organization`;

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: crumbs.map((crumb, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: crumb.name,
			item: new URL(crumb.path, SITE_URL).href,
		})),
	};
}

export const organizationSchema = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	'@id': ORG_ID,
	name: 'Padel Arena',
	alternateName: 'Padel X Arena',
	url: SITE_URL,
	logo: `${SITE_URL}/assets/logo.webp`,
	sameAs: [LINKS.instagram],
};

export const webSiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: 'Padel Arena',
	url: SITE_URL,
	inLanguage: ['en', 'nl', 'es'],
	publisher: { '@id': ORG_ID },
};

/** JSON-LD for an audience landing page (players = home, coaches, clubs). */
export function landingSchema({ audience, locale, t }: { audience: Audience; locale: Locale; t: Translations }) {
	const pageUrl = new URL(localePath(locale, audienceConfig[audience].path), SITE_URL).href;
	const meta = t.meta[audience];

	const playersApp = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Padel Arena',
		applicationCategory: 'SportsApplication',
		operatingSystem: 'Web, iOS, Android',
		url: APP_URL,
		description: t.meta.players.description,
		inLanguage: locale,
		publisher: { '@id': ORG_ID },
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
	};

	if (audience === 'players') {
		return [organizationSchema, webSiteSchema, playersApp];
	}

	const crumbs = breadcrumbSchema([
		{ name: 'Padel Arena', path: localePath(locale, '/') },
		{ name: t.nav.audiences[audience], path: localePath(locale, audienceConfig[audience].path) },
	]);

	if (audience === 'coaches') {
		return [
			organizationSchema,
			crumbs,
			{
				'@context': 'https://schema.org',
				'@type': 'SoftwareApplication',
				name: 'Padel Arena for Coaches',
				applicationCategory: 'BusinessApplication',
				operatingSystem: 'Web, iOS, Android',
				url: pageUrl,
				description: meta.description,
				inLanguage: locale,
				publisher: { '@id': ORG_ID },
				offers: [
					{ '@type': 'Offer', name: 'Monthly', price: '10.00', priceCurrency: 'EUR' },
					{ '@type': 'Offer', name: '6 months', price: '45.00', priceCurrency: 'EUR' },
					{ '@type': 'Offer', name: 'Yearly', price: '75.00', priceCurrency: 'EUR' },
				],
			},
		];
	}

	return [
		organizationSchema,
		crumbs,
		{
			'@context': 'https://schema.org',
			'@type': 'WebApplication',
			name: 'Padel Arena Club Manager',
			applicationCategory: 'BusinessApplication',
			operatingSystem: 'Web',
			browserRequirements: 'Requires a modern web browser',
			url: pageUrl,
			description: meta.description,
			inLanguage: locale,
			publisher: { '@id': ORG_ID },
			offers: {
				'@type': 'Offer',
				price: '19.99',
				priceCurrency: 'EUR',
				description: 'Free to set up; subscription from €19.99 per month to go live.',
			},
		},
	];
}
