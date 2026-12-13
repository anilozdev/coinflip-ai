<script lang="ts">
	import BlogIndex from '../../../lib/BlogIndex.svelte';
	let { data } = $props();
</script>

<BlogIndex lang={data.lang} />
