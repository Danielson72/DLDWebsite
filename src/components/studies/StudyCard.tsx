import { Link } from 'react-router-dom';
import type { Study } from '../../content/studies/types';

const cardClass = 'flex h-full flex-col rounded-xl border bg-[#192d2f] p-6 sm:p-7';

export function StudyCard({ study }: { study: Study }) {
  const coming = study.status === 'coming';

  const body = (
    <>
      {study.status !== 'published' && (
        <span className="mb-4 self-start rounded-full border border-[#EEC14E]/40 px-3 py-1 font-manrope text-xs font-semibold text-[#EEC14E]">
          {coming ? 'Coming soon' : 'Sample, preview only'}
        </span>
      )}
      <h2 className="font-newsreader text-2xl font-bold text-dld-text">{study.title}</h2>
      <p className="mt-2 font-newsreader text-lg italic text-[#EEC14E]">{study.question}</p>
      <p className="mt-3 font-manrope text-sm leading-relaxed text-dld-muted">{study.summary}</p>
      {!coming && (
        <span className="mt-auto pt-6 font-manrope text-sm font-semibold text-[#EEC14E]">
          Read the study
          {study.downloads.length > 0 && ' or download it'}
        </span>
      )}
    </>
  );

  if (coming) {
    return <div className={`${cardClass} border-[#EEC14E]/10`}>{body}</div>;
  }

  return (
    <Link
      to={`/studies/${study.slug}`}
      className={`${cardClass} border-[#EEC14E]/20 transition-colors hover:border-[#EEC14E]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EEC14E]`}
    >
      {body}
    </Link>
  );
}
