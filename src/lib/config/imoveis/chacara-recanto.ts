import type { DadosSite } from '#lib/tipos.ts';

/** Exemplo rural. Fotos de demonstração: Unsplash. */
export const chacaraRecanto: DadosSite = {
	slug: 'recanto-das-aguas',
	marca: 'Terra Viva',
	creci: 'CRECI 00000-J',

	imovel: {
		tipo: 'Chácara',
		referencia: 'CH-0247',
		nome: 'Recanto das Águas',
		local: 'Serra Azul, Mateus Leme',
		titulo: 'Uma chácara para viver *sem pressa*.',
		chamada:
			'Dois hectares e meio com nascente, pomar formado e vista para a serra, a menos de uma hora de Belo Horizonte.',
		preco: 480000,
		condicoes: 'Aceita permuta. Entrada de 30% e saldo em 36 parcelas direto com o proprietário.',
		areaOficial: null,
		cidade: 'Mateus Leme',
		uf: 'MG',
		endereco: 'Estrada rural de Serra Azul, km 4'
	},

	apresentacao: {
		titulo: 'Terra, água e silêncio a *uma hora* da capital.',
		texto:
			'O Recanto das Águas fica no alto de um vale, com mata nativa preservada, nascente própria e uma casa sede pronta para morar.',
		fatos: [
			{ valor: '850 m', rotulo: 'de altitude' },
			{ valor: '180 m²', rotulo: 'de casa sede' },
			{ valor: '58 min', rotulo: 'de Belo Horizonte' }
		]
	},

	diferenciais: {
		titulo: 'Tudo pronto para *chegar e ficar*.',
		itens: [
			{ icone: 'agua', titulo: 'Nascente e lago', texto: 'Água o ano inteiro e um lago de 400 m² com deck.' },
			{ icone: 'pomar', titulo: 'Pomar formado', texto: 'Mais de 60 árvores frutíferas já produzindo.' },
			{ icone: 'casa', titulo: 'Casa sede', texto: 'Três quartos, varanda em L e fogão a lenha.' },
			{ icone: 'documento', titulo: 'Documentação em dia', texto: 'Matrícula registrada, CAR e ITR regularizados.' }
		]
	},

	ficha: {
		titulo: 'Documentação e *infraestrutura*.',
		itens: [
			['Matrícula', 'Registrada em cartório'],
			['Topografia', 'Levemente ondulada'],
			['Água', 'Nascente e poço semiartesiano'],
			['Energia', 'Monofásica, padrão instalado'],
			['Internet', 'Fibra disponível na estrada'],
			['Acesso', '2 km de estrada cascalhada']
		]
	},

	fotos: {
		hero: { src: '/fotos/rural/hero.jpg', legenda: 'Morros cobertos de verde ao amanhecer' },
		apresentacao: [
			{ src: '/fotos/rural/casa-sede.jpg', legenda: 'Casa sede com piscina ao anoitecer' },
			{ src: '/fotos/rural/lago.jpg', legenda: 'Deck sobre o lago' }
		],
		galeria: [
			{ src: '/fotos/rural/casa-sede.jpg', legenda: 'Casa sede ao anoitecer' },
			{ src: '/fotos/rural/lago.jpg', legenda: 'Lago e deck' },
			{ src: '/fotos/rural/mata.jpg', legenda: 'Trilha na mata nativa' },
			{ src: '/fotos/rural/chale.jpg', legenda: 'Chalé de hóspedes' },
			{ src: '/fotos/rural/campo.jpg', legenda: 'Pasto ao pôr do sol' }
		],
		contato: { src: '/fotos/rural/campo.jpg', legenda: 'Pasto ao pôr do sol' }
	},

	textos: {
		mapaTitulo: 'Percorra o terreno *antes da visita*.',
		mapaTexto: 'Relevo real com imagem de satélite. Arraste para mover e use o botão direito para girar.',
		galeriaTitulo: 'O lugar, de perto.',
		localTitulo: 'Longe do barulho, *perto de tudo*.',
		contatoTitulo: 'Conheça a chácara *pessoalmente*.',
		contatoTexto: 'Escolha o melhor dia e a Marina confirma o horário pelo WhatsApp.'
	},

	distancias: [
		{ lugar: 'Centro de Mateus Leme', tempo: '15 min' },
		{ lugar: 'Rodovia BR-262', tempo: '25 min' },
		{ lugar: 'Aeroporto de Confins', tempo: '1 h 05' },
		{ lugar: 'Centro de Belo Horizonte', tempo: '58 min' }
	],

	mapa: {
		// Área rural a sudeste do povoado de Serra Azul, Mateus Leme (MG). Coordenadas aproximadas.
		contorno: [
			[-44.423227, -20.094188],
			[-44.421819, -20.094314],
			[-44.421637, -20.093432],
			[-44.421955, -20.092844],
			[-44.422863, -20.092802],
			[-44.423363, -20.093348]
		],
		pontos: [
			{ nome: 'Casa sede', coord: [-44.4222, -20.0931] },
			{ nome: 'Nascente', coord: [-44.4221, -20.094] },
			{ nome: 'Pomar', coord: [-44.4231, -20.0936] }
		],
		exagero: 1.6,
		pitch: 62,
		bearing: -25,
		maptilerKey: ''
	},

	contato: {
		corretor: 'Marina Alves',
		whatsapp: '5511999999999',
		telefone: '(11) 99999-9999',
		mensagem: 'Olá! Vi a página do Recanto das Águas e gostaria de agendar uma visita.'
	}
};
