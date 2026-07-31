import { I18nProvider } from '@/i18n/i18n';
import Navbar from './Navbar';
import Faq from './Faq';
import Footer from './Footer';

export default function FaqApp() {
	return (
		<I18nProvider titleKey="faqTitle">
			<Navbar />
			<main>
				<Faq />
			</main>
			<Footer />
		</I18nProvider>
	);
}
