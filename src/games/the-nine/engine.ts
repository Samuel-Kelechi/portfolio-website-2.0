// Easy Teasy's rules, with no DOM code, so they can be checked on their own.
// (Files keep the game's first name, the-nine; its URL is /playground/easy-teasy/.)
//
// - Four lives. A wrong answer costs one; the streak carries on until the
//   last life is lost and the run ends, which resets it.
// - A correct answer earns 10 points, whatever the streak.
// - The first life lost starts a 20-minute refill timer. When it ends, all
//   four lives return. Losing more lives doesn't restart it.
// - A correct answer locks its tile until the next wrong answer, which
//   unlocks every tile (and the page deals all-new questions). Clearing
//   all 20 tiles completes the board: every tile unlocks with new questions,
//   and the streak, score, lives and best carry on.
// - At zero lives the run is over: the streak resets and tiles lock until
//   the refill. A refill after a finished run starts a new one (score back to
//   0); a refill mid-run only restores lives. The personal best is never reset.
// - Opening a tile starts a 60-second clock for its question. Only one question
//   is open at a time; closing the dialog doesn't stop its clock. Submitting
//   stops it. Running out of time counts as a wrong answer.

import { readJSON, randomInt, removeKey, shuffle, writeJSON } from '../shared/storage';
import type { Teaser } from './types';

export const TILE_COUNT = 20;
export const MAX_LIVES = 4;
export const REFILL_MS = 20 * 60 * 1000;
export const POINTS = 10;
export const QUESTION_MS = 60 * 1000;
/** When the question clock turns red and a one-off warning is announced. */
export const LOW_TIME_MS = 10 * 1000;

// v2: four lives and 10 points an answer. Progress saved under v1 (nine lives,
// 100 points plus streak bonuses) isn't carried over, so old scores and bests
// don't compete with new ones; it's deleted on the first load.
export const STATE_KEY = 'playground.easy-teasy.v2';
const LEGACY_STATE_KEYS = ['playground.the-nine.v1'];
const SEEN_KEY = 'playground.easy-teasy.seen.v1';

/** The question that's open and on the clock. */
export interface PendingQuestion {
	/** The tile (0-based). */
	tile: number;
	/** The question's ID in the bank. */
	id: string;
	/** The order its options were dealt in (indexes into the bank's options). */
	order: number[];
	/** When time runs out (ms since epoch). */
	deadline: number;
}

export interface PlayerState {
	lives: number;
	/** When lives refill (ms since epoch), or null while lives are full. */
	refillAt: number | null;
	score: number;
	best: number;
	/** Correct answers in the current run: wrong answers don't reset it; losing the last life does. */
	streak: number;
	/** Tiles (0-based) answered correctly since the last wrong answer, on this board. */
	cleared: number[];
	/** The open question, or null when none is on the clock. */
	pending: PendingQuestion | null;
}

export const freshState = (): PlayerState => ({
	lives: MAX_LIVES,
	refillAt: null,
	score: 0,
	best: 0,
	streak: 0,
	cleared: [],
	pending: null,
});

const count = (value: unknown, max = Number.MAX_SAFE_INTEGER) =>
	typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(0, Math.floor(value))) : 0;

/** Reads saved progress, repairing anything missing or tampered with. */
export function loadState(): PlayerState {
	for (const key of LEGACY_STATE_KEYS) removeKey('local', key);
	const saved = readJSON<Partial<PlayerState>>('local', STATE_KEY);
	if (!saved || typeof saved !== 'object') return freshState();
	const lives = typeof saved.lives === 'number' ? count(saved.lives, MAX_LIVES) : MAX_LIVES;
	const refillAt = typeof saved.refillAt === 'number' && Number.isFinite(saved.refillAt) ? saved.refillAt : null;
	const score = count(saved.score);
	const streak = count(saved.streak);
	const cleared = Array.isArray(saved.cleared)
		? [...new Set(saved.cleared.filter((i) => Number.isInteger(i) && i >= 0 && i < TILE_COUNT))]
		: [];
	const kept = streak > 0 && cleared.length < TILE_COUNT ? cleared.slice(0, streak) : [];
	return {
		lives,
		// A timer is only meaningful while lives are missing, and never longer than one refill.
		refillAt: lives < MAX_LIVES ? Math.min(refillAt ?? Date.now() + REFILL_MS, Date.now() + REFILL_MS) : null,
		score,
		best: Math.max(count(saved.best), score),
		// A run that ran out of lives has no streak.
		streak: lives === 0 ? 0 : streak,
		// Locked tiles belong to a streak, and can't outnumber it or fill the board.
		cleared: kept,
		pending: lives > 0 ? readPending(saved.pending, kept) : null,
	};
}

/** A saved open question, if it's well formed. Whether its ID is in the bank is checked by the Dealer. */
function readPending(value: unknown, cleared: number[]): PendingQuestion | null {
	if (!value || typeof value !== 'object') return null;
	const { tile, id, order, deadline } = value as Partial<PendingQuestion>;
	if (!Number.isInteger(tile) || tile! < 0 || tile! >= TILE_COUNT || cleared.includes(tile!)) return null;
	if (typeof id !== 'string' || id === '') return null;
	if (!Array.isArray(order) || order.length < 2 || order.length > 5) return null;
	if (!order.every((i) => Number.isInteger(i) && i >= 0 && i < order.length) || new Set(order).size !== order.length) {
		return null;
	}
	if (typeof deadline !== 'number' || !Number.isFinite(deadline)) return null;
	// Never more than one full clock away, whatever was saved.
	return { tile: tile!, id, order: [...order], deadline: Math.min(deadline, Date.now() + QUESTION_MS) };
}

