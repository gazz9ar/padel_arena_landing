import { I18nProvider } from '@/i18n/i18n';
import Navbar from './Navbar';
import Hero from './Hero';
import Features from './Features';
import HowItWorks from './HowItWorks';
import Showcase from './Showcase';
import CoachCTA from './CoachCTA';
import CTA from './CTA';
import Footer from './Footer';

export default function App() {
	return (
		<I18nProvider>
			<Navbar />
			<main>
				<Hero />
				<Features />
				<HowItWorks />
				<Showcase />
				<CoachCTA />
				<CTA />
			</main>
			<Footer />
		</I18nProvider>
	);
}
