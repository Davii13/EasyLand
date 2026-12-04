<!--
  Primeira tela: mapa 3D da região de atuação do corretor, com um ponto por imóvel à venda.
  Clicar num ponto (ou num cartão) voa até o terreno e destaca o contorno; o cartão leva à página do imóvel.
  O MapLibre carrega logo (é o topo da página). Enquanto isso, a foto do primeiro imóvel serve de fundo.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import 'maplibre-gl/dist/maplibre-gl.css';
	// O MapLibre 6 procura o worker ao lado do próprio arquivo; o Vite não o copia. Informamos a URL explicitamente.
	import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
	import type { Map as MapaML, Marker, StyleSpecification } from 'maplibre-gl';
	import { tema } from '#lib/config/site.ts';
	import { temas } from '#lib/temas.ts';
	import { estiloBase, textosGestos } from '#lib/mapa-base.ts';
	import { centro, limites, type Coord } from '#lib/geo.ts';
	import { areaDoLote, brl, brlCurto, destacar, formatarArea } from '#lib/util.ts';
	import type { Portfolio } from '#lib/tipos.ts';
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';

	let { portfolio }: { portfolio: Portfolio } = $props();

	// os dados vêm da configuração e não mudam com a página aberta
	// svelte-ignore state_referenced_locally
	const { imoveis, regiao, hero } = portfolio;
	const visual = temas[tema].mapa;
	const centros = imoveis.map((i) => centro(i.mapa.contorno));
	const reduzir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	let palco: HTMLDivElement;
	let mapa: MapaML | undefined;
	let marcadores: Marker[] = [];
	const cartoes: Record<string, HTMLElement | undefined> = {};

	let estado = $state<'carregando' | 'pronto' | 'erro'>('carregando');
	let selecionado = $state<string | null>(null);

	function estilo(): StyleSpecification {
		const e = estiloBase(visual, regiao.maptilerKey, regiao.exagero);
		e.sources.lotes = {
			type: 'geojson',
			data: {
				type: 'FeatureCollection',
				features: imoveis.map((i) => ({
					type: 'Feature',
					properties: { slug: i.slug },
					geometry: { type: 'Polygon', coordinates: [[...i.mapa.contorno, i.mapa.contorno[0]]] }
				}))
			}
		};
		e.layers.push(
			{
				id: 'lotes-preenchimento',
				type: 'fill',
				source: 'lotes',
				paint: { 'fill-color': visual.corPreenchimento, 'fill-opacity': 0.25 }
			},
			{
				id: 'lotes-contorno',
				type: 'line',
				source: 'lotes',
				layout: { 'line-join': 'round' },
				paint: { 'line-color': visual.corLote, 'line-width': 1.5, 'line-opacity': 0.8 }
			},
			{
				id: 'lote-ativo',
				type: 'line',
				source: 'lotes',
				filter: ['==', ['get', 'slug'], ''],
				layout: { 'line-join': 'round' },
				paint: { 'line-color': visual.corLote, 'line-width': 3.5 }
			}
		);
		return e;
	}

	function visaoGeral(duracao = 1800) {
		if (!mapa) return;
		if (selecionado) mapa.setFilter('lote-ativo', ['==', ['get', 'slug'], '']);
		selecionado = null;
		const cam = mapa.cameraForBounds(limites(centros), {
			padding: { top: 230, bottom: 250, left: 70, right: 70 },
			bearing: regiao.bearing,
			maxZoom: 13.8
		});
		if (!cam) return;
		const alvo = { center: cam.center, zoom: (cam.zoom ?? 12) - 0.2, pitch: regiao.pitch, bearing: regiao.bearing };
		if (duracao === 0 || reduzir()) mapa.jumpTo(alvo);
		else mapa.flyTo({ ...alvo, duration: duracao, essential: true });
	}

	function selecionar(slug: string) {
		const i = imoveis.find((x) => x.slug === slug);
		if (!i || !mapa) return;
		selecionado = slug;
		mapa.setFilter('lote-ativo', ['==', ['get', 'slug'], slug]);
		const c = centro(i.mapa.contorno);
		const alvo = {
			center: c,
			zoom: 15.2,
			pitch: Math.max(regiao.pitch, 58),
			bearing: i.mapa.bearing,
			// no celular o texto ocupa o topo: o terreno desce para o espaço livre entre o texto e os cartões
			padding: { top: innerWidth < 720 ? 300 : 60, bottom: 190, left: 0, right: 0 }
		};
		if (reduzir()) mapa.jumpTo(alvo);
		else mapa.flyTo({ ...alvo, duration: 2400, essential: true });
		cartoes[slug]?.scrollIntoView({ behavior: reduzir() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
	}

	async function iniciar() {
		try {
			const ml = await import('maplibre-gl');
			ml.setWorkerUrl(urlWorker);
			mapa = new ml.Map({
				container: palco,
				style: estilo(),
				center: centro(centros),
				zoom: 12,
				pitch: regiao.pitch,
				bearing: regiao.bearing,
				maxPitch: 80,
				attributionControl: { compact: true },
				cooperativeGestures: true,
				locale: textosGestos
			});
			mapa.addControl(new ml.NavigationControl({ visualizePitch: true }), 'top-right');

			imoveis.forEach((i, n) => {
				const el = document.createElement('button');
				el.type = 'button';
				el.className = 'pino';
				el.setAttribute('aria-label', `${i.imovel.nome}, ${brl(i.imovel.preco)}. Ver no mapa`);
				el.style.setProperty('--n', String(n));
				const preco = document.createElement('span');
				preco.textContent = brlCurto(i.imovel.preco);
				el.append(preco);
				el.addEventListener('click', () => selecionar(i.slug));
				marcadores.push(new ml.Marker({ element: el, anchor: 'bottom' }).setLngLat(centros[n]).addTo(mapa!));
			});

			visaoGeral(0);
			mapa.once('load', () => (estado = 'pronto'));
			// em conexões lentas os blocos chegam aos poucos: revela o mapa mesmo antes do 'load' completo
			setTimeout(() => estado === 'carregando' && (estado = 'pronto'), 4500);
		} catch (e) {
			console.error(e);
			estado = 'erro';
		}
	}

	// marca o pino do imóvel selecionado
	$effect(() => {
		const atual = selecionado;
		marcadores.forEach((m, n) => m.getElement().classList.toggle('ativo', imoveis[n].slug === atual));
	});

	onMount(() => {
		iniciar();
		return () => mapa?.remove();
	});
</script>

<section id="topo" class="regiao">
	<img class="fundo" src={imoveis[0].fotos.hero.src} alt="" fetchpriority="high" decoding="async" />
	<div class="palco" class:pronto={estado === 'pronto'} bind:this={palco}></div>
	<div class="veu" aria-hidden="true"></div>

	<div class="camada">
		<div class="container texto">
			<p class="rotulo entra">{hero.rotulo}</p>
			<h1 class="entra" style="--atraso:120ms">
				{#each destacar(hero.titulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
			</h1>
			<p class="chamada entra" style="--atraso:240ms">{hero.chamada}</p>
			<div class="acoes entra" style="--atraso:360ms">
				<a class="botao" href="#imoveis">Ver todos os imóveis</a>
				{#if selecionado}
					<button class="botao botao--linha" type="button" onclick={() => visaoGeral()}>Ver a região toda</button>
				{/if}
			</div>
			{#if estado === 'erro'}
				<p class="aviso" role="status">O mapa 3D não abriu neste navegador. A lista de imóveis está logo abaixo.</p>
			{/if}
		</div>

		<div class="trilho" role="list" aria-label="Imóveis no mapa">
			{#each imoveis as i (i.slug)}
				{@const ativo = selecionado === i.slug}
				<article class="card" class:ativo role="listitem" bind:this={cartoes[i.slug]}>
					<button type="button" class="corpo" onclick={() => selecionar(i.slug)} aria-pressed={ativo}>
						<img src={i.fotos.hero.src} alt="" loading="lazy" decoding="async" />
						<span class="info">
							<span class="tipo">{i.imovel.tipo} em {i.imovel.cidade}</span>
							<strong>{i.imovel.nome}</strong>
							<span class="meta">{formatarArea(areaDoLote(i))} <i aria-hidden="true"></i> {brl(i.imovel.preco)}</span>
						</span>
					</button>
					<a class="ver" href="/imovel/{i.slug}">
						Ver imóvel <ArrowRight size={14} weight="light" />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.regiao {
		position: relative;
		height: 100svh;
		min-height: 640px;
		overflow: hidden;
		isolation: isolate;
		background: var(--bg-2);
	}
	.fundo {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: -3;
		filter: saturate(0.8);
	}
	.palco {
		position: absolute;
		inset: 0;
		z-index: -2;
		opacity: 0;
		transition: opacity 1.4s ease;
	}
	.palco.pronto {
		opacity: 1;
	}
	/* véus para o texto e os cartões ficarem legíveis sobre o satélite; não bloqueiam o mapa */
	.veu {
		position: absolute;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		background:
			linear-gradient(180deg, color-mix(in srgb, var(--bg) 78%, transparent) 0%, transparent 24%),
			linear-gradient(90deg, color-mix(in srgb, var(--bg) 82%, transparent) 0%, transparent 52%),
			linear-gradient(0deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 70%, transparent) 14%, transparent 34%);
	}

	.camada {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-rows: auto 1fr auto;
		pointer-events: none;
	}
	.texto {
		grid-row: 1;
		display: grid;
		justify-items: start;
		gap: 1.1rem;
		padding-top: clamp(6.4rem, 14vh, 8.5rem);
	}
	.texto > :global(*) {
		pointer-events: auto;
	}
	h1 {
		max-width: 16ch;
		font-size: calc(clamp(2.5rem, 5vw, 4.6rem) * var(--display-escala));
	}
	.chamada {
		max-width: 38ch;
		font-size: clamp(1rem, 1.3vw, 1.15rem);
		color: var(--ink-2);
	}
	.acoes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 0.8rem;
	}
	.aviso {
		font-size: 0.9rem;
		color: var(--ink-2);
	}

	/* cartões dos imóveis, ancorados embaixo */
	.trilho {
		grid-row: 3;
		display: flex;
		gap: 0.75rem;
		overflow-x: auto;
		padding: 0 max(1rem, calc((100% - 1320px) / 2)) clamp(1.2rem, 3.5vh, 2.2rem);
		scroll-snap-type: x proximity;
		scroll-padding-inline: max(1rem, calc((100% - 1320px) / 2));
		scrollbar-width: none;
		pointer-events: auto;
	}
	.trilho::-webkit-scrollbar {
		display: none;
	}
	@media (min-width: 768px) {
		.trilho {
			padding-inline: max(2.5rem, calc((100% - 1320px) / 2));
			scroll-padding-inline: max(2.5rem, calc((100% - 1320px) / 2));
		}
	}
	.card {
		flex: none;
		width: min(320px, 82vw);
		display: grid;
		scroll-snap-align: start;
		background: color-mix(in srgb, var(--bg) 78%, transparent);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border: 1px solid var(--linha);
		border-radius: var(--raio);
		transition:
			border-color 0.4s,
			background-color 0.4s,
			transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.card:hover {
		transform: translateY(-2px);
	}
	.card.ativo {
		border-color: var(--acento);
		background: color-mix(in srgb, var(--bg) 92%, transparent);
	}
	.corpo {
		display: grid;
		grid-template-columns: 5.2rem minmax(0, 1fr);
		gap: 0.9rem;
		align-items: center;
		padding: 0.7rem;
		background: none;
		border: 0;
		text-align: left;
		cursor: pointer;
	}
	.corpo img {
		width: 5.2rem;
		height: 5.2rem;
		object-fit: cover;
		border-radius: var(--raio);
	}
	.info {
		display: grid;
		gap: 0.15rem;
		min-width: 0;
	}
	.tipo {
		font-size: 0.64rem;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--ink-3);
	}
	.info strong {
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		font-size: calc(1.2rem * var(--display-escala));
		line-height: 1.2;
	}
	.meta {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		font-size: 0.82rem;
		color: var(--ink-2);
		font-variant-numeric: tabular-nums;
	}
	.meta i {
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--ink-3);
	}
	.ver {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.7rem 0.9rem;
		border-top: 1px solid var(--linha);
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		text-decoration: none;
		transition: color 0.3s;
	}
	.ver :global(svg) {
		transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.ver:hover {
		color: var(--acento);
	}
	.ver:hover :global(svg) {
		transform: translateX(4px);
	}

	/* pinos criados pelo MapLibre (fora do Svelte) */
	:global(.pino) {
		display: grid;
		justify-items: center;
		padding: 0;
		background: none;
		border: 0;
		cursor: pointer;
		font-family: var(--font-body);
		animation: pino-entra 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
		animation-delay: calc(0.6s + var(--n, 0) * 140ms);
	}
	:global(.pino span) {
		padding: 0.5em 0.95em;
		background: var(--ink);
		color: var(--bg);
		border-radius: var(--raio);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		white-space: nowrap;
		box-shadow: 0 10px 24px -8px rgba(0, 0, 0, 0.6);
		transition:
			background-color 0.3s,
			color 0.3s,
			transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
	}
	:global(.pino::after) {
		content: '';
		width: 1px;
		height: 22px;
		background: linear-gradient(var(--ink), transparent);
	}
	:global(.pino:hover span) {
		transform: translateY(-2px);
	}
	:global(.pino.ativo span) {
		background: var(--acento);
		transform: scale(1.12);
	}
	:global(.pino:focus-visible span) {
		outline: 2px solid var(--acento);
		outline-offset: 3px;
	}
	@keyframes -global-pino-entra {
		from {
			opacity: 0;
			transform: translateY(-14px);
		}
	}

	:global(.regiao .maplibregl-ctrl-top-right) {
		margin: 5.2rem max(0.5rem, calc((100vw - 1320px) / 2 - 10px)) 0 0;
	}
	/* créditos do satélite acima dos cartões */
	:global(.regiao .maplibregl-ctrl-bottom-right) {
		bottom: 12rem;
	}
	:global(.regiao .maplibregl-ctrl-attrib) {
		background: color-mix(in srgb, var(--bg) 82%, transparent);
		color: var(--ink-3);
	}
	:global(.regiao .maplibregl-ctrl-attrib a) {
		color: var(--ink-2);
	}
	:global(.regiao .maplibregl-ctrl-attrib-button) {
		filter: invert(1);
	}
	:global(.regiao .maplibregl-ctrl-group) {
		background: color-mix(in srgb, var(--bg) 80%, transparent);
		border-radius: var(--raio);
	}
	:global(.regiao .maplibregl-ctrl-group button .maplibregl-ctrl-icon) {
		filter: invert(1);
		opacity: 0.8;
	}
	:global(.regiao .maplibregl-ctrl-group button + button) {
		border-top-color: var(--linha);
	}

	@media (max-width: 720px) {
		.chamada {
			display: none;
		}
		.texto {
			gap: 0.8rem;
			padding-top: 5.6rem;
		}
		h1 {
			font-size: calc(2.1rem * var(--display-escala));
		}
		.acoes {
			margin-top: 0.2rem;
		}
		:global(.regiao .maplibregl-ctrl-top-right) {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.palco {
			transition: none;
		}
		:global(.pino) {
			animation: none;
		}
	}
</style>
