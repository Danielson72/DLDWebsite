import { Link, useParams } from 'react-router-dom';
import { DLDNav } from '../components/layout/DLDNav';
import { DLDFooter } from '../components/layout/DLDFooter';
import { ScriptureNotice } from '../components/studies/ScriptureNotice';
import { StudySectionView } from '../components/studies/StudySectionView';
import { findStudy } from '../content/studies';
import type { Study } from '../content/studies/types';
import { usePageMeta } from '../hooks/usePageMeta';

const primaryButton =
  'inline-flex items-center justify-center rounded-full bg-[#EEC14E] px-6 py-3 font-manrope text-sm font-bold text-[#001315] transition-colors hover:bg-[#DA920F]';
const secondaryButton =
  'inline-flex items-center justify-center rounded-full border border-[#EEC14E]/50 px-6 py-3 font-manrope text-sm font-semibold text-[#EEC14E] transition-colors hover:border-[#EEC14E]';

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function Downloads({ study }: { study: Study }) {
  return (
    <div className="study-actions flex flex-wrap items-center gap-3">
      {study.downloads.map((download, i) => (
        <a
          key={download.file}
          href={download.file}
          download
          className={i === 0 ? primaryButton : secondaryButton}
        >
          Download: {download.label}
          <span className="ml-2 font-normal opacity-80">{download.detail}</span>
        </a>
      ))}
      <button type="button" onClick={() => window.print()} className={secondaryButton}>
        Print this study
      </button>
    </div>
  );
}

function StudyNotFound() {
  usePageMeta(
    'Study not found | Daniel in the Lion’s Den',
    'Bible studies on controversial texts and hard questions.',
    '/studies'
  );
  return (
    <>
      <DLDNav />
      <main className="min-h-[60vh] px-6 py-24 text-center" style={{ backgroundColor: '#001315' }}>
        <h1 className="font-newsreader text-4xl font-bold text-[#EEC14E]">
          That study isn’t here yet
        </h1>
        <p className="mx-auto mb-8 mt-4 max-w-md font-manrope text-dld-muted">
          It may still be in the works. The studies that are ready are all on one page.
        </p>
        <Link to="/studies" className={primaryButton}>
          See all studies
        </Link>
      </main>
      <DLDFooter />
    </>
  );
}

function StudyArticle({ study }: { study: Study }) {
  usePageMeta(`${study.title} | Daniel in the Lion’s Den`, study.summary, `/studies/${study.slug}`);

  return (
    <div className="study-print">
      <DLDNav />
      <main style={{ backgroundColor: '#001315' }}>
        <article className="mx-auto max-w-3xl px-6 py-14">
          <Link
            to="/studies"
            className="study-back font-manrope text-sm font-semibold text-dld-text/70 hover:text-[#EEC14E]"
          >
            ← All studies
          </Link>

          <header className="mt-6 border-b border-[#EEC14E]/20 pb-10">
            {study.status === 'sample' && (
              <p className="mb-5 rounded-lg border border-[#EEC14E]/40 px-4 py-3 font-manrope text-sm font-semibold text-[#EEC14E]">
                Sample only. The text below is placeholder text to show the layout.
              </p>
            )}
            <h1 className="font-newsreader text-4xl font-bold text-[#EEC14E] sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-4 font-newsreader text-xl italic text-dld-text">{study.question}</p>
            <p className="mt-4 font-manrope text-sm text-dld-text/60">
              Daniel Alvarez
              {study.updated && <>, updated {formatDate(study.updated)}</>}
            </p>
            <div className="mt-8">
              <Downloads study={study} />
            </div>
          </header>

          {(study.explore || study.video) && (
            <div className="study-explore mt-10 rounded-xl bg-[#0e2325] p-6 font-manrope text-dld-muted">
              {study.explore && (
                <>
                  <p className="mb-4 text-sm">{study.explore.description}</p>
                  <a href={study.explore.href} className={secondaryButton}>
                    {study.explore.label}
                  </a>
                </>
              )}
              {study.video && (
                <a
                  href={study.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${secondaryButton} ${study.explore ? 'mt-3 sm:ml-3 sm:mt-0' : ''}`}
                >
                  Watch the teaching
                </a>
              )}
            </div>
          )}

          <div className="mt-12 space-y-14">
            {study.sections.map((section) => (
              <StudySectionView key={section.heading} section={section} />
            ))}
          </div>

          {study.sources.length > 0 && (
            <section className="mt-14">
              <h2 className="font-newsreader text-2xl font-bold text-dld-text">Sources</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 font-manrope text-sm text-dld-muted marker:text-[#EEC14E]">
                {study.sources.map((source) => (
                  <li key={source}>{source}</li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-14 border-t border-[#EEC14E]/20 pt-8">
            <Downloads study={study} />
            <div className="mt-8">
              <ScriptureNotice />
            </div>
          </div>
        </article>
      </main>
      <DLDFooter />
    </div>
  );
}

export function StudyPage() {
  const { slug } = useParams();
  const study = findStudy(slug);
  return study ? <StudyArticle key={study.slug} study={study} /> : <StudyNotFound />;
}
