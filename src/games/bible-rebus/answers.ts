// Checking what the visitor typed. Capitals, spaces, punctuation and accents
// don't matter, and small spelling slips in longer answers are forgiven.

import type { Puzzle } from './types';

/**
 * The comparable form of an answer: lower case, accents removed, "&" as
 * "and", apostrophes dropped (lions' → lions), other punctuation as spaces,
 * "mt" as "mount", "colour" as "color", one space between words, and no
 * leading "the", "a", "an" or "book of".
 */
export function normalize(text: string): string {
	let s = text
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/&/g, ' and ')
		.replace(/['’‘`]/g, '')
		.replace(/[^a-z0-9]+/g, ' ')
		.trim()
		.replace(/\bmt\b/g, 'mount')
		.replace(/colour/g, 'color');
	// Leading words that don't change the answer, in any order ("the book of Job").
	for (let changed = true; changed; ) {
		const next = s.replace(/^(the|a|an|book of)\s+/, '');
		changed = next !== s;
		s = next;
	}
	return s;
}

/** Letters changed, added or removed to turn one string into the other. */
export function editDistance(a: string, b: string): number {
	if (a === b) return 0;
	const row = Array.from({ length: b.length + 1 }, (_, j) => j);
	for (let i = 1; i <= a.length; i++) {
		let diagonal = row[0];
		row[0] = i;
		for (let j = 1; j <= b.length; j++) {
			const above = row[j];
			row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
			diagonal = above;
		}
	}
	return row[b.length];
}

/** Slips forgiven: none under six letters, one from six, two from twelve (spaces aren't counted). */
const allowance = (length: number) => (length >= 12 ? 2 : length >= 6 ? 1 : 0);

export interface Check {
	correct: boolean;
	/** True when it only counted thanks to the spelling allowance. */
	close: boolean;
}

/** Whether `input` answers the puzzle. */
export function matches(input: string, puzzle: Pick<Puzzle, 'answer' | 'accept'>): Check {
	const typed = normalize(input);
	if (!typed) return { correct: false, close: false };
	const typedCompact = typed.replace(/ /g, '');
	const targets = [puzzle.answer, ...puzzle.accept].map(normalize);
	if (targets.some((t) => t === typed || t.replace(/ /g, '') === typedCompact)) return { correct: true, close: false };
	const close = targets.some((t) => {
		const compact = t.replace(/ /g, '');
		return editDistance(compact, typedCompact) <= allowance(compact.length);
	});
	return { correct: close, close };
}
