// The definition files' format, shared by the build (which checks them) and
// the game (which reads them when a word is played). See dictionary/README.md.

export const PARTS_OF_SPEECH = ['noun', 'verb', 'adjective', 'adverb'] as const;
export type PartOfSpeech = (typeof PARTS_OF_SPEECH)[number];

export interface DefinitionRow {
	word: string;
	pos: PartOfSpeech;
	/** The word itself, or the word it's a form of (CATS: CAT). */
	base: string;
	/** Empty for a form defined on its base word's row. */
	text: string;
	offensive: boolean;
}

/** One letter's file: rows keyed by lowercase word. Comment (#) and blank lines are skipped. */
export function parseDefinitions(text: string): Map<string, DefinitionRow> {
	const rows = new Map<string, DefinitionRow>();
	for (const line of text.split(/\r?\n/)) {
		if (!line || line.startsWith('#')) continue;
		const [word, pos, base, definition = '', flags = ''] = line.split('\t');
		rows.set(word, { word, pos: pos as PartOfSpeech, base, text: definition, offensive: flags === 'offensive' });
	}
	return rows;
}

/** A definition ready to show: sentence case, ending with a full stop. */
export function sentence(text: string): string {
	const trimmed = text.trim();
	const cased = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
	return /[.!?)]$/.test(cased) ? cased : `${cased}.`;
}
