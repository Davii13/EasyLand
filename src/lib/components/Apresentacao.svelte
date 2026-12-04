<!-- Texto + números à esquerda; foto principal (arco no rural) com segunda foto sobreposta à direita. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import { areaDoLote, brl, destacar, formatarArea } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	const site = getSite();

	const ap = site.apresentacao;
	const [principal, secundaria] = site.fotos.apresentacao;
	const fatos = [{ valor: formatarArea(areaDoLote(site)), rotulo: 'de área total' }, ...ap.fatos];
</script>

<section id="apresentacao" class="secao">
	<div class="container grade">
		<div class="texto">
			<h2 class="revelar" use:revelar>
				{#each destacar(ap.titulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
			</h2>
			<p class="texto-apoio revelar" use:revelar style="--atraso:100ms">{ap.texto}</p>

			<dl class="fatos">
				{#each fatos as f, i (i)}
					<div class="revelar" use:revelar style="--atraso:{i * 80}ms">
						<dt>{f.rotulo}</dt>
						<dd>{f.valor}</dd>
					</div>
				{/each}
			</dl>

			<div class="preco revelar" use:revelar>
				<span>Valor de venda</span>
				<strong>{brl(site.imovel.preco)}</strong>
				<p>{site.imovel.condicoes}</p>
			</div>
		</div>

		<div class="imagens">
			<img class="principal revelar" use:revelar src={principal.src} alt={principal.legenda} loading="lazy" decoding="async" />
			<img
				class="secundaria revelar"
				use:revelar
				style="--atraso:180ms"
				src={secundaria.src}
				alt={secundaria.legenda}
				loading="lazy"
				decoding="async"
			/>
		</div>
	</div>
</section>

<style>
	.grade {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(3rem, 8vw, 8rem);
		align-items: center;
	}
	h2 {
		max-width: 14ch;
	}
	.texto-apoio {
		margin-top: 1.6rem;
	}

	.fatos {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2.2rem 2rem;
		margin: 3.5rem 0 0;
	}
	.fatos div {
		display: flex;
		flex-direction: column-reverse;
		gap: 0.3rem;
	}
	dt {
		font-size: 0.88rem;
		color: var(--ink-3);
	}
	dd {
		margin: 0;
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		font-size: calc(clamp(2rem, 3.2vw, 2.8rem) * var(--display-escala));
		line-height: 1;
	}

	.preco {
		display: grid;
		gap: 0.35rem;
		margin-top: 3.5rem;
		padding-top: 1.8rem;
		border-top: 1px solid var(--linha);
	}
	.preco span {
		font-size: 0.88rem;
		color: var(--ink-3);
	}
	.preco strong {
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		font-size: calc(clamp(1.8rem, 2.6vw, 2.3rem) * var(--display-escala));
		color: var(--acento);
		line-height: 1.1;
	}
	.preco p {
		max-width: 42ch;
		font-size: 0.92rem;
		color: var(--ink-2);
	}

	.imagens {
		position: relative;
		padding-bottom: 18%;
	}
	.principal {
		width: 82%;
		margin-left: auto;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		border-radius: var(--arco);
	}
	.secundaria {
		position: absolute;
		left: 0;
		bottom: 0;
		width: 46%;
		aspect-ratio: 1;
		object-fit: cover;
		border: 8px solid var(--bg);
		border-radius: var(--raio);
	}

	@media (max-width: 860px) {
		.grade {
			grid-template-columns: 1fr;
		}
		.imagens {
			order: -1;
			max-width: 520px;
		}
	}
</style>
