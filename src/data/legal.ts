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
	/** Same date as `lastUpdated`, for the <time datetime> attribute. */
	lastUpdatedIso: string;
	sections: LegalSection[];
}

export const CONTACT_EMAIL = 'contact@padelxarena.com';

const p = (text: string): LegalBlock => ({ type: 'p', text });
const h = (text: string): LegalBlock => ({ type: 'subheading', text });
const list = (...items: string[]): LegalBlock => ({ type: 'list', items });

export const privacyPolicy: LegalDocument = {
	title: 'Privacy Policy',
	lastUpdated: '1 December 2026',
	lastUpdatedIso: '2026-12-01',
	sections: [
		{
			title: '1. Who We Are',
			blocks: [
				p('This Privacy Policy explains how Padel Arena ("we", "us", "our"), established in the Netherlands, collects, uses and protects personal data when you use Padel Arena: the website padelxarena.com, the web app at app.padelxarena.com, including its sign-up forms, the Padel Arena apps for iOS and Android, and the club management web application (the "Club Manager") — together, the "Platform". It also applies if you only send us one of those forms and do not have an account.'),
				p('The Platform connects players ("Players"), independent padel coaches ("Coaches") and padel clubs, including their owners and the staff they invite ("Clubs"). Players, Coaches and Clubs are together referred to as "Users".'),
				p('Padel Arena is the data controller for the personal data described in this policy for the purposes of the EU General Data Protection Regulation (GDPR) and Dutch data protection law, except where Section 8 explains that a Club is the controller and we act on its behalf.'),
			],
		},
		{
			title: '2. Data We Collect',
			blocks: [
				h('2.1 Account data'),
				list(
					'Email address, first name and last name, and your avatar or profile picture;',
					'Password — stored only in hashed form; we never store or see your plain-text password;',
					'Google ID or Apple ID, if you sign in with Google or Sign in with Apple. With Sign in with Apple you may choose to share a private relay email address instead of your real one;',
					'Preferred language, email verification status and sign-in method;',
					'One-time login codes we email you for accounts without a password, stored only as a secured hash and valid for 10 minutes.',
				),
				h('2.2 Player and playing data'),
				list(
					'Level, including an optional Playtomic profile link and level submitted for verification;',
					'Optional playing profile: best hand and preferred court side;',
					'Ranking, points, rank, season statistics, match and lesson history, scores and teams;',
					'Favourite coaches, court alert preferences (clubs, days, times and court types) and the reviews you write.',
				),
				h('2.3 Phone number'),
				p('You may add a phone number to your profile. It is optional and is shown only to you and to the staff of Clubs where you have a booking, a lesson or a membership, so they can reach you about it.'),
				h('2.4 Coach data'),
				list(
					'Coach profile, cities, languages, weekly availability, pricing, cancellation policy and whether you bring your own equipment;',
					'Your relationships with Clubs: requests, invitations and the agreed lesson terms (price per hour and coach percentage);',
					'Subscription plan and status, and the identifier and status of your Stripe payout account (identity verification and bank details are collected and held by Stripe, not by us).',
				),
				h('2.5 Club data'),
				list(
					'Account data of club owners and invited employees, their organisation and the permissions assigned to them;',
					'Club details such as name, address, location coordinates, time zone, photos, courts, opening hours, prices, peak hours, membership plans, equipment and booking rules;',
					'Subscription status and billing details (billing country, address and, where provided, company name and VAT number), which are stored with Stripe for invoicing and tax calculation;',
					'The identifier and status of the organisation\'s Stripe payout account.',
				),
				h('2.6 Bookings and payments'),
				p('We record the matches, court bookings, lessons, memberships and replacement offers you create or join, who takes part, payment and refund status, amounts, fees and the Stripe identifiers needed to match payments to bookings. We do not collect or store card or bank details: payments are entered directly in Stripe\'s payment form.'),
				h('2.7 Messages and reports'),
				list(
					'Messages you send in booking chats and private chats, and read status;',
					'Users you block, and reports you submit about chat messages or users (reason, optional details and the reported message);',
					'Problem reports and support requests you send us, and our correspondence with you.',
				),
				h('2.8 Location'),
				p('If you allow it, the app uses your device\'s location to find clubs, matches and coaches near you and to show distances. Your location is used to answer that search; we do not keep a history of your location. You can withdraw location permission at any time in your device settings and search by city instead.'),
				h('2.9 Device and notification data'),
				p('If you allow push notifications in the iOS or Android app, we store your device\'s push token and platform so we can send you notifications. The token is removed when you log out or when it stops being valid. We also keep your in-app notification history.'),
				h('2.10 Data provided by Clubs'),
				p('A Club moving from another system may import its players and bookings into the Platform. For imported players this includes email address, name, level, preferred language and booking history. See Section 8.'),
				h('2.11 Technical data'),
				p('Our servers log technical information such as IP address, device and browser type, and request details, to keep the Platform secure and to diagnose errors. We do not use advertising or analytics trackers. See Section 14 for cookies and local storage.'),
				h('2.12 Beta, Founding Coach and club demo forms'),
				p('Before launch, you can send us one of these forms without creating an account. Each one is optional:'),
				list(
					'Player beta: your email address and country;',
					'Founding Coach program: your email address and country. If you registered through an earlier version of the form, also your name, city and coaching level;',
					'Club demo: your first and last name, email address, phone number, club name, club country and city, and any notes you add. Please do not include sensitive information in the notes.',
				),
				p('We also store the date you sent the form and the language of the page, and email you a confirmation in that language.'),
			],
		},
		{
			title: '3. How We Use Your Data',
			blocks: [
				list(
					'Create and manage your account and let you sign in, including with Google, Apple or a login code;',
					'Show your profile to other Users and match you with players, coaches, clubs, matches and lessons near you and at your level;',
					'Process court bookings, lessons, memberships, replacements, payments, refunds and payouts, and calculate fees and taxes;',
					'Calculate rankings, points and statistics from confirmed scores;',
					'Run chats, deliver messages and enforce blocks;',
					'Send transactional emails, in-app notifications and push notifications about your account, bookings, payments, chats and court alerts;',
					'Give Clubs and Coaches the information they need to run the bookings, lessons and memberships you take part in;',
					'Provide the Club Manager, including occupancy and revenue overviews and data imports;',
					'Manage the player beta: invite you to it and email you about the beta and the launch;',
					'Run the Founding Coach program: email you about the program and the launch, and match your email address to your account so you can receive its benefits (free subscription period, badge and position in coach search);',
					'Answer club demo requests: contact you by email or phone to arrange the demo and share our offer for your Club;',
					'Handle support requests and reports, moderate content and prevent fraud and abuse;',
					'Keep the Platform secure and working, and improve it;',
					'Comply with legal obligations, such as tax and bookkeeping requirements.',
				),
			],
		},
		{
			title: '4. Legal Basis for Processing',
			blocks: [
				list(
					'Performance of a contract — to provide the Platform and the services you request, such as your account, bookings, payments, lessons, memberships, chats and notifications — and to take the steps you ask for before that, such as joining the beta or the Founding Coach program or answering your club demo request;',
					'Legitimate interests — to keep the Platform safe, investigate reports, prevent fraud and misuse, enforce our Terms, and improve our services, where these interests are not overridden by your rights;',
					'Consent — for device location and push notifications (which you control through your device permissions) and for optional profile details such as your phone number. You can withdraw consent at any time;',
					'Legal obligation — where we must keep or disclose data by law, for example financial records.',
				),
			],
		},
		{
			title: '5. What Other Users Can See',
			blocks: [
				list(
					'Your public profile — name, avatar, level and verification status, rank and points, best hand and court side, recent matches and lessons — is visible to signed-in Users. For Coaches this also includes coaching details, prices, languages, clubs and reviews;',
					'People in the same booking see each other\'s names, teams and participation, and share a booking chat;',
					'Other Users can find you by name to start a private chat. They cannot search for you by email address;',
					'Clubs see the bookings, lessons and memberships made at their club, including participants\' names, email addresses and phone numbers where provided, payment status and the club\'s revenue;',
					'Coaches see the Players who book their lessons;',
					'Reviews you write are shown on the Coach\'s profile.',
				),
			],
		},
		{
			title: '6. Sharing Your Data',
			blocks: [
				p('We do not sell your personal data. We share it only where necessary to operate the Platform:'),
				list(
					'Stripe (payments, payouts, subscriptions and tax) — processes all payments, refunds and payouts, verifies the identity of Coaches and Clubs who receive payouts, and stores billing details. Stripe acts as an independent controller for the payment data it processes; see Stripe\'s privacy policy;',
					'Google — Google Sign-In (if you use it), Google Cloud Storage for uploaded images, and Firebase Cloud Messaging to deliver push notifications;',
					'Apple — Sign in with Apple (if you use it) and delivery of push notifications to iOS devices;',
					'Resend — sends our emails, including club demo requests to our team;',
					'Render — hosts our website, application servers and database;',
					'Clubs and Coaches — the information described in Section 5 when you book, take a lesson or hold a membership with them. Clubs use it to run their facilities and are responsible for their own further use;',
					'Authorities — where required by law, regulation or a valid legal request, or to protect the safety of Users.',
				),
				p('Our service providers process personal data on our instructions under data processing agreements, except where stated otherwise above.'),
			],
		},
		{
			title: '7. Messages, Reports and Moderation',
			blocks: [
				p('Chat messages are visible to the participants of that chat. If you report a message or a user, the report, including the reported message and the reporter\'s details, is shared with our moderation team so we can review it. We may review reported content and act under our Terms. Blocking someone stops new private messages between you; existing history stays readable.'),
			],
		},
		{
			title: '8. Data Imported by Clubs',
			blocks: [
				p('When a Club imports players or bookings from its previous system, the Club is the controller of that imported data and we process it on the Club\'s behalf and on its instructions. Before importing, the Club must confirm that it has a lawful basis — such as its members\' consent — to transfer the data to the Platform.'),
				p('Imported players receive an account without a password and may be sent a welcome email. They can sign in with a one-time login code, Google or Apple, or set a password. Once you use your account, you become a User and this policy applies to your use of the Platform. If you believe a Club imported your data without a lawful basis, contact the Club or us.'),
			],
		},
		{
			title: "9. Children's Data",
			blocks: [
				p('There is no minimum age to create a general Player account. We do not knowingly collect personal data from children in a way that requires parental or guardian consent under applicable law without that consent. Receiving payments as a Coach and owning a Club account require being at least 18.'),
				p('If you are a parent or guardian and believe your child has provided personal data without your consent, contact us at the details in Section 16 and we will review and, where appropriate, delete it.'),
			],
		},
		{
			title: '10. Data Retention',
			blocks: [
				list(
					'We keep your personal data while your account is active;',
					'When you delete your account, we end your subscriptions, delete your push tokens, login codes and notifications, and anonymise your account: your email address, password, names, phone number, Google and Apple IDs and playing profile are removed. Bookings and payments stay in our records without being linked to you, so other participants, Coaches and Clubs keep an accurate history;',
					'Messages you sent remain visible to the other participants of those chats, shown as from a deleted account;',
					'Beta signups are kept until the beta and launch communications are finished, and for at most 12 months after you sign up;',
					'Founding Coach signups are kept while the program and its benefits run. If you do not become a Coach on the Platform, we delete yours at most 12 months after you sign up;',
					'Club demo requests are kept for at most 12 months after our last contact with you, unless your Club becomes a customer;',
					'You can ask us to delete a form you sent at any time, using the details in Section 16;',
					'Financial and tax records are kept for as long as Dutch law requires (generally seven years);',
					'Reports and moderation records are kept as long as needed to handle them and to prevent repeated abuse;',
					'Server logs are kept for a limited period for security purposes.',
				),
			],
		},
		{
			title: '11. Data Security',
			blocks: [
				p('We use appropriate technical and organisational measures to protect personal data against unauthorised access, loss, misuse or alteration, including hashed passwords and login codes, encrypted connections, access controls for Club staff, and token-based authentication. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.'),
			],
		},
		{
			title: '12. Your Rights',
			blocks: [
				p('Under the GDPR you have the right to:'),
				list(
					'Access the personal data we hold about you;',
					'Correct inaccurate or incomplete data — most of it directly in the app;',
					'Have your data deleted — you can delete your account in the app\'s settings, once upcoming bookings are settled. If you only sent us a form, email us and we will delete it;',
					'Restrict or object to certain processing;',
					'Receive your data in a portable format;',
					'Withdraw consent at any time, without affecting processing before the withdrawal;',
					'Lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) or your local supervisory authority.',
				),
				p('To exercise these rights, contact us using the details in Section 16.'),
			],
		},
		{
			title: '13. International Data Transfers',
			blocks: [
				p('Some of our service providers (such as Stripe, Google, Apple, Resend and Render) may process data outside the European Economic Area, including in the United States. Where they do, we rely on appropriate safeguards, such as the EU–US Data Privacy Framework or Standard Contractual Clauses approved by the European Commission.'),
			],
		},
		{
			title: '14. Cookies and Local Storage',
			blocks: [
				p('The padelxarena.com website does not set cookies. The web app stores your sign-in session and language and theme preferences in your browser\'s local storage, which is strictly necessary for it to work. We do not use advertising or analytics cookies. Stripe and Google may use their own cookies inside their payment or sign-in forms, under their own policies.'),
			],
		},
		{
			title: '15. Push Notifications and Emails',
			blocks: [
				p('We send emails and notifications that are part of the service, such as booking confirmations, payment receipts, cancellations, chat messages and court alerts you set up. You can switch push notifications off in your device settings and remove court alerts in the app. Payment receipts may also be sent by Stripe.'),
				p('If you joined the player beta or the Founding Coach program, we only email you about that program and the launch. You can stop these emails at any time with the unsubscribe link in each of them, or by emailing us. We keep a record of your choice.'),
			],
		},
		{
			title: '16. Contact Us',
			blocks: [
				p('If you have questions about this Privacy Policy, or want to exercise your rights, contact us at:'),
				p(`Padel Arena — ${CONTACT_EMAIL}`),
				p('You can also lodge a complaint with the Autoriteit Persoonsgegevens (the Dutch Data Protection Authority) at www.autoriteitpersoonsgegevens.nl.'),
			],
		},
		{
			title: '17. Changes to This Policy',
			blocks: [
				p('We may update this Privacy Policy to reflect changes to the Platform or our data practices, or for legal reasons. Where changes are material, we will notify you through the app and/or by email. The "Last updated" date at the top shows the most recent revision.'),
			],
		},
	],
};

