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
// Titles, references and source lists are left out of the total on purpose:
// counting only the study's own prose keeps the Scripture share honest.
let total = 0;
let scripture = 0;
let verses = 0;

function count(block) {
  if (typeof block === 'string') {
    total += words(block);
    return;
  }
  switch (block.type) {
    case 'verse':
      total += words(block.text);
      scripture += words(block.text);
      verses += block.verses;
      break;
    case 'source-quote':
      total += words(block.text);
      break;
    case 'list':
      block.items.forEach(count);
      break;
    case 'image':
      total += words(block.caption ?? '');
      break;
    case 'entries':
      block.items.forEach((item) => count(`${item.name} ${item.text}`));
      break;
    case 'comparison':
      block.sides.forEach((side) => count(side.text));
      break;
    case 'group':
      block.blocks.forEach(count);
      break;
    case 'references':
      break;
    default:
      throw new Error(`study-check.mjs does not know the block type "${block.type}"`);
  }
}
study.sections.forEach((section) => section.blocks.forEach(count));

const problems = [];
if (study.slug !== slug) problems.push(`slug is "${study.slug}" but the file is ${slug}.ts`);
if (study.status === 'published' && study.sections.length === 0) {
  problems.push('status is "published" but there are no sections');
}
for (const section of study.sections) {
  if (study.status === 'published' && section.blocks.length === 0) {
    problems.push(`"${section.heading}" is still empty`);
  }
}
if (verses > MAX_VERSES) problems.push(`${verses} verses quoted; the limit is ${MAX_VERSES}`);
if (total > 0 && scripture / total > MAX_SHARE) {
  problems.push(
    `NKJV text is ${Math.round((scripture / total) * 100)}% of the study; the limit is ${MAX_SHARE * 100}%`
  );
}
// The site answers a missing file with its home page, so a bad path would
// hand readers a broken file without any error.
if (flag !== '--json') {
  const files = study.downloads.map((download) => download.file);
  if (study.explore) files.push(`${study.explore.href}index.html`, study.explore.poster);
  for (const file of files) {
    if (!existsSync(fileURLToPath(new URL(`public${file}`, root)))) {
      problems.push(`file is missing: public${file}`);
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