export function saveState(state: PlayerState): void {
	writeJSON('local', STATE_KEY, state);
}

/** Restores lives if the refill time has passed. Returns the same object when nothing changes. */
export function applyRefill(state: PlayerState, now = Date.now()): PlayerState {
	if (state.refillAt === null || now < state.refillAt) return state;
	const runOver = state.lives === 0;
	return {
		...state,
		lives: MAX_LIVES,
		refillAt: null,
		score: runOver ? 0 : state.score,
		streak: runOver ? 0 : state.streak,
		cleared: runOver ? [] : state.cleared,
	};
}

export interface AnswerResult {
	state: PlayerState;
	correct: boolean;
	points: number;
	newBest: boolean;
	/** All 20 tiles are now cleared: the board resets, the streak carries on. */
	boardComplete: boolean;
	/** Every tile should get a new question (after a wrong answer or a full board). */
	reshuffle: boolean;
}

/** Starts the clock for the question dealt to `tile`. */
export function startQuestion(state: PlayerState, tile: number, question: DealtQuestion, now = Date.now()): PlayerState {
	return {
		...state,
		pending: { tile, id: question.teaser.id, order: [...question.order], deadline: now + QUESTION_MS },
	};
}

/** Whether the open question's time has run out. */
export function isExpired(state: PlayerState, now = Date.now()): boolean {
	return state.pending !== null && now >= state.pending.deadline;
}

/** Scores an answer to the question on `tile` (0-based). Stops the question clock. A timeout is scored as wrong. */
export function scoreAnswer(state: PlayerState, correct: boolean, tile: number, now = Date.now()): AnswerResult {
	if (correct) {
		const points = POINTS;
		const score = state.score + points;
		const cleared = state.cleared.includes(tile) ? state.cleared : [...state.cleared, tile];
		const boardComplete = cleared.length >= TILE_COUNT;
		return {
			correct,
			points,
			newBest: score > state.best,
			boardComplete,
			reshuffle: boardComplete,
			state: {
				...state,
				score,
				best: Math.max(state.best, score),
				streak: state.streak + 1,
				cleared: boardComplete ? [] : cleared,
				pending: null,
			},
		};
	}
	const lives = Math.max(0, state.lives - 1);
	return {
		correct,
		points: 0,
		newBest: false,
		boardComplete: false,
		reshuffle: true,
		// The streak survives a wrong answer and resets only when the last life goes and the run ends.
		state: { ...state, lives, streak: lives === 0 ? 0 : state.streak, cleared: [], pending: null, refillAt: state.refillAt ?? now + REFILL_MS },
	};
}

/** A question as dealt to a tile: options shuffled, the answer re-pointed. */
export interface DealtQuestion {
	teaser: Teaser;
	options: string[];
	answer: number;
	/** The bank's option indexes, in the order shown. */
	order: number[];
}

function dealQuestion(teaser: Teaser, order = shuffle(teaser.options.map((_, i) => i))): DealtQuestion {
	return { teaser, options: order.map((i) => teaser.options[i]), answer: order.indexOf(teaser.answer), order };
}

/**
 * Deals questions to tiles. Nothing ties a tile number to a question: tiles
 * are dealt at random on every visit and re-dealt after each answer. Answered
 * questions aren't dealt again in the same browser session (tab) until every
 * question has been answered; then the cycle starts over.
 */
export class Dealer {
	private readonly byId: Map<string, Teaser>;
	private seen: Set<string>;

	constructor(bank: Teaser[]) {
		this.byId = new Map(bank.map((t) => [t.id, t]));
		const saved = readJSON<string[]>('session', SEEN_KEY);
		this.seen = new Set(Array.isArray(saved) ? saved.filter((id) => this.byId.has(id)) : []);
	}

	/** One question that isn't answered yet this session and isn't on another tile. */
	draw(onTiles: Iterable<string>): DealtQuestion {
		const showing = new Set(onTiles);
		let pool = [...this.byId.keys()].filter((id) => !this.seen.has(id) && !showing.has(id));
		if (pool.length === 0) {
			// Every question has had its turn: start a new cycle (keeping tiles unique).
			this.seen = new Set();
			this.persist();
			pool = [...this.byId.keys()].filter((id) => !showing.has(id));
		}
		return dealQuestion(this.byId.get(pool[randomInt(pool.length)])!);
	}

	/** A full set of tiles, all different. */
	dealAll(size = TILE_COUNT): DealtQuestion[] {
		const tiles: DealtQuestion[] = [];
		for (let i = 0; i < size; i++) tiles.push(this.draw(tiles.map((t) => t.teaser.id)));
		return tiles;
	}

	/** The open question as it was dealt, or null if it's no longer in the bank. */
	restore(pending: PendingQuestion): DealtQuestion | null {
		const teaser = this.byId.get(pending.id);
		if (!teaser || teaser.options.length !== pending.order.length) return null;
		return dealQuestion(teaser, pending.order);
	}

	markAnswered(id: string): void {
		this.seen.add(id);
		this.persist();
	}

	private persist(): void {
		writeJSON('session', SEEN_KEY, [...this.seen]);
	}
}
