import type { DadosSite } from '#lib/tipos.ts';
import { casaAcacias as base } from './casa-acacias.ts';
import { lote } from './_lote.ts';

/** Segundo exemplo urbano (reaproveita textos e fotos do primeiro). */
export const apartamentoLumiere: DadosSite = {
	...base,
	slug: 'cobertura-lumiere',
	imovel: {
		...base.imovel,
		tipo: 'Cobertura',
		referencia: 'CB-0451',
		nome: 'Cobertura Lumière',
		local: 'Cambuí, Campinas',
		titulo: 'Uma cobertura *acima* da cidade.',
		chamada: 'Duzentos e dez metros quadrados com terraço e piscina privativa, a pé do Cambuí.',
		preco: 2890000,
		condicoes: 'Aceita imóvel de menor valor como parte do pagamento.',
		endereco: 'Rua Coronel Quirino, 900'
	},
	fotos: {
		...base.fotos,
		hero: { src: '/fotos/urbano/predio.jpg', legenda: 'Edifício ao entardecer' }
	},
	mapa: {
		...base.mapa,
		contorno: lote([-47.0525, -22.8995], 26, 20, 8),
		pontos: [{ nome: 'Cobertura', coord: [-47.0525, -22.8995] }]
	},
	contato: { ...base.contato, mensagem: 'Olá! Vi a página da Cobertura Lumière e gostaria de agendar uma visita.' }
};
