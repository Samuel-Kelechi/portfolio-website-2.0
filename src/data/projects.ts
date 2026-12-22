/**
 * Project data for the homepage lineup, the footer, and the detail pages at
 * /projects/[slug]. The layouts read everything from here, so replacing a
 * project's placeholders never means editing a component.
 *
 * TEMPORARY: project-05 (Bonsai) has real card content, information row, live link,
 * colors, information columns, summary, and images, but its image heading and caption
 * are placeholders, as is every other project. Replace placeholders with confirmed
 * content from docs/CONTENT_INVENTORY.md before launch, then set isPlaceholder to
 * false. Don't invent project facts.
 */

export type ProjectType = 'case-study' | 'live-project';

export interface ProjectLogo {
	/** File in public/, e.g. "/images/projects/<slug>/logo.svg". */
	src: string;
	/** Optional version for the dark theme. */
	srcDark?: string;
}

export interface ProjectAccentColors {
	/** Card hover line, and the background behind the card's number and logo. */
	fill: string;
	/** The number and the logo artwork on `fill`. Aim for 4.5:1 against it. */
	onFill: string;
	/** Chip text on the card, and the live link on hover. Aim for 4.5:1 on the page. */
	text: string;
}

export interface ProjectAccent {
	light: ProjectAccentColors;
	dark: ProjectAccentColors;
}

export interface ProjectImageFile {
	/**
	 * File in public/, e.g. "/images/projects/<slug>/01.jpg" (JPEG, PNG, WebP,
	 * AVIF, or SVG). At least 2400px wide stays sharp on high-density screens.
	 * Shown whole at its own proportions. Null shows an image placeholder.
	 */
	src: string | null;
	/** Describes the image for screen readers. Required once src is set. */
	alt: string;
}

interface ProjectImageText {
	/** Optional short text above the image, such as a date or screen name. */
	note?: string;
	/** Short title for the image, shown beside its number and in the viewer. */
	heading: string;
	/** Shown below the heading: what the screenshot shows, or what problem the feature solves. */
	caption: string;
}

/**
 * One image, or an Old / New pair that shares one frame, number, heading, and
 * caption, with a toggle to switch. Files of the same proportions work best.
 */
export type ProjectImage = ProjectImageText &
	(
		| (ProjectImageFile & { comparison?: undefined })
		| {
				src?: undefined;
				alt?: undefined;
				comparison: {
					/** The original interface. */
					old: ProjectImageFile;
					/** The redesigned interface. Shown first. */
					new: ProjectImageFile;
				};
		  }
	);

/** The toggle's options, left to right. */
export const comparisonVersions = [
	{ key: 'old', label: 'Old' },
	{ key: 'new', label: 'New' },
] as const;

export interface ProjectHighlight {
	heading: string;
	/** A sentence or two below the heading. */
	text: string;
	/** Short label below the text, shown in capitals. */
	label: string;
}

/** One paragraph per entry. The headings are fixed in ProjectSummary.astro. */
export interface ProjectSummary {
	/** "The problem" */
	problem: string;
	/** "What we built" */
	whatWeBuilt: string;
	/** "My part" */
	myPart: string;
	/** "The result" */
	result: string;
}

export interface Project {
	/** URL segment: /projects/<slug> */
	slug: string;
	/** Two-digit display number, e.g. "01". */
	number: string;
	type: ProjectType;
	/** While true, the detail page is titled "(placeholder)" and kept out of search results. */
	isPlaceholder: boolean;
	/** Shown on the homepage card, the film strip, and the detail page. Null shows placeholders. */
	logo: ProjectLogo | null;
	name: string;
	/** What the product is. Shown on the homepage card and the detail page. */
	description: string;
	/**
	 * Homepage card only: a file in public/. Fills a 16:10 area from the top of the
	 * image, cutting off what doesn't fit. Without it, the card shows a placeholder.
	 */
	cardImage?: string;
	/** Homepage card only. */
	tags: string[];

	/** Detail page information row. */
	role: string;
	team: string;
	scope: string;
	platforms: string;
	/** A year or a range with an en dash, e.g. "2025–2026". */
	years: string;

	/**
	 * Live projects only: the full address of the live product, starting with
	 * "https://". Shown below the information row. Null shows a "coming soon"
	 * placeholder without a link. Ignored for case studies.
	 */
	liveUrl?: string | null;
	/** Live projects only: the link's text. Without it, the link reads "View live product". */
	liveLabel?: string;
	/** The project's own colors. Without them, the site's colors are used. */
	accent?: ProjectAccent;

	/**
	 * Screenshots on the detail page, in display order. Add one entry per image;
	 * the numbers (01, 02, 03...) follow the order. An empty list hides the area.
	 */
	images: ProjectImage[];

	/** The three information columns below the images, left to right. */
	highlights: [ProjectHighlight, ProjectHighlight, ProjectHighlight];

	/** The "To cut the long story short" section. */
	summary: ProjectSummary;
}

export const projectTypeLabels: Record<ProjectType, string> = {
	'case-study': 'Case study',
	'live-project': 'Live project',
};

