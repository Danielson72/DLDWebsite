# Adding a Bible study

Each study is one file in `entries/`. The file makes the card on `/studies`, the study's own page and its PDF.

1. Copy `template.ts` to `entries/your-study-name.ts` and set `slug` to the same name.
2. Set `status`:
   - `coming`: a "Coming soon" card, with no page yet
   - `draft`: the whole study on preview links, and a "Coming soon" card on the live site
   - `published`: live for everyone
3. Write the sections. Each one has a `kind`, which prints a label above it:
   - `text`: what the text says
   - `history`: history, maps and books outside the Bible
   - `readings`: how it has been read
   - `evidence`: what supports a claim and what counts against it
   - `view`: Daniel's own view, in his own words (leave `blocks` empty until he writes it)
   - `questions`: questions for the reader
4. Put Scripture only in `verse` blocks, word for word from the NKJV with the reference. Put quotes from any other book in `source-quote` blocks. `types.ts` lists every kind of block.
5. Make the PDF: `python3 scripts/study_pdf.py your-study-name`. It lands in `public/studies/your-study-name/`. Make it again after every change to the text.
6. List it under `downloads`, along with any other files for the study (maps, slides, notes) placed in the same folder.
7. Run `node scripts/study-check.mjs your-study-name`. It confirms that the files exist and that the study is inside the NKJV limits.
8. Change `status` to `'published'` and open a pull request.

A study can also open an interactive page, set in `explore`. The flat earth model in `public/studies/flat-earth/model/` is one. It is plain JavaScript with its own copy of the text (`data.js` and `verses.js`), so a wording change in the study has to be made there too.

## NKJV limits

The publisher lets anyone quote the NKJV without written permission when all of these hold: no more than 500 verses, Scripture is no more than 25% of the text, no more than half of any one book of the Bible, the credit line is shown, and the work is not a commentary or Bible reference work. The pages and PDFs show the credit line on their own.

To stay under 25%, list some passages in a `references` block, which links to them without quoting them.

A verse-by-verse study could count as a commentary. Ask the publisher when a study leans that way or passes a limit: https://www.harpercollinschristian.com/sales-and-rights/permissions/ (read December 30, 2026).
