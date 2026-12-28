// Cluez's rules, with no DOM code, so they can be checked on their own.
//
// - A run is a series of questions. Each has 60 seconds on the clock.
// - A correct answer earns 10 points and deals the next question at once,
//   with a fresh 60 seconds.
// - A wrong answer or an expired clock ends the run.
// - The 50/50 lifeline can be used once per run: it hides two wrong options
//   on the current question. The clock keeps running.
// - No question repeats within a run. Questions seen recently on this device
//   aren't dealt again until the rest of the bank has had a turn.
// - The first few questions of a run lean easy, then medium, then anything,
//   so runs mix difficulties without labelling them.
// - The personal best is kept on the device, separately from other games.

import { readJSON, randomInt, shuffle, writeJSON } from '../shared/storage';
import { OPTION_COUNT, type Clue, type Difficulty } from './types';

export const QUESTION_MS = 60 * 1000;
export const POINTS = 10;
/** From here the clock turns red and screen readers hear one warning. */
export const LOW_TIME_MS = 10 * 1000;
/** The game needs at least this many questions (checked at build time). */
export const MIN_BANK = 30;

export const STORAGE_KEYS = {
	best: 'playground.cluez.best.v1',
	last: 'playground.cluez.last.v1',
	seen: 'playground.cluez.seen.v1',
} as const;

/** A question as dealt: options shuffled, the answer re-pointed. */
export interface DealtClue {
	clue: Clue;
	options: string[];
	answer: number;
}

export type EndReason = 'wrong' | 'timeout' | 'cleared';

export interface Run {
	status: 'playing' | 'over';
	/** The current question's number in this run, from 1. */
	number: number;
	score: number;
	current: DealtClue;
	/** When the current question's time runs out (ms since epoch). */
	deadline: number;
	/** IDs dealt in this run, in order. */
	asked: string[];
	lifelineUsed: boolean;
	/** Option indices (in current.options) hidden by the 50/50 on this question. */
	removed: number[];
	/** The personal best when the run began, to tell whether it was beaten. */
	bestBefore: number;
	/** How the run ended, once it has: the option picked, if any. */
	end: { reason: EndReason; picked: number | null } | null;
}

function deal(clue: Clue): DealtClue {
	const order = shuffle(clue.options.map((_, i) => i));
	return { clue, options: order.map((i) => clue.options[i]), answer: order.indexOf(clue.answer) };
}

/** Which difficulties the question at this position (from 1) prefers. */
export function preferredDifficulties(number: number): Difficulty[] {
	if (number <= 3) return ['easy'];
	if (number <= 8) return ['easy', 'medium'];
	return ['easy', 'medium', 'hard'];
}

/**
 * Deals questions. Every question dealt is remembered on the device (in
 * localStorage) as seen; seen questions aren't dealt again until every other
 * question has been, and then a new cycle starts. A run never repeats a
 * question, even across that reset.
 */
export class Deck {
	private readonly bank: Clue[];
	private seen: Set<string>;

	constructor(bank: Clue[]) {
		this.bank = bank;
		const ids = new Set(bank.map((c) => c.id));
		const saved = readJSON<unknown>('local', STORAGE_KEYS.seen);
		this.seen = new Set(Array.isArray(saved) ? saved.filter((id): id is string => ids.has(id)) : []);
	}

	get seenCount(): number {
		return this.seen.size;
	}

	/** The next question for position `number` of a run that has asked `asked`, or null if the bank is used up. */
	draw(asked: readonly string[], number: number): DealtClue | null {
		const inRun = new Set(asked);
		let pool = this.bank.filter((c) => !inRun.has(c.id) && !this.seen.has(c.id));
		if (pool.length === 0) {
			// Everything has had a turn: start a new cycle, still keeping this run's questions out.
			this.seen = new Set(inRun);
			pool = this.bank.filter((c) => !inRun.has(c.id));
		}
		if (pool.length === 0) return null;
		const preferred = preferredDifficulties(number);
		const narrowed = pool.filter((c) => preferred.includes(c.difficulty));
		const from = narrowed.length ? narrowed : pool;
		const clue = from[randomInt(from.length)];
		this.seen.add(clue.id);
		writeJSON('local', STORAGE_KEYS.seen, [...this.seen]);
		return deal(clue);
	}
}

export function startRun(deck: Deck, best: number, now = Date.now()): Run {
	const current = deck.draw([], 1);
	if (!current) throw new Error('Cluez has no questions to deal.');
	return {
		status: 'playing',
		number: 1,
		score: 0,
		current,
		deadline: now + QUESTION_MS,
		asked: [current.clue.id],
		lifelineUsed: false,
		removed: [],
		bestBefore: best,
		end: null,
	};
}

/** Ends the run if the current question's time is up. Returns the same object otherwise. */
export function expire(run: Run, now = Date.now()): Run {
	if (run.status !== 'playing' || now < run.deadline) return run;
	return { ...run, status: 'over', end: { reason: 'timeout', picked: null } };
}

/** Answers the current question with option `picked` (an index into current.options). */
export function answer(run: Run, picked: number, deck: Deck, now = Date.now()): Run {
	const timed = expire(run, now);
	if (timed.status !== 'playing') return timed;
	const correct = picked === run.current.answer && !run.removed.includes(picked);
	if (!correct) return { ...run, status: 'over', end: { reason: 'wrong', picked } };
	const score = run.score + POINTS;
	const next = deck.draw(run.asked, run.number + 1);
	if (!next) return { ...run, score, status: 'over', end: { reason: 'cleared', picked } };
	return {
		...run,
		score,
		number: run.number + 1,
		current: next,
		deadline: now + QUESTION_MS,
		asked: [...run.asked, next.clue.id],
		removed: [],
	};
}

/** Uses the 50/50: hides two of the wrong options at random. Once per run. */
export function useFiftyFifty(run: Run, now = Date.now()): Run {
	const timed = expire(run, now);
	if (timed.status !== 'playing' || run.lifelineUsed) return timed;
	const wrong = run.current.options.map((_, i) => i).filter((i) => i !== run.current.answer);
	const removed = shuffle(wrong).slice(0, OPTION_COUNT - 2);
	return { ...run, lifelineUsed: true, removed: removed.sort((a, b) => a - b) };
}

export const isNewBest = (run: Run) => run.score > run.bestBefore;

const points = (value: unknown) =>
	typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value / POINTS) * POINTS : 0;

export const loadBest = (): number => points(readJSON<unknown>('local', STORAGE_KEYS.best));

/** Saves `score` if it beats the stored best. Returns the best after saving. */
export function recordBest(score: number): number {
	const best = Math.max(loadBest(), points(score));
	writeJSON('local', STORAGE_KEYS.best, best);
	return best;
}

/** The final score of the last finished run, or null if there hasn't been one. */
export function loadLast(): number | null {
	const saved = readJSON<unknown>('local', STORAGE_KEYS.last);
	return saved === null ? null : points(saved);
}

export const saveLast = (score: number) => writeJSON('local', STORAGE_KEYS.last, points(score));