export const projects: Project[] = [
	{
		slug: 'project-01',
		number: '01',
		type: 'case-study',
		isPlaceholder: true,
		logo: null,
		name: 'Project 01',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
	{
		slug: 'project-02',
		number: '02',
		type: 'case-study',
		isPlaceholder: true,
		logo: null,
		name: 'Project 02',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
	{
		slug: 'project-03',
		number: '03',
		type: 'case-study',
		isPlaceholder: true,
		logo: null,
		name: 'Project 03',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
	{
		slug: 'project-04',
		number: '04',
		type: 'case-study',
		isPlaceholder: true,
		logo: null,
		name: 'Project 04',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
	{
		slug: 'project-05',
		number: '05',
		type: 'live-project',
		isPlaceholder: true,
		logo: { src: '/images/projects/project-05/bonsai-logo.png' },
		name: 'Bonsai',
		description: 'A unified platform for service businesses',
		cardImage: '/images/projects/project-05/01-new.png',
		tags: ['In use', 'Web', '2024'],
		role: 'Designer, one of the team',
		team: '6 designers, 4 developers',
		scope: 'Businesses',
		platforms: 'Web',
		years: '2024',
		liveUrl: 'https://hellobonsai.com',
		liveLabel: 'Visit: hellobonsai.com',
		// #22ad01 is the green in bonsai-logo.png; the others are shades of it.
		accent: {
			light: { fill: '#22ad01', onFill: '#062b00', text: '#146b00' },
			dark: { fill: '#22ad01', onFill: '#062b00', text: '#2fc70a' },
		},
		images: [
			{
				comparison: {
					old: {
						src: '/images/projects/project-05/01-old.png',
						alt: 'Old Bonsai homepage: the headline “Run your entire business in one place” and an email sign-up field, beside a photo of a smiling person in glasses framed by green leaves.',
					},
					new: {
						src: '/images/projects/project-05/01-new.png',
						alt: 'New Bonsai homepage: the centered headline “The unified platform for service businesses” and a “Try Bonsai for free” button, above a row of product features and a preview of the Projects screen.',
					},
				},
				heading: 'Placeholder image heading',
				caption: 'Caption coming soon.',
			},
		],
		highlights: [
			{ heading: '5000+', text: 'Agencies and consultancies', label: 'Source: Bonsai database' },
			{ heading: '4.5 / 5', text: 'Ratings on G2 and Capterra', label: 'Source: Crunchbase' },
			{ heading: '406,900+', text: 'Monthly web visits', label: 'Source: Crunchbase' },
		],
		summary: {
			problem: 'Agencies and service businesses rely on disconnected tools for CRM, proposals, time tracking, and invoicing, leading to context-switching, manual data entry, and lost client details after video calls.',
			whatWeBuilt: 'An all-in-one client management workspace integrated with Zoom that connects the entire client lifecycle, from initial intake and AI meeting summaries to project delivery and automated billing.',
			myPart: 'Onboarding & Conversion: Redesigning the proposal-to-contract-to-invoice handoff so clients can sign and pay without creating an account.',
			result: 'A unified workflow that eliminates tool fragmentation, backed by strong user satisfaction (4.3/5 on G2, 4.6/5 on Capterra) and adoption across more than 5,000 agencies and consultancies.',
		},
	},
	{
		slug: 'project-06',
		number: '06',
		type: 'live-project',
		isPlaceholder: true,
		logo: null,
		name: 'Project 06',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		liveUrl: null,
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
	{
		slug: 'project-07',
		number: '07',
		type: 'live-project',
		isPlaceholder: true,
		logo: null,
		name: 'Project 07',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		liveUrl: null,
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
	{
		slug: 'project-08',
		number: '08',
		type: 'live-project',
		isPlaceholder: true,
		logo: null,
		name: 'Project 08',
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
		role: 'TBD',
		team: 'TBD',
		scope: 'TBD',
		platforms: 'TBD',
		years: 'TBD',
		liveUrl: null,
		images: [{ src: null, alt: '', heading: 'Placeholder image heading', caption: 'Caption coming soon.' }],
		highlights: [
			{ heading: 'Placeholder heading 1', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 1' },
			{ heading: 'Placeholder heading 2', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 2' },
			{ heading: 'Placeholder heading 3', text: 'Placeholder supporting text. Details coming soon.', label: 'Placeholder label 3' },
		],
		summary: {
			problem: 'Placeholder: the problem this project set out to solve. Details coming soon.',
			whatWeBuilt: 'Placeholder: what the team built to solve it. Details coming soon.',
			myPart: 'Placeholder: my role and what I was responsible for. Details coming soon.',
			result: 'Placeholder: what changed once it shipped. Details coming soon.',
		},
	},
];

export const projectHref = (project: Project) => `/projects/${project.slug}`;

/**
 * A project's accent as CSS custom properties, for a style attribute. Each value
 * follows the theme. Components fall back to the site's colors when it's undefined.
 */
export const projectAccentStyle = ({ accent }: Project) =>
	accent &&
	(
		[
			['fill', 'fill'],
			['on-fill', 'onFill'],
			['text', 'text'],
		] as const
	)
		.map(([name, key]) => `--project-${name}: light-dark(${accent.light[key]}, ${accent.dark[key]})`)
		.join('; ');
