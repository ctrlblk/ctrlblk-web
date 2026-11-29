<script>
	import { Heading, P, A, List, Li } from 'flowbite-svelte';
</script>

<div class="mx-auto max-w-screen-xl">
	<div class="m-5 space-y-5 text-left">
		<Heading tag="h1" customSize="text-2xl font-semibold">CtrlBlk Privacy Policy</Heading>

		<Heading tag="h2" customSize="text-lg font-semibold">Effective Date: November 2026</Heading>

		<P
			>At CtrlBlock, we are committed to maintaining the trust and confidence of our users. This
			Privacy Policy outlines the types of personal information we collect, how we use it, the
			measures we take to ensure your data is protected, and your rights regarding your information.</P
		>

		<Heading tag="h2" customSize="text-lg font-semibold">Information We Collect</Heading>
		<Heading tag="h3" customSize="text-sm font-semibold">When Visiting CtrlBlock.com:</Heading>
		<List class="px-10" position="outside">
			<Li>IP Address: To understand our website traffic and improve user experience.</Li>
			<Li
				>Meta Information: Including your User Agent, which tells us about the operating system,
				browser version, etc., you are using. This helps us ensure our website is optimized for your
				browsing experience.</Li
			>
		</List>
		<Heading tag="h3" customSize="text-sm font-semibold">When Using CtrlBlock Normally:</Heading>
		<List class="px-10" position="outside">
			<Li
				>Since version 0.6.0, CtrlBlock makes no requests to CtrlBlock servers. We do not collect
				any personal information through it.</Li
			>
			<Li
				>Earlier versions let you upload an ad report, with the reported page's URL, a screenshot,
				your CtrlBlock settings and browser details. We removed that feature in version 0.6.0, and
				on November 29, 2026 we deleted all ad reports submitted through it, including the copies
				published as issues in our GitHub repositories.</Li
			>
		</List>
		<Heading tag="h3" customSize="text-sm font-semibold">When Using Our Contact Form:</Heading>
		<List class="px-10" position="outside">
			<Li
				>Your name, email address, subject and message. We send them to ourselves by email through <A
					href="https://www.mailchannels.com/privacy-policy/">MailChannels</A
				> so we can answer you.</Li
			>
			<Li
				>If the email can't be sent, the message, with your name and email address, is written to
				our server log so we can find the error.</Li
			>
			<Li
				>To check that you are human, the form uses <A
					href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare Turnstile</A
				>. When you open the page with this form, it loads Turnstile from Cloudflare, which collects
				information from your browser, and we send Cloudflare your IP address to verify the check.</Li
			>
		</List>
		<Heading tag="h3" customSize="text-sm font-semibold"
			>When Recommending CtrlBlock to a Friend:</Heading
		>
		<List class="px-10" position="outside">
			<Li
				>Your name, your message and your friend's email address. <A
					href="https://www.mailchannels.com/privacy-policy/">MailChannels</A
				> sends your friend one email with your name, your message and a link to CtrlBlock. We use the
				address only for that email and don't store it.</Li
			>
			<Li
				>To check that you are human, the form uses <A
					href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare Turnstile</A
				>. When you open the page with this form, it loads Turnstile from Cloudflare, which collects
				information from your browser, and we send Cloudflare your IP address to verify the check.</Li
			>
		</List>
		<Heading tag="h2" customSize="text-lg font-semibold">How We Use Your Information</Heading>
		<P>We use the information we collect to:</P>
		<List class="px-10" position="outside">
			<Li>Operate, maintain, and improve CtrlBlock and its features.</Li>
			<Li
				>Understand how users interact with our website and software to enhance user experience.</Li
			>
			<Li>Answer the messages you send us, and send the recommendations you ask us to send.</Li>
			<Li>Ensure the security of our services and prevent fraudulent use.</Li>
		</List>
		<Heading tag="h2" customSize="text-lg font-semibold">Your Rights</Heading>
		<P>You have the right to:</P>
		<List class="px-10" position="outside">
			<Li>Access the personal information we hold about you.</Li>
			<Li>Request correction of any incorrect or incomplete personal information.</Li>
			<Li>Request deletion of your personal information, subject to certain conditions.</Li>
			<Li>Object to or restrict processing of your personal information.</Li>
		</List>
		<P
			>To exercise any of these rights, please contact us at <A href="mailto:privacy@ctrlblk.com"
				>privacy@ctrlblk.com</A
			>.</P
		>
		<Heading tag="h2" customSize="text-lg font-semibold">Changes to This Policy</Heading>
		<P
			>We may update this Privacy Policy from time to time to reflect changes in our practices or
			for other operational, legal, or regulatory reasons. We encourage you to review this Privacy
			Policy regularly for the latest information on our privacy practices.</P
		>
		<Heading tag="h2" customSize="text-lg font-semibold">Contact Us</Heading>
		<P
			>If you have any questions about this Privacy Policy or our data protection practices, please
			contact us at <A href="mailto:privacy@ctrlblk.com">privacy@ctrlblk.com</A>.</P
		>
	</div>
</div>
