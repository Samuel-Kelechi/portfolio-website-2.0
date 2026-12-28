// X & O's result messages, chosen at random from the pool for the result,
// never the same one twice in a row (remembered for the tab).

import { randomInt, readJSON, writeJSON } from '../shared/storage';
import type { Outcome } from './engine';

export const resultMessages: Record<Outcome, readonly string[]> = {
	win: [
		'Brilliant. You outplayed the computer.',
		'Well played! That’s a win.',
		'Sharp moves. The win is yours.',
		'You found the gap. Nicely done.',
		'A win against a tough opponent. Impressive.',
	],
	loss: [
		'The computer took this one. Ready for a rematch?',
		'Close one. Want to try again?',
		'Tough opponent. Have another go.',
		'Not this time. Fancy a rematch?',
	],
	tie: [
		'A draw. Solid defending. Go again?',
		'Nobody blinked. One more?',
		'All square. Try for the win next round?',
		'A tie against a sharp opponent. Well held.',
	],
};

export const outcomeLabels: Record<Outcome, string> = {
	win: 'You won',
	loss: 'You lost',
	tie: 'It’s a tie',
};

const LAST_KEY = 'playground.x-and-o.message.v1';

export function pickResultMessage(outcome: Outcome): string {
	const pool = resultMessages[outcome];
	const last = readJSON<string>('session', LAST_KEY);
	const choices = pool.length > 1 ? pool.filter((m) => m !== last) : pool;
	const message = choices[randomInt(choices.length)];
	writeJSON('session', LAST_KEY, message);
	return message;
}
