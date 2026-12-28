// A Scrabool match: the bag, both racks, the board, scores, turns and
// the end of the match, with no DOM code.
//
// - Each player starts with seven tiles; who goes first is a coin toss.
// - Each turn is a play, an exchange (when the bag has enough tiles), a pass,
//   or a timeout after two minutes, which skips the turn like a pass.
// - After a play the player draws as many tiles as they placed (up to seven).
// - The match ends when the bag is empty and a player uses their last tile,
//   or after four passes (or timeouts) in a row: both players passing twice.
// - At the end each player loses the value of the tiles left on their rack;
//   a player who used their last tile gains the opponent's leftover value.

import { CELLS, checkPlay, emptyBoard, type Board, type Placement } from './board';
import { RACK_SIZE, newBag, refill, returnToBag, type Tile } from './tiles';

export type Player = 'you' | 'computer';
export const TURN_MS = 2 * 60 * 1000;
/** Passes or timeouts in a row that end the match (each player passing twice). */
export const PASSES_TO_END = 4;

export const otherPlayer = (p: Player): Player => (p === 'you' ? 'computer' : 'you');

export type TurnRecord =
	| { player: Player; kind: 'play'; words: string[]; wordScores: number[]; score: number; bingo: boolean; cells: number[] }
	| { player: Player; kind: 'exchange'; count: number }
	| { player: Player; kind: 'pass' }
	| { player: Player; kind: 'timeout' };

export interface Ending {
	reason: 'out' | 'passes';
	/** Who used their last tile (reason 'out'). */
	wentOut: Player | null;
	/** Leftover rack value each player lost. */
	leftover: Record<Player, number>;
	winner: Player | 'tie';
}

/** Everything needed to carry on a match exactly where it stopped (see Match.save and Match.restore). */
export interface SavedMatch {
	board: Board;
	bag: Tile[];
	racks: Record<Player, Tile[]>;
	scores: Record<Player, number>;
	turn: Player;
	starter: Player;
	scorelessRun: number;
	exchangesInRow: Record<Player, number>;
	history: TurnRecord[];
}

const isPlayer = (p: unknown): p is Player => p === 'you' || p === 'computer';
const isCount = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 0;

export class Match {
	board: Board = emptyBoard();
	bag: Tile[] = newBag();
	racks: Record<Player, Tile[]> = { you: [], computer: [] };
	scores: Record<Player, number> = { you: 0, computer: 0 };
	turn: Player;
	readonly starter: Player;
	scorelessRun = 0;
	exchangesInRow: Record<Player, number> = { you: 0, computer: 0 };
	history: TurnRecord[] = [];
	ending: Ending | null = null;

	constructor(
		readonly words: ReadonlySet<string>,
		starter: Player = Math.random() < 0.5 ? 'you' : 'computer',
	) {
		this.starter = starter;
		this.turn = starter;
		this.racks.you.push(...refill([], this.bag));
		this.racks.computer.push(...refill([], this.bag));
	}

	get over() {
		return this.ending !== null;
	}

	/** A plain copy of a match in progress, for storage. */
	save(): SavedMatch {
		const { board, bag, racks, scores, turn, starter, scorelessRun, exchangesInRow, history } = this;
		return structuredClone({ board, bag, racks, scores, turn, starter, scorelessRun, exchangesInRow, history });
	}

