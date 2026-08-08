import { createContext, useContext, type ReactNode } from 'react';
import en from './en.json';
import es from './es.json';
import nl from './nl.json';

export type Locale = 'en' | 'es' | 'nl';

const translations = { en, es, nl } as const;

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

export type Translations = typeof en;

/** Translation table for a locale — usable from React and .astro frontmatter. */
export function getT(locale: Locale): Translations {
	return translations[locale] as Translations;
}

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

interface I18nContextValue {
	locale: Locale;
	t: Translations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * Locale is fixed per route (one build per locale) — switching languages is a
 * plain navigation, so there is no client state, storage, or head mutation.
 */
export function I18nProvider({
	locale,
	children,
}: {
	locale: Locale;
	children: ReactNode;
}) {
	return (
		<I18nContext.Provider value={{ locale, t: getT(locale) }}>
			{children}
		</I18nContext.Provider>
	);
}

export function useI18n() {
	const ctx = useContext(I18nContext);
	if (!ctx) throw new Error('useI18n must be used within I18nProvider');
	return ctx;
}
