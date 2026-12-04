import type { StyleSpecification, LayerSpecification, SourceSpecification } from 'maplibre-gl';
import type { VisualMapa } from '#lib/temas.ts';

/** Textos do gesto cooperativo: a página rola normalmente, o mapa só reage com Ctrl/dois dedos. */
export const textosGestos = {
	'CooperativeGesturesHandler.WindowsHelpText': 'Use Ctrl + rolagem para aproximar o mapa',
	'CooperativeGesturesHandler.MacHelpText': 'Use ⌘ + rolagem para aproximar o mapa',
	'CooperativeGesturesHandler.MobileHelpText': 'Use dois dedos para mover o mapa'
};

/**
 * Base visual dos mapas 3D: satélite + relevo + sombreamento (+ prédios no tema urbano) e céu na cor da página.
 * Sem chave: relevo AWS Terrain Tiles + satélite Esri + prédios OpenFreeMap. Com `maptilerKey`: MapTiler.
 * Quem usa acrescenta as próprias fontes e camadas (lotes, marcadores) depois de chamar esta função.
 */
export function estiloBase(visual: VisualMapa, maptilerKey: string, exagero: number): StyleSpecification {
	const k = maptilerKey;
	const sat: SourceSpecification = k
		? { type: 'raster', url: `https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=${k}`, tileSize: 512 }
		: {
				type: 'raster',
				tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
				tileSize: 256,
				maxzoom: 18,
				attribution: 'Imagens © Esri, Maxar, Earthstar Geographics'
			};
	const dem = (): SourceSpecification =>
		k
			? { type: 'raster-dem', url: `https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${k}`, tileSize: 256 }
			: {
					type: 'raster-dem',
					tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
					tileSize: 256,
					maxzoom: 15,
					encoding: 'terrarium',
					attribution: 'Relevo: Mapzen / AWS Terrain Tiles'
				};

	const sources: Record<string, SourceSpecification> = { satelite: sat, relevo: dem(), sombra: dem() };

	const layers: LayerSpecification[] = [
		{
			id: 'satelite',
			type: 'raster',
			source: 'satelite',
			paint: {
				'raster-saturation': visual.saturacao,
				'raster-contrast': visual.contraste,
				'raster-brightness-max': visual.brilhoMax
			}
		},
		{
			id: 'sombra',
			type: 'hillshade',
			source: 'sombra',
			paint: {
				'hillshade-exaggeration': 0.32,
				'hillshade-shadow-color': visual.sombra,
				'hillshade-highlight-color': 'rgba(255,255,255,0.1)'
			}
		}
	];

	if (visual.predios) {
		sources.vetor = { type: 'vector', url: 'https://tiles.openfreemap.org/planet' };
		layers.push(
			{
				id: 'ruas',
				type: 'line',
				source: 'vetor',
				'source-layer': 'transportation',
				paint: {
					'line-color': visual.corRuas,
					'line-opacity': 0.22,
					'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.4, 18, 3]
				}
			},
			{
				id: 'predios',
				type: 'fill-extrusion',
				source: 'vetor',
				'source-layer': 'building',
				minzoom: 13,
				paint: {
					'fill-extrusion-color': visual.corPredios,
					'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 8],
					'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
					'fill-extrusion-opacity': 0.9
				}
			}
		);
	}

	return {
		version: 8,
		sources,
		layers,
		terrain: { source: 'relevo', exaggeration: exagero },
		sky: {
			'sky-color': visual.ceu,
			'horizon-color': visual.horizonte,
			'fog-color': visual.neblina,
			'sky-horizon-blend': 0.7,
			'horizon-fog-blend': 0.7,
			'fog-ground-blend': 0.8,
			'atmosphere-blend': 0
		}
	};
}
