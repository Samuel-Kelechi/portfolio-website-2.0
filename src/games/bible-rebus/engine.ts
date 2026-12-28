// Bible Rebus's runs and progress, with no DOM code.
//
// - A run is every puzzle not yet completed, in a new random order each time a
//   run starts. A run never repeats a puzzle.
// - One answer per puzzle. A correct answer completes the puzzle; a wrong one
//   shows the answer, and the puzzle comes back in a later run.
// - A hint is free. After it, the visitor can show the answer or skip; both
//   leave the puzzle to come back in a later run.
// - When every puzzle is completed, the next run starts over with all of them.
// - Progress (completed puzzles and the run in progress, including the current
//   puzzle's hint and result) is saved in this browser.

import { readJSON, shuffle, writeJSON } from '../shared/storage';
import { matches } from './answers';
import type { Puzzle } from './types';

export const STORAGE_KEY = 'playground.bible-rebus.v1';
/** The build fails if the bank has fewer puzzles than this. */
export const MIN_BANK = 40;

export type Outcome = 'correct' | 'wrong' | 'revealed';

export interface Run {
	/** Puzzle IDs, in the order they come up. */
	order: string[];
	/** The current puzzle's position in order; order.length when the run is over. */
	index: number;
	solved: number;
	/** Where the visitor is on the current puzzle. */
	hint: boolean;
	outcome: Outcome | null;
	/** What the visitor typed, once answered. */
	guess: string;
	/** True when a correct answer only counted thanks to the spelling allowance. */
	close: boolean;
}

export interface Progress {
	/** IDs of puzzles solved, in any run since the last full set. */
	completed: string[];
	run: Run | null;
}

/** Saved progress, checked against the bank (IDs no longer in it are dropped). */
export function loadProgress(bank: Puzzle[]): Progress {
	const ids = new Set(bank.map((p) => p.id));
	const saved = readJSON<Partial<Progress>>('local', STORAGE_KEY);
	const completed = Array.isArray(saved?.completed) ? [...new Set(saved.completed.filter((id) => ids.has(id)))] : [];
	const r = saved?.run;
	let run: Run | null = null;
	if (r && Array.isArray(r.order)) {
		const order = [...new Set(r.order.filter((id) => ids.has(id)))];
		const index = Number.isInteger(r.index) ? Math.min(Math.max(0, r.index), order.length) : 0;
		const outcome = r.outcome === 'correct' || r.outcome === 'wrong' || r.outcome === 'revealed' ? r.outcome : null;
		if (order.length && index < order.length) {
			run = {
				order,
				index,
				solved: Number.isInteger(r.solved) ? Math.max(0, Math.min(r.solved, index + 1)) : 0,
				hint: r.hint === true,
				outcome,
				guess: typeof r.guess === 'string' ? r.guess.slice(0, 80) : '',
				close: r.close === true,
			};
		}
	}
	return { completed, run };
}

export const saveProgress = (progress: Progress) => writeJSON('local', STORAGE_KEY, progress);

/** True when every puzzle in the bank is completed. */
export const allCompleted = (progress: Progress, bank: Puzzle[]) => bank.every((p) => progress.completed.includes(p.id));

/**
 * A new run of the puzzles not yet completed, shuffled. If every puzzle is
 * completed, the slate is wiped and the run has all of them.
 */
export function startRun(progress: Progress, bank: Puzzle[]): Progress {
	const fresh = allCompleted(progress, bank);
	const completed = fresh ? [] : progress.completed;
	const order = shuffle(bank.filter((p) => !completed.includes(p.id)).map((p) => p.id));
	return { completed, run: { order, index: 0, solved: 0, hint: false, outcome: null, guess: '', close: false } };
}

export const currentId = (run: Run) => run.order[run.index];

export function showHint(progress: Progress): Progress {
	if (!progress.run || progress.run.outcome) return progress;
	return { ...progress, run: { ...progress.run, hint: true } };
}

/** Scores the visitor's answer to the current puzzle. */
export function answer(progress: Progress, puzzle: Puzzle, guess: string): Progress {
	const run = progress.run;
	if (!run || run.outcome) return progress;
	const check = matches(guess, puzzle);
	if (!check.correct) return { ...progress, run: { ...run, outcome: 'wrong', guess: guess.trim(), close: false } };
	return {
		completed: progress.completed.includes(puzzle.id) ? progress.completed : [...progress.completed, puzzle.id],
		run: { ...run, outcome: 'correct', guess: guess.trim(), close: check.close, solved: run.solved + 1 },
	};
}

/** Shows the answer without scoring (available after a hint). */
export function reveal(progress: Progress): Progress {
	const run = progress.run;
	if (!run || run.outcome || !run.hint) return progress;
	return { ...progress, run: { ...run, outcome: 'revealed' } };
}

/** On to the next puzzle: after a result, or skipping one after a hint. */
export function next(progress: Progress): Progress {
	const run = progress.run;
	if (!run || (!run.outcome && !run.hint)) return progress;
	return { ...progress, run: { ...run, index: run.index + 1, hint: false, outcome: null, guess: '', close: false } };
}

export const runOver = (run: Run) => run.index >= run.order.length;
