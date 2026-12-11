// Where a "Design my locker" button goes. A button about one locker opens that locker at its starting price,
// with nothing added yet (Monika, 10 Dec 2026). Anything else opens the 3D designer as it is.
export function designLink(look = ''): string {
	const q = new URLSearchParams(look);
	if (!q.has('model')) return '/design-your-locker' + (look ? '#' + look : '');
	const base = new URLSearchParams({ front: 'plain', top: 'cubby', cushion: 'none', hooks: 'none', plate: 'none', logo: 'none' });
	q.forEach((v, k) => base.set(k, v));
	return '/design-your-locker#' + base;
}
