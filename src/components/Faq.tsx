import { useState } from 'react';
import { MotionProvider, m } from '@/lib/motion';
import type { Translations } from '@/i18n/translations';

interface FaqProps {
	t: Translations['faq'];
	contactEmail: string;
}

// Answers may carry [label](href) links and bare emails; both become anchors.
const RICH_SOURCE = '\\[[^\\]]+\\]\\([^)]+\\)|[\\w.+-]+@[\\w.-]+\\.\\w+';
const RICH_SPLIT = new RegExp(`(${RICH_SOURCE})`, 'g');
const MARKDOWN_LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;
const EMAIL_MATCH = /^[\w.+-]+@[\w.-]+\.\w+$/;

const LINK_CLASS =
	'text-[#00ffaa] underline decoration-[#00ffaa]/40 underline-offset-4 transition-colors hover:decoration-[#00ffaa]';

// Brand accent cycled across the categories.
const categoryColors = ['#00ffaa', '#9b4dff', '#00bfff'];

function renderRichText(text: string) {
	return text.split(RICH_SPLIT).map((part, index) => {
		const link = MARKDOWN_LINK.exec(part);
		if (link) {
			const [, label, href] = link;
			const isExternal = href.startsWith('http');
			return (
				<a
					key={index}
					href={href}
					className={LINK_CLASS}
					{...(isExternal
						? { target: '_blank', rel: 'noopener noreferrer' }
						: {})}
				>
					{label}
				</a>
			);
		}

		if (EMAIL_MATCH.test(part)) {
			return (
				<a key={index} href={`mailto:${part}`} className={LINK_CLASS}>
					{part}
				</a>
			);
		}

		return part;
	});
}

function ChevronIcon({ open }: { open: boolean }) {
	return (
		<svg
			className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
				open ? 'rotate-180' : ''
			}`}
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
			strokeWidth="2"
			aria-hidden="true"
		>
			<path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
		</svg>
	);
}

function FaqItem({
	question,
	answer,
	id,
	color,
	open,
	onToggle,
}: {
	question: string;
	answer: string;
	id: string;
	color: string;
	open: boolean;
	onToggle: () => void;
}) {
	return (
		<div
			className="overflow-hidden rounded-2xl border transition-colors"
			style={{
				borderColor: open ? `${color}55` : 'rgba(255,255,255,0.08)',
				backgroundColor: open ? '#14141f' : '#12121e',
			}}
		>
			<h3>
				<button
					type="button"
					id={`${id}-button`}
					aria-expanded={open}
					aria-controls={`${id}-panel`}
					onClick={onToggle}
					className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-white transition-colors hover:text-[#00ffaa] md:px-6 md:text-lg"
				>
					<span>{question}</span>
					<span style={{ color: open ? color : '#6b7280' }}>
						<ChevronIcon open={open} />
					</span>
				</button>
			</h3>

			{/* Always mounted so every answer is part of the crawlable SSR HTML;
			    the reveal is a CSS grid-template-rows transition. */}
			<div
				id={`${id}-panel`}
				role="region"
				aria-labelledby={`${id}-button`}
				className="grid transition-[grid-template-rows] duration-300 ease-in-out"
				style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
			>
				<div
					className="overflow-hidden"
					style={{
						visibility: open ? 'visible' : 'hidden',
						transition: 'visibility 0.3s',
					}}
				>
					<p className="px-5 pb-5 text-base leading-relaxed text-gray-400 md:px-6 md:pb-6">
						{renderRichText(answer)}
					</p>
				</div>
			</div>
		</div>
	);
}

export default function Faq({ t, contactEmail }: FaqProps) {
	const [openKey, setOpenKey] = useState<string | null>(null);

	return (
		<MotionProvider>
			{/* Hero — CSS-only entrance so the h1 paints before hydration. */}
			<section className="relative overflow-hidden bg-[#0a0a14] pt-32 pb-12 md:pt-40 md:pb-16">
				<div className="absolute inset-0">
					<div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[#00ffaa]/10 blur-[120px]" />
					<div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[#9b4dff]/10 blur-[120px]" />
				</div>

				<div className="relative mx-auto max-w-3xl px-6">
					<div className="animate-hero-fade-up">
						<span className="mb-5 inline-block rounded-full border border-white/10 bg-[#12121e] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#00ffaa]">
							{t.badge}
						</span>
						<h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
							{t.title1}{' '}
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00bfff] to-[#9b4dff] bg-clip-text text-transparent">
								{t.title2}
							</span>
						</h1>
						<p className="text-base leading-relaxed text-gray-400 md:text-lg">
							{t.subtitle}
						</p>

						{/* Category shortcuts */}
						<nav aria-label={t.jumpLabel} className="mt-8">
							<ul className="flex flex-wrap gap-2">
								{t.categories.map((category) => (
									<li key={category.id}>
										<a
											href={`#${category.id}`}
											className="inline-block rounded-full border border-white/10 bg-[#12121e] px-4 py-2 text-sm text-gray-400 transition-colors hover:border-[#00ffaa]/40 hover:text-white"
										>
											{category.title}
										</a>
									</li>
								))}
							</ul>
						</nav>
					</div>
				</div>
			</section>

			{/* Questions */}
			<section className="relative bg-[#0a0a14] pb-24 md:pb-32">
				<div className="mx-auto max-w-3xl px-6">
					<div className="space-y-14 md:space-y-16">
						{t.categories.map((category, categoryIndex) => {
							const color =
								categoryColors[
									categoryIndex % categoryColors.length
								];
							return (
								<m.div
									key={category.id}
									id={category.id}
									className="scroll-mt-28"
									initial={{ opacity: 0, y: 24 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, margin: '-60px' }}
									transition={{ duration: 0.5 }}
								>
									<div className="mb-5 flex items-center gap-3">
										<span
											className="h-6 w-1 rounded-full"
											style={{ backgroundColor: color }}
										/>
										<h2 className="text-xl font-bold text-white md:text-2xl">
											{category.title}
										</h2>
									</div>

									<div className="space-y-3">
										{category.items.map(
											(item, itemIndex) => {
												const key = `${category.id}-${itemIndex}`;
												return (
													<FaqItem
														key={key}
														id={key}
														question={item.q}
														answer={item.a}
														color={color}
														open={openKey === key}
														onToggle={() =>
															setOpenKey(
																openKey === key
																	? null
																	: key,
															)
														}
													/>
												);
											},
										)}
									</div>
								</m.div>
							);
						})}
					</div>

					{/* Contact */}
					<m.div
						className="mt-16 rounded-3xl border border-white/10 bg-[#12121e] p-8 text-center md:p-10"
						initial={{ opacity: 0, y: 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">
							{t.contactTitle}
						</h2>
						<p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-400">
							{t.contactSubtitle}
						</p>
						<a
							href={`mailto:${contactEmail}`}
							className="inline-block rounded-full bg-[#00ffaa] px-8 py-3.5 text-base font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_40px_rgba(0,255,170,0.5)]"
						>
							{t.contactCta}
						</a>
						<p className="mt-6 text-sm text-gray-500">
							{renderRichText(t.legalNote)}
						</p>
					</m.div>
				</div>
			</section>
		</MotionProvider>
	);
}
