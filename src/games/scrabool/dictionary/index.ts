// Build-time only: puts together the words Scrabool accepts and checks the
// definition files. Used by the endpoints in src/pages/playground/scrabool/,
// which serve the results to the game, and by Scrabool.astro for the counts.
//
// - Valid words: every ENABLE word of 2–15 letters
//   (src/games/shared/words/enable1.txt), plus any word with a row in
//   definitions/ (that's how to add a word).
// - Definitions: definitions/<letter>.tsv, from WordNet 3.1 (see README.md).
// - The computer plays only words that have a definition and aren't marked
//   offensive, so its plays can always be explained. The visitor can play
//   any valid word.

import enableText from '../../shared/words/enable1.txt?raw';
import { PARTS_OF_SPEECH, parseDefinitions, type DefinitionRow } from '../definitions';

export const MIN_LENGTH = 2;
/** The board is 15 squares across. */
export const MAX_LENGTH = 15;
/** The build fails below these, in case a file goes missing. */
export const MIN_VALID_WORDS = 100_000;
export const MIN_DEFINED_WORDS = 50_000;

const files = import.meta.glob('./definitions/*.tsv', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const wordPattern = new RegExp(`^[a-z]{${MIN_LENGTH},${MAX_LENGTH}}$`);

export interface Lexicon {
	/** Every valid word, lowercase and sorted. */
	valid: string[];
	/** The words the computer may play. */
	computer: Set<string>;
	/** Each letter's definitions file as written, keyed a–z. */
	definitionFiles: Record<string, string>;
	stats: { valid: number; defined: number; headwords: number; forms: number; offensive: number; computer: number; noDefinition: number };
}

let built: Lexicon | null = null;

/** Checks the data and returns the lexicon. Throws, failing the build, on any problem. */
export function buildLexicon(): Lexicon {
	if (built) return built;
	const problems: string[] = [];
	const definitionFiles: Record<string, string> = {};
	const rows = new Map<string, DefinitionRow>();

	for (const letter of 'abcdefghijklmnopqrstuvwxyz') {
		const text = files[`./definitions/${letter}.tsv`];
		if (text === undefined) {
			problems.push(`definitions/${letter}.tsv is missing`);
			continue;
		}
		definitionFiles[letter] = text;
		const seen = new Set<string>();
		text.split(/\r?\n/).forEach((line, n) => {
			if (!line || line.startsWith('#')) return;
			const where = `definitions/${letter}.tsv line ${n + 1}`;
			const cols = line.split('\t');
			const [word, pos, base, definition = '', flags = ''] = cols;
			if (cols.length < 3 || cols.length > 5) problems.push(`${where}: expected 3 to 5 tab-separated columns`);
			if (!wordPattern.test(word)) problems.push(`${where}: "${word}" must be ${MIN_LENGTH}–${MAX_LENGTH} lowercase letters`);
			else if (word[0] !== letter) problems.push(`${where}: "${word}" belongs in ${word[0]}.tsv`);
			if (seen.has(word)) problems.push(`${where}: "${word}" is listed twice`);
			seen.add(word);
			if (!(PARTS_OF_SPEECH as readonly string[]).includes(pos)) problems.push(`${where}: unknown part of speech "${pos}"`);
			if (!/^[a-z]+$/.test(base ?? '')) problems.push(`${where}: base word "${base}" must be lowercase letters`);
			if (flags && flags !== 'offensive') problems.push(`${where}: unknown flag "${flags}"`);
			if (definition.trim() !== definition) problems.push(`${where}: definition has spaces at the start or end`);
		});
		for (const [word, row] of parseDefinitions(text)) rows.set(word, row);
	}

	// A row with no definition points at its base word's row, which must define it.
	for (const row of rows.values()) {
		if (row.text) continue;
		const target = rows.get(row.base);
		if (row.base === row.word) problems.push(`"${row.word}" has no definition`);
		else if (!target || !target.text || target.base !== target.word) problems.push(`"${row.word}" points to "${row.base}", which has no definition row of its own`);
		else if (target.pos !== row.pos) problems.push(`"${row.word}" is a ${row.pos} but "${row.base}" is defined as a ${target.pos}`);
	}

	const valid = new Set<string>();
	for (const line of enableText.split(/\r?\n/)) {
		const word = line.trim();
		if (wordPattern.test(word)) valid.add(word);
	}
	for (const word of rows.keys()) valid.add(word);

	const computer = new Set<string>();
	for (const row of rows.values()) if (!row.offensive) computer.add(row.word);

	const stats = {
		valid: valid.size,
		defined: rows.size,
		headwords: [...rows.values()].filter((r) => r.base === r.word).length,
		forms: [...rows.values()].filter((r) => r.base !== r.word).length,
		offensive: [...rows.values()].filter((r) => r.offensive).length,
		computer: computer.size,
		noDefinition: valid.size - rows.size,
	};
	if (stats.valid < MIN_VALID_WORDS) problems.push(`only ${stats.valid} valid words (at least ${MIN_VALID_WORDS} expected)`);
	if (stats.defined < MIN_DEFINED_WORDS) problems.push(`only ${stats.defined} defined words (at least ${MIN_DEFINED_WORDS} expected)`);

	if (problems.length) {
		const shown = problems.slice(0, 20).join('\n  ');
		throw new Error(`Scrabool dictionary problems (${problems.length}):\n  ${shown}`);
	}
	built = { valid: [...valid].sort(), computer, definitionFiles, stats };
	return built;
}

/**
 * The word list file the game downloads: words the computer may play, a
 * blank line, then words only the visitor may play. Lowercase, one a line.
 */
export function wordListFile(lexicon: Lexicon): string {
	const forComputer = lexicon.valid.filter((w) => lexicon.computer.has(w));
	const visitorOnly = lexicon.valid.filter((w) => !lexicon.computer.has(w));
	return `${forComputer.join('\n')}\n\n${visitorOnly.join('\n')}\n`;
}
