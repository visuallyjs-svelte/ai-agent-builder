<script>
  import InspectorHeader from './InspectorHeader.svelte';
  import DecisionConditionsSection from './DecisionConditionsSection.svelte';
  let props = $props();
</script>

<InspectorHeader model={props.model}>
  {#if props.decision != null}<h3>Decision</h3>{/if}
</InspectorHeader>
<div class="vjs-inspector-properties">
  <div class="vjs-inspector-field">
    <label>Name</label>
    <input type="text" vjs-att="name" placeholder="Name" />
  </div>
  <div class="vjs-inspector-field">
    <label>Summary</label>
    <textarea vjs-att="summary" placeholder="Summary" rows={3}></textarea>
  </div>
  <div class="vjs-inspector-divider" style:margin={'15px 0'} style:border-top={'1px solid #eee'}></div>
  <DecisionConditionsSection decision={props.decision} model={props.model}></DecisionConditionsSection>
</div>
