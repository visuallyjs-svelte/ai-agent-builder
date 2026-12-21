<script>
  import { useSurface, InspectorComponent } from '@visuallyjs/browser-ui-svelte';
  import { isNode, isPort } from '@visuallyjs/browser-ui';
  import DecisionPortInspector from './DecisionPortInspector.svelte';
  import ActionInspector from './ActionInspector.svelte';
  import DecisionInspector from './DecisionInspector.svelte';
  import AgentInspector from './AgentInspector.svelte';
  import TriggerInspector from './TriggerInspector.svelte';
  import InspectorBody from './InspectorBody.svelte';
  import { onMount } from 'svelte';
  let providers = $state.raw([]);
  onMount(() => {
    fetch('/actions.json')
      .then((response) => response.json())
      .then((data) => (providers = data))
      .catch((error) => console.error('Error loading actions:', error));
  });
  function getAction(obj) {
    if (!obj || !isNode(obj) || !obj.data) return null;
    const { type, provider: providerId } = obj.data;
    if (!type || !providerId) return null;
    const provider = providers.find((p) => p.provider.toLowerCase() === providerId.toLowerCase());
    if (!provider) return null;
    return provider.actions.find((a) => a.id === type) || null;
  }
  const surface = useSurface();
  let selection = $state.raw(null);
</script>

{#snippet renderSelection(current, model)}
  {#if isPort(current)}<InspectorBody {model}>
      <DecisionPortInspector {model}></DecisionPortInspector>
    </InspectorBody>{:else if current.type === 'trigger'}<InspectorBody {model}>
      <TriggerInspector trigger={current} {model}></TriggerInspector>
    </InspectorBody>{:else if current.type === 'decision'}<InspectorBody {model}>
      <DecisionInspector decision={current} {model}></DecisionInspector>
    </InspectorBody>{:else if current.type === 'agent'}<InspectorBody {model}>
      <AgentInspector agent={current} {model}></AgentInspector>
    </InspectorBody>{:else}<InspectorBody {model}>
      <ActionInspector action={getAction(current)} {model}></ActionInspector>
    </InspectorBody>{/if}
{/snippet}
<InspectorComponent bind:current={selection}>
  {#if selection != null}{@render renderSelection(selection, surface.current.model)}{/if}
</InspectorComponent>
