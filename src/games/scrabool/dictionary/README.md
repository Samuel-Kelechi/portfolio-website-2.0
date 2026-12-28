# Scrabool dictionary

What Scrabool accepts as a word, and the definitions it shows after each play. The data is kept here, apart from the game's interface (`src/components/games/Scrabool.astro`), and checked by `index.ts` every time the site builds.

## Sources

- **Word list:** ENABLE (public domain), shared with Word Craft at `src/games/shared/words/enable1.txt` (source and checksum in its README). Every word of 2–15 letters on it is valid: 168,551 words.
- **Definitions:** Princeton WordNet 3.1 (`wn3.1.dict.tar.gz` from https://wordnetcode.princeton.edu/, downloaded 2026-12-28). WordNet 3.1 Copyright 2011 by Princeton University. All rights reserved. The license, which has to travel with any copy of the data, is in `WORDNET-LICENSE.txt` and is served at `/playground/scrabool/WORDNET-LICENSE.txt`. The game also credits WordNet on the page.

## definitions/

One file per first letter (`a.tsv` … `z.tsv`). Lines starting with `#` are comments. Each row has tab-separated columns:

| Column | |
|---|---|
| word | lowercase a–z, 2–15 letters |
| part of speech | `noun`, `verb`, `adjective` or `adverb` |
| base word | the word itself, or the word it's a form of (`cats` → `cat`, `ran` → `run`) |
| definition | WordNet's gloss for the first (most common) sense, up to its examples. Empty for a form defined on its base word's row. |
| flags | optional: `offensive` |

The files were generated from WordNet, with nothing written by hand:

- **Headwords** (54,370): ENABLE words that are WordNet entries. Where a word has entries in more than one part of speech, the one WordNet marks as most used is chosen.
- **Forms** (49,480): ENABLE words that aren't entries but are inflections of one, found the way WordNet's own lookup finds them: its exception lists (`geese` → `goose`), then its suffix rules (`-s`, `-es`, `-ies`, `-ed`, `-ing`, `-er`, `-est`, …), plus a doubled consonant (`jotted` → `jot`), always checked against WordNet's index for that part of speech. Most (44,101) point at their base word's row; the rest carry their own copy of the base word's definition, where the base word's row has a different part of speech or isn't in the list. These are rule-based matches, so a few point at the wrong base (`chined` → `chin`).
- **Offensive:** a word is flagged when WordNet marks any of its senses as an ethnic slur, derogatory or obscene, or the definition says so ("offensive term", "(sometimes offensive)", "vulgar", "disparaging"). 448 rows. This is cautious: a few everyday words with one such sense (`base`, `fairy`) are flagged too. The flag only keeps a word out of the computer's vocabulary; the visitor can still play it, and its definition still shows.

103,850 words have a definition. The other 64,701 valid words (mostly function words such as `the` and `of`, older spellings and rare forms) show their score and "Definition unavailable."

## What the game downloads

The endpoints in `src/pages/playground/scrabool/` build these from the data above:

- `words.txt`: every valid word, lowercase, one a line. First the words the computer may play (those with a definition and no `offensive` flag: 103,402), then a blank line, then the words only the visitor may play. About 1.7 MB (460 KB compressed), loaded once when the page opens.
- `definitions/<letter>.tsv`: each letter's file as written here, loaded the first time a word starting with that letter is played.

## Changing it

- **Edit a definition:** change its row. Forms pointing at it follow.
- **Add a word:** add a row to its letter's file, with a definition you can source, or pointing at a base word's row. Any word with a row is valid, even if ENABLE doesn't have it.
- **Remove a word from both games:** delete it from `enable1.txt` (and its row here, if it has one).
- **Keep a word from the computer:** add the `offensive` flag.

`buildLexicon()` in `index.ts` fails the build on a malformed row, a word in the wrong file, a duplicate, an unknown part of speech or flag, a form whose base has no definition row (or a different part of speech), or fewer than 100,000 valid or 50,000 defined words.
