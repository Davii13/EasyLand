<script lang="ts">
	import { tema } from '#lib/config/site.ts';
	import { definirSite } from '#lib/contexto.ts';
	import { linkWhatsApp } from '#lib/util.ts';
	import Nav from '#lib/components/Nav.svelte';
	import HeroRural from '#lib/components/HeroRural.svelte';
	import HeroUrbano from '#lib/components/HeroUrbano.svelte';
	import Apresentacao from '#lib/components/Apresentacao.svelte';
	import Diferenciais from '#lib/components/Diferenciais.svelte';
	import Mapa3D from '#lib/components/Mapa3D.svelte';
	import Galeria from '#lib/components/Galeria.svelte';
	import Ficha from '#lib/components/Ficha.svelte';
	import Localizacao from '#lib/components/Localizacao.svelte';
	import Contato from '#lib/components/Contato.svelte';
	import Rodape from '#lib/components/Rodape.svelte';
	import WhatsAppFlutuante from '#lib/components/WhatsAppFlutuante.svelte';

	let { data } = $props();

	// os dados vêm da rota e não mudam enquanto a página estiver aberta
	// svelte-ignore state_referenced_locally
	const site = data.site;
	definirSite(site);

	const im = site.imovel;
	const titulo = `${im.nome}, ${im.tipo.toLowerCase()} em ${im.cidade}/${im.uf}`;
</script>

<svelte:head>
	<title>{titulo}</title>
	<meta name="description" content={im.chamada} />
	<meta property="og:title" content={titulo} />
	<meta property="og:description" content={im.chamada} />
	<meta property="og:image" content={site.fotos.hero.src} />
	<link rel="preload" as="image" href={site.fotos.hero.src} fetchpriority="high" />
</svelte:head>

<Nav
	marca={site.marca}
	inicio="/"
	links={[
		{ rotulo: 'Todos os imóveis', href: '/' },
		{ rotulo: 'Terreno em 3D', href: '#mapa' },
		{ rotulo: 'Galeria', href: '#galeria' },
		{ rotulo: 'Localização', href: '#localizacao' }
	]}
	cta={{ rotulo: 'Agendar visita', href: '#contato' }}
/>

<main>
	{#if tema === 'rural'}
		<HeroRural />
	{:else}
		<HeroUrbano />
	{/if}
	<Apresentacao />
	<Diferenciais />
	<Mapa3D />
	<Galeria />
	<Ficha />
	<Localizacao />
	<Contato
		foto={site.fotos.contato}
		rotulo="Visitas com hora marcada"
		titulo={site.textos.contatoTitulo}
		texto={site.textos.contatoTexto}
		whatsapp={site.contato.whatsapp}
		telefone={site.contato.telefone}
		pergunta="Melhor dia para visitar"
		opcoes={['Sábado pela manhã', 'Domingo', 'Durante a semana']}
		botao="Agendar visita"
		mensagem={(nome, dia) =>
			`Olá, ${site.contato.corretor.split(' ')[0]}! Sou ${nome} e quero visitar o imóvel ${im.nome} (${im.referencia}). Melhor dia: ${dia}.`}
	/>
</main>

<Rodape
	marca={site.marca}
	local="{im.nome}, {im.cidade}/{im.uf}"
	corretor={site.contato.corretor}
	whatsapp={site.contato.whatsapp}
	telefone={site.contato.telefone}
	creci={site.creci}
/>
<WhatsAppFlutuante link={linkWhatsApp(site.contato.whatsapp, site.contato.mensagem)} />
