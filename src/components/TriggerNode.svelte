<script>
  import { getContext } from 'svelte';
  import { PopupContext } from '../App.js';
  const { selectTrigger } = getContext(PopupContext).value;
  import { lookupIcon } from '../model-operations';
  import LeafAction from './LeafAction.svelte';
  import NodeOptions from './NodeOptions.svelte';
  let props = $props();
  let { data, vertex, model } = $derived(props);
  let isLeaf = $derived(vertex.getAllSourceEdges().length === 0);
  let isUnset = $derived(!data.provider || !data.trigger);
</script>

<div class={`vjs-ai-node vjs-ai-trigger-node`}>
  {#if !isUnset}<div class="vjs-ai-node-header">
      <img class="vjs-ai-node-icon" src={lookupIcon(data)} alt={data.provider || ''} />
      <div class="vjs-ai-node-name" title={data.name}>{data.name}</div>
      <NodeOptions {vertex} {model}></NodeOptions>
    </div>
    <div class="vjs-ai-node-body">
      <div class="vjs-ai-node-summary">{data.summary}</div>
    </div>{/if}{#if isUnset}<div
      style:padding={'15px'}
      style:margin={'0 auto'}
      style:text-align={'center'}
      onclick={() => selectTrigger(vertex, model)}
    >
      Select Trigger
    </div>{/if}{#if isLeaf}<LeafAction></LeafAction>{/if}
  <img
    src="/icons/trigger-top.svg"
    class="vjs-ai-trigger-top"
    alt=""
    style:background-color={isUnset ? 'white' : '#f8f9fa'}
  />
</div>
