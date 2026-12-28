# Word list

`enable1.txt` is the ENABLE word list (Enhanced North American Benchmark Lexicon), which is in the public domain. It has 172,823 lowercase words, one per line, including plurals, verb forms and common British spellings.

- Source: https://raw.githubusercontent.com/dolph/dictionary/master/enable1.txt
- Downloaded: 2026-12-23
- SHA-256: `3f16130220645692ed49c7134e24a18504c2ca55b3c012f7290e3e77c63b1a89`

Two games use it:

- **Word Craft** reads it only when the site builds (`src/components/games/WordCraft.astro`). Its visitors don't download it: the page carries only the words that can be made from the base words in `../../word-craft/bank.ts`.
- **Scrabool** accepts every word of 2–15 letters on it. The build serves the list to the game as `/playground/scrabool/words.txt` (see `../../scrabool/dictionary/README.md`).

To accept or reject a word in both games, edit this file (one lowercase word per line) and rebuild. To add a word to Scrabool only, add it with its definition to Scrabool's dictionary instead.
