import development from '../../../.robots.development.txt?raw';
import release from '../../../.robots.release.txt?raw';

import { DEVELOPMENT } from '#lib/consts.js';

export const prerender = true;

// Serves .robots.<mode>.txt as robots.txt: development builds block crawlers.
export function GET() {
	return new Response(DEVELOPMENT ? development : release, {
		headers: { 'content-type': 'text/plain' }
	});
}
