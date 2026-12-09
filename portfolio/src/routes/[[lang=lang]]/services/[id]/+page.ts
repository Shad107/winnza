import { error } from '@sveltejs/kit';
import { SERVICES, WORK } from '#lib/content.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
  const service = SERVICES.find((s) => s.id === params.id);
  if (!service) error(404, 'Not found');
  return { service, related: WORK.filter((w) => (w.services as readonly string[]).includes(service.id)) };
};
