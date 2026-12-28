// /playground/scrabool/words.txt: the words Scrabool accepts, built from the
// dictionary in src/games/scrabool/dictionary/ (format in its README).
import type { APIRoute } from 'astro';
import { buildLexicon, wordListFile } from '../../../games/scrabool/dictionary';

export const GET: APIRoute = () =>
	new Response(wordListFile(buildLexicon()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
