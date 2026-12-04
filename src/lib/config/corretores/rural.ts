import type { DadosSite, Portfolio } from '#lib/tipos.ts';
import { chacaraRecanto } from '../imoveis/chacara-recanto.ts';
import { sitioBoaVista } from '../imoveis/sitio-boa-vista.ts';
import { terrenoMirante } from '../imoveis/terreno-mirante.ts';

/* ================================================================
   CORRETOR (tema rural): quem é, onde atua e quais imóveis vende.
   Para um cliente novo, edite este arquivo e a lista `imoveis`.
   ================================================================ */
const dados = {
	marca: 'Terra Viva',
	creci: 'CRECI 00000-J',
	corretor: 'Marina Alves',
	whatsapp: '5531999999999',
	telefone: '(31) 99999-9999'
};

// todo imóvel herda a marca e o contato do corretor
const doCorretor = (i: DadosSite): DadosSite => ({
	...i,
	marca: dados.marca,
	creci: dados.creci,
	contato: { ...i.contato, corretor: dados.corretor, whatsapp: dados.whatsapp, telefone: dados.telefone }
});

export const portfolioRural: Portfolio = {
	...dados,
	mensagem: 'Olá! Vi o mapa de imóveis e gostaria de conversar sobre as opções disponíveis.',

	hero: {
		rotulo: 'Mateus Leme e região',
		titulo: 'Terras com *vista*, água e silêncio.',
		chamada: 'Chácaras, sítios e terrenos selecionados a menos de uma hora de Belo Horizonte. Escolha um ponto no mapa e percorra o terreno em 3D.'
	},

	regiao: { nome: 'Mateus Leme e região', pitch: 55, bearing: -20, exagero: 1.5, maptilerKey: '' },

	textos: {
		imoveisTitulo: 'Todos os imóveis *disponíveis*.',
		contatoTitulo: 'Conte o que você *procura*.',
		contatoTexto: 'A Marina conhece cada estrada da região e indica as opções que combinam com o seu plano.'
	},

	fotoContato: { src: '/fotos/rural/campo.jpg', legenda: 'Pasto ao pôr do sol' },
	imoveis: [chacaraRecanto, sitioBoaVista, terrenoMirante].map(doCorretor)
};
