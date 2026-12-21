<script>
  import DeleteNode from './DeleteNode.svelte';
  import { lookupIcon } from '../model-operations';
  import { PopupContext } from '../App.js';
  import { getContext } from 'svelte';
  let props = $props();
  const popup = getContext(PopupContext);
  let skills = $derived(props.data.skills || []);
  let removeSkill = (skillId, skillName) => {
    popup.value.confirm({
      title: 'Remove Skill?',
      message: `Are you sure you want to remove the skill "${skillName}"?`,
      onConfirm: () => {
        props.model.updateNode(props.vertex, {
          skills: skills.filter((s) => s.id !== skillId),
        });
      },
    });
  };
</script>

<div class="vjs-ai-node">
  <div class="vjs-ai-node-header">
    <div class="vjs-ai-node-name" title={props.data.name}>{props.data.name || 'Agent'}</div>
    <button
      data-vjs-no-events={true}
      class="vjs-ai-button vjs-ai-agent-add-skill-button"
      style:padding={'4px 8px'}
      style:font-size={'12px'}
      onclick={() => popup.value.addSkill(props.vertex, props.model)}
    >
      + Skill
    </button>
    <DeleteNode vertex={props.vertex} model={props.model}></DeleteNode>
  </div>
  <div class="vjs-ai-node-body">
    <div class="agent-skills-list">
      {#each skills as skill}<div class="agent-skill-item">
          <img src={lookupIcon(skill)} alt={skill.provider} class="agent-skill-icon" />
          <span class="agent-skill-name">{skill.name}</span>
          <button
            data-vjs-no-events={true}
            class="agent-skill-delete"
            onclick={() => removeSkill(skill.id, skill.name)}
          ></button>
        </div>{/each}
    </div>
  </div>
  {#each props.data.conditions as condition}<div
      data-vjs-port={condition.id}
      data-vjs-source={true}
    ></div>{/each}
</div>
