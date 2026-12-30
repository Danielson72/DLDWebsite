import type { Study } from './types';

/** Starting point for a new study. Copy it to ./entries and rename it. Not shown anywhere itself. */
const study: Study = {
  slug: 'my-study',
  status: 'draft',
  title: 'The title',
  question: 'The question the study asks, in one line.',
  summary: 'One or two sentences for the card.',
  order: 50,
  sections: [
    {
      kind: 'text',
      heading: 'The passage',
      blocks: [
        'A sentence or two on the setting.',
        {
          type: 'verse',
          text: 'Test all things; hold fast what is good.',
          reference: '1 Thessalonians 5:21',
          verses: 1,
        },
      ],
    },
    {
      kind: 'history',
      heading: 'History and other books',
      blocks: [
        {
          type: 'source-quote',
          text: 'A quote from outside the Bible.',
          source: 'Book, chapter, translator and year',
        },
      ],
    },
    {
      kind: 'readings',
      heading: 'The main readings',
      blocks: [
        {
          type: 'comparison',
          sides: [
            { name: 'First reading', text: 'What it says and the best reason for it.' },
            { name: 'Second reading', text: 'What it says and the best reason for it.' },
          ],
        },
      ],
    },
    { kind: 'view', heading: 'Where I land', blocks: [] },
  ],
  downloads: [],
  sources: [],
};

export default study;
