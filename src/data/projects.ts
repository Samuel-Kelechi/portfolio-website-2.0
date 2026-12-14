/**
 * TEMPORARY placeholder projects for the homepage lineup and /projects/[slug].
 *
 * These are not real projects. Replace each entry with confirmed content from
 * docs/CONTENT_INVENTORY.md before launch: name, description, tags, image, and
 * logo. Don't invent project facts.
 */

export type ProjectType = 'case-study' | 'live-project';

export interface Project {
	/** URL segment: /projects/<slug> */
	slug: string;
	/** Two-digit display number, e.g. "01". */
	number: string;
	type: ProjectType;
	name: string;
	description: string;
	tags: string[];
}

export const projectTypeLabels: Record<ProjectType, string> = {
	'case-study': 'Case study',
	'live-project': 'Live project',
};

const placeholder = (index: number, type: ProjectType): Project => {
	const number = String(index).padStart(2, '0');
	return {
		slug: `project-${number}`,
		number,
		type,
		name: `Project ${number}`,
		description: 'Details coming soon.',
		tags: ['Placeholder', 'TBD', 'Coming soon'],
	};
};

export const projects: Project[] = [
	placeholder(1, 'case-study'),
	placeholder(2, 'case-study'),
	placeholder(3, 'case-study'),
	placeholder(4, 'case-study'),
	placeholder(5, 'live-project'),
	placeholder(6, 'live-project'),
	placeholder(7, 'live-project'),
	placeholder(8, 'live-project'),
];

export const projectHref = (project: Project) => `/projects/${project.slug}`;
