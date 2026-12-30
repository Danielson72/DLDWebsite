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

/** A plain string is a paragraph. */
export type StudyBlock = string | VerseBlock | SourceQuoteBlock | ListBlock | ImageBlock;

/**
 * What a section is, shown as a small label above its heading. Readers can
 * always tell Scripture from history, and both from Daniel's own view.
 */
export type SectionKind = 'text' | 'history' | 'readings' | 'view' | 'questions';

export interface StudySection {
  kind: SectionKind;
  heading: string;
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
   * coming:    the card shows, marked "Coming soon", with no page to open.
   * sample:    shows only on previews, never on the live site.
   */
  status: 'published' | 'coming' | 'sample';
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
  /** Something to open beside the text, such as a 3D model. */
  explore?: { label: string; href: string; description: string };
  /** YouTube link for the video teaching, if there is one. */
  video?: string;
  downloads: StudyDownload[];
  /** Books, articles, manuscripts and maps used. */
  sources: string[];
}
