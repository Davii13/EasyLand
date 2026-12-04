<!-- Planta do lote (gerada do contorno real) ao lado da ficha técnica em grade de duas colunas. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import { areaDoLote, destacar, formatarArea, formatarMetros, perimetroDoLote } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	import PlantaLote from './PlantaLote.svelte';
	const site = getSite();

	const itens: [string, string][] = [
		['Área total', formatarArea(areaDoLote(site))],
		['Perímetro', formatarMetros(perimetroDoLote(site))],
		...site.ficha.itens
	];
</script>

<section id="detalhes" class="secao">
	<div class="container grade">
		<figure class="planta revelar" use:revelar>
			<PlantaLote contorno={site.mapa.contorno} />
			<figcaption>Planta do lote com medidas em metros</figcaption>
		</figure>

		<div>
			<h2 class="revelar" use:revelar>
				{#each destacar(site.ficha.titulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
			</h2>
			<dl class="itens">
				{#each itens as [rotulo, valor], i (rotulo)}
					<div class="revelar" use:revelar style="--atraso:{(i % 2) * 80}ms">
						<dt>{rotulo}</dt>
						<dd>{valor}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<style>
	.grade {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: clamp(3rem, 8vw, 8rem);
		align-items: center;
	}
	.planta {
		margin: 0;
		padding: clamp(1.5rem, 3vw, 2.5rem);
		color: var(--ink-2);
		border: 1px solid var(--linha);
		border-radius: var(--arco);
	}
	:global([data-theme='rural']) .planta {
		padding-top: clamp(3rem, 6vw, 5rem);
	}
	figcaption {
		margin-top: 1rem;
		text-align: center;
		font-size: 0.82rem;
		color: var(--ink-3);
	}
	.itens {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2.2rem 2.5rem;
		margin: 3rem 0 0;
	}
	dt {
		font-size: 0.85rem;
		color: var(--ink-3);
	}
	dd {
		margin: 0.35rem 0 0;
		font-size: 1.08rem;
		color: var(--ink);
	}
	@media (max-width: 860px) {
		.grade {
			grid-template-columns: 1fr;
		}
		.planta {
			max-width: 460px;
		}
	}
	@media (max-width: 480px) {
		.itens {
			grid-template-columns: 1fr;
		}
	}
</style>
