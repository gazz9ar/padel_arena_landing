import { MotionProvider, m } from '@/lib/motion';
import { localePath, type Locale } from '@/i18n/locales';
import type { Translations } from '@/i18n/translations';

interface CoachCTAProps {
	locale: Locale;
	t: Translations['coachCTA'];
}

export default function CoachCTA({ locale, t }: CoachCTAProps) {
	return (
		<MotionProvider>
			<section className="relative overflow-hidden bg-[#0a0a14] py-24 md:py-32">
				<div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#9b4dff]/[0.02] to-transparent" />

				<div className="relative mx-auto max-w-5xl px-6">
					<m.div
						className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#12121e] p-8 md:p-14"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#00ffaa]/10 blur-[100px]" />
						<div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#9b4dff]/10 blur-[100px]" />

						<div className="relative grid items-center gap-10 md:grid-cols-2">
							<div>
								<h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
									{t.title1}{' '}
									<span className="bg-gradient-to-r from-[#00ffaa] to-[#00bfff] bg-clip-text text-transparent">
										{t.title2}
									</span>
								</h2>
								<p className="mb-8 text-base leading-relaxed text-gray-400">
									{t.subtitle}
								</p>
								<a
									href={localePath(locale, '/coaching')}
									className="group inline-flex items-center gap-2 rounded-full bg-[#00ffaa] px-8 py-4 text-base font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_30px_rgba(0,255,170,0.5)]"
								>
									{t.button}
									<svg
										className="h-4 w-4 transition-transform group-hover:translate-x-1"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
										strokeWidth="2.5"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											d="M13 7l5 5m0 0l-5 5m5-5H6"
										/>
									</svg>
								</a>
							</div>

							<ul className="space-y-4">
								{t.perks.map((perk, i) => (
									<m.li
										key={i}
										className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-5 py-4"
										initial={{ opacity: 0, x: 20 }}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.4,
											delay: 0.2 + i * 0.1,
										}}
									>
										<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00ffaa]/15">
											<svg
												className="h-4 w-4 text-[#00ffaa]"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
												strokeWidth="3"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													d="M5 13l4 4L19 7"
												/>
											</svg>
										</span>
										<span className="text-sm font-medium text-gray-200">
											{perk}
										</span>
									</m.li>
								))}
							</ul>
						</div>
					</m.div>
				</div>
			</section>
		</MotionProvider>
	);
}
