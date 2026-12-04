<!--
  Visualização 3D do terreno com relevo real + satélite, de ponta a ponta da tela.
  Sem chave: relevo AWS Terrain Tiles + satélite Esri + prédios OpenFreeMap (tema urbano).
  Com mapa.maptilerKey: satélite e relevo do MapTiler (mais nítidos).
  O céu e a neblina usam a cor de fundo da página, então o horizonte se funde com o site.
  O MapLibre (~300 KB gzip) só é baixado quando a seção se aproxima da tela.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import 'maplibre-gl/dist/maplibre-gl.css';
	// O MapLibre 6 procura o worker ao lado do próprio arquivo; o Vite não o copia. Informamos a URL explicitamente.
	import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
	import type { Map as MapaML, StyleSpecification } from 'maplibre-gl';
	import { tema } from '#lib/config/site.ts';
	import { getSite } from '#lib/contexto.ts';
	import { temas } from '#lib/temas.ts';
	import { estiloBase, textosGestos } from '#lib/mapa-base.ts';
	import { centro, formatarDMS, limites } from '#lib/geo.ts';
	import { areaDoLote, destacar, formatarArea, formatarMetros, perimetroDoLote } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	import Pause from 'phosphor-svelte/lib/Pause';
	import Play from 'phosphor-svelte/lib/Play';
	import Cube from 'phosphor-svelte/lib/Cube';
	import Square from 'phosphor-svelte/lib/Square';
	import Crosshair from 'phosphor-svelte/lib/Crosshair';
	import ArrowsOut from 'phosphor-svelte/lib/ArrowsOut';
	import ArrowsIn from 'phosphor-svelte/lib/ArrowsIn';

	const site = getSite();
	const cfg = site.mapa;
	const visual = temas[tema].mapa;
	const coords = formatarDMS(centro(cfg.contorno));

	let quadro: HTMLDivElement;
	let palco: HTMLDivElement;
	let mapa: MapaML | undefined;
	let raf = 0;

	let estado = $state<'aguardando' | 'carregando' | 'pronto' | 'erro'>('aguardando');
	let girando = $state(true);
	let em3d = $state(true);
	let exagero = $state(cfg.exagero);
	let telaCheia = $state(false);

	function estilo(): StyleSpecification {
		const e = estiloBase(visual, cfg.maptilerKey, exagero);
		e.sources.lote = {
			type: 'geojson',
			data: {
				type: 'Feature',
				properties: {},
				geometry: { type: 'Polygon', coordinates: [[...cfg.contorno, cfg.contorno[0]]] }
			}
		};
		e.layers.push(
			{
				id: 'lote-preenchimento',
				type: 'fill',
				source: 'lote',
				paint: { 'fill-color': visual.corPreenchimento, 'fill-opacity': 0.2 }
			},
			{
				id: 'lote-sombra',
				type: 'line',
				source: 'lote',
				paint: { 'line-color': '#000', 'line-width': 6, 'line-opacity': 0.3, 'line-blur': 3 }
			},
			{
				id: 'lote-contorno',
				type: 'line',
				source: 'lote',
				layout: { 'line-join': 'round' },
				paint: { 'line-color': visual.corLote, 'line-width': visual.predios ? 3 : 2 }
			}
		);
		return e;
	}

	async function iniciar() {
		estado = 'carregando';
		try {
			const ml = await import('maplibre-gl');
			ml.setWorkerUrl(urlWorker);
			mapa = new ml.Map({
				container: palco,
				style: estilo(),
				center: centro(cfg.contorno),
				zoom: 15.5,
				pitch: cfg.pitch,
				bearing: cfg.bearing,
				maxPitch: 80,
				attributionControl: { compact: true },
				cooperativeGestures: true,
				locale: textosGestos
			});
			mapa.addControl(new ml.NavigationControl({ visualizePitch: true }), 'top-right');

			for (const p of cfg.pontos) {
				const el = document.createElement('div');
				el.className = 'marcador-terreno';
				const nome = document.createElement('span');
				nome.textContent = p.nome;
				el.append(nome);
				new ml.Marker({ element: el, anchor: 'bottom' }).setLngLat(p.coord).addTo(mapa);
			}

			// qualquer interação do usuário pausa o giro automático
			for (const ev of ['mousedown', 'touchstart', 'wheel'] as const) {
				mapa.on(ev, () => (girando = false));
			}

			mapa.once('load', () => {
				enquadrar(0);
				estado = 'pronto';
				loopGiro();
			});
		} catch (e) {
			console.error(e);
			estado = 'erro';
		}
	}

	function enquadrar(duration = 1400) {
		if (!mapa) return;
		const cam = mapa.cameraForBounds(limites(cfg.contorno), { padding: 90, bearing: cfg.bearing });
		if (!cam) return;
		mapa.easeTo({
			center: cam.center,
			zoom: Math.min((cam.zoom ?? 16) - 0.6, 18.4),
			pitch: em3d ? cfg.pitch : 0,
			bearing: cfg.bearing,
			duration
		});
	}

	// giro lento da câmera: mostra o relevo sem o visitante precisar interagir
	function loopGiro() {
		const passo = () => {
			if (mapa && girando && !document.hidden && !mapa.isMoving()) {
				mapa.setBearing(mapa.getBearing() + 0.04);
			}
			raf = requestAnimationFrame(passo);
		};
		raf = requestAnimationFrame(passo);
	}

	function alternar3d() {
		em3d = !em3d;
		mapa?.easeTo({ pitch: em3d ? cfg.pitch : 0, duration: 900 });
	}

	function alternarTelaCheia() {
		if (document.fullscreenElement) document.exitFullscreen();
		else quadro.requestFullscreen?.();
	}

	// só reaplica o relevo quando o visitante muda algo (reaplicar move a câmera)
	let relevoAplicado = `true-${cfg.exagero}`;
	$effect(() => {
		const chave = `${em3d}-${exagero}`;
		if (estado !== 'pronto' || !mapa || chave === relevoAplicado) return;
		relevoAplicado = chave;
		mapa.setTerrain(em3d ? { source: 'relevo', exaggeration: exagero } : null);
	});

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) girando = false;

		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					io.disconnect();
					iniciar();
				}
			},
			{ rootMargin: '500px 0px' }
		);
		io.observe(quadro);

		const aoMudarTela = () => (telaCheia = !!document.fullscreenElement);
		document.addEventListener('fullscreenchange', aoMudarTela);

		return () => {
			io.disconnect();
			cancelAnimationFrame(raf);
			document.removeEventListener('fullscreenchange', aoMudarTela);
			mapa?.remove();
		};
	});
