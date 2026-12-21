<script>
  let props = $props();
  $effect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        props.model.clearSelection();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
</script>

<div class="modal-overlay" onclick={() => props.model.clearSelection()}>
  <div class="modal-content inspector-modal" onclick={(e) => e.stopPropagation()}>
    <div class="vjs-ai-inspector">
      {@render props.children?.()}
      <div class="vjs-inspector-footer">
        <button class="vjs-ai-button" onclick={() => props.model.clearSelection()}>Done</button>
      </div>
    </div>
  </div>
</div>
