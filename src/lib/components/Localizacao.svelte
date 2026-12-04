<!-- Texto e rota à esquerda; tempos de deslocamento numa grade 2x2 com divisórias finas à direita. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import { centro } from '#lib/geo.ts';
	import { destacar } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';
	const site = getSite();

	const im = site.imovel;
	const [lon, lat] = centro(site.mapa.contorno);
	const rota = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
</script>

<section id="localizacao" class="secao local">
	<div class="container grade">
		<div class="texto revelar" use:revelar>
			<h2>
				{#each destacar(site.textos.localTitulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
			</h2>
			<p class="texto-apoio">{im.endereco}, {im.cidade}/{im.uf}</p>
			<a class="botao botao--linha" href={rota} target="_blank" rel="noopener">
				Traçar rota <ArrowUpRight size={16} weight="light" />
			</a>
		</div>

		<ul class="tempos">
			{#each site.distancias as d, i (i)}
				<li class="revelar" use:revelar style="--atraso:{i * 90}ms">
					<strong>{d.tempo}</strong>
					<span>até {d.lugar}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.local {
		background: var(--bg-2);
	}
	.grade {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: clamp(3rem, 8vw, 7rem);
		align-items: center;
	}
	.texto {
		display: grid;
		gap: 1.5rem;
		justify-items: start;
	}
	h2 {
		max-width: 13ch;
	}
	.texto .botao {
		margin-top: 0.8rem;
	}
	.tempos {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		background: var(--linha);
		border: 1px solid var(--linha);
	}
	li {
		display: grid;
		gap: 0.5rem;
		align-content: end;
		min-height: 11rem;
		padding: 1.8rem;
		background: var(--bg-2);
		transition: background-color 0.4s;
	}
	li:hover {
		background: var(--superficie);
	}
	strong {
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		font-size: calc(clamp(2rem, 3.4vw, 2.9rem) * var(--display-escala));
		line-height: 1;
	}
	span {
		font-size: 0.92rem;
		color: var(--ink-2);
	}
	@media (max-width: 860px) {
		.grade {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 480px) {
		li {
			min-height: 8.5rem;
			padding: 1.3rem;
		}
	}
</style>
