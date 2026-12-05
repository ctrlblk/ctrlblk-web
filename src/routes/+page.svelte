<script>
	import { Button, Card, Carousel, Heading, Rating } from 'flowbite-svelte';
	import {
		AnnotationSolid,
		ArrowRightOutline,
		BrainSolid,
		CheckOutline,
		LandmarkSolid,
		RocketSolid,
		ShieldCheckSolid
	} from 'flowbite-svelte-icons';

	import { CWS_DOWNLOAD_URL } from '#lib/consts.js';

	const images = [
		{
			alt: 'Blocking ads on a website',
			src: '/images/carousel/blocking-ads-on-a-website.jpg',
			title: 'Blocking ads on a website'
		},
		{
			alt: 'Blocking popups on a website',
			src: '/images/carousel/blocking-popups-on-a-website.jpg',
			title: 'Blocking popups on a website'
		},
		{
			alt: 'Blocking video ads on YouTube',
			src: '/images/carousel/blocking-video-ads-on-youtube.jpg',
			title: 'Blocking video ads on YouTube'
		}
	];

	const testimonialData = [
		{
			name: 'John Doe',
			rating: 5,
			text: "I love this app! It's so easy to use and it really works. I can finally browse the web without being bombarded by ads."
		},
		{
			name: 'Jane Doe',
			rating: 4,
			text: "I've been using this app for a few weeks now and I'm really happy with it. It's made my browsing experience so much better."
		},
		{
			name: 'John Smith',
			rating: 5,
			text: "I can't believe I didn't start using this app sooner. It's made such a difference to my browsing experience."
		},
		{
			name: 'Jane Smith',
			rating: 4,
			text: "I've been using this app for a few weeks now and I'm really happy with it. It's made my browsing experience so much better."
		}
	];

	const features = [
		{
			icon: ShieldCheckSolid,
			title: 'Ad free browsing experience',
			text: 'Surf the web without annoying distractions.'
		},
		{
			icon: CheckOutline,
			title: 'No Video Ads',
			text: 'No more unskippable Video Ads. Enjoy your favorite video content without interruptions.'
		},
		{
			icon: AnnotationSolid,
			title: 'No popups - direct access',
			text: 'Block annoying Popups that get into the way between you and the content you want to see.'
		},
		{
			icon: BrainSolid,
			title: 'Stop being manipulated',
			text: 'Advertisers trick and manipulate you into liking their products more by exploiting cognitive biases. Prevent being manipulated by blocking ads.'
		},
		{
			icon: LandmarkSolid,
			title: 'Keep your data safe',
			text: 'Block advertiser from collecting your data and following you around on the web.'
		},
		{
			icon: RocketSolid,
			title: 'Faster surfing',
			text: 'Enjoy a more snappy browsing experience. Websites without ads load up to 10x faster, content no longer jumps around by slow loading Ads!'
		}
	];
</script>

<div class="">
	<section class="relative">
		<div class="mx-auto max-w-screen-xl px-4 py-8 sm:py-16 lg:px-6">
			<div
				class="mx-auto grid max-w-screen-xl grid-cols-2 items-center gap-8 px-4 py-8 sm:py-16 lg:px-6 xl:gap-16"
			>
				<div class="mt-4 md:mt-0">
					<Heading
						tag="h2"
						class="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white"
					>
						Take #CtrlBlk of your browsing experience.
					</Heading>
					<p class="mb-6 font-light text-gray-500 md:text-lg dark:text-gray-400">
						Enjoy an Ad free browsing experience, without Video Ads or Popups. Stop Ads from
						manipulating you, protect your data and experience a faster web.
					</p>
					<!-- An external link: resolve() only applies to the app's own routes. -->
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a
						href={CWS_DOWNLOAD_URL}
						class="inline-flex items-center rounded-lg bg-primary-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900"
					>
						Download now
						<ArrowRightOutline size="md" class="-mr-1 ml-2" />
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</div>

				<Carousel {images} classes={{ slide: 'object-contain' }} duration={5000} />
			</div>
		</div>
	</section>

	<section class="bg-gray-100">
		<div class="mx-auto max-w-screen-xl px-4 py-8 sm:py-16 lg:px-6">
			<div class="mb-8 max-w-screen-md lg:mb-16">
				<h2 class="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
					Browse the web <span class="italic">you</span> want,
					<span class="text-gray-500">not the one we've got!</span>
				</h2>
				<p class="text-gray-500 sm:text-xl dark:text-gray-400">
					Take #CtrlBlk of your browsing experience. Block ads, video ads, popups and other unwanted
					distractions!
				</p>
			</div>
			<div class="grid grid-cols-3 gap-12">
				{#each features as feature (feature.title)}
					<div>
						<div
							class="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900"
						>
							<feature.icon class="text-primary-600 dark:text-primary-300" />
						</div>
						<h3 class="mb-2 text-xl font-bold dark:text-white">{feature.title}</h3>
						<p class="text-gray-500 dark:text-gray-400">{feature.text}</p>
					</div>
				{/each}
			</div>

			<div class="my-8 text-center">
				<Button href={CWS_DOWNLOAD_URL} target="_blank">
					Download now!
					<ArrowRightOutline size="md" class="-mr-1 ml-2" />
				</Button>
			</div>
		</div>
	</section>

	<section class="relative">
		<div class="mx-auto max-w-screen-xl px-4 py-8 text-center lg:px-6">
			<div class="mx-auto mb-8 max-w-screen-md lg:mb-16">
				<h2 class="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
					Total rating 4.7/5
				</h2>
				<p class="text-gray-500 sm:text-lg dark:text-gray-400">More than 1.000 app reviews.</p>
			</div>

			<div class="grid grid-cols-3 gap-8 text-left">
				{#each testimonialData as testimonial (testimonial.name)}
					<Card class="p-4 text-gray-500 sm:p-6 dark:text-gray-400">
						<Heading tag="h3" class="mb-2 text-xl font-semibold">{testimonial.name}</Heading>
						<Rating id="example-1b" total={5} size={30} rating={testimonial.rating} />
						<p class="my-4">{testimonial.text}</p>
					</Card>
				{/each}
			</div>

			<div class="my-8">
				<Button href={CWS_DOWNLOAD_URL} target="_blank">
					Try for yourself!
					<ArrowRightOutline size="md" class="-mr-1 ml-2" />
				</Button>
			</div>
		</div>
	</section>
</div>
