/**
 * Project data for the homepage lineup, the footer, and the detail pages at
 * /projects/[slug]. The layouts read everything from here, so replacing a
 * project's placeholders never means editing a component.
 *
 * TEMPORARY: six projects, Beamo (01), Subtrack (02), Orbit (03), Bonsai (04),
 * MacroFactor (05), and The Athletic (06), in display order (the former
 * placeholder Projects 04 and 08 were removed, user request, 2026-12-30). All six
 * have real content and a case study built from the user's material, but some
 * of their details are TBD or drafts awaiting approval, and the open questions in
 * their `confirm` fields need the user's answers, so all six stay marked as
 * placeholders.
 * Replace placeholders with confirmed content from docs/CONTENT_INVENTORY.md before
 * launch, then set isPlaceholder to false. Don't invent project facts.
 */

export type ProjectType = 'case-study' | 'live-project';

export interface ProjectLogo {
	/** File in public/, e.g. "/images/projects/<slug>/logo.svg". */
	src: string;
	/** Optional version for the dark theme. */
	srcDark?: string;
	/**
	 * Optional tile color behind the logo, in both themes, e.g. "#ffffff". With it,
	 * the homepage card shows the logo in its own colors on this color instead of
	 * redrawing its shape in the accent, and the detail page puts the
	 * logo on a tile of this color.
	 */
	background?: string;
}

export interface ProjectAccentColors {
	/** Card hover line, and the background behind the card's number and logo. */
	fill: string;
	/** The number and the logo artwork on `fill`. Aim for 4.5:1 against it. */
	onFill: string;
	/** Chip text on the card, and the live link on hover. Aim for 4.5:1 on the page. */
	text: string;
	/** Optional chip text on the card, instead of `text`. Aim for 4.5:1 on the chip. */
	tagText?: string;
	/** Optional chip background on the card. Without it, chips use --bg-sunken. */
	tagBackground?: string;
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
					/** The original interface, or the left-hand view when `labels` is set. */
					old: ProjectImageFile;
					/** The redesigned interface, or the right-hand view. Shown first unless `shownFirst` says otherwise. */
					new: ProjectImageFile;
					/**
					 * Optional toggle text for two views that aren't old and new, such as
					 * { old: 'Student', new: 'Tutor' }. Without it, the toggle reads Old / New.
					 */
					labels?: { old: string; new: string };
					/** Optional accessible name for the toggle. Defaults to "Product version". */
					toggleLabel?: string;
					/** Which version shows first. Defaults to 'new'. */
					shownFirst?: 'old' | 'new';
				};
		  }
	);

/** The toggle's options, left to right. */
export const comparisonVersions = [
	{ key: 'old', label: 'Old' },
	{ key: 'new', label: 'New' },
] as const;

type ProjectComparison = NonNullable<ProjectImage['comparison']>;

/** A comparison's toggle options, left to right, with its own labels when it has them. */
export const comparisonOptions = (comparison: ProjectComparison) =>
	comparisonVersions.map(({ key, label }) => ({ key, label: comparison.labels?.[key] ?? label }));

export interface ProjectHighlight {
	heading: string;
	/** A sentence or two below the heading. */
	text: string;
	/** Short label below the text, shown in capitals. */
	label: string;
}

/**
 * One paragraph per entry. The headings are fixed in ProjectSummary.astro, except
 * that a project can retitle "What we built".
 */
export interface ProjectSummary {
	/** "The problem" */
	problem: string;
	/** "What we built", or `whatWeBuiltHeading` */
	whatWeBuilt: string;
	/** Optional heading instead of "What we built", e.g. for work that is still a design. */
	whatWeBuiltHeading?: string;
	/** "My part" */
	myPart: string;
	/** "The result" */
	result: string;
}

/**
 * How a group of screenshots is arranged. Without one, frames take the full
 * width (two side by side in a case study from 64rem).
 * - 'phones': each frame fits a phone screen's proportions. One screen is shown
 *   large and centered; two sit side by side from 40rem; three sit across from
 *   64rem, two plus one centered between 40 and 64rem, and one per row below.
 * - 'spotlight' (case study only, one image): a single phone screen beside the
 *   decision's text from 64rem, below it on smaller screens.
 * - 'steps' (case study only, two or more images): one full-width frame at a
 *   time, with a numbered button per screen (named by its heading) and Previous /
 *   Next. For a flow whose screens follow one another. Without JavaScript the
 *   frames stack.
 */
export type ProjectFrameLayout = 'phones' | 'spotlight' | 'steps';

/**
 * Optional title, text, and layout for the images above the information
 * columns, shown as one group.
 */
export interface ProjectImageGroup {
	title: string;
	/** A sentence or two beside the title. */
	text: string;
	layout?: 'phones';
}

/**
 * Optional long-form case study, shown after the summary. Beamo, Subtrack, Orbit,
 * Bonsai, MacroFactor, and The Athletic have one so far; projects without it keep the standard page. Every claim must come from the
 * project's screenshots or the facts the user supplied. Anything that still needs
 * the user's confirmation goes in a `confirm` field, which shows only on the local
 * development server and never in the built site.
 */
export interface ProjectCaseStudy {
	/** "Project overview": one paragraph per entry. */
	overview: string[];
	/** Optional heading for the problems, instead of "The problems". */
	problemsTitle?: string;
	/** Optional sentence below that heading. */
	problemsIntro?: string;
	/** The problems behind the decisions, each with an id such as "P1". */
	problems: ProjectProblem[];
	/** Chapters in display order. They also make up the journey diagram. */
	chapters: ProjectChapter[];
	/** Open questions about the whole case study. Local development only. */
	confirm?: string[];
}

export interface ProjectProblem {
	/** Short id, e.g. "P1". Decisions refer to it in `answers`. */
	id: string;
	title: string;
	text: string;
}

export interface ProjectChapter {
	/** Page anchor, e.g. "getting-started". */
	id: string;
	/** Short name for the journey diagram, e.g. "Sign up". */
	step: string;
	title: string;
	/** A sentence or two below the title. */
	intro: string;
	/** Marks the chapter that covers the user's own part of the project. */
	mine?: boolean;
	decisions: ProjectDecision[];
}

/**
 * What a case study entry is, which sets its label and numbering ("Decision 01",
 * "Challenge 01", "Flow 01"; each kind is numbered on its own):
 * - 'decision' (default): the problem, the choice, and why it matters.
 * - 'challenge': a known design challenge, as the challenge, the approach, and
 *   why it matters. Uses the same three fields as a decision.
 * - 'flow': a walk through a group of screens, told in `text` instead.
 */
export type ProjectDecisionKind = 'decision' | 'challenge' | 'flow';

interface ProjectDecisionBase {
	/** Short, active heading, e.g. "Let the contract create the invoices". */
	title: string;
	/** Ids of the problems this decision answers, e.g. ["P2"]. */
	answers?: string[];
	/** Details to look for in the screenshots, such as quoted interface text. */
	callouts?: ProjectCallout[];
	/**
	 * The screenshots for this decision: positions in `images`, from 1. Across the
	 * case study they continue the image order without gaps, after the images shown
	 * above the information columns.
	 */
	images: number[];
	/** Who the decision serves, shown as tags such as "For students". */
	audience?: ProjectAudience[];
	/** Optional small process diagram above the callouts: steps in order. */
	sequence?: ProjectSequenceStep[];
	/** How the screenshots are arranged. See ProjectFrameLayout. */
	layout?: ProjectFrameLayout;
	/** A question for the user. Local development only. */
	confirm?: string;
}

export type ProjectDecision = ProjectDecisionBase &
	(
		| {
				kind?: 'decision' | 'challenge';
				/** The user or business problem, or the challenge. */
				problem: string;
				/** What the screenshot shows the product doing about it. */
				choice: string;
				/** Why that choice matters. */
				why: string;
				text?: undefined;
		  }
		| {
				kind: 'flow';
				/** What happens across the screens, and why it's arranged that way. One paragraph per entry. */
				text: string[];
				problem?: undefined;
				choice?: undefined;
				why?: undefined;
		  }
	);

export type ProjectAudience = 'students' | 'tutors';

export const projectAudienceLabels: Record<ProjectAudience, string> = {
	students: 'For students',
	tutors: 'For tutors',
};

export interface ProjectSequenceStep {
	/** Short step name, e.g. "Trial lesson". */
	label: string;
	/** Optional detail below it, e.g. "Free". */
	text?: string;
}

export interface ProjectCallout {
	/** Short label, shown in capitals, e.g. "On screen". */
	label: string;
	text: string;
}

export interface Project {
	/**
	 * The page's one canonical URL segment, /projects/<slug>/, from the project's
	 * current name: lowercase, words joined by hyphens, e.g. "subtrack". Every link,
	 * the page route, and the redirects come from it. When a project is renamed,
	 * change it and move the old value to `formerSlugs`.
	 */
	slug: string;
	/**
	 * Earlier slugs that may be bookmarked or shared. Each gets a permanent (301)
	 * redirect to the current URL, from the generated public _redirects file
	 * (src/pages/[redirects].ts).
	 */
	formerSlugs?: string[];
	/** Two-digit display number, e.g. "01". */
	number: string;
	type: ProjectType;
	/** While true, the detail page is titled "(placeholder)" and kept out of search results. */
	isPlaceholder: boolean;
	/** Shown on the homepage card and the detail page. Null shows placeholders. */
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
	/** Optional title, text, and layout for the images above the information columns. */
	imageGroup?: ProjectImageGroup;

	/** The three information columns below the images, left to right. */
	highlights: [ProjectHighlight, ProjectHighlight, ProjectHighlight];

	/** The "To cut the long story short" section. */
	summary: ProjectSummary;

	/** Optional long-form case study after the summary. */
	caseStudy?: ProjectCaseStudy;
}

export const projectTypeLabels: Record<ProjectType, string> = {
	'case-study': 'Case study',
	'live-project': 'Live project',
};

