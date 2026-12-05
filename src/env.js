import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_TURNSTILE_SITE_KEY: {
		public: true,
		static: true,
		description: "Cloudflare Turnstile site key, read at build time. Turnstile's test key locally."
	},
	PRIVATE_TURNSTILE_SECRET_KEY: {
		static: true,
		description:
			"Cloudflare Turnstile secret key, read at build time. Turnstile's test key locally."
	},
	PRIVATE_MAILCHANNELS_API_KEY: {
		// Read at runtime, and optional: without it the contact form doesn't send emails.
		schema: (value) => value || undefined,
		description: 'MailChannels API key for the contact form, read at runtime.'
	}
});
