// "Away from career" gallery: the photos shown in the homepage's
// #away-from-career part (src/components/AwayFromCareer.astro).
//
// Each caption is the title the user gave the original file on their Desktop,
// with only its formatting cleaned up (the extension dropped, the first word
// capitalized, and "Manchester United" written as the club's name). Alt text
// describes only what the photo shows. Don't add personal details or captions
// the user hasn't given.
//
// To add a photo: put it in public/images/away/ with a lowercase, hyphenated
// filename, then add an entry here with its pixel size (width and height), so
// the page can keep space for it before it loads. To remove one, delete its
// entry and its file.
//
// The order is the reading order. The gallery fills its columns top to bottom,
// one column at a time, so this order also balances the column heights: on wide
// screens the photos fall into three columns of three. Check the layout after
// reordering, adding, or removing photos.

export interface AwayPhoto {
	/** Path under public/. */
	src: string;
	/** The photo's size in pixels. */
	width: number;
	height: number;
	/** Shown under the photo: the user's own title for it. */
	caption: string;
	/** What the photo shows, for people who can't see it. */
	alt: string;
	/** The original filename on the user's Desktop, for reference. */
	original: string;
}

export const awayPhotos: AwayPhoto[] = [
	{
		src: '/images/away/fitness-enthusiast.jpeg',
		width: 768,
		height: 1285,
		caption: 'Fitness enthusiast',
		alt: 'Looking down at a gym floor: a weight bench, an adjustable dumbbell, and a pair of white sneakers.',
		original: 'Fitness enthusiast.jpeg',
	},
	{
		src: '/images/away/gamer-and-reader.jpeg',
		width: 1600,
		height: 1200,
		caption: 'Gamer and reader',
		alt: 'Two PlayStation 5 controllers, one white and one red, on a glass table beside three Austin Kleon books: Show Your Work!, Keep Going, and Steal Like an Artist.',
		original: 'Gamer and reader.jpeg',
	},
	{
		src: '/images/away/food-lover.jpeg',
		width: 960,
		height: 1280,
		caption: 'Food lover',
		alt: 'A black plate of fried rice with mixed vegetables and coleslaw, with a gold spoon, held up over a light floor.',
		original: 'Food lover.jpeg',
	},
	{
		src: '/images/away/manchester-united-for-life.png',
		width: 1152,
		height: 2048,
		caption: 'Manchester United for life',
		alt: 'A Manchester United wallpaper with the club crest, two players in red kits, and the words “Born United, Live United, Die United”.',
		original: 'Manchester united for life.png',
	},
	{
		src: '/images/away/pet-lover.jpeg',
		width: 1600,
		height: 1280,
		caption: 'Pet lover',
		alt: 'Close-up of a fawn dog with a black muzzle and a brown collar, held by a person in a grey top.',
		original: 'Pet lover.jpeg',
	},
	{
		src: '/images/away/the-snookers-guy.jpeg',
		width: 736,
		height: 981,
		caption: 'The snookers guy',
		alt: 'An arm in a white sleeve, wearing a watch, lining up a cue on a green table with numbered balls.',
		original: 'The snookers guy.jpeg',
	},
	{
		src: '/images/away/tennis-player.jpeg',
		width: 1920,
		height: 2560,
		caption: 'Tennis player',
		alt: 'A blue tennis court seen from courtside, with a green umbrella, an umpire’s chair, and players at the net.',
		original: 'Tennis player.jpeg',
	},
	{
		src: '/images/away/the-poet.jpeg',
		width: 1080,
		height: 1080,
		caption: 'The poet',
		alt: 'A poem card over a photo looking up between dark buildings. It reads: “JUST WITHIN. (Read from top to bottom.) You’re not concerned at all / So don’t try to convince me that / You’re a god who cares about all / Because at the end of the day / You’ll hate yourself in every single way / And don’t deceive yourself by saying / There’s love and beauty that covers you / So as a matter of fact remind yourself / That you’re ‘horror’ personified / And no retort(s) can make you believe / You still deserve the attention / Because in the midst of this / You’re not the best at showing concern / And you can’t believe that / Light does exist within you / Because whenever the die is cast, / Are you the devil they say you are? (Read from bottom to top.) © Samuel Kelechi.” It carries the YourQuote.in logo.',
		original: 'The poet.jpeg',
	},
	{
		src: '/images/away/un-nerdy-nerd.jpeg',
		width: 1920,
		height: 2560,
		caption: 'Un-nerdy nerd',
		alt: 'A pair of glasses resting on a grey lens cloth printed with “Motivation is what gets you started!”',
		original: 'Un-nerdy nerd.jpeg',
	},
];
