import type { DadosSite } from '#lib/tipos.ts';
import { chacaraRecanto as base } from './chacara-recanto.ts';
import { lote } from './_lote.ts';

/** Terceiro exemplo rural: terreno para construir. */
export const terrenoMirante: DadosSite = {
	...base,
	slug: 'terreno-mirante',
	imovel: {
		...base.imovel,
		tipo: 'Terreno',
		referencia: 'TR-0305',
		nome: 'Terreno Mirante',
		local: 'Região de Serra Azul, Mateus Leme',
		titulo: 'Um terreno no alto, *pronto para construir*.',
		chamada: 'Mil e quinhentos metros quadrados com a vista mais aberta da região e energia na divisa.',
		preco: 185000,
		condicoes: 'Entrada facilitada e saldo em até 60 parcelas.',
		endereco: 'Estrada do Mirante, km 2'
	},
	fotos: {
		...base.fotos,
		hero: { src: '/fotos/rural/mata.jpg', legenda: 'Mata nativa ao redor' },
		galeria: [base.fotos.galeria[2], base.fotos.galeria[4], base.fotos.galeria[1], base.fotos.galeria[0], base.fotos.galeria[3]]
	},
	mapa: {
		...base.mapa,
		contorno: lote([-44.4075, -20.0785], 55, 28, 15),
		pontos: [{ nome: 'Terreno', coord: [-44.4075, -20.0785] }]
	},
	contato: { ...base.contato, mensagem: 'Olá! Vi a página do Terreno Mirante e gostaria de agendar uma visita.' }
};
