import type { CSSProperties } from 'react';
import type { Translations } from '@/i18n/translations';
import type { PictureImage } from '@/lib/images';

const APP_URL = 'https://app.padelxarena.com';

interface HeroProps {
	t: Translations['hero'];
	image: PictureImage;
}

const delay = (s: number) => ({ '--hero-delay': `${s}s` }) as CSSProperties;

// Server-rendered only (no client directive) — this component must stay free
// of hooks and event handlers so the hero ships zero JS.
export default function Hero({ t, image }: HeroProps) {
	return (
		<section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0a0a14]">
			{/* LCP element: paints straight from SSR HTML — no JS, no opacity animation. */}
			<picture>
				<source
					type="image/avif"
					srcSet={image.avifSrcset}
					sizes="100vw"
				/>
				<img
					src={image.src}
					srcSet={image.srcset}
					sizes="100vw"
					width={image.width}
					height={image.height}
					alt=""
					role="presentation"
					fetchPriority="high"
					decoding="async"
					className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
				/>
			</picture>

			<div className="absolute inset-0 bg-black/55" />
			<div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-[#0a0a14]/40 to-[#0a0a14]/70" />
			<div className="absolute inset-0 bg-gradient-to-r from-[#0a0a14]/50 via-transparent to-[#0a0a14]/50" />

			<div className="relative z-10 mx-auto px-4 md:px-6">
				<div className="mx-auto max-w-4xl text-center">
					<div className="animate-hero-fade-up" style={delay(0.1)}>
						<h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:mb-8 md:text-8xl">
							<span className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
								{t.title1}
							</span>
							<br />
							<span className="bg-gradient-to-r from-[#00ffaa] via-[#00ffaa] to-[#9b4dff] bg-clip-text text-transparent drop-shadow-[0_2px_20px_rgba(0,255,170,0.3)]">
								{t.title2}
							</span>
						</h1>
					</div>

					<div className="animate-hero-fade-up" style={delay(0.25)}>
						<p className="mx-auto mb-10 max-w-xl px-4 text-base font-light leading-relaxed tracking-wide text-white/70 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] sm:text-lg md:text-xl">
							{t.subtitle}
						</p>
					</div>

					<div
						className="animate-hero-fade-up flex flex-col items-center justify-center gap-4 sm:flex-row"
						style={delay(0.4)}
					>
						<a
							href={`${APP_URL}/login`}
							className="group relative rounded-full bg-[#00ffaa] px-8 py-4 text-base font-semibold text-[#0a0a14] transition-all hover:shadow-[0_0_30px_rgba(0,255,170,0.5)]"
						>
							{t.cta}
							<span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
						</a>
						<a
							href="#how-it-works"
							className="rounded-full border border-white/30 bg-black/20 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10"
						>
							{t.secondaryCta}
						</a>
					</div>
				</div>
			</div>

			<div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a14] to-transparent" />
		</section>
	);
}
