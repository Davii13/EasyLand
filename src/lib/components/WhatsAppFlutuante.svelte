<script lang="ts">
	import { onMount } from 'svelte';
	import { observar } from '#lib/util.ts';
	import WhatsappLogo from 'phosphor-svelte/lib/WhatsappLogo';

	let { link }: { link: string } = $props();

	let topoNaTela = $state(true);
	let contatoNaTela = $state(false);
	// aparece depois do topo e some na seção de contato (que já tem o próprio botão)
	const visivel = $derived(!topoNaTela && !contatoNaTela);

	onMount(() => {
		const topo = document.getElementById('topo');
		const contato = document.getElementById('contato');
		const parar = [
			topo && observar(topo, (v) => (topoNaTela = v), '-30% 0px 0px 0px'),
			contato && observar(contato, (v) => (contatoNaTela = v), '0px 0px -25% 0px')
		];
		return () => parar.forEach((p) => p && p());
	});
</script>

<a class="flutuante" class:visivel href={link} target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
	<WhatsappLogo size={26} weight="light" />
</a>

<style>
	.flutuante {
		position: fixed;
		right: 1.25rem;
		bottom: 1.25rem;
		z-index: 40;
		display: grid;
		place-items: center;
		width: 3.5rem;
		height: 3.5rem;
		background: var(--botao-bg);
		color: var(--botao-ink);
		border-radius: 50%;
		box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.55);
		transform: translateY(160%);
		transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.flutuante.visivel {
		transform: none;
	}
	:global([data-theme='urbano']) .flutuante {
		border-radius: 0;
	}
</style>
