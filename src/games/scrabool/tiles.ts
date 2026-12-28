// Tiles: letter counts and point values.
//
// Attribution: the counts and values are the standard English-language
// distribution of the SCRABBLE® board game (100 tiles: 98 letters and 2
// blanks). SCRABBLE is a trademark of Hasbro, Inc. in the USA and Canada and
// of Mattel, Inc. elsewhere; this game isn't affiliated with or endorsed by
// either. Blanks stand for any letter and score 0.

import { randomInt, shuffle } from '../shared/storage';

export const DISTRIBUTION: Record<string, { count: number; value: number }> = {
	A: { count: 9, value: 1 },
	B: { count: 2, value: 3 },
	C: { count: 2, value: 3 },
	D: { count: 4, value: 2 },
	E: { count: 12, value: 1 },
	F: { count: 2, value: 4 },
	G: { count: 3, value: 2 },
	H: { count: 2, value: 4 },
	I: { count: 9, value: 1 },
	J: { count: 1, value: 8 },
	K: { count: 1, value: 5 },
	L: { count: 4, value: 1 },
	M: { count: 2, value: 3 },
	N: { count: 6, value: 1 },
	O: { count: 8, value: 1 },
	P: { count: 2, value: 3 },
	Q: { count: 1, value: 10 },
	R: { count: 6, value: 1 },
	S: { count: 4, value: 1 },
	T: { count: 6, value: 1 },
	U: { count: 4, value: 1 },
	V: { count: 2, value: 4 },
	W: { count: 2, value: 4 },
	X: { count: 1, value: 8 },
	Y: { count: 2, value: 4 },
	Z: { count: 1, value: 10 },
	blank: { count: 2, value: 0 },
};

export const RACK_SIZE = 7;

export interface Tile {
	id: number;
	/** The letter, or '' for a blank. */
	letter: string;
	value: number;
}

export const isBlank = (tile: Tile) => tile.letter === '';

/** A full, shuffled bag of 100 tiles. */
export function newBag(): Tile[] {
	const tiles: Tile[] = [];
	let id = 0;
	for (const [key, { count, value }] of Object.entries(DISTRIBUTION)) {
		for (let i = 0; i < count; i++) tiles.push({ id: id++, letter: key === 'blank' ? '' : key, value });
	}
	return shuffle(tiles);
}

/** Moves tiles from the bag into the rack until it holds seven or the bag is empty. */
export function refill(rack: Tile[], bag: Tile[]): Tile[] {
	const drawn: Tile[] = [];
	while (rack.length + drawn.length < RACK_SIZE && bag.length > 0) drawn.push(bag.pop()!);
	return drawn;
}

/** Puts tiles back into the bag at random places. */
export function returnToBag(bag: Tile[], tiles: Tile[]): void {
	for (const tile of tiles) bag.splice(randomInt(bag.length + 1), 0, tile);
}
