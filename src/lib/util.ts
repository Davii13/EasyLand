import type { DadosSite } from '#lib/tipos.ts';
import { areaM2, perimetroM } from '#lib/geo.ts';

export const brl = (v: number) =>
	v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export function formatarArea(m2: number): string {
	return m2 >= 10000
		? `${(m2 / 10000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} ha`
		: `${Math.round(m2).toLocaleString('pt-BR')} m²`;
}

export const formatarMetros = (m: number) => `${Math.round(m).toLocaleString('pt-BR')} m`;

export function linkWhatsApp(whatsapp: string, mensagem: string): string {
	return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** "Terra e *água*" → partes com ênfase */
export function destacar(texto: string): { texto: string; enfase: boolean }[] {
	return texto
		.split('*')
		.map((t, i) => ({ texto: t, enfase: i % 2 === 1 }))
		.filter((p) => p.texto);
}

export const areaDoLote = (s: DadosSite) => s.imovel.areaOficial ?? areaM2(s.mapa.contorno);
export const perimetroDoLote = (s: DadosSite) => perimetroM(s.mapa.contorno);

/** Observa um elemento e chama `cb(true/false)` conforme ele está na tela. Substitui listeners de scroll. */
export function observar(el: Element, cb: (visivel: boolean) => void, rootMargin = '0px') {
	const io = new IntersectionObserver(([e]) => cb(e.isIntersecting), { rootMargin });
	io.observe(el);
	return () => io.disconnect();
}

/** "R$ 480 mil", "R$ 2,89 mi": preço curto para as etiquetas do mapa. */
export function brlCurto(v: number): string {
	if (v >= 1_000_000) return `R$ ${(v / 1_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} mi`;
	return `R$ ${Math.round(v / 1000).toLocaleString('pt-BR')} mil`;
}
