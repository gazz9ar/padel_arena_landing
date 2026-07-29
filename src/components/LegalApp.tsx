import { I18nProvider } from '@/i18n/i18n';
import Navbar from './Navbar';
import Legal from './Legal';
import Footer from './Footer';
import type { LegalDocumentKey } from '@/data/legal';

export default function LegalApp({ doc }: { doc: LegalDocumentKey }) {
	return (
		<I18nProvider
			titleKey={doc === 'privacy' ? 'privacyTitle' : 'termsTitle'}
		>
			<Navbar />
			<main>
				<Legal doc={doc} />
			</main>
			<Footer />
		</I18nProvider>
	);
}
