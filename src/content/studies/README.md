# Adding a Bible study

Each study is one file in `entries/`. The file makes the card on `/studies`, the study's own page and its PDF.

1. Copy `entries/sample-study.ts` to `entries/your-study-name.ts`. Set `slug` to the same name, and `status` to `'coming'` while it is in progress.
2. Write the sections. Each one has a `kind`, which prints a label above it:
   - `text`: what the text says
   - `history`: history, maps and books outside the Bible
   - `readings`: how it has been read
   - `view`: Daniel's own view
   - `questions`: questions for the reader
3. Put Scripture only in `verse` blocks, word for word from the NKJV with the reference. Put quotes from any other book in `source-quote` blocks.
4. Make the PDF: `python3 scripts/study_pdf.py your-study-name`. It lands in `public/studies/your-study-name/`.
5. List it under `downloads`, along with any other files for the study (maps, slides, notes) placed in the same folder.
6. Run `node scripts/study-check.mjs your-study-name`. It confirms that the files exist and that the study is inside the NKJV limits.
7. Change `status` to `'published'` and open a pull request.

## NKJV limits

The publisher lets anyone quote the NKJV without written permission when all of these hold: no more than 500 verses, Scripture is no more than 25% of the text, no more than half of any one book of the Bible, the credit line is shown, and the work is not a commentary or Bible reference work. The pages and PDFs show the credit line on their own.

A verse-by-verse study could count as a commentary. Ask the publisher when a study leans that way or passes a limit: https://www.harpercollinschristian.com/sales-and-rights/permissions/ (read December 30, 2026).
