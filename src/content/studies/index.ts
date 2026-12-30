import type { Study } from './types';

// Every file in ./entries is picked up here on its own. No list to maintain.
const modules = import.meta.glob<{ default: Study }>('./entries/*.ts', { eager: true });

export const studies: Study[] = Object.values(modules)
  .map((module) => module.default)
  .map((study): Study =>
    study.status === 'draft' && !__SHOW_DRAFT_STUDIES__ ? { ...study, status: 'coming' } : study
  )
  .sort((a, b) => a.order - b.order);

export function findStudy(slug: string | undefined): Study | undefined {
  return studies.find((study) => study.slug === slug && study.status !== 'coming');
}
