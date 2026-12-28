import type { Teaser } from '../types';

export const logic: Teaser[] = [
	{
		id: 'logic-001',
		category: 'logic',
		difficulty: 'easy',
		question: 'Ada is taller than Ben. Ben is taller than Cy. Cy is taller than Dee. Who is the second shortest?',
		options: ['Ada', 'Ben', 'Cy', 'Dee'],
		answer: 2,
		explanation: 'From tallest to shortest the order is Ada, Ben, Cy, Dee. Dee is the shortest, so Cy is second shortest.',
	},
	{
		id: 'logic-002',
		category: 'logic',
		difficulty: 'easy',
		question: 'Every tile in a box is either red or blue. All the red tiles are square. Tile 7 is not square. What colour is tile 7?',
		options: ['Red', 'Blue', 'It could be either'],
		answer: 1,
		explanation: 'If tile 7 were red, it would have to be square. It isn’t square, so it can’t be red. It must be blue.',
	},
	{
		id: 'logic-003',
		category: 'logic',
		difficulty: 'medium',
		question:
			'On an island, knights always tell the truth and knaves always lie. Mo says: “Pat and I are both knaves.” What are Mo and Pat?',
		options: ['Both knights', 'Both knaves', 'Mo is a knight, Pat is a knave', 'Mo is a knave, Pat is a knight'],
		answer: 3,
		explanation:
			'A knight could never call himself a knave, so Mo is a knave and his statement is false. So they aren’t both knaves, which makes Pat a knight.',
	},
	{
		id: 'logic-004',
		category: 'logic',
		difficulty: 'easy',
		question:
			'A drawer holds 6 black socks and 6 grey socks, all loose. In the dark, how many socks must you take out to be sure of a matching pair?',
		options: ['2', '3', '7', '12'],
		answer: 1,
		explanation: 'With only two colours, any three socks must include two of the same colour.',
	},
	{
		id: 'logic-005',
		category: 'logic',
		difficulty: 'medium',
		question: 'If 5 printers take 5 minutes to print 5 posters, how long do 50 printers take to print 50 posters?',
		options: ['50 minutes', '10 minutes', '5 minutes', '1 minute'],
		answer: 2,
		explanation: 'Each printer makes one poster in 5 minutes. Fifty printers working at once make fifty posters in the same 5 minutes.',
	},
	{
		id: 'logic-006',
		category: 'logic',
		difficulty: 'medium',
		question:
			'Four friends sit in a row. Bisi sits at the far left. Kemi isn’t at either end. Tolu sits immediately to Kemi’s right. Femi isn’t next to Bisi. Where does Femi sit?',
		options: ['Far left', 'Second from the left', 'Second from the right', 'Far right'],
		answer: 3,
		explanation:
			'Femi can’t take seat 2 (next to Bisi), so Kemi does, with Tolu in seat 3. That leaves seat 4, the far right, for Femi.',
	},
	{
		id: 'logic-007',
		category: 'logic',
		difficulty: 'medium',
		question: 'Rule: “If it rains, the match is cancelled.” The match was not cancelled. What can you conclude?',
		options: ['It rained', 'It did not rain', 'Nothing about the rain', 'The match was moved indoors'],
		answer: 1,
		explanation: 'Rain always leads to a cancellation. There was no cancellation, so there can’t have been rain.',
	},
	{
		id: 'logic-008',
		category: 'logic',
		difficulty: 'easy',
		question: 'Today is Thursday. What day is three days after the day before yesterday?',
		options: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
		answer: 2,
		explanation: 'The day before yesterday was Tuesday. Three days after Tuesday is Friday.',
	},
	{
		id: 'logic-009',
		category: 'logic',
		difficulty: 'easy',
		question: 'In a queue, Ola is 4th from the front and 6th from the back. How many people are in the queue?',
		options: ['9', '10', '11', '8'],
		answer: 0,
		explanation: 'There are 3 people ahead of Ola and 5 behind: 3 + 1 + 5 = 9.',
	},
	{
		id: 'logic-010',
		category: 'logic',
		difficulty: 'hard',
		question:
			'There’s one key, in either a blue box or a red box. Exactly one of these statements is true. A: “The key is in the blue box.” B: “The key is not in the red box.” C: “The key is not in the blue box.” Where is the key?',
		options: ['The blue box', 'The red box', 'Neither box', 'You can’t tell'],
		answer: 1,
		explanation:
			'A and C contradict each other, so exactly one of them is true. B must then be false, which means the key is in the red box. Check: only C is true.',
	},
	{
		id: 'logic-011',
		category: 'logic',
		difficulty: 'medium',
		question: 'All bloops are razzies. Some razzies are lazzies. Which of these must be true?',
		options: ['All bloops are lazzies', 'Some bloops are lazzies', 'No bloops are lazzies', 'None of these must be true'],
		answer: 3,
		explanation:
			'The razzies that are lazzies might not include any bloops, or might include all of them. Nothing about bloops and lazzies is certain.',
	},
	{
		id: 'logic-012',
		category: 'logic',
		difficulty: 'medium',
		question:
			'Five books stand in a row. Yellow is at the far left. Red is somewhere left of Green, and Blue is somewhere right of Green. White sits directly between Red and Green. Which book is in the middle?',
		options: ['Red', 'White', 'Green', 'Blue'],
		answer: 1,
		explanation: 'Red, White and Green must be together in that order, with Blue after them: Yellow, Red, White, Green, Blue.',
	},
];
