<script>
  import { setTrigger } from './model-operations';
  import { PopupContext } from './App.js';
  import InspectorHeader from './InspectorHeader.svelte';
  import { getContext } from 'svelte';
  let props = $props();
  const popup = getContext(PopupContext);
</script>

<InspectorHeader model={props.model}>
  <h3>
    {#if props.trigger.data.provider}{`${props.trigger.data.provider} Trigger`}{:else}{'Trigger'}{/if}
  </h3>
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
  <div class="vjs-inspector-field">
    <label>Trigger Event</label>
    <div
      style:display={'flex'}
      style:align-items={'center'}
      style:justify-content={'space-between'}
      style:gap={'12px'}
    >
      <span style:font-size={'14px'} style:color={'#4b5563'}>
        {#if props.trigger.data.provider}{`${props.trigger.data.provider} — ${props.trigger.data.trigger}`}{:else}{'Not configured'}{/if}
      </span>
      <button
        class="vjs-ai-button"
        onclick={() => {
          popup.value.openActionBrowser(
            {
              action: 'set-trigger',
              obj: props.trigger,
              model: props.model,
            },
            (item) => setTrigger(props.trigger, props.model, item),
          );
        }}
      >
        Change Trigger
      </button>
    </div>
  </div>
</div>
