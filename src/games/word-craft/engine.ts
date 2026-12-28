// Word Craft's rules, with no DOM code, so they can be checked on their own.
//
// - A game deals six base words to six cards, at random.
// - Flipping an unfinished card for the first time starts its four-minute
//   timer. Only one card can be in progress: the others wait until it's done.
//   Flipping a card back doesn't stop or reset its timer.
// - Words are entered one at a time. Ten accepted words complete a card: its
//   timer stops and it earns 10 points. Completing all six ends the game
//   (60 points).
// - If a card's time runs out first, the game ends. Starting again deals six
//   new words, avoiding the last game's where the bank allows.
// - There are no lives. The personal best is kept on the device, separately
//   from Easy Teasy's.

import { readJSON, removeKey, shuffle, writeJSON } from '../shared/storage';

export const CARD_COUNT = 6;
export const WORDS_NEEDED = 10;
export const MIN_WORD_LENGTH = 3;
export const CARD_MS = 4 * 60 * 1000;
export const POINTS_PER_CARD = 10;

const GAME_KEY = 'playground.word-craft.game.v1';
const BEST_KEY = 'playground.word-craft.best.v1';
export const STORAGE_KEYS = [GAME_KEY, BEST_KEY];
// Saved by the game's first version (Word Shuffle: five cards, seven minutes).
// Not carried over, so a five-card best doesn't compete with six-card scores.
const LEGACY_KEYS = ['playground.word-shuffle.game.v1', 'playground.word-shuffle.best.v1'];
const dropLegacy = () => LEGACY_KEYS.forEach((key) => removeKey('local', key));

export interface CardState {
	/** The base word, lowercase. */
	base: string;
	/** Accepted words, lowercase, in the order they were found. */
	found: string[];
}

export type GameStatus = 'playing' | 'timeout' | 'complete';

export interface GameState {
	cards: CardState[];
	/** The card in progress (its timer is running), or null. */
	active: number | null;
	/** When the active card's time runs out (ms since epoch), or null. */
	deadline: number | null;
	status: GameStatus;
	/** The card whose time ran out, when status is 'timeout'. */
	failed: number | null;
}

export const isDone = (card: CardState) => card.found.length >= WORDS_NEEDED;
export const completedCount = (game: GameState) => game.cards.filter(isDone).length;
export const scoreOf = (game: GameState) => completedCount(game) * POINTS_PER_CARD;

// ---------- Words ----------

function letterCounts(word: string): Map<string, number> {
	const counts = new Map<string, number>();
	for (const ch of word) counts.set(ch, (counts.get(ch) ?? 0) + 1);
	return counts;
}

/** Whether `word` uses only the base word's letters, each no more often than the base has it. */
export function canForm(word: string, base: string): boolean {
	const available = letterCounts(base);
	for (const [ch, n] of letterCounts(word)) if (n > (available.get(ch) ?? 0)) return false;
	return true;
}

export type WordCheck =
	| { ok: true; word: string }
	| {
			ok: false;
			word: string;
			reason: 'empty' | 'letters' | 'short' | 'base' | 'unavailable' | 'duplicate' | 'unknown';
			message: string;
	  };

/**
 * Checks one entry against a card. `dictionary` holds every valid word (at
 * least every word that can be made from the bank's base words).
 */
export function checkWord(entry: string, card: CardState, dictionary: ReadonlySet<string>): WordCheck {
	const word = entry.trim().toLowerCase();
	const BASE = card.base.toUpperCase();
	const fail = (reason: Exclude<WordCheck, { ok: true }>['reason'], message: string): WordCheck => ({
		ok: false,
		word,
		reason,
		message,
	});
	if (!word) return fail('empty', 'Type a word first.');
	if (/[\s,;]/.test(word)) return fail('letters', 'Enter one word at a time, then press Enter or Submit.');
	if (!/^[a-z]+$/.test(word)) return fail('letters', `“${entry.trim()}”: use letters only.`);
	if (word.length < MIN_WORD_LENGTH) return fail('short', `“${word}” is too short. Words need at least ${MIN_WORD_LENGTH} letters.`);
	if (word === card.base) return fail('base', `That’s ${BASE} itself. Find smaller words inside it.`);
	const available = letterCounts(card.base);
	for (const [ch, n] of letterCounts(word)) {
		const has = available.get(ch) ?? 0;
		if (has === 0) return fail('unavailable', `“${word}” uses ${ch.toUpperCase()}, which isn’t in ${BASE}.`);
		if (n > has)
			return fail('unavailable', `“${word}” needs ${n} ${ch.toUpperCase()}s, but ${BASE} has only ${has}.`);
	}
	if (card.found.includes(word)) return fail('duplicate', `You already have “${word}”.`);
	if (!dictionary.has(word)) return fail('unknown', `“${word}” isn’t in the word list.`);
	return { ok: true, word };
}

// ---------- Game flow ----------

/** Five different base words in random order, avoiding `previous` where the bank allows. */
export function dealBases(bank: readonly string[], previous: readonly string[] = []): string[] {
	const unique = [...new Set(bank)];
	const avoid = new Set(previous);
	const fresh = shuffle(unique.filter((w) => !avoid.has(w)));
	const reused = shuffle(unique.filter((w) => avoid.has(w)));
	return shuffle([...fresh, ...reused].slice(0, CARD_COUNT));
}

