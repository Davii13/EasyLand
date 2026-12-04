import type { Tema } from '#lib/tipos.ts';

export type { Tema };

export interface VisualMapa {
	corLote: string;
	corPreenchimento: string;
	saturacao: number;
	contraste: number;
	brilhoMax: number;
	sombra: string;
	predios: boolean;
	corPredios: string;
	corRuas: string;
	/** céu e neblina iguais ao fundo da página: o horizonte do 3D "derrete" na página */
	ceu: string;
	horizonte: string;
	neblina: string;
}

export const temas: Record<Tema, { corNavegador: string; mapa: VisualMapa }> = {
	rural: {
		corNavegador: '#0f2018',
		mapa: {
			corLote: '#eceade',
			corPreenchimento: '#a7b99a',
			saturacao: -0.12,
			contraste: 0.06,
			brilhoMax: 0.94,
			sombra: '#0f2018',
			predios: false,
			corPredios: '#1b3628',
			corRuas: '#eceade',
			ceu: '#1d3a2b',
			horizonte: '#0f2018',
			neblina: '#0f2018'
		}
	},
	urbano: {
		corNavegador: '#141311',
		mapa: {
			corLote: '#c8a46b',
			corPreenchimento: '#c8a46b',
			saturacao: -0.8,
			contraste: 0.12,
			brilhoMax: 0.68,
			sombra: '#0b0a09',
			predios: true,
			corPredios: '#2e2b26',
			corRuas: '#efe9de',
			ceu: '#24221e',
			horizonte: '#141311',
			neblina: '#141311'
		}
	}
};
