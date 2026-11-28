<script lang="ts">
  import { createAIContext } from '@alran/svelte';
  import '../app.css';
  let { children } = $props();

  createAIContext();
</script>

{@render children()}
