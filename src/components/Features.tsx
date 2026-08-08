import { MotionProvider, m } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { GlowingEffect } from './GlowingEffect';
import type { Translations } from '@/i18n/translations';

interface FeaturesProps {
	t: Translations['features'];
}

interface FeatureCardProps {
	icon: React.ReactNode;
	title: string;
	description: string;
	className?: string;
	index: number;
}

function FeatureCard({
	icon,
	title,
	description,
	className,
	index,
}: FeatureCardProps) {
	return (
		<m.div
			className={cn('relative h-full min-h-[280px]', className)}
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-50px' }}
			transition={{ duration: 0.6, delay: index * 0.15 }}
			whileHover={{ scale: 1.02 }}
		>
			<div className="group relative h-full overflow-hidden rounded-2xl border border-[#00ffaa]/15 bg-[#0a0a14]/80 p-8 shadow-2xl backdrop-blur-xl">
				<GlowingEffect
					spread={45}
					glow={true}
					disabled={false}
					proximity={100}
					inactiveZone={0.05}
					borderWidth={2}
					blur={2}
					movementDuration={1.5}
				/>

				<div className="absolute inset-0 bg-gradient-to-br from-[#00ffaa]/5 via-[#9b4dff]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

				<div className="relative z-10 flex h-full flex-col">
					<div className="mb-6 w-fit rounded-xl border border-[#00ffaa]/20 bg-gradient-to-br from-[#00ffaa]/15 to-[#9b4dff]/15 p-4 shadow-lg shadow-[#00ffaa]/10 transition-shadow duration-300 group-hover:shadow-[#00ffaa]/30">
						<div className="text-[#00ffaa] transition-colors duration-300 group-hover:text-[#00ffaa]">
							{icon}
						</div>
					</div>

					<div className="flex-1 space-y-3">
						<h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#00ffaa]">
							{title}
						</h3>
						<p className="text-sm leading-relaxed text-gray-400">
							{description}
						</p>
					</div>
				</div>
			</div>
		</m.div>
	);
}

const CoachIcon = () => (
	<svg
		className="h-7 w-7"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
		<circle cx="9" cy="7" r="4" />
		<path d="M23 21v-2a4 4 0 00-3-3.87" />
		<path d="M16 3.13a4 4 0 010 7.75" />
	</svg>
);

const PlayersIcon = () => (
	<svg
		className="h-7 w-7"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<circle cx="12" cy="12" r="10" />
		<path d="M8 14s1.5 2 4 2 4-2 4-2" />
		<line x1="9" y1="9" x2="9.01" y2="9" />
		<line x1="15" y1="9" x2="15.01" y2="9" />
	</svg>
);

const RankingIcon = () => (
	<svg
		className="h-7 w-7"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<path d="M18 20V10" />
		<path d="M12 20V4" />
		<path d="M6 20v-6" />
	</svg>
);

const WalletIcon = () => (
	<svg
		className="h-7 w-7"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
	>
		<rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
		<line x1="1" y1="10" x2="23" y2="10" />
	</svg>
);

const icons = [<CoachIcon />, <PlayersIcon />, <RankingIcon />, <WalletIcon />];

export default function Features({ t }: FeaturesProps) {
	return (
		<MotionProvider>
			<section
				id="features"
				className="relative bg-[#0a0a14] py-24 md:py-32"
			>
				<div className="mx-auto max-w-7xl px-6">
					<m.div
						className="mb-16 text-center"
						initial={{ opacity: 0, y: -20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#00ffaa]">
							{t.label}
						</span>
						<h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
							{t.title1}
							<br />
							<span className="bg-gradient-to-r from-[#00ffaa] to-[#9b4dff] bg-clip-text text-transparent">
								{t.title2}
							</span>
						</h2>
						<p className="mx-auto max-w-2xl text-lg text-gray-400">
							{t.subtitle}
						</p>
					</m.div>

					<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
						{t.cards.map((card, index) => (
							<FeatureCard
								key={index}
								index={index}
								icon={icons[index]}
								title={card.title}
								description={card.description}
							/>
						))}
					</div>
				</div>
			</section>
		</MotionProvider>
	);
}
