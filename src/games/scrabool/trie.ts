// A compact letter tree (trie) of the words the computer may play, so it can
// search the board letter by letter instead of trying ~100,000 words in turn.
// Nodes live in typed arrays: each has a letter (0–25), its first child, its
// next sibling, and whether a word ends there. About 4 MB for the full list.

export class Trie {
	readonly letter: Uint8Array;
	readonly child: Int32Array;
	readonly sibling: Int32Array;
	readonly end: Uint8Array;
	size = 1;

	/** `words` in capitals A–Z, sorted (sorting makes each new child the last sibling). */
	constructor(words: readonly string[]) {
		const capacity = words.reduce((n, w) => n + w.length, 1);
		this.letter = new Uint8Array(capacity);
		this.child = new Int32Array(capacity).fill(-1);
		this.sibling = new Int32Array(capacity).fill(-1);
		this.end = new Uint8Array(capacity);
		const lastChild = new Int32Array(capacity).fill(-1);
		for (const word of words) {
			let node = 0;
			for (let i = 0; i < word.length; i++) {
				const code = word.charCodeAt(i) - 65;
				let next = this.next(node, code);
				if (next < 0) {
					next = this.size++;
					this.letter[next] = code;
					if (lastChild[node] < 0) this.child[node] = next;
					else this.sibling[lastChild[node]] = next;
					lastChild[node] = next;
				}
				node = next;
			}
			this.end[node] = 1;
		}
	}

	/** The child of `node` for letter `code` (0–25), or -1. */
	next(node: number, code: number): number {
		for (let c = this.child[node]; c >= 0; c = this.sibling[c]) {
			if (this.letter[c] === code) return c;
			if (this.letter[c] > code) return -1;
		}
		return -1;
	}

	has(word: string): boolean {
		let node = 0;
		for (let i = 0; i < word.length && node >= 0; i++) node = this.next(node, word.charCodeAt(i) - 65);
		return node >= 0 && this.end[node] === 1;
	}
}
