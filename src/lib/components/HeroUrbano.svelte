<!-- Hero dividido: texto sobre fundo escuro à esquerda, foto sangrando até a borda à direita. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import { destacar } from '#lib/util.ts';
	const site = getSite();

	const im = site.imovel;
	const foto = site.fotos.hero;
</script>

<section id="topo" class="hero">
	<div class="texto">
		<p class="rotulo entra">{im.local}</p>
		<h1 class="entra" style="--atraso:120ms">
			{#each destacar(im.titulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
		</h1>
		<p class="chamada entra" style="--atraso:240ms">{im.chamada}</p>
		<div class="acoes entra" style="--atraso:360ms">
			<a class="botao" href="#contato">Agendar visita</a>
			<a class="botao botao--linha" href="#mapa">Explorar em 3D</a>
		</div>
	</div>
	<figure class="foto">
		<img src={foto.src} alt={foto.legenda} fetchpriority="high" decoding="async" />
	</figure>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
		min-height: 100svh;
	}
	.texto {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding: 7rem clamp(2rem, 4vw, 4.5rem) clamp(3.5rem, 9vh, 6rem) max(2.5rem, calc((100vw - 1320px) / 2));
	}
	h1 {
		max-width: 11ch;
		margin-top: 1.6rem;
	}
	.chamada {
		max-width: 36ch;
		margin-top: 1.6rem;
		color: var(--ink-2);
		font-size: clamp(1.02rem, 1.3vw, 1.15rem);
	}
	.acoes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2.6rem;
	}
	.foto {
		position: relative;
		margin: 0;
		overflow: hidden;
	}
	.foto img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		animation: assentar 2.8s cubic-bezier(0.16, 1, 0.3, 1) both;
	}
	.foto::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(90deg, var(--bg) 0%, rgba(20, 19, 17, 0) 22%);
	}
	@keyframes assentar {
		from {
			transform: scale(1.08);
		}
	}
	@media (max-width: 900px) {
		.hero {
			grid-template-columns: 1fr;
			grid-template-rows: 52svh auto;
		}
		.foto {
			order: -1;
		}
		.foto::after {
			background: linear-gradient(0deg, var(--bg) 0%, rgba(20, 19, 17, 0) 40%);
		}
		.texto {
			padding: 0 1rem 3.5rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.foto img {
			animation: none;
		}
	}
</style>
