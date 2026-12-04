import type { Portfolio, Tema } from '#lib/tipos.ts';
import { portfolioRural } from './corretores/rural.ts';
import { portfolioUrbano } from './corretores/urbano.ts';

/* ================================================================
   TEMA DA PÃGINA: 'rural' ou 'urbano'.
   ================================================================ */
export const tema = 'urbano' as Tema;

/* ================================================================
   CORRETOR E IMÃ“VEIS
   A primeira tela (/) mostra o mapa com todos os imÃ³veis do corretor.
   Cada imÃ³vel tem a prÃ³pria pÃ¡gina em /imovel/<slug>.
   Para um cliente novo, edite o arquivo do corretor em ./corretores/.
   ================================================================ */
export const portfolio: Portfolio = tema === 'rural' ? portfolioRural : portfolioUrbano;

export const imoveis = portfolio.imoveis;
export const imovelPorSlug = (slug: string) => imoveis.find((i) => i.slug === slug);

