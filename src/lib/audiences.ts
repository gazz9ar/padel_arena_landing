import type { ImageMetadata } from 'astro';
import { LINKS } from './links';
import type { IconName } from '../components/site/icons';
import playerPhoto from '../assets/landing/player-bench.jpg';
import coachPhoto from '../assets/landing/coach-court.jpg';
import clubPhoto from '../assets/landing/club-owner-laptop.jpg';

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
	photo: ImageMetadata;
	/** Extra crop from `sm` up, where the notification cards overlap the photo. */
	photoClass?: string;
	featureIcons: [IconName, IconName, IconName, IconName];
	notificationIcons: [IconName, IconName, IconName, IconName];
	/** Muted accent the Figma frames use for notification-card icons. */
	notificationColor: string;
}

export const audienceConfig: Record<Audience, AudienceConfig> = {
	players: {
		path: '/',
		accent: '#00e296',
		ctaKey: 'startPlaying',
		ctaHref: LINKS.appLogin,
		photo: playerPhoto,
		featureIcons: ['card', 'racket', 'chart', 'swap'],
		notificationIcons: ['chart', 'card', 'bolt', 'calendar'],
		notificationColor: '#196453',
	},
	coaches: {
		path: '/coaching',
		accent: '#c9a8ff',
		ctaKey: 'applyCoach',
		ctaHref: LINKS.becomeCoach,
		photo: coachPhoto,
		featureIcons: ['building', 'chart', 'users', 'racket'],
		notificationIcons: ['done', 'card', 'calendarRight', 'chart'],
		notificationColor: 'rgb(216 185 255 / 0.5)',
	},
	clubs: {
		path: '/clubs',
		accent: '#6ec8f5',
		ctaKey: 'registerClub',
		ctaHref: LINKS.clubPortal,
		photo: clubPhoto,
		// Zooming from the left edge moves the owner's face clear of the cards.
		photoClass: 'sm:origin-[0%_64%] sm:scale-[1.3]',
		featureIcons: ['chart', 'layout', 'userPlus', 'racket'],
		notificationIcons: ['checks', 'card', 'userPlus', 'equipment'],
		notificationColor: '#004c69',
	},
};
