// The board, its bonus squares, placement rules and scoring, with no DOM code.
//
// Squares are numbered 0–224, left to right and top to bottom. Columns are
// lettered A–O and rows numbered 1–15, so the centre square is H8.

import type { Tile } from './tiles';

export const SIZE = 15;
export const CELLS = SIZE * SIZE;
export const CENTER = 7 * SIZE + 7;
export const BINGO = 50;

export type Bonus = 'DL' | 'TL' | 'DW' | 'TW';

export const bonusNames: Record<Bonus, string> = {
	DL: 'Double letter',
	TL: 'Triple letter',
	DW: 'Double word',
	TW: 'Triple word',
};

// The standard bonus layout, given as [row, column] pairs in the top-left
// quarter (rows and columns 0–7) and mirrored to the other three.
const QUARTER: Record<Bonus, [number, number][]> = {
	TW: [
		[0, 0],
		[0, 7],
		[7, 0],
	],
	DW: [
		[1, 1],
		[2, 2],
		[3, 3],
		[4, 4],
		[7, 7],
	],
	TL: [
		[1, 5],
		[5, 1],
		[5, 5],
	],
	DL: [
		[0, 3],
		[3, 0],
		[2, 6],
		[6, 2],
		[3, 7],
		[7, 3],
		[6, 6],
	],
};

export const BONUSES: (Bonus | null)[] = (() => {
	const squares: (Bonus | null)[] = Array(CELLS).fill(null);
	for (const [bonus, pairs] of Object.entries(QUARTER) as [Bonus, [number, number][]][]) {
		for (const [r, c] of pairs) {
			for (const [rr, cc] of [
				[r, c],
				[r, SIZE - 1 - c],
				[SIZE - 1 - r, c],
				[SIZE - 1 - r, SIZE - 1 - c],
			]) {
				squares[rr * SIZE + cc] = bonus;
			}
		}
	}
	return squares;
})();

export const rowOf = (i: number) => Math.floor(i / SIZE);
export const colOf = (i: number) => i % SIZE;
export const at = (row: number, col: number) => row * SIZE + col;
/** "H8" for the centre square. */
export const cellName = (i: number) => `${String.fromCharCode(65 + colOf(i))}${rowOf(i) + 1}`;

/** A tile on the board, with the letter it stands for (a blank's chosen letter). */
export interface Placed {
	tile: Tile;
	letter: string;
}

export type Board = (Placed | null)[];
export const emptyBoard = (): Board => Array(CELLS).fill(null);

/** A tile the player is putting down this turn. */
export interface Placement {
	index: number;
	tile: Tile;
	letter: string;
}

export interface FormedWord {
	word: string;
	cells: number[];
	score: number;
	valid: boolean;
}

export type Direction = 'across' | 'down';

export type PlayResult =
	| { ok: true; words: FormedWord[]; score: number; bingo: boolean }
	| { ok: false; reason: string; words: FormedWord[] };

const step = (dir: Direction) => (dir === 'across' ? 1 : SIZE);

/** The full run of tiles through `index` in `dir`, on a board that includes this turn's tiles. */
function runThrough(letters: (string | null)[], index: number, dir: Direction): number[] {
	const d = step(dir);
	const sameLine = (a: number, b: number) => (dir === 'across' ? rowOf(a) === rowOf(b) : true);
	let start = index;
	while (start - d >= 0 && sameLine(start - d, index) && letters[start - d] !== null) start -= d;
	const cells: number[] = [];
	for (let i = start; i < CELLS && sameLine(i, index) && letters[i] !== null; i += d) cells.push(i);
	return cells;
}

function scoreWord(cells: number[], board: Board, newTiles: Map<number, Placement>): number {
	let sum = 0;
	let multiplier = 1;
	for (const i of cells) {
		const placed = newTiles.get(i);
		const value = (placed ? placed.tile : board[i]!.tile).value;
		if (!placed) {
			sum += value;
			continue;
		}
		// Bonus squares count only for tiles placed this turn.
		const bonus = BONUSES[i];
		sum += value * (bonus === 'DL' ? 2 : bonus === 'TL' ? 3 : 1);
		if (bonus === 'DW') multiplier *= 2;
		if (bonus === 'TW') multiplier *= 3;
	}
	return sum * multiplier;
}

