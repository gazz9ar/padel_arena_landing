import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/i18n';

const APP_URL = 'https://app.padelarena.com';

const fadeUpVariants = {
	hidden: { opacity: 0, y: 30 },
	visible: (i: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: 1,
			delay: 0.5 + i * 0.2,
			ease: [0.25, 0.4, 0.25, 1],
		},
	}),
};

export default function Hero() {
	const { t } = useI18n();

	return (
		<section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0a0a14]">
			<motion.img
				src="/assets/hero-bg.png"
				alt=""
				role="presentation"
				initial={{ scale: 1.1, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 1.8, ease: [0.25, 0.4, 0.25, 1] }}
				className="absolute inset-0 h-full w-full object-cover"
			/>

			<div className="absolute inset-0 bg-black/55" />
			<div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-[#0a0a14]/40 to-[#0a0a14]/70" />
			<div className="absolute inset-0 bg-gradient-to-r from-[#0a0a14]/50 via-transparent to-[#0a0a14]/50" />

			<div className="relative z-10 mx-auto px-4 md:px-6">
				<div className="mx-auto max-w-4xl text-center">
					<motion.div
						custom={0}
						variants={fadeUpVariants}
						initial="hidden"
						animate="visible"
						className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#00ffaa]/25 bg-black/40 px-4 py-1.5 backdrop-blur-sm md:mb-12"
					>
						<span className="h-2 w-2 rounded-full bg-[#00ffaa] shadow-[0_0_8px_rgba(0,255,170,0.6)]" />
						<span className="text-sm tracking-wide text-[#00ffaa]/90">
							{t.hero.badge}
						</span>
					</motion.div>

					<motion.div
						custom={1}
						variants={fadeUpVariants}
						initial="hidden"
						animate="visible"
					>
						<h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:mb-8 md:text-8xl">
							<span className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
								{t.hero.title1}
							</span>
							<br />
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00ffaa] to-[#9b4dff] bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(0,255,170,0.3)]">
								{t.hero.title2}
							</span>
						</h1>
					</motion.div>

					<motion.div
						custom={2}
						variants={fadeUpVariants}
						initial="hidden"
						animate="visible"
					>
						<p className="mx-auto mb-10 max-w-xl px-4 text-base font-light leading-relaxed tracking-wide text-white/70 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] sm:text-lg md:text-xl">
							{t.hero.subtitle}
						</p>
					</motion.div>

					<motion.div
						custom={3}
						variants={fadeUpVariants}
						initial="hidden"
						animate="visible"
						className="flex flex-col items-center justify-center gap-4 sm:flex-row"
					>
						<a
							href={`${APP_URL}/login`}
							className="group relative rounded-full bg-[#00ffaa] px-8 py-4 text-base font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_30px_rgba(0,255,170,0.5)]"
						>
							{t.hero.cta}
							<span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
						</a>
						<a
							href="#how-it-works"
							className="rounded-full border border-white/30 bg-black/20 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10"
						>
							{t.hero.secondaryCta}
						</a>
					</motion.div>
				</div>
			</div>

			<div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a14] to-transparent" />
		</section>
	);
}
