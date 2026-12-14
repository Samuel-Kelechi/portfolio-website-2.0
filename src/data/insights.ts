/**
 * Rotating hero insights: short facts and quotes shown below the hero buttons.
 *
 * Every entry keeps the URL it was checked against (2026-12-12). `source` is the
 * page that states the fact or quote; `original` names the primary publication
 * when `source` is a secondary record of it. Sources are not shown on the page.
 * Add only entries you can check against a source. Keep wording verbatim.
 */

export interface Fact {
	text: string;
	source: string;
}

export interface Quote {
	text: string;
	speaker: string;
	source: string;
	original?: string;
}

export const facts: Fact[] = [
	{
		text: 'WCAG AA asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.',
		source: 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html',
	},
	{
		text: 'In Jakob Nielsen’s model, a first usability test with five users finds about 85% of the problems.',
		source: 'https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/',
	},
	{
		text: 'Fitts’s law, published by Paul Fitts in 1954: the time to reach a target depends on its size and distance.',
		source: 'https://www.nngroup.com/articles/fitts-law/',
	},
	{
		text: 'HTTP status 418, “I’m a teapot”, comes from an April Fools’ RFC published on 1 April 1998.',
		source: 'https://www.rfc-editor.org/rfc/rfc2324',
	},
	{
		text: 'Håkon Wium Lie published the first draft of the Cascading HTML Style Sheets proposal in 1994.',
		source: 'https://www.w3.org/Style/CSS20/history.html',
	},
	{
		text: 'About 0.1 second is the limit for a response to feel instantaneous to the user.',
		source: 'https://www.nngroup.com/articles/response-times-3-important-limits/',
	},
	{
		text: 'Lorem Ipsum comes from Cicero’s “de Finibus Bonorum et Malorum”, written in 45 BC.',
		source: 'https://www.lipsum.com/',
	},
	{
		text: 'Tim Berners-Lee wrote “Information Management: A Proposal”, the start of the web, in March 1989.',
		source: 'https://www.w3.org/History/1989/proposal.html',
	},
	{
		text: 'Jakob Nielsen first developed his usability heuristics with Rolf Molich in 1990.',
		source: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
	},
	{
		text: 'The WHO estimates 1.3 billion people, about 1 in 6, experience significant disability.',
		source: 'https://www.who.int/news-room/fact-sheets/detail/disability-and-health',
	},
	{
		text: 'In a 1997 Nielsen study, 79% of test users scanned new pages; only 16% read word by word.',
		source: 'https://www.nngroup.com/articles/how-users-read-on-the-web/',
	},
];

export const quotes: Quote[] = [
	{
		text: 'Good design is as little design as possible.',
		speaker: 'Dieter Rams',
		source: 'https://www.vitsoe.com/us/about/good-design',
	},
	{
		text: 'Talk is cheap. Show me the code.',
		speaker: 'Linus Torvalds',
		source: 'https://en.wikiquote.org/wiki/Linus_Torvalds',
		original: 'linux-kernel mailing list, 25 August 2000: https://lkml.org/lkml/2000/8/25/132',
	},
	{
		text: 'Users spend most of their time on other sites.',
		speaker: 'Jakob Nielsen',
		source: 'https://www.nngroup.com/articles/end-of-web-design/',
	},
	{
		text: 'There are only two hard things in Computer Science: cache invalidation and naming things.',
		speaker: 'Phil Karlton',
		source: 'https://martinfowler.com/bliki/TwoHardThings.html',
	},
	{
		text: 'The best way to predict the future is to invent it.',
		speaker: 'Alan Kay',
		source: 'https://en.wikiquote.org/wiki/Alan_Kay',
		original: 'https://quoteinvestigator.com/2012/09/27/invent-the-future/',
	},
	{
		text: 'Programs must be written for people to read, and only incidentally for machines to execute.',
		speaker: 'Harold Abelson & Gerald Jay Sussman',
		source:
			'https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/full-text/book/book-Z-H-7.html',
		original: 'Structure and Interpretation of Computer Programs, preface to the first edition',
	},
	{
		text: 'Adding manpower to a late software project makes it later.',
		speaker: 'Fred Brooks',
		source: 'https://en.wikipedia.org/wiki/Brooks%27s_law',
		original: 'The Mythical Man-Month, 1975',
	},
	{
		text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
		speaker: 'Martin Fowler',
		source: 'https://en.wikiquote.org/wiki/Martin_Fowler',
		original: 'Refactoring: Improving the Design of Existing Code, 1999, p. 15',
	},
	{
		text: 'Premature optimization is the root of all evil (or at least most of it) in programming.',
		speaker: 'Donald Knuth',
		source: 'https://en.wikiquote.org/wiki/Donald_Knuth',
		original: 'Computer Programming as an Art, Communications of the ACM 17(12), 1974, p. 671',
	},
];

/**
 * Facts and quotes alternate, starting with a fact. The shorter list wraps, so
 * with 11 facts and 9 quotes the rotation has 22 entries (about 9 minutes at
 * 25 seconds each) before it starts again.
 */
export type Insight = ({ kind: 'fact' } & Fact) | ({ kind: 'quote' } & Quote);

export function buildRotation(): Insight[] {
	const length = Math.max(facts.length, quotes.length) * 2;
	const items: Insight[] = [];
	for (let i = 0; i < length / 2; i++) {
		items.push({ kind: 'fact', ...facts[i % facts.length] });
		items.push({ kind: 'quote', ...quotes[i % quotes.length] });
	}
	return items;
}
