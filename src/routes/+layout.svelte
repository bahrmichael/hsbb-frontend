<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { getInstance } from '#lib/instance.ts';

	let { children } = $props();

	let name = $state('Highsec Buyback');
	onMount(() => {
		if (getInstance() === 'lowsec') {
			name = 'Lowsec Buyback';
		}
	});
</script>

<svelte:head>
	<title>{name}</title>
</svelte:head>

{@render children()}
