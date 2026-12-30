import type { SectionKind, StudyBlock, StudySection } from '../../content/studies/types';

const kindLabels: Record<SectionKind, string> = {
  text: 'What the text says',
  history: 'History and other sources',
  readings: 'How it has been read',
  evidence: 'Testing the model',
  view: 'Daniel’s view',
  questions: 'Think it through',
};

const nkjvLink = (reference: string) =>
  `https://www.biblegateway.com/passage/?search=${encodeURIComponent(reference)}&version=NKJV`;

function Block({ block }: { block: StudyBlock }) {
  if (typeof block === 'string') {
    return <p>{block}</p>;
  }

  switch (block.type) {
    case 'verse':
      return (
        <blockquote className="study-verse rounded-r-lg border-l-2 border-[#EEC14E] bg-[#0e2325] px-5 py-4 font-newsreader text-xl leading-relaxed text-dld-text">
          {block.text}
          <cite className="mt-3 block font-manrope text-sm font-semibold not-italic text-[#EEC14E]">
            {block.reference} (NKJV)
          </cite>
        </blockquote>
      );
    case 'references':
      return (
        <p className="text-sm">
          <span className="font-semibold text-dld-text">{block.label}: </span>
          {block.items.map((reference, i) => (
            <span key={reference}>
              {i > 0 && ', '}
              <a
                href={nkjvLink(reference)}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[#EEC14E] hover:underline"
              >
                {reference}
              </a>
            </span>
          ))}
        </p>
      );
    case 'source-quote':
      return (
        <blockquote className="study-source rounded-lg border border-dashed border-dld-text/30 px-5 py-4 text-dld-text/90">
          <span className="mb-2 block text-xs font-semibold text-dld-text/60">
            Outside the Bible
          </span>
          {block.text}
          <cite className="mt-3 block text-sm not-italic text-dld-text/60">{block.source}</cite>
        </blockquote>
      );
    case 'list':
      return (
        <ul className="list-disc space-y-2 pl-5 marker:text-[#EEC14E]">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'entries':
      return (
        <dl className="space-y-4">
          {block.items.map((item) => (
            <div key={item.name}>
              <dt className="font-bold text-dld-text">{item.name}</dt>
              <dd>
                {item.text}
                {item.source && (
                  <span className="mt-1 block text-sm text-dld-text/60">{item.source}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
    case 'comparison':
      return (
        <div className="grid gap-5 pb-6 sm:grid-cols-2">
          {block.sides.map((side) => (
            <div key={side.name}>
              <h3 className="mb-1 font-bold text-dld-text">{side.name}</h3>
              <p>{side.text}</p>
            </div>
          ))}
        </div>
      );
    case 'image':
      return (
        <figure>
          <a href={block.src}>
            <img src={block.src} alt={block.alt} loading="lazy" className="w-full rounded-lg" />
          </a>
          {block.caption && (
            <figcaption className="mt-2 text-sm text-dld-text/60">{block.caption}</figcaption>
          )}
        </figure>
      );
    case 'group':
      return (
        <details open={block.open} className="group border-t border-[#EEC14E]/20 pt-4">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-1 font-newsreader text-xl font-bold text-dld-text [&::-webkit-details-marker]:hidden">
            {block.title}
            <span
              aria-hidden
              className="font-manrope text-2xl font-normal leading-7 text-[#EEC14E] transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="space-y-5 pb-4 pt-4">
            {block.blocks.map((inner, i) => (
              <Block key={i} block={inner} />
            ))}
          </div>
        </details>
      );
  }
}

export function StudySectionView({ section }: { section: StudySection }) {
  const isView = section.kind === 'view';
  return (
    <section
      className={
        isView
          ? 'study-view rounded-xl border border-[#EEC14E]/40 bg-[#192d2f] p-6 sm:p-8'
          : undefined
      }
    >
      <p className="study-kind mb-1 font-manrope text-sm font-semibold text-[#EEC14E]">
        {kindLabels[section.kind]}
      </p>
      <h2 className="mb-5 font-newsreader text-3xl font-bold text-dld-text">{section.heading}</h2>
      <div className="space-y-5 font-manrope text-base leading-relaxed text-dld-muted">
        {section.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
        {isView && section.blocks.length === 0 && (
          <p className="italic">Daniel hasn’t written this part yet.</p>
        )}
      </div>
    </section>
  );
}
