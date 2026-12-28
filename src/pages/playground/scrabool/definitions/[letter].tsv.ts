// /playground/scrabool/definitions/<letter>.tsv: one letter's definitions,
// checked by buildLexicon and served as written. The game fetches a letter's
// file the first time a word starting with it is played.
import type { APIRoute, GetStaticPaths } from 'astro';
import { buildLexicon } from '../../../../games/scrabool/dictionary';

export const getStaticPaths = (() =>
	Object.keys(buildLexicon().definitionFiles).map((letter) => ({ params: { letter } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
	new Response(buildLexicon().definitionFiles[params.letter!], {
		headers: { 'Content-Type': 'text/tab-separated-values; charset=utf-8' },
	});
