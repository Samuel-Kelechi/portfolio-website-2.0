/**
 * Content for the My CV page (src/pages/resume.astro), in display order.
 * Edit the lists here; the page lays them out. Don't invent CV details.
 */
import { CONTACT_EMAIL, CONTACT_MAILTO, socialProfiles } from './contact';

export type CvIcon = 'location' | 'mail' | 'linkedin' | 'globe' | 'briefcase' | 'building';

export interface CvDetail {
	icon: CvIcon;
	text: string;
	/** Makes the row a link. Null or absent: plain text. */
	href?: string | null;
	/** Read before the text by screen readers, e.g. "Email". */
	srLabel?: string;
}

export interface CvChipGroup {
	/** Small category label above the chips. */
	label: string;
	items: string[];
}

// Supply the LinkedIn URL once, in src/data/contact.ts; the footer and this page share it.
const linkedIn = socialProfiles.find((profile) => profile.name === 'LinkedIn')?.href ?? null;

/** Rows beside the name, each with its icon. */
export const cvDetails: CvDetail[] = [
	{ icon: 'location', text: 'Lagos, Nigeria', srLabel: 'Location' },
	{ icon: 'mail', text: CONTACT_EMAIL, href: CONTACT_MAILTO, srLabel: 'Email' },
	{ icon: 'linkedin', text: 'LinkedIn', href: linkedIn },
	{ icon: 'globe', text: 'samuel-kelechi.netlify.app', href: 'https://samuel-kelechi.netlify.app', srLabel: 'Website' },
	{ icon: 'briefcase', text: '5 years in product design (since 2021)', srLabel: 'Experience' },
	{ icon: 'building', text: 'Consumer fintech, health-tech, ed-tech, B2B, SaaS and other business models', srLabel: 'Industries' },
];

/** Under the Skills heading. */
export const cvSkills: CvChipGroup[] = [
	{
		label: 'Design',
		items: [
			'Product design',
			'Payments and transfers',
			'Onboarding and KYC',
			'Error and failure states',
			'Compliance flows',
			'Design systems',
			'Design tokens',
			'Interaction design',
			'User flows',
			'Usability testing',
			'A/B testing',
			'Accessibility (WCAG)',
			'UX writing',
			'Design engineering',
			'Prototyping in code',
			'Design systems in code',
		],
	},
];

export interface CvRole {
	/** Shown as "<role> | <context>". */
	role: string;
	context: string;
	/** As written, e.g. "January 2024 - Present". */
	dates: string;
	/** One bullet each, in order. */
	points: string[];
}

/** Under the Experience heading, shown in this order. Add a role by adding an entry. */
export const cvExperience: CvRole[] = [
	{
		role: 'Product Designer',
		context: 'Freelance, Remote',
		dates: 'January 2024 - Present',
		points: [
			'Continuous design of product interfaces, with a user centered focus, due diligence (for fintech/data centered products) and seamless onboarding workflows.',
			'Grew traffic 20% and usage 36% for a product, using usability sessions with real customers and A/B tests to choose what to change.',
			'Raised transaction success rate for payment apps by reworking payment flows, confirmations and error states.',
			'Worked in several agile teams, with product owners, business analysts, scrum masters, and developers. I turned requests into Figma deliverables that developers built from, then checked builds with QA testers in sanity testing.',
			'Continuous building of design systems for several products, cutting design-to-production time by about 38% (according to the developers I worked with).',
		],
	},
	{
		role: 'Product Designer/Finance Officer',
		context: 'Renmoney MFB, Ikoyi, Lagos',
		dates: 'April - December 2023',
		points: [
			'Worked with compliance and onboarding teams, who both sign-off on every business application, to meet CBN requirements.',
			'Utilized Figma to prototype features that simplify complex financial disclosures for end-users.',
			'Managed design documentations and supported the building of design systems, for the Renmoney mobile App.',
			'Prepared competitive analysis reports and BP-Decks on product usability and pain points.',
		],
	},
	{
		role: 'Legal Associate',
		context: 'Tsumba & Tsumba LP, Ikoyi, Lagos',
		dates: 'January - March 2023',
		points: [
			'Conducted regulatory research and analysis, interpreting complex statutes to provide actionable legal insights on various business niches.',
			'Supported due diligence processes for high-value individual and corporate clients transactions.',
			'Maintained version control and documentation during the legal analysis.',
		],
	},
	{
		role: 'Business Analyst & Researcher',
		context: 'Silknotton Ltd, Remote',
		dates: 'January 2022 - December 2024',
		points: [
			'Analyzed sector-specific requirements and advised on market entry product strategies.',
			'Produced business opportunity reports and presentations that emphasized product shipping with sector-specific standards.',
			'Documented and maintained business model blueprint and possible design take-off brief.',
		],
	},
	{
		role: 'Jnr. Product Designer',
		context: 'PayFlux Technologies, Remote',
		dates: 'November 2021 - August 2022',
		points: [
			'Designed and optimized end-to-end onboarding flows by 28%, integrating compliance requirements, and reducing onboarding friction by 40%.',
			'Built a scalable design system for the digital products, ensuring consistency across mobile and web platforms.',
			'Collaborated with compliance and engineering teams to embed fraud detection triggers and transaction monitoring, into UX flows.',
			'Conducted usability testing on dashboards, improving user insights, retention and engagement metrics.',
		],
	},
];

export interface CvLanguage {
	name: string;
	level: string;
}

/** Under the Languages heading, below Tools. */
export const cvLanguages: CvLanguage[] = [
	{ name: 'English', level: 'Native & very fluent' },
	{ name: 'Igbo', level: 'Native & very fluent' },
	{ name: 'Dutch', level: 'Writing, reading & basic speaking' },
];

export interface CvEducation {
	/** Institution and location, as the heading. */
	institution: string;
	/** Qualification, on its own line below the institution. */
	qualification: string;
	dates: string;
	/** Optional class or grade, shown below the dates. */
	grade?: string;
}

/** Under the Education heading, below Languages, shown in this order. */
export const cvEducation: CvEducation[] = [
	{
		institution: 'Nigerian Law School, Port -Harcourt, Nigeria',
		qualification: '(B.L) Law',
		dates: 'February 2024 - November 2024',
		grade: '(Second-Class Upper)',
	},
	{
		institution: 'University of Calabar, Calabar, Nigeria',
		qualification: '(LL.B) Law',
		dates: 'September 2017 - January 2023',
		grade: '(Second-Class Upper)',
	},
	{
		institution: 'Google Product Design (UI/UX), Remote',
		qualification: 'Google Certified',
		dates: 'September 2021 - January 2022',
	},
	{
		institution: 'Beryl Comprehensive College, Port -Harcourt, Nigeria',
		qualification: 'SSCE',
		dates: 'September 2009 - June 2015',
	},
];

/** Under the Tools heading. */
export const cvTools: CvChipGroup[] = [
	{ label: 'Design', items: ['Figma', 'Mobbin'] },
	{ label: 'Build with AI', items: ['Claude Code', 'Cursor', 'Codex'] },
	{ label: 'Code', items: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'HTML, CSS, JavaScript'] },
	{ label: 'Data & Hosting', items: ['Supabase', 'PostHog', 'Vercel', 'Netlify'] },
	{ label: 'Team work', items: ['Jira', 'Agile and Scrum', 'ClickUp', 'Slack'] },
];
