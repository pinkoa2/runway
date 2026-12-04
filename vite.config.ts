import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// Listen on the LAN at fixed ports so the site can be checked from a phone on the same wifi.
	server: { host: true, port: 5173, strictPort: true },
	preview: { host: true, port: 4173, strictPort: true },
	resolve: {
		mainFields: ['module', 'browser', 'main']
	},
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html',
			})
		})
	]
});
