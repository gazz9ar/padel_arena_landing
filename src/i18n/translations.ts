/**
 * Server-side translation tables. Imported by .astro frontmatter only —
 * components receive the slice they need as a serialized island prop, so the
 * JSON tables never reach the client bundle. Client code may import the
 * `Translations` type (type-only imports are erased at build).
 */
import en from './en.json';
import es from './es.json';
import nl from './nl.json';
import type { Locale } from './locales';

const translations = { en, es, nl } as const;

export type Translations = typeof en;

export function getT(locale: Locale): Translations {
	return translations[locale] as Translations;
}
