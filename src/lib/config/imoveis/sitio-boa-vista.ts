import type { DadosSite } from '#lib/tipos.ts';
import { chacaraRecanto as base } from './chacara-recanto.ts';
import { lote } from './_lote.ts';

/** Segundo exemplo rural (reaproveita textos e fotos do primeiro). */
export const sitioBoaVista: DadosSite = {
	...base,
	slug: 'sitio-boa-vista',
	imovel: {
		...base.imovel,
		tipo: 'Sítio',
		referencia: 'ST-0118',
		nome: 'Sítio Boa Vista',
		local: 'Região de Serra Azul, Mateus Leme',
		titulo: 'Um sítio com *vista aberta* para a serra.',
		chamada: 'Cinco hectares de pasto formado, represa e casa de caseiro, com porteira para a estrada asfaltada.',
		preco: 690000,
		condicoes: 'Financiamento rural aceito. Escritura e documentos em dia.',
		endereco: 'Estrada de Serra Azul, km 9'
	},
	fotos: {
		...base.fotos,
		hero: { src: '/fotos/rural/campo.jpg', legenda: 'Pasto ao pôr do sol' },
		galeria: [base.fotos.galeria[4], base.fotos.galeria[1], base.fotos.galeria[2], base.fotos.galeria[0], base.fotos.galeria[3]]
	},
	mapa: {
		...base.mapa,
		contorno: lote([-44.4435, -20.1005], 330, 150, -20),
		pontos: [
			{ nome: 'Casa do caseiro', coord: [-44.4441, -20.1002] },
			{ nome: 'Represa', coord: [-44.4428, -20.1009] }
		]
	},
	contato: { ...base.contato, mensagem: 'Olá! Vi a página do Sítio Boa Vista e gostaria de agendar uma visita.' }
};
