import type { DadosSite } from '#lib/tipos.ts';
import { casaAcacias as base } from './casa-acacias.ts';
import { lote } from './_lote.ts';

/** Terceiro exemplo urbano. */
export const casaJardimEuropa: DadosSite = {
	...base,
	slug: 'casa-jardim-europa',
	imovel: {
		...base.imovel,
		tipo: 'Casa',
		referencia: 'CS-0893',
		nome: 'Casa Jardim Europa',
		local: 'Taquaral, Campinas',
		titulo: 'Uma casa *aberta* para o verde do Taquaral.',
		chamada: 'Trezentos metros quadrados em lote de esquina, a duas quadras da Lagoa do Taquaral.',
		preco: 2150000,
		condicoes: 'Financiamento bancário aceito.',
		endereco: 'Rua Jardim Europa, 275'
	},
	fotos: {
		...base.fotos,
		hero: { src: '/fotos/urbano/estar.jpg', legenda: 'Estar íntimo' }
	},
	mapa: {
		...base.mapa,
		contorno: lote([-47.0485, -22.8815], 14, 22, -5),
		pontos: [{ nome: 'Casa', coord: [-47.0485, -22.8815] }]
	},
	contato: { ...base.contato, mensagem: 'Olá! Vi a página da Casa Jardim Europa e gostaria de agendar uma visita.' }
};
