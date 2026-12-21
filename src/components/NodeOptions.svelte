<script>
  import DeleteNode from './DeleteNode.svelte';
  import { setTrigger } from '../model-operations';
  import { PopupContext } from '../App.js';
  import { getContext } from 'svelte';
  let props = $props();
  const popup = getContext(PopupContext);
  let isTrigger = $derived(props.vertex.type === 'trigger');
  let handleSelectAction = (item) => {
    if (isTrigger) {
      setTrigger(props.vertex, props.model, item);
    } else {
      props.model.updateNode(props.vertex, {
        provider: item.provider,
        name: item.name,
        summary: item.desc,
        type: item.id,
      });
    }
  };
  let handleOpenBrowser = () => {
    popup.value.openActionBrowser(
      {
        action: isTrigger ? 'set-trigger' : 'change-action',
        excludedActions: [
          {
            id: isTrigger ? props.vertex.data.trigger : props.vertex.type,
          },
        ],
      },
      handleSelectAction,
    );
  };
</script>

<div class="vjs-ai-node-options" tabIndex={0} data-vjs-no-events={true}>
  <button class="vjs-ai-node-options-button">
    <img src="/icons/more-horizontal.svg" width="16" height="16" alt="Options" />
  </button>
  <div class="vjs-ai-node-options-menu">
    <DeleteNode vertex={props.vertex} model={props.model} label="Delete Node"></DeleteNode>
    <button class="vjs-ai-node-options-menu-item" onclick={handleOpenBrowser}>
      Change{#if isTrigger}{'trigger'}{:else}{'action'}{/if}
    </button>
  </div>
</div>
