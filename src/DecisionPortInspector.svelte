<script>
  import InspectorHeader from './InspectorHeader.svelte';
  let props = $props();
</script>

<InspectorHeader model={props.model}><h3>Prompt</h3></InspectorHeader>
<div class="vjs-inspector-properties">
  <div class="vjs-inspector-field">
    <label>Name</label>
    <input type="text" vjs-att="label" placeholder="Label" vjs-focus={true} />
  </div>
</div>
