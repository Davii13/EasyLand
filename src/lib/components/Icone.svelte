<!-- Ícones Phosphor (traço leve). Para adicionar um ícone: importe e inclua no mapa. -->
<script lang="ts">
	import type { Component } from 'svelte';
	import type { NomeIcone } from '#lib/tipos.ts';
	import Drop from 'phosphor-svelte/lib/Drop';
	import Plant from 'phosphor-svelte/lib/Plant';
	import HouseLine from 'phosphor-svelte/lib/HouseLine';
	import Certificate from 'phosphor-svelte/lib/Certificate';
	import Tree from 'phosphor-svelte/lib/Tree';
	import ShieldCheck from 'phosphor-svelte/lib/ShieldCheck';
	import WifiHigh from 'phosphor-svelte/lib/WifiHigh';
	import SwimmingPool from 'phosphor-svelte/lib/SwimmingPool';
	import Lightning from 'phosphor-svelte/lib/Lightning';
	import Car from 'phosphor-svelte/lib/Car';
	import Mountains from 'phosphor-svelte/lib/Mountains';

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const mapa: Record<NomeIcone, Component<any>> = {
		agua: Drop,
		pomar: Plant,
		casa: HouseLine,
		documento: Certificate,
		mata: Tree,
		seguranca: ShieldCheck,
		internet: WifiHigh,
		piscina: SwimmingPool,
		energia: Lightning,
		garagem: Car,
		vista: Mountains
	};

	let { nome, size = 34 }: { nome: NomeIcone; size?: number } = $props();
	const Comp = $derived(mapa[nome]);
</script>

<Comp {size} weight="light" aria-hidden="true" />
