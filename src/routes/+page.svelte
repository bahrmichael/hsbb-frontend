<script>
	import Navbar from '#lib/Navbar.svelte';
</script>

<div id="container" class="container mx-auto">
	<Navbar />

	<div role="alert" class="alert mb-6">
		<svg
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 24 24"
			class="stroke-current shrink-0 w-6 h-6"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
			></path>
		</svg>
		<span>
			Highsec Buyback and Lowsec Buyback have shut down. Please use one of the alternatives below.
		</span>
	</div>

	<div class="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
		<div class="card bg-base-200 shadow-xl">
			<div class="card-body items-center text-center">
				<h2 class="card-title text-2xl">Selling PLEX?</h2>
				<div class="card-actions mt-4">
					<a
						href="https://plex.evebuyback.com/?r=hsbb"
						class="btn btn-primary btn-lg btn-wide group text-white"
					>
						PLEX Buyback
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke-width="2"
							stroke="currentColor"
							class="w-5 h-5 transition-transform group-hover:translate-x-1"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
							/>
						</svg>
					</a>
				</div>
			</div>
		</div>

		<div class="card bg-base-200 shadow-xl">
			<div class="card-body items-center text-center">
				<h2 class="card-title text-2xl">Selling items?</h2>
				<div class="card-actions mt-4">
					<a
						href="https://jitarun.com/?r=hsbb"
						class="btn btn-primary btn-lg btn-wide group text-white"
					>
						JitaRun
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke-width="2"
							stroke="currentColor"
							class="w-5 h-5 transition-transform group-hover:translate-x-1"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
							/>
						</svg>
					</a>
				</div>
			</div>
		</div>
	</div>
</div>
