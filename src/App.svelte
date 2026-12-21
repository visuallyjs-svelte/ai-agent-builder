<script>
  import {
    SurfaceComponent,
    SurfaceProvider,
    SurfacePopup,
    MiniviewComponent,
    GridBackgroundComponent,
  } from '@visuallyjs/browser-ui-svelte';
  import getRenderOptions from './render-options';
  import modelOptions from './model-options';
  import ActionBrowser from './components/ActionBrowser.svelte';
  import ButtonBar from './components/ButtonBar.svelte';
  import {
    addAgentSkill,
    addChildAction,
    replacePlaceholderWithAction,
    setTrigger,
  } from './model-operations';
  import WorkflowInspector from './Inspector.svelte';
  import NextStepPicker from './components/NextStepPopup.svelte';
  import ConfirmModal from './components/ConfirmModal.svelte';
  import { PopupContext } from './App.js';
  import { setContext } from 'svelte';
  let props = $props();
  let actionBrowserContext = $state.raw(null);
  let showBrowser = $state.raw(false);
  let activePopupNodeId = $state.raw(null),
    setActivePopupNodeId = (next) => {
      activePopupNodeId = typeof next === 'function' ? next(activePopupNodeId) : next;
    };
  let confirmOptions = $state.raw({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });
  const confirm = (options) => {
    confirmOptions = {
      isOpen: true,
      title: options.title,
      message: options.message,
      confirmLabel: options.confirmLabel,
      hideCancel: options.hideCancel,
      onConfirm: () => {
        options.onConfirm();
        confirmOptions = {
          ...confirmOptions,
          isOpen: false,
        };
      },
    };
  };
  let externalOnSelect = $state.raw(null);
  const openActionBrowser = (context, onSelect) => {
    actionBrowserContext = context;
    externalOnSelect = onSelect;
    showBrowser = true;
  };
  $effect(() => {
    if (!showBrowser) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        showBrowser = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
  function addAction(obj, model) {
    actionBrowserContext = {
      action: 'add-action',
      obj,
      model,
    };
    showBrowser = true;
  }
  function selectTrigger(obj, model) {
    actionBrowserContext = {
      action: 'set-trigger',
      obj,
      model,
    };
    showBrowser = true;
  }
  function addSkill(obj, model) {
    actionBrowserContext = {
      action: 'add-skill',
      obj,
      model,
      title: 'Select Skill',
      excludedActions: obj.data.skills || [],
    };
    showBrowser = true;
  }
  setContext(PopupContext, {
    get value() {
      return {
        activePopupNodeId: activePopupNodeId,
        setActivePopupNodeId,
        confirm,
        openActionBrowser,
        selectTrigger,
        addSkill,
      };
    },
  });
</script>

<div class="vjs-ai-agent-root">
  <SurfaceProvider>
    <SurfaceComponent url={props.url} options={getRenderOptions(selectTrigger, addSkill)} {modelOptions}>
      <ButtonBar></ButtonBar><SurfacePopup selector=".vjs-next-step-picker">
        {#snippet popup(vertex, model, ui, hide)}{#if vertex}<NextStepPicker
              {vertex}
              {model}
              {hide}
              {addAction}
            ></NextStepPicker>{/if}{/snippet}
      </SurfacePopup><MiniviewComponent></MiniviewComponent><GridBackgroundComponent
      ></GridBackgroundComponent>
    </SurfaceComponent>{#if showBrowser}<div class="modal-overlay" onclick={() => (showBrowser = false)}>
        <div class="modal-content" onclick={(e) => e.stopPropagation()}>
          <ActionBrowser
            onClose={() => (showBrowser = false)}
            context={actionBrowserContext}
            onSelect={(item, context) => {
              showBrowser = false;
              if (externalOnSelect) {
                externalOnSelect(item);
                externalOnSelect = null;
                return;
              }
              switch (context.action) {
                case 'add-action': {
                  if (context.obj.type === 'placeholder') {
                    replacePlaceholderWithAction(item, context);
                  } else {
                    addChildAction(item, context);
                  }
                  break;
                }
                case 'set-trigger': {
                  setTrigger(context.obj, context.model, item);
                  break;
                }
                case 'add-skill': {
                  addAgentSkill(context.obj, context.model, item);
                  break;
                }
              }
            }}
          ></ActionBrowser>
        </div>
      </div>{/if}<WorkflowInspector></WorkflowInspector><ConfirmModal
      isOpen={confirmOptions.isOpen}
      title={confirmOptions.title}
      message={confirmOptions.message}
      confirmLabel={confirmOptions.confirmLabel}
      hideCancel={confirmOptions.hideCancel}
      onConfirm={confirmOptions.onConfirm}
      onCancel={() =>
        (confirmOptions = {
          ...confirmOptions,
          isOpen: false,
        })}
    ></ConfirmModal>
  </SurfaceProvider>
</div>
