/**
 * 24×24 icon paths (stroke icons unless listed in FILLED). Kept as data so
 * every icon renders as inline SVG with no extra request and no JS.
 */
export const ICONS = {
	card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18"/>',
	racket:
		'<path d="M9.2 12.6a5.6 5.6 0 1 1 2.2 2.2L5.5 20.7a1.4 1.4 0 0 1-2-2z" fill="currentColor" stroke="none"/><circle cx="20" cy="4.5" r="2" fill="currentColor" stroke="none"/>',
	chart: '<path d="M4 20V10"/><path d="M9 20V6"/><path d="M14 20v-8"/><path d="M19 20V4"/><path d="M3 15l6-5 5 4 7-7"/>',
	swap: '<path d="M4 8h14"/><path d="M15 5l3 3-3 3"/><path d="M20 16H6"/><path d="M9 13l-3 3 3 3"/>',
	users:
		'<circle cx="12" cy="8" r="3"/><path d="M6 20v-1a6 6 0 0 1 12 0v1"/><circle cx="5" cy="10" r="2"/><path d="M1.5 19a4 4 0 0 1 4.5-4"/><circle cx="19" cy="10" r="2"/><path d="M22.5 19a4 4 0 0 0-4.5-4"/>',
	shield: '<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
	cap: '<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>',
	pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
	check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
	checks: '<path d="M2 12.5l4 4L15 7.5"/><path d="M11 15.5l1 1L21 7.5"/>',
	building:
		'<path d="M3 21V10l6-4v15"/><path d="M9 21V4l12 4v13"/><path d="M13 10h4M13 14h4M13 18h4"/><path d="M1 21h22"/>',
	scale:
		'<path d="M12 4v16"/><path d="M7 20h10"/><path d="M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0L5 7z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>',
	calendar:
		'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><rect x="7" y="13" width="4" height="4" rx="0.5"/>',
	bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
	userPlus: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a7 7 0 0 1 14 0v1"/><path d="M19 8v6M16 11h6"/>',
	layout: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 9v11"/>',
	search: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/>',
	apple:
		'<path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3-2.5.9-1.4 1.3-2.8 1.3-2.8-.1 0-2.6-1-2.6-4zM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 2.9 1.1.1 2.2-.6 2.9-1.4z"/>',
	play: '<path d="M5 3.5v17l15-8.5-15-8.5z"/>',
	menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
	close: '<path d="M6 6l12 12M18 6L6 18"/>',
	instagram:
		'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
	arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
	chevronDown: '<path d="M6 9l6 6 6-6"/>',
} as const;

export type IconName = keyof typeof ICONS;

/** Icons drawn as solid shapes rather than strokes. */
export const FILLED: ReadonlySet<IconName> = new Set<IconName>(['apple']);
