<script lang="ts">
	// Fontes auto-hospedadas: o navegador só baixa as que o tema ativo usa.
	import '@fontsource-variable/jost/wght.css';
	import '@fontsource-variable/jost/wght-italic.css';
	import '@fontsource-variable/figtree/wght.css';
	import '@fontsource-variable/eb-garamond/wght.css';
	import '@fontsource-variable/eb-garamond/wght-italic.css';
	import '@fontsource-variable/manrope/wght.css';
	import '#lib/styles/base.css';
	import '#lib/styles/rural.css';
	import '#lib/styles/urbano.css';
	import { tema } from '#lib/config/site.ts';
	import { temas } from '#lib/temas.ts';

	let { children } = $props();
</script>

<svelte:head>
	<meta name="theme-color" content={temas[tema].corNavegador} />
	<meta property="og:type" content="website" />
</svelte:head>

{@render children()}
