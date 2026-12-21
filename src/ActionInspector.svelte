<script>
  import InspectorHeader from './InspectorHeader.svelte';
  let props = $props();
</script>

{#snippet renderProperty(prop)}
  {@const { id, name, datatype, desc } = prop}
  <div class="vjs-inspector-field">
    <label>{name}</label>
    {#if datatype === 'string'}<textarea
        vjs-att={id}
        placeholder={desc}
        rows={3}
      ></textarea>{/if}{#if datatype === 'number'}<input
        type="number"
        vjs-att={id}
        placeholder={desc}
      />{/if}{#if datatype === 'boolean'}<select vjs-att={id}>
        <option value=""></option>
        <option value="true">True</option>
        <option value="false">False</option>
      </select>{/if}{#if datatype === 'array'}<textarea
        vjs-att={id}
        placeholder={`${desc} (comma separated)`}
        rows={2}
      ></textarea>{/if}{#if ['string', 'number', 'boolean', 'array'].indexOf(datatype) === -1}<input
        type="text"
        vjs-att={id}
        placeholder={desc}
      />{/if}
    <div class="vjs-field-desc">{desc}</div>
  </div>
{/snippet}
<InspectorHeader model={props.model}>
  {#if props.action != null}<h3>{props.action.name}</h3>
    <p>{props.action.desc}</p>{/if}{#if props.action == null}<h3>Action not found!</h3>{/if}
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
  {#if props.action != null && props.action.properties}{#each props.action.properties as prop}{@render renderProperty(
        prop,
      )}{/each}{/if}
</div>
