<script>
  import DeleteNode from './DeleteNode.svelte';
  let props = $props();
</script>

<div class="decision-node vjs-ai-node">
  <div class="vjs-ai-node-header">
    <div class="vjs-ai-node-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="6" y1="3" x2="6" y2="15"></line>
        <circle cx="18" cy="6" r="3"></circle>
        <circle cx="6" cy="18" r="3"></circle>
        <path d="M18 9a9 9 0 0 1-9 9"></path>
      </svg>
    </div>
    <div class="vjs-ai-node-name" title={props.data.name}>{props.data.name}</div>
    <DeleteNode vertex={props.vertex} model={props.model}></DeleteNode>
  </div>
  {#each props.data.conditions as condition}<div
      data-vjs-port={condition.id}
      data-vjs-source={true}
    ></div>{/each}
</div>
