// Legal documents are kept in English only — the surrounding UI stays
// translated, but the binding text does not, to avoid ambiguity between
// language versions.

export type LegalBlock =
	| { type: 'p'; text: string }
	| { type: 'subheading'; text: string }
	| { type: 'list'; items: string[] };

export interface LegalSection {
	title: string;
	blocks: LegalBlock[];
}

export interface LegalDocument {
	title: string;
	lastUpdated: string;
	sections: LegalSection[];
}

export const CONTACT_EMAIL = 'contact@contact.padelxarena.com';

export const privacyPolicy: LegalDocument = {
	title: 'Privacy Policy',
	lastUpdated: '28 July 2026',
	sections: [
		{
			title: '1. Who We Are',
			blocks: [
				{
					type: 'p',
					text: 'This Privacy Policy explains how Padel Arena ("we", "us", "our"), established in the Netherlands, collects, uses, and protects your personal data when you use our progressive web app, Padel Arena (the "Platform"), which connects independent padel coaches with players.',
				},
				{
					type: 'p',
					text: 'Padel Arena is the data controller responsible for your personal data for the purposes of the EU General Data Protection Regulation (GDPR) and applicable Dutch data protection law.',
				},
			],
		},
		{
			title: '2. Data We Collect',
			blocks: [
				{
					type: 'p',
					text: 'We collect the following personal data directly from you when you create and use your account:',
				},
				{
					type: 'list',
					items: [
						'Email address',
						'Password (stored in encrypted/hashed form — we never store or have access to your plain-text password)',
						'First name and last name',
						'Avatar / profile image',
						'Google ID (if you choose to sign in or register using Google Sign-In)',
						'Preferred language',
					],
				},
				{
					type: 'p',
					text: "We do not collect or store your payment card or bank details. All payments are processed directly by our payment provider, Stripe, in accordance with Stripe's own privacy policy — see Section 5.",
				},
			],
		},
		{
			title: '3. How We Use Your Data',
			blocks: [
				{
					type: 'p',
					text: 'We use the personal data described above to:',
				},
				{
					type: 'list',
					items: [
						'Create and manage your account;',
						'Authenticate you when you log in, including via Google Sign-In;',
						'Display your profile (name, avatar) to other Users so Coaches and Players can connect;',
						'Provide the app interface in your preferred language;',
						'Communicate with you about your account, bookings, or support requests;',
						'Maintain the security, integrity, and proper functioning of the Platform;',
						'Comply with our legal obligations.',
					],
				},
			],
		},
		{
			title: '4. Legal Basis for Processing',
			blocks: [
				{
					type: 'p',
					text: 'Under the GDPR, we rely on the following legal bases:',
				},
				{
					type: 'list',
					items: [
						'Performance of a contract — processing necessary to provide you with the Platform and its features (e.g. account creation, profile display, enabling bookings);',
						'Consent — where you choose to sign in with Google, or otherwise provide optional information;',
						'Legitimate interests — for example, to keep the Platform secure, prevent fraud, and improve our services, provided this does not override your fundamental rights;',
						'Legal obligation — where we are required to retain or disclose data by law.',
					],
				},
			],
		},
		{
			title: '5. Sharing Your Data',
			blocks: [
				{
					type: 'p',
					text: 'We do not sell your personal data. We share personal data only with the following categories of recipients, where necessary to operate the Platform:',
				},
				{
					type: 'list',
					items: [
						"Stripe (payment processing) — Stripe processes payments directly between Players and Coaches. We do not receive or store your card/bank details; Stripe acts as an independent data controller for the payment data it processes. We encourage you to review Stripe's own privacy policy.",
						'Google (authentication) — if you use Google Sign-In, Google processes the authentication on our behalf and shares your Google ID and associated profile information with us, as permitted by your Google account settings.',
						'Hosting and infrastructure providers — who store and process data on our behalf, under appropriate data processing agreements.',
						'Other Users — your name, avatar, preferred language (where relevant to profile display), and reviews you post are visible to other Users of the Platform as part of the normal functioning of the marketplace.',
						'Authorities — where required by law, regulation, or a valid legal request.',
					],
				},
			],
		},
		{
			title: "6. Children's Data",
			blocks: [
				{
					type: 'p',
					text: 'There is no minimum age requirement to create a general account on the Platform. However, we do not knowingly collect personal data from children in a manner that would require parental or guardian consent under applicable law without obtaining that consent.',
				},
				{
					type: 'p',
					text: 'If you are a parent or guardian and believe your child has provided us with personal data without your consent, please contact us at the details in Section 11 so that we can review and, where appropriate, delete that information.',
				},
			],
		},
		{
			title: '7. Data Retention',
			blocks: [
				{
					type: 'p',
					text: 'We retain your personal data for as long as your account remains active, and for a reasonable period afterwards to comply with our legal obligations, resolve disputes, and enforce our agreements. If you delete your account, we will delete or anonymise your personal data within a reasonable period, except where we are required or permitted by law to retain it for longer (for example, financial or tax records).',
				},
			],
		},
		{
			title: '8. Data Security',
			blocks: [
				{
					type: 'p',
					text: 'We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, misuse, or alteration, including password encryption and secure data transmission. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.',
				},
			],
		},
		{
			title: '9. Your Rights',
			blocks: [
				{ type: 'p', text: 'Under the GDPR, you have the right to:' },
				{
					type: 'list',
					items: [
						'Access the personal data we hold about you;',
						'Correct inaccurate or incomplete data;',
						'Request deletion of your personal data ("right to be forgotten");',
						'Restrict or object to certain processing of your data;',
						'Request a copy of your data in a portable format;',
						'Withdraw consent at any time, where processing is based on consent (e.g. Google Sign-In), without affecting the lawfulness of processing before withdrawal;',
						'Lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) or your local supervisory authority.',
					],
				},
				{
					type: 'p',
					text: 'To exercise any of these rights, please contact us using the details in Section 11.',
				},
			],
		},
		{
			title: '10. International Data Transfers',
			blocks: [
				{
					type: 'p',
					text: 'Where any of our service providers (such as hosting or infrastructure partners) process data outside the European Economic Area, we ensure appropriate safeguards are in place, such as Standard Contractual Clauses approved by the European Commission, or reliance on an adequacy decision.',
				},
			],
		},
		{
			title: '11. Contact Us',
			blocks: [
				{
					type: 'p',
					text: 'If you have any questions about this Privacy Policy, or wish to exercise any of your data protection rights, please contact us at:',
				},
				{ type: 'p', text: `Padel Arena — ${CONTACT_EMAIL}` },
				{
					type: 'p',
					text: 'You also have the right to lodge a complaint with the Autoriteit Persoonsgegevens (the Dutch Data Protection Authority) at www.autoriteitpersoonsgegevens.nl.',
				},
			],
		},
		{
			title: '12. Changes to This Policy',
			blocks: [
				{
					type: 'p',
					text: 'We may update this Privacy Policy from time to time to reflect changes in our data practices or for legal reasons. Where changes are material, we will notify you through the app. The "Last updated" date at the top of this document reflects the most recent revision.',
				},
			],
		},
	],
};

