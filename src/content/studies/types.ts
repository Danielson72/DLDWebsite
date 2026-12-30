/**
 * One study = one file in ./entries. The /studies index and each
 * /studies/<slug> page are built from these files, so adding a study never
 * means touching a page component. See ./README.md for the steps.
 */

/** A verse, word for word from the NKJV. `verses` is how many verses it covers. */
export interface VerseBlock {
  type: 'verse';
  text: string;
  /** Reference only, e.g. "Acts 17:11". The page adds "NKJV". */
  reference: string;
  verses: number;
}

/** A quote from outside the Bible: 1 Enoch, a church father, an old map's legend. */
export interface SourceQuoteBlock {
  type: 'source-quote';
  text: string;
  /** Book, chapter, translator and year, so a reader can look it up. */
  source: string;
}

export interface ListBlock {
  type: 'list';
  items: string[];
}

export interface ImageBlock {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
}

/** Verses to look up, without their text. They don't count toward the NKJV limits. */
export interface ReferencesBlock {
  type: 'references';
  label: string;
  /** Full references, e.g. "Daniel 4:10-11". */
  items: string[];
}

/** Named items, such as the parts of a model or the maps in a timeline. */
export interface EntriesBlock {
  type: 'entries';
  items: { name: string; text: string; source?: string }[];
}

/** Two readings of the same verse, side by side. */
export interface ComparisonBlock {
  type: 'comparison';
  sides: [{ name: string; text: string }, { name: string; text: string }];
}

/** Blocks a reader opens with a tap. Long studies stay easy to scan on a phone. */
export interface GroupBlock {
  type: 'group';
  title: string;
  open?: boolean;
  blocks: Exclude<StudyBlock, GroupBlock>[];
}

/** A plain string is a paragraph. */
export type StudyBlock =
  | string
  | VerseBlock
  | SourceQuoteBlock
  | ListBlock
  | ImageBlock
  | ReferencesBlock
  | EntriesBlock
  | ComparisonBlock
  | GroupBlock;

/**
 * What a section is, shown as a small label above its heading. Readers can
 * always tell Scripture from history, and both from Daniel's own view.
 */
export type SectionKind = 'text' | 'history' | 'readings' | 'evidence' | 'view' | 'questions';

export interface StudySection {
  kind: SectionKind;
  heading: string;
  /** Leave empty in a `view` section until Daniel has written it. */
  blocks: StudyBlock[];
}

export interface StudyDownload {
  /** e.g. "Full study (PDF)" */
  label: string;
  /** File in public/, e.g. "/studies/my-study/my-study.pdf" */
  file: string;
  /** e.g. "PDF, 2 MB" */
  detail: string;
}

export interface Study {
  /** Must match the file name in ./entries. It becomes /studies/<slug>. */
  slug: string;
  /**
   * published: the card opens the full study.
   * draft:     the full study on previews; only a "Coming soon" card on the live site.
   * coming:    only a "Coming soon" card, everywhere.
   */
  status: 'published' | 'draft' | 'coming';
  title: string;
  /** The question the study asks, in one line. */
  question: string;
  /** One or two sentences for the card. */
  summary: string;
  /** Lower numbers show first. */
  order: number;
  /** ISO date (YYYY-MM-DD) of publication or last revision. */
  updated?: string;
  sections: StudySection[];
  /**
   * An interactive page that opens inside the study, such as a 3D model. Its
   * files live in public/studies/<slug>/, and `href` ends in a slash.
   */
  explore?: { title: string; description: string; href: string; poster: string };
  /** YouTube link for the video teaching, if there is one. */
  video?: string;
  downloads: StudyDownload[];
  /** Books, articles, manuscripts and maps used. */
  sources: (string | { name: string; url: string })[];
}
