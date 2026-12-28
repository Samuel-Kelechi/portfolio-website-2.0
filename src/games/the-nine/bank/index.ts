// Easy Teasy's full question bank: every category file, combined. Add a new
// category file here (and to `categories` in ../types.ts) to include it.
import type { Teaser } from '../types';
import { lateral } from './lateral';
import { logic } from './logic';
import { numbers } from './numbers';
import { patterns } from './patterns';
import { wordplay } from './wordplay';

export const bank: Teaser[] = [...logic, ...patterns, ...wordplay, ...numbers, ...lateral];
