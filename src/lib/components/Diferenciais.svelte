<!-- Cards em arco alternado (arco em cima / arco embaixo) com deslocamento vertical. No urbano viram retângulos. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import { destacar } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	import Icone from './Icone.svelte';
	const site = getSite();

	const d = site.diferenciais;
</script>

<section class="secao diferenciais">
	<div class="container">
		<h2 class="revelar" use:revelar>
			{#each destacar(d.titulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
		</h2>

		<ul class="cards">
			{#each d.itens as item, i (i)}
				<li class="card revelar" class:invertido={i % 2 === 1} use:revelar style="--atraso:{i * 110}ms">
					<span class="icone"><Icone nome={item.icone} /></span>
					<h3>{item.titulo}</h3>
					<p>{item.texto}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.diferenciais {
		background: var(--bg-2);
	}
	h2 {
		max-width: 16ch;
		margin-inline: auto;
		text-align: center;
	}
	.cards {
		list-style: none;
		margin: clamp(3.5rem, 7vw, 5.5rem) 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: clamp(0.9rem, 1.6vw, 1.4rem);
		align-items: start;
	}
	.card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.2rem;
		padding: 3.4rem 1.6rem 2.8rem;
		text-align: center;
		background: color-mix(in srgb, var(--superficie) 70%, transparent);
		border: 1px solid var(--linha);
		border-radius: 160px 160px 14px 14px;
		transition:
			transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			border-color 0.6s,
			background-color 0.6s;
	}
	.card.invertido {
		margin-top: 3rem;
		padding: 2.8rem 1.6rem 3.4rem;
		border-radius: 14px 14px 160px 160px;
	}
	.card:hover {
		transform: translateY(-4px);
		border-color: var(--linha-forte);
		background: var(--superficie);
	}
	.icone {
		display: grid;
		place-items: center;
		width: 4.4rem;
		height: 4.4rem;
		border: 1px solid var(--linha-forte);
		border-radius: 50%;
		color: var(--acento);
	}
	h3 {
		font-family: var(--font-body);
		font-size: 0.8rem;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}
	p {
		max-width: 24ch;
		font-size: 0.95rem;
		color: var(--ink-2);
	}

	/* urbano: retângulos com filete de cor no topo */
	:global([data-theme='urbano']) .card,
	:global([data-theme='urbano']) .card.invertido {
		border-radius: 0;
		border-top: 1px solid var(--acento);
		align-items: flex-start;
		text-align: left;
		padding: 2.4rem 1.8rem 2.6rem;
	}
	:global([data-theme='urbano']) .icone {
		border: 0;
		width: auto;
		height: auto;
	}

	@media (max-width: 1000px) {
		.cards {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 560px) {
		.cards {
			grid-template-columns: 1fr;
		}
		.card.invertido {
			margin-top: 0;
		}
	}
</style>
