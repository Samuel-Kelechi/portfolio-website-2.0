// Tools shown in the homepage strip (src/components/Tools.astro), one entry per
// tool, in display order. Names, categories, and descriptions are the user's exact
// copy. Add only tools the user has supplied, with their official logo.
//
// Logos are the brands' own files, unmodified, in public/images/tools/. Sources
// are listed in docs/CONTENT_INVENTORY.md.

export interface ToolLogo {
	/** Screen-reader text. */
	alt: string;
	src: string;
	/** Version for the dark theme, for single-color logos. */
	srcDark?: string;
	/** Shown size in px. The card reserves 48px of height for every logo. */
	width: number;
	height: number;
}

export interface Tool {
	name: string;
	category: string;
	description: string;
	logo: ToolLogo;
}

const dir = '/images/tools';

export const tools: Tool[] = [
	{
		name: 'Figma',
		category: 'Design & Product',
		description:
			'Designing interfaces, creating prototypes, building design systems, and translating product ideas into visual experiences.',
		// The fragment only frames the icon, since the file has wide empty margins.
		logo: {
			alt: 'Figma logo',
			src: `${dir}/figma.svg#svgView(viewBox(312,340,400,600))`,
			width: 32,
			height: 48,
		},
	},
	{
		name: 'FigJam',
		category: 'Design & Product',
		description:
			'Brainstorming, mapping user journeys, organizing ideas, and visualizing product workflows.',
		logo: { alt: 'FigJam logo', src: `${dir}/figjam.svg`, width: 48, height: 48 },
	},
	{
		name: 'Astro',
		category: 'Development & Engineering',
		description:
			'Building fast, modern websites and turning designs into functional digital experiences.',
		logo: {
			alt: 'Astro logo',
			src: `${dir}/astro-on-light.svg`,
			srcDark: `${dir}/astro-on-dark.svg`,
			width: 38,
			height: 48,
		},
	},
	{
		name: 'VS Code',
		category: 'Development & Engineering',
		description: 'My development environment for writing, editing, and managing code.',
		logo: { alt: 'VS Code logo', src: `${dir}/vscode.svg`, width: 48, height: 48 },
	},
	{
		name: 'Claude Code',
		category: 'Development & Engineering',
		description:
			'AI-assisted development, writing code, debugging, and bringing product ideas to life.',
		logo: { alt: 'Claude Code logo', src: `${dir}/claude.svg`, width: 48, height: 48 },
	},
	{
		name: 'Github',
		category: 'Development & Engineering',
		description:
			'Version control, managing repositories, tracking changes, and collaborating on projects.',
		logo: {
			alt: 'GitHub logo',
			src: `${dir}/github-on-light.svg`,
			srcDark: `${dir}/github-on-dark.svg`,
			width: 49,
			height: 48,
		},
	},
	{
		name: 'Netlify',
		category: 'Development & Engineering',
		description:
			'Hosting and deploying my projects, including automated deployments from GitHub.',
		logo: {
			alt: 'Netlify logo',
			src: `${dir}/netlify-on-light.svg`,
			srcDark: `${dir}/netlify-on-dark.svg`,
			width: 48,
			height: 47,
		},
	},
	{
		name: 'ChatGPT',
		category: 'AI & Automation',
		description:
			'Research, ideation, problem-solving, exploring concepts, and accelerating different stages of product development.',
		// OpenAI's file includes required clear space around the mark, so it's shown
		// larger than the others and never cropped. The mark itself is about 40px.
		logo: {
			alt: 'ChatGPT logo',
			src: `${dir}/chatgpt-on-light.svg`,
			srcDark: `${dir}/chatgpt-on-dark.svg`,
			width: 80,
			height: 80,
		},
	},
	{
		name: 'n8n',
		category: 'AI & Automation',
		description:
			'Building automated workflows and AI-powered agents that connect applications, process information, and eliminate repetitive tasks.',
		logo: { alt: 'n8n logo', src: `${dir}/n8n.svg`, width: 85, height: 34 },
	},
];
