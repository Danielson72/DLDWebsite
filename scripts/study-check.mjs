/**
 * Checks a study before it goes live, and prints it as JSON for study_pdf.py.
 *
 *   node scripts/study-check.mjs <slug>          check and report
 *   node scripts/study-check.mjs <slug> --json   print the study for the PDF maker
 *
 * Needs Node 22.18 or newer, which reads the .ts study files directly.
 * The Scripture limits are the publisher's rules for quoting the NKJV without
 * written permission: https://www.harpercollinschristian.com/sales-and-rights/permissions/
 */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const MAX_VERSES = 500;
const MAX_SHARE = 0.25;

const [slug, flag] = process.argv.slice(2);
if (!slug) {
  console.error('Usage: node scripts/study-check.mjs <slug> [--json]');
  process.exit(2);
}

const root = new URL('../', import.meta.url);
const entry = new URL(`src/content/studies/entries/${slug}.ts`, root);
if (!existsSync(fileURLToPath(entry))) {
  console.error(`No study file named ${slug}.ts in src/content/studies/entries`);
  process.exit(1);
}
const { default: study } = await import(entry.href);

const words = (text) => text.split(/\s+/).filter(Boolean).length;
let total = words(study.title) + words(study.question) + words(study.sources.join(' '));
let scripture = 0;
let verses = 0;

for (const section of study.sections) {
  total += words(section.heading);
  for (const block of section.blocks) {
    if (typeof block === 'string') total += words(block);
    else if (block.type === 'list') total += words(block.items.join(' '));
    else if (block.type === 'image') total += words(block.caption ?? '');
    else total += words(block.text);
    if (block.type === 'verse') {
      scripture += words(block.text);
      verses += block.verses;
    }
  }
}

const problems = [];
if (study.slug !== slug) problems.push(`slug is "${study.slug}" but the file is ${slug}.ts`);
if (study.status === 'published' && study.sections.length === 0) {
  problems.push('status is "published" but there are no sections');
}
if (verses > MAX_VERSES) problems.push(`${verses} verses quoted; the limit is ${MAX_VERSES}`);
if (total > 0 && scripture / total > MAX_SHARE) {
  problems.push(
    `NKJV text is ${Math.round((scripture / total) * 100)}% of the study; the limit is ${MAX_SHARE * 100}%`
  );
}
// The site answers a missing file with its home page, so a bad path would
// hand readers a broken download without any error.
if (flag !== '--json') {
  for (const { file } of study.downloads) {
    if (!existsSync(fileURLToPath(new URL(`public${file}`, root)))) {
      problems.push(`download is missing: public${file}`);
    }
  }
}

if (problems.length > 0) {
  console.error(`${slug}: fix before publishing\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

if (flag === '--json') {
  console.log(JSON.stringify(study));
} else {
  const share = total > 0 ? Math.round((scripture / total) * 100) : 0;
  console.log(`${slug}: OK. ${verses} NKJV verses quoted, ${share}% of the text.`);
}
