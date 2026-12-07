<script lang="ts">
	import { onMount } from 'svelte';
	import { isInitializing } from '$lib/utils/auth';
	import { user, savedBookmarks } from '$lib/utils/userData';
	import { deleteProfilePageBookmark, fetchUserBookmarks } from '$lib/utils/userDataOperations';
	import SingleColumnLayout from '$lib/components/layouts/SingleColumnLayout.svelte';
	import ProfileBookmarkCard from '$lib/components/profilePage/ProfileBookmarkCard.svelte';
	import PracticeDownloadable from '$lib/components/practicePages/PracticeDownloadable.svelte';

	let current_user: any = null;

	let avatarFailed = false;
	$: avatarSrc =
		!avatarFailed && current_user?.photoURL
			? current_user.photoURL
			: '/images/assets/default-avatar.svg';

	let carouselEl: HTMLDivElement;
	function scrollCarousel(dir: number) {
		carouselEl?.scrollBy({ left: dir * 544, behavior: 'smooth' });
	}

	$: current_user = $user;

	onMount(async () => {
		if (current_user) {
			await fetchUserBookmarks(current_user.id);
		}
	});

	async function handleDelete(bookmarkId: string) {
		if (!bookmarkId) {
			console.error('Cannot delete bookmark: Bookmark ID is undefined.');
			return;
		}
		try {
			await deleteProfilePageBookmark(bookmarkId);
			console.log('Bookmark deleted:', bookmarkId);
		} catch (error) {
			console.error('Error deleting bookmark:', error);
		}
	}

	const downloadables = [
		{title: "Pass Line Odds - 6 & 8", description: "Practice three levels of difficulty with cut-out Pass Line Odds Payments on the 6 & 8.", imageUrlSm: "/images/practice/pdf-cover-pass-line-odds-6-8_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-pass-line-odds-6-8_960x1242.webp", pageUrl: "practice-pass-line-odds-payments-6-8", pdfUrl: "/pdf/pass-line-odds-6-8.pdf"},
		{title: "Pass Line Odds - 5 & 9", description: "Practice three levels of difficulty with cut-out Pass Line Odds Payments on the 5 & 9.", imageUrlSm: "/images/practice/pdf-cover-pass-line-odds-5-9_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-pass-line-odds-5-9_960x1242.webp", pageUrl: "practice-pass-line-odds-payments-5-9", pdfUrl: "/pdf/pass-line-odds-5-9.pdf"},
		{title: "Pass Line Odds - 4 & 10", description: "Practice two levels of difficulty with cut-out Pass Line Odds Payments on the 4 & 10.", imageUrlSm: "/images/practice/pdf-cover-pass-line-odds-4-10_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-pass-line-odds-4-10_960x1242.webp", pageUrl: "practice-pass-line-odds-payments-4-10", pdfUrl: "/pdf/pass-line-odds-4-10.pdf"},
		{title: "Place Bet Payments - 6 & 8", description: "Practice three levels of difficulty with cut-out Place Bet Payments on the 6 & 8.", imageUrlSm: "/images/practice/pdf-cover-place-bets-6-8_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-place-bets-6-8_960x1242.webp", pageUrl: "practice-place-bet-payments-6-8", pdfUrl: "/pdf/place-bet-payments-6-8.pdf"},
		{title: "Place Bet Payments - 5 & 9", description: "Practice three levels of difficulty with cut-out Place Bet Payments on the 5 & 9.", imageUrlSm: "/images/practice/pdf-cover-place-bets-5-9_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-place-bets-5-9_960x1242.webp", pageUrl: "practice-place-bet-payments-5-9", pdfUrl: "/pdf/place-bet-payments-5-9.pdf"},
		{title: "Place Bet Payments - 4 & 10", description: "Practice two levels of difficulty with cut-out Place Bet Payments on the 4 & 10.", imageUrlSm: "/images/practice/pdf-cover-place-bets-4-10_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-place-bets-4-10_960x1242.webp", pageUrl: "practice-place-bet-payments-4-10", pdfUrl: "/pdf/place-bet-payments-4-10.pdf"},
		{title: "Come Bet w/Odds Payments 6 & 8", description: "Practice three levels of difficulty with cut-out Come Bet w/Odds Payments on the 6 & 8.", imageUrlSm: "/images/practice/pdf-cover-come-bet-w-odds-6-8_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-come-bet-w-odds-6-8_960x1242.webp", pageUrl: "practice-come-bet-w-odds-payments-6-8", pdfUrl: "/pdf/come-bet-with-odds-6-8.pdf"},
		{title: "Come Bet w/Odds Payments 5 & 9", description: "Practice three levels of difficulty with cut-out Come Bet w/Odds Payments on the 5 & 9.", imageUrlSm: "/images/practice/pdf-cover-come-bet-w-odds-5-9_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-come-bet-w-odds-5-9_960x1242.webp", pageUrl: "practice-come-bet-w-odds-payments-5-9", pdfUrl: "/pdf/come-bet-with-odds-5-9.pdf"},
		{title: "Come Bet w/Odds Payments 4 & 10", description: "Practice two levels of difficulty with cut-out Come Bet w/Odds Payments on the 4 & 10.", imageUrlSm: "/images/practice/pdf-cover-come-bet-w-odds-4-10_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-come-bet-w-odds-4-10_960x1242.webp", pageUrl: "practice-come-bet-w-odds-payments-4-10", pdfUrl: "/pdf/come-bet-with-odds-4-10.pdf"},
		{title: "Lay Odds Payments 6 & 8", description: "Practice three levels of difficulty with cut-out Lay Odds Payments on the 6 & 8.", imageUrlSm: "/images/practice/pdf-cover-lay-odds-6-8_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-lay-odds-6-8_960x1242.webp", pageUrl: "practice-lay-odds-payments-6-8", pdfUrl: "/pdf/lay-odds-payments-6-8.pdf"},
		{title: "Lay Odds Payments 5 & 9", description: "Practice three levels of difficulty with cut-out Lay Odds Payments on the 5 & 9.", imageUrlSm: "/images/practice/pdf-cover-lay-odds-5-9_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-lay-odds-5-9_960x1242.webp", pageUrl: "practice-lay-odds-payments-5-9", pdfUrl: "/pdf/lay-odds-payments-5-9.pdf"},
		{title: "Lay Odds Payments 4 & 10", description: "Practice two levels of difficulty with cut-out Lay Odds Payments on the 4 & 10.", imageUrlSm: "/images/practice/pdf-cover-lay-odds-4-10_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-lay-odds-4-10_960x1242.webp", pageUrl: "practice-lay-odds-payments-4-10", pdfUrl: "/pdf/lay-odds-payments-4-10.pdf"},
		{title: "Craps Cards - Black", description: "36 Black Craps Cards show you every combination of the dice so you can play or practice Craps with cards.", imageUrlSm: "/images/practice/pdf-cover-black-dice-combinations_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-black-dice-combinations_960x1242.webp", pageUrl: "practice-craps-cards-black", pdfUrl: "/pdf/black-craps-cards.pdf"},
		{title: "Craps Cards - Grey", description: "36 Grey Craps Cards show you every combination of the dice so you can play or practice Craps with cards.", imageUrlSm: "/images/practice/pdf-cover-grey-dice-combinations_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-grey-dice-combinations_960x1242.webp", pageUrl: "practice-craps-cards-grey", pdfUrl: "/pdf/grey-craps-cards.pdf"},
		{title: "60mm Foldable Craps Dice", description: "Practice playing Craps by printing a couple 60mm foldable Craps dice.", imageUrlSm: "/images/practice/pdf-cover-60mm-foldable-craps-dice_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-60mm-foldable-craps-dice_960x1242.webp", pageUrl: "practice-60mm-craps-dice", pdfUrl: "/pdf/60mm-foldable-craps-dice.pdf"},
		{title: "40mm Foldable Craps Dice", description: "Practice playing Craps with a pair of 40mm foldable Craps dice.", imageUrlSm: "/images/practice/pdf-cover-40mm-foldable-craps-dice_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-40mm-foldable-craps-dice_960x1242.webp", pageUrl: "practice-40mm-craps-dice", pdfUrl: "/pdf/40mm-foldable-craps-dice.pdf"},
		{title: "19mm Foldable Craps Dice", description: "Practice playing Craps with six 19mm foldable Craps dice.", imageUrlSm: "/images/practice/pdf-cover-19mm-foldable-craps-dice_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-19mm-foldable-craps-dice_960x1242.webp", pageUrl: "practice-19mm-craps-dice", pdfUrl: "/pdf/19mm-foldable-craps-dice.pdf"},
		{title: "Full Craps Table Layout", description: "Practice learning Craps by studying the Craps table layout.", imageUrlSm: "/images/practice/pdf-cover-craps-table-layout_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-craps-table-layout_960x1242.webp", pageUrl: "practice-full-craps-table-layout", pdfUrl: "/pdf/full-craps-table-layout.pdf"},
		{title: "Half Craps Table Layout", description: "Practice learning Craps by studying half of the Craps table layout.", imageUrlSm: "/images/practice/pdf-cover-half-craps-table-layout_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-half-craps-table-layout_960x1242.webp", pageUrl: "practice-half-craps-table-layout", pdfUrl: "/pdf/half-craps-table-layout.pdf"},
		{title: "Random Horn High Generator", description: "Practice Horn High Payments with this Random Horn High Generator.", imageUrlSm: "/images/practice/pdf-cover-hh-world-generator_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-hh-world-generator_960x1242.webp", pageUrl: "practice-horn-high-generator", pdfUrl: "/pdf/horn-high-generator.pdf"},
		{title: "Craps Roll Cards", description: "Practice determining what is considered a roll or not a roll in craps.", imageUrlSm: "/images/practice/pdf-cover-craps-roll-cards_640x828.webp", imageUrlLg: "/images/practice/pdf-cover-craps-roll-cards_960x1242.webp", pageUrl: "practice-craps-roll-cards", pdfUrl: "/pdf/craps-roll-cards.pdf"},
	];
