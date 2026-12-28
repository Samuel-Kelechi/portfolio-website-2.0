// Scrabool's end-of-match messages: a headline chosen at random from the pool
// for the result (never the same one twice in a row in a tab), and a line on
// how the visitor played, built only from what happened in the match.

import { randomInt, readJSON, writeJSON } from '../shared/storage';
import type { Ending, TurnRecord } from './match';

export type Outcome = 'win' | 'loss' | 'tie';
type Pool = 'bigWin' | 'win' | 'narrowWin' | 'closeLoss' | 'loss' | 'tie';

/** Winning or losing by at least this much counts as big; by less than these, as close. */
export const BIG_MARGIN = 50;
export const NARROW_WIN = 15;
export const CLOSE_LOSS = 20;

export const headlines: Record<Pool, readonly string[]> = {
	bigWin: [
		'A commanding win. The board was yours.',
		'Masterful. You ran away with that one.',
		'Word wizardry. A big, convincing win.',
		'Dominant from start to finish. Brilliant.',
	],
	win: [
		'Well played! The win is yours.',
		'Sharp words, sharper strategy. You won.',
		'That’s a win. The computer has met its match.',
		'Nicely done. You read the board beautifully.',
	],
	narrowWin: [
		'A nail-biter, and you held your nerve.',
		'Down to the last tiles, and you came out on top.',
		'Close, but yours. A hard-earned win.',
	],
	closeLoss: [
		'So close. One more good play would have done it.',
		'A tight match, and you were right in it. Rematch?',
		'Only a few points in it. The next one could be yours.',
	],
	loss: [
		'The computer took this one. Fancy another round?',
		'A tough board. Every match sharpens your eye. Try again?',
		'Not this time. A fresh rack might change everything.',
		'The computer had the tiles today. Ready for a rematch?',
	],
	tie: [
		'Dead level. Nothing could split you. Go again?',
		'A tie. Perfectly matched. One more to settle it?',
		'All square. Try for the win next round?',
	],
};

export const outcomeLabels: Record<Outcome, string> = {
	win: 'You won',
	loss: 'The computer won',
	tie: 'It’s a tie',
};

const LAST_KEY = 'playground.scrabool.message.v1';
const BEST_KEY = 'playground.scrabool.best.v1';

function pick(pool: readonly string[]): string {
	const last = readJSON<string>('session', LAST_KEY);
	const choices = pool.length > 1 ? pool.filter((m) => m !== last) : pool;
	const chosen = choices[randomInt(choices.length)];
	writeJSON('session', LAST_KEY, chosen);
	return chosen;
}

const points = (n: number) => `${n} ${Math.abs(n) === 1 ? 'point' : 'points'}`;
const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);

export interface MatchResult {
	outcome: Outcome;
	label: string;
	headline: string;
	/** How the visitor played: facts from the match only. */
	performance: string;
	/** True only if the visitor beat a best score already saved in this browser. */
	newBest: boolean;
}

/**
 * The result for a finished match. Also saves the visitor's final score as
 * their best in this browser when it is one. A "highest score" claim is made
 * only when an earlier best existed and this positive score beat it.
 */
export function matchResult(scores: { you: number; computer: number }, ending: Ending, history: readonly TurnRecord[]): MatchResult {
	const outcome: Outcome = ending.winner === 'tie' ? 'tie' : ending.winner === 'you' ? 'win' : 'loss';
	const margin = Math.abs(scores.you - scores.computer);
	const pool: Pool =
		outcome === 'tie'
			? 'tie'
			: outcome === 'win'
				? margin >= BIG_MARGIN
					? 'bigWin'
					: margin < NARROW_WIN
						? 'narrowWin'
						: 'win'
				: margin < CLOSE_LOSS
					? 'closeLoss'
					: 'loss';

	const plays = history.filter((r): r is Extract<TurnRecord, { kind: 'play' }> => r.player === 'you' && r.kind === 'play');
	const best = plays.reduce<(typeof plays)[number] | null>((top, r) => (!top || r.score > top.score ? r : top), null);
	const bingos = plays.filter((r) => r.bingo).length;

	const previousBest = readJSON<number>('local', BEST_KEY);
	const hadBest = typeof previousBest === 'number' && Number.isFinite(previousBest);
	// A negative or zero score is never announced as a best, even if it beats one.
	const newBest = hadBest && scores.you > previousBest && scores.you > 0;
	if (!hadBest || scores.you > previousBest) writeJSON('local', BEST_KEY, scores.you);

	const parts: string[] = [];
	if (best) {
		parts.push(`You made ${plays.length} ${plays.length === 1 ? 'play' : 'plays'}; your best was ${best.words[0]} for ${points(best.score)}.`);
	} else {
		parts.push('You didn’t get a word down this time. The next rack may be kinder.');
	}
	if (bingos) parts.push(`You used all seven tiles ${times(bingos)}.`);
	if (ending.wentOut === 'you') parts.push('You played your last tile to finish it.');
	if (newBest) parts.push(`${points(scores.you)} is your highest score here so far.`);

	return { outcome, label: outcomeLabels[outcome], headline: pick(headlines[pool]), performance: parts.join(' '), newBest };
}
