<script>
  import InspectorHeader from './InspectorHeader.svelte';
  import DecisionConditionsSection from './DecisionConditionsSection.svelte';
  let props = $props();
</script>

<InspectorHeader model={props.model}><h3>Agent</h3></InspectorHeader>
<div class="vjs-inspector-properties">
  <div class="vjs-inspector-field">
    <label>Name</label>
    <input type="text" vjs-att="name" placeholder="Name" />
  </div>
  <div class="vjs-inspector-field">
    <label>Prompt</label>
    <textarea vjs-att="prompt" placeholder="Prompt" rows={5}></textarea>
  </div>
  <div class="vjs-inspector-divider" style:margin={'15px 0'} style:border-top={'1px solid #eee'}></div>
  <DecisionConditionsSection decision={props.agent} model={props.model}></DecisionConditionsSection>
</div>