	/**
	 * Rebuilds a saved match, or returns null if the data isn't a whole,
	 * consistent match in progress: every one of the 100 tiles exactly once,
	 * each with its real letter and value, on the board, a rack or in the bag.
	 */
	static restore(data: unknown, words: ReadonlySet<string>): Match | null {
		try {
			const d = data as SavedMatch;
			if (!d || !Array.isArray(d.board) || d.board.length !== CELLS || !Array.isArray(d.bag) || !Array.isArray(d.history)) return null;
			if (!isPlayer(d.turn) || !isPlayer(d.starter) || !isCount(d.scorelessRun) || d.scorelessRun >= PASSES_TO_END) return null;
			for (const p of ['you', 'computer'] as const) {
				if (!Array.isArray(d.racks?.[p]) || d.racks[p].length > RACK_SIZE) return null;
				if (!Number.isInteger(d.scores?.[p]) || !isCount(d.exchangesInRow?.[p])) return null;
			}
			const real = new Map(newBag().map((t) => [t.id, t]));
			const seen = new Set<number>();
			const check = (t: Tile) => {
				const r = real.get(t?.id);
				if (!r || seen.has(t.id) || r.letter !== t.letter || r.value !== t.value) throw new Error('bad tile');
				seen.add(t.id);
			};
			for (const cell of d.board) {
				if (cell === null) continue;
				check(cell.tile);
				if (!/^[A-Z]$/.test(cell.letter) || (cell.tile.letter && cell.tile.letter !== cell.letter)) return null;
			}
			[...d.bag, ...d.racks.you, ...d.racks.computer].forEach(check);
			if (seen.size !== real.size) return null;
			// A rack only runs short once the bag is empty.
			if (d.bag.length > 0 && (d.racks.you.length < RACK_SIZE || d.racks.computer.length < RACK_SIZE)) return null;

			const match = new Match(words, d.starter);
			Object.assign(match, structuredClone({
				board: d.board,
				bag: d.bag,
				racks: d.racks,
				scores: d.scores,
				turn: d.turn,
				scorelessRun: d.scorelessRun,
				exchangesInRow: d.exchangesInRow,
				history: d.history,
			}));
			return match;
		} catch {
			return null;
		}
	}

	/** Plays tiles from the current player's rack. Throws if the play isn't valid (check it first). */
	play(placements: Placement[]) {
		const player = this.turn;
		const result = checkPlay(this.board, placements, this.words);
		if (!result.ok) throw new Error(result.reason);
		const rack = this.racks[player];
		const ids = new Set(placements.map((p) => p.tile.id));
		if (placements.some((p) => !rack.some((t) => t.id === p.tile.id))) throw new Error('Those tiles aren’t on this rack.');
		for (const p of placements) this.board[p.index] = { tile: p.tile, letter: p.letter };
		this.racks[player] = rack.filter((t) => !ids.has(t.id));
		this.racks[player].push(...refill(this.racks[player], this.bag));
		this.scores[player] += result.score;
		this.scorelessRun = 0;
		this.exchangesInRow[player] = 0;
		const record: TurnRecord = {
			player,
			kind: 'play',
			words: result.words.map((w) => w.word),
			wordScores: result.words.map((w) => w.score),
			score: result.score,
			bingo: result.bingo,
			cells: placements.map((p) => p.index),
		};
		this.history.push(record);
		if (this.bag.length === 0 && this.racks[player].length === 0) this.finish('out', player);
		else this.next();
		return record;
	}

	/** Whether the current player may exchange `count` tiles: the bag must hold at least that many. */
	canExchange(count = 1) {
		return !this.over && count >= 1 && count <= RACK_SIZE && this.bag.length >= count;
	}

	/** Swaps tiles from the current player's rack for new ones from the bag. */
	exchange(tiles: Tile[]) {
		const player = this.turn;
		if (!this.canExchange(tiles.length)) throw new Error('There aren’t enough tiles in the bag to exchange.');
		const ids = new Set(tiles.map((t) => t.id));
		const drawn = this.bag.splice(-tiles.length);
		this.racks[player] = [...this.racks[player].filter((t) => !ids.has(t.id)), ...drawn];
		returnToBag(this.bag, tiles);
		this.scorelessRun = 0;
		this.exchangesInRow[player]++;
		const record: TurnRecord = { player, kind: 'exchange', count: tiles.length };
		this.history.push(record);
		this.next();
		return record;
	}

	/** A pass, or a turn skipped because time ran out. Four in a row end the match. */
	pass(kind: 'pass' | 'timeout' = 'pass') {
		const player = this.turn;
		const record: TurnRecord = { player, kind };
		this.history.push(record);
		this.scorelessRun++;
		if (this.scorelessRun >= PASSES_TO_END) this.finish('passes', null);
		else this.next();
		return record;
	}

	private next() {
		this.turn = otherPlayer(this.turn);
	}

	private finish(reason: Ending['reason'], wentOut: Player | null) {
		const value = (p: Player) => this.racks[p].reduce((sum, t) => sum + t.value, 0);
		const leftover = { you: value('you'), computer: value('computer') };
		this.scores.you -= leftover.you;
		this.scores.computer -= leftover.computer;
		if (wentOut) this.scores[wentOut] += leftover[otherPlayer(wentOut)];
		const { you, computer } = this.scores;
		this.ending = { reason, wentOut, leftover, winner: you === computer ? 'tie' : you > computer ? 'you' : 'computer' };
	}
}