export const termsAndConditions: LegalDocument = {
	title: 'Terms & Conditions',
	lastUpdated: '28 July 2026',
	sections: [
		{
			title: '1. Introduction & Acceptance',
			blocks: [
				{
					type: 'p',
					text: 'These Terms & Conditions ("Terms") govern your access to and use of Padel Arena, a progressive web application ("the Platform", "the App") operated by Padel Arena, established in the Netherlands ("we", "us", "our").',
				},
				{
					type: 'p',
					text: 'The Platform connects independent padel coaches ("Coaches") with players ("Players") so that they can arrange lessons and matches directly with one another, without any club or intermediary organisation. Collectively, Coaches and Players are referred to as "Users".',
				},
				{
					type: 'p',
					text: 'By creating an account or otherwise using the Platform, you confirm that you have read, understood, and agree to be bound by these Terms and by our Privacy Policy. If you do not agree, you must not use the Platform.',
				},
			],
		},
		{
			title: '2. Nature of the Platform',
			blocks: [
				{
					type: 'p',
					text: 'Padel Arena is a marketplace and matchmaking platform only. We do not employ, supervise, train, or manage Coaches, and we are not a party to any lesson, session, or match arranged between Users.',
				},
				{
					type: 'p',
					text: 'Coaches are independent, self-employed professionals who operate on a freelance basis. Nothing in these Terms creates an employment relationship, agency, partnership, or joint venture between Padel Arena and any Coach or Player. Coaches are solely responsible for their own tax, insurance, licensing, and legal obligations arising from the services they provide.',
				},
				{
					type: 'p',
					text: 'Players acknowledge that Padel Arena does not select, vet on their behalf, or guarantee the qualifications, conduct, or performance of any Coach, and that all arrangements for lessons or matches are made directly between Users.',
				},
			],
		},
		{
			title: '3. Eligibility & Accounts',
			blocks: [
				{
					type: 'p',
					text: 'There is no minimum age to create a general User account on the Platform. However, in order to open a payments account and receive payments as a Coach, you must be at least 18 years old. We may request proof of age before enabling payment functionality for any Coach account.',
				},
				{
					type: 'p',
					text: 'If we become aware that a child has provided us with personal data without appropriate parental or guardian consent, we will take reasonable steps to delete that information and, where necessary, suspend the associated account. Parents or guardians who believe their child has provided us with personal data may contact us using the details in Section 14.',
				},
				{
					type: 'p',
					text: 'You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. You must provide accurate and up-to-date information when registering.',
				},
			],
		},
		{
			title: '4. User Conduct',
			blocks: [
				{
					type: 'p',
					text: 'To keep the Platform safe and respectful, the following conduct is strictly prohibited and may result in immediate suspension or permanent removal from the Platform, without prior warning and at our sole discretion:',
				},
				{
					type: 'list',
					items: [
						'Discrimination of any kind, including on the basis of race, ethnicity, nationality, gender, sexual orientation, religion, disability, or age;',
						'Insulting, harassing, threatening, or abusive behaviour towards other Users or our staff;',
						"Defamation, or posting false or misleading statements intended to damage another User's or the Platform's reputation;",
						"Fraudulent activity, impersonation, or circumventing the Platform's payment or review systems;",
						'Any other conduct that we reasonably consider harmful to Users, the Platform, or the padel community.',
					],
				},
				{
					type: 'p',
					text: 'We reserve the right to investigate reported behaviour and to take any action we consider appropriate, including warnings, temporary suspension, permanent account termination, and reporting to law enforcement where relevant.',
				},
			],
		},
		{
			title: '5. Bookings, Cancellations & Scheduling',
			blocks: [
				{ type: 'subheading', text: '5.1 Standard bookings (matches)' },
				{
					type: 'p',
					text: 'Standard bookings between Players may be cancelled, or a Player may leave, up to 1 hour before the scheduled start time without penalty, subject to Section 6 (Payments).',
				},
				{ type: 'subheading', text: '5.2 Lessons' },
				{
					type: 'p',
					text: "Each Coach configures their own cancellation window for lessons, which will be either 12, 24, or 48 hours before the scheduled start time. This window is displayed on the Coach's profile and/or at the time of booking. Cancellations made after the applicable deadline may not be eligible for a refund, at the Coach's discretion, in accordance with Section 6.",
				},
				{ type: 'subheading', text: '5.3 Advance booking window' },
				{
					type: 'p',
					text: 'Coaches can generally be booked up to 2 hours before a session is due to start. Individual Coaches may choose to allow bookings closer to the start time than this; where enabled, this will be reflected in their availability shown on the Platform.',
				},
			],
		},
		{
			title: '6. Payments',
			blocks: [
				{
					type: 'p',
					text: "All payments made through the Platform are processed entirely by our third-party payment provider, Stripe. Padel Arena does not collect, store, or process your card or bank details, and payment funds are transferred directly from the Player to the Coach's Stripe account — Padel Arena does not hold, receive, or intervene in these funds at any point.",
				},
				{
					type: 'p',
					text: 'A commission is deducted by Stripe from each payment made by a Player to a Coach. As a result, the Coach will not receive the full amount paid by the Player. The exact commission may vary depending on the payment method used.',
				},
				{
					type: 'p',
					text: 'If a Player leaves a booked match or lesson before the applicable cancellation deadline (see Section 5), a refund will be issued within a maximum of 10 days.',
				},
				{
					type: 'p',
					text: 'If you experience any issue relating to a payment, you can contact our support team via Settings > Report a Problem within the app.',
				},
			],
		},
		{
			title: '7. Reviews & Ratings',
			blocks: [
				{
					type: 'p',
					text: 'Players may leave one review per Coach. Multiple reviews of the same Coach by the same Player are not permitted, and duplicate reviews may be removed.',
				},
				{
					type: 'p',
					text: "The star rating displayed on a Coach's profile is an automatically calculated average of all reviews that Coach has received. Reviews must be honest, respectful, and based on genuine experience with the Coach; reviews that breach Section 4 (User Conduct) may be removed and may result in account suspension.",
				},
			],
		},
		{
			title: '8. Level Verification ("Playtomic Verified")',
			blocks: [
				{
					type: 'p',
					text: "Players may optionally submit a Playtomic profile URL and level for verification. If the submission is validated, the Player's level within the App will be automatically updated to match their submitted Playtomic level and the profile will be marked as \"Playtomic Verified\".",
				},
				{
					type: 'p',
					text: 'We reserve the right to reject, request further evidence for, or reverse a verification if we believe the submitted information is inaccurate, falsified, or no longer up to date.',
				},
			],
		},
		{
			title: '9. Disclaimers & Limitation of Liability',
			blocks: [
				{
					type: 'p',
					text: 'Padel Arena is not responsible or liable for any injury, accident, loss, or damage that occurs during a lesson, match, or any other session arranged through the Platform. We are also not liable for the quality, accuracy, or outcome of any lesson provided by a Coach, nor for any no-shows by either Players or Coaches.',
				},
				{
					type: 'p',
					text: 'If you experience an issue with another User, you can submit a report via Profile > Submit a Problem, or reflect your experience through the review system described in Section 7. Users are expected to remain respectful when doing so; abusive or defamatory reports or reviews may themselves result in account suspension under Section 4.',
				},
				{
					type: 'p',
					text: "To the fullest extent permitted by Dutch law, Padel Arena's total liability arising out of or in connection with your use of the Platform shall not exceed the total fees, if any, paid by you to Padel Arena in the 12 months preceding the claim. Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law.",
				},
			],
		},
		{
			title: '10. Intellectual Property',
			blocks: [
				{
					type: 'p',
					text: 'All rights, title, and interest in the Platform itself — including its software, design, logos, trademarks, and branding — belong to Padel Arena or its licensors. You may not copy, modify, distribute, or reverse-engineer any part of the Platform without our prior written consent.',
				},
				{
					type: 'p',
					text: 'Content you submit to the Platform (such as your profile information, photos, and reviews, "User Content") remains yours. By submitting User Content, you grant Padel Arena a non-exclusive, worldwide, royalty-free licence to host, display, and distribute that content solely for the purpose of operating and promoting the Platform. You are responsible for ensuring you have the necessary rights to any content you upload, and User Content must not infringe the rights of any third party.',
				},
			],
		},
		{
			title: '11. Suspension & Termination',
			blocks: [
				{
					type: 'p',
					text: 'We may suspend or terminate your account immediately, without notice, if we reasonably believe you have breached these Terms, in particular Section 4 (User Conduct), or if required to do so by law.',
				},
				{
					type: 'p',
					text: 'You may stop using the Platform and request deletion of your account at any time, subject to the completion of any pending bookings, payments, or refunds.',
				},
			],
		},
		{
			title: '12. Dispute Resolution & Governing Law',
			blocks: [
				{
					type: 'p',
					text: "We encourage Users to first attempt to resolve any disagreement directly with one another, or by contacting our support team via Settings > Report a Problem, or in relation to another User's conduct via Profile > Submit a Problem.",
				},
				{
					type: 'p',
					text: 'If a dispute between you and Padel Arena cannot be resolved informally, it will be governed by the laws of the Netherlands, and the competent courts of the Netherlands will have exclusive jurisdiction, unless mandatory consumer-protection law in your country of residence provides otherwise.',
				},
			],
		},
		{
			title: '13. Changes to These Terms',
			blocks: [
				{
					type: 'p',
					text: 'We may update these Terms from time to time to reflect changes in our services or for legal reasons. Where changes are material, we will notify you through the app and/or request that you re-accept the updated Terms before continuing to use the Platform. The "Last updated" date at the top of this document reflects the most recent revision.',
				},
			],
		},
		{
			title: '14. Contact',
			blocks: [
				{
					type: 'p',
					text: 'If you have any questions about these Terms, please contact us at:',
				},
				{ type: 'p', text: `Padel Arena — ${CONTACT_EMAIL}` },
			],
		},
	],
};

export const legalDocuments = {
	privacy: privacyPolicy,
	terms: termsAndConditions,
} as const;

export type LegalDocumentKey = keyof typeof legalDocuments;
