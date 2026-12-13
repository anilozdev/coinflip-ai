<script lang="ts">
	import BlogPost from '../../../../lib/BlogPost.svelte';
	let { data } = $props();
</script>

<BlogPost post={data.post} lang={data.lang} />
