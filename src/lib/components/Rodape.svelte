<script lang="ts">
	interface Props {
		marca: string;
		local: string;
		corretor: string;
		whatsapp: string;
		telefone: string;
		creci: string;
	}
	let { marca, local, corretor, whatsapp, telefone, creci }: Props = $props();
	const ano = new Date().getFullYear();
</script>

<footer>
	<div class="container grade">
		<div>
			<p class="marca">{marca}</p>
			<p class="apoio">{local}</p>
		</div>
		<div>
			<p class="apoio">{corretor}</p>
			<a class="apoio" href="tel:+{whatsapp}">{telefone}</a>
		</div>
		<div class="direita">
			<p class="apoio">{creci}</p>
			<p class="apoio">© {ano}. Valores sujeitos a alteração.</p>
		</div>
	</div>
</footer>

<style>
	footer {
		padding-block: 3.5rem;
		border-top: 1px solid var(--linha);
	}
	.grade {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 2rem;
	}
	.grade > div {
		display: grid;
		gap: 0.3rem;
		align-content: start;
	}
	.marca {
		font-family: var(--font-display);
		font-weight: var(--display-peso);
		letter-spacing: 0.34em;
		text-transform: uppercase;
		margin-bottom: 0.4rem;
	}
	.apoio {
		font-size: 0.85rem;
		color: var(--ink-3);
		text-decoration: none;
	}
	.direita {
		text-align: right;
	}
	@media (max-width: 720px) {
		.grade {
			grid-template-columns: 1fr;
		}
		.direita {
			text-align: left;
		}
	}
</style>
