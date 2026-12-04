<!-- Planta técnica do lote, desenhada a partir do contorno real, com cotas de cada lado em metros. -->
<script lang="ts">
	import { paraMetros, type Coord } from '#lib/geo.ts';

	let {
		contorno,
		cotas = true,
		class: classe = ''
	}: { contorno: Coord[]; cotas?: boolean; class?: string } = $props();

	const id = $props.id();
	const L = 600;
	const P = 90;

	const desenho = $derived.by(() => {
		const m = paraMetros(contorno);
		const xs = m.map((p) => p[0]);
		const ys = m.map((p) => p[1]);
		const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
		const s = Math.min((L - 2 * P) / (maxX - minX), (L - 2 * P) / (maxY - minY));
		const ox = (L - (maxX - minX) * s) / 2;
		const oy = (L - (maxY - minY) * s) / 2;
		const pts = m.map(([x, y]) => [ox + (x - minX) * s, L - (oy + (y - minY) * s)] as [number, number]);
		const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
		const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;

		const lados = pts.map((p, i) => {
			const q = pts[(i + 1) % pts.length];
			const a = m[i];
			const b = m[(i + 1) % m.length];
			const mx = (p[0] + q[0]) / 2;
			const my = (p[1] + q[1]) / 2;
			let nx = -(q[1] - p[1]);
			let ny = q[0] - p[0];
			const nl = Math.hypot(nx, ny);
			nx /= nl;
			ny /= nl;
			if ((mx - cx) * nx + (my - cy) * ny < 0) [nx, ny] = [-nx, -ny];
			let ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
			if (ang > 90) ang -= 180;
			if (ang < -90) ang += 180;
			const comp = Math.hypot(b[0] - a[0], b[1] - a[1]);
			return {
				x: mx + nx * 26,
				y: my + ny * 26,
				ang,
				texto: `${comp.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} m`
			};
		});

		return { d: 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', pts, lados };
	});
</script>

<svg class="planta {classe}" viewBox="0 0 {L} {L}" role="img" aria-label="Planta do lote com as medidas de cada lado">
	<defs>
		<pattern id="hachura-{id}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
			<line x1="0" y1="0" x2="0" y2="12" stroke="currentColor" stroke-width="1" opacity="0.22" />
		</pattern>
	</defs>

	<path d={desenho.d} fill="url(#hachura-{id})" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />

	{#each desenho.pts as [x, y], i (i)}
		<circle cx={x} cy={y} r="4" class="vertice" />
	{/each}

	{#if cotas}
		{#each desenho.lados as l, i (i)}
			<text x={l.x} y={l.y} transform="rotate({l.ang} {l.x} {l.y})" class="cota">{l.texto}</text>
		{/each}
	{/if}

	<g transform="translate({L - 48} 48)" class="norte">
		<circle r="22" fill="none" stroke="currentColor" opacity="0.35" />
		<path d="M0 -15 L7 7 L0 2 L-7 7Z" fill="currentColor" />
		<text y="40" class="cota">N</text>
	</g>
</svg>

<style>
	.planta {
		width: 100%;
		height: auto;
		overflow: visible;
	}
	.vertice {
		fill: var(--acento);
	}
	.cota {
		font-family: var(--font-body);
		font-size: 15px;
		fill: currentColor;
		text-anchor: middle;
		dominant-baseline: middle;
		letter-spacing: 0.02em;
	}
</style>
