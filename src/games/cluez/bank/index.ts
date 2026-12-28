// Cluez's full question bank: every subject file, combined. Add a new
// subject file here (and to `subjects` in ../types.ts) to include it.
import type { Clue } from '../types';
import { animals } from './animals';
import { body } from './body';
import { everyday } from './everyday';
import { nature } from './nature';
import { objects } from './objects';
import { science } from './science';
import { space } from './space';

export const bank: Clue[] = [...animals, ...body, ...space, ...nature, ...science, ...objects, ...everyday];
