// Where a "Design my locker" button goes: always a bare locker at its starting price, with nothing added
// but what the button is about (Monika, 11 Dec 2026).
export function designLink(look = ''): string {
	const q = new URLSearchParams(look);
	if (!look) return '/design-your-locker';
	const base = new URLSearchParams({ front: 'plain', top: 'cubby', cushion: 'none', hooks: 'none', plate: 'none', logo: 'none' });
	q.forEach((v, k) => base.set(k, v));
	return '/design-your-locker#' + base;
}
