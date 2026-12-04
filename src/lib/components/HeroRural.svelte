<!-- Hero de ponta a ponta: foto cheia, véu escuro e texto ancorado embaixo à esquerda. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import { destacar } from '#lib/util.ts';
	const site = getSite();

	const im = site.imovel;
	const foto = site.fotos.hero;
</script>

<section id="topo" class="hero">
	<img class="foto" src={foto.src} alt={foto.legenda} fetchpriority="high" decoding="async" />
	<div class="veu" aria-hidden="true"></div>

	<div class="container conteudo">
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
</section>

<style>
	.hero {
		position: relative;
		min-height: 100svh;
		display: grid;
		align-items: end;
		overflow: hidden;
		isolation: isolate;
	}
	.foto {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: -2;
		animation: assentar 2.8s cubic-bezier(0.16, 1, 0.3, 1) both;
	}
	@keyframes assentar {
		from {
			transform: scale(1.08);
		}
	}
	.veu {
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			linear-gradient(180deg, rgba(15, 32, 24, 0.55) 0%, rgba(15, 32, 24, 0) 26%),
			linear-gradient(0deg, var(--bg) 0%, rgba(15, 32, 24, 0.82) 22%, rgba(15, 32, 24, 0.25) 58%, rgba(15, 32, 24, 0) 75%),
			linear-gradient(90deg, rgba(15, 32, 24, 0.45) 0%, rgba(15, 32, 24, 0) 55%);
	}
	.conteudo {
		padding-bottom: clamp(3.5rem, 9vh, 6.5rem);
	}
	h1 {
		max-width: 13ch;
		margin-top: 1.4rem;
	}
	.chamada {
		max-width: 40ch;
		margin-top: 1.6rem;
		font-size: clamp(1.05rem, 1.4vw, 1.22rem);
		color: var(--ink-2);
	}
	.acoes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2.6rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.foto {
			animation: none;
		}
	}
</style>
