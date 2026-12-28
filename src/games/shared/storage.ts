// Small helpers shared by Playground games: storage that never throws (private
// browsing, full quota, or storage switched off all fall back to memory) and
// fair random numbers.

const memory = new Map<string, string>();

function area(kind: 'local' | 'session'): Storage | null {
	try {
		const store = kind === 'local' ? window.localStorage : window.sessionStorage;
		const probe = '__playground_probe__';
		store.setItem(probe, probe);
		store.removeItem(probe);
		return store;
	} catch {
		return null;
	}
}

export function readJSON<T>(kind: 'local' | 'session', key: string): T | null {
	try {
		const raw = area(kind)?.getItem(key) ?? memory.get(`${kind}:${key}`) ?? null;
		return raw === null ? null : (JSON.parse(raw) as T);
	} catch {
		return null;
	}
}

export function writeJSON(kind: 'local' | 'session', key: string, value: unknown): void {
	const raw = JSON.stringify(value);
	try {
		const store = area(kind);
		if (store) {
			store.setItem(key, raw);
			return;
		}
	} catch {
		// Fall through to memory.
	}
	memory.set(`${kind}:${key}`, raw);
}

export function removeKey(kind: 'local' | 'session', key: string): void {
	memory.delete(`${kind}:${key}`);
	try {
		area(kind)?.removeItem(key);
	} catch {
		// Nothing to remove.
	}
}

/** A random integer from 0 to max - 1. */
export function randomInt(max: number): number {
	if (max <= 1) return 0;
	if (globalThis.crypto?.getRandomValues) {
		const limit = Math.floor(0x100000000 / max) * max;
		const buffer = new Uint32Array(1);
		do globalThis.crypto.getRandomValues(buffer);
		while (buffer[0] >= limit);
		return buffer[0] % max;
	}
	return Math.floor(Math.random() * max);
}

/** A shuffled copy (Fisher–Yates). */
export function shuffle<T>(items: readonly T[]): T[] {
	const copy = [...items];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = randomInt(i + 1);
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

/** "08:05" from milliseconds, rounded up so the clock never shows 00:00 early. */
export function formatCountdown(ms: number): string {
	const total = Math.max(0, Math.ceil(ms / 1000));
	const minutes = Math.floor(total / 60);
	const seconds = total % 60;
	return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
