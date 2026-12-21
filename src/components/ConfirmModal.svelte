<script>
  let props = $props();
  $effect(() => {
    if (!props.isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        props.onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
</script>

{#if props.isOpen}<div class="modal-overlay" onclick={props.onCancel}>
    <div class="modal-content confirm-modal" onclick={(e) => e.stopPropagation()} style:max-width={'400px'}>
      <div class="action-browser-header">
        <h3>{props.title}</h3>
        <button class="close-button" onclick={props.onCancel}>
          <img src="/icons/close.svg" width="20" height="20" alt="Close" />
        </button>
      </div>
      <div class="action-browser-content" style:padding={'24px'}>
        <p style:margin={0} style:font-size={'15px'} style:color={'#4b5563'} style:line-height={'1.5'}>
          {props.message}
        </p>
      </div>
      <div class="vjs-inspector-footer" style:gap={'12px'}>
        {#if !(props.hideCancel ?? false)}<button
            class="vjs-ai-button vjs-ai-cancel-button"
            onclick={props.onCancel}
          >
            Cancel
          </button>{/if}
        <button
          class={`vjs-ai-button ${(props.hideCancel ?? false) ? '' : 'vjs-ai-danger-button'}`}
          onclick={props.onConfirm}
        >
          {props.confirmLabel ?? 'Delete'}
        </button>
      </div>
    </div>
  </div>{/if}
