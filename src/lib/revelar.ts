/** Ação: adiciona .visivel quando o elemento entra na tela (use junto com class="revelar"). */
export function revelar(no: HTMLElement) {
	const io = new IntersectionObserver(
		([e]) => {
			if (e.isIntersecting) {
				no.classList.add('visivel');
				io.disconnect();
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
	);
	io.observe(no);
	return { destroy: () => io.disconnect() };
}
