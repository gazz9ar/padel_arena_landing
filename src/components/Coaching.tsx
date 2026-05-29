import { motion } from 'framer-motion';
import { useI18n } from '@/i18n/i18n';

const APP_URL = 'https://app.padelarena.com';

// Brand accent cycled across the steps.
const stepColors = ['#00ffaa', '#9b4dff', '#00bfff'];

export default function Coaching() {
	const { t } = useI18n();

	return (
		<>
			{/* Hero */}
			<section className="relative overflow-hidden bg-[#0a0a14] pt-32 pb-20 md:pt-40 md:pb-28">
				<div className="absolute inset-0">
					<div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[#00ffaa]/10 blur-[120px]" />
					<div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-[#9b4dff]/10 blur-[120px]" />
				</div>

				<div className="relative mx-auto max-w-4xl px-6 text-center">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
					>
						<span className="mb-5 inline-block rounded-full border border-[#00ffaa]/30 bg-[#00ffaa]/10 px-4 py-1.5 text-sm font-medium text-[#00ffaa]">
							{t.coaching.badge}
						</span>
						<h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl md:text-6xl">
							{t.coaching.title1}
							<br />
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00bfff] to-[#9b4dff] bg-clip-text text-transparent">
								{t.coaching.title2}
							</span>
						</h1>
						<p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-400">
							{t.coaching.subtitle}
						</p>
						<a
							href={`${APP_URL}/login`}
							className="group relative inline-block rounded-full bg-[#00ffaa] px-8 py-4 text-base font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_30px_rgba(0,255,170,0.5)]"
						>
							{t.coaching.cta}
							<span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
						</a>
					</motion.div>
				</div>
			</section>

			{/* Steps */}
			<section className="relative bg-[#0a0a14] pb-24 md:pb-32">
				<div className="mx-auto max-w-3xl px-6">
					<div className="mb-16 text-center">
						<span className="text-sm font-medium uppercase tracking-widest text-[#9b4dff]">
							{t.coaching.stepsLabel}
						</span>
					</div>

					<div className="space-y-20 md:space-y-28">
						{t.coaching.steps.map((step, index) => {
							const color = stepColors[index % stepColors.length];
							const number = String(index + 1).padStart(2, '0');
							return (
								<motion.div
									key={index}
									className="relative"
									initial={{ opacity: 0, y: 40 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, margin: '-80px' }}
									transition={{ duration: 0.6 }}
								>
									<div className="mb-6 flex items-start gap-5">
										<div
											className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#12121e] text-xl font-bold"
											style={{ color }}
										>
											{number}
										</div>
										<div>
											<span
												className="mb-1 block text-xs font-semibold uppercase tracking-widest"
												style={{ color }}
											>
												{t.coaching.stepLabel} {index + 1}
											</span>
											<h2 className="text-2xl font-bold text-white md:text-3xl">
												{step.title}
											</h2>
										</div>
									</div>

									<p className="mb-8 max-w-2xl pl-0 text-base leading-relaxed text-gray-400 md:pl-[76px]">
										{step.description}
									</p>

									<div className="md:pl-[76px]">
										<div className="mx-auto w-full max-w-[300px] md:mx-0">
											<div
												className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-2xl"
												style={{
													boxShadow: `0 20px 60px -20px ${color}25`,
												}}
											>
												<video
													className="aspect-[412/915] h-auto w-full bg-black object-contain"
													controls
													playsInline
													preload="none"
													poster="/assets/coaching/video-poster.svg"
													src={`/assets/coaching/step-${index + 1}.mp4`}
												>
													{t.coaching.videoCaption}
												</video>
											</div>
											<p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
											<svg
												className="h-4 w-4"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
												strokeWidth="2"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													d="M15.536 8.464a5 5 0 010 7.072M12 6a7.975 7.975 0 00-5.657 2.343m0 0L4 6m2.343 2.343A7.975 7.975 0 004 14M9 9v6l5-3-5-3z"
												/>
											</svg>
											{t.coaching.videoCaption}
											</p>
										</div>
									</div>
								</motion.div>
							);
						})}
					</div>
				</div>
			</section>

			{/* Final CTA */}
			<section className="relative overflow-hidden bg-[#0a0a14] py-24 md:py-32">
				<div className="absolute inset-0">
					<div className="absolute left-1/3 top-1/2 h-72 w-72 rounded-full bg-[#00ffaa]/10 blur-[100px]" />
					<div className="absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-[#00bfff]/10 blur-[100px]" />
				</div>

				<div className="relative mx-auto max-w-3xl px-6 text-center">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
							{t.coaching.finalTitle}
						</h2>
						<p className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
							{t.coaching.finalSubtitle}
						</p>
						<a
							href={`${APP_URL}/login`}
							className="group relative inline-block rounded-full bg-[#00ffaa] px-10 py-4 text-lg font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_40px_rgba(0,255,170,0.5)]"
						>
							{t.coaching.finalButton}
							<span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
						</a>
					</motion.div>
				</div>
			</section>
		</>
	);
}
