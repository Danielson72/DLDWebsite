import { DLDNav } from '../components/layout/DLDNav';
import { DLDFooter } from '../components/layout/DLDFooter';
import { ScriptureNotice } from '../components/studies/ScriptureNotice';
import { StudyCard } from '../components/studies/StudyCard';
import { studies } from '../content/studies';
import { usePageMeta } from '../hooks/usePageMeta';

const parts = [
  {
    title: 'What the text says',
    body: 'The verses come first, word for word, with the reference.',
  },
  {
    title: 'How it has been read',
    body: 'The main readings, old and new, with the history, maps and books behind them.',
  },
  {
    title: 'Where Daniel lands',
    body: 'His own view, marked as his view, so you can weigh it against the text.',
  },
];

export function StudiesPage() {
  usePageMeta(
    'Bible Studies | Daniel in the Lion’s Den',
    'Bible studies on controversial texts and hard questions. Read each study online or download the whole thing.',
    '/studies'
  );

  return (
    <>
      <DLDNav />
      <main style={{ backgroundColor: '#001315' }}>
        <section className="px-6 pt-20 pb-14 text-center" style={{ backgroundColor: '#000e0f' }}>
          <div className="mx-auto max-w-2xl">
            <p className="mb-3 font-manrope text-sm font-semibold text-dld-text/70">Bible Studies</p>
            <h1 className="font-newsreader text-5xl font-bold text-[#EEC14E] md:text-6xl">
              Test All Things
            </h1>
            <p className="mt-5 font-manrope text-lg leading-relaxed text-dld-muted">
              Controversial texts and hard questions, opened up and studied. Read each one here, or
              download the full study and test it for yourself.
            </p>
            <blockquote className="mt-8 font-newsreader text-lg italic text-[#EEC14E]">
              Test all things; hold fast what is good.
              <cite className="mt-1 block font-manrope text-sm not-italic text-dld-text/60">
                1 Thessalonians 5:21 (NKJV)
              </cite>
            </blockquote>
          </div>
        </section>

        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {studies.map((study) => (
              <StudyCard key={study.slug} study={study} />
            ))}
          </div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-5xl border-t border-[#EEC14E]/20 pt-12">
            <h2 className="font-newsreader text-3xl font-bold text-dld-text">
              How each study is laid out
            </h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {parts.map((part) => (
                <li key={part.title}>
                  <h3 className="font-manrope text-base font-bold text-[#EEC14E]">{part.title}</h3>
                  <p className="mt-2 font-manrope text-sm leading-relaxed text-dld-muted">
                    {part.body}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-12">
              <ScriptureNotice />
            </div>
          </div>
        </section>
      </main>
      <DLDFooter />
    </>
  );
}
