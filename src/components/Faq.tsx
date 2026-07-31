import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/i18n/i18n';
import { CONTACT_EMAIL } from '@/data/legal';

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

			<AnimatePresence initial={false}>
				{open && (
					<motion.div
						key="panel"
						id={`${id}-panel`}
						role="region"
						aria-labelledby={`${id}-button`}
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.25, ease: 'easeInOut' }}
						className="overflow-hidden"
					>
						<p className="px-5 pb-5 text-base leading-relaxed text-gray-400 md:px-6 md:pb-6">
							{renderRichText(answer)}
						</p>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

export default function Faq() {
	const { t } = useI18n();
	const [openKey, setOpenKey] = useState<string | null>(null);

	return (
		<>
			{/* Hero */}
			<section className="relative overflow-hidden bg-[#0a0a14] pt-32 pb-12 md:pt-40 md:pb-16">
				<div className="absolute inset-0">
					<div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[#00ffaa]/10 blur-[120px]" />
					<div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[#9b4dff]/10 blur-[120px]" />
				</div>

				<div className="relative mx-auto max-w-3xl px-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
					>
						<span className="mb-5 inline-block rounded-full border border-white/10 bg-[#12121e] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#00ffaa]">
							{t.faq.badge}
						</span>
						<h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
							{t.faq.title1}{' '}
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00bfff] to-[#9b4dff] bg-clip-text text-transparent">
								{t.faq.title2}
							</span>
						</h1>
						<p className="text-base leading-relaxed text-gray-400 md:text-lg">
							{t.faq.subtitle}
						</p>

						{/* Category shortcuts */}
						<nav aria-label={t.faq.jumpLabel} className="mt-8">
							<ul className="flex flex-wrap gap-2">
								{t.faq.categories.map((category) => (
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
					</motion.div>
				</div>
			</section>

			{/* Questions */}
			<section className="relative bg-[#0a0a14] pb-24 md:pb-32">
				<div className="mx-auto max-w-3xl px-6">
					<div className="space-y-14 md:space-y-16">
						{t.faq.categories.map((category, categoryIndex) => {
							const color =
								categoryColors[
									categoryIndex % categoryColors.length
								];
							return (
								<motion.div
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
								</motion.div>
							);
						})}
					</div>

					{/* Contact */}
					<motion.div
						className="mt-16 rounded-3xl border border-white/10 bg-[#12121e] p-8 text-center md:p-10"
						initial={{ opacity: 0, y: 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">
							{t.faq.contactTitle}
						</h2>
						<p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-400">
							{t.faq.contactSubtitle}
						</p>
						<a
							href={`mailto:${CONTACT_EMAIL}`}
							className="inline-block rounded-full bg-[#00ffaa] px-8 py-3.5 text-base font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_40px_rgba(0,255,170,0.5)]"
						>
							{t.faq.contactCta}
						</a>
						<p className="mt-6 text-sm text-gray-500">
							{renderRichText(t.faq.legalNote)}
						</p>
					</motion.div>
				</div>
			</section>
		</>
	);
}
