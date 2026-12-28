/**
 * Cluez's question format. One file per subject in ./bank/, combined in
 * ./bank/index.ts. The bank is validated when the site builds (see
 * validateBank), so a broken question fails the build instead of the game.
 *
 * To add a question: append an object to the right subject file with the next
 * unused ID for that subject (e.g. "animals-016"). IDs must never be reused
 * or renumbered, since the game remembers recently seen IDs on each device.
 *
 * Write the description without the closing line: the game always adds
 * "What do you think it is?" after it. Don't name the answer in the
 * description (the build checks this).
 */

export const subjects = ['animals', 'body', 'space', 'nature', 'science', 'objects', 'everyday'] as const;
export type Subject = (typeof subjects)[number];

/** Used to mix questions through a run. Never shown to visitors. */
export const difficulties = ['easy', 'medium', 'hard'] as const;
export type Difficulty = (typeof difficulties)[number];

/** The line the game adds after every description. */
export const ASK = 'What do you think it is?';

export interface Clue {
	/** Stable and unique: "<subject>-<three digits>", e.g. "space-004". */
	id: string;
	subject: Subject;
	difficulty: Difficulty;
	/** One to three sentences describing the answer, without naming it. */
	description: string;
	/** Exactly four options. The game shuffles them each time. */
	options: [string, string, string, string];
	/** Index into options (as written here) of the correct answer. */
	answer: number;
	/** Shown when a run ends on this question. One or two sentences. */
	explanation: string;
}

export const OPTION_COUNT = 4;

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Throws with every problem found, so the build stops on a bad question. */
export function validateBank(bank: Clue[], minimum: number): void {
	const problems: string[] = [];
	const ids = new Set<string>();
	if (bank.length < minimum) problems.push(`The bank has ${bank.length} questions; the game needs at least ${minimum}.`);
	for (const q of bank) {
		const where = q.id || '(missing id)';
		if (!/^[a-z]+-\d{3}$/.test(q.id ?? '')) problems.push(`${where}: id must look like "animals-001".`);
		else if (!q.id.startsWith(`${q.subject}-`)) problems.push(`${where}: id prefix doesn't match subject "${q.subject}".`);
		if (ids.has(q.id)) problems.push(`${where}: duplicate id.`);
		ids.add(q.id);
		if (!subjects.includes(q.subject)) problems.push(`${where}: unknown subject "${q.subject}".`);
		if (!difficulties.includes(q.difficulty)) problems.push(`${where}: unknown difficulty "${q.difficulty}".`);
		if (!q.description?.trim()) problems.push(`${where}: empty description.`);
		else if (q.description.toLowerCase().includes(ASK.toLowerCase().slice(0, -1))) {
			problems.push(`${where}: leave "${ASK}" out of the description; the game adds it.`);
		}
		if (!q.explanation?.trim()) problems.push(`${where}: empty explanation.`);
		if (!Array.isArray(q.options) || q.options.length !== OPTION_COUNT) {
			problems.push(`${where}: needs exactly ${OPTION_COUNT} options.`);
			continue;
		}
		const normalized = q.options.map((o) => o.trim().toLowerCase());
		if (normalized.some((o) => !o)) problems.push(`${where}: empty option.`);
		if (new Set(normalized).size !== normalized.length) problems.push(`${where}: duplicate options.`);
		if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= OPTION_COUNT) {
			problems.push(`${where}: answer must be an index into options (0 to 3).`);
		} else if (q.description) {
			// The description mustn't give the answer away by naming it ("The Sun" is checked as "Sun").
			const name = normalized[q.answer].replace(/^the\s+/, '');
			if (new RegExp(`\\b${escape(name)}\\b`, 'i').test(q.description)) {
				problems.push(`${where}: the description names the answer ("${q.options[q.answer]}").`);
			}
		}
	}
	if (problems.length) throw new Error(`Cluez question bank is invalid:\n- ${problems.join('\n- ')}`);
}
