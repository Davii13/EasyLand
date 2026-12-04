<script lang="ts">
	import { onMount } from 'svelte';
	import { observar } from '#lib/util.ts';

	interface Props {
		marca: string;
		/** Endereço do logo (a página do corretor, a partir de um imóvel). */
		inicio?: string;
		links: { rotulo: string; href: string }[];
		cta: { rotulo: string; href: string };
	}
	let { marca, inicio = '#topo', links, cta }: Props = $props();

	let sentinela: HTMLDivElement;
	let solido = $state(false);

	// fica sólida assim que a página rola um pouco (sem listener de scroll)
	onMount(() => observar(sentinela, (v) => (solido = !v)));
</script>

<div class="sentinela" bind:this={sentinela} aria-hidden="true"></div>

<header class="nav" class:solido>
	<div class="container linha">
		<a href={inicio} class="marca">{marca}</a>
		<nav aria-label="Seções da página">
			{#each links as l (l.href)}
				<a href={l.href}>{l.rotulo}</a>
			{/each}
		</nav>
		<a class="botao botao--linha botao--compacto" href={cta.href}>{cta.rotulo}</a>
	</div>
</header>

<style>
	.sentinela {
		position: absolute;
		top: 0;
		height: 120px;
		width: 1px;
		pointer-events: none;
	}
	.nav {
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		height: 76px;
		display: flex;
		align-items: center;
		border-bottom: 1px solid transparent;
		transition:
			background-color 0.5s,
			border-color 0.5s,
			height 0.5s;
	}
	.nav.solido {
		height: 64px;
		background: color-mix(in srgb, var(--bg) 88%, transparent);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-color: var(--linha);
	}
	.linha {
		display: flex;
		align-items: center;
		gap: 2.5rem;
	}
	.marca {
		margin-right: auto;
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		font-size: 1rem;
		letter-spacing: 0.34em;
		text-transform: uppercase;
		text-decoration: none;
	}
	nav {
		display: flex;
		gap: 2.2rem;
	}
	nav a {
		position: relative;
		font-size: 0.72rem;
		font-weight: 500;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--ink-2);
		transition: color 0.3s;
	}
	nav a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -6px;
		height: 1px;
		background: currentColor;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
	}
	nav a:hover {
		color: var(--ink);
	}
	nav a:hover::after {
		transform: scaleX(1);
	}
	:global([data-theme='urbano']) .marca {
		letter-spacing: 0.42em;
		font-size: 1.1rem;
	}
	@media (max-width: 960px) {
		nav {
			display: none;
		}
	}
	.marca {
		white-space: nowrap;
	}
	@media (max-width: 560px) {
		.linha {
			gap: 1rem;
		}
		.marca,
		:global([data-theme='urbano']) .marca {
			font-size: 0.9rem;
			letter-spacing: 0.22em;
		}
	}
</style>
