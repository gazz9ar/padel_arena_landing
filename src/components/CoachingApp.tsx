import { I18nProvider, type Locale } from '@/i18n/i18n';
import Navbar from './Navbar';
import Coaching from './Coaching';
import Footer from './Footer';

interface CoachingAppProps {
	locale: Locale;
	localeUrls: Record<Locale, string>;
}

export default function CoachingApp({ locale, localeUrls }: CoachingAppProps) {
	return (
		<I18nProvider locale={locale}>
			<Navbar localeUrls={localeUrls} />
			<main>
				<Coaching />
			</main>
			<Footer />
		</I18nProvider>
	);
}
