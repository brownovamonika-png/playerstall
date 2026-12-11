// Every form also goes straight to team@ through HQ (Monika, 11 Dec 2026). Formspree's spam filter hid real
// customers, so it is now only the second copy. Resolves true when HQ has it. Never throws.
export async function toTeam(form: HTMLFormElement, kind: 'contact' | 'quote'): Promise<boolean> {
	try {
		const d = new FormData(form);
		d.set('_form', kind);
		for (const [k, v] of [...d.entries()]) if (v instanceof File) { if (!v.size) d.delete(k); else if (v.size > 3.5 * 1024 * 1024) d.set(k, `${v.name} (too big for email: look in Formspree)`); }
		const r = await fetch('https://playerstall-hq.vercel.app/api/website-lead', { method: 'POST', body: d, signal: AbortSignal.timeout(12000) });
		return r.ok;
	} catch { return false; }
}

/** Sends to HQ first, then lets the form carry on to Formspree as before. */
export function alsoToTeam(form: HTMLFormElement, kind: 'contact' | 'quote') {
	let sending = false;
	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		if (sending) return;
		sending = true;
		await toTeam(form, kind);
		HTMLFormElement.prototype.submit.call(form);
	});
	addEventListener('pageshow', () => { sending = false; });
}
