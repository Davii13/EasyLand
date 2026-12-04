import type { Handle } from '@sveltejs/kit/hooks';
import { tema } from '#lib/config/site.ts';

/** Injeta o tema escolhido em <html data-theme="..."> já no HTML gerado (sem piscar). */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, { transformPageChunk: ({ html }) => html.replace('%tema%', tema) });
