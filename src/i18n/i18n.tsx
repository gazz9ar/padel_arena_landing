import {
	createContext,
	useContext,
	useState,
	useCallback,
	type ReactNode,
} from 'react';
import en from './en.json';
import es from './es.json';
import nl from './nl.json';

export type Locale = 'en' | 'es' | 'nl';

const translations = { en, es, nl } as const;

export const localeLabels: Record<Locale, string> = {
	en: 'EN',
	es: 'ES',
	nl: 'NL',
};

export const localeFlagSrcs: Record<Locale, string> = {
	en: '/assets/flag-gb.svg',
	es: '/assets/flag-ar.svg',
	nl: '/assets/flag-nl.svg',
};

type Translations = typeof en;

interface I18nContextValue {
	locale: Locale;
	setLocale: (locale: Locale) => void;
	t: Translations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLocale(): Locale {
	if (typeof window === 'undefined') return 'en';
	const stored = localStorage.getItem('padel-arena-lang');
	if (stored && stored in translations) return stored as Locale;

	const browserLang = navigator.language.toLowerCase();
	if (browserLang.startsWith('es')) return 'es';
	if (browserLang.startsWith('nl')) return 'nl';
	return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
	const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

	const setLocale = useCallback((newLocale: Locale) => {
		setLocaleState(newLocale);
		localStorage.setItem('padel-arena-lang', newLocale);
		document.documentElement.lang = newLocale === 'es' ? 'es-AR' : newLocale;
	}, []);

	const t = translations[locale];

	return (
		<I18nContext.Provider value={{ locale, setLocale, t }}>
			{children}
		</I18nContext.Provider>
	);
}

export function useI18n() {
	const ctx = useContext(I18nContext);
	if (!ctx) throw new Error('useI18n must be used within I18nProvider');
	return ctx;
}
