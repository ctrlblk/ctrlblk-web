import { PRIVATE_MAILCHANNELS_API_KEY } from '$app/env/private';

const MAILCHANNELS_SEND_URL = 'https://api.mailchannels.net/tx/v1/send';

/**
 * Sends an email through MailChannels.
 *
 * Returns the MailChannels `Response`, or `null` without sending anything
 * when `PRIVATE_MAILCHANNELS_API_KEY` is not set.
 */
export async function sendEmail(body) {
	const apiKey = PRIVATE_MAILCHANNELS_API_KEY;

	if (!apiKey) {
		console.log('PRIVATE_MAILCHANNELS_API_KEY is not set');
		return null;
	}

	return await fetch(MAILCHANNELS_SEND_URL, {
		method: 'POST',
		headers: {
			'content-type': 'application/json',
			'X-Api-Key': apiKey
		},
		body: JSON.stringify(body)
	});
}
