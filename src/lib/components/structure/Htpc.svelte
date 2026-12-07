<script>
	import { user, isFirebaseUser } from '$lib/utils/userData';

	// ============================================================
	// EMAIL SERVICE: two MailerLite forms feed this box.
	// GUEST_FORM_URL: the Guest Guide form, double opt-in ON.
	// MEMBER_FORM_URL: the Member Guide form, double opt-in OFF,
	// for signed-in users, whose login already verified their
	// email. Both POST to MailerLite with the fields[email] name.
	// Still open: the returning-subscriber case (already
	// confirmed, logged out) is gated server-side later via the
	// MailerLite API (needs ML_API_KEY in the site env; delivery
	// group ML_GUIDE_GROUP_ID 206016393597945736). Until then a
	// returning guest who resubmits just gets a fresh
	// confirmation email, no harm done.
	// NOTE, Dec 5: the two form endpoints are guarded by
	// MailerLite's reCAPTCHA. A bare POST without their token is
	// rejected server-side ("reCAPTCHA failed"), which a no-cors
	// fetch cannot see. These endpoints only accept the box's
	// posts if reCAPTCHA is turned OFF in each form's MailerLite
	// settings; otherwise the box must switch to MailerLite's
	// own embedded form widget, which passes the check itself.
	// ============================================================
	const GUEST_FORM_URL =
		'https://assets.mailerlite.com/jsonp/2848229/forms/206013743151187914/subscribe';
	const MEMBER_FORM_URL =
		'https://assets.mailerlite.com/jsonp/2848229/forms/206014069558215782/subscribe';

	const PDF_URL = '/pdf/how-to-play-craps-in-15-min.pdf';

	let email = '';
	let state = 'idle';
	let note = '';
	let signupKind = null;
	let signupEmail = '';
	let prefilled = false;

	// Signed-in players get their account email filled in, so for
	// them the button below is effectively one click.
	$: if (!prefilled && $isFirebaseUser && $user && $user.email) {
		email = $user.email;
		prefilled = true;
	}

	// Once someone has signed up on this browser, show the right
	// follow-up instead of the form on every page: members keep
	// their download button, guests keep the check-your-inbox line.
	if (typeof localStorage !== 'undefined') {
		const saved = localStorage.getItem('pnGuideSignup');
		if (saved === 'member' || saved === 'guest') signupKind = saved;
		signupEmail = localStorage.getItem('pnGuideEmail') || '';
	}

	async function subscribe() {
		const addr = email.trim();
		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(addr)) {
			state = 'error';
			note = "That email doesn't look right. Check it and try again.";
			return;
		}
		// The instant path is only for the address the login itself
		// verified. A signed-in user who types a different address
		// goes down the guest path, because that address is not
		// known to be theirs.
		const memberPath =
			$isFirebaseUser && $user && $user.email && addr.toLowerCase() === $user.email.toLowerCase();
		const url = memberPath ? MEMBER_FORM_URL : GUEST_FORM_URL;
		if (!url) {
			state = 'error';
			note = "This form isn't connected to an email service yet, so nothing was sent.";
			return;
		}
		state = 'sending';
		note = '';
		try {
			const body = new FormData();
			body.append('email', addr);
			body.append('fields[email]', addr);
			await fetch(url, { method: 'POST', mode: 'no-cors', body });
			signupKind = memberPath ? 'member' : 'guest';
			signupEmail = addr;
			localStorage.setItem('pnGuideSignup', signupKind);
			localStorage.setItem('pnGuideEmail', addr);
			state = 'idle';
		} catch (e) {
			state = 'error';
			note = 'Something went wrong sending that. Try again in a minute.';
		}
	}

	// For the typo case: clear the saved follow-up state and bring
	// the form back so a different address can be entered.
	function startOver() {
		signupKind = null;
		signupEmail = '';
		email = '';
		prefilled = false;
		state = 'idle';
		note = '';
		if (typeof localStorage !== 'undefined') {
			localStorage.removeItem('pnGuideSignup');
			localStorage.removeItem('pnGuideEmail');
		}
	}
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
	{#if signupKind === 'member'}
		<p>
			You're subscribed{#if signupEmail} as {signupEmail}{/if}. No confirmation needed, your login
			already proved this email is yours. A copy is on its way to your inbox too.
		</p>
		<a class="btn btn-neutral subscribe-btn w-full" data-track="download-htpc" href={PDF_URL} download>
			Download Your Free Guide
		</a>
		<p class="text-sm">
			<button type="button" class="link" on:click={startOver}>Use a different email</button>
		</p>
	{:else if signupKind === 'guest'}
		<p>
			Check your inbox. We just sent an email to {signupEmail || 'that address'}, and your guide
			comes through it.
		</p>
		<p class="text-sm">
			<button type="button" class="link" on:click={startOver}>Use a different email</button>
		</p>
	{:else}
		<form on:submit|preventDefault={subscribe} class="w-full space-y-4">
			<input
				type="email"
				name="fields[email]"
				placeholder="Enter your email"
				bind:value={email}
				class="input input-bordered sub-input w-full"
			/>
			<button
				type="submit"
				data-track="subscribe"
				class="btn btn-neutral subscribe-btn w-full"
				disabled={state === 'sending'}
			>
				{state === 'sending' ? 'Sending...' : 'Send Me the Free Guide'}
			</button>
		</form>
		{#if state === 'error'}
			<p>{note}</p>
		{:else}
			<p class="text-sm">
				Signed in? The guide opens right here, no email needed. Otherwise it comes to your inbox.
				Unsubscribe anytime.
			</p>
		{/if}
	{/if}
</section>