export const termsAndConditions: LegalDocument = {
	title: 'Terms & Conditions',
	lastUpdated: '18 December 2026',
	lastUpdatedIso: '2026-12-18',
	sections: [
		{
			title: '1. Introduction & Acceptance',
			blocks: [
				p('These Terms & Conditions ("Terms") govern your access to and use of Padel Arena — the website padelxarena.com, the web app at app.padelxarena.com, the Padel Arena apps for iOS and Android, and the club management web application (the "Club Manager"), together the "Platform" — operated by Padel Arena, established in the Netherlands ("we", "us", "our").'),
				p('The Platform connects players ("Players"), independent padel coaches ("Coaches") and padel clubs, including their owners and the staff they invite ("Clubs"), so they can organise matches, book courts and lessons, buy club memberships and manage clubs. Players, Coaches and Clubs are together "Users".'),
				p('By creating an account or using the Platform you confirm that you have read and agree to these Terms and our Privacy Policy. If you do not agree, you must not use the Platform. Where you use the Platform on behalf of a club or business, you confirm that you are authorised to bind it to these Terms.'),
			],
		},
		{
			title: '2. Nature of the Platform and Our Role',
			blocks: [
				p('Padel Arena provides a marketplace, matchmaking and booking platform and club management software. We do not operate padel courts, employ Coaches or organise lessons ourselves. Unless these Terms say otherwise, we are not a party to the agreements between Users for a match, a court booking, a lesson or a membership:'),
				list(
					'A court booking or membership is an agreement between the Player and the Club;',
					'A lesson is an agreement between the Player and the Coach and, for lessons at a Club, the Club;',
					'The relationship between a Club and a Coach who teaches there is between them.',
				),
				p('Coaches are independent, self-employed professionals. Nothing in these Terms creates an employment, agency, partnership or joint-venture relationship between Padel Arena and any User. Clubs are responsible for their facilities, opening hours, prices, safety and staff.'),
			],
		},
		{
			title: '3. Eligibility & Accounts',
			blocks: [
				p('There is no minimum age to create a general Player account. You must be at least 18 years old to receive payments as a Coach or to own a Club account. We may ask for proof of age or identity before enabling payouts.'),
				p('If we become aware that a child has provided personal data without appropriate parental or guardian consent, we will take reasonable steps to delete it and, where necessary, suspend the account. Parents or guardians may contact us using the details in Section 18.'),
				p('You can sign up with an email address and password, with Google or with Sign in with Apple. Accounts without a password sign in with a one-time code sent by email. Each account is personal. You must provide accurate information, keep your login details and codes confidential, and are responsible for activity under your account.'),
				p('Club owners can invite employees and give them access to some or all Club Manager modules and clubs. The club owner is responsible for the actions of the staff they invite and for removing access that is no longer needed.'),
			],
		},
		{
			title: '4. User Conduct',
			blocks: [
				p('To keep the Platform safe and respectful, the following is strictly prohibited and may lead to immediate suspension or permanent removal, without prior warning and at our discretion:'),
				list(
					'Discrimination of any kind, including on the basis of race, ethnicity, nationality, gender, sexual orientation, religion, disability or age;',
					'Insulting, harassing, threatening or abusive behaviour towards other Users or our staff, in chats or anywhere else;',
					'Spam, unsolicited commercial messages, or using chats or profiles to contact Users for purposes unrelated to padel on the Platform;',
					"Defamation, or false or misleading statements meant to damage another User's or the Platform's reputation;",
					"Fraud, impersonation, creating bookings you do not intend to honour, or circumventing the Platform's payment, fee, booking or review systems;",
					'Uploading content you do not have the rights to, or that is unlawful, explicit or offensive;',
					'Any other conduct we reasonably consider harmful to Users, the Platform or the padel community.',
				),
				p('We may investigate reported behaviour and take any action we consider appropriate, including warnings, removing content, suspension, termination and reporting to the authorities.'),
			],
		},
		{
			title: '5. Matches & Court Bookings',
			blocks: [
				h('5.1 Matches'),
				p('Players can create public matches, which other Players can find and join, or private matches, which can only be joined through a shared link. The organiser can set a level range and choose whether a match is ranked or casual. Ranked matches count towards rankings once the score is confirmed; casual matches do not. The organiser can change the type while the match is private and has not started.'),
				h('5.2 Matches at venues outside the Platform'),
				p('For matches at venues that are not Clubs on the Platform, the organiser books and pays the court directly with the venue. Players may leave such a match, or the organiser may cancel it, up to 1 hour before the start, subject to Section 7.'),
				h('5.3 Court bookings at Clubs'),
				list(
					'Players can book available courts at Clubs listed on the Platform, up to the advance booking window the Club sets (between 1 and 4 weeks);',
					'The organiser chooses to pay the whole court, after which other Players join without paying for the court, or to split it so each Player pays their own share;',
					'A new booking holds the court for 15 minutes while the organiser pays. If payment is not completed in that time, the hold lapses and the slot becomes available again;',
					'Each Club sets a cancellation deadline of 12, 24 or 48 hours before the start, shown before you book. Before that deadline you can leave or cancel and receive a refund under Section 7;',
					'A split booking that is not yet complete keeps its court only until a deadline set by the Club, which depends on how many Players have paid. After that, the slot may be booked by others. If another booking for the same slot is confirmed first, the unconfirmed booking is cancelled and refunded;',
					'A Club may cancel a booking at its court, for example for maintenance or events. All payments for that booking are then refunded.',
				),
				h('5.4 Fixed bookings'),
				p('Clubs can create recurring weekly bookings for a group of Players. Players can leave an individual match, but only the Club can cancel a fixed booking or one of its matches.'),
				h('5.5 Teams and scores'),
				p('Players in a match can edit the teams until 30 minutes before the start. After a match, a Player submits the score and the other Players confirm or reject it. Scores that are not confirmed within the period shown in the app may be finalised automatically. Unfilled or unpaid matches may be marked invalid and refunded. Scores must be entered honestly; manipulating results is a breach of Section 4.'),
				h('5.6 Find a replacement'),
				p('After the cancellation deadline has passed, a Player in a confirmed match or lesson at a Club can share a replacement link until 30 minutes before the end. The first Player who pays takes over the spot. The leaving Player is then refunded what they paid, minus the service fee. A spot held by someone completing payment is reserved for up to 10 minutes. If no one takes the spot, no refund is due.'),
			],
		},
		{
			title: '6. Lessons',
			blocks: [
				h('6.1 Lessons with Coaches'),
				p("Each Coach sets a cancellation window of 12, 24 or 48 hours before the start, shown on the Coach's profile and when booking. The Coach's availability shows how close to the start a lesson can be booked."),
				h('6.2 Lessons at Clubs'),
				list(
					'Lessons at a Club are priced per hour, court included, under the terms agreed between the Club and the Coach, and the price is split between the Players taking part;',
					'Lessons are for 1 to 4 Players. The first Player to pay chooses the group size; a payment made for a different group size is refunded;',
					'The Club\'s cancellation deadline applies;',
					'If a Coach becomes unavailable because they were confirmed elsewhere at the same time, or a Club cancels a lesson, the lesson is cancelled and all payments are refunded;',
					'Clubs may limit lessons to the equipment they have in stock. If stock runs out, lessons that need it cannot be booked. Coaches who bring their own equipment are not affected.',
				),
				p("The content, quality and outcome of a lesson are the Coach's responsibility."),
			],
		},
		{
			title: '7. Payments, Fees & Refunds',
			blocks: [
				h('7.1 Payment processing'),
				p('All payments on the Platform are processed by our payment provider, Stripe. Card and bank details are entered directly with Stripe; Padel Arena never collects or stores them. By paying, you also agree to the terms Stripe applies to the payment.'),
				h('7.2 Court bookings'),
				p("Court payments are made to the Club's own Stripe payout account. On top of the court price, the Player pays a service fee to Padel Arena, which covers payment processing and our platform service. It is made up of the payment processing cost (1.5% of the total amount plus €0.25) and a platform fee of 1% of the court price, plus 21% Dutch VAT on both. The exact service fee is shown in the price breakdown before you pay. Club membership discounts are applied to the court price, and the service fee is calculated on the discounted amount."),
				h('7.3 Lessons'),
				p('For lessons at Clubs, the Player pays the lesson share and the service fee. Stripe collects the payment and transfers the Club\'s and the Coach\'s agreed shares to their own payout accounts. For lessons with a Coach outside a Club, the payment goes to the Coach\'s payout account and Stripe deducts its processing fee from the amount the Coach receives.'),
				h('7.4 Refunds'),
				list(
					'If you leave or cancel before the applicable cancellation deadline, or a booking or lesson is cancelled by the organiser, the Club or the Coach, or is invalidated, the amount you paid is refunded in full, including the service fee;',
					'After the deadline, payments are not refunded, except through Find a replacement (Section 5.6), where the service fee is kept;',
					'Refunds are issued automatically through Stripe to the original payment method and normally appear within 10 days, depending on your bank.',
				),
				p('For any payment issue, contact our support team via Settings > Report a Problem in the app.'),
			],
		},
		{
			title: '8. Club Memberships',
			blocks: [
				list(
					'Clubs can offer memberships that give a percentage discount on court bookings at that Club, either at all times or outside peak hours only. Memberships do not discount lessons;',
					'A membership is an agreement between the Player and the Club. It is billed monthly through Stripe and paid to the Club;',
					'Monthly memberships renew every month and can be cancelled at any time, effective at the end of the current period;',
					'Annual-commitment memberships are billed monthly for 12 months and cannot be cancelled before the end of that period. They end automatically after 12 months;',
					'The price, discount and conditions shown when you buy a membership stay the same for that membership, even if the Club later changes its plans;',
					'If a monthly payment fails, the discount is suspended until the payment succeeds;',
					'The Club is responsible for any benefits it promises outside the Platform.',
				),
			],
		},
		{
			title: '9. Coaches',
			blocks: [
				h('9.1 Subscription'),
				list(
					'Coaching on the Platform requires an active Coach subscription. New Coaches get a free trial of 30 days. Plans cost €10 per month, €45 per 6 months or €75 per year, excluding VAT;',
					'VAT is added according to your billing details (for example 21% Dutch VAT, or reverse charge for EU businesses with a valid VAT number);',
					'Subscriptions renew automatically at the end of each period unless cancelled. You can manage or cancel your plan at any time through the Stripe customer portal (Settings > Manage subscription); cancellation takes effect at the end of the paid period. If you choose a plan during the trial, the first payment is taken when the trial ends;',
					'If a subscription ends or a payment fails, your coaching profile stops taking new bookings until you renew. Your account, reviews and history are kept;',
					'From time to time we may run promotional programmes (such as the Founding Coach programme) with their own conditions, communicated when you join them.',
				),
				h('9.2 Payouts'),
				p('To receive payments you must set up a Stripe payout account, including Stripe\'s identity verification. You are responsible for the accuracy of your payout details and for all taxes, social security, insurance and licences relating to your coaching.'),
				h('9.3 Coaching at Clubs'),
				p('Coaches can request to teach at a Club or accept a Club\'s invitation. The Club sets the lesson price per hour and the Coach\'s percentage, which the Coach accepts by joining. A Club may schedule lessons with you and remove you from its roster. You may teach at several Clubs; the Platform prevents overlapping confirmed lessons. You must honour the lessons you are booked for.'),
			],
		},
		{
			title: '10. Clubs',
			blocks: [
				h('10.1 Club Manager and subscription'),
				list(
					'Setting up and using the Club Manager is free. A Club is shown to Players and can take bookings only once it is fully configured, has a working Stripe payout account and has an active Club subscription, starting from €19.99 per month (excluding VAT). Current plans and prices are shown in the Club Manager before you subscribe;',
					'Club subscriptions renew automatically unless cancelled and can be managed through the Stripe customer portal. Cancellation takes effect at the end of the paid period, after which the Club is no longer listed for new bookings;',
					'The Club Manager is a web application and is not available in the iOS and Android apps.',
				),
				h('10.2 Fees'),
				p('On court bookings the Player pays the service fee and the Club receives the full court price. On lessons, the Club receives its agreed share. On membership payments, Padel Arena keeps a platform fee of 5% of each payment, and the Club receives the rest. Stripe\'s own fees for payouts and the Club\'s account may apply under Stripe\'s terms.'),
				h('10.3 Club responsibilities'),
				list(
					'Keeping courts, opening hours, prices, peak hours, booking and cancellation rules, membership plans and equipment stock accurate and up to date, and honouring bookings made through the Platform;',
					'The condition and safety of its facilities and the conduct of its staff;',
					'Using Players\' personal data (including phone numbers) only to manage their bookings, lessons and memberships, and in line with data protection law;',
					'Its relationships with Coaches, including agreed lesson terms;',
					'Its own taxes, licences and insurance.',
				),
				h('10.4 Data imports'),
				p('Clubs can import players and bookings from a previous system. By importing, the Club confirms that it has a lawful basis — such as its members\' consent — to transfer that data, and that the data is accurate. For imported data the Club is the controller and we process it on the Club\'s behalf, as described in our Privacy Policy. Imported bookings are treated as settled outside the Platform.'),
			],
		},
		{
			title: '11. Reviews & Level Verification',
			blocks: [
				p("Players may leave one review per Coach. The star rating on a Coach's profile is the average of all reviews. Reviews must be honest, respectful and based on genuine experience; reviews that breach Section 4 may be removed."),
				p('Players may submit a Playtomic profile link and level for verification. If we validate it, their level in the Platform is updated to match and the profile is marked "Playtomic Verified". We may reject, ask for more evidence for, or reverse a verification if the information is inaccurate, falsified or out of date.'),
			],
		},
		{
			title: '12. Chats, Notifications & Communications',
			blocks: [
				p('Every booking has a chat for its participants, and Users can send private messages to each other. You are responsible for what you send. You can block another User in private chats and report messages or Users. Reports are reviewed by our team, who may read the reported content and take action under Section 4.'),
				p('We send emails, in-app notifications and push notifications that are part of the service. You can turn push notifications off in your device settings. Court alerts are sent only for the preferences you set and only while the Club has them enabled.'),
			],
		},
		{
			title: '13. Disclaimers & Limitation of Liability',
			blocks: [
				p('Padel is a physical sport. Padel Arena is not responsible or liable for any injury, accident, loss or damage during a match, lesson or other session arranged through the Platform, or for the condition of Club facilities. We are not liable for the quality or outcome of a lesson, for no-shows by Players, Coaches or Clubs, or for the accuracy of information Users provide.'),
				p('We aim to keep the Platform available and accurate, but it is provided "as is". Availability, prices and booking information come from Clubs and Coaches, and we cannot guarantee that the Platform will be uninterrupted or error-free.'),
				p('If you have an issue with another User, report it through the app or reflect it in a review (Section 11). Abusive or defamatory reports or reviews may themselves lead to suspension.'),
				p("To the fullest extent permitted by Dutch law, Padel Arena's total liability arising out of or in connection with the Platform is limited to the fees you paid to Padel Arena (such as service fees and subscription fees) in the 12 months before the claim. Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, including for intent or gross negligence, or your mandatory rights as a consumer."),
			],
		},
		{
			title: '14. Intellectual Property',
			blocks: [
				p('All rights in the Platform — including its software, design, logos, trademarks and branding — belong to Padel Arena or its licensors. You may not copy, modify, distribute, scrape or reverse-engineer any part of the Platform without our prior written consent.'),
				p('Content you submit (such as profile information, photos, club photos, messages and reviews — "User Content") remains yours. You grant Padel Arena a non-exclusive, worldwide, royalty-free licence to host, display and distribute it for the purpose of operating and promoting the Platform. You must have the necessary rights to anything you upload.'),
			],
		},
		{
			title: '15. Suspension, Termination & Account Deletion',
			blocks: [
				p('We may suspend or terminate an account immediately, without notice, if we reasonably believe you have breached these Terms, in particular Section 4, or if required by law.'),
				p('You can delete your account at any time from the app\'s settings, provided you have no upcoming pending or confirmed bookings. Club owners must first wind down the clubs in their organisation, and Coaches must first leave any Club rosters. Deleting your account ends your subscriptions and memberships and anonymises your personal data as described in our Privacy Policy. Bookings and payment history are kept in anonymised form.'),
			],
		},
		{
			title: '16. Dispute Resolution & Governing Law',
			blocks: [
				p("We encourage Users to resolve disagreements with each other first, or to contact our support team via Settings > Report a Problem. Disputes about a court booking, membership or lesson are primarily between the Users involved, but we will help where we reasonably can."),
				p('These Terms are governed by the laws of the Netherlands. Disputes that cannot be resolved informally will be submitted to the competent courts of the Netherlands, unless mandatory consumer-protection law in your country of residence provides otherwise.'),
			],
		},
		{
			title: '17. Changes to These Terms',
			blocks: [
				p('We may update these Terms to reflect changes to the Platform or for legal reasons. Where changes are material, we will notify you through the app and/or by email, and may ask you to accept the updated Terms before continuing to use the Platform. Changes to subscription prices apply from your next billing period after notice. The "Last updated" date at the top shows the most recent revision.'),
			],
		},
		{
			title: '18. Contact',
			blocks: [p('If you have questions about these Terms, contact us at:'), p(`Padel Arena — ${CONTACT_EMAIL}`)],
		},
	],
};

export const legalDocuments = {
	privacy: privacyPolicy,
	terms: termsAndConditions,
} as const;

export type LegalDocumentKey = keyof typeof legalDocuments;
