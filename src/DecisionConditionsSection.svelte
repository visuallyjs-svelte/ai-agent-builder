<script>
  import { useVisuallyJsUpdate, getInspectorContext } from '@visuallyjs/browser-ui-svelte';
  import { getDownstreamVertices } from '@visuallyjs/browser-ui';
  import { addCondition, deleteCondition } from './model-operations';
  import DeleteSomething from './components/DeleteSomething.svelte';
  import { PopupContext } from './App.js';
  import { getContext, untrack } from 'svelte';
  let props = $props();
  const popup = getContext(PopupContext);
  let conditions = $state.raw([]);
  useVisuallyJsUpdate(() =>
    untrack(() => {
      conditions = [...(props.decision.data.conditions || [])];
    }),
  );
  let inspector = $state.raw(null);
  function doDeleteCondition(conditionId) {
    const port = props.decision.getPort(conditionId);
    const ds = getDownstreamVertices(port, false);
    const remove = () => {
      deleteCondition(props.decision, conditionId, props.model);
      inspector?.$refresh();
    };
    if (ds.length > 0) {
      popup.value.confirm({
        title: 'Delete Condition?',
        message: 'This condition has downstream vertices which will also be deleted. Are you sure?',
        onConfirm: remove,
      });
    } else {
      remove();
    }
  }
  getInspectorContext(true)?.listen((value) => {
    inspector = value;
  });
</script>

<div
  class="vjs-inspector-field-row"
  style:justify-content={'space-between'}
  style:align-items={'center'}
  style:display={'flex'}
>
  <h4>Conditions</h4>
  <button
    class="vjs-ai-button"
    onclick={() => {
      const newId = addCondition(props.decision, props.model);
      inspector?.$refresh();
      requestAnimationFrame(() => {
        const input = document.querySelector(`input[vjs-port="${newId}"]`);
        if (input) {
          input.focus();
          input.select();
        }
      });
    }}
    title="Add Condition"
  >
    Add Condition
  </button>
</div>
{#each conditions as condition}<div class="vjs-inspector-field vjs-inspector-field-row">
    <input type="text" placeholder="Label" vjs-att="label" vjs-port={condition.id} />
    <DeleteSomething handler={() => doDeleteCondition(condition.id)}></DeleteSomething>
  </div>{/each}