export const projects: Project[] = [
	{
		slug: 'beamo',
		formerSlugs: ['project-01'],
		number: '01',
		type: 'case-study',
		isPlaceholder: true,
		// Cropped from the user's export of the Figma "Logo" frame, with its white
		// background made transparent. Colors unchanged.
		// Shown in its own colors on white, as in the designs (user request, 2026-12-29).
		logo: { src: '/images/projects/project-01/beamo-logo.png', background: '#ffffff' },
		name: 'Beamo',
		description: 'A platform that connects students with tutors',
		cardImage: '/images/projects/project-01/01-hero.png',
		tags: ['Design', 'Students & tutors', 'Nigeria'],
		role: 'Designer',
		team: 'Solo',
		scope: 'E-learning',
		platforms: 'Web',
		years: '2025',
		// #002b8f is the navy in the Beamo logo and the designs' buttons (the hover
		// line, by user request). Text uses the logo's orange: #993600, the designs'
		// progress-bar shade, on light pages, and #ff5a00 itself on dark ones.
		accent: {
			// Card chips: white text (user request), on navy in light mode so it reads.
			light: { fill: '#002b8f', onFill: '#ffffff', text: '#993600', tagText: '#ffffff', tagBackground: '#002b8f' },
			dark: { fill: '#002b8f', onFill: '#ffffff', text: '#ff5a00', tagText: '#ffffff' },
		},
		images: [
			{
				src: '/images/projects/project-01/01-hero.png',
				alt: 'Beamo landing page: the headline “Learn what matters to you, from someone who knows it.”, a line about finding trusted tutors for school subjects, creative skills, technology, languages and more, “Find your tutor” and “Become a tutor” buttons, and a grid of photos: a video-editing desk, cameras, sheet music, code, and a student on a video call with a tutor.',
				note: 'Landing page',
				heading: 'The promise on the front door',
				caption: 'The landing page leads with “Learn what matters to you, from someone who knows it.” and offers two ways in: find a tutor, or become one.',
			},
			// From here on, the case study's screenshots, in the order it shows them.
			// Sources are recorded in docs/CONTENT_INVENTORY.md.
			{
				src: '/images/projects/project-01/02-find-tutors.png',
				alt: 'Find tutors page. Filters on the left are set to Mathematics, a price of 50000 to 120000 naira per 12 lessons, Senior secondary, and 1–3 years’ experience. The heading reads “We found 128 available tutors for you.” Six tutor cards each show a photo, a badge such as Professional, Expert tutor or Verified, years of experience, subject, levels, price per 12 lessons, rating, students and lessons, with “Book trial lesson” and “Send message” buttons.',
				note: 'Find tutors',
				heading: 'Filters in the student’s terms',
				caption: 'The student filters by subject, price per 12 lessons, learning level, and experience. Every card offers a trial lesson or a message.',
			},
			{
				src: '/images/projects/project-01/03-tutor-profile.png',
				alt: 'Tutor profile for Samuel Kelechi, an Expert tutor with 3+ years’ experience, teaching Mathematics at Senior secondary and Undergraduate level, in English and Igbo, in 60-minute lessons. Below: a profile summary, teaching style tags (Interactive, concept-based, Practice-heavy, Exam-focused), Expert tutor and Verified badges, a lesson rating of 4.8 Knowledge, 4.6 Clarity, 5.0 Engagement and 4.8 Value based on 51 anonymous ratings, three student reviews, and related tutors. A side panel shows N105,000 per 12 lessons, Book trial lesson, Send message, Saved, Share tutor profile, and notes: Popular, usually responds within 2 hours, 96% attendance rate.',
				note: 'Tutor profile',
				heading: 'How a tutor teaches, not just a score',
				caption: 'Teaching style tags, a rating split into four qualities, reviews, and signs of reliability sit beside the price and the two actions.',
			},
			{
				src: '/images/projects/project-01/04-messages.png',
				alt: 'Messages page. In the chat with Samuel Kelechi, the student writes that they understand most mathematics topics but really struggle with algebra and word problems, and that they are in senior secondary, preparing for WAEC. The tutor replies that he will give guided questions and gradually reduce the help, and the student asks to book a trial class. A details panel shows the tutor’s rating and price, Share and Saved buttons, three steps (Select time, Make a payment, Start lesson in the Beamo classroom), and a Book trial lesson button.',
				note: 'Messages',
				heading: 'The struggle, in the student’s words',
				caption: 'Before booking, the student tells the tutor what’s hard, and the tutor answers with an approach. The steps to a first lesson sit beside the chat.',
			},
			{
				src: '/images/projects/project-01/05-book-trial.png',
				alt: 'Book your trial lesson dialog over the messages page, subtitled “Discuss your learning needs and plan with your tutor”. A week from Sep 28 to Oct 4, 2026 with Wednesday 30 selected, and time slots under Morning, Afternoon and Evening with 11:30 selected. A note reads “Your trial lesson, is completely free. No payment required”, above a Continue button.',
				note: 'Trial booking, step 1 of 2',
				heading: 'Pick a time for a free lesson',
				caption: 'The student picks a day and a time slot, and the dialog says the trial is free before they continue.',
			},
			{
				src: '/images/projects/project-01/06-trial-details.png',
				alt: 'Trial lesson details dialog: the tutor Samuel Kelechi with his rating, students and lessons; Wednesday 30 September, 11:30am to 12:30pm, with an “Add to your calendar” link; Subject Mathematics, Lesson fee N0.00, Processing fee N0.00, Total N0.00; and a Confirm booking button.',
				note: 'Trial booking, step 2 of 2',
				heading: 'A total of zero',
				caption: 'Before confirming, the details list the tutor, the time, and the subject, with a lesson fee, processing fee, and total of N0.00.',
			},
			{
				src: '/images/projects/project-01/07-booking-confirmed.png',
				alt: 'Confirmation page with photos of the tutor and the student, “Awesome! Sophia”, and the heading “We’ll inform Samuel right away”. A card lists Mathematics; Wednesday, September 30, 11:30am to 12:30pm; and “Your lesson will take place securely inside Beamo’s learning room”, with a “Go to learning hub” button.',
				note: 'Booking confirmed',
				heading: 'The tutor hears right away',
				caption: 'The confirmation says the tutor will be told at once, repeats the lesson details, and points to the learning hub.',
			},
			{
				src: '/images/projects/project-01/08-hub-trial-lesson.png',
				alt: 'Learning hub page, “Keep track of your schedules and progress”, with tabs for Lessons, Calendar, Tutors, Classroom and Lesson statistics. An “Upcoming trial lesson” card shows Mathematics with Samuel on Tuesday, September 29, 9:00 to 10:00 AM, with an Enter classroom button and, under “Before your trial lesson”, buttons to “Test your classroom” and “Share your learning needs”.',
				note: 'Learning hub',
				heading: 'Two things to do before the trial',
				caption: 'The trial waits in the learning hub with two tasks: test the classroom, and share learning needs with the tutor.',
			},
			{
				src: '/images/projects/project-01/09-classroom-entry.png',
				alt: 'Dark classroom entry screen with a camera preview, controls for Microphone, Camera and Background, and a “Test your device” link. Beside it: “Mathematics with Samuel”, “Your class is scheduled for Wednesday, September 30 at 11:30am”, and an Enter classroom button.',
				note: 'Before entering the classroom',
				heading: 'A device check at the door',
				caption: 'Before entering, the student sees their camera, can test their microphone, camera, and background, and is reminded when the class starts.',
			},
			{
				src: '/images/projects/project-01/10-classroom.png',
				alt: 'Dark classroom screen titled “Mathematics with Samuel”, with “Time left: 60:00”, a small self-view tile labeled You, the message “Trial lesson begins in 00:56s”, and a toolbar with Microphone, Camera, Share screen, Whiteboard, Materials, Chats, More, and a red Leave lesson button.',
				note: 'Classroom',
				heading: 'One room for teaching',
				caption: 'The classroom counts down to the start and shows the time left, with screen sharing, a whiteboard, materials, and chat in one toolbar.',
			},
			{
				src: '/images/projects/project-01/11-trial-review.png',
				alt: 'The classroom at “Time left: 00:00”, dimmed behind a dialog asking “How was your experience?”, with five empty stars, a text box reading “What did you think about the lesson? (optional)”, and a Submit button.',
				note: 'After the trial',
				heading: 'Feedback while it’s fresh',
				caption: 'When the time runs out, the classroom asks for a star rating and an optional comment.',
			},
			{
				src: '/images/projects/project-01/12-payment.png',
				alt: 'Payment page. Booking details show the tutor Samuel Kelechi and Wednesday 30 September, 11:30am to 12:30pm, lesson 1 of 12. Subscription details list Subject Mathematics, Total lessons 12, Lesson fee N105,000.00, Processing fee N129.00, and Total N105,129.00. Payment methods are Card, Bank transfer, Google pay and Apple pay, with card fields, “Save this card for future payments”, and a “Continue and pay N105,129.00” button. Below it: “Your payment is held securely by Beamo. The tutor becomes eligible for payout after completing all 12 lessons, subject to Beamo’s lesson and dispute policies.”',
				note: 'Payment',
				heading: 'Twelve lessons, and when the tutor is paid',
				caption: 'Checkout sells the twelve lessons together and says, under the pay button, that the tutor is paid only after all twelve are completed.',
			},
			{
				src: '/images/projects/project-01/13-hub-lessons.png',
				alt: 'Learning hub Lessons tab. The upcoming lesson, Mathematics with Samuel on Tuesday, September 29, has Enter classroom, a progress bar reading “Lesson 1 of 12 Completed”, and buttons to test the classroom and share learning needs. Under “Up next”: Mathematics with Samuel (lesson 1 of 12), Photography with Sapphire (lesson 10 of 12) and Chemistry with Adesewa (lesson 1 of 12), each with a message button and Reschedule.',
				note: 'Learning hub: lessons',
				heading: 'Every plan as progress',
				caption: 'Each upcoming lesson shows how far through the twelve the student is, with buttons to message the tutor or reschedule.',
			},
			{
				src: '/images/projects/project-01/14-hub-calendar.png',
				alt: 'Learning hub Calendar tab showing the week of Sep 28 to Oct 4, 2026, with lessons with Samuel on Monday and Friday from 9:30 to 10:30am, and with Adesewa on Tuesday from 14:00 to 15:00pm.',
				note: 'Learning hub: calendar',
				heading: 'The week at a glance',
				caption: 'A week view puts lessons with every tutor side by side.',
			},
			{
				src: '/images/projects/project-01/15-hub-tutors.png',
				alt: 'Learning hub Tutors tab listing Samuel Kelechi (Mathematics, 10 lessons to schedule, N105,000 per 12 lessons), Sapphire (Photography, 12 lessons to schedule, N98,500 per 12 lessons) and Adesewa (Chemistry, 6 lessons to schedule, N113,700 per 12 lessons), each with a message button and Schedule lesson.',
				note: 'Learning hub: tutors',
				heading: 'Lessons left to schedule',
				caption: 'For each tutor, the hub shows the lessons still to schedule and the price per 12 lessons, with a button to schedule the next one.',
			},
			{
				comparison: {
					old: {
						src: '/images/projects/project-01/16-home-student.png',
						alt: 'Student home page: “Hello! Sophia. Here’s what’s happening with your learning today.” The upcoming lesson, Mathematics with Samuel on Tuesday, September 29, 9:00 to 10:00 AM, has Enter classroom and a progress bar at “Lesson 1 of 12 Completed”, and under “Before your next lesson”, buttons to “Test your classroom” and “Share your learning needs”.',
					},
					new: {
						src: '/images/projects/project-01/16-home-tutor.png',
						alt: 'Tutor home page: “Hello! Samuel. Here’s what’s happening with your teaching today.” The header shows a balance of N500k. The upcoming lesson, Mathematics with Sophia on Tuesday, September 29, 9:00 to 10:00 AM, has Enter classroom and “Lesson 1 of 12 Completed”, and under “Before your next lesson”, buttons to “Test your classroom” and “Share your lesson outline”. Below it, a Beamo Tutors Seminar card with a Register here button.',
					},
					labels: { old: 'Student', new: 'Tutor' },
					toggleLabel: 'Home page for',
					shownFirst: 'old',
				},
				note: 'Home page',
				heading: 'One home, two sides of the plan',
				caption: 'Switch between Student and Tutor: the same lesson card asks the student to share their learning needs, and the tutor to share a lesson outline.',
			},
			{
				src: '/images/projects/project-01/17-tutor-balance.png',
				alt: 'Tutor home page with the balance in the header opened: N500,750.64 available balance, a Withdraw money button, and a Transaction history button.',
				note: 'Tutor balance',
				heading: 'Earnings one click away',
				caption: 'The balance in the tutor’s header opens to the full amount, with buttons to withdraw money and see the transaction history.',
			},
		],
		// The three facts the user supplied about how Beamo works. Not results.
		highlights: [
			{ heading: 'Free', text: 'The first lesson with a tutor is a trial, with no payment required.', label: 'Trial lesson' },
			{ heading: '12 lessons', text: 'Completed before a tutor is paid. Until then, Beamo holds the payment.', label: 'Payout rule' },
			{ heading: '2 sides', text: 'Each learning plan accounts for the student’s needs and the tutor’s plan.', label: 'Learning plan' },
		],
		summary: {
			problem: 'Students in Nigeria can find it difficult to find a tutor and to learn effectively online, and tutors need to understand where each student is struggling.',
			whatWeBuiltHeading: 'What I have designed so far',
			whatWeBuilt: 'Beamo, a platform that connects students with tutors: search and profiles, messaging, a free trial lesson, an online classroom, payment for twelve lessons, and a learning hub that tracks progress. Each learning plan accounts for the student’s needs and the tutor’s plan, and tutors are paid once 12 lessons are completed.',
			myPart: 'All the user journeys have been designed by me so far.',
			result: 'Beamo is still in the design phase, with development in sight.',
		},
		// Built from the user's Figma file (exports in the user's Beamo folder) and
		// the context they supplied. Every claim must be visible in a screen or
		// supplied by the user. `confirm` questions show only on the local
		// development server.
		caseStudy: {
			overview: [
				'Beamo connects students with tutors, and helps tutors understand where each student is struggling. In the words of its landing page, students learn what matters to them from someone who knows it, in one classroom built for teaching and learning.',
				'It starts from a difficulty students in Nigeria can face: finding a tutor, and learning effectively online. Two rules shape the flows: the first lesson with a tutor is a free trial, and a tutor is paid only once 12 lessons are completed. The learning plan accounts for both what the student needs and what the tutor plans.',
				'I designed Beamo. The chapters below follow a student, Sophia, from searching for a mathematics tutor to her twelve lessons, then turn to the tutor’s side. The people, prices, and dates in the screens are examples.',
			],
			problems: [
				{
					id: 'P1',
					title: 'Finding a tutor',
					text: 'Students in Nigeria can find it difficult to find a tutor for what they want to learn.',
				},
				{
					id: 'P2',
					title: 'Learning effectively online',
					text: 'Even with a tutor, learning online can be hard to make work.',
				},
				{
					id: 'P3',
					title: 'Knowing where a student struggles',
					text: 'To help, a tutor needs to understand where a student is struggling.',
				},
				{
					id: 'P4',
					title: 'A plan with two authors',
					text: 'A learning plan has to account for both the student’s needs and the tutor’s plan.',
				},
			],
			chapters: [
				{
					id: 'find-a-tutor',
					step: 'Find',
					title: 'Finding a tutor who fits',
					intro: 'The search works in the student’s terms: what they want to learn, their school level, and a price for twelve lessons. Profiles then show how each tutor teaches.',
					decisions: [
						{
							title: 'Filter by what the student is looking for',
							answers: ['P1'],
							audience: ['students'],
							problem: 'A student looking for help needs to narrow many tutors down to a few who teach their subject, at their level, for a price they can pay.',
							choice: 'Find tutors starts from “What do you want to learn?”, then narrows by price per 12 lessons in naira, learning level, and tutor experience. Each filter is a chip that can be removed, with “Clear filters” above. The number of tutors found is the heading, and each card gives the tutor’s badge, experience, subject, levels, price per 12 lessons, rating, students, and lessons, with two ways forward: book a trial lesson, or send a message.',
							why: 'The levels are school stages a student in Nigeria knows, such as Junior secondary and Senior secondary, and every price is for the twelve lessons a plan is made of, the same amount the student pays at checkout.',
							callouts: [
								{ label: 'On screen', text: 'The price filter, “Price per 12 lessons (N)”, set to 50000 – 120000.' },
								{ label: 'Look for', text: 'Levels on each card, such as “Primary • Junior secondary • Senior secondary”.' },
							],
							images: [2],
						},
						{
							title: 'Show how a tutor teaches, not only a score',
							answers: ['P1', 'P2'],
							audience: ['students'],
							problem: 'A single star rating says little about whether a tutor’s way of teaching suits a particular student.',
							choice: 'The profile adds teaching style tags (Interactive, concept-based, Practice-heavy, Exam-focused), the languages the tutor teaches in, and the length of a lesson. The rating is split into Knowledge, Clarity, Engagement, and Value, from anonymous ratings, above written reviews. Beside it, the price and the two actions stay in view with signs of reliability: recent bookings, response time, and attendance rate.',
							why: 'A student can judge fit on the things that shape a lesson, such as clarity or an exam focus, before spending anything.',
							callouts: [
								{ label: 'On screen', text: '“Based on 51 anonymous students lesson rating”, below the four scores.' },
								{ label: 'On screen', text: '“Usually responds within 2 hours” and “96% attendance rate”.' },
							],
							images: [3],
							confirm: 'What makes a tutor Professional, Expert tutor, or Verified? The profile links to “Learn more”, but no screen shows what it says.',
						},
					],
				},
				{
					id: 'share-the-struggle',
					step: 'Talk',
					title: 'Telling the tutor where it’s hard',
					intro: 'Before anything is booked, the student and the tutor can talk. The conversation is where the tutor first learns what the student finds difficult.',
					decisions: [
						{
							title: 'Start with a conversation about the struggle',
							answers: ['P3', 'P4'],
							audience: ['students', 'tutors'],
							problem: 'A tutor can’t plan for a student they know nothing about, and a student may not know whether a tutor can help with their particular problem.',
							choice: 'Messages put the chat beside a details panel. In the example, the student says they struggle with algebra and word problems and are preparing for WAEC, and the tutor replies with an approach: guided questions, with less help as the student improves. The panel keeps the tutor’s rating and price in view and lists the three steps to a first lesson, with Book trial lesson below.',
							why: 'The tutor hears where the student is struggling in the student’s own words, and the student hears how the tutor would teach them, before either commits to a lesson.',
							callouts: [{ label: 'On screen', text: 'The steps beside the chat: Select time, Make a payment, Start lesson in the Beamo classroom.' }],
							images: [4],
							confirm: 'The steps beside the chat include “Make a payment”, but the trial lesson is free. Does that step mean paying for the twelve lessons after the trial?',
						},
					],
				},
				{
					id: 'free-trial',
					step: 'Try',
					title: 'A free first lesson',
					intro: 'The trial is free, and the design says so at each step. From booking to feedback, it stays inside Beamo.',
					decisions: [
						{
							title: 'Say the trial is free at every step',
							answers: ['P3', 'P4'],
							audience: ['students'],
							problem: 'A student booking a first lesson needs to know what it costs and what happens next.',
							choice: 'Booking takes two short steps in a dialog over the chat: pick a day and a morning, afternoon, or evening slot, then confirm the details. The first step says “Your trial lesson, is completely free. No payment required”, and the second lists a lesson fee, processing fee, and total of N0.00. The confirmation says the tutor will be told right away, and the learning hub then holds the lesson with two things to do first: test the classroom, and share learning needs.',
							why: 'The cost is never in doubt, and the time before the lesson is put to use: the student’s learning needs give the tutor something to plan with.',
							sequence: [
								{ label: 'Pick a time', text: 'Morning, afternoon, or evening' },
								{ label: 'Confirm', text: 'Total N0.00' },
								{ label: 'Prepare', text: 'Test the classroom, share learning needs' },
								{ label: 'Trial lesson', text: 'In the Beamo classroom' },
							],
							callouts: [{ label: 'Look for', text: 'The booking dialog’s subtitle: “Discuss your learning needs and plan with your tutor”.' }],
							images: [5, 6, 7, 8],
							confirm: 'What does “Share your learning needs” ask the student for? No screen shows that form, so the page doesn’t describe it.',
						},
						{
							title: 'Keep the whole lesson in one room',
							answers: ['P2'],
							audience: ['students', 'tutors'],
							problem: 'An online lesson only works if the student’s camera and microphone work and the tools for teaching are at hand.',
							choice: 'Before entering, the student sees their camera, can check their microphone, camera, and background, and is reminded when the class starts. Inside, the classroom counts down to the start and shows the time left, with screen sharing, a whiteboard, materials, and chat in one toolbar. When the time runs out, it asks how the lesson was, with five stars and an optional comment.',
							why: 'Setup problems surface before the lesson rather than during it, the teaching happens in one place, and feedback is asked for while the lesson is fresh.',
							callouts: [
								{ label: 'On screen', text: '“Time left: 60:00” and “Trial lesson begins in 00:56s”.' },
								{ label: 'On screen', text: 'Share screen, Whiteboard, Materials, and Chats in the toolbar.' },
							],
							images: [9, 10, 11],
							confirm: 'Do the stars and comments from this review feed the tutor’s lesson rating and reviews on their profile? No screen connects them.',
						},
					],
				},
				{
					id: 'twelve-lessons',
					step: 'Commit',
					title: 'Twelve lessons, then payout',
					intro: 'After the trial, the student pays for twelve lessons with the tutor. Beamo holds the payment, and the tutor is paid once all twelve are completed.',
					decisions: [
						{
							title: 'State the payout rule where the student pays',
							audience: ['students', 'tutors'],
							problem: 'A student paying for twelve lessons at once needs to know what they’re paying for, and what happens to the money.',
							choice: 'Checkout puts the booking beside a breakdown: subject, 12 total lessons, the lesson fee, a processing fee, and the total. Payment takes a card, bank transfer, Google Pay, or Apple Pay. Under the pay button, a line says the payment is held by Beamo and the tutor becomes eligible for payout after completing all 12 lessons, subject to Beamo’s lesson and dispute policies.',
							why: 'The rule is stated at the moment it matters to the student, and it ties the tutor’s pay to completing the whole plan.',
							sequence: [
								{ label: 'Trial lesson', text: 'Free' },
								{ label: 'Pay for 12 lessons', text: 'Held by Beamo' },
								{ label: 'Lessons 1–12', text: 'In the classroom' },
								{ label: 'Tutor payout', text: 'After all 12' },
							],
							callouts: [
								{
									label: 'On screen',
									text: '“The tutor becomes eligible for payout after completing all 12 lessons, subject to Beamo’s lesson and dispute policies.”',
								},
							],
							images: [12],
							confirm: 'Why are tutors paid only after 12 lessons, and what happens if a plan stops early? The page states the rule, but not the reason or the dispute policy.',
						},
						{
							title: 'Track each plan as progress through twelve',
							answers: ['P2'],
							audience: ['students'],
							problem: 'With several tutors and twelve lessons each, a student needs to see where each plan stands and what to do next.',
							choice: 'The learning hub has tabs for lessons, a calendar, and tutors. Lessons shows the next lesson with Enter classroom and a progress bar such as “Lesson 1 of 12 Completed”, then each upcoming lesson with its own progress, a message button, and Reschedule. The calendar shows the week, and Tutors shows how many lessons are left to schedule with each tutor.',
							why: 'Progress through the twelve lessons is always in view, so the student can see how far each plan has come and keep it moving.',
							callouts: [
								{ label: 'Look for', text: '“Lesson 10 of 12 Completed” on Photography with Sapphire.' },
								{ label: 'On screen', text: '“10 lessons to schedule” beside Samuel Kelechi.' },
							],
							images: [13, 14, 15],
							confirm: 'The learning hub also has a Lesson statistics tab, and on some screens a Classroom tab, but neither is designed in the file. Should the page mention them?',
						},
					],
				},
				{
					id: 'tutor-side',
					step: 'Teach',
					title: 'The tutor’s side of the plan',
					intro: 'Tutors use the same home as students, with their own task before each lesson and their earnings in view.',
					decisions: [
						{
							title: 'Give both sides the same home, each with their own task',
							answers: ['P3', 'P4'],
							audience: ['students', 'tutors'],
							problem: 'A learning plan that accounts for the student’s needs and the tutor’s plan needs something from both of them before lessons.',
							choice: 'The student’s and the tutor’s homes share one layout: a greeting, the upcoming lesson with Enter classroom, and progress through the twelve lessons. Under “Before your next lesson”, the student is asked to share their learning needs, and the tutor to share their lesson outline. The tutor’s home also shows their balance and a Beamo Tutors Seminar.',
							why: 'Each side gets one clear task that feeds the same plan, and both see the same lesson and the same progress.',
							callouts: [
								{ label: 'Student', text: '“Share your learning needs”' },
								{ label: 'Tutor', text: '“Share your lesson outline”' },
							],
							images: [16],
							confirm: 'How do the student’s learning needs and the tutor’s lesson outline come together into one learning plan? No screen shows the plan itself.',
						},
						{
							title: 'Keep earnings in the tutor’s header',
							audience: ['tutors'],
							problem: 'A tutor paid after twelve lessons needs to see what they have earned, and get to it.',
							choice: 'The tutor’s header shows a short balance, N500k. Opening it shows the available balance in full, N500,750.64, with Withdraw money and Transaction history.',
							why: 'The money a tutor has earned is always one click away, next to their lessons.',
							images: [17],
							confirm: 'Does the available balance hold only payouts released after completed 12-lesson plans? Is there a view of money Beamo is still holding? No screen shows it.',
						},
					],
				},
			],
			confirm: [
				'Why is the first lesson free? The page describes the trial, but not the reason.',
				'No research findings, metrics, or dates were supplied, so the page has none. Add them if you have them.',
				'The overview says the people, prices, and dates in the screens are examples. Is that right?',
				'May the photos in the designs (tutors, students, and the landing page grid) be published?',
				'The logo is cropped from a 1440 × 1024 export of the Logo frame, so it’s only 99 × 77 px. An SVG export of the mark (“Group 7” in the Logo frame) would stay sharp. Its navy half is also hard to see on the dark theme: is there a version for dark backgrounds?',
				'The screenshots are 1440 px wide. Exporting the frames at 2× from Figma would keep them sharp on high-density screens.',
			],
		},
	},
	{
		slug: 'subtrack',
		formerSlugs: ['project-02'],
		number: '02',
		type: 'case-study',
		isPlaceholder: true,
		// Cropped from the user's "Logo & Splash screen" export: the white mark on
		// its own orange, unchanged (user request, 2026-12-29).
		logo: { src: '/images/projects/project-02/subtrack-logo.png', background: '#ff6b00' },
		name: 'Subtrack',
		description: 'A personal finance app for tracking recurring payments',
		cardImage: '/images/projects/project-02/08-dashboard.png',
		tags: ['Fintech', 'Mobile-first', 'Nigeria'],
		role: 'Designer',
		team: 'Solo',
		scope: 'Fintech',
		platforms: 'Mobile',
		years: '2025',
		// #ff6b00 is the orange of the logo and the designs' buttons; #331500, the
		// dashboard's dark brown, is the number on it (5.7:1). Text uses #994000, the
		// designs' switch shade, on light pages, and #ff6b00 itself on dark ones.
		accent: {
			light: { fill: '#ff6b00', onFill: '#331500', text: '#994000' },
			dark: { fill: '#ff6b00', onFill: '#331500', text: '#ff6b00' },
		},
		// The user's exports in the Subtrack folder, unchanged (780 × 1688). Sources
		// and the screens left out are recorded in docs/CONTENT_INVENTORY.md.
		imageGroup: {
			title: 'Three promises, before sign-up',
			text: 'Onboarding states the whole product in three screens: connect securely, let Subtrack find what you miss, and decide with what it finds. The case study below follows the same order.',
			layout: 'phones',
		},
		images: [
			{
				src: '/images/projects/project-02/01-connect-securely.png',
				alt: 'Subtrack onboarding screen: the Subtrack logo, the heading “Connect Securely”, the line “Connect your banks securely. Track recurring expenses/subscriptions.”, the first of three page dots, “Trusted by 5 million+ users”, a Sign Up button, “I Already Have an Account”, and a note about the Terms and Privacy Policy.',
				note: 'Onboarding, 1 of 3',
				heading: 'Connect securely',
				caption: 'The first promise: connect your banks securely, and track recurring expenses and subscriptions.',
			},
			{
				src: '/images/projects/project-02/02-we-find-what-you-miss.png',
				alt: 'Subtrack onboarding screen: the heading “We find what you miss”, the line “Subtrack detects recurring expenses automatically”, the second of three page dots, “Trusted by 5 million+ users”, a Sign Up button, and “I Already Have an Account”.',
				note: 'Onboarding, 2 of 3',
				heading: 'We find what you miss',
				caption: 'The second: Subtrack detects recurring expenses automatically, so nobody has to remember them all.',
			},
			{
				src: '/images/projects/project-02/03-decide-with-insights.png',
				alt: 'Subtrack onboarding screen: the heading “Make decisions with insights”, the line “Use the insights gotten to make smart decisions”, the third of three page dots, “Trusted by 5 million+ users”, a Sign Up button, and “I Already Have an Account”.',
				note: 'Onboarding, 3 of 3',
				heading: 'Make decisions with insights',
				caption: 'The third: what Subtrack finds is there to help people decide, not only to look at.',
			},
			// From here on, the case study's screenshots, in the order it shows them.
			{
				src: '/images/projects/project-02/04-connect-bank.png',
				alt: 'Connect your Bank screen. The Subtrack and Mono logos are linked to a bank icon above the line “Subtrack uses Mono to connect your bank account”, and three cards: Connect in seconds (“Thousands of apps trust Mono to quickly connect to financial institutions”), Keeps your data safe (“Mono uses a 256-bit encryption to keep your data safe”), and Read-only access (“Subtrack and Mono will only have read-only access to your account”). Below: a Connect Bank Account button and an Add Subscription Manually link.',
				note: 'Connect your Bank',
				heading: 'Trust first, then the button',
				caption: 'Before the button: who makes the connection (Mono), how the data is protected, and that access is read-only.',
			},
			{
				src: '/images/projects/project-02/05-select-bank.png',
				alt: 'Select Bank screen: “Select your institution below to connect your account”, a search field reading “Search all institutions…”, and a Most popular list: Access Bank Plc, Zenith Bank Plc, Stanbic IBTC, Guaranty Trust Bank, and United Bank for Africa.',
				note: 'Select Bank',
				heading: 'Find your bank',
				caption: 'A search across institutions, with the most popular banks listed first.',
			},
			{
				src: '/images/projects/project-02/06-connecting-bank.png',
				alt: 'The Access Bank internet banking sign-in page, dimmed, behind a Subtrack overlay titled “Connecting your Bank Account”. It lists Detecting recurring expenses, with a check mark, then Reading account statements, and Analyzing & Syncing, above a progress bar about half full.',
				note: 'Connecting',
				heading: 'Sign in with the bank, then watch it work',
				caption: 'Over the bank’s own sign-in page, Subtrack shows each step: detecting recurring expenses, reading account statements, then analysing and syncing.',
			},
			{
				src: '/images/projects/project-02/07-add-subscription-manually.png',
				alt: 'Add Subscription sheet over the dimmed dashboard, with fields for Service, Amount, Cycle, Bank account, and Category, a “Remind me before renewal” switch turned on, and an Add Subscription button.',
				note: 'Add Subscription',
				heading: 'Add one by hand',
				caption: 'Service, amount, billing cycle, bank account, and category, with a reminder before renewal switched on.',
			},
			{
				src: '/images/projects/project-02/08-dashboard.png',
				alt: 'Dashboard: “Welcome, Samuel”, and a Total Subscription Spend card reading N100,820.00 for August 2026, with “N9,000 increase vs last month”. Below, a Subscription Insight card for the last 90 days: a N320K donut chart split into Productivity N125,000, Business N98,000, Entertainment N39,800, and Others N139,800. Then an Upcoming (this week) list: Spotify N2,590, due in 2 days, Starlink N56,000 on 15th August, 2026, and Netflix N8,000 on 20th August, 2026. A bottom bar has Home, Subscriptions, Insights, and Notifications, with a badge of 6, beside a + button.',
				note: 'Dashboard',
				heading: 'The month’s total, first',
				caption: 'Total subscription spend for August 2026, the change since last month, 90 days by category, and what renews this week.',
			},
			{
				src: '/images/projects/project-02/09-subscriptions.png',
				alt: 'Subscriptions screen with a search field, a filter button, and All and Upcoming tabs. The All tab lists Netflix N8,000, due in 2 days, with a N600 increase badge; Spotify N2,500, due 26th August, 2026; Starlink N56,000, due 15th August, 2026; then Claude N28,000, Icloud N21,000, Figma N13,000, and YouTube N2,800, each with the month it’s due.',
				note: 'Subscriptions',
				heading: 'Everything, in one list',
				caption: 'Each subscription with its amount and next due date. Netflix is flagged with a N600 increase and “Due in 2 days”.',
			},
			{
				src: '/images/projects/project-02/10-upcoming-renewals.png',
				alt: 'Subscriptions screen on the Upcoming tab, with chips for All, This week, This month, and Next month. This month is selected: Netflix N8,000, due in 2 days, with a N600 increase badge; Spotify N2,500, due 26th August, 2026; and Starlink N56,000, due 15th August, 2026.',
				note: 'Upcoming renewals',
				heading: 'What’s coming, and when',
				caption: 'The Upcoming tab narrows the same list to this week, this month, or next month.',
			},
			{
				src: '/images/projects/project-02/11-subscription-netflix.png',
				alt: 'Netflix subscription details: Entertainment category, N8,000/month, due in 2 days, paid from Access bank account 1129****4564, last subscription N8,000 on 11th July, 2026. The history lists N8,000 on 11th July and 11th June, 2026, with check marks, and another N8,000 on 11th June, 2026, marked as failed. Below: Keep Subscription and Cancel Subscription.',
				note: 'Subscription details',
				heading: 'One subscription, its whole story',
				caption: 'The monthly price, when it’s due, which account pays it, and a history that marks a failed payment in red.',
			},
			{
				src: '/images/projects/project-02/12-subscription-claude.png',
				alt: 'Claude subscription details: Productivity category, N28,000/month, due September, paid from GTBank account 1129****4564, last subscription N28,000 on 2nd August, 2026. The history lists N28,000 on 2nd August and 2nd July, 2026, and N27,000 on 2nd June, 2026, all with check marks. Below: Keep Subscription and Cancel Subscription.',
				note: 'Subscription details',
				heading: 'A price rise, in the history',
				caption: 'Claude’s history shows the move from N27,000 in June to N28,000 a month, paid from a different bank.',
			},
			{
				src: '/images/projects/project-02/13-insights.png',
				alt: 'Insights screen with a Monthly selector. This month, 1 August to 31 August: N165,000.00 spent in subscriptions, a line chart across weeks 1 to 4, and the note “12% higher than your last month recurring spend, due to more entertainment subscriptions”. Below: the 90-day Subscription Insight donut, and the start of “We found 3 similar subscriptions”.',
				note: 'Insights',
				heading: 'Spending over time, with a reason',
				caption: 'This month’s total, week by week, and one sentence on why it’s up: “12% higher than your last month recurring spend, due to more entertainment subscriptions”.',
			},
			{
				src: '/images/projects/project-02/14-insights-review.png',
				alt: 'Insights screen, scrolled down: the 90-day donut; “We found 3 similar subscriptions”, with Hulu, Prime Video, and Netflix logos and a Review subscriptions link; the line “You could save up to N20,000/month by keeping 1 subscription”; and a Subscription Breakdown card: Entertainment N25,000, Productivity N65,000, Business N32,000, and Others N22,000 a month, with a View Breakdown button.',
				note: 'Insights',
				heading: 'Similar services, and what they cost',
				caption: 'Three similar streaming subscriptions, up to N20,000 a month to save by keeping one, and a breakdown by category.',
			},
			{
				src: '/images/projects/project-02/15-notifications.png',
				alt: 'Notifications screen: Netflix subscription increased from N7,400 to N8,000 (just now); Spotify will be renewed on 20th August, 2026 (10 minutes ago); “Two movie streaming services. Compare and decide to save up to N6,000/month”, with Netflix and Prime Video logos (yesterday); Suno increased from N5,200 to N5,500 (yesterday); Starlink decreased from N79,000 to N56,000 (11-08-2026); and Figma will be renewed on 14th August, 2026 (11-08-2026).',
				note: 'Notifications',
				heading: 'Changes, as they happen',
				caption: 'Prices that went up or down, renewals coming up, and a nudge to compare two streaming services.',
			},
			{
				src: '/images/projects/project-02/16-renewal-reminder.png',
				alt: 'A Netflix reminder over the dimmed dashboard: N8,000, with a N600 increase badge, “Your Netflix subscription will be renewed on the 18th of August 2026”, and Cancel and Ok buttons.',
				note: 'Renewal reminder',
				heading: 'A decision before the renewal',
				caption: 'Before Netflix renews, a reminder shows the new price, the N600 increase, and the date, with two choices.',
			},
		],
		highlights: [
			{
				heading: '4 questions',
				text: 'What am I paying for, how much does it cost, is it still worth it, and what should I do next?',
				label: 'Design brief',
			},
			{
				heading: 'Read-only',
				text: 'Banks connect through Mono with read-only access. People sign in with their bank, never with Subtrack.',
				label: 'Bank connection',
			},
			{ heading: '3 weeks', text: 'From the first onboarding screen to the renewal reminder, as a personal project.', label: 'Project duration' },
		],
		summary: {
			problem: 'Recurring payments are easy to start and easy to forget. Spread across accounts, they reach bank statements one deduction at a time, with no total, and no sense of whether each one is still worth paying for.',
			whatWeBuiltHeading: 'What I have designed so far',
			whatWeBuilt: 'Subtrack, a mobile-first app that reads connected bank accounts, finds recurring payments, and sorts them into categories. A dashboard totals the month, every subscription keeps its own history, insights point out rising prices and overlapping services, and reminders arrive before each renewal. Payments can also be added by hand.',
			// Draft: the material doesn't state the user's role. See `confirm` below.
			myPart: 'Subtrack is a personal project. I designed its flows and screens, from onboarding to the renewal reminder.',
			result: 'Subtrack is still in the design phase, with development also in sight.',
		},
		// Built from the user's Subtrack folder and the product's Framer page. Every
		// claim must be visible in a screen or stated on that page. `confirm`
		// questions show only on the local development server.
		caseStudy: {
			overview: [
				'Subtrack is a mobile-first personal finance app that helps Nigerians discover, understand, and manage their recurring payments. People connect their bank accounts, and every subscription appears in one place, with its cost, its history, and a reminder before it renews.',
				'Recurring payments are easy to start and easy to forget. They sit across several accounts, and a bank statement shows each deduction without saying what keeps draining money, what it all adds up to, or whether it’s still worth it. That visibility gap is what Subtrack sets out to close.',
				'The bank account is the source of truth: Subtrack gathers recurring payments from it and sorts them into categories, so nobody has to build the list by hand. From there the app moves in three steps, discover, understand, and act, and the chapters below follow them, after the bank connection that makes them possible.',
			],
			problemsTitle: 'Four questions',
			problemsIntro: 'Every screen in Subtrack exists to answer one of these, in this order.',
			problems: [
				{
					id: 'Q1',
					title: 'What am I paying for?',
					text: 'Recurring payments are easy to start and forget, and they’re spread across more than one account.',
				},
				{
					id: 'Q2',
					title: 'How much does it cost?',
					text: 'A statement lists deductions one at a time. It never adds them up, or shows how the total is changing.',
				},
				{
					id: 'Q3',
					title: 'Is it still worth it?',
					text: 'Prices rise and similar services pile up, so a payment that made sense once may not any more.',
				},
				{
					id: 'Q4',
					title: 'What should I do next?',
					text: 'Knowing isn’t enough. People need a clear next step: keep it, cancel it, or reconsider.',
				},
			],
			chapters: [
				{
					id: 'connect',
					step: 'Connect',
					title: 'Connecting a bank, without handing it over',
					intro: 'Everything in Subtrack starts from the bank account, so the first job is to ask for it in a way people can say yes to.',
					decisions: [
						{
							kind: 'challenge',
							title: 'Earn trust before asking for the bank',
							answers: ['Q1'],
							problem: 'Connecting a bank account to a new app is a lot to ask. Before they agree, people need to know who will see their data, and what the app can do with it.',
							choice: 'The Connect your Bank screen answers that before its button: Subtrack connects through Mono, the data is encrypted, and access is read-only. People then choose their bank and sign in on the bank’s own page, not in a Subtrack form, and Subtrack shows each step while it reads their statements.',
							why: 'Subtrack never takes bank credentials and receives only the data it needs, so the step that asks for the most trust is also the most open about what happens.',
							sequence: [
								{ label: 'Choose a bank', text: 'Search, or pick a popular one' },
								{ label: 'Sign in with the bank', text: 'On its official site or app' },
								{ label: 'Read-only access', text: 'Through Mono' },
								{ label: 'Payments found', text: 'Read, analysed, and synced' },
							],
							callouts: [
								{ label: 'On screen 04', text: '“Subtrack and Mono will only have read-only access to your account.”' },
								{
									label: 'On screen 06',
									text: 'The bank’s sign-in page stays visible, dimmed, behind Subtrack’s progress: “Detecting recurring expenses”, “Reading account statements”, “Analyzing & Syncing”.',
								},
							],
							layout: 'phones',
							images: [4, 5, 6],
							confirm: 'Is Mono the intended connection partner, or a stand-in for the design? And may the Access Bank sign-in page behind screen 06, and the bank logos on screen 05, be shown publicly?',
						},
						{
							kind: 'challenge',
							title: 'Make manual entry an invitation, not a requirement',
							answers: ['Q1'],
							problem: 'Not everyone is ready to connect a bank on day one. If connecting were the only way in, they would leave with nothing.',
							choice: '“Add Subscription Manually” sits right below the connect button, and the same sheet opens over the dashboard. It asks for what Subtrack would otherwise find on its own: the service, amount, billing cycle, bank account, and category, with a reminder before renewal.',
							why: 'Someone can start tracking with nothing connected, and connect a bank once they trust the app. The way in stays open either way.',
							callouts: [
								{ label: 'Look for', text: '“Remind me before renewal”, switched on, so a payment added by hand still gets its reminder.' },
							],
							layout: 'spotlight',
							images: [7],
						},
					],
				},
				{
					id: 'discover',
					step: 'Discover',
					title: 'Every recurring payment, in one place',
					intro: 'With a bank connected, Subtrack has done the gathering. These screens answer the first two questions: what am I paying for, and how much does it cost?',
					decisions: [
						{
							kind: 'flow',
							title: 'Lead with the number a statement never shows',
							answers: ['Q1', 'Q2'],
							text: [
								'The dashboard opens on one figure: the total subscription spend for the month, and how it changed since the month before. A bank statement never adds that up.',
								'Below it, the last 90 days are split into categories (Productivity, Business, Entertainment, and Others), and this week’s renewals are listed with their dates. Spotify, due in two days, is marked in red.',
							],
							callouts: [{ label: 'On screen', text: '“N9,000 increase vs last month”, right below the total.' }],
							layout: 'spotlight',
							images: [8],
						},
						{
							kind: 'flow',
							title: 'One list, then what’s next',
							answers: ['Q1', 'Q2'],
							text: [
								'Subscriptions lists every recurring payment with its amount and next due date, with a search and a filter for longer lists. A price change shows on the row itself, as Netflix’s N600 increase does.',
								'The Upcoming tab narrows the same list to what’s coming: this week, this month, or next month.',
							],
							layout: 'phones',
							images: [9, 10],
						},
					],
				},
				{
					id: 'understand',
					step: 'Understand',
					title: 'Is it still worth it?',
					intro: 'Seeing a payment isn’t the same as judging it. The next screens give each subscription its history, and put the whole month in context.',
					decisions: [
						{
							kind: 'flow',
							title: 'Give every subscription its own record',
							answers: ['Q2', 'Q3'],
							text: [
								'Opening a subscription shows what it costs a month, when it’s next due, which bank account pays for it, and every past payment. A failed Netflix payment is marked in red, and Claude’s history shows its price rising from N27,000 to N28,000.',
								'The two records draw on different banks, Access and GTBank, in the same app, because recurring payments are often spread across accounts.',
							],
							callouts: [
								{
									label: 'Look for',
									text: 'Keep Subscription and Cancel Subscription at the foot of every record, so the decision is always one tap away.',
								},
							],
							layout: 'phones',
							images: [11, 12],
							confirm: 'What happens after Cancel Subscription? The folder has Netflix’s and Claude’s own cancellation pages, which I left out. Does Subtrack send people to the provider to cancel?',
						},
						{
							kind: 'challenge',
							title: 'Depth, without the clutter',
							answers: ['Q3', 'Q4'],
							problem: 'Subtrack could show a lot about spending: trends, categories, comparisons. All of it at once would bury the few things people need in order to decide.',
							choice: 'Insights leads with this month’s total and a week-by-week line, then explains it in one sentence: 12% higher than last month, due to more entertainment subscriptions. Further down, it points out three similar streaming subscriptions and what keeping one would save, before a breakdown by category, with View Breakdown for more.',
							why: 'Each block answers one of the four questions, in order, and the detail is there for anyone who wants it, one tap further.',
							callouts: [{ label: 'On screen 14', text: '“You could save up to N20,000/month by keeping 1 subscription.”' }],
							layout: 'phones',
							images: [13, 14],
						},
					],
				},
				{
					id: 'act',
					step: 'Act',
					title: 'Deciding before the money leaves',
					intro: 'The last question is what to do next. Subtrack brings the decision to the moment it matters: when a price changes, or before a payment renews.',
					decisions: [
						{
							kind: 'flow',
							title: 'Bring the decision to the moment',
							answers: ['Q4'],
							text: [
								'Notifications collect what changed: prices that went up or down, renewals coming up, and a nudge when two streaming services overlap: “Compare and decide to save up to N6,000/month.”',
								'Before Netflix renews, a reminder appears over the dashboard with the new price, the N600 increase, and the renewal date, so the choice is made before the money leaves, not after.',
							],
							callouts: [
								{ label: 'On screen 15', text: 'Each notification starts with an icon for its kind: a rise, a fall, a renewal, or overlapping services.' },
							],
							layout: 'phones',
							images: [15, 16],
							confirm: 'On the renewal reminder, does Cancel cancel the subscription, or only close the reminder?',
						},
					],
				},
			],
			confirm: [
				'My part in the summary is a draft: the material doesn’t state your part. Is it right?',
				'Platforms says Mobile. Is Subtrack designed for iOS, Android, or both?',
				'The Framer page gives the year as 2025 and was published on 2 November 2026. Is 2025 right?',
				'Onboarding says “Trusted by 5 million+ users”. Is that a design placeholder? It’s visible on screens 01–03.',
				'Are the names, amounts, and dates in the screens examples? Some don’t agree: Netflix renews on the 18th in the reminder but the 20th on the dashboard, Spotify costs N2,590 on the dashboard and N2,500 elsewhere, and Netflix’s N600 increase doesn’t match its history.',
				'May the service and bank logos in the screens (Netflix, Spotify, Claude, Access Bank and others) be published?',
				'The splash screen says “a morgan service”. I left it out. Is Subtrack connected to a company called Morgan?',
				'Left out: the Push Notifications mockup (it reads “Substrack”, a typo), the sign-up sheet, the profile, the filtered list (a near-duplicate), and the real Access Bank app and provider cancellation screens, which show personal details. Should any of them be added?',
				'The logo is a 168 × 168 px crop from the splash export. An SVG of the mark would stay sharp.',
			],
		},
	},
	{
		slug: 'orbit',
		formerSlugs: ['project-03'],
		number: '03',
		type: 'case-study',
		isPlaceholder: true,
		// The globe mark cropped from the user's splash screen (Orbit/Onboarding
		// 6.png), unchanged, on that screen's own background. No logo file was
		// supplied.
		logo: { src: '/images/projects/orbit/orbit-logo.png', background: '#18181b' },
		name: 'Orbit',
		description: 'A generative AI workspace for long conversations',
		cardImage: '/images/projects/orbit/08-chat-chain-open.png',
		tags: ['Generative AI', 'Web', 'Navigation'],
		role: 'Designer',
		team: 'Solo',
		scope: 'AI',
		platforms: 'Web',
		years: '2026',
		// #845ec2 is the purple of the designs' Continue buttons and prompt bubbles,
		// with white on it (4.8:1). Text uses #4f3874, the Upgrade button's purple, on
		// light pages (8.8:1), and #9d7ece, the Summary and Sources links, on dark
		// ones (5.6:1).
		accent: {
			light: { fill: '#845ec2', onFill: '#ffffff', text: '#4f3874' },
			dark: { fill: '#845ec2', onFill: '#ffffff', text: '#9d7ece' },
		},
		// The user's exports in the Orbit folder (2880 × 2048), unchanged. Sources and
		// the screens left out are recorded in docs/CONTENT_INVENTORY.md.
		imageGroup: {
			title: 'Think. Ask. Explore.',
			text: 'Orbit introduces itself in three words, then shows what they mean: rows of example prompts, from “Explain this like I’m a complete beginner.” to “Write a React component for these elements.” The case study below follows one long conversation, from signing up to sharing it.',
		},
		images: [
			{
				src: '/images/projects/orbit/01-landing.png',
				alt: 'Orbit landing page on a dark background. A header with the Orbit logo, the menu Meet Orbit, Features, Learn, Business, Pricing, and Download, and Log in and “Try Orbit for free” buttons. In the middle, “ORBIT” above the headline “THINK. ASK. EXPLORE” in an orange-to-purple gradient, and “Ask anything. Explore ideas. Solve problems. Build what comes next. Make complex, easy with Orbit.” Below, three rows of example prompts in cards, such as “What changed in the latest CBN regulations?”, “Challenge my thinking on this issue and give me other perspectives.”, and “Make this email sound more confident.”, fading out at the edges.',
				note: 'Landing page',
				heading: 'Three words, then examples',
				caption: 'The headline says what Orbit is for, and the rows of example prompts show the range of questions it takes before anyone signs up.',
			},
			// From here on, the case study's screenshots, in the order it shows them.
			{
				src: '/images/projects/orbit/02-sign-up.png',
				alt: 'Log in or Sign up page: “Save your conversations, pick up where you left off, and get more from Orbit wherever you go.” Buttons for Continue with Google, Continue with Apple, and Continue with Phone number, then OR, an Email address field with an address filled in, a purple Continue button, and links to the Terms of use and Privacy policy. On the right, the landing page’s example prompts, blurred.',
				note: 'Sign up, 1 of 4',
				heading: 'Why an account helps',
				caption: 'The line under the heading gives the reason to sign in, saved conversations and picking up where you left off, before the four ways to do it.',
			},
			{
				src: '/images/projects/orbit/03-preferences.png',
				alt: '“What matters most to you?” with “Let orbit give you the best experience” below. Five options, each with a circle: Accuracy, Organization (checked), Deep research, Speed (checked), and Creativity, then a purple Continue button. The blurred example prompts stay on the right.',
				note: 'Sign up, 2 of 4',
				heading: 'What matters most',
				caption: 'One question with five answers, Accuracy, Organization, Deep research, Speed, and Creativity, and more than one can be picked.',
			},
			{
				src: '/images/projects/orbit/04-splash.png',
				alt: 'The Orbit logo alone in the middle of a dark screen: a globe drawn with curved lines and two small spheres, standing in for the O, followed by the letters RBIT.',
				note: 'Sign up, 3 of 4',
				heading: 'The logo, on its own',
				caption: 'Between the question and the workspace, a plain screen with only the logo, whose globe stands in for the O of Orbit.',
			},
			{
				src: '/images/projects/orbit/05-home.png',
				alt: 'Orbit workspace, empty. A left sidebar with ORBIT, a panel button, New chat, Search chats, Images, Codes, Projects, and an empty Recent chats heading, and at the bottom Samuel Kelechi, Free, and an Upgrade button. At the top, a switch between Chat (selected) and Work mode. In the middle, the Orbit globe and “Good Afternoon, Samuel” above a prompt box with a yellow-to-purple gradient border: a plus button, “What are we exploring today?”, a microphone, and a menu arrow.',
				note: 'Sign up, 4 of 4',
				heading: 'A greeting and one box',
				caption: 'A new account lands on an empty workspace: a greeting by name, one prompt box, and nothing yet under Recent chats.',
			},
			{
				src: '/images/projects/orbit/06-adding-a-file.png',
				alt: 'Workspace with “Back at it, Samuel” above the prompt box. A small thumbnail of an attached document sits inside the box, above the prompt “Analyze this file and give me the KPI metrics for my business plan deck”. The sidebar now lists three recent chats: Financial regulations and…, React codes for figma co…, and Q4 business summary in….',
				note: 'Attaching a file',
				heading: 'The file sits in the prompt',
				caption: 'An attachment shows as a thumbnail inside the prompt box, right above the question that asks about it.',
			},
			{
				comparison: {
					old: {
						src: '/images/projects/orbit/07-response-working.png',
						alt: 'A chat titled “Financial regulations and…”, dated Wed, Sept 9 at 12:00pm. The prompt, in a purple bubble: “I need to be regularly updated on financial laws… in the country (Nigeria). So I need you to give me a list of the various financial laws, their updates and their purpose”, with copy, share, and edit buttons below it. Under it, the Orbit globe and “Synthesizing findings…”. On the right, a Chat chain panel with Prompts (1) and one entry, P.1 “I need to be regularly…”.',
					},
					new: {
						src: '/images/projects/orbit/07-response-offline.png',
						alt: 'The same chat and prompt. Where the answer would be, the Orbit globe and, in italics, “Orbit couldn’t generate a response, your connection dropped. We’ll retry automatically”, with a Try again link below. The Chat chain panel still lists P.1.',
					},
					labels: { old: 'Working', new: 'Offline' },
					toggleLabel: 'Response state',
					shownFirst: 'old',
				},
				note: 'Waiting for an answer',
				heading: 'Working on it, or cut off',
				caption: 'While Orbit works, it says what it’s doing. If the connection drops, it says so, says it will retry, and offers Try again. Either way, the prompt is already in the Chat chain.',
			},
			{
				comparison: {
					old: {
						src: '/images/projects/orbit/08-chat-chain-open.png',
						alt: 'The same chat with its answer: “Given your goals (ICAN, fintech, product design, and ultimately working in financial services), this is an excellent habit to build.”, then “Important regulatory updates to follow regularly” with a list of five Nigerian regulators, and “Some of the latest notable developments” with a list of five. The left sidebar shows New chat, Search chats, Images, Codes, Projects, and three recent chats. On the right, the Chat chain lists Prompts (17): P.1 “I need to be regularly…”, highlighted, then P.2 “Can you give me an ex…” through P.17 “What risks come with…”.',
					},
					new: {
						src: '/images/projects/orbit/08-chat-chain-folded.png',
						alt: 'The same answer with both side panels folded. The left one is a narrow column of icons for new chat, search, images, codes, and projects, with SK at the bottom. The right one is a column of numbers, P.1 to P.17; P.1 is highlighted, and beside it a preview reads “I need to be regularly updat…”. The chat, here titled “CBN regulations and updated laws and regulatio…”, fills the wider space.',
					},
					labels: { old: 'Panels open', new: 'Panels folded' },
					toggleLabel: 'Side panels',
					shownFirst: 'old',
				},
				note: 'Chat chain',
				heading: 'Seventeen prompts, in either width',
				caption: 'Open, the Chat chain lists every prompt by number with its first words. Folded, it keeps only the numbers and shows a preview beside the selected one.',
			},
			{
				src: '/images/projects/orbit/09-after-the-answer.png',
				alt: 'The end of the first answer, with a source chip, Mondaq, after the last regulator in the list. Below it, buttons for copy, feedback, share, and more, and three purple links: Summary, Sources, and Related questions. The Chat chain still lists Prompts (17).',
				note: 'After an answer',
				heading: 'Where to go from an answer',
				caption: 'Each answer ends with three links, Summary, Sources, and Related questions, beside the copy and share buttons. Sources are also marked in the text.',
			},
			{
				src: '/images/projects/orbit/10-search-chats.png',
				alt: 'A Search chats dialog over the dimmed chat, with a search field and a close button. Under Recent chats, full titles, each with a chat icon: Financial regulations and updated laws in Nigeria (highlighted), React codes for figma components, Q1 sales projection & territory growth, Market expansion feasibility report, Employee retention & tenure statistics, and Global supply chain disruption analysis.',
				note: 'Search chats',
				heading: 'Full titles, before typing',
				caption: 'Search opens on recent chats with their full titles, which the sidebar has to cut short.',
			},
			{
				src: '/images/projects/orbit/11-share-chat.png',
				alt: 'A Share Chat dialog over the dimmed chat: “Anyone with the link can see and contribute to chats”, and four round buttons, Copy link, WhatsApp, LinkedIn, and X.',
				note: 'Share',
				heading: 'Share the whole chat',
				caption: 'The dialog says in one line what a link gives away: anyone with it can see the chat and add to it.',
			},
			{
				src: '/images/projects/orbit/12-share-prompt.png',
				alt: 'A Share Prompt dialog: a preview card with the prompt in its purple bubble and the ORBIT wordmark in the corner, “Anyone with the link can see the prompt”, Copy link, WhatsApp, LinkedIn, and X buttons, and a Share as image link.',
				note: 'Share',
				heading: 'Or just one prompt',
				caption: 'A single prompt can be shared on its own, as a link that shows only that prompt, or as an image of its card with the Orbit wordmark.',
			},
		],
		highlights: [
			{ heading: '17 prompts', text: 'The Chat chain numbers every prompt in the conversation, P.1 to P.17, each with its first words.', label: 'Conversation Navigator' },
			{ heading: '2 widths', text: 'With the side panels open or folded, the chain of prompts stays on screen.', label: 'Layouts' },
			{ heading: '5 weeks', text: 'The length of the project, designed solo for the web.', label: 'Project duration' },
		],
		summary: {
			problem: 'Long conversations with an AI are hard to move around in. Finding an earlier question or answer means scrolling back through pages of text, which breaks the flow and loses the thread.',
			whatWeBuiltHeading: 'What I have designed so far',
			whatWeBuilt: 'A web workspace for generative AI, built around a Conversation Navigator: a Chat chain beside the conversation that lists every prompt by number with a short preview and jumps to that exchange. Around it are sign-up with one question about what matters most, a prompt box that takes files, clear states while an answer loads or fails, search across chats, and sharing for a whole chat or a single prompt.',
			// Beamo's "My part", as the user asked (2026-12-30).
			myPart: 'All the user journeys have been designed by me so far.',
			// The user's wording (2026-12-30), from Beamo's result with the name changed.
			result: 'Orbit is still in the design/case study phase, with development in sight.',
		},
		// Built from the user's screens in the Orbit folder and their Orbit page on
		// the Framer site (the intro, problem, approach, challenges, and summary).
		// Every claim must be visible in a screen or stated there. `confirm`
		// questions show only on the local development server.
		caseStudy: {
			overview: [
				'Orbit is a generative AI workspace for long, complex conversations. Its Conversation Navigator keeps every question and its answer within reach, so people can explore and build on a long chat without losing their place.',
				'I designed it alone over five weeks, for the web. Instead of adding more chat features, the design treats a conversation as a structured journey: a chain of numbered exchanges that can be scanned, revisited, and shared.',
			],
			problemsTitle: 'The questions I designed around',
			problemsIntro: 'One core question, and three that came with it.',
			problems: [
				{
					id: 'Q1',
					title: 'Find any moment without scrolling',
					text: 'How can people explore a long AI conversation without losing their place?',
				},
				{
					id: 'Q2',
					title: 'Show enough, not everything',
					text: 'A navigator full of text would only move the overload to the side. Each entry needs just enough to recognise the exchange.',
				},
				{
					id: 'Q3',
					title: 'Keep up as the chat grows',
					text: 'The navigator has to stay usable at one prompt and at dozens, and when the layout has less room.',
				},
				{
					id: 'Q4',
					title: 'Stay clear in every state',
					text: 'Readability and hierarchy have to hold while an answer loads, when it fails, and once it arrives.',
				},
			],
			chapters: [
				{
					id: 'sign-up',
					step: 'Sign up',
					title: 'From the landing page to an empty workspace',
					intro: 'Signing up takes four screens after the landing page. The landing page’s example prompts stay in view, blurred, for the first two.',
					decisions: [
						{
							kind: 'flow',
							title: 'Four screens to the first prompt',
							text: [
								'The sign-in page leads with the reason to have an account, “Save your conversations, pick up where you left off, and get more from Orbit wherever you go.”, then offers Google, Apple, a phone number, or an email address.',
								'Next comes one question, “What matters most to you?”, with five answers that can be combined: Accuracy, Organization, Deep research, Speed, and Creativity.',
								'A screen with only the logo follows, then the workspace: a greeting by name, “Good Afternoon, Samuel”, and a single prompt box asking “What are we exploring today?”.',
							],
							layout: 'steps',
							confirm: 'The folder also has centred versions of the sign-in and preferences screens (Onboarding 2 and 3), without the blurred prompts. I used the split versions (Onboarding 4 and 5). Which pair is the current design?',
							images: [2, 3, 4, 5],
						},
					],
				},
				{
					id: 'ask',
					step: 'Ask',
					title: 'Asking, and waiting for the answer',
					intro: 'The prompt box takes text, voice, and files, and the space where the answer will appear always says what’s happening.',
					decisions: [
						{
							title: 'Attach files inside the prompt box',
							problem: 'Many questions are about a document, so the prompt box has to take one as easily as it takes text.',
							choice: 'The plus button attaches a file, which then sits as a thumbnail inside the box, above the prompt that asks about it: “Analyze this file and give me the KPI metrics for my business plan deck”. The microphone and a menu arrow sit at the other end of the box.',
							why: 'The file and the question read as one message before it’s sent.',
							callouts: [{ label: 'Greeting', text: '“Good Afternoon, Samuel” on a new account, and “Back at it, Samuel” once there are recent chats.' }],
							confirm: 'Screen 06 shows a thumbnail of the document in “File preview”, your Certificate of Call to the Bar. It is too small to read, but is it fine to publish? I left out “File preview” itself, which shows the certificate in full, with your name and certificate number.',
							images: [6],
						},
						{
							kind: 'challenge',
							title: 'Say what the answer is doing',
							answers: ['Q4'],
							problem: 'An answer can take a while, or never arrive, and a blank space leaves people guessing which.',
							choice: 'While Orbit works, the space below the prompt shows its globe and a status, “Synthesizing findings…”. If the connection drops, the same space says so in plain words, “Orbit couldn’t generate a response, your connection dropped. We’ll retry automatically”, with Try again below. In both states the prompt is already in the Chat chain, as P.1.',
							why: 'People can tell waiting from failure, know what Orbit will do next, and keep their place in the conversation either way.',
							images: [7],
						},
					],
				},
				{
					id: 'navigate',
					step: 'Navigate',
					title: 'The Conversation Navigator',
					intro: 'The core of Orbit: a Chat chain beside the conversation that turns a long thread into a numbered list of exchanges.',
					decisions: [
						{
							title: 'Number every prompt, preview its first words',
							answers: ['Q1', 'Q2', 'Q3'],
							problem: 'Seventeen prompts in, the question you want is pages back, and scrolling to it loses your place.',
							choice: 'The Chat chain on the right lists every prompt in order, P.1 to P.17, each cut to its first words, with the current one highlighted. Choosing an entry jumps to that exchange. With the side panels folded, the chain keeps only the numbers, and a preview of the prompt appears beside the selected one.',
							why: 'Any earlier question is a click away, and the short previews are enough to recognise it without crowding the conversation.',
							callouts: [{ label: 'On screen 08', text: '“Prompts (17)” heads the list, so the length of the conversation shows at a glance.' }],
							confirm: 'The open and folded screens give the chat two titles, “Financial regulations and…” and “CBN regulations and updated laws and regulatio…”. Is that intended, for example a renamed chat, or should both show one title?',
							images: [8],
						},
						{
							title: 'End each answer with somewhere to go',
							problem: 'After a long answer, the next useful step, a shorter version, the evidence, or a follow-up, usually means writing another prompt.',
							choice: 'Each answer ends with a row of actions, copy, feedback, share, and more, then three links: Summary, Sources, and Related questions. Sources are also marked in the text, like the Mondaq chip after the list of regulators.',
							why: 'People can check an answer or build on it from where they are.',
							images: [9],
						},
					],
				},
				{
					id: 'return',
					step: 'Return & share',
					title: 'Coming back to a chat, and passing it on',
					intro: 'Long conversations are worth finding again and sending to other people, so search and sharing each get their own dialog.',
					decisions: [
						{
							title: 'Open search on recent chats',
							answers: ['Q2'],
							problem: 'The sidebar has room for only the start of each chat’s title, which makes similar chats hard to tell apart.',
							choice: 'Search chats opens with Recent chats already listed under the field, each with its full title, such as “Financial regulations and updated laws in Nigeria” and “Q1 sales projection & territory growth”.',
							why: 'The chat someone wants is often a recent one, and here it can be picked out before typing anything.',
							images: [10],
						},
						{
							title: 'Share the chat, or just one prompt',
							problem: 'Sending a whole conversation can give away more than someone means to share.',
							choice: 'Share Chat sends a link to the conversation and says what that link allows: “Anyone with the link can see and contribute to chats”. Each prompt has its own share button, which opens Share Prompt: a preview card of that prompt with the ORBIT wordmark, “Anyone with the link can see the prompt”, the same four ways to send it, and Share as image.',
							why: 'People choose how much to share, and each dialog says in one line who can see what.',
							images: [11, 12],
						},
					],
				},
			],
			confirm: [
				'Platforms is Web, and these screens are a 1440 × 1024 web layout. Your request mentioned mobile screens, and your Framer site lists “Orbit (Mobile)” as coming soon. Are there mobile designs to add later, or is Web right for now?',
				'Your Framer page names the client as Morgan. Should the case study mention the client? I left it out.',
				'No research, testing, or outcomes were supplied, so the case study describes only the designs. Is there anything you can add?',
				'The result reads “Orbit is still in the design/case study phase, with development in sight.”, as you asked. Beamo’s result reads “still in the design phase”, without “/case study”. Should the two match?',
				'The chat in the screens mentions your goals (ICAN, fintech, working in financial services), and faded text under the prompt box mentions working at JP Morgan Chase. Are you happy to publish those?',
				'What do Summary, Sources, and Related questions open, and what does Work mode do? I named them without describing them.',
				'Left out: “File preview” (your certificate in full), the centred sign-in and preferences screens (Onboarding 2 and 3), and “Profile & Settings” (the account menu). Should any of them be added?',
				'The logo is the globe mark cropped from the splash screen (Onboarding 6), on that screen’s dark background. Is there an official file, such as an SVG? Is the purple of the Continue button the right accent?',
			],
		},
	},
	{
		slug: 'bonsai',
		formerSlugs: ['project-05'],
		number: '04',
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
				// Drafted 2026-12-29 from what the two screenshots show; awaiting approval.
				heading: 'The homepage, before and after',
				caption: 'The old homepage led with “Run your entire business in one place” and an email sign-up field. The new one introduces Bonsai as “The unified platform for service businesses”, with a free trial button and a preview of the product. Switch between Old and New to compare.',
			},
			// From here on, the case study's screenshots, in the order it shows them.
			// Sources are recorded in docs/CONTENT_INVENTORY.md.
			{
				src: '/images/projects/project-05/02-sign-up.png',
				alt: 'Bonsai sign-up form titled “Create your free account”: a “Sign up with Google” button, then email, full name, and password fields filled in. The password is marked “Strong”, with the note “Your password must be at least 10 characters” below it, then a completed reCAPTCHA check and a green “Create Free Account” button.',
				note: 'Sign-up',
				heading: 'One screen to create an account',
				caption: 'Google sign-up comes first. The password rule sits under the field from the start, and a strength label beside it updates while the person types.',
			},
			{
				src: '/images/projects/project-05/03-onboarding-business.png',
				alt: 'Onboarding screen headed “Welcome, Joe.” with a five-part progress bar on the first part. It asks what kind of work the business does (Design), what it’s called (Joe Studio), and where it’s based (Malaysia), above a green Next button. A photo of a person working at a laptop and the line “Trusted by 500,000+ Business Owners” fill the right side.',
				note: 'Onboarding, first step',
				heading: 'Questions about the business',
				caption: 'The first of five steps asks what kind of work the business does, its name, and where it legally operates.',
			},
			{
				src: '/images/projects/project-05/04-onboarding-goals.png',
				alt: 'Last onboarding step, “How can Bonsai help your business? Select all that apply:”, with seven options: Client billing (selected), Client and lead management, Time tracking and reporting, Bookkeeping and banking, Project and task management, Contractor management, and Other, above a green Next button.',
				note: 'Onboarding, last step',
				heading: 'Goals in the owner’s words',
				caption: 'The last step asks how Bonsai can help, with seven jobs to choose from, such as client billing and time tracking.',
			},
			{
				src: '/images/projects/project-05/05-setup-checklist.png',
				alt: 'Dashboard greeting “Good evening, Joe.” under a green banner, “Your trial ends in 7 days. Upgrade Now”. A setup card lists five steps: Add company details (current), Invite your team (struck through), Create your booking page, Create a contact form, and Automate your bookkeeping. The current step reads “Add your basic info, logo, and branding. They’ll be automatically added to your contracts, proposals and invoices.”, with Add Details and Next Step buttons and a Hide link.',
				note: 'Dashboard, first visit',
				heading: 'Setup as a five-step checklist',
				caption: 'Company details are entered once and added to every contract, proposal, and invoice. Finished steps are struck through, and the card can be hidden.',
			},
			{
				src: '/images/projects/project-05/06-dashboard-timeline.png',
				alt: 'Dashboard with a Project Timeline of three projects across dates from Jan 31 to Feb 28. A card open on the Design Project row shows “Contract, Sent: Design Contract, Drafted Feb 8, 2024” and “Invoice, Drafted: Invoice #1001, Total $70.04, Issued Feb 7, 2024”. Beside the timeline are shortcuts to send an invoice, draft a proposal, create a contract, and add a form. A Profit & Loss chart is below.',
				note: 'Dashboard',
				heading: 'A timeline of every project',
				caption: 'Each project is a row across the month. A marker on a row opens the documents from that date, with their status.',
			},
			{
				src: '/images/projects/project-05/07-projects-board.png',
				alt: 'Projects page in Board View, with Search, Filters, and New Project. Four columns: New Lead (1), holding “Design Project with Doe Studio, Doe Company”; Proposal Sent (0); Contract Signed (0); and In Progress (1), holding “Consulting Project, Sample Client”, tagged Sample.',
				note: 'Projects, board view',
				heading: 'Projects by deal stage',
				caption: 'The columns follow the deal: New Lead, Proposal Sent, Contract Signed, and In Progress, each with a count.',
			},
			{
				src: '/images/projects/project-05/08-project-overview.png',
				alt: 'Rebranding Project page for client Doe Company, status New Lead, with tabs Overview, Invoices, Tasks, Time Tracking, Team, and Settings. Documents & Links lists “Graphic Design Brief, Form, Incomplete, Feb 8, 2024” and “Creative Design Brief, Proposal, accepted, Feb 8, 2024”. Recent Activity logs the form being sent and the proposal being marked as accepted. Cards show invoice totals (Outstanding, Overdue, Paid & Pending) and expenses.',
				note: 'Project overview',
				heading: 'Everything for one project',
				caption: 'The project’s forms, proposals, activity, invoices, and expenses sit on one page, with tabs for its invoices, tasks, time, team, and settings.',
			},
			{
				src: '/images/projects/project-05/09-proposal-editor.png',
				alt: 'Proposal editor for “Creative Design Brief” in the Rebranding Project: a cover photo of a snowy forest road, the studio’s logo, the title, empty Sent and Accepted fields, and From Joe Studio, To Doe Company, with “Add recipient”. The side panel shows Status Drafted, Fee Structure Single Option, Amount $5,255.00, and Expiration Date Feb 22, 2024, above style settings for the header theme, colors, and font. Preview, Automation, and Send Proposal are at the top.',
				note: 'Proposal editor',
				heading: 'Editing the proposal the client will read',
				caption: 'The proposal is edited as the client will see it. Its status, amount, and expiration date stay in the panel above the style settings.',
			},
			{
				src: '/images/projects/project-05/10-send-proposal.png',
				alt: 'Send Proposal dialog with Send Email selected and Send via URL beside it, the options “Auto-create invoices when accepted” and “Valid for the next 14 days”, the recipient’s address, the subject “Joe Studio sent you a proposal ‘Creative Design Brief’”, a short message signed Joe Doe, a Show Email Preview link, and a Send Proposal button.',
				note: 'Sending a proposal',
				heading: 'Sending, with the next step attached',
				caption: 'Before sending, the proposal can be set to create invoices once it’s accepted, and to expire after a number of days. It goes by email or as a link.',
			},
			{
				src: '/images/projects/project-05/11-proposal-automation.png',
				alt: 'New Proposal Automation dialog, noting “This will only apply to this proposal. You may want to add a global automation instead.” Trigger: “When this proposal is accepted”. Automatic Action: “Schedule an event using Bonsai”. Fields for the event type, header text (“Schedule an event”), and message (“Please select a date and time that suits you below.”), a hint, “Let your clients schedule an event with you after the trigger is performed.”, and a Save Automation button.',
				note: 'Proposal automation',
				heading: 'What happens after “accept”',
				caption: 'A trigger and an action: when this proposal is accepted, the client is invited to book a time.',
			},
			{
				src: '/images/projects/project-05/12-contract-basic-info.png',
				alt: 'Contract setup, “Basic info, 1 of 4”, written as sentences with blanks: “I am a contractor and I’m in the United States in California.” A checked box, “I work through a company (e.g., Smith Corp).” “My company’s name is Joe Studio, a…”, with a menu open on limited liability company, corporation, sole proprietorship, and partnership. “My Client is a company named Doe Company.” A note at the side explains when to fill in the company section. A green Continue button.',
				note: 'Contract setup, step 1 of 4',
				heading: 'Contract terms as sentences',
				caption: 'Blanks in plain sentences stand in for legal clauses, with advice beside the question it’s about.',
			},
			{
				src: '/images/projects/project-05/13-contract-payment.png',
				alt: 'Contract setup, “Payment, 3 of 4”: “The Client will pay an hourly rate of $20.0 USD.” A deposit sentence with an empty amount and a red tip, “Please fill in your deposit amount”, then “For the remaining amount, I’ll invoice them at the end of the project.” “The Client has 15 day(s) to pay invoices. Late payments incur a fee of 10% per month.” Start Feb 6, 2024, end Mar 8, 2024. A note at the side describes common payment windows (Net 15 or 30, and Net 30, 60, or 90 for larger clients) and late fees between 2% and 10%, ending “If you don’t want a late fee, just enter 0.”',
				note: 'Contract setup, step 3 of 4',
				heading: 'Payment terms, with guidance',
				caption: 'Rate, deposit, payment window, late fee, and dates are blanks in sentences. The note beside them gives typical values, and a missing deposit is flagged in place.',
			},
			{
				src: '/images/projects/project-05/14-contract-invoicing.png',
				alt: 'Contract setup, “Invoicing settings, 4 of 4”: “Invoices are created automatically. Select below whether you’d like us to send them on your behalf.” A switch, turned on, reads “Schedule my invoices to send automatically on my behalf”. Below it: “1. Invoice: Hourly Rate for $20.00, will be issued on Mar 8, 2024”, and a Continue button.',
				note: 'Contract setup, step 4 of 4',
				heading: 'The contract sets up the invoices',
				caption: 'The payment terms become an invoice schedule. A switch decides whether Bonsai sends each invoice on the business’s behalf.',
			},
			{
				src: '/images/projects/project-05/15-contract-review.png',
				alt: 'Draft “Design Contract” with a tip: “The terms you entered are highlighted below. You can edit them by clicking the highlighted text.”, with Back and Next buttons. The parties, schedule (February 06 to March 08, 2024), rate ($20.00 USD per hour), expenses, invoicing (15 days, 10.0% late fee), and support terms are highlighted in yellow. The side panel shows Status Drafted, Type Standardized, Amount $20.00 (USD) per hour, and settings for the logo, font, co-signer, custom clauses, and converting to a fully editable contract.',
				note: 'Contract draft',
				heading: 'The answers, highlighted',
				caption: 'The finished contract highlights every term that came from setup. A tip explains that clicking highlighted text edits it.',
			},
			{
				src: '/images/projects/project-05/16-contract-signature.png',
				alt: 'Sign Contract dialog: “Type your legal name to complete signature:”, filled in with “Joe Doe”; a statement that clicking “Confirm Signature” constitutes a legally binding signature; a signature preview in script with Joe Studio, Joe Doe, and an email address; and a green Confirm Signature button.',
				note: 'Signing',
				heading: 'Signing by typing a name',
				caption: 'Typing a legal name signs the contract. A preview shows the signature, and the text beside it says what confirming means.',
			},
			{
				src: '/images/projects/project-05/17-time-tracker.png',
				alt: 'Dashboard with the timer panel open from the top bar: “Active Timer 00:00:12” with a red pause button; Project “Design Project with Doe Studio”; a task field; Date Feb 7, 2024; Rate 20; and a note field, “What are you working on?”. A tooltip reads “Hours without a rate can still be added to invoices or tracked internally.” The top bar shows the running time and the project’s name.',
				note: 'Time tracker',
				heading: 'A timer in the top bar',
				caption: 'Track Time is in the top bar on every screen. The timer records the project, task, date, and rate, and keeps running in the bar.',
			},
			{
				src: '/images/projects/project-05/18-project-unbilled-hours.png',
				alt: 'Time Tracking tab of “Design Project with Doe”. Unbilled Hours, noted “Clients can only view hours billed on invoices.”, lists two Initial Chat entries on Feb 6, 2024, at $20.00. A summary shows Unbilled Hours 1.00, Unbilled Amount $20.04, This Week 1.00 hours, and Total Hours 1.00, with a green Invoice Unbilled Hours button. Timesheets is empty: “No timesheets have been invoiced yet.”',
				note: 'Project, time tracking',
				heading: 'Unbilled hours for each project',
				caption: 'Each project totals its unbilled hours and their value, with a button to invoice them. Clients only see hours once they’re billed.',
			},
			{
				src: '/images/projects/project-05/19-invoice-editor.png',
				alt: 'Draft “Doe Company Invoice”, number 1001, issued Feb 7, 2024, due Mar 8, 2024, from Joe Studio to Jane Doe at Doe Company. A notice reads “Unbilled Hours: One or more of your projects have unbilled time that’s not currently included in this invoice. Click Add Unbilled Time to add them.” The side panel shows Status Drafted, Subscription Every 2 Weeks, Repeat Until Mar 21, 2024, switches for the logo, late fee, and tax ID, and an Enable Online Payments button.',
				note: 'Invoice editor',
				heading: 'A reminder inside the invoice',
				caption: 'While an invoice is a draft, a notice points out unbilled time that isn’t on it yet. The side panel also sets a repeat schedule and online payments.',
			},
			{
				src: '/images/projects/project-05/20-add-unbilled-time.png',
				alt: 'Add Unbilled Time dialog: dates Feb 6, 2024 to Feb 6, 2024; the rounding option “Don’t round my time entries”, with the note “Neither the time nor the billed amount will be rounded up for this invoice.”; Total Time 01:00:07; Total Billed $20.04; and an Add Unbilled Time button.',
				note: 'Adding unbilled time',
				heading: 'Tracked time onto the invoice',
				caption: 'Choose the dates and a rounding rule. The dialog explains the rule and shows the time and amount before adding them.',
			},
			{
				src: '/images/projects/project-05/21-client-invoice-page.png',
				alt: 'Invoice Preview, “Click the ‘Share Invoice’ button to send to your client.”, with a Share Invoice button. On the left, the branded invoice: a gradient header, the logo, Doe Company Invoice #1001, from Joe Studio to Jane Doe, issued February 7, 2024, due March 8, 2024, and a line for Project Hours Worked. On the right: Joe Studio, $70.04, and “Using this page, your client can add their card on file for automatic billing in the future. A reminder to their email before each upcoming payment. They can log in to manage payments or cancel billing at any time.”, then “Due on Mar 8, 2024” and “Protected by bank-level security.”',
				note: 'Invoice preview',
				heading: 'The page the client pays from',
				caption: 'The shared invoice shows the amount due beside the invoice. The client can add a card for automatic billing and gets an email reminder before each payment.',
			},
			{
				src: '/images/projects/project-05/22-client-intake-form.png',
				alt: 'Public form “Graphic Design Brief” under a peach header image and the studio’s logo: “Fill out this brief to tell us more about your project. We’ll follow up with a call to discuss details and ask further questions.” The required first name, last name, and email are filled in, followed by questions about the business’s website and legal name.',
				note: 'Client intake form',
				heading: 'A form in the studio’s brand',
				caption: 'The client fills in a brief under the studio’s logo and header image, with a line saying what happens next.',
			},
			{
				src: '/images/projects/project-05/23-form-thank-you.png',
				alt: 'Confirmation page with a green check, “Thank you” and “Your response was submitted successfully.”, then a box, “Create your own form with Bonsai”, holding the respondent’s email and a Continue button. “Powered by bonsai” is at the bottom.',
				note: 'After submitting',
				heading: 'Thanks, and an invitation',
				caption: 'After submitting, the respondent sees a confirmation and an offer to create their own form with Bonsai.',
			},
			{
				src: '/images/projects/project-05/24-client-booking-page.png',
				alt: 'Booking page for Joe Studio’s “Consultation call, 30 minutes”, described as “Let’s kick off our meeting with a quick call.” A February 2024 calendar outlines the available weekdays, with Friday the 2nd selected, beside half-hour slots from 11:00 AM to 3:30 PM. A Time Zone menu below is set to Kuala Lumpur.',
				note: 'Booking page',
				heading: 'Booking a call',
				caption: 'The client picks a day and a 30-minute slot from the business’s availability, with a menu for their time zone.',
			},
		],
		highlights: [
			{ heading: '5000+', text: 'Agencies and consultancies', label: 'Source: Bonsai database' },
			{ heading: '4.5 / 5', text: 'Ratings on G2 and Capterra', label: 'Source: Crunchbase' },
			{ heading: '406,900+', text: 'Monthly web visits', label: 'Source: Crunchbase' },
		],
		summary: {
			problem: 'Agencies and service businesses rely on disconnected tools for CRM, proposals, time tracking, and invoicing, leading to context-switching, manual data entry, and lost client details after video calls.',
			whatWeBuilt: 'An all-in-one client management workspace that connects the entire client lifecycle, from initial intake to project delivery and automated billing.',
			myPart: 'Onboarding & Conversion: Redesigning the proposal-to-contract-to-invoice handoff so clients can sign and pay without creating an account.',
			result: 'A unified workflow that eliminates tool fragmentation, backed by strong user satisfaction (4.5/5 on G2 and Capterra) and adoption across more than 5,000 agencies and consultancies.',
		},
		// Built from the user's screenshots (February 2024) and the facts above. Every
		// claim must be visible in a screenshot or supplied by the user. `confirm`
		// questions show only on the local development server.
		caseStudy: {
			overview: [
				'Bonsai is a web platform for service businesses such as agencies and consultancies. One workspace holds clients, projects, tasks, proposals, contracts, time tracking, invoices, forms, scheduling, and bookkeeping, the tools listed in the product’s sidebar.',
				'I worked on it in 2024 as one of six designers, with four developers. My part was onboarding and conversion: the handoff from proposal to contract to invoice.',
				'The decisions below follow a new account through the web app in the order a business meets it, from signing up to getting paid, using screenshots from February 2024. Each one names the problem, the choice the screen shows, and why that choice matters.',
			],
			problems: [
				{
					id: 'P1',
					title: 'Disconnected tools',
					text: 'CRM, proposals, time tracking, and invoicing live in separate apps, so no single place shows where a client or a project stands.',
				},
				{
					id: 'P2',
					title: 'Manual data entry',
					text: 'The same client details, rates, and dates are typed again for each proposal, contract, and invoice.',
				},
				{
					id: 'P3',
					title: 'Context switching',
					text: 'Checking a project, logging time, or sending a document means moving from one tool to another.',
				},
				{
					id: 'P4',
					title: 'Lost client details',
					text: 'What a client shares, such as details from a video call or an intake brief, ends up outside the project it belongs to.',
				},
				{
					id: 'P5',
					title: 'A sign-up wall for clients',
					text: 'Asking clients to create an account before they can sign or pay adds a step just as the deal closes. My part aimed to remove it.',
				},
			],
			chapters: [
				{
					id: 'getting-started',
					step: 'Sign up',
					title: 'Getting started',
					intro: 'A new account goes from the sign-up form, through five short onboarding steps, to a dashboard with a setup checklist.',
					decisions: [
						{
							title: 'Keep sign-up to one screen',
							problem: 'Every trial starts at this form. Each extra field, or a rule the person only finds out about when the form rejects them, is a chance to give up before seeing the product.',
							choice: 'The form asks for three things: email, full name, and a password, with Google sign-up offered first. The password rule is printed under the field before anyone types, and a strength label beside the field changes as they do.',
							why: 'The person knows the rule before they can break it, and the label tells them when they’ve met it, so the product’s first message isn’t an error.',
							callouts: [
								{ label: 'On screen', text: '“Your password must be at least 10 characters”, shown under the field from the start.' },
								{ label: 'Look for', text: 'The strength label, “Strong”, at the top right of the password field.' },
							],
							images: [2],
						},
						{
							title: 'Ask about the business, not the features',
							problem: 'Bonsai has eleven tools in its sidebar. A new owner who meets them all at once has to work out alone which ones matter to their business.',
							choice: 'Five short steps ask about the work, the business, and its billing, in the owner’s own terms, and end with “How can Bonsai help your business?” and seven jobs to choose from, such as client billing, time tracking, and bookkeeping. The first screen says why it asks: to tailor the product to the business.',
							why: 'Anyone can answer questions about their own business before they know the product, and choosing jobs instead of tool names is easy on the first day.',
							callouts: [
								{ label: 'On screen', text: '“Tell us about your business so we can tailor the product to your needs.”' },
								{ label: 'Look for', text: 'The five-part progress bar at the top of each step.' },
							],
							images: [3, 4],
							confirm: 'What do the onboarding answers change in the product afterwards? No screenshot shows it, so the page doesn’t say. Also: did you work on sign-up and onboarding, or only on the proposal-to-contract-to-invoice handoff? “Onboarding & Conversion” may be the name of your team.',
						},
						{
							title: 'Turn setup into a checklist on the dashboard',
							answers: ['P2'],
							problem: 'Proposals, contracts, and invoices all need the business’s name, address, and logo. If they’re missing, the first document someone tries to send has to stop and ask for them.',
							choice: 'The first dashboard opens with a five-step setup card: add company details, invite the team, create a booking page, create a contact form, and automate bookkeeping. Each step has one main button and a Next Step link. Finished steps are struck through, and Hide puts the card away.',
							why: 'The details are asked for once, up front, with the reason given: they’re reused on every contract, proposal, and invoice. It’s the first place the product saves the owner from typing the same thing twice.',
							callouts: [
								{ label: 'On screen', text: '“Add your basic info, logo, and branding. They’ll be automatically added to your contracts, proposals and invoices.”' },
								{ label: 'Look for', text: '“Invite your team”, struck through as done, and the Hide link at the top right.' },
							],
							images: [5],
						},
					],
				},
				{
					id: 'one-workspace',
					step: 'Organize',
					title: 'One place for every client',
					intro: 'The dashboard, the project board, and each project’s own page show where the work stands, without opening separate tools.',
					decisions: [
						{
							title: 'Put contracts and invoices on one timeline',
							answers: ['P1', 'P3'],
							problem: 'When contracts and invoices live in different tools, checking where a project stands means opening each of them.',
							choice: 'The dashboard’s Project Timeline shows each project as a row across the month. A marker on a row opens a card listing that date’s documents, here a contract marked Sent and an invoice marked Drafted, with dates and the total. Shortcuts beside the timeline start an invoice, a proposal, a contract, or a form.',
							why: 'The state of the paperwork can be read from the first screen, and the next document is one click away.',
							callouts: [{ label: 'Look for', text: 'The card on the Design Project row: “Design Contract, Sent” and “Invoice #1001, Drafted, Total $70.04”.' }],
							images: [6],
						},
						{
							title: 'Sort projects by deal stage',
							answers: ['P1'],
							problem: 'A business needs to see which clients are still deciding, which have signed, and whose work is under way.',
							choice: 'The Projects board has a column for each stage, New Lead, Proposal Sent, Contract Signed, and In Progress, each with a count. A List View shows the same projects as rows.',
							why: 'The stages are the steps of the proposal-to-contract handoff, so the board and the documents use the same words for where a client is.',
							images: [7],
							confirm: 'Does a project move to the next column by itself when its proposal is sent or its contract is signed? No screenshot shows it.',
						},
						{
							title: 'Keep each project’s documents and history together',
							answers: ['P1', 'P4'],
							problem: 'When client details are spread across tools, nobody can see in one place what was sent, signed, or paid for a project.',
							choice: 'Each project has its own page, with tabs for invoices, tasks, time tracking, team, and settings. The overview lists its Documents & Links, here an intake form marked Incomplete and a proposal marked accepted, beside a Recent Activity log and cards for invoices and expenses.',
							why: 'The client’s answers and the deal’s paperwork stay attached to the project, and the activity log records each step.',
							callouts: [
								{ label: 'On screen', text: '“Creative Design Brief, Proposal, accepted, Feb 8, 2024”' },
								{ label: 'Look for', text: 'Recent Activity: “Joe Studio sent form Graphic Design Brief to Jane Studio.”' },
							],
							images: [8],
						},
					],
				},
				{
					id: 'proposal-to-contract',
					step: 'Propose and sign',
					title: 'From proposal to signed contract',
					intro: 'My part sat here: the handoff from proposal to contract to invoice. At each step, what was entered before carries into the next.',
					mine: true,
					decisions: [
						{
							title: 'Edit the proposal as the client will see it',
							problem: 'A proposal is both a sales document and a set of terms. If the look and the terms are edited in different places, it’s easy to send one without checking the other.',
							choice: 'The editor shows the proposal as the client will read it: cover image, logo, title, sender, and recipient. The side panel keeps the deal in view, with status, fee structure, amount, and expiration date, above the settings for the header, colors, and font.',
							why: 'The terms and the look are checked together, on one screen, before anything is sent.',
							callouts: [{ label: 'Look for', text: 'Amount $5,255.00 and Expiration Date Feb 22, 2024, at the top of the side panel.' }],
							images: [9],
						},
						{
							title: 'Decide what happens after “accept” before sending',
							answers: ['P2', 'P5'],
							problem: 'Once a client accepts, the business still has to remember to send an invoice and arrange a kickoff, often in other tools.',
							choice: 'The send dialog can auto-create invoices when the proposal is accepted, and sets how long the proposal stays valid. It sends by email, with a subject and message already written, or as a link. A proposal automation can also run on acceptance, here inviting the client to book a time.',
							why: 'The follow-up is set up at the moment of sending, so acceptance leads straight to the next step instead of waiting on the business.',
							callouts: [
								{ label: 'On screen', text: '“Auto-create invoices when accepted” and “Valid for the next 14 days”.' },
								{ label: 'On screen', text: 'Trigger “When this proposal is accepted”, action “Schedule an event using Bonsai”.' },
							],
							images: [10, 11],
							confirm: 'Can a client open and accept a proposal from the email or link without a Bonsai account? Your summary says clients can sign and pay without one, but no screenshot shows the client’s side of a proposal.',
						},
						{
							title: 'Write the contract as plain sentences',
							problem: 'Writing a contract means turning a deal into legal clauses. A blank list of clauses expects the owner to know which terms matter and what values are normal.',
							choice: 'Contract setup has four steps: basic info, scope of work, payment, and invoicing. Each is a set of sentences with blanks, such as “I am a contractor and I’m in the United States in California.” Menus fill the blanks, and a note beside the questions explains them, for example typical payment windows and late fees. A missing deposit is flagged where it belongs.',
							why: 'The owner answers questions about their own business in everyday words, and sees what’s normal at the moment they choose.',
							callouts: [
								{ label: 'On screen', text: '“If you don’t want a late fee, just enter 0.”' },
								{ label: 'Look for', text: 'The red tip “Please fill in your deposit amount” above the empty deposit.' },
							],
							images: [12, 13],
						},
						{
							title: 'Let the contract create the invoices',
							answers: ['P2'],
							problem: 'A contract’s payment terms are usually typed again into an invoice, sometimes weeks later.',
							choice: 'The last step of contract setup turns the payment terms into scheduled invoices. Here the hourly-rate invoice will be issued on the contract’s end date, Mar 8, 2024, and a switch decides whether Bonsai sends it automatically.',
							why: 'This is the heart of the handoff: the terms are entered once, in the contract, and the invoices follow from them.',
							callouts: [{ label: 'On screen', text: '“Invoices are created automatically. Select below whether you’d like us to send them on your behalf.”' }],
							images: [14],
						},
						{
							title: 'Show what the answers became before signing',
							problem: 'After answering the questions, the owner still has to check the legal text those answers produced before putting their name to it.',
							choice: 'The draft contract highlights every term that came from setup, and a tip explains that clicking highlighted text edits it. Settings beside it cover the logo, font, co-signers, custom clauses, and switching to a fully editable contract. Signing is typing a legal name, with a preview of the signature and a plain statement of what confirming means.',
							why: 'The highlights link each answer to the clause it changed, so checking the contract means reading the highlighted parts, and signing is one short step.',
							callouts: [
								{ label: 'On screen', text: '“The terms you entered are highlighted below. You can edit them by clicking the highlighted text.”' },
								{ label: 'Look for', text: 'Co-Signature Requirement: “Single recipient (no co-signer)”.' },
							],
							images: [15, 16],
							confirm: 'These screens show the business signing. Do you have a screenshot of the client signing, ideally without an account? It would show your part directly.',
						},
					],
				},
				{
					id: 'time-to-invoice',
					step: 'Track and bill',
					title: 'From hours to invoice',
					intro: 'Time tracked on a project waits as unbilled hours until it’s on an invoice, and the invoice points out any that are missing.',
					decisions: [
						{
							title: 'Keep the timer one click away',
							answers: ['P3'],
							problem: 'Time logged after the fact is guessed, and opening a separate tracker to start a timer is easy to skip.',
							choice: 'Track Time sits in the top bar of every screen. The timer records the project, task, date, and rate, and the running time and project stay in the bar while the person works.',
							why: 'Time is captured while the work happens, on the screen where it happens, and the rate attached to it carries through to billing.',
							callouts: [{ label: 'On screen', text: '“Hours without a rate can still be added to invoices or tracked internally.”' }],
							images: [17],
						},
						{
							title: 'Keep unbilled hours in view until they’re invoiced',
							answers: ['P2', 'P3'],
							problem: 'Tracked hours only earn money once they’re billed, and they’re easy to forget when an invoice is put together.',
							choice: 'Each project totals its unbilled hours and their value, with an Invoice Unbilled Hours button. While an invoice is a draft, a notice says some unbilled time isn’t on it yet. Adding the time asks for dates and a rounding rule, explains the rule, and shows the totals first.',
							why: 'The reminder appears inside the invoice, when it’s useful, and the totals are visible before they’re added.',
							callouts: [
								{ label: 'On screen', text: '“Clients can only view hours billed on invoices.”' },
								{ label: 'On screen', text: '“Neither the time nor the billed amount will be rounded up for this invoice.”' },
							],
							images: [18, 19, 20],
						},
						{
							title: 'Give the client one page to pay from',
							answers: ['P5'],
							problem: 'The invoice is the client’s last step in the deal, so paying has to be the obvious thing to do on it.',
							choice: 'The shared invoice is a page with the invoice on the left and the amount due on the right. The client can add a card for automatic billing and gets an email reminder before each payment, with the due date and a note on security below.',
							why: 'The amount, the due date, and the way to pay are together on one page, which the business shares straight from the invoice.',
							callouts: [{ label: 'On screen', text: '“Using this page, your client can add their card on file for automatic billing in the future.”' }],
							images: [21],
							confirm: 'This page says clients “can log in to manage payments or cancel billing at any time”. Can they pay without creating an account, as your summary says? Please confirm before the page says so.',
						},
					],
				},
				{
					id: 'client-pages',
					step: 'Client pages',
					title: 'What the client sees',
					intro: 'Clients meet the business through pages it shares: a branded form and a booking page.',
					decisions: [
						{
							title: 'Show the studio’s brand on client forms',
							answers: ['P4'],
							problem: 'A brief sent through a generic tool looks like someone else’s product, and its answers end up away from the project.',
							choice: 'The client’s form carries the studio’s logo and header image and says what happens next. After submitting, the respondent sees a confirmation and an offer to create their own form with Bonsai.',
							why: 'The client deals with the studio, not with Bonsai, and the answers belong to the project: image 08 lists this brief under Documents & Links. The thank-you page also introduces Bonsai to people who don’t use it yet.',
							callouts: [
								{ label: 'On screen', text: '“We’ll follow up with a call to discuss details and ask further questions.”' },
								{ label: 'On screen', text: '“Create your own form with Bonsai”' },
							],
							images: [22, 23],
						},
						{
							title: 'Let clients choose a time themselves',
							problem: 'Arranging a call by email can take several messages before anything is booked.',
							choice: 'The booking page shows the call’s name, length, and description beside a calendar with the available days outlined, the half-hour slots for the chosen day, and a time zone menu.',
							why: 'The client books in one visit. It’s also where the proposal automation in image 11 can send a client once they accept.',
							callouts: [{ label: 'Look for', text: 'The time zone menu, set to Kuala Lumpur, below the calendar.' }],
							images: [24],
						},
					],
				},
			],
			confirm: [
				'Which of these screens did you design? The page doesn’t claim any screen as your own work.',
				'Image 01’s heading and caption are a draft based on the two screenshots. Please approve or edit them.',
				'The new homepage screenshot (image 01) mentions Bonsai MCP, so it may be from after 2024. Was the homepage part of your work, and when did each version launch?',
				'No research findings, metrics, or dates for your own work were supplied, so the page has none. Add them if you have them.',
				'The sample email addresses in the screenshots contain “mobbin” (for example jdoe.mobbin@gmail.com), so the screenshots may come from Mobbin’s library. Please confirm you may publish them.',
			],
		},
	},
	{
		slug: 'macrofactor',
		formerSlugs: ['project-06'],
		number: '05',
		type: 'live-project',
		isPlaceholder: true,
		// The "MF" mark cropped from the user's screenshot of the "You're in" screen
		// (MacroFactor ios Aug 2026 36.png), on its own white, unchanged. No logo file
		// was supplied.
		logo: { src: '/images/projects/macrofactor/macrofactor-logo.png', background: '#ffffff' },
		name: 'MacroFactor',
		description: 'A nutrition app that adapts to your metabolism',
		cardImage: '/images/projects/macrofactor/01-welcome.png',
		tags: ['In use', 'iOS', 'Onboarding'],
		role: 'Designer, one of the team',
		team: '3 Designers',
		scope: 'Nutrition',
		platforms: 'iOS',
		years: '2025',
		liveUrl: 'https://macrofactor.com/',
		liveLabel: 'Visit: macrofactor.com',
		// The app is black and white: black buttons and type on white. The accent
		// follows it, inverted for the dark theme so the hover line still shows.
		accent: {
			light: { fill: '#000000', onFill: '#ffffff', text: '#000000' },
			dark: { fill: '#ffffff', onFill: '#000000', text: '#ffffff' },
		},
		// The user's screenshots in "MacroFactor ios Aug 2026" (1179 or 1180 ×
		// 2556), unchanged. Sources and the screens left out are recorded in
		// docs/CONTENT_INVENTORY.md.
		imageGroup: {
			title: 'The landing: one promise, then the product at work',
			text: 'The welcome screen leads with a single line, “Driven by science, feels like magic”, over the app itself, with Get Started for new people and Log In for existing ones. The same layout, a bold headline over a phone, returns before the plan choice to show the product working.',
			layout: 'phones',
		},
		images: [
			{
				src: '/images/projects/macrofactor/01-welcome.png',
				alt: 'MacroFactor welcome screen: the headline “Driven by science, feels like magic” above a phone showing the app’s AI food logging, with Photo, Text and Both options over a photo of yogurt topped with a blueberry. Below: the MF logo, “Already a MacroFactor User? Log in with your MacroFactor ID” with a Log In button, and a Get Started button.',
				note: 'Welcome',
				heading: 'One line, and the app behind it',
				caption: 'The first screen pairs the promise with the product, and gives new and returning people their own way in.',
			},
			{
				src: '/images/projects/macrofactor/02-master-your-metabolism.png',
				alt: 'Screen headed “Master your metabolism” above a phone showing the Strategy screen: a round Check In button and a Coached Program in progress, with daily calorie and protein targets. Arrows on either side move between screens, above a Continue button and the line “Lose weight. Gain muscle. Maintain results.”',
				note: 'Product tour',
				heading: 'Master your metabolism',
				caption: 'The weekly check-in, shown on the Strategy screen it lives on.',
			},
			{
				src: '/images/projects/macrofactor/03-log-foods-faster.png',
				alt: 'Screen headed “Log foods faster with AI” above a phone showing the food logger: Scan, Search, AI, Quick Add and Library tabs, a row of favorite foods, and a Latest list of foods with their calories and macros. Below: Continue, and “Lose weight. Gain muscle. Maintain results.”',
				note: 'Product tour',
				heading: 'Log foods faster with AI',
				caption: 'The food logger, with favorites and recent foods one tap away.',
			},
			// From here on, the case study's screenshots, in the order it shows them.
			{
				src: '/images/projects/macrofactor/04-lets-get-started.png',
				alt: '“Let’s get started. Your personalized program awaits.” Three numbered steps: 1 Basics, “We’ll start by learning about you and your metabolism. These insights provide the backbone for your personalized program.”, 2 Goal, and 3 Program. A Go to Basics button.',
				note: 'Let’s get started',
				heading: 'The whole path, before the first question',
				caption: 'Three steps, Basics, Goal, and Program, with the first one explained.',
			},
			{
				src: '/images/projects/macrofactor/05-sync-health.png',
				alt: 'Basics step, with a progress bar: “Optionally sync your data”, and a Health card with a switch turned on: “Sync your steps, weight, calories, macros, and micronutrients with Apple Health”. A Next button.',
				note: 'Basics',
				heading: 'An optional head start',
				caption: 'Apple Health sync is offered first, and labelled optional.',
			},
			{
				src: '/images/projects/macrofactor/06-height.png',
				alt: 'Basics step: “What is your height?” with a Feet and Inches or Centimeters toggle set to Centimeters, and a scrolling picker set to 164 cm. A Next button.',
				note: 'Basics',
				heading: 'Height, in your units',
				caption: 'Feet and inches or centimetres, picked from a wheel instead of typed.',
			},
			{
				src: '/images/projects/macrofactor/07-weight.png',
				alt: 'Basics step: “What is your weight?” with a Pounds or Kilograms toggle set to Pounds, and a ruler slider reading 180.5 lbs. A Next button.',
				note: 'Basics',
				heading: 'Weight, on a ruler',
				caption: 'Pounds or kilograms, set by sliding a ruler rather than typing a number.',
			},
			{
				src: '/images/projects/macrofactor/08-weight-history.png',
				alt: 'Basics step: “Have you ever weighed more than 201 Pounds?” with Yes, No (selected), and Not sure, and a note: “Your weight history can impact your current metabolism. MacroFactor’s algorithms take this into account.” A Next button.',
				note: 'Basics',
				heading: 'A personal question, with its reason',
				caption: 'Weight history is asked with a “Not sure” option and a note on why it matters.',
			},
			{
				src: '/images/projects/macrofactor/09-body-fat.png',
				alt: 'Basics step: “What is your body fat level?”, “Use a visual assessment and don’t worry about being too precise”, and nine illustrated torsos from 10–13% to 50%+, with 18–23% selected. A Next button.',
				note: 'Basics',
				heading: 'Body fat, by picture',
				caption: 'Nine illustrated ranges replace a number most people don’t know.',
			},
			{
				src: '/images/projects/macrofactor/10-expenditure-chat.png',
				alt: 'Basics step, as a conversation. MacroFactor: “Based on your answers, this is the estimate for how many Calories you burn each day, or what you’d eat to maintain weight.” then “2720 kcal” with an edit button, and “Otherwise known as expenditure.” The person replies “Got it”. MacroFactor: “Understanding your expenditure is key to managing your weight.” Below, “Choose your response” offers “Is 2720 kcal right then?” and “How so?”, and a Skip button.',
				note: 'Basics',
				heading: 'The first number, explained in a conversation',
				caption: 'The expenditure estimate arrives as a short chat, with replies to choose from and a way to skip.',
			},
			{
				src: '/images/projects/macrofactor/11-testimonials.png',
				alt: 'Basics step: “This program adapts to you based on the latest science, and it has helped thousands”, above five-star reviews from Davis (“I committed and listened to the app’s recommendation for cutting calories. I hit my weight goal after years of trying, and I felt great!”) and Daniel (“The simplicity, the speed, the accuracy, and ability to individualize things was exponentially better than anything I’ve used”), each with a photo. A Next button.',
				note: 'Basics',
				heading: 'Proof from people like you',
				caption: 'Reviews from people who reached their goals close the Basics step.',
			},
			{
				src: '/images/projects/macrofactor/12-how-did-you-learn.png',
				alt: 'Basics step: “How did you learn about us?” with Affiliate (and a field to enter an affiliate code), YouTube (selected), Reddit, and Friend. A Next button.',
				note: 'Basics',
				heading: 'One question for the business',
				caption: 'Where people heard of MacroFactor, with a field for an affiliate code.',
			},
			{
				src: '/images/projects/macrofactor/13-goal-step.png',
				alt: '“Let’s get started” again, with Basics ticked and step 2, Goal, now current: “Set a goal, and MacroFactor will design a program to help you achieve it.” Step 3, Program, is still to come. A Go to Goal button.',
				note: 'Let’s get started',
				heading: 'Back to the path, one step done',
				caption: 'The step list returns between steps, with Basics ticked off.',
			},
			{
				src: '/images/projects/macrofactor/14-choose-goal.png',
				alt: 'Set New Goal, with a progress bar: “What is your goal?” with Lose Weight (selected), Maintain Weight, and Gain Weight. A Next button.',
				note: 'Set New Goal',
				heading: 'Three goals to choose from',
				caption: 'Lose, maintain, or gain weight.',
			},
			{
				src: '/images/projects/macrofactor/15-target-and-rate.png',
				alt: 'Set New Goal. Two cards at the top: 2275 kcal initial daily budget, and Sep 14, 2026 projected end date. “What is your target weight?” with a ruler set to 171 lbs, and “What is your target goal rate?” with a slider labelled Standard (Recommended), at 0.9 lbs or 0.5% of body weight per week, and 3.6 lbs or 2% per month. A Next button.',
				note: 'Set New Goal',
				heading: 'A target, a pace, and what they mean',
				caption: 'As the target and rate change, the daily budget and end date at the top update with them.',
			},
			{
				src: '/images/projects/macrofactor/16-goal-summary.png',
				alt: 'Goal summary: Weight Loss, 181 lbs to 171 lbs; Goal Rate, −0.67% of body weight per week, with an explanation that calorie targets adjust to keep that pace; Initial Daily Budget, 2125 kcal, estimated from current expenditure and adjusted at each weekly check-in; and Estimated End Date, Aug 26, 2026, described as an optimistic estimate. A Next button.',
				note: 'Goal summary',
				heading: 'The goal, in plain terms',
				caption: 'Each part of the goal, with a short explanation, including that the end date is optimistic.',
			},
			{
				src: '/images/projects/macrofactor/17-program-step.png',
				alt: '“Let’s get started”, with Basics and Goal ticked and step 3, Program, current: “Share any dietary preferences and fitness habits to fine-tune your custom program.” A Go to Program button.',
				note: 'Let’s get started',
				heading: 'The last step',
				caption: 'Basics and Goal are done; Program fine-tunes the plan.',
			},
			{
				src: '/images/projects/macrofactor/18-what-you-get.png',
				alt: '“What you get”, a list of five features with icons: Custom diet plan for crushing your goal; AI calorie tracking; The fastest food logger in the (app) world; Coaching calibrated to your metabolism; and Detailed nutrient breakdowns, each with a line of detail. A Continue button.',
				note: 'Product tour',
				heading: 'What you get',
				caption: 'Five features, each a benefit first and a detail second.',
			},
			{
				src: '/images/projects/macrofactor/19-serious-about-science.png',
				alt: '“Serious about science, pumped about progress” above a phone showing the Expenditure screen: an average of 2949 kcal, a difference of +262 kcal, and a rising chart from Apr 2 to Apr 15, 2025. A Continue button.',
				note: 'Product tour',
				heading: 'Serious about science',
				caption: 'The expenditure chart, the science the earlier conversation introduced.',
			},
			{
				src: '/images/projects/macrofactor/20-choose-a-plan.png',
				alt: '“Choose a plan”: 1 Month at SGD16.98 a month; 12 Months, marked Most Popular and selected, at SGD103.98, or SGD8.66 a month, billed annually after the trial; and 6 Months at SGD68.98, or SGD11.49 a month. A Start Your 7-Day Free Trial button, and “Cancel in the App Store anytime”.',
				note: 'Choose a plan',
				heading: 'Three plans, priced by the month',
				caption: 'The year is marked Most Popular, every plan shows a monthly price, and it all starts with a free trial.',
			},
			{
				src: '/images/projects/macrofactor/21-create-account.png',
				alt: 'The MF logo, and “You’re in. Create your account to continue.” Buttons: Continue with Apple, Continue with Google, and Continue with Email, above a note on the Terms of Service and Privacy Policy.',
				note: 'Create account',
				heading: '“You’re in”',
				caption: 'Account creation comes after the trial starts, with Apple, Google, or email.',
			},
			{
				src: '/images/projects/macrofactor/22-first-30-days.png',
				alt: '“First 30 days”, a timeline of four milestones: Log your meals and weight every day; On Day 3, MacroFactor will update your expenditure estimate; Next Monday, you will receive your first check-in; and In 30 days, your plan will be fully aligned with your metabolism. A Continue button.',
				note: 'First 30 days',
				heading: 'What happens next, by day',
				caption: 'A timeline of the first month: daily logging, day 3, the first Monday check-in, and day 30.',
			},
			{
				src: '/images/projects/macrofactor/23-health-privacy.png',
				alt: 'Consumer health data privacy, scrolled to the end: sections headed Privacy and Security First, Your Health, Your Data, Your Control, and You’re in Charge, then two switches, both on: “I agree to the terms of the Health Disclaimer” and “I agree to the terms of the Consumer Health Privacy Notice”, and an Accept and Continue button.',
				note: 'Health data privacy',
				heading: 'Consent, in plain language',
				caption: 'How health data is used, in three short sections, before two separate agreements.',
			},
			{
				src: '/images/projects/macrofactor/24-dashboard.png',
				alt: 'The dashboard for Tuesday, June 30, before anything is logged: Weekly Nutrition with empty bars for each day and 0 of 2041 calories, 0 of 137 g protein, 0 of 68 g fat, and 0 of 219 g carbs. Below: Insights & Analytics, with Expenditure and Weight Trend cards, a food search bar, and the tab bar: Dashboard, Food Log, a + button, Strategy, and More.',
				note: 'Dashboard',
				heading: 'Day one',
				caption: 'Where onboarding hands over: the targets it set, waiting for the first log.',
			},
		],
		highlights: [
			{ heading: '3 steps', text: 'Basics, Goal, and Program, in a list that ticks off each one as it’s done.', label: 'Onboarding' },
			{
				heading: 'Day 3',
				text: 'MacroFactor updates its expenditure estimate on day 3, and the first check-in comes the next Monday.',
				label: 'First 30 days',
			},
			{ heading: '7 days', text: 'A free trial, offered once the goal and its budget are set.', label: 'Plan choice' },
		],
		summary: {
			problem: 'MacroFactor’s plan depends on what it knows about someone: their body, their weight history, and their goal. New people have to give all of that before they’ve used the app, and before they’re asked to choose a paid plan.',
			whatWeBuilt: 'The welcome screen and the onboarding that follows: three steps (Basics, Goal, and Program) that collect measurements one question at a time, explain the first calorie estimate in a short conversation, and turn a goal into a daily budget and an end date; then a short product tour, the plan choice, account creation, a timeline of the first 30 days, and health data consent.',
			myPart: 'My contribution was the landing page and onboarding.',
			// The user's wording (2026-12-30).
			result: 'The landing page and onboarding screens, increased conversion rate by 23%.',
		},
		// Built from the user's screenshots in "MacroFactor ios Aug 2026" and their
		// stated contribution (the landing page and onboarding). Every claim must be
		// visible in a screen. `confirm` questions show only on the local
		// development server.
		caseStudy: {
			overview: [
				'MacroFactor is a nutrition app built around an estimate of how many calories you burn each day, which it calls expenditure, and which it keeps updating from what you log and weigh. Its plan is only as good as what it knows about you, so the first minutes in the app matter.',
				'My contribution was the landing page and onboarding: from the welcome screen to the moment someone reaches an empty dashboard with their targets set. The chapters below follow the onboarding’s own structure, three steps called Basics, Goal, and Program, then the trial and account that complete it.',
				'The dashboard at the end is where my part hands over, so it isn’t marked as my part.',
			],
			problemsTitle: 'Three jobs for the first five minutes',
			problemsIntro: 'Every screen in the onboarding serves at least one of these.',
			problems: [
				{
					id: 'J1',
					title: 'Collect what the plan is built on',
					text: 'Height, weight, weight history, body fat, and a goal are the backbone of the program, so they have to be asked for, and answered, without the flow feeling like a form.',
				},
				{
					id: 'J2',
					title: 'Make the numbers believable',
					text: 'A calorie estimate or an end date means little until people know what it is, where it came from, and how it will change.',
				},
				{
					id: 'J3',
					title: 'Earn the plan choice',
					text: 'The plan choice comes after the goal is set, so by then people should already see the budget and the date their plan leads to.',
				},
			],
			chapters: [
				{
					id: 'basics',
					step: 'Basics',
					title: 'Learning about you, one question at a time',
					intro: 'Basics gathers the measurements MacroFactor’s estimate starts from. Each screen asks one thing, in the units people already use, and says why when the reason isn’t obvious.',
					mine: true,
					decisions: [
						{
							title: 'Show the whole path before the first question',
							answers: ['J1'],
							problem: 'A setup with no visible end can feel longer than it is.',
							choice: '“Let’s get started” lists the three steps, Basics, Goal, and Program, and explains the first: “We’ll start by learning about you and your metabolism.” The list returns between steps with each finished one ticked, and every question screen has a progress bar under its step’s name.',
							why: 'People always know where they are, how much is left, and why they’re being asked.',
							sequence: [
								{ label: 'Basics', text: 'About you and your metabolism' },
								{ label: 'Goal', text: 'What you want, and how fast' },
								{ label: 'Program', text: 'Preferences and habits' },
							],
							layout: 'spotlight',
							images: [4],
						},
						{
							kind: 'flow',
							title: 'Measurements, in the units people use',
							answers: ['J1'],
							text: [
								'Apple Health comes first, and the screen says “Optionally”: syncing can fill in steps, weight, and nutrition, but nobody has to.',
								'Height and weight each get their own screen, with a toggle between feet and inches or centimetres, pounds or kilograms, and a wheel or a ruler instead of a text field. One question and one Next button per screen keeps each answer quick.',
							],
							layout: 'phones',
							images: [5, 6, 7],
						},
						{
							title: 'Ask what changes the math, and say why',
							answers: ['J1', 'J2'],
							problem: 'Some answers matter to the estimate but are personal, or hard to know: past weight, or body fat percentage.',
							choice: 'Weight history is a yes, no, or not sure question with a note: “Your weight history can impact your current metabolism. MacroFactor’s algorithms take this into account.” Body fat is chosen from nine illustrated ranges, with “Use a visual assessment and don’t worry about being too precise.”',
							why: 'A reason makes a personal question reasonable, and a picture or “Not sure” means nobody gets stuck on an answer they don’t know.',
							callouts: [{ label: 'On screen 09', text: 'Ranges, not numbers: 10–13% to 50%+, each shown as a torso.' }],
							layout: 'phones',
							images: [8, 9],
						},
						{
							title: 'Explain the first number in a conversation',
							answers: ['J2'],
							problem: 'Expenditure is the idea the whole app rests on, and a bare figure such as 2720 kcal doesn’t explain itself.',
							choice: 'The estimate arrives as a chat. MacroFactor says what the number is, names it, “Otherwise known as expenditure”, and the person answers from suggested replies, such as “Got it”, “Is 2720 kcal right then?”, or “How so?”. The number has an edit button, and the whole exchange can be skipped.',
							why: 'People learn the app’s key idea at their own pace, in its first minutes, and can question the number instead of taking it on trust.',
							callouts: [{ label: 'Look for', text: 'The pencil beside 2720 kcal: the estimate can be changed right there.' }],
							layout: 'spotlight',
							images: [10],
						},
						{
							kind: 'flow',
							title: 'Close Basics with proof',
							answers: ['J2'],
							text: [
								'Before moving on, a screen says the program “adapts to you based on the latest science, and it has helped thousands”, with five-star reviews from people who reached their goals.',
								'Then one question for the business: where people heard about MacroFactor, with a field for an affiliate code.',
							],
							layout: 'phones',
							images: [11, 12],
						},
					],
				},
				{
					id: 'goal',
					step: 'Goal',
					title: 'A goal with a budget and a date',
					intro: 'Goal turns what someone wants into numbers they can plan around, and shows those numbers changing as they choose.',
					mine: true,
					decisions: [
						{
							kind: 'flow',
							title: 'Choose a goal, then see what it costs',
							answers: ['J1', 'J3'],
							text: [
								'The step list comes back with Basics ticked. Then three goals, lose, maintain, or gain weight, and a target weight on the same ruler as before.',
								'The goal rate is a slider marked “Standard (Recommended)”, shown in pounds and in percent of body weight, per week and per month. Two cards above it, the initial daily budget and the projected end date, update as the target and the rate change.',
							],
							callouts: [
								{ label: 'On screen 15', text: '“2275 kcal initial daily budget” and “Sep 14, 2026 projected end date”, recalculated as the slider moves.' },
							],
							layout: 'phones',
							images: [13, 14, 15],
						},
						{
							title: 'Turn the goal into plain terms',
							answers: ['J2', 'J3'],
							problem: 'Numbers like −0.67% of body weight a week, or an end date months away, invite disappointment if they’re presented as promises.',
							choice: 'The goal summary takes each number in turn, the weight change, goal rate, initial daily budget, and estimated end date, and explains it: the budget is estimated from current expenditure and will change at each weekly check-in, and the end date is “an optimistic estimate”.',
							why: 'People start with honest expectations: the plan will adjust, and the date assumes things go perfectly.',
							layout: 'spotlight',
							images: [16],
						},
					],
				},
				{
					id: 'program',
					step: 'Program',
					title: 'Showing the product before the price',
					intro: 'With the goal set, the last step and a short product tour lead to the plan choice.',
					mine: true,
					decisions: [
						{
							kind: 'flow',
							title: 'A short tour, in the welcome screen’s voice',
							answers: ['J3'],
							text: [
								'The step list marks Program as the last step: “Share any dietary preferences and fitness habits to fine-tune your custom program.”',
								'Then a short product tour in the welcome screen’s style, a bold headline over the product: “What you get” lists five features, each a benefit then a detail, and “Serious about science, pumped about progress” shows the expenditure chart, the same idea the Basics conversation introduced. Every tour screen ends with the same line: “Lose weight. Gain muscle. Maintain results.”',
							],
							layout: 'phones',
							images: [17, 18, 19],
							confirm: 'The folder has no screens of the Program questions themselves (dietary preferences and fitness habits). Are there any, and should they be added?',
						},
						{
							title: 'Ask for the plan once the plan exists',
							answers: ['J3'],
							problem: 'A price shown too early, or with nothing to compare it to, is easy to say no to.',
							choice: '“Choose a plan” comes after the goal summary and the tour. It offers one month, six months, and twelve months, marked Most Popular and selected; every plan shows a monthly price, and the year is “billed annually after trial”. The button reads “Start Your 7-Day Free Trial”, above “Cancel in the App Store anytime”.',
							why: 'By now the plan has a budget and an end date. A monthly price makes the options easy to compare, and the trial and the cancellation line lower the risk of saying yes.',
							callouts: [{ label: 'On screen 20', text: 'Each plan’s monthly price sits beside its total, so the year’s SGD8.66 a month compares directly with SGD16.98 for one month.' }],
							layout: 'spotlight',
							images: [20],
							confirm: 'Was the plan choice part of your onboarding work, or a separate paywall design?',
						},
					],
				},
				{
					id: 'account',
					step: 'Account',
					title: 'From sign-up to day one',
					intro: 'The account comes last, after people have already decided to stay, followed by what to expect and what they’re agreeing to.',
					mine: true,
					decisions: [
						{
							kind: 'flow',
							title: '“You’re in”, then the first month',
							answers: ['J2'],
							text: [
								'Account creation opens with “You’re in”: the trial has started, and the account follows, with Apple, Google, or email.',
								'“First 30 days” then sets expectations on a timeline: log meals and weight every day, the expenditure estimate updates on day 3, the first check-in comes next Monday, and by day 30 the plan is fully aligned with your metabolism. Health data consent comes last, in three plain sections, with the Health Disclaimer and the Consumer Health Privacy Notice as two separate agreements.',
							],
							layout: 'phones',
							images: [21, 22, 23],
						},
					],
				},
				{
					id: 'handover',
					step: 'Day one',
					title: 'Where onboarding hands over',
					intro: 'The dashboard isn’t part of my work. It’s where the onboarding’s answers become targets.',
					decisions: [
						{
							kind: 'flow',
							title: 'Targets set, nothing logged yet',
							text: [
								'The first dashboard shows the week’s nutrition with nothing logged: 0 of 2041 calories, and protein, fat, and carb targets beside it, the targets the onboarding produced.',
								'Insights for expenditure and weight trend wait below, and the search bar and the + button are the way to the first log, the habit the First 30 days timeline asked for.',
							],
							layout: 'spotlight',
							images: [24],
						},
					],
				},
			],
			confirm: [
				'“Landing page”: the folder has the app’s welcome screen and product tour, which this page treats as the landing page. Did you mean macrofactor.com instead? If so, screenshots of it are needed.',
				'The screens show a Mobbin account (alexsmith.mobbin), so they look like captures of the live app rather than design files, and I left out every screen with that account’s email. Are you happy to publish them as your work, with MacroFactor’s permission?',
				'What we built describes only the welcome screen and onboarding. Should the heading stay “What we built”, or read “What I designed”?',
				'May the testimonial photos (screen 11) and the food photo (screen 01) be published?',
				'The logo is cropped from a screenshot (192 × 192 px). An SVG of the MF mark would stay sharp. The accent is black and white, like the app; would you prefer a brand color?',
			],
		},
	},
	{
		slug: 'the-athletic',
		formerSlugs: ['project-07'],
		number: '06',
		type: 'live-project',
		isPlaceholder: true,
		// The "A" mark from the user's screenshot of the legal policies page (The
		// Athletic web Aug 2022 213.png), where it sits over a dark crowd photo. The
		// photo was dropped and the mark kept as white on black. No logo file was
		// supplied.
		logo: { src: '/images/projects/the-athletic/the-athletic-logo.png', background: '#000000' },
		name: 'The Athletic',
		description: 'A subscription site for sports journalism',
		cardImage: '/images/projects/the-athletic/01-home.png',
		tags: ['In use', 'Web', 'Sports'],
		role: 'Designer',
		team: 'Unknown',
		scope: 'Sports',
		platforms: 'Web',
		years: '2023',
		liveUrl: 'https://theathletic.com/',
		liveLabel: 'Visit: theathletic.com',
		// The site's red, from its Subscribe and Keep Subscription buttons (#be4342),
		// with white on it (5.2:1). Tag and link text: a darker red in light mode
		// (#a63a39, 5.8:1) and the lighter red of its Verify Student Eligibility
		// button in dark mode (#e05751, 5.1:1).
		accent: {
			light: { fill: '#be4342', onFill: '#ffffff', text: '#a63a39' },
			dark: { fill: '#be4342', onFill: '#ffffff', text: '#e05751' },
		},
		// The user's screenshots in "The Athletic web Aug 2022" (1920 × 1200),
		// unchanged. Sources and the screens left out are recorded in
		// docs/CONTENT_INVENTORY.md.
		imageGroup: {
			title: 'The front door: one sentence, then the day’s sport',
			text: 'Signed out, the homepage opens with a single line and a single action, “Access sports reporting that sets the standard.” and Subscribe, then gets on with being a front page: a strip of fixtures, the lead story, more stories with their writers, and a list of headlines.',
		},
		images: [
			{
				src: '/images/projects/the-athletic/01-home.png',
				alt: 'The Athletic homepage, signed out, on Tuesday 30 August 2022. A black header with search, the wordmark, Log In, and a red Subscribe button, and a menu of sections from Fantasy Football Rankings to NCAAM. A black banner reads “Access sports reporting that sets the standard.” with SUBSCRIBE below it, above a strip of Premier League and Championship fixtures. Below: the lead story, an illustrated NFL agent survey, four more stories with their writers and comment counts, and a Headlines list.',
				note: 'Homepage',
				heading: 'One sentence above the scores',
				caption: 'Signed out, the homepage says what the subscription is for, then goes straight to the day’s sport.',
			},
			{
				src: '/images/projects/the-athletic/02-most-popular.png',
				alt: 'Homepage section headed “Most Popular”: eight numbered stories in two columns, each a headline beside a picture, from “Ornstein: Transfer deadline guide, Pepe’s 25% pay cut, Premier League’s plane shortage” to “Nebraska observations: Start the clock on Scott Frost. Did the coach throw shade at his staff?” The next section, “NFL preseason storylines”, starts below.',
				note: 'Homepage',
				heading: 'Most Popular, by number',
				caption: 'A ranked list in two columns: a large light numeral, a headline, a picture, and nothing else.',
			},
			{
				src: '/images/projects/the-athletic/03-real-time.png',
				alt: 'Homepage section headed “Real Time”, with the filters Trending (selected), Latest, NHL, FBB, and BIZ. Four cards of short posts by staff writers, each with the writer’s photo, name, and role, such as “Staff Writer, White Sox”, how long ago it was posted, the text, and like and comment counts. Below: See More, then columns of headlines under NHL, MLB, NBA, and NFL.',
				note: 'Homepage',
				heading: 'Real Time, signed by the writers',
				caption: 'Short posts with each writer’s name and beat, filtered by what’s trending, what’s latest, or one sport.',
			},
			{
				src: '/images/projects/the-athletic/04-subscribe-offer.png',
				alt: 'Subscribe page under a black header with the wordmark. “LIMITED TIME OFFER” above the headline “Get every sports story that matters.” and the line “Breaking news. Exclusive access. In-depth analysis.” On the left, Subscription Plan: $7.99/month struck through and $1/month in red, “Billed as $1/month for 6 months. $7.99/month thereafter. Cancel anytime.”, and Due Today: $1.00, then View Gift Plans and View Student Plans. On the right, 1-Step Checkout: a PayPal button, “Or Add Credit Card”, card fields with the name Jane Smith filled in, a reCAPTCHA check box, and a black Subscribe button.',
				note: 'Subscribe',
				heading: 'The offer and its terms, beside the checkout',
				caption: 'The price, what it becomes after six months, and the payment form on one screen.',
			},
			{
				src: '/images/projects/the-athletic/05-create-account.png',
				alt: '“Create your account.” page: Continue with Google, Continue with Apple, and Continue with Facebook buttons, then OR, an Email Address field, a black Continue button, and “Already have an account? Log In”. Small print below: “By using 1-step checkout or creating an account above, you consent to The Athletic’s Terms of Service and Privacy Policy. We use your email to provide you with news, updates, and promotions.”',
				note: 'Sign up',
				heading: 'Three shortcuts, then email',
				caption: 'An account in one tap with Google, Apple, or Facebook, or with an email address, and what that consents to in plain words.',
			},
			{
				src: '/images/projects/the-athletic/06-how-did-you-hear.png',
				alt: 'A white dialog over the dimmed welcome screen: “Welcome to The Athletic. Please select how you heard about us:” with seven options, Social Media Ad, The New York Times, TV/Radio, Twitter, Podcasts, Friend/Family Member, and Other, and a grey Submit button. Behind it, the steps Welcome, Teams, and Leagues at the top right.',
				note: 'Setup',
				heading: 'One question first',
				caption: 'Before the feed is set up, one question about how people found the site, answered with a tap.',
			},
			{
				src: '/images/projects/the-athletic/07-welcome.png',
				alt: 'Black welcome screen with the wordmark and the steps WELCOME (current), TEAMS, and LEAGUES at the top right. A large headline, “Welcome to The Athletic”, and beside a vertical rule, “Customize your feed with your favorite teams and leagues to get the stories that matter to you.” A rounded Let’s Get Started button with an arrow on the right.',
				note: 'Setup',
				heading: 'Why the next two steps exist',
				caption: 'The welcome screen says what setup is for before it asks for anything.',
			},
			{
				src: '/images/projects/the-athletic/08-choose-teams.png',
				alt: '“Choose Teams” step: “Select your favourite football teams and leagues, along with national teams and US sports”, a search field (“Search club or league name”), and the tabs Featured, Premier League, and Championship. Rounded buttons for clubs, each with a crest and a plus; Arsenal, Everton, and Newcastle United are picked, with green outlines and check marks. On the right, Following shows their three crests, beside a LEAGUES button with an arrow.',
				note: 'Setup',
				heading: 'Teams, a tap each',
				caption: 'Each club is a button. What’s picked collects under Following, and the button that moves on names the next step.',
			},
			{
				src: '/images/projects/the-athletic/09-choose-leagues.png',
				alt: '“Choose Leagues” step: “Get top stories on your favourite leagues in your feed”, with Premier League, Champions League, and Bundesliga picked among options such as Europa League, La Liga, Serie A, Golf, Men’s College Basketball, College Football, and Fantasy NFL. Following now shows seven badges, the crests of Arsenal, Everton, Newcastle United, and the Kansas City Chiefs, and the three leagues, beside a DONE button with an arrow.',
				note: 'Setup',
				heading: 'Leagues, then Done',
				caption: 'The same pattern for leagues, with every pick from both steps kept in view.',
			},
			{
				src: '/images/projects/the-athletic/10-following-home.png',
				alt: 'The homepage, signed in: “You” in the header, and Following first in the section menu and in the scores strip, which leads with the followed clubs’ matches. A banner reads “UPGRADE YOUR FOOTBALL COVERAGE — $1/MONTH. Join today for unbeatable insight all season long.” with a Subscribe button. A row of links, Chiefs, Arsenal, Everton, Newcastle United, World Cup, NHL, MLB, and More, sits above stories such as “Dele starts for Besiktas after loan from Everton” and “Wolves reject bid from Everton for Leander Dendoncker”.',
				note: 'Homepage',
				heading: 'The homepage, after the picks',
				caption: 'Following comes first in the menu and the scores, and the picked teams become links above the stories.',
			},
			{
				src: '/images/projects/the-athletic/11-article.png',
				alt: 'Article page: the headline “NFL Futures bets and odds: The Athletic’s model makes its best bets for the 2022 NFL season” in a serif type, above a photo of an Indianapolis Colts quarterback throwing, and “By Austin Mock, Aug 30, 2022” with a comment count of 103 and a bookmark icon on the same line. The scores strip and section menu stay above it.',
				note: 'Article',
				heading: 'One column for reading',
				caption: 'A narrow column: a serif headline, one photo, then the writer, the date, the comments, and a save button in one line.',
			},
			{
				src: '/images/projects/the-athletic/12-story-feedback.png',
				alt: 'The end of the article: a table of NFC West projections ending with the Cardinals and Seahawks, and the line “Unfortunately, my model sees nothing worth playing in the NFC West.” Below it, “What did you think of this story?” with three faces labelled MEH, SOLID, and AWESOME, a short bio of the writer, Austin Mock, with his photo, then “103 COMMENTS”, Sort By: Most Likes, a Refresh button, and an “Add a comment...” field.',
				note: 'Article',
				heading: 'Three words for a verdict',
				caption: 'After the last line: a one-tap rating, the writer’s bio, then the comments.',
			},
			{
				src: '/images/projects/the-athletic/13-feedback-thanks.png',
				alt: 'The same place after a rating: the three faces give way to one smiling face in sunglasses with a green check mark, and the line “Thanks for your input, this will help us continuously improve our product.” The writer’s bio and the comments follow, now 106 and sorted by Newest.',
				note: 'Article',
				heading: 'A thank-you in place',
				caption: 'The rating is confirmed where it was given, without leaving the story.',
			},
			{
				src: '/images/projects/the-athletic/14-not-found.png',
				alt: '404 page on a dark background, under the header and a football section menu. A large “404” in a white box, then white labels reading “Sorry this page isn’t available.” and “Check out this article instead.” above a story card, “Cristiano Ronaldo’s year at Manchester United: How a glorious return turned sour”. On the right, a label reading “Or take me home.”, with home as a link.',
				note: 'Error page',
				heading: 'A dead end with two ways out',
				caption: 'The 404 apologises in one line, offers a story, and keeps a way home.',
			},
			{
				src: '/images/projects/the-athletic/15-following-feed.png',
				alt: 'The Following feed in three columns. On the left, “Filter by”: Following (selected), Trending, and Latest, then the followed Chiefs, Arsenal, Everton, Newcastle United, WC, NHL, and MLB. In the middle, short posts by writers, such as Corey Pronman, Senior Writer, NHL Prospects, and Chris Waugh, Newcastle United Correspondent, with links and like and comment counts. On the right, My Headlines, with stories about the followed clubs.',
				note: 'Following',
				heading: 'Everything followed, in one feed',
				caption: 'The picks from setup become filters, and the writers’ posts and the headlines follow them.',
			},
			{
				src: '/images/projects/the-athletic/16-match-stats.png',
				alt: 'Match page: Arsenal 2, Fulham 1, Full Time, Sun Aug 28, in the Premier League, with each side’s league position (1st and 11th), the scorers (M. Ødegaard 64′ and Gabriel Magalhães 86′; A. Mitrović 56′), and xG of 2.73 to 0.83. Below, Match Stats in one table: shots 22 to 11, shots on target 8 to 3, chances created, corners, saves, possession 72% to 28%, offsides, fouls, and cards.',
				note: 'Match',
				heading: 'The score, then the numbers',
				caption: 'The result, the scorers, and expected goals first, then every stat in one table.',
			},
			{
				src: '/images/projects/the-athletic/17-podcasts.png',
				alt: 'Podcasts page on black: “Listen to podcasts, exclusively from The Athletic” and “Experience in-depth analysis and exclusive storytelling. Join the conversation across your teams, clubs and leagues.” Below, Recommended: twelve shows in two rows of square covers, each named with the team or league it covers, starting with Handbrake Off (Arsenal), Pod On The Tyne (Newcastle United), and Time’s Ours (Kansas City Chiefs).',
				note: 'Podcasts',
				heading: 'Shows, labelled by team',
				caption: 'Every podcast names the team or league it covers. The first three are for clubs picked during setup.',
			},
			{
				src: '/images/projects/the-athletic/18-guest-pass.png',
				alt: 'Guest pass page: a dark card reading “The Athletic, 30-Day Guest Pass” beside the headline “Share a 30-day guest pass with up to 5 friends”, PASSES REDEEMED 0/5, and “Give a friend unlimited access to The Athletic, free for 30 days.” Below: Invite via email, with an email field and a Send guest pass button, and Share your link, with a link and a black Copy button, and the note “Each code is unique, and can only be used once.”',
				note: 'Invite friends',
				heading: 'Five passes, counted',
				caption: 'The offer as the headline, the count beside it, and two ways to send a pass.',
			},
			{
				src: '/images/projects/the-athletic/19-gift.png',
				alt: 'Gift page: “Gift The Athletic.” and “Give the gift of great sports coverage.” above three gift cards, silver for 3 months, black for 1 year, and gold. Below, Gift Plan: 3-Month Subscription $29.99, 1-Year Subscription $71.99 marked MOST POPULAR and selected, and 2-Year Subscription $99.99 marked BEST DEAL; Select a delivery method, Email or Print; and a box headed “How it works:” with four steps, Select gift plan, Choose email or print Delivery, Enter recipient details, and Recipient receives gift with steps to redeem. Then “Subscribers get:” with a checklist.',
				note: 'Gift',
				heading: 'How it works, in four lines',
				caption: 'The plans on the left, and on the right the whole gift process in four short steps.',
			},
			{
				src: '/images/projects/the-athletic/20-student-discount.png',
				alt: 'Student page on black: “INTRODUCTORY OFFER” above “The best writing in football at a student discount” and “Get full access to quality journalism on The Athletic at a special student rate”. On the left, Student Plan, with USD and CAD tabs: 1 Year, £59.99 struck through, £29.99 (50% off — first four years), a checklist of what subscribers get, and a reader’s quote. On the right, Verification Info: name fields, “Email (Must have valid university email address)”, and a red Verify Student Eligibility button, with a note about the activation link sent to the university email address.',
				note: 'Student plan',
				heading: 'The same offer, for students',
				caption: 'The plan and a reader’s quote on the left, and verification on the right, with the university email rule in the field’s label.',
			},
			{
				src: '/images/projects/the-athletic/21-before-you-cancel.png',
				alt: 'A dialog over the account’s Subscription page: “Jane, before you cancel...”, then “Are you sure you don’t want to continue reading and support quality journalism? It’s support from fans like you that allows us to produce great stories. Our passionate team of writers are committed to creating the most unique and insightful content for fans that want to stay informed. We’d love to continue to have your support.” A red Keep Subscription button, and Continue to Cancel in plain text below.',
				note: 'Cancel, 1 of 4',
				heading: 'A personal first word',
				caption: 'The first cancellation dialog uses the reader’s name and says what the subscription pays for.',
			},
			{
				src: '/images/projects/the-athletic/22-cancel-offer.png',
				alt: 'The next dialog: “Exclusive offer: today only” and “Stay subscribed for just $6.00 (struck through) $1.66/month, billed annually. That’s only $19.92 for a full year of The Athletic, starting at your next renewal date.” A red Get Offer button, and Continue to Cancel below.',
				note: 'Cancel, 2 of 4',
				heading: 'An offer, priced both ways',
				caption: 'A lower price as a monthly figure and as a yearly total, and when it would start.',
			},
			{
				src: '/images/projects/the-athletic/23-cancel-reason.png',
				alt: 'The next dialog: “Help us improve our game.” and “What is your main reason for canceling?” with seven options, such as “I don’t like the format or length of content I’ve seen”, “I don’t have room in my budget right now”, and “I want to turn off auto-renew for my subscription”, an optional feedback field with the placeholder “I wish that...”, a red Keep Subscription button, and Continue To Cancel.',
				note: 'Cancel, 3 of 4',
				heading: 'Reasons, in the reader’s words',
				caption: 'Every reason is written in the first person, the way a reader would say it, with room to add more.',
			},
			{
				src: '/images/projects/the-athletic/24-confirm-cancellation.png',
				alt: 'The last dialog: “Please confirm your cancellation.” and “Once you confirm, you will no longer be charged for your subscription. You will still be able to access The Athletic’s exclusive reporting, stories and subscriber experiences until Sep 30, 2022.” A red I Changed My Mind button, and Complete Cancellation below.',
				note: 'Cancel, 4 of 4',
				heading: 'What happens, and until when',
				caption: 'Before the final click, the dialog says the charges stop and the access lasts until a date.',
			},
		],
		highlights: [
			{ heading: '$1/month', text: 'The introductory price on the subscribe page, for six months, then $7.99 a month.', label: 'Subscribe offer' },
			{ heading: '5 friends', text: 'Each can get a free 30-day guest pass, counted as the passes are redeemed.', label: 'Invite friends' },
			{ heading: '4 dialogs', text: 'Cancelling goes through a note, an offer, a reason, and a confirmation.', label: 'Cancellation' },
		],
		summary: {
			problem: 'The Athletic is a sports news site that readers pay for, covering many sports, leagues, and clubs. Its pages have to say what a subscription gives people, help them find their own teams in all that coverage, and stay clear whenever money is involved: subscribing, gifting, and cancelling.',
			// The screens show the site, not a build the user claims, so the heading
			// doesn't say "we". See `confirm` below.
			whatWeBuiltHeading: 'What the site does',
			whatWeBuilt: 'A signed-out homepage and subscribe page that lead with the offer; a short setup that turns chosen teams and leagues into a Following feed; articles that end with a one-tap rating and the comments; feed, match, and podcast pages; three ways to share access, a guest pass, a gift, and a student rate; and a four-step cancellation flow.',
			myPart: 'My contribution was limited to minor layout arrangements and web copy.',
			// Draft: no outcome was supplied. See `confirm` below.
			result: 'The Athletic is live at theathletic.com.',
		},
		// Built from the user's screenshots in "The Athletic web Aug 2022" and their
		// stated contribution (minor layout arrangements and web copy). No chapter
		// is marked as the user's part until they say which pages were theirs.
		// Every claim must be visible in a screen. `confirm` questions show only on
		// the local development server.
		caseStudy: {
			overview: [
				'The Athletic is a sports news site that readers subscribe to. These screens, from August 2022, follow it from the signed-out homepage through subscribing, setting up a feed, reading, following teams, sharing access, and cancelling.',
				'My contribution was limited to minor layout arrangements and web copy. I didn’t own the product strategy, research, overall design, or development, so no chapter here is marked as my part. Instead, the page walks through the experience and points out the layout and wording visible in it, the kind of work I contributed to.',
			],
			problemsTitle: 'What the words have to do',
			problemsIntro: 'Four jobs the copy and the layout share across the site.',
			problems: [
				{
					id: 'W1',
					title: 'Say what the subscription is for',
					text: 'Before anyone pays, a page has to say in a line or two what a subscription gives them.',
				},
				{
					id: 'W2',
					title: 'Make a big site feel like yours',
					text: 'The coverage spans many sports and clubs, so readers need a quick way to reach the ones they care about, and to see that it worked.',
				},
				{
					id: 'W3',
					title: 'Be plain about money',
					text: 'Prices, billing periods, renewals, and end dates come up when people subscribe, give a gift, and cancel, and each needs saying once, clearly.',
				},
				{
					id: 'W4',
					title: 'Always offer a next step',
					text: 'At the end of a story, on a broken link, or halfway out of a subscription, a page should offer somewhere to go rather than stop.',
				},
			],
			chapters: [
				{
					id: 'front-page',
					step: 'Front page',
					title: 'The homepage, signed out',
					intro: 'Before there’s an account, the homepage has to make the case for subscribing and still work as a front page, with many kinds of stories on one long page.',
					decisions: [
						{
							title: 'Give each section a shape of its own',
							answers: ['W2'],
							problem: 'A long homepage mixes ranked stories, live posts, and league headlines, which can blur into one list.',
							choice: 'Each section has its own form. Most Popular is a numbered list in two columns with large light numerals. Real Time is a row of cards, each signed with the writer’s photo, name, and beat, with filters for Trending, Latest, and single sports. League headlines sit in columns under the league’s name.',
							why: 'Readers can tell at a glance what kind of list they’re in, and skip to the one they want.',
							callouts: [{ label: 'On screen 03', text: 'A post signed “James Fegan, Staff Writer, White Sox”: the writer’s beat is part of the byline.' }],
							images: [2, 3],
						},
					],
				},
				{
					id: 'join',
					step: 'Join',
					title: 'From an offer to a feed of your own',
					intro: 'Subscribing, creating an account, and choosing teams and leagues come one after another, each screen doing one thing.',
					decisions: [
						{
							title: 'Put the terms next to the price',
							answers: ['W1', 'W3'],
							problem: 'An introductory price only persuades if it’s trusted, and a low first price raises the question of what comes after it.',
							choice: 'The subscribe page states the offer, $7.99/month struck through above $1/month, then the terms in one line, “Billed as $1/month for 6 months. $7.99/month thereafter. Cancel anytime.”, and the amount due today. The checkout sits beside it. Creating an account takes one tap with Google, Apple, or Facebook, or an email address, with the consent written out below.',
							why: 'People see the full price, when it changes, and that they can leave before they pay, which makes the low price easier to believe.',
							callouts: [{ label: 'Headline', text: '“Get every sports story that matters.” over “Breaking news. Exclusive access. In-depth analysis.”' }],
							images: [4, 5],
						},
						{
							kind: 'flow',
							title: 'Setup, one idea per screen',
							answers: ['W2'],
							text: [
								'Setup starts with one question, how people heard about The Athletic, answered with a tap from seven options.',
								'A welcome screen then says what setup is for, “Customize your feed with your favorite teams and leagues to get the stories that matter to you.”, and names its steps in the corner: Welcome, Teams, and Leagues.',
								'Teams and leagues are each a grid of buttons with a crest and a plus. A picked one turns green with a check mark, and its badge joins a Following list on the right that carries over from teams to leagues. The button that moves on names what comes next, LEAGUES, then DONE.',
								'Afterwards, the homepage puts Following first in the menu and the scores strip, and lists the picked teams above the stories.',
							],
							layout: 'steps',
							images: [6, 7, 8, 9, 10],
						},
					],
				},
				{
					id: 'read',
					step: 'Read',
					title: 'Reading, rating, and finding the way back',
					intro: 'An article is a narrow column with the writer named at the top and a quick way to react at the end. When a link is broken, the error page still offers something to read.',
					decisions: [
						{
							title: 'End a story with a one-tap verdict',
							answers: ['W4'],
							problem: 'A comment box asks a lot of a reader who only wants to say whether a story was worth it.',
							choice: 'After the last paragraph comes “What did you think of this story?” with three faces labelled MEH, SOLID, and AWESOME. Choosing one swaps the faces for a single checked face and “Thanks for your input, this will help us continuously improve our product.” The writer’s bio and the comments follow.',
							why: 'A reader can react in one tap, see it counted in place, and still carry on to the comments.',
							callouts: [{ label: 'On screen 11', text: 'The byline, date, comment count, and save button share one line under the photo.' }],
							images: [11, 12, 13],
						},
						{
							title: 'Turn a 404 into a recommendation',
							answers: ['W4'],
							problem: 'A broken or out-of-date link usually ends the visit.',
							choice: 'The 404 page apologises in one short line, “Sorry this page isn’t available.”, offers a story, “Check out this article instead.”, and keeps a way out, “Or take me home.”',
							why: 'Instead of an error code on its own, the reader gets something to read and a way back to the homepage.',
							images: [14],
						},
					],
				},
				{
					id: 'follow',
					step: 'Follow',
					title: 'The teams you picked, across the site',
					intro: 'The teams and leagues picked during setup come back in the Following feed, on match pages, and among the podcasts.',
					decisions: [
						{
							kind: 'flow',
							title: 'The picks, wherever you read',
							answers: ['W2'],
							text: [
								'The Following feed has three columns: filters on the left, first Following, Trending, and Latest, then each followed team and league; short posts from writers in the middle, each signed with the writer’s beat; and My Headlines on the right.',
								'A match page leads with the result, the scorers, and expected goals, then puts the match stats in a single table, one side’s numbers on the left and the other’s on the right.',
								'On the podcasts page, every show is labelled with the team or league it covers. The first three recommended shows are for clubs picked during setup: Arsenal, Newcastle United, and the Kansas City Chiefs.',
							],
							images: [15, 16, 17],
						},
					],
				},
				{
					id: 'share',
					step: 'Share',
					title: 'Giving The Athletic to someone else',
					intro: 'Three pages offer The Athletic to other people: a free guest pass, a paid gift, and a student rate.',
					decisions: [
						{
							title: 'The offer in the headline, the rules where they apply',
							answers: ['W1', 'W3'],
							problem: 'Passes, gifts, and discounts each come with limits, which can bury the offer when they’re written as small print.',
							choice: 'Each page leads with its offer as the headline: “Share a 30-day guest pass with up to 5 friends”, “Gift The Athletic.”, and “The best writing in football at a student discount”. The rules sit beside the form they apply to: a count of passes redeemed, 0/5, and “Each code is unique, and can only be used once.”; a four-line “How it works:”; and “Email (Must have valid university email address)” as a field’s label.',
							why: 'Each rule is where people need it, at the field or button it applies to, so the headline can stay simple.',
							confirm: 'Screen 18 shows a guest-pass link (theathletic.com/gp/…) from the account the screenshots were taken with. Is it fine to publish as it is, or should it be blurred?',
							images: [18, 19, 20],
						},
					],
				},
				{
					id: 'leave',
					step: 'Leave',
					title: 'Cancelling, in four dialogs',
					intro: 'Cancelling a subscription goes through four dialogs over the account page. Each has one red button that keeps the subscription and a plain-text way to carry on cancelling.',
					decisions: [
						{
							kind: 'flow',
							title: 'Four steps out, each with a way back',
							answers: ['W3', 'W4'],
							text: [
								'The first dialog uses the reader’s name, “Jane, before you cancel...”, and says what the subscription pays for. The second makes an offer, $6.00 struck through and $1.66 a month, with the yearly total, $19.92, and when it starts.',
								'The third asks for the main reason, with seven answers written in the first person, such as “I don’t have room in my budget right now”, and an optional box that begins “I wish that...”.',
								'The last says plainly what happens: “you will no longer be charged”, and access continues “until Sep 30, 2022”. Its buttons read I Changed My Mind and Complete Cancellation.',
								'In all four, staying is the red button, and the way out is always there in plain text below it.',
							],
							layout: 'steps',
							images: [21, 22, 23, 24],
						},
					],
				},
			],
			confirm: [
				'Which pages, sections, or lines were yours? Your contribution was minor layout arrangements and web copy, so no chapter is marked “My part”. If you tell me which screens you worked on, and what you changed, I can tag them and say so.',
				'Years is 2023, but the screenshots are from August 2022 (the folder is “The Athletic web Aug 2022”, and the pages are dated 30 August 2022). Do they show the site you worked on, or are there 2023 screens to use instead?',
				'The screenshots look like captures of the live site from a test account (its email address appears in some of them), not design files. Are you happy to publish them as part of your work, with permission? I left out every screen that shows that email address.',
				'The result is a draft. Are there outcomes you can share?',
				'“What we built” is retitled “What the site does”, so the summary doesn’t suggest you built the site. Is that right, or would you prefer other wording?',
				'The screens include news photos, writers’ names and photos, club crests, podcast covers, and readers’ quotes. Is it fine to publish them?',
				'The logo is the “A” mark taken from a screenshot (the legal policies page, screen 213) and cleaned up to white on black. Is there an official file to use instead? Is the red of the Subscribe button the right accent?',
			],
		},
	},
];

/** A project's canonical page address, with the trailing slash the built pages use. */
export const projectHref = (project: Pick<Project, 'slug'>) => `/projects/${project.slug}/`;

/**
 * A project's accent as CSS custom properties, for a style attribute. Each value
 * follows the theme. Components fall back to the site's colors when it's undefined.
 */
export const projectAccentStyle = ({ accent }: Project) =>
	accent &&
	(
		[
			['fill', 'fill', null],
			['on-fill', 'onFill', null],
			['text', 'text', null],
			['tag-text', 'tagText', 'var(--project-text)'],
			['tag-bg', 'tagBackground', 'var(--bg-sunken)'],
		] as const
	)
		.filter(([, key]) => accent.light[key] || accent.dark[key])
		.map(
			([name, key, fallback]) =>
				`--project-${name}: light-dark(${accent.light[key] ?? fallback}, ${accent.dark[key] ?? fallback})`,
		)
		.join('; ');
