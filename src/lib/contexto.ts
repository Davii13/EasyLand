import { getContext, setContext } from 'svelte';
import type { DadosSite } from '#lib/tipos.ts';

const chave = Symbol('imovel');

/** A página de cada imóvel publica os dados dele; os componentes das seções leem daqui. */
export const definirSite = (s: DadosSite) => setContext(chave, s);
export const getSite = () => getContext<DadosSite>(chave);
