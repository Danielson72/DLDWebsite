import type { Study } from '../types';

/**
 * Layout sample. It shows every kind of block a study can use, and it only
 * appears on previews. Copy this file to start a new study.
 */
const study: Study = {
  slug: 'sample-study',
  status: 'sample',
  title: 'Sample Study',
  question: 'The question the study asks goes here, in one line.',
  summary: 'Placeholder text that shows the layout. This card never appears on the live site.',
  order: 90,
  updated: '2026-12-30',
  explore: {
    label: 'Open the 3D model (sample button)',
    href: '/studies/sample-study',
    description: 'A study can link to something to explore, like the flat earth model.',
  },
  sections: [
    {
      kind: 'text',
      heading: 'The passage',
      blocks: [
        'Start with the passage itself. Verses are set apart like this one, word for word, with the reference.',
        {
          type: 'verse',
          text: 'These were more fair-minded than those in Thessalonica, in that they received the word with all readiness, and searched the Scriptures daily to find out whether these things were so.',
          reference: 'Acts 17:11',
          verses: 1,
        },
        'Then a few sentences on the setting: who is speaking, to whom, and what comes before and after.',
      ],
    },
    {
      kind: 'history',
      heading: 'Maps, history and other books',
      blocks: [
        'Quotes from outside the Bible look different from Scripture, so nobody mixes the two up.',
        {
          type: 'source-quote',
          text: '[A quote from an ancient book or a map goes here.]',
          source: '[Book, chapter, translator and year]',
        },
      ],
    },
    {
      kind: 'readings',
      heading: 'The main readings',
      blocks: [
        'Lay out each reading fairly, including the ones the study ends up disagreeing with.',
        {
          type: 'list',
          items: [
            'First reading: what it says and the best reason for it.',
            'Second reading: what it says and the best reason for it.',
          ],
        },
      ],
    },
    {
      kind: 'view',
      heading: 'Where I land',
      blocks: ['Daniel’s own view goes here, marked as his view, with the reasons behind it.'],
    },
    {
      kind: 'questions',
      heading: 'Questions to take with you',
      blocks: [
        {
          type: 'list',
          items: ['A question for personal study.', 'A question for a group to talk through.'],
        },
      ],
    },
  ],
  downloads: [
    {
      label: 'Full study',
      file: '/studies/sample-study/sample-study.pdf',
      detail: 'PDF',
    },
  ],
  sources: ['[Each book, article, manuscript or map used in the study is listed here.]'],
};

export default study;
