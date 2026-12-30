import type { SectionKind, StudyBlock, StudySection } from '../../content/studies/types';

const kindLabels: Record<SectionKind, string> = {
  text: 'What the text says',
  history: 'History and other sources',
  readings: 'How it has been read',
  view: 'Daniel’s view',
  questions: 'Think it through',
};

function Block({ block }: { block: StudyBlock }) {
  if (typeof block === 'string') {
    return <p>{block}</p>;
  }

  switch (block.type) {
    case 'verse':
      return (
        <blockquote
          data-verses={block.verses}
          className="study-verse border-l-2 border-[#EEC14E] bg-[#0e2325] rounded-r-lg px-5 py-4 font-newsreader text-xl leading-relaxed text-dld-text"
        >
          {block.text}
          <cite className="block mt-3 font-manrope not-italic font-semibold text-sm text-[#EEC14E]">
            {block.reference} (NKJV)
          </cite>
        </blockquote>
      );
    case 'source-quote':
      return (
        <blockquote className="study-source rounded-lg border border-dashed border-dld-text/30 px-5 py-4 text-dld-text/90">
          <span className="block mb-2 text-xs font-semibold text-dld-text/60">Outside the Bible</span>
          {block.text}
          <cite className="block mt-3 not-italic text-sm text-dld-text/60">{block.source}</cite>
        </blockquote>
      );
    case 'list':
      return (
        <ul className="list-disc pl-5 space-y-2 marker:text-[#EEC14E]">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'image':
      return (
        <figure>
          <img src={block.src} alt={block.alt} loading="lazy" className="w-full rounded-lg" />
          {block.caption && (
            <figcaption className="mt-2 text-sm text-dld-text/60">{block.caption}</figcaption>
          )}
        </figure>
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
      </div>
    </section>
  );
}
