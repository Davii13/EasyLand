import { error } from '@sveltejs/kit';
import { imoveis, imovelPorSlug } from '#lib/config/site.ts';

// gera uma página estática para cada imóvel do corretor
export const entries = () => imoveis.map((i) => ({ slug: i.slug }));

export function load({ params }) {
	const site = imovelPorSlug(params.slug);
	if (!site) error(404, 'Imóvel não encontrado');
	return { site };
}
