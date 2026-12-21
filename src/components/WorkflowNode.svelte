<script>
  import { lookupIcon } from '../model-operations';
  import NodeOptions from './NodeOptions.svelte';
  import LeafAction from './LeafAction.svelte';
  let props = $props();
  let { data, vertex, model } = $derived(props);
  let isLeaf = $derived(vertex.getAllSourceEdges().length === 0);
</script>

<div class="vjs-ai-node">
  <div class="vjs-ai-node-header">
    <img class="vjs-ai-node-icon" src={lookupIcon(data)} alt={data.provider || ''} />
    <div class="vjs-ai-node-name" title={data.name}>{data.name}</div>
    <NodeOptions {vertex} {model}></NodeOptions>
  </div>
  <div class="vjs-ai-node-body"><div class="vjs-ai-node-summary">{data.summary}</div></div>
  {#if isLeaf}<LeafAction></LeafAction>{/if}
</div>
