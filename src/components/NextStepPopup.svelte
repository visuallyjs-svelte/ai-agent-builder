<script>
  import { addChild, replacePlaceholder } from '../model-operations';
  let props = $props();
  let { model, vertex, addAction, hide } = $derived(props);
  function addConditionNode(e, type, name, payload) {
    e.stopPropagation();
    hide();
    const pl = Object.assign(payload() || {}, {
      name,
    });
    if (vertex.type === 'placeholder') {
      replacePlaceholder(vertex, type, pl, model);
    } else {
      addChild(vertex, type, pl, model);
    }
  }
  function doAddAction(e) {
    e.stopPropagation();
    hide();
    addAction(vertex, model);
  }
</script>

{#if vertex}<div class="vjs-next-step">
    <div onclick={doAddAction}>
      <img src="/icons/action.svg" width="16" height="16" alt="Action" style:margin-right={'10px'} />
      Perform an action
    </div>
    <div onclick={(e) => addConditionNode(e, 'decision', 'Decision', () => {})}>
      <img src="/icons/condition.svg" width="16" height="16" alt="Condition" style:margin-right={'10px'} />
      Decision
    </div>
    <div
      onclick={(e) =>
        addConditionNode(e, 'agent', 'Agent', () => {
          return {
            skills: [],
          };
        })}
    >
      <img src="/icons/ai.svg" width="16" height="16" alt="AI" style:margin-right={'10px'} />
      Enter AI agent
    </div>
  </div>{/if}
