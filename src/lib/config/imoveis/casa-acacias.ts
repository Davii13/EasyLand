import type { DadosSite } from '#lib/tipos.ts';

/** Exemplo urbano. Fotos de demonstração: Unsplash. */
export const casaAcacias: DadosSite = {
	slug: 'residencia-acacias',
	marca: 'Atrium',
	creci: 'CRECI 00000-J',

	imovel: {
		tipo: 'Casa em condomínio',
		referencia: 'CC-1182',
		nome: 'Residência Acácias',
		local: 'Campinas, interior de São Paulo',
		titulo: 'Luz natural, *linhas retas* e silêncio.',
		chamada: 'Casa contemporânea de 420 m² em condomínio fechado, a dez minutos do centro de Campinas.',
		preco: 3480000,
		condicoes: 'Aceita imóvel de menor valor como parte do pagamento.',
		areaOficial: null,
		cidade: 'Campinas',
		uf: 'SP',
		endereco: 'Alameda das Acácias, 140, Condomínio Vila Serena'
	},

	apresentacao: {
		titulo: 'Arquitetura que *abre a casa* para o jardim.',
		texto:
			'Pé-direito duplo, fachada em vidro e uma área social integrada à piscina, com acabamento de alto padrão em todos os ambientes.',
		fatos: [
			{ valor: '420 m²', rotulo: 'de área construída' },
			{ valor: '4', rotulo: 'suítes' },
			{ valor: '10 min', rotulo: 'do centro' }
		]
	},

	diferenciais: {
		titulo: 'Pensada para o *dia a dia*.',
		itens: [
			{ icone: 'piscina', titulo: 'Piscina aquecida', texto: 'Raia de 12 m com deck em madeira e área gourmet.' },
			{ icone: 'seguranca', titulo: 'Portaria 24 horas', texto: 'Condomínio fechado com controle de acesso.' },
			{ icone: 'vista', titulo: 'Pé-direito duplo', texto: 'Sala com 6 m de altura e luz natural o dia todo.' },
			{ icone: 'documento', titulo: 'Pronta para financiar', texto: 'Habite-se emitido e matrícula individualizada.' }
		]
	},

	ficha: {
		titulo: 'Ficha *técnica*.',
		itens: [
			['Construção', '420 m²'],
			['Suítes', '4, sendo 1 master'],
			['Vagas', '4 cobertas'],
			['Energia', 'Solar fotovoltaica'],
			['Condomínio', 'R$ 1.150 por mês'],
			['IPTU', 'R$ 6.900 por ano']
		]
	},

	fotos: {
		hero: { src: '/fotos/urbano/hero.jpg', legenda: 'Fachada iluminada ao anoitecer' },
		apresentacao: [
			{ src: '/fotos/urbano/fachada.jpg', legenda: 'Fachada principal e piscina' },
			{ src: '/fotos/urbano/sala.jpg', legenda: 'Sala de estar integrada' }
		],
		galeria: [
			{ src: '/fotos/urbano/piscina.jpg', legenda: 'Piscina e área gourmet' },
			{ src: '/fotos/urbano/sala.jpg', legenda: 'Sala de estar integrada' },
			{ src: '/fotos/urbano/estar.jpg', legenda: 'Estar íntimo' },
			{ src: '/fotos/urbano/escada.jpg', legenda: 'Circulação com pé-direito duplo' },
			{ src: '/fotos/urbano/fachada.jpg', legenda: 'Fachada principal' }
		],
		contato: { src: '/fotos/urbano/piscina.jpg', legenda: 'Piscina e área gourmet' }
	},

	textos: {
		mapaTitulo: 'Veja o lote *e a vizinhança* em 3D.',
		mapaTexto: 'Satélite, relevo e prédios do entorno. Arraste para mover e use o botão direito para girar.',
		galeriaTitulo: 'Cada ambiente, em detalhe.',
		localTitulo: 'No centro de *tudo o que importa*.',
		contatoTitulo: 'Agende uma visita *exclusiva*.',
		contatoTexto: 'Escolha o melhor dia e o Rafael confirma o horário pelo WhatsApp.'
	},

	distancias: [
		{ lugar: 'Centro de Campinas', tempo: '10 min' },
		{ lugar: 'Shopping Iguatemi', tempo: '6 min' },
		{ lugar: 'Rodovia Dom Pedro I', tempo: '4 min' },
		{ lugar: 'Aeroporto de Viracopos', tempo: '25 min' }
	],

	mapa: {
		contorno: [
			[-47.055082, -22.952188],
			[-47.054898, -22.952126],
			[-47.054998, -22.951872],
			[-47.055182, -22.951934]
		],
		pontos: [{ nome: 'Residência', coord: [-47.05504, -22.95203] }],
		exagero: 1.2,
		pitch: 60,
		bearing: 30,
		maptilerKey: ''
	},

	contato: {
		corretor: 'Rafael Moreira',
		whatsapp: '5519999999999',
		telefone: '(19) 99999-9999',
		mensagem: 'Olá! Vi a página da Residência Acácias e gostaria de agendar uma visita.'
	}
};