</script>

<section id="mapa" class="secao secao-mapa">
	<div class="container cabeca revelar" use:revelar>
		<p class="rotulo">Terreno em 3D</p>
		<h2>
			{#each destacar(site.textos.mapaTitulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
		</h2>
		<p class="texto-apoio">{site.textos.mapaTexto}</p>
	</div>

	<div class="quadro" class:tela-cheia={telaCheia} bind:this={quadro}>
		<div class="palco" bind:this={palco}></div>

		{#if estado !== 'pronto'}
			<div class="espera" class:erro={estado === 'erro'}>
				<p>
					{estado === 'erro'
						? 'Não foi possível abrir o mapa 3D neste navegador.'
						: 'Carregando relevo e imagem de satélite'}
				</p>
			</div>
		{/if}

		<div class="hud">
			<span class="hud-rotulo">Área do lote</span>
			<strong>{formatarArea(areaDoLote(site))}</strong>
			<span class="hud-linha">Perímetro de {formatarMetros(perimetroDoLote(site))}</span>
			<span class="hud-linha hud-coord">{coords}</span>
		</div>

		<div class="controles" role="toolbar" aria-label="Controles do mapa">
			<button type="button" onclick={() => (girando = !girando)} aria-pressed={girando}>
				{#if girando}<Pause size={16} weight="light" />{:else}<Play size={16} weight="light" />{/if}
				<span>{girando ? 'Pausar' : 'Girar'}</span>
			</button>
			<button type="button" onclick={alternar3d}>
				{#if em3d}<Square size={16} weight="light" />{:else}<Cube size={16} weight="light" />{/if}
				<span>{em3d ? 'Ver em 2D' : 'Ver em 3D'}</span>
			</button>
			<label class="exagero">
				<span>Relevo</span>
				<input type="range" min="1" max="3" step="0.1" bind:value={exagero} disabled={!em3d} />
				<output>{exagero.toFixed(1)}×</output>
			</label>
			<button type="button" onclick={() => enquadrar()}>
				<Crosshair size={16} weight="light" /><span>Centralizar</span>
			</button>
			<button type="button" onclick={alternarTelaCheia} aria-label={telaCheia ? 'Sair da tela cheia' : 'Tela cheia'}>
				{#if telaCheia}<ArrowsIn size={16} weight="light" />{:else}<ArrowsOut size={16} weight="light" />{/if}
			</button>
		</div>
	</div>
</section>

<style>
	.secao-mapa {
		padding-bottom: 0;
	}
	.cabeca {
		display: grid;
		gap: 1.3rem;
		margin-bottom: clamp(2.5rem, 5vw, 4rem);
	}
	h2 {
		max-width: 18ch;
	}

	.quadro {
		position: relative;
		height: clamp(520px, 88svh, 920px);
		background: var(--bg-2);
		overflow: hidden;
		isolation: isolate;
	}
	.quadro.tela-cheia {
		height: 100vh;
	}
	.palco {
		position: absolute;
		inset: 0;
	}

	/* esqueleto de carregamento: brilho que atravessa a área do mapa */
	.espera {
		position: absolute;
		inset: 0;
		z-index: 2;
		display: grid;
		place-items: center;
		background: linear-gradient(100deg, var(--bg-2) 30%, var(--superficie) 50%, var(--bg-2) 70%);
		background-size: 300% 100%;
		animation: brilho 2.2s ease-in-out infinite;
	}
	.espera.erro {
		animation: none;
	}
	.espera p {
		font-size: 0.78rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--ink-3);
	}
	@keyframes brilho {
		from {
			background-position: 100% 0;
		}
		to {
			background-position: 0 0;
		}
	}

	.hud {
		position: absolute;
		top: clamp(1rem, 3vw, 2.5rem);
		left: max(1rem, calc((100vw - 1320px) / 2));
		z-index: 3;
		display: grid;
		gap: 0.2rem;
		padding: 1.3rem 1.5rem;
		background: color-mix(in srgb, var(--bg) 72%, transparent);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border: 1px solid var(--linha);
		border-radius: var(--raio);
	}
	.hud strong {
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		font-size: calc(2.1rem * var(--display-escala));
		line-height: 1.15;
	}
	.hud-rotulo {
		font-size: 0.66rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--ink-3);
	}
	.hud-linha {
		font-size: 0.85rem;
		color: var(--ink-2);
	}
	.hud-coord {
		margin-top: 0.3rem;
		font-variant-numeric: tabular-nums;
		color: var(--ink-3);
	}

	.controles {
		position: absolute;
		left: 50%;
		bottom: clamp(1rem, 3vw, 2.2rem);
		transform: translateX(-50%);
		z-index: 3;
		display: flex;
		align-items: center;
		gap: 0.2rem;
		padding: 0.35rem;
		background: color-mix(in srgb, var(--bg) 78%, transparent);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border: 1px solid var(--linha);
		border-radius: var(--raio);
		max-width: calc(100% - 2rem);
		overflow-x: auto;
		scrollbar-width: none;
	}
	.controles button {
		flex: none;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.6rem;
		padding-inline: 1rem;
		background: transparent;
		border: 0;
		border-radius: var(--raio);
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		white-space: nowrap;
		cursor: pointer;
		transition: background-color 0.3s;
	}
	.controles button:hover {
		background: color-mix(in srgb, var(--ink) 10%, transparent);
	}
	.exagero {
		flex: none;
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding-inline: 1rem;
		border-inline: 1px solid var(--linha);
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}
	.exagero input {
		width: 96px;
		accent-color: var(--acento);
	}
	.exagero input:disabled {
		opacity: 0.35;
	}
	.exagero output {
		min-width: 2.6em;
		font-variant-numeric: tabular-nums;
		color: var(--ink-2);
	}

	/* marcadores criados pelo MapLibre (fora do Svelte) */
	:global(.marcador-terreno) {
		display: grid;
		justify-items: center;
		pointer-events: none;
	}
	:global(.marcador-terreno span) {
		padding: 0.45em 0.9em;
		background: color-mix(in srgb, var(--bg) 82%, transparent);
		backdrop-filter: blur(8px);
		color: var(--ink);
		border: 1px solid var(--linha-forte);
		border-radius: var(--raio);
		font-family: var(--font-body);
		font-size: 0.66rem;
		font-weight: 500;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		white-space: nowrap;
	}
	:global(.marcador-terreno::after) {
		content: '';
		width: 1px;
		height: 30px;
		background: linear-gradient(var(--ink), transparent);
	}
	:global(.secao-mapa .maplibregl-ctrl-top-right) {
		margin: 1rem max(0.5rem, calc((100vw - 1320px) / 2 - 10px)) 0 0;
	}
	/* créditos do satélite ficam acima da barra de controles */
	:global(.secao-mapa .maplibregl-ctrl-bottom-right) {
		bottom: 4.6rem;
	}
	:global(.secao-mapa .maplibregl-ctrl-attrib) {
		background: color-mix(in srgb, var(--bg) 82%, transparent);
		color: var(--ink-3);
	}
	:global(.secao-mapa .maplibregl-ctrl-attrib a) {
		color: var(--ink-2);
	}
	:global(.secao-mapa .maplibregl-ctrl-attrib-button) {
		filter: invert(1);
	}
	:global(.secao-mapa .maplibregl-ctrl-group) {
		background: color-mix(in srgb, var(--bg) 80%, transparent);
		border-radius: var(--raio);
	}
	:global(.secao-mapa .maplibregl-ctrl-group button .maplibregl-ctrl-icon) {
		filter: invert(1);
		opacity: 0.8;
	}
	:global(.secao-mapa .maplibregl-ctrl-group button + button) {
		border-top-color: var(--linha);
	}

	@media (max-width: 720px) {
		.hud {
			padding: 0.9rem 1rem;
		}
		.hud strong {
			font-size: 1.5rem;
		}
		.hud-coord {
			display: none;
		}
		.controles {
			left: 0.75rem;
			right: 0.75rem;
			transform: none;
			max-width: none;
		}
		.controles button span {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.espera {
			animation: none;
		}
	}
</style>
