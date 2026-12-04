<script lang="ts">
	import { portfolio } from '#lib/config/site.ts';
	import { linkWhatsApp } from '#lib/util.ts';
	import Nav from '#lib/components/Nav.svelte';
	import MapaRegiao from '#lib/components/MapaRegiao.svelte';
	import ListaImoveis from '#lib/components/ListaImoveis.svelte';
	import Contato from '#lib/components/Contato.svelte';
	import Rodape from '#lib/components/Rodape.svelte';
	import WhatsAppFlutuante from '#lib/components/WhatsAppFlutuante.svelte';

	const p = portfolio;
	const quantidade = p.imoveis.length;
	const titulo = `${p.marca}: imóveis à venda em ${p.regiao.nome}`;
	const descricao = p.hero.chamada;
	const tipos = [...new Set(p.imoveis.map((i) => i.imovel.tipo))];
</script>

<svelte:head>
	<title>{titulo}</title>
	<meta name="description" content={descricao} />
	<meta property="og:title" content={titulo} />
	<meta property="og:description" content={descricao} />
	<meta property="og:image" content={p.imoveis[0].fotos.hero.src} />
	<link rel="preload" as="image" href={p.imoveis[0].fotos.hero.src} fetchpriority="high" />
</svelte:head>

<Nav
	marca={p.marca}
	links={[
		{ rotulo: 'Mapa', href: '#topo' },
		{ rotulo: `Imóveis (${quantidade})`, href: '#imoveis' },
		{ rotulo: 'Contato', href: '#contato' }
	]}
	cta={{ rotulo: 'Falar com o corretor', href: '#contato' }}
/>

<main>
	<MapaRegiao portfolio={p} />
	<ListaImoveis portfolio={p} />
	<Contato
		foto={p.fotoContato}
		rotulo="Atendimento direto"
		titulo={p.textos.contatoTitulo}
		texto={p.textos.contatoTexto}
		whatsapp={p.whatsapp}
		telefone={p.telefone}
		pergunta="O que você procura?"
		opcoes={[...tipos, 'Ainda não sei']}
		botao="Conversar no WhatsApp"
		mensagem={(nome, procura) =>
			`Olá, ${p.corretor.split(' ')[0]}! Sou ${nome} e procuro: ${procura.toLowerCase()}. Pode me ajudar?`}
	/>
</main>

<Rodape marca={p.marca} local={p.regiao.nome} corretor={p.corretor} whatsapp={p.whatsapp} telefone={p.telefone} creci={p.creci} />
<WhatsAppFlutuante link={linkWhatsApp(p.whatsapp, p.mensagem)} />
