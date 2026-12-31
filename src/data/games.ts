/**
 * Playground games, in display order. The Playground page (/playground/)
 * lists every entry, and each game has its own page at /playground/<slug>/
 * (src/pages/playground/<slug>.astro), built on GamePage.astro.
 *
 * To add a game: add an entry here, create its page, and put its code in
 * src/games/<slug>/ (shared helpers are in src/games/shared/). Only add an
 * entry once the game is playable, so there are no placeholder cards.
 */

export interface Game {
	/**
	 * The page's one canonical URL segment, /playground/<slug>/, from the game's
	 * current title: lowercase, words joined by hyphens. Its page must be
	 * src/pages/playground/<slug>.astro (or <slug>/index.astro); GamePage.astro
	 * fails the build otherwise. When a game is renamed, change the slug, rename the
	 * page, and move the old value to `formerSlugs`.
	 */
	slug: string;
	/** Earlier slugs, each redirected permanently (301) to the current URL. */
	formerSlugs?: string[];
	title: string;
	/** One or two sentences for the Playground card and the page description. */
	summary: string;
	/** Short facts for the card, e.g. ["20 tiles", "4 lives"]. */
	facts: string[];
	/** Title characters drawn in a Principles card color, e.g. { X: 'blue' } (see GameTitle.astro). */
	titleColors?: Record<string, 'blue' | 'coral' | 'violet' | 'amber' | 'magenta' | 'mint'>;
}

export const games: Game[] = [
	{
		slug: 'easy-teasy',
		formerSlugs: ['the-nine'],
		title: 'Easy Teasy',
		summary: 'Twenty numbered tiles, each hiding a brain teaser. Answer well to build a streak, but you only have four lives.',
		facts: ['20 tiles', '4 lives', 'Brain teasers'],
	},
	{
		slug: 'word-craft',
		title: 'Word Craft',
		summary: 'Six cards, each hiding a longer word. Find ten smaller words inside it before its four minutes run out.',
		facts: ['6 cards', '4 minutes each', 'Word puzzles'],
	},
	{
		slug: 'cluez',
		title: 'Cluez',
		summary: 'Read a description and work out what it is, against a 60-second clock. One wrong answer ends the run.',
		facts: ['60 seconds each', 'One 50/50', 'Trivia'],
	},
	{
		slug: 'x-and-o',
		title: 'X & O',
		summary: 'Classic Tic-Tac-Toe against a very smart computer. Every win earns 100 points, if you can find one.',
		facts: ['3 × 3', '100 points a win', 'Strategy'],
		titleColors: { X: 'blue', O: 'coral' },
	},
	{
		slug: 'scrabool',
		title: 'Scrabool',
		summary: 'A word tile game against the computer, with a definition for every word played.',
		facts: ['15 × 15', '2 minutes a turn', 'English words'],
	},
	{
		slug: 'bible-rebus',
		title: 'Bible Rebus',
		summary: 'Picture-and-word puzzles that each hide a Bible book, person, place or event. Work it out and type the answer.',
		facts: ['Picture puzzles', 'Hints', 'Bible'],
	},
];

export const gameHref = (game: Pick<Game, 'slug'>) => `/playground/${game.slug}/`;

export const gameNumber = (game: Pick<Game, 'slug'>) =>
	String(games.findIndex((g) => g.slug === game.slug) + 1).padStart(2, '0');
