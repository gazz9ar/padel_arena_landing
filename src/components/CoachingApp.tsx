import { I18nProvider } from '@/i18n/i18n';
import Navbar from './Navbar';
import Coaching from './Coaching';
import Footer from './Footer';

export default function CoachingApp() {
	return (
		<I18nProvider titleKey="coachingTitle">
			<Navbar />
			<main>
				<Coaching />
			</main>
			<Footer />
		</I18nProvider>
	);
}
