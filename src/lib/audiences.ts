import type { ImageMetadata } from 'astro';
import { LINKS } from './links';
import type { IconName } from '../components/site/icons';
import playerPhoto from '../assets/landing/player-phone.jpg';
import coachPhoto from '../assets/landing/coach-phone.jpg';
import clubPhoto from '../assets/landing/club-owner.jpg';

export type Audience = 'players' | 'coaches' | 'clubs';

export const audiences: Audience[] = ['players', 'coaches', 'clubs'];

export interface AudienceConfig {
	/** Locale-less path of the audience landing page. */
	path: string;
	/** Accent used for eyebrows, highlighted headline words and icon rings. */
	accent: string;
	/** Which `common` string is the primary call to action. */
	ctaKey: 'startPlaying' | 'applyCoach' | 'registerClub';
	ctaHref: string;
	/** Hero footnote: web-app login for players/coaches, club portal for clubs. */
	heroNote: 'webApp' | 'clubPortal';
	photo: ImageMetadata;
	featureIcons: [IconName, IconName, IconName, IconName];
	notificationIcons: [IconName, IconName, IconName, IconName];
}

export const audienceConfig: Record<Audience, AudienceConfig> = {
	players: {
		path: '/',
		accent: '#00e296',
		ctaKey: 'startPlaying',
		ctaHref: LINKS.appLogin,
		heroNote: 'webApp',
		photo: playerPhoto,
		featureIcons: ['card', 'racket', 'chart', 'swap'],
		notificationIcons: ['chart', 'card', 'bolt', 'calendar'],
	},
	coaches: {
		path: '/coaching',
		accent: '#c9a8ff',
		ctaKey: 'applyCoach',
		ctaHref: LINKS.becomeCoach,
		heroNote: 'webApp',
		photo: coachPhoto,
		featureIcons: ['building', 'scale', 'users', 'racket'],
		notificationIcons: ['check', 'card', 'calendar', 'chart'],
	},
	clubs: {
		path: '/clubs',
		accent: '#6ec8f5',
		ctaKey: 'registerClub',
		ctaHref: LINKS.clubPortal,
		heroNote: 'clubPortal',
		photo: clubPhoto,
		featureIcons: ['chart', 'layout', 'userPlus', 'racket'],
		notificationIcons: ['checks', 'card', 'userPlus', 'search'],
	},
};
