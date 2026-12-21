<script>
  import { ControlsComponent, useSurface } from '@visuallyjs/browser-ui-svelte';
  import { PopupContext } from '../App.js';
  import { tick, getContext } from 'svelte';
  const diagram = useSurface();
  let fileInputRef = $state.raw(null);
  const popup = getContext(PopupContext);
  const save = () => {
    const data = diagram.current.model.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  };
  const load = () => {
    fileInputRef?.click();
  };
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const content = e.target?.result;
        try {
          const data = JSON.parse(content);
          diagram.current.model.clear();
          await tick();
          diagram.current.model.load({
            data,
          });
        } catch (err) {
          console.error('Failed to parse file', err);
          popup.value.confirm({
            title: 'Could Not Load Workflow',
            message: 'The selected file could not be parsed as valid JSON.',
            confirmLabel: 'OK',
            hideCancel: true,
            onConfirm: async () => {},
          });
        }
      };
      reader.readAsText(file);
    }
    // reset input
    event.target.value = '';
  };
  const newWorkflow = () => {
    popup.value.confirm({
      title: 'Start New Workflow?',
      message: 'This will clear the current workflow. Are you sure?',
      confirmLabel: 'New Workflow',
      onConfirm: async () => {
        diagram.current.model.clear();
        await tick();
        diagram.current.model.addNode({
          type: 'trigger',
          name: 'New Trigger',
          summary: 'Configure this trigger',
        });
        diagram.current.zoomToFit();
      },
    });
  };
</script>

{#if diagram.current}<div class="vjs-button-bar">
    <ControlsComponent orientation="horizontal" clear={false}></ControlsComponent>
    <button type="button" title="Zoom In" aria-label="Zoom in" onclick={() => diagram.current.zoomIn()}>+</button>
    <button type="button" title="Zoom Out" aria-label="Zoom out" onclick={() => diagram.current.zoomOut()}>−</button>
    <div class="vjs-button-bar-separator"></div>
    <button onclick={save} title="Save">
      <img src="/icons/save.svg" width="16" height="16" alt="Save" />
      <span>Save</span>
    </button>
    <button onclick={load} title="Load">
      <img src="/icons/load.svg" width="16" height="16" alt="Load" />
      <span>Load</span>
    </button>
    <button onclick={newWorkflow} title="New">
      <img src="/icons/plus.svg" width="16" height="16" alt="New" />
      <span>New</span>
    </button>
    <input
      type="file"
      bind:this={fileInputRef}
      style:display={'none'}
      onchange={handleFileChange}
      accept=".json"
    />
  </div>{/if}
