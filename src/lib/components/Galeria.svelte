<!-- Faixa horizontal com rolagem por encaixe, setas e ampliação em tela cheia. -->
<script lang="ts">
	import { getSite } from '#lib/contexto.ts';
	import type { Foto } from '#lib/tipos.ts';
	import { revelar } from '#lib/revelar.ts';
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import X from 'phosphor-svelte/lib/X';
	const site = getSite();

	const fotos = site.fotos.galeria;

	let trilho: HTMLDivElement;
	let dialogo: HTMLDialogElement;
	let atual = $state<Foto | null>(null);

	function mover(direcao: 1 | -1) {
		const item = trilho.querySelector<HTMLElement>('.item');
		trilho.scrollBy({ left: direcao * ((item?.offsetWidth ?? 400) + 24), behavior: 'smooth' });
	}

	function abrir(f: Foto) {
		atual = f;
		dialogo.showModal();
	}
</script>

<section id="galeria" class="secao">
	<div class="container cabeca revelar" use:revelar>
		<h2>{site.textos.galeriaTitulo}</h2>
		<div class="setas">
			<button type="button" onclick={() => mover(-1)} aria-label="Fotos anteriores"><ArrowLeft size={20} weight="light" /></button>
			<button type="button" onclick={() => mover(1)} aria-label="Próximas fotos"><ArrowRight size={20} weight="light" /></button>
		</div>
	</div>

	<div class="trilho" bind:this={trilho}>
		{#each fotos as f, i (i)}
			<figure class="item revelar" class:alto={i % 2 === 0} use:revelar style="--atraso:{Math.min(i, 3) * 90}ms">
				<button type="button" onclick={() => abrir(f)} aria-label="Ampliar foto: {f.legenda}">
					<img src={f.src} alt={f.legenda} loading="lazy" decoding="async" />
				</button>
				<figcaption>{f.legenda}</figcaption>
			</figure>
		{/each}
	</div>

	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
	<dialog bind:this={dialogo} onclick={(e) => e.target === dialogo && dialogo.close()} aria-label="Foto ampliada">
		{#if atual}
			<img src={atual.src} alt={atual.legenda} />
			<p>{atual.legenda}</p>
		{/if}
		<button type="button" class="fechar" onclick={() => dialogo.close()} aria-label="Fechar"><X size={22} weight="light" /></button>
	</dialog>
</section>

<style>
	.cabeca {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 2rem;
		margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
	}
	.setas {
		display: flex;
		gap: 0.6rem;
	}
	.setas button {
		display: grid;
		place-items: center;
		width: 3.25rem;
		height: 3.25rem;
		background: transparent;
		border: 1px solid var(--linha-forte);
		border-radius: 50%;
		cursor: pointer;
		transition:
			background-color 0.3s,
			color 0.3s;
	}
	.setas button:hover {
		background: var(--ink);
		color: var(--bg);
	}
	:global([data-theme='urbano']) .setas button {
		border-radius: 0;
	}

	.trilho {
		--margem: max(1rem, calc((100vw - 1320px) / 2));
		display: flex;
		gap: 1.5rem;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: var(--margem);
		padding-inline: var(--margem);
		padding-bottom: 0.5rem;
		scrollbar-width: none;
		align-items: flex-start;
	}
	@media (min-width: 768px) {
		.trilho {
			--margem: max(2.5rem, calc((100vw - 1320px) / 2));
		}
	}
	.trilho::-webkit-scrollbar {
		display: none;
	}
	.item {
		flex: none;
		width: clamp(260px, 30vw, 430px);
		margin: 0;
		scroll-snap-align: start;
	}
	.item button {
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: var(--superficie);
		overflow: hidden;
		cursor: zoom-in;
		aspect-ratio: 4 / 5;
		border-radius: var(--raio);
	}
	.item.alto button {
		aspect-ratio: 3 / 4;
		border-radius: var(--arco);
	}
	.item:not(.alto) {
		margin-top: 4rem;
	}
	.item img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.item button:hover img {
		transform: scale(1.05);
	}
	figcaption {
		margin-top: 1rem;
		font-size: 0.9rem;
		color: var(--ink-2);
	}

	dialog {
		max-width: min(1200px, 94vw);
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--ink);
	}
	dialog::backdrop {
		background: color-mix(in srgb, var(--bg) 94%, transparent);
	}
	dialog img {
		max-height: 84vh;
		width: auto;
		margin-inline: auto;
	}
	dialog p {
		margin-top: 1rem;
		text-align: center;
		color: var(--ink-2);
	}
	.fechar {
		position: fixed;
		top: 1.2rem;
		right: 1.2rem;
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		background: transparent;
		border: 1px solid var(--linha-forte);
		border-radius: 50%;
		cursor: pointer;
	}

	@media (max-width: 640px) {
		.item:not(.alto) {
			margin-top: 0;
		}
		.item {
			width: 78vw;
		}
	}
</style>
