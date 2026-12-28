// The computer opponent: finds every play its rack allows on the current
// board, then picks a reasonable one rather than always the best.
//
// The search is the usual one for this kind of game (Appel and Jacobson,
// 1988): for each row and column it marks the "anchor" squares a new word
// must touch, works out which letters each empty square accepts given the
// words they'd make across the line, then walks the letter tree (trie.ts)
// from each anchor using the rack. Every play it finds is checked again
// with checkPlay, the visitor's rules, before it counts.
//
// It plays only words it has a definition for and that aren't marked
// offensive (see dictionary/index.ts); every word it makes, across the line
// too, comes from that list.

import { randomInt } from '../shared/storage';
import { CENTER, SIZE, checkPlay, type Board, type Placement } from './board';
import { isBlank, type Tile } from './tiles';
import type { Trie } from './trie';

export interface Move {
	placements: Placement[];
	score: number;
	words: string[];
}

/** The words the computer may play: as a letter tree and as a set (capitals). */
export interface ComputerWords {
	trie: Trie;
	words: ReadonlySet<string>;
}

/** How many of the best-scoring plays the computer chooses among. */
export const SHORTLIST = 8;
/** A play scoring less than this, with a full bag, may be traded for an exchange. */
export const WEAK_SCORE = 6;
/** The computer "thinks" (shown as "Thinking...") for 20–50 s, picked at random each turn. */
export const THINK_MIN_MS = 20_000;
export const THINK_MAX_MS = 50_000;
/** Time kept back at the end of a turn for the search (up to 1.5 s) and the move. */
export const MOVE_RESERVE_MS = 2500;

/** A new thinking time for one computer turn, in whole seconds from 20 to 50. */
export const thinkingTime = () => THINK_MIN_MS + randomInt((THINK_MAX_MS - THINK_MIN_MS) / 1000 + 1) * 1000;

/**
 * How long the computer still waits before moving, with `think` ms of its
 * thinking time left and `remaining` ms left on its turn's clock (which keeps
 * running): the thinking time, cut short (to nothing) when the turn is nearly
 * over, so there's always time to search and move before the clock runs out.
 */
export const thinkingDelay = (think: number, remaining: number) => Math.max(0, Math.min(think, remaining - MOVE_RESERVE_MS));

const ALL_LETTERS = (1 << 26) - 1;

/**
 * Every legal play for `rack`, best first. Stops early once `budgetMs` has
 * passed, so the computer never runs past its turn.
 */
