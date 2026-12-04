import type { DadosSite, Portfolio } from '#lib/tipos.ts';
import { casaAcacias } from '../imoveis/casa-acacias.ts';
import { apartamentoLumiere } from '../imoveis/apartamento-lumiere.ts';
import { casaJardimEuropa } from '../imoveis/casa-jardim-europa.ts';

/* ================================================================
   CORRETOR (tema urbano): quem é, onde atua e quais imóveis vende.
   ================================================================ */
const dados = {
	marca: 'Atrium',
	creci: 'CRECI 00000-J',
	corretor: 'Rafael Moreira',
	whatsapp: '5519999999999',
	telefone: '(19) 99999-9999'
};

const doCorretor = (i: DadosSite): DadosSite => ({
	...i,
	marca: dados.marca,
	creci: dados.creci,
	contato: { ...i.contato, corretor: dados.corretor, whatsapp: dados.whatsapp, telefone: dados.telefone }
});

export const portfolioUrbano: Portfolio = {
	...dados,
	mensagem: 'Olá! Vi o mapa de imóveis e gostaria de conversar sobre as opções disponíveis.',

	hero: {
		rotulo: 'Campinas e região',
		titulo: 'Casas e coberturas nos *melhores* endereços.',
		chamada: 'Uma seleção de imóveis de alto padrão em Campinas. Escolha um ponto no mapa e veja o lote e a vizinhança em 3D.'
	},

	regiao: { nome: 'Campinas e região', pitch: 52, bearing: 20, exagero: 1.2, maptilerKey: '' },

	textos: {
		imoveisTitulo: 'Imóveis *à venda*.',
		contatoTitulo: 'Fale com *quem conhece* a cidade.',
		contatoTexto: 'O Rafael apresenta as opções e agenda as visitas no melhor horário para você.'
	},

	fotoContato: { src: '/fotos/urbano/piscina.jpg', legenda: 'Piscina e área gourmet' },
	imoveis: [casaAcacias, apartamentoLumiere, casaJardimEuropa].map(doCorretor)
};
