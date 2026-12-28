// Bible Rebus's feedback lines: original phrasing that nods to Bible stories,
// not quotations. One is picked at random, never the same twice in a row in
// a tab.

import { randomInt, readJSON, writeJSON } from '../shared/storage';

/** After a correct answer. */
export const accolades = [
	'Wise as Solomon. Well solved.',
	'You read that like an open scroll.',
	'That one fell like the walls of Jericho.',
	'A giant of a puzzle, and you brought it down.',
	'Your lamp is lit. Nicely done.',
	'Straight through, like Israel across the Red Sea.',
	'A Daniel-sized dose of insight.',
	'Found it, like the shepherd with the lost sheep.',
	'Dreams decoded, Joseph-style.',
	'Right on time, like manna in the morning.',
	'Built on rock. That answer stands firm.',
	'Sharp eyes. A watchman on the wall would be proud.',
] as const;

/** After a wrong answer or a revealed one, before the answer is shown. */
export const encouragements = [
	'Not this time. Even Moses spent forty years in the wilderness.',
	'Keep marching. Jericho took seven days.',
	'Jonah got a second chance, and so do you.',
	'Every shepherd misses one now and then. On to the next.',
	'No harm done. There’s fresh manna with the next puzzle.',
	'Peter sank for a moment too, and kept going.',
	'Patience paid off for Job. Keep at it.',
	'A small stumble on a long road. The next one could be yours.',
	'Every good harvest starts with a seed. Try the next one.',
] as const;

const LAST_KEY = 'playground.bible-rebus.message.v1';

function pick(pool: readonly string[]): string {
	const last = readJSON<string>('session', LAST_KEY);
	const choices = pool.length > 1 ? pool.filter((line) => line !== last) : pool;
	const chosen = choices[randomInt(choices.length)];
	writeJSON('session', LAST_KEY, chosen);
	return chosen;
}

export const pickAccolade = () => pick(accolades);
export const pickEncouragement = () => pick(encouragements);
