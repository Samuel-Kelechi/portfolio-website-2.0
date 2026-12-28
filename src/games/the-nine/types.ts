/**
 * Easy Teasy's question format. One file per category in ./bank/, combined in
 * ./bank/index.ts. The bank is validated when the site builds (see
 * validateBank), so a broken question fails the build instead of the game.
 *
 * To add a question: append an object to the right category file with the
 * next unused ID for that category (e.g. "logic-013"). IDs must never be
 * reused or renumbered, since the game remembers answered IDs per session.
 */

export const categories = ['logic', 'patterns', 'wordplay', 'numbers', 'lateral'] as const;
export type Category = (typeof categories)[number];

export const categoryLabels: Record<Category, string> = {
	logic: 'Logic',
	patterns: 'Patterns',
	wordplay: 'Wordplay',
	numbers: 'Numbers',
	lateral: 'Lateral thinking',
};

export const difficulties = ['easy', 'medium', 'hard'] as const;
export type Difficulty = (typeof difficulties)[number];

export interface Teaser {
	/** Stable and unique: "<category>-<three digits>", e.g. "logic-001". */
	id: string;
	category: Category;
	difficulty: Difficulty;
	question: string;
	/** Two to five options. The game shuffles them each time the question is dealt. */
	options: string[];
	/** Index into options (as written here) of the one correct answer. */
	answer: number;
	/** Shown after submitting, whether right or wrong. One or two sentences. */
	explanation: string;
}

/** The format allows up to this many questions (three-digit IDs per category). */
export const MAX_QUESTIONS = 1000;

/** Throws with every problem found, so the build stops on a bad question. */
export function validateBank(bank: Teaser[], minimum = 20): void {
	const problems: string[] = [];
	const ids = new Set<string>();
	if (bank.length < minimum) problems.push(`The bank has ${bank.length} questions; the game needs at least ${minimum}.`);
	if (bank.length > MAX_QUESTIONS) problems.push(`The bank has ${bank.length} questions; the limit is ${MAX_QUESTIONS}.`);
	for (const q of bank) {
		const where = q.id || '(missing id)';
		if (!/^[a-z]+-\d{3}$/.test(q.id ?? '')) problems.push(`${where}: id must look like "logic-001".`);
		else if (!q.id.startsWith(`${q.category}-`)) problems.push(`${where}: id prefix doesn't match category "${q.category}".`);
		if (ids.has(q.id)) problems.push(`${where}: duplicate id.`);
		ids.add(q.id);
		if (!categories.includes(q.category)) problems.push(`${where}: unknown category "${q.category}".`);
		if (!difficulties.includes(q.difficulty)) problems.push(`${where}: unknown difficulty "${q.difficulty}".`);
		if (!q.question?.trim()) problems.push(`${where}: empty question.`);
		if (!q.explanation?.trim()) problems.push(`${where}: empty explanation.`);
		if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5) {
			problems.push(`${where}: needs two to five options.`);
		} else {
			const normalized = q.options.map((o) => o.trim().toLowerCase());
			if (normalized.some((o) => !o)) problems.push(`${where}: empty option.`);
			if (new Set(normalized).size !== normalized.length) problems.push(`${where}: duplicate options.`);
			if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
				problems.push(`${where}: answer must be an index into options.`);
			}
		}
	}
	if (problems.length) throw new Error(`Easy Teasy question bank is invalid:\n- ${problems.join('\n- ')}`);
}