const list = (words: string[]) =>
	words.length === 1 ? words[0] : `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;

/**
 * Checks a play against the placement rules and the word list, and scores
 * it. Returns the words it forms either way, so they can be highlighted.
 */
export function checkPlay(board: Board, placements: Placement[], words: ReadonlySet<string>): PlayResult {
	if (placements.length === 0) return { ok: false, reason: 'Place at least one tile on the board.', words: [] };
	const indexes = placements.map((p) => p.index);
	if (new Set(indexes).size !== indexes.length || indexes.some((i) => board[i] !== null)) {
		return { ok: false, reason: 'Tiles can only go on empty squares.', words: [] };
	}
	const rows = new Set(indexes.map(rowOf));
	const cols = new Set(indexes.map(colOf));
	if (rows.size > 1 && cols.size > 1) {
		return { ok: false, reason: 'Put all your tiles in one row or one column.', words: [] };
	}

	const letters: (string | null)[] = board.map((p) => p?.letter ?? null);
	const newTiles = new Map(placements.map((p) => [p.index, p]));
	for (const p of placements) letters[p.index] = p.letter;

	// With one tile, the main line is whichever direction makes a word.
	let dir: Direction = rows.size === 1 && placements.length > 1 ? 'across' : cols.size === 1 && placements.length > 1 ? 'down' : 'across';
	if (placements.length === 1 && runThrough(letters, indexes[0], 'across').length < 2) dir = 'down';

	// No gaps: every square between the first and last new tile is filled.
	const sorted = [...indexes].sort((a, b) => a - b);
	for (let i = sorted[0]; i <= sorted[sorted.length - 1]; i += step(dir)) {
		if (letters[i] === null) {
			return { ok: false, reason: 'Leave no gaps: your tiles must make one unbroken line (tiles already on the board can fill a gap).', words: [] };
		}
	}

	const firstPlay = board.every((p) => p === null);
	if (firstPlay && !newTiles.has(CENTER)) {
		return { ok: false, reason: 'The first word must cover the centre star (H8).', words: [] };
	}
	if (!firstPlay) {
		const touches = placements.some(({ index }) =>
			[index - SIZE, index + SIZE, colOf(index) > 0 ? index - 1 : -1, colOf(index) < SIZE - 1 ? index + 1 : -1].some(
				(n) => n >= 0 && n < CELLS && board[n] !== null,
			),
		);
		if (!touches) return { ok: false, reason: 'Connect your word to the tiles already on the board.', words: [] };
	}

	// The main word, then the word each new tile makes across the line.
	const runs: number[][] = [];
	const main = runThrough(letters, indexes[0], dir);
	if (main.length > 1) runs.push(main);
	const cross: Direction = dir === 'across' ? 'down' : 'across';
	for (const { index } of placements) {
		const run = runThrough(letters, index, cross);
		if (run.length > 1) runs.push(run);
	}
	if (runs.length === 0) return { ok: false, reason: 'A word needs at least two letters.', words: [] };

	const formed: FormedWord[] = runs.map((cells) => {
		const word = cells.map((i) => letters[i]).join('');
		return { word, cells, score: scoreWord(cells, board, newTiles), valid: words.has(word) };
	});
	const invalid = [...new Set(formed.filter((w) => !w.valid).map((w) => w.word))];
	if (invalid.length) {
		const they = invalid.length === 1 ? 'isn’t' : 'aren’t';
		return {
			ok: false,
			reason: `${list(invalid)} ${they} in the word list.`,
			words: formed,
		};
	}
	const bingo = placements.length === 7;
	const score = formed.reduce((sum, w) => sum + w.score, 0) + (bingo ? BINGO : 0);
	return { ok: true, words: formed, score, bingo };
}
