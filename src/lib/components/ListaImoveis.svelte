<!-- Todos os imóveis do corretor em cartões de foto. Cada cartão leva à página do imóvel. -->
<script lang="ts">
	import type { Portfolio } from '#lib/tipos.ts';
	import { areaDoLote, brl, destacar, formatarArea } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight';

	let { portfolio }: { portfolio: Portfolio } = $props();
	// svelte-ignore state_referenced_locally
	const { imoveis, textos } = portfolio;
</script>

<section id="imoveis" class="secao">
	<div class="container">
		<h2 class="revelar" use:revelar>
			{#each destacar(textos.imoveisTitulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
		</h2>

		<ul class="grade">
			{#each imoveis as i, n (i.slug)}
				<li class="revelar" use:revelar style="--atraso:{n * 100}ms">
					<a href="/imovel/{i.slug}">
						<div class="foto">
							<img src={i.fotos.hero.src} alt={i.fotos.hero.legenda} loading="lazy" decoding="async" />
							<span class="seta" aria-hidden="true"><ArrowUpRight size={20} weight="light" /></span>
						</div>
						<p class="tipo">{i.imovel.tipo} em {i.imovel.cidade}/{i.imovel.uf}</p>
						<h3>{i.imovel.nome}</h3>
						<p class="meta">
							<span>{formatarArea(areaDoLote(i))}</span>
							<span class="preco">{brl(i.imovel.preco)}</span>
						</p>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	h2 {
		max-width: 16ch;
		margin-bottom: clamp(2.5rem, 5vw, 4rem);
	}
	.grade {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
		gap: clamp(2rem, 4vw, 3.5rem) clamp(1.5rem, 3vw, 2.5rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	@media (min-width: 960px) {
		/* o cartão do meio desce um pouco: ritmo mais editorial que uma grade reta */
		.grade li:nth-child(3n + 2) {
			margin-top: 3.5rem;
		}
	}
	a {
		display: grid;
		gap: 0.5rem;
		text-decoration: none;
	}
	.foto {
		position: relative;
		aspect-ratio: 4 / 5;
		margin-bottom: 0.9rem;
		overflow: hidden;
		border-radius: var(--arco);
		background: var(--bg-2);
	}
	.foto img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
	}
	a:hover .foto img {
		transform: scale(1.05);
	}
	.seta {
		position: absolute;
		right: 1rem;
		bottom: 1rem;
		display: grid;
		place-items: center;
		width: 2.8rem;
		height: 2.8rem;
		background: var(--ink);
		color: var(--bg);
		border-radius: var(--raio);
		transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
	}
	a:hover .seta {
		transform: translate(3px, -3px);
	}
	.tipo {
		font-size: 0.68rem;
		font-weight: 500;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--ink-3);
	}
	h3 {
		font-size: calc(1.7rem * var(--display-escala));
		line-height: 1.15;
	}
	.meta {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding-top: 0.8rem;
		margin-top: 0.3rem;
		border-top: 1px solid var(--linha);
		color: var(--ink-2);
		font-variant-numeric: tabular-nums;
	}
	.preco {
		color: var(--ink);
		font-weight: 500;
	}
</style>
