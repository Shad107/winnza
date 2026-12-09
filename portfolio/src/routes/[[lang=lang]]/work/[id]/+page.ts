import { error } from '@sveltejs/kit';
import { WORK } from '#lib/content.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const i = WORK.findIndex((w) => w.id === params.id);
  const work = WORK[i];
  if (!work) error(404, 'Not found');
  const next = WORK[(i + 1) % WORK.length] ?? work;
  return { work, next };
};
