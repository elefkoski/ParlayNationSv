<script>
	import MoreLayout from '$lib/components/layouts/MoreCrapsLayout.svelte';
	import { isFirebaseUser } from '$lib/utils/userData';

	let title = 'Your Free Guide';
	let description =
		'Your email is confirmed. Download How to Play Craps in 15 Minutes, the free Parlay Nation guide to the bets, the payouts, and how a hand actually runs.';
	let url = 'guide-download';
</script>

<svelte:head>
	<title>{title} | Parlay Nation - How to Play Craps</title>
	<link rel="canonical" href={'http://parlaynation.com/' + url} />
	<meta name="description" content={description} />
	<meta property="og:url" content={'http://parlaynation.com/' + url} />
	<meta property="og:title" content={title + ' | Parlay Nation - How to Play Craps'} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="/images/home-page/htpc-cover_612x792.webp" />
	<meta name="twitter:image" content="/images/home-page/htpc-cover_612x792.webp" />
	<script type="application/ld+json">
		{
		  "@context": "https://schema.org",
		  "@type": "WebPage",
		  "name": "Your Free Guide",
		  "description": "Your email is confirmed. Download How to Play Craps in 15 Minutes, the free Parlay Nation guide to the bets, the payouts, and how a hand actually runs.",
		  "breadcrumb": {
			"@type": "BreadcrumbList",
			"itemListElement": [
			  {
				"@type": "ListItem",
				"position": 1,
				"name": "Home",
				"item": "http://parlaynation.com/"
			  },
			  {
				"@type": "ListItem",
				"position": 2,
				"name": "Your Free Guide",
				"item": "http://parlaynation.com/guide-download"
			  }
			]
		  },
		  "url": "http://parlaynation.com/guide-download",
		  "publisher": {
			"@type": "Organization",
			"name": "Parlay Nation",
			"url": "http://parlaynation.com",
			"logo": {
			  "@type": "ImageObject",
			  "url": "http://parlaynation.com/src/images/assets/parlay-nation-logo_1048x298.webp"
			}
		  }
		}
	</script>
</svelte:head>

<MoreLayout showContentMenuBox={false} showSubscribeBox={false}>
	<main aria-label="Main content" class="p-6">
		<div class="flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto">
			{#if $isFirebaseUser}
				<h1 class="text-4xl font-bold">Here's Your Guide!</h1>
				<p class="text-lg">
					You're signed in, so there was no confirmation email to wait on. Here is your free
					guide.
				</p>
			{:else}
				<h1 class="text-4xl font-bold">You're Confirmed!</h1>
				<p class="text-lg">
					Your email address is confirmed and you're on the Parlay Nation list. Here is your free
					guide.
				</p>
			{/if}
			<figure class="max-w-xs md:max-w-sm relative">
				<img
					src="/images/home-page/htpc-cover_612x792.webp"
					alt="How to Play Craps in 15 Minutes"
					class=""
				/>
				<div class="absolute inset-0 image-cover dark:opacity-20" />
			</figure>
			<p>
				<strong>How to Play Craps in 15 Minutes</strong>: the whole game in one guide, the bets,
				the payouts, and how a hand actually runs.
			</p>
			<a class="btn btn-neutral subscribe-btn btn-lg" href="/pdf/how-to-play-craps-in-15-min.pdf" download>
				Download Your Free Guide
			</a>
			<p>
				Want to put it into practice? Play the free
				<a class="underline" href="/craps-simulator">Craps Simulator</a>
				and run a few hands with it.
			</p>
			{#if !$isFirebaseUser}
			<div class="border rounded-lg p-6 space-y-4 w-full">
				<h2 class="text-2xl font-bold">Make It Yours: Create a Free Account</h2>
				<p>The email list brings the updates. A free account is for the site itself:</p>
				<ul class="list-disc text-left max-w-md mx-auto space-y-2">
					<li>
						Bookmark any lesson or blog post and find it again on your profile page, on any
						device.
					</li>
					<li>Your profile keeps your saved pages and every practice download in one place.</li>
					<li>More member tools are in the works, and accounts get them first.</li>
				</ul>
				<a class="btn btn-outline btn-lg" href="/login?mode=signup">Create Your Free Account</a>
				<p class="text-sm">
					Already have an account? <a class="underline" href="/login">Sign in</a>.
				</p>
			</div>
			{/if}
			<p class="text-sm">
				You're on the list for new guides, downloadables, and simulator updates, but only when
				there's something worth sending. No spam. Unsubscribe anytime.
			</p>
		</div>
	</main>
</MoreLayout>
