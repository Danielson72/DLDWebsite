import { useState } from 'react';
import type { Study } from '../../content/studies/types';

/**
 * Opens a study's interactive page in place. It loads on a tap, so the study
 * stays light and a finger scrolling past doesn't get caught by the model.
 */
export function StudyExplore({ explore }: { explore: NonNullable<Study['explore']> }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="study-explore mx-auto max-w-6xl px-4 pb-14 sm:px-6">
      <div className="mx-auto mb-5 max-w-3xl px-2 sm:px-0">
        <h2 className="font-newsreader text-3xl font-bold text-dld-text">{explore.title}</h2>
        <p className="mt-2 font-manrope text-base leading-relaxed text-dld-muted">
          {explore.description}
        </p>
      </div>
      <div className="relative h-[80svh] max-h-[820px] min-h-[520px] overflow-hidden rounded-xl border border-[#EEC14E]/20 bg-[#0e2325]">
        {open ? (
          <iframe
            src={explore.href}
            title={explore.title}
            allow="fullscreen"
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#EEC14E]"
          >
            <img
              src={explore.poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="relative rounded-full bg-[#EEC14E] px-7 py-4 font-manrope text-base font-bold text-[#001315] shadow-lg transition-colors group-hover:bg-[#DA920F]">
              Open the 3D model
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-center font-manrope text-sm">
        <a href={explore.href} className="font-semibold text-[#EEC14E] hover:underline">
          Open it full screen
        </a>
      </p>
    </section>
  );
}
