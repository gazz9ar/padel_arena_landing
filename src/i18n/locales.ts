/** Client-safe locale helpers — this module must never import the JSON tables. */

export type Locale = 'en' | 'es' | 'nl';

export const locales: Locale[] = ['en', 'nl', 'es'];

export const localeLabels: Record<Locale, string> = {
	en: 'EN',
	es: 'ES',
	nl: 'NL',
};

export const localeNames: Record<Locale, string> = {
	en: 'EN (English)',
	es: 'ES (Español)',
	nl: 'NL (Nederlands)',
};

/**
 * Prefix a site-internal path with the locale segment ('/faq' → '/nl/faq').
 * The default locale lives at the root. Hash-only home anchors are supported
 * ('/#features' → '/nl/#features').
 */
export function localePath(locale: Locale, path: string): string {
	if (locale === 'en') return path;
	if (path === '/') return `/${locale}`;
	if (path.startsWith('/#')) return `/${locale}/${path.slice(1)}`;
	return `/${locale}${path}`;
}
