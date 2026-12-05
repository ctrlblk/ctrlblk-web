import { redirect } from '@sveltejs/kit';

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	// The extension stopped opening /update in 0.6.0. Keep old links working.
	if (event.url.pathname === '/update' || event.url.pathname === '/update/') {
		redirect(308, '/');
	}
	return resolve(event);
}
