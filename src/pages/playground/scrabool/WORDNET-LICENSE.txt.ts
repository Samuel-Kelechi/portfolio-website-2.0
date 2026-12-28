// /playground/scrabool/WORDNET-LICENSE.txt: the WordNet license, which must
// travel with the definitions served beside it.
import type { APIRoute } from 'astro';
import license from '../../../games/scrabool/dictionary/WORDNET-LICENSE.txt?raw';

export const GET: APIRoute = () => new Response(license, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
