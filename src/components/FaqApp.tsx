import { I18nProvider, type Locale } from '@/i18n/i18n';
import Navbar from './Navbar';
import Faq from './Faq';
import Footer from './Footer';

interface FaqAppProps {
	locale: Locale;
	localeUrls: Record<Locale, string>;
}

export default function FaqApp({ locale, localeUrls }: FaqAppProps) {
	return (
		<I18nProvider locale={locale}>
			<Navbar localeUrls={localeUrls} />
			<main>
				<Faq />
			</main>
			<Footer />
		</I18nProvider>
	);
}
