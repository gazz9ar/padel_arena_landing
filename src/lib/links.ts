/** Every outbound link the landing pages use, in one place. */

import type { Locale } from '../i18n/locales';

export const SITE_URL = 'https://padelxarena.com';
export const APP_URL = 'https://app.padelxarena.com';

/**
 * Until the public launch every CTA opens the matching form on the web app's
 * coming soon page and the store badges are hidden. Set to false at launch.
 */
export const COMING_SOON: boolean = true;

export const LINKS = {
	/** Player sign-up / log-in in the web app. */
	appLogin: `${APP_URL}/login`,
	/** Coach onboarding (asks to log in first when needed). */
	becomeCoach: `${APP_URL}/platform/become-coach`,
	/** Club Manager sign-up / log-in. Club Manager is web-only (PWA). */
	clubPortal: `${APP_URL}/club/login`,
	/** Android package id from capacitor.config.ts (com.padelxarena.app). */
	googlePlay:
		'https://play.google.com/store/apps/details?id=com.padelxarena.app',
	/**
	 * TODO: replace with the App Store listing URL
	 * (https://apps.apple.com/app/<slug>/id<number>) once it is known.
	 * Until then the badge sends iOS users to the web app.
	 */
	appStore: `${APP_URL}/login`,
	instagram: 'https://www.instagram.com/padelxarena_/',
	instagramHandle: '@padelxarena_',
} as const;

const ctaTargets = {
	players: { form: 'player', app: LINKS.appLogin },
	coaches: { form: 'coach', app: LINKS.becomeCoach },
	clubs: { form: 'club', app: LINKS.clubPortal },
} as const;

/** Where an audience's call to action leads, in the page's language. */
export function ctaUrl(audience: keyof typeof ctaTargets, locale: Locale): string {
	const { form, app } = ctaTargets[audience];
	return COMING_SOON ? `${APP_URL}/coming-soon/${form}?lang=${locale}` : app;
}
