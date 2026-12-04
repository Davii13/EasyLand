/** [longitude, latitude] */
export type Coord = [number, number];

const R = 6371008.8;
const rad = (g: number) => (g * Math.PI) / 180;

export function centro(c: Coord[]): Coord {
	const lon = c.reduce((s, p) => s + p[0], 0) / c.length;
	const lat = c.reduce((s, p) => s + p[1], 0) / c.length;
	return [lon, lat];
}

/** Projeta o polígono em metros (x = leste, y = norte), relativo ao centro. */
export function paraMetros(c: Coord[]): [number, number][] {
	const [lon0, lat0] = centro(c);
	const k = Math.cos(rad(lat0));
	return c.map(([lon, lat]) => [rad(lon - lon0) * R * k, rad(lat - lat0) * R]);
}

export function areaM2(c: Coord[]): number {
	const m = paraMetros(c);
	let s = 0;
	for (let i = 0; i < m.length; i++) {
		const [x1, y1] = m[i];
		const [x2, y2] = m[(i + 1) % m.length];
		s += x1 * y2 - x2 * y1;
	}
	return Math.abs(s) / 2;
}

export function perimetroM(c: Coord[]): number {
	const m = paraMetros(c);
	return m.reduce((s, p, i) => {
		const q = m[(i + 1) % m.length];
		return s + Math.hypot(q[0] - p[0], q[1] - p[1]);
	}, 0);
}

export function limites(c: Coord[]): [Coord, Coord] {
	const lons = c.map((p) => p[0]);
	const lats = c.map((p) => p[1]);
	return [
		[Math.min(...lons), Math.min(...lats)],
		[Math.max(...lons), Math.max(...lats)]
	];
}

export function formatarDMS([lon, lat]: Coord): string {
	const f = (v: number, pos: string, neg: string) => {
		const a = Math.abs(v);
		const g = Math.floor(a);
		const mf = (a - g) * 60;
		const m = Math.floor(mf);
		const s = Math.round((mf - m) * 60);
		return `${g}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″${v < 0 ? neg : pos}`;
	};
	return `${f(lat, 'N', 'S')}  ${f(lon, 'L', 'O')}`;
}
