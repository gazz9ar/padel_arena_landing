/**
 * Turns copy with `[label](href)` links, bare emails and `www.` domains into
 * safe HTML. Everything else is escaped.
 */
const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|([\w.+-]+@[\w.-]+\.\w+)|(www\.[\w.-]+\.\w+)/g;
const LINK_CLASS = 'text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand';

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function richText(text: string): string {
	let html = '';
	let last = 0;
	for (const m of text.matchAll(TOKEN)) {
		html += escape(text.slice(last, m.index));
		const [, label, href, email, domain] = m;
		if (label && href) {
			const external = /^https?:/.test(href);
			html += `<a href="${escape(href)}" class="${LINK_CLASS}"${external ? ' rel="noopener"' : ''}>${escape(label)}</a>`;
		} else if (email) {
			html += `<a href="mailto:${escape(email)}" class="${LINK_CLASS}">${escape(email)}</a>`;
		} else if (domain) {
			html += `<a href="https://${escape(domain)}" class="${LINK_CLASS}" rel="noopener noreferrer">${escape(domain)}</a>`;
		}
		last = m.index + m[0].length;
	}
	return html + escape(text.slice(last));
}

/** Plain text for structured data: `[label](href)` → `label`. */
export const stripLinks = (text: string) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
