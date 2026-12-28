// The heading on Cluez's results screen: an encouraging message chosen to fit
// the run. Each group is a pool; one message is picked at random, never the
// same one twice in a row (in a browser tab). Edit or add messages freely,
// but keep each one true for every score its group covers.

import { readJSON, randomInt, writeJSON } from '../shared/storage';
import type { EndReason } from './engine';

export const resultMessages = {
	/** Answered every question in the bank. */
	cleared: ['You’ve answered every question in Cluez! Brilliant work.'],
	/** A new personal best of 40 points or more. */
	newBest: [
		'New personal best! Great work.',
		'A new personal best. Well played!',
		'New personal best! That was a strong round.',
	],
	/** A new personal best under 40 points: celebrated, without overpraising the score. */
	newBestLow: [
		'New personal best! Now see how far you can push it.',
		'That’s a new personal best. Can you add to it?',
		'New personal best! Every point counts.',
	],
	/** Equal to the personal best (above 0). */
	matchedBest: [
		'You matched your personal best. One more go to beat it?',
		'Level with your personal best. So close!',
	],
	/** No points. */
	zero: [
		'Not this time. Give it another try.',
		'Tricky one. Want to have another go?',
		'Every run starts somewhere. Ready to try again?',
	],
	/** 10 to 30 points, below the personal best. */
	low: [
		'Nice start. Want to have another go?',
		'Not quite your best yet. Give it another try.',
		'Good try. You’ll get further next time.',
	],
	/** 40 to 70 points, below the personal best. */
	mid: [
		'Great effort. You’re getting closer.',
		'Nice work. Want to have another go?',
		'Well done. Ready for one more round?',
	],
	/** 80 points or more, below the personal best. */
	high: [
		'That was a strong round. Can you beat it?',
		'Impressive run. Ready for one more round?',
		'Excellent work. Fancy another go?',
	],
} as const;

export type ResultGroup = keyof typeof resultMessages;

/** Scores from here count as mid and high (multiples of 10 points). */
export const MID_FROM = 40;
export const HIGH_FROM = 80;

/** Which group of messages fits a finished run. */
export function resultGroup(score: number, bestBefore: number, reason: EndReason): ResultGroup {
	if (reason === 'cleared') return 'cleared';
	if (score > bestBefore) return score >= MID_FROM ? 'newBest' : 'newBestLow';
	if (score === 0) return 'zero';
	if (score === bestBefore) return 'matchedBest';
	if (score < MID_FROM) return 'low';
	return score < HIGH_FROM ? 'mid' : 'high';
}

const LAST_KEY = 'playground.cluez.message.v1';

/** A message for a finished run, avoiding the one shown last time when the group has others. */
export function pickResultMessage(score: number, bestBefore: number, reason: EndReason): string {
	const pool: readonly string[] = resultMessages[resultGroup(score, bestBefore, reason)];
	const previous = readJSON<string>('session', LAST_KEY);
	const choices = pool.length > 1 ? pool.filter((m) => m !== previous) : pool;
	const message = choices[randomInt(choices.length)];
	writeJSON('session', LAST_KEY, message);
	return message;
}
