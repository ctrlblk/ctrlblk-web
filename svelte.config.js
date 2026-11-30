import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Matches engines.node in package.json and .node-version.
		adapter: adapter({ runtime: 'nodejs24.x' })
	},

	preprocess: [vitePreprocess({})]
};

export default config;
