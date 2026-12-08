<script>
	import { onMount } from 'svelte';
	import { isFirebaseUser } from '$lib/utils/userData';

	// ============================================================
	// EMAIL SERVICE: MailerLite's official embedded widgets feed
	// this box. Their widget passes MailerLite's reCAPTCHA check
	// itself, which a direct POST from this site cannot do.
	// Guest form: data-form cPyy90, double opt-in ON. The confirm
	// click lands on the guide download page (/guide-download).
	// Member form: data-form GRlCqU, double opt-in OFF. Joining
	// the member group triggers the welcome email with the guide.
	// Both widgets are rendered so MailerLite can initialize
	// them; sign-in state only changes which one is visible.
	// Still open: the returning-subscriber case is gated later by
	// the site server through the MailerLite API, using
	// ML_API_KEY and ML_GUIDE_GROUP_ID 206016393597945736.
	// ============================================================
	const ML_ACCOUNT = '2848229';
	const GUEST_FORM = 'cPyy90';
	const MEMBER_FORM = 'GRlCqU';

	onMount(() => {
		const w = window;
		w.ml =
			w.ml ||
			function () {
				(w.ml.q = w.ml.q || []).push(arguments);
			};
		if (!document.querySelector('script[src="https://assets.mailerlite.com/js/universal.js"]')) {
			const s = document.createElement('script');
			s.async = true;
			s.src = 'https://assets.mailerlite.com/js/universal.js';
			document.head.appendChild(s);
		}
		w.ml('account', ML_ACCOUNT);
	});
</script>

<section
	aria-label="How to play craps pdf download"
	class="flex flex-col items-center text-center space-y-6"
>
	<h2 class="uppercase text-3xl font-bold">Learn how to play craps in 15 minutes</h2>
	<figure class="max-w-xs md:max-w-lg relative">
		<img
			src="/images/home-page/htpc-cover_612x792.webp"
			alt="How to Play Craps in 15 Minutes"
			class=""
		/>
		<div class="absolute inset-0 image-cover dark:opacity-20" />
	</figure>
	<p>
		The whole game in one free guide: the bets, the payouts, and how a hand actually runs. Tell me
		where to send it and it's yours. You're also on the list for new guides, downloadables, and
		simulator updates, but only when there's something worth sending. No spam.
	</p>

	<div id="pn-ml" class="w-full pn-ml-form">
		<div class={$isFirebaseUser ? 'hidden' : ''}>
			<div class="ml-embedded" data-form={GUEST_FORM}></div>
		</div>
		<div class={$isFirebaseUser ? '' : 'hidden'}>
			<div class="ml-embedded" data-form={MEMBER_FORM}></div>
		</div>
	</div>

	{#if $isFirebaseUser}
		<p class="text-sm">
			Signed in: use your account email in the form. No double opt-in for members; the guide comes
			through the member welcome email.
		</p>
	{:else}
		<p class="text-sm">
			Guests get one confirmation email, and that click delivers the guide. Unsubscribe anytime.
		</p>
	{/if}
</section>

<style>
	/* MailerLite renders its form inside #pn-ml. These rules dress
	   it in the site's own subscribe colors: the same CSS variables
	   the old custom box used, so light mode and dark mode both
	   follow colors.css automatically. MailerLite's generated
	   styles are stamped with its own container ID and !important
	   flags, so these selectors carry an ID plus a doubled class
	   and their own !important flags to outrank them. */
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer) {
		width: 100% !important;
		max-width: 100% !important;
		margin: 0 !important;
		display: block !important;
		background: transparent !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer *) {
		font-family: inherit !important;
		letter-spacing: normal !important;
		text-transform: none !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper) {
		width: 100% !important;
		max-width: 100% !important;
		margin: 0 !important;
		padding: 0 !important;
		display: block !important;
		background: transparent !important;
		background-image: none !important;
		border: 0 !important;
		border-radius: 0 !important;
		box-shadow: none !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedBody),
	:global(#pn-ml.pn-ml-form .ml-form-successBody) {
		padding: 0 !important;
		margin: 0 !important;
		background: transparent !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer h4),
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer p),
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer label),
	:global(#pn-ml.pn-ml-form .ml-form-successContent) {
		color: var(--text-color) !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer a) {
		color: var(--hyperlink) !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer a:hover) {
		color: var(--hyperlink-hover) !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-fieldRow),
	:global(#pn-ml.pn-ml-form .ml-form-embedSubmit),
	:global(#pn-ml.pn-ml-form .ml-form-horizontalRow) {
		width: 100% !important;
		margin: 0 0 1rem 0 !important;
		float: none !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedSubmit) {
		margin-bottom: 0 !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody input),
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody input[type='email']),
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody input[type='text']) {
		background-color: var(--bg-color) !important;
		color: var(--text-color) !important;
		border: 1px solid var(--sub-input-border) !important;
		border-radius: 0.5rem !important;
		height: 3rem !important;
		min-height: 3rem !important;
		padding: 0.75rem 1rem !important;
		width: 100% !important;
		box-shadow: none !important;
		outline: none !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody input:focus) {
		border-color: var(--subscribe-btn-bg) !important;
		box-shadow: 0 0 0 3px var(--sub-input-border) !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer input::placeholder) {
		color: var(--search-placeholder) !important;
		opacity: 1 !important;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody button),
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody input[type='submit']) {
		background-color: var(--subscribe-btn-bg) !important;
		background-image: none !important;
		color: var(--subscribe-btn-text) !important;
		border: 1px solid var(--subscribe-btn-outline) !important;
		border-radius: 0.5rem !important;
		min-height: 3rem !important;
		padding: 0.75rem 1rem !important;
		width: 100% !important;
		font-weight: 600 !important;
		box-shadow: none !important;
		cursor: pointer;
	}
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody button:hover),
	:global(#pn-ml.pn-ml-form .ml-form-embedContainer .ml-form-embedWrapper .ml-form-embedBody input[type='submit']:hover) {
		background-color: var(--subscribe-btn-hover-bg) !important;
		color: var(--subscribe-btn-text-hover) !important;
		border-color: var(--subscribe-btn-outline-hover) !important;
	}
	/* The reCAPTCHA box itself is served by Google in an iframe, so
	   its white interior cannot be recolored from here. This only
	   frames it: a site colored border, rounded clipped corners. */
	:global(#pn-ml.pn-ml-form .g-recaptcha) {
		border: 1px solid var(--sub-input-border) !important;
		border-radius: 8px !important;
		overflow: hidden !important;
		line-height: 0 !important;
		margin-bottom: 1rem !important;
	}
</style>