export function findMoves(board: Board, rack: Tile[], { trie, words }: ComputerWords, budgetMs = 1500): Move[] {
	const started = Date.now();
	const moves = new Map<string, Move>();
	const empty = board.every((p) => p === null);
	const pool: Tile[][] = Array.from({ length: 26 }, () => []);
	const blanks: Tile[] = [];
	for (const tile of rack) {
		if (isBlank(tile)) blanks.push(tile);
		else pool[tile.letter.charCodeAt(0) - 65].push(tile);
	}
	let calls = 0;
	let outOfTime = false;
	const timeUp = () => {
		if (!outOfTime && (++calls & 1023) === 0 && Date.now() - started > budgetMs) outOfTime = true;
		return outOfTime;
	};

	for (const across of [true, false]) {
		// Squares by line and position along it: rows for across plays, columns for down.
		const at = (line: number, pos: number) => (across ? line * SIZE + pos : pos * SIZE + line);
		for (let line = 0; line < SIZE && !outOfTime; line++) {
			const filled: (string | null)[] = [];
			for (let pos = 0; pos < SIZE; pos++) filled[pos] = board[at(line, pos)]?.letter ?? null;
			const checks = new Int32Array(SIZE);
			const anchor: boolean[] = [];
			for (let pos = 0; pos < SIZE; pos++) {
				if (filled[pos]) {
					anchor[pos] = false;
					continue;
				}
				// Letters already above and below (or left and right of) this square.
				let before = '';
				for (let l = line - 1; l >= 0 && board[at(l, pos)]; l--) before = board[at(l, pos)]!.letter + before;
				let after = '';
				for (let l = line + 1; l < SIZE && board[at(l, pos)]; l++) after += board[at(l, pos)]!.letter;
				if (!before && !after) checks[pos] = ALL_LETTERS;
				else {
					let mask = 0;
					for (let code = 0; code < 26; code++) if (words.has(before + String.fromCharCode(65 + code) + after)) mask |= 1 << code;
					checks[pos] = mask;
				}
				anchor[pos] = empty
					? at(line, pos) === CENTER
					: Boolean(before || after || (pos > 0 && filled[pos - 1]) || (pos < SIZE - 1 && filled[pos + 1]));
			}

			const left: { tile: Tile; letter: string }[] = [];
			const right: { pos: number; tile: Tile; letter: string }[] = [];

			const record = (anchorPos: number) => {
				const placements: Placement[] = [
					...left.map((p, k) => ({ index: at(line, anchorPos - left.length + k), tile: p.tile, letter: p.letter })),
					...right.map((p) => ({ index: at(line, p.pos), tile: p.tile, letter: p.letter })),
				];
				const key = placements
					.map((p) => `${p.index}${p.letter}${isBlank(p.tile) ? '*' : ''}`)
					.sort()
					.join();
				if (moves.has(key)) return;
				const result = checkPlay(board, placements, words);
				if (result.ok) moves.set(key, { placements, score: result.score, words: result.words.map((w) => w.word) });
			};

			/** Tries each rack tile (a real one, then a blank) that can stand for letter `code`. */
			const each = (code: number, use: (tile: Tile, letter: string) => void) => {
				const letter = String.fromCharCode(65 + code);
				const real = pool[code];
				if (real.length) {
					const tile = real.pop()!;
					use(tile, letter);
					real.push(tile);
				}
				if (blanks.length) {
					const tile = blanks.pop()!;
					use(tile, letter);
					blanks.push(tile);
				}
			};

			const extendRight = (node: number, pos: number, anchorPos: number) => {
				if (timeUp()) return;
				if (pos < SIZE && filled[pos]) {
					const next = trie.next(node, filled[pos]!.charCodeAt(0) - 65);
					if (next >= 0) extendRight(next, pos + 1, anchorPos);
					return;
				}
				// An empty square or the edge: the word can end here once it covers the anchor.
				if (pos > anchorPos && trie.end[node] && left.length + right.length > 0) record(anchorPos);
				if (pos >= SIZE) return;
				for (let c = trie.child[node]; c >= 0; c = trie.sibling[c]) {
					const code = trie.letter[c];
					if (!(checks[pos] & (1 << code))) continue;
					each(code, (tile, letter) => {
						right.push({ pos, tile, letter });
						extendRight(c, pos + 1, anchorPos);
						right.pop();
					});
				}
			};

			const leftPart = (node: number, anchorPos: number, limit: number) => {
				extendRight(node, anchorPos, anchorPos);
				if (limit === 0 || outOfTime) return;
				for (let c = trie.child[node]; c >= 0; c = trie.sibling[c]) {
					each(trie.letter[c], (tile, letter) => {
						left.push({ tile, letter });
						leftPart(c, anchorPos, limit - 1);
						left.pop();
					});
				}
			};

			for (let a = 0; a < SIZE && !outOfTime; a++) {
				if (!anchor[a]) continue;
				if (a > 0 && filled[a - 1]) {
					// Tiles already to the left start the word.
					let s = a - 1;
					while (s > 0 && filled[s - 1]) s--;
					let node = 0;
					for (let k = s; k < a && node >= 0; k++) node = trie.next(node, filled[k]!.charCodeAt(0) - 65);
					if (node >= 0) extendRight(node, a, a);
				} else {
					// New tiles to the left may fill the empty, non-anchor squares there.
					let limit = 0;
					for (let k = a - 1; k >= 0 && !filled[k] && !anchor[k]; k--) limit++;
					leftPart(0, a, Math.min(limit, rack.length - 1));
				}
			}
		}
	}
	return [...moves.values()].sort((a, b) => b.score - a.score);
}

export type Decision = { kind: 'play'; move: Move } | { kind: 'exchange'; tiles: Tile[] } | { kind: 'pass' };

/**
 * A moderate choice: one of the best few plays, weighted toward the top but
 * picking the very best only about a fifth of the time. With no sensible
 * play it exchanges awkward tiles (if the bag allows and it hasn't just
 * exchanged twice), otherwise it passes.
 */
export function decide(moves: Move[], rack: Tile[], bagSize: number, recentExchanges: number, random = Math.random): Decision {
	const best = moves[0];
	const canExchange = bagSize >= 7 && recentExchanges < 2;
	if (!best || (best.score < WEAK_SCORE && canExchange && random() < 0.5)) {
		if (canExchange) return { kind: 'exchange', tiles: awkward(rack) };
		if (!best) return { kind: 'pass' };
	}
	const shortlist = moves.slice(0, SHORTLIST);
	const pick = Math.min(shortlist.length - 1, Math.floor(random() ** 1.5 * shortlist.length));
	return { kind: 'play', move: shortlist[pick] };
}

/** Up to four tiles to trade: high-value letters and repeats first. */
function awkward(rack: Tile[]): Tile[] {
	const seen = new Set<string>();
	const ranked = [...rack]
		.filter((t) => !isBlank(t))
		.sort((a, b) => b.value - a.value)
		.filter((t) => {
			const repeat = seen.has(t.letter);
			seen.add(t.letter);
			return repeat || t.value >= 4;
		});
	const chosen = ranked.slice(0, 4);
	return chosen.length ? chosen : rack.filter((t) => !isBlank(t)).slice(0, 3);
}