</script>

<svelte:head>
	<title>Profile | Parlay Nation - How to Play Craps</title>
	<link rel="canonical" href="http://parlaynation.com/profile" />
	<meta
		name="description"
		content="Your Parlay Nation profile: your account details and the craps pages you have bookmarked, all in one place."
	/>
	<meta property="og:url" content="http://parlaynation.com/profile" />
	<meta property="og:title" content="Profile | Parlay Nation - How to Play Craps" />
	<meta
		property="og:description"
		content="Your Parlay Nation profile: your account details and the craps pages you have bookmarked, all in one place."
	/>
	<meta property="og:image" content={'images/profile/profile-header.jpg'} />
	<meta name="twitter:image" content={'images/profile/profile-header.jpg'} />
</svelte:head>

<SingleColumnLayout>
	<body class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
		<main class="bg-gray-100 dark:bg-gray-800 relative left-1/2 w-screen -translate-x-1/2">
			<div class="container mx-auto py-8">
				<div class="grid grid-cols-4 sm:grid-cols-12 gap-6 px-4">
					<section aria-label="Left column basic profile info" class="col-span-4 sm:col-span-3">
						<div class="bg-white dark:bg-gray-700 shadow rounded-lg p-6">
							<div class="flex flex-col items-center">
								<img
									alt="Your profile photo"
									src={avatarSrc}
									on:error={() => (avatarFailed = true)}
									class="w-32 h-32 bg-gray-300 dark:bg-gray-500 rounded-full mb-4 object-cover shrink-0"
								/>

								<h1 class="text-xl font-bold text-gray-900 dark:text-gray-200">
									{current_user?.displayName}
								</h1>
								<p class="text-gray-600 dark:text-gray-400">{current_user?.email ?? 'Parlay Nation Member'}</p>
								<div class="mt-6 flex flex-wrap gap-4 justify-center">
									<a href="/contact" class="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
										>Contact</a
									>
									<a
										href="/craps-simulator"
										class="bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 py-2 px-4 rounded"
										>Play the Simulator</a
									>
								</div>
							</div>
							<hr class="my-6 border-t border-gray-300 dark:border-gray-600" />
							<div class="flex flex-col">
								<span
									class="text-gray-600 dark:text-gray-400 uppercase font-bold tracking-wider mb-2"
									>Keep Learning</span
								>
								<ul>
									<li class="mb-2 text-gray-900 dark:text-gray-200"><a href="/craps" class="underline">Learn Craps</a></li>
									<li class="mb-2 text-gray-900 dark:text-gray-200"><a href="/practice-craps" class="underline">Practice Craps</a></li>
									<li class="mb-2 text-gray-900 dark:text-gray-200"><a href="/craps-calculators" class="underline">Craps Calculators</a></li>
									<li class="mb-2 text-gray-900 dark:text-gray-200"><a href="/craps-simulator" class="underline">Craps Simulator</a></li>
								</ul>
							</div>
						</div>
					</section>
					<section
						aria-label="Right column profile info"
						class="col-span-4 flex-col sm:col-span-9 space-y-3"
					>
						<section
							aria-label="Learn craps pages"
							class="bg-white dark:bg-gray-700 shadow rounded-lg p-6"
						>
							<h2 class="text-xl font-bold mb-4">Learn Craps</h2>
							{#if isInitializing}
								{#if $savedBookmarks.length > 0}
									<div class="hidden lg:block" style="column-count: 3; column-gap: 1em; ">
										{#each $savedBookmarks as bookmark (bookmark.bookmarkId)}
											<div style="break-inside: avoid; margin-bottom:1em">
												<ProfileBookmarkCard
													title={bookmark.title}
													description={bookmark.description}
													imageUrl={bookmark.imageUrl}
													pageUrl={bookmark.pageUrl}
													handleDelete={() => handleDelete(bookmark.bookmarkId)}
												/>
											</div>
										{/each}
									</div>
									<div class="hidden sm:block lg:hidden" style="column-count: 2; column-gap: 1em; ">
										{#each $savedBookmarks as bookmark (bookmark.bookmarkId)}
											<div style="break-inside: avoid; margin-bottom:1em">
												<ProfileBookmarkCard
													title={bookmark.title}
													description={bookmark.description}
													imageUrl={bookmark.imageUrl}
													pageUrl={bookmark.pageUrl}
													handleDelete={() => handleDelete(bookmark.bookmarkId)}
												/>
											</div>
										{/each}
									</div>
									<div class="block sm:hidden" style="column-count: 1; column-gap: 1em; ">
										{#each $savedBookmarks as bookmark (bookmark.bookmarkId)}
											<div style="break-inside: avoid; margin-bottom:1em">
												<ProfileBookmarkCard
													title={bookmark.title}
													description={bookmark.description}
													imageUrl={bookmark.imageUrl}
													pageUrl={bookmark.pageUrl}
													handleDelete={() => handleDelete(bookmark.bookmarkId)}
												/>
											</div>
										{/each}
									</div>
								{:else if current_user && !isInitializing}
									<p>Loading bookmarks...</p>
								{:else}
									<p>No bookmarks available</p>
								{/if}
							{/if}
						</section>
						<section
							aria-label="Downloadables"
							class="bg-white dark:bg-gray-700 shadow rounded-lg p-6"
						>
							<div class="flex items-center justify-between mt-6 mb-4">
								<h2 class="text-xl font-bold">Downloadables</h2>
								<div class="flex gap-2">
									<button
										aria-label="Scroll downloadables left"
										class="border border-gray-300 dark:border-gray-500 dark:hover:bg-gray-600 flex h-9 items-center justify-center rounded-full hover:bg-gray-100 w-9"
										on:click={() => scrollCarousel(-1)}
										type="button"
									>
										<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round" /></svg>
									</button>
									<button
										aria-label="Scroll downloadables right"
										class="border border-gray-300 dark:border-gray-500 dark:hover:bg-gray-600 flex h-9 items-center justify-center rounded-full hover:bg-gray-100 w-9"
										on:click={() => scrollCarousel(1)}
										type="button"
									>
										<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" /></svg>
									</button>
								</div>
							</div>
							<div bind:this={carouselEl} class="flex gap-4 overflow-x-auto pb-4 snap-x">
								{#each downloadables as item (item.title)}
									<div class="w-64 shrink-0 snap-start">
										<PracticeDownloadable
											title={item.title}
											description={item.description}
											imageUrlSm={item.imageUrlSm}
											imageUrlLg={item.imageUrlLg}
											pageUrl={item.pageUrl}
											pdfUrl={item.pdfUrl}
										/>
									</div>
								{/each}
							</div>
							<p class="mt-2 text-sm">
								Scroll sideways for the rest. The full set lives on the
								<a href="/practice-craps" class="underline">Practice Craps</a> page.
							</p>
						</section>
					</section>
				</div>
			</div>
		</main>
	</body>
</SingleColumnLayout>
