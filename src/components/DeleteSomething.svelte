<script>
  let props = $props();
</script>

<button class="vjs-ai-delete-button" data-vjs-no-events={true} onclick={(e) => props.handler(e)}>
  {#if props.label}<span>{props.label}</span>{:else}<img
      src="/icons/trash.svg"
      alt="Delete"
      style:width={'100%'}
      style:height={'100%'}
    />{/if}
</button>
