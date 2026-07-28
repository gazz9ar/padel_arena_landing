import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n, localeLabels, localeNames, type Locale } from '@/i18n/i18n';

const APP_URL = 'https://app.padelxarena.com';
const locales: Locale[] = ['en', 'es', 'nl'];

function GlobeIcon({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
			strokeWidth="2"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="9" />
			<path
				strokeLinecap="round"
				strokeLinejoin="round"
				d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
			/>
		</svg>
	);
}

export default function Navbar() {
	const { t, locale, setLocale } = useI18n();
	const [mobileOpen, setMobileOpen] = useState(false);
	const [langOpen, setLangOpen] = useState(false);
	const langRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (
				langRef.current &&
				!langRef.current.contains(e.target as Node)
			) {
				setLangOpen(false);
			}
		}
		document.addEventListener('mousedown', handleClickOutside);
		return () =>
			document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const navLinks = [
		{ label: t.nav.features, href: '/#features' },
		{ label: t.nav.howItWorks, href: '/#how-it-works' },
		{ label: t.nav.coaches, href: '/coaching' },
		{ label: t.nav.community, href: '/#community' },
	];

	return (
		<nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a14]/80 backdrop-blur-xl">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
				<a
					href="/"
					className="flex items-center gap-3"
					aria-label="Home"
				>
					<img
						src="/assets/logo.png"
						alt="Padel Arena"
						className="h-8 w-8"
					/>
					<span className="text-lg font-bold text-white">
						Padel
						<span className="text-[#00ffaa]"> Arena</span>
					</span>
				</a>

				<div className="hidden items-center gap-8 md:flex">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-sm text-gray-400 transition-colors hover:text-white"
						>
							{link.label}
						</a>
					))}
				</div>

				<div className="hidden items-center gap-4 md:flex">
					{/* Language switcher */}
					<div ref={langRef} className="relative">
						<button
							onClick={() => setLangOpen(!langOpen)}
							className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-sm text-gray-300 transition-colors hover:border-white/20 hover:text-white"
							aria-label="Change language"
							aria-expanded={langOpen}
						>
							<GlobeIcon className="h-4 w-4" />
							<span>{localeLabels[locale]}</span>
							<svg
								className={`h-3.5 w-3.5 transition-transform ${langOpen ? 'rotate-180' : ''}`}
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M19 9l-7 7-7-7"
								/>
							</svg>
						</button>

						<AnimatePresence>
							{langOpen && (
								<motion.div
									initial={{ opacity: 0, y: -8 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.15 }}
									className="absolute right-0 top-full mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#12121e] shadow-xl"
								>
									{locales.map((l) => (
										<button
											key={l}
											onClick={() => {
												setLocale(l);
												setLangOpen(false);
											}}
											className={`flex w-full items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-sm transition-colors hover:bg-white/5 ${
												locale === l
													? 'text-[#00ffaa]'
													: 'text-gray-300'
											}`}
										>
											<GlobeIcon className="h-4 w-4" />
											<span>
												{localeNames[l]}
											</span>
										</button>
									))}
								</motion.div>
							)}
						</AnimatePresence>
					</div>

					<a
						href={`${APP_URL}/login`}
						className="text-sm font-medium text-white transition-colors hover:text-[#00ffaa]"
					>
						{t.nav.logIn}
					</a>
					<a
						href={`${APP_URL}/login`}
						className="rounded-full bg-[#00ffaa] px-5 py-2.5 text-sm font-semibold text-[#0a0a14] transition-all hover:bg-[#00ffaa]/90 hover:shadow-[0_0_20px_rgba(0,255,170,0.4)]"
					>
						{t.nav.getStarted}
					</a>
				</div>

				{/* Mobile: lang + hamburger */}
				<div className="flex items-center gap-3 md:hidden">
					<div ref={langRef} className="relative">
						<button
							onClick={() => setLangOpen(!langOpen)}
							className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1.5 text-sm text-gray-300"
							aria-label="Change language"
						>
							<GlobeIcon className="h-4 w-4" />
							<span className="text-xs">
								{localeLabels[locale]}
							</span>
						</button>

						<AnimatePresence>
							{langOpen && (
								<motion.div
									initial={{ opacity: 0, y: -8 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.15 }}
									className="absolute right-0 top-full mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#12121e] shadow-xl"
								>
									{locales.map((l) => (
										<button
											key={l}
											onClick={() => {
												setLocale(l);
												setLangOpen(false);
											}}
											className={`flex w-full items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-sm transition-colors hover:bg-white/5 ${
												locale === l
													? 'text-[#00ffaa]'
													: 'text-gray-300'
											}`}
										>
											<GlobeIcon className="h-4 w-4" />
											<span>
												{localeNames[l]}
											</span>
										</button>
									))}
								</motion.div>
							)}
						</AnimatePresence>
					</div>

					<button
						className="text-white"
						onClick={() => setMobileOpen(!mobileOpen)}
						aria-label="Toggle menu"
						aria-expanded={mobileOpen}
					>
						<svg
							className="h-6 w-6"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							{mobileOpen ? (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							) : (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 6h16M4 12h16M4 18h16"
								/>
							)}
						</svg>
					</button>
				</div>
			</div>

			<AnimatePresence>
				{mobileOpen && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						className="overflow-hidden border-t border-white/5 bg-[#0a0a14]/95 backdrop-blur-xl md:hidden"
					>
						<div className="flex flex-col gap-4 px-6 py-6">
							{navLinks.map((link) => (
								<a
									key={link.href}
									href={link.href}
									className="text-base text-gray-300 transition-colors hover:text-white"
									onClick={() => setMobileOpen(false)}
								>
									{link.label}
								</a>
							))}
							<hr className="border-white/10" />
							<a
								href={`${APP_URL}/login`}
								className="text-base font-medium text-white"
							>
								{t.nav.logIn}
							</a>
							<a
								href={`${APP_URL}/login`}
								className="rounded-full bg-[#00ffaa] px-5 py-3 text-center text-base font-semibold text-[#0a0a14]"
							>
								{t.nav.getStarted}
							</a>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</nav>
	);
}
