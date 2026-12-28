/**
 * Bible Rebus's puzzle format. One file per category in ./bank/, combined in
 * ./bank/index.ts. The bank is validated when the site builds (see
 * validateBank), so a broken puzzle fails the build instead of the game.
 *
 * To add a puzzle: append an object to the right category file with the next
 * unused ID for that category (e.g. "place-013"). IDs must never be reused or
 * renumbered, since the game remembers completed IDs in the visitor's browser.
 *
 * A puzzle's clue is a row of elements, read left to right (see Clue below).
 * Pictures come from ./icons.ts; to use a new one, draw it there first.
 */

import { iconNames, type IconName } from './icons';
import { matches, normalize } from './answers';

export const categories = ['book', 'person', 'place', 'event', 'other'] as const;
export type Category = (typeof categories)[number];

/** A color for a word: `red` is the only one used so far (a red C for the Red Sea). */
export type Tone = 'red';

/** The Principles colors (tokens.css). Pictures take them in turn unless one is set. */
export const pictureColors = ['blue', 'coral', 'violet', 'amber', 'magenta', 'mint'] as const;
export type PictureColor = (typeof pictureColors)[number];

/** Joins the elements on either side. Shown as a symbol, read as a word. */
export type Operator = '+' | '−' | '→' | '&' | 'vs';

/** One element of a clue. Every element has a text equivalent for screen readers. */
export type Clue =
	/**
	 * A picture from ./icons.ts; `count` repeats it; `size` makes it smaller or
	 * larger than usual; `color` fixes its color (e.g. amber for a lemon).
	 */
	| { kind: 'picture'; icon: IconName; label: string; count?: number; size?: 'small' | 'large'; color?: PictureColor }
	/**
	 * Letters, a word or a short phrase. `struck` letters (indexes into text)
	 * are crossed out; `missing` letters are left as a gap; `count` repeats the
	 * text. `label` replaces the default reading ("the letters SIN").
	 */
	| { kind: 'text'; text: string; struck?: number[]; missing?: number[]; count?: number; tone?: Tone; label?: string }
	| { kind: 'op'; op: Operator }
	/** A word with one letter changed: the letter at `at` is crossed out with `to` written above it. */
	| { kind: 'swap'; text: string; at: number; to: string }
	/** One element written above another (or above a line, when `bottom` is 'line'). */
	| { kind: 'over'; top: Clue; bottom: Clue | 'line'; label: string }
	/** Text inside a frame made of another word, repeated on all four sides. */
	| { kind: 'frame'; text: string; frame: string; label: string }
	/** Text written inside a picture. */
	| { kind: 'within'; icon: IconName; text: string; label: string }
	/** A word whose letters tumble down, as if falling. */
	| { kind: 'tumble'; text: string; label: string };

export interface Puzzle {
	/** Stable and unique: "<category>-<three digits>", e.g. "book-004". */
	id: string;
	/** Used to sort the bank into files. Never shown to visitors. */
	category: Category;
	/** The question under the clue, e.g. "What book of the Bible?" */
	prompt: string;
	clues: Clue[];
	/** The answer as shown after the puzzle, e.g. "Mount Sinai". */
	answer: string;
	/**
	 * Other answers that count, e.g. ["Sinai", "Mt Sinai"]. Capitals, spaces,
	 * punctuation, accents, a leading "the" or "a", and a leading "book of"
	 * are ignored anyway, and "Mt" counts as "Mount" and "colour" as "color",
	 * so those don't need listing. Answers of six letters or more also accept
	 * one wrong, missing or extra letter.
	 */
	accept: string[];
	/** A nudge that doesn't give the answer away. One sentence. */
	hint: string;
	/** How the clue works, shown after the puzzle. One or two sentences. */
	explanation: string;
}

const operatorWords: Record<Operator, string> = { '+': 'plus', '−': 'minus', '→': 'becomes', '&': 'and', vs: 'versus' };

/** A clue element in words, for screen readers. */
export function describeClue(clue: Clue): string {
	switch (clue.kind) {
		case 'picture':
			return clue.label;
		case 'op':
			return operatorWords[clue.op];
		case 'swap':
			return `the word ${clue.text} with the ${clue.text[clue.at]} changed to ${clue.to}`;
		case 'over':
		case 'frame':
		case 'within':
		case 'tumble':
			return clue.label;
		case 'text': {
			if (clue.label) return clue.label;
			const word = clue.text.length === 1 ? `the letter ${clue.text}` : `${/^\d/.test(clue.text) ? '' : 'the letters '}${clue.text}`;
			const struck = clue.struck?.length ? ` with ${clue.struck.map((i) => clue.text[i]).join('')} crossed out` : '';
			const missing = clue.missing?.length ? ` with ${clue.missing.length === 1 ? 'one letter' : 'letters'} missing` : '';
			const count = clue.count && clue.count > 1 ? `, ${clue.count} times` : '';
			const tone = clue.tone ? `, in ${clue.tone}` : '';
			return `${word}${struck}${missing}${count}${tone}`;
		}
	}
}

