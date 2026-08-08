import { I18nProvider, type Locale } from '@/i18n/i18n';
import type { OptimizedImage, PictureImage } from '@/lib/images';
import Navbar from './Navbar';
import Hero from './Hero';
import Features from './Features';
import HowItWorks from './HowItWorks';
import Showcase from './Showcase';
import CoachCTA from './CoachCTA';
import CTA from './CTA';
import Footer from './Footer';

interface AppProps {
	locale: Locale;
	localeUrls: Record<Locale, string>;
	heroImage: PictureImage;
	showcaseImage: OptimizedImage;
}

export default function App({
	locale,
	localeUrls,
	heroImage,
	showcaseImage,
}: AppProps) {
	return (
		<I18nProvider locale={locale}>
			<Navbar localeUrls={localeUrls} />
			<main>
				<Hero image={heroImage} />
				<Features />
				<HowItWorks />
				<Showcase image={showcaseImage} />
				<CoachCTA />
				<CTA />
			</main>
			<Footer />
		</I18nProvider>
	);
}
