import {
	legalDocuments,
	type LegalBlock,
	type LegalDocumentKey,
} from '@/data/legal';
import type { Locale } from '@/i18n/locales';
import type { Translations } from '@/i18n/translations';

// Emails and bare domains inside the legal copy become links.
const LINK_SOURCE = '[\\w.+-]+@[\\w.-]+\\.\\w+|www\\.[\\w.-]+\\.\\w+';
const LINK_SPLIT = new RegExp(`(${LINK_SOURCE})`, 'g');
const LINK_MATCH = new RegExp(`^(?:${LINK_SOURCE})$`);

interface LegalProps {
	doc: LegalDocumentKey;
	locale: Locale;
	t: Translations['legal'];
	labels: { privacy: string; terms: string };
}

function linkify(text: string) {
	return text.split(LINK_SPLIT).map((part, index) => {
		if (!LINK_MATCH.test(part)) return part;
		const href = part.includes('@')
			? `mailto:${part}`
			: `https://${part}`;
		return (
			<a
				key={index}
				href={href}
				className="text-[#00ffaa] underline decoration-[#00ffaa]/40 underline-offset-4 transition-colors hover:decoration-[#00ffaa]"
				{...(part.includes('@')
					? {}
					: { target: '_blank', rel: 'noopener noreferrer' })}
			>
				{part}
			</a>
		);
	});
}

function Block({ block }: { block: LegalBlock }) {
	if (block.type === 'subheading') {
		return (
			<h3 className="mt-8 mb-3 text-lg font-semibold text-white">
				{block.text}
			</h3>
		);
	}

	if (block.type === 'list') {
		return (
			<ul className="mb-5 space-y-3">
				{block.items.map((item, index) => (
					<li
						key={index}
						className="relative pl-6 text-base leading-relaxed text-gray-400"
					>
						<span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-[#00ffaa]" />
						{linkify(item)}
					</li>
				))}
			</ul>
		);
	}

	return (
		<p className="mb-5 text-base leading-relaxed text-gray-400">
			{linkify(block.text)}
		</p>
	);
}

// Server-rendered only (no client directive): legal text ships as pure HTML —
// no scroll-reveal animations, so the document JS never reaches the client.
export default function Legal({ doc, locale, t, labels }: LegalProps) {
	const legalDoc = legalDocuments[doc];
	const other = doc === 'privacy' ? 'terms' : 'privacy';

	return (
		<>
			{/* Hero */}
			<section className="relative overflow-hidden bg-[#0a0a14] pt-32 pb-12 md:pt-40 md:pb-16">
				<div className="absolute inset-0">
					<div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[#00ffaa]/10 blur-[120px]" />
					<div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[#9b4dff]/10 blur-[120px]" />
				</div>

				<div className="relative mx-auto max-w-3xl px-6">
					<div className="animate-hero-fade-up">
						<h1 className="mb-4 text-4xl font-bold sm:text-5xl">
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00bfff] to-[#9b4dff] bg-clip-text text-transparent">
								{legalDoc.title}
							</span>
						</h1>
						<p className="text-sm text-gray-500">
							{t.lastUpdated} {legalDoc.lastUpdated}
						</p>
						{locale !== 'en' && (
							<p className="mt-4 rounded-xl border border-white/10 bg-[#12121e] px-4 py-3 text-sm text-gray-400">
								{t.englishNote}
							</p>
						)}
					</div>
				</div>
			</section>

			{/* Document */}
			<section className="relative bg-[#0a0a14] pb-24 md:pb-32">
				<div className="mx-auto max-w-3xl px-6">
					<div className="space-y-12">
						{legalDoc.sections.map((section) => (
							<div key={section.title}>
								<h2 className="mb-4 text-xl font-bold text-white md:text-2xl">
									{section.title}
								</h2>
								{section.blocks.map((block, index) => (
									<Block key={index} block={block} />
								))}
							</div>
						))}
					</div>

					<div className="mt-16 border-t border-white/5 pt-8">
						<a
							href={`/${other}`}
							className="text-sm text-gray-500 transition-colors hover:text-[#00ffaa]"
						>
							{other === 'terms'
								? labels.terms
								: labels.privacy}{' '}
							&rarr;
						</a>
					</div>
				</div>
			</section>
		</>
	);
}