/** The whole clue in words, e.g. "A mountain plus the letters SIN plus the letters AI." */
export function describePuzzle(puzzle: Pick<Puzzle, 'clues'>): string {
	// Operators join their neighbours ("plus"); other neighbours are separated by commas.
	const text = puzzle.clues
		.map((clue, i) => {
			const words = describeClue(clue);
			if (i === 0) return words;
			return clue.kind === 'op' || puzzle.clues[i - 1].kind === 'op' ? ` ${words}` : `, ${words}`;
		})
		.join('');
	return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

/** Throws with every problem found, so the build stops on a bad puzzle. */
export function validateBank(bank: Puzzle[], minimum: number): void {
	const problems: string[] = [];
	const ids = new Set<string>();
	if (bank.length < minimum) problems.push(`The bank has ${bank.length} puzzles; the game needs at least ${minimum}.`);

	const checkClue = (where: string, clue: Clue): void => {
		const inRange = (list: number[] | undefined, text: string) => (list ?? []).every((i) => Number.isInteger(i) && i >= 0 && i < text.length);
		switch (clue.kind) {
			case 'picture':
				if (!iconNames.includes(clue.icon)) problems.push(`${where}: unknown picture "${clue.icon}" (draw it in icons.ts).`);
				if (!clue.label?.trim()) problems.push(`${where}: a picture needs a label.`);
				if (clue.count !== undefined && (!Number.isInteger(clue.count) || clue.count < 1 || clue.count > 12)) problems.push(`${where}: count must be 1 to 12.`);
				if (clue.color !== undefined && !pictureColors.includes(clue.color)) problems.push(`${where}: unknown color "${clue.color}".`);
				break;
			case 'text':
				if (!clue.text?.trim()) problems.push(`${where}: empty text.`);
				else if (!inRange(clue.struck, clue.text) || !inRange(clue.missing, clue.text)) problems.push(`${where}: struck or missing letters outside "${clue.text}".`);
				if (clue.count !== undefined && (!Number.isInteger(clue.count) || clue.count < 1 || clue.count > 12)) problems.push(`${where}: count must be 1 to 12.`);
				break;
			case 'swap':
				if (!clue.text?.trim() || !Number.isInteger(clue.at) || clue.at < 0 || clue.at >= clue.text.length || !clue.to?.trim()) {
					problems.push(`${where}: a swap needs text, a letter index inside it, and a replacement.`);
				}
				break;
			case 'over':
				if (!clue.label?.trim()) problems.push(`${where}: an arrangement needs a label.`);
				checkClue(where, clue.top);
				if (clue.bottom !== 'line') checkClue(where, clue.bottom);
				break;
			case 'within':
				if (!iconNames.includes(clue.icon)) problems.push(`${where}: unknown picture "${clue.icon}".`);
			// falls through
			case 'frame':
			case 'tumble':
				if (!clue.label?.trim() || !clue.text?.trim()) problems.push(`${where}: an arrangement needs text and a label.`);
				break;
			case 'op':
				if (!(clue.op in operatorWords)) problems.push(`${where}: unknown operator "${clue.op}".`);
				break;
		}
	};

	for (const p of bank) {
		const where = p.id || '(missing id)';
		if (!/^[a-z]+-\d{3}$/.test(p.id ?? '')) problems.push(`${where}: id must look like "book-001".`);
		else if (!p.id.startsWith(`${p.category}-`)) problems.push(`${where}: id prefix doesn't match category "${p.category}".`);
		if (ids.has(p.id)) problems.push(`${where}: duplicate id.`);
		ids.add(p.id);
		if (!categories.includes(p.category)) problems.push(`${where}: unknown category "${p.category}".`);
		if (!p.prompt?.trim().endsWith('?')) problems.push(`${where}: the prompt should be a question.`);
		if (!Array.isArray(p.clues) || p.clues.length === 0) problems.push(`${where}: needs at least one clue element.`);
		else p.clues.forEach((clue) => checkClue(where, clue));
		if (!normalize(p.answer ?? '')) problems.push(`${where}: empty answer.`);
		if (!Array.isArray(p.accept)) problems.push(`${where}: accept must be a list (it can be empty).`);
		else if (p.accept.some((a) => !normalize(a))) problems.push(`${where}: empty accepted answer.`);
		if (!p.hint?.trim()) problems.push(`${where}: empty hint.`);
		else if (` ${normalize(p.hint)} `.includes(` ${normalize(p.answer)} `)) problems.push(`${where}: the hint gives the answer away.`);
		if (!p.explanation?.trim()) problems.push(`${where}: empty explanation.`);
	}

	// No answer to one puzzle may count as the answer to another.
	for (const a of bank) {
		for (const b of bank) {
			if (a === b) continue;
			for (const candidate of [b.answer, ...b.accept]) {
				if (matches(candidate, a).correct) problems.push(`${a.id}: "${candidate}" (the answer to ${b.id}) would also count here.`);
			}
		}
	}
	if (problems.length) throw new Error(`Bible Rebus puzzle bank is invalid:\n- ${problems.join('\n- ')}`);
}
