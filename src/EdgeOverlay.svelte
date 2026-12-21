<script>
  import { isCondition } from './model-operations';
  let ctx = $props();
  let label = $derived(ctx.edge.source.data.label);
  let isDecision = $derived(isCondition(ctx.edge.source));
</script>

{#if isDecision && label}<div class="condition-label">
    <span onclick={() => ctx.model.setSelection(ctx.edge.source)}>{ctx.edge.source.data.label}</span>
  </div>{/if}
