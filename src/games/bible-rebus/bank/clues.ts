// Shorthand for writing clue elements in the bank files. See Clue in ../types.ts.
import type { IconName } from '../icons';
import type { Clue, PictureColor } from '../types';

/** A picture. */
export const pic = (icon: IconName, label: string, options: { count?: number; size?: 'small' | 'large'; color?: PictureColor } = {}): Clue => ({
	kind: 'picture',
	icon,
	label,
	...options,
});

/** Letters or words. */
export const txt = (
	text: string,
	options: { struck?: number[]; missing?: number[]; count?: number; tone?: 'red'; label?: string } = {},
): Clue => ({ kind: 'text', text, ...options });

/** Letters `from` to `to` (inclusive), for crossing out a run of letters. */
export const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const plus: Clue = { kind: 'op', op: '+' };
export const minus: Clue = { kind: 'op', op: '−' };
export const becomes: Clue = { kind: 'op', op: '→' };
export const and: Clue = { kind: 'op', op: '&' };
export const versus: Clue = { kind: 'op', op: 'vs' };
