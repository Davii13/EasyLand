<!-- Foto de fundo com véu; formulário que monta a mensagem e abre o WhatsApp (sem servidor). -->
<script lang="ts">
	import { destacar, linkWhatsApp } from '#lib/util.ts';
	import { revelar } from '#lib/revelar.ts';
	import Phone from 'phosphor-svelte/lib/Phone';
	import type { Foto } from '#lib/tipos.ts';

	interface Props {
		foto: Foto;
		rotulo: string;
		/** Use *asteriscos* para destacar palavras. */
		titulo: string;
		texto: string;
		whatsapp: string;
		telefone: string;
		/** Pergunta do formulário e as opções de resposta. */
		pergunta: string;
		opcoes: string[];
		botao: string;
		/** Monta a mensagem enviada no WhatsApp. */
		mensagem: (nome: string, escolha: string) => string;
	}
	let { foto, rotulo, titulo, texto, whatsapp, telefone, pergunta, opcoes, botao, mensagem }: Props = $props();

	let nome = $state('');
	let escolha = $state('');
	let erro = $state('');
	// svelte-ignore state_referenced_locally
	escolha = opcoes[0];

	function enviar(e: SubmitEvent) {
		e.preventDefault();
		if (nome.trim().length < 2) {
			erro = 'Digite seu nome para o corretor saber com quem está falando.';
			return;
		}
		erro = '';
		window.open(linkWhatsApp(whatsapp, mensagem(nome.trim(), escolha)), '_blank', 'noopener');
	}
</script>

<section id="contato" class="contato">
	<img class="foto" src={foto.src} alt="" loading="lazy" decoding="async" />
	<div class="veu" aria-hidden="true"></div>

	<div class="container grade secao">
		<div class="texto revelar" use:revelar>
			<p class="rotulo">{rotulo}</p>
			<h2>
				{#each destacar(titulo) as p, i (i)}{#if p.enfase}<em>{p.texto}</em>{:else}{p.texto}{/if}{/each}
			</h2>
			<p class="texto-apoio">{texto}</p>
			<a class="telefone" href="tel:+{whatsapp}">
				<Phone size={18} weight="light" />
				{telefone}
			</a>
		</div>

		<form class="revelar" use:revelar style="--atraso:120ms" onsubmit={enviar} novalidate>
			<div class="campo">
				<label for="nome">Seu nome</label>
				<input
					id="nome"
					bind:value={nome}
					autocomplete="name"
					aria-describedby="nome-ajuda"
					aria-invalid={erro ? 'true' : undefined}
				/>
				{#if erro}
					<p class="erro" id="nome-ajuda" role="alert">{erro}</p>
				{:else}
					<p class="ajuda" id="nome-ajuda">Usamos só para identificar sua mensagem.</p>
				{/if}
			</div>

			<fieldset>
				<legend>{pergunta}</legend>
				<div class="opcoes">
					{#each opcoes as o (o)}
						<label class="opcao">
							<input type="radio" name="quando" value={o} bind:group={escolha} />
							<span>{o}</span>
						</label>
					{/each}
				</div>
			</fieldset>

			<button class="botao" type="submit">{botao}</button>
		</form>
	</div>
</section>

<style>
	.contato {
		position: relative;
		isolation: isolate;
		overflow: hidden;
	}
	.foto {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		z-index: -2;
	}
	.veu {
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 55%, transparent) 30%, color-mix(in srgb, var(--bg) 70%, transparent) 70%, var(--bg) 100%),
			linear-gradient(90deg, color-mix(in srgb, var(--bg) 70%, transparent), transparent 70%);
	}
	.grade {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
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
	.telefone {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		margin-top: 0.5rem;
		text-decoration: none;
		font-size: 1.05rem;
		border-bottom: 1px solid var(--linha-forte);
		padding-bottom: 0.25rem;
	}

	form {
		display: grid;
		gap: 1.8rem;
		padding: clamp(1.6rem, 3.5vw, 2.6rem);
		background: color-mix(in srgb, var(--bg) 86%, transparent);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
		border: 1px solid var(--linha);
		border-radius: var(--raio);
	}
	.campo {
		display: grid;
		gap: 0.5rem;
	}
	label[for],
	legend {
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--ink);
	}
	input:not([type='radio']) {
		min-height: 3.25rem;
		padding: 0 1rem;
		background: color-mix(in srgb, var(--ink) 6%, transparent);
		border: 1px solid var(--linha-forte);
		border-radius: var(--raio);
		transition: border-color 0.3s;
	}
	input:not([type='radio']):focus {
		outline: none;
		border-color: var(--acento);
	}
	input[aria-invalid='true'] {
		border-color: #e8a28f;
	}
	.ajuda,
	.erro {
		font-size: 0.8rem;
		color: var(--ink-3);
	}
	.erro {
		color: #f0b4a4;
	}
	fieldset {
		margin: 0;
		padding: 0;
		border: 0;
	}
	legend {
		margin-bottom: 0.7rem;
	}
	.opcoes {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.opcao input {
		position: absolute;
		opacity: 0;
	}
	.opcao span {
		display: inline-block;
		padding: 0.65em 1.1em;
		border: 1px solid var(--linha-forte);
		border-radius: var(--raio);
		font-size: 0.88rem;
		cursor: pointer;
		transition:
			background-color 0.3s,
			color 0.3s,
			border-color 0.3s;
	}
	.opcao input:checked + span {
		background: var(--ink);
		color: var(--bg);
		border-color: var(--ink);
	}
	.opcao input:focus-visible + span {
		outline: 1.5px solid var(--acento);
		outline-offset: 3px;
	}
	form .botao {
		width: 100%;
	}
	@media (max-width: 860px) {
		.grade {
			grid-template-columns: 1fr;
		}
	}
</style>
