import type { Coord } from '#lib/geo.ts';

export type Tema = 'rural' | 'urbano';

export type NomeIcone =
	| 'agua'
	| 'pomar'
	| 'casa'
	| 'documento'
	| 'mata'
	| 'seguranca'
	| 'internet'
	| 'piscina'
	| 'energia'
	| 'garagem'
	| 'vista';

export interface Foto {
	src: string;
	legenda: string;
}

/** Tudo o que a página precisa saber sobre um imóvel. Um arquivo destes por cliente. */
export interface DadosSite {
	/** Endereço da página: /imovel/<slug> */
	slug: string;
	marca: string;
	creci: string;

	imovel: {
		tipo: string;
		referencia: string;
		/** Nome do imóvel (vai no título da aba e no Google). */
		nome: string;
		/** Linha pequena acima do título do topo. */
		local: string;
		/** Frase principal do topo. Use *asteriscos* para destacar palavras. Máx. 2 linhas. */
		titulo: string;
		/** Até 20 palavras. */
		chamada: string;
		preco: number;
		condicoes: string;
		/** Área da escritura em m². null = calcula pelo contorno do mapa. */
		areaOficial: number | null;
		cidade: string;
		uf: string;
		endereco: string;
	};

	apresentacao: {
		titulo: string;
		texto: string;
		/** Três números de destaque (a área já entra automaticamente). */
		fatos: { valor: string; rotulo: string }[];
	};

	diferenciais: {
		titulo: string;
		itens: { icone: NomeIcone; titulo: string; texto: string }[];
	};

	ficha: {
		titulo: string;
		itens: [string, string][];
	};

	fotos: {
		hero: Foto;
		apresentacao: [Foto, Foto];
		galeria: Foto[];
		contato: Foto;
	};

	textos: {
		mapaTitulo: string;
		mapaTexto: string;
		galeriaTitulo: string;
		localTitulo: string;
		contatoTitulo: string;
		contatoTexto: string;
	};

	distancias: { lugar: string; tempo: string }[];

	mapa: {
		/** Contorno do lote como [longitude, latitude]. Desenhe em geojson.io. */
		contorno: Coord[];
		pontos: { nome: string; coord: Coord }[];
		exagero: number;
		pitch: number;
		bearing: number;
		/** Opcional: chave gratuita do MapTiler para imagens mais nítidas. */
		maptilerKey: string;
	};

	contato: {
		corretor: string;
		whatsapp: string;
		telefone: string;
		mensagem: string;
	};
}

/** O corretor e a carteira dele: é o que alimenta a primeira tela (mapa da região). */
export interface Portfolio {
	marca: string;
	creci: string;
	corretor: string;
	whatsapp: string;
	telefone: string;
	/** Mensagem inicial do WhatsApp na página do corretor. */
	mensagem: string;

	hero: {
		/** Linha pequena acima do título. */
		rotulo: string;
		/** Use *asteriscos* para destacar palavras. */
		titulo: string;
		chamada: string;
	};

	regiao: {
		/** Nome da região de atuação, usado no rodapé e no Google. */
		nome: string;
		pitch: number;
		bearing: number;
		exagero: number;
		maptilerKey: string;
	};

	textos: {
		imoveisTitulo: string;
		contatoTitulo: string;
		contatoTexto: string;
	};

	fotoContato: Foto;
	imoveis: DadosSite[];
}
