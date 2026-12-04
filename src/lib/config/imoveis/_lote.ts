import type { Coord } from '#lib/geo.ts';

/**
 * Gera um contorno retangular (levemente irregular) a partir do centro, só para os exemplos.
 * Em um imóvel real, desenhe o contorno em geojson.io e cole as coordenadas.
 */
export function lote(centro: Coord, largura: number, altura: number, graus = 0): Coord[] {
	const [lon, lat] = centro;
	const kLat = 111_320;
	const kLon = 111_320 * Math.cos((lat * Math.PI) / 180);
	const a = (graus * Math.PI) / 180;
	const meio = [
		[-largura / 2, -altura / 2],
		[largura / 2, -altura / 2],
		[largura / 2 + largura * 0.06, altura * 0.08],
		[largura / 2, altura / 2],
		[-largura / 2, altura / 2],
		[-largura / 2 - largura * 0.05, -altura * 0.05]
	];
	return meio.map(([x, y]) => [
		lon + (x * Math.cos(a) - y * Math.sin(a)) / kLon,
		lat + (x * Math.sin(a) + y * Math.cos(a)) / kLat
	]) as Coord[];
}
