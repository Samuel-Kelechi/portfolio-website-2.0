// Build-time only: turns the full word list into the small set of words the
// page needs, and checks the base-word bank. Runs in WordCraft.astro's
// frontmatter, so the 1.7 MB list never reaches visitors.

import { CARD_COUNT, MIN_WORD_LENGTH, canForm } from './engine';

/** A base word must be able to make at least this many words (the game asks for 10). */
export const MIN_POSSIBLE_ANSWERS = 30;
export const MIN_BASE_LENGTH = 6;
export const MAX_BASE_LENGTH = 12;

/** A bit per letter used, so most words can be ruled out with one comparison. */
const letterMask = (word: string) => {
	let mask = 0;
	for (let i = 0; i < word.length; i++) mask |= 1 << (word.charCodeAt(i) - 97);
	return mask;
};

const masks = new WeakMap<readonly string[], Int32Array>();

/** Every word in the list that can be made from `base`, the base word itself excluded. */
export function answersFor(base: string, words: readonly string[]): string[] {
	let wordMasks = masks.get(words);
	if (!wordMasks) {
		wordMasks = Int32Array.from(words, letterMask);
		masks.set(words, wordMasks);
	}
	const baseMask = letterMask(base);
	return words.filter(
		(w, i) =>
			(wordMasks[i] & ~baseMask) === 0 &&
			w.length >= MIN_WORD_LENGTH &&
			w.length <= base.length &&
			w !== base &&
			canForm(w, base),
	);
}

/**
 * Checks the bank against the word list and returns the words the page ships:
 * every valid answer for every base word, sorted. Throws (failing the build)
 * on a problem.
 */
export function buildDictionary(bank: readonly string[], wordListText: string): string[] {
	const words = wordListText
		.split(/\r?\n/)
		.map((w) => w.trim())
		.filter((w) => /^[a-z]+$/.test(w));
	const inList = new Set(words);
	const problems: string[] = [];
	const seen = new Set<string>();
	const shipped = new Set<string>();

	for (const base of bank) {
		if (seen.has(base)) problems.push(`"${base}" is listed twice`);
		seen.add(base);
		if (!/^[a-z]+$/.test(base)) {
			problems.push(`"${base}" must be lowercase letters only`);
			continue;
		}
		if (base.length < MIN_BASE_LENGTH || base.length > MAX_BASE_LENGTH)
			problems.push(`"${base}" must be ${MIN_BASE_LENGTH} to ${MAX_BASE_LENGTH} letters long`);
		if (!inList.has(base)) problems.push(`"${base}" isn't in the word list`);
		const answers = answersFor(base, words);
		if (answers.length < MIN_POSSIBLE_ANSWERS)
			problems.push(`"${base}" makes only ${answers.length} words (at least ${MIN_POSSIBLE_ANSWERS} needed)`);
		for (const w of answers) shipped.add(w);
	}
	// Twice the cards in a game, so a new game can avoid the last one's words.
	if (bank.length < CARD_COUNT * 2) problems.push(`the bank needs at least ${CARD_COUNT * 2} base words (it has ${bank.length})`);

	if (problems.length) throw new Error(`Word Craft's base words are invalid:\n- ${problems.join('\n- ')}`);
	return [...shipped].sort();
}
