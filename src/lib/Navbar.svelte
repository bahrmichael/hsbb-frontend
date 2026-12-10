<script lang="ts">
	import { resolve } from '$app/paths';
	import ThemePicker from '#lib/ThemePicker.svelte';
	import { onMount } from 'svelte';
	import { getInstance } from '#lib/instance.ts';

	let isHsbb = $state(true);
	let name = $state('Highsec Buyback');
	onMount(() => {
		isHsbb = getInstance() === 'highsec';
		name = isHsbb ? 'Highsec Buyback' : 'Lowsec Buyback';
	});
</script>

<div class="navbar mt-5 mb-10">
	<div class="flex flex-1 items-center">
		{#if isHsbb}
			<img src="/logo-transparent.png" width="64" alt="HSBB Logo" />
		{/if}
		<a class="btn btn-ghost text-xl font-bold mx-4" href={resolve('/')}>{name}</a>
	</div>
	<div class="flex-none">
		<ul class="menu menu-horizontal px-1">
			<li>
				<ThemePicker />
			</li>
		</ul>
	</div>
</div>
