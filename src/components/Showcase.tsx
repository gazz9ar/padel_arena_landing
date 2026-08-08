import { MotionProvider, m } from '@/lib/motion';
import type { Translations } from '@/i18n/translations';
import type { OptimizedImage } from '@/lib/images';

interface ShowcaseProps {
	t: Translations['showcase'];
	image: OptimizedImage;
}

export default function Showcase({ t, image }: ShowcaseProps) {
	return (
		<MotionProvider>
			<section className="relative overflow-hidden bg-[#0a0a14] py-24 md:py-32">
				<div className="mx-auto max-w-7xl px-6">
					<div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
						<m.div
							initial={{ opacity: 0, x: -40 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7 }}
						>
							<span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#00bfff]">
								{t.label}
							</span>
							<h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
								{t.title1}
								<br />
								<span className="bg-gradient-to-r from-[#00bfff] to-[#00ffaa] bg-clip-text text-transparent">
									{t.title2}
								</span>
							</h2>
							<p className="mb-8 text-lg leading-relaxed text-gray-400">
								{t.description}
							</p>

							<div className="space-y-4">
								{t.checks.map((item, i) => (
									<m.div
										key={i}
										className="flex items-center gap-3"
										initial={{ opacity: 0, x: -20 }}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.4,
											delay: 0.3 + i * 0.1,
										}}
									>
										<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00ffaa]/15">
											<svg
												className="h-3.5 w-3.5 text-[#00ffaa]"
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
										</div>
										<span className="text-sm text-gray-300">
											{item}
										</span>
									</m.div>
								))}
							</div>
						</m.div>

						<m.div
							className="relative"
							initial={{ opacity: 0, x: 40 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7 }}
						>
							<div className="relative mx-auto max-w-sm">
								<div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#00ffaa]/20 via-[#9b4dff]/20 to-[#00bfff]/20 blur-2xl" />
								<div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#12121e] shadow-2xl">
									<img
										src={image.src}
										srcSet={image.srcset}
										sizes="(min-width: 768px) 384px, 90vw"
										width={image.width}
										height={image.height}
										alt={t.imgAlt}
										className="h-auto w-full"
										loading="lazy"
										decoding="async"
									/>
								</div>
							</div>
						</m.div>
					</div>
				</div>
			</section>
		</MotionProvider>
	);
}
