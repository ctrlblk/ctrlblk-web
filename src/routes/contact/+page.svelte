<script>
	import { enhance } from '$app/forms';

	import { Spinner, Heading, Button, Input, Textarea, Label } from 'flowbite-svelte';

	import Turnstile from '../../components/Turnstile.svelte';

	// Available states:
	// - "compose"
	// - "captcha"
	// - "sending"
	// - "sent"
	// - "error"
	let formState = $state('compose');

	let form;

	let turnstileDone = $state(false);

	function handleSubmit({ formElement, cancel }) {
		form = formElement;

		// Advance state to compose on first submit
		if (formState == 'compose') {
			formState = 'captcha';
		}

		// Check if turnstile has finished verififying the user
		// If not, cancel the form submission. It will be resubmitted
		// in turnstileHandler below once the turnstile is done
		if (!turnstileDone) {
			cancel();
			return;
		}

		return async ({ result }) => {
			if (result.type == 'success') {
				// Advance state to sent to show success method
				// We don't call update because we want to show the success message
				// and users typically don't need to contact us multiple times in a row
				formState = 'sent';
			} else {
				// Otherwhise show an error
				formState = 'error';
			}
		};
	}

	async function turnstileHandler() {
		// Advance state to sending to show the spinner
		formState = 'sending';

		// Indicate that the turnstile verification is finished
		turnstileDone = true;

		// Resubmit the form
		form.requestSubmit();
	}
</script>

<svelte:head>
	<script
		src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
		async
		defer
	></script>
</svelte:head>

<div class="container mx-auto my-5 w-6/12">
	<Heading tag="h1" class="mb-4 text-2xl font-extrabold md:text-3xl lg:text-4xl">
		Contact us
	</Heading>

	<form method="POST" id="the-form" use:enhance={handleSubmit}>
		<div class={formState == 'compose' ? 'visible' : 'hidden'}>
			<Label for="name" class="mb-2 text-gray-900 dark:text-gray-300">Your name</Label>
			<Input type="text" id="name" name="name" placeholder="John Doe" required />

			<Label for="email" class="mb-2 text-gray-900 dark:text-gray-300">Email address</Label>
			<Input type="email" id="email" name="email" placeholder="john.doe@company.com" required />

			<Label for="subject" class="mb-2 text-gray-900 dark:text-gray-300">Subject</Label>
			<Input type="text" id="subject" name="subject" placeholder="Subject" required />

			<Label for="textarea-id" class="mb-2 text-gray-900 dark:text-gray-300">Your message</Label>
			<Textarea
				class="w-full border-gray-200 dark:border-gray-600 dark:bg-gray-700"
				id="textarea-id"
				placeholder="Your message"
				rows="4"
				name="message"
			/>

			<div class="px-2 py-2 text-right">
				<Button type="submit" size="sm" class="mt-4">Send</Button>
			</div>
		</div>

		{#if formState == 'captcha'}
			<div class="flex">
				<div class="m-auto space-y-4">
					<p class="text-sm text-gray-500 dark:text-gray-400">
						<span>Are you human?</span>
					</p>
					<Turnstile callback={turnstileHandler} />
				</div>
			</div>
		{:else if formState == 'sending'}
			<div class="flex">
				<div class="m-auto"><p>Sending ... <Spinner /></p></div>
			</div>
		{:else if formState == 'sent'}
			<div class="flex">
				<div class="m-auto">
					<p class="text-sm"><span class="text-semibold">Done</span>, thanks for contacting us.</p>
				</div>
			</div>
		{:else if formState == 'error'}
			<div class="flex">
				<div class="m-auto">
					<p class="text-sm">
						<span class="text-semibold">Failure</span>, something went wrong. Please try again
						later!
					</p>
				</div>
			</div>
		{/if}
	</form>
</div>
