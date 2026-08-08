import { MotionProvider, m } from '@/lib/motion';
import type { Translations } from '@/i18n/translations';

const APP_URL = 'https://app.padelxarena.com';

interface CTAProps {
	t: Translations['cta'];
}

export default function CTA({ t }: CTAProps) {
	return (
		<MotionProvider>
			<section
				id="community"
				className="relative overflow-hidden bg-[#0a0a14] py-24 md:py-32"
			>
				<div className="absolute inset-0">
					<div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-[#00ffaa]/10 blur-[100px]" />
					<div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-[#9b4dff]/10 blur-[100px]" />
				</div>

				<div className="relative mx-auto max-w-4xl px-6 text-center">
					<m.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#00ffaa]">
							{t.label}
						</span>
						<h2 className="mb-6 text-4xl font-bold text-white md:text-6xl">
							{t.title1}
							<br />
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00bfff] to-[#9b4dff] bg-clip-text text-transparent">
								{t.title2}
							</span>
						</h2>
						<p className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
							{t.subtitle}
						</p>

						<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
							<a
								href={`${APP_URL}/login`}
								className="group relative rounded-full bg-[#00ffaa] px-10 py-4 text-lg font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_40px_rgba(0,255,170,0.5)]"
							>
								{t.button}
								<span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
							</a>
						</div>

						<p className="mt-6 text-sm text-gray-500">
							{t.disclaimer}
						</p>
					</m.div>
				</div>
			</section>
		</MotionProvider>
	);
}
