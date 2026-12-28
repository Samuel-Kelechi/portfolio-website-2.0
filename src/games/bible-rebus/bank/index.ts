// Bible Rebus's full puzzle bank: every category file, combined. Add a new
// category file here (and to `categories` in ../types.ts) to include it.
import type { Puzzle } from '../types';
import { books } from './books';
import { events } from './events';
import { other } from './other';
import { people } from './people';
import { places } from './places';

export const bank: Puzzle[] = [...books, ...people, ...places, ...events, ...other];
