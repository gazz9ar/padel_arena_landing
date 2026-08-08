import { MotionProvider, m } from '@/lib/motion';
import type { Translations } from '@/i18n/translations';

interface HowItWorksProps {
	t: Translations['howItWorks'];
}

const stepColors = ['#00ffaa', '#9b4dff', '#00bfff'];
const stepRgb = ['0,255,170', '155,77,255', '0,191,255'];

export default function HowItWorks({ t }: HowItWorksProps) {
	return (
		<MotionProvider>
			<section
				id="how-it-works"
				className="relative overflow-hidden bg-[#0a0a14] py-24 md:py-32"
			>
				<div className="absolute inset-0 bg-gradient-to-b from-[#9b4dff]/[0.02] to-transparent" />

				<div className="relative mx-auto max-w-7xl px-6">
					<m.div
						className="mb-20 text-center"
						initial={{ opacity: 0, y: -20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#9b4dff]">
							{t.label}
						</span>
						<h2 className="text-4xl font-bold text-white md:text-5xl">
							{t.title1}
							<br />
							<span className="bg-gradient-to-r from-[#9b4dff] to-[#00bfff] bg-clip-text text-transparent">
								{t.title2}
							</span>
						</h2>
					</m.div>

					<div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
						{t.steps.map((step, index) => (
							<m.div
								key={index}
								className="group relative text-center"
								initial={{ opacity: 0, y: 40 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: '-50px' }}
								transition={{
									duration: 0.6,
									delay: index * 0.2,
								}}
							>
								<div className="relative mx-auto mb-8">
									<div
										className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-[#12121e] text-3xl font-bold transition-all duration-500 group-hover:scale-110"
										style={{
											color: stepColors[index],
											boxShadow: `0 0 0 rgba(${stepRgb[index]},0)`,
										}}
									>
										<span
											className="transition-all duration-500 group-hover:drop-shadow-[0_0_12px_var(--glow)]"
											style={
												{
													'--glow': `${stepColors[index]}80`,
												} as React.CSSProperties
											}
										>
											{String(index + 1).padStart(2, '0')}
										</span>
									</div>

									{index < t.steps.length - 1 && (
										<div className="absolute left-[calc(50%+48px)] top-1/2 hidden h-px w-[calc(100%-48px)] bg-gradient-to-r from-white/20 to-transparent md:block" />
									)}
								</div>

								<h3 className="mb-3 text-xl font-bold text-white">
									{step.title}
								</h3>
								<p className="mx-auto max-w-xs text-sm leading-relaxed text-gray-400">
									{step.description}
								</p>
							</m.div>
						))}
					</div>
				</div>
			</section>
		</MotionProvider>
	);
}