export function newGame(bank: readonly string[], previous: readonly string[] = []): GameState {
	return {
		cards: dealBases(bank, previous).map((base) => ({ base, found: [] })),
		active: null,
		deadline: null,
		status: 'playing',
		failed: null,
	};
}

export type CardAvailability = 'open' | 'active' | 'done' | 'locked' | 'over';

/** What a card's front does right now. */
export function availability(game: GameState, index: number): CardAvailability {
	if (isDone(game.cards[index])) return 'done';
	if (game.status !== 'playing') return 'over';
	if (game.active === index) return 'active';
	if (game.active !== null) return 'locked';
	return 'open';
}

/** Flipping a card: starts its timer the first time. Returns the same object when nothing changes. */
export function startCard(game: GameState, index: number, now = Date.now()): GameState {
	if (availability(game, index) !== 'open') return game;
	return { ...game, active: index, deadline: now + CARD_MS };
}

/** Ends the game if the active card's time is up. Returns the same object when nothing changes. */
export function applyTimeout(game: GameState, now = Date.now()): GameState {
	if (game.status !== 'playing' || game.deadline === null || now < game.deadline) return game;
	return { ...game, status: 'timeout', failed: game.active, active: null, deadline: null };
}

export interface SubmitResult {
	game: GameState;
	accepted: string[];
	rejected: Exclude<WordCheck, { ok: true }>[];
	/** This submission completed the card. */
	cardComplete: boolean;
	/** This submission completed every card. */
	gameComplete: boolean;
}

/** Submits one word for the active card. Time is checked first. */
export function submitWords(game: GameState, index: number, entry: string, dictionary: ReadonlySet<string>, now = Date.now()): SubmitResult {
	const timed = applyTimeout(game, now);
	const none = { game: timed, accepted: [], rejected: [], cardComplete: false, gameComplete: false };
	if (timed.status !== 'playing' || timed.active !== index) return none;
	let card = timed.cards[index];
	const accepted: string[] = [];
	const rejected: SubmitResult['rejected'] = [];
	const check = checkWord(entry, card, dictionary);
	if (check.ok) {
		accepted.push(check.word);
		card = { ...card, found: [...card.found, check.word] };
	} else {
		rejected.push(check);
	}
	const cards = timed.cards.map((c, i) => (i === index ? card : c));
	const cardComplete = isDone(card);
	const next: GameState = cardComplete ? { ...timed, cards, active: null, deadline: null } : { ...timed, cards };
	const gameComplete = cardComplete && cards.every(isDone);
	if (gameComplete) next.status = 'complete';
	return { game: next, accepted, rejected, cardComplete, gameComplete };
}

// ---------- Saved progress ----------

/**
 * Reads the saved game, re-checking everything against the current bank and
 * word list. Returns null when there's nothing usable (start a new game).
 */
export function loadGame(bank: readonly string[], dictionary: ReadonlySet<string>, now = Date.now()): GameState | null {
	dropLegacy();
	const saved = readJSON<Partial<GameState>>('local', GAME_KEY);
	if (!saved || typeof saved !== 'object' || !Array.isArray(saved.cards) || saved.cards.length !== CARD_COUNT) return null;
	const inBank = new Set(bank);
	const cards: CardState[] = [];
	for (const raw of saved.cards as Partial<CardState>[]) {
		if (!raw || typeof raw.base !== 'string' || !inBank.has(raw.base)) return null;
		let card: CardState = { base: raw.base, found: [] };
		for (const word of Array.isArray(raw.found) ? raw.found : []) {
			if (isDone(card) || typeof word !== 'string') continue;
			const check = checkWord(word, card, dictionary);
			if (check.ok) card = { ...card, found: [...card.found, check.word] };
		}
		cards.push(card);
	}
	if (new Set(cards.map((c) => c.base)).size !== CARD_COUNT) return null;

	const game: GameState = { cards, active: null, deadline: null, status: 'playing', failed: null };
	if (cards.every(isDone)) return { ...game, status: 'complete' };
	const index = (value: unknown) =>
		typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < CARD_COUNT ? value : null;
	if (saved.status === 'timeout') return { ...game, status: 'timeout', failed: index(saved.failed) };
	const active = index(saved.active);
	if (active !== null && !isDone(cards[active]) && typeof saved.deadline === 'number' && Number.isFinite(saved.deadline)) {
		// Never more than one card's worth of time, whatever was saved.
		return applyTimeout({ ...game, active, deadline: Math.min(saved.deadline, now + CARD_MS) }, now);
	}
	return game;
}

export function saveGame(game: GameState): void {
	writeJSON('local', GAME_KEY, game);
}

export function loadBest(): number {
	const saved = readJSON<{ best?: unknown }>('local', BEST_KEY);
	const best = saved && typeof saved.best === 'number' && Number.isFinite(saved.best) ? Math.floor(saved.best) : 0;
	// A best can't be negative or beat a perfect game.
	return Math.min(CARD_COUNT * POINTS_PER_CARD, Math.max(0, best));
}

/** Saves `score` if it beats the stored best. Returns the best after saving. */
export function recordScore(score: number): number {
	const best = Math.max(loadBest(), score);
	writeJSON('local', BEST_KEY, { best });
	return best;
}

/** For testing: forget everything. */
export function resetSaved(): void {
	for (const key of STORAGE_KEYS) removeKey('local', key);
}
