// X & O's rules and computer opponent, with no DOM code, so they can be checked on their own.
//
// - The visitor picks X or O before each match; who starts is random.
// - A win earns 100 points; a loss or a tie earns none.
// - Points add up across matches in the current tab (sessionStorage). The
//   best session total is the personal best, kept in localStorage.

import { randomInt, readJSON, writeJSON } from '../shared/storage';

export type Mark = 'X' | 'O';
export type Cell = Mark | null;
export type Board = Cell[];
export type Outcome = 'win' | 'loss' | 'tie';

export const POINTS = 100;
/** How often the computer skips the best move for a random one (it still always wins or blocks when it can). */
export const SLIP_RATE = 0.4;
/** The computer's pause before it moves: a base plus up to this much at random (ms). */
export const THINK_MS = 650;
export const THINK_JITTER_MS = 350;

export const STORAGE_KEYS = {
	best: 'playground.x-and-o.best.v1',
	session: 'playground.x-and-o.session.v1',
} as const;

/** The eight lines of three: rows, columns, then the diagonals. Cells are numbered 0–8, left to right, top to bottom. */
export const LINES: readonly (readonly [number, number, number])[] = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];

export const emptyBoard = (): Board => Array<Cell>(9).fill(null);
export const other = (mark: Mark): Mark => (mark === 'X' ? 'O' : 'X');
export const freeCells = (board: Board) => board.flatMap((cell, i) => (cell === null ? [i] : []));

/** The winning mark and its line, or null. */
export function winner(board: Board): { mark: Mark; line: readonly number[] } | null {
	for (const line of LINES) {
		const [a, b, c] = line;
		if (board[a] && board[a] === board[b] && board[a] === board[c]) return { mark: board[a]!, line };
	}
	return null;
}

export const isFull = (board: Board) => board.every((cell) => cell !== null);

/** A cell that completes a line of `mark`, if any. */
export function finishingMove(board: Board, mark: Mark): number | null {
	for (const [a, b, c] of LINES) {
		const cells = [board[a], board[b], board[c]];
		if (cells.filter((x) => x === mark).length === 2 && cells.includes(null)) return [a, b, c][cells.indexOf(null)];
	}
	return null;
}

/**
 * Full-depth minimax score for `toMove` (positive is good for `me`). Wins
 * sooner and losses later score higher, so the computer finishes fast and
 * holds out longest. Nine cells is small enough to search completely.
 */
function minimax(board: Board, toMove: Mark, me: Mark, depth: number): number {
	const won = winner(board);
	if (won) return won.mark === me ? 10 - depth : depth - 10;
	if (isFull(board)) return 0;
	let best = toMove === me ? -Infinity : Infinity;
	for (const i of freeCells(board)) {
		board[i] = toMove;
		const score = minimax(board, other(toMove), me, depth + 1);
		board[i] = null;
		best = toMove === me ? Math.max(best, score) : Math.min(best, score);
	}
	return best;
}

/** Every move that's best for `me` under perfect play. */
export function bestMoves(board: Board, me: Mark): number[] {
	const work = [...board];
	let top = -Infinity;
	let moves: number[] = [];
	for (const i of freeCells(work)) {
		work[i] = me;
		const score = minimax(work, other(me), me, 1);
		work[i] = null;
		if (score > top) [top, moves] = [score, [i]];
		else if (score === top) moves.push(i);
	}
	return moves;
}

/**
 * The computer's move: win if it can, otherwise block, otherwise the best
 * move (picked at random among equals, so matches vary). With probability
 * `slipRate` it plays any free cell instead of the best move, so a sharp
 * player can sometimes win; it never misses a win or a block.
 */
export function computerMove(board: Board, me: Mark, slipRate = SLIP_RATE, random = Math.random): number {
	const free = freeCells(board);
	if (free.length === 0) throw new Error('X & O: no free cell for the computer');
	const win = finishingMove(board, me);
	if (win !== null) return win;
	const block = finishingMove(board, other(me));
	if (block !== null) return block;
	if (random() < slipRate) return free[randomInt(free.length)];
	const moves = bestMoves(board, me);
	return moves[randomInt(moves.length)];
}

/** The match's outcome for the player, or null while it's still going. */
export function outcomeFor(board: Board, player: Mark): Outcome | null {
	const won = winner(board);
	if (won) return won.mark === player ? 'win' : 'loss';
	return isFull(board) ? 'tie' : null;
}

const points = (value: unknown) =>
	typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value / POINTS) * POINTS : 0;

export const loadBest = () => points(readJSON('local', STORAGE_KEYS.best));
export const loadSession = () => points(readJSON('session', STORAGE_KEYS.session));

/** Adds a match's points to the session total and keeps the best. */
export function recordMatch(outcome: Outcome, session: number, best: number) {
	const total = session + (outcome === 'win' ? POINTS : 0);
	const newBest = total > best;
	writeJSON('session', STORAGE_KEYS.session, total);
	if (newBest) writeJSON('local', STORAGE_KEYS.best, total);
	return { session: total, best: Math.max(best, total), newBest };
}
