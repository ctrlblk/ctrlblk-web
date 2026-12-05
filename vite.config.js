import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// Matches engines.node in package.json and .node-version.
			adapter: adapter({ runtime: 'nodejs24.x' })
		})
	],
	server: {
		fs: {
			allow: ['..']
		}
	}
});
