<script>
	import '../app.css';
	import { Navbar, NavBrand, NavLi, NavUl, Button } from 'flowbite-svelte';
	import { FooterCopyright, FooterLinkGroup, FooterLink } from 'flowbite-svelte';

	import GitHub from '../components/icons/GitHub.svelte';

	import { DEVELOPMENT, CWS_DOWNLOAD_URL, GITHUB_URL, BLOG_URL } from '#lib/consts.js';

	let { children } = $props();
</script>

<Navbar class="bg-gray-100 py-4 text-gray-700 sm:px-8 dark:text-gray-200">
	<NavBrand href="/">
		<img src="/images/ctrlblk_logo.svg" class="me-3 h-6 sm:h-9" alt="CtrlBlk Logo" />
		<span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white">CtrlBlk</span>
	</NavBrand>
	<div class="flex md:order-2">
		<Button target="_blank" href={CWS_DOWNLOAD_URL} size="sm">Download</Button>
	</div>

	<NavUl classes={{ ul: 'mt-4 md:mt-0 md:space-x-8' }}>
		<NavLi href="/" class="md:p-0">Home</NavLi>
		<NavLi href="/about" class="md:p-0">About</NavLi>
		<NavLi href={BLOG_URL} target="_blank" class="md:p-0">Blog</NavLi>
		<NavLi href={GITHUB_URL} target="_blank" class="md:p-0"><GitHub /></NavLi>
	</NavUl>
</Navbar>

<div class="max-w-full">
	{@render children()}
</div>

<footer class="bg-gray-200 py-8">
	<FooterLinkGroup
		class="mb-3 flex flex-wrap items-center justify-center text-sm text-gray-500 dark:text-gray-400"
	>
		<FooterLink href="/imprint">Imprint</FooterLink>
		<FooterLink href="/privacy">Privacy Policy</FooterLink>
		<FooterLink href="/contact">Contact</FooterLink>
	</FooterLinkGroup>
	<FooterCopyright href="/" by="CtrlBlk" year={2024} />

	{#if DEVELOPMENT}
		<div class="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
			<span>Development</span>
		</div>
	{/if}
</footer>
