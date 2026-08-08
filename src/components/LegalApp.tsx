import { I18nProvider, type Locale } from '@/i18n/i18n';
import Navbar from './Navbar';
import Legal from './Legal';
import Footer from './Footer';
import type { LegalDocumentKey } from '@/data/legal';

interface LegalAppProps {
	doc: LegalDocumentKey;
	locale: Locale;
	localeUrls: Record<Locale, string>;
}

export default function LegalApp({ doc, locale, localeUrls }: LegalAppProps) {
	return (
		<I18nProvider locale={locale}>
			<Navbar localeUrls={localeUrls} />
			<main>
				<Legal doc={doc} />
			</main>
			<Footer />
		</I18nProvider>
	);
}
